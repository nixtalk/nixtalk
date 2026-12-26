import React from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  History,
  Layers,
  MessageSquare,
  PenLine,
  RefreshCw,
  Sliders,
  SlidersHorizontal,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import {
  AcademyCourseLevelId,
  AcademyDestinationId,
  AcademyProgressSummary,
  ExamTrackId,
  UnifiedLearningDashboard,
} from '../../types/englishAcademy';
import { PersonalLearningPlan } from '../../lib/personalTeacherEngine';
import { AdaptiveLearningSnapshot } from '../../lib/adaptiveLearningEngine';
import { EXAM_PREP_TRACKS } from '../../lib/examPrepCurriculum';
import { Button } from '../common/Button';
import {
  GeneralEnglishIllustration,
  IeltsIllustration,
  LearningHeroIllustration,
  PteIllustration,
  ThirtyDayIllustration,
} from './LearningHomeVisuals';

interface LearningHomeViewProps {
  displayName?: string;
  coachLanguage: string;
  coachLevelLabel: string;
  academyLevel: AcademyCourseLevelId;
  explanationLanguage: string;
  progressSummary: AcademyProgressSummary;
  unifiedDashboard: UnifiedLearningDashboard;
  adaptiveSnapshot: AdaptiveLearningSnapshot;
  latestDailyPlan: PersonalLearningPlan | null;
  savedVocabCount: number;
  onOpenLanguageSettings: () => void;
  onAskAITeacher: (initialPrompt?: string) => void;
  onOpenTodayPlan: () => void;
  onResumeLastAccessed: () => void;
  onOpenAcademyDestination: (dest: AcademyDestinationId | 'overview') => void;
  onOpenExamTrack: (trackId: ExamTrackId) => void;
  onOpenWritingPractice: () => void;
  onOpenSentenceDrills?: () => void;
  onOpenVocabularyNotebook: () => void;
  onOpenVocabRevision: () => void;
  onOpenProgressDashboard: (subtab?: 'overview' | 'quizzes' | 'adaptive' | 'exams') => void;
  onOpenWeakTopic: (topicId: string) => void;
}

export const LearningHomeView: React.FC<LearningHomeViewProps> = ({
  displayName,
  coachLanguage,
  coachLevelLabel,
  explanationLanguage,
  progressSummary,
  unifiedDashboard,
  adaptiveSnapshot,
  latestDailyPlan,
  savedVocabCount,
  onOpenLanguageSettings,
  onAskAITeacher,
  onOpenTodayPlan,
  onResumeLastAccessed,
  onOpenAcademyDestination,
  onOpenExamTrack,
  onOpenWritingPractice,
  onOpenSentenceDrills,
  onOpenVocabularyNotebook,
  onOpenVocabRevision,
  onOpenProgressDashboard,
  onOpenWeakTopic,
}) => {
  const [showEnglishCoursesSection, setShowEnglishCoursesSection] = React.useState(false);
  const firstName = (displayName || '').trim().split(/\s+/)[0] || '';
  const isEnglishTarget = (coachLanguage || 'English').trim().toLowerCase() === 'english';
  const planTotal = latestDailyPlan?.activities?.length || 0;
  const planDone = latestDailyPlan?.activities?.filter(a => a.status === 'completed').length || 0;
  const lastAccessed = progressSummary.lastAccessedItem;

  const ieltsAcSummary = unifiedDashboard.examPrep.tracks.find(
    t => t.trackId === 'ielts_academic'
  );
  const ieltsGtSummary = unifiedDashboard.examPrep.tracks.find(
    t => t.trackId === 'ielts_general'
  );
  const pteSummary = unifiedDashboard.examPrep.tracks.find(t => t.trackId === 'pte_academic');

  const topWeakTopic = adaptiveSnapshot.weakTopics[0] || null;
  const hasRealWeakTopics =
    adaptiveSnapshot.weakTopics.length > 0 || adaptiveSnapshot.repeatedMistakes.length > 0;

  const hasAnyLearningActivity = Boolean(
    progressSummary.totalAcademyCompleted > 0 ||
      savedVocabCount > 0 ||
      lastAccessed ||
      unifiedDashboard.overall.lessonsCompleted > 0 ||
      unifiedDashboard.overall.lessonsInProgress > 0 ||
      unifiedDashboard.overall.averageQuizScore !== null ||
      unifiedDashboard.overall.quizAttemptsCount > 0 ||
      unifiedDashboard.overall.vocabTotal > 0 ||
      hasRealWeakTopics
  );

  const continueProgressPercent =
    lastAccessed?.moduleProgressTotal && lastAccessed.moduleProgressTotal > 0
      ? Math.round(
          ((lastAccessed.moduleProgressCompleted || 0) / lastAccessed.moduleProgressTotal) * 100
        )
      : null;

  const dueVocabCount = unifiedDashboard.overall.vocabDueCount;

  const quickPracticeItems = [
    {
      id: 'vocab_review',
      label: 'Vocabulary Review',
      meta:
        dueVocabCount > 0
          ? `${dueVocabCount} due for review`
          : savedVocabCount > 0
          ? `${savedVocabCount} saved · Word Bank`
          : 'Search, learn & speak words',
      icon: Layers,
      onClick: onOpenVocabularyNotebook,
    },
    {
      id: 'sentence_drills',
      label: 'Sentence Drills',
      meta: isEnglishTarget
        ? 'Interactive grammar & audio drills'
        : `${coachLanguage} sentence & audio drills`,
      icon: Sliders,
      onClick: onOpenSentenceDrills || (() => onOpenAcademyDestination('grammar')),
    },
    {
      id: 'writing_feedback',
      label: 'Writing Feedback',
      meta: 'Paragraph craft & AI evaluation',
      icon: PenLine,
      onClick: onOpenWritingPractice,
    },
    {
      id: 'ask_ai_teacher',
      label: 'Ask AI Teacher',
      meta: 'Guided conversation & answers',
      icon: MessageSquare,
      onClick: () => onAskAITeacher(),
    },
  ];

  const ieltsAcTasks = ieltsAcSummary?.tasksCompleted || 0;
  const ieltsGtTasks = ieltsGtSummary?.tasksCompleted || 0;
  const pteTasks = pteSummary?.tasksCompleted || 0;

  return (
    <div className="flex-1 min-h-0 overflow-y-auto scroll-touch px-4 py-4 sm:px-6 sm:py-5 lg:px-8 lg:py-6">
      <div className="max-w-6xl mx-auto w-full space-y-6 sm:space-y-7">
        {/* ============================================================ */}
        {/* SECTION A — COMPACT ATMOSPHERIC WELCOME HERO                 */}
        {/* ============================================================ */}
        <header
          aria-labelledby="learn-overview-heading"
          className="learning-hero-enter relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#F5F3FF] via-white to-[#F5F3FF]/80 dark:from-[#1B1648] dark:via-[#18143F] dark:to-[#130F35] border border-[#E5E1FA] dark:border-[#2B2363] px-5 py-5 sm:px-6 sm:py-6"
        >
          {/* Subtle Architectural Background Accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 -right-10 w-52 h-52 rounded-full bg-[#7655F6]/8 dark:bg-[#7655F6]/15 blur-2xl"
          />

          <div className="relative grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            <div className="md:col-span-8 space-y-3 min-w-0">
              <div className="space-y-1">
                <h1
                  id="learn-overview-heading"
                  className="text-xl sm:text-2xl lg:text-[28px] font-bold text-[#25213D] dark:text-white tracking-tight text-balance"
                >
                  {firstName ? `Welcome back, ${firstName}!` : 'Welcome to NixTalk Learning'}
                </h1>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
                  Ready to improve your {coachLanguage} today?
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                <span className="font-semibold text-[#25213D] dark:text-slate-100 whitespace-nowrap">
                  Learning {coachLanguage} · {coachLevelLabel}
                </span>
                <span aria-hidden="true" className="hidden lg:inline text-slate-400 dark:text-slate-500">
                  ·
                </span>
                <span className="whitespace-nowrap">Explanation language: {explanationLanguage}</span>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <Button
                  variant="primary"
                  size="md"
                  className="min-h-[44px] bg-[#7655F6] hover:bg-[#6240E8] px-5"
                  rightIcon={<ArrowRight className="w-4 h-4" strokeWidth={2} />}
                  onClick={
                    lastAccessed && isEnglishTarget
                      ? onResumeLastAccessed
                      : !isEnglishTarget
                      ? () =>
                          onAskAITeacher(
                            `Let's start my ${coachLanguage} practice today at ${coachLevelLabel} level with explanations in ${explanationLanguage}.`
                          )
                      : () => onOpenAcademyDestination('grammar')
                  }
                >
                  {lastAccessed && isEnglishTarget ? 'Continue Learning' : 'Start Learning'}
                </Button>

                <button
                  type="button"
                  onClick={onOpenLanguageSettings}
                  className="min-h-[44px] px-3.5 py-2 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] hover:border-[#7655F6] text-xs sm:text-sm font-semibold text-[#25213D] dark:text-slate-100 inline-flex items-center gap-2 cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7655F6] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#100D2B]"
                >
                  <SlidersHorizontal className="w-4 h-4 text-[#7655F6]" strokeWidth={2} />
                  <span className="whitespace-nowrap">Language &amp; Level</span>
                </button>
              </div>
            </div>

            <div className="hidden md:flex md:col-span-4 items-center justify-end">
              <div className="w-full max-w-[208px] learning-float-gentle">
                <LearningHeroIllustration className="w-full h-auto" />
              </div>
            </div>
          </div>
        </header>

        {/* ============================================================ */}
        {/* SECTION B — CONTINUE LEARNING (COMPACT FOCUSED STRIP)        */}
        {/* ============================================================ */}
        <section aria-labelledby="continue-learning-heading">
          <div className="rounded-2xl bg-white dark:bg-[#18143F] border border-[#E5E1FA] dark:border-[#2B2363] p-4 sm:p-5">
            {lastAccessed && isEnglishTarget ? (
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-1.5 min-w-0 flex-1">
                  <p className="text-xs font-semibold text-[#7655F6] dark:text-[#b8a5ff]">
                    Continue your learning
                  </p>
                  <h2
                    id="continue-learning-heading"
                    className="text-base sm:text-lg font-bold text-[#25213D] dark:text-white tracking-tight text-balance break-words"
                  >
                    {lastAccessed.title}
                  </h2>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                    <span className="font-medium text-[#25213D] dark:text-slate-100">
                      {lastAccessed.programmeLabel ||
                        lastAccessed.destination.replace(/_/g, ' ')}
                    </span>
                    {lastAccessed.level && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>
                          {lastAccessed.level}
                          {lastAccessed.cefrReference
                            ? ` (${lastAccessed.cefrReference})`
                            : ''}
                        </span>
                      </>
                    )}
                    {lastAccessed.lessonIndexLabel && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{lastAccessed.lessonIndexLabel}</span>
                      </>
                    )}
                    {typeof lastAccessed.estimatedMinutes === 'number' && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-slate-400" strokeWidth={2} />
                          {lastAccessed.estimatedMinutes} min
                        </span>
                      </>
                    )}
                    {lastAccessed.status && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span
                          className={
                            lastAccessed.status === 'completed'
                              ? 'inline-flex items-center gap-1 font-medium text-emerald-700 dark:text-emerald-300'
                              : 'font-medium text-[#7655F6] dark:text-[#b8a5ff]'
                          }
                        >
                          {lastAccessed.status === 'completed' && (
                            <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={2} />
                          )}
                          {lastAccessed.status === 'completed' ? 'Completed' : 'In progress'}
                        </span>
                      </>
                    )}
                  </div>

                  {continueProgressPercent !== null && lastAccessed.moduleProgressTotal && (
                    <div className="pt-1 max-w-md space-y-1">
                      <div className="flex items-center justify-between text-[11px] text-slate-600 dark:text-slate-300 tabular-nums">
                        <span>
                          {lastAccessed.moduleProgressCompleted || 0} of{' '}
                          {lastAccessed.moduleProgressTotal} completed ({continueProgressPercent}%)
                        </span>
                        {latestDailyPlan && planTotal > 0 && (
                          <span>
                            Plan: {planDone}/{planTotal} done
                          </span>
                        )}
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-[#F5F3FF] dark:bg-[#130F35] overflow-hidden">
                        <div
                          className="h-full bg-[#7655F6] rounded-full transition-all duration-300"
                          style={{
                            width: `${Math.min(100, Math.max(continueProgressPercent > 0 ? 4 : 0, continueProgressPercent))}%`,
                          }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <Button
                    variant="primary"
                    size="md"
                    className="min-h-[44px] bg-[#7655F6] hover:bg-[#6240E8] px-4"
                    rightIcon={<ArrowRight className="w-4 h-4" strokeWidth={2} />}
                    onClick={onResumeLastAccessed}
                  >
                    Resume Lesson
                  </Button>
                  <button
                    type="button"
                    onClick={onOpenTodayPlan}
                    className="min-h-[44px] px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-[#7655F6] dark:hover:text-[#b8a5ff] inline-flex items-center gap-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7655F6]"
                  >
                    <Calendar className="w-4 h-4 text-[#7655F6]" strokeWidth={2} />
                    <span className="whitespace-nowrap">
                      {latestDailyPlan ? "Today's Study Plan" : 'Build Study Plan'}
                    </span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-1 min-w-0">
                  <p className="text-xs font-semibold text-[#7655F6] dark:text-[#b8a5ff]">
                    Begin your learning
                  </p>
                  <h2
                    id="continue-learning-heading"
                    className="text-base sm:text-lg font-bold text-[#25213D] dark:text-white tracking-tight text-balance"
                  >
                    Your {coachLanguage} learning journey starts here.
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                    Choose a programme below or begin with a quick level check.
                    {latestDailyPlan && planTotal > 0
                      ? ` · Today's Study Plan: ${planDone} of ${planTotal} completed`
                      : ''}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <Button
                    variant="outline"
                    size="md"
                    className="min-h-[44px] px-4"
                    leftIcon={<Sparkles className="w-4 h-4 text-[#7655F6]" strokeWidth={2} />}
                    onClick={() =>
                      onAskAITeacher(
                        `Please give me a short 5-question ${coachLanguage} level check to confirm my current CEFR level (${coachLevelLabel}).`
                      )
                    }
                  >
                    Level Check
                  </Button>
                  <button
                    type="button"
                    onClick={onOpenTodayPlan}
                    className="min-h-[44px] px-3 py-2 text-xs font-semibold text-[#7655F6] dark:text-[#b8a5ff] hover:underline inline-flex items-center gap-1.5 cursor-pointer rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7655F6]"
                  >
                    <Calendar className="w-4 h-4" strokeWidth={2} />
                    <span className="whitespace-nowrap">
                      {latestDailyPlan ? "Today's Study Plan" : 'Build Study Plan'}
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ============================================================ */}
        {/* SECTION B2 — QUICK ACCESS TO DEDICATED NIXCOACH WORKSPACE    */}
        {/* ============================================================ */}
        <section aria-labelledby="nixcoach-quick-access-heading">
          <div className="rounded-2xl bg-white dark:bg-[#141033] border border-[#E5E1FA] dark:border-[#251E54] px-4 py-4 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
            <div className="flex items-start sm:items-center gap-3.5 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-[#7551E8] text-white flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5" strokeWidth={2} />
              </div>
              <div className="min-w-0 space-y-0.5">
                <h2
                  id="nixcoach-quick-access-heading"
                  className="text-sm sm:text-base font-semibold text-[#1B1636] dark:text-white tracking-tight"
                >
                  NixCoach AI Workspace
                </h2>
                <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300">
                  Dedicated AI coaching with 8 learning modes, Study Panel, chat history, and guided feedback in {coachLanguage}.
                </p>
              </div>
            </div>
            <Button
              variant="primary"
              size="md"
              className="min-h-[42px] bg-[#7551E8] hover:bg-[#6440DA] px-4 shrink-0"
              rightIcon={<ArrowRight className="w-4 h-4" strokeWidth={2} />}
              onClick={() => onAskAITeacher()}
            >
              Open NixCoach
            </Button>
          </div>
        </section>

        {/* ============================================================ */}
        {/* SECTION C — LEARNING PROGRAMMES (TARGET-LANGUAGE FIRST)      */}
        {/* ============================================================ */}
        <section aria-labelledby="learn-programmes-heading" className="space-y-3.5">
          {!isEnglishTarget ? (
            <>
              <div className="space-y-0.5">
                <h2
                  id="learn-programmes-heading"
                  className="text-lg sm:text-xl font-bold text-[#25213D] dark:text-white tracking-tight text-balance"
                >
                  {coachLanguage} Learning Studio
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  Dedicated speaking, vocabulary, sentence practice, and feedback for {coachLanguage} ({coachLevelLabel}).
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <article className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-[#E5E1FA] dark:border-[#2B2363] flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="flex items-start gap-3.5">
                      <div className="w-12 h-12 rounded-xl bg-[#F5F3FF] dark:bg-[#221B54] text-[#7655F6] dark:text-[#b8a5ff] flex items-center justify-center shrink-0">
                        <Sparkles className="w-6 h-6" strokeWidth={1.9} />
                      </div>
                      <div className="min-w-0 space-y-0.5">
                        <h3 className="text-base font-bold text-[#25213D] dark:text-white leading-snug">
                          {coachLanguage} AI Teacher &amp; Conversation
                        </h3>
                        <p className="text-xs text-slate-600 dark:text-slate-300">
                          Guided speaking, roleplay &amp; natural corrections · Explanations in {explanationLanguage}
                        </p>
                      </div>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      Practice everyday scenarios, build fluency step by step, and save useful expressions directly to your word bank.
                    </p>
                  </div>
                  <Button
                    variant="primary"
                    size="md"
                    className="min-h-[44px] w-full justify-between px-4 bg-[#7655F6] hover:bg-[#6240E8]"
                    rightIcon={<ArrowRight className="w-4 h-4" strokeWidth={2} />}
                    onClick={() =>
                      onAskAITeacher(
                        `Help me practice ${coachLanguage} (${coachLevelLabel}) today with clear explanations in ${explanationLanguage}.`
                      )
                    }
                  >
                    Practice {coachLanguage} with AI Teacher
                  </Button>
                </article>

                <article className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200/90 dark:border-[#2B2363] flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="flex items-start gap-3.5">
                      <div className="w-12 h-12 rounded-xl bg-[#F5F3FF] dark:bg-[#221B54] text-[#7655F6] dark:text-[#b8a5ff] flex items-center justify-center shrink-0">
                        <Layers className="w-6 h-6" strokeWidth={1.9} />
                      </div>
                      <div className="min-w-0 space-y-0.5">
                        <h3 className="text-base font-bold text-[#25213D] dark:text-white leading-snug">
                          {coachLanguage} Vocabulary &amp; Drills
                        </h3>
                        <p className="text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                          {savedVocabCount > 0
                            ? `${savedVocabCount} saved words · ${dueVocabCount} due for review`
                            : 'Personal word bank, flashcards & writing feedback'}
                        </p>
                      </div>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      Review spaced-repetition flashcards, write and speak sentences, or submit short {coachLanguage} paragraphs for AI feedback.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <Button
                      variant="outline"
                      size="md"
                      className="min-h-[44px] w-full justify-between px-3.5 border-slate-200 dark:border-[#2B2363] hover:border-[#7655F6] text-[#25213D] dark:text-white text-xs sm:text-sm"
                      rightIcon={<ArrowRight className="w-3.5 h-3.5 text-[#7655F6]" strokeWidth={2} />}
                      onClick={onOpenVocabularyNotebook}
                    >
                      Word Bank
                    </Button>
                    <Button
                      variant="outline"
                      size="md"
                      className="min-h-[44px] w-full justify-between px-3.5 border-slate-200 dark:border-[#2B2363] hover:border-[#7655F6] text-[#25213D] dark:text-white text-xs sm:text-sm"
                      rightIcon={<ArrowRight className="w-3.5 h-3.5 text-[#7655F6]" strokeWidth={2} />}
                      onClick={onOpenSentenceDrills || onOpenWritingPractice}
                    >
                      Drills &amp; Writing
                    </Button>
                  </div>
                </article>
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setShowEnglishCoursesSection(prev => !prev)}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] hover:border-[#7655F6] text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>
                    {showEnglishCoursesSection
                      ? 'Hide English Academy & IELTS/PTE Courses'
                      : 'Also access English Academy, 30-Day & IELTS/PTE (English courses)'}
                  </span>
                  <ArrowRight
                    className={`w-3.5 h-3.5 text-[#7655F6] transition-transform ${
                      showEnglishCoursesSection ? 'rotate-90' : ''
                    }`}
                    strokeWidth={2}
                  />
                </button>
              </div>
            </>
          ) : (
            <div className="space-y-0.5">
              <h2
                id="learn-programmes-heading"
                className="text-lg sm:text-xl font-bold text-[#25213D] dark:text-white tracking-tight text-balance"
              >
                Learning Programmes
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                Choose General English courses or dedicated IELTS and PTE exam preparation.
              </p>
            </div>
          )}

          {(isEnglishTarget || showEnglishCoursesSection) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* 1. General English Academy */}
              <article className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200/90 dark:border-[#2B2363] hover:border-[#7655F6]/50 transition-colors duration-150 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex items-start gap-3.5">
                    <GeneralEnglishIllustration className="w-12 h-12 shrink-0" />
                    <div className="min-w-0 space-y-0.5">
                      <h3 className="text-base font-bold text-[#25213D] dark:text-white leading-snug">
                        General English Academy
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                        20 Grammar Modules · 232 Grammar Topics · Beginner to Advanced
                      </p>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Grammar, Vocabulary Builder, Speaking, Listening, Reading, and Writing skills.
                  </p>

                  {progressSummary.grammarCompleted > 0 && (
                    <div className="pt-0.5 space-y-1">
                      <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                        <span>Grammar completed</span>
                        <span className="font-semibold text-[#25213D] dark:text-white">
                          {progressSummary.grammarCompleted}/{progressSummary.grammarTotal} (
                          {progressSummary.grammarPercent}%)
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-[#F5F3FF] dark:bg-[#130F35] overflow-hidden">
                        <div
                          className="h-full bg-[#7655F6] rounded-full"
                          style={{ width: `${Math.min(100, progressSummary.grammarPercent)}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                <Button
                  variant="outline"
                  size="md"
                  className="min-h-[44px] w-full justify-between px-4 border-slate-200 dark:border-[#2B2363] hover:border-[#7655F6] hover:bg-[#F5F3FF] dark:hover:bg-[#221B54] text-[#25213D] dark:text-white"
                  rightIcon={<ArrowRight className="w-4 h-4 text-[#7655F6]" strokeWidth={2} />}
                  onClick={() => onOpenAcademyDestination('overview')}
                >
                  Explore Academy
                </Button>
              </article>

              {/* 2. 30-Day English Programme */}
              <article className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200/90 dark:border-[#2B2363] hover:border-[#7655F6]/50 transition-colors duration-150 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex items-start gap-3.5">
                    <ThirtyDayIllustration className="w-12 h-12 shrink-0" />
                    <div className="min-w-0 space-y-0.5">
                      <h3 className="text-base font-bold text-[#25213D] dark:text-white leading-snug">
                        30-Day English Programme
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                        30 Days · 90 Integrated Lessons · Open Access
                      </p>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Daily integrated lessons connecting grammar, vocabulary, speaking, and writing.
                  </p>

                  {progressSummary.thirtyDayCompleted > 0 && (
                    <div className="pt-0.5 space-y-1">
                      <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                        <span>Days completed</span>
                        <span className="font-semibold text-[#25213D] dark:text-white">
                          {progressSummary.thirtyDayCompleted}/{progressSummary.thirtyDayTotal} (
                          {progressSummary.thirtyDayPercent}%)
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-[#F5F3FF] dark:bg-[#130F35] overflow-hidden">
                        <div
                          className="h-full bg-[#7655F6] rounded-full"
                          style={{ width: `${Math.min(100, progressSummary.thirtyDayPercent)}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                <Button
                  variant="outline"
                  size="md"
                  className="min-h-[44px] w-full justify-between px-4 border-slate-200 dark:border-[#2B2363] hover:border-[#7655F6] hover:bg-[#F5F3FF] dark:hover:bg-[#221B54] text-[#25213D] dark:text-white"
                  rightIcon={<ArrowRight className="w-4 h-4 text-[#7655F6]" strokeWidth={2} />}
                  onClick={() => onOpenAcademyDestination('program_30_day')}
                >
                  Explore Programme
                </Button>
              </article>

              {/* 3. IELTS Preparation (Distinct Academic & General Training Tracks) */}
              <article className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200/90 dark:border-[#2B2363] hover:border-[#7655F6]/50 transition-colors duration-150 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex items-start gap-3.5">
                    <IeltsIllustration className="w-12 h-12 shrink-0" />
                    <div className="min-w-0 space-y-0.5">
                      <h3 className="text-base font-bold text-[#25213D] dark:text-white leading-snug">
                        IELTS Preparation
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                        Academic &amp; General Training · 5-Stage Pathway
                      </p>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Separate task banks, diagnostics, and exam practice for Academic and General Training.
                  </p>

                  {(ieltsAcTasks > 0 || ieltsGtTasks > 0) && (
                    <p className="text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                      Academic: {ieltsAcTasks}/{EXAM_PREP_TRACKS.ielts_academic.tasks.length} tasks ·
                      General Training: {ieltsGtTasks}/{EXAM_PREP_TRACKS.ielts_general.tasks.length}{' '}
                      tasks
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <Button
                    variant="outline"
                    size="md"
                    className="min-h-[44px] w-full justify-between px-3.5 border-slate-200 dark:border-[#2B2363] hover:border-[#7655F6] hover:bg-[#F5F3FF] dark:hover:bg-[#221B54] text-[#25213D] dark:text-white text-xs sm:text-sm"
                    rightIcon={<ArrowRight className="w-3.5 h-3.5 text-[#7655F6]" strokeWidth={2} />}
                    onClick={() => onOpenExamTrack('ielts_academic')}
                  >
                    IELTS Academic
                  </Button>
                  <Button
                    variant="outline"
                    size="md"
                    className="min-h-[44px] w-full justify-between px-3.5 border-slate-200 dark:border-[#2B2363] hover:border-[#7655F6] hover:bg-[#F5F3FF] dark:hover:bg-[#221B54] text-[#25213D] dark:text-white text-xs sm:text-sm"
                    rightIcon={<ArrowRight className="w-3.5 h-3.5 text-[#7655F6]" strokeWidth={2} />}
                    onClick={() => onOpenExamTrack('ielts_general')}
                  >
                    IELTS General Training
                  </Button>
                </div>
              </article>

              {/* 4. PTE Academic */}
              <article className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200/90 dark:border-[#2B2363] hover:border-[#7655F6]/50 transition-colors duration-150 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex items-start gap-3.5">
                    <PteIllustration className="w-12 h-12 shrink-0" />
                    <div className="min-w-0 space-y-0.5">
                      <h3 className="text-base font-bold text-[#25213D] dark:text-white leading-snug">
                        PTE Academic
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                        Computer-Based Assessment · 5-Stage Pathway
                      </p>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Focused computer-based speaking, writing, reading, and listening task practice.
                  </p>

                  {pteTasks > 0 && (
                    <p className="text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                      {pteTasks} of {EXAM_PREP_TRACKS.pte_academic.tasks.length} tasks completed ·{' '}
                      {pteSummary?.stagesCompleted || 0}/5 stages
                    </p>
                  )}
                </div>

                <Button
                  variant="outline"
                  size="md"
                  className="min-h-[44px] w-full justify-between px-4 border-slate-200 dark:border-[#2B2363] hover:border-[#7655F6] hover:bg-[#F5F3FF] dark:hover:bg-[#221B54] text-[#25213D] dark:text-white"
                  rightIcon={<ArrowRight className="w-4 h-4 text-[#7655F6]" strokeWidth={2} />}
                  onClick={() => onOpenExamTrack('pte_academic')}
                >
                  Explore PTE
                </Button>
              </article>
            </div>
          )}
        </section>

        {/* ============================================================ */}
        {/* SECTION D — QUICK PRACTICE (NO DUPLICATE 6-SKILL GRID)       */}
        {/* ============================================================ */}
        <section aria-labelledby="quick-practice-heading" className="space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="space-y-0.5">
              <h2
                id="quick-practice-heading"
                className="text-lg sm:text-xl font-bold text-[#25213D] dark:text-white tracking-tight text-balance"
              >
                Quick Practice
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                {isEnglishTarget
                  ? 'Jump into focused daily review, or open the Academy for all General English skills.'
                  : `Jump into focused daily ${coachLanguage} review, writing feedback, or conversation.`}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenAcademyDestination('overview')}
              className="min-h-[44px] px-3 text-xs sm:text-sm font-semibold text-[#7655F6] dark:text-[#b8a5ff] hover:underline inline-flex items-center gap-1.5 shrink-0 cursor-pointer rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7655F6]"
            >
              <span>{isEnglishTarget ? 'Explore All English Skills' : 'English Academy (Courses)'}</span>
              <ArrowRight className="w-4 h-4" strokeWidth={2} />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {quickPracticeItems.map(item => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.onClick}
                  className="group p-4 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200/90 dark:border-[#2B2363] hover:border-[#7655F6] text-left transition-colors duration-150 cursor-pointer flex items-center gap-3 min-h-[76px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7655F6] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#100D2B]"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#F5F3FF] dark:bg-[#221B54] text-[#7655F6] dark:text-[#b8a5ff] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" strokeWidth={1.9} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="text-sm font-bold text-[#25213D] dark:text-white truncate">
                        {item.label}
                      </span>
                      <ArrowRight
                        className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#7655F6] shrink-0"
                        strokeWidth={2}
                      />
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5 tabular-nums">
                      {item.meta}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* ============================================================ */}
        {/* SECTION E — RECENT LEARNING ACTIVITY                         */}
        {/* ============================================================ */}
        <section aria-labelledby="my-learning-heading" className="space-y-3.5 pb-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="space-y-0.5">
              <h2
                id="my-learning-heading"
                className="text-lg sm:text-xl font-bold text-[#25213D] dark:text-white tracking-tight text-balance"
              >
                Recent Learning Activity
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                Your recorded lessons, quiz performance, due vocabulary, and next practice focus.
              </p>
            </div>

            {hasAnyLearningActivity && (
              <button
                type="button"
                onClick={() => onOpenProgressDashboard('overview')}
                className="min-h-[44px] px-2 text-xs sm:text-sm font-semibold text-[#7655F6] dark:text-[#b8a5ff] hover:underline inline-flex items-center gap-1 shrink-0 cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7655F6]"
              >
                <span>View Full Progress</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
              </button>
            )}
          </div>

          {!hasAnyLearningActivity ? (
            <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200/90 dark:border-[#2B2363] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#F5F3FF] dark:bg-[#221B54] text-[#7655F6] dark:text-[#b8a5ff] flex items-center justify-center shrink-0">
                  <TrendingUp className="w-5 h-5" strokeWidth={1.9} />
                </div>
                <div className="space-y-0.5 min-w-0">
                  <p className="text-sm sm:text-base font-semibold text-[#25213D] dark:text-white">
                    No activity recorded yet
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                    Your learning activity will appear here as you complete lessons and practice.
                  </p>
                </div>
              </div>
              <Button
                variant="outline"
                size="md"
                className="min-h-[44px] shrink-0 border-slate-200 dark:border-[#2B2363] hover:border-[#7655F6] text-[#25213D] dark:text-white"
                rightIcon={<ArrowRight className="w-4 h-4 text-[#7655F6]" strokeWidth={2} />}
                onClick={() => onOpenAcademyDestination('grammar')}
              >
                Start First Lesson
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {/* 1. Lessons Completed */}
              <button
                type="button"
                onClick={() => onOpenProgressDashboard('overview')}
                className="p-4 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200/90 dark:border-[#2B2363] hover:border-[#7655F6] text-left transition-colors duration-150 cursor-pointer flex flex-col justify-between gap-2 min-h-[108px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7655F6]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    Lessons Completed
                  </span>
                  <TrendingUp className="w-4 h-4 text-[#7655F6] shrink-0" strokeWidth={2} />
                </div>
                <div>
                  <div className="text-lg font-bold text-[#25213D] dark:text-white tabular-nums">
                    {unifiedDashboard.overall.lessonsCompleted > 0
                      ? `${unifiedDashboard.overall.lessonsCompleted}`
                      : unifiedDashboard.overall.lessonsInProgress > 0
                      ? `${unifiedDashboard.overall.lessonsInProgress} in progress`
                      : 'Not recorded yet'}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                    {unifiedDashboard.overall.lessonsCompleted > 0
                      ? `${unifiedDashboard.overall.grammarTopicsCompleted} grammar · ${unifiedDashboard.overall.thirtyDayCompleted} 30-day`
                      : 'Complete a lesson to record'}
                  </div>
                </div>
              </button>

              {/* 2. Quiz Performance */}
              <button
                type="button"
                onClick={() => onOpenProgressDashboard('quizzes')}
                className="p-4 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200/90 dark:border-[#2B2363] hover:border-[#7655F6] text-left transition-colors duration-150 cursor-pointer flex flex-col justify-between gap-2 min-h-[108px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7655F6]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    Quiz Performance
                  </span>
                  <History className="w-4 h-4 text-[#7655F6] shrink-0" strokeWidth={2} />
                </div>
                <div>
                  <div className="text-lg font-bold text-[#25213D] dark:text-white tabular-nums">
                    {unifiedDashboard.overall.averageQuizScore !== null
                      ? `${unifiedDashboard.overall.averageQuizScore}% average`
                      : 'Not recorded yet'}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                    {unifiedDashboard.overall.quizAttemptsCount > 0
                      ? `${unifiedDashboard.overall.quizAttemptsCount} ${
                          unifiedDashboard.overall.quizAttemptsCount === 1 ? 'attempt' : 'attempts'
                        } recorded`
                      : 'Take a quiz to see accuracy'}
                  </div>
                </div>
              </button>

              {/* 3. Words to Review */}
              <button
                type="button"
                onClick={onOpenVocabRevision}
                className="p-4 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200/90 dark:border-[#2B2363] hover:border-[#7655F6] text-left transition-colors duration-150 cursor-pointer flex flex-col justify-between gap-2 min-h-[108px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7655F6]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    Words to Review
                  </span>
                  <RefreshCw className="w-4 h-4 text-[#7655F6] shrink-0" strokeWidth={2} />
                </div>
                <div>
                  <div className="text-lg font-bold text-[#25213D] dark:text-white tabular-nums">
                    {unifiedDashboard.overall.vocabTotal > 0
                      ? `${unifiedDashboard.overall.vocabDueCount} due`
                      : 'Not recorded yet'}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                    {unifiedDashboard.overall.vocabTotal > 0
                      ? `${unifiedDashboard.overall.vocabMastered} of ${unifiedDashboard.overall.vocabTotal} mastered`
                      : 'Save words from lessons or AI Teacher'}
                  </div>
                </div>
              </button>

              {/* 4. Suggested Next Practice */}
              {topWeakTopic ? (
                <button
                  type="button"
                  onClick={() => onOpenWeakTopic(topWeakTopic.topicId)}
                  className="p-4 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200/90 dark:border-[#2B2363] hover:border-[#7655F6] text-left transition-colors duration-150 cursor-pointer flex flex-col justify-between gap-2 min-h-[108px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7655F6]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                      Suggested Next Practice
                    </span>
                    <Target className="w-4 h-4 text-[#7655F6] shrink-0" strokeWidth={2} />
                  </div>
                  <div>
                    <div className="text-sm sm:text-base font-bold text-[#25213D] dark:text-white leading-snug line-clamp-1">
                      {topWeakTopic.topicTitle}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                      {topWeakTopic.accuracyPercent}% accuracy ({topWeakTopic.incorrectCount}{' '}
                      {topWeakTopic.incorrectCount === 1 ? 'miss' : 'misses'})
                    </div>
                  </div>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onOpenProgressDashboard('adaptive')}
                  className="p-4 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200/90 dark:border-[#2B2363] hover:border-[#7655F6] text-left transition-colors duration-150 cursor-pointer flex flex-col justify-between gap-2 min-h-[108px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7655F6]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                      Suggested Next Practice
                    </span>
                    <Target className="w-4 h-4 text-[#7655F6] shrink-0" strokeWidth={2} />
                  </div>
                  <div>
                    <div className="text-sm sm:text-base font-bold text-[#25213D] dark:text-white">
                      {hasRealWeakTopics
                        ? 'Revision Ready'
                        : unifiedDashboard.overall.quizAttemptsCount > 0
                        ? 'All Clear'
                        : 'Not recorded yet'}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {hasRealWeakTopics
                        ? 'Review flagged practice areas'
                        : unifiedDashboard.overall.quizAttemptsCount > 0
                        ? 'No weak topics flagged yet'
                        : 'Appears after quiz attempts'}
                    </div>
                  </div>
                </button>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
