import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import fs from 'fs';
import path from 'path';
import {
  detectScreenShareCapabilities,
  captureNativeDisplayStream,
  captureRearCameraShareStream,
  drawLetterboxedSourceToCanvas,
} from '../screenShareService';

class MockMediaStreamTrack {
  id: string;
  kind: 'audio' | 'video';
  enabled = true;
  muted = false;
  readyState: MediaStreamTrackState = 'live';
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
    if (type === 'ended') {
      this.readyState = 'ended';
    }
    this.listeners.get(type)?.forEach((cb) => cb());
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
    return this.tracks.filter((t) => t.kind === 'video');
  }

  getAudioTracks() {
    return this.tracks.filter((t) => t.kind === 'audio');
  }
}

if (typeof (globalThis as any).MediaStream === 'undefined') {
  (globalThis as any).MediaStream = MockMediaStream;
}

const roomInstances: any[] = [];

vi.mock('../firebase', () => ({
  auth: { currentUser: null },
  db: {},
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
    remoteParticipants = new Map<string, any>();
    canPlaybackAudio = true;
    connect = vi.fn().mockResolvedValue(undefined);
    disconnect = vi.fn().mockResolvedValue(undefined);
    startAudio = vi.fn().mockResolvedValue(undefined);
    on = vi.fn();
    removeAllListeners = vi.fn();

    localParticipant = {
      identity: 'local_user',
      setMicrophoneEnabled: vi.fn().mockResolvedValue(undefined),
      setCameraEnabled: vi.fn().mockResolvedValue(undefined),
      setScreenShareEnabled: vi.fn().mockResolvedValue(undefined),
      publishTrack: vi.fn().mockResolvedValue({}),
      unpublishTrack: vi.fn().mockResolvedValue(undefined),
      getTrackPublication: vi.fn(() => undefined),
    };

    constructor() {
      roomInstances.push(this);
    }
  }

  return { Room: MockRoom, RoomEvent, Track, ConnectionQuality, VideoPresets };
});

import { LiveKitCallManager } from '../livekitCallManager';

describe('Cross-Device Screen Share Capabilities', () => {
  it('detects iPhone Safari without getDisplayMedia while confirming universal share methods work', () => {
    const caps = detectScreenShareCapabilities({
      userAgent:
        'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1',
      platform: 'iPhone',
      maxTouchPoints: 5,
      isEmbeddedIframe: false,
      isSecureContext: true,
      hasGetDisplayMedia: false,
      hasGetUserMedia: true,
      hasCanvasCaptureStream: true,
    });

    expect(caps.isIOS).toBe(true);
    expect(caps.isAndroid).toBe(false);
    expect(caps.isMobile).toBe(true);
    expect(caps.supportsNativeDisplayCapture).toBe(false);
    expect(caps.supportsCanvasCapture).toBe(true);
    expect(caps.supportsCameraCapture).toBe(true);
    expect(caps.supportsAnyShareMethod).toBe(true);
    expect(caps.nativeNote).toContain('Photo/Video Share');
    expect(caps.nativeNote).toContain('Back Camera');
  });

  it('detects iPadOS desktop-class Safari via MacIntel + touch points', () => {
    const caps = detectScreenShareCapabilities({
      userAgent:
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15',
      platform: 'MacIntel',
      maxTouchPoints: 5,
      isEmbeddedIframe: false,
      isSecureContext: true,
      hasGetDisplayMedia: false,
      hasGetUserMedia: true,
      hasCanvasCaptureStream: true,
    });

    expect(caps.isIOS).toBe(true);
    expect(caps.isMobile).toBe(true);
  });

  it('detects Android Chrome native screen sharing and flags embedded iframe / in-app WebViews', () => {
    const androidStandAlone = detectScreenShareCapabilities({
      userAgent:
        'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36',
      platform: 'Linux armv8l',
      maxTouchPoints: 5,
      isEmbeddedIframe: false,
      isSecureContext: true,
      hasGetDisplayMedia: true,
      hasGetUserMedia: true,
      hasCanvasCaptureStream: true,
    });
    expect(androidStandAlone.isAndroid).toBe(true);
    expect(androidStandAlone.supportsNativeDisplayCapture).toBe(true);
    expect(androidStandAlone.nativeNote).toBeNull();

    const embeddedAndroid = detectScreenShareCapabilities({
      userAgent:
        'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/126.0.0.0 Mobile Safari/537.36 [FBAN/EMA;]',
      platform: 'Linux armv8l',
      maxTouchPoints: 5,
      isEmbeddedIframe: true,
      isSecureContext: true,
      hasGetDisplayMedia: false,
      hasGetUserMedia: true,
      hasCanvasCaptureStream: true,
    });
    expect(embeddedAndroid.isInAppBrowser).toBe(true);
    expect(embeddedAndroid.isEmbeddedIframe).toBe(true);
    expect(embeddedAndroid.nativeNote).toContain('Open in Browser Tab');
  });

  it('flags desktop Chrome as supporting native display capture cleanly', () => {
    const desktop = detectScreenShareCapabilities({
      userAgent:
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/126.0.0.0 Safari/537.36',
      platform: 'Win32',
      maxTouchPoints: 0,
      isEmbeddedIframe: false,
      isSecureContext: true,
      hasGetDisplayMedia: true,
      hasGetUserMedia: true,
      hasCanvasCaptureStream: true,
    });

    expect(desktop.isMobile).toBe(false);
    expect(desktop.supportsNativeDisplayCapture).toBe(true);
    expect(desktop.nativeNote).toBeNull();
  });
});

describe('Native Display & Rear Camera Capture Fallbacks', () => {
  const originalNavigator = globalThis.navigator;

  afterEach(() => {
    Object.defineProperty(globalThis, 'navigator', {
      value: originalNavigator,
      configurable: true,
    });
  });

  it('falls back cleanly to visual-only capture when mobile/OS rejects system audio', async () => {
    const mockStream = new MockMediaStream([new MockMediaStreamTrack('video')]) as unknown as MediaStream;
    const unsupportedErr = Object.assign(new Error('System audio not supported'), {
      name: 'NotSupportedError',
    });
    const getDisplayMedia = vi
      .fn()
      .mockRejectedValueOnce(unsupportedErr)
      .mockResolvedValueOnce(mockStream);

    Object.defineProperty(globalThis, 'navigator', {
      value: { mediaDevices: { getDisplayMedia } },
      configurable: true,
    });

    const result = await captureNativeDisplayStream(true);
    expect(result.systemAudioFallback).toBe(true);
    expect(result.stream).toBe(mockStream);
    expect(getDisplayMedia).toHaveBeenCalledTimes(2);
    expect(getDisplayMedia.mock.calls[1][0]).toEqual({ video: true, audio: false });
  });

  it('propagates user cancellation (NotAllowedError) without fallback retry', async () => {
    const deniedErr = Object.assign(new Error('Permission denied'), { name: 'NotAllowedError' });
    const getDisplayMedia = vi.fn().mockRejectedValue(deniedErr);

    Object.defineProperty(globalThis, 'navigator', {
      value: { mediaDevices: { getDisplayMedia } },
      configurable: true,
    });

    await expect(captureNativeDisplayStream(true)).rejects.toThrow('Permission denied');
    expect(getDisplayMedia).toHaveBeenCalledTimes(1);
  });

  it('captures rear environment camera and falls back to generic video camera when needed', async () => {
    const fallbackStream = new MockMediaStream([new MockMediaStreamTrack('video')]) as unknown as MediaStream;
    const overconstrained = Object.assign(new Error('No environment camera'), {
      name: 'OverconstrainedError',
    });
    const getUserMedia = vi
      .fn()
      .mockRejectedValueOnce(overconstrained)
      .mockResolvedValueOnce(fallbackStream);

    Object.defineProperty(globalThis, 'navigator', {
      value: { mediaDevices: { getUserMedia } },
      configurable: true,
    });

    const res = await captureRearCameraShareStream();
    expect(res).toBe(fallbackStream);
    expect(getUserMedia.mock.calls[0][0]).toMatchObject({
      video: { facingMode: { ideal: 'environment' } },
      audio: false,
    });
    expect(getUserMedia.mock.calls[1][0]).toEqual({ video: true, audio: false });
  });

  it('uses enumerated rear camera deviceId before falling back to generic video', async () => {
    const rearStream = new MockMediaStream([new MockMediaStreamTrack('video')]) as unknown as MediaStream;
    const overconstrained = Object.assign(new Error('No environment constraint'), {
      name: 'OverconstrainedError',
    });
    const getUserMedia = vi
      .fn()
      .mockRejectedValueOnce(overconstrained)
      .mockResolvedValueOnce(rearStream);
    const enumerateDevices = vi.fn().mockResolvedValue([
      { kind: 'videoinput', deviceId: 'front_cam', label: 'Front Camera' },
      { kind: 'videoinput', deviceId: 'rear_cam_id', label: 'Back Dual Wide Camera' },
    ]);

    Object.defineProperty(globalThis, 'navigator', {
      value: { mediaDevices: { getUserMedia, enumerateDevices } },
      configurable: true,
    });

    const res = await captureRearCameraShareStream();
    expect(res).toBe(rearStream);
    expect(getUserMedia).toHaveBeenCalledTimes(2);
    expect(getUserMedia.mock.calls[1][0]).toEqual({
      video: { deviceId: { exact: 'rear_cam_id' } },
      audio: false,
    });
  });

  it('draws letterboxed media onto canvas cleanly for rotated portrait mobile screenshots', () => {
    const ops: string[] = [];
    const ctx = {
      fillStyle: '',
      fillRect: () => ops.push('fillRect'),
      save: () => ops.push('save'),
      translate: () => ops.push('translate'),
      rotate: () => ops.push('rotate'),
      drawImage: () => ops.push('drawImage'),
      restore: () => ops.push('restore'),
    } as unknown as CanvasRenderingContext2D;

    drawLetterboxedSourceToCanvas(ctx, { naturalWidth: 1170, naturalHeight: 2532 } as any, 1280, 720, 90);
    expect(ops).toEqual(['fillRect', 'save', 'translate', 'rotate', 'drawImage', 'restore']);
  });
});

describe('LiveKitCallManager Custom Screen Share Publishing & Cleanup', () => {
  beforeEach(() => {
    roomInstances.length = 0;
    (globalThis as any).fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        configured: true,
        token: 'tok_custom',
        url: 'wss://livekit.example.com',
      }),
    });
  });

  it('publishes custom canvas/camera streams in the ScreenShare slot and cleans up on stop & destroy', async () => {
    const manager = new LiveKitCallManager('call_xs', 'room_xs', 'u_iphone', 'Alice', {
      onRemoteCameraStream: vi.fn(),
      onRemoteScreenStream: vi.fn(),
    });
    await manager.connectAndStart({ withVideo: false });
    const room = roomInstances[0];

    const vTrack = new MockMediaStreamTrack('video', 'canvas_wb_v1');
    const stream = new MockMediaStream([vTrack]) as unknown as MediaStream;
    const onStop = vi.fn();

    const res = await manager.publishCustomScreenStream(stream, onStop);
    expect(res.stream).toBe(stream);
    expect(room.localParticipant.publishTrack).toHaveBeenCalledWith(
      vTrack,
      expect.objectContaining({ source: 'screen_share', name: 'screen-share' })
    );

    vTrack.dispatch('ended');
    expect(onStop).toHaveBeenCalledTimes(1);

    await manager.setScreenShareEnabled(false);
    expect(room.localParticipant.unpublishTrack).toHaveBeenCalledWith(vTrack, true);

    manager.destroy();
  });
});

describe('WhatsAppCallModal Cross-Device Screen Share Regression Guards', () => {
  const modalSource = fs.readFileSync(
    path.resolve(__dirname, '../../components/calling/WhatsAppCallModal.tsx'),
    'utf8'
  );

  it('removes the dead-end mobile/embedded browser error toast and opens the cross-device Share Hub', () => {
    expect(modalSource).not.toContain('Screen sharing is not supported in this mobile/embedded browser');
    expect(modalSource).toContain('detectScreenShareCapabilities()');
    expect(modalSource).toContain('startWhiteboardShare');
    expect(modalSource).toContain('startRearCameraShare');
    expect(modalSource).toContain('handleMediaFileSelected');
    expect(modalSource).toContain('Open in Browser Tab');
  });

  it('never uses window.open or window.alert for embedded-browser escape flows', () => {
    expect(modalSource).not.toContain('window.open(');
    expect(modalSource).not.toContain('window.alert(');
    expect(modalSource).not.toContain("cursor: 'always'");
  });
});
