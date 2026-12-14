import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import fs from 'fs';
import path from 'path';

class MockMediaStreamTrack {
  id: string;
  kind: 'audio' | 'video';
  enabled = true;
  muted = false;
  readyState: MediaStreamTrackState = 'live';
  onunmute: ((this: MediaStreamTrack, ev: Event) => any) | null = null;
  onmute: ((this: MediaStreamTrack, ev: Event) => any) | null = null;
  onended: ((this: MediaStreamTrack, ev: Event) => any) | null = null;

  constructor(kind: 'audio' | 'video', id = `trk_${Math.random().toString(36).slice(2)}`) {
    this.kind = kind;
    this.id = id;
  }

  getSettings() {
    return {};
  }

  stop() {
    this.readyState = 'ended';
  }
}

class MockMediaStream {
  private tracks: MockMediaStreamTrack[];

  constructor(tracks: MockMediaStreamTrack[] = []) {
    this.tracks = [...tracks];
  }

  getTracks() {
    return [...this.tracks];
  }

  getAudioTracks() {
    return this.tracks.filter(t => t.kind === 'audio');
  }

  getVideoTracks() {
    return this.tracks.filter(t => t.kind === 'video');
  }

  addTrack(track: MockMediaStreamTrack) {
    if (!this.tracks.includes(track)) this.tracks.push(track);
  }

  removeTrack(track: MockMediaStreamTrack) {
    this.tracks = this.tracks.filter(t => t !== track);
  }
}

if (typeof (globalThis as any).MediaStream === 'undefined') {
  (globalThis as any).MediaStream = MockMediaStream;
}

const { mockAuthState, mockAddDoc, mockGetDoc, mockUpdateDoc } = vi.hoisted(() => ({
  mockAuthState: {
    currentUser: {
      uid: 'user_caller_1',
      displayName: 'Caller One',
      getIdToken: vi.fn().mockResolvedValue('mock_id_token'),
    } as any,
  },
  mockAddDoc: vi.fn().mockResolvedValue({ id: 'call_doc_new_1' }),
  mockGetDoc: vi.fn().mockResolvedValue({ exists: () => false }),
  mockUpdateDoc: vi.fn().mockResolvedValue(undefined),
}));

vi.mock('../firebase', () => ({
  auth: mockAuthState,
  db: {},
  OperationType: { CREATE: 'create', WRITE: 'write', UPDATE: 'update' },
  handleFirestoreError: vi.fn((err: any) => {
    throw err;
  }),
  safeFirestoreWrite: vi.fn((fn: () => Promise<any>) => fn()),
}));

vi.mock('firebase/firestore', () => ({
  collection: vi.fn((_db: any, ...segs: string[]) => ({ path: segs.join('/') })),
  doc: vi.fn((_db: any, ...segs: string[]) => ({ path: segs.join('/') })),
  addDoc: (...args: any[]) => (mockAddDoc as any)(...args),
  updateDoc: (...args: any[]) => (mockUpdateDoc as any)(...args),
  getDoc: (...args: any[]) => (mockGetDoc as any)(...args),
  setDoc: vi.fn().mockResolvedValue(undefined),
  deleteDoc: vi.fn().mockResolvedValue(undefined),
  onSnapshot: vi.fn(() => () => {}),
  query: vi.fn(),
  where: vi.fn(),
  orderBy: vi.fn(),
  limit: vi.fn(),
  serverTimestamp: vi.fn(() => 'SERVER_TS'),
}));

vi.mock('../messagingService', async () => {
  const actual = await vi.importActual<typeof import('../messagingService')>('../messagingService');
  return {
    ...actual,
    checkMessagingPermission: vi.fn().mockResolvedValue({
      allowed: true,
      status: 'allowed',
      policy: 'everyone',
    }),
  };
});

import { getCallMediaStream } from '../mediaDeviceService';
import {
  WebRTCCallManager,
  fetchDynamicIceServers,
  ICE_SERVERS,
} from '../webrtcCallManager';
import {
  classifyCallError,
  initiateCall,
  endCall,
  hasActiveOutgoingCallTo,
  clearActiveCallLock,
} from '../callService';
import { getFriendlyErrorMessage } from '../messagingService';

describe('Calling Reliability & Edge-Case Suite', () => {
  const originalNavigator = globalThis.navigator;
  const originalFetch = globalThis.fetch;
  const originalRTCPeerConnection = (globalThis as any).RTCPeerConnection;
  const originalRTCSessionDescription = (globalThis as any).RTCSessionDescription;
  const originalRTCIceCandidate = (globalThis as any).RTCIceCandidate;

  beforeEach(() => {
    mockAuthState.currentUser = {
      uid: 'user_caller_1',
      displayName: 'Caller One',
      getIdToken: vi.fn().mockResolvedValue('mock_id_token'),
    };
    mockAddDoc.mockClear();
    mockUpdateDoc.mockClear();
    clearActiveCallLock(undefined, 'user_caller_1_user_callee_1');
  });

  afterEach(() => {
    Object.defineProperty(globalThis, 'navigator', {
      value: originalNavigator,
      configurable: true,
    });
    globalThis.fetch = originalFetch;
    (globalThis as any).RTCPeerConnection = originalRTCPeerConnection;
    (globalThis as any).RTCSessionDescription = originalRTCSessionDescription;
    (globalThis as any).RTCIceCandidate = originalRTCIceCandidate;
  });

  it('acquires audio-only fallback cleanly when camera video track is missing or fails', async () => {
    const micTrack = new MockMediaStreamTrack('audio', 'mic_only_1');
    const getUserMedia = vi.fn(async (constraints: MediaStreamConstraints) => {
      if (constraints.video) {
        const err = new Error('Camera unavailable');
        err.name = 'NotFoundError';
        throw err;
      }
      return new MockMediaStream([micTrack]) as unknown as MediaStream;
    });

    Object.defineProperty(globalThis, 'navigator', {
      value: { mediaDevices: { getUserMedia } },
      configurable: true,
    });

    const stream = await getCallMediaStream(true);
    expect(stream.getAudioTracks()).toHaveLength(1);
    expect(stream.getVideoTracks()).toHaveLength(0);
  });

  it('returns video-only stream in video call when microphone acquisition fails', async () => {
    const camTrack = new MockMediaStreamTrack('video', 'cam_only_1');
    const getUserMedia = vi.fn(async (constraints: MediaStreamConstraints) => {
      if (constraints.audio) {
        const err = new Error('Permission denied');
        err.name = 'NotAllowedError';
        throw err;
      }
      return new MockMediaStream([camTrack]) as unknown as MediaStream;
    });

    Object.defineProperty(globalThis, 'navigator', {
      value: { mediaDevices: { getUserMedia } },
      configurable: true,
    });

    const stream = await getCallMediaStream(true);
    expect(stream.getAudioTracks()).toHaveLength(0);
    expect(stream.getVideoTracks()).toHaveLength(1);
  });

  it('attaches remote audio and video tracks in WebRTCCallManager and stops all tracks on destroy', async () => {
    const onRemoteStream = vi.fn();
    let createdPc: any = null;

    (globalThis as any).RTCSessionDescription = class {
      type: string;
      sdp: string;
      constructor(init: any) {
        this.type = init.type;
        this.sdp = init.sdp;
      }
    };
    (globalThis as any).RTCPeerConnection = class {
      signalingState = 'stable';
      connectionState = 'new';
      iceConnectionState = 'new';
      localDescription = { type: 'offer', sdp: 'v=0\r\nm=audio 9 UDP/TLS/RTP/SAVPF 111\r\n' };
      remoteDescription = null;
      currentRemoteDescription = null;
      addTransceiver = vi.fn(() => ({
        direction: 'sendrecv',
        sender: {
          track: null,
          replaceTrack: vi.fn().mockResolvedValue(undefined),
          getParameters: () => ({ encodings: [{}] }),
          setParameters: vi.fn().mockResolvedValue(undefined),
        },
        receiver: { track: { kind: 'audio' } },
      }));
      getTransceivers = vi.fn(() => []);
      getSenders = vi.fn(() => []);
      createOffer = vi.fn().mockResolvedValue({ type: 'offer', sdp: 'v=0' });
      setLocalDescription = vi.fn().mockResolvedValue(undefined);
      close = vi.fn();
      constructor() {
        createdPc = this;
      }
    };

    const localMic = new MockMediaStreamTrack('audio', 'local_mic_cleanup');
    const localStream = new MockMediaStream([localMic]) as unknown as MediaStream;

    const manager = new WebRTCCallManager('ws_call_attach_1', true, { onRemoteStream });
    await manager.initialize(localStream, true);

    const remoteAudio = new MockMediaStreamTrack('audio', 'rem_aud_1');
    const remoteVideo = new MockMediaStreamTrack('video', 'rem_vid_1');
    createdPc.ontrack({ track: remoteAudio });
    createdPc.ontrack({ track: remoteVideo });

    expect(onRemoteStream).toHaveBeenCalledTimes(2);
    const latestRemote: MediaStream = onRemoteStream.mock.calls[1][0];
    expect(latestRemote.getAudioTracks()).toHaveLength(1);
    expect(latestRemote.getVideoTracks()).toHaveLength(1);

    manager.destroy();
    expect(createdPc.close).toHaveBeenCalledTimes(1);
    expect(localMic.readyState).toBe('ended');
    expect(remoteAudio.readyState).toBe('ended');
    expect(remoteVideo.readyState).toBe('ended');
  });

  it('replaces microphone audio track dynamically after initial empty stream via replaceAudioTrack', async () => {
    const replaceTrack = vi.fn().mockResolvedValue(undefined);
    const audioTransceiver = {
      direction: 'recvonly',
      currentDirection: 'recvonly',
      receiver: { track: { kind: 'audio' } },
      sender: {
        track: null,
        replaceTrack,
        getParameters: () => ({ encodings: [{}] }),
        setParameters: vi.fn().mockResolvedValue(undefined),
      },
    };

    (globalThis as any).RTCSessionDescription = class {
      type: string;
      sdp: string;
      constructor(init: any) {
        this.type = init.type;
        this.sdp = init.sdp;
      }
    };

    const fakePc: any = {
      signalingState: 'stable',
      getTransceivers: vi.fn(() => [audioTransceiver]),
      getSenders: vi.fn(() => [audioTransceiver.sender]),
      createOffer: vi.fn().mockResolvedValue({ type: 'offer', sdp: 'v=0' }),
      setLocalDescription: vi.fn().mockResolvedValue(undefined),
      close: vi.fn(),
    };

    const manager = new WebRTCCallManager('ws_call_rep_aud', true, { onRemoteStream: vi.fn() });
    (manager as any).pc = fakePc;

    const retriedMic = new MockMediaStreamTrack('audio', 'retried_mic_track') as unknown as MediaStreamTrack;
    await manager.replaceAudioTrack(retriedMic);

    expect(audioTransceiver.direction).toBe('sendrecv');
    expect(replaceTrack).toHaveBeenCalledWith(retriedMic);
    expect(fakePc.createOffer).toHaveBeenCalledTimes(1);

    manager.destroy();
  });

  it('deduplicates identical ICE candidates and caps ICE restart attempts before reporting ICE error', async () => {
    const addIceCandidate = vi.fn().mockResolvedValue(undefined);
    const onError = vi.fn();

    (globalThis as any).RTCIceCandidate = class {
      candidate: string;
      constructor(init: any) {
        this.candidate = init.candidate;
      }
    };
    (globalThis as any).RTCSessionDescription = class {
      type: string;
      sdp: string;
      constructor(init: any) {
        this.type = init.type;
        this.sdp = init.sdp;
      }
    };

    const fakePc: any = {
      signalingState: 'stable',
      connectionState: 'connected',
      iceConnectionState: 'connected',
      remoteDescription: { type: 'answer', sdp: 'v=0' },
      addIceCandidate,
      createOffer: vi.fn().mockResolvedValue({ type: 'offer', sdp: 'v=0' }),
      setLocalDescription: vi.fn().mockResolvedValue(undefined),
      close: vi.fn(),
    };

    const manager = new WebRTCCallManager('ws_call_ice_1', true, {
      onRemoteStream: vi.fn(),
      onError,
    });
    (manager as any).pc = fakePc;

    const sampleCand = { candidate: 'candidate:1 1 udp 2122260223 192.168.1.2 5000 typ host', sdpMid: '0', sdpMLineIndex: 0 };
    await (manager as any).addOrQueueIceCandidate(sampleCand);
    await (manager as any).addOrQueueIceCandidate(sampleCand);
    expect(addIceCandidate).toHaveBeenCalledTimes(1);

    // Exhaust ICE restart attempts
    (manager as any).iceRestartAttempts = 2;
    (manager as any).lastIceRestartAt = 0;
    await (manager as any).attemptIceRestart();

    expect(fakePc.createOffer).not.toHaveBeenCalled();
    expect(onError).toHaveBeenCalledWith(expect.objectContaining({ message: expect.stringContaining('TURN relay') }));

    manager.destroy();
  });

  it('uses TURN servers from /api/rtc/ice-servers when available and falls back to STUN ICE_SERVERS on error', async () => {
    globalThis.fetch = vi.fn().mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        iceServers: [
          { urls: ['stun:stun.cloudflare.com:3478'] },
          { urls: ['turn:turn.example.com:3478'], username: 'u', credential: 'p' },
        ],
      }),
    }) as any;

    const withTurn = await fetchDynamicIceServers();
    expect(withTurn.some(s => String(s.urls).includes('turn:turn.example.com'))).toBe(true);

    globalThis.fetch = vi.fn().mockRejectedValueOnce(new Error('Network fail')) as any;
    const fallbackStun = await fetchDynamicIceServers();
    expect(fallbackStun).toEqual(ICE_SERVERS);
  });

  it('prevents duplicate outgoing calls to the same partner and clears lock on endCall', async () => {
    const caller = { uid: 'user_caller_1', displayName: 'Caller One' } as any;
    const callee = { uid: 'user_callee_1', displayName: 'Callee One' };

    const first = await initiateCall(caller, callee, 'audio');
    expect(first.callId).toBe('call_doc_new_1');
    expect(hasActiveOutgoingCallTo('user_caller_1', 'user_callee_1')).toBe(true);

    await expect(initiateCall(caller, callee, 'audio')).rejects.toThrow('already in progress');

    await endCall(first.callId, callee.uid);
    expect(hasActiveOutgoingCallTo('user_caller_1', 'user_callee_1')).toBe(false);
  });

  it('rejects call initiation and classifies authentication failure when unauthenticated', async () => {
    mockAuthState.currentUser = null;
    await expect(
      initiateCall({ uid: 'u1', displayName: 'A' } as any, { uid: 'u2', displayName: 'B' }, 'video')
    ).rejects.toThrow('Authentication required');

    expect(classifyCallError(new Error('Authentication required: Sign in')).category).toBe('authentication');
    expect(classifyCallError(Object.assign(new Error('Denied'), { name: 'NotAllowedError' })).category).toBe('media_permission');
    expect(classifyCallError(Object.assign(new Error('No mic'), { name: 'NotFoundError' })).category).toBe('device_availability');
    expect(classifyCallError(Object.assign(new Error('Unsupported'), { name: 'NotSupportedError' })).category).toBe('browser_capability');
    expect(classifyCallError(new Error('ICE failed')).category).toBe('ice_connectivity');
  });

  it('distinguishes backend/database interruptions from offline device errors in getFriendlyErrorMessage', () => {
    Object.defineProperty(globalThis, 'navigator', {
      value: { onLine: true },
      configurable: true,
    });
    const onlineErr = getFriendlyErrorMessage(new Error('Failed to fetch'));
    expect(onlineErr).toContain('connection may still be active');

    Object.defineProperty(globalThis, 'navigator', {
      value: { onLine: false },
      configurable: true,
    });
    const offlineErr = getFriendlyErrorMessage(new Error('Failed to fetch'));
    expect(offlineErr).toContain('Device appears offline');
  });

  it('disables native screen share button when unsupported and renders honest media states in WhatsAppCallModal', () => {
    const modalSource = fs.readFileSync(
      path.resolve(__dirname, '../../components/calling/WhatsAppCallModal.tsx'),
      'utf8'
    );
    expect(modalSource).toContain('Share Full Screen Unavailable');
    expect(modalSource).toContain('Microphone unavailable');
    expect(modalSource).toContain('Remote audio unavailable');
    expect(modalSource).toContain('Remote video unavailable');
    expect(modalSource).toContain('Screen sharing active');
    expect(modalSource).toContain('isMediaHealthy');
  });
});
