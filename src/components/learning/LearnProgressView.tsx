import React, { useMemo } from 'react';
import {
  AlertCircle,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Compass,
  Edit3,
  Flame,
  GraduationCap,
  Headphones,
  Layers,
  ListChecks,
  Mic,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import { Button } from '../common/Button';
import {
  GenuineProgressMetrics,
  buildUnifiedLearningDashboard,
  formatMeasuredPracticeDuration,
} from '../../lib/learningUtils';
import { AdaptiveLearningSnapshot } from '../../lib/adaptiveLearningEngine';
import { TestAttemptRecord } from '../../lib/learningService';
import { findGrammarTopicById } from '../../lib/englishAcademyCurriculum';
import {
  ExamTrackId,
  UnifiedDashboardSkillSection,
  UnifiedLearningDashboard,
  UnifiedQuizHistoryItem,
  UnifiedSkillSectionId,
} from '../../types/englishAcademy';

export interface LearnProgressViewProps {
  metrics: GenuineProgressMetrics;
  targetLanguage: string;
  level: string;
  unifiedDashboard?: UnifiedLearningDashboard;
  adaptiveSnapshot?: AdaptiveLearningSnapshot;
  testAttempts?: TestAttemptRecord[];
  progressError?: string | null;
  onRefreshProgress?: () => void;
  onStartCoach: () => void;
  onOpenPractice: () => void;
  onOpenAdaptiveTopic?: (topicId: string) => void;
  onOpenDrills?: () => void;
  onOpenDestination?: (
    dest: UnifiedDashboardSkillSection['recommendedDestination'],
    topicId?: string
  ) => void;
  onOpenExamPrep?: (trackId?: ExamTrackId) => void;
  onOpenQuizHistoryAction?: (action: NonNullable<UnifiedQuizHistoryItem['action']>) => void;
}

const SECTION_ICON_MAP: Record<UnifiedSkillSectionId, React.ComponentType<any>> = {
  grammar: BookOpen,
  vocabulary: Layers,
  speaking: Mic,
  listening: Headphones,
  reading: Compass,
  writing: Edit3,
  interactive_practice: Target,
  program_30_day: Calendar,
  ai_teacher: Sparkles,
};

export const LearnProgressView: React.FC<LearnProgressViewProps> = ({
  metrics,
  targetLanguage,
  level,
  unifiedDashboard,
  adaptiveSnapshot,
  testAttempts = [],
  progressError,
  onRefreshProgress,
  onStartCoach,
  onOpenPractice,
  onOpenAdaptiveTopic,
  onOpenDrills,
  onOpenDestination,
  onOpenExamPrep,
  onOpenQuizHistoryAction,
}) => {
  const dashboard = useMemo<UnifiedLearningDashboard>(() => {
    if (unifiedDashboard) return unifiedDashboard;
    return buildUnifiedLearningDashboard({
      testAttempts,
      adaptiveSnapshot,
      selectedLevel: level,
    });
  }, [unifiedDashboard, testAttempts, adaptiveSnapshot, level]);

  const maxDayActivities = Math.max(
    1,
    ...metrics.dailyActivity7d.map(d => d.activitiesCount)
  );

  if (!dashboard.hasAnyData && !metrics.hasAnyActivity) {
    return (
      <div className="max-w-2xl mx-auto py-8 space-y-4">
        {progressError && (
          <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/60 text-xs text-rose-700 dark:text-rose-200 flex items-center justify-between gap-2">
            <span>{progressError}</span>
            {onRefreshProgress && (
              <Button variant="outline" size="sm" onClick={onRefreshProgress}>
                Retry
              </Button>
            )}
          </div>
        )}

        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-center space-y-4 shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-[#7958F5]/10 text-[#7958F5] flex items-center justify-center mx-auto">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div className="space-y-1.5">
            <h2 className="text-xl font-black text-slate-900 dark:text-white">
              Your Progress Will Appear Here
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
              NixTalk tracks only verified completed work — lessons, grammar modules, skill topics, saved words, quizzes, writing reviews, and AI Teacher sessions for {targetLanguage} ({level}).
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            <Button
              variant="primary"
              size="md"
              className="min-h-[44px]"
              leftIcon={<Sparkles className="w-4 h-4" />}
              onClick={onStartCoach}
            >
              Talk with AI Teacher
            </Button>
            <Button
              variant="outline"
              size="md"
              className="min-h-[44px]"
              onClick={() =>
                onOpenDestination ? onOpenDestination('grammar') : onOpenPractice()
              }
            >
              Start a Grammar Lesson
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const ov = dashboard.overall;

  return (
    <div className="space-y-5 max-w-6xl mx-auto w-full pb-8">
      {/* Unified Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">
            Unified Learning Progress
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Real activity recorded for {targetLanguage} · Level: <strong>{ov.selectedLevel}</strong>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {onRefreshProgress && (
            <Button
              variant="outline"
              size="sm"
              className="min-h-[44px]"
              leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
              onClick={onRefreshProgress}
            >
              Refresh
            </Button>
          )}
          <Button
            variant="primary"
            size="sm"
            className="min-h-[44px]"
            onClick={onOpenPractice}
          >
            Open Practice Studio
          </Button>
        </div>
      </div>

      {progressError && (
        <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/60 text-xs text-rose-700 dark:text-rose-200 flex items-center justify-between gap-2">
          <span>{progressError}</span>
          {onRefreshProgress && (
            <button
              type="button"
              onClick={onRefreshProgress}
              className="font-bold underline cursor-pointer"
            >
              Retry
            </button>
          )}
        </div>
      )}

      {/* Top Overall Summary Stat Cards (General English Strictly) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="p-4 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span>Lessons Completed</span>
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white tabular-nums">
            {ov.lessonsCompleted}
            <span className="text-xs font-normal text-slate-400">/{ov.totalLessonsAvailable}</span>
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
            {ov.lessonsInProgress} in progress · {ov.grammarTopicsCompleted}/{ov.grammarTopicsTotal} grammar
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <Calendar className="w-4 h-4 text-[#7958F5]" />
            <span>30-Day & Modules</span>
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white tabular-nums">
            {ov.thirtyDayCompleted}
            <span className="text-xs font-normal text-slate-400">/{ov.thirtyDayTotal} days</span>
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
            {ov.grammarModulesCompleted}/{ov.grammarModulesTotal} grammar modules done
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <BookOpen className="w-4 h-4 text-[#7958F5]" />
            <span>Saved Vocabulary</span>
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white tabular-nums">
            {ov.vocabTotal}
            <span className="text-xs font-semibold text-emerald-500 ml-1.5">
              ({ov.vocabMastered} mastered)
            </span>
          </div>
          <div className="text-[11px] text-amber-600 dark:text-amber-400 font-semibold tabular-nums">
            {ov.vocabDueCount > 0 ? `${ov.vocabDueCount} due for review` : 'Review queue clear'}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <Flame className="w-4 h-4 text-amber-500" />
            <span>Active Streak &amp; Measured Time</span>
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white tabular-nums">
            {ov.activeStreakDays} {ov.activeStreakDays === 1 ? 'day' : 'days'}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
            {formatMeasuredPracticeDuration(ov.measuredMinutes, {
              suffix: 'recorded',
              zeroLabel: '0 min recorded',
            })}
            {ov.averageQuizScore !== null ? ` · Quiz avg ${ov.averageQuizScore}%` : ''}
          </div>
        </div>
      </div>

      {/* Skill & Programme Breakdown (Active cards + Collapsed unstarted list) */}
      {(() => {
        const activeSkillSections = dashboard.skillSections.filter(
          sec => sec.hasEnoughData || sec.completedCount > 0
        );
        const unstartedSkillSections = dashboard.skillSections.filter(
          sec => !sec.hasEnoughData && sec.completedCount === 0
        );

        const handleOpenSkillSection = (sec: UnifiedDashboardSkillSection) => {
          if (onOpenDestination) {
            onOpenDestination(sec.recommendedDestination, sec.recommendedTopicId);
          } else if (sec.recommendedDestination === 'ai_teacher') {
            onStartCoach();
          } else if (sec.recommendedTopicId && onOpenAdaptiveTopic) {
            onOpenAdaptiveTopic(sec.recommendedTopicId);
          } else {
            onOpenPractice();
          }
        };

        return (
          <div className="p-5 rounded-3xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                  Progress by Skill &amp; Programme
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Measured strictly from your completed lessons, quizzes, drills, and saved words.
                </p>
              </div>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                Quizzes: {ov.quizAttemptsCount} taken
                {ov.bestQuizScore !== null ? ` · Best ${ov.bestQuizScore}%` : ''}
              </span>
            </div>

            {activeSkillSections.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {activeSkillSections.map(sec => {
                  const Icon = SECTION_ICON_MAP[sec.id] || BookOpen;
                  return (
                    <div
                      key={sec.id}
                      className="p-4 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] flex flex-col justify-between gap-3"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <div className="w-8 h-8 rounded-lg bg-[#7958F5]/10 text-[#7958F5] flex items-center justify-center shrink-0">
                              <Icon className="w-4 h-4" />
                            </div>
                            <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-snug">
                              {sec.title}
                            </h4>
                          </div>
                          <span className="text-xs font-black text-[#7958F5] dark:text-[#b8a5ff] tabular-nums shrink-0">
                            {sec.totalCount !== null
                              ? `${sec.completedCount}/${sec.totalCount}`
                              : sec.completedCount}
                          </span>
                        </div>

                        {sec.completionPercent !== null && (
                          <div className="w-full h-1.5 rounded bg-slate-200 dark:bg-[#18143F] overflow-hidden">
                            <div
                              className="h-full bg-[#7958F5] transition-all duration-300"
                              style={{ width: `${Math.min(100, Math.max(0, sec.completionPercent))}%` }}
                            />
                          </div>
                        )}

                        <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                          {sec.recentPerformanceLabel}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                          {sec.revisionFocus}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleOpenSkillSection(sec)}
                        className="min-h-[44px] sm:min-h-[40px] px-3 py-1.5 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] hover:border-[#7958F5] text-xs font-bold text-[#7958F5] dark:text-[#b8a5ff] text-center cursor-pointer transition-colors"
                      >
                        {sec.recommendedActionLabel} →
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            {unstartedSkillSections.length > 0 && (
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-xs font-bold text-slate-700 dark:text-slate-200">
                    Not started yet ({unstartedSkillSections.length} skill areas)
                  </h4>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    Pick any skill below to record your first progress
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {unstartedSkillSections.map(sec => {
                    const Icon = SECTION_ICON_MAP[sec.id] || BookOpen;
                    return (
                      <button
                        key={sec.id}
                        type="button"
                        onClick={() => handleOpenSkillSection(sec)}
                        className="min-h-[44px] sm:min-h-[40px] px-3 py-1.5 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] hover:border-[#7958F5] text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <Icon className="w-3.5 h-3.5 text-[#7958F5] shrink-0" />
                        <span>{sec.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        );
      })()}

      {/* Daily Activity (Last 7 Days) + Quiz / Writing Averages */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7 p-5 rounded-3xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#7958F5]" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Daily Learning Activity (Last 7 Days)
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2 items-end h-32 pt-3">
            {metrics.dailyActivity7d.map(day => {
              const barPct =
                day.activitiesCount > 0
                  ? Math.max(18, Math.round((day.activitiesCount / maxDayActivities) * 100))
                  : 6;
              return (
                <div key={day.dateKey} className="flex flex-col items-center gap-1.5 h-full justify-end">
                  <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 tabular-nums">
                    {day.activitiesCount > 0 ? day.activitiesCount : ''}
                  </span>
                  <div className="w-full max-w-[32px] h-20 flex items-end justify-center">
                    <div
                      className={`w-full rounded-t-lg transition-all ${
                        day.activitiesCount > 0
                          ? 'bg-[#7958F5]'
                          : 'bg-slate-100 dark:bg-[#130F35]'
                      }`}
                      style={{ height: `${barPct}%` }}
                      title={`${day.label}: ${day.activitiesCount} completed`}
                    />
                  </div>
                  <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    {day.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 p-5 rounded-3xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-[#7958F5]" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              General English Score Summary
            </h3>
          </div>

          <div className="space-y-2.5">
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-[#130F35] flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                Quiz Average ({ov.quizAttemptsCount} taken)
              </span>
              <span className="text-sm font-black text-slate-900 dark:text-white tabular-nums">
                {ov.averageQuizScore !== null ? `${ov.averageQuizScore}%` : 'No quizzes yet'}
              </span>
            </div>

            {ov.bestQuizScore !== null && (
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-[#130F35] flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  Best General Quiz Score
                </span>
                <span className="text-xs font-bold text-slate-900 dark:text-white tabular-nums">
                  {ov.bestQuizScore}%
                </span>
              </div>
            )}

            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-[#130F35] flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                Writing Average ({metrics.writingCompletedCount} reviewed)
              </span>
              <span className="text-sm font-black text-slate-900 dark:text-white tabular-nums">
                {metrics.averageWritingScore !== null
                  ? `${metrics.averageWritingScore}/100`
                  : 'No writing yet'}
              </span>
            </div>

            {metrics.scoreTrendDelta !== null && (
              <div className="p-3 rounded-2xl bg-[#7958F5]/8 border border-[#7958F5]/20 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Recent Score Trend
                </span>
                <span
                  className={`text-xs font-bold tabular-nums ${
                    metrics.scoreTrendDelta >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'
                  }`}
                >
                  {metrics.scoreTrendDelta >= 0
                    ? `+${metrics.scoreTrendDelta}% vs earlier`
                    : `${metrics.scoreTrendDelta}% vs earlier`}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Complete Chronological Quiz & Test History */}
      <div className="p-5 rounded-3xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ListChecks className="w-4 h-4 text-[#7958F5]" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Quiz & Test History ({dashboard.quizHistory.length})
            </h3>
          </div>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Newest first · Exam prep scores are labeled separately
          </span>
        </div>

        {dashboard.quizHistory.length === 0 ? (
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Not enough learning data yet. Complete any lesson quiz or interactive drill to log your score history here.
          </p>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-[#2B2363]">
            {dashboard.quizHistory.slice(0, 15).map(item => (
              <div
                key={item.id}
                className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-slate-900 dark:text-white">
                      {item.quizName}
                    </span>
                    {item.isEstimatedExamPractice && (
                      <span className="px-2 py-0.5 rounded-md bg-amber-100 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 text-[10px] font-bold">
                        Exam Practice (Estimated)
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {item.dateLabel} · {item.topicOrModule} · {item.attemptsCount}{' '}
                    {item.attemptsCount === 1 ? 'attempt' : 'attempts'}
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                  <div className="text-right tabular-nums">
                    <div className="font-black text-slate-900 dark:text-white">
                      {item.scorePercent}% ({item.correctCount}/{item.totalQuestions})
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {item.incorrectCount} missed · Best {item.bestScorePercent}%
                    </div>
                  </div>
                  {item.action && (
                    <button
                      type="button"
                      onClick={() => {
                        if (onOpenQuizHistoryAction) {
                          onOpenQuizHistoryAction(item.action!);
                        } else if (item.action?.destination === 'exam_prep' && onOpenExamPrep) {
                          onOpenExamPrep(item.action.examTrackId);
                        } else if (item.action?.topicId && onOpenAdaptiveTopic) {
                          onOpenAdaptiveTopic(item.action.topicId);
                        } else {
                          onOpenPractice();
                        }
                      }}
                      className="min-h-[44px] sm:min-h-[36px] px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-[#130F35] hover:border-[#7655F6] border border-slate-200 dark:border-[#2B2363] text-[11px] font-bold text-[#7655F6] dark:text-[#b8a5ff] cursor-pointer"
                    >
                      Retry / Revise
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Adaptive Strengths, Weaknesses & Recommendations */}
      <div className="p-5 rounded-3xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4 text-[#7655F6]" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Strengths, Weaknesses & Adaptive Revision
            </h3>
          </div>
          {onOpenDrills && (
            <Button variant="outline" size="sm" className="min-h-[44px] sm:min-h-[38px] text-xs" onClick={onOpenDrills}>
              Practice Weak Areas
            </Button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-1.5">
            <h4 className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
              Strong Areas
            </h4>
            {dashboard.adaptiveSummary.strengths.length > 0 ? (
              <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-200">
                {dashboard.adaptiveSummary.strengths.map((s, i) => (
                  <li key={i}>• {s}</li>
                ))}
              </ul>
            ) : (
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Not enough learning data yet.
              </p>
            )}
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-1.5">
            <h4 className="text-xs font-bold text-amber-700 dark:text-amber-300">
              Repeated Weaknesses (&ge; 2 Errors)
            </h4>
            {dashboard.adaptiveSummary.weaknesses.length > 0 ? (
              <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-200">
                {dashboard.adaptiveSummary.weaknesses.map((w, i) => (
                  <li key={i}>• {w}</li>
                ))}
              </ul>
            ) : (
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                No recurring mistakes (&ge; 2 errors) detected yet.
              </p>
            )}
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-1.5">
            <h4 className="text-xs font-bold text-[#7958F5] dark:text-[#b8a5ff]">
              Measured Improvements
            </h4>
            {dashboard.adaptiveSummary.improvements.length > 0 ? (
              <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-200">
                {dashboard.adaptiveSummary.improvements.map((imp, i) => (
                  <li key={i}>• {imp}</li>
                ))}
              </ul>
            ) : (
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Complete multiple quizzes or clear earlier mistakes to track improvement trends.
              </p>
            )}
          </div>
        </div>

        {adaptiveSnapshot && adaptiveSnapshot.recommendations.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            {adaptiveSnapshot.recommendations.map(rec => (
              <div
                key={rec.id}
                className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] flex flex-col justify-between gap-2"
              >
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                    {rec.title}
                  </h4>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                    {rec.reason}
                  </p>
                </div>
                {rec.primaryTopicId && onOpenAdaptiveTopic && (
                  <button
                    type="button"
                    onClick={() => onOpenAdaptiveTopic(rec.primaryTopicId!)}
                    className="self-end min-h-[44px] sm:min-h-[36px] inline-flex items-center text-xs font-bold text-[#7958F5] dark:text-[#b8a5ff] hover:underline cursor-pointer"
                  >
                    Review Lesson →
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Recent Activity Timeline */}
      {dashboard.recentActivity.length > 0 && (
        <div className="p-5 rounded-3xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Recent Activity Timeline
          </h3>
          <div className="divide-y divide-slate-100 dark:divide-[#2B2363]">
            {dashboard.recentActivity.slice(0, 8).map(act => (
              <div key={act.id} className="py-2 flex items-center justify-between gap-3 text-xs">
                <div className="min-w-0">
                  <div className="font-semibold text-slate-900 dark:text-white truncate">
                    {act.title}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {act.detail}
                  </div>
                </div>
                <span className="text-[11px] text-slate-400 shrink-0 tabular-nums">
                  {act.dateLabel}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Separate Exam Prep Summary (Strictly Isolated from General English) */}
      <div className="p-5 rounded-3xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-[#7655F6]" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              IELTS & PTE Academic Exam Prep (Separate Track)
            </h3>
          </div>
          {onOpenExamPrep && (
            <Button
              variant="outline"
              size="sm"
              className="min-h-[44px] sm:min-h-[38px] text-xs"
              onClick={() => onOpenExamPrep()}
            >
              Open Exam Prep Area
            </Button>
          )}
        </div>

        <div className="p-3 rounded-xl bg-amber-50/80 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-900/40 text-[11px] text-amber-900 dark:text-amber-200 flex items-start gap-2">
          <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            <strong>Separate from General English proficiency:</strong> {dashboard.examPrep.disclaimer}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {dashboard.examPrep.tracks.map(tr => (
            <div
              key={tr.trackId}
              className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] flex flex-col justify-between gap-2.5"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                    {tr.title}
                  </h4>
                  <span className="text-xs font-bold text-[#7958F5] dark:text-[#b8a5ff] tabular-nums">
                    {tr.tasksCompleted}/{tr.totalTasks} tasks
                  </span>
                </div>

                <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                  {tr.stagesCompleted ?? 0}/{tr.totalStages ?? 5} stages
                  {(tr.mockAttemptsCount ?? 0) > 0 && (
                    <>
                      <span aria-hidden="true"> · </span>
                      <span>{tr.mockAttemptsCount} mock check(s)</span>
                    </>
                  )}
                </div>

                <p className="text-[11px] text-slate-600 dark:text-slate-300">
                  {tr.practiceAttempts > 0
                    ? `${tr.practiceAttempts} practice check(s)${
                        tr.bestPracticeScore !== null ? ` · Best objective check: ${tr.bestPracticeScore}%` : ''
                      }`
                    : 'Not enough learning data yet'}
                </p>

                {tr.sectionStats && tr.sectionStats.length > 0 && (
                  <div className="pt-1.5 border-t border-slate-200/70 dark:border-[#2B2363] grid grid-cols-2 gap-1.5 text-[11px] tabular-nums">
                    {tr.sectionStats.map(sec => (
                      <div key={sec.sectionId} className="text-slate-600 dark:text-slate-300 truncate">
                        <span className="capitalize font-medium">{sec.sectionId.replace('_', ' ')}:</span>{' '}
                        <span className="font-semibold text-slate-900 dark:text-white">
                          {sec.completed}/{sec.total}
                        </span>
                        {sec.bestScore !== null && (
                          <span className="text-slate-500 dark:text-slate-400"> ({sec.bestScore}%)</span>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {tr.recommendedFoundationTopicIds &&
                  tr.recommendedFoundationTopicIds.length > 0 &&
                  onOpenAdaptiveTopic && (
                    <div className="pt-1.5 border-t border-slate-200/70 dark:border-[#2B2363] space-y-1">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Recommended GE Support
                      </p>
                      <div className="flex flex-col items-start gap-1">
                        {tr.recommendedFoundationTopicIds.slice(0, 2).map(tid => {
                          const match = findGrammarTopicById(tid);
                          if (!match) return null;
                          return (
                            <button
                              key={tid}
                              type="button"
                              onClick={() => onOpenAdaptiveTopic(tid)}
                              className="min-h-[44px] sm:min-h-[32px] inline-flex items-center text-[11px] font-semibold text-[#7958F5] dark:text-[#b8a5ff] hover:underline text-left cursor-pointer"
                            >
                              {match.topic.title} →
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
              </div>

              {onOpenExamPrep && (
                <button
                  type="button"
                  onClick={() => onOpenExamPrep(tr.trackId)}
                  className="self-start min-h-[44px] sm:min-h-[36px] text-xs font-bold text-[#7655F6] dark:text-[#b8a5ff] hover:underline cursor-pointer"
                >
                  Practice {tr.title} →
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Common Mistakes */}
      {metrics.commonMistakes.length > 0 && (
        <div className="p-5 rounded-3xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-500" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Recent Writing & Coaching Notes
            </h3>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {metrics.commonMistakes.map((mistake, i) => (
              <li
                key={i}
                className="p-2.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/70 dark:border-amber-900/40 text-xs text-slate-700 dark:text-slate-200 leading-relaxed"
              >
                {mistake}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
