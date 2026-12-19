import React, { useEffect, useRef, useState } from 'react';
import {
  MoreVertical,
  Languages,
  Copy,
  Check,
  Maximize2,
  EyeOff,
} from 'lucide-react';
import { Avatar } from '../common/Avatar';
import { TranslationBlock } from '../common/TranslationBlock';
import { RoomMessageItem } from '../../lib/voiceRoomService';
import { MessageTranslationUiEntry } from '../../types';
import {
  LONG_PRESS_DURATION_MS,
  shouldCancelLongPress,
} from '../../lib/chatUiHelpers';

interface VoiceRoomChatMessageCardProps {
  msg: RoomMessageItem;
  senderName: string;
  senderAvatar: string;
  isMenuOpen: boolean;
  onOpenMenu: (msgId: string | null) => void;
  onPreviewImage: (url: string) => void;
  translationEntry?: MessageTranslationUiEntry | null;
  onTranslateMessage: (msg: RoomMessageItem, force?: boolean) => void;
  onToggleTranslationVisibility: (msgId: string) => void;
  onDismissTranslationError: (msgId: string) => void;
  compact?: boolean;
}

export const VoiceRoomChatMessageCard: React.FC<VoiceRoomChatMessageCardProps> = ({
  msg,
  senderName,
  senderAvatar,
  isMenuOpen,
  onOpenMenu,
  onPreviewImage,
  translationEntry,
  onTranslateMessage,
  onToggleTranslationVisibility,
  onDismissTranslationError,
  compact = false,
}) => {
  const longPressTimerRef = useRef<number | null>(null);
  const longPressStartRef = useRef<{ x: number; y: number } | null>(null);
  const [copiedMsg, setCopiedMsg] = useState(false);

  const clearLongPress = () => {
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

  const hasTextContent = Boolean(msg.content && msg.content.trim());
  const hasTranslationSuccess =
    translationEntry?.status === 'success' && Boolean(translationEntry.result);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (!hasTextContent || e.touches.length !== 1) return;
    const target = e.target as Element | null;
    if (target?.closest('button, a, img, input')) return;

    const touch = e.touches[0];
    clearLongPress();
    longPressStartRef.current = { x: touch.clientX, y: touch.clientY };
    longPressTimerRef.current = window.setTimeout(() => {
      longPressTimerRef.current = null;
      onOpenMenu(msg.id);
    }, LONG_PRESS_DURATION_MS);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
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
      clearLongPress();
    }
  };

  const handleContextMenu = (e: React.MouseEvent) => {
    if (!hasTextContent) return;
    e.preventDefault();
    e.stopPropagation();
    onOpenMenu(msg.id);
  };

  const handleCopyMessage = async () => {
    if (!hasTextContent) return;
    try {
      await navigator.clipboard.writeText(msg.content);
      setCopiedMsg(true);
      window.setTimeout(() => setCopiedMsg(false), 1500);
    } catch {}
    onOpenMenu(null);
  };

  const formattedTime = msg.timestamp
    ? new Date(
        msg.timestamp?.toMillis ? msg.timestamp.toMillis() : msg.timestamp || Date.now()
      ).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    : '';

  if (msg.messageType === 'gift' && msg.giftPayload) {
    return (
      <div
        data-room-message-id={msg.id}
        className="p-2.5 rounded-2xl bg-amber-500/10 dark:bg-amber-500/15 border border-amber-500/30 text-xs flex items-center justify-between gap-2"
      >
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-lg leading-none shrink-0">{msg.giftPayload.giftIcon}</span>
          <div className="min-w-0">
            <div className="font-bold text-[#25213D] dark:text-white truncate">
              {senderName} sent {msg.giftPayload.quantity}x {msg.giftPayload.giftName}
            </div>
            <div className="text-[11px] text-amber-700 dark:text-amber-300 truncate">
              To {msg.giftPayload.recipientName} · {msg.giftPayload.totalDiamondCost.toLocaleString()} 💎
            </div>
          </div>
        </div>
        {formattedTime && (
          <span className="text-[10px] text-slate-400 tabular-nums shrink-0">{formattedTime}</span>
        )}
      </div>
    );
  }

  return (
    <div
      data-room-message-id={msg.id}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={clearLongPress}
      onTouchCancel={clearLongPress}
      onContextMenu={handleContextMenu}
      className={`group relative text-xs ${
        compact ? 'p-2.5 rounded-xl space-y-1' : 'p-3 rounded-2xl space-y-1.5'
      } bg-white dark:bg-[#18143F] border border-slate-200/80 dark:border-[#2B2363]/80 shadow-xs`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Avatar src={senderAvatar} name={senderName} size="xs" />
          <span className="font-bold text-[#7958F5] dark:text-[#a085ff] truncate">
            {senderName}
          </span>
        </div>

        <div className="flex items-center gap-1 shrink-0" data-room-message-menu-container>
          {formattedTime && (
            <span className="text-[10px] text-slate-400 tabular-nums">
              {formattedTime}
            </span>
          )}

          {hasTextContent && (
            <div className="relative">
              <button
                type="button"
                onClick={e => {
                  e.stopPropagation();
                  onOpenMenu(isMenuOpen ? null : msg.id);
                }}
                aria-label="Room message actions"
                className="min-w-[36px] min-h-[36px] sm:min-w-[28px] sm:min-h-[28px] flex items-center justify-center rounded-lg text-slate-400 hover:text-[#7958F5] hover:bg-slate-100 dark:hover:bg-[#221B54] transition-colors cursor-pointer"
              >
                <MoreVertical className="w-3.5 h-3.5" />
              </button>

              {isMenuOpen && (
                <div
                  data-testid={`room-message-menu-${msg.id}`}
                  onClick={e => e.stopPropagation()}
                  className="max-sm:fixed max-sm:inset-x-3 max-sm:bottom-4 max-sm:w-auto sm:absolute sm:right-0 sm:top-full sm:mt-1 sm:w-48 bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] rounded-2xl shadow-2xl z-50 p-1.5 text-xs text-slate-800 dark:text-slate-100"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onOpenMenu(null);
                      if (hasTranslationSuccess) {
                        onToggleTranslationVisibility(msg.id);
                      } else {
                        onTranslateMessage(msg);
                      }
                    }}
                    className="w-full min-h-[44px] sm:min-h-[36px] flex items-center gap-2.5 px-3 py-2 hover:bg-slate-100 dark:hover:bg-[#221B54] rounded-xl cursor-pointer font-medium"
                  >
                    {hasTranslationSuccess && translationEntry?.visible ? (
                      <>
                        <EyeOff className="w-4 h-4 text-[#7958F5]" />
                        <span>Hide Translation</span>
                      </>
                    ) : hasTranslationSuccess ? (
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

                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="w-full min-h-[44px] sm:min-h-[36px] flex items-center gap-2.5 px-3 py-2 hover:bg-slate-100 dark:hover:bg-[#221B54] rounded-xl cursor-pointer font-medium"
                  >
                    {copiedMsg ? (
                      <Check className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <Copy className="w-4 h-4 text-slate-500 dark:text-slate-300" />
                    )}
                    <span>{copiedMsg ? 'Copied' : 'Copy Message'}</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {hasTextContent && (
        <p className="text-slate-800 dark:text-slate-200 break-words leading-relaxed whitespace-pre-wrap">
          {msg.content}
        </p>
      )}

      {hasTextContent && (
        <TranslationBlock
          entry={translationEntry}
          variant="card"
          onRetry={() => onTranslateMessage(msg)}
          onForceTranslate={() => onTranslateMessage(msg, true)}
          onToggleVisibility={() => onToggleTranslationVisibility(msg.id)}
          onDismissError={() => onDismissTranslationError(msg.id)}
        />
      )}

      {msg.attachment && msg.attachment.type === 'image' && (
        <div
          className={`relative group mt-1.5 rounded-xl overflow-hidden border border-slate-200 dark:border-[#2B2363] ${
            compact ? 'max-w-xs' : ''
          }`}
        >
          <img
            src={msg.attachment.url}
            alt={msg.attachment.name || 'Shared Image'}
            className={`w-full ${
              compact ? 'max-h-40' : 'max-h-52'
            } object-cover cursor-pointer hover:opacity-95 transition-opacity`}
            onClick={() => onPreviewImage(msg.attachment!.url)}
          />
          <button
            type="button"
            onClick={() => onPreviewImage(msg.attachment!.url)}
            className="min-w-[36px] min-h-[36px] flex items-center justify-center absolute bottom-2 right-2 p-1.5 rounded-lg bg-black/60 text-white sm:opacity-0 sm:group-hover:opacity-100 transition-opacity cursor-pointer hover:bg-black/80"
            title="View Full Size"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};
