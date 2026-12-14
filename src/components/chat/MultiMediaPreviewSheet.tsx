import React, { useEffect, useState } from 'react';
import {
  X,
  Send,
  Image as ImageIcon,
  Video,
  FileText,
  Volume2,
  Camera,
  Trash2,
  AlertCircle,
  Loader2,
  RefreshCw,
} from 'lucide-react';
import {
  MediaQueueItem,
  computeOverallQueueProgress,
} from '../../lib/mediaQueueHelpers';

interface MultiMediaPreviewSheetProps {
  isOpen: boolean;
  items: MediaQueueItem[];
  caption: string;
  onCaptionChange: (val: string) => void;
  onRemoveItem: (itemId: string) => void;
  onUpdateItemDuration?: (itemId: string, durationSec: number) => void;
  onAddMorePhotos: () => void;
  onAddMoreVideos: () => void;
  onAddMoreCamera: () => void;
  onAddMoreDocuments: () => void;
  onSendAll: () => void;
  onCancel: () => void;
  isSendingBatch?: boolean;
  rejectionNotice?: string | null;
  onDismissRejection?: () => void;
}

const formatDuration = (secs?: number): string => {
  if (!secs || !Number.isFinite(secs) || secs <= 0) return '';
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
};

export const MultiMediaPreviewSheet: React.FC<MultiMediaPreviewSheetProps> = ({
  isOpen,
  items,
  caption,
  onCaptionChange,
  onRemoveItem,
  onUpdateItemDuration,
  onAddMorePhotos,
  onAddMoreVideos,
  onAddMoreCamera,
  onAddMoreDocuments,
  onSendAll,
  onCancel,
  isSendingBatch = false,
  rejectionNotice,
  onDismissRejection,
}) => {
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);

  useEffect(() => {
    if (items.length === 0) {
      setSelectedItemId(null);
      return;
    }
    if (!selectedItemId || !items.some(i => i.id === selectedItemId)) {
      setSelectedItemId(items[0].id);
    }
  }, [items, selectedItemId]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isSendingBatch) {
        onCancel();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, isSendingBatch, onCancel]);

  if (!isOpen || items.length === 0) return null;

  const activeItem = items.find(i => i.id === selectedItemId) || items[0];
  const failedCount = items.filter(i => i.status === 'failed').length;
  const sendingCount = items.filter(i => i.status === 'uploading').length;
  const overallProgress = computeOverallQueueProgress(items);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center sm:p-4 animate-in fade-in duration-150"
      onClick={() => {
        if (!isSendingBatch) onCancel();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Review and send selected media"
    >
      <div
        className="w-full sm:max-w-2xl max-h-[94vh] sm:max-h-[90vh] bg-white dark:bg-[#18143F] border-t sm:border border-slate-200 dark:border-[#2B2363] rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden pb-safe"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-4 sm:px-5 py-3.5 border-b border-slate-200/80 dark:border-[#2B2363] flex items-center justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate">
              Review {items.length} {items.length === 1 ? 'Item' : 'Items'}
            </h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
              {isSendingBatch
                ? `Uploading (${overallProgress}%)`
                : failedCount > 0
                ? `${failedCount} failed — retry without re-sending uploaded items`
                : 'Preview, remove, or add more files before sending'}
            </p>
          </div>

          <button
            type="button"
            onClick={onCancel}
            disabled={isSendingBatch}
            aria-label="Cancel and discard queue"
            className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center rounded-xl text-slate-500 hover:text-slate-800 dark:text-slate-300 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#221B54] disabled:opacity-40 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Rejection Notice */}
        {rejectionNotice && (
          <div className="mx-4 mt-3 p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs text-amber-800 dark:text-amber-200 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <AlertCircle className="w-4 h-4 shrink-0 text-amber-500" />
              <span className="truncate">{rejectionNotice}</span>
            </div>
            {onDismissRejection && (
              <button
                type="button"
                onClick={onDismissRejection}
                className="min-w-[32px] min-h-[32px] flex items-center justify-center rounded-lg hover:bg-amber-500/15 cursor-pointer shrink-0"
                aria-label="Dismiss notice"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}

        {/* Active Item Stage */}
        <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-3">
          <div className="relative rounded-2xl bg-slate-950/95 border border-slate-200/20 dark:border-[#2B2363] min-h-[210px] max-h-[340px] flex items-center justify-center overflow-hidden">
            {activeItem.kind === 'image' && activeItem.previewUrl ? (
              <img
                src={activeItem.previewUrl}
                alt={activeItem.name}
                className="max-h-[320px] max-w-full w-auto h-auto object-contain"
              />
            ) : activeItem.kind === 'video' && activeItem.previewUrl ? (
              <video
                key={activeItem.id}
                src={activeItem.previewUrl}
                controls
                playsInline
                preload="metadata"
                onLoadedMetadata={e => {
                  const dur = e.currentTarget.duration;
                  if (dur && Number.isFinite(dur) && onUpdateItemDuration) {
                    onUpdateItemDuration(activeItem.id, dur);
                  }
                }}
                className="max-h-[320px] max-w-full w-auto h-auto bg-black"
              />
            ) : (
              <div className="p-6 flex flex-col items-center justify-center text-center text-white gap-2">
                <div className="w-14 h-14 rounded-2xl bg-[#7958F5]/20 text-[#b4a0ff] flex items-center justify-center">
                  {activeItem.kind === 'audio' ? (
                    <Volume2 className="w-7 h-7" />
                  ) : (
                    <FileText className="w-7 h-7" />
                  )}
                </div>
                <p className="text-sm font-semibold max-w-[260px] truncate">
                  {activeItem.name}
                </p>
                <p className="text-xs text-slate-300 tabular-nums">
                  {activeItem.formattedSize}
                </p>
              </div>
            )}

            {/* Active Item Meta Strip */}
            <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 pointer-events-none">
              <div className="px-2.5 py-1 rounded-lg bg-black/65 backdrop-blur-xs text-white text-[11px] font-medium truncate max-w-[75%] tabular-nums">
                {activeItem.name} · {activeItem.formattedSize}
                {activeItem.durationSec ? ` · ${formatDuration(activeItem.durationSec)}` : ''}
              </div>

              {!isSendingBatch && (
                <button
                  type="button"
                  onClick={() => onRemoveItem(activeItem.id)}
                  aria-label={`Remove ${activeItem.name}`}
                  title="Remove item"
                  className="pointer-events-auto min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl bg-black/65 hover:bg-rose-600 text-white transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Thumbnail / Item Queue Strip */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {items.map((item) => {
              const isSelected = item.id === activeItem.id;
              return (
                <div
                  key={item.id}
                  className={`relative w-20 h-20 rounded-xl border-2 shrink-0 overflow-hidden transition-all ${
                    item.status === 'failed'
                      ? 'border-rose-500'
                      : isSelected
                      ? 'border-[#7958F5] ring-2 ring-[#7958F5]/25'
                      : 'border-slate-200 dark:border-[#2B2363] opacity-80 hover:opacity-100'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedItemId(item.id)}
                    className="w-full h-full flex items-center justify-center bg-slate-100 dark:bg-[#130F35] cursor-pointer"
                    aria-label={`Preview ${item.name}`}
                  >
                    {item.kind === 'image' && item.previewUrl ? (
                      <img
                        src={item.previewUrl}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    ) : item.kind === 'video' ? (
                      <div className="w-full h-full bg-slate-900 text-white flex flex-col items-center justify-center gap-1">
                        <Video className="w-5 h-5 text-blue-400" />
                        <span className="text-[9px] font-semibold tabular-nums">
                          {item.durationSec ? formatDuration(item.durationSec) : 'VIDEO'}
                        </span>
                      </div>
                    ) : (
                      <div className="w-full h-full px-1.5 flex flex-col items-center justify-center gap-1 text-slate-700 dark:text-slate-200">
                        <FileText className="w-5 h-5 text-amber-500" />
                        <span className="text-[9px] font-semibold truncate w-full text-center">
                          {item.name.split('.').pop()?.toUpperCase() || 'FILE'}
                        </span>
                      </div>
                    )}
                  </button>

                  {!isSendingBatch && (
                    <button
                      type="button"
                      onClick={e => {
                        e.stopPropagation();
                        onRemoveItem(item.id);
                      }}
                      aria-label={`Remove ${item.name} from queue`}
                      className="absolute top-1 right-1 w-6 h-6 rounded-full bg-black/75 hover:bg-rose-600 text-white flex items-center justify-center cursor-pointer shadow-xs"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}

                  {item.status === 'uploading' && (
                    <div className="absolute inset-x-0 bottom-0 bg-black/75 text-white text-[9px] font-bold text-center py-0.5 tabular-nums">
                      {item.progress}%
                    </div>
                  )}
                  {item.status === 'failed' && (
                    <div className="absolute inset-x-0 bottom-0 bg-rose-600 text-white text-[9px] font-bold text-center py-0.5">
                      Failed
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Add More Strip (Preserves existing queue) */}
          {!isSendingBatch && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mr-1">
                Add More:
              </span>
              <button
                type="button"
                onClick={onAddMorePhotos}
                data-testid="queue-add-more-photos"
                className="min-h-[40px] px-3 py-1.5 rounded-xl border border-slate-200 dark:border-[#2B2363] bg-slate-50 dark:bg-[#130F35] hover:border-[#7958F5] text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <ImageIcon className="w-3.5 h-3.5 text-[#7958F5]" />
                <span>Photos</span>
              </button>
              <button
                type="button"
                onClick={onAddMoreVideos}
                data-testid="queue-add-more-videos"
                className="min-h-[40px] px-3 py-1.5 rounded-xl border border-slate-200 dark:border-[#2B2363] bg-slate-50 dark:bg-[#130F35] hover:border-blue-500 text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Video className="w-3.5 h-3.5 text-blue-500" />
                <span>Videos</span>
              </button>
              <button
                type="button"
                onClick={onAddMoreCamera}
                data-testid="queue-add-more-camera"
                className="min-h-[40px] px-3 py-1.5 rounded-xl border border-slate-200 dark:border-[#2B2363] bg-slate-50 dark:bg-[#130F35] hover:border-rose-500 text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Camera className="w-3.5 h-3.5 text-rose-500" />
                <span>Camera</span>
              </button>
              <button
                type="button"
                onClick={onAddMoreDocuments}
                data-testid="queue-add-more-documents"
                className="min-h-[40px] px-3 py-1.5 rounded-xl border border-slate-200 dark:border-[#2B2363] bg-slate-50 dark:bg-[#130F35] hover:border-amber-500 text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-amber-500" />
                <span>Files</span>
              </button>
            </div>
          )}
        </div>

        {/* Footer: Caption + Cancel + Send */}
        <div className="px-4 sm:px-5 py-3.5 border-t border-slate-200/80 dark:border-[#2B2363] bg-slate-50/80 dark:bg-[#130F35]/80 space-y-3 shrink-0">
          <input
            type="text"
            value={caption}
            onChange={e => onCaptionChange(e.target.value)}
            disabled={isSendingBatch}
            placeholder="Add an optional caption..."
            className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] focus:border-[#7958F5] focus:outline-none text-sm text-slate-900 dark:text-white placeholder-slate-400"
          />

          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onCancel}
              disabled={isSendingBatch}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 dark:border-[#2B2363] text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#221B54] disabled:opacity-40 cursor-pointer"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={onSendAll}
              disabled={isSendingBatch}
              data-testid="send-media-queue-button"
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#7958F5] hover:bg-[#6846e3] disabled:opacity-60 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 shadow-sm transition-transform active:scale-[0.98] cursor-pointer"
            >
              {isSendingBatch ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Sending {sendingCount > 0 ? `(${overallProgress}%)` : '…'}</span>
                </>
              ) : failedCount > 0 ? (
                <>
                  <RefreshCw className="w-4 h-4" />
                  <span>Retry {failedCount} Failed</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Send {items.length} {items.length === 1 ? 'Item' : 'Items'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
