/**
 * Daily.co WebRTC / SFU 1:1 Call Manager
 * Provides cross-device audio, camera video, and screen sharing across
 * Android, iPhone/iPad (iOS Safari), and Desktop browsers using @daily-co/daily-js.
 */
import DailyIframe, {
  DailyCall,
  DailyEventObjectCameraError,
  DailyEventObjectFatalError,
  DailyEventObjectNetworkQualityEvent,
  DailyEventObjectNonFatalError,
  DailyEventObjectParticipant,
  DailyEventObjectParticipantLeft,
  DailyEventObjectTrack,
  DailyParticipant,
} from '@daily-co/daily-js';
import { auth } from './firebase';
import { parseMediaError } from './mediaDeviceService';
import type {
  CallManagerCallbacks as LiveKitCallCallbacks,
  CallTrackState as LiveKitTrackState,
} from './callTypes';

export interface DailyProbeResult {
  configured: boolean;
  token?: string;
  url?: string;
  roomName?: string;
  domain?: string;
  reason?: string;
  error?: string;
}

export class DailyCallManager {
  private callObj: DailyCall | null = null;
  private callId: string;
  private roomId: string;
  private userId: string;
  private userName: string;
  private callbacks: LiveKitCallCallbacks;
  private isDestroyed = false;

  private attachedAudioElements: Map<string, HTMLAudioElement> = new Map();
  private attachedRemoteCameraEl: HTMLVideoElement | null = null;
  private attachedRemoteScreenEl: HTMLVideoElement | null = null;
  private remoteCameraTrack: MediaStreamTrack | null = null;
  private remoteScreenTrack: MediaStreamTrack | null = null;
  private remoteCameraStream: MediaStream = new MediaStream();
  private remoteScreenStream: MediaStream = new MediaStream();

  private currentFacingMode: 'user' | 'environment' = 'user';
  private isSpeakerMuted = false;
  private currentQuality: 'HD' | 'Good' | 'Fair' = 'HD';
  private rttMs = 0;

  private customScreenStream: MediaStream | null = null;
  private customScreenVideoTrack: MediaStreamTrack | null = null;
  private customScreenAudioTrack: MediaStreamTrack | null = null;
  private localScreenStopCallback: (() => void) | null = null;
  private pendingScreenShareResolve:
    | ((res: { stream: MediaStream | null; systemAudioTrack: MediaStreamTrack | null; hasSystemAudio: boolean }) => void)
    | null = null;
  private pendingScreenShareReject: ((err: Error) => void) | null = null;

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
   * Check whether Daily.co is configured and mint a scoped room + meeting token
   * on the backend without touching hardware camera/microphone devices.
   */
  public async probeToken(): Promise<DailyProbeResult> {
    if (this.isDestroyed) return { configured: false };
    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (auth.currentUser) {
        try {
          const idToken = await auth.currentUser.getIdToken();
          headers['Authorization'] = `Bearer ${idToken}`;
        } catch {
          // non-fatal; server enforces auth and responds cleanly
        }
      }

      const res = await fetch('/api/daily/token', {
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

      let data: any = null;
      try {
        data = await res.json();
      } catch {
        return { configured: false, error: `Invalid server response (${res.status})` };
      }

      if (!res.ok) {
        return {
          configured: Boolean(data?.configured),
          reason: data?.reason,
          error: data?.error || `Daily token request failed (${res.status})`,
        };
      }

      const resolvedUrl = data?.roomUrl || data?.url;
      if (!data?.configured || !data?.token || !resolvedUrl) {
        return {
          configured: false,
          reason: data?.reason || 'daily_not_configured',
          domain: data?.domain,
        };
      }

      return {
        configured: true,
        token: data.token,
        url: resolvedUrl,
        roomName: data.roomName,
        domain: data.domain,
      };
    } catch (err: any) {
      return { configured: false, error: err?.message || 'Network error probing Daily endpoint' };
    }
  }

  /**
   * Join the Daily room and publish local audio (+ camera if video call).
   * Failure to capture camera preserves live voice calling.
   */
  public async connectAndStart(options: {
    withVideo: boolean;
    facingMode?: 'user' | 'environment';
    isMuted?: boolean;
    preFetchedToken?: DailyProbeResult;
  }): Promise<{ configured: boolean; connected: boolean; cameraActive: boolean }> {
    if (this.isDestroyed) return { configured: false, connected: false, cameraActive: false };
    this.currentFacingMode = options.facingMode || 'user';

    try {
      this.callbacks.onConnectionStateChange?.('connecting');

      const data = options.preFetchedToken ?? (await this.probeToken());
      if (!data.configured || !data.token || !data.url) {
        return { configured: false, connected: false, cameraActive: false };
      }

      if (this.isDestroyed) {
        return { configured: true, connected: false, cameraActive: false };
      }

      const callObj = DailyIframe.createCallObject({
        strictMode: false,
      });
      this.callObj = callObj;
      this.setupEventListeners(callObj);

      const joinWithVideo = Boolean(options.withVideo);
      const joinStartMuted = Boolean(options.isMuted);

      try {
        await callObj.join({
          url: data.url,
          token: data.token,
          userName: this.userName,
          subscribeToTracksAutomatically: true,
          audioSource: !joinStartMuted,
          videoSource: joinWithVideo,
          startAudioOff: joinStartMuted,
          startVideoOff: !joinWithVideo,
          inputSettings: {
            audio: {
              settings: {
                echoCancellation: true,
                noiseSuppression: true,
                autoGainControl: true,
              },
            },
            ...(joinWithVideo
              ? {
                  video: {
                    settings: {
                      facingMode: this.currentFacingMode,
                      width: { ideal: 1280 },
                      height: { ideal: 720 },
                    },
                  },
                }
              : {}),
          },
        });
      } catch (joinErr: any) {
        // Retry audio-only if camera acquisition prevented joining
        if (joinWithVideo && !this.isDestroyed) {
          const parsed = parseMediaError(joinErr, 'camera');
          this.callbacks.onCameraStateChange?.(false, parsed.message);
          await callObj.join({
            url: data.url,
            token: data.token,
            userName: this.userName,
            subscribeToTracksAutomatically: true,
            audioSource: !joinStartMuted,
            videoSource: false,
            startAudioOff: joinStartMuted,
            startVideoOff: true,
          });
        } else {
          throw joinErr;
        }
      }

      if (this.isDestroyed) {
        await this.cleanupCallObject(callObj);
        return { configured: true, connected: false, cameraActive: false };
      }

      this.syncLocalState();
      this.syncAllRemoteParticipants();

      const localCamState = this.getCameraTrackState();
      const cameraActive = localCamState.enabled && localCamState.readyState === 'live';

      this.callbacks.onConnectionStateChange?.('connected');
      return { configured: true, connected: true, cameraActive };
    } catch (err: any) {
      console.warn('[Daily Call]: Could not connect:', err?.message || err);
      this.callbacks.onConnectionStateChange?.('failed');
      if (this.callObj) {
        const toClean = this.callObj;
        this.callObj = null;
        await this.cleanupCallObject(toClean);
      }
      return { configured: true, connected: false, cameraActive: false };
    }
  }

  private setupEventListeners(callObj: DailyCall) {
    callObj.on('track-started', (ev: DailyEventObjectTrack) => {
      if (this.isDestroyed || !ev) return;
      const participant = ev.participant;
      if (!participant) return;

      if (participant.local) {
        this.syncLocalState();
        if (ev.type === 'screenVideo' && this.pendingScreenShareResolve) {
          this.resolvePendingScreenShare(participant);
        }
        return;
      }

      this.handleRemoteTrackStarted(participant, ev.track, ev.type);
    });

    callObj.on('track-stopped', (ev: DailyEventObjectTrack) => {
      if (this.isDestroyed || !ev) return;
      const participant = ev.participant;
      if (!participant || participant.local) {
        if (participant?.local) {
          this.syncLocalState();
        }
        return;
      }

      this.handleRemoteTrackStopped(participant, ev.track, ev.type);
    });

    callObj.on('participant-updated', (ev: DailyEventObjectParticipant) => {
      if (this.isDestroyed || !ev?.participant) return;
      if (ev.participant.local) {
        this.syncLocalState();
      } else {
        this.syncRemoteParticipant(ev.participant);
      }
    });

    callObj.on('participant-left', (ev: DailyEventObjectParticipantLeft) => {
      if (this.isDestroyed || !ev?.participant) return;
      this.removeParticipantAudioElements(ev.participant.session_id);
      this.syncAllRemoteParticipants();
    });

    callObj.on('local-screen-share-started', () => {
      if (this.isDestroyed) return;
      const localP = this.callObj?.participants()?.local;
      if (localP && this.pendingScreenShareResolve) {
        this.resolvePendingScreenShare(localP);
      }
    });

    callObj.on('local-screen-share-stopped', () => {
      if (this.isDestroyed) return;
      const cb = this.localScreenStopCallback;
      this.localScreenStopCallback = null;
      if (cb) cb();
    });

    callObj.on('local-screen-share-canceled', () => {
      if (this.pendingScreenShareReject) {
        const reject = this.pendingScreenShareReject;
        this.clearPendingScreenShare();
        const err = new Error('Screen sharing permission was cancelled.');
        err.name = 'NotAllowedError';
        reject(err);
      }
    });

    callObj.on('camera-error', (ev: DailyEventObjectCameraError) => {
      if (this.isDestroyed) return;
      const msg = ev?.errorMsg?.errorMsg || ev?.error?.msg || 'Camera or microphone error.';
      const audioOk = ev?.errorMsg?.audioOk;
      const videoOk = ev?.errorMsg?.videoOk;
      if (videoOk === false) {
        this.callbacks.onCameraStateChange?.(false, msg);
      }
      if (audioOk === false) {
        this.callbacks.onMicStateChange?.(false, msg);
      }
      this.callbacks.onError?.(new Error(msg));
    });

    callObj.on('network-quality-change', (ev: DailyEventObjectNetworkQualityEvent) => {
      if (this.isDestroyed || !ev) return;
      const mapped: 'HD' | 'Good' | 'Fair' =
        ev.networkState === 'good'
          ? 'HD'
          : ev.networkState === 'warning'
          ? 'Good'
          : ev.networkState === 'bad'
          ? 'Fair'
          : this.currentQuality;
      this.currentQuality = mapped;
      const statsData = ev.stats as any;
      if (statsData?.latest?.networkRoundTripTime) {
        this.rttMs = Math.round(statsData.latest.networkRoundTripTime);
      } else if (statsData?.averageNetworkRoundTripTime) {
        this.rttMs = Math.round(statsData.averageNetworkRoundTripTime);
      }
      this.callbacks.onNetworkQualityChange?.(mapped);
    });

    callObj.on('network-connection', (ev) => {
      if (this.isDestroyed || !ev) return;
      if (ev.event === 'interrupted') {
        this.callbacks.onConnectionStateChange?.('reconnecting');
        this.callbacks.onNetworkQualityChange?.('Fair');
      } else if (ev.event === 'connected') {
        this.callbacks.onConnectionStateChange?.('connected');
      }
    });

    callObj.on('nonfatal-error', (ev: DailyEventObjectNonFatalError) => {
      if (this.isDestroyed) return;
      if (ev?.type === 'screen-share-error' && this.pendingScreenShareReject) {
        const reject = this.pendingScreenShareReject;
        this.clearPendingScreenShare();
        const err = new Error(ev.errorMsg || 'Screen sharing error.');
        if (/permission|denied|notallowed/i.test(err.message)) {
          err.name = 'NotAllowedError';
        } else if (/not supported|unavailable/i.test(err.message)) {
          err.name = 'NotSupportedError';
        }
        reject(err);
      }
    });

    callObj.on('error', (ev: DailyEventObjectFatalError) => {
      if (this.isDestroyed) return;
      const msg = ev?.errorMsg || ev?.error?.msg || 'Daily call connection error.';
      if (this.pendingScreenShareReject) {
        const reject = this.pendingScreenShareReject;
        this.clearPendingScreenShare();
        reject(new Error(msg));
        return;
      }
      this.callbacks.onConnectionStateChange?.('failed');
      this.callbacks.onError?.(new Error(msg));
    });

    callObj.on('left-meeting', () => {
      if (!this.isDestroyed) {
        this.callbacks.onConnectionStateChange?.('disconnected');
      }
    });
  }

  private clearPendingScreenShare() {
    this.pendingScreenShareResolve = null;
    this.pendingScreenShareReject = null;
  }

  private resolvePendingScreenShare(localParticipant: DailyParticipant) {
    const resolve = this.pendingScreenShareResolve;
    if (!resolve) return;

    const screenVideo =
      localParticipant.tracks?.screenVideo?.persistentTrack ||
      localParticipant.tracks?.screenVideo?.track ||
      this.customScreenVideoTrack ||
      null;
    const screenAudio =
      localParticipant.tracks?.screenAudio?.persistentTrack ||
      localParticipant.tracks?.screenAudio?.track ||
      this.customScreenAudioTrack ||
      null;

    if (!screenVideo) return;

    this.clearPendingScreenShare();
    const tracks: MediaStreamTrack[] = [screenVideo];
    if (screenAudio) tracks.push(screenAudio);

    if (this.localScreenStopCallback) {
      const stopCb = this.localScreenStopCallback;
      screenVideo.addEventListener('ended', stopCb, { once: true });
    }

    resolve({
      stream: new MediaStream(tracks),
      systemAudioTrack: screenAudio,
      hasSystemAudio: Boolean(screenAudio),
    });
  }

  private handleRemoteTrackStarted(
    participant: DailyParticipant,
    track: MediaStreamTrack,
    type: string
  ) {
    if (!track) return;

    if (type === 'audio' || type === 'screenAudio') {
      const key = `${participant.session_id}_${type}`;
      this.attachOrUpdateAudioElement(key, track);
      this.callbacks.onRemoteAudioStateChange?.(this.attachedAudioElements.size > 0);
      return;
    }

    if (type === 'screenVideo') {
      this.remoteScreenTrack = track;
      this.remoteScreenStream = new MediaStream([track]);
      this.bindRemoteVideoTrackEvents(track, 'screenVideo');
      if (this.attachedRemoteScreenEl) {
        this.attachRemoteScreen(this.attachedRemoteScreenEl);
      }
      this.callbacks.onRemoteScreenStream(new MediaStream([track]));
      return;
    }

    if (type === 'video') {
      this.remoteCameraTrack = track;
      this.remoteCameraStream = new MediaStream([track]);
      this.bindRemoteVideoTrackEvents(track, 'video');
      if (this.attachedRemoteCameraEl) {
        this.attachRemoteCamera(this.attachedRemoteCameraEl);
      }
      this.callbacks.onRemoteCameraStream(new MediaStream([track]));
    }
  }

  private handleRemoteTrackStopped(
    participant: DailyParticipant,
    track: MediaStreamTrack,
    type: string
  ) {
    if (type === 'audio' || type === 'screenAudio') {
      const key = `${participant.session_id}_${type}`;
      this.removeAudioElement(key);
      this.callbacks.onRemoteAudioStateChange?.(this.attachedAudioElements.size > 0);
      return;
    }

    if (type === 'screenVideo') {
      if (this.remoteScreenTrack === track) {
        this.remoteScreenTrack = null;
      }
      this.remoteScreenStream.getVideoTracks().forEach((t) => {
        if (t === track || t.id === track?.id) {
          this.remoteScreenStream.removeTrack(t);
        }
      });
      if (this.attachedRemoteScreenEl && this.remoteScreenStream.getVideoTracks().length === 0) {
        try {
          this.attachedRemoteScreenEl.srcObject = null;
        } catch {}
      }
      const remaining = this.remoteScreenStream.getVideoTracks();
      this.callbacks.onRemoteScreenStream(remaining.length > 0 ? new MediaStream(remaining) : null);
      if (remaining.length === 0) {
        this.callbacks.onRemoteScreenShareEnded?.();
      }
      return;
    }

    if (type === 'video') {
      if (this.remoteCameraTrack === track) {
        this.remoteCameraTrack = null;
      }
      this.remoteCameraStream.getVideoTracks().forEach((t) => {
        if (t === track || t.id === track?.id) {
          this.remoteCameraStream.removeTrack(t);
        }
      });
      if (this.attachedRemoteCameraEl && this.remoteCameraStream.getVideoTracks().length === 0) {
        try {
          this.attachedRemoteCameraEl.srcObject = null;
        } catch {}
      }
      const remaining = this.remoteCameraStream.getVideoTracks();
      this.callbacks.onRemoteCameraStream(remaining.length > 0 ? new MediaStream(remaining) : null);
    }
  }

  private attachOrUpdateAudioElement(key: string, track: MediaStreamTrack) {
    let audioEl = this.attachedAudioElements.get(key);
    if (!audioEl) {
      audioEl = document.createElement('audio');
      audioEl.id = `daily-call-audio-${key}`;
      audioEl.autoplay = true;
      (audioEl as any).playsInline = true;
      audioEl.style.position = 'fixed';
      audioEl.style.top = '-9999px';
      audioEl.style.left = '-9999px';
      audioEl.style.width = '1px';
      audioEl.style.height = '1px';
      audioEl.style.opacity = '0';
      audioEl.style.pointerEvents = 'none';
      document.body.appendChild(audioEl);
      this.attachedAudioElements.set(key, audioEl);
    }

    const existing = audioEl.srcObject as MediaStream | null;
    const currentTrack = existing?.getAudioTracks?.()[0];
    if (currentTrack?.id !== track.id) {
      audioEl.srcObject = new MediaStream([track]);
    }
    audioEl.muted = this.isSpeakerMuted;
    audioEl.play().catch(() => {
      this.callbacks.onAudioPlaybackBlocked?.(true);
    });
  }

  private removeAudioElement(key: string) {
    const el = this.attachedAudioElements.get(key);
    if (el) {
      try {
        el.pause();
        el.srcObject = null;
        if (el.parentNode) el.parentNode.removeChild(el);
      } catch {
        // ignore
      }
      this.attachedAudioElements.delete(key);
    }
  }

  private removeParticipantAudioElements(sessionId: string) {
    for (const key of Array.from(this.attachedAudioElements.keys())) {
      if (key.startsWith(`${sessionId}_`)) {
        this.removeAudioElement(key);
      }
    }
    this.callbacks.onRemoteAudioStateChange?.(this.attachedAudioElements.size > 0);
  }

  private bindRemoteVideoTrackEvents(mediaTrack: MediaStreamTrack, kind: 'video' | 'screenVideo') {
    const emit = () => {
      if (this.isDestroyed) return;
      if (kind === 'screenVideo') {
        const tracks = this.remoteScreenStream.getVideoTracks().filter((t) => t.readyState !== 'ended');
        this.callbacks.onRemoteScreenStream(tracks.length > 0 ? new MediaStream(tracks) : null);
      } else {
        const tracks = this.remoteCameraStream.getVideoTracks().filter((t) => t.readyState !== 'ended');
        this.callbacks.onRemoteCameraStream(tracks.length > 0 ? new MediaStream(tracks) : null);
      }
    };

    mediaTrack.onunmute = () => emit();
    mediaTrack.onmute = () => emit();
    mediaTrack.onended = () => {
      if (kind === 'screenVideo') {
        this.remoteScreenStream.removeTrack(mediaTrack);
        emit();
        this.callbacks.onRemoteScreenShareEnded?.();
      } else {
        this.remoteCameraStream.removeTrack(mediaTrack);
        emit();
      }
    };
  }

  private syncRemoteParticipant(participant: DailyParticipant) {
    if (participant.local || this.isDestroyed) return;
    const tracks = participant.tracks;

    const audioTrack = tracks.audio?.persistentTrack || tracks.audio?.track;
    if (tracks.audio?.state === 'playable' && audioTrack) {
      this.attachOrUpdateAudioElement(`${participant.session_id}_audio`, audioTrack);
    } else if (tracks.audio?.state === 'off' || tracks.audio?.state === 'blocked') {
      this.removeAudioElement(`${participant.session_id}_audio`);
    }

    const screenAudioTrack = tracks.screenAudio?.persistentTrack || tracks.screenAudio?.track;
    if (tracks.screenAudio?.state === 'playable' && screenAudioTrack) {
      this.attachOrUpdateAudioElement(`${participant.session_id}_screenAudio`, screenAudioTrack);
    } else if (tracks.screenAudio?.state === 'off') {
      this.removeAudioElement(`${participant.session_id}_screenAudio`);
    }

    this.callbacks.onRemoteAudioStateChange?.(this.attachedAudioElements.size > 0);

    const videoTrack = tracks.video?.persistentTrack || tracks.video?.track;
    if ((tracks.video?.state === 'playable' || tracks.video?.state === 'sendable') && videoTrack) {
      if (this.remoteCameraTrack?.id !== videoTrack.id) {
        this.remoteCameraTrack = videoTrack;
        this.remoteCameraStream = new MediaStream([videoTrack]);
        this.bindRemoteVideoTrackEvents(videoTrack, 'video');
        if (this.attachedRemoteCameraEl) {
          this.attachRemoteCamera(this.attachedRemoteCameraEl);
        }
        this.callbacks.onRemoteCameraStream(new MediaStream([videoTrack]));
      }
    } else if (tracks.video?.state === 'off') {
      this.remoteCameraTrack = null;
      this.remoteCameraStream = new MediaStream();
      this.callbacks.onRemoteCameraStream(null);
    }

    const screenVideoTrack = tracks.screenVideo?.persistentTrack || tracks.screenVideo?.track;
    if ((tracks.screenVideo?.state === 'playable' || tracks.screenVideo?.state === 'sendable') && screenVideoTrack) {
      if (this.remoteScreenTrack?.id !== screenVideoTrack.id) {
        this.remoteScreenTrack = screenVideoTrack;
        this.remoteScreenStream = new MediaStream([screenVideoTrack]);
        this.bindRemoteVideoTrackEvents(screenVideoTrack, 'screenVideo');
        if (this.attachedRemoteScreenEl) {
          this.attachRemoteScreen(this.attachedRemoteScreenEl);
        }
        this.callbacks.onRemoteScreenStream(new MediaStream([screenVideoTrack]));
      }
    } else if (tracks.screenVideo?.state === 'off' && this.remoteScreenTrack) {
      this.remoteScreenTrack = null;
      this.remoteScreenStream = new MediaStream();
      this.callbacks.onRemoteScreenStream(null);
      this.callbacks.onRemoteScreenShareEnded?.();
    }
  }

  private syncAllRemoteParticipants() {
    if (!this.callObj || this.isDestroyed) return;
    const all = this.callObj.participants();
    let hasAnyRemoteScreen = false;
    let hasAnyRemoteCam = false;

    Object.values(all).forEach((p) => {
      if (!p || p.local) return;
      this.syncRemoteParticipant(p);
      if (p.tracks?.screenVideo?.state === 'playable') hasAnyRemoteScreen = true;
      if (p.tracks?.video?.state === 'playable') hasAnyRemoteCam = true;
    });

    if (!hasAnyRemoteCam && this.remoteCameraStream.getVideoTracks().length === 0) {
      this.callbacks.onRemoteCameraStream(null);
    }
    if (!hasAnyRemoteScreen && this.remoteScreenStream.getVideoTracks().length === 0) {
      this.callbacks.onRemoteScreenStream(null);
    }
  }

  private syncLocalState() {
    if (!this.callObj || this.isDestroyed) return;
    const localP = this.callObj.participants()?.local;
    if (!localP) return;

    const audioTrack = localP.tracks?.audio?.persistentTrack || localP.tracks?.audio?.track;
    const videoTrack = localP.tracks?.video?.persistentTrack || localP.tracks?.video?.track;
    const audioPlayable = Boolean(
      localP.audio && audioTrack && audioTrack.readyState === 'live' && audioTrack.enabled
    );
    const videoPlayable = Boolean(
      localP.video && videoTrack && videoTrack.readyState === 'live' && videoTrack.enabled
    );

    const streamTracks: MediaStreamTrack[] = [];
    if (audioTrack && localP.audio && audioTrack.readyState === 'live') {
      streamTracks.push(audioTrack);
    }
    if (videoTrack && localP.video && videoTrack.readyState === 'live') {
      streamTracks.push(videoTrack);
    }

    if (localP.tracks?.audio?.blocked?.byPermissions) {
      this.callbacks.onMicStateChange?.(false, 'Microphone permission blocked.');
    } else if (localP.tracks?.audio?.blocked?.byDeviceMissing) {
      this.callbacks.onMicStateChange?.(false, 'No microphone device found.');
    } else {
      this.callbacks.onMicStateChange?.(audioPlayable);
    }

    if (localP.tracks?.video?.blocked?.byPermissions) {
      this.callbacks.onCameraStateChange?.(false, 'Camera permission blocked.');
    } else if (localP.tracks?.video?.blocked?.byDeviceMissing) {
      this.callbacks.onCameraStateChange?.(false, 'No camera device found.');
    } else {
      this.callbacks.onCameraStateChange?.(videoPlayable);
    }

    this.callbacks.onLocalStream?.(streamTracks.length > 0 ? new MediaStream(streamTracks) : null);
  }

  public attachRemoteCamera(element: HTMLVideoElement | null): void {
    this.attachedRemoteCameraEl = element;
    if (!element) return;
    if (this.remoteCameraTrack && this.remoteCameraTrack.readyState === 'live') {
      const current = element.srcObject as MediaStream | null;
      if (!current || current.getVideoTracks()[0]?.id !== this.remoteCameraTrack.id) {
        element.srcObject = new MediaStream([this.remoteCameraTrack]);
      }
      element.muted = true;
      element.playsInline = true;
      element.play().catch(() => {});
    } else {
      element.srcObject = null;
    }
  }

  public attachRemoteScreen(element: HTMLVideoElement | null): void {
    this.attachedRemoteScreenEl = element;
    if (!element) return;
    if (this.remoteScreenTrack && this.remoteScreenTrack.readyState === 'live') {
      const current = element.srcObject as MediaStream | null;
      if (!current || current.getVideoTracks()[0]?.id !== this.remoteScreenTrack.id) {
        element.srcObject = new MediaStream([this.remoteScreenTrack]);
      }
      element.muted = true;
      element.playsInline = true;
      element.play().catch(() => {});
    } else {
      element.srcObject = null;
    }
  }

  public getCameraTrackState(): LiveKitTrackState {
    if (!this.callObj || this.isDestroyed) {
      return { enabled: false, readyState: 'none', muted: true };
    }
    const localP = this.callObj.participants()?.local;
    const videoState = localP?.tracks?.video;
    const mediaTrack = videoState?.persistentTrack || videoState?.track;
    if (!mediaTrack) {
      return { enabled: false, readyState: 'none', muted: true };
    }
    const enabled = Boolean(localP?.video && mediaTrack.enabled);
    return {
      enabled,
      readyState: mediaTrack.readyState,
      muted: !enabled || mediaTrack.muted,
    };
  }

  public async setAudioEnabled(enabled: boolean): Promise<void> {
    if (!this.callObj || this.isDestroyed) return;
    if (enabled) {
      const localAudio = this.callObj.participants()?.local?.tracks?.audio;
      if (!localAudio?.persistentTrack && !localAudio?.track) {
        await this.callObj.setInputDevicesAsync({ audioDeviceId: null }).catch(() => {});
      }
      this.callObj.setLocalAudio(true);
    } else {
      this.callObj.setLocalAudio(false);
    }
    this.syncLocalState();
  }

  public async setVideoEnabled(enabled: boolean, facingMode?: 'user' | 'environment'): Promise<boolean> {
    if (!this.callObj || this.isDestroyed) return false;
    if (facingMode) this.currentFacingMode = facingMode;

    if (!enabled) {
      this.callObj.setLocalVideo(false, { discardTrack: true });
      this.syncLocalState();
      return false;
    }

    try {
      await this.callObj.updateInputSettings({
        video: {
          settings: {
            facingMode: this.currentFacingMode,
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
        },
      });
    } catch {
      // Non-fatal if browser doesn't accept facingMode constraints pre-capture
    }

    const localVideo = this.callObj.participants()?.local?.tracks?.video;
    if (!localVideo?.persistentTrack && !localVideo?.track) {
      await this.callObj.setInputDevicesAsync({ videoDeviceId: null });
    }
    this.callObj.setLocalVideo(true);

    await new Promise((r) => setTimeout(r, 80));
    this.syncLocalState();
    const state = this.getCameraTrackState();
    return state.enabled && state.readyState === 'live';
  }

  public async setVideoFilterTrack(processedTrack: MediaStreamTrack | null): Promise<void> {
    if (!this.callObj || this.isDestroyed) return;
    if (processedTrack) {
      await this.callObj.setInputDevicesAsync({ videoSource: processedTrack });
    } else {
      await this.callObj.setInputDevicesAsync({ videoDeviceId: null });
      await this.callObj
        .updateInputSettings({
          video: {
            settings: {
              facingMode: this.currentFacingMode,
              width: { ideal: 1280 },
              height: { ideal: 720 },
            },
          },
        })
        .catch(() => {});
    }
    this.syncLocalState();
  }

  public async flipCamera(nextFacing: 'user' | 'environment'): Promise<void> {
    if (!this.callObj || this.isDestroyed) return;
    this.currentFacingMode = nextFacing;
    try {
      await this.callObj.cycleCamera({ preferDifferentFacingMode: true });
    } catch {
      await this.callObj.updateInputSettings({
        video: {
          settings: {
            facingMode: { exact: nextFacing },
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
        },
      });
    }
    this.syncLocalState();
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
    if (!this.callObj || this.isDestroyed) {
      return { stream: null, systemAudioTrack: null, hasSystemAudio: false };
    }

    const opts = typeof optionsOrCallback === 'function' ? {} : optionsOrCallback || {};
    const onNativeStop = typeof optionsOrCallback === 'function' ? optionsOrCallback : onNativeStopArg;

    if (!enabled) {
      await this.stopCustomScreenShare();
      try {
        this.callObj.stopScreenShare();
      } catch {
        // ignore
      }
      this.localScreenStopCallback = null;
      return { stream: null, systemAudioTrack: null, hasSystemAudio: false };
    }

    await this.stopCustomScreenShare();
    this.localScreenStopCallback = onNativeStop || null;

    const captureAudio = Boolean(opts.captureSystemAudio);

    const attemptStart = (withHdConstraints: boolean) =>
      new Promise<{
        stream: MediaStream | null;
        systemAudioTrack: MediaStreamTrack | null;
        hasSystemAudio: boolean;
      }>((resolve, reject) => {
        if (!this.callObj || this.isDestroyed) {
          resolve({ stream: null, systemAudioTrack: null, hasSystemAudio: false });
          return;
        }
        const timeout = setTimeout(() => {
          if (this.pendingScreenShareReject === wrappedReject) {
            this.clearPendingScreenShare();
            const localP = this.callObj?.participants()?.local;
            const track =
              localP?.tracks?.screenVideo?.persistentTrack || localP?.tracks?.screenVideo?.track;
            if (track) {
              const sAudio =
                localP?.tracks?.screenAudio?.persistentTrack || localP?.tracks?.screenAudio?.track || null;
              resolve({
                stream: new MediaStream(sAudio ? [track, sAudio] : [track]),
                systemAudioTrack: sAudio,
                hasSystemAudio: Boolean(sAudio),
              });
            } else {
              reject(new Error('Screen sharing did not return an active video track.'));
            }
          }
        }, 12000);

        const wrappedResolve = (res: {
          stream: MediaStream | null;
          systemAudioTrack: MediaStreamTrack | null;
          hasSystemAudio: boolean;
        }) => {
          clearTimeout(timeout);
          resolve(res);
        };
        const wrappedReject = (err: Error) => {
          clearTimeout(timeout);
          reject(err);
        };

        this.pendingScreenShareResolve = wrappedResolve;
        this.pendingScreenShareReject = wrappedReject;

        try {
          this.callObj.startScreenShare({
            displayMediaOptions: {
              video: withHdConstraints
                ? { width: { ideal: 1920 }, height: { ideal: 1080 } }
                : true,
              audio: captureAudio,
              selfBrowserSurface: 'exclude',
              ...(captureAudio ? { systemAudio: 'include' as const } : { systemAudio: 'exclude' as const }),
            },
            screenVideoSendSettings: 'detail-optimized',
          });
        } catch (syncErr: any) {
          this.clearPendingScreenShare();
          clearTimeout(timeout);
          reject(syncErr instanceof Error ? syncErr : new Error(String(syncErr)));
        }
      });

    try {
      return await attemptStart(true);
    } catch (primaryErr: any) {
      if (primaryErr?.name === 'NotAllowedError' || primaryErr?.name === 'AbortError') {
        throw primaryErr;
      }
      // Retry without HD constraints for Android Chrome / mobile display capture compatibility
      try {
        return await attemptStart(false);
      } catch (fallbackErr: any) {
        if (
          captureAudio &&
          (fallbackErr?.name === 'NotSupportedError' ||
            fallbackErr?.name === 'TypeError' ||
            fallbackErr?.name === 'OverconstrainedError')
        ) {
          throw new Error(
            'System audio screen capture is not supported in this mobile browser or OS mode. Choose "Screen Only" or "Screen + Microphone" instead.'
          );
        }
        throw fallbackErr;
      }
    }
  }

  /**
   * Publish a custom canvas/media/rear-camera MediaStream as the Daily screen share stream.
   * Works across iOS Safari, Android browsers, and desktop without getDisplayMedia.
   */
  public async publishCustomScreenStream(
    stream: MediaStream,
    onNativeStop?: () => void
  ): Promise<{
    stream: MediaStream | null;
    systemAudioTrack: MediaStreamTrack | null;
    hasSystemAudio: boolean;
  }> {
    if (!this.callObj || this.isDestroyed) {
      return { stream: null, systemAudioTrack: null, hasSystemAudio: false };
    }

    await this.setScreenShareEnabled(false).catch(() => {});

    const videoTrack = stream.getVideoTracks()[0] || null;
    if (!videoTrack) {
      return { stream: null, systemAudioTrack: null, hasSystemAudio: false };
    }
    const audioTrack = stream.getAudioTracks()[0] || null;

    this.customScreenStream = stream;
    this.customScreenVideoTrack = videoTrack;
    this.customScreenAudioTrack = audioTrack;
    this.localScreenStopCallback = onNativeStop || null;

    if (onNativeStop) {
      videoTrack.addEventListener('ended', onNativeStop, { once: true });
    }

    await new Promise<void>((resolve, reject) => {
      if (!this.callObj || this.isDestroyed) {
        resolve();
        return;
      }
      const timer = setTimeout(() => {
        this.clearPendingScreenShare();
        resolve();
      }, 4000);

      this.pendingScreenShareResolve = () => {
        clearTimeout(timer);
        resolve();
      };
      this.pendingScreenShareReject = (err) => {
        clearTimeout(timer);
        reject(err);
      };

      try {
        this.callObj.startScreenShare({
          mediaStream: stream,
          screenVideoSendSettings: 'detail-optimized',
        });
      } catch (err: any) {
        this.clearPendingScreenShare();
        clearTimeout(timer);
        reject(err instanceof Error ? err : new Error(String(err)));
      }
    });

    return {
      stream,
      systemAudioTrack: audioTrack,
      hasSystemAudio: Boolean(audioTrack),
    };
  }

  public async stopCustomScreenShare(): Promise<void> {
    const videoTrack = this.customScreenVideoTrack;
    const audioTrack = this.customScreenAudioTrack;
    this.customScreenStream = null;
    this.customScreenVideoTrack = null;
    this.customScreenAudioTrack = null;

    if (this.callObj && !this.isDestroyed) {
      try {
        this.callObj.stopScreenShare();
      } catch {
        // ignore
      }
    }

    try {
      videoTrack?.stop();
    } catch {}
    try {
      audioTrack?.stop();
    } catch {}
  }

  public async setScreenShareAudioMuted(muted: boolean): Promise<boolean> {
    if (!this.callObj || this.isDestroyed) return false;
    const localP = this.callObj.participants()?.local;
    const track =
      localP?.tracks?.screenAudio?.persistentTrack ||
      localP?.tracks?.screenAudio?.track ||
      this.customScreenAudioTrack;
    if (!track) return false;
    track.enabled = !muted;
    return true;
  }

  public setSpeakerMuted(muted: boolean): void {
    this.isSpeakerMuted = muted;
    this.attachedAudioElements.forEach((el) => {
      el.muted = muted;
    });
  }

  public async startAudioPlayback(): Promise<void> {
    if (this.isDestroyed) return;
    let blocked = false;
    for (const el of this.attachedAudioElements.values()) {
      if (el.paused) {
        try {
          await el.play();
        } catch {
          blocked = true;
        }
      }
    }
    this.callbacks.onAudioPlaybackBlocked?.(blocked);
  }

  public async getAudioStats(): Promise<{
    bitrateKbps: number;
    packetLossPct: number;
    jitterMs: number;
    rttMs: number;
    codec: string;
  }> {
    if (this.callObj && !this.isDestroyed) {
      try {
        const netStats = await this.callObj.getNetworkStats();
        const latest = (netStats?.stats as any)?.latest;
        if (latest) {
          const audioBps = latest.audioRecvBitsPerSecond ?? latest.audioSendBitsPerSecond ?? 48000;
          const statsObj = netStats?.stats as any;
          const lossRaw =
            latest.audioRecvPacketLoss ?? latest.totalRecvPacketLoss ?? statsObj?.worstAudioRecvPacketLoss ?? 0;
          const jitterRaw = latest.audioRecvJitter ?? statsObj?.worstAudioRecvJitter ?? 6;
          const rttRaw = latest.networkRoundTripTime ?? statsObj?.averageNetworkRoundTripTime ?? this.rttMs;
          return {
            bitrateKbps: Math.max(8, Math.round(Number(audioBps) / 1000) || 48),
            packetLossPct: Number((Number(lossRaw) * (Number(lossRaw) <= 1 ? 100 : 1)).toFixed(1)) || 0,
            jitterMs: Math.max(1, Math.round(Number(jitterRaw) * (Number(jitterRaw) < 1 ? 1000 : 1))) || 6,
            rttMs: Math.max(1, Math.round(Number(rttRaw))) || 28,
            codec: 'Opus 48kHz (Daily SFU)',
          };
        }
      } catch {
        // Fallback to connection-quality estimate below
      }
    }

    return {
      bitrateKbps: this.currentQuality === 'HD' ? 48 : this.currentQuality === 'Good' ? 32 : 20,
      packetLossPct: this.currentQuality === 'Fair' ? 2 : 0,
      jitterMs: this.currentQuality === 'HD' ? 6 : 18,
      rttMs: this.rttMs || 28,
      codec: 'Opus 48kHz (Daily SFU)',
    };
  }

  private async cleanupCallObject(callObj: DailyCall): Promise<void> {
    try {
      await callObj.leave().catch(() => {});
      await callObj.destroy().catch(() => {});
    } catch {
      // ignore
    }
  }

  public destroy(): void {
    this.isDestroyed = true;
    this.clearPendingScreenShare();
    this.localScreenStopCallback = null;

    if (this.attachedRemoteCameraEl) {
      try {
        this.attachedRemoteCameraEl.srcObject = null;
      } catch {}
      this.attachedRemoteCameraEl = null;
    }
    if (this.attachedRemoteScreenEl) {
      try {
        this.attachedRemoteScreenEl.srcObject = null;
      } catch {}
      this.attachedRemoteScreenEl = null;
    }
    this.remoteCameraTrack = null;
    this.remoteScreenTrack = null;

    this.attachedAudioElements.forEach((el) => {
      try {
        el.pause();
        el.srcObject = null;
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
    this.customScreenStream = null;
    this.customScreenVideoTrack = null;
    this.customScreenAudioTrack = null;

    if (this.callObj) {
      const toClean = this.callObj;
      this.callObj = null;
      void this.cleanupCallObject(toClean);
    }
  }
}
