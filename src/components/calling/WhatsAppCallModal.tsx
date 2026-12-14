import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Phone,
  PhoneOff,
  Video,
  VideoOff,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  RotateCcw,
  Shield,
  Maximize2,
  Minimize2,
  AlertCircle,
  RefreshCw,
  Sparkles,
  ChevronDown,
  MonitorUp,
  MonitorOff,
  SlidersHorizontal,
  X,
  Check,
  Monitor,
  Headphones,
  Image as ImageIcon,
  PenTool,
  Camera,
  ExternalLink,
  Copy,
  RotateCw,
  Trash2,
  Undo2,
  Play,
  Pause,
  Smartphone,
  MoreVertical,
} from 'lucide-react';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import {
  FirestoreCall,
  respondToCall,
  endCall,
  subscribeToCallStatus,
  classifyCallError,
  clearActiveCallLock,
  CallFailureCategory,
} from '../../lib/callService';
import { realtimeWsClient } from '../../lib/realtimeWsClient';
import {
  ScreenShareAudioMode,
  UserProfile,
  VideoFilterControls,
  VideoFilterPresetId,
} from '../../types';
import { Avatar } from '../common/Avatar';
import {
  useUsersLiveMap,
  resolveLiveAvatarUrl,
  resolveLiveDisplayName,
} from '../../hooks/useUserPresence';
import { WebRTCCallManager } from '../../lib/webrtcCallManager';
import { LiveKitCallManager } from '../../lib/livekitCallManager';
import { DailyCallManager, DailyProbeResult } from '../../lib/dailyCallManager';
import { logCallHistoryMessage } from '../../lib/messagingService';
import { detectAttachmentType } from '../../lib/storageService';
import {
  getCallMediaStream,
  stopMediaStream,
  parseMediaError,
  createAudioLevelMeter,
  switchCameraTrack,
} from '../../lib/mediaDeviceService';
import {
  detectScreenShareCapabilities,
  captureNativeDisplayStream,
  captureRearCameraShareStream,
  drawLetterboxedSourceToCanvas,
  ScreenShareCapabilities,
  ScreenShareMethodId,
} from '../../lib/screenShareService';
import {
  VIDEO_FILTER_PRESETS,
  DEFAULT_VIDEO_FILTER_CONTROLS,
  getPresetControls,
  isFilterActive,
  buildCssFilterString,
  VideoFilterProcessor,
  createLiveKitVideoFilterProcessor,
} from '../../lib/videoFilterService';
import { PcmAudioPlayer, PcmAudioStreamer, VideoFrameSampler } from '../../lib/wsMediaRelay';

interface WhatsAppCallModalProps {
  call: FirestoreCall;
  isCaller: boolean;
  currentUser: UserProfile;
  onClose: () => void;
}

type TransportPhase =
  | 'idle'
  | 'calling'
  | 'ringing'
  | 'connecting'
  | 'connected'
  | 'reconnecting'
  | 'ended'
  | 'failed';

const SCREEN_SHARE_MODE_OPTIONS: Array<{
  id: ScreenShareAudioMode;
  title: string;
  subtitle: string;
  badge: string;
}> = [
  {
    id: 'screen_only',
    title: 'Screen Only',
    subtitle: 'Visual screen share without system audio or microphone.',
    badge: 'Silent',
  },
  {
    id: 'screen_system_audio',
    title: 'Screen + System Audio',
    subtitle: 'Share browser tab or device audio cleanly with your mic muted.',
    badge: 'Media / Video',
  },
  {
    id: 'screen_mic',
    title: 'Screen + Microphone',
    subtitle: 'Narrate your screen live with your microphone.',
    badge: 'Walkthrough',
  },
  {
    id: 'screen_system_and_mic',
    title: 'Screen + System Audio + Microphone',
    subtitle: 'Present audio playback and speak simultaneously.',
    badge: 'Full Mix',
  },
];

const RemoteAudioTrackPlayer: React.FC<{
  track: MediaStreamTrack;
  muted: boolean;
  onPlaybackBlocked: () => void;
  onPlaybackSuccess: () => void;
  registerAudioEl: (trackId: string, el: HTMLAudioElement | null) => void;
}> = ({ track, muted, onPlaybackBlocked, onPlaybackSuccess, registerAudioEl }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    registerAudioEl(track.id, el);

    const stream = new MediaStream([track]);
    el.srcObject = stream;
    el.muted = muted;
    el.play()
      .then(() => onPlaybackSuccess())
      .catch(() => onPlaybackBlocked());

    const handleTrackUnmute = () => {
      el.muted = muted;
      el.play()
        .then(() => onPlaybackSuccess())
        .catch(() => {});
    };
    track.addEventListener('unmute', handleTrackUnmute);

    return () => {
      track.removeEventListener('unmute', handleTrackUnmute);
      registerAudioEl(track.id, null);
      try {
        el.srcObject = null;
      } catch {
        // ignore
      }
    };
  }, [track]);

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    el.muted = muted;
    if (!muted && el.paused) {
      el.play()
        .then(() => onPlaybackSuccess())
        .catch(() => onPlaybackBlocked());
    }
  }, [muted]);

  return (
    <audio
      ref={audioRef}
      autoPlay
      playsInline
      className="fixed -top-[9999px] -left-[9999px] w-px h-px opacity-0 pointer-events-none"
    />
  );
};

export const WhatsAppCallModal: React.FC<WhatsAppCallModalProps> = ({
  call,
  isCaller,
  currentUser,
  onClose,
}) => {
  const [callStatus, setCallStatus] = useState<FirestoreCall['status']>(call.status);
  const [transportPhase, setTransportPhase] = useState<TransportPhase>(
    call.status === 'accepted' ? 'connecting' : isCaller ? 'calling' : 'ringing'
  );
  const [callType, setCallType] = useState<'audio' | 'video'>(call.type);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoEnabled, setIsVideoEnabled] = useState(call.type === 'video');
  const [isSpeakerOn, setIsSpeakerOn] = useState(true);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('user');
  const [permissionError, setPermissionError] = useState<string | null>(null);
  const [callNotice, setCallNotice] = useState<string | null>(null);
  const [audioPlaybackBlocked, setAudioPlaybackBlocked] = useState(false);
  const [audioLevel, setAudioLevel] = useState<number>(0);
  const [isSwapped, setIsSwapped] = useState(false);
  const [networkQuality, setNetworkQuality] = useState<'HD' | 'Good' | 'Fair'>('HD');
  const [isTransportConnected, setIsTransportConnected] = useState(false);
  const [showDiagnostics, setShowDiagnostics] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isStageFullscreen, setIsStageFullscreen] = useState(false);
  const [screenFitMode, setScreenFitMode] = useState<'contain' | 'cover'>('contain');
  const [hideStageChrome, setHideStageChrome] = useState(false);

  // Screen sharing state (Phase 9 + Cross-Device iPhone/Android/Laptop Share Hub)
  const [showScreenShareModal, setShowScreenShareModal] = useState(false);
  const [selectedShareMode, setSelectedShareMode] = useState<ScreenShareAudioMode>('screen_mic');
  const [activeShareMode, setActiveShareMode] = useState<ScreenShareAudioMode>('screen_only');
  const [activeShareMethod, setActiveShareMethod] = useState<ScreenShareMethodId | null>(null);
  const [screenCaps, setScreenCaps] = useState<ScreenShareCapabilities>(() =>
    detectScreenShareCapabilities()
  );
  const [dismissedIframeBanner, setDismissedIframeBanner] = useState(false);
  const [copiedShareUrl, setCopiedShareUrl] = useState(false);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [remoteScreenSharing, setRemoteScreenSharing] = useState(false);
  const [screenStream, setScreenStream] = useState<MediaStream | null>(null);
  const [hasCapturedSystemAudio, setHasCapturedSystemAudio] = useState(false);
  const [isSystemAudioMuted, setIsSystemAudioMuted] = useState(false);

  // Universal Media Presenter & Whiteboard state
  const [presenterKind, setPresenterKind] = useState<'image' | 'video' | null>(null);
  const [presenterRotation, setPresenterRotation] = useState<0 | 90 | 180 | 270>(0);
  const [presenterPlaying, setPresenterPlaying] = useState(true);
  const [presenterFileName, setPresenterFileName] = useState('');
  const [wbColor, setWbColor] = useState('#22c55e');
  const [wbBrushSize, setWbBrushSize] = useState(6);

  // Video Filter Studio & Secondary Tools Sheet state
  const [showMoreControls, setShowMoreControls] = useState(false);
  const [showFilterStudio, setShowFilterStudio] = useState(false);
  const [filterPreset, setFilterPreset] = useState<VideoFilterPresetId>('original');
  const [filterControls, setFilterControls] = useState<VideoFilterControls>(
    DEFAULT_VIDEO_FILTER_CONTROLS
  );
  const [isFlippingCamera, setIsFlippingCamera] = useState(false);
  const [localCameraStatus, setLocalCameraStatus] = useState<'off' | 'starting' | 'live' | 'error'>(
    call.type === 'video' ? 'starting' : 'off'
  );
  const [localMicState, setLocalMicState] = useState<'starting' | 'active' | 'muted' | 'denied' | 'unavailable'>('starting');
  const [localMicError, setLocalMicError] = useState<string | null>(null);
  const [livekitRemoteAudioReceiving, setLivekitRemoteAudioReceiving] = useState(false);
  const [relayRemoteAudioReceived, setRelayRemoteAudioReceived] = useState(false);
  const [remoteAudioCheckElapsed, setRemoteAudioCheckElapsed] = useState(false);
  const [failureCategory, setFailureCategory] = useState<CallFailureCategory>('none');
  const [remoteVideoReady, setRemoteVideoReady] = useState(false);

  const [audioStats, setAudioStats] = useState<{
    bitrateKbps: number;
    packetLossPct: number;
    jitterMs: number;
    rttMs: number;
    codec: string;
  } | null>(null);

  // Media & Streams State
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [remoteCameraStream, setRemoteCameraStream] = useState<MediaStream | null>(null);
  const [remoteScreenStream, setRemoteScreenStream] = useState<MediaStream | null>(null);
  const [remoteRelayScreenUrl, setRemoteRelayScreenUrl] = useState<string | null>(null);
  const [remoteRelayCameraUrl, setRemoteRelayCameraUrl] = useState<string | null>(null);
  const [isRelayFallbackActive, setIsRelayFallbackActive] = useState(false);
  const [activeTransport, setActiveTransport] = useState<'none' | 'daily' | 'livekit' | 'webrtc'>('none');

  // DOM & Manager Refs
  const localVideoRef = useRef<HTMLVideoElement | null>(null);
  const remoteVideoRef = useRef<HTMLVideoElement | null>(null);
  const remoteAudioElsRef = useRef<Map<string, HTMLAudioElement>>(new Map());
  const screenVideoRef = useRef<HTMLVideoElement | null>(null);
  const stageContainerRef = useRef<HTMLDivElement | null>(null);
  const mediaFileInputRef = useRef<HTMLInputElement | null>(null);
  const mountedWbCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const mountedPresenterCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const mountedPresenterVideoRef = useRef<HTMLVideoElement | null>(null);
  const presenterCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const presenterVideoElRef = useRef<HTMLVideoElement | null>(null);
  const presenterImageRef = useRef<CanvasImageSource | null>(null);
  const presenterObjectUrlRef = useRef<string | null>(null);
  const presenterTimerRef = useRef<number | null>(null);
  const presenterRotationRef = useRef<0 | 90 | 180 | 270>(0);

  const wbCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const wbStreamCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const wbKeepaliveTimerRef = useRef<number | null>(null);
  const wbDrawingRef = useRef(false);
  const wbLastPointRef = useRef<{ x: number; y: number } | null>(null);
  const wbHistoryRef = useRef<ImageData[]>([]);
  const wbTickToggleRef = useRef(false);
  const presenterTickToggleRef = useRef(false);

  const callStatusRef = useRef<FirestoreCall['status']>(call.status);
  const localStreamRef = useRef<MediaStream | null>(null);
  const localMediaPromiseRef = useRef<Promise<MediaStream | null> | null>(null);
  const probePromiseRef = useRef<Promise<{ configured: boolean; token?: string; url?: string }> | null>(null);
  const preFetchedProbeRef = useRef<{ configured: boolean; token?: string; url?: string } | null>(null);
  const dailyProbePromiseRef = useRef<Promise<DailyProbeResult> | null>(null);
  const preFetchedDailyProbeRef = useRef<DailyProbeResult | null>(null);
  const rawCameraTrackRef = useRef<MediaStreamTrack | null>(null);
  const screenStreamRef = useRef<MediaStream | null>(null);
  const screenSystemAudioTrackRef = useRef<MediaStreamTrack | null>(null);
  const webrtcManagerRef = useRef<WebRTCCallManager | null>(null);
  const dailyManagerRef = useRef<DailyCallManager | null>(null);
  const livekitManagerRef = useRef<LiveKitCallManager | null>(null);
  const videoFilterProcessorRef = useRef<VideoFilterProcessor | null>(null);
  const meterCleanupRef = useRef<{ stop: () => void } | null>(null);
  const isClosedRef = useRef(false);
  const transportStartedRef = useRef(false);
  const initialMediaAttemptedRef = useRef(false);
  const isStoppingScreenShareRef = useRef(false);
  const preShareMicMutedRef = useRef<boolean | null>(null);
  const wasCameraActiveBeforeRearShareRef = useRef(false);
  const remoteCameraStreamRef = useRef<MediaStream | null>(null);
  const remoteScreenStreamRef = useRef<MediaStream | null>(null);
  const remoteVideoReadyRef = useRef(false);

  // Automatic WSS Media Relay Fallback Refs (activates only if WebRTC ICE fails CGNAT/symmetric NAT)
  const relayActiveRef = useRef(false);
  const relayAudioStreamerRef = useRef<PcmAudioStreamer | null>(null);
  const relayAudioPlayerRef = useRef<PcmAudioPlayer | null>(null);
  const relayVideoSamplerRef = useRef<VideoFrameSampler | null>(null);
  const relayFallbackTimerRef = useRef<number | null>(null);
  const isMutedRef = useRef(isMuted);
  const isVideoEnabledRef = useRef(isVideoEnabled);
  const isScreenSharingRef = useRef(isScreenSharing);
  const remoteScreenSharingRef = useRef(remoteScreenSharing);
  const activeShareMethodRef = useRef<ScreenShareMethodId | null>(activeShareMethod);
  const isSpeakerOnRef = useRef(isSpeakerOn);

  // Audio tone oscillators
  const ringAudioCtxRef = useRef<AudioContext | null>(null);
  const ringIntervalRef = useRef<any>(null);

  const partnerUid = isCaller ? call.recipientUid : call.callerUid;
  const livePartnerMap = useUsersLiveMap(partnerUid ? [partnerUid] : []);
  const partnerName = resolveLiveDisplayName(
    livePartnerMap,
    partnerUid,
    isCaller ? call.recipientName : call.callerName
  );
  const partnerAvatar = resolveLiveAvatarUrl(
    livePartnerMap,
    partnerUid,
    isCaller ? call.recipientAvatar : call.callerAvatar
  );

  const showToastNotice = (msg: string) => {
    setCallNotice(msg);
    setTimeout(() => {
      setCallNotice(prev => (prev === msg ? null : prev));
    }, 5000);
  };

  // ----------------------------------------------------
  // 1. Ringing & Dial Tone Generator
  // ----------------------------------------------------
  const startRingingTone = (isIncoming: boolean) => {
    try {
      stopRingingTone();
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      ringAudioCtxRef.current = ctx;

      if (isIncoming) {
        const playChime = () => {
          if (!ringAudioCtxRef.current || ringAudioCtxRef.current.state === 'closed') return;
          const notes = [523.25, 659.25, 783.99, 1046.5];
          notes.forEach((freq, idx) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.value = freq;
            gain.gain.setValueAtTime(0.11, ctx.currentTime + idx * 0.12);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.12 + 0.35);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(ctx.currentTime + idx * 0.12);
            osc.stop(ctx.currentTime + idx * 0.12 + 0.35);
          });
        };
        playChime();
        ringIntervalRef.current = setInterval(playChime, 2200);
      } else {
        const playRingback = () => {
          if (!ringAudioCtxRef.current || ringAudioCtxRef.current.state === 'closed') return;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.value = 425;
          gain.gain.setValueAtTime(0.07, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.1);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(ctx.currentTime);
          osc.stop(ctx.currentTime + 1.1);
        };
        playRingback();
        ringIntervalRef.current = setInterval(playRingback, 3000);
      }
    } catch {
      // Autoplay or audio context restriction handled quietly
    }
  };

  const stopRingingTone = () => {
    if (ringIntervalRef.current) {
      clearInterval(ringIntervalRef.current);
      ringIntervalRef.current = null;
    }
    if (ringAudioCtxRef.current) {
      try {
        if (ringAudioCtxRef.current.state !== 'closed') {
          ringAudioCtxRef.current.close();
        }
      } catch {
        // ignore
      }
      ringAudioCtxRef.current = null;
    }
  };

  const playEndCallTone = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(220, ctx.currentTime + 0.25);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.25);
      setTimeout(() => {
        try {
          if (ctx.state !== 'closed') ctx.close();
        } catch {}
      }, 300);
    } catch {}
  };

  // ----------------------------------------------------
  // 2. Camera & Microphone Setup
  // ----------------------------------------------------
  const setupLocalMedia = async (
    withVideo: boolean,
    faceMode: 'user' | 'environment' = 'user',
    forceRetry: boolean = false
  ) => {
    if (!forceRetry && localMediaPromiseRef.current) {
      return await localMediaPromiseRef.current;
    }
    initialMediaAttemptedRef.current = true;
    const task = (async (): Promise<MediaStream | null> => {
      try {
        setPermissionError(null);
        setLocalMicError(null);
        setFailureCategory('none');
        if (localStreamRef.current) {
          stopMediaStream(localStreamRef.current);
          localStreamRef.current = null;
        }

        const stream = await getCallMediaStream(withVideo, faceMode);
        const rawVidTrack = stream.getVideoTracks()[0] || null;
        const audioTrack = stream.getAudioTracks()[0] || null;
        rawCameraTrackRef.current = rawVidTrack;

        if (audioTrack && audioTrack.readyState === 'live') {
          setLocalMicState(isMutedRef.current ? 'muted' : 'active');
          setLocalMicError(null);
        } else {
          setLocalMicState('unavailable');
          setLocalMicError('Microphone track is unavailable on this device.');
          setFailureCategory('device_availability');
        }

        if (withVideo) {
          setLocalCameraStatus(rawVidTrack && rawVidTrack.readyState === 'live' ? 'live' : 'error');
          if (!rawVidTrack) {
            setIsVideoEnabled(false);
            if (audioTrack) {
              showToastNotice('Camera unavailable — continuing as voice call.');
            }
          }
        } else {
          setLocalCameraStatus('off');
        }

        localStreamRef.current = stream;
        setLocalStream(stream);
        if (webrtcManagerRef.current) {
          if (audioTrack) {
            await webrtcManagerRef.current.replaceAudioTrack(audioTrack).catch(() => {});
          }
          if (rawVidTrack) {
            await webrtcManagerRef.current.replaceVideoTrack(rawVidTrack).catch(() => {});
          }
        }
        if (relayActiveRef.current) {
          syncWsMediaRelayStreams();
        }
        return stream;
      } catch (err: any) {
        console.error('[WhatsAppCall] getUserMedia error:', err);
        const parsed = parseMediaError(err, withVideo ? 'camera' : 'microphone');
        const classified = classifyCallError(err);
        setFailureCategory(classified.category);
        setPermissionError(parsed.message);
        if (withVideo) {
          setLocalCameraStatus('error');
        }

        // Fallback to audio-only when video call fails due to camera hardware/permission (unless global iframe/mic deny)
        if (withVideo) {
          setCallType('audio');
          setIsVideoEnabled(false);
          setLocalCameraStatus('error');
          if (!parsed.isIframeBlocked) {
            try {
              const audioStream = await getCallMediaStream(false);
              const audioTrack = audioStream.getAudioTracks()[0] || null;
              if (audioTrack && audioTrack.readyState === 'live') {
                setLocalMicState(isMutedRef.current ? 'muted' : 'active');
                setLocalMicError(null);
                localStreamRef.current = audioStream;
                setLocalStream(audioStream);
                return audioStream;
              }
            } catch (audioFallbackErr: any) {
              const parsedAudio = parseMediaError(audioFallbackErr, 'microphone');
              setLocalMicState(parsedAudio.type === 'NotAllowedError' || parsedAudio.type === 'SecurityError' ? 'denied' : 'unavailable');
              setLocalMicError(parsedAudio.message);
              setPermissionError(parsedAudio.message);
              return null;
            }
          }
        }

        setLocalMicState(parsed.type === 'NotAllowedError' || parsed.type === 'SecurityError' ? 'denied' : 'unavailable');
        setLocalMicError(parsed.message);
        return null;
      }
    })();

    localMediaPromiseRef.current = task;
    try {
      return await task;
    } finally {
      if (localMediaPromiseRef.current === task) {
        localMediaPromiseRef.current = null;
      }
    }
  };

  // ----------------------------------------------------
  // 3. Reliable Stream Binding (Video Elements)
  // ----------------------------------------------------
  useEffect(() => {
    if (localVideoRef.current) {
      if (localStream) {
        if (localVideoRef.current.srcObject !== localStream) {
          localVideoRef.current.srcObject = localStream;
        }
        localVideoRef.current.play().catch(() => {});
      } else {
        localVideoRef.current.srcObject = null;
      }
    }
  }, [
    localStream,
    isSwapped,
    isVideoEnabled,
    callType,
    isScreenSharing,
    remoteScreenSharing,
    remoteCameraStream,
    remoteScreenStream,
    isMinimized,
  ]);

  const remoteCameraVideoOnlyStream = useMemo(() => {
    if (!remoteCameraStream) return null;
    const videoTracks = remoteCameraStream.getVideoTracks().filter(t => t.readyState === 'live');
    return videoTracks.length > 0 ? new MediaStream(videoTracks) : null;
  }, [remoteCameraStream]);

  const activeRemoteScreenVideoOnlyStream = useMemo(() => {
    if (activeTransport === 'daily' || activeTransport === 'livekit') return remoteScreenStream;
    const base = remoteScreenStream || (remoteScreenSharing ? remoteCameraStream : null);
    if (!base) return null;
    const videoTracks = base.getVideoTracks().filter(t => t.readyState === 'live');
    return videoTracks.length > 0 ? new MediaStream(videoTracks) : null;
  }, [activeTransport, remoteScreenStream, remoteScreenSharing, remoteCameraStream]);

  useEffect(() => {
    remoteCameraStreamRef.current = remoteCameraStream;
    remoteScreenStreamRef.current = remoteScreenStream;
    remoteVideoReadyRef.current = remoteVideoReady;
    remoteScreenSharingRef.current = remoteScreenSharing;
  }, [remoteCameraStream, remoteScreenStream, remoteVideoReady, remoteScreenSharing]);

  useEffect(() => {
    if (!remoteCameraStream || remoteCameraStream.getVideoTracks().length === 0) {
      remoteVideoReadyRef.current = false;
      setRemoteVideoReady(false);
    }
    if (remoteVideoRef.current) {
      if (dailyManagerRef.current && activeTransport === 'daily') {
        dailyManagerRef.current.attachRemoteCamera(remoteCameraStream ? remoteVideoRef.current : null);
      } else if (livekitManagerRef.current && activeTransport === 'livekit') {
        livekitManagerRef.current.attachRemoteCamera(remoteCameraStream ? remoteVideoRef.current : null);
      } else if (remoteCameraVideoOnlyStream) {
        if (remoteVideoRef.current.srcObject !== remoteCameraVideoOnlyStream) {
          remoteVideoRef.current.srcObject = remoteCameraVideoOnlyStream;
        }
        // Video element carries ONLY video tracks and stays muted so dedicated <audio> elements play voice reliably on mobile Safari/Chrome
        remoteVideoRef.current.muted = true;
        remoteVideoRef.current.play().catch(() => {});
      } else {
        remoteVideoRef.current.srcObject = null;
      }
    }
  }, [
    remoteCameraStream,
    remoteCameraVideoOnlyStream,
    activeTransport,
    isSwapped,
    isVideoEnabled,
    callStatus,
    isScreenSharing,
    remoteScreenSharing,
    isMinimized,
  ]);

  useEffect(() => {
    if (screenVideoRef.current) {
      if (!isScreenSharing && dailyManagerRef.current && activeTransport === 'daily') {
        dailyManagerRef.current.attachRemoteScreen(remoteScreenStream ? screenVideoRef.current : null);
      } else if (!isScreenSharing && livekitManagerRef.current && activeTransport === 'livekit') {
        livekitManagerRef.current.attachRemoteScreen(remoteScreenStream ? screenVideoRef.current : null);
      } else {
        const activeScreen = isScreenSharing
          ? screenStream
          : activeRemoteScreenVideoOnlyStream;
        if (activeScreen) {
          if (screenVideoRef.current.srcObject !== activeScreen) {
            screenVideoRef.current.srcObject = activeScreen;
          }
          screenVideoRef.current.muted = true;
          screenVideoRef.current.play().catch(() => {});
        } else {
          screenVideoRef.current.srcObject = null;
        }
      }
    }
    if (
      isScreenSharing &&
      activeShareMethod === 'whiteboard' &&
      wbCanvasRef.current &&
      wbStreamCanvasRef.current
    ) {
      const ctx = wbCanvasRef.current.getContext('2d');
      if (ctx) {
        ctx.drawImage(wbStreamCanvasRef.current, 0, 0);
      }
    }
  }, [
    screenStream,
    remoteScreenStream,
    activeRemoteScreenVideoOnlyStream,
    activeTransport,
    isScreenSharing,
    activeShareMethod,
    remoteScreenSharing,
    isMinimized,
    isStageFullscreen,
  ]);

  useEffect(() => {
    callStatusRef.current = callStatus;
  }, [callStatus]);

  useEffect(() => {
    const onFsChange = () => {
      if (!document.fullscreenElement) {
        // Keep fullscreen state synced cleanly when user exits OS fullscreen with Back/Esc
        setIsStageFullscreen(prev => (prev ? false : prev));
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Audio level meter
  useEffect(() => {
    if (meterCleanupRef.current) {
      meterCleanupRef.current.stop();
      meterCleanupRef.current = null;
    }
    if (localStream && localStream.getAudioTracks().length > 0 && !isMuted) {
      meterCleanupRef.current = createAudioLevelMeter(localStream, level => {
        setAudioLevel(level);
      });
    } else {
      setAudioLevel(0);
    }
    return () => {
      if (meterCleanupRef.current) {
        meterCleanupRef.current.stop();
        meterCleanupRef.current = null;
      }
    };
  }, [localStream, isMuted]);

  // Call Ringing Timeout (Auto-Disconnect after 40s if unanswered)
  useEffect(() => {
    let timeoutId: any = null;
    if (callStatus === 'incoming') {
      timeoutId = setTimeout(() => {
        handleEndCall();
      }, 40000);
    }
    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [callStatus]);

  // ----------------------------------------------------
  // 4. Unified Transport Initialization (Daily Primary + LiveKit Fallback + WebRTC/WSS Relay)
  // ----------------------------------------------------
  const syncWsMediaRelayStreams = () => {
    if (!relayActiveRef.current || isClosedRef.current || dailyManagerRef.current || livekitManagerRef.current) return;
    if (callStatusRef.current !== 'accepted') return;

    if (!relayAudioStreamerRef.current) {
      relayAudioStreamerRef.current = new PcmAudioStreamer(blocked => {
        if (blocked) setAudioPlaybackBlocked(true);
      });
    }
    relayAudioStreamerRef.current.setMuted(isMutedRef.current);
    if (localStreamRef.current) {
      relayAudioStreamerRef.current.start(localStreamRef.current, (data, sampleRate) => {
        if (!relayActiveRef.current || isClosedRef.current || isMutedRef.current) return;
        if (realtimeWsClient.getBufferedAmount() > 192_000) return;
        realtimeWsClient.send({
          type: 'call_media',
          callId: call.id,
          ...(partnerUid ? { targetUid: partnerUid } : {}),
          kind: 'audio',
          sampleRate,
          data,
        });
      });
    }

    if (!relayVideoSamplerRef.current) {
      relayVideoSamplerRef.current = new VideoFrameSampler();
    }
    if (isScreenSharingRef.current) {
      const method = activeShareMethodRef.current;
      const sourceCanvas =
        method === 'whiteboard'
          ? wbStreamCanvasRef.current || mountedWbCanvasRef.current
          : method === 'media_presenter'
          ? presenterCanvasRef.current || mountedPresenterCanvasRef.current
          : null;
      const sourceStream = screenStreamRef.current;
      if (sourceCanvas || sourceStream) {
        relayVideoSamplerRef.current.start({
          sourceCanvas,
          stream: sourceCanvas ? null : sourceStream,
          maxWidth: 960,
          maxHeight: 540,
          intervalMs: 200,
          quality: 0.65,
          onFrame: data => {
            if (!relayActiveRef.current || isClosedRef.current || !isScreenSharingRef.current) return;
            if (realtimeWsClient.getBufferedAmount() > 240_000) return;
            realtimeWsClient.send({
              type: 'call_media',
              callId: call.id,
              ...(partnerUid ? { targetUid: partnerUid } : {}),
              kind: 'screen',
              data,
            });
          },
        });
        return;
      }
    }

    if (isVideoEnabledRef.current && localStreamRef.current?.getVideoTracks().some(t => t.readyState === 'live')) {
      relayVideoSamplerRef.current.start({
        stream: localStreamRef.current,
        maxWidth: 480,
        maxHeight: 360,
        intervalMs: 220,
        quality: 0.58,
        onFrame: data => {
          if (!relayActiveRef.current || isClosedRef.current || isScreenSharingRef.current || !isVideoEnabledRef.current) return;
          if (realtimeWsClient.getBufferedAmount() > 240_000) return;
          realtimeWsClient.send({
            type: 'call_media',
            callId: call.id,
            ...(partnerUid ? { targetUid: partnerUid } : {}),
            kind: 'camera',
            data,
          });
        },
      });
      return;
    }

    relayVideoSamplerRef.current.stop();
  };

  const stopWsMediaRelay = (clearRemoteVisuals: boolean) => {
    if (relayFallbackTimerRef.current !== null) {
      window.clearTimeout(relayFallbackTimerRef.current);
      relayFallbackTimerRef.current = null;
    }
    relayActiveRef.current = false;
    setIsRelayFallbackActive(false);
    if (relayAudioStreamerRef.current) {
      relayAudioStreamerRef.current.stop();
      relayAudioStreamerRef.current = null;
    }
    if (relayVideoSamplerRef.current) {
      relayVideoSamplerRef.current.stop();
      relayVideoSamplerRef.current = null;
    }
    if (clearRemoteVisuals) {
      if (relayAudioPlayerRef.current) {
        relayAudioPlayerRef.current.destroy();
        relayAudioPlayerRef.current = null;
      }
      setRemoteRelayScreenUrl(null);
      setRemoteRelayCameraUrl(null);
    }
  };

  const hasLiveRemoteWebRtcAudio = () =>
    Boolean(
      remoteCameraStreamRef.current
        ?.getAudioTracks()
        .some(t => t.readyState === 'live' && !t.muted)
    );

  const hasLiveRemoteWebRtcVideo = () =>
    Boolean(
      remoteVideoReadyRef.current &&
        remoteCameraStreamRef.current
          ?.getVideoTracks()
          .some(t => t.readyState === 'live' && !t.muted)
    );

  const activateWsMediaRelay = (forceEvenIfConnected = false) => {
    if (isClosedRef.current || dailyManagerRef.current || livekitManagerRef.current) return;
    if (callStatusRef.current !== 'accepted') return;
    if (
      !forceEvenIfConnected &&
      webrtcManagerRef.current?.isPeerConnected() &&
      hasLiveRemoteWebRtcAudio()
    ) {
      return;
    }

    if (!relayAudioPlayerRef.current) {
      relayAudioPlayerRef.current = new PcmAudioPlayer(blocked => {
        setAudioPlaybackBlocked(blocked);
      });
      relayAudioPlayerRef.current.setMuted(!isSpeakerOnRef.current);
    }

    if (!relayActiveRef.current) {
      relayActiveRef.current = true;
      setIsRelayFallbackActive(true);
      setIsTransportConnected(true);
      setTransportPhase('connected');
      setNetworkQuality('Good');
      if (partnerUid) {
        realtimeWsClient.send({
          type: 'call_media',
          callId: call.id,
          targetUid: partnerUid,
          kind: 'media_ready',
        });
      }
    }
    syncWsMediaRelayStreams();
  };

  const scheduleRelayWatchdog = () => {
    if (relayFallbackTimerRef.current !== null || isClosedRef.current) return;
    if (callStatusRef.current !== 'accepted' || dailyManagerRef.current || livekitManagerRef.current) return;
    relayFallbackTimerRef.current = window.setTimeout(() => {
      relayFallbackTimerRef.current = null;
      if (
        !isClosedRef.current &&
        callStatusRef.current === 'accepted' &&
        (!webrtcManagerRef.current?.isPeerConnected() || !hasLiveRemoteWebRtcAudio())
      ) {
        activateWsMediaRelay();
      }
    }, 4500);
  };

  useEffect(() => {
    isMutedRef.current = isMuted;
    isSpeakerOnRef.current = isSpeakerOn;
    relayAudioStreamerRef.current?.setMuted(isMuted);
    relayAudioPlayerRef.current?.setMuted(!isSpeakerOn);
  }, [isMuted, isSpeakerOn]);

  useEffect(() => {
    isVideoEnabledRef.current = isVideoEnabled;
    isScreenSharingRef.current = isScreenSharing;
    activeShareMethodRef.current = activeShareMethod;
    if (relayActiveRef.current) {
      syncWsMediaRelayStreams();
    } else if (callStatus === 'accepted' && webrtcManagerRef.current && !webrtcManagerRef.current.isPeerConnected()) {
      scheduleRelayWatchdog();
    }
  }, [isVideoEnabled, isScreenSharing, activeShareMethod, localStream, screenStream, callStatus]);

  const startWebRtcFallback = async (stream: MediaStream, asCaller: boolean) => {
    if (webrtcManagerRef.current || isClosedRef.current) return;

    setActiveTransport('webrtc');
    setTransportPhase('connecting');
    const manager = new WebRTCCallManager(
      call.id,
      asCaller,
      {
        onRemoteStream: rStream => {
          remoteCameraStreamRef.current = rStream;
          setRemoteCameraStream(rStream);
        },
        onRemoteScreenShareChange: active => {
          setRemoteScreenSharing(active);
          if (!active) {
            setRemoteRelayScreenUrl(null);
          }
        },
        onIceConnectionStateChange: iceState => {
          if (iceState === 'connected' || iceState === 'completed') {
            setIsTransportConnected(true);
            setTransportPhase('connected');
            setNetworkQuality('HD');
            if (hasLiveRemoteWebRtcAudio()) {
              stopWsMediaRelay(false);
            }
          } else if (iceState === 'failed') {
            activateWsMediaRelay();
          }
        },
        onConnectionStateChange: state => {
          if (state === 'connected') {
            setIsTransportConnected(true);
            setTransportPhase('connected');
            setNetworkQuality('HD');
            stopWsMediaRelay(false);
          } else if (state === 'connecting' || state === 'new') {
            if (!relayActiveRef.current) {
              setTransportPhase('connecting');
            }
          } else if (state === 'disconnected') {
            if (!relayActiveRef.current) {
              setTransportPhase('reconnecting');
              setNetworkQuality('Fair');
              scheduleRelayWatchdog();
            }
          } else if (state === 'failed') {
            activateWsMediaRelay();
          } else if (state === 'closed') {
            setTransportPhase('ended');
          }
        },
        onError: err => {
          console.error('[WhatsAppCall WebRTC Fallback]:', err);
          const classified = classifyCallError(err);
          setFailureCategory(classified.category);
          if (!relayActiveRef.current) {
            activateWsMediaRelay();
          }
        },
      },
      partnerUid
    );

    webrtcManagerRef.current = manager;
    await manager.initialize(stream, callType === 'video');
    if (callStatusRef.current === 'accepted' && !manager.isPeerConnected()) {
      scheduleRelayWatchdog();
    }
  };

  const buildSfuCallbacks = () => ({
    onLocalStream: (sfuLocal: MediaStream | null) => {
      localStreamRef.current = sfuLocal;
      setLocalStream(sfuLocal);
    },
    onRemoteCameraStream: (camStream: MediaStream | null) => {
      setRemoteCameraStream(camStream);
    },
    onRemoteScreenStream: (scrStream: MediaStream | null) => {
      setRemoteScreenStream(scrStream);
      const hasScreen = Boolean(
        scrStream && scrStream.getVideoTracks().some(t => t.readyState === 'live')
      );
      setRemoteScreenSharing(hasScreen);
    },
    onRemoteScreenShareEnded: () => {
      setRemoteScreenSharing(false);
    },
    onCameraStateChange: (active: boolean, err?: string) => {
      if (active) {
        setLocalCameraStatus('live');
      } else if (err) {
        setLocalCameraStatus('error');
        setIsVideoEnabled(false);
      } else {
        setLocalCameraStatus(prev => (prev === 'error' ? 'error' : 'off'));
      }
    },
    onMicStateChange: (active: boolean, err?: string) => {
      if (err) {
        const classified = classifyCallError(err);
        setFailureCategory(classified.category);
        setLocalMicState(classified.category === 'media_permission' ? 'denied' : 'unavailable');
        setLocalMicError(err);
      } else if (active) {
        setLocalMicState('active');
        setLocalMicError(null);
      } else {
        setLocalMicState(prev =>
          prev === 'denied' || prev === 'unavailable' ? prev : isMutedRef.current ? 'muted' : 'unavailable'
        );
      }
    },
    onRemoteAudioStateChange: (receiving: boolean) => {
      setLivekitRemoteAudioReceiving(receiving);
    },
    onConnectionStateChange: (
      state: 'connecting' | 'connected' | 'reconnecting' | 'disconnected' | 'failed'
    ) => {
      if (state === 'connected') {
        setIsTransportConnected(true);
        setTransportPhase('connected');
        setNetworkQuality('HD');
      } else if (state === 'connecting') {
        setTransportPhase('connecting');
      } else if (state === 'reconnecting') {
        setTransportPhase('reconnecting');
        setNetworkQuality('Fair');
      } else if (state === 'failed') {
        setTransportPhase('failed');
        setFailureCategory('signaling');
        setNetworkQuality('Fair');
      } else if (state === 'disconnected') {
        setTransportPhase('reconnecting');
        setNetworkQuality('Fair');
      }
    },
    onAudioPlaybackBlocked: (blocked: boolean) => {
      setAudioPlaybackBlocked(blocked);
    },
    onNetworkQualityChange: (q: 'HD' | 'Good' | 'Fair') => {
      setNetworkQuality(q);
    },
    onError: (err: Error) => {
      const classified = classifyCallError(err);
      setFailureCategory(classified.category);
      setPermissionError(err.message);
    },
  });

  const startCallTransport = async (
    asCaller: boolean,
    previewStream: MediaStream | null,
    preFetchedProbe?: { configured: boolean; token?: string; url?: string } | null
  ) => {
    if (transportStartedRef.current || isClosedRef.current) return;
    transportStartedRef.current = true;
    setTransportPhase('connecting');

    const sfuCallbacks = buildSfuCallbacks();

    // 1. Primary Transport: Daily.co WebRTC / SFU
    const dailyManager = new DailyCallManager(
      call.id,
      call.roomId,
      currentUser.uid,
      currentUser.displayName || currentUser.name || 'User',
      sfuCallbacks
    );

    const dailyProbe = preFetchedDailyProbeRef.current ?? (await dailyManager.probeToken());
    if (isClosedRef.current) {
      dailyManager.destroy();
      return;
    }

    if (dailyProbe.configured) {
      if (previewStream) {
        stopMediaStream(previewStream);
        if (localStreamRef.current === previewStream) {
          localStreamRef.current = null;
        }
        rawCameraTrackRef.current = null;
      }

      const dailyResult = await dailyManager.connectAndStart({
        withVideo: isVideoEnabled,
        facingMode,
        isMuted,
        preFetchedToken: dailyProbe,
      });

      if (isClosedRef.current) {
        dailyManager.destroy();
        return;
      }

      if (dailyResult.configured && dailyResult.connected) {
        dailyManagerRef.current = dailyManager;
        setActiveTransport('daily');
        setIsTransportConnected(true);
        setTransportPhase('connected');
        if (isVideoEnabled && !dailyResult.cameraActive) {
          setIsVideoEnabled(false);
        }
        return;
      }
    }

    dailyManager.destroy();

    // 2. Fallback Transport: LiveKit Cloud SFU (preserved cleanly if Daily is unconfigured or unavailable)
    const lkManager = new LiveKitCallManager(
      call.id,
      call.roomId,
      currentUser.uid,
      currentUser.displayName || currentUser.name || 'User',
      sfuCallbacks
    );

    // Probe LiveKit configuration BEFORE stopping any preview MediaStream.
    const lkProbe = preFetchedProbe ?? (await lkManager.probeToken());
    if (isClosedRef.current) {
      lkManager.destroy();
      return;
    }

    if (lkProbe.configured) {
      if (previewStream) {
        stopMediaStream(previewStream);
        if (localStreamRef.current === previewStream) {
          localStreamRef.current = null;
        }
        rawCameraTrackRef.current = null;
      }

      const lkResult = await lkManager.connectAndStart({
        withVideo: isVideoEnabled,
        facingMode,
        isMuted,
        preFetchedToken: lkProbe,
      });

      if (isClosedRef.current) {
        lkManager.destroy();
        return;
      }

      if (lkResult.configured && lkResult.connected) {
        livekitManagerRef.current = lkManager;
        setActiveTransport('livekit');
        setIsTransportConnected(true);
        setTransportPhase('connected');
        if (isVideoEnabled && !lkResult.cameraActive) {
          setIsVideoEnabled(false);
        }
        return;
      }
    }

    // 3. Final Fallback: Hardened P2P WebRTC + WSS Relay reusing existing previewStream if still live
    lkManager.destroy();
    const reusableStream =
      previewStream && previewStream.getTracks().some(t => t.readyState === 'live')
        ? previewStream
        : localStreamRef.current && localStreamRef.current.getTracks().some(t => t.readyState === 'live')
        ? localStreamRef.current
        : !initialMediaAttemptedRef.current
        ? await setupLocalMedia(isVideoEnabled, facingMode)
        : null;

    if (reusableStream && !isClosedRef.current) {
      await startWebRtcFallback(reusableStream, asCaller);
    } else if (!isClosedRef.current) {
      const emptyStream = new MediaStream();
      localStreamRef.current = emptyStream;
      setLocalStream(emptyStream);
      await startWebRtcFallback(emptyStream, asCaller);
    }
  };

  // ----------------------------------------------------
  // 5. Lifecycle & Firestore Signaling Subscription
  // ----------------------------------------------------
  useEffect(() => {
    let isMounted = true;
    isClosedRef.current = false;
    ensureAudioPlayback();

    const initProbeAndMedia = async () => {
      // Probe Daily primary & LiveKit fallback before touching camera hardware so mobile Camera2 HAL
      // is never acquired and immediately closed+reopened before SFU capture.
      const dailyProbeManager = new DailyCallManager(
        call.id,
        call.roomId,
        currentUser.uid,
        currentUser.displayName || currentUser.name || 'User',
        {
          onRemoteCameraStream: () => {},
          onRemoteScreenStream: () => {},
        }
      );
      const dailyProbeTask = (async () => {
        try {
          return await dailyProbeManager.probeToken();
        } finally {
          dailyProbeManager.destroy();
        }
      })();
      dailyProbePromiseRef.current = dailyProbeTask;

      const probeManager = new LiveKitCallManager(
        call.id,
        call.roomId,
        currentUser.uid,
        currentUser.displayName || currentUser.name || 'User',
        {
          onRemoteCameraStream: () => {},
          onRemoteScreenStream: () => {},
        }
      );
      const probeTask = (async () => {
        try {
          const dailyRes = await dailyProbeTask;
          if (dailyRes.configured) {
            return { configured: false };
          }
          return await probeManager.probeToken();
        } finally {
          probeManager.destroy();
        }
      })();
      probePromiseRef.current = probeTask;

      const dailyProbe = await dailyProbeTask;
      if (dailyProbePromiseRef.current === dailyProbeTask) {
        dailyProbePromiseRef.current = null;
      }
      preFetchedDailyProbeRef.current = dailyProbe;

      const probe = await probeTask;
      if (probePromiseRef.current === probeTask) {
        probePromiseRef.current = null;
      }
      if (!isMounted || isClosedRef.current) return;
      preFetchedProbeRef.current = probe;

      if (dailyProbe.configured || probe.configured) {
        if (isCaller) {
          setTransportPhase('ringing');
          await startCallTransport(true, null, probe);
        } else if (callStatusRef.current === 'accepted' || call.status === 'accepted') {
          await startCallTransport(false, null, probe);
        }
      } else {
        const stream = await setupLocalMedia(callType === 'video', facingMode);
        if (!isMounted || isClosedRef.current) return;
        if (isCaller) {
          setTransportPhase('ringing');
          await startCallTransport(true, stream, probe);
        } else if (callStatusRef.current === 'accepted' || call.status === 'accepted') {
          await startCallTransport(false, stream, probe);
        }
      }
    };

    initProbeAndMedia();

    if (callStatus === 'incoming') {
      startRingingTone(!isCaller);
    }

    const applyRemoteCallStatus = async (status: FirestoreCall['status']) => {
      if (!isMounted || isClosedRef.current) return;
      callStatusRef.current = status;
      setCallStatus(status);

      if (status === 'accepted') {
        stopRingingTone();
        setTransportPhase(prev => (prev === 'connected' ? 'connected' : 'connecting'));
        // Critical fix: When callee accepts via IncomingCallOverlay, Firestore status is already
        // 'accepted' when WhatsAppCallModal mounts; ensure callee transport starts automatically.
        if (!isCaller && !transportStartedRef.current) {
          if (!preFetchedDailyProbeRef.current && dailyProbePromiseRef.current) {
            await dailyProbePromiseRef.current.catch(() => null);
          }
          if (!preFetchedProbeRef.current && probePromiseRef.current) {
            await probePromiseRef.current.catch(() => null);
          }
          if (!localStreamRef.current && localMediaPromiseRef.current) {
            await localMediaPromiseRef.current.catch(() => null);
          }
          if (!isMounted || isClosedRef.current || transportStartedRef.current) return;
          const existingStream = localStreamRef.current;
          startCallTransport(false, existingStream, preFetchedProbeRef.current);
        } else if (webrtcManagerRef.current && !webrtcManagerRef.current.isPeerConnected()) {
          scheduleRelayWatchdog();
        }
      } else if (status === 'declined' || status === 'ended') {
        stopRingingTone();
        playEndCallTone();
        setTransportPhase('ended');
        setTimeout(() => {
          handleCleanupAndClose();
        }, 700);
      }
    };

    const unsub = call.id.startsWith('ws_call_')
      ? () => {}
      : subscribeToCallStatus(call.id, updatedCall => {
          if (!isMounted || isClosedRef.current) return;
          const isSharing = Boolean(updatedCall.isScreenSharing);
          const sharerUid = updatedCall.screenSharingUid || null;

          if (isSharing && sharerUid !== currentUser.uid) {
            setRemoteScreenSharing(true);
          } else if (!isSharing || sharerUid === currentUser.uid) {
            setRemoteScreenSharing(false);
          }

          applyRemoteCallStatus(updatedCall.status);
        });

    const unsubWsStatus = realtimeWsClient.on('call_status', msg => {
      if (!isMounted || isClosedRef.current || msg?.callId !== call.id) return;
      if (msg.status === 'accepted' || msg.status === 'declined' || msg.status === 'ended') {
        applyRemoteCallStatus(msg.status);
      }
    });

    const unsubWsScreen = realtimeWsClient.on('call_signal', msg => {
      if (!isMounted || isClosedRef.current || msg?.callId !== call.id) return;
      if (msg.kind === 'screen_share' && msg.fromUid !== currentUser.uid) {
        const active = Boolean(msg.payload?.active);
        setRemoteScreenSharing(active);
        if (!active) {
          setRemoteRelayScreenUrl(null);
        }
      }
    });

    const unsubWsMedia = realtimeWsClient.on('call_media', msg => {
      if (!isMounted || isClosedRef.current || msg?.callId !== call.id) return;
      if (msg.fromUid === currentUser.uid) return;

      const peerConnected = Boolean(webrtcManagerRef.current?.isPeerConnected());
      if (msg.kind === 'audio' && peerConnected && hasLiveRemoteWebRtcAudio()) return;
      if (msg.kind === 'camera' && peerConnected && hasLiveRemoteWebRtcVideo()) return;
      if (msg.kind === 'screen') {
        const liveRemoteScr = Boolean(
          (remoteScreenStreamRef.current || (remoteScreenSharingRef.current ? remoteCameraStreamRef.current : null))
            ?.getVideoTracks()
            .some(t => t.readyState === 'live' && !t.muted)
        );
        if (peerConnected && liveRemoteScr) return;
      }

      if (callStatusRef.current !== 'accepted') {
        callStatusRef.current = 'accepted';
        setCallStatus('accepted');
      }
      if (!relayActiveRef.current) {
        activateWsMediaRelay(true);
      }

      if (msg.kind === 'audio' && msg.data) {
        setRelayRemoteAudioReceived(true);
        if (!relayAudioPlayerRef.current) {
          relayAudioPlayerRef.current = new PcmAudioPlayer(blocked => {
            setAudioPlaybackBlocked(blocked);
          });
          relayAudioPlayerRef.current.setMuted(!isSpeakerOnRef.current);
        }
        relayAudioPlayerRef.current.playChunk(msg.fromUid || partnerUid || 'peer', msg.data, msg.sampleRate || 16000);
      } else if (msg.kind === 'screen' && msg.data) {
        setRemoteScreenSharing(true);
        setRemoteRelayScreenUrl(msg.data);
      } else if (msg.kind === 'screen_stop') {
        setRemoteRelayScreenUrl(null);
        setRemoteScreenSharing(false);
      } else if (msg.kind === 'camera' && msg.data) {
        setRemoteRelayCameraUrl(msg.data);
      }
    });

    return () => {
      isMounted = false;
      stopRingingTone();
      unsub();
      unsubWsStatus();
      unsubWsScreen();
      unsubWsMedia();
      stopWsMediaRelay(true);
      cleanupCustomShareResources();
      if (videoFilterProcessorRef.current) {
        videoFilterProcessorRef.current.destroy();
        videoFilterProcessorRef.current = null;
      }
      if (dailyManagerRef.current) {
        dailyManagerRef.current.destroy();
        dailyManagerRef.current = null;
      }
      if (livekitManagerRef.current) {
        livekitManagerRef.current.destroy();
        livekitManagerRef.current = null;
      }
      if (webrtcManagerRef.current) {
        webrtcManagerRef.current.destroy();
        webrtcManagerRef.current = null;
      }
    };
  }, [call.id]);

  // Duration timer & Stats Polling
  useEffect(() => {
    let timer: any = null;
    let statsTimer: any = null;

    if (callStatus === 'accepted') {
      stopRingingTone();
      timer = setInterval(() => {
        setDuration(prev => prev + 1);
      }, 1000);

      statsTimer = setInterval(async () => {
        if (dailyManagerRef.current) {
          const stats = await dailyManagerRef.current.getAudioStats();
          setAudioStats(stats);
        } else if (livekitManagerRef.current) {
          const stats = await livekitManagerRef.current.getAudioStats();
          setAudioStats(stats);
        } else if (webrtcManagerRef.current) {
          const stats = await webrtcManagerRef.current.getAudioStats();
          if (stats) setAudioStats(stats);
        }
      }, 1500);
    }
    return () => {
      if (timer) clearInterval(timer);
      if (statsTimer) clearInterval(statsTimer);
    };
  }, [callStatus]);

  // Verify whether remote audio actually arrived within 5s of transport connection
  useEffect(() => {
    if (callStatus !== 'accepted' || !isTransportConnected) {
      setRemoteAudioCheckElapsed(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setRemoteAudioCheckElapsed(true);
    }, 5000);
    return () => window.clearTimeout(timer);
  }, [callStatus, isTransportConnected]);

  const handleAcceptCall = async () => {
    stopRingingTone();
    ensureAudioPlayback();
    try {
      await respondToCall(call.id, 'accepted', partnerUid);
      setCallStatus('accepted');
      setTransportPhase('connecting');
      if (!preFetchedDailyProbeRef.current && dailyProbePromiseRef.current) {
        await dailyProbePromiseRef.current.catch(() => null);
      }
      if (!preFetchedProbeRef.current && probePromiseRef.current) {
        await probePromiseRef.current.catch(() => null);
      }
      const sfuConfigured = Boolean(
        preFetchedDailyProbeRef.current?.configured || preFetchedProbeRef.current?.configured
      );
      if (!sfuConfigured && !localStreamRef.current && !localMediaPromiseRef.current && !initialMediaAttemptedRef.current) {
        await setupLocalMedia(callType === 'video', facingMode);
      }
      const existingOrPendingStream =
        localStreamRef.current ||
        (localMediaPromiseRef.current ? await localMediaPromiseRef.current : null);
      await startCallTransport(false, existingOrPendingStream, preFetchedProbeRef.current);
    } catch (err) {
      console.error('[WhatsAppCall]: Error accepting call:', err);
      const classified = classifyCallError(err);
      setFailureCategory(classified.category);
      setTransportPhase('failed');
    }
  };

  // ----------------------------------------------------
  // 6. Natural Video Filter Application (Phase 7)
  // ----------------------------------------------------
  const applyVideoFilters = async (
    nextPreset: VideoFilterPresetId,
    nextControls: VideoFilterControls
  ) => {
    setFilterPreset(nextPreset);
    setFilterControls(nextControls);
    const active = isFilterActive(nextPreset, nextControls);

    // Daily path
    if (dailyManagerRef.current) {
      try {
        if (!active) {
          await dailyManagerRef.current.setVideoFilterTrack(null);
          if (videoFilterProcessorRef.current) {
            videoFilterProcessorRef.current.destroy();
            videoFilterProcessorRef.current = null;
          }
          return;
        }
        const sourceTrack = rawCameraTrackRef.current || localStreamRef.current?.getVideoTracks()[0] || null;
        if (!sourceTrack) return;
        if (!rawCameraTrackRef.current) rawCameraTrackRef.current = sourceTrack;

        if (!videoFilterProcessorRef.current) {
          videoFilterProcessorRef.current = new VideoFilterProcessor(nextPreset, nextControls);
        } else {
          videoFilterProcessorRef.current.updateSettings(nextPreset, nextControls);
        }
        const existingProcessed = videoFilterProcessorRef.current.getProcessedTrack();
        const processedTrack =
          existingProcessed && existingProcessed.readyState === 'live'
            ? existingProcessed
            : await videoFilterProcessorRef.current.start(sourceTrack);
        await dailyManagerRef.current.setVideoFilterTrack(processedTrack);
      } catch (err) {
        console.warn('[VideoFilter Daily] fallback preview notice:', err);
      }
      return;
    }

    // LiveKit path
    if (livekitManagerRef.current) {
      try {
        if (!active) {
          await livekitManagerRef.current.setVideoFilterProcessor(null);
          if (videoFilterProcessorRef.current) {
            videoFilterProcessorRef.current.destroy();
            videoFilterProcessorRef.current = null;
          }
          return;
        }
        if (videoFilterProcessorRef.current) {
          videoFilterProcessorRef.current.updateSettings(nextPreset, nextControls);
        } else {
          const engine = new VideoFilterProcessor(nextPreset, nextControls);
          videoFilterProcessorRef.current = engine;
          const lkProc = createLiveKitVideoFilterProcessor(engine);
          await livekitManagerRef.current.setVideoFilterProcessor(lkProc);
        }
      } catch (err) {
        console.warn('[VideoFilter LiveKit] fallback preview notice:', err);
      }
      return;
    }

    // WebRTC P2P path
    const rawTrack = rawCameraTrackRef.current || localStreamRef.current?.getVideoTracks()[0] || null;
    if (!rawTrack) return;
    if (!rawCameraTrackRef.current) rawCameraTrackRef.current = rawTrack;

    try {
      if (!active) {
        // Restore raw crisp camera track cleanly without closing hardware mic/camera
        if (webrtcManagerRef.current) {
          await webrtcManagerRef.current.replaceVideoTrack(rawCameraTrackRef.current);
        }
        if (localStreamRef.current && rawCameraTrackRef.current) {
          const audioTracks = localStreamRef.current.getAudioTracks();
          const restored = new MediaStream([...audioTracks, rawCameraTrackRef.current]);
          localStreamRef.current = restored;
          setLocalStream(restored);
        }
        if (videoFilterProcessorRef.current) {
          videoFilterProcessorRef.current.destroy();
          videoFilterProcessorRef.current = null;
        }
        return;
      }

      if (!videoFilterProcessorRef.current) {
        videoFilterProcessorRef.current = new VideoFilterProcessor(nextPreset, nextControls);
      } else {
        videoFilterProcessorRef.current.updateSettings(nextPreset, nextControls);
      }

      const existingProcessed = videoFilterProcessorRef.current.getProcessedTrack();
      const processedTrack =
        existingProcessed && existingProcessed.readyState === 'live'
          ? existingProcessed
          : await videoFilterProcessorRef.current.start(rawCameraTrackRef.current);

      if (webrtcManagerRef.current && processedTrack) {
        await webrtcManagerRef.current.replaceVideoTrack(processedTrack);
      }
      if (localStreamRef.current && processedTrack) {
        const audioTracks = localStreamRef.current.getAudioTracks();
        const combined = new MediaStream([...audioTracks, processedTrack]);
        localStreamRef.current = combined;
        setLocalStream(combined);
      }
    } catch (err) {
      console.warn('[VideoFilter WebRTC] notice:', err);
    }
  };

  const handleSelectFilterPreset = (presetId: VideoFilterPresetId) => {
    const presetCtrls = getPresetControls(presetId);
    applyVideoFilters(presetId, presetCtrls);
  };

  const handleUpdateFilterSlider = (key: keyof VideoFilterControls, val: number) => {
    const next = { ...filterControls, [key]: val };
    applyVideoFilters(filterPreset, next);
  };

  const handleResetFilters = () => {
    applyVideoFilters('original', DEFAULT_VIDEO_FILTER_CONTROLS);
  };

  // ----------------------------------------------------
  // 7. Call Media Controls: Mute, Video, Camera Flip, Screen Share
  // ----------------------------------------------------
  const setMicrophoneMuted = async (mute: boolean) => {
    setIsMuted(mute);
    isMutedRef.current = mute;
    relayAudioStreamerRef.current?.setMuted(mute);
    const activeSfu = dailyManagerRef.current || livekitManagerRef.current;
    if (activeSfu) {
      await activeSfu.setAudioEnabled(!mute).catch(() => {});
      return;
    }
    if (webrtcManagerRef.current) {
      webrtcManagerRef.current.setAudioEnabled(!mute);
    }
    if (localStreamRef.current) {
      const audioTracks = localStreamRef.current.getAudioTracks().filter(t => t.readyState === 'live');
      audioTracks.forEach(t => {
        t.enabled = !mute;
      });
      if (audioTracks.length > 0) {
        setLocalMicState(mute ? 'muted' : 'active');
      }
    }
  };

  const toggleMute = async () => {
    ensureAudioPlayback();
    if (localMicState === 'denied' || localMicState === 'unavailable') {
      await setupLocalMedia(isVideoEnabled, facingMode, true);
      return;
    }
    await setMicrophoneMuted(!isMuted);
  };

  const toggleVideo = async () => {
    const nextState = !isVideoEnabled;
    setIsVideoEnabled(nextState);
    setLocalCameraStatus(nextState ? 'starting' : 'off');
    if (nextState) setCallType('video');

    const activeSfu = dailyManagerRef.current || livekitManagerRef.current;
    if (activeSfu) {
      try {
        const active = await activeSfu.setVideoEnabled(nextState, facingMode);
        if (nextState && !active) {
          setIsVideoEnabled(false);
          setLocalCameraStatus('error');
          showToastNotice('Camera track could not be started while voice continues.');
          return;
        }
        setLocalCameraStatus(nextState ? 'live' : 'off');
        if (nextState && isFilterActive(filterPreset, filterControls)) {
          setTimeout(() => applyVideoFilters(filterPreset, filterControls), 150);
        }
      } catch (err: any) {
        const parsed = parseMediaError(err, 'camera');
        setPermissionError(parsed.message);
        setIsVideoEnabled(false);
        setLocalCameraStatus('error');
      }
      return;
    }

    if (nextState) {
      try {
        const camStream = await getCallMediaStream({ withVideo: true, facingMode });
        const newCamTrack = camStream.getVideoTracks()[0];
        const newAudioTrack = camStream.getAudioTracks()[0];
        const hadAudioAlready = Boolean(localStreamRef.current?.getAudioTracks().some(t => t.readyState === 'live'));
        if (hadAudioAlready) {
          camStream.getAudioTracks().forEach(t => t.stop());
        } else if (newAudioTrack && webrtcManagerRef.current) {
          await webrtcManagerRef.current.replaceAudioTrack(newAudioTrack).catch(() => {});
        }
        if (newCamTrack) {
          rawCameraTrackRef.current = newCamTrack;
          const existingAudio = hadAudioAlready
            ? localStreamRef.current?.getAudioTracks() || []
            : camStream.getAudioTracks();
          const merged = new MediaStream([...existingAudio, newCamTrack]);
          localStreamRef.current = merged;
          setLocalStream(merged);
          setLocalCameraStatus(newCamTrack.readyState === 'live' ? 'live' : 'error');
          if (webrtcManagerRef.current) {
            await webrtcManagerRef.current.replaceVideoTrack(newCamTrack);
          }
          if (isFilterActive(filterPreset, filterControls)) {
            await applyVideoFilters(filterPreset, filterControls);
          }
        } else {
          setIsVideoEnabled(false);
          setLocalCameraStatus('error');
        }
      } catch (err: any) {
        const parsed = parseMediaError(err, 'camera');
        setPermissionError(parsed.message);
        setIsVideoEnabled(false);
        setLocalCameraStatus('error');
      }
    } else {
      if (webrtcManagerRef.current) {
        webrtcManagerRef.current.setVideoEnabled(false);
      }
      rawCameraTrackRef.current && (rawCameraTrackRef.current.enabled = false);
      localStreamRef.current?.getVideoTracks().forEach(t => {
        t.enabled = false;
      });
      setLocalCameraStatus('off');
    }
  };

  const flipCamera = async () => {
    if (!isVideoEnabled || isFlippingCamera) return;
    setIsFlippingCamera(true);
    const nextFacing = facingMode === 'user' ? 'environment' : 'user';

    try {
      const activeSfu = dailyManagerRef.current || livekitManagerRef.current;
      if (activeSfu) {
        await activeSfu.flipCamera(nextFacing);
        setFacingMode(nextFacing);
        return;
      }

      const rawTrack = rawCameraTrackRef.current || localStreamRef.current?.getVideoTracks()[0] || null;
      const result = await switchCameraTrack({
        currentTrack: rawTrack,
        currentFacing: facingMode,
      });

      if (!result.switched || !result.track) {
        if (result.singleCamera) {
          showToastNotice('Only one camera is available on this device.');
        }
        return;
      }

      setFacingMode(result.facingMode);
      const oldRaw = rawCameraTrackRef.current;
      rawCameraTrackRef.current = result.track;

      const filterOn = isFilterActive(filterPreset, filterControls);
      if (filterOn && videoFilterProcessorRef.current) {
        const processed = await videoFilterProcessorRef.current.updateSourceTrack(result.track);
        if (webrtcManagerRef.current) {
          await webrtcManagerRef.current.replaceVideoTrack(processed);
        }
        const audioTracks = localStreamRef.current?.getAudioTracks() || [];
        const updated = new MediaStream([...audioTracks, processed]);
        localStreamRef.current = updated;
        setLocalStream(updated);
      } else {
        if (webrtcManagerRef.current) {
          await webrtcManagerRef.current.replaceVideoTrack(result.track);
        }
        const audioTracks = localStreamRef.current?.getAudioTracks() || [];
        const updated = new MediaStream([...audioTracks, result.track]);
        localStreamRef.current = updated;
        setLocalStream(updated);
      }

      if (oldRaw && oldRaw !== result.track) {
        try {
          oldRaw.stop();
        } catch {}
      }
    } catch (flipErr: any) {
      const parsed = parseMediaError(flipErr, 'camera');
      showToastNotice(parsed.message);
    } finally {
      setIsFlippingCamera(false);
    }
  };

  // ----------------------------------------------------
  // 8. Universal Cross-Device Screen & Content Sharing (Android, iPhone, iPad & Laptop)
  // ----------------------------------------------------
  const cleanupCustomShareResources = () => {
    if (presenterTimerRef.current !== null) {
      window.clearInterval(presenterTimerRef.current);
      presenterTimerRef.current = null;
    }
    if (wbKeepaliveTimerRef.current !== null) {
      window.clearInterval(wbKeepaliveTimerRef.current);
      wbKeepaliveTimerRef.current = null;
    }
    if (presenterVideoElRef.current) {
      try {
        presenterVideoElRef.current.pause();
        presenterVideoElRef.current.removeAttribute('src');
        presenterVideoElRef.current.load();
      } catch {}
      presenterVideoElRef.current = null;
    }
    if (presenterObjectUrlRef.current) {
      try {
        URL.revokeObjectURL(presenterObjectUrlRef.current);
      } catch {}
      presenterObjectUrlRef.current = null;
    }
    if (presenterImageRef.current && 'close' in presenterImageRef.current && typeof (presenterImageRef.current as any).close === 'function') {
      try {
        (presenterImageRef.current as any).close();
      } catch {}
    }
    presenterImageRef.current = null;
    presenterCanvasRef.current = null;
    wbStreamCanvasRef.current = null;
    wbHistoryRef.current = [];
    wbDrawingRef.current = false;
    wbLastPointRef.current = null;
    presenterRotationRef.current = 0;
    setPresenterKind(null);
    setPresenterRotation(0);
    setPresenterPlaying(true);
    setPresenterFileName('');
  };

  const handleScreenShareButtonClick = () => {
    if (isScreenSharing) {
      stopScreenShare();
      return;
    }
    setScreenCaps(detectScreenShareCapabilities());
    setCopiedShareUrl(false);
    setShowScreenShareModal(true);
  };

  const handleCopyCallLink = async () => {
    if (typeof window === 'undefined') return;
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedShareUrl(true);
      setTimeout(() => setCopiedShareUrl(false), 2000);
    } catch {
      showToastNotice('Copy failed — long-press the browser address bar to copy this link.');
    }
  };

  const publishCustomScreenMediaStream = async (
    stream: MediaStream,
    method: Exclude<ScreenShareMethodId, 'native_display'>,
    wantsMic: boolean
  ) => {
    if (preShareMicMutedRef.current === null) {
      preShareMicMutedRef.current = isMuted;
    }

    let publishedStream: MediaStream | null = stream;
    const activeSfu = dailyManagerRef.current || livekitManagerRef.current;
    if (activeSfu) {
      const res = await activeSfu.publishCustomScreenStream(stream, () => {
        stopScreenShare();
      });
      publishedStream = res.stream;
    } else {
      const screenTrack = stream.getVideoTracks()[0];
      if (screenTrack) {
        screenTrack.onended = () => {
          stopScreenShare();
        };
        if (webrtcManagerRef.current) {
          await webrtcManagerRef.current.replaceVideoTrack(screenTrack);
          await webrtcManagerRef.current.setScreenShareAudioTrack(null);
        }
      }
    }

    if (!publishedStream || publishedStream.getVideoTracks().every(t => t.readyState !== 'live')) {
      showToastNotice('No live video track could be captured for sharing.');
      setFailureCategory('device_availability');
      return;
    }

    await setMicrophoneMuted(!wantsMic);

    screenStreamRef.current = publishedStream;
    screenSystemAudioTrackRef.current = null;
    setScreenStream(publishedStream);
    setActiveShareMode(wantsMic ? 'screen_mic' : 'screen_only');
    setActiveShareMethod(method);
    setHasCapturedSystemAudio(false);
    setIsSystemAudioMuted(false);
    setIsScreenSharing(true);

    realtimeWsClient.send({
      type: 'call_signal',
      callId: call.id,
      ...(partnerUid ? { targetUid: partnerUid } : {}),
      kind: 'screen_share',
      payload: { active: true },
    });

    if (!call.id.startsWith('ws_call_')) {
      try {
        await updateDoc(doc(db, 'calls', call.id), {
          isScreenSharing: true,
          screenSharingUid: currentUser.uid,
          updatedAt: serverTimestamp(),
        });
      } catch {
        // non-fatal
      }
    }
  };

  const confirmAndStartScreenShare = async (mode: ScreenShareAudioMode) => {
    setShowScreenShareModal(false);
    const wantsSystemAudio =
      mode === 'screen_system_audio' || mode === 'screen_system_and_mic';
    const wantsMic =
      mode === 'screen_mic' || mode === 'screen_system_and_mic';

    preShareMicMutedRef.current = isMuted;

    try {
      let capturedStream: MediaStream | null = null;
      let sysAudioTrack: MediaStreamTrack | null = null;
      let gotSystemAudio = false;
      let usedVisualFallback = false;

      const activeSfu = dailyManagerRef.current || livekitManagerRef.current;
      if (activeSfu) {
        try {
          const res = await activeSfu.setScreenShareEnabled(
            true,
            { captureSystemAudio: wantsSystemAudio },
            () => {
              stopScreenShare();
            }
          );
          capturedStream = res.stream;
          sysAudioTrack = res.systemAudioTrack;
          gotSystemAudio = res.hasSystemAudio;
        } catch (sfuErr: any) {
          const sfuMsg = sfuErr?.message || '';
          const sfuName = sfuErr?.name || '';
          if (
            wantsSystemAudio &&
            sfuName !== 'NotAllowedError' &&
            sfuName !== 'AbortError' &&
            (sfuMsg.includes('System audio screen capture is not supported') ||
              sfuName === 'NotSupportedError' ||
              sfuName === 'TypeError' ||
              sfuName === 'OverconstrainedError')
          ) {
            const fallbackRes = await activeSfu.setScreenShareEnabled(
              true,
              { captureSystemAudio: false },
              () => {
                stopScreenShare();
              }
            );
            capturedStream = fallbackRes.stream;
            sysAudioTrack = fallbackRes.systemAudioTrack;
            gotSystemAudio = fallbackRes.hasSystemAudio;
            usedVisualFallback = true;
          } else {
            throw sfuErr;
          }
        }
      } else {
        const displayRes = await captureNativeDisplayStream(wantsSystemAudio);
        capturedStream = displayRes.stream;
        usedVisualFallback = displayRes.systemAudioFallback;

        const screenTrack = capturedStream?.getVideoTracks()[0];
        sysAudioTrack = capturedStream?.getAudioTracks()[0] || null;
        gotSystemAudio = Boolean(sysAudioTrack);

        if (screenTrack) {
          screenTrack.onended = () => {
            stopScreenShare();
          };
          if (webrtcManagerRef.current) {
            await webrtcManagerRef.current.replaceVideoTrack(screenTrack);
            await webrtcManagerRef.current.setScreenShareAudioTrack(
              wantsSystemAudio && !usedVisualFallback ? sysAudioTrack : null
            );
          }
        }
      }

      if (!capturedStream || capturedStream.getVideoTracks().every(t => t.readyState !== 'live')) {
        setFailureCategory('browser_capability');
        showToastNotice('Screen sharing did not return an active video track.');
        return;
      }

      // Apply strict audio source separation: mute mic if user opted for Screen Only or Screen + System Audio
      await setMicrophoneMuted(!wantsMic);

      screenStreamRef.current = capturedStream;
      screenSystemAudioTrackRef.current = sysAudioTrack;
      setScreenStream(capturedStream);
      setActiveShareMode(mode);
      setActiveShareMethod('native_display');
      setHasCapturedSystemAudio(gotSystemAudio);
      setIsSystemAudioMuted(false);
      setIsScreenSharing(true);

      if (wantsSystemAudio && !gotSystemAudio) {
        showToastNotice(
          usedVisualFallback
            ? 'System audio capture is unsupported on this mobile OS/browser — sharing full screen visual cleanly.'
            : 'System audio was not provided by this browser/OS choice — sharing screen visual only (microphone stays cleanly separated).'
        );
      }

      realtimeWsClient.send({
        type: 'call_signal',
        callId: call.id,
        ...(partnerUid ? { targetUid: partnerUid } : {}),
        kind: 'screen_share',
        payload: { active: true },
      });

      if (!call.id.startsWith('ws_call_')) {
        try {
          await updateDoc(doc(db, 'calls', call.id), {
            isScreenSharing: true,
            screenSharingUid: currentUser.uid,
            updatedAt: serverTimestamp(),
          });
        } catch {
          // non-fatal
        }
      }
    } catch (err: any) {
      const errName = err?.name || '';
      const errMsg = err?.message || '';
      const classified = classifyCallError(err);
      setFailureCategory(classified.category);

      if (errName === 'NotSupportedError' || errName === 'TypeError' || /not supported|unavailable/i.test(errMsg)) {
        setScreenCaps(prev => ({
          ...prev,
          supportsNativeDisplayCapture: false,
          nativeNote:
            'This mobile/embedded browser does not support desktop-style screen capture (getDisplayMedia). Use Photo/Video Share, Whiteboard, or Back Camera below.',
        }));
        setShowScreenShareModal(true);
        showToastNotice('Full screen capture is unsupported in this browser. See alternatives below.');
      } else if (errName === 'NotAllowedError') {
        const isIframe = typeof window !== 'undefined' && window.self !== window.top;
        if (isIframe || screenCaps.isInAppBrowser) {
          setShowScreenShareModal(true);
        }
        showToastNotice(
          isIframe
            ? 'Full OS screen capture is blocked inside embedded preview. Tap "Open in Browser Tab" or use Photo/Whiteboard/Camera Share.'
            : 'Screen sharing permission was denied or cancelled.'
        );
      } else if (errName !== 'AbortError') {
        console.error('[WhatsAppCall]: Screen share error:', err);
        setShowScreenShareModal(true);
        showToastNotice(
          `Could not start full screen capture: ${errMsg || 'Use Photo/Video Share, Whiteboard, or Back Camera below.'}`
        );
      }
      preShareMicMutedRef.current = null;
    }
  };

  const toggleStageFullscreen = async () => {
    const next = !isStageFullscreen;
    setIsStageFullscreen(next);
    if (!next) {
      setHideStageChrome(false);
    }
    try {
      if (next) {
        const el = stageContainerRef.current as any;
        if (el?.requestFullscreen) {
          await el.requestFullscreen();
        } else if (el?.webkitRequestFullscreen) {
          await el.webkitRequestFullscreen();
        }
      } else if (document.fullscreenElement) {
        await document.exitFullscreen?.();
      }
    } catch {
      // iOS Safari & some embedded browsers do not support Element.requestFullscreen; CSS full-viewport handles fullscreen smoothly
    }
  };

  const releaseFrontCameraForRearShare = async () => {
    const hasActiveLocalCam = Boolean(
      isVideoEnabled ||
        rawCameraTrackRef.current?.readyState === 'live' ||
        localStreamRef.current?.getVideoTracks().some(t => t.readyState === 'live')
    );
    if (!hasActiveLocalCam) return;
    wasCameraActiveBeforeRearShareRef.current = true;
    try {
      const activeSfu = dailyManagerRef.current || livekitManagerRef.current;
      if (activeSfu) {
        await activeSfu.setVideoEnabled(false).catch(() => {});
        return;
      }
      if (videoFilterProcessorRef.current) {
        videoFilterProcessorRef.current.destroy();
        videoFilterProcessorRef.current = null;
      }
      if (rawCameraTrackRef.current) {
        try { rawCameraTrackRef.current.stop(); } catch {}
        rawCameraTrackRef.current = null;
      }
      if (localStreamRef.current) {
        localStreamRef.current.getVideoTracks().forEach(t => {
          try { t.stop(); } catch {}
        });
        const audioOnly = new MediaStream(localStreamRef.current.getAudioTracks());
        localStreamRef.current = audioOnly;
        setLocalStream(audioOnly);
      }
    } catch {
      // non-fatal
    }
  };

  const startRearCameraShare = async () => {
    setShowScreenShareModal(false);
    const wantsMic =
      selectedShareMode === 'screen_mic' || selectedShareMode === 'screen_system_and_mic';
    try {
      cleanupCustomShareResources();
      await releaseFrontCameraForRearShare();
      const rearStream = await captureRearCameraShareStream();
      await publishCustomScreenMediaStream(rearStream, 'rear_camera', wantsMic);
    } catch (err: any) {
      if (wasCameraActiveBeforeRearShareRef.current && isVideoEnabled) {
        wasCameraActiveBeforeRearShareRef.current = false;
        const activeSfu = dailyManagerRef.current || livekitManagerRef.current;
        if (activeSfu) {
          await activeSfu.setVideoEnabled(true, facingMode).catch(() => {});
        }
      }
      const parsed = parseMediaError(err, 'camera');
      showToastNotice(parsed.message);
      preShareMicMutedRef.current = null;
    }
  };

  const startWhiteboardShare = async () => {
    setShowScreenShareModal(false);
    const wantsMic =
      selectedShareMode === 'screen_mic' || selectedShareMode === 'screen_system_and_mic';
    try {
      cleanupCustomShareResources();
      const streamCanvas = mountedWbCanvasRef.current || document.createElement('canvas');
      streamCanvas.width = 1280;
      streamCanvas.height = 720;
      const ctx = streamCanvas.getContext('2d');
      if (!ctx || typeof (streamCanvas as any).captureStream !== 'function') {
        showToastNotice('Live whiteboard capture is unavailable in this browser.');
        return;
      }

      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, streamCanvas.width, streamCanvas.height);
      wbStreamCanvasRef.current = streamCanvas;
      wbHistoryRef.current = [ctx.getImageData(0, 0, streamCanvas.width, streamCanvas.height)];

      await new Promise<void>(resolve => {
        if (typeof requestAnimationFrame === 'function') {
          requestAnimationFrame(() => resolve());
        } else {
          setTimeout(resolve, 16);
        }
      });

      // Keepalive 2px corner toggle at 5fps ensures iOS/Android WebKit RTP encoder keeps sending keyframes
      wbKeepaliveTimerRef.current = window.setInterval(() => {
        const sc = wbStreamCanvasRef.current;
        if (!sc) return;
        const sctx = sc.getContext('2d');
        if (!sctx) return;
        wbTickToggleRef.current = !wbTickToggleRef.current;
        sctx.fillStyle = wbTickToggleRef.current ? '#0f172a' : '#0f172b';
        sctx.fillRect(0, 0, 2, 2);
      }, 200);

      const canvasStream: MediaStream = (streamCanvas as any).captureStream(24);
      await publishCustomScreenMediaStream(canvasStream, 'whiteboard', wantsMic);
    } catch (err: any) {
      cleanupCustomShareResources();
      showToastNotice(err?.message || 'Could not start whiteboard share.');
      preShareMicMutedRef.current = null;
    }
  };

  const handleMediaFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setShowScreenShareModal(false);
    const wantsMic =
      selectedShareMode === 'screen_mic' || selectedShareMode === 'screen_system_and_mic';
    const detected = detectAttachmentType(file);
    const isVideoFile = detected.type === 'video' || file.type.startsWith('video/');

    try {
      cleanupCustomShareResources();
      const canvas = mountedPresenterCanvasRef.current || document.createElement('canvas');
      canvas.width = 1280;
      canvas.height = 720;
      const ctx = canvas.getContext('2d');
      if (!ctx || typeof (canvas as any).captureStream !== 'function') {
        showToastNotice('Canvas media sharing is unavailable in this browser.');
        return;
      }

      const objectUrl = URL.createObjectURL(file);
      presenterObjectUrlRef.current = objectUrl;
      presenterCanvasRef.current = canvas;
      presenterRotationRef.current = 0;
      setPresenterRotation(0);
      setPresenterFileName(file.name);

      if (isVideoFile) {
        const videoEl = mountedPresenterVideoRef.current || document.createElement('video');
        videoEl.src = objectUrl;
        videoEl.muted = true;
        videoEl.defaultMuted = true;
        videoEl.loop = true;
        videoEl.playsInline = true;
        videoEl.setAttribute('muted', '');
        videoEl.setAttribute('playsinline', '');
        videoEl.setAttribute('webkit-playsinline', '');
        await new Promise<void>((resolve, reject) => {
          let settled = false;
          const finish = (err?: Error) => {
            if (settled) return;
            settled = true;
            clearTimeout(timer);
            videoEl.removeEventListener('loadedmetadata', onMeta);
            videoEl.removeEventListener('loadeddata', onReady);
            videoEl.removeEventListener('canplay', onReady);
            videoEl.removeEventListener('error', onErr);
            if (err) reject(err);
            else resolve();
          };
          const onMeta = () => {
            if (videoEl.videoWidth > 0) finish();
          };
          const onReady = () => finish();
          const onErr = () => finish(new Error('Could not decode selected video file.'));
          const timer = setTimeout(() => {
            if (videoEl.readyState >= 1 || videoEl.videoWidth > 0) finish();
            else finish(new Error('Video decoding timed out. Please try an MP4 or MOV video.'));
          }, 15000);
          videoEl.addEventListener('loadedmetadata', onMeta);
          videoEl.addEventListener('loadeddata', onReady);
          videoEl.addEventListener('canplay', onReady);
          videoEl.addEventListener('error', onErr);
          videoEl.load();
        });
        await videoEl.play().catch(() => {});
        presenterVideoElRef.current = videoEl;
        setPresenterKind('video');
        setPresenterPlaying(true);

        drawLetterboxedSourceToCanvas(ctx, videoEl, 1280, 720, 0);
        presenterTimerRef.current = window.setInterval(() => {
          const c = presenterCanvasRef.current;
          const v = presenterVideoElRef.current;
          if (!c || !v) return;
          const cctx = c.getContext('2d');
          if (!cctx) return;
          drawLetterboxedSourceToCanvas(cctx, v, 1280, 720, presenterRotationRef.current);
          presenterTickToggleRef.current = !presenterTickToggleRef.current;
          cctx.fillStyle = presenterTickToggleRef.current ? '#090717' : '#0a0818';
          cctx.fillRect(0, 0, 2, 2);
        }, 42);
      } else {
        let imgSource: CanvasImageSource | null = null;
        if (typeof createImageBitmap === 'function') {
          try {
            imgSource = await createImageBitmap(file);
          } catch {
            imgSource = null;
          }
        }
        if (!imgSource) {
          const imgEl = new window.Image();
          await new Promise<void>((resolve, reject) => {
            imgEl.onload = () => resolve();
            imgEl.onerror = () => reject(new Error('Could not open selected photo/screenshot.'));
            imgEl.src = objectUrl;
          });
          imgSource = imgEl;
        }
        presenterImageRef.current = imgSource;
        setPresenterKind('image');

        drawLetterboxedSourceToCanvas(ctx, imgSource as any, 1280, 720, 0);
        // Periodic lightweight redraw keeps RTP video stream encoding crisp keyframes on mobile decoders
        presenterTimerRef.current = window.setInterval(() => {
          const c = presenterCanvasRef.current;
          const im = presenterImageRef.current;
          if (!c || !im) return;
          const cctx = c.getContext('2d');
          if (!cctx) return;
          drawLetterboxedSourceToCanvas(cctx, im as any, 1280, 720, presenterRotationRef.current);
          presenterTickToggleRef.current = !presenterTickToggleRef.current;
          cctx.fillStyle = presenterTickToggleRef.current ? '#090717' : '#0a0818';
          cctx.fillRect(0, 0, 2, 2);
        }, 200);
      }

      await new Promise<void>(resolve => {
        if (typeof requestAnimationFrame === 'function') {
          requestAnimationFrame(() => resolve());
        } else {
          setTimeout(resolve, 16);
        }
      });

      const canvasStream: MediaStream = (canvas as any).captureStream(24);
      await publishCustomScreenMediaStream(canvasStream, 'media_presenter', wantsMic);
    } catch (err: any) {
      cleanupCustomShareResources();
      showToastNotice(err?.message || 'Could not share selected file.');
      preShareMicMutedRef.current = null;
    }
  };

  const rotatePresenterMedia = () => {
    const next = (((presenterRotation + 90) % 360) as 0 | 90 | 180 | 270);
    presenterRotationRef.current = next;
    setPresenterRotation(next);
    const c = presenterCanvasRef.current;
    const cctx = c?.getContext('2d');
    if (cctx && presenterImageRef.current) {
      drawLetterboxedSourceToCanvas(cctx, presenterImageRef.current as any, 1280, 720, next);
    } else if (cctx && presenterVideoElRef.current) {
      drawLetterboxedSourceToCanvas(cctx, presenterVideoElRef.current, 1280, 720, next);
    }
  };

  const togglePresenterPlayback = () => {
    const v = presenterVideoElRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPresenterPlaying(true);
    } else {
      v.pause();
      setPresenterPlaying(false);
    }
  };

  const getWhiteboardCoords = (
    canvas: HTMLCanvasElement,
    clientX: number,
    clientY: number
  ): { x: number; y: number } => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / Math.max(1, rect.width);
    const scaleY = canvas.height / Math.max(1, rect.height);
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY,
    };
  };

  const strokeWhiteboardSegment = (
    from: { x: number; y: number },
    to: { x: number; y: number }
  ) => {
    for (const target of [wbCanvasRef.current, wbStreamCanvasRef.current]) {
      const ctx = target?.getContext('2d');
      if (!ctx) continue;
      ctx.strokeStyle = wbColor;
      ctx.lineWidth = wbBrushSize;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();
    }
  };

  const handleWhiteboardPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const canvas = wbCanvasRef.current;
    if (!canvas) return;
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch {}
    const streamCtx = wbStreamCanvasRef.current?.getContext('2d');
    if (streamCtx && wbStreamCanvasRef.current) {
      wbHistoryRef.current.push(
        streamCtx.getImageData(0, 0, wbStreamCanvasRef.current.width, wbStreamCanvasRef.current.height)
      );
      if (wbHistoryRef.current.length > 25) {
        wbHistoryRef.current.shift();
      }
    }
    const pt = getWhiteboardCoords(canvas, e.clientX, e.clientY);
    wbDrawingRef.current = true;
    wbLastPointRef.current = pt;
    strokeWhiteboardSegment(pt, { x: pt.x + 0.1, y: pt.y + 0.1 });
  };

  const handleWhiteboardPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!wbDrawingRef.current || !wbCanvasRef.current || !wbLastPointRef.current) return;
    e.preventDefault();
    const pt = getWhiteboardCoords(wbCanvasRef.current, e.clientX, e.clientY);
    strokeWhiteboardSegment(wbLastPointRef.current, pt);
    wbLastPointRef.current = pt;
  };

  const handleWhiteboardPointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!wbDrawingRef.current) return;
    e.preventDefault();
    wbDrawingRef.current = false;
    wbLastPointRef.current = null;
    try {
      wbCanvasRef.current?.releasePointerCapture(e.pointerId);
    } catch {}
  };

  const handleWhiteboardUndo = () => {
    const prev = wbHistoryRef.current.pop();
    if (!prev) return;
    const streamCtx = wbStreamCanvasRef.current?.getContext('2d');
    const viewCtx = wbCanvasRef.current?.getContext('2d');
    if (streamCtx) streamCtx.putImageData(prev, 0, 0);
    if (viewCtx) viewCtx.putImageData(prev, 0, 0);
  };

  const handleWhiteboardClear = () => {
    const streamCanvas = wbStreamCanvasRef.current;
    const viewCanvas = wbCanvasRef.current;
    if (streamCanvas) {
      const sctx = streamCanvas.getContext('2d');
      if (sctx) {
        wbHistoryRef.current.push(
          sctx.getImageData(0, 0, streamCanvas.width, streamCanvas.height)
        );
        sctx.fillStyle = '#0f172a';
        sctx.fillRect(0, 0, streamCanvas.width, streamCanvas.height);
      }
    }
    if (viewCanvas) {
      const vctx = viewCanvas.getContext('2d');
      if (vctx) {
        vctx.fillStyle = '#0f172a';
        vctx.fillRect(0, 0, viewCanvas.width, viewCanvas.height);
      }
    }
  };

  const toggleSharedSystemAudio = async () => {
    if (!hasCapturedSystemAudio) return;
    const nextMuted = !isSystemAudioMuted;
    setIsSystemAudioMuted(nextMuted);
    const activeSfu = dailyManagerRef.current || livekitManagerRef.current;
    if (activeSfu) {
      await activeSfu.setScreenShareAudioMuted(nextMuted);
    } else if (screenSystemAudioTrackRef.current) {
      screenSystemAudioTrackRef.current.enabled = !nextMuted;
    }
  };

  const stopScreenShare = async () => {
    if (isStoppingScreenShareRef.current) return;
    isStoppingScreenShareRef.current = true;
    try {
      cleanupCustomShareResources();
      const activeSfu = dailyManagerRef.current || livekitManagerRef.current;
      if (activeSfu) {
        await activeSfu.setScreenShareEnabled(false).catch(() => {});
      }
      if (screenStreamRef.current) {
        stopMediaStream(screenStreamRef.current);
        screenStreamRef.current = null;
      }
      screenSystemAudioTrackRef.current = null;
      setScreenStream(null);
      setActiveShareMethod(null);
      setHasCapturedSystemAudio(false);
      setIsSystemAudioMuted(false);
      setIsScreenSharing(false);

      // Restore caller's pre-share mic mute state
      if (preShareMicMutedRef.current !== null) {
        await setMicrophoneMuted(preShareMicMutedRef.current).catch(() => {});
        preShareMicMutedRef.current = null;
      }

      realtimeWsClient.send({
        type: 'call_signal',
        callId: call.id,
        ...(partnerUid ? { targetUid: partnerUid } : {}),
        kind: 'screen_share',
        payload: { active: false },
      });
      if (partnerUid) {
        realtimeWsClient.send({
          type: 'call_media',
          callId: call.id,
          targetUid: partnerUid,
          kind: 'screen_stop',
        });
      }

      if (!call.id.startsWith('ws_call_')) {
        try {
          await updateDoc(doc(db, 'calls', call.id), {
            isScreenSharing: false,
            screenSharingUid: null,
            updatedAt: serverTimestamp(),
          });
        } catch {}
      }

      if (webrtcManagerRef.current) {
        await webrtcManagerRef.current.setScreenShareAudioTrack(null);
        let restoreTrack: MediaStreamTrack | null = null;
        if (isVideoEnabled) {
          const liveRawCam =
            rawCameraTrackRef.current && rawCameraTrackRef.current.readyState === 'live'
              ? rawCameraTrackRef.current
              : null;
          restoreTrack =
            videoFilterProcessorRef.current?.getProcessedTrack() ||
            liveRawCam ||
            localStreamRef.current?.getVideoTracks().find(t => t.readyState === 'live') ||
            null;
          if (!restoreTrack) {
            try {
              const restoredCam = await getCallMediaStream({ withVideo: true, facingMode });
              restoredCam.getAudioTracks().forEach(t => t.stop());
              const camTrack = restoredCam.getVideoTracks()[0] || null;
              if (camTrack) {
                rawCameraTrackRef.current = camTrack;
                const audioTracks = localStreamRef.current?.getAudioTracks() || [];
                const merged = new MediaStream([...audioTracks, camTrack]);
                localStreamRef.current = merged;
                setLocalStream(merged);
                setLocalCameraStatus('live');
                restoreTrack = camTrack;
              }
            } catch {
              // ignore camera restore error
            }
          }
        }
        await webrtcManagerRef.current.replaceVideoTrack(restoreTrack);
      } else if ((dailyManagerRef.current || livekitManagerRef.current) && isVideoEnabled && wasCameraActiveBeforeRearShareRef.current) {
        await (dailyManagerRef.current || livekitManagerRef.current)?.setVideoEnabled(true, facingMode).catch(() => {});
      }
      wasCameraActiveBeforeRearShareRef.current = false;
      if (isStageFullscreen) {
        setIsStageFullscreen(false);
        if (document.fullscreenElement) {
          await document.exitFullscreen?.().catch(() => {});
        }
      }
      setHideStageChrome(false);
    } finally {
      isStoppingScreenShareRef.current = false;
    }
  };

  const toggleSpeaker = () => {
    const nextSpeaker = !isSpeakerOn;
    setIsSpeakerOn(nextSpeaker);
    isSpeakerOnRef.current = nextSpeaker;

    const activeSfu = dailyManagerRef.current || livekitManagerRef.current;
    if (activeSfu) {
      activeSfu.setSpeakerMuted(!nextSpeaker);
    }
    relayAudioPlayerRef.current?.setMuted(!nextSpeaker);
    remoteAudioElsRef.current.forEach(el => {
      el.muted = !nextSpeaker;
    });
    if (nextSpeaker) {
      ensureAudioPlayback();
    }
  };

  const ensureAudioPlayback = () => {
    const activeSfu = dailyManagerRef.current || livekitManagerRef.current;
    if (activeSfu) {
      activeSfu.startAudioPlayback().catch(() => {});
    }
    if (!relayAudioPlayerRef.current) {
      relayAudioPlayerRef.current = new PcmAudioPlayer(blocked => {
        setAudioPlaybackBlocked(blocked);
      });
      relayAudioPlayerRef.current.setMuted(!isSpeakerOnRef.current);
    }
    relayAudioPlayerRef.current.unlock().catch(() => {});
    if (!relayAudioStreamerRef.current) {
      relayAudioStreamerRef.current = new PcmAudioStreamer(blocked => {
        if (blocked) setAudioPlaybackBlocked(true);
      });
      relayAudioStreamerRef.current.setMuted(isMutedRef.current);
    }
    relayAudioStreamerRef.current.unlock();
    remoteAudioElsRef.current.forEach(el => {
      if (el.paused) {
        el.play()
          .then(() => setAudioPlaybackBlocked(false))
          .catch(() => {});
      }
    });
  };

  const handleEndCall = async () => {
    stopRingingTone();
    playEndCallTone();
    setTransportPhase('ended');
    try {
      const partnerUidVal = isCaller ? call.recipientUid : call.callerUid;
      await endCall(call.id, partnerUidVal);
      const partnerNameVal = isCaller ? call.recipientName : call.callerName;
      const partnerAvatarVal = isCaller ? call.recipientAvatar : call.callerAvatar;
      const finalStatus =
        callStatus === 'accepted' ? 'completed' : callStatus === 'declined' ? 'declined' : 'missed';

      await logCallHistoryMessage(
        {
          uid: currentUser.uid,
          displayName: currentUser.displayName || currentUser.name || 'User',
          photoURL: currentUser.photoURL || currentUser.avatar || '',
        },
        { uid: partnerUidVal, displayName: partnerNameVal, photoURL: partnerAvatarVal },
        callType,
        finalStatus,
        duration
      );
    } catch (e) {
      console.warn('End call history logging notice:', e);
    }
    handleCleanupAndClose();
  };

  const handleCleanupAndClose = () => {
    if (isClosedRef.current) return;
    isClosedRef.current = true;
    clearActiveCallLock(call.id);
    stopRingingTone();
    stopWsMediaRelay(true);
    cleanupCustomShareResources();

    if (meterCleanupRef.current) {
      meterCleanupRef.current.stop();
      meterCleanupRef.current = null;
    }
    if (videoFilterProcessorRef.current) {
      videoFilterProcessorRef.current.destroy();
      videoFilterProcessorRef.current = null;
    }
    if (dailyManagerRef.current) {
      dailyManagerRef.current.destroy();
      dailyManagerRef.current = null;
    }
    if (livekitManagerRef.current) {
      livekitManagerRef.current.destroy();
      livekitManagerRef.current = null;
    }
    if (webrtcManagerRef.current) {
      webrtcManagerRef.current.destroy();
      webrtcManagerRef.current = null;
    }
    if (screenStreamRef.current) {
      stopMediaStream(screenStreamRef.current);
      screenStreamRef.current = null;
    }
    if (localStreamRef.current) {
      stopMediaStream(localStreamRef.current);
      localStreamRef.current = null;
    }
    if (remoteCameraStream) {
      stopMediaStream(remoteCameraStream);
      setRemoteCameraStream(null);
    }
    if (remoteScreenStream) {
      stopMediaStream(remoteScreenStream);
      setRemoteScreenStream(null);
    }
    onClose();
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const isRinging = callStatus === 'incoming';
  const isConnected = callStatus === 'accepted';
  const hasRemoteCamera = Boolean(
    remoteCameraStream?.getVideoTracks().some(t => t.readyState === 'live' && t.enabled) ||
      remoteRelayCameraUrl
  );
  const isRemoteCameraWaitingFrames = Boolean(
    hasRemoteCamera &&
      !remoteRelayCameraUrl &&
      !remoteVideoReady &&
      remoteCameraStream?.getVideoTracks().every(t => t.muted)
  );
  const hasRemoteScreen = Boolean(
    remoteScreenStream?.getVideoTracks().some(t => t.readyState === 'live') ||
      (remoteScreenSharing && remoteRelayScreenUrl)
  );
  const hasLocalVideo = Boolean(
    isVideoEnabled && localStream?.getVideoTracks().some(t => t.readyState === 'live')
  );
  const actualCameraIndicator = useMemo(() => {
    if (localCameraStatus === 'error') {
      return { label: 'Cam Blocked', tone: 'rose' as const };
    }
    if (!isVideoEnabled) {
      return { label: 'Cam Off', tone: 'slate' as const };
    }
    if (hasLocalVideo) {
      return { label: 'Cam Live', tone: 'emerald' as const };
    }
    return { label: 'Cam Starting', tone: 'amber' as const };
  }, [localCameraStatus, isVideoEnabled, hasLocalVideo]);
  const isShowingScreenStage = isScreenSharing || hasRemoteScreen || remoteScreenSharing;
  const isShowingVideoStage =
    !isShowingScreenStage && (callType === 'video' || isVideoEnabled || hasRemoteCamera);
  const activeRemoteScreenStream =
    activeTransport === 'daily' || activeTransport === 'livekit'
      ? remoteScreenStream
      : remoteScreenStream || (remoteScreenSharing ? remoteCameraStream : null);
  const showRemoteRelayCamera = Boolean(
    remoteRelayCameraUrl &&
      activeTransport !== 'daily' &&
      activeTransport !== 'livekit' &&
      (!remoteCameraVideoOnlyStream || !remoteVideoReady || isRelayFallbackActive)
  );
  const showRemoteRelayScreen = Boolean(
    remoteRelayScreenUrl &&
      activeTransport !== 'daily' &&
      activeTransport !== 'livekit' &&
      (!activeRemoteScreenVideoOnlyStream || isRelayFallbackActive)
  );

  const remoteWebRtcAudioTracks = useMemo(() => {
    if (activeTransport === 'daily' || activeTransport === 'livekit') return [];
    const seen = new Set<string>();
    const tracks: MediaStreamTrack[] = [];
    for (const stream of [remoteCameraStream, remoteScreenStream]) {
      if (!stream) continue;
      for (const track of stream.getAudioTracks()) {
        if (track.readyState === 'live' && !seen.has(track.id)) {
          seen.add(track.id);
          tracks.push(track);
        }
      }
    }
    return tracks;
  }, [activeTransport, remoteCameraStream, remoteScreenStream]);

  const hasRemoteAudioActive = useMemo(() => {
    if (activeTransport === 'daily' || activeTransport === 'livekit') return livekitRemoteAudioReceiving;
    if (isRelayFallbackActive) return relayRemoteAudioReceived;
    return remoteWebRtcAudioTracks.some(t => t.readyState === 'live' && !t.muted);
  }, [
    activeTransport,
    livekitRemoteAudioReceiving,
    isRelayFallbackActive,
    relayRemoteAudioReceived,
    remoteWebRtcAudioTracks,
  ]);

  const isLocalMicUnavailable = localMicState === 'denied' || localMicState === 'unavailable';
  const isRemoteAudioUnavailable = Boolean(
    isConnected && isTransportConnected && remoteAudioCheckElapsed && !hasRemoteAudioActive
  );
  const isRemoteVideoUnavailable = Boolean(
    isConnected &&
      isTransportConnected &&
      remoteAudioCheckElapsed &&
      callType === 'video' &&
      !hasRemoteCamera
  );
  const isMediaHealthy = Boolean(
    isTransportConnected && !isLocalMicUnavailable && hasRemoteAudioActive && !audioPlaybackBlocked
  );

  const filterCssPreview = useMemo(
    () => buildCssFilterString(filterPreset, filterControls),
    [filterPreset, filterControls]
  );

  // Only apply CSS fallback on self-view when canvas processor output track isn't active
  const selfVideoStyle =
    isFilterActive(filterPreset, filterControls) && !videoFilterProcessorRef.current?.getProcessedTrack()
      ? { filter: filterCssPreview }
      : undefined;

  const statusDisplayLabel = useMemo(() => {
    if (callStatus === 'ended' || transportPhase === 'ended') return 'Call ended';
    if (callStatus === 'declined') return 'Declined';
    if (transportPhase === 'failed') return 'Connection failed';
    if (transportPhase === 'reconnecting') return 'Reconnecting...';
    if (isConnected && isTransportConnected) return `Connected · ${formatTime(duration)}`;
    if (isConnected) return 'Connecting...';
    if (isRinging) return isCaller ? 'Ringing...' : 'Incoming call...';
    return 'Calling...';
  }, [callStatus, transportPhase, isConnected, isTransportConnected, duration, isRinging, isCaller]);

  // Persistent per-track <audio> elements mounted across minimized & full-screen states
  // so WebRTC remote microphone + remote screen system audio both play simultaneously.
  const persistentMediaCaptureNodes = (
    <>
      {remoteWebRtcAudioTracks.map(track => (
        <RemoteAudioTrackPlayer
          key={track.id}
          track={track}
          muted={!isSpeakerOn}
          onPlaybackBlocked={() => setAudioPlaybackBlocked(true)}
          onPlaybackSuccess={() => setAudioPlaybackBlocked(false)}
          registerAudioEl={(id, el) => {
            if (el) remoteAudioElsRef.current.set(id, el);
            else remoteAudioElsRef.current.delete(id);
          }}
        />
      ))}
      <canvas
        ref={mountedWbCanvasRef}
        width={1280}
        height={720}
        aria-hidden="true"
        className="fixed top-0 left-0 w-[2px] h-[2px] opacity-[0.01] pointer-events-none"
      />
      <canvas
        ref={mountedPresenterCanvasRef}
        width={1280}
        height={720}
        aria-hidden="true"
        className="fixed top-0 left-0 w-[2px] h-[2px] opacity-[0.01] pointer-events-none"
      />
      <video
        ref={mountedPresenterVideoRef}
        muted
        loop
        playsInline
        aria-hidden="true"
        className="fixed top-0 left-0 w-[2px] h-[2px] opacity-[0.01] pointer-events-none"
      />
      <input
        ref={mediaFileInputRef}
        type="file"
        accept="image/*,video/*,.heic,.heif,.mp4,.mov,.webm"
        className="sr-only"
        onChange={handleMediaFileSelected}
      />
    </>
  );

  // Minimized Floating Call Dock (preserves media & single persistent audio sink)
  if (isMinimized) {
    return (
      <>
        {persistentMediaCaptureNodes}
        <div
          onClick={ensureAudioPlayback}
          onTouchStart={ensureAudioPlayback}
          className="fixed top-3 left-1/2 -translate-x-1/2 z-3000 w-[95%] max-w-lg pointer-events-auto animate-in slide-in-from-top-3 duration-300 select-none font-sans"
        >
          <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 sm:px-4 sm:py-3 bg-[#1F2C34]/95 hover:bg-[#1F2C34] border border-emerald-500/35 rounded-2xl shadow-2xl shadow-black/80 backdrop-blur-xl text-white transition-all">
            <div
              onClick={() => setIsMinimized(false)}
              className="flex items-center gap-3 min-w-0 flex-1 cursor-pointer group"
              title="Tap to maximize call"
            >
              <div className="relative shrink-0">
                <Avatar src={partnerAvatar} name={partnerName} size="sm" isSpeaking={audioLevel > 15} />
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#1F2C34]" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs sm:text-sm font-bold text-white truncate group-hover:text-emerald-400 transition-colors">
                    {partnerName}
                  </span>
                  <span className="text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    {isScreenSharing ? 'Sharing' : callType === 'video' ? 'Video' : 'Voice'}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[11px] font-semibold text-emerald-400">
                  <span>{statusDisplayLabel}</span>
                  {isConnected && (
                    <div className="flex items-center gap-0.5 h-3">
                      {[0.5, 0.9, 1.0, 0.6, 0.4].map((mult, i) => (
                        <span
                          key={i}
                          className="w-0.5 bg-emerald-400 rounded-full transition-all duration-75"
                          style={{ height: `${Math.max(3, Math.min(12, audioLevel * mult * 0.4))}px` }}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0" onClick={e => e.stopPropagation()}>
              <button
                type="button"
                onClick={toggleMute}
                className={`p-2 rounded-xl transition-colors cursor-pointer ${
                  isMuted ? 'bg-rose-500 text-white' : 'bg-white/10 hover:bg-white/20 text-white'
                }`}
                title={isMuted ? 'Unmute Mic' : 'Mute Mic'}
              >
                {isMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={toggleSpeaker}
                className={`p-2 rounded-xl transition-colors cursor-pointer ${
                  !isSpeakerOn ? 'bg-rose-500 text-white' : 'bg-white/10 hover:bg-white/20 text-white'
                }`}
                title={isSpeakerOn ? 'Speaker On' : 'Speaker Off'}
              >
                {isSpeakerOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={() => setIsMinimized(false)}
                className="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white transition-colors cursor-pointer shadow-md shadow-emerald-600/30"
                title="Maximize Call"
              >
                <Maximize2 className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleEndCall}
                className="p-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white transition-colors cursor-pointer shadow-md shadow-rose-600/30"
                title="End Call"
              >
                <PhoneOff className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      {persistentMediaCaptureNodes}
      <div
        onClick={ensureAudioPlayback}
        onPointerDown={ensureAudioPlayback}
        onTouchStart={ensureAudioPlayback}
        className="fixed inset-0 z-3000 flex flex-col justify-between bg-[#0B141A] text-white select-none overflow-hidden animate-in fade-in duration-300 font-sans"
      >
        {/* Mobile Autoplay Unlock Pill */}
        {audioPlaybackBlocked && isConnected && (
          <button
            type="button"
            onClick={e => {
              e.stopPropagation();
              ensureAudioPlayback();
            }}
            className="absolute top-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-amber-500 text-slate-950 font-bold text-xs shadow-xl flex items-center gap-2 cursor-pointer animate-bounce"
          >
            <Volume2 className="w-4 h-4" />
            <span>Tap to enable {partnerName}&apos;s audio</span>
          </button>
        )}

        {/* Embedded Preview Iframe Notice for Full Mic / Camera / Screen Sharing */}
        {screenCaps.isEmbeddedIframe && !dismissedIframeBanner && !permissionError && (
          <div className="absolute top-16 left-1/2 -translate-x-1/2 z-40 w-[92%] max-w-lg px-3.5 py-2.5 rounded-2xl bg-indigo-950/95 border border-indigo-400/35 text-xs text-indigo-100 shadow-2xl flex items-center justify-between gap-3 backdrop-blur-md">
            <span className="leading-snug">
              Preview frame may restrict mic, camera &amp; screen capture.
            </span>
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={typeof window !== 'undefined' ? window.location.href : '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-bold text-[11px] whitespace-nowrap"
              >
                Open in Browser Tab
              </a>
              <button
                type="button"
                onClick={() => setDismissedIframeBanner(true)}
                aria-label="Dismiss preview notice"
                className="text-indigo-300 hover:text-white font-bold px-1 cursor-pointer"
              >
                ×
              </button>
            </div>
          </div>
        )}

        {/* Non-blocking Notice Toast */}
        {callNotice && (
          <div className="absolute top-16 left-1/2 -translate-x-1/2 z-50 w-11/12 max-w-md px-4 py-2.5 rounded-2xl bg-slate-900/95 border border-white/15 text-xs text-white shadow-2xl flex items-center justify-between gap-3">
            <span>{callNotice}</span>
            <button
              type="button"
              onClick={() => setCallNotice(null)}
              className="text-slate-400 hover:text-white font-bold cursor-pointer"
            >
              ×
            </button>
          </div>
        )}

        {/* Permission / Device Error Banner */}
        {(permissionError || localMicError) && (
          <div className="absolute top-16 left-1/2 -translate-x-1/2 z-50 w-11/12 max-w-md p-4 rounded-2xl bg-rose-600/95 text-white backdrop-blur-md shadow-2xl flex flex-col gap-3 animate-in slide-in-from-top-4 duration-300">
            <div className="flex items-start gap-3 min-w-0">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <div className="min-w-0">
                <p className="text-sm font-bold">
                  {failureCategory === 'device_availability'
                    ? 'Microphone / Camera Unavailable'
                    : 'Camera / Microphone Permission'}
                </p>
                <p className="text-xs leading-relaxed opacity-90 mt-1">
                  {permissionError || localMicError}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 border-t border-white/20 pt-3">
              <button
                type="button"
                onClick={() => {
                  const activeSfu = dailyManagerRef.current || livekitManagerRef.current;
                  if (activeSfu) {
                    activeSfu.setAudioEnabled(!isMuted).catch(() => {});
                    if (isVideoEnabled)
                      activeSfu.setVideoEnabled(true, facingMode).catch(() => {});
                    setPermissionError(null);
                    setLocalMicError(null);
                  } else {
                    setupLocalMedia(isVideoEnabled, facingMode, true);
                  }
                }}
                className="px-3.5 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Retry</span>
              </button>
            </div>
          </div>
        )}

        {/* Stage 1: Screen / Interactive Whiteboard / Media / Rear Camera Share Canvas */}
        {isShowingScreenStage ? (
          <div
            ref={stageContainerRef}
            onClick={() => {
              if (isStageFullscreen && activeShareMethod !== 'whiteboard') {
                setHideStageChrome(prev => !prev);
              }
            }}
            className={`${
              isStageFullscreen ? 'fixed inset-0 z-50' : 'absolute inset-0'
            } w-full h-full bg-black overflow-hidden flex items-center justify-center`}
          >
            {isScreenSharing && activeShareMethod === 'whiteboard' ? (
              <div
                className={`relative w-full h-full flex items-center justify-center bg-[#0B141A] ${
                  isStageFullscreen ? 'p-1 sm:p-4' : 'p-2 sm:p-8 pt-20 pb-24'
                }`}
              >
                <canvas
                  ref={el => {
                    wbCanvasRef.current = el;
                    if (el && wbStreamCanvasRef.current) {
                      const ctx = el.getContext('2d');
                      if (ctx) {
                        ctx.drawImage(wbStreamCanvasRef.current, 0, 0);
                      }
                    }
                  }}
                  width={1280}
                  height={720}
                  onPointerDown={handleWhiteboardPointerDown}
                  onPointerMove={handleWhiteboardPointerMove}
                  onPointerUp={handleWhiteboardPointerUp}
                  onPointerCancel={handleWhiteboardPointerUp}
                  className="max-w-full max-h-full aspect-video rounded-2xl border border-white/15 shadow-2xl touch-none cursor-crosshair bg-[#0f172a]"
                />
                {/* Whiteboard Drawing Toolbar */}
                <div
                  className={`absolute ${
                    isStageFullscreen ? 'bottom-4' : 'bottom-24'
                  } left-1/2 -translate-x-1/2 z-40 flex flex-wrap items-center justify-center gap-2 px-3.5 py-2 rounded-2xl bg-slate-900/95 border border-white/15 shadow-2xl backdrop-blur-md`}
                >
                  {['#22c55e', '#38bdf8', '#facc15', '#fb7185', '#ffffff'].map(col => (
                    <button
                      key={col}
                      type="button"
                      onClick={() => setWbColor(col)}
                      aria-label={`Pen color ${col}`}
                      className={`w-6 h-6 rounded-full border-2 transition-transform cursor-pointer ${
                        wbColor === col ? 'border-white scale-110' : 'border-white/25'
                      }`}
                      style={{ backgroundColor: col }}
                    />
                  ))}
                  <div className="w-px h-5 bg-white/15 mx-0.5" />
                  {[4, 8, 14].map(size => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setWbBrushSize(size)}
                      className={`px-2 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                        wbBrushSize === size
                          ? 'bg-indigo-600 text-white'
                          : 'bg-white/10 text-slate-300 hover:bg-white/20'
                      }`}
                    >
                      {size === 4 ? 'Thin' : size === 8 ? 'Med' : 'Bold'}
                    </button>
                  ))}
                  <div className="w-px h-5 bg-white/15 mx-0.5" />
                  <button
                    type="button"
                    onClick={handleWhiteboardUndo}
                    className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                    title="Undo Stroke"
                  >
                    <Undo2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleWhiteboardClear}
                    className="p-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/35 text-rose-300 cursor-pointer"
                    title="Clear Board"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : !isScreenSharing && showRemoteRelayScreen ? (
              <img
                src={remoteRelayScreenUrl!}
                alt={`${partnerName}'s shared screen`}
                className={`w-full h-full bg-slate-950 ${
                  screenFitMode === 'cover' ? 'object-cover' : 'object-contain'
                }`}
              />
            ) : (
              <video
                ref={el => {
                  screenVideoRef.current = el;
                  if (el) {
                    if (!isScreenSharing && dailyManagerRef.current && activeTransport === 'daily') {
                      dailyManagerRef.current.attachRemoteScreen(remoteScreenStream ? el : null);
                    } else if (!isScreenSharing && livekitManagerRef.current && activeTransport === 'livekit') {
                      livekitManagerRef.current.attachRemoteScreen(remoteScreenStream ? el : null);
                    } else {
                      const targetStream = isScreenSharing
                        ? screenStream
                        : activeRemoteScreenVideoOnlyStream;
                      if (targetStream) {
                        if (el.srcObject !== targetStream) {
                          el.srcObject = targetStream;
                          el.play().catch(() => {});
                        }
                      } else {
                        el.srcObject = null;
                      }
                    }
                  }
                }}
                onLoadedMetadata={e => e.currentTarget.play().catch(() => {})}
                autoPlay
                playsInline
                muted
                className={`w-full h-full bg-slate-950 ${
                  screenFitMode === 'cover' ? 'object-cover' : 'object-contain'
                }`}
              />
            )}

            {!isScreenSharing && !showRemoteRelayScreen && !activeRemoteScreenStream?.getVideoTracks().length && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/90 pointer-events-none">
                <MonitorUp className="w-10 h-10 text-indigo-400 animate-pulse mb-3" />
                <p className="text-sm font-semibold text-white">
                  Receiving {partnerName}&apos;s screen...
                </p>
              </div>
            )}

            {/* Screen Share Controls & Fullscreen Bar */}
            {!hideStageChrome && (
              <div
                onClick={e => e.stopPropagation()}
                className={`absolute ${
                  isStageFullscreen ? 'top-4 left-4 max-w-[calc(100%-2rem)]' : 'top-20 left-4 max-w-[calc(100%-9.5rem)]'
                } z-40 flex flex-wrap items-center gap-2`}
              >
                <div className="px-3.5 py-1.5 rounded-full bg-indigo-600/90 text-white text-xs font-bold shadow-lg flex items-center gap-2 backdrop-blur-md">
                  {activeShareMethod === 'whiteboard' && isScreenSharing ? (
                    <PenTool className="w-4 h-4 shrink-0" />
                  ) : activeShareMethod === 'media_presenter' && isScreenSharing ? (
                    <ImageIcon className="w-4 h-4 shrink-0" />
                  ) : activeShareMethod === 'rear_camera' && isScreenSharing ? (
                    <Camera className="w-4 h-4 shrink-0" />
                  ) : (
                    <MonitorUp className="w-4 h-4 shrink-0" />
                  )}
                  <span>
                    {!isScreenSharing
                      ? `${partnerName}'s Screen`
                      : activeShareMethod === 'whiteboard'
                      ? 'Sharing Live Whiteboard'
                      : activeShareMethod === 'media_presenter'
                      ? `Sharing ${presenterFileName ? presenterFileName.slice(0, 18) : 'Media'}`
                      : activeShareMethod === 'rear_camera'
                      ? 'Sharing Back Camera'
                      : 'Sharing Your Screen'}
                  </span>
                </div>

                {activeShareMethod !== 'whiteboard' && (
                  <button
                    type="button"
                    onClick={() => setScreenFitMode(prev => (prev === 'contain' ? 'cover' : 'contain'))}
                    className="px-3 py-1.5 rounded-full bg-slate-800/90 hover:bg-slate-700 text-white text-xs font-bold border border-white/15 shadow-lg cursor-pointer"
                    title="Switch Fit or Fill screen"
                  >
                    {screenFitMode === 'contain' ? 'Fill Screen' : 'Fit View'}
                  </button>
                )}

                <button
                  type="button"
                  onClick={toggleStageFullscreen}
                  className="px-3 py-1.5 rounded-full bg-slate-800/90 hover:bg-slate-700 text-white text-xs font-bold flex items-center gap-1.5 border border-white/15 shadow-lg cursor-pointer"
                  title={isStageFullscreen ? 'Exit Fullscreen' : 'View Fullscreen'}
                >
                  {isStageFullscreen ? (
                    <Minimize2 className="w-3.5 h-3.5" />
                  ) : (
                    <Maximize2 className="w-3.5 h-3.5" />
                  )}
                  <span>{isStageFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}</span>
                </button>

                {isScreenSharing && (
                  <>
                    <button
                      type="button"
                      onClick={toggleMute}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 backdrop-blur-md shadow-lg cursor-pointer transition-colors ${
                        isMuted
                          ? 'bg-slate-800/90 text-slate-300 border border-white/15'
                          : 'bg-emerald-600/90 text-white'
                      }`}
                    >
                      {isMuted ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                      <span>{isMuted ? 'Mic Muted' : 'Mic Live'}</span>
                    </button>

                    {activeShareMethod === 'media_presenter' && (
                      <>
                        <button
                          type="button"
                          onClick={rotatePresenterMedia}
                          className="px-3 py-1.5 rounded-full bg-slate-800/90 hover:bg-slate-700 text-white text-xs font-bold flex items-center gap-1.5 border border-white/15 shadow-lg cursor-pointer"
                        >
                          <RotateCw className="w-3.5 h-3.5" />
                          <span>Rotate</span>
                        </button>

                        {presenterKind === 'video' && (
                          <button
                            type="button"
                            onClick={togglePresenterPlayback}
                            className="px-3 py-1.5 rounded-full bg-slate-800/90 hover:bg-slate-700 text-white text-xs font-bold flex items-center gap-1.5 border border-white/15 shadow-lg cursor-pointer"
                          >
                            {presenterPlaying ? (
                              <Pause className="w-3.5 h-3.5" />
                            ) : (
                              <Play className="w-3.5 h-3.5" />
                            )}
                            <span>{presenterPlaying ? 'Pause' : 'Play'}</span>
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => mediaFileInputRef.current?.click()}
                          className="px-3 py-1.5 rounded-full bg-slate-800/90 hover:bg-slate-700 text-white text-xs font-bold border border-white/15 shadow-lg cursor-pointer"
                        >
                          Change File
                        </button>
                      </>
                    )}

                    {activeShareMethod === 'native_display' &&
                      (activeShareMode === 'screen_system_audio' ||
                        activeShareMode === 'screen_system_and_mic') && (
                        <button
                          type="button"
                          onClick={toggleSharedSystemAudio}
                          disabled={!hasCapturedSystemAudio}
                          className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 backdrop-blur-md shadow-lg transition-colors ${
                            !hasCapturedSystemAudio
                              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 cursor-default'
                              : isSystemAudioMuted
                              ? 'bg-rose-600/90 text-white cursor-pointer'
                              : 'bg-sky-600/90 text-white cursor-pointer'
                          }`}
                        >
                          <Headphones className="w-3.5 h-3.5" />
                          <span>
                            {!hasCapturedSystemAudio
                              ? 'No System Audio'
                              : isSystemAudioMuted
                              ? 'System Audio Muted'
                              : 'System Audio Live'}
                          </span>
                        </button>
                      )}

                    <button
                      type="button"
                      onClick={stopScreenShare}
                      className="px-3 py-1.5 rounded-full bg-rose-600 hover:bg-rose-500 text-white text-xs font-extrabold shadow-lg transition-colors cursor-pointer"
                    >
                      Stop Sharing
                    </button>
                  </>
                )}
              </div>
            )}

            {/* Floating Partner / Local Mirror Camera Tile (hidden in Fullscreen focus mode) */}
            {!isStageFullscreen && (
              <div className="absolute top-20 right-4 sm:right-6 w-28 sm:w-36 aspect-3/4 rounded-2xl overflow-hidden border-2 border-white/25 shadow-2xl bg-slate-900/90 z-30">
                {hasRemoteCamera ? (
                  showRemoteRelayCamera ? (
                    <img
                      src={remoteRelayCameraUrl!}
                      alt={`${partnerName} camera`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <video
                      ref={el => {
                        remoteVideoRef.current = el;
                        if (el) {
                          if (dailyManagerRef.current && activeTransport === 'daily') {
                            dailyManagerRef.current.attachRemoteCamera(el);
                          } else if (livekitManagerRef.current && activeTransport === 'livekit') {
                            livekitManagerRef.current.attachRemoteCamera(el);
                          } else if (remoteCameraVideoOnlyStream && el.srcObject !== remoteCameraVideoOnlyStream) {
                            el.srcObject = remoteCameraVideoOnlyStream;
                            el.play().catch(() => {});
                          }
                        }
                      }}
                      onLoadedMetadata={e => e.currentTarget.play().catch(() => {})}
                      onLoadedData={() => setRemoteVideoReady(true)}
                      onPlaying={() => setRemoteVideoReady(true)}
                      autoPlay
                      playsInline
                      muted
                      className="w-full h-full object-cover"
                    />
                  )
                ) : hasLocalVideo && !isScreenSharing ? (
                  <video
                    ref={el => {
                      localVideoRef.current = el;
                      if (el && localStream && el.srcObject !== localStream) {
                        el.srcObject = localStream;
                        el.play().catch(() => {});
                      }
                    }}
                    onLoadedMetadata={e => e.currentTarget.play().catch(() => {})}
                    autoPlay
                    playsInline
                    muted
                    style={selfVideoStyle}
                    className={`w-full h-full object-cover ${facingMode === 'user' ? 'scale-x-[-1]' : ''}`}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-2 text-center">
                    <Avatar src={partnerAvatar} name={partnerName} size="sm" />
                    <span className="text-[10px] font-bold text-white mt-1 truncate max-w-full">
                      {partnerName.split(' ')[0]}
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        ) : isShowingVideoStage ? (
          /* Stage 2: Video Call View */
          <div className="absolute inset-0 w-full h-full bg-black overflow-hidden">
            {!isSwapped && showRemoteRelayCamera ? (
              <img
                src={remoteRelayCameraUrl!}
                alt={`${partnerName} camera`}
                className="w-full h-full object-cover"
              />
            ) : (
              <video
                ref={el => {
                  if (isSwapped) {
                    localVideoRef.current = el;
                    if (el && localStream && el.srcObject !== localStream) {
                      el.srcObject = localStream;
                      el.play().catch(() => {});
                    }
                  } else {
                    remoteVideoRef.current = el;
                    if (el) {
                      if (dailyManagerRef.current && activeTransport === 'daily') {
                        dailyManagerRef.current.attachRemoteCamera(remoteCameraStream ? el : null);
                      } else if (livekitManagerRef.current && activeTransport === 'livekit') {
                        livekitManagerRef.current.attachRemoteCamera(remoteCameraStream ? el : null);
                      } else if (remoteCameraVideoOnlyStream && el.srcObject !== remoteCameraVideoOnlyStream) {
                        el.srcObject = remoteCameraVideoOnlyStream;
                        el.play().catch(() => {});
                      }
                    }
                  }
                }}
                onLoadedMetadata={e => e.currentTarget.play().catch(() => {})}
                onLoadedData={() => {
                  if (!isSwapped) setRemoteVideoReady(true);
                }}
                onPlaying={() => {
                  if (!isSwapped) setRemoteVideoReady(true);
                }}
                autoPlay
                playsInline
                muted
                style={isSwapped ? selfVideoStyle : undefined}
                className={`w-full h-full object-cover ${
                  isSwapped && facingMode === 'user' ? 'scale-x-[-1]' : ''
                }`}
              />
            )}

            {!isSwapped && !showRemoteRelayCamera && isRemoteCameraWaitingFrames && (
              <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-20 px-3 py-1 rounded-full bg-black/65 border border-white/15 text-[11px] font-semibold text-emerald-300 backdrop-blur-md pointer-events-none">
                Receiving {partnerName.split(' ')[0]}&apos;s camera stream...
              </div>
            )}

            {/* Truthful overlay when remote or local main feed is unavailable/off */}
            {((!isSwapped && (!isConnected || !hasRemoteCamera)) ||
              (isSwapped && !hasLocalVideo)) && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-linear-to-b from-slate-900/75 via-black/65 to-slate-950/90 backdrop-blur-xs">
                <div className="relative mb-5">
                  <div
                    className="absolute inset-0 rounded-full bg-[#25D366]/20 transition-transform duration-1000"
                    style={{ transform: `scale(${1 + (audioLevel / 100) * 0.4})` }}
                  />
                  <Avatar
                    src={isSwapped ? currentUser.photoURL || currentUser.avatar : partnerAvatar}
                    name={isSwapped ? currentUser.displayName || 'You' : partnerName}
                    size="xl"
                    isSpeaking={audioLevel > 15}
                  />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-2">
                  {isSwapped ? 'Your Camera is Off' : partnerName}
                </h2>
                <p className="text-sm font-medium text-emerald-400 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  {isSwapped
                    ? 'Tap the camera button below to turn your video back on'
                    : isConnected && isTransportConnected
                    ? `${partnerName.split(' ')[0]}'s camera is off`
                    : isConnected
                    ? 'Connecting video...'
                    : isCaller
                    ? 'Ringing...'
                    : 'Incoming video call...'}
                </p>
              </div>
            )}

            {/* Picture-in-Picture Floating Window */}
            <div
              onClick={() => setIsSwapped(!isSwapped)}
              className="absolute top-20 right-4 sm:right-6 w-28 sm:w-36 aspect-3/4 rounded-2xl overflow-hidden border-2 border-white/25 shadow-2xl bg-slate-900 cursor-pointer z-30 group transition-all hover:scale-105 active:scale-95"
              title="Tap to swap views"
            >
              {isSwapped && showRemoteRelayCamera ? (
                <img
                  src={remoteRelayCameraUrl!}
                  alt={`${partnerName} camera`}
                  className="w-full h-full object-cover"
                />
              ) : (!isSwapped && hasLocalVideo) || (isSwapped && hasRemoteCamera) ? (
                <video
                  ref={el => {
                    if (isSwapped) {
                      remoteVideoRef.current = el;
                      if (el) {
                        if (dailyManagerRef.current && activeTransport === 'daily') {
                          dailyManagerRef.current.attachRemoteCamera(remoteCameraStream ? el : null);
                        } else if (livekitManagerRef.current && activeTransport === 'livekit') {
                          livekitManagerRef.current.attachRemoteCamera(remoteCameraStream ? el : null);
                        } else if (remoteCameraVideoOnlyStream && el.srcObject !== remoteCameraVideoOnlyStream) {
                          el.srcObject = remoteCameraVideoOnlyStream;
                          el.play().catch(() => {});
                        }
                      }
                    } else {
                      localVideoRef.current = el;
                      if (el && localStream && el.srcObject !== localStream) {
                        el.srcObject = localStream;
                        el.play().catch(() => {});
                      }
                    }
                  }}
                  onLoadedMetadata={e => e.currentTarget.play().catch(() => {})}
                  onLoadedData={() => {
                    if (isSwapped) setRemoteVideoReady(true);
                  }}
                  onPlaying={() => {
                    if (isSwapped) setRemoteVideoReady(true);
                  }}
                  autoPlay
                  playsInline
                  muted
                  style={!isSwapped ? selfVideoStyle : undefined}
                  className={`w-full h-full object-cover ${
                    !isSwapped && facingMode === 'user' ? 'scale-x-[-1]' : ''
                  }`}
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-2 text-center">
                  <Avatar
                    src={isSwapped ? partnerAvatar : currentUser.photoURL || currentUser.avatar}
                    name={isSwapped ? partnerName : currentUser.displayName || 'You'}
                    size="sm"
                  />
                  <span className="text-[10px] text-slate-400 mt-1 font-semibold">
                    {isSwapped ? 'Cam Off' : 'You (Off)'}
                  </span>
                </div>
              )}
              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent flex items-end justify-between p-2">
                <span className="text-[10px] font-bold text-white/90">
                  {isSwapped ? partnerName.split(' ')[0] : 'You'}
                </span>
                {isVideoEnabled && (
                  <button
                    type="button"
                    onClick={e => {
                      e.stopPropagation();
                      flipCamera();
                    }}
                    className="p-1.5 rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors cursor-pointer"
                    title="Switch Front / Back Camera"
                  >
                    <RotateCcw className="w-3 h-3" />
                  </button>
                )}
              </div>
              {isMuted && !isSwapped && (
                <div className="absolute top-1.5 left-1.5 p-1 rounded-full bg-rose-500/90 text-white">
                  <MicOff className="w-2.5 h-2.5" />
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Stage 3: Voice Call Interface */
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 bg-linear-to-b from-[#111B21] via-[#0B141A] to-[#0A1014] overflow-hidden">
            <div className="relative flex items-center justify-center mb-8">
              <div
                className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full border border-emerald-500/15 transition-transform duration-300"
                style={{ transform: `scale(${1 + (audioLevel / 100) * 0.35})` }}
              />
              <div
                className="absolute w-48 h-48 sm:w-60 sm:h-60 rounded-full bg-emerald-500/10 blur-xl transition-all duration-300"
                style={{
                  opacity: 0.2 + (audioLevel / 100) * 0.6,
                  transform: `scale(${1 + (audioLevel / 100) * 0.2})`,
                }}
              />
              <Avatar src={partnerAvatar} name={partnerName} size="xl" isSpeaking={audioLevel > 15} />
            </div>

            <div className="text-center space-y-2 z-10 max-w-sm">
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                {partnerName}
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-emerald-400">
                {isConnected ? `NixTalk Voice Call · ${statusDisplayLabel}` : statusDisplayLabel}
              </p>

              {isConnected && (
                <div className="flex items-center justify-center gap-1.5 pt-4">
                  {[0.4, 0.8, 1.0, 0.7, 0.5, 0.9, 0.6].map((mult, idx) => {
                    const h = Math.max(6, Math.min(32, audioLevel * mult * 0.6));
                    return (
                      <span
                        key={idx}
                        className="w-1.5 rounded-full bg-emerald-400 transition-all duration-75"
                        style={{ height: `${h}px` }}
                      />
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Top Header Bar */}
        <header className="relative z-40 p-4 sm:p-6 pt-safe flex items-center justify-between bg-linear-to-b from-black/60 via-black/30 to-transparent">
          <button
            type="button"
            onClick={() => setIsMinimized(true)}
            className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            title="Minimize call window"
            aria-label="Minimize call window"
          >
            <ChevronDown className="w-5 h-5" />
          </button>

          <div className="flex flex-col items-center min-w-0 px-2">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-400">
              <Shield className="w-3.5 h-3.5 shrink-0" />
              <span>End-to-end encrypted</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-1.5 mt-0.5">
              {isConnected && (
                <span
                  className={`w-2 h-2 rounded-full ${
                    transportPhase === 'reconnecting' || !isMediaHealthy
                      ? 'bg-amber-400 animate-ping'
                      : 'bg-emerald-400 animate-pulse'
                  }`}
                />
              )}
              <span className="text-xs font-mono font-bold text-white tracking-wider">
                {statusDisplayLabel}
              </span>
              {isLocalMicUnavailable && (
                <span
                  data-testid="mic-status-indicator"
                  className="text-[10px] px-1.5 py-0.5 rounded bg-rose-500/25 text-rose-200 font-bold"
                >
                  Microphone unavailable
                </span>
              )}
              {isRemoteAudioUnavailable && (
                <span
                  data-testid="remote-audio-status-indicator"
                  className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/25 text-amber-200 font-bold"
                >
                  Remote audio unavailable
                </span>
              )}
              {isRemoteVideoUnavailable && (
                <span
                  data-testid="remote-video-status-indicator"
                  className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-200 font-bold"
                >
                  Remote video unavailable
                </span>
              )}
              {(isScreenSharing || hasRemoteScreen) && (
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-indigo-500/25 text-indigo-200 font-bold">
                  Screen sharing active
                </span>
              )}
              {localCameraStatus === 'error' && (
                <span
                  data-testid="camera-status-indicator"
                  className="text-[10px] px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold"
                >
                  Camera unavailable
                </span>
              )}
            </div>
          </div>

          <div className="w-[44px] h-[44px] shrink-0" aria-hidden="true" />
        </header>

        {/* Diagnostics Drawer */}
        {showDiagnostics && (
          <div className="absolute top-20 right-4 sm:right-6 z-50 w-72 p-4 rounded-2xl bg-slate-900/95 border border-white/15 backdrop-blur-xl shadow-2xl space-y-3 text-xs">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="font-bold text-white flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                Live Call Telemetry
              </span>
              <span
                className={`px-2 py-0.5 rounded-md font-bold text-[10px] ${
                  isMediaHealthy
                    ? 'bg-emerald-500/20 text-emerald-300'
                    : 'bg-amber-500/20 text-amber-300'
                }`}
              >
                {isMediaHealthy ? networkQuality : 'Degraded'}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-slate-300">
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 space-y-0.5">
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Audio Codec</span>
                <p className="font-mono font-bold text-emerald-300">
                  {audioStats?.codec || 'Opus 48kHz'}
                </p>
              </div>
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 space-y-0.5">
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Transport</span>
                <p className="font-mono font-bold text-white">
                  {dailyManagerRef.current
                    ? 'Daily.co SFU'
                    : livekitManagerRef.current
                    ? 'LiveKit SFU'
                    : isRelayFallbackActive
                    ? 'WSS Cloud Relay'
                    : 'WebRTC P2P'}
                </p>
              </div>
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 space-y-0.5">
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Local Mic</span>
                <p className={`font-mono font-bold ${isLocalMicUnavailable ? 'text-rose-300' : 'text-white'}`}>
                  {localMicState}
                </p>
              </div>
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 space-y-0.5">
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Remote Audio</span>
                <p className={`font-mono font-bold ${hasRemoteAudioActive ? 'text-emerald-300' : 'text-amber-300'}`}>
                  {hasRemoteAudioActive ? 'Receiving' : audioPlaybackBlocked ? 'Blocked' : 'Unavailable'}
                </p>
              </div>
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 space-y-0.5">
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Bitrate</span>
                <p className="font-mono font-bold text-white">
                  {audioStats?.bitrateKbps || 32} kbps
                </p>
              </div>
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 space-y-0.5">
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Packet Loss</span>
                <p className="font-mono font-bold text-white">
                  {audioStats?.packetLossPct || 0}%
                </p>
              </div>
            </div>
            {failureCategory !== 'none' && (
              <div className="p-2 rounded-xl bg-rose-500/15 border border-rose-400/25 text-[11px] text-rose-200 flex items-center justify-between gap-2">
                <span>Cause: {failureCategory.replace('_', ' ')}</span>
                <button
                  type="button"
                  onClick={() => setupLocalMedia(isVideoEnabled, facingMode, true)}
                  className="px-2 py-1 rounded bg-white/15 hover:bg-white/25 text-white font-bold cursor-pointer"
                >
                  Retry Media
                </button>
              </div>
            )}
          </div>
        )}

        {/* Phase 7: Natural Video Filter Studio Drawer */}
        {showFilterStudio && isVideoEnabled && (
          <div
            onClick={e => e.stopPropagation()}
            className="absolute bottom-24 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-md p-4 rounded-3xl bg-slate-900/95 border border-white/15 backdrop-blur-xl shadow-2xl space-y-4 animate-in slide-in-from-bottom-4 duration-200"
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                  <SlidersHorizontal className="w-4 h-4 text-emerald-400" />
                  <span>Natural Video Filters</span>
                </h3>
                <p className="text-[11px] text-slate-400">
                  Local-only processing · Preserves natural appearance
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-white cursor-pointer"
                >
                  Reset
                </button>
                <button
                  type="button"
                  onClick={() => setShowFilterStudio(false)}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Filter Presets Horizontal Scroller */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {VIDEO_FILTER_PRESETS.map(p => {
                const selected = filterPreset === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => handleSelectFilterPreset(p.id)}
                    className={`shrink-0 px-3 py-2 rounded-xl border text-left transition-all cursor-pointer ${
                      selected
                        ? 'border-emerald-400 bg-emerald-500/20 text-white'
                        : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    <div className="text-xs font-bold flex items-center gap-1.5">
                      <span>{p.label}</span>
                      {selected && <Check className="w-3 h-3 text-emerald-400" />}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* 5 Fine-Tuning Sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-xs">
              {(
                [
                  { key: 'skinSmoothing', label: 'Skin Smooth' },
                  { key: 'brightness', label: 'Brightness' },
                  { key: 'warmth', label: 'Warmth' },
                  { key: 'softFocus', label: 'Soft Focus' },
                  { key: 'naturalEnhancement', label: 'Natural Clarity' },
                ] as const
              ).map(item => (
                <label key={item.key} className="flex flex-col gap-1">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-slate-300">
                    <span>{item.label}</span>
                    <span className="font-mono text-emerald-300">{filterControls[item.key]}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={filterControls[item.key]}
                    onChange={e => handleUpdateFilterSlider(item.key, Number(e.target.value))}
                    className="w-full accent-emerald-400 cursor-pointer"
                  />
                </label>
              ))}
            </div>
          </div>
        )}

        {/* Hidden mediaFileInputRef is mounted via persistentMediaCaptureNodes above */}

        {/* Cross-Device Screen & Content Share Hub (Android, iPhone, iPad & Laptop) */}
        {showScreenShareModal && (
          <div
            onClick={() => setShowScreenShareModal(false)}
            className="fixed inset-0 z-3200 bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-3 sm:p-4"
          >
            <div
              onClick={e => e.stopPropagation()}
              className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl bg-slate-900 border border-white/15 p-5 space-y-4 shadow-2xl animate-in zoom-in-95 duration-200"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-indigo-500/20 text-indigo-300 flex items-center justify-center">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">Share to {partnerName}</h3>
                    <p className="text-xs text-slate-400">
                      Works seamlessly across Android, iPhone &amp; Laptop
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowScreenShareModal(false)}
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Embedded / In-App Browser Standalone Escape Link */}
              {(screenCaps.isEmbeddedIframe || screenCaps.isInAppBrowser) &&
                typeof window !== 'undefined' && (
                  <div className="p-3.5 rounded-2xl bg-amber-500/15 border border-amber-400/30 space-y-2.5">
                    <p className="text-xs font-semibold text-amber-200 leading-relaxed">
                      Running inside an embedded preview or in-app browser. Open in a normal
                      Chrome/Safari tab for full native device capture, or use any quick share mode
                      right below.
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={window.location.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold inline-flex items-center gap-1.5"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Open in Browser Tab</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyCallLink}
                        className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        {copiedShareUrl ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span>{copiedShareUrl ? 'Link Copied' : 'Copy Link'}</span>
                      </button>
                    </div>
                  </div>
                )}

              {/* Live Call Presentation Media */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-300">
                      Live Call Presentation Media
                    </p>
                    <p className="text-[10px] text-slate-400">
                      Shared live on call (distinct from chat attachments)
                    </p>
                  </div>
                  <div
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 ${
                      !isMuted
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                        : 'bg-rose-500/20 text-rose-300 border border-rose-400/30'
                    }`}
                  >
                    {!isMuted ? <Mic className="w-3 h-3" /> : <MicOff className="w-3 h-3" />}
                    <span>{!isMuted ? 'Call Mic: Live' : 'Call Mic: Muted'}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => mediaFileInputRef.current?.click()}
                    className="p-3 rounded-2xl border border-white/10 bg-white/5 hover:bg-indigo-500/15 hover:border-indigo-400/50 text-left transition-all cursor-pointer flex sm:flex-col items-center sm:items-start gap-3 sm:gap-2"
                  >
                    <div className="w-9 h-9 rounded-xl bg-sky-500/20 text-sky-300 flex items-center justify-center shrink-0">
                      <ImageIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white">Photo / Video</p>
                      <p className="text-[11px] text-slate-400 leading-snug">
                        Live presentation slides or clips
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={startWhiteboardShare}
                    className="p-3 rounded-2xl border border-white/10 bg-white/5 hover:bg-emerald-500/15 hover:border-emerald-400/50 text-left transition-all cursor-pointer flex sm:flex-col items-center sm:items-start gap-3 sm:gap-2"
                  >
                    <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0">
                      <PenTool className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white">Whiteboard</p>
                      <p className="text-[11px] text-slate-400 leading-snug">
                        Draw &amp; explain live together
                      </p>
                    </div>
                  </button>
                </div>
              </div>

              {/* Native Full OS Screen Capture (Shown only when supported by browser/device) */}
              {screenCaps.supportsNativeDisplayCapture ? (
                <div className="pt-2 border-t border-white/10 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Monitor className="w-4 h-4 text-indigo-300" />
                      <p className="text-xs font-bold text-white">Full Device Screen Capture</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {SCREEN_SHARE_MODE_OPTIONS.map(opt => {
                      const selected = selectedShareMode === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setSelectedShareMode(opt.id)}
                          className={`w-full p-3 rounded-2xl border text-left transition-all cursor-pointer flex items-start justify-between gap-3 ${
                            selected
                              ? 'border-indigo-400 bg-indigo-500/15'
                              : 'border-white/10 bg-white/5 hover:bg-white/10'
                          }`}
                        >
                          <div>
                            <p className="text-xs sm:text-sm font-bold text-white">{opt.title}</p>
                            <p className="text-[11px] text-slate-400 mt-0.5">{opt.subtitle}</p>
                          </div>
                          <span
                            className={`shrink-0 text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md ${
                              selected
                                ? 'bg-indigo-500 text-white'
                                : 'bg-white/10 text-slate-300'
                            }`}
                          >
                            {opt.badge}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setShowScreenShareModal(false)}
                      className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => confirmAndStartScreenShare(selectedShareMode)}
                      className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white shadow-lg shadow-indigo-600/30 cursor-pointer flex items-center gap-1.5"
                    >
                      <MonitorUp className="w-4 h-4" />
                      <span>Share Full Screen</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-2.5">
                  <p className="text-[11px] text-slate-300 bg-white/5 p-3 rounded-2xl border border-white/10 leading-relaxed">
                    {screenCaps.nativeNote ||
                      'Full OS screen capture (getDisplayMedia) is not supported by this mobile browser. Use Photo/Video Share, Whiteboard, or Back Camera above.'}
                  </p>
                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowScreenShareModal(false)}
                      className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      disabled
                      className="px-5 py-2.5 rounded-xl bg-slate-800 text-slate-400 text-xs font-bold border border-white/10 cursor-not-allowed flex items-center gap-1.5 opacity-60"
                      title="Native OS screen capture is unavailable in this browser"
                    >
                      <MonitorOff className="w-4 h-4" />
                      <span>Share Full Screen Unavailable</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Secondary Tools Sheet (Screen Share, Whiteboard, Media Presenter, Filters, Flip, Connection) */}
        {showMoreControls && (
          <div
            onClick={() => setShowMoreControls(false)}
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-end sm:items-center justify-center p-3 sm:p-4 animate-in fade-in duration-150"
          >
            <div
              onClick={e => e.stopPropagation()}
              className="w-full max-w-sm rounded-3xl bg-[#182229] border border-white/15 p-4 space-y-2 shadow-2xl pb-safe animate-in slide-in-from-bottom-4 duration-200"
            >
              <div className="w-10 h-1 rounded-full bg-white/25 mx-auto mb-1 sm:hidden" />
              <div className="flex items-center justify-between px-1 pb-1">
                <h3 className="text-sm font-bold text-white">Call Tools</h3>
                <button
                  type="button"
                  onClick={() => setShowMoreControls(false)}
                  aria-label="Close call tools"
                  className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center rounded-xl text-slate-300 hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setShowMoreControls(false);
                    handleScreenShareButtonClick();
                  }}
                  className={`min-h-[52px] p-3 rounded-2xl border text-left flex items-center gap-2.5 cursor-pointer transition-colors ${
                    isScreenSharing
                      ? 'bg-rose-500/20 border-rose-400/40 text-rose-200'
                      : 'bg-white/5 hover:bg-white/10 border-white/10 text-white'
                  }`}
                >
                  {isScreenSharing ? <MonitorOff className="w-4 h-4 shrink-0" /> : <MonitorUp className="w-4 h-4 text-indigo-300 shrink-0" />}
                  <span className="font-semibold">{isScreenSharing ? 'Stop Sharing' : 'Screen Share'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowMoreControls(false);
                    startWhiteboardShare();
                  }}
                  className="min-h-[52px] p-3 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 text-white text-left flex items-center gap-2.5 cursor-pointer transition-colors"
                >
                  <PenTool className="w-4 h-4 text-emerald-300 shrink-0" />
                  <span className="font-semibold">Whiteboard</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowMoreControls(false);
                    mediaFileInputRef.current?.click();
                  }}
                  className="min-h-[52px] p-3 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 text-white text-left flex items-center gap-2.5 cursor-pointer transition-colors"
                >
                  <ImageIcon className="w-4 h-4 text-sky-300 shrink-0" />
                  <span className="font-semibold">Present Media</span>
                </button>

                {isVideoEnabled && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setShowMoreControls(false);
                        setShowFilterStudio(prev => !prev);
                      }}
                      className="min-h-[52px] p-3 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 text-white text-left flex items-center gap-2.5 cursor-pointer transition-colors"
                    >
                      <SlidersHorizontal className="w-4 h-4 text-emerald-300 shrink-0" />
                      <span className="font-semibold">Video Filters</span>
                    </button>

                    <button
                      type="button"
                      disabled={isFlippingCamera}
                      onClick={() => {
                        setShowMoreControls(false);
                        flipCamera();
                      }}
                      className="min-h-[52px] p-3 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 text-white text-left flex items-center gap-2.5 cursor-pointer transition-colors disabled:opacity-50"
                    >
                      <RotateCcw className={`w-4 h-4 text-slate-200 shrink-0 ${isFlippingCamera ? 'animate-spin' : ''}`} />
                      <span className="font-semibold">Flip Camera</span>
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setShowMoreControls(false);
                    setShowDiagnostics(prev => !prev);
                  }}
                  className="min-h-[52px] p-3 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 text-white text-left flex items-center gap-2.5 cursor-pointer transition-colors"
                >
                  <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
                  <span className="font-semibold">Call Quality</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Floating Control Dock (4 Primary Controls + More) */}
        <footer className="relative z-40 p-4 sm:p-6 pb-safe flex flex-col items-center">
          {isRinging && !isCaller ? (
            <div className="w-full max-w-xs flex items-center justify-around py-4">
              <div className="flex flex-col items-center gap-2">
                <button
                  type="button"
                  onClick={handleEndCall}
                  className="w-16 h-16 rounded-full bg-rose-600 hover:bg-rose-500 text-white flex items-center justify-center shadow-lg shadow-rose-600/40 transition-transform active:scale-90 cursor-pointer"
                  title="Decline Call"
                >
                  <PhoneOff className="w-7 h-7" />
                </button>
                <span className="text-xs font-semibold text-rose-300">Decline</span>
              </div>

              <div className="flex flex-col items-center gap-2">
                <button
                  type="button"
                  onClick={handleAcceptCall}
                  className="w-16 h-16 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white flex items-center justify-center shadow-lg shadow-[#25D366]/40 transition-transform active:scale-90 cursor-pointer animate-bounce"
                  title="Accept Call"
                >
                  {callType === 'video' ? <Video className="w-7 h-7" /> : <Phone className="w-7 h-7" />}
                </button>
                <span className="text-xs font-semibold text-emerald-300">Accept</span>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center gap-2.5 sm:gap-4 px-4 sm:px-6 py-3 rounded-full bg-[#1F2C34]/95 backdrop-blur-xl border border-white/10 shadow-2xl">
              <button
                type="button"
                onClick={toggleMute}
                className={`w-12 h-12 flex items-center justify-center rounded-full transition-all cursor-pointer ${
                  isMuted
                    ? 'bg-rose-500 text-white shadow-md shadow-rose-500/30'
                    : 'bg-white/15 text-white hover:bg-white/25'
                }`}
                title={isMuted ? 'Unmute Microphone' : 'Mute Microphone'}
                aria-label={isMuted ? 'Unmute Microphone' : 'Mute Microphone'}
              >
                {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
              </button>

              <button
                type="button"
                onClick={toggleSpeaker}
                className={`w-12 h-12 flex items-center justify-center rounded-full transition-all cursor-pointer ${
                  isSpeakerOn
                    ? 'bg-white/15 text-white hover:bg-white/25'
                    : 'bg-white/5 text-white/50 hover:bg-white/10'
                }`}
                title={isSpeakerOn ? 'Speaker On' : 'Speaker Off'}
                aria-label={isSpeakerOn ? 'Speaker On' : 'Speaker Off'}
              >
                {isSpeakerOn ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
              </button>

              <button
                type="button"
                onClick={toggleVideo}
                className={`w-12 h-12 flex items-center justify-center rounded-full transition-all cursor-pointer ${
                  isVideoEnabled
                    ? 'bg-white/15 text-white hover:bg-white/25'
                    : 'bg-rose-500/20 text-rose-400 hover:bg-rose-500/30'
                }`}
                title={isVideoEnabled ? 'Turn Camera Off' : 'Turn Camera On'}
                aria-label={isVideoEnabled ? 'Turn Camera Off' : 'Turn Camera On'}
              >
                {isVideoEnabled ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
              </button>

              <button
                type="button"
                onClick={() => setShowMoreControls(prev => !prev)}
                className={`w-12 h-12 flex items-center justify-center rounded-full transition-all cursor-pointer ${
                  showMoreControls || isScreenSharing || showFilterStudio || isFilterActive(filterPreset, filterControls)
                    ? 'bg-[#7655F6] text-white shadow-md shadow-[#7655F6]/35'
                    : 'bg-white/15 text-white hover:bg-white/25'
                }`}
                title="More call tools"
                aria-label="More call tools"
              >
                <MoreVertical className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={handleEndCall}
                className="w-12 h-12 rounded-full bg-rose-600 hover:bg-rose-500 text-white flex items-center justify-center shadow-lg shadow-rose-600/40 transition-transform active:scale-90 cursor-pointer"
                title="End Call"
                aria-label="End Call"
              >
                <PhoneOff className="w-5 h-5" />
              </button>
            </div>
          )}
        </footer>
      </div>
    </>
  );
};
