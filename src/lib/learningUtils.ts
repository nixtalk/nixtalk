/**
 * NixTalk Learning Metrics Utilities
 * Strictly computes real, verifiable learning metrics without fabricated estimates.
 */

import {
  CoachMemoryProfile,
  LearnerAnalyticsData,
  LearningSessionItem,
  QuizResultItem,
  TestAttemptRecord,
  UserVocabularyItem,
  WritingEvaluationRecord,
} from './learningService';
import type {
  AdaptiveLearningSnapshot,
} from './adaptiveLearningEngine';
import type {
  ExamTrackId,
  UnifiedDashboardSkillSection,
  UnifiedExamTrackSummary,
  UnifiedLearningDashboard,
  UnifiedQuizHistoryItem,
  UnifiedRecentActivityItem,
} from '../types/englishAcademy';
import {
  ACADEMY_COURSE_IDS,
  ACADEMY_SKILL_MODULES,
  ENGLISH_GRAMMAR_MODULES,
  THIRTY_DAY_PROGRAM_PLAN,
  findGrammarTopicById,
  findSkillTopicById,
  findThirtyDayPlanById,
} from './englishAcademyCurriculum';
import {
  EXAM_PREP_DISCLAIMER,
  EXAM_PREP_TRACKS,
  buildExamCourseId,
  getExamTaskStageId,
} from './examPrepCurriculum';

function toValidDate(ts: any): Date | null {
  if (!ts) return null;
  if (ts?.toMillis) return new Date(ts.toMillis());
  if (ts?.toDate) return ts.toDate();
  if (ts instanceof Date) return Number.isNaN(ts.getTime()) ? null : ts;
  if (typeof ts === 'string' || typeof ts === 'number') {
    const d = new Date(ts);
    return Number.isNaN(d.getTime()) ? null : d;
  }
  return null;
}

function getDateKey(d: Date): string {
  return d.toISOString().split('T')[0];
}

/**
 * Calculates the consecutive active practice streak in days from real activity timestamps.
 */
export function calculateActiveStreak(
  sessions: Array<{ timestamp?: any; createdAt?: any }>
): number {
  if (!sessions || sessions.length === 0) return 0;

  const uniqueDates = Array.from(
    new Set(
      sessions
        .map(s => toValidDate(s.timestamp || s.createdAt))
        .filter((d): d is Date => Boolean(d))
        .map(getDateKey)
    )
  )
    .sort()
    .reverse();

  if (uniqueDates.length === 0) return 0;

  const now = new Date();
  const today = getDateKey(now);
  const yesterdayDate = new Date(now);
  yesterdayDate.setDate(now.getDate() - 1);
  const yesterday = getDateKey(yesterdayDate);

  const mostRecent = uniqueDates[0];
  if (mostRecent !== today && mostRecent !== yesterday) {
    return 0;
  }

  let streak = 1;
  let currentDate = new Date(mostRecent);

  for (let i = 1; i < uniqueDates.length; i++) {
    const expectedPrevDate = new Date(currentDate);
    expectedPrevDate.setDate(currentDate.getDate() - 1);
    const expectedPrevStr = getDateKey(expectedPrevDate);

    if (uniqueDates[i] === expectedPrevStr) {
      streak++;
      currentDate = new Date(uniqueDates[i]);
    } else {
      break;
    }
  }

  return streak;
}

/**
 * Computes strictly measured practice time without synthetic per-session guessing.
 */
export function calculatePracticeTime(
  profileHoursSpoken: number,
  totalActiveTimeMillis: number,
  sessions: Array<{ durationSeconds?: number }>
): { totalHours: string; totalMinutes: number; source: 'measured' | 'estimated' } {
  const sessionMeasuredSeconds = (sessions || []).reduce(
    (sum, s) =>
      sum +
      (typeof s.durationSeconds === 'number' && Number.isFinite(s.durationSeconds)
        ? Math.max(0, s.durationSeconds)
        : 0),
    0
  );

  const activeMillis =
    typeof totalActiveTimeMillis === 'number' && Number.isFinite(totalActiveTimeMillis)
      ? Math.max(0, totalActiveTimeMillis)
      : 0;

  const profileHours =
    typeof profileHoursSpoken === 'number' && Number.isFinite(profileHoursSpoken)
      ? Math.max(0, profileHoursSpoken)
      : 0;

  const totalMillis =
    activeMillis > 0
      ? activeMillis + sessionMeasuredSeconds * 1000
      : sessionMeasuredSeconds * 1000 + profileHours * 3_600_000;

  const totalMinutes = Math.round(totalMillis / 60_000);
  const totalHours = (totalMillis / 3_600_000).toFixed(1);

  return {
    totalHours,
    totalMinutes,
    source: 'measured',
  };
}

/**
 * Formats measured practice minutes honestly (e.g., "0 min", "16 min", "1.5h")
 * so sub-hour activity never gets rounded down to "0h".
 */
export function formatMeasuredPracticeDuration(
  totalMinutes: number,
  options?: { suffix?: string; zeroLabel?: string }
): string {
  const mins = Math.max(0, Math.round(Number.isFinite(totalMinutes) ? totalMinutes : 0));
  const suffix = options?.suffix ? ` ${options.suffix}` : '';
  if (mins === 0) {
    return options?.zeroLabel ?? `0 min${suffix}`;
  }
  if (mins < 60) {
    return `${mins} min${suffix}`;
  }
  const hours = (mins / 60).toFixed(1).replace(/\.0$/, '');
  return `${hours}h${suffix}`;
}

/**
 * Calculates vocabulary stats with deduplication and strict state definitions.
 */
export function calculateVocabularyStats(vocabulary: UserVocabularyItem[]) {
  const uniqueItems = new Map<string, UserVocabularyItem>();

  const statusPriority: Record<string, number> = {
    mastered: 3,
    reviewed: 2,
    learning: 1,
  };

  (vocabulary || []).forEach(v => {
    const key = `${(v.wordOrPhrase || '').toLowerCase()}_${(v.targetLanguageCode || '').toLowerCase()}`;
    const existing = uniqueItems.get(key);

    if (!existing || (statusPriority[v.status] || 0) > (statusPriority[existing.status] || 0)) {
      uniqueItems.set(key, v);
    }
  });

  const list = Array.from(uniqueItems.values());

  return {
    total: list.length,
    mastered: list.filter(v => v.status === 'mastered').length,
    learning: list.filter(v => v.status === 'learning').length,
    reviewed: list.filter(v => v.status === 'reviewed').length,
  };
}

/**
 * Calculates course completion percentage for a target language.
 */
export function calculateLanguageCompletion(
  courses: any[],
  lessons: Record<string, any[]>,
  progress: Record<string, any>,
  targetLanguage: string
) {
  const langCourses = (courses || []).filter(
    c => (c.language || '').toLowerCase() === (targetLanguage || '').toLowerCase()
  );

  let totalLessonsCount = 0;
  let completedLessonsCount = 0;

  langCourses.forEach(course => {
    const courseLessons = lessons[course.id] || course.lessons || [];
    totalLessonsCount += courseLessons.length;
    courseLessons.forEach((l: any) => {
      if (progress[`${course.id}_${l.id}`]?.status === 'completed') {
        completedLessonsCount++;
      }
    });
  });

  const percent =
    totalLessonsCount > 0 ? Math.round((completedLessonsCount / totalLessonsCount) * 100) : 0;

  return {
    percent,
    total: totalLessonsCount,
    completed: completedLessonsCount,
  };
}

export interface DailyActivityPoint {
  dateKey: string;
  label: string;
  activitiesCount: number;
  minutes: number;
}

export interface GenuineProgressMetrics {
  hasAnyActivity: boolean;
  activeStreakDays: number;
  measuredMinutes: number;
  measuredHours: string;
  vocabularyStats: {
    total: number;
    mastered: number;
    reviewed: number;
    learning: number;
    dueCount: number;
  };
  practiceCompletedCount: number;
  coachSessionCount: number;
  writingCompletedCount: number;
  quizCompletedCount: number;
  questionsAttemptedCount: number;
  questionsCorrectCount: number;
  questionsIncorrectCount: number;
  bestQuizScore: number | null;
  latestQuizScore: number | null;
  averageQuizScore: number | null;
  averageWritingScore: number | null;
  scoreTrendDelta: number | null;
  dailyActivity7d: DailyActivityPoint[];
  commonMistakes: string[];
  improvementAreas: string[];
}

export function calculateGenuineProgressMetrics(params: {
  sessions: LearningSessionItem[];
  quizResults: QuizResultItem[];
  testAttempts?: TestAttemptRecord[];
  writingEvaluations: WritingEvaluationRecord[];
  vocabulary: UserVocabularyItem[];
  companionMemory?: CoachMemoryProfile | null;
  learnerAnalytics?: LearnerAnalyticsData | null;
  courseProgress?: Record<string, any>;
  totalActiveTimeMillis?: number;
  profileHoursSpoken?: number;
}): GenuineProgressMetrics {
  const sessions = params.sessions || [];
  const quizzes = params.quizResults || [];
  const testAttempts = params.testAttempts || [];
  const writings = params.writingEvaluations || [];
  const vocab = params.vocabulary || [];

  const allDatedActivities: Array<{ timestamp: any; durationSeconds?: number }> = [
    ...sessions.map(s => ({ timestamp: s.timestamp, durationSeconds: s.durationSeconds })),
    ...quizzes.map(q => ({ timestamp: q.timestamp, durationSeconds: q.durationSeconds })),
    ...testAttempts.map(t => ({ timestamp: t.completedAt, durationSeconds: t.durationSeconds })),
    ...writings.map(w => ({ timestamp: w.createdAt, durationSeconds: w.durationSeconds })),
  ];

  const activeStreakDays = calculateActiveStreak(allDatedActivities);

  const timeMetrics = calculatePracticeTime(
    params.profileHoursSpoken || 0,
    params.totalActiveTimeMillis || 0,
    allDatedActivities
  );

  const baseVocabStats = calculateVocabularyStats(vocab);
  const nowMs = Date.now();
  const dueCount = vocab.filter(v => {
    if (!v.nextReviewAt) return true;
    const ms = Date.parse(String(v.nextReviewAt));
    return Number.isNaN(ms) || ms <= nowMs;
  }).length;
  const vocabularyStats = {
    ...baseVocabStats,
    dueCount,
  };

  const completedCoursesCount = Object.values(params.courseProgress || {}).filter(
    (entry: any) => entry?.status === 'completed'
  ).length;

  const practiceCompletedCount =
    quizzes.length +
    writings.length +
    completedCoursesCount +
    sessions.filter(s => s.activityType && s.activityType !== 'coach').length;

  const coachSessionCount = sessions.filter(
    s => !s.activityType || s.activityType === 'coach' || s.activityType === 'roleplay'
  ).length;

  const combinedQuizScores = [
    ...quizzes.map(q => Number(q.scorePercentage)).filter(n => Number.isFinite(n)),
    ...testAttempts.map(t => Number(t.score)).filter(n => Number.isFinite(n)),
  ];

  const averageQuizScore =
    quizzes.length > 0
      ? Math.round(
          quizzes.reduce((sum, q) => sum + (Number(q.scorePercentage) || 0), 0) / quizzes.length
        )
      : testAttempts.length > 0
      ? Math.round(
          testAttempts.reduce((sum, t) => sum + (Number(t.score) || 0), 0) / testAttempts.length
        )
      : null;

  const bestQuizScore =
    combinedQuizScores.length > 0 ? Math.max(...combinedQuizScores) : null;

  const latestQuizScore =
    testAttempts.length > 0 && typeof testAttempts[0].score === 'number'
      ? testAttempts[0].score
      : quizzes.length > 0 && typeof quizzes[0].scorePercentage === 'number'
      ? quizzes[0].scorePercentage
      : null;

  const questionSource = testAttempts.length > 0 ? testAttempts : quizzes;
  const questionsAttemptedCount = questionSource.reduce(
    (sum, item: any) => sum + Math.max(0, Number(item.totalQuestions) || 0),
    0
  );
  const questionsCorrectCount = questionSource.reduce(
    (sum, item: any) => sum + Math.max(0, Number(item.correctCount) || 0),
    0
  );
  const questionsIncorrectCount = Math.max(0, questionsAttemptedCount - questionsCorrectCount);

  const averageWritingScore =
    writings.length > 0
      ? Math.round(
          writings.reduce((sum, w) => sum + (Number(w.score) || 0), 0) / writings.length
        )
      : null;

  // Chronological score trend: compare latest half of quizzes vs earlier half when >= 4 quizzes exist
  let scoreTrendDelta: number | null = null;
  if (quizzes.length >= 4) {
    const sortedAsc = [...quizzes].sort((a, b) => {
      const tA = toValidDate(a.timestamp)?.getTime() || 0;
      const tB = toValidDate(b.timestamp)?.getTime() || 0;
      return tA - tB;
    });
    const mid = Math.floor(sortedAsc.length / 2);
    const earlier = sortedAsc.slice(0, mid);
    const recent = sortedAsc.slice(mid);
    const avgEarlier = earlier.reduce((s, q) => s + q.scorePercentage, 0) / earlier.length;
    const avgRecent = recent.reduce((s, q) => s + q.scorePercentage, 0) / recent.length;
    scoreTrendDelta = Math.round(avgRecent - avgEarlier);
  }

  // Build 7-day rolling window
  const now = new Date();
  const dailyMap = new Map<string, DailyActivityPoint>();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    const key = getDateKey(d);
    const label = d.toLocaleDateString('en-US', { weekday: 'short' });
    dailyMap.set(key, { dateKey: key, label, activitiesCount: 0, minutes: 0 });
  }

  allDatedActivities.forEach(item => {
    const d = toValidDate(item.timestamp);
    if (!d) return;
    const key = getDateKey(d);
    const point = dailyMap.get(key);
    if (point) {
      point.activitiesCount += 1;
      point.minutes += Math.round((item.durationSeconds || 0) / 60);
    }
  });

  const commonMistakes = Array.from(
    new Set(
      [
        ...(params.companionMemory?.frequentMistakes || []),
        ...writings.flatMap(w => w.grammaticalErrors || []),
      ]
        .map(m => m.trim())
        .filter(Boolean)
    )
  ).slice(0, 6);

  const improvementAreas = Array.from(
    new Set(
      [
        ...(params.learnerAnalytics?.weakGrammarTopics || []),
        ...(params.learnerAnalytics?.weakVocabulary || []).map(w => `Review word: ${w}`),
        ...(params.companionMemory?.recentPracticeWeaknesses || []),
      ]
        .map(a => a.trim())
        .filter(Boolean)
    )
  ).slice(0, 6);

  const hasAnyActivity =
    allDatedActivities.length > 0 ||
    vocabularyStats.total > 0 ||
    completedCoursesCount > 0 ||
    timeMetrics.totalMinutes > 0 ||
    commonMistakes.length > 0;

  return {
    hasAnyActivity,
    activeStreakDays,
    measuredMinutes: timeMetrics.totalMinutes,
    measuredHours: timeMetrics.totalHours,
    vocabularyStats,
    practiceCompletedCount,
    coachSessionCount,
    writingCompletedCount: writings.length,
    quizCompletedCount: Math.max(quizzes.length, testAttempts.length),
    questionsAttemptedCount,
    questionsCorrectCount,
    questionsIncorrectCount,
    bestQuizScore,
    latestQuizScore,
    averageQuizScore,
    averageWritingScore,
    scoreTrendDelta,
    dailyActivity7d: Array.from(dailyMap.values()),
    commonMistakes,
    improvementAreas,
  };
}

function formatShortDate(d: Date | null): string {
  if (!d) return 'Recent';
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function isExamAttemptRecord(att: TestAttemptRecord): boolean {
  return Boolean(
    att.quizScope === 'exam_practice' ||
      att.isEstimatedExamPractice === true ||
      att.skillArea === 'exam_prep' ||
      (att.courseId && att.courseId.startsWith('academy_en_exam_'))
  );
}

function isExamWritingRecord(w: WritingEvaluationRecord): boolean {
  return Boolean(w.trackType === 'exam_prep' || (w as any).examTrackId);
}

function resolveAttemptSkillArea(att: TestAttemptRecord): string {
  if (isExamAttemptRecord(att)) return 'exam_prep';
  if (att.skillArea) return att.skillArea;
  const cid = att.courseId || '';
  if (cid === ACADEMY_COURSE_IDS.program30Day || att.lessonId?.startsWith('day_')) return 'program_30_day';
  if (cid === ACADEMY_COURSE_IDS.speaking || att.lessonId?.includes('speaking')) return 'speaking';
  if (cid === ACADEMY_COURSE_IDS.writing || att.lessonId?.includes('writing')) return 'writing';
  if (cid === ACADEMY_COURSE_IDS.listening || att.lessonId?.includes('listening')) return 'listening';
  if (cid === ACADEMY_COURSE_IDS.reading || att.lessonId?.includes('reading')) return 'reading';
  if (att.quizScope === 'drill' || att.quizScope === 'mixed' || att.lessonId?.startsWith('mixed_')) {
    return 'interactive_practice';
  }
  return 'grammar';
}

/**
 * Single canonical progress computation powering BOTH LearnProgressView and EnglishAcademyHub (Destination 8).
 * Strictly separates General English progress from IELTS/PTE Exam Prep practice and avoids fabricated stats.
 */
export function buildUnifiedLearningDashboard(params: {
  sessions?: LearningSessionItem[];
  quizResults?: QuizResultItem[];
  testAttempts?: TestAttemptRecord[];
  writingEvaluations?: WritingEvaluationRecord[];
  vocabulary?: UserVocabularyItem[];
  courseProgress?: Record<string, any>;
  companionMemory?: CoachMemoryProfile | null;
  learnerAnalytics?: LearnerAnalyticsData | null;
  adaptiveSnapshot?: AdaptiveLearningSnapshot;
  selectedLevel?: string;
  totalActiveTimeMillis?: number;
  profileHoursSpoken?: number;
  now?: Date;
}): UnifiedLearningDashboard {
  const now = params.now || new Date();
  const sessions = params.sessions || [];
  const allQuizResults = params.quizResults || [];
  const allTestAttempts = params.testAttempts || [];
  const allWritings = params.writingEvaluations || [];
  const vocabulary = params.vocabulary || [];
  const courseProgress = params.courseProgress && typeof params.courseProgress === 'object' ? params.courseProgress : {};

  // Strictly separate General English vs Exam Prep
  const geTestAttempts = allTestAttempts.filter(a => !isExamAttemptRecord(a));
  const examTestAttempts = allTestAttempts.filter(a => isExamAttemptRecord(a));
  const geQuizResults = allQuizResults.filter(q => q.quizType !== 'exam_practice');
  const geWritings = allWritings.filter(w => !isExamWritingRecord(w));
  const examWritings = allWritings.filter(w => isExamWritingRecord(w));

  const geCourseProgress = Object.fromEntries(
    Object.entries(courseProgress).filter(
      ([k, rec]) => !k.startsWith('academy_en_exam_') && rec?.skillArea !== 'exam_prep'
    )
  );

  const geMetrics = calculateGenuineProgressMetrics({
    sessions,
    quizResults: geQuizResults,
    testAttempts: geTestAttempts,
    writingEvaluations: geWritings,
    vocabulary,
    companionMemory: params.companionMemory,
    learnerAnalytics: params.learnerAnalytics,
    courseProgress: geCourseProgress,
    totalActiveTimeMillis: params.totalActiveTimeMillis,
    profileHoursSpoken: params.profileHoursSpoken,
  });

  // Grammar progress across 20 modules (232 topics)
  let grammarCompleted = 0;
  let grammarInProgress = 0;
  let grammarModulesCompleted = 0;
  const grammarTotal = ENGLISH_GRAMMAR_MODULES.reduce((sum, m) => sum + m.topics.length, 0);

  for (const mod of ENGLISH_GRAMMAR_MODULES) {
    let modDone = 0;
    for (const topic of mod.topics) {
      const rec = courseProgress[`${ACADEMY_COURSE_IDS.grammar}_${topic.id}`] || courseProgress[topic.id];
      if (rec?.status === 'completed') {
        grammarCompleted += 1;
        modDone += 1;
      } else if (rec?.status === 'in_progress') {
        grammarInProgress += 1;
      }
    }
    if (mod.topics.length > 0 && modDone === mod.topics.length) {
      grammarModulesCompleted += 1;
    }
  }

  // Skill courses progress (Speaking 13, Writing 12, Listening 8, Reading 9)
  const countSkill = (skillKey: 'speaking' | 'writing' | 'listening' | 'reading') => {
    const mod = ACADEMY_SKILL_MODULES[skillKey];
    let completed = 0;
    let inProgress = 0;
    for (const t of mod.topics) {
      const rec = courseProgress[`${mod.courseId}_${t.id}`];
      if (rec?.status === 'completed') completed += 1;
      else if (rec?.status === 'in_progress') inProgress += 1;
    }
    return { completed, inProgress, total: mod.topics.length, firstTopicId: mod.topics[0]?.id };
  };

  const speakingProg = countSkill('speaking');
  const writingProg = countSkill('writing');
  const listeningProg = countSkill('listening');
  const readingProg = countSkill('reading');

  // 30-Day Programme progress (30 days)
  let thirtyDayCompleted = 0;
  let thirtyDayInProgress = 0;
  let nextDayId = THIRTY_DAY_PROGRAM_PLAN[0]?.id;
  for (const day of THIRTY_DAY_PROGRAM_PLAN) {
    const rec = courseProgress[`${ACADEMY_COURSE_IDS.program30Day}_${day.id}`];
    if (rec?.status === 'completed') {
      thirtyDayCompleted += 1;
    } else {
      if (nextDayId === THIRTY_DAY_PROGRAM_PLAN[0]?.id && thirtyDayCompleted > 0) {
        nextDayId = day.id;
      }
      if (rec?.status === 'in_progress') {
        thirtyDayInProgress += 1;
      }
    }
  }
  const firstUncompletedDay = THIRTY_DAY_PROGRAM_PLAN.find(
    d => courseProgress[`${ACADEMY_COURSE_IDS.program30Day}_${d.id}`]?.status !== 'completed'
  );
  if (firstUncompletedDay) {
    nextDayId = firstUncompletedDay.id;
  }

  const totalLessonsAvailable =
    grammarTotal +
    speakingProg.total +
    writingProg.total +
    listeningProg.total +
    readingProg.total +
    THIRTY_DAY_PROGRAM_PLAN.length;

  const lessonsCompleted =
    grammarCompleted +
    speakingProg.completed +
    writingProg.completed +
    listeningProg.completed +
    readingProg.completed +
    thirtyDayCompleted;

  const lessonsInProgress =
    grammarInProgress +
    speakingProg.inProgress +
    writingProg.inProgress +
    listeningProg.inProgress +
    readingProg.inProgress +
    thirtyDayInProgress;

  // Helpers for per-skill quiz/practice metrics
  const buildSkillAttemptStats = (area: string) => {
    const matching = geTestAttempts.filter(a => resolveAttemptSkillArea(a) === area);
    if (matching.length === 0) return null;
    const avg = Math.round(matching.reduce((s, a) => s + (Number(a.score) || 0), 0) / matching.length);
    const latest = matching[0]?.score ?? avg;
    return { count: matching.length, avg, latest };
  };

  const grammarAttemptStats = buildSkillAttemptStats('grammar');
  const speakingAttemptStats = buildSkillAttemptStats('speaking');
  const listeningAttemptStats = buildSkillAttemptStats('listening');
  const readingAttemptStats = buildSkillAttemptStats('reading');
  const writingAttemptStats = buildSkillAttemptStats('writing');
  const drillAttemptStats = buildSkillAttemptStats('interactive_practice');
  const thirtyDayAttemptStats = buildSkillAttemptStats('program_30_day');

  const dueVocabCount = geMetrics.vocabularyStats.dueCount;
  const weakTopicFirst = params.adaptiveSnapshot?.weakTopics[0];

  const skillSections: UnifiedDashboardSkillSection[] = [
    {
      id: 'grammar',
      title: 'English Grammar (20 Modules)',
      completedCount: grammarCompleted,
      inProgressCount: grammarInProgress,
      totalCount: grammarTotal,
      completionPercent: grammarTotal > 0 ? Math.round((grammarCompleted / grammarTotal) * 100) : 0,
      hasEnoughData: grammarCompleted > 0 || grammarInProgress > 0 || Boolean(grammarAttemptStats),
      recentPerformanceLabel: grammarAttemptStats
        ? `${grammarAttemptStats.avg}% avg across ${grammarAttemptStats.count} quiz(zes)`
        : grammarCompleted > 0
        ? `${grammarCompleted}/${grammarTotal} lessons completed`
        : 'Not enough learning data yet',
      revisionFocus: weakTopicFirst
        ? `Revise: ${weakTopicFirst.topicTitle} (${weakTopicFirst.incorrectCount} errors)`
        : grammarCompleted > 0
        ? `${grammarModulesCompleted}/${ENGLISH_GRAMMAR_MODULES.length} modules completed`
        : 'Start with Module 01 or 02',
      recommendedActionLabel: weakTopicFirst ? 'Revise Weak Topic' : 'Open Grammar',
      recommendedDestination: 'grammar',
      recommendedTopicId: weakTopicFirst?.topicId,
    },
    {
      id: 'vocabulary',
      title: 'Vocabulary Builder & Notebook',
      completedCount: geMetrics.vocabularyStats.mastered,
      inProgressCount: geMetrics.vocabularyStats.learning + geMetrics.vocabularyStats.reviewed,
      totalCount: geMetrics.vocabularyStats.total > 0 ? geMetrics.vocabularyStats.total : null,
      completionPercent:
        geMetrics.vocabularyStats.total > 0
          ? Math.round((geMetrics.vocabularyStats.mastered / geMetrics.vocabularyStats.total) * 100)
          : null,
      hasEnoughData: geMetrics.vocabularyStats.total > 0,
      recentPerformanceLabel:
        geMetrics.vocabularyStats.total > 0
          ? `${geMetrics.vocabularyStats.mastered} mastered · ${dueVocabCount} due`
          : 'Not enough learning data yet',
      revisionFocus:
        dueVocabCount > 0
          ? `${dueVocabCount} saved word(s) due for spaced-repetition review`
          : geMetrics.vocabularyStats.total > 0
          ? 'All saved words reviewed on schedule'
          : 'Explore 20 curated categories and save useful words',
      recommendedActionLabel: dueVocabCount > 0 ? 'Review Due Words' : 'Browse 20 Categories',
      recommendedDestination: 'vocabulary',
    },
    {
      id: 'speaking',
      title: 'Speaking Practice',
      completedCount: speakingProg.completed,
      inProgressCount: speakingProg.inProgress,
      totalCount: speakingProg.total,
      completionPercent: Math.round((speakingProg.completed / speakingProg.total) * 100),
      hasEnoughData: speakingProg.completed > 0 || speakingProg.inProgress > 0 || Boolean(speakingAttemptStats),
      recentPerformanceLabel: speakingAttemptStats
        ? `${speakingAttemptStats.avg}% avg · ${speakingProg.completed}/${speakingProg.total} topics`
        : speakingProg.completed > 0
        ? `${speakingProg.completed}/${speakingProg.total} topics completed`
        : 'Not enough learning data yet',
      revisionFocus: 'Real conversations, fluency, and pronunciation clarity',
      recommendedActionLabel: 'Open Speaking',
      recommendedDestination: 'speaking',
      recommendedTopicId: speakingProg.firstTopicId,
    },
    {
      id: 'listening',
      title: 'Listening Comprehension',
      completedCount: listeningProg.completed,
      inProgressCount: listeningProg.inProgress,
      totalCount: listeningProg.total,
      completionPercent: Math.round((listeningProg.completed / listeningProg.total) * 100),
      hasEnoughData: listeningProg.completed > 0 || listeningProg.inProgress > 0 || Boolean(listeningAttemptStats),
      recentPerformanceLabel: listeningAttemptStats
        ? `${listeningAttemptStats.avg}% avg · ${listeningProg.completed}/${listeningProg.total} topics`
        : listeningProg.completed > 0
        ? `${listeningProg.completed}/${listeningProg.total} topics completed`
        : 'Not enough learning data yet',
      revisionFocus: 'Main idea, detail capture, and fast spoken dialogue',
      recommendedActionLabel: 'Open Listening',
      recommendedDestination: 'listening',
      recommendedTopicId: listeningProg.firstTopicId,
    },
    {
      id: 'reading',
      title: 'Reading Comprehension',
      completedCount: readingProg.completed,
      inProgressCount: readingProg.inProgress,
      totalCount: readingProg.total,
      completionPercent: Math.round((readingProg.completed / readingProg.total) * 100),
      hasEnoughData: readingProg.completed > 0 || readingProg.inProgress > 0 || Boolean(readingAttemptStats),
      recentPerformanceLabel: readingAttemptStats
        ? `${readingAttemptStats.avg}% avg · ${readingProg.completed}/${readingProg.total} topics`
        : readingProg.completed > 0
        ? `${readingProg.completed}/${readingProg.total} topics completed`
        : 'Not enough learning data yet',
      revisionFocus: 'Skimming, scanning, inference, and context clues',
      recommendedActionLabel: 'Open Reading',
      recommendedDestination: 'reading',
      recommendedTopicId: readingProg.firstTopicId,
    },
    {
      id: 'writing',
      title: 'Writing & AI Evaluator',
      completedCount: writingProg.completed + geWritings.length,
      inProgressCount: writingProg.inProgress,
      totalCount: writingProg.total,
      completionPercent: Math.round((writingProg.completed / writingProg.total) * 100),
      hasEnoughData: writingProg.completed > 0 || geWritings.length > 0 || Boolean(writingAttemptStats),
      recentPerformanceLabel:
        geMetrics.averageWritingScore !== null
          ? `${geMetrics.averageWritingScore}/100 AI writing avg (${geWritings.length} checked)`
          : writingAttemptStats
          ? `${writingAttemptStats.avg}% lesson quiz avg`
          : writingProg.completed > 0
          ? `${writingProg.completed}/${writingProg.total} lessons completed`
          : 'Not enough learning data yet',
      revisionFocus:
        geWritings[0]?.grammaticalErrors?.[0]
          ? `Recent note: ${geWritings[0].grammaticalErrors[0]}`
          : 'Sentences, paragraphs, emails, essays & instant rubric feedback',
      recommendedActionLabel: 'Open Writing',
      recommendedDestination: 'writing',
      recommendedTopicId: writingProg.firstTopicId,
    },
    {
      id: 'interactive_practice',
      title: 'Interactive Practice Studio',
      completedCount: drillAttemptStats?.count || 0,
      inProgressCount: 0,
      totalCount: null,
      completionPercent: null,
      hasEnoughData: Boolean(drillAttemptStats && drillAttemptStats.count > 0),
      recentPerformanceLabel: drillAttemptStats
        ? `${drillAttemptStats.avg}% avg across ${drillAttemptStats.count} drill session(s)`
        : 'Not enough learning data yet',
      revisionFocus:
        params.adaptiveSnapshot?.difficultExerciseTypes?.[0]
          ? `Focus type: ${params.adaptiveSnapshot.difficultExerciseTypes[0].label}`
          : 'Mixed quizzes, sentence drills, and weak-area practice',
      recommendedActionLabel: 'Open Drills',
      recommendedDestination: 'interactive_practice',
    },
    {
      id: 'program_30_day',
      title: '30-Day English Programme',
      completedCount: thirtyDayCompleted,
      inProgressCount: thirtyDayInProgress,
      totalCount: THIRTY_DAY_PROGRAM_PLAN.length,
      completionPercent: Math.round((thirtyDayCompleted / THIRTY_DAY_PROGRAM_PLAN.length) * 100),
      hasEnoughData: thirtyDayCompleted > 0 || thirtyDayInProgress > 0 || Boolean(thirtyDayAttemptStats),
      recentPerformanceLabel: thirtyDayAttemptStats
        ? `${thirtyDayAttemptStats.avg}% quiz avg · ${thirtyDayCompleted}/30 days done`
        : thirtyDayCompleted > 0
        ? `${thirtyDayCompleted}/30 days completed`
        : 'Not enough learning data yet',
      revisionFocus: `Open access — next suggested: Day ${firstUncompletedDay?.dayNumber || 1}`,
      recommendedActionLabel: 'Open 30-Day Course',
      recommendedDestination: 'program_30_day',
      recommendedTopicId: nextDayId,
    },
    {
      id: 'ai_teacher',
      title: 'AI Personal Teacher',
      completedCount: geMetrics.coachSessionCount,
      inProgressCount: 0,
      totalCount: null,
      completionPercent: null,
      hasEnoughData: geMetrics.coachSessionCount > 0,
      recentPerformanceLabel:
        geMetrics.coachSessionCount > 0
          ? `${geMetrics.coachSessionCount} guided session(s) recorded`
          : 'Not enough learning data yet',
      revisionFocus:
        params.companionMemory?.frequentMistakes?.[0]
          ? `Remembered focus: ${params.companionMemory.frequentMistakes[0]}`
          : '7 adaptive modes with real progress & memory grounding',
      recommendedActionLabel: 'Talk with Teacher',
      recommendedDestination: 'ai_teacher',
    },
  ];

  // Build Complete Chronological Quiz & Test History (General English + clearly flagged Exam Prep)
  const groupStats = new Map<string, { bestScore: number; count: number }>();
  allTestAttempts.forEach(att => {
    const key = att.lessonId || att.topicTitle || att.id;
    const prev = groupStats.get(key);
    const s = Number(att.score) || 0;
    groupStats.set(key, {
      bestScore: prev ? Math.max(prev.bestScore, s) : s,
      count: prev ? prev.count + 1 : 1,
    });
  });

  const attemptHistoryItems: Array<UnifiedQuizHistoryItem & { sortMs: number }> = allTestAttempts.map(att => {
    const dt = toValidDate(att.completedAt);
    const sortMs = dt ? dt.getTime() : 0;
    const groupKey = att.lessonId || att.topicTitle || att.id;
    const grp = groupStats.get(groupKey);
    const isExam = isExamAttemptRecord(att);
    const area = resolveAttemptSkillArea(att);

    let topicOrModule = att.moduleId || area;
    let action: UnifiedQuizHistoryItem['action'] | undefined;

    if (isExam) {
      const trackId = (att.examTrackId ||
        att.courseId?.replace('academy_en_exam_', '') ||
        'ielts_academic') as ExamTrackId;
      topicOrModule = `Exam Prep · ${trackId.replace('_', ' ').toUpperCase()}`;
      action = { destination: 'exam_prep', examTrackId: trackId };
    } else if (area === 'grammar') {
      const match = att.lessonId ? findGrammarTopicById(att.lessonId) : null;
      topicOrModule = match ? match.module.shortTitle : att.moduleId || 'English Grammar';
      action = match ? { destination: 'grammar', topicId: match.topic.id } : { destination: 'grammar' };
    } else if (area === 'program_30_day') {
      const dayMatch = att.lessonId ? findThirtyDayPlanById(att.lessonId) : null;
      topicOrModule = dayMatch ? `30-Day · Day ${dayMatch.dayNumber}` : '30-Day Programme';
      action = dayMatch
        ? { destination: 'program_30_day', dayNumber: dayMatch.dayNumber, topicId: dayMatch.id }
        : { destination: 'program_30_day' };
    } else if (area === 'speaking' || area === 'writing' || area === 'listening' || area === 'reading') {
      const sk = att.lessonId ? findSkillTopicById(att.lessonId) : null;
      topicOrModule = sk ? sk.module.title : area.charAt(0).toUpperCase() + area.slice(1);
      action = sk ? { destination: area, topicId: sk.topic.id } : { destination: area };
    } else {
      topicOrModule = 'Interactive Practice';
      action = { destination: 'interactive_practice' };
    }

    const totalQ = Math.max(0, Number(att.totalQuestions) || 0);
    const correctC = Math.max(0, Number(att.correctCount) || 0);
    const incorrectC =
      typeof att.incorrectCount === 'number' ? Math.max(0, att.incorrectCount) : Math.max(0, totalQ - correctC);

    return {
      id: att.id,
      quizName: att.topicTitle || att.lessonId || 'Practice Quiz',
      dateIso: dt ? dt.toISOString() : '',
      dateLabel: formatShortDate(dt),
      topicOrModule,
      skillArea: isExam ? 'Exam Practice (Estimated)' : area,
      scorePercent: Number(att.score) || 0,
      correctCount: correctC,
      incorrectCount: incorrectC,
      totalQuestions: totalQ,
      bestScorePercent: grp?.bestScore ?? (Number(att.score) || 0),
      attemptsCount: grp?.count ?? 1,
      isEstimatedExamPractice: isExam,
      action,
      sortMs,
    };
  });

  // Include legacy quizResults not matched closely in timestamp to testAttempts
  const attemptTimestamps = attemptHistoryItems.map(a => a.sortMs).filter(ms => ms > 0);
  const legacyQuizItems: Array<UnifiedQuizHistoryItem & { sortMs: number }> = geQuizResults
    .filter(q => {
      const dt = toValidDate(q.timestamp);
      const qMs = dt ? dt.getTime() : 0;
      if (qMs === 0 && attemptHistoryItems.length > 0) return false;
      return !attemptTimestamps.some(aMs => Math.abs(aMs - qMs) < 15_000);
    })
    .map(q => {
      const dt = toValidDate(q.timestamp);
      const totalQ = Math.max(0, Number(q.totalQuestions) || 0);
      const correctC = Math.max(0, Number(q.correctCount) || 0);
      return {
        id: `legacy_${q.id}`,
        quizName: `${q.quizType.replace('_', ' ')} Quiz`,
        dateIso: dt ? dt.toISOString() : '',
        dateLabel: formatShortDate(dt),
        topicOrModule: q.language?.toUpperCase() || 'EN',
        skillArea: q.quizType,
        scorePercent: Number(q.scorePercentage) || 0,
        correctCount: correctC,
        incorrectCount: Math.max(0, totalQ - correctC),
        totalQuestions: totalQ,
        bestScorePercent: Number(q.scorePercentage) || 0,
        attemptsCount: 1,
        action: { destination: 'interactive_practice' },
        sortMs: dt ? dt.getTime() : 0,
      };
    });

  const quizHistory: UnifiedQuizHistoryItem[] = [...attemptHistoryItems, ...legacyQuizItems]
    .sort((a, b) => b.sortMs - a.sortMs)
    .map(({ sortMs: _omit, ...rest }) => rest);

  // Recent Activity Timeline (genuine records merged newest-first)
  const timelineRaw: UnifiedRecentActivityItem[] = [];

  for (const att of allTestAttempts.slice(0, 15)) {
    const dt = toValidDate(att.completedAt);
    const ms = dt ? dt.getTime() : 0;
    const isExam = isExamAttemptRecord(att);
    timelineRaw.push({
      id: `att_${att.id}`,
      timestampMs: ms,
      dateLabel: formatShortDate(dt),
      category: isExam ? 'exam' : 'quiz',
      title: att.topicTitle || att.lessonId,
      detail: `${att.correctCount}/${att.totalQuestions} (${att.score}%)${isExam ? ' · Exam Practice' : ''}`,
      isEstimatedExamPractice: isExam,
    });
  }

  for (const w of allWritings.slice(0, 10)) {
    const dt = toValidDate(w.createdAt);
    const ms = dt ? dt.getTime() : 0;
    const isExam = isExamWritingRecord(w);
    timelineRaw.push({
      id: `write_${w.id}`,
      timestampMs: ms,
      dateLabel: formatShortDate(dt),
      category: isExam ? 'exam' : 'writing',
      title: w.promptTitle || (isExam ? 'Exam Writing Practice' : 'Writing Evaluation'),
      detail: `${isExam ? 'Estimated practice check' : 'Score'}: ${w.score}/100`,
      isEstimatedExamPractice: isExam,
    });
  }

  for (const s of sessions.slice(0, 12)) {
    const dt = toValidDate(s.timestamp);
    const ms = dt ? dt.getTime() : 0;
    timelineRaw.push({
      id: `sess_${s.id}`,
      timestampMs: ms,
      dateLabel: formatShortDate(dt),
      category: s.activityType === 'coach' || s.activityType === 'roleplay' ? 'coach' : 'lesson',
      title: s.topic || 'Practice Session',
      detail: s.summary || `${s.activityType || 'practice'} · ${Math.max(1, Math.round((s.durationSeconds || 60) / 60))} min`,
    });
  }

  const recentActivity = timelineRaw
    .sort((a, b) => b.timestampMs - a.timestampMs)
    .slice(0, 16);

  // Adaptive Summary (respects >= 2 error threshold via adaptiveSnapshot)
  const weaknesses = Array.from(
    new Set([
      ...(params.adaptiveSnapshot?.weakTopics || []).map(
        t => `${t.topicTitle} (${t.accuracyPercent}% accuracy, ${t.incorrectCount} errors)`
      ),
      ...(params.adaptiveSnapshot?.repeatedMistakes || []).map(
        m => `${m.label} (${m.count} occurrences)`
      ),
    ])
  ).slice(0, 6);

  const strengths = Array.from(
    new Set([
      ...(params.adaptiveSnapshot?.masteredTopics || []).map(
        t => `${t.topicTitle} (${t.accuracyPercent}%)`
      ),
      ...(geMetrics.vocabularyStats.mastered > 0
        ? [`${geMetrics.vocabularyStats.mastered} vocabulary word(s) mastered`]
        : []),
    ])
  ).slice(0, 6);

  const improvements = Array.from(
    new Set([
      ...(params.companionMemory?.resolvedWeaknesses || []).map(w => `Improved: ${w}`),
      ...(geMetrics.scoreTrendDelta !== null && geMetrics.scoreTrendDelta > 0
        ? [`Quiz scores improved by +${geMetrics.scoreTrendDelta}% recently`]
        : []),
    ])
  ).slice(0, 6);

  // Separate Exam Prep Summary (strictly isolated from General English totals)
  const examTracks: UnifiedExamTrackSummary[] = Object.values(EXAM_PREP_TRACKS).map(track => {
    const courseId = buildExamCourseId(track.id);
    let tasksCompleted = 0;
    const recTopicSet = new Set<string>();
    for (const task of track.tasks) {
      if (courseProgress[`${courseId}_${task.id}`]?.status === 'completed') {
        tasksCompleted += 1;
      } else {
        for (const tid of task.foundationGrammarTopicIds || []) {
          if (
            courseProgress[`${ACADEMY_COURSE_IDS.grammar}_${tid}`]?.status !== 'completed' &&
            courseProgress[tid]?.status !== 'completed'
          ) {
            recTopicSet.add(tid);
          }
        }
      }
    }

    const stagesCompleted = track.stages.filter(stage => {
      const stageTasks = track.tasks.filter(t => getExamTaskStageId(t) === stage.id);
      return (
        stageTasks.length > 0 &&
        stageTasks.every(t => courseProgress[`${courseId}_${t.id}`]?.status === 'completed')
      );
    }).length;

    const matchingAttempts = examTestAttempts.filter(
      a => a.examTrackId === track.id || a.courseId === courseId
    );
    const matchingWritings = examWritings.filter(
      w => (w as any).examTrackId === track.id
    );
    const mockTaskIds = new Set(track.tasks.filter(t => t.isMockExam).map(t => t.id));
    const mockAttemptsCount = matchingAttempts.filter(a => mockTaskIds.has(a.lessonId)).length;

    const sectionStats = track.sections.map(sec => {
      const secTasks = track.tasks.filter(t => t.section === sec.id);
      const secTaskIds = new Set(secTasks.map(t => t.id));
      const completed = secTasks.filter(
        t => courseProgress[`${courseId}_${t.id}`]?.status === 'completed'
      ).length;
      const secAttemptScores = matchingAttempts
        .filter(a => a.moduleId === sec.id || secTaskIds.has(a.lessonId))
        .map(a => Number(a.score))
        .filter(n => Number.isFinite(n));
      const secWritingScores = matchingWritings
        .filter(w => String((w as any).activityType || '').includes(sec.id))
        .map(w => Number(w.score))
        .filter(n => Number.isFinite(n));
      const combinedSec = [...secAttemptScores, ...secWritingScores];
      return {
        sectionId: sec.id,
        completed,
        total: secTasks.length,
        bestScore: combinedSec.length > 0 ? Math.max(...combinedSec) : null,
      };
    });

    const scores = matchingAttempts.map(a => Number(a.score)).filter(n => Number.isFinite(n));
    return {
      trackId: track.id,
      title: track.shortTitle,
      tasksCompleted,
      totalTasks: track.tasks.length,
      stagesCompleted,
      totalStages: track.stages.length,
      practiceAttempts: matchingAttempts.length + matchingWritings.length,
      mockAttemptsCount,
      latestPracticeScore: matchingAttempts[0]?.score ?? null,
      bestPracticeScore: scores.length > 0 ? Math.max(...scores) : null,
      latestWritingFeedbackSummary: matchingWritings[0]?.feedback || null,
      sectionStats,
      recommendedFoundationTopicIds: Array.from(recTopicSet).slice(0, 3),
    };
  });

  const totalExamAttempts = examTestAttempts.length + examWritings.length;
  const hasAnyExamData =
    totalExamAttempts > 0 ||
    Object.entries(courseProgress).some(
      ([k, rec]) =>
        (k.startsWith('academy_en_exam_') || rec?.skillArea === 'exam_prep') &&
        (rec?.status === 'completed' || rec?.status === 'in_progress')
    );

  // Strict General English quiz stats
  const geCombinedScores = [
    ...geQuizResults.map(q => Number(q.scorePercentage)).filter(n => Number.isFinite(n)),
    ...geTestAttempts.map(t => Number(t.score)).filter(n => Number.isFinite(n)),
  ];
  const geQuizAttemptsCount = Math.max(geTestAttempts.length, geQuizResults.length);

  return {
    hasAnyData: geMetrics.hasAnyActivity || lessonsCompleted > 0 || lessonsInProgress > 0 || hasAnyExamData,
    overall: {
      lessonsCompleted,
      lessonsInProgress,
      totalLessonsAvailable,
      grammarTopicsCompleted: grammarCompleted,
      grammarTopicsTotal: grammarTotal,
      grammarModulesCompleted,
      grammarModulesTotal: ENGLISH_GRAMMAR_MODULES.length,
      thirtyDayCompleted,
      thirtyDayTotal: THIRTY_DAY_PROGRAM_PLAN.length,
      vocabTotal: geMetrics.vocabularyStats.total,
      vocabMastered: geMetrics.vocabularyStats.mastered,
      vocabReviewed: geMetrics.vocabularyStats.reviewed,
      vocabDueCount: geMetrics.vocabularyStats.dueCount,
      quizAttemptsCount: geQuizAttemptsCount,
      averageQuizScore: geMetrics.averageQuizScore,
      bestQuizScore: geCombinedScores.length > 0 ? Math.max(...geCombinedScores) : null,
      activeStreakDays: geMetrics.activeStreakDays,
      measuredMinutes: geMetrics.measuredMinutes,
      selectedLevel: params.selectedLevel || 'Beginner (A1-A2)',
    },
    skillSections,
    quizHistory,
    adaptiveSummary: {
      strengths,
      weaknesses,
      improvements,
      hasEnoughDataForAnalysis:
        geQuizAttemptsCount + geWritings.length >= 2 ||
        weaknesses.length > 0 ||
        strengths.length > 0,
    },
    recentActivity,
    examPrep: {
      hasAnyExamData,
      totalExamAttempts,
      tracks: examTracks,
      disclaimer: EXAM_PREP_DISCLAIMER,
    },
  };
}

