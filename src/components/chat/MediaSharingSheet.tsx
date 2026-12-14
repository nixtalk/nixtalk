import React, { useEffect } from 'react';
import {
  Image as ImageIcon,
  Camera,
  Video,
  Mic,
  FileText,
  X,
  Layers,
  ChevronRight,
} from 'lucide-react';
import { supportsMultipleFileInput } from '../../lib/mediaQueueHelpers';

interface MediaSharingSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onPickGallery: () => void;
  onOpenCamera: () => void;
  onPickVideos: () => void;
  onStartVoiceNote: () => void;
  onPickDocuments: () => void;
  queuedCount?: number;
  onOpenQueuePreview?: () => void;
}

export const MediaSharingSheet: React.FC<MediaSharingSheetProps> = ({
  isOpen,
  onClose,
  onPickGallery,
  onOpenCamera,
  onPickVideos,
  onStartVoiceNote,
  onPickDocuments,
  queuedCount = 0,
  onOpenQueuePreview,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const canMultiSelect = supportsMultipleFileInput();

  const actions = [
    {
      id: 'gallery',
      label: 'Gallery / Photos',
      subtitle: canMultiSelect ? 'Pick one or multiple images' : 'Pick photos from device',
      icon: ImageIcon,
      iconBg: 'bg-[#7958F5]/12 text-[#7958F5] dark:bg-[#7958F5]/20 dark:text-[#b4a0ff]',
      onClick: () => {
        onClose();
        onPickGallery();
      },
    },
    {
      id: 'camera',
      label: 'Camera',
      subtitle: 'Take a photo with live preview',
      icon: Camera,
      iconBg: 'bg-rose-500/12 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400',
      onClick: () => {
        onClose();
        onOpenCamera();
      },
    },
    {
      id: 'videos',
      label: 'Videos',
      subtitle: canMultiSelect ? 'Original quality · Multi-select' : 'Original quality MP4, MOV, WebM',
      icon: Video,
      iconBg: 'bg-blue-500/12 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400',
      onClick: () => {
        onClose();
        onPickVideos();
      },
    },
    {
      id: 'voice',
      label: 'Voice Note',
      subtitle: 'Record & preview audio',
      icon: Mic,
      iconBg: 'bg-emerald-500/12 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400',
      onClick: () => {
        onClose();
        onStartVoiceNote();
      },
    },
    {
      id: 'documents',
      label: 'Documents / Files',
      subtitle: 'PDF, DOCX, TXT, CSV, ZIP',
      icon: FileText,
      iconBg: 'bg-amber-500/12 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400',
      onClick: () => {
        onClose();
        onPickDocuments();
      },
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-xs sm:p-4 animate-in fade-in duration-150"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Share Media and Files"
    >
      <div
        className="w-full sm:max-w-lg bg-white dark:bg-[#18143F] border-t sm:border border-slate-200 dark:border-[#2B2363] rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden pb-safe animate-in slide-in-from-bottom-4 duration-200"
        onClick={e => e.stopPropagation()}
      >
        {/* Mobile Drag Handle */}
        <div className="sm:hidden pt-3 pb-1 flex justify-center">
          <div className="w-10 h-1.5 rounded-full bg-slate-300 dark:bg-slate-600" />
        </div>

        {/* Sheet Header */}
        <div className="px-5 pt-3 sm:pt-5 pb-3 flex items-center justify-between border-b border-slate-100 dark:border-[#2B2363]">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Share Media & Files
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Choose what to attach — review and add captions before sending
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close attachment options"
            className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#221B54] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Resume Pending Queue Banner */}
        {queuedCount > 0 && onOpenQueuePreview && (
          <div className="px-5 pt-3">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenQueuePreview();
              }}
              className="w-full min-h-[48px] px-3.5 py-2.5 rounded-2xl bg-[#7958F5]/10 hover:bg-[#7958F5]/15 border border-[#7958F5]/25 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#7958F5] text-white flex items-center justify-center shrink-0">
                  <Layers className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#5141A8] dark:text-white truncate">
                    {queuedCount} {queuedCount === 1 ? 'item' : 'items'} ready to review
                  </p>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300">
                    Open queue to preview, add more, or send
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#7958F5] shrink-0" />
            </button>
          </div>
        )}

        {/* Option Cards */}
        <div className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {actions.map(action => {
            const Icon = action.icon;
            return (
              <button
                key={action.id}
                type="button"
                onClick={action.onClick}
                data-testid={`media-option-${action.id}`}
                className="min-h-[60px] w-full px-3.5 py-3 rounded-2xl border border-slate-200/90 dark:border-[#2B2363] bg-slate-50/70 dark:bg-[#130F35]/60 hover:bg-white dark:hover:bg-[#221B54] hover:border-[#7958F5]/60 active:scale-[0.99] transition-all flex items-center gap-3.5 text-left cursor-pointer"
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${action.iconBg}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                    {action.label}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                    {action.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Honest Capability Note */}
        <div className="px-5 pb-4 text-[11px] text-slate-500 dark:text-slate-400 flex items-center justify-between gap-2 border-t border-slate-100 dark:border-[#2B2363]/70 pt-3">
          <span>
            Up to 15 MB per file · Tip: Use <strong>Add More</strong> in preview if your device picker selects 1 item at a time.
          </span>
        </div>
      </div>
    </div>
  );
};
