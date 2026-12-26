import React, { useEffect } from 'react';
import { X, MessageSquare, HelpCircle, LayoutGrid } from 'lucide-react';
import { AnimatedNixRobot } from './AnimatedNixRobot';
import { Button } from '../common/Button';

interface NixCoachIntroPopoverProps {
  open: boolean;
  onClose: () => void;
  activeModeLabel?: string;
  activeModeDescription?: string;
  targetLanguage: string;
  explanationLanguage?: string;
  personalityLabel?: string;
  levelLabel: string;
  onStartChat: () => void;
  onOpenHelp: () => void;
  onOpenDashboard: () => void;
}

export const NixCoachIntroPopover: React.FC<NixCoachIntroPopoverProps> = ({
  open,
  onClose,
  targetLanguage,
  explanationLanguage,
  personalityLabel,
  levelLabel,
  onStartChat,
  onOpenHelp,
  onOpenDashboard,
}) => {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const effectiveExplain = explanationLanguage || 'English';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#100D2B]/35 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="nixcoach-intro-title"
    >
      <div
        onClick={e => e.stopPropagation()}
        className="w-full max-w-sm rounded-2xl bg-white dark:bg-[#161238] border border-slate-200/90 dark:border-[#2A225E] shadow-xl p-5 space-y-4"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="shrink-0">
              <AnimatedNixRobot state="welcome" size="sm" interactive={false} />
            </div>
            <div className="min-w-0">
              <h2
                id="nixcoach-intro-title"
                className="text-[16px] font-semibold tracking-tight text-[#1B1636] dark:text-white leading-snug"
              >
                Hi, I&apos;m NixCoach
              </h2>
              <p className="text-[12px] text-slate-500 dark:text-slate-400 truncate">
                {targetLanguage} · {levelLabel}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close NixCoach introduction"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-[#1B1636] dark:hover:text-white hover:bg-[#F3F0FF] dark:hover:bg-[#221B54] cursor-pointer shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7551E8]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-[13.5px] leading-relaxed text-slate-600 dark:text-slate-300">
          Just tell me what you want to learn in your own words — I adapt automatically to grammar
          help, writing feedback, translation, speaking practice, quizzes, and exam prep.
        </p>

        <div className="rounded-xl bg-[#FAF8FF] dark:bg-[#1D1847] border border-[#7551E8]/15 dark:border-[#2F276B] px-3.5 py-2.5 space-y-0.5">
          <div className="text-[12px] font-semibold text-[#5B36D6] dark:text-[#C8B9FF]">
            {targetLanguage} practice · {effectiveExplain} explanations
          </div>
          <p className="text-[12px] text-slate-600 dark:text-slate-300 leading-snug">
            Personality: {personalityLabel || 'Teacher'} · Change anytime in Coach Settings.
          </p>
        </div>

        <ul className="space-y-1.5 text-[12.5px] text-slate-600 dark:text-slate-300">
          <li>· Try &ldquo;Correct my grammar&rdquo; or &ldquo;Check this SMS&rdquo;.</li>
          <li>· Tap the microphone icon to practice speaking with voice input.</li>
          <li>· Use Listen, Explain, and Copy on any reply for deeper study.</li>
        </ul>

        <div className="flex items-center justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenDashboard();
            }}
            className="h-9 px-3 rounded-lg text-[12.5px] font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#221B54] inline-flex items-center gap-1.5 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7551E8]"
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>Overview</span>
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenHelp();
            }}
            className="h-9 px-3 rounded-lg text-[12.5px] font-medium text-[#5B36D6] dark:text-[#C8B9FF] hover:bg-[#F3F0FF] dark:hover:bg-[#221B54] inline-flex items-center gap-1.5 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7551E8]"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Help</span>
          </button>
          <Button
            variant="primary"
            size="sm"
            leftIcon={<MessageSquare className="w-3.5 h-3.5" />}
            onClick={() => {
              onClose();
              onStartChat();
            }}
          >
            Start Chat
          </Button>
        </div>
      </div>
    </div>
  );
};
