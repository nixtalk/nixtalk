import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  hideHeader?: boolean;
  noPadding?: boolean;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  description,
  children,
  footer,
  maxWidth = 'md',
  hideHeader = false,
  noPadding = false,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const widthClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    '2xl': 'max-w-2xl',
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-sm transition-opacity"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className={`relative w-full ${widthClasses[maxWidth]} max-h-[92dvh] sm:max-h-[88dvh] flex flex-col bg-white dark:bg-[#18143F] rounded-t-2xl sm:rounded-3xl border border-b-0 sm:border-b border-slate-200 dark:border-[#2B2363] shadow-2xl overflow-hidden transition-transform animate-in fade-in slide-in-from-bottom-4 sm:zoom-in-95 duration-150`}
        onClick={e => e.stopPropagation()}
      >
        {/* Mobile Sheet Grab Affordance */}
        <div className="sm:hidden flex justify-center pt-2.5 pb-1 shrink-0" aria-hidden="true">
          <div className="w-10 h-1 rounded-full bg-slate-300 dark:bg-[#2B2363]" />
        </div>

        {/* Optional Header */}
        {!hideHeader && (
          <div className="flex items-start justify-between gap-2 px-4 py-3 sm:p-5 border-b border-slate-100 dark:border-[#2B2363]/80 shrink-0">
            <div className="min-w-0 flex-1">
              <h3 className="text-base sm:text-lg font-semibold text-[#25213D] dark:text-white tracking-tight break-words">
                {title}
              </h3>
              {description && (
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {description}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 -mr-1.5 rounded-xl text-slate-400 hover:text-[#25213D] dark:hover:text-white hover:bg-[#F5F3FF] dark:hover:bg-[#221B54] transition-colors cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center shrink-0"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Scrollable Content */}
        <div className={`flex-1 min-h-0 overflow-y-auto scroll-touch ${noPadding ? 'p-0' : 'p-4 sm:p-5'} ${!footer && !noPadding ? 'pb-safe' : ''}`}>
          {children}
        </div>

        {/* Footer */}
        {footer && (
          <div className="flex items-center justify-end gap-3 p-4 pb-safe bg-slate-50/70 dark:bg-[#130F35]/70 border-t border-slate-100 dark:border-[#2B2363]/80 shrink-0">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};
