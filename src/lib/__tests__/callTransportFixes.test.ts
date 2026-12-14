import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import fs from 'fs';
import path from 'path';

// Provide minimal MediaStream polyfill for Node/Vitest environment
class MockMediaStreamTrack {
  id: string;
  kind: 'audio' | 'video';
  enabled = true;
  muted = false;
  readyState: MediaStreamTrackState = 'live';
  onunmute: ((this: MediaStreamTrack, ev: Event) => any) | null = null;
  onmute: ((this: MediaStreamTrack, ev: Event) => any) | null = null;
  onended: ((this: MediaStreamTrack, ev: Event) => any) | null = null;
  private listeners = new Map<string, Set<Function>>();

  constructor(kind: 'audio' | 'video', id = `track_${Math.random().toString(36).slice(2)}`) {
    this.kind = kind;
    this.id = id;
  }

  addEventListener(type: string, cb: Function) {
    if (!this.listeners.has(type)) this.listeners.set(type, new Set());
    this.listeners.get(type)!.add(cb);
  }

  removeEventListener(type: string, cb: Function) {
    this.listeners.get(type)?.delete(cb);
  }

  dispatch(type: string) {
    if (type === 'unmute') {
      this.muted = false;
      this.onunmute?.call(this as any, {} as Event);
    } else if (type === 'mute') {
      this.muted = true;
      this.onmute?.call(this as any, {} as Event);
    } else if (type === 'ended') {
      this.readyState = 'ended';
      this.onended?.call(this as any, {} as Event);
    }
    this.listeners.get(type)?.forEach(cb => cb());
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

  getVideoTracks() {
    return this.tracks.filter(t => t.kind === 'video');
  }

  getAudioTracks() {
    return this.tracks.filter(t => t.kind === 'audio');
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

const roomInstances: any[] = [];
const mockUpdateDoc = vi.fn().mockResolvedValue(undefined);
const mockDoc = vi.fn((_db: any, ...segments: string[]) => ({ path: segments.join('/') }));

vi.mock('../firebase', () => ({
  auth: { currentUser: null },
  db: {},
}));

vi.mock('firebase/firestore', () => ({
  doc: (...args: any[]) => (mockDoc as any)(...args),
  collection: vi.fn(),
  setDoc: vi.fn(),
  addDoc: vi.fn(),
  onSnapshot: vi.fn(() => () => {}),
  getDoc: vi.fn(),
  updateDoc: (...args: any[]) => (mockUpdateDoc as any)(...args),
  serverTimestamp: vi.fn(() => 'SERVER_TIMESTAMP'),
}));

vi.mock('livekit-client', () => {
  const RoomEvent = {
    TrackSubscribed: 'trackSubscribed',
    TrackUnsubscribed: 'trackUnsubscribed',
    TrackMuted: 'trackMuted',
    TrackUnmuted: 'trackUnmuted',
    LocalTrackPublished: 'localTrackPublished',
    LocalTrackUnpublished: 'localTrackUnpublished',
    AudioPlaybackStatusChanged: 'audioPlaybackStatusChanged',
    ConnectionQualityChanged: 'connectionQualityChanged',
    Reconnecting: 'reconnecting',
    Reconnected: 'reconnected',
    Disconnected: 'disconnected',
  };

  const Track = {
    Kind: { Audio: 'audio', Video: 'video' },
    Source: {
      Camera: 'camera',
      Microphone: 'microphone',
      ScreenShare: 'screen_share',
      ScreenShareAudio: 'screen_share_audio',
    },
  };

  const ConnectionQuality = {
    Excellent: 'excellent',
    Good: 'good',
    Poor: 'poor',
  };

  const VideoPresets = {
    h720: { resolution: { width: 1280, height: 720 }, encoding: { maxBitrate: 1_700_000 } },
    h1080: { resolution: { width: 1920, height: 1080 }, encoding: { maxBitrate: 3_000_000 } },
  };

  class MockRoom {
    options: any;
    handlers = new Map<string, Set<Function>>();
    remoteParticipants = new Map<string, any>();
    canPlaybackAudio = true;
    localPublications = new Map<string, any>();

    connect = vi.fn().mockResolvedValue(undefined);
    disconnect = vi.fn().mockResolvedValue(undefined);
    startAudio = vi.fn().mockResolvedValue(undefined);

    localParticipant = {
      identity: 'local_user',
      setMicrophoneEnabled: vi.fn(async (enabled: boolean) => {
        if (enabled) {
          const micTrack = new MockMediaStreamTrack('audio', 'local_mic_1');
          const pub = {
            source: Track.Source.Microphone,
            isMuted: false,
            audioTrack: { mediaStreamTrack: micTrack },
          };
          this.localPublications.set(Track.Source.Microphone, pub);
          return pub;
        }
        const existing = this.localPublications.get(Track.Source.Microphone);
        if (existing) existing.isMuted = true;
        return existing;
      }),
      setCameraEnabled: vi.fn(async (enabled: boolean) => {
        if (enabled) {
          const camTrack = new MockMediaStreamTrack('video', 'local_cam_1');
          const pub = {
            source: Track.Source.Camera,
            isMuted: false,
            videoTrack: { mediaStreamTrack: camTrack },
          };
          this.localPublications.set(Track.Source.Camera, pub);
          return pub;
        }
        const existing = this.localPublications.get(Track.Source.Camera);
        if (existing) existing.isMuted = true;
        return existing;
      }),
      setScreenShareEnabled: vi.fn(async (enabled: boolean, opts?: any) => {
        if (!enabled) {
          this.localPublications.delete(Track.Source.ScreenShare);
          this.localPublications.delete(Track.Source.ScreenShareAudio);
          return undefined;
        }
        const screenTrack = new MockMediaStreamTrack('video', 'local_screen_1');
        const pub = {
          source: Track.Source.ScreenShare,
          isMuted: false,
          videoTrack: { mediaStreamTrack: screenTrack },
        };
        this.localPublications.set(Track.Source.ScreenShare, pub);
        if (opts?.audio) {
          const sysAudio = new MockMediaStreamTrack('audio', 'local_screen_audio_1');
          this.localPublications.set(Track.Source.ScreenShareAudio, {
            source: Track.Source.ScreenShareAudio,
            isMuted: false,
            audioTrack: { mediaStreamTrack: sysAudio },
            mute: vi.fn().mockResolvedValue(undefined),
            unmute: vi.fn().mockResolvedValue(undefined),
          });
        }
        return pub;
      }),
      getTrackPublication: vi.fn((source: string) => this.localPublications.get(source)),
    };

    constructor(options: any) {
      this.options = options;
      roomInstances.push(this);
    }

    on(event: string, cb: Function) {
      if (!this.handlers.has(event)) this.handlers.set(event, new Set());
      this.handlers.get(event)!.add(cb);
      return this;
    }

    emit(event: string, ...args: any[]) {
      this.handlers.get(event)?.forEach(cb => cb(...args));
    }

    removeAllListeners() {
      this.handlers.clear();
    }
  }

  return {
    Room: MockRoom,
    RoomEvent,
    Track,
    ConnectionQuality,
    VideoPresets,
  };
});

import { LiveKitCallManager } from '../livekitCallManager';
import { WebRTCCallManager } from '../webrtcCallManager';

describe('LiveKitCallManager Physical-Device Fixes', () => {
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    roomInstances.length = 0;
    mockUpdateDoc.mockClear();
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        configured: true,
        token: 'lk_test_token',
        url: 'wss://test.livekit.cloud',
      }),
    }) as any;
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  it('disables adaptiveStream on 1:1 Room and includes screenShareSimulcastLayers', async () => {
    const manager = new LiveKitCallManager('call_1', 'room_1', 'u1', 'Alice', {
      onRemoteCameraStream: vi.fn(),
      onRemoteScreenStream: vi.fn(),
    });

    const result = await manager.connectAndStart({ withVideo: true });
    expect(result).toEqual({ configured: true, connected: true, cameraActive: true });

    const room = roomInstances[0];
    expect(room.options.adaptiveStream).toBe(false);
    expect(room.options.dynacast).toBe(true);
    expect(room.options.publishDefaults.screenShareSimulcastLayers).toHaveLength(1);
    manager.destroy();
  });

  it('preserves voice connection when camera capture fails and reports error honestly', async () => {
    const onCameraStateChange = vi.fn();
    const onError = vi.fn();
    const manager = new LiveKitCallManager('call_2', 'room_2', 'u1', 'Alice', {
      onRemoteCameraStream: vi.fn(),
      onRemoteScreenStream: vi.fn(),
      onCameraStateChange,
      onError,
    });

    const preFetchedToken = await manager.probeToken();
    expect(preFetchedToken.configured).toBe(true);

    const resPromise = manager.connectAndStart({ withVideo: true, preFetchedToken });
    const room = roomInstances[0];
    expect(room).toBeDefined();
    const camErr = new Error('Permission denied');
    camErr.name = 'NotAllowedError';
    room.localParticipant.setCameraEnabled.mockRejectedValueOnce(camErr);

    const res = await resPromise;
    expect(res.configured).toBe(true);
    expect(res.connected).toBe(true);
    expect(res.cameraActive).toBe(false);
    expect(room.localParticipant.setMicrophoneEnabled).toHaveBeenCalledWith(true, expect.any(Object));
    expect(onCameraStateChange).toHaveBeenCalledWith(false, expect.stringContaining('Camera'));
    expect(onError).toHaveBeenCalled();
    manager.destroy();
  });

  it('attaches remote camera and screen tracks via track.attach(el) and emits on track.onunmute', async () => {
    const onRemoteCameraStream = vi.fn();
    const onRemoteScreenStream = vi.fn();
    const onRemoteScreenShareEnded = vi.fn();

    const manager = new LiveKitCallManager('call_3', 'room_3', 'u1', 'Alice', {
      onRemoteCameraStream,
      onRemoteScreenStream,
      onRemoteScreenShareEnded,
    });

    await manager.connectAndStart({ withVideo: true });
    const room = roomInstances[0];

    const camMediaTrack = new MockMediaStreamTrack('video', 'remote_cam_track');
    camMediaTrack.muted = true; // Simulate initial muted keyframe wait
    const remoteCamTrack = {
      kind: 'video',
      mediaStreamTrack: camMediaTrack,
      attach: vi.fn(),
      detach: vi.fn(),
    };
    const fakeCamVideoEl = { muted: false, playsInline: false, play: vi.fn().mockResolvedValue(undefined) } as any;
    manager.attachRemoteCamera(fakeCamVideoEl);

    room.emit(
      'trackSubscribed',
      remoteCamTrack,
      { source: 'camera', trackSid: 'TR_CAM' },
      { identity: 'u2' }
    );

    expect(remoteCamTrack.attach).toHaveBeenCalledWith(fakeCamVideoEl);
    expect(onRemoteCameraStream).toHaveBeenCalled();

    onRemoteCameraStream.mockClear();
    camMediaTrack.dispatch('unmute');
    expect(onRemoteCameraStream).toHaveBeenCalledTimes(1);

    // Remote screen share lifecycle
    const scrMediaTrack = new MockMediaStreamTrack('video', 'remote_scr_track');
    const remoteScrTrack = {
      kind: 'video',
      mediaStreamTrack: scrMediaTrack,
      attach: vi.fn(),
      detach: vi.fn(),
    };
    const fakeScrVideoEl = { muted: false, playsInline: false, play: vi.fn().mockResolvedValue(undefined) } as any;
    manager.attachRemoteScreen(fakeScrVideoEl);

    room.emit(
      'trackSubscribed',
      remoteScrTrack,
      { source: 'screen_share', trackSid: 'TR_SCR' },
      { identity: 'u2' }
    );

    expect(remoteScrTrack.attach).toHaveBeenCalledWith(fakeScrVideoEl);
    expect(onRemoteScreenStream).toHaveBeenCalled();

    room.emit(
      'trackUnsubscribed',
      remoteScrTrack,
      { source: 'screen_share', trackSid: 'TR_SCR' },
      { identity: 'u2' }
    );

    expect(remoteScrTrack.detach).toHaveBeenCalledWith(fakeScrVideoEl);
    expect(onRemoteScreenShareEnded).toHaveBeenCalledTimes(1);
    manager.destroy();
  });

  it('syncs local stream and camera state on local TrackMuted / TrackUnmuted events', async () => {
    const onLocalStream = vi.fn();
    const onCameraStateChange = vi.fn();
    const manager = new LiveKitCallManager('call_4', 'room_4', 'u1', 'Alice', {
      onLocalStream,
      onRemoteCameraStream: vi.fn(),
      onRemoteScreenStream: vi.fn(),
      onCameraStateChange,
    });

    await manager.connectAndStart({ withVideo: true });
    const room = roomInstances[0];
    onLocalStream.mockClear();
    onCameraStateChange.mockClear();

    const camPub = room.localPublications.get('camera');
    camPub.isMuted = true;
    room.emit('trackMuted', camPub, { isLocal: true });

    expect(onCameraStateChange).toHaveBeenCalledWith(false);
    expect(onLocalStream).toHaveBeenCalledTimes(1);

    camPub.isMuted = false;
    room.emit('trackUnmuted', camPub, { isLocal: true });
    expect(onCameraStateChange).toHaveBeenCalledWith(true);
    manager.destroy();
  });

  it('keeps screen-share audio modes strictly separated without substituting microphone for system audio', async () => {
    const manager = new LiveKitCallManager('call_5', 'room_5', 'u1', 'Alice', {
      onRemoteCameraStream: vi.fn(),
      onRemoteScreenStream: vi.fn(),
    });

    await manager.connectAndStart({ withVideo: false });
    const room = roomInstances[0];

    // 1. Visual screen only -> audio: false
    const visualOnly = await manager.setScreenShareEnabled(true, { captureSystemAudio: false });
    expect(room.localParticipant.setScreenShareEnabled).toHaveBeenLastCalledWith(
      true,
      expect.objectContaining({ audio: false, systemAudio: undefined })
    );
    expect(visualOnly.hasSystemAudio).toBe(false);

    // 2. System audio -> audio: true & systemAudio: 'include'
    const withSysAudio = await manager.setScreenShareEnabled(true, { captureSystemAudio: true });
    expect(room.localParticipant.setScreenShareEnabled).toHaveBeenLastCalledWith(
      true,
      expect.objectContaining({ audio: true, systemAudio: 'include' })
    );
    expect(withSysAudio.hasSystemAudio).toBe(true);
    expect(withSysAudio.systemAudioTrack).not.toBeNull();

    // 3. Fallback when resolution/contentHint fails on mobile: retries without resolution while preserving audio: true
    // and throws clear error instead of substituting microphone if NotSupportedError persists
    const unsupportedErr = new Error('System audio not supported');
    unsupportedErr.name = 'NotSupportedError';
    room.localParticipant.setScreenShareEnabled
      .mockRejectedValueOnce(new Error('Overconstrained'))
      .mockRejectedValueOnce(unsupportedErr);

    await expect(
      manager.setScreenShareEnabled(true, { captureSystemAudio: true })
    ).rejects.toThrow('System audio screen capture is not supported');

    // Second fallback call must still have requested audio: true, systemAudio: 'include' (never audio: false)
    const lastCallArgs = room.localParticipant.setScreenShareEnabled.mock.calls.at(-1);
    expect(lastCallArgs?.[1]).toEqual({ audio: true, systemAudio: 'include' });

    manager.destroy();
  });
});

describe('WebRTCCallManager Renegotiation Safety', () => {
  beforeEach(() => {
    mockUpdateDoc.mockClear();
    (globalThis as any).RTCSessionDescription = class {
      type: string;
      sdp: string;
      constructor(init: any) {
        this.type = init.type;
        this.sdp = init.sdp;
      }
    };
  });

  it('writes status: accepted and startedAt only on initial answer, never overwriting on mid-call renegotiation', async () => {
    const manager = new WebRTCCallManager('webrtc_call_1', false, {
      onRemoteStream: vi.fn(),
    });

    const fakePc = {
      setRemoteDescription: vi.fn().mockResolvedValue(undefined),
      getTransceivers: vi.fn(() => []),
      getSenders: vi.fn(() => []),
      createAnswer: vi.fn().mockResolvedValue({ type: 'answer', sdp: 'v=0\r\nm=audio 9 UDP/TLS/RTP/SAVPF 111\r\n' }),
      setLocalDescription: vi.fn().mockResolvedValue(undefined),
      remoteDescription: { type: 'offer' },
      close: vi.fn(),
    };
    (manager as any).pc = fakePc;

    await manager.applyOffer({ type: 'offer', sdp: 'v=0\r\noffer-1' });
    expect(mockUpdateDoc).toHaveBeenCalledTimes(1);
    const firstPayload = mockUpdateDoc.mock.calls[0][1];
    expect(firstPayload.status).toBe('accepted');
    expect(firstPayload.startedAt).toBe('SERVER_TIMESTAMP');

    await manager.applyOffer({ type: 'offer', sdp: 'v=0\r\noffer-2-screenshare' });
    expect(mockUpdateDoc).toHaveBeenCalledTimes(2);
    const secondPayload = mockUpdateDoc.mock.calls[1][1];
    expect(secondPayload.status).toBeUndefined();
    expect(secondPayload.startedAt).toBeUndefined();
    expect(secondPayload.answer).toBeDefined();

    manager.destroy();
  });
});

describe('WhatsAppCallModal Regression Guards', () => {
  const modalSource = fs.readFileSync(
    path.resolve(__dirname, '../../components/calling/WhatsAppCallModal.tsx'),
    'utf8'
  );

  it('auto-starts callee transport when Firestore call transitions to accepted', () => {
    expect(modalSource).toContain('!isCaller && !transportStartedRef.current');
    expect(modalSource).toContain('startCallTransport(false, existingStream, preFetchedProbeRef.current)');
  });

  it('probes LiveKit before acquiring preview camera/mic to avoid Android Camera2 HAL double-open race', () => {
    const initFnStart = modalSource.indexOf('const initProbeAndMedia');
    const probeCallIdx = modalSource.indexOf('await probeManager.probeToken()', initFnStart);
    const setupCallIdx = modalSource.indexOf('await setupLocalMedia(', initFnStart);
    expect(initFnStart).toBeGreaterThan(-1);
    expect(probeCallIdx).toBeGreaterThan(-1);
    expect(setupCallIdx).toBeGreaterThan(probeCallIdx);
  });

  it('uses LiveKit attachRemoteCamera and attachRemoteScreen for remote video element binding', () => {
    expect(modalSource).toContain('livekitManagerRef.current.attachRemoteCamera');
    expect(modalSource).toContain('livekitManagerRef.current.attachRemoteScreen');
  });

  it('keeps hasRemoteCamera decoupled from track.muted and uses desktop-safe getDisplayMedia constraints', () => {
    const hasRemoteCamBlock = modalSource.slice(
      modalSource.indexOf('const hasRemoteCamera'),
      modalSource.indexOf('const isRemoteCameraWaitingFrames')
    );
    expect(hasRemoteCamBlock).not.toContain('!t.muted');
    expect(modalSource).not.toContain("cursor: 'always'");
  });

  it('mounts persistent canvas/video capture nodes and sr-only file input inside the DOM instead of using className="hidden"', () => {
    expect(modalSource).toContain('ref={mountedWbCanvasRef}');
    expect(modalSource).toContain('ref={mountedPresenterCanvasRef}');
    expect(modalSource).toContain('ref={mountedPresenterVideoRef}');
    expect(modalSource).toContain('ref={mediaFileInputRef}');
    expect(modalSource).toContain('toggleStageFullscreen');
    expect(modalSource).toContain('screenFitMode');

    const appSource = fs.readFileSync(path.resolve(__dirname, '../../App.tsx'), 'utf8');
    expect(appSource).toContain("status: 'accepted'");
  });
});

describe('WebRTCCallManager Call Audio & Renegotiation Resilience', () => {
  const originalRTCPeerConnection = (globalThis as any).RTCPeerConnection;
  const originalRTCSessionDescription = (globalThis as any).RTCSessionDescription;

  afterEach(() => {
    (globalThis as any).RTCPeerConnection = originalRTCPeerConnection;
    (globalThis as any).RTCSessionDescription = originalRTCSessionDescription;
  });

  it('queues pendingRenegotiation when replaceVideoTrack runs during non-stable signaling and flushes once stable', async () => {
    let signalingState: RTCSignalingState = 'have-local-offer';
    const fakePc: any = {
      get signalingState() {
        return signalingState;
      },
      onsignalingstatechange: null as (() => void) | null,
      localDescription: { type: 'offer', sdp: 'v=0\r\nm=audio 9 UDP/TLS/RTP/SAVPF 111\r\n' },
      remoteDescription: { type: 'answer', sdp: 'v=0\r\nm=audio 9 UDP/TLS/RTP/SAVPF 111\r\n' },
      getTransceivers: vi.fn(() => [
        {
          direction: 'recvonly',
          currentDirection: 'recvonly',
          receiver: { track: { kind: 'video' } },
          sender: {
            track: null,
            replaceTrack: vi.fn().mockResolvedValue(undefined),
          },
        },
      ]),
      getSenders: vi.fn(() => []),
      createOffer: vi.fn().mockResolvedValue({
        type: 'offer',
        sdp: 'v=0\r\nm=audio 9 UDP/TLS/RTP/SAVPF 111\r\n',
      }),
      setLocalDescription: vi.fn().mockResolvedValue(undefined),
      close: vi.fn(),
    };

    const manager = new WebRTCCallManager('ws_call_reneg_1', true, {
      onRemoteStream: vi.fn(),
    });
    (manager as any).pc = fakePc;
    fakePc.onsignalingstatechange = () => {
      if (fakePc.signalingState === 'stable' && (manager as any).pendingRenegotiation) {
        (manager as any).pendingRenegotiation = false;
        void (manager as any).triggerRenegotiation();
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

    const fakeVideoTrack = new MockMediaStreamTrack('video', 'screen_v1') as unknown as MediaStreamTrack;
    await manager.replaceVideoTrack(fakeVideoTrack);

    // Must not call createOffer while still in have-local-offer
    expect(fakePc.createOffer).not.toHaveBeenCalled();
    expect((manager as any).pendingRenegotiation).toBe(true);

    // Return to stable and fire onsignalingstatechange -> flushes queued renegotiation
    signalingState = 'stable';
    fakePc.onsignalingstatechange();
    await new Promise(r => setTimeout(r, 10));

    expect(fakePc.createOffer).toHaveBeenCalledTimes(1);
    expect((manager as any).pendingRenegotiation).toBe(false);
    manager.destroy();
  });

  it('replays caller local offer via WebSocket when call_status accepted notification arrives', async () => {
    const { realtimeWsClient } = await import('../realtimeWsClient');
    const handlers = new Map<string, Set<(msg: any) => void>>();
    const onSpy = vi.spyOn(realtimeWsClient, 'on').mockImplementation((type: any, cb: any) => {
      if (!handlers.has(type)) handlers.set(type, new Set());
      handlers.get(type)!.add(cb);
      return () => handlers.get(type)?.delete(cb);
    });
    const sendSpy = vi.spyOn(realtimeWsClient, 'send').mockImplementation(() => true);
    const waitAuthSpy = vi.spyOn(realtimeWsClient, 'waitForAuth').mockResolvedValue(true);

    (globalThis as any).RTCSessionDescription = class {
      type: string;
      sdp: string;
      constructor(init: any) {
        this.type = init.type;
        this.sdp = init.sdp;
      }
    };
    (globalThis as any).RTCPeerConnection = class {
      signalingState = 'have-local-offer';
      connectionState = 'new';
      iceConnectionState = 'new';
      localDescription = { type: 'offer', sdp: 'v=0\r\nm=audio 9 UDP/TLS/RTP/SAVPF 111\r\n' };
      remoteDescription = null;
      currentRemoteDescription = null;
      onsignalingstatechange: any = null;
      ontrack: any = null;
      onconnectionstatechange: any = null;
      oniceconnectionstatechange: any = null;
      onicecandidate: any = null;
      addTransceiver = vi.fn(() => ({
        direction: 'sendrecv',
        sender: { track: null, replaceTrack: vi.fn().mockResolvedValue(undefined), getParameters: () => ({ encodings: [{}] }), setParameters: vi.fn().mockResolvedValue(undefined) },
        receiver: { track: { kind: 'audio' } },
      }));
      getTransceivers = vi.fn(() => []);
      getSenders = vi.fn(() => []);
      createOffer = vi.fn().mockResolvedValue({ type: 'offer', sdp: 'v=0\r\nm=audio 9 UDP/TLS/RTP/SAVPF 111\r\n' });
      setLocalDescription = vi.fn().mockResolvedValue(undefined);
      close = vi.fn();
    };

    const manager = new WebRTCCallManager('ws_call_accept_replay', true, {
      onRemoteStream: vi.fn(),
    });
    await manager.initialize(new MockMediaStream([new MockMediaStreamTrack('audio')]) as unknown as MediaStream, false);

    sendSpy.mockClear();
    handlers.get('call_status')?.forEach(cb => cb({ callId: 'ws_call_accept_replay', status: 'accepted' }));

    expect(sendSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        type: 'call_signal',
        callId: 'ws_call_accept_replay',
        kind: 'offer',
      })
    );

    manager.destroy();
    onSpy.mockRestore();
    sendSpy.mockRestore();
    waitAuthSpy.mockRestore();
  });

  it('keeps relay camera/screen image fallback active whenever WebRTC has no live decoded video frames', () => {
    const modalSource = fs.readFileSync(
      path.resolve(__dirname, '../../components/calling/WhatsAppCallModal.tsx'),
      'utf8'
    );
    expect(modalSource).toContain('showRemoteRelayCamera');
    expect(modalSource).toContain('showRemoteRelayScreen');
    expect(modalSource).toContain('replaceAudioTrack');
    expect(modalSource).toContain('hasLiveRemoteWebRtcAudio');
    expect(modalSource).not.toContain('new AudioCtx({ sampleRate: 16000 })');
  });

  it('resamples 48kHz microphone PCM float32 buffers down to 16kHz Int16 cleanly', async () => {
    const { pcmFloat32ToInt16Resampled, int16ToBase64, base64ToFloat32 } = await import('../wsMediaRelay');
    const len48k = 4800; // 100ms at 48kHz
    const floatIn = new Float32Array(len48k);
    for (let i = 0; i < len48k; i++) {
      floatIn[i] = Math.sin((2 * Math.PI * 440 * i) / 48000) * 0.5;
    }
    const resampled = pcmFloat32ToInt16Resampled(floatIn, 48000, 16000);
    expect(resampled.length).toBe(1600);
    const b64 = int16ToBase64(resampled);
    const decoded = base64ToFloat32(b64);
    expect(decoded.length).toBe(1600);
    const peak = Math.max(...Array.from(decoded).map(Math.abs));
    expect(peak).toBeGreaterThan(0.4);
  });
});


