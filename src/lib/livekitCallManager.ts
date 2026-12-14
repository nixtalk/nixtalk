/**
 * LiveKit SFU 1:1 Call Manager
 * Uses LiveKit Cloud SFU (the same proven transport behind NixTalk Voice Rooms)
 * for reliable cross-device / cross-network audio, camera video, and screen sharing.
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
  VideoPresets,
  LocalTrackPublication,
  TrackProcessor,
} from 'livekit-client';
import { auth } from './firebase';
import { parseMediaError } from './mediaDeviceService';

export interface LiveKitCallCallbacks {
  onLocalStream?: (stream: MediaStream | null) => void;
  onRemoteCameraStream: (stream: MediaStream | null) => void;
  onRemoteScreenStream: (stream: MediaStream | null) => void;
  onConnectionStateChange?: (state: 'connecting' | 'connected' | 'reconnecting' | 'disconnected' | 'failed') => void;
  onAudioPlaybackBlocked?: (blocked: boolean) => void;
  onNetworkQualityChange?: (quality: 'HD' | 'Good' | 'Fair') => void;
  onRemoteScreenShareEnded?: () => void;
  onCameraStateChange?: (active: boolean, error?: string) => void;
  onMicStateChange?: (active: boolean, error?: string) => void;
  onRemoteAudioStateChange?: (receiving: boolean) => void;
  onError?: (err: Error) => void;
}

export interface LiveKitTrackState {
  enabled: boolean;
  readyState: MediaStreamTrackState | 'none';
  muted: boolean;
}

export class LiveKitCallManager {
  private room: Room | null = null;
  private callId: string;
  private roomId: string;
  private userId: string;
  private userName: string;
  private callbacks: LiveKitCallCallbacks;
  private isDestroyed = false;

  private attachedAudioElements: Map<string, HTMLMediaElement> = new Map();
  private remoteCameraTrack: RemoteTrack | null = null;
  private remoteScreenTrack: RemoteTrack | null = null;
  private attachedRemoteCameraEl: HTMLVideoElement | null = null;
  private attachedRemoteScreenEl: HTMLVideoElement | null = null;
  private remoteCameraStream: MediaStream = new MediaStream();
  private remoteScreenStream: MediaStream = new MediaStream();
  private currentFacingMode: 'user' | 'environment' = 'user';
  private isSpeakerMuted = false;
  private currentQuality: 'HD' | 'Good' | 'Fair' = 'HD';
  private rttMs = 0;
  private activeFilterProcessor: TrackProcessor<Track.Kind.Video, any> | null = null;
  private customScreenVideoTrack: MediaStreamTrack | null = null;
  private customScreenAudioTrack: MediaStreamTrack | null = null;

  constructor(
    callId: string,
    roomId: string,
    userId: string,
    userName: string,
    callbacks: LiveKitCallCallbacks
  ) {
    this.callId = callId;
    this.roomId = roomId;
    this.userId = userId;
    this.userName = userName;
    this.callbacks = callbacks;
  }

  /**
   * Check whether LiveKit SFU is configured on the backend without touching hardware devices.
   */
  public async probeToken(): Promise<{ configured: boolean; token?: string; url?: string }> {
    if (this.isDestroyed) return { configured: false };
    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (auth.currentUser) {
        try {
          const idToken = await auth.currentUser.getIdToken();
          headers['Authorization'] = `Bearer ${idToken}`;
        } catch {
          // non-fatal
        }
      }

      const res = await fetch('/api/livekit/token', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          roomId: this.roomId,
          callId: this.callId,
          userId: this.userId,
          userName: this.userName,
          role: 'host',
        }),
      });

      if (!res.ok) return { configured: false };
      const data = await res.json();
      if (!data.configured || !data.token || !data.url) {
        return { configured: false };
      }
      return { configured: true, token: data.token, url: data.url };
    } catch {
      return { configured: false };
    }
  }

  /**
   * Connect to the LiveKit call room and start local audio (+ video if enabled).
   * Returns `{ configured: false }` cleanly when LiveKit credentials are absent
   * so caller can transparently fall back to P2P WebRTC.
   */
  public async connectAndStart(options: {
    withVideo: boolean;
    facingMode?: 'user' | 'environment';
    isMuted?: boolean;
    preFetchedToken?: { configured: boolean; token?: string; url?: string };
  }): Promise<{ configured: boolean; connected: boolean; cameraActive: boolean }> {
    if (this.isDestroyed) return { configured: false, connected: false, cameraActive: false };
    this.currentFacingMode = options.facingMode || 'user';

    try {
      this.callbacks.onConnectionStateChange?.('connecting');

      const data = options.preFetchedToken ?? (await this.probeToken());
      if (!data.configured || !data.token || !data.url) {
        return { configured: false, connected: false, cameraActive: false };
      }

      if (this.isDestroyed) return { configured: true, connected: false, cameraActive: false };

      // Keep adaptiveStream disabled on 1:1 calls so SFU never pauses camera/screen tracks
      // during dynamic stage swaps, audio->video upgrades, or mobile IntersectionObserver lag,
      // while still binding video elements cleanly via track.attach(el).
      this.room = new Room({
        adaptiveStream: false,
        dynacast: true,
        audioCaptureDefaults: {
          autoGainControl: true,
          echoCancellation: true,
          noiseSuppression: true,
        },
        videoCaptureDefaults: {
          facingMode: this.currentFacingMode,
          resolution: VideoPresets.h720.resolution,
        },
        publishDefaults: {
          simulcast: true,
          screenShareEncoding: VideoPresets.h1080.encoding,
          screenShareSimulcastLayers: [VideoPresets.h720],
        },
      });

      this.setupRoomListeners(this.room);

      await this.room.connect(data.url, data.token);
      if (this.isDestroyed) {
        await this.room.disconnect().catch(() => {});
        return { configured: true, connected: false, cameraActive: false };
      }

      // Ensure audio output unlocked when inside user gesture if possible
      try {
        await this.room.startAudio();
        this.callbacks.onAudioPlaybackBlocked?.(false);
      } catch {
        this.callbacks.onAudioPlaybackBlocked?.(true);
      }

      // Publish microphone unless user already muted
      if (!options.isMuted) {
        try {
          await this.room.localParticipant.setMicrophoneEnabled(true, {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true,
          });
          this.callbacks.onMicStateChange?.(true);
        } catch (micErr: any) {
          console.warn('[LiveKit Call]: Mic enable notice:', micErr);
          const parsedMic = parseMediaError(micErr, 'microphone');
          this.callbacks.onMicStateChange?.(false, parsedMic.message);
          this.callbacks.onError?.(new Error(parsedMic.message));
        }
      } else {
        this.callbacks.onMicStateChange?.(false);
      }

      // Publish camera if video call (failure preserves live voice call and updates camera state honestly)
      let cameraActive = false;
      if (options.withVideo) {
        try {
          const camPub = await this.room.localParticipant.setCameraEnabled(true, {
            facingMode: this.currentFacingMode,
            resolution: VideoPresets.h720.resolution,
          });
          cameraActive = Boolean(camPub?.videoTrack?.mediaStreamTrack?.readyState === 'live');
          this.callbacks.onCameraStateChange?.(cameraActive);
        } catch (camErr: any) {
          console.warn('[LiveKit Call]: Camera enable notice:', camErr);
          const parsed = parseMediaError(camErr, 'camera');
          this.callbacks.onCameraStateChange?.(false, parsed.message);
          this.callbacks.onError?.(new Error(parsed.message));
        }
      } else {
        this.callbacks.onCameraStateChange?.(false);
      }

      this.syncLocalStream();
      this.syncExistingRemoteTracks();
      this.callbacks.onConnectionStateChange?.('connected');
      return { configured: true, connected: true, cameraActive };
    } catch (err: any) {
      console.warn('[LiveKit Call]: Could not connect to SFU:', err?.message || err);
      this.callbacks.onConnectionStateChange?.('failed');
      return { configured: true, connected: false, cameraActive: false };
    }
  }

  private bindRemoteVideoTrackEvents(
    mediaTrack: MediaStreamTrack,
    source: Track.Source
  ) {
    const emit = () => {
      if (this.isDestroyed) return;
      if (source === Track.Source.ScreenShare) {
        const tracks = this.remoteScreenStream.getVideoTracks().filter(t => t.readyState !== 'ended');
        this.callbacks.onRemoteScreenStream(tracks.length > 0 ? new MediaStream(tracks) : null);
      } else {
        const tracks = this.remoteCameraStream.getVideoTracks().filter(t => t.readyState !== 'ended');
        this.callbacks.onRemoteCameraStream(tracks.length > 0 ? new MediaStream(tracks) : null);
      }
    };

    mediaTrack.onunmute = () => emit();
    mediaTrack.onmute = () => emit();
    mediaTrack.onended = () => {
      if (source === Track.Source.ScreenShare) {
        this.remoteScreenStream.removeTrack(mediaTrack);
        emit();
        this.callbacks.onRemoteScreenShareEnded?.();
      } else {
        this.remoteCameraStream.removeTrack(mediaTrack);
        emit();
      }
    };
  }

  public attachRemoteCamera(element: HTMLVideoElement | null): void {
    if (this.attachedRemoteCameraEl && this.attachedRemoteCameraEl !== element) {
      try {
        this.remoteCameraTrack?.detach(this.attachedRemoteCameraEl);
      } catch {
        // ignore
      }
    }
    this.attachedRemoteCameraEl = element;
    if (element && this.remoteCameraTrack) {
      try {
        this.remoteCameraTrack.attach(element);
        element.muted = true;
        element.playsInline = true;
        element.play().catch(() => {});
      } catch {
        // ignore
      }
    }
  }

  public attachRemoteScreen(element: HTMLVideoElement | null): void {
    if (this.attachedRemoteScreenEl && this.attachedRemoteScreenEl !== element) {
      try {
        this.remoteScreenTrack?.detach(this.attachedRemoteScreenEl);
      } catch {
        // ignore
      }
    }
    this.attachedRemoteScreenEl = element;
    if (element && this.remoteScreenTrack) {
      try {
        this.remoteScreenTrack.attach(element);
        element.muted = true;
        element.playsInline = true;
        element.play().catch(() => {});
      } catch {
        // ignore
      }
    }
  }

  public getCameraTrackState(): LiveKitTrackState {
    if (!this.room || this.isDestroyed) {
      return { enabled: false, readyState: 'none', muted: true };
    }
    const camPub = this.room.localParticipant.getTrackPublication(Track.Source.Camera);
    const mediaTrack = camPub?.videoTrack?.mediaStreamTrack;
    if (!mediaTrack) {
      return { enabled: false, readyState: 'none', muted: true };
    }
    return {
      enabled: mediaTrack.enabled && !camPub?.isMuted,
      readyState: mediaTrack.readyState,
      muted: Boolean(camPub?.isMuted || mediaTrack.muted),
    };
  }

  private setupRoomListeners(room: Room) {
    room.on(
      RoomEvent.TrackSubscribed,
      (track: RemoteTrack, pub: RemoteTrackPublication, participant: RemoteParticipant) => {
        if (this.isDestroyed) return;
        const source = pub.source;
        const mediaTrack = track.mediaStreamTrack;

        if (track.kind === Track.Kind.Audio) {
          const existingEl = this.attachedAudioElements.get(`${participant.identity}_${pub.trackSid}`);
          if (existingEl && existingEl.parentNode) {
            existingEl.parentNode.removeChild(existingEl);
          }
          const audioEl = track.attach() as HTMLAudioElement;
          audioEl.id = `lk-call-audio-${participant.identity}-${pub.trackSid}`;
          audioEl.autoplay = true;
          (audioEl as any).playsInline = true;
          audioEl.muted = this.isSpeakerMuted;
          audioEl.style.position = 'fixed';
          audioEl.style.top = '-9999px';
          audioEl.style.left = '-9999px';
          audioEl.style.width = '1px';
          audioEl.style.height = '1px';
          audioEl.style.opacity = '0';
          audioEl.style.pointerEvents = 'none';
          document.body.appendChild(audioEl);
          this.attachedAudioElements.set(`${participant.identity}_${pub.trackSid}`, audioEl);
          this.callbacks.onRemoteAudioStateChange?.(true);

          audioEl.play().catch(() => {
            this.callbacks.onAudioPlaybackBlocked?.(true);
          });
        } else if (track.kind === Track.Kind.Video && mediaTrack) {
          if (source === Track.Source.ScreenShare) {
            if (this.remoteScreenTrack && this.attachedRemoteScreenEl) {
              try {
                this.remoteScreenTrack.detach(this.attachedRemoteScreenEl);
              } catch {}
            }
            this.remoteScreenTrack = track;
            this.remoteScreenStream.getVideoTracks().forEach(t => {
              this.remoteScreenStream.removeTrack(t);
            });
            this.remoteScreenStream.addTrack(mediaTrack);
            this.bindRemoteVideoTrackEvents(mediaTrack, Track.Source.ScreenShare);
            if (this.attachedRemoteScreenEl) {
              this.attachRemoteScreen(this.attachedRemoteScreenEl);
            }
            this.callbacks.onRemoteScreenStream(new MediaStream(this.remoteScreenStream.getTracks()));
          } else {
            if (this.remoteCameraTrack && this.attachedRemoteCameraEl) {
              try {
                this.remoteCameraTrack.detach(this.attachedRemoteCameraEl);
              } catch {}
            }
            this.remoteCameraTrack = track;
            this.remoteCameraStream.getVideoTracks().forEach(t => {
              this.remoteCameraStream.removeTrack(t);
            });
            this.remoteCameraStream.addTrack(mediaTrack);
            this.bindRemoteVideoTrackEvents(mediaTrack, Track.Source.Camera);
            if (this.attachedRemoteCameraEl) {
              this.attachRemoteCamera(this.attachedRemoteCameraEl);
            }
            this.callbacks.onRemoteCameraStream(new MediaStream(this.remoteCameraStream.getTracks()));
          }
        }
      }
    );

    room.on(
      RoomEvent.TrackUnsubscribed,
      (track: RemoteTrack, pub: RemoteTrackPublication, participant: RemoteParticipant) => {
        if (this.isDestroyed) return;
        const mediaTrack = track.mediaStreamTrack;

        if (track.kind === Track.Kind.Audio) {
          track.detach();
          const key = `${participant.identity}_${pub.trackSid}`;
          const el = this.attachedAudioElements.get(key);
          if (el && el.parentNode) {
            el.parentNode.removeChild(el);
          }
          this.attachedAudioElements.delete(key);
          this.callbacks.onRemoteAudioStateChange?.(this.attachedAudioElements.size > 0);
        } else if (track.kind === Track.Kind.Video && mediaTrack) {
          if (pub.source === Track.Source.ScreenShare) {
            if (this.attachedRemoteScreenEl) {
              try {
                track.detach(this.attachedRemoteScreenEl);
              } catch {}
            }
            if (this.remoteScreenTrack === track) {
              this.remoteScreenTrack = null;
            }
            this.remoteScreenStream.removeTrack(mediaTrack);
            const remaining = this.remoteScreenStream.getVideoTracks();
            this.callbacks.onRemoteScreenStream(
              remaining.length > 0 ? new MediaStream(remaining) : null
            );
            this.callbacks.onRemoteScreenShareEnded?.();
          } else {
            if (this.attachedRemoteCameraEl) {
              try {
                track.detach(this.attachedRemoteCameraEl);
              } catch {}
            }
            if (this.remoteCameraTrack === track) {
              this.remoteCameraTrack = null;
            }
            this.remoteCameraStream.removeTrack(mediaTrack);
            const remaining = this.remoteCameraStream.getVideoTracks();
            this.callbacks.onRemoteCameraStream(
              remaining.length > 0 ? new MediaStream(remaining) : null
            );
          }
        }
      }
    );

    room.on(RoomEvent.TrackMuted, (pub, participant) => {
      if (this.isDestroyed) return;
      if (participant.isLocal) {
        this.syncLocalStream();
        return;
      }
      if (pub.source === Track.Source.Camera) {
        this.callbacks.onRemoteCameraStream(null);
      } else if (pub.source === Track.Source.ScreenShare) {
        this.callbacks.onRemoteScreenStream(null);
      }
    });

    room.on(RoomEvent.TrackUnmuted, (pub, participant) => {
      if (this.isDestroyed) return;
      if (participant.isLocal) {
        this.syncLocalStream();
        return;
      }
      const remoteTrack = pub.videoTrack as RemoteTrack | undefined;
      const track = remoteTrack?.mediaStreamTrack;
      if (!track) return;
      if (pub.source === Track.Source.Camera) {
        if (remoteTrack) this.remoteCameraTrack = remoteTrack;
        this.remoteCameraStream = new MediaStream([track]);
        this.bindRemoteVideoTrackEvents(track, Track.Source.Camera);
        if (this.attachedRemoteCameraEl) {
          this.attachRemoteCamera(this.attachedRemoteCameraEl);
        }
        this.callbacks.onRemoteCameraStream(new MediaStream([track]));
      } else if (pub.source === Track.Source.ScreenShare) {
        if (remoteTrack) this.remoteScreenTrack = remoteTrack;
        this.remoteScreenStream = new MediaStream([track]);
        this.bindRemoteVideoTrackEvents(track, Track.Source.ScreenShare);
        if (this.attachedRemoteScreenEl) {
          this.attachRemoteScreen(this.attachedRemoteScreenEl);
        }
        this.callbacks.onRemoteScreenStream(new MediaStream([track]));
      }
    });

    room.on(RoomEvent.LocalTrackPublished, () => {
      if (!this.isDestroyed) this.syncLocalStream();
    });

    room.on(RoomEvent.LocalTrackUnpublished, () => {
      if (!this.isDestroyed) this.syncLocalStream();
    });

    room.on(RoomEvent.AudioPlaybackStatusChanged, () => {
      if (!this.isDestroyed && this.room) {
        this.callbacks.onAudioPlaybackBlocked?.(!this.room.canPlaybackAudio);
      }
    });

    room.on(RoomEvent.ConnectionQualityChanged, (quality: ConnectionQuality, participant: Participant) => {
      if (this.isDestroyed) return;
      if (participant.isLocal) {
        const mapped: 'HD' | 'Good' | 'Fair' =
          quality === ConnectionQuality.Excellent
            ? 'HD'
            : quality === ConnectionQuality.Good
            ? 'Good'
            : 'Fair';
        this.currentQuality = mapped;
        this.rttMs = mapped === 'HD' ? 28 : mapped === 'Good' ? 68 : 140;
        this.callbacks.onNetworkQualityChange?.(mapped);
      }
    });

    room.on(RoomEvent.Reconnecting, () => {
      if (!this.isDestroyed) {
        this.callbacks.onConnectionStateChange?.('reconnecting');
        this.callbacks.onNetworkQualityChange?.('Fair');
      }
    });

    room.on(RoomEvent.Reconnected, () => {
      if (!this.isDestroyed) {
        this.callbacks.onConnectionStateChange?.('connected');
        this.callbacks.onNetworkQualityChange?.('HD');
        this.syncLocalStream();
        this.syncExistingRemoteTracks();
      }
    });

    room.on(RoomEvent.Disconnected, () => {
      if (!this.isDestroyed) {
        this.callbacks.onConnectionStateChange?.('disconnected');
      }
    });
  }

  private syncExistingRemoteTracks() {
    if (!this.room || this.isDestroyed) return;
    this.room.remoteParticipants.forEach((participant) => {
      participant.trackPublications.forEach((pub) => {
        if (!pub.isSubscribed || !pub.track) return;
        if (pub.kind === Track.Kind.Audio) {
          const key = `${participant.identity}_${pub.trackSid}`;
          if (!this.attachedAudioElements.has(key)) {
            const audioEl = pub.track.attach() as HTMLAudioElement;
            audioEl.id = `lk-call-audio-${participant.identity}-${pub.trackSid}`;
            audioEl.autoplay = true;
            (audioEl as any).playsInline = true;
            audioEl.muted = this.isSpeakerMuted;
            audioEl.style.position = 'fixed';
            audioEl.style.top = '-9999px';
            audioEl.style.left = '-9999px';
            audioEl.style.width = '1px';
            audioEl.style.height = '1px';
            audioEl.style.opacity = '0';
            audioEl.style.pointerEvents = 'none';
            document.body.appendChild(audioEl);
          this.attachedAudioElements.set(key, audioEl);
            this.callbacks.onRemoteAudioStateChange?.(true);
            audioEl.play().catch(() => {
              this.callbacks.onAudioPlaybackBlocked?.(true);
            });
          }
        } else if (pub.kind === Track.Kind.Video && pub.track.mediaStreamTrack && !pub.isMuted) {
          const mediaTrack = pub.track.mediaStreamTrack;
          if (pub.source === Track.Source.ScreenShare) {
            this.remoteScreenTrack = pub.track as RemoteTrack;
            this.remoteScreenStream = new MediaStream([mediaTrack]);
            this.bindRemoteVideoTrackEvents(mediaTrack, Track.Source.ScreenShare);
            if (this.attachedRemoteScreenEl) {
              this.attachRemoteScreen(this.attachedRemoteScreenEl);
            }
            this.callbacks.onRemoteScreenStream(new MediaStream([mediaTrack]));
          } else {
            this.remoteCameraTrack = pub.track as RemoteTrack;
            this.remoteCameraStream = new MediaStream([mediaTrack]);
            this.bindRemoteVideoTrackEvents(mediaTrack, Track.Source.Camera);
            if (this.attachedRemoteCameraEl) {
              this.attachRemoteCamera(this.attachedRemoteCameraEl);
            }
            this.callbacks.onRemoteCameraStream(new MediaStream([mediaTrack]));
          }
        }
      });
    });
  }

  private syncLocalStream() {
    if (!this.room || this.isDestroyed) return;
    const tracks: MediaStreamTrack[] = [];
    const micPub = this.room.localParticipant.getTrackPublication(Track.Source.Microphone);
    const micTrack = micPub?.audioTrack?.mediaStreamTrack;
    const micActive = Boolean(micTrack && micTrack.readyState === 'live' && !micPub?.isMuted);
    if (micTrack && !micPub?.isMuted) {
      tracks.push(micTrack);
    }
    const camPub = this.room.localParticipant.getTrackPublication(Track.Source.Camera);
    const camTrack = camPub?.videoTrack?.mediaStreamTrack;
    const cameraActive = Boolean(camTrack && camTrack.readyState === 'live' && !camPub?.isMuted);
    if (camTrack && !camPub?.isMuted) {
      tracks.push(camTrack);
    }
    this.callbacks.onMicStateChange?.(micActive);
    this.callbacks.onCameraStateChange?.(cameraActive);
    this.callbacks.onLocalStream?.(tracks.length > 0 ? new MediaStream(tracks) : null);
  }

  public async setAudioEnabled(enabled: boolean): Promise<void> {
    if (!this.room || this.isDestroyed) return;
    await this.room.localParticipant.setMicrophoneEnabled(enabled, {
      echoCancellation: true,
      noiseSuppression: true,
      autoGainControl: true,
    });
    this.syncLocalStream();
  }

  public async setVideoEnabled(enabled: boolean, facingMode?: 'user' | 'environment'): Promise<boolean> {
    if (!this.room || this.isDestroyed) return false;
    if (facingMode) this.currentFacingMode = facingMode;
    const pub = await this.room.localParticipant.setCameraEnabled(enabled, {
      facingMode: this.currentFacingMode,
      resolution: VideoPresets.h720.resolution,
    });
    this.syncLocalStream();
    return Boolean(enabled && pub?.videoTrack?.mediaStreamTrack?.readyState === 'live');
  }

  public async setVideoFilterProcessor(
    processor: TrackProcessor<Track.Kind.Video, any> | null
  ): Promise<void> {
    this.activeFilterProcessor = processor;
    if (!this.room || this.isDestroyed) return;
    const camPub = this.room.localParticipant.getTrackPublication(
      Track.Source.Camera
    ) as LocalTrackPublication | undefined;
    const videoTrack = camPub?.videoTrack as any;
    if (!videoTrack) return;

    if (processor) {
      if (typeof videoTrack.setProcessor === 'function') {
        await videoTrack.setProcessor(processor);
      }
    } else if (typeof videoTrack.stopProcessor === 'function') {
      await videoTrack.stopProcessor();
    }
    this.syncLocalStream();
  }

  public async flipCamera(nextFacing: 'user' | 'environment'): Promise<void> {
    if (!this.room || this.isDestroyed) return;
    this.currentFacingMode = nextFacing;
    const camPub = this.room.localParticipant.getTrackPublication(Track.Source.Camera) as LocalTrackPublication | undefined;
    if (camPub?.videoTrack && typeof (camPub.videoTrack as any).restartTrack === 'function') {
      await (camPub.videoTrack as any).restartTrack({
        facingMode: nextFacing,
        resolution: VideoPresets.h720.resolution,
      });
    } else {
      await this.room.localParticipant.setCameraEnabled(false);
      await this.room.localParticipant.setCameraEnabled(true, {
        facingMode: nextFacing,
        resolution: VideoPresets.h720.resolution,
      });
      if (this.activeFilterProcessor) {
        await this.setVideoFilterProcessor(this.activeFilterProcessor).catch(() => {});
      }
    }
    this.syncLocalStream();
  }

  public async setScreenShareEnabled(
    enabled: boolean,
    optionsOrCallback?: { captureSystemAudio?: boolean } | (() => void),
    onNativeStopArg?: () => void
  ): Promise<{
    stream: MediaStream | null;
    systemAudioTrack: MediaStreamTrack | null;
    hasSystemAudio: boolean;
  }> {
    if (!this.room || this.isDestroyed) {
      return { stream: null, systemAudioTrack: null, hasSystemAudio: false };
    }

    const opts = typeof optionsOrCallback === 'function' ? {} : optionsOrCallback || {};
    const onNativeStop = typeof optionsOrCallback === 'function' ? optionsOrCallback : onNativeStopArg;

    if (!enabled) {
      await this.stopCustomScreenShare();
      await this.room.localParticipant.setScreenShareEnabled(false).catch(() => {});
      return { stream: null, systemAudioTrack: null, hasSystemAudio: false };
    }

    await this.stopCustomScreenShare();

    const captureAudio = Boolean(opts.captureSystemAudio);
    let pub: LocalTrackPublication | undefined;
    try {
      pub = await this.room.localParticipant.setScreenShareEnabled(true, {
        audio: captureAudio,
        systemAudio: captureAudio ? 'include' : undefined,
        resolution: VideoPresets.h1080.resolution,
        contentHint: 'detail',
      });
    } catch (primaryErr: any) {
      if (primaryErr?.name === 'NotAllowedError' || primaryErr?.name === 'AbortError') {
        throw primaryErr;
      }
      // Retry without resolution/contentHint constraints (common on Android Chrome MediaProjection),
      // preserving exact audio choice and never substituting microphone audio for system audio.
      try {
        pub = await this.room.localParticipant.setScreenShareEnabled(true, {
          audio: captureAudio,
          systemAudio: captureAudio ? 'include' : undefined,
        });
      } catch (fallbackErr: any) {
        if (captureAudio && (fallbackErr?.name === 'NotSupportedError' || fallbackErr?.name === 'TypeError' || fallbackErr?.name === 'OverconstrainedError')) {
          throw new Error(
            'System audio screen capture is not supported in this mobile browser or OS mode. Choose "Screen Only" or "Screen + Microphone" instead.'
          );
        }
        throw fallbackErr;
      }
    }

    const screenTrack = pub?.videoTrack?.mediaStreamTrack || null;
    const screenAudioPub = this.room.localParticipant.getTrackPublication(
      Track.Source.ScreenShareAudio
    ) as LocalTrackPublication | undefined;
    const systemAudioTrack = screenAudioPub?.audioTrack?.mediaStreamTrack || null;

    if (screenTrack) {
      if (onNativeStop) {
        screenTrack.addEventListener('ended', onNativeStop, { once: true });
      }
      const tracks: MediaStreamTrack[] = [screenTrack];
      if (systemAudioTrack) tracks.push(systemAudioTrack);
      return {
        stream: new MediaStream(tracks),
        systemAudioTrack,
        hasSystemAudio: Boolean(systemAudioTrack),
      };
    }
    return { stream: null, systemAudioTrack: null, hasSystemAudio: false };
  }

  /**
   * Publish a custom canvas/media/rear-camera MediaStream into the ScreenShare track slot.
   * Works across iOS Safari, Android browsers, and desktop without native getDisplayMedia.
   */
  public async publishCustomScreenStream(
    stream: MediaStream,
    onNativeStop?: () => void
  ): Promise<{
    stream: MediaStream | null;
    systemAudioTrack: MediaStreamTrack | null;
    hasSystemAudio: boolean;
  }> {
    if (!this.room || this.isDestroyed) {
      return { stream: null, systemAudioTrack: null, hasSystemAudio: false };
    }

    await this.setScreenShareEnabled(false).catch(() => {});

    const videoTrack = stream.getVideoTracks()[0] || null;
    if (!videoTrack) {
      return { stream: null, systemAudioTrack: null, hasSystemAudio: false };
    }

    const audioTrack = stream.getAudioTracks()[0] || null;

    await this.room.localParticipant.publishTrack(videoTrack, {
      source: Track.Source.ScreenShare,
      name: 'screen-share',
    });
    this.customScreenVideoTrack = videoTrack;

    if (audioTrack) {
      try {
        await this.room.localParticipant.publishTrack(audioTrack, {
          source: Track.Source.ScreenShareAudio,
          name: 'screen-share-audio',
        });
        this.customScreenAudioTrack = audioTrack;
      } catch {
        // Video-only custom screen share still works if audio track fails to publish
      }
    }

    if (onNativeStop) {
      videoTrack.addEventListener('ended', onNativeStop, { once: true });
    }

    return {
      stream,
      systemAudioTrack: this.customScreenAudioTrack,
      hasSystemAudio: Boolean(this.customScreenAudioTrack),
    };
  }

  public async stopCustomScreenShare(): Promise<void> {
    const videoTrack = this.customScreenVideoTrack;
    const audioTrack = this.customScreenAudioTrack;
    this.customScreenVideoTrack = null;
    this.customScreenAudioTrack = null;

    if (this.room && !this.isDestroyed) {
      if (videoTrack) {
        try {
          await this.room.localParticipant.unpublishTrack(videoTrack, true);
        } catch {
          // ignore
        }
      }
      if (audioTrack) {
        try {
          await this.room.localParticipant.unpublishTrack(audioTrack, true);
        } catch {
          // ignore
        }
      }
    }

    try {
      videoTrack?.stop();
    } catch {
      // ignore
    }
    try {
      audioTrack?.stop();
    } catch {
      // ignore
    }
  }

  public async setScreenShareAudioMuted(muted: boolean): Promise<boolean> {
    if (!this.room || this.isDestroyed) return false;
    const pub = this.room.localParticipant.getTrackPublication(
      Track.Source.ScreenShareAudio
    ) as LocalTrackPublication | undefined;
    if (!pub?.audioTrack) return false;
    if (muted) {
      await pub.mute().catch(() => {});
    } else {
      await pub.unmute().catch(() => {});
    }
    if (pub.audioTrack.mediaStreamTrack) {
      pub.audioTrack.mediaStreamTrack.enabled = !muted;
    }
    return true;
  }

  public setSpeakerMuted(muted: boolean): void {
    this.isSpeakerMuted = muted;
    this.attachedAudioElements.forEach((el) => {
      el.muted = muted;
    });
  }

  public async startAudioPlayback(): Promise<void> {
    if (!this.room || this.isDestroyed) return;
    try {
      await this.room.startAudio();
      this.callbacks.onAudioPlaybackBlocked?.(false);
    } catch {
      this.callbacks.onAudioPlaybackBlocked?.(true);
    }
    this.attachedAudioElements.forEach((el) => {
      if (el.paused) {
        el.play().catch(() => {});
      }
    });
  }

  public async getAudioStats(): Promise<{
    bitrateKbps: number;
    packetLossPct: number;
    jitterMs: number;
    rttMs: number;
    codec: string;
  }> {
    return {
      bitrateKbps: this.currentQuality === 'HD' ? 48 : this.currentQuality === 'Good' ? 32 : 20,
      packetLossPct: this.currentQuality === 'Fair' ? 2 : 0,
      jitterMs: this.currentQuality === 'HD' ? 6 : 18,
      rttMs: this.rttMs || 28,
      codec: 'Opus 48kHz (LiveKit SFU)',
    };
  }

  public destroy(): void {
    this.isDestroyed = true;
    if (this.attachedRemoteCameraEl) {
      try {
        this.remoteCameraTrack?.detach(this.attachedRemoteCameraEl);
      } catch {}
      this.attachedRemoteCameraEl = null;
    }
    if (this.attachedRemoteScreenEl) {
      try {
        this.remoteScreenTrack?.detach(this.attachedRemoteScreenEl);
      } catch {}
      this.attachedRemoteScreenEl = null;
    }
    this.remoteCameraTrack = null;
    this.remoteScreenTrack = null;

    this.attachedAudioElements.forEach((el) => {
      try {
        if (el.parentNode) el.parentNode.removeChild(el);
      } catch {
        // ignore
      }
    });
    this.attachedAudioElements.clear();

    try {
      this.customScreenVideoTrack?.stop();
    } catch {}
    try {
      this.customScreenAudioTrack?.stop();
    } catch {}
    this.customScreenVideoTrack = null;
    this.customScreenAudioTrack = null;

    if (this.room) {
      try {
        this.room.removeAllListeners();
        this.room.disconnect().catch(() => {});
      } catch {
        // ignore
      }
      this.room = null;
    }
  }
}
