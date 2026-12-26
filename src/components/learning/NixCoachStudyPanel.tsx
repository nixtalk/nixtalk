import React, { useEffect } from 'react';
import {
  Calendar,
  Target,
  BookMarked,
  AlignLeft,
  BookmarkCheck,
  Edit2,
  X,
  ChevronRight,
  CheckCircle2,
  ClipboardCheck,
} from 'lucide-react';
import { NIX_COACH_MODE_ITEMS, NixCoachView } from './NixCoachSidebar';
import type { TeachingModeId } from '../../lib/learningService';

interface NixCoachStudyPanelProps {
  isOpen: boolean;
  onClose: () => void;
  topic: string;
  scenarioTitle?: string | null;
  currentLessonTitle?: string | null;
  targetLanguage: string;
  explanationLanguage?: string;
  personalityLabel?: string;
  levelLabel: string;
  activeMode?: TeachingModeId;
  learningObjectives: string[];
  sessionMessageCount: number;
  canSaveSession: boolean;
  courseCompletedLessons: number;
  courseTotalLessons: number;
  streakDays: number;
  todayMinutes: number;
  dailyGoalMinutes?: number;
  vocabMastered: number;
  vocabTotal: number;
  vocabDue: number;
  grammarFocusTitle?: string | null;
  grammarFocusMeta?: string | null;
  suggestedExercises: Array<{
    id: string;
    label: string;
    meta?: string;
    onClick: () => void;
  }>;
  onEditSession: () => void;
  onOpenView: (view: NixCoachView) => void;
  onSaveSession: () => void;
}

export const NixCoachStudyPanel: React.FC<NixCoachStudyPanelProps> = ({
  isOpen,
  onClose,
  topic,
  scenarioTitle,
  currentLessonTitle,
  targetLanguage,
  explanationLanguage,
  personalityLabel,
  levelLabel,
  activeMode = 'auto',
  learningObjectives,
  sessionMessageCount,
  canSaveSession,
  courseCompletedLessons,
  courseTotalLessons,
  streakDays,
  todayMinutes,
  dailyGoalMinutes = 20,
  vocabMastered,
  vocabTotal,
  vocabDue,
  grammarFocusTitle,
  grammarFocusMeta,
  suggestedExercises,
  onEditSession,
  onOpenView,
  onSaveSession,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && typeof window !== 'undefined' && window.innerWidth < 1280) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const modeMeta = NIX_COACH_MODE_ITEMS.find(m => m.id === activeMode) || NIX_COACH_MODE_ITEMS[0];
  const safeGoal = Math.max(1, dailyGoalMinutes);
  const safeToday = Math.max(0, Math.round(todayMinutes));
  const goalPct = Math.min(100, Math.round((safeToday / safeGoal) * 100));
  const coursePct =
    courseTotalLessons > 0
      ? Math.min(100, Math.round((courseCompletedLessons / courseTotalLessons) * 100))
      : 0;
  const vocabPct = vocabTotal > 0 ? Math.min(100, Math.round((vocabMastered / vocabTotal) * 100)) : 0;

  const displayLesson = scenarioTitle || currentLessonTitle || topic;
  const lessonHeading = scenarioTitle
    ? 'Active scenario'
    : currentLessonTitle
    ? 'Current lesson'
    : 'Practice topic';

  const panelContent = (
    <div className="flex flex-col h-full bg-white dark:bg-[#141033] text-[#1B1636] dark:text-slate-100">
      {/* Header */}
      <div className="h-[60px] px-4 border-b border-slate-200/80 dark:border-[#251E54] flex items-center justify-between shrink-0">
        <span className="text-[13.5px] font-semibold text-[#1B1636] dark:text-white">
          Study Panel
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Collapse study panel"
          className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-[#1B1636] dark:hover:text-white hover:bg-[#F3F0FF] dark:hover:bg-[#1E184A] cursor-pointer transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Scrollable Sections separated cleanly by hairlines */}
      <div className="flex-1 min-h-0 overflow-y-auto px-4 py-4 space-y-5 scroll-touch">
        {/* Current Lesson */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h3 className="text-[11px] font-semibold tracking-wider uppercase text-slate-400 dark:text-slate-500">
              {lessonHeading}
            </h3>
            <button
              type="button"
              onClick={onEditSession}
              className="inline-flex items-center gap-1 text-[12px] font-medium text-[#7551E8] dark:text-[#C8B9FF] hover:underline cursor-pointer"
            >
              <Edit2 className="w-3 h-3" />
              <span>Edit</span>
            </button>
          </div>

          <div className="text-[13.5px] font-semibold text-[#1B1636] dark:text-white leading-snug break-words">
            {displayLesson}
          </div>

          <div className="grid grid-cols-2 gap-3 text-[12.5px] pt-0.5">
            <div>
              <div className="text-[11px] text-slate-400 dark:text-slate-500">Learning</div>
              <div className="font-medium text-[#1B1636] dark:text-slate-100 truncate">
                {targetLanguage}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400 dark:text-slate-500">Explanations</div>
              <div className="font-medium text-[#7551E8] dark:text-[#C8B9FF] truncate">
                {explanationLanguage || 'English'}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-[12.5px]">
            <div>
              <div className="text-[11px] text-slate-400 dark:text-slate-500">Level</div>
              <div className="font-medium text-[#1B1636] dark:text-slate-100 truncate">{levelLabel}</div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400 dark:text-slate-500">Personality</div>
              <div className="font-medium text-[#1B1636] dark:text-slate-100 truncate">
                {personalityLabel || 'Teacher'}
              </div>
            </div>
          </div>
        </section>

        {/* Learning Objectives */}
        <section className="pt-4 border-t border-slate-200/80 dark:border-[#251E54] space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-[11px] font-semibold tracking-wider uppercase text-slate-400 dark:text-slate-500">
              Learning Objectives
            </h3>
            <button
              type="button"
              onClick={() => onOpenView('saved_items')}
              className="text-[11.5px] font-medium text-[#7551E8] dark:text-[#C8B9FF] hover:underline cursor-pointer"
            >
              Manage
            </button>
          </div>
          {learningObjectives.length > 0 ? (
            <ul className="space-y-1.5">
              {learningObjectives.slice(0, 3).map((obj, idx) => (
                <li
                  key={`${obj}_${idx}`}
                  className="flex items-start gap-2 text-[12.5px] text-slate-600 dark:text-slate-300 leading-snug"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#7551E8] dark:text-[#B9A4FF] shrink-0 mt-0.5" />
                  <span className="break-words">{obj}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-[12px] text-slate-400 dark:text-slate-500 leading-relaxed">
              No objectives saved yet. Add your learning goals in Saved Items or start a Study Plan.
            </p>
          )}
        </section>

        {/* Daily Goal & Vocabulary Progress */}
        <section className="pt-4 border-t border-slate-200/80 dark:border-[#251E54] space-y-3.5">
          <h3 className="text-[11px] font-semibold tracking-wider uppercase text-slate-400 dark:text-slate-500">
            Daily Goal &amp; Vocabulary
          </h3>

          <div className="space-y-1.5">
            <div className="flex items-baseline justify-between gap-2 text-[12.5px]">
              <span className="text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5 text-[#7551E8]" />
                <span>Daily goal</span>
              </span>
              <span className="font-semibold text-[#7551E8] dark:text-[#C8B9FF] tabular-nums">
                {safeToday}/{safeGoal} min
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-[#ECE8FA] dark:bg-[#251E54] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#7551E8] transition-all duration-300"
                style={{ width: `${goalPct}%` }}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-baseline justify-between gap-2 text-[12.5px]">
              <span className="text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                <BookMarked className="w-3.5 h-3.5 text-[#7551E8]" />
                <span>Vocabulary</span>
              </span>
              <span className="font-semibold text-[#1B1636] dark:text-white tabular-nums">
                {vocabTotal > 0 ? `${vocabMastered}/${vocabTotal}` : '0 saved'}
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-[#ECE8FA] dark:bg-[#251E54] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#7551E8] transition-all duration-300"
                style={{ width: `${vocabPct}%` }}
              />
            </div>
            {vocabDue > 0 && (
              <div className="text-[11.5px] text-slate-500 dark:text-slate-400 tabular-nums">
                {vocabDue} word{vocabDue === 1 ? '' : 's'} due for review
              </div>
            )}
          </div>
        </section>

        {/* Grammar Focus */}
        <section className="pt-4 border-t border-slate-200/80 dark:border-[#251E54] space-y-1.5">
          <h3 className="text-[11px] font-semibold tracking-wider uppercase text-slate-400 dark:text-slate-500">
            Grammar Focus
          </h3>
          {grammarFocusTitle ? (
            <div className="flex items-start gap-2 pt-0.5">
              <AlignLeft className="w-3.5 h-3.5 text-[#7551E8] shrink-0 mt-0.5" />
              <div className="min-w-0">
                <div className="text-[13px] font-medium text-[#1B1636] dark:text-white leading-snug break-words">
                  {grammarFocusTitle}
                </div>
                {grammarFocusMeta && (
                  <div className="text-[11.5px] text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                    {grammarFocusMeta}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <p className="text-[12px] text-slate-400 dark:text-slate-500 leading-relaxed">
              No weak grammar topics flagged yet. Complete a grammar lesson or quiz to personalize focus.
            </p>
          )}
        </section>

        {/* Suggested Exercises */}
        <section className="pt-4 border-t border-slate-200/80 dark:border-[#251E54] space-y-2">
          <h3 className="text-[11px] font-semibold tracking-wider uppercase text-slate-400 dark:text-slate-500">
            Suggested Exercises
          </h3>
          <div className="space-y-0.5">
            {suggestedExercises.map(item => (
              <button
                key={item.id}
                type="button"
                onClick={item.onClick}
                className="w-full min-h-[38px] px-2.5 py-1.5 rounded-lg flex items-center justify-between gap-2 text-[12.5px] font-medium text-slate-700 dark:text-slate-200 hover:bg-[#F3F0FF] dark:hover:bg-[#1E184A] cursor-pointer transition-colors text-left"
              >
                <span className="flex items-center gap-2 min-w-0">
                  <ClipboardCheck className="w-3.5 h-3.5 text-[#7551E8] dark:text-[#B9A4FF] shrink-0" />
                  <span className="truncate">{item.label}</span>
                </span>
                <span className="flex items-center gap-1 shrink-0 text-[11px] text-slate-400 dark:text-slate-500">
                  {item.meta && <span>{item.meta}</span>}
                  <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Session Progress */}
        <section className="pt-4 border-t border-slate-200/80 dark:border-[#251E54] space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-[11px] font-semibold tracking-wider uppercase text-slate-400 dark:text-slate-500">
              Session Progress
            </h3>
            <button
              type="button"
              onClick={() => onOpenView('progress')}
              className="text-[11.5px] font-medium text-[#7551E8] dark:text-[#C8B9FF] hover:underline cursor-pointer"
            >
              Details
            </button>
          </div>

          <div className="space-y-2 text-[12.5px]">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-slate-600 dark:text-slate-300">Messages this chat</span>
              <span className="font-semibold text-[#1B1636] dark:text-white tabular-nums">
                {sessionMessageCount}
              </span>
            </div>
            <div className="space-y-1">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-slate-600 dark:text-slate-300">Course progress</span>
                <span className="font-semibold text-[#1B1636] dark:text-white tabular-nums">
                  {courseCompletedLessons}/{courseTotalLessons}
                </span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-[#ECE8FA] dark:bg-[#251E54] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#7551E8] transition-all duration-300"
                  style={{ width: `${coursePct}%` }}
                />
              </div>
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-slate-600 dark:text-slate-300">Learning streak</span>
              <span className="font-semibold text-[#1B1636] dark:text-white tabular-nums">
                {streakDays} day{streakDays === 1 ? '' : 's'}
              </span>
            </div>
          </div>

          <button
            type="button"
            disabled={!canSaveSession}
            onClick={onSaveSession}
            className="w-full h-9 px-3 rounded-lg border border-slate-200 dark:border-[#2B2361] bg-[#F7F6FC] dark:bg-[#1C1742] hover:border-[#7551E8] text-[12.5px] font-medium text-[#1B1636] dark:text-white disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer inline-flex items-center justify-center gap-1.5 transition-colors"
          >
            <BookmarkCheck className="w-3.5 h-3.5 text-[#7551E8]" />
            <span>Save Session</span>
          </button>

          <div className="flex items-center justify-between pt-0.5 text-[11.5px]">
            <button
              type="button"
              onClick={() => onOpenView('study_plan')}
              className="text-slate-500 dark:text-slate-400 hover:text-[#7551E8] dark:hover:text-[#C8B9FF] inline-flex items-center gap-1 cursor-pointer"
            >
              <Calendar className="w-3 h-3" />
              <span>Study Plan</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenView('my_chats')}
              className="text-slate-500 dark:text-slate-400 hover:text-[#7551E8] dark:hover:text-[#C8B9FF] cursor-pointer"
            >
              Chat History
            </button>
          </div>
        </section>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Docked Study Panel */}
      <aside className="hidden xl:flex flex-col w-[284px] shrink-0 h-full border-l border-slate-200/80 dark:border-[#251E54]">
        {panelContent}
      </aside>

      {/* Tablet / Mobile Drawer Overlay */}
      <div
        className="fixed inset-0 z-50 xl:hidden flex justify-end"
        role="dialog"
        aria-modal="true"
        aria-label="Study Panel"
      >
        <div
          className="fixed inset-0 bg-slate-950/40 backdrop-blur-[1px]"
          onClick={onClose}
          aria-hidden="true"
        />
        <aside className="relative z-10 w-[300px] max-w-[88vw] h-full border-l border-slate-200 dark:border-[#251E54] shadow-2xl">
          {panelContent}
        </aside>
      </div>
    </>
  );
};
