/**
 * Media Device Service
 * Robust, cross-browser handling for Microphone and Camera devices,
 * constraint fallbacks, device enumeration, live audio metering, and lifecycle management.
 */

export interface MediaDeviceErrorInfo {
  type: 'NotAllowedError' | 'NotFoundError' | 'NotReadableError' | 'OverconstrainedError' | 'SecurityError' | 'Unknown';
  message: string;
  isIframeBlocked: boolean;
  canRetry: boolean;
}

export function parseMediaError(err: any, mediaType: 'microphone' | 'camera' = 'microphone'): MediaDeviceErrorInfo {
  const name = err?.name || '';
  const msg = err?.message || '';
  const isIframe = typeof window !== 'undefined' && window.self !== window.top;
  const isExplicitlyInsecure = typeof window !== 'undefined' && 
    window.isSecureContext === false && 
    window.location.hostname !== 'localhost' && 
    window.location.hostname !== '127.0.0.1';

  if (isExplicitlyInsecure) {
    return {
      type: 'SecurityError',
      message: `${mediaType === 'microphone' ? 'Microphone' : 'Camera'} access requires a secure (HTTPS) connection.`,
      isIframeBlocked: false,
      canRetry: false,
    };
  }

  if (name === 'NotAllowedError' || name === 'PermissionDeniedError' || msg.includes('Permission denied')) {
    if (isIframe) {
      return {
        type: 'NotAllowedError',
        message: `${mediaType === 'microphone' ? 'Microphone' : 'Camera'} permission is restricted by AI Studio preview. Please click "Open in New Tab" at the top right to use the ${mediaType} for real calls and recording.`,
        isIframeBlocked: true,
        canRetry: true,
      };
    }
    return {
      type: 'NotAllowedError',
      message: `${mediaType === 'microphone' ? 'Microphone' : 'Camera'} access was denied. Please click the lock icon in your address bar to allow permissions and click Retry.`,
      isIframeBlocked: false,
      canRetry: true,
    };
  }

  if (name === 'NotFoundError' || name === 'DevicesNotFoundError' || msg.includes('not found')) {
    return {
      type: 'NotFoundError',
      message: `No ${mediaType === 'microphone' ? 'microphone' : 'camera'} device was detected on your system. Please connect an audio input device.`,
      isIframeBlocked: false,
      canRetry: true,
    };
  }

  if (name === 'NotReadableError' || name === 'TrackStartError' || msg.includes('in use') || msg.includes('busy')) {
    return {
      type: 'NotReadableError',
      message: `Your ${mediaType === 'microphone' ? 'microphone' : 'camera'} is currently busy or being used by another application or tab. Please close other voice/video apps and click Retry.`,
      isIframeBlocked: false,
      canRetry: true,
    };
  }

  if (name === 'OverconstrainedError') {
    return {
      type: 'OverconstrainedError',
      message: `The requested ${mediaType} settings are not supported by your hardware.`,
      isIframeBlocked: false,
      canRetry: true,
    };
  }

  if (name === 'SecurityError') {
    return {
      type: 'SecurityError',
      message: `${mediaType === 'microphone' ? 'Microphone' : 'Camera'} access was blocked due to browser security restrictions.`,
      isIframeBlocked: isIframe,
      canRetry: true,
    };
  }

  return {
    type: 'Unknown',
    message: msg || `Failed to access ${mediaType}. Please check your device settings.`,
    isIframeBlocked: isIframe,
    canRetry: true,
  };
}

/**
 * Acquire microphone stream with fallback constraints
 */
export async function getMicrophoneStream(preferredDeviceId?: string): Promise<MediaStream> {
  if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
    throw new Error('Hardware media access (navigator.mediaDevices.getUserMedia) is not supported in this browser.');
  }

  const audioConstraints: MediaTrackConstraints = {
    echoCancellation: true,
    noiseSuppression: true,
    autoGainControl: true,
  };

  if (preferredDeviceId) {
    audioConstraints.deviceId = { exact: preferredDeviceId };
  }

  const primaryConstraints: MediaStreamConstraints = {
    audio: audioConstraints,
    video: false,
  };

  try {
    const stream = await navigator.mediaDevices.getUserMedia(primaryConstraints);
    stream.getAudioTracks().forEach(track => {
      track.enabled = true;
    });
    const track = stream.getAudioTracks()[0];
    if (track) {
      console.log('[MediaDeviceService]: Microphone stream acquired with settings:', track.getSettings());
    }
    return stream;
  } catch (err: any) {
    console.warn('[MediaDeviceService]: Primary microphone acquisition notice, retrying with basic { audio: true }...', err);
    try {
      const basicStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
      basicStream.getAudioTracks().forEach(track => {
        track.enabled = true;
      });
      return basicStream;
    } catch (basicErr) {
      throw basicErr;
    }
  }
}

/**
 * Acquire camera stream with fallback constraints
 */
export async function getCameraStream(
  facingMode: 'user' | 'environment' = 'user',
  preferredDeviceId?: string
): Promise<MediaStream> {
  if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
    throw new Error('Hardware media access (navigator.mediaDevices.getUserMedia) is not supported in this browser.');
  }

  const primaryConstraints: MediaStreamConstraints = {
    video: preferredDeviceId
      ? {
          deviceId: { exact: preferredDeviceId },
          width: { ideal: 1280, max: 1920 },
          height: { ideal: 720, max: 1080 },
        }
      : {
          facingMode: { ideal: facingMode },
          width: { ideal: 1280, max: 1920 },
          height: { ideal: 720, max: 1080 },
        },
    audio: false,
  };

  try {
    return await navigator.mediaDevices.getUserMedia(primaryConstraints);
  } catch (err: any) {
    if (err?.name === 'OverconstrainedError') {
      console.warn('[MediaDeviceService]: Ideal video constraints failed, retrying with basic video...');
      return await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
    }
    throw err;
  }
}

/**
 * Acquire combined Audio & Video stream with robust fallback
 */
export async function getCallMediaStream(
  optionsOrWithVideo: boolean | {
    withVideo: boolean;
    facingMode?: 'user' | 'environment';
    audioDeviceId?: string;
    videoDeviceId?: string;
  },
  facingModeArg?: 'user' | 'environment'
): Promise<MediaStream> {
  const options = typeof optionsOrWithVideo === 'boolean'
    ? { withVideo: optionsOrWithVideo, facingMode: facingModeArg || 'user' }
    : optionsOrWithVideo;

  const { withVideo, facingMode = 'user', audioDeviceId, videoDeviceId } = options;

  let audioStream: MediaStream | null = null;
  let videoStream: MediaStream | null = null;

  // 1. Try to acquire audio
  try {
    audioStream = await getMicrophoneStream(audioDeviceId);
  } catch (audioErr: any) {
    console.warn('[MediaDeviceService]: Audio capture error:', audioErr);
    // If video is not requested, audio is strictly required
    if (!withVideo) throw audioErr;
  }

  // 2. Try to acquire video if requested
  if (withVideo) {
    try {
      videoStream = await getCameraStream(facingMode, videoDeviceId);
    } catch (videoErr: any) {
      console.warn('[MediaDeviceService]: Video capture error:', videoErr);
      // If audio also failed, throw video error
      if (!audioStream) throw videoErr;
    }
  }

  // Combine available tracks into a single stream
  const combined = new MediaStream();
  if (audioStream) {
    audioStream.getAudioTracks().forEach(t => combined.addTrack(t));
  }
  if (videoStream) {
    videoStream.getVideoTracks().forEach(t => combined.addTrack(t));
  }

  return combined;
}

/**
 * Enumerate available audio input devices (Microphones)
 */
export async function getAudioInputDevices(): Promise<MediaDeviceInfo[]> {
  if (typeof navigator === 'undefined' || !navigator.mediaDevices?.enumerateDevices) {
    return [];
  }
  try {
    const devices = await navigator.mediaDevices.enumerateDevices();
    return devices.filter(d => d.kind === 'audioinput');
  } catch (err) {
    console.warn('[MediaDeviceService]: Device enumeration notice:', err);
    return [];
  }
}

/**
 * Enumerate available video input devices (Cameras)
 */
export async function getVideoInputDevices(): Promise<MediaDeviceInfo[]> {
  if (typeof navigator === 'undefined' || !navigator.mediaDevices?.enumerateDevices) {
    return [];
  }
  try {
    const devices = await navigator.mediaDevices.enumerateDevices();
    return devices.filter(d => d.kind === 'videoinput');
  } catch (err) {
    console.warn('[MediaDeviceService]: Device enumeration notice:', err);
    return [];
  }
}

export interface CameraSwitchResult {
  switched: boolean;
  singleCamera?: boolean;
  stream?: MediaStream;
  track?: MediaStreamTrack;
  facingMode: 'user' | 'environment';
  deviceId?: string;
}

/**
 * Switch between Front & Back cameras (or multiple video devices) WITHOUT interrupting audio.
 * Safely detects single-camera desktops and falls back across deviceId -> facingMode constraints.
 */
export async function switchCameraTrack(params: {
  currentTrack?: MediaStreamTrack | null;
  currentFacing: 'user' | 'environment';
  currentDeviceId?: string;
}): Promise<CameraSwitchResult> {
  const nextFacing: 'user' | 'environment' =
    params.currentFacing === 'user' ? 'environment' : 'user';

  if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
    throw new Error('Camera switching is not supported in this browser.');
  }

  const cameras = await getVideoInputDevices();
  const activeSettings = params.currentTrack?.getSettings?.();
  const activeDeviceId = params.currentDeviceId || activeSettings?.deviceId;

  // Pick a different deviceId when multiple physical cameras exist
  let targetDeviceId: string | undefined;
  if (cameras.length > 1) {
    const otherCameras = cameras.filter(c => c.deviceId && c.deviceId !== activeDeviceId);
    if (otherCameras.length > 0) {
      // Prefer camera matching desired facing label if labeled
      const facingKeyword = nextFacing === 'environment' ? /back|rear|environment/i : /front|user|facetime/i;
      const matched = otherCameras.find(c => facingKeyword.test(c.label || ''));
      targetDeviceId = (matched || otherCameras[0]).deviceId;
    }
  } else if (cameras.length === 1 && activeDeviceId) {
    // Only 1 camera reported — test if browser/hardware actually rejects facingMode toggle
    const label = (cameras[0].label || '').toLowerCase();
    const looksLikeSingleDesktopCam =
      !label.includes('front') && !label.includes('back') && !label.includes('rear') && !label.includes('environment');
    if (looksLikeSingleDesktopCam && activeSettings?.facingMode === undefined) {
      return {
        switched: false,
        singleCamera: true,
        facingMode: params.currentFacing,
        deviceId: activeDeviceId,
      };
    }
  }

  let newStream: MediaStream;
  try {
    // Prefer exact target deviceId when known from multi-camera enumeration, else facingMode constraint
    if (targetDeviceId) {
      newStream = await navigator.mediaDevices.getUserMedia({
        video: {
          deviceId: { exact: targetDeviceId },
          width: { ideal: 1280, max: 1920 },
          height: { ideal: 720, max: 1080 },
        },
        audio: false,
      });
    } else {
      newStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { exact: nextFacing },
          width: { ideal: 1280, max: 1920 },
          height: { ideal: 720, max: 1080 },
        },
        audio: false,
      });
    }
  } catch (primaryErr: any) {
    // If exact constraint is unsupported, try ideal facingMode (mobile browsers often allow ideal swap)
    if (primaryErr?.name === 'OverconstrainedError' || primaryErr?.name === 'NotFoundError') {
      if (cameras.length <= 1 && !targetDeviceId) {
        return {
          switched: false,
          singleCamera: true,
          facingMode: params.currentFacing,
          deviceId: activeDeviceId,
        };
      }
      newStream = await getCameraStream(nextFacing, targetDeviceId);
    } else {
      throw primaryErr;
    }
  }

  const newTrack = newStream.getVideoTracks()[0];
  if (!newTrack) {
    stopMediaStream(newStream);
    throw new Error('Could not acquire video track from alternate camera.');
  }

  const newSettings = newTrack.getSettings?.();
  return {
    switched: true,
    stream: newStream,
    track: newTrack,
    facingMode: (newSettings?.facingMode as 'user' | 'environment') || nextFacing,
    deviceId: newSettings?.deviceId || targetDeviceId,
  };
}

/**
 * Real-time audio volume analyzer with AudioContext suspension handling
 */
export function createAudioLevelMeter(
  stream: MediaStream,
  onLevel: (level: number) => void
): { stop: () => void } {
  let isStopped = false;
  let animFrameId: number | null = null;
  let audioContext: AudioContext | null = null;
  let analyser: AnalyserNode | null = null;

  try {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return { stop: () => {} };

    const ctx = new AudioCtx();
    audioContext = ctx;

    // Resume context if suspended
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const source = ctx.createMediaStreamSource(stream);
    analyser = ctx.createAnalyser();
    analyser.fftSize = 64;
    source.connect(analyser);

    const dataArray = new Uint8Array(analyser.frequencyBinCount);

    const tick = () => {
      if (isStopped || !analyser) return;

      analyser.getByteFrequencyData(dataArray);
      let sum = 0;
      for (let i = 0; i < dataArray.length; i++) {
        sum += dataArray[i];
      }
      const avg = sum / dataArray.length;
      const normalizedLevel = Math.min(100, Math.round((avg / 128) * 100));
      onLevel(normalizedLevel);

      animFrameId = requestAnimationFrame(tick);
    };

    tick();
  } catch (err) {
    console.warn('[MediaDeviceService]: Audio level meter setup notice:', err);
  }

  return {
    stop: () => {
      isStopped = true;
      if (animFrameId) cancelAnimationFrame(animFrameId);
      if (audioContext && audioContext.state !== 'closed') {
        audioContext.close().catch(() => {});
      }
      onLevel(0);
    },
  };
}

/**
 * Safely stops all tracks in a MediaStream
 */
export function stopMediaStream(stream: MediaStream | null): void {
  if (!stream) return;
  try {
    stream.getTracks().forEach(track => {
      try {
        track.stop();
      } catch {}
    });
  } catch {}
}
