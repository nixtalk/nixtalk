import React, { useState } from 'react';
import { Sparkles, Info, X, ChevronRight } from 'lucide-react';

interface NoticeBannerProps {
  onOpenRoadmap?: () => void;
}

export const NoticeBanner: React.FC<NoticeBannerProps> = ({ onOpenRoadmap }) => {
  const [dismissed, setDismissed] = useState(() => {
    try {
      return localStorage.getItem('nixtalk-roadmap-banner-dismissed') === 'true';
    } catch {
      return false;
    }
  });

  const handleDismiss = () => {
    setDismissed(true);
    try {
      localStorage.setItem('nixtalk-roadmap-banner-dismissed', 'true');
    } catch {
      // ignore
    }
  };

  if (dismissed) return null;

  return (
    <div className="hidden md:flex bg-gradient-to-r from-[#7958F5]/10 via-[#3878F6]/10 to-[#7958F5]/10 border-b border-[#7958F5]/20 px-4 py-2 items-center justify-between text-xs text-slate-700 dark:text-slate-300 shrink-0">
      <div className="flex items-center gap-2 overflow-hidden">
        <span className="inline-flex items-center gap-1 font-semibold text-[#7958F5] dark:text-[#a085ff] shrink-0">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Stage 5 of 5</span>
        </span>
        <span className="hidden sm:inline text-slate-400">·</span>
        <span className="truncate">
          AI Language Coach, Personal Spaced-Repetition Vocabulary, Learning Plans, and Full Quality Assurance live!
        </span>
      </div>

      <div className="flex items-center gap-3 shrink-0 ml-2">
        {onOpenRoadmap && (
          <button
            onClick={onOpenRoadmap}
            className="inline-flex items-center gap-1 font-medium text-[#7958F5] dark:text-[#a085ff] hover:underline cursor-pointer"
          >
            <span>Roadmap</span>
            <ChevronRight className="w-3 h-3" />
          </button>
        )}
        <button
          onClick={handleDismiss}
          className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer p-0.5 rounded"
          aria-label="Dismiss banner"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
