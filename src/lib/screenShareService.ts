export type ScreenShareMethodId =
  | 'native_display'
  | 'media_presenter'
  | 'whiteboard'
  | 'rear_camera';

export interface ScreenShareCapabilities {
  isIOS: boolean;
  isAndroid: boolean;
  isMobile: boolean;
  isEmbeddedIframe: boolean;
  isInAppBrowser: boolean;
  isSecureContext: boolean;
  supportsNativeDisplayCapture: boolean;
  supportsCanvasCapture: boolean;
  supportsCameraCapture: boolean;
  supportsAnyShareMethod: boolean;
  nativeNote: string | null;
}

export function detectScreenShareCapabilities(env?: {
  userAgent?: string;
  platform?: string;
  maxTouchPoints?: number;
  isEmbeddedIframe?: boolean;
  isSecureContext?: boolean;
  hasGetDisplayMedia?: boolean;
  hasGetUserMedia?: boolean;
  hasCanvasCaptureStream?: boolean;
}): ScreenShareCapabilities {
  const nav = typeof navigator !== 'undefined' ? navigator : undefined;
  const win = typeof window !== 'undefined' ? window : undefined;

  const ua = env?.userAgent ?? nav?.userAgent ?? '';
  const platform = env?.platform ?? (nav as any)?.platform ?? '';
  const maxTouchPoints = env?.maxTouchPoints ?? (nav as any)?.maxTouchPoints ?? 0;

  const isIOS =
    /iPad|iPhone|iPod/i.test(ua) ||
    (platform === 'MacIntel' && maxTouchPoints > 1);
  const isAndroid = /Android/i.test(ua);
  const isMobile = isIOS || isAndroid || /Mobile|Mobi/i.test(ua);

  let detectedIframe = false;
  if (typeof env?.isEmbeddedIframe === 'boolean') {
    detectedIframe = env.isEmbeddedIframe;
  } else if (win) {
    try {
      detectedIframe = win.self !== win.top;
    } catch {
      detectedIframe = true;
    }
  }

  const isInAppBrowser =
    /FBAN|FBAV|Instagram|Line\/|MicroMessenger|Snapchat|Twitter|TikTok|BytedanceWebview|;\s*wv\)/i.test(
      ua
    );

  const isSecureContext =
    env?.isSecureContext ?? (win ? Boolean(win.isSecureContext) : true);

  let policyAllowsDisplayCapture = true;
  if (typeof env?.hasGetDisplayMedia !== 'boolean' && typeof document !== 'undefined') {
    try {
      const docAny = document as any;
      if (typeof docAny.permissionsPolicy?.allowsFeature === 'function') {
        policyAllowsDisplayCapture = Boolean(docAny.permissionsPolicy.allowsFeature('display-capture'));
      } else if (typeof docAny.featurePolicy?.allowsFeature === 'function') {
        policyAllowsDisplayCapture = Boolean(docAny.featurePolicy.allowsFeature('display-capture'));
      }
    } catch {
      policyAllowsDisplayCapture = true;
    }
  }

  const supportsNativeDisplayCapture =
    env?.hasGetDisplayMedia ??
    Boolean(
      policyAllowsDisplayCapture &&
        nav?.mediaDevices &&
        typeof (nav.mediaDevices as any).getDisplayMedia === 'function'
    );

  const supportsCameraCapture =
    env?.hasGetUserMedia ??
    Boolean(
      nav?.mediaDevices && typeof nav.mediaDevices.getUserMedia === 'function'
    );

  let supportsCanvasCapture = false;
  if (typeof env?.hasCanvasCaptureStream === 'boolean') {
    supportsCanvasCapture = env.hasCanvasCaptureStream;
  } else if (typeof document !== 'undefined') {
    try {
      const testCanvas = document.createElement('canvas');
      supportsCanvasCapture =
        typeof (testCanvas as any).captureStream === 'function';
    } catch {
      supportsCanvasCapture = false;
    }
  }

  let nativeNote: string | null = null;
  if (!isSecureContext) {
    nativeNote =
      'Screen capture requires HTTPS. Use Photo/Video Share or Live Whiteboard below, or open NixTalk over HTTPS.';
  } else if (isEmbeddedIframeOrInApp(detectedIframe, isInAppBrowser) && !isIOS) {
    nativeNote = supportsNativeDisplayCapture
      ? 'You are in an embedded/in-app browser. If full-screen capture is blocked, open NixTalk in a standalone Chrome/Safari tab or use Photo/Whiteboard/Camera Share below.'
      : 'Full-screen capture is blocked inside this embedded/in-app browser. Tap "Open in Browser Tab" below to share your full phone screen, or use Photo/Whiteboard/Camera Share right here.';
  } else if (!supportsNativeDisplayCapture && isIOS) {
    nativeNote =
      'iPhone/iPad web browsers restrict OS home-screen capture, so use Photo/Video Share, Live Whiteboard, or Back Camera below to share instantly with Android, iPhone, or Laptop.';
  } else if (!supportsNativeDisplayCapture) {
    nativeNote =
      'Full OS screen capture is unavailable in this browser. Use Photo/Video Share, Live Whiteboard, or Back Camera below to share live with any device.';
  }

  return {
    isIOS,
    isAndroid,
    isMobile,
    isEmbeddedIframe: detectedIframe,
    isInAppBrowser,
    isSecureContext,
    supportsNativeDisplayCapture,
    supportsCanvasCapture,
    supportsCameraCapture,
    supportsAnyShareMethod:
      supportsNativeDisplayCapture ||
      supportsCanvasCapture ||
      supportsCameraCapture,
    nativeNote,
  };
}

function isEmbeddedIframeOrInApp(isIframe: boolean, isInApp: boolean): boolean {
  return isIframe || isInApp;
}

/**
 * Capture native display stream (desktop Chrome/Edge/Firefox/Safari & Android Chrome/Edge).
 * Automatically falls back to visual-only if mobile/OS rejects system audio capture,
 * while preserving user permission cancellation (NotAllowedError / AbortError).
 */
export async function captureNativeDisplayStream(
  captureSystemAudio: boolean
): Promise<{ stream: MediaStream; systemAudioFallback: boolean }> {
  const md = typeof navigator !== 'undefined' ? (navigator.mediaDevices as any) : null;
  if (!md || typeof md.getDisplayMedia !== 'function') {
    const err = new Error('Native display capture is unavailable in this browser.');
    err.name = 'NotSupportedError';
    throw err;
  }

  const audioConstraints = captureSystemAudio
    ? {
        echoCancellation: false,
        noiseSuppression: false,
        autoGainControl: false,
      }
    : false;

  try {
    const stream = await md.getDisplayMedia({
      video: true,
      audio: audioConstraints,
    });
    return { stream, systemAudioFallback: false };
  } catch (err: any) {
    if (err?.name === 'NotAllowedError' || err?.name === 'AbortError') {
      throw err;
    }
    if (
      captureSystemAudio &&
      (err?.name === 'NotSupportedError' ||
        err?.name === 'TypeError' ||
        err?.name === 'OverconstrainedError')
    ) {
      const visualOnlyStream = await md.getDisplayMedia({
        video: true,
        audio: false,
      });
      return { stream: visualOnlyStream, systemAudioFallback: true };
    }
    throw err;
  }
}

/**
 * Capture the device rear camera ("Back Camera Live View") so iPhone, iPad, or Android
 * users can show physical documents, whiteboards, or another screen inside the call's Screen Share slot.
 */
export async function captureRearCameraShareStream(): Promise<MediaStream> {
  const md = typeof navigator !== 'undefined' ? navigator.mediaDevices : null;
  if (!md || typeof md.getUserMedia !== 'function') {
    throw new Error('Camera access is not available in this browser.');
  }

  try {
    return await md.getUserMedia({
      video: {
        facingMode: { ideal: 'environment' },
        width: { ideal: 1280 },
        height: { ideal: 720 },
      },
      audio: false,
    });
  } catch (err: any) {
    if (err?.name === 'NotAllowedError' || err?.name === 'PermissionDeniedError') {
      throw err;
    }

    if (typeof md.enumerateDevices === 'function') {
      try {
        const devices = await md.enumerateDevices();
        const videoInputs = devices.filter(d => d.kind === 'videoinput' && d.deviceId);
        const rearCandidate = videoInputs.find(d =>
          /back|rear|environment|world|facing back/i.test(d.label || '')
        );
        if (rearCandidate) {
          return await md.getUserMedia({
            video: { deviceId: { exact: rearCandidate.deviceId } },
            audio: false,
          });
        }
      } catch {
        // continue to generic camera fallback
      }
    }

    return await md.getUserMedia({
      video: true,
      audio: false,
    });
  }
}

export function drawLetterboxedSourceToCanvas(
  ctx: CanvasRenderingContext2D,
  source: CanvasImageSource & {
    videoWidth?: number;
    videoHeight?: number;
    naturalWidth?: number;
    naturalHeight?: number;
    width?: number;
    height?: number;
  },
  canvasWidth: number,
  canvasHeight: number,
  rotationDeg: 0 | 90 | 180 | 270 = 0
): void {
  const srcW =
    source.videoWidth || source.naturalWidth || Number(source.width) || canvasWidth;
  const srcH =
    source.videoHeight || source.naturalHeight || Number(source.height) || canvasHeight;
  if (!srcW || !srcH) return;

  ctx.fillStyle = '#090717';
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);

  const rotated = rotationDeg === 90 || rotationDeg === 270;
  const effW = rotated ? srcH : srcW;
  const effH = rotated ? srcW : srcH;
  const scale = Math.min(canvasWidth / effW, canvasHeight / effH);
  const drawW = srcW * scale;
  const drawH = srcH * scale;

  ctx.save();
  ctx.translate(canvasWidth / 2, canvasHeight / 2);
  ctx.rotate((rotationDeg * Math.PI) / 180);
  ctx.drawImage(source, -drawW / 2, -drawH / 2, drawW, drawH);
  ctx.restore();
}
