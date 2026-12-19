import {
  AcademyCourseLevelId,
  AcademyDestinationId,
  AcademyModuleProgressStat,
  AcademyProgressRecord,
  AcademyProgressSummary,
  AcademySkillArea,
  ExamTrackId,
} from '../types/englishAcademy';
import {
  ACADEMY_COURSE_IDS,
  ACADEMY_SKILL_MODULES,
  ENGLISH_GRAMMAR_MODULES,
  findGrammarTopicById,
  findSkillTopicById,
  findThirtyDayPlanById,
  THIRTY_DAY_PROGRAM_PLAN,
} from './englishAcademyCurriculum';
import { buildExamCourseId } from './examPrepCurriculum';
import {
  CoachMemoryProfile,
  QuizResultItem,
  recordLearningSession,
  recordQuizResult,
  recordTestAttempt,
  saveCoachMemory,
  saveLessonProgress,
} from './learningService';

const SAFE_DOC_ID_REGEX = /^[a-zA-Z0-9_-]{1,128}$/;

export function isValidFirestoreId(id: string): boolean {
  return SAFE_DOC_ID_REGEX.test(id);
}

export function buildAcademyProgressDocId(courseId: string, lessonId: string): string {
  return `${courseId}_${lessonId}`;
}

export function isRealAuthenticatedUser(userId?: string | null): userId is string {
  return Boolean(userId && typeof userId === 'string' && userId !== 'user_current' && isValidFirestoreId(userId));
}

export function inferAcademySkillArea(courseId: string): AcademySkillArea {
  if (courseId === ACADEMY_COURSE_IDS.program30Day) return 'program_30_day';
  if (courseId === ACADEMY_COURSE_IDS.speaking) return 'speaking';
  if (courseId === ACADEMY_COURSE_IDS.writing) return 'writing';
  if (courseId === ACADEMY_COURSE_IDS.listening) return 'listening';
  if (courseId === ACADEMY_COURSE_IDS.reading) return 'reading';
  if (courseId === ACADEMY_COURSE_IDS.vocabulary) return 'vocabulary';
  if (courseId.startsWith('academy_en_exam_')) return 'exam_prep';
  return 'grammar';
}

export interface SaveAcademyProgressParams {
  userId: string;
  courseId: string;
  lessonId: string;
  status: 'in_progress' | 'completed';
  moduleId?: string;
  skillArea: AcademySkillArea;
  level: AcademyCourseLevelId;
  targetLanguageCode?: string;
  nativeLanguageCode?: string;
  score?: number;
  bestScore?: number;
  latestScore?: number;
  attemptsCount?: number;
  lastPracticedAt?: string;
  topicTitle?: string;
  logSessionOnComplete?: boolean;
}

/**
 * Persists Academy lesson/topic/day progress to users/{userId}/courseProgress/{courseId}_{lessonId}.
 * Validates safe IDs and isolates strictly by authenticated userId.
 */
export async function saveAcademyItemProgress(params: SaveAcademyProgressParams): Promise<void> {
  const {
    userId,
    courseId,
    lessonId,
    status,
    moduleId,
    skillArea,
    level,
    targetLanguageCode = 'en',
    nativeLanguageCode = 'en',
    score,
    bestScore,
    latestScore,
    attemptsCount,
    lastPracticedAt,
    topicTitle,
    logSessionOnComplete = false,
  } = params;

  if (!isRealAuthenticatedUser(userId)) return;

  const docId = buildAcademyProgressDocId(courseId, lessonId);
  if (!isValidFirestoreId(docId)) {
    throw new Error(`Invalid Academy progress document ID: ${docId}`);
  }

  await saveLessonProgress(userId, {
    courseId,
    lessonId,
    status,
    targetLanguageCode,
    nativeLanguageCode,
    score,
    bestScore,
    latestScore,
    attemptsCount,
    lastPracticedAt,
    moduleId,
    level,
    skillArea,
    trackType: skillArea,
    lastAccessedAt: new Date().toISOString(),
  });

  if (status === 'completed' && logSessionOnComplete && topicTitle) {
    await recordLearningSession(userId, {
      language: 'English',
      level,
      topic: topicTitle,
      activityType: 'lesson',
      durationSeconds: 180,
      messageCount: 1,
      summary: `Completed English Academy item: ${topicTitle} (${level}).`,
    }).catch(() => {});
  }
}

/**
 * Records a completed Academy quiz or interactive drill attempt into testAttempts,
 * quizResults, sessions, and updates bestScore / latestScore / attemptsCount on courseProgress
 * without falsely marking an item completed just because it was opened.
 */
export async function recordAcademyQuizAttempt(params: {
  userId: string;
  courseId: string;
  lessonId: string;
  moduleId?: string;
  topicTitle: string;
  quizScope: 'topic' | 'module' | 'mixed' | 'drill';
  difficulty: AcademyCourseLevelId;
  skillArea?: AcademySkillArea;
  nativeLanguageCode?: string;
  totalQuestions: number;
  correctCount: number;
  questionIds: string[];
  missedQuestionIds: string[];
  missedTopicIds: string[];
  exerciseTypeStats?: Record<string, { attempts: number; incorrect: number }>;
  answers?: Array<{ questionId: string; isCorrect: boolean; topicId?: string }>;
  durationSeconds?: number;
  existingProgress?: Record<string, any>;
}): Promise<{
  score: number;
  bestScore: number;
  attemptsCount: number;
  status: 'in_progress' | 'completed';
}> {
  const {
    userId,
    courseId,
    lessonId,
    moduleId,
    topicTitle,
    quizScope,
    difficulty,
    skillArea = inferAcademySkillArea(courseId),
    nativeLanguageCode = 'en',
    totalQuestions,
    correctCount,
    questionIds,
    missedQuestionIds,
    missedTopicIds,
    exerciseTypeStats,
    answers,
    durationSeconds = 60,
    existingProgress,
  } = params;

  const score = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const incorrectCount = Math.max(0, totalQuestions - correctCount);
  const prevBest = typeof existingProgress?.bestScore === 'number'
    ? existingProgress.bestScore
    : typeof existingProgress?.score === 'number'
    ? existingProgress.score
    : 0;
  const bestScore = Math.max(prevBest, score);
  const attemptsCount = (Number(existingProgress?.attemptsCount) || 0) + 1;
  const nextStatus: 'in_progress' | 'completed' =
    existingProgress?.status === 'completed' || (score >= 70 && totalQuestions >= 2)
      ? 'completed'
      : 'in_progress';

  if (!isRealAuthenticatedUser(userId)) {
    return { score, bestScore, attemptsCount, status: nextStatus };
  }

  const mappedQuizType: QuizResultItem['quizType'] =
    skillArea === 'program_30_day'
      ? 'multiple_choice'
      : skillArea === 'speaking' || skillArea === 'writing' || skillArea === 'listening' || skillArea === 'reading'
      ? skillArea
      : skillArea === 'exam_prep'
      ? 'exam_practice'
      : 'grammar';

  await recordTestAttempt(userId, {
    lessonId,
    courseId,
    moduleId,
    topicTitle,
    skillArea,
    quizScope,
    difficulty,
    score,
    totalQuestions,
    correctCount,
    incorrectCount,
    questionIds,
    missedQuestionIds,
    missedTopicIds,
    exerciseTypeStats,
    durationSeconds,
    answers,
  }).catch(() => {});

  await recordQuizResult(userId, {
    quizType: mappedQuizType,
    language: 'en',
    totalQuestions,
    correctCount,
    scorePercentage: score,
    durationSeconds,
  }).catch(() => {});

  await recordLearningSession(userId, {
    language: 'English',
    level: difficulty,
    topic: topicTitle,
    activityType: skillArea === 'program_30_day' ? 'lesson' : skillArea === 'writing' ? 'writing' : 'grammar',
    durationSeconds,
    messageCount: totalQuestions,
    summary: `Quiz on ${topicTitle}: ${correctCount}/${totalQuestions} (${score}%).`,
  }).catch(() => {});

  if (lessonId && !lessonId.startsWith('mixed_') && !lessonId.startsWith('module_')) {
    await saveAcademyItemProgress({
      userId,
      courseId,
      lessonId,
      moduleId,
      skillArea,
      level: difficulty,
      status: nextStatus,
      score: bestScore,
      bestScore,
      latestScore: score,
      attemptsCount,
      lastPracticedAt: new Date().toISOString(),
      nativeLanguageCode,
      topicTitle,
      logSessionOnComplete: false,
    }).catch(() => {});

    if (score >= 70 && !lessonId.startsWith('drill_')) {
      void import('./economyService')
        .then(({ completeVerifiedLesson }) =>
          completeVerifiedLesson({
            courseId,
            lessonId,
            totalQuestions,
            correctCount,
            durationSeconds,
          })
        )
        .catch(() => {});
    }
  }

  return { score, bestScore, attemptsCount, status: nextStatus };
}

/**
 * Persists separate IELTS / PTE Exam Prep progress (isolated from General English academy stats).
 */
export async function saveExamPracticeAttempt(params: {
  userId?: string | null;
  trackId: ExamTrackId;
  taskId: string;
  section: string;
  taskTitle: string;
  scorePercent: number | null;
  correctCount: number;
  totalQuestions: number;
  isUngradedSelfCheck?: boolean;
  nativeLanguageCode?: string;
  durationSeconds?: number;
  existingProgress?: Record<string, any>;
}): Promise<{ bestScore: number | null; attemptsCount: number; status: 'in_progress' | 'completed' }> {
  const {
    userId,
    trackId,
    taskId,
    section,
    taskTitle,
    scorePercent,
    correctCount,
    totalQuestions,
    isUngradedSelfCheck = false,
    nativeLanguageCode = 'en',
    durationSeconds = 90,
    existingProgress,
  } = params;

  const prevBest =
    typeof existingProgress?.bestScore === 'number'
      ? existingProgress.bestScore
      : typeof existingProgress?.score === 'number'
      ? existingProgress.score
      : null;

  const hasNumericScore =
    !isUngradedSelfCheck && typeof scorePercent === 'number' && Number.isFinite(scorePercent);

  const bestScore: number | null = hasNumericScore
    ? Math.max(prevBest ?? 0, scorePercent as number)
    : prevBest;

  const attemptsCount = (Number(existingProgress?.attemptsCount) || 0) + 1;
  const status: 'in_progress' | 'completed' =
    existingProgress?.status === 'completed' ||
    isUngradedSelfCheck ||
    (hasNumericScore && (scorePercent as number) >= 50) ||
    totalQuestions === 0
      ? 'completed'
      : 'in_progress';

  if (!isRealAuthenticatedUser(userId)) {
    return { bestScore, attemptsCount, status };
  }

  const courseId = buildExamCourseId(trackId);
  await saveLessonProgress(userId, {
    courseId,
    lessonId: taskId,
    status,
    moduleId: section,
    skillArea: 'exam_prep',
    trackType: trackId,
    level: 'Intermediate',
    score: bestScore ?? undefined,
    bestScore: bestScore ?? undefined,
    latestScore: hasNumericScore ? (scorePercent as number) : undefined,
    attemptsCount,
    lastPracticedAt: new Date().toISOString(),
    nativeLanguageCode,
    targetLanguageCode: 'en',
  }).catch(() => {});

  if (totalQuestions > 0 && hasNumericScore) {
    await recordTestAttempt(userId, {
      lessonId: taskId,
      courseId,
      moduleId: section,
      topicTitle: taskTitle,
      skillArea: 'exam_prep',
      examTrackId: trackId,
      isEstimatedExamPractice: true,
      quizScope: 'exam_practice',
      difficulty: trackId,
      score: scorePercent as number,
      totalQuestions,
      correctCount,
      incorrectCount: Math.max(0, totalQuestions - correctCount),
      durationSeconds,
    }).catch(() => {});
  }

  return { bestScore, attemptsCount, status };
}

/**
 * Records non-destructive last-accessed timestamp for an Academy item without falsely marking it completed.
 */
export async function touchAcademyLastAccessed(params: {
  userId: string;
  courseId: string;
  lessonId: string;
  moduleId?: string;
  skillArea: AcademySkillArea;
  level: AcademyCourseLevelId;
  nativeLanguageCode?: string;
  existingStatus?: 'not_started' | 'in_progress' | 'completed';
}): Promise<void> {
  if (!isRealAuthenticatedUser(params.userId)) return;
  const nextStatus: 'in_progress' | 'completed' =
    params.existingStatus === 'completed' ? 'completed' : 'in_progress';

  await saveAcademyItemProgress({
    userId: params.userId,
    courseId: params.courseId,
    lessonId: params.lessonId,
    status: nextStatus,
    moduleId: params.moduleId,
    skillArea: params.skillArea,
    level: params.level,
    nativeLanguageCode: params.nativeLanguageCode,
    logSessionOnComplete: false,
  });
}

/**
 * Safely switches the user's active Academy course level without deleting or altering any existing courseProgress entries.
 */
export async function persistAcademyLevelPreference(params: {
  userId?: string | null;
  newLevel: AcademyCourseLevelId;
  legacyLevel: 'Beginner (A1-A2)' | 'Intermediate (B1-B2)' | 'Advanced (C1-C2)';
  coachMemory?: CoachMemoryProfile | null;
  updateProfileData?: (updates: Record<string, any>) => Promise<void>;
}): Promise<void> {
  const { userId, legacyLevel, coachMemory, updateProfileData } = params;

  if (updateProfileData) {
    await updateProfileData({ learningLevel: legacyLevel }).catch(() => {});
  }

  if (isRealAuthenticatedUser(userId) && coachMemory) {
    await saveCoachMemory(userId, {
      ...coachMemory,
      userId,
      currentLevel: legacyLevel,
    }).catch(() => {});
  }
}

function getRecordTimestampMs(record: AcademyProgressRecord | undefined): number {
  if (!record) return 0;
  if (typeof record.lastAccessedAt === 'string') {
    const ms = Date.parse(record.lastAccessedAt);
    if (!Number.isNaN(ms)) return ms;
  }
  if (record.completedAt && typeof record.completedAt?.toMillis === 'function') {
    return record.completedAt.toMillis();
  }
  if (typeof record.completedAt === 'string') {
    const ms = Date.parse(record.completedAt);
    if (!Number.isNaN(ms)) return ms;
  }
  return 0;
}

/**
 * Computes genuine Academy completion metrics strictly from real courseProgress records.
 * Never fabricates progress percentages when records are absent.
 */
export function computeAcademyProgressSummary(
  courseProgress: Record<string, any> = {}
): AcademyProgressSummary {
  const safeProgress = courseProgress && typeof courseProgress === 'object' ? courseProgress : {};

  let grammarCompleted = 0;
  let grammarTotal = 0;

  const grammarModules: AcademyModuleProgressStat[] = ENGLISH_GRAMMAR_MODULES.map(mod => {
    let completedCount = 0;
    let inProgressCount = 0;

    for (const topic of mod.topics) {
      const key = buildAcademyProgressDocId(ACADEMY_COURSE_IDS.grammar, topic.id);
      const entry = safeProgress[key];
      if (entry?.status === 'completed') {
        completedCount += 1;
      } else if (entry?.status === 'in_progress') {
        inProgressCount += 1;
      }
    }

    const totalCount = mod.topics.length;
    grammarCompleted += completedCount;
    grammarTotal += totalCount;

    return {
      moduleId: mod.id,
      moduleNumber: mod.moduleNumber,
      title: mod.shortTitle,
      completedCount,
      inProgressCount,
      totalCount,
      completionPercent: totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0,
    };
  });

  const countSkillCompleted = (skillKey: 'speaking' | 'writing' | 'listening' | 'reading') => {
    const mod = ACADEMY_SKILL_MODULES[skillKey];
    let completed = 0;
    for (const t of mod.topics) {
      const key = buildAcademyProgressDocId(mod.courseId, t.id);
      if (safeProgress[key]?.status === 'completed') completed += 1;
    }
    return { completed, total: mod.topics.length };
  };

  const speakingStats = countSkillCompleted('speaking');
  const writingStats = countSkillCompleted('writing');
  const listeningStats = countSkillCompleted('listening');
  const readingStats = countSkillCompleted('reading');

  let thirtyDayCompleted = 0;
  const thirtyDayTotal = THIRTY_DAY_PROGRAM_PLAN.length;
  for (const day of THIRTY_DAY_PROGRAM_PLAN) {
    const key = buildAcademyProgressDocId(ACADEMY_COURSE_IDS.program30Day, day.id);
    if (safeProgress[key]?.status === 'completed') thirtyDayCompleted += 1;
  }

  const skillModuleStats = {
    speaking: speakingStats,
    writing: writingStats,
    listening: listeningStats,
    reading: readingStats,
  };

  let lastAccessedItem: AcademyProgressSummary['lastAccessedItem'] = null;
  let latestMs = -1;

  for (const [docKey, rawRecord] of Object.entries(safeProgress)) {
    const rec = rawRecord as AcademyProgressRecord | undefined;
    if (!rec || !rec.courseId || !rec.lessonId) continue;

    let destination: AcademyDestinationId | null = null;
    let resolvedTitle: string | null = null;
    let resolvedModuleId: string | undefined = rec.moduleId;
    let programmeLabel: string | undefined;
    let level: AcademyCourseLevelId | undefined = rec.level;
    let cefrReference: 'A1-A2' | 'B1-B2' | 'C1-C2' | undefined;
    let estimatedMinutes: number | undefined;
    let lessonIndexLabel: string | undefined;
    let moduleProgressCompleted: number | undefined;
    let moduleProgressTotal: number | undefined;

    if (rec.courseId === ACADEMY_COURSE_IDS.grammar) {
      const match = findGrammarTopicById(rec.lessonId);
      if (match) {
        destination = 'grammar';
        resolvedTitle = match.topic.title;
        resolvedModuleId = match.module.id;
        programmeLabel = 'General English Academy';
        level = match.topic.level;
        cefrReference = match.topic.cefrReference;
        estimatedMinutes = match.topic.estimatedMinutes;
        lessonIndexLabel = `Module ${String(match.module.moduleNumber).padStart(2, '0')} · Lesson ${String(match.topic.order).padStart(2, '0')}`;
        const modStat = grammarModules.find(m => m.moduleId === match.module.id);
        if (modStat) {
          moduleProgressCompleted = modStat.completedCount;
          moduleProgressTotal = modStat.totalCount;
        }
      }
    } else if (rec.courseId === ACADEMY_COURSE_IDS.program30Day) {
      const dayMatch = findThirtyDayPlanById(rec.lessonId);
      if (dayMatch) {
        destination = 'program_30_day';
        resolvedTitle = dayMatch.title;
        programmeLabel = '30-Day English Programme';
        level = dayMatch.levelFocus;
        cefrReference =
          dayMatch.levelFocus === 'Beginner'
            ? 'A1-A2'
            : dayMatch.levelFocus === 'Intermediate'
            ? 'B1-B2'
            : 'C1-C2';
        estimatedMinutes = dayMatch.estimatedMinutes;
        lessonIndexLabel = `Day ${String(dayMatch.dayNumber).padStart(2, '0')} of ${thirtyDayTotal}`;
        moduleProgressCompleted = thirtyDayCompleted;
        moduleProgressTotal = thirtyDayTotal;
      }
    } else if (
      rec.courseId === ACADEMY_COURSE_IDS.speaking ||
      rec.courseId === ACADEMY_COURSE_IDS.writing ||
      rec.courseId === ACADEMY_COURSE_IDS.listening ||
      rec.courseId === ACADEMY_COURSE_IDS.reading
    ) {
      const skillMatch = findSkillTopicById(rec.lessonId);
      if (skillMatch) {
        destination = skillMatch.module.id;
        resolvedTitle = skillMatch.topic.title;
        programmeLabel = skillMatch.module.title;
        level = skillMatch.topic.level;
        cefrReference = skillMatch.topic.cefrReference;
        estimatedMinutes = skillMatch.topic.estimatedMinutes;
        lessonIndexLabel = `Lesson ${String(skillMatch.topic.order).padStart(2, '0')}`;
        const stat = skillModuleStats[skillMatch.module.id];
        if (stat) {
          moduleProgressCompleted = stat.completed;
          moduleProgressTotal = stat.total;
        }
      }
    }

    if (destination && resolvedTitle) {
      const ts = getRecordTimestampMs(rec);
      if (ts >= latestMs || !lastAccessedItem) {
        latestMs = ts;
        lastAccessedItem = {
          courseId: rec.courseId,
          lessonId: rec.lessonId,
          title: resolvedTitle,
          destination,
          moduleId: resolvedModuleId,
          lastAccessedAt: typeof rec.lastAccessedAt === 'string' ? rec.lastAccessedAt : undefined,
          programmeLabel,
          level,
          cefrReference,
          estimatedMinutes,
          status: rec.status,
          lessonIndexLabel,
          moduleProgressCompleted,
          moduleProgressTotal,
        };
      }
    }
    void docKey;
  }

  const totalAcademyCompleted =
    grammarCompleted +
    speakingStats.completed +
    writingStats.completed +
    listeningStats.completed +
    readingStats.completed +
    thirtyDayCompleted;

  const totalAcademyItems =
    grammarTotal +
    speakingStats.total +
    writingStats.total +
    listeningStats.total +
    readingStats.total +
    thirtyDayTotal;

  return {
    grammarCompleted,
    grammarTotal,
    grammarPercent: grammarTotal > 0 ? Math.round((grammarCompleted / grammarTotal) * 100) : 0,
    grammarModules,
    speakingCompleted: speakingStats.completed,
    speakingTotal: speakingStats.total,
    writingCompleted: writingStats.completed,
    writingTotal: writingStats.total,
    listeningCompleted: listeningStats.completed,
    listeningTotal: listeningStats.total,
    readingCompleted: readingStats.completed,
    readingTotal: readingStats.total,
    thirtyDayCompleted,
    thirtyDayTotal,
    thirtyDayPercent: thirtyDayTotal > 0 ? Math.round((thirtyDayCompleted / thirtyDayTotal) * 100) : 0,
    totalAcademyCompleted,
    totalAcademyItems,
    lastAccessedItem,
  };
}
