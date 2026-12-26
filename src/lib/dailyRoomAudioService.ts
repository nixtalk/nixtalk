/**
 * Daily.co Voice Room Audio Client
 * Provider adapter matching NixTalk's voice room transport contract so voice rooms
 * can cut over to Daily.co SFU without losing mute/unmute, speaker promotion,
 * active speaker detection, network quality, or mobile audio unlock behavior.
 *
 * NOTE: LiveKit fallback remains installed until Daily.co is verified against
 * live server credentials on desktop and mobile devices.
 */
import DailyIframe, {
  type DailyCall,
  type DailyEventObjectFatalError,
  type DailyEventObjectNetworkQualityEvent,
  type DailyEventObjectParticipant,
  type DailyEventObjectParticipantLeft,
  type DailyEventObjectTrack,
  type DailyParticipant,
} from '@daily-co/daily-js';
import { auth } from './firebase';
import { apiFetch, readApiErrorMessage } from './apiClient';
import { parseMediaError } from './mediaDeviceService';
import type {
  ConnectionState,
  LiveKitConnectionStatus,
  NetworkQualityLevel,
} from './livekitService';

export type VoiceProvider = 'daily' | 'livekit' | 'webrtc-mesh';
export const VOICE_PROVIDER_DEFAULT: VoiceProvider = 'daily';

export interface DailyVoiceTokenResponse {
  configured: boolean;
  token?: string | null;
  roomUrl?: string | null;
  roomName?: string | null;
  domain?: string | null;
  identity?: string;
  canPublish?: boolean;
  reason?: string;
  message?: string;
  error?: string;
}

export interface DailyRoomConnectResult {
  configured: boolean;
  connected: boolean;
  provider: VoiceProvider;
  reason?: string;
}

/**
 * Picks the preferred voice transport provider without removing fallback safety.
 * Defaults to Daily.co when configured; falls back cleanly to LiveKit or WebRTC mesh
 * until Daily.co live verification is complete.
 */
export function resolvePreferredVoiceProvider(flags: {
  dailyConfigured: boolean;
  livekitConfigured: boolean;
  preferred?: string;
}): VoiceProvider {
  const pref = (flags.preferred || VOICE_PROVIDER_DEFAULT).trim().toLowerCase();
  if (pref === 'livekit' && flags.livekitConfigured) return 'livekit';
  if (flags.dailyConfigured) return 'daily';
  if (flags.livekitConfigured) return 'livekit';
  return 'webrtc-mesh';
}

function mapDailyNetworkQuality(threshold?: string): NetworkQualityLevel {
  switch (threshold) {
    case 'good':
      return 'excellent';
    case 'low':
      return 'good';
    case 'very-low':
      return 'poor';
    default:
      return 'good';
  }
}

export interface DailyRoomAudioClientDeps {
  createCallObject?: () => DailyCall;
  fetchFn?: typeof apiFetch;
  getAuthToken?: () => Promise<string | null | undefined>;
}

export class DailyRoomAudioClient {
  private callObj: DailyCall | null = null;
  private attachedAudioElements = new Map<string, HTMLAudioElement>();
  private onStatusChangeCallback: ((status: LiveKitConnectionStatus) => void) | null = null;
  private isProcessingMic = false;
  private participantIdentityMap = new Map<string, string>(); // daily session_id -> NixTalk user_id
  private deps: DailyRoomAudioClientDeps;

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

  constructor(
    onStatusChange?: (status: LiveKitConnectionStatus) => void,
    deps: DailyRoomAudioClientDeps = {}
  ) {
    this.onStatusChangeCallback = onStatusChange || null;
    this.deps = deps;
  }

  private updateStatus(patch: Partial<LiveKitConnectionStatus>) {
    this.currentStatus = { ...this.currentStatus, ...patch };
    this.onStatusChangeCallback?.(this.currentStatus);
  }

  public getStatus(): LiveKitConnectionStatus {
    return this.currentStatus;
  }

  public isUsingWebRtcMesh(): boolean {
    return false;
  }

  public async upgradeRoleToSpeaker(): Promise<void> {
    this.updateStatus({ canPublishAudio: true });
  }

  public async unlockAudio(): Promise<void> {
    let blocked = false;
    for (const el of this.attachedAudioElements.values()) {
      try {
        el.muted = false;
        await el.play();
      } catch {
        blocked = true;
      }
    }
    this.updateStatus({ isAudioPlaybackBlocked: blocked });
  }

  private async getIdToken(): Promise<string | null> {
    if (this.deps.getAuthToken) {
      return (await this.deps.getAuthToken()) || null;
    }
    if (!auth.currentUser) return null;
    try {
      return await auth.currentUser.getIdToken();
    } catch {
      return null;
    }
  }

  /**
   * Connects to a NixTalk voice room via Daily.co SFU using server-issued meeting tokens.
   * Returns `{ configured: false, connected: false }` cleanly if Daily.co is not yet configured.
   */
  public async connectToRoom(params: {
    roomId: string;
    userId: string;
    userName: string;
    role: 'host' | 'speaker' | 'listener';
  }): Promise<DailyRoomConnectResult> {
    await this.disconnect();

    this.updateStatus({
      isConnecting: true,
      connectionState: 'connecting',
      error: null,
      serverMessage: undefined,
    });

    const requester = this.deps.fetchFn || apiFetch;

    try {
      const res = await requester('/api/daily/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        getAuthToken: () => this.getIdToken(),
        body: JSON.stringify({
          roomId: params.roomId,
          userId: params.userId,
          userName: params.userName,
          callType: 'audio',
        }),
      });

      if (!res.ok) {
        const message = await readApiErrorMessage(res, 'Failed to request Daily voice token.');
        this.updateStatus({
          isConfigured: false,
          isConnected: false,
          isConnecting: false,
          connectionState: 'failed',
          networkQuality: 'disconnected',
          error: message,
        });
        return { configured: false, connected: false, provider: 'daily', reason: message };
      }

      const data = (await res.json()) as DailyVoiceTokenResponse;
      if (!data.configured || !data.token || !data.roomUrl) {
        const reason = data.reason || data.message || data.error || 'Daily.co is not configured.';
        this.updateStatus({
          isConfigured: false,
          isConnected: false,
          isConnecting: false,
          connectionState: 'disconnected',
          networkQuality: 'disconnected',
          serverMessage: reason,
          error: null,
        });
        return { configured: false, connected: false, provider: 'daily', reason };
      }

      const canPublish =
        data.canPublish !== undefined
          ? Boolean(data.canPublish)
          : params.role === 'host' || params.role === 'speaker';

      const callObj = this.deps.createCallObject
        ? this.deps.createCallObject()
        : DailyIframe.createCallObject({
            audioSource: false,
            videoSource: false,
          });
      this.callObj = callObj;
      this.setupEventListeners(callObj, params.userId);

      this.updateStatus({
        isConfigured: true,
        canPublishAudio: canPublish,
        isMicrophoneEnabled: false,
      });

      await callObj.join({
        url: data.roomUrl,
        token: data.token,
        startAudioOff: true,
        startVideoOff: true,
        userName: params.userName,
      });

      this.updateStatus({
        isConfigured: true,
        isConnected: true,
        isConnecting: false,
        connectionState: 'connected',
        networkQuality: 'excellent',
        error: null,
      });

      return { configured: true, connected: true, provider: 'daily' };
    } catch (err: any) {
      const message = err?.message || 'Unable to connect to Daily voice room.';
      await this.cleanupCallObject();
      this.updateStatus({
        isConnected: false,
        isConnecting: false,
        connectionState: 'failed',
        networkQuality: 'disconnected',
        error: message,
      });
      return { configured: true, connected: false, provider: 'daily', reason: message };
    }
  }

  private resolveIdentity(participant?: Partial<DailyParticipant> | null): string {
    if (!participant) return 'unknown';
    const uid = participant.user_id || (participant.session_id && this.participantIdentityMap.get(participant.session_id));
    if (uid) return uid;
    return participant.session_id || 'unknown';
  }

  private attachRemoteAudio(participant: DailyParticipant, track: MediaStreamTrack) {
    if (participant.local || typeof document === 'undefined') return;
    const identity = this.resolveIdentity(participant);
    this.participantIdentityMap.set(participant.session_id, identity);

    const existing = this.attachedAudioElements.get(identity);
    const el = existing || document.createElement('audio');
    el.id = `daily-room-audio-${identity}`;
    el.autoplay = true;
    el.setAttribute('playsinline', '');
    (el as any).playsInline = true;
    el.srcObject = new MediaStream([track]);
    if (!el.parentNode) {
      document.body.appendChild(el);
    }
    this.attachedAudioElements.set(identity, el);
    el.play()
      .then(() => this.updateStatus({ isAudioPlaybackBlocked: false }))
      .catch(() => this.updateStatus({ isAudioPlaybackBlocked: true }));
  }

  private detachRemoteAudio(identity: string) {
    const el = this.attachedAudioElements.get(identity);
    if (el) {
      try {
        el.pause();
        el.srcObject = null;
        if (el.parentNode) el.parentNode.removeChild(el);
      } catch {
        // ignore DOM teardown errors
      }
      this.attachedAudioElements.delete(identity);
    }
  }

  private setupEventListeners(callObj: DailyCall, localUserId: string) {
    callObj.on('participant-joined', (ev?: DailyEventObjectParticipant) => {
      const p = ev?.participant;
      if (!p) return;
      const identity = p.user_id || p.session_id;
      this.participantIdentityMap.set(p.session_id, identity);
      const isMuted = !p.audio;
      this.updateStatus({
        participantMuteMap: { ...this.currentStatus.participantMuteMap, [identity]: isMuted },
      });
    });

    callObj.on('participant-left', (ev?: DailyEventObjectParticipantLeft) => {
      const p = ev?.participant;
      if (!p) return;
      const identity = this.resolveIdentity(p);
      this.detachRemoteAudio(identity);
      this.participantIdentityMap.delete(p.session_id);
      const nextMute = { ...this.currentStatus.participantMuteMap };
      delete nextMute[identity];
      const nextQuality = { ...this.currentStatus.participantQualityMap };
      delete nextQuality[identity];
      this.updateStatus({
        participantMuteMap: nextMute,
        participantQualityMap: nextQuality,
        activeSpeakers: this.currentStatus.activeSpeakers.filter((id) => id !== identity),
      });
    });

    callObj.on('track-started', (ev?: DailyEventObjectTrack) => {
      if (!ev || ev.track?.kind !== 'audio' || !ev.participant) return;
      const identity = this.resolveIdentity(ev.participant);
      if (ev.participant.local) {
        this.updateStatus({ isMicrophoneEnabled: true, error: null });
      } else {
        this.attachRemoteAudio(ev.participant, ev.track);
      }
      this.updateStatus({
        participantMuteMap: { ...this.currentStatus.participantMuteMap, [identity]: false },
      });
    });

    callObj.on('track-stopped', (ev?: DailyEventObjectTrack) => {
      if (!ev || ev.track?.kind !== 'audio' || !ev.participant) return;
      const identity = this.resolveIdentity(ev.participant);
      if (ev.participant.local) {
        this.updateStatus({ isMicrophoneEnabled: false });
      } else {
        this.detachRemoteAudio(identity);
      }
      this.updateStatus({
        participantMuteMap: { ...this.currentStatus.participantMuteMap, [identity]: true },
      });
    });

    callObj.on('active-speaker-change', (ev: any) => {
      const peerId: string | undefined = ev?.activeSpeaker?.peerId;
      if (!peerId) {
        this.updateStatus({ activeSpeakers: [] });
        return;
      }
      const mapped =
        peerId === 'local'
          ? localUserId
          : this.participantIdentityMap.get(peerId) || peerId;
      this.updateStatus({ activeSpeakers: [mapped] });
    });

    callObj.on('network-quality-change', (ev?: DailyEventObjectNetworkQualityEvent) => {
      const level = mapDailyNetworkQuality(ev?.threshold);
      this.updateStatus({
        networkQuality: level,
        participantQualityMap: {
          ...this.currentStatus.participantQualityMap,
          [localUserId]: level,
        },
      });
    });

    callObj.on('network-connection', (ev: any) => {
      const event = ev?.event;
      if (event === 'interrupted') {
        this.updateStatus({
          connectionState: 'reconnecting' as ConnectionState,
          networkQuality: 'reconnecting',
        });
      } else if (event === 'connected') {
        this.updateStatus({
          connectionState: 'connected',
          networkQuality: 'excellent',
        });
      }
    });

    callObj.on('left-meeting', () => {
      this.cleanupAudioElements();
      this.updateStatus({
        isConnected: false,
        isConnecting: false,
        isMicrophoneEnabled: false,
        connectionState: 'disconnected',
        networkQuality: 'disconnected',
        activeSpeakers: [],
      });
    });

    callObj.on('error', (ev?: DailyEventObjectFatalError) => {
      const parsed = parseMediaError(new Error(ev?.errorMsg || 'Daily voice room error.'));
      this.updateStatus({
        connectionState: 'failed',
        networkQuality: 'disconnected',
        error: parsed.message,
      });
    });
  }

  public async setMicrophoneEnabled(
    enabled: boolean,
    localIdentity: string = 'user',
    isAuthorized: boolean = false
  ): Promise<boolean> {
    if (this.isProcessingMic) {
      return this.currentStatus.isMicrophoneEnabled;
    }
    this.isProcessingMic = true;

    try {
      if (enabled && !(this.currentStatus.canPublishAudio || isAuthorized)) {
        this.updateStatus({
          isMicrophoneEnabled: false,
          error: 'Permission to speak is required. Please request to join the stage.',
        });
        return false;
      }

      if (!this.callObj) {
        this.updateStatus({
          isMicrophoneEnabled: false,
          error: 'Not connected to a Daily voice room.',
        });
        return false;
      }

      await this.callObj.setLocalAudio(enabled);
      this.updateStatus({
        isMicrophoneEnabled: enabled,
        ...(enabled ? { canPublishAudio: true } : {}),
        participantMuteMap: { ...this.currentStatus.participantMuteMap, [localIdentity]: !enabled },
        error: null,
      });
      return enabled;
    } catch (err: any) {
      const parsed = parseMediaError(err);
      this.updateStatus({
        isMicrophoneEnabled: false,
        error: parsed.message,
      });
      return false;
    } finally {
      this.isProcessingMic = false;
    }
  }

  private cleanupAudioElements() {
    for (const identity of Array.from(this.attachedAudioElements.keys())) {
      this.detachRemoteAudio(identity);
    }
    this.participantIdentityMap.clear();
  }

  private async cleanupCallObject() {
    const obj = this.callObj;
    this.callObj = null;
    if (obj) {
      try {
        await obj.leave();
      } catch {
        // ignore if already left
      }
      try {
        await obj.destroy();
      } catch {
        // ignore teardown errors
      }
    }
    this.cleanupAudioElements();
  }

  public async disconnect(): Promise<void> {
    await this.cleanupCallObject();
    this.updateStatus({
      isConnected: false,
      isConnecting: false,
      isMicrophoneEnabled: false,
      isAudioPlaybackBlocked: false,
      connectionState: 'disconnected',
      networkQuality: 'disconnected',
      activeSpeakers: [],
      error: null,
    });
  }
}
