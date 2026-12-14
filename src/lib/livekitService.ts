/**
 * Real-Time WebRTC Audio Transport via LiveKit
 * Production-ready room client managing real microphone capture,
 * remote audio track playback, speaker volume events, and cleanup.
 */
import {
  Room,
  RoomEvent,
  Track,
  RemoteTrack,
  RemoteTrackPublication,
  RemoteParticipant,
  Participant,
  ConnectionQuality,
} from 'livekit-client';
import { auth } from './firebase';
import { getMicrophoneStream, parseMediaError } from './mediaDeviceService';
import { WebRTCRoomAudioManager } from './webrtcRoomAudio';

export type NetworkQualityLevel = 'excellent' | 'good' | 'poor' | 'reconnecting' | 'disconnected';
export type ConnectionState = 'disconnected' | 'connecting' | 'connected' | 'reconnecting' | 'failed';

export interface LiveKitConnectionStatus {
  isConfigured: boolean;
  isConnected: boolean;
  isConnecting: boolean;
  connectionState: ConnectionState;
  canPublishAudio: boolean;
  isMicrophoneEnabled: boolean;
  isAudioPlaybackBlocked?: boolean;
  participantMuteMap: Record<string, boolean>;
  activeSpeakers: string[]; // List of participant identities currently speaking
  networkQuality: NetworkQualityLevel;
  participantQualityMap: Record<string, NetworkQualityLevel>;
  error: string | null;
  serverMessage?: string;
}

export class LiveKitAudioClient {
  private room: Room | null = null;
  private webrtcMesh: WebRTCRoomAudioManager | null = null;
  private attachedAudioElements: Map<string, HTMLMediaElement> = new Map();
  private onStatusChangeCallback: ((status: LiveKitConnectionStatus) => void) | null = null;
  private localStream: MediaStream | null = null;
  private audioContext: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private micCheckInterval: any = null;
  private lastLocalSpeaking = false;

  private isProcessingMic: boolean = false;

  private currentStatus: LiveKitConnectionStatus = {
    isConfigured: false,
    isConnected: false,
    isConnecting: false,
    connectionState: 'disconnected',
    canPublishAudio: false,
    isMicrophoneEnabled: false,
    isAudioPlaybackBlocked: false,
    participantMuteMap: {},
    activeSpeakers: [],
    networkQuality: 'disconnected',
    participantQualityMap: {},
    error: null,
  };

  constructor(onStatusChange?: (status: LiveKitConnectionStatus) => void) {
    if (onStatusChange) {
      this.onStatusChangeCallback = onStatusChange;
    }
  }

  private updateStatus(patch: Partial<LiveKitConnectionStatus>) {
    this.currentStatus = { ...this.currentStatus, ...patch };
    if (this.onStatusChangeCallback) {
      this.onStatusChangeCallback(this.currentStatus);
    }
  }

  public getStatus(): LiveKitConnectionStatus {
    return this.currentStatus;
  }

  public isUsingWebRtcMesh(): boolean {
    return Boolean(this.webrtcMesh);
  }

  public async upgradeRoleToSpeaker(): Promise<void> {
    this.updateStatus({ canPublishAudio: true });
    if (this.webrtcMesh) {
      await this.webrtcMesh.setCanPublish(true);
    }
  }

  public async unlockAudio(): Promise<void> {
    if (this.audioContext && this.audioContext.state === 'suspended') {
      await this.audioContext.resume().catch(() => {});
    }
    if (this.room) {
      await this.room.startAudio().catch(() => {});
    }
    let blocked = false;
    for (const el of this.attachedAudioElements.values()) {
      try {
        el.muted = false;
        await el.play();
      } catch {
        blocked = true;
      }
    }
    if (this.webrtcMesh) {
      const meshOk = await this.webrtcMesh.unlockAudio();
      if (!meshOk) blocked = true;
    }
    this.updateStatus({ isAudioPlaybackBlocked: blocked });
  }

  private async startWebRtcMeshFallback(params: {
    roomId: string;
    userId: string;
    userName: string;
    role: 'host' | 'speaker' | 'listener';
  }): Promise<boolean> {
    if (this.webrtcMesh) {
      this.webrtcMesh.disconnect();
      this.webrtcMesh = null;
    }

    const canPublish = params.role === 'host' || params.role === 'speaker';
    const mesh = new WebRTCRoomAudioManager({
      onStatusPatch: (patch) => {
        this.updateStatus({
          ...(patch.isConnected !== undefined ? { isConnected: patch.isConnected } : {}),
          ...(patch.activeSpeakers !== undefined ? { activeSpeakers: patch.activeSpeakers } : {}),
          ...(patch.participantMuteMap !== undefined ? { participantMuteMap: patch.participantMuteMap } : {}),
          ...(patch.isAudioPlaybackBlocked !== undefined
            ? { isAudioPlaybackBlocked: patch.isAudioPlaybackBlocked }
            : {}),
        });
      },
    });
    this.webrtcMesh = mesh;

    const authed = await mesh.connect({
      roomId: params.roomId,
      uid: params.userId,
      displayName: params.userName,
      canPublish,
      localMicTrack: this.localStream?.getAudioTracks()[0] || null,
      isMuted: !this.currentStatus.isMicrophoneEnabled,
    });

    this.updateStatus({
      isConfigured: false,
      isConnected: true,
      isConnecting: false,
      connectionState: 'connected',
      canPublishAudio: canPublish,
      networkQuality: authed ? 'excellent' : 'good',
      error: null,
      serverMessage: undefined,
    });
    return true;
  }

  /**
   * Connect to a voice room via LiveKit SFU, seamlessly falling back to WebSocket-signaled WebRTC mesh when LiveKit is unconfigured.
   */
  public async connectToRoom(params: {
    roomId: string;
    userId: string;
    userName: string;
    role: 'host' | 'speaker' | 'listener';
  }): Promise<{ configured: boolean; connected: boolean }> {
    if (this.room) {
      try {
        this.room.removeAllListeners();
        await this.room.disconnect();
      } catch {
        // ignore
      }
      this.room = null;
    }
    if (this.webrtcMesh) {
      this.webrtcMesh.disconnect();
      this.webrtcMesh = null;
    }

    this.updateStatus({
      isConnecting: true,
      connectionState: 'connecting',
      error: null,
      serverMessage: undefined,
    });

    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (auth.currentUser) {
        try {
          const idToken = await auth.currentUser.getIdToken();
          headers['Authorization'] = `Bearer ${idToken}`;
        } catch {
          // Non-fatal if token retrieval fails
        }
      }

      const res = await fetch('/api/livekit/token', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          roomId: params.roomId,
          userId: params.userId,
          userName: params.userName,
          role: params.role,
        }),
      });

      if (!res.ok) {
        await this.startWebRtcMeshFallback(params);
        return { configured: false, connected: true };
      }

      const data = await res.json();

      if (!data.configured || !data.token || !data.url) {
        await this.startWebRtcMeshFallback(params);
        return { configured: false, connected: true };
      }

      this.updateStatus({
        isConfigured: true,
        canPublishAudio: Boolean(data.canPublish),
        isMicrophoneEnabled: false,
      });

      this.room = new Room({
        adaptiveStream: true,
        dynacast: true,
        audioCaptureDefaults: {
          autoGainControl: true,
          echoCancellation: true,
          noiseSuppression: true,
        },
      });

      this.setupRoomEventListeners(this.room);

      try {
        await this.room.connect(data.url, data.token);
        await this.room.startAudio().catch(() => {
          this.updateStatus({ isAudioPlaybackBlocked: true });
        });

        this.updateStatus({
          isConnected: true,
          isConnecting: false,
          connectionState: 'connected',
          isMicrophoneEnabled: false,
          networkQuality: 'excellent',
          isAudioPlaybackBlocked: !this.room.canPlaybackAudio,
          error: null,
          serverMessage: undefined,
        });

        return { configured: true, connected: true };
      } catch (signalErr: any) {
        console.warn('[LiveKit Client]: LiveKit SFU unreachable, switching to WebRTC P2P room mesh:', signalErr?.message);
        try {
          this.room?.removeAllListeners();
          await this.room?.disconnect();
        } catch {
          // ignore
        }
        this.room = null;
        await this.startWebRtcMeshFallback(params);
        return { configured: true, connected: true };
      }
    } catch {
      await this.startWebRtcMeshFallback(params);
      return { configured: false, connected: true };
    }
  }

  /**
   * Set up audio playback and active speaker event handlers
   */
  private setupRoomEventListeners(room: Room) {
    room.on(RoomEvent.AudioPlaybackStatusChanged, () => {
      this.updateStatus({ isAudioPlaybackBlocked: !room.canPlaybackAudio });
    });

    room.on(
      RoomEvent.TrackSubscribed,
      (track: RemoteTrack, _pub: RemoteTrackPublication, participant: RemoteParticipant) => {
        if (track.kind === Track.Kind.Audio) {
          const el = track.attach();
          el.id = `livekit-audio-${participant.identity}`;
          el.autoplay = true;
          (el as any).playsInline = true;
          el.setAttribute('playsinline', '');
          document.body.appendChild(el);
          this.attachedAudioElements.set(participant.identity, el);
          el.play()
            .then(() => {
              this.updateStatus({ isAudioPlaybackBlocked: false });
            })
            .catch(() => {
              this.updateStatus({ isAudioPlaybackBlocked: true });
            });
        }
      }
    );

    room.on(RoomEvent.TrackUnsubscribed, (track: RemoteTrack, _pub: RemoteTrackPublication, participant: RemoteParticipant) => {
      if (track.kind === Track.Kind.Audio) {
        track.detach();
        const el = this.attachedAudioElements.get(participant.identity);
        if (el && el.parentNode) {
          el.parentNode.removeChild(el);
        }
        this.attachedAudioElements.delete(participant.identity);
      }
    });

    room.on(RoomEvent.ActiveSpeakersChanged, (speakers: Participant[]) => {
      const activeIds = speakers.map(s => s.identity);
      this.updateStatus({ activeSpeakers: activeIds });
    });

    room.on(RoomEvent.ConnectionQualityChanged, (quality: ConnectionQuality, participant: Participant) => {
      let level: NetworkQualityLevel = 'good';
      if (quality === ConnectionQuality.Excellent) level = 'excellent';
      else if (quality === ConnectionQuality.Good) level = 'good';
      else if (quality === ConnectionQuality.Poor) level = 'poor';

      const updatedMap = {
        ...this.currentStatus.participantQualityMap,
        [participant.identity]: level,
      };

      const isLocal = room.localParticipant && participant.identity === room.localParticipant.identity;
      this.updateStatus({
        participantQualityMap: updatedMap,
        ...(isLocal ? { networkQuality: level } : {}),
      });
    });

    room.on(RoomEvent.Reconnecting, () => {
      this.updateStatus({ networkQuality: 'reconnecting' });
    });

    room.on(RoomEvent.Reconnected, () => {
      this.updateStatus({ networkQuality: 'excellent' });
    });

    room.on(RoomEvent.LocalTrackPublished, (pub, participant) => {
      if (pub.source === Track.Source.Microphone) {
        const isMuted = pub.isMuted;
        this.updateStatus({
          isMicrophoneEnabled: !isMuted,
          error: null,
        });
        if (pub.audioTrack && (pub.audioTrack as any).mediaStreamTrack) {
          const stream = new MediaStream([(pub.audioTrack as any).mediaStreamTrack]);
          this.setupLocalAudioAnalyzer(stream, participant.identity);
        }
      }
    });

    room.on(RoomEvent.LocalTrackUnpublished, pub => {
      if (pub.source === Track.Source.Microphone) {
        this.stopLocalAudioAnalyzer(room.localParticipant?.identity || 'user');
        this.updateStatus({ isMicrophoneEnabled: false });
      }
    });

    room.on(RoomEvent.TrackMuted, (pub, participant) => {
      if (pub.source === Track.Source.Microphone) {
        const updatedMuteMap = { ...this.currentStatus.participantMuteMap, [participant.identity]: true };
        this.updateStatus({ participantMuteMap: updatedMuteMap });

        if (room.localParticipant && participant.identity === room.localParticipant.identity) {
          this.stopLocalAudioAnalyzer(participant.identity);
          this.updateStatus({ isMicrophoneEnabled: false });
        }
      }
    });

    room.on(RoomEvent.TrackUnmuted, (pub, participant) => {
      if (pub.source === Track.Source.Microphone) {
        const updatedMuteMap = { ...this.currentStatus.participantMuteMap, [participant.identity]: false };
        this.updateStatus({ participantMuteMap: updatedMuteMap });

        if (room.localParticipant && participant.identity === room.localParticipant.identity) {
          this.updateStatus({ isMicrophoneEnabled: true, error: null });
          if (pub.audioTrack && (pub.audioTrack as any).mediaStreamTrack) {
            const stream = new MediaStream([(pub.audioTrack as any).mediaStreamTrack]);
            this.setupLocalAudioAnalyzer(stream, participant.identity);
          }
        }
      }
    });

    room.on(RoomEvent.Disconnected, () => {
      this.cleanupAudio();
      this.updateStatus({
        isConnected: false,
        isConnecting: false,
        networkQuality: 'disconnected',
        activeSpeakers: [],
      });
    });
  }

  /**
   * Mute or unmute local microphone track cleanly
   */
  public async setMicrophoneEnabled(enabled: boolean, localIdentity: string = 'user', isAuthorized: boolean = false): Promise<boolean> {
    if (this.isProcessingMic) {
      return this.currentStatus.isMicrophoneEnabled;
    }
    this.isProcessingMic = true;

    if (enabled) {
      const canPublish = this.currentStatus.canPublishAudio || isAuthorized;

      if (!canPublish) {
        this.updateStatus({
          isMicrophoneEnabled: false,
          error: 'Permission to speak is required. Please request to join the stage.',
        });
        this.isProcessingMic = false;
        return false;
      }

      try {
        if (this.localStream) {
          this.localStream.getTracks().forEach(t => t.stop());
          this.localStream = null;
        }

        const stream = await getMicrophoneStream();
        this.localStream = stream;
        const audioTrack = stream.getAudioTracks()[0] || null;
        if (audioTrack) {
          audioTrack.enabled = true;
        }

        if (this.room && this.room.state === 'connected' && this.room.localParticipant) {
          try {
            await this.room.localParticipant.setMicrophoneEnabled(true);
            const micPub = this.room.localParticipant.getTrackPublication(Track.Source.Microphone);
            if (micPub && micPub.audioTrack && (micPub.audioTrack as any).mediaStreamTrack) {
              const livekitStream = new MediaStream([(micPub.audioTrack as any).mediaStreamTrack]);
              this.setupLocalAudioAnalyzer(livekitStream, localIdentity);
            } else {
              this.setupLocalAudioAnalyzer(stream, localIdentity);
            }
          } catch {
            this.setupLocalAudioAnalyzer(stream, localIdentity);
          }
        } else {
          if (this.webrtcMesh) {
            await this.webrtcMesh.setCanPublish(true);
            await this.webrtcMesh.setLocalMicTrack(audioTrack, false);
          }
          this.setupLocalAudioAnalyzer(stream, localIdentity);
        }

        this.updateStatus({
          isMicrophoneEnabled: true,
          canPublishAudio: true,
          error: null,
        });
        return true;
      } catch (err: any) {
        console.error('[LiveKit Audio Client] Microphone capture failed:', err);
        const parsed = parseMediaError(err);
        this.updateStatus({
          isMicrophoneEnabled: false,
          error: parsed.message,
        });
        return false;
      } finally {
        this.isProcessingMic = false;
      }
    } else {
      try {
        if (this.room && this.room.state === 'connected' && this.room.localParticipant) {
          await this.room.localParticipant.setMicrophoneEnabled(false);
        }
      } catch {
        // ignore
      }
      if (this.webrtcMesh) {
        await this.webrtcMesh.setLocalMicTrack(null, true).catch(() => {});
      }
      this.stopLocalAudioAnalyzer(localIdentity);
      if (this.localStream) {
        this.localStream.getTracks().forEach(t => t.stop());
        this.localStream = null;
      }
      this.updateStatus({
        isMicrophoneEnabled: false,
        error: null,
      });
      this.isProcessingMic = false;
      return false;
    }
  }

  private setupLocalAudioAnalyzer(stream: MediaStream, localIdentity: string) {
    try {
      this.stopLocalAudioAnalyzer(localIdentity);
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;

      this.audioContext = new AudioCtx();
      if (this.audioContext.state === 'suspended') {
        void this.audioContext.resume().catch(() => {});
      }
      const source = this.audioContext.createMediaStreamSource(stream);
      this.analyser = this.audioContext.createAnalyser();
      this.analyser.fftSize = 256;
      source.connect(this.analyser);

      const dataArray = new Uint8Array(this.analyser.frequencyBinCount);

      this.micCheckInterval = setInterval(() => {
        if (!this.analyser || !this.currentStatus.isMicrophoneEnabled) return;
        this.analyser.getByteFrequencyData(dataArray);
        let sum = 0;
        for (let i = 0; i < dataArray.length; i++) {
          sum += dataArray[i];
        }
        const average = sum / dataArray.length;
        const isSpeaking = average > 15;

        if (isSpeaking !== this.lastLocalSpeaking) {
          this.lastLocalSpeaking = isSpeaking;
          this.webrtcMesh?.setLocalSpeaking(isSpeaking);
        }

        const currentSpeakers = new Set(this.currentStatus.activeSpeakers);
        if (isSpeaking) {
          currentSpeakers.add(localIdentity);
        } else {
          currentSpeakers.delete(localIdentity);
        }

        const newActive = Array.from(currentSpeakers);
        if (newActive.join(',') !== this.currentStatus.activeSpeakers.join(',')) {
          this.updateStatus({ activeSpeakers: newActive });
        }
      }, 150);
    } catch {
      // ignore if volume meter fails
    }
  }

  private stopLocalAudioAnalyzer(localIdentity: string) {
    if (this.micCheckInterval) {
      clearInterval(this.micCheckInterval);
      this.micCheckInterval = null;
    }
    if (this.lastLocalSpeaking) {
      this.lastLocalSpeaking = false;
      this.webrtcMesh?.setLocalSpeaking(false);
    }
    if (this.audioContext && this.audioContext.state !== 'closed') {
      this.audioContext.close().catch(() => {});
      this.audioContext = null;
    }
    this.analyser = null;

    if (this.currentStatus.activeSpeakers.includes(localIdentity)) {
      this.updateStatus({
        activeSpeakers: this.currentStatus.activeSpeakers.filter(id => id !== localIdentity),
      });
    }
  }

  /**
   * Disconnect from voice room and release all audio devices
   */
  public async disconnect(): Promise<void> {
    if (this.webrtcMesh) {
      this.webrtcMesh.disconnect();
      this.webrtcMesh = null;
    }
    if (this.room) {
      try {
        await this.room.disconnect();
      } catch (err) {
        console.error('[LiveKit Client]: Error disconnecting:', err);
      }
      this.room = null;
    }
    this.cleanupAudio();
    this.updateStatus({
      isConnected: false,
      isConnecting: false,
      isMicrophoneEnabled: false,
      isAudioPlaybackBlocked: false,
      activeSpeakers: [],
      error: null,
    });
  }

  private cleanupAudio() {
    this.stopLocalAudioAnalyzer('user');
    if (this.localStream) {
      this.localStream.getTracks().forEach(t => t.stop());
      this.localStream = null;
    }
    this.attachedAudioElements.forEach((el) => {
      try {
        if (el.parentNode) {
          el.parentNode.removeChild(el);
        }
      } catch {
        // ignore
      }
    });
    this.attachedAudioElements.clear();
  }
}
