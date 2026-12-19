import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'motion/react';
import {
  getOptimizedCloudinaryUrl,
  getOptimizedCloudinaryVideoPoster,
} from '../../lib/cloudinaryUrl';
import {
  MoreVertical,
  CornerUpLeft,
  Sparkles,
  Trash2,
  Image as ImageIcon,
  Video,
  FileText,
  Download,
  Phone,
  ExternalLink,
  Clock,
  Play,
  Maximize2,
  AlertCircle,
  RefreshCw,
  Eye,
  Loader2,
  Copy,
  Forward,
  Star,
  Pin,
  PinOff,
  Info,
  Languages,
  EyeOff,
} from 'lucide-react';
import { StatusIndicator } from '../common/StatusIndicator';
import { VoiceMessage } from './VoiceMessage';
import { TranslationBlock } from '../common/TranslationBlock';
import {
  FirestoreMessage,
  FirestoreConversation,
  markMessagesAsRead,
  deleteMessageForMe,
  deleteMessageForEveryone,
  deriveEffectiveMessageStatus,
} from '../../lib/messagingService';
import {
  LONG_PRESS_DURATION_MS,
  shouldCancelLongPress,
} from '../../lib/chatUiHelpers';
import { MessageTranslationUiEntry, UserProfile } from '../../types';

interface MessageItemProps {
  msg: FirestoreMessage;
  isMine: boolean;
  currentUser: UserProfile;
  activeConversation: FirestoreConversation;
  swipeMessageId: string | null;
  swipeOffset: number;
  onSwipeStart: (id: string, x: number) => void;
  onSwipeMove: (diff: number) => void;
  onSwipeEnd: (triggered: boolean) => void;
  onOpenMenu: (id: string | null) => void;
  openMessageMenuId: string | null;
  setReplyToMessage: (msg: FirestoreMessage | null) => void;
  setLightboxUrl: (url: string | null) => void;
  setConfirmModal: (modal: any) => void;
  setMessages: React.Dispatch<React.SetStateAction<FirestoreMessage[]>>;
  activeConvId: string | null;
  formatTimestamp: (ts: any) => string;
  onRetryMessage?: (msg: FirestoreMessage) => void;
  onDismissFailedMessage?: (msg: FirestoreMessage) => void;
  onExplainMessage?: (text: string) => void;
  onVideoFullscreen?: (attachment: NonNullable<FirestoreMessage['attachment']>) => void;
  onDocumentPreview?: (attachment: NonNullable<FirestoreMessage['attachment']>) => void;
  onCopyMessage?: (msg: FirestoreMessage) => void;
  onForwardMessage?: (msg: FirestoreMessage) => void;
  onTogglePinMessage?: (msg: FirestoreMessage) => void;
  onToggleStarMessage?: (msg: FirestoreMessage) => void;
  onMessageInfo?: (msg: FirestoreMessage) => void;
  isPinned?: boolean;
  translationEntry?: MessageTranslationUiEntry | null;
  onTranslateMessage?: (msg: FirestoreMessage, force?: boolean) => void;
  onToggleTranslationVisibility?: (msgId: string) => void;
  onDismissTranslationError?: (msgId: string) => void;
}

export function canDeleteMessageForEveryone(
  msg: Pick<FirestoreMessage, 'senderId' | 'isDeleted'>,
  currentUserId?: string | null
): boolean {
  if (!currentUserId || !msg || msg.isDeleted) return false;
  return msg.senderId === currentUserId;
}

interface MessageAttachmentRendererProps {
  attachment: NonNullable<FirestoreMessage['attachment']>;
  isMine: boolean;
  onImageClick: (url: string) => void;
  onVideoFullscreen?: (attachment: NonNullable<FirestoreMessage['attachment']>) => void;
  onDocumentPreview?: (attachment: NonNullable<FirestoreMessage['attachment']>) => void;
}

export function getDocumentPreviewSupported(name?: string, url?: string): boolean {
  const lower = `${name || ''} ${url || ''}`.toLowerCase();
  return (
    lower.includes('.pdf') ||
    lower.includes('/pdf') ||
    lower.includes('.txt') ||
    lower.includes('.csv')
  );
}

const formatVideoDuration = (seconds: number): string => {
  if (!Number.isFinite(seconds) || seconds <= 0) return '';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

const MessageAttachmentRenderer: React.FC<MessageAttachmentRendererProps> = ({
  attachment,
  isMine,
  onImageClick,
  onVideoFullscreen,
  onDocumentPreview,
}) => {
  const lowerName = (attachment.name || '').toLowerCase();
  const isVoice =
    attachment.type === 'audio' ||
    lowerName.includes('voice_note') ||
    lowerName.includes('voicenote') ||
    (attachment.type === 'video' &&
      (lowerName.endsWith('.webm') || attachment.url?.toLowerCase().includes('voice_notes')));

  const [imgState, setImgState] = useState<'loading' | 'loaded' | 'error'>('loading');
  const [imgRetryKey, setImgRetryKey] = useState(0);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoDimensions, setVideoDimensions] = useState<{ width: number; height: number } | null>(null);
  const [videoDurationSec, setVideoDurationSec] = useState<number>(0);
  const [videoStarted, setVideoStarted] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [videoRetryKey, setVideoRetryKey] = useState(0);

  const [downloadState, setDownloadState] = useState<'idle' | 'downloading' | 'error'>('idle');
  const [downloadProgress, setDownloadProgress] = useState<number | null>(null);

  useEffect(() => {
    setImgState('loading');
  }, [attachment.url, imgRetryKey]);

  useEffect(() => {
    setVideoError(false);
    setVideoStarted(false);
    setVideoPlaying(false);
    setVideoDimensions(null);
  }, [attachment.url, videoRetryKey]);

  if (isVoice) {
    return (
      <div className="mb-1">
        <VoiceMessage
          url={attachment.url}
          duration={attachment.duration ? parseFloat(attachment.duration) : undefined}
          isSender={isMine}
        />
      </div>
    );
  }

  if (attachment.type === 'image') {
    return (
      <div className="rounded-xl overflow-hidden bg-black/5 dark:bg-black/25">
        {imgState === 'error' ? (
          <div className={`min-w-[210px] p-4 flex flex-col items-center justify-center gap-2 text-center rounded-xl border ${
            isMine
              ? 'bg-black/20 border-white/15 text-white'
              : 'bg-white/70 dark:bg-[#191342] border-slate-200 dark:border-[#2E256D] text-slate-700 dark:text-slate-200'
          }`}>
            <ImageIcon className="w-6 h-6 opacity-70" />
            <p className="text-xs font-medium">Image failed to load</p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setImgRetryKey(k => k + 1)}
                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer ${
                  isMine ? 'bg-white/20 hover:bg-white/30 text-white' : 'bg-[#7958F5] text-white hover:bg-[#6846e3]'
                }`}
              >
                <RefreshCw className="w-3 h-3" />
                <span>Retry</span>
              </button>
              {attachment.url && (
                <a
                  href={attachment.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold underline"
                >
                  Open
                </a>
              )}
            </div>
          </div>
        ) : (
          <div className="relative group/img flex items-center justify-center">
            {imgState === 'loading' && (
              <div className="w-[240px] sm:w-[280px] h-[180px] animate-pulse bg-slate-200/70 dark:bg-white/10 rounded-xl flex items-center justify-center">
                <ImageIcon className="w-6 h-6 opacity-35" />
              </div>
            )}
            <img
              key={imgRetryKey}
              src={getOptimizedCloudinaryUrl(attachment.url, 'chat_image')}
              alt={attachment.name || 'Image attachment'}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onLoad={() => setImgState('loaded')}
              onError={() => setImgState('error')}
              onClick={() => attachment.url && onImageClick(attachment.url)}
              className={`w-auto max-w-full max-h-[340px] h-auto object-contain cursor-pointer transition-opacity rounded-xl ${
                imgState === 'loading' ? 'sr-only' : 'opacity-100 hover:opacity-95'
              }`}
            />
            {imgState === 'loaded' && (
              <button
                type="button"
                onClick={() => onImageClick(attachment.url)}
                aria-label="View image full screen"
                title="View full screen"
                className="absolute bottom-2 right-2 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg bg-black/55 backdrop-blur-xs text-white opacity-80 sm:opacity-0 sm:group-hover/img:opacity-100 transition-opacity cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}
      </div>
    );
  }

  if (attachment.type === 'video') {
    const startInlinePlayback = async () => {
      if (!videoRef.current) return;
      setVideoStarted(true);
      try {
        await videoRef.current.play();
        setVideoPlaying(true);
      } catch {
        setVideoPlaying(false);
      }
    };

    const handleDirectFullscreen = (e: React.MouseEvent) => {
      e.stopPropagation();
      if (videoRef.current && !videoRef.current.paused) {
        videoRef.current.pause();
      }
      if (onVideoFullscreen) {
        onVideoFullscreen(attachment);
        return;
      }
      const vid = videoRef.current as any;
      if (vid?.requestFullscreen) {
        vid.requestFullscreen().catch(() => {});
      } else if (vid?.webkitEnterFullscreen) {
        try {
          vid.webkitEnterFullscreen();
        } catch {}
      }
    };

    const aspectRatio =
      videoDimensions && videoDimensions.width > 0 && videoDimensions.height > 0
        ? `${videoDimensions.width} / ${videoDimensions.height}`
        : '16 / 9';
    const isPortrait =
      videoDimensions !== null && videoDimensions.height > videoDimensions.width;

    return (
      <div className="rounded-xl overflow-hidden bg-slate-950 shadow-sm">
        {videoError ? (
          <div className="min-w-[230px] sm:min-w-[280px] p-5 flex flex-col items-center justify-center gap-2 text-center text-white bg-slate-900 rounded-xl">
            <Video className="w-6 h-6 text-rose-400" />
            <p className="text-xs font-medium">Video could not be loaded</p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setVideoRetryKey(k => k + 1)}
                className="px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Retry</span>
              </button>
              <a
                href={attachment.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-[#7958F5] hover:bg-[#6846e3] text-xs font-semibold"
              >
                Open
              </a>
            </div>
          </div>
        ) : (
          <div
            className={`relative flex items-center justify-center bg-black rounded-xl overflow-hidden group/vid ${
              isPortrait ? 'w-[240px] sm:w-[270px] max-h-[380px]' : 'w-[270px] sm:w-[340px] md:w-[380px] max-w-full max-h-[340px]'
            }`}
            style={{ aspectRatio }}
          >
            <video
              key={videoRetryKey}
              ref={videoRef}
              src={getOptimizedCloudinaryUrl(attachment.url, 'video_stream')}
              poster={getOptimizedCloudinaryVideoPoster(attachment.url)}
              controls={videoStarted}
              playsInline
              preload="metadata"
              onLoadedMetadata={(e) => {
                const vid = e.currentTarget;
                if (vid.videoWidth && vid.videoHeight) {
                  setVideoDimensions({ width: vid.videoWidth, height: vid.videoHeight });
                }
                if (vid.duration && Number.isFinite(vid.duration)) {
                  setVideoDurationSec(vid.duration);
                }
              }}
              onPlay={() => {
                setVideoStarted(true);
                setVideoPlaying(true);
              }}
              onPause={() => setVideoPlaying(false)}
              onEnded={() => setVideoPlaying(false)}
              onError={() => setVideoError(true)}
              className="w-full h-full max-h-[380px] object-contain bg-black"
            />

            {/* Pre-playback Poster & Tap-to-Play Overlay */}
            {!videoStarted && (
              <div
                onClick={startInlinePlayback}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    startInlinePlayback();
                  }
                }}
                aria-label="Play video"
                className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/35 flex items-center justify-center cursor-pointer"
              >
                <div className="w-14 h-14 rounded-full bg-white/95 text-[#5141A8] shadow-xl flex items-center justify-center transition-transform group-hover/vid:scale-105 active:scale-95">
                  <Play className="w-6 h-6 fill-current ml-0.5" />
                </div>

                {/* Metadata Footer Strip */}
                {(videoDurationSec > 0 || attachment.size) && (
                  <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5 text-[11px] font-semibold text-white/95 drop-shadow tabular-nums pointer-events-none">
                    <Video className="w-3.5 h-3.5" />
                    {videoDurationSec > 0 && <span>{formatVideoDuration(videoDurationSec)}</span>}
                    {videoDurationSec > 0 && attachment.size && <span aria-hidden="true">·</span>}
                    {attachment.size && <span>{attachment.size}</span>}
                  </div>
                )}
              </div>
            )}

            {/* Direct Full Screen Control (always accessible without 3-dot menu) */}
            <button
              type="button"
              onClick={handleDirectFullscreen}
              title="Watch Full Screen"
              aria-label="Watch video full screen"
              className={`absolute top-2 right-2 min-w-[38px] min-h-[38px] px-2 flex items-center justify-center gap-1 rounded-lg bg-black/65 hover:bg-black/85 backdrop-blur-xs text-white text-[11px] font-semibold shadow-md transition-opacity cursor-pointer z-10 ${
                videoPlaying ? 'opacity-85 hover:opacity-100' : 'opacity-95'
              }`}
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Full Screen</span>
            </button>
          </div>
        )}
      </div>
    );
  }

  const extLabel = (attachment.name?.split('.').pop() || 'FILE').toUpperCase().slice(0, 5);
  const canPreviewInApp = getDocumentPreviewSupported(attachment.name, attachment.url);

  const handleDownloadDocument = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!attachment.url || downloadState === 'downloading') return;
    setDownloadState('downloading');
    setDownloadProgress(null);

    try {
      const response = await fetch(attachment.url);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const total = Number(response.headers.get('content-length') || 0);
      let blob: Blob;

      if (total > 0 && response.body && typeof response.body.getReader === 'function') {
        const reader = response.body.getReader();
        const chunks: BlobPart[] = [];
        let loaded = 0;
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          if (value) {
            chunks.push(value);
            loaded += value.length;
            setDownloadProgress(Math.min(100, Math.round((loaded / total) * 100)));
          }
        }
        blob = new Blob(chunks, { type: response.headers.get('content-type') || 'application/octet-stream' });
      } else {
        blob = await response.blob();
      }

      const objectUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = objectUrl;
      a.download = attachment.name || 'document';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
      setDownloadState('idle');
      setDownloadProgress(null);
    } catch {
      setDownloadState('error');
      setDownloadProgress(null);
    }
  };

  return (
    <div className={`min-w-[225px] sm:min-w-[260px] p-2.5 flex flex-col gap-2 rounded-xl border ${
      isMine
        ? 'bg-black/20 border-white/15 text-white'
        : 'bg-white dark:bg-[#191342] border-slate-200/80 dark:border-[#2E256D] text-slate-900 dark:text-white'
    }`}>
      <div className="flex items-center gap-2.5">
        <div className={`px-2 py-2 rounded-lg flex flex-col items-center justify-center min-w-[42px] shrink-0 ${
          extLabel === 'PDF'
            ? isMine
              ? 'bg-rose-500/25 text-rose-100'
              : 'bg-rose-500/10 text-rose-600 dark:text-rose-400'
            : isMine
            ? 'bg-white/20 text-white'
            : 'bg-[#5141A8]/10 text-[#5141A8] dark:text-violet-300'
        }`}>
          <FileText className="w-4 h-4" />
          <span className="text-[8px] font-extrabold tracking-wider mt-0.5">{extLabel}</span>
        </div>

        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold truncate">{attachment.name || 'Document'}</p>
          <p className="text-[11px] opacity-75 tabular-nums">
            {attachment.size || 'Document file'}
            {downloadState === 'downloading' && downloadProgress !== null ? ` · ${downloadProgress}%` : ''}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1.5 pt-1 border-t border-current/10">
        {canPreviewInApp && onDocumentPreview ? (
          <button
            type="button"
            onClick={() => onDocumentPreview(attachment)}
            className={`flex-1 min-h-[36px] px-2.5 py-1.5 rounded-lg text-[11px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
              isMine
                ? 'bg-white/15 hover:bg-white/25 text-white'
                : 'bg-slate-100 hover:bg-slate-200 dark:bg-[#231C57] dark:hover:bg-[#2C2469] text-slate-800 dark:text-slate-100'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Preview</span>
          </button>
        ) : (
          <a
            href={attachment.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex-1 min-h-[36px] px-2.5 py-1.5 rounded-lg text-[11px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors ${
              isMine
                ? 'bg-white/15 hover:bg-white/25 text-white'
                : 'bg-slate-100 hover:bg-slate-200 dark:bg-[#231C57] dark:hover:bg-[#2C2469] text-slate-800 dark:text-slate-100'
            }`}
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Open</span>
          </a>
        )}

        <button
          type="button"
          onClick={handleDownloadDocument}
          disabled={downloadState === 'downloading'}
          className={`flex-1 min-h-[36px] px-2.5 py-1.5 rounded-lg text-[11px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-70 ${
            downloadState === 'error'
              ? 'bg-rose-500/20 text-rose-200 hover:bg-rose-500/30'
              : isMine
              ? 'bg-white text-[#5141A8] hover:bg-slate-100'
              : 'bg-[#7958F5] text-white hover:bg-[#6846e3]'
          }`}
        >
          {downloadState === 'downloading' ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>{downloadProgress !== null ? `${downloadProgress}%` : 'Saving'}</span>
            </>
          ) : downloadState === 'error' ? (
            <>
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Retry</span>
            </>
          ) : (
            <>
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </>
          )}
        </button>
      </div>

      {downloadState === 'error' && (
        <div className="flex items-center justify-between text-[10px] text-rose-300">
          <span className="inline-flex items-center gap-1">
            <AlertCircle className="w-3 h-3" />
            Download failed.
          </span>
          <a
            href={attachment.url}
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold"
          >
            Open in browser
          </a>
        </div>
      )}
    </div>
  );
};

export const MessageItem: React.FC<MessageItemProps> = React.memo(({
  msg,
  isMine,
  currentUser,
  activeConversation,
  swipeMessageId,
  swipeOffset,
  onSwipeStart,
  onSwipeMove,
  onSwipeEnd,
  onOpenMenu,
  openMessageMenuId,
  setReplyToMessage,
  setLightboxUrl,
  setConfirmModal,
  activeConvId,
  formatTimestamp,
  onRetryMessage,
  onDismissFailedMessage,
  onExplainMessage,
  onVideoFullscreen,
  onDocumentPreview,
  onCopyMessage,
  onForwardMessage,
  onTogglePinMessage,
  onToggleStarMessage,
  onMessageInfo,
  isPinned = false,
  translationEntry,
  onTranslateMessage,
  onToggleTranslationVisibility,
  onDismissTranslationError,
}) => {
  const itemRef = useRef<HTMLDivElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const isIntersectingRef = useRef(false);
  const longPressTimerRef = useRef<number | null>(null);
  const longPressStartRef = useRef<{ x: number; y: number } | null>(null);
  const suppressBubbleClickRef = useRef(false);

  const isLocalPending =
    Boolean(msg.isOptimistic) ||
    msg.status === 'sending' ||
    msg.status === 'uploading' ||
    msg.status === 'failed' ||
    Boolean(msg.id?.startsWith('temp_'));

  // Strict Visibility Tracking for Read Receipts (only mark "read" when tab is genuinely visible & viewed)
  useEffect(() => {
    if (
      msg.messageType === 'system' ||
      isMine ||
      !msg.id ||
      isLocalPending ||
      msg.readBy?.includes(currentUser.uid) ||
      !itemRef.current ||
      !currentUser.uid ||
      currentUser.uid === 'user_current' ||
      !activeConvId
    ) {
      return;
    }

    const triggerReadIfVisible = () => {
      if (typeof document !== 'undefined' && document.visibilityState !== 'visible') return;
      if (isIntersectingRef.current) {
        markMessagesAsRead(activeConvId, currentUser.uid, [msg], currentUser.sendReadReceipts !== false);
        observerRef.current?.disconnect();
      }
    };

    observerRef.current = new IntersectionObserver(
      (entries) => {
        isIntersectingRef.current = Boolean(entries[0]?.isIntersecting);
        triggerReadIfVisible();
      },
      { threshold: 0.65 }
    );

    observerRef.current.observe(itemRef.current);
    document.addEventListener('visibilitychange', triggerReadIfVisible);

    return () => {
      observerRef.current?.disconnect();
      document.removeEventListener('visibilitychange', triggerReadIfVisible);
    };
  }, [msg.id, msg.status, msg.readBy?.length, isMine, isLocalPending, currentUser.uid, currentUser.sendReadReceipts, activeConvId]);

  const isSwipingThis = swipeMessageId === msg.id;
  const effectiveStatus = deriveEffectiveMessageStatus(
    msg,
    activeConversation?.participantUids || []
  );

  if (msg.messageType === 'system') {
    const isEnabled = msg.systemEvent?.enabled === true;
    return (
      <div
        ref={itemRef}
        className="flex justify-center px-3 my-2"
        data-testid="system-message-item"
      >
        <div
          className={`max-w-[92%] sm:max-w-[78%] rounded-2xl px-3.5 py-2 border text-center shadow-xs ${
            isEnabled
              ? 'bg-amber-500/10 border-amber-500/25 text-amber-900 dark:text-amber-200'
              : 'bg-slate-100/90 dark:bg-[#1C164A]/90 border-slate-200/80 dark:border-[#2E256D] text-slate-700 dark:text-slate-200'
          }`}
        >
          <div className="flex items-center justify-center gap-1.5 text-[11px] font-semibold leading-relaxed">
            <Clock
              className={`w-3.5 h-3.5 shrink-0 ${
                isEnabled ? 'text-amber-500' : 'text-slate-400 dark:text-slate-300'
              }`}
            />
            <span>{msg.content}</span>
          </div>
          {msg.timestamp && (
            <div className="text-[10px] opacity-65 mt-0.5 tabular-nums">{formatTimestamp(msg.timestamp)}</div>
          )}
        </div>
      </div>
    );
  }

  if (msg.messageType === 'gift' && msg.giftPayload) {
    return (
      <div
        ref={itemRef}
        className="flex justify-center px-3 my-2"
        data-testid="gift-message-item"
      >
        <div className="max-w-[90%] sm:max-w-[75%] rounded-2xl px-4 py-2.5 bg-amber-500/10 dark:bg-amber-500/15 border border-amber-500/30 text-center space-y-0.5">
          <div className="flex items-center justify-center gap-2 text-xs font-bold text-[#25213D] dark:text-white">
            <span className="text-lg leading-none">{msg.giftPayload.giftIcon}</span>
            <span>
              {msg.senderName || 'Member'} sent {msg.giftPayload.quantity}x {msg.giftPayload.giftName}
            </span>
          </div>
          <div className="text-[11px] font-semibold text-amber-700 dark:text-amber-300 tabular-nums">
            To {msg.giftPayload.recipientName} · {msg.giftPayload.totalDiamondCost.toLocaleString()} 💎
          </div>
          {msg.timestamp && (
            <div className="text-[10px] text-slate-400 tabular-nums">{formatTimestamp(msg.timestamp)}</div>
          )}
        </div>
      </div>
    );
  }

  const isMediaVisual =
    msg.attachment &&
    (msg.attachment.type === 'image' ||
      (msg.attachment.type === 'video' &&
        !(msg.attachment.name || '').toLowerCase().includes('voice_note')));

  const showMenuTrigger =
    !(msg.isDeleted || msg.content === '[Message deleted]') &&
    Boolean(msg.id) &&
    !isLocalPending;

  const isStarred = Boolean(msg.starredBy?.includes(currentUser.uid));
  const allowDeleteForEveryone = canDeleteMessageForEveryone(msg, currentUser.uid);

  const clearBubbleLongPress = () => {
    if (longPressTimerRef.current !== null) {
      window.clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
    longPressStartRef.current = null;
  };

  useEffect(() => {
    return () => {
      if (longPressTimerRef.current !== null) {
        window.clearTimeout(longPressTimerRef.current);
      }
    };
  }, []);

  const handleBubbleTouchStart = (e: React.TouchEvent) => {
    if (!showMenuTrigger || e.touches.length !== 1) return;
    const targetEl = e.target as Element | null;
    if (targetEl?.closest('button, a, video, audio, input')) return;

    const touch = e.touches[0];
    clearBubbleLongPress();
    longPressStartRef.current = { x: touch.clientX, y: touch.clientY };
    longPressTimerRef.current = window.setTimeout(() => {
      longPressTimerRef.current = null;
      suppressBubbleClickRef.current = true;
      onOpenMenu(msg.id);
      window.setTimeout(() => {
        suppressBubbleClickRef.current = false;
      }, 400);
    }, LONG_PRESS_DURATION_MS);
  };

  const handleBubbleTouchMove = (e: React.TouchEvent) => {
    if (!longPressStartRef.current || e.touches.length !== 1) return;
    const touch = e.touches[0];
    if (
      shouldCancelLongPress(
        longPressStartRef.current.x,
        longPressStartRef.current.y,
        touch.clientX,
        touch.clientY
      )
    ) {
      clearBubbleLongPress();
    }
  };

  const handleBubbleContextMenu = (e: React.MouseEvent) => {
    if (!showMenuTrigger) return;
    e.preventDefault();
    e.stopPropagation();
    onOpenMenu(msg.id);
  };

  const renderMessageActionMenuContent = () => (
    <>
      <button
        type="button"
        onClick={() => {
          onOpenMenu(null);
          setReplyToMessage(msg);
        }}
        className="w-full min-h-[44px] sm:min-h-[38px] flex items-center gap-2.5 px-3 py-2 hover:bg-slate-100 dark:hover:bg-[#221B54] rounded-xl cursor-pointer"
      >
        <CornerUpLeft className="w-4 h-4 text-[#7958F5]" />
        <span>Reply</span>
      </button>

      {msg.content && !msg.callInfo && onCopyMessage && (
        <button
          type="button"
          onClick={() => {
            onOpenMenu(null);
            onCopyMessage(msg);
          }}
          className="w-full min-h-[44px] sm:min-h-[38px] flex items-center gap-2.5 px-3 py-2 hover:bg-slate-100 dark:hover:bg-[#221B54] rounded-xl cursor-pointer"
        >
          <Copy className="w-4 h-4 text-slate-500 dark:text-slate-300" />
          <span>Copy</span>
        </button>
      )}

      {!msg.callInfo && onForwardMessage && (
        <button
          type="button"
          onClick={() => {
            onOpenMenu(null);
            onForwardMessage(msg);
          }}
          className="w-full min-h-[44px] sm:min-h-[38px] flex items-center gap-2.5 px-3 py-2 hover:bg-slate-100 dark:hover:bg-[#221B54] rounded-xl cursor-pointer"
        >
          <Forward className="w-4 h-4 text-blue-500" />
          <span>Forward</span>
        </button>
      )}

      {onToggleStarMessage && (
        <button
          type="button"
          onClick={() => {
            onOpenMenu(null);
            onToggleStarMessage(msg);
          }}
          className="w-full min-h-[44px] sm:min-h-[38px] flex items-center gap-2.5 px-3 py-2 hover:bg-slate-100 dark:hover:bg-[#221B54] rounded-xl cursor-pointer"
        >
          <Star className={`w-4 h-4 ${isStarred ? 'text-amber-500 fill-amber-500' : 'text-amber-500'}`} />
          <span>{isStarred ? 'Unstar' : 'Star'}</span>
        </button>
      )}

      {onTogglePinMessage && (
        <button
          type="button"
          onClick={() => {
            onOpenMenu(null);
            onTogglePinMessage(msg);
          }}
          className="w-full min-h-[44px] sm:min-h-[38px] flex items-center gap-2.5 px-3 py-2 hover:bg-slate-100 dark:hover:bg-[#221B54] rounded-xl cursor-pointer"
        >
          {isPinned ? (
            <PinOff className="w-4 h-4 text-slate-500" />
          ) : (
            <Pin className="w-4 h-4 text-[#7958F5]" />
          )}
          <span>{isPinned ? 'Unpin' : 'Pin'}</span>
        </button>
      )}

      {msg.content && !msg.callInfo && onTranslateMessage && (
        <button
          type="button"
          onClick={() => {
            onOpenMenu(null);
            if (
              translationEntry?.status === 'success' &&
              translationEntry.result &&
              onToggleTranslationVisibility
            ) {
              onToggleTranslationVisibility(msg.id);
            } else {
              onTranslateMessage(msg);
            }
          }}
          className="w-full min-h-[44px] sm:min-h-[38px] flex items-center gap-2.5 px-3 py-2 hover:bg-slate-100 dark:hover:bg-[#221B54] rounded-xl cursor-pointer"
        >
          {translationEntry?.status === 'success' && translationEntry.visible ? (
            <>
              <EyeOff className="w-4 h-4 text-[#7958F5]" />
              <span>Hide Translation</span>
            </>
          ) : translationEntry?.status === 'success' ? (
            <>
              <Languages className="w-4 h-4 text-[#7958F5]" />
              <span>Show Translation</span>
            </>
          ) : (
            <>
              <Languages className="w-4 h-4 text-[#7958F5]" />
              <span>Translate Message</span>
            </>
          )}
        </button>
      )}

      {msg.content && onExplainMessage && (
        <button
          type="button"
          onClick={() => {
            onOpenMenu(null);
            onExplainMessage(msg.content);
          }}
          className="w-full min-h-[44px] sm:min-h-[38px] flex items-center gap-2.5 px-3 py-2 hover:bg-slate-100 dark:hover:bg-[#221B54] rounded-xl cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>Explain & Save</span>
        </button>
      )}

      {isMine && onMessageInfo && (
        <button
          type="button"
          onClick={() => {
            onOpenMenu(null);
            onMessageInfo(msg);
          }}
          className="w-full min-h-[44px] sm:min-h-[38px] flex items-center gap-2.5 px-3 py-2 hover:bg-slate-100 dark:hover:bg-[#221B54] rounded-xl cursor-pointer"
        >
          <Info className="w-4 h-4 text-slate-500 dark:text-slate-300" />
          <span>Message Info</span>
        </button>
      )}

      <div className="my-1 border-t border-slate-100 dark:border-[#2B2363]" />

      <button
        type="button"
        onClick={() => {
          onOpenMenu(null);
          setConfirmModal({
            isOpen: true,
            title: 'Delete for Me',
            description: 'Delete this message for yourself only? Other participants will still see it.',
            confirmLabel: 'Delete for Me',
            confirmVariant: 'danger',
            onConfirm: () => deleteMessageForMe(activeConvId!, msg.id, currentUser.uid),
          });
        }}
        className="w-full min-h-[44px] sm:min-h-[38px] flex items-center gap-2.5 px-3 py-2 hover:bg-slate-100 dark:hover:bg-[#221B54] rounded-xl cursor-pointer"
      >
        <Trash2 className="w-4 h-4 text-slate-400" />
        <span>Delete for Me</span>
      </button>

      {allowDeleteForEveryone && (
        <button
          type="button"
          onClick={() => {
            onOpenMenu(null);
            setConfirmModal({
              isOpen: true,
              title: 'Delete for Everyone',
              description: 'Delete this message for everyone in this conversation?',
              confirmLabel: 'Delete for Everyone',
              confirmVariant: 'danger',
              onConfirm: () => deleteMessageForEveryone(activeConvId!, msg.id, currentUser.uid),
            });
          }}
          className="w-full min-h-[44px] sm:min-h-[38px] flex items-center gap-2.5 px-3 py-2 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-xl font-medium cursor-pointer"
        >
          <Trash2 className="w-4 h-4 text-rose-500" />
          <span>Delete for Everyone</span>
        </button>
      )}
    </>
  );

  const renderMessageActionMenu = (align: 'left' | 'right') => {
    const mobileSheet = (
      <div
        data-message-menu-container
        className="fixed inset-0 z-[99999] bg-black/50 backdrop-blur-xs flex items-end justify-center p-3 animate-in fade-in duration-150 sm:hidden"
        onClick={() => onOpenMenu(null)}
      >
        <div
          data-testid={`message-context-menu-mobile-${msg.id}`}
          className="w-full max-w-sm max-h-[75vh] overflow-y-auto bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] rounded-3xl shadow-2xl p-2 text-xs text-slate-800 dark:text-slate-100 mb-safe animate-in slide-in-from-bottom-4 duration-200"
          onClick={e => e.stopPropagation()}
        >
          <div className="w-10 h-1 bg-slate-300 dark:bg-slate-700 rounded-full mx-auto mb-2" />
          {renderMessageActionMenuContent()}
        </div>
      </div>
    );

    return (
      <>
        {typeof document !== 'undefined' ? createPortal(mobileSheet, document.body) : mobileSheet}

        {/* Desktop / Tablet Dropdown */}
        <div
          data-testid={`message-context-menu-${msg.id}`}
          className={`hidden sm:block sm:absolute ${
            align === 'right' ? 'right-0' : 'left-0'
          } bottom-full mb-1.5 w-52 max-h-[65vh] overflow-y-auto bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] rounded-2xl shadow-2xl z-[250] p-1.5 text-xs text-slate-800 dark:text-slate-100`}
          onClick={e => e.stopPropagation()}
        >
          {renderMessageActionMenuContent()}
        </div>
      </>
    );
  };

  const isMenuOpen = openMessageMenuId === msg.id;

  return (
    <div
      ref={itemRef}
      data-message-id={msg.id}
      className={`flex items-end gap-1.5 ${isMine ? 'justify-end' : 'justify-start'} group relative px-1.5 sm:px-2 my-0.5 ${
        isMenuOpen ? 'z-[200]' : ''
      }`}
    >
      {/* Left-side Action Trigger for Outgoing Messages (keeps media corners clean) */}
      {isMine && showMenuTrigger && (
        <div
          data-message-menu-container
          className={`relative self-center transition-opacity shrink-0 ${
            isMenuOpen
              ? 'opacity-100 z-[200]'
              : 'opacity-80 md:opacity-0 md:group-hover:opacity-100'
          }`}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenMenu(isMenuOpen ? null : msg.id);
            }}
            aria-label="Message actions"
            className="min-w-[44px] min-h-[44px] sm:min-w-[34px] sm:min-h-[34px] flex items-center justify-center rounded-full bg-slate-100/90 hover:bg-slate-200 dark:bg-[#221B54] dark:hover:bg-[#2E256D] text-slate-600 dark:text-slate-200 cursor-pointer shadow-xs"
          >
            <MoreVertical className="w-3.5 h-3.5" />
          </button>

          {isMenuOpen && renderMessageActionMenu('right')}
        </div>
      )}

      <motion.div
        drag="x"
        dragConstraints={{ left: -60, right: 0 }}
        dragElastic={0.1}
        onDragStart={(_, info) => {
          clearBubbleLongPress();
          onSwipeStart(msg.id, info.point.x);
        }}
        onDrag={(_, info) => onSwipeMove(info.offset.x)}
        onDragEnd={(_, info) => onSwipeEnd(info.offset.x < -40)}
        onTouchStart={handleBubbleTouchStart}
        onTouchMove={handleBubbleTouchMove}
        onTouchEnd={clearBubbleLongPress}
        onTouchCancel={clearBubbleLongPress}
        onContextMenu={handleBubbleContextMenu}
        onClickCapture={(e) => {
          if (suppressBubbleClickRef.current) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
        animate={{ x: isSwipingThis ? swipeOffset : 0 }}
        className={`relative max-w-[85%] sm:max-w-[74%] md:max-w-[66%] rounded-2xl shadow-xs transition-colors ${
          isMediaVisual ? 'p-1.5' : 'px-3.5 py-2.5'
        } ${
          isMine
            ? effectiveStatus === 'failed'
              ? 'bg-[#5141A8]/85 border border-rose-400/60 text-white rounded-tr-xs shadow-sm'
              : 'bg-[#5141A8] text-white rounded-tr-xs shadow-sm'
            : 'bg-[#F4F2FF] dark:bg-[#221B54] text-[#1E1B4B] dark:text-white rounded-tl-xs border border-violet-100/70 dark:border-[#2E256D]'
        }`}
      >
        {/* Reply Context */}
        {msg.replyTo && (
          <div
            className={`mb-1.5 px-2.5 py-1.5 rounded-xl text-[11px] ${
              isMediaVisual ? 'mx-0.5 mt-0.5' : ''
            } ${
              isMine
                ? 'bg-white/12 text-white border border-white/15'
                : 'bg-white/80 dark:bg-[#191342] text-slate-800 dark:text-slate-100 border border-slate-200/80 dark:border-[#2E256D]'
            } truncate`}
          >
            <p className="font-bold text-[10px] opacity-90 mb-0.5">{msg.replyTo.senderName}</p>
            <p className="opacity-75 line-clamp-1">{msg.replyTo.content}</p>
          </div>
        )}

        {/* Call History Card */}
        {msg.callInfo && (
          <div className="flex items-center gap-3 py-1 pr-2 min-w-[180px] sm:min-w-[200px] mb-1">
            <div className={`p-2.5 rounded-xl ${
              msg.callInfo.status === 'missed' || msg.callInfo.status === 'declined'
                ? 'bg-rose-500/20 text-rose-400'
                : 'bg-emerald-500/20 text-emerald-400'
            }`}>
              {msg.callInfo.type === 'video' ? <Video className="w-5 h-5" /> : <Phone className="w-5 h-5" />}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold truncate">
                {msg.callInfo.type === 'video' ? 'Video Call' : 'Voice Call'}
              </p>
              <p className="text-[11px] opacity-80 capitalize tabular-nums">
                {msg.callInfo.status} {msg.callInfo.duration ? `· ${Math.floor(msg.callInfo.duration / 60)}:${(msg.callInfo.duration % 60).toString().padStart(2, '0')}` : ''}
              </p>
            </div>
          </div>
        )}

        {/* Attachment */}
        {msg.attachment && (
          <MessageAttachmentRenderer
            attachment={msg.attachment}
            isMine={isMine}
            onImageClick={setLightboxUrl}
            onVideoFullscreen={onVideoFullscreen}
            onDocumentPreview={onDocumentPreview}
          />
        )}

        {/* Text Content / Caption */}
        {msg.content && !msg.callInfo && (
          <p
            className={`text-[13.5px] sm:text-sm leading-relaxed whitespace-pre-wrap break-words ${
              isMediaVisual ? 'px-2 pt-1.5' : ''
            }`}
          >
            {msg.content}
          </p>
        )}

        {/* Private Personal AI Translation Block (never alters original Firestore message) */}
        {msg.content && !msg.callInfo && !msg.isDeleted && (
          <div className={isMediaVisual ? 'px-2' : ''}>
            <TranslationBlock
              entry={translationEntry}
              variant={isMine ? 'bubble-mine' : 'bubble-other'}
              onRetry={() => onTranslateMessage?.(msg)}
              onForceTranslate={() => onTranslateMessage?.(msg, true)}
              onToggleVisibility={() => onToggleTranslationVisibility?.(msg.id)}
              onDismissError={() => onDismissTranslationError?.(msg.id)}
            />
          </div>
        )}

        {/* Footer Meta */}
        <div
          className={`mt-1 flex items-center justify-end gap-2 flex-wrap ${
            isMediaVisual ? 'px-2 pb-1' : ''
          }`}
        >
          {typeof msg.expiresAt === 'number' && msg.expiresAt > Date.now() && (
            <span
              className={`inline-flex items-center gap-1 text-[10px] font-semibold tabular-nums ${
                isMine ? 'text-white/80' : 'text-amber-600 dark:text-amber-400'
              }`}
              title={`Temporary message expires at ${new Date(msg.expiresAt).toLocaleString()}`}
            >
              ⏱{' '}
              {(() => {
                const minsLeft = Math.max(1, Math.ceil((msg.expiresAt! - Date.now()) / 60000));
                if (minsLeft >= 1440) return `${Math.ceil(minsLeft / 1440)}d`;
                if (minsLeft >= 60) return `${Math.ceil(minsLeft / 60)}h`;
                return `${minsLeft}m`;
              })()}
            </span>
          )}
          {isPinned && (
            <Pin
              className={`w-3 h-3 ${isMine ? 'text-white/80' : 'text-[#7958F5]'}`}
              aria-label="Pinned message"
            />
          )}
          {isStarred && (
            <Star
              className="w-3 h-3 text-amber-400 fill-amber-400"
              aria-label="Starred message"
            />
          )}
          <span className={`text-[10px] font-medium tabular-nums ${isMine ? 'text-white/75' : 'text-slate-500 dark:text-slate-400'}`}>
            {formatTimestamp(msg.timestamp)}
          </span>
          {isMine && (
            <StatusIndicator
              status={effectiveStatus}
              uploadProgress={msg.uploadProgress}
              onRetry={
                effectiveStatus === 'failed' && onRetryMessage
                  ? () => onRetryMessage(msg)
                  : undefined
              }
            />
          )}
          {isMine && effectiveStatus === 'failed' && onDismissFailedMessage && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onDismissFailedMessage(msg);
              }}
              className="text-[10px] font-medium text-rose-200 hover:text-white underline cursor-pointer"
              title="Remove failed message"
            >
              Remove
            </button>
          )}
        </div>

        {/* Swipe Hint */}
        {isSwipingThis && swipeOffset < -20 && (
          <div className="absolute -right-10 top-1/2 -translate-y-1/2 opacity-50">
            <CornerUpLeft className="w-4 h-4" />
          </div>
        )}
      </motion.div>

      {/* Right-side Action Trigger for Incoming Messages */}
      {!isMine && showMenuTrigger && (
        <div
          data-message-menu-container
          className={`relative self-center transition-opacity shrink-0 ${
            isMenuOpen
              ? 'opacity-100 z-[200]'
              : 'opacity-80 md:opacity-0 md:group-hover:opacity-100'
          }`}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenMenu(isMenuOpen ? null : msg.id);
            }}
            aria-label="Message actions"
            className="min-w-[44px] min-h-[44px] sm:min-w-[34px] sm:min-h-[34px] flex items-center justify-center rounded-full bg-slate-100/90 hover:bg-slate-200 dark:bg-[#221B54] dark:hover:bg-[#2E256D] text-slate-600 dark:text-slate-200 cursor-pointer shadow-xs"
          >
            <MoreVertical className="w-3.5 h-3.5" />
          </button>

          {isMenuOpen && renderMessageActionMenu('left')}
        </div>
      )}
    </div>
  );
});
