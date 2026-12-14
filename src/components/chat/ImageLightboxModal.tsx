import React, { useEffect, useRef, useState } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Download,
  ExternalLink,
} from 'lucide-react';

export interface LightboxImageItem {
  url: string;
  name?: string;
  senderName?: string;
  messageId?: string;
}

interface ImageLightboxModalProps {
  images: LightboxImageItem[];
  currentIndex: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}

export const ImageLightboxModal: React.FC<ImageLightboxModalProps> = ({
  images,
  currentIndex,
  onIndexChange,
  onClose,
}) => {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const dragStartRef = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);

  const safeIndex =
    images.length > 0 ? Math.min(Math.max(0, currentIndex), images.length - 1) : 0;
  const activeImage = images[safeIndex];

  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, [safeIndex, activeImage?.url]);

  const canGoPrev = safeIndex > 0;
  const canGoNext = safeIndex < images.length - 1;

  const goPrev = () => {
    if (canGoPrev) onIndexChange(safeIndex - 1);
  };

  const goNext = () => {
    if (canGoNext) onIndexChange(safeIndex + 1);
  };

  useEffect(() => {
    if (!activeImage) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') goPrev();
      else if (e.key === 'ArrowRight') goNext();
      else if (e.key === '+' || e.key === '=') {
        setZoom(z => Math.min(3, Number((z + 0.5).toFixed(2))));
      } else if (e.key === '-') {
        setZoom(z => {
          const next = Math.max(1, Number((z - 0.5).toFixed(2)));
          if (next === 1) setPan({ x: 0, y: 0 });
          return next;
        });
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeImage, safeIndex, images.length]);

  if (!activeImage) return null;

  const handleToggleDoubleTapZoom = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (zoom > 1) {
      setZoom(1);
      setPan({ x: 0, y: 0 });
    } else {
      setZoom(2);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    const t = e.touches[0];
    if (zoom > 1) {
      dragStartRef.current = { x: t.clientX, y: t.clientY, panX: pan.x, panY: pan.y };
    } else {
      touchStartRef.current = { x: t.clientX, y: t.clientY };
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (zoom > 1 && dragStartRef.current && e.touches.length === 1) {
      const t = e.touches[0];
      setPan({
        x: dragStartRef.current.panX + (t.clientX - dragStartRef.current.x),
        y: dragStartRef.current.panY + (t.clientY - dragStartRef.current.y),
      });
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    dragStartRef.current = null;
    if (zoom === 1 && touchStartRef.current && e.changedTouches.length === 1) {
      const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
      const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        if (dx < 0) goNext();
        else goPrev();
      }
    }
    touchStartRef.current = null;
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.25 : -0.25;
    setZoom(prev => {
      const next = Math.min(3, Math.max(1, Number((prev + delta).toFixed(2))));
      if (next === 1) setPan({ x: 0, y: 0 });
      return next;
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col animate-in fade-in duration-150"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
    >
      {/* Top Toolbar */}
      <div
        className="px-3 sm:px-5 py-3 flex items-center justify-between gap-2 border-b border-white/10 text-white shrink-0 z-20"
        onClick={e => e.stopPropagation()}
      >
        <div className="min-w-0">
          <p className="text-sm font-semibold truncate">
            {activeImage.name || 'Image'}
          </p>
          <p className="text-[11px] text-white/65 tabular-nums">
            {activeImage.senderName ? `${activeImage.senderName} · ` : ''}
            {images.length > 1 ? `${safeIndex + 1} of ${images.length}` : 'Photo'}
            {zoom > 1 ? ` · ${Math.round(zoom * 100)}%` : ''}
          </p>
        </div>

        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              setZoom(z => {
                const next = Math.max(1, Number((z - 0.5).toFixed(2)));
                if (next === 1) setPan({ x: 0, y: 0 });
                return next;
              });
            }}
            disabled={zoom <= 1}
            aria-label="Zoom out"
            title="Zoom out"
            className="min-w-[40px] min-h-[40px] sm:min-w-[44px] sm:min-h-[44px] flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-35 text-white cursor-pointer"
          >
            <ZoomOut className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => {
              setZoom(1);
              setPan({ x: 0, y: 0 });
            }}
            disabled={zoom === 1}
            aria-label="Reset zoom"
            title="Reset zoom"
            className="min-h-[40px] sm:min-h-[44px] px-2.5 flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-35 text-white text-xs font-semibold tabular-nums cursor-pointer"
          >
            {zoom === 1 ? '100%' : <RotateCcw className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setZoom(z => Math.min(3, Number((z + 0.5).toFixed(2))))}
            disabled={zoom >= 3}
            aria-label="Zoom in"
            title="Zoom in"
            className="min-w-[40px] min-h-[40px] sm:min-w-[44px] sm:min-h-[44px] flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-35 text-white cursor-pointer"
          >
            <ZoomIn className="w-4 h-4" />
          </button>

          <a
            href={activeImage.url}
            download={activeImage.name || 'image.jpg'}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Download or open original image"
            title="Download / Open"
            className="min-w-[40px] min-h-[40px] sm:min-w-[44px] sm:min-h-[44px] flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 text-white"
          >
            <Download className="w-4 h-4" />
          </a>

          <a
            href={activeImage.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open original in new tab"
            title="Open in new tab"
            className="hidden sm:flex min-w-[44px] min-h-[44px] items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 text-white"
          >
            <ExternalLink className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close image viewer"
            title="Close viewer"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-white/15 hover:bg-white/25 text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Viewport */}
      <div
        className="flex-1 min-h-0 relative flex items-center justify-center overflow-hidden p-2 sm:p-6 select-none"
        onClick={e => e.stopPropagation()}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onWheel={handleWheel}
      >
        {canGoPrev && (
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous image"
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 min-w-[44px] min-h-[44px] rounded-full bg-black/60 hover:bg-black/85 border border-white/15 text-white flex items-center justify-center shadow-lg cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}

        <img
          src={activeImage.url}
          alt={activeImage.name || 'Enlarged media'}
          referrerPolicy="no-referrer"
          onDoubleClick={handleToggleDoubleTapZoom}
          draggable={false}
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transition: dragStartRef.current ? 'none' : 'transform 160ms ease-out',
          }}
          className="max-h-[82vh] max-w-full object-contain rounded-xl shadow-2xl cursor-zoom-in"
        />

        {canGoNext && (
          <button
            type="button"
            onClick={goNext}
            aria-label="Next image"
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 min-w-[44px] min-h-[44px] rounded-full bg-black/60 hover:bg-black/85 border border-white/15 text-white flex items-center justify-center shadow-lg cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* Thumbnail Strip for multi-image chats */}
      {images.length > 1 && (
        <div
          className="px-4 py-2.5 pb-safe border-t border-white/10 bg-black/70 flex items-center justify-center gap-2 overflow-x-auto shrink-0"
          onClick={e => e.stopPropagation()}
        >
          {images.map((img, idx) => (
            <button
              key={`${img.messageId || img.url}_${idx}`}
              type="button"
              onClick={() => onIndexChange(idx)}
              aria-label={`View image ${idx + 1}`}
              className={`w-12 h-12 rounded-lg overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                idx === safeIndex
                  ? 'border-[#7958F5] scale-105 opacity-100'
                  : 'border-transparent opacity-55 hover:opacity-90'
              }`}
            >
              <img
                src={img.url}
                alt={img.name || `Image ${idx + 1}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
