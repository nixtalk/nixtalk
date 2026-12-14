import React, { useEffect, useRef, useState } from 'react';
import {
  Camera,
  RefreshCw,
  X,
  RotateCcw,
  Send,
  Plus,
  AlertCircle,
  Loader2,
  Upload,
} from 'lucide-react';
import { getCameraStream, parseMediaError } from '../../lib/mediaDeviceService';

interface CameraCaptureModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSendPhoto: (file: File) => void;
  onAddToQueue: (file: File) => void;
  onFallbackNativeCamera: () => void;
}

export const CameraCaptureModal: React.FC<CameraCaptureModalProps> = ({
  isOpen,
  onClose,
  onSendPhoto,
  onAddToQueue,
  onFallbackNativeCamera,
}) => {
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');
  const [cameraState, setCameraState] = useState<'starting' | 'live' | 'preview' | 'error'>('starting');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [capturedFile, setCapturedFile] = useState<File | null>(null);
  const [capturedUrl, setCapturedUrl] = useState<string | null>(null);
  const [hasMultipleCameras, setHasMultipleCameras] = useState(true);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const mountedRef = useRef(true);

  const stopStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => {
        try {
          track.stop();
        } catch {}
      });
      streamRef.current = null;
    }
    if (videoRef.current) {
      try {
        videoRef.current.srcObject = null;
      } catch {}
    }
  };

  const revokePreview = () => {
    if (capturedUrl && capturedUrl.startsWith('blob:')) {
      URL.revokeObjectURL(capturedUrl);
    }
    setCapturedUrl(null);
    setCapturedFile(null);
  };

  const startCamera = async (requestedFacing: 'environment' | 'user') => {
    stopStream();
    setCameraState('starting');
    setErrorMsg(null);

    try {
      if (typeof navigator !== 'undefined' && navigator.mediaDevices?.enumerateDevices) {
        navigator.mediaDevices
          .enumerateDevices()
          .then(devices => {
            if (!mountedRef.current) return;
            const videoInputs = devices.filter(d => d.kind === 'videoinput');
            setHasMultipleCameras(videoInputs.length !== 1);
          })
          .catch(() => {});
      }

      const stream = await getCameraStream(requestedFacing);
      if (!mountedRef.current) {
        stream.getTracks().forEach(t => t.stop());
        return;
      }
      streamRef.current = stream;
      setCameraState('live');

      requestAnimationFrame(() => {
        if (videoRef.current && streamRef.current) {
          videoRef.current.srcObject = streamRef.current;
          videoRef.current.play().catch(() => {});
        }
      });
    } catch (err: any) {
      if (!mountedRef.current) return;
      const parsed = parseMediaError(err, 'camera');
      setErrorMsg(parsed.message);
      setCameraState('error');
    }
  };

  useEffect(() => {
    mountedRef.current = true;
    if (isOpen) {
      revokePreview();
      startCamera(facingMode);
    } else {
      stopStream();
      revokePreview();
    }
    return () => {
      mountedRef.current = false;
      stopStream();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleDiscardAndClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, capturedUrl]);

  const handleDiscardAndClose = () => {
    stopStream();
    revokePreview();
    onClose();
  };

  const handleToggleCamera = () => {
    const nextFacing = facingMode === 'environment' ? 'user' : 'environment';
    setFacingMode(nextFacing);
    startCamera(nextFacing);
  };

  const handleCaptureSnapshot = () => {
    const video = videoRef.current;
    if (!video || cameraState !== 'live') return;

    const width = video.videoWidth || 1280;
    const height = video.videoHeight || 720;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (facingMode === 'user') {
      ctx.translate(width, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(video, 0, 0, width, height);

    canvas.toBlob(
      blob => {
        if (!blob) return;
        const file = new File([blob], `camera_photo_${Date.now()}.jpg`, {
          type: 'image/jpeg',
        });
        const objUrl = URL.createObjectURL(blob);
        stopStream();
        setCapturedFile(file);
        setCapturedUrl(objUrl);
        setCameraState('preview');
      },
      'image/jpeg',
      0.92
    );
  };

  const handleRetake = () => {
    revokePreview();
    startCamera(facingMode);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black flex flex-col animate-in fade-in duration-150"
      role="dialog"
      aria-modal="true"
      aria-label="Camera capture"
    >
      {/* Top Bar */}
      <div className="px-4 py-3 flex items-center justify-between bg-gradient-to-b from-black/80 to-transparent text-white shrink-0 z-10">
        <button
          type="button"
          onClick={handleDiscardAndClose}
          aria-label="Close camera"
          className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <span className="text-sm font-semibold">
          {cameraState === 'preview' ? 'Review Photo' : 'Camera'}
        </span>

        {cameraState === 'live' && hasMultipleCameras ? (
          <button
            type="button"
            onClick={handleToggleCamera}
            aria-label="Switch front or rear camera"
            title="Switch Camera"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <RefreshCw className="w-5 h-5" />
          </button>
        ) : (
          <div className="w-[44px]" />
        )}
      </div>

      {/* Center Stage */}
      <div className="flex-1 min-h-0 relative flex items-center justify-center bg-black overflow-hidden">
        {cameraState === 'starting' && (
          <div className="flex flex-col items-center gap-3 text-white/80">
            <Loader2 className="w-8 h-8 animate-spin text-[#7958F5]" />
            <p className="text-sm font-medium">Starting camera…</p>
          </div>
        )}

        {cameraState === 'error' && (
          <div className="max-w-sm mx-auto p-6 rounded-3xl bg-[#18143F] border border-[#2B2363] text-center text-white space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/20 text-rose-400 flex items-center justify-center mx-auto">
              <AlertCircle className="w-6 h-6" />
            </div>
            <div className="space-y-1.5">
              <h3 className="text-base font-bold">Camera Unavailable</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                {errorMsg || 'Unable to open live camera viewfinder.'}
              </p>
            </div>
            <div className="flex flex-col gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => startCamera(facingMode)}
                className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Try Live Camera Again</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  handleDiscardAndClose();
                  onFallbackNativeCamera();
                }}
                className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#7958F5] hover:bg-[#6846e3] text-white text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
              >
                <Upload className="w-4 h-4" />
                <span>Use Device Camera / Picker</span>
              </button>
            </div>
          </div>
        )}

        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className={`max-h-full max-w-full w-full h-full object-contain ${
            cameraState === 'live' ? 'block' : 'hidden'
          } ${facingMode === 'user' ? 'scale-x-[-1]' : ''}`}
        />

        {cameraState === 'preview' && capturedUrl && (
          <img
            src={capturedUrl}
            alt="Captured preview"
            className="max-h-full max-w-full object-contain"
          />
        )}
      </div>

      {/* Bottom Controls */}
      <div className="px-4 py-5 pb-safe bg-gradient-to-t from-black/90 via-black/75 to-transparent shrink-0">
        {cameraState === 'live' && (
          <div className="flex items-center justify-between max-w-md mx-auto">
            <button
              type="button"
              onClick={() => {
                handleDiscardAndClose();
                onFallbackNativeCamera();
              }}
              className="min-h-[44px] px-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold cursor-pointer"
            >
              Device Camera
            </button>

            <button
              type="button"
              onClick={handleCaptureSnapshot}
              aria-label="Take photo"
              data-testid="camera-shutter-button"
              className="w-[70px] h-[70px] rounded-full border-4 border-white flex items-center justify-center p-1 hover:scale-105 active:scale-95 transition-transform cursor-pointer"
            >
              <span className="w-full h-full rounded-full bg-white" />
            </button>

            <div className="w-[96px]" />
          </div>
        )}

        {cameraState === 'preview' && capturedFile && (
          <div className="max-w-lg mx-auto flex flex-wrap items-center justify-between gap-2.5">
            <button
              type="button"
              onClick={handleRetake}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-white/12 hover:bg-white/20 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Retake</span>
            </button>

            <div className="flex items-center gap-2 ml-auto">
              <button
                type="button"
                onClick={() => {
                  const file = capturedFile;
                  stopStream();
                  if (capturedUrl && capturedUrl.startsWith('blob:')) {
                    URL.revokeObjectURL(capturedUrl);
                  }
                  setCapturedUrl(null);
                  setCapturedFile(null);
                  onAddToQueue(file);
                }}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add to Queue</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const file = capturedFile;
                  stopStream();
                  if (capturedUrl && capturedUrl.startsWith('blob:')) {
                    URL.revokeObjectURL(capturedUrl);
                  }
                  setCapturedUrl(null);
                  setCapturedFile(null);
                  onSendPhoto(file);
                }}
                className="min-h-[44px] px-5 py-2 rounded-xl bg-[#7958F5] hover:bg-[#6846e3] text-white text-xs font-bold flex items-center gap-2 shadow-lg cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Send Photo</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
