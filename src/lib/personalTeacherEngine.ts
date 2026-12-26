/**
 * NixTalk AI Personal English Teacher Engine
 * Shared pure domain module (safe in both browser React and Node Express server):
 * - Builds unified PersonalLearningContext strictly from genuine user data
 * - Routes across 7 personal teaching modes + Auto intent detection
 * - Matches real grammar topics across all 20 modules (232 topics) & 30-Day Programme
 * - Validates actionable Academy / Practice / Vocab / Writing / Speaking deep links
 * - Computes explainable adaptive difficulty advice without altering user-chosen CEFR level
 */

import type {
  AcademyCourseLevelId,
  ExamTrackId,
  ThirtyDayWritingActivityType,
} from '../types/englishAcademy';
import type {
  CoachMemoryProfile,
  LearnerAnalyticsData,
  LearningSessionItem,
  QuizResultItem,
  TestAttemptRecord,
  UserVocabularyItem,
  WritingEvaluationRecord,
} from './learningService';
import {
  CoachSessionContext,
  DefaultTeachingPreference,
  TeachingModeId,
  normalizeDefaultTeachingPreference,
  normalizeLearnLevel,
} from './companionMemory';
import {
  AdaptiveLearningSnapshot,
  AdaptiveRevisionRecommendation,
  computeAdaptiveLearningSnapshot,
  isVocabularyDueForReview,
} from './adaptiveLearningEngine';
import {
  ACADEMY_COURSE_IDS,
  ACADEMY_SKILL_MODULES,
  ENGLISH_GRAMMAR_MODULES,
  THIRTY_DAY_PROGRAM_PLAN,
  findGrammarTopicById,
  findSkillTopicById,
  mapLearnLevelToAcademyLevel,
} from './englishAcademyCurriculum';
import { buildExamCourseId, EXAM_PREP_TRACKS } from './examPrepCurriculum';

export type CoachActionDestination =
  | 'grammar_topic'
  | 'skill_topic'
  | 'exam_prep'
  | 'vocabulary_builder'
  | 'thirty_day'
  | 'practice_drills'
  | 'writing_evaluator'
  | 'vocabulary_review'
  | 'speaking_practice'
  | 'progress';

export interface CoachRecommendedAction {
  id: string;
  destination: CoachActionDestination;
  label: string;
  reason?: string;
  topicId?: string;
  skillTopicId?: string;
  examTrackId?: ExamTrackId;
  dayNumber?: number;
  drillCategory?: string;
  writingPrompt?: string;
  writingActivityType?: ThirtyDayWritingActivityType;
  speakingPhrase?: string;
}

export interface CoachWritingReview {
  original: string;
  corrected: string;
  explanation: string;
  grammarNotes: string[];
  vocabularyUpgrades: string[];
  structureTip: string;
  improvedVersion: string;
  suggestedWritingPrompt?: string;
  suggestedActivityType?: ThirtyDayWritingActivityType;
}

export interface TeachingModeMeta {
  id: TeachingModeId;
  label: string;
  shortLabel: string;
  description: string;
  starterPrompt: string;
}

export const TEACHING_MODE_DEFINITIONS: TeachingModeMeta[] = [
  {
    id: 'auto',
    label: 'Auto Teacher',
    shortLabel: 'Auto',
    description: 'Detects whether you need a quick answer, mini-lesson, practice drill, writing help, or conversation.',
    starterPrompt: 'Help me continue from my recent progress.',
  },
  {
    id: 'explain',
    label: 'Explain Something',
    shortLabel: 'Explain',
    description: 'Clear explanation, rules, contrasting examples, common mistakes, and a quick check.',
    starterPrompt: 'Explain a tricky English concept with simple examples.',
  },
  {
    id: 'practice',
    label: 'Practise With Me',
    shortLabel: 'Practise',
    description: 'Interactive one-question-at-a-time coaching with instant feedback and hints.',
    starterPrompt: 'Give me one interactive question at my level and check my answer.',
  },
  {
    id: 'conversation',
    label: 'Conversation Practice',
    shortLabel: 'Conversation',
    description: 'Natural real-life dialogue with gentle separated feedback.',
    starterPrompt: "Let's have a realistic everyday English conversation.",
  },
  {
    id: 'grammar',
    label: 'Grammar Teacher',
    shortLabel: 'Grammar',
    description: 'Connects explanations directly to NixTalk’s 232 grammar lessons and practice.',
    starterPrompt: 'Teach me an English grammar rule with clear examples and one practice question.',
  },
  {
    id: 'writing',
    label: 'Writing Teacher',
    shortLabel: 'Writing',
    description: 'Improves sentences, emails, paragraphs, and essays with rewritten feedback.',
    starterPrompt: 'Check a short paragraph or email I write and show an improved version.',
  },
  {
    id: 'vocabulary',
    label: 'Vocabulary Teacher',
    shortLabel: 'Vocabulary',
    description: 'Word meanings, pronunciation, collocations, examples, and one-click saving.',
    starterPrompt: 'Teach me useful everyday words and collocations at my level.',
  },
  {
    id: 'revision',
    label: 'Revision Teacher',
    shortLabel: 'Revision',
    description: 'Builds targeted revision from your weak grammar topics, due words, and course progress.',
    starterPrompt: 'What should I revise today based on my real progress and mistakes?',
  },
];

export interface MatchedAcademyGrammarTopic {
  topicId: string;
  moduleId: string;
  moduleTitle: string;
  title: string;
  shortDescription: string;
  cefr: string;
  level: AcademyCourseLevelId;
  score: number;
}

export interface AdaptiveDifficultyAdvice {
  chosenLevel: string;
  scaffoldingAdjustment: 'supportive' | 'steady' | 'challenge';
  suggestedPracticeLevel?: AcademyCourseLevelId;
  reason: string;
}

export interface PersonalLearningContext {
  targetLanguage: string;
  level: string;
  academyLevel: AcademyCourseLevelId;
  explanationLanguage: string;
  hasGenuineProgress: boolean;
  grammarProgress: {
    completedTopicsCount: number;
    totalTopicsCount: number;
    completedModulesCount: number;
    totalModulesCount: number;
    completedTopicIds: string[];
    inProgressTopicIds: string[];
    nextTopics: Array<{ topicId: string; title: string; moduleTitle: string }>;
  };
  thirtyDayProgress: {
    completedDaysCount: number;
    totalDaysCount: number;
    completedLessonsCount: number;
    totalLessonsCount: number;
    completedDayNumbers: number[];
    nextDayNumber: number;
    nextDayId: string;
    nextDayTitle: string;
  };
  vocabularyStats: {
    total: number;
    learning: number;
    reviewed: number;
    mastered: number;
    dueCount: number;
    dueWordsSample: string[];
    weakWordsSample: string[];
  };
  quizStats: {
    attemptsCount: number;
    averageScore: number | null;
    bestScore: number | null;
    latestScore: number | null;
    recentTopicTitles: string[];
  };
  writingStats: {
    evaluationsCount: number;
    averageScore: number | null;
    recentErrors: string[];
  };
  speakingAndSessions: {
    totalSessionsCount: number;
    speakingSessionsCount: number;
    roleplaySessionsCount: number;
    totalPracticeMinutes: number;
  };
  skillCourses?: {
    speakingCompleted: number;
    speakingTotal: number;
    writingCompleted: number;
    writingTotal: number;
    listeningCompleted: number;
    listeningTotal: number;
    readingCompleted: number;
    readingTotal: number;
  };
  examPrep?: {
    hasAnyExamData: boolean;
    totalAttempts: number;
    practicedTracks: string[];
  };
  weakGrammarTopics: Array<{
    topicId: string;
    topicTitle: string;
    accuracyPercent: number;
    incorrectCount: number;
  }>;
  repeatedMistakePatterns: Array<{
    label: string;
    count: number;
  }>;
  masteredTopics: string[];
  resolvedWeaknesses: string[];
  explicitGoals: string[];
  revisionRecommendations: AdaptiveRevisionRecommendation[];
  difficultyAdvice: AdaptiveDifficultyAdvice;
}

export interface PersonalPlanActivity {
  type: 'lesson' | 'vocab' | 'grammar' | 'scenario' | 'writing' | 'speaking' | 'drills';
  title: string;
  description: string;
  reason: string;
  estimatedMinutes: number;
  status: 'pending' | 'completed';
  destination: CoachActionDestination;
  topicId?: string;
  dayNumber?: number;
  drillCategory?: string;
  writingPrompt?: string;
  writingActivityType?: ThirtyDayWritingActivityType;
}

export interface PersonalLearningPlan {
  id?: string;
  dailyGoal: string;
  summaryReason?: string;
  targetLanguage: string;
  level: string;
  date?: string;
  isCompleted?: boolean;
  activities: PersonalPlanActivity[];
}

const TOTAL_GRAMMAR_TOPICS = ENGLISH_GRAMMAR_MODULES.reduce(
  (sum, mod) => sum + mod.topics.length,
  0
);

function parseDayNumberFromId(lessonOrDayId: string): number | null {
  const m = lessonOrDayId.match(/day[_-]?(\d{1,2})/i);
  if (!m) return null;
  const num = Number(m[1]);
  return num >= 1 && num <= 30 ? num : null;
}

/**
 * Computes genuine adaptive exercise scaffolding advice without ever overriding the learner's chosen level.
 */
export function computeAdaptiveDifficultyAdvice(params: {
  chosenLevel: string;
  adaptiveSnapshot: AdaptiveLearningSnapshot;
  writingEvaluations?: WritingEvaluationRecord[];
}): AdaptiveDifficultyAdvice {
  const chosenAcademy = mapLearnLevelToAcademyLevel(params.chosenLevel);
  const { adaptiveSnapshot } = params;
  const latestScore = adaptiveSnapshot.latestScore;
  const avgWriting =
    params.writingEvaluations && params.writingEvaluations.length > 0
      ? Math.round(
          params.writingEvaluations.reduce((s, w) => s + (Number(w.score) || 0), 0) /
            params.writingEvaluations.length
        )
      : null;

  if (!adaptiveSnapshot.hasGenuineData) {
    return {
      chosenLevel: params.chosenLevel,
      scaffoldingAdjustment: 'steady',
      reason: `Exercises match your selected ${chosenAcademy} level because no completed quiz or drill history is recorded yet.`,
    };
  }

  const weakCount = adaptiveSnapshot.weakTopics.length + adaptiveSnapshot.repeatedMistakes.length;

  if (
    weakCount >= 2 ||
    (latestScore !== null && latestScore < 60 && adaptiveSnapshot.totalQuizAttempts >= 2)
  ) {
    return {
      chosenLevel: params.chosenLevel,
      scaffoldingAdjustment: 'supportive',
      suggestedPracticeLevel:
        chosenAcademy === 'Advanced'
          ? 'Intermediate'
          : chosenAcademy === 'Intermediate'
          ? 'Beginner'
          : 'Beginner',
      reason: `Using clearer step-by-step scaffolding because recent attempts showed ${weakCount > 0 ? `${weakCount} recurring focus area(s)` : `a ${latestScore}% recent score`} while keeping your chosen ${chosenAcademy} level.`,
    };
  }

  if (
    adaptiveSnapshot.totalQuizAttempts >= 2 &&
    adaptiveSnapshot.masteredTopics.length >= 2 &&
    latestScore !== null &&
    latestScore >= 88 &&
    weakCount === 0 &&
    (avgWriting === null || avgWriting >= 82)
  ) {
    return {
      chosenLevel: params.chosenLevel,
      scaffoldingAdjustment: 'challenge',
      suggestedPracticeLevel:
        chosenAcademy === 'Beginner'
          ? 'Intermediate'
          : chosenAcademy === 'Intermediate'
          ? 'Advanced'
          : 'Advanced',
      reason: `Adding slightly richer challenge questions because you scored ${latestScore}% recently and mastered ${adaptiveSnapshot.masteredTopics.length} topic(s) (your chosen ${chosenAcademy} level remains unchanged unless you update it).`,
    };
  }

  return {
    chosenLevel: params.chosenLevel,
    scaffoldingAdjustment: 'steady',
    reason: `Exercises stay matched to your ${chosenAcademy} level based on your recent activity.`,
  };
}

/**
 * Builds an accurate, non-fabricated PersonalLearningContext from genuine NixTalk learner records.
 */
export function buildPersonalLearningContext(params: {
  targetLanguage: string;
  level: string;
  explanationLanguage: string;
  courseProgress?: Record<string, any>;
  testAttempts?: TestAttemptRecord[];
  quizResults?: QuizResultItem[];
  vocabulary?: UserVocabularyItem[];
  writingEvaluations?: WritingEvaluationRecord[];
  learningSessions?: LearningSessionItem[];
  coachMemory?: CoachMemoryProfile | null;
  learnerAnalytics?: LearnerAnalyticsData | null;
  adaptiveSnapshot?: AdaptiveLearningSnapshot;
  now?: Date;
}): PersonalLearningContext {
  const courseProgress = params.courseProgress || {};
  const testAttempts = params.testAttempts || [];
  const quizResults = params.quizResults || [];
  const vocabulary = params.vocabulary || [];
  const writingEvaluations = params.writingEvaluations || [];
  const learningSessions = params.learningSessions || [];
  const coachMemory = params.coachMemory || null;
  const normalizedLevel = normalizeLearnLevel(params.level, params.targetLanguage);
  const academyLevel = mapLearnLevelToAcademyLevel(normalizedLevel);
  const now = params.now || new Date();

  const adaptiveSnapshot =
    params.adaptiveSnapshot ||
    computeAdaptiveLearningSnapshot({
      testAttempts,
      quizResults,
      writingEvaluations,
      vocabulary,
      courseProgress,
      coachMemory,
      learnerAnalytics: params.learnerAnalytics,
      now,
    });

  // Resolve real Grammar Academy progress across all 20 modules (232 topics)
  const completedTopicIds: string[] = [];
  const inProgressTopicIds: string[] = [];
  let completedModulesCount = 0;

  for (const mod of ENGLISH_GRAMMAR_MODULES) {
    let modDone = 0;
    for (const topic of mod.topics) {
      const rec =
        courseProgress[`${ACADEMY_COURSE_IDS.grammar}_${topic.id}`] ||
        courseProgress[topic.id];
      if (rec?.status === 'completed') {
        completedTopicIds.push(topic.id);
        modDone += 1;
      } else if (rec?.status === 'in_progress') {
        inProgressTopicIds.push(topic.id);
      }
    }
    if (modDone === mod.topics.length && mod.topics.length > 0) {
      completedModulesCount += 1;
    }
  }

  const nextTopics: Array<{ topicId: string; title: string; moduleTitle: string }> = [];
  for (const mod of ENGLISH_GRAMMAR_MODULES) {
    for (const topic of mod.topics) {
      if (
        !completedTopicIds.includes(topic.id) &&
        topic.level === academyLevel
      ) {
        nextTopics.push({
          topicId: topic.id,
          title: topic.title,
          moduleTitle: mod.title,
        });
        if (nextTopics.length >= 4) break;
      }
    }
    if (nextTopics.length >= 4) break;
  }
  if (nextTopics.length === 0) {
    for (const mod of ENGLISH_GRAMMAR_MODULES) {
      for (const topic of mod.topics) {
        if (!completedTopicIds.includes(topic.id)) {
          nextTopics.push({
            topicId: topic.id,
            title: topic.title,
            moduleTitle: mod.title,
          });
          if (nextTopics.length >= 4) break;
        }
      }
      if (nextTopics.length >= 4) break;
    }
  }

  // Resolve real 30-Day Programme progress (30 days / 90 lessons)
  const completedDayNumbersSet = new Set<number>();
  let completed30DayLessonsCount = 0;
  for (const [docKey, rec] of Object.entries(courseProgress)) {
    if (rec?.status !== 'completed') continue;
    const is30DayDoc =
      docKey.startsWith(`${ACADEMY_COURSE_IDS.program30Day}_`) ||
      rec?.courseId === ACADEMY_COURSE_IDS.program30Day ||
      rec?.trackType === 'thirty_day';
    if (!is30DayDoc) continue;

    if (typeof rec.lessonId === 'string' && /_l\d+$/i.test(rec.lessonId)) {
      completed30DayLessonsCount += 1;
    } else if (typeof rec.lessonId === 'string') {
      const d = parseDayNumberFromId(rec.lessonId) || parseDayNumberFromId(docKey);
      if (d) completedDayNumbersSet.add(d);
    } else {
      const d = parseDayNumberFromId(docKey);
      if (d) completedDayNumbersSet.add(d);
    }
  }
  const completedDayNumbers = Array.from(completedDayNumbersSet).sort((a, b) => a - b);
  const nextDayPlan =
    THIRTY_DAY_PROGRAM_PLAN.find(d => !completedDayNumbersSet.has(d.dayNumber)) ||
    THIRTY_DAY_PROGRAM_PLAN[0];

  // Vocabulary summary
  const dueWords = vocabulary.filter(item => isVocabularyDueForReview(item, now));
  const learningCount = vocabulary.filter(v => v.status === 'learning').length;
  const reviewedCount = vocabulary.filter(v => v.status === 'reviewed').length;
  const masteredVocabCount = vocabulary.filter(v => v.status === 'mastered').length;

  // Quiz summary
  const allQuizScores: number[] = [];
  for (const att of testAttempts) {
    if (typeof att.score === 'number' && Number.isFinite(att.score)) {
      allQuizScores.push(att.score);
    }
  }
  if (allQuizScores.length === 0) {
    for (const q of quizResults) {
      if (typeof q.scorePercentage === 'number' && Number.isFinite(q.scorePercentage)) {
        allQuizScores.push(q.scorePercentage);
      }
    }
  }
  const avgQuizScore =
    allQuizScores.length > 0
      ? Math.round(allQuizScores.reduce((s, n) => s + n, 0) / allQuizScores.length)
      : null;

  // Writing summary
  const writingScores = writingEvaluations
    .map(w => w.score)
    .filter((s): s is number => typeof s === 'number' && Number.isFinite(s));
  const avgWritingScore =
    writingScores.length > 0
      ? Math.round(writingScores.reduce((s, n) => s + n, 0) / writingScores.length)
      : null;
  const recentWritingErrors = Array.from(
    new Set(
      writingEvaluations
        .slice(0, 4)
        .flatMap(w => w.grammaticalErrors || [])
        .map(s => s.trim())
        .filter(Boolean)
    )
  ).slice(0, 6);

  // Speaking & sessions summary
  const speakingSessionsCount = learningSessions.filter(
    s =>
      s.activityType === 'roleplay' ||
      /speaking|pronunciation|conversation/i.test(`${s.topic} ${s.activityType || ''}`)
  ).length;
  const roleplaySessionsCount = learningSessions.filter(s => s.activityType === 'roleplay').length;
  const totalPracticeMinutes = Math.round(
    learningSessions.reduce((sum, s) => sum + (Number(s.durationSeconds) || 0), 0) / 60
  );

  // Explicit goals
  const explicitGoals = Array.from(
    new Set([
      ...(coachMemory?.learnGoals || []),
      ...(coachMemory?.learningGoals || []).map(g => g.text),
    ].filter(Boolean))
  ).slice(0, 6);

  // Mastered concepts combining real test mastery and long-term memory
  const masteredTopics = Array.from(
    new Set([
      ...adaptiveSnapshot.masteredTopics.map(t => t.topicTitle),
      ...(coachMemory?.masteredConcepts || []),
    ])
  ).slice(0, 12);

  const countStandaloneSkill = (key: 'speaking' | 'writing' | 'listening' | 'reading') => {
    const mod = ACADEMY_SKILL_MODULES[key];
    let done = 0;
    for (const t of mod.topics) {
      if (courseProgress[`${mod.courseId}_${t.id}`]?.status === 'completed') {
        done += 1;
      }
    }
    return { done, total: mod.topics.length };
  };

  const speakingSkillProg = countStandaloneSkill('speaking');
  const writingSkillProg = countStandaloneSkill('writing');
  const listeningSkillProg = countStandaloneSkill('listening');
  const readingSkillProg = countStandaloneSkill('reading');

  const practicedExamTracks: string[] = [];
  (['ielts_academic', 'ielts_general', 'pte_academic'] as ExamTrackId[]).forEach(tId => {
    const cId = buildExamCourseId(tId);
    const trackDef = EXAM_PREP_TRACKS[tId];
    const hasTask =
      trackDef.tasks.some(t => Boolean(courseProgress[`${cId}_${t.id}`])) ||
      Object.entries(courseProgress).some(
        ([k, rec]) => k.startsWith(`${cId}_`) || rec?.courseId === cId || rec?.trackType === tId
      );
    if (hasTask) practicedExamTracks.push(trackDef.shortTitle);
  });
  const examAttemptCount = testAttempts.filter(
    a => a.skillArea === 'exam_prep' || a.quizScope === 'exam_practice' || Boolean(a.examTrackId)
  ).length;

  const hasGenuineProgress =
    completedTopicIds.length > 0 ||
    inProgressTopicIds.length > 0 ||
    completedDayNumbers.length > 0 ||
    completed30DayLessonsCount > 0 ||
    speakingSkillProg.done > 0 ||
    writingSkillProg.done > 0 ||
    listeningSkillProg.done > 0 ||
    readingSkillProg.done > 0 ||
    vocabulary.length > 0 ||
    testAttempts.length > 0 ||
    quizResults.length > 0 ||
    writingEvaluations.length > 0 ||
    learningSessions.length > 0 ||
    practicedExamTracks.length > 0;

  const difficultyAdvice = computeAdaptiveDifficultyAdvice({
    chosenLevel: normalizedLevel,
    adaptiveSnapshot,
    writingEvaluations,
  });

  return {
    targetLanguage: params.targetLanguage,
    level: normalizedLevel,
    academyLevel,
    explanationLanguage: params.explanationLanguage || 'English',
    hasGenuineProgress,
    grammarProgress: {
      completedTopicsCount: completedTopicIds.length,
      totalTopicsCount: TOTAL_GRAMMAR_TOPICS,
      completedModulesCount,
      totalModulesCount: ENGLISH_GRAMMAR_MODULES.length,
      completedTopicIds,
      inProgressTopicIds,
      nextTopics,
    },
    thirtyDayProgress: {
      completedDaysCount: completedDayNumbers.length,
      totalDaysCount: THIRTY_DAY_PROGRAM_PLAN.length,
      completedLessonsCount: completed30DayLessonsCount,
      totalLessonsCount: THIRTY_DAY_PROGRAM_PLAN.length * 3,
      completedDayNumbers,
      nextDayNumber: nextDayPlan.dayNumber,
      nextDayId: nextDayPlan.id,
      nextDayTitle: nextDayPlan.title,
    },
    vocabularyStats: {
      total: vocabulary.length,
      learning: learningCount,
      reviewed: reviewedCount,
      mastered: masteredVocabCount,
      dueCount: dueWords.length,
      dueWordsSample: dueWords.slice(0, 8).map(v => v.wordOrPhrase),
      weakWordsSample: adaptiveSnapshot.weakVocabularyItems.slice(0, 6).map(v => v.wordOrPhrase),
    },
    quizStats: {
      attemptsCount: adaptiveSnapshot.totalQuizAttempts,
      averageScore: avgQuizScore,
      bestScore: adaptiveSnapshot.bestScore,
      latestScore: adaptiveSnapshot.latestScore,
      recentTopicTitles: testAttempts
        .slice(0, 5)
        .map(a => a.topicTitle || a.lessonId)
        .filter(Boolean),
    },
    writingStats: {
      evaluationsCount: writingEvaluations.length,
      averageScore: avgWritingScore,
      recentErrors: recentWritingErrors,
    },
    speakingAndSessions: {
      totalSessionsCount: learningSessions.length,
      speakingSessionsCount,
      roleplaySessionsCount,
      totalPracticeMinutes,
    },
    skillCourses: {
      speakingCompleted: speakingSkillProg.done,
      speakingTotal: speakingSkillProg.total,
      writingCompleted: writingSkillProg.done,
      writingTotal: writingSkillProg.total,
      listeningCompleted: listeningSkillProg.done,
      listeningTotal: listeningSkillProg.total,
      readingCompleted: readingSkillProg.done,
      readingTotal: readingSkillProg.total,
    },
    examPrep: {
      hasAnyExamData: practicedExamTracks.length > 0 || examAttemptCount > 0,
      totalAttempts: examAttemptCount,
      practicedTracks: practicedExamTracks,
    },
    weakGrammarTopics: adaptiveSnapshot.weakTopics.map(t => ({
      topicId: t.topicId,
      topicTitle: t.topicTitle,
      accuracyPercent: t.accuracyPercent,
      incorrectCount: t.incorrectCount,
    })),
    repeatedMistakePatterns: adaptiveSnapshot.repeatedMistakes.map(m => ({
      label: m.label,
      count: m.count,
    })),
    masteredTopics,
    resolvedWeaknesses: (coachMemory?.resolvedWeaknesses || []).slice(0, 8),
    explicitGoals,
    revisionRecommendations: adaptiveSnapshot.recommendations,
    difficultyAdvice,
  };
}

/**
 * Matches real NixTalk grammar topics across all 20 modules (232 topics) from learner text or topic title.
 */
export function findMatchingAcademyGrammarTopics(
  queryText: string,
  preferredLevel?: AcademyCourseLevelId,
  limit = 3
): MatchedAcademyGrammarTopic[] {
  const clean = (queryText || '').trim().toLowerCase();
  if (!clean) return [];

  const tokens = Array.from(
    new Set(
      clean
        .replace(/[^a-z0-9\s-]/g, ' ')
        .split(/\s+/)
        .filter(w => w.length >= 2 && !['the', 'and', 'for', 'with', 'how', 'use', 'can', 'you', 'explain', 'grammar', 'english', 'what', 'why'].includes(w))
    )
  );

  if (tokens.length === 0) return [];

  const matches: MatchedAcademyGrammarTopic[] = [];

  for (const mod of ENGLISH_GRAMMAR_MODULES) {
    const modText = `${mod.title} ${mod.description}`.toLowerCase();
    for (const topic of mod.topics) {
      const titleLower = topic.title.toLowerCase();
      const descLower = (topic.objectiveSummary || '').toLowerCase();
      const objectivesLower = (topic.workedSchema?.learningObjectives || []).join(' ').toLowerCase();

      let score = 0;
      if (clean.includes(titleLower) && titleLower.length > 4) {
        score += 12;
      }
      for (const tok of tokens) {
        if (titleLower.includes(tok)) score += 4;
        else if (objectivesLower.includes(tok)) score += 3;
        else if (descLower.includes(tok)) score += 2;
        else if (modText.includes(tok)) score += 1;
      }

      if (score >= 3) {
        if (preferredLevel && topic.level === preferredLevel) {
          score += 1;
        }
        matches.push({
          topicId: topic.id,
          moduleId: mod.id,
          moduleTitle: mod.title,
          title: topic.title,
          shortDescription: topic.objectiveSummary || '',
          cefr: topic.cefrReference || 'A1-A2',
          level: topic.level,
          score,
        });
      }
    }
  }

  matches.sort((a, b) => b.score - a.score);
  return matches.slice(0, limit);
}

export type CoachIntentId =
  | 'grammar_correction'
  | 'writing_improvement'
  | 'speaking_practice'
  | 'conversation_practice'
  | 'vocabulary_learning'
  | 'translation'
  | 'explanation'
  | 'revision'
  | 'quiz_assessment'
  | 'exam_preparation'
  | 'general_language_question';

export interface DetectedPreferenceChange {
  learningLanguage?: string;
  explanationLanguage?: string;
  reason: string;
}

export interface DetectedCoachIntentResult {
  intent: CoachIntentId;
  mappedMode: Exclude<TeachingModeId, 'auto'>;
  source: 'explicit' | 'scenario' | 'exam_context' | 'session_pending_exercise' | 'auto_intent' | 'default_preference';
  confidence: 'high' | 'medium' | 'low';
  defaultPreferenceApplied?: DefaultTeachingPreference;
}

const SUPPORTED_INTENT_LANGUAGES: Array<{ name: string; aliases: string[] }> = [
  { name: 'English', aliases: ['english', 'انگریزی', 'अंग्रेजी', 'ingles', 'inglés', 'английский', 'anglais'] },
  { name: 'Urdu', aliases: ['urdu', 'اردو', 'उर्दू'] },
  { name: 'Hindi', aliases: ['hindi', 'ہندی', 'हिंदी', 'हिन्दी'] },
  { name: 'Arabic', aliases: ['arabic', 'عربی', 'العربية', 'अरबी', 'arabe'] },
  { name: 'Spanish', aliases: ['spanish', 'español', 'espanol', 'اسپینش', 'स्पेनिश', 'испанский', 'espagnol'] },
  { name: 'Russian', aliases: ['russian', 'русский', 'русском', 'روسی', 'रूसी', 'ruso', 'russe'] },
  { name: 'French', aliases: ['french', 'français', 'francais', 'فرانسیسی', 'फ्रेंच', 'французский', 'francés'] },
  { name: 'German', aliases: ['german', 'deutsch', 'جرمن', 'जर्मन', 'немецкий', 'alemán', 'allemand'] },
  { name: 'Japanese', aliases: ['japanese', '日本語', 'جاپانی', 'जापानी', 'японский', 'japonés', 'japonais'] },
  { name: 'Chinese', aliases: ['chinese', 'mandarin', '中文', 'چینی', 'चीनी', 'китайский', 'chino', 'chinois'] },
  { name: 'Korean', aliases: ['korean', '한국어', 'کوریائی', 'कोरियाई', 'корейский', 'coreano', 'coréen'] },
  { name: 'Turkish', aliases: ['turkish', 'türkçe', 'turkce', 'ترکی', 'तुर्की', 'турецкий', 'turco'] },
  { name: 'Portuguese', aliases: ['portuguese', 'português', 'portugues', 'پرتگالی', 'पुर्तगाली', 'португальский'] },
  { name: 'Italian', aliases: ['italian', 'italiano', 'اطالوی', 'इतालवी', 'итальянский'] },
];

function matchLanguageName(snippet: string): string | undefined {
  const lower = (snippet || '').trim().toLowerCase();
  if (!lower) return undefined;
  for (const lang of SUPPORTED_INTENT_LANGUAGES) {
    for (const alias of lang.aliases) {
      if (/^[a-z]+$/i.test(alias)) {
        const re = new RegExp(`\\b${alias}\\b`, 'i');
        if (re.test(lower)) return lang.name;
      } else if (lower.includes(alias)) {
        return lang.name;
      }
    }
  }
  return undefined;
}

/**
 * Detects when a learner explicitly asks in chat to change their Learning Language or Explanation Language.
 * Returns a suggestion only — callers must ask for user confirmation before mutating persistent preferences.
 */
export function detectPreferenceChangeRequest(
  message: string,
  currentTargetLanguage?: string,
  currentExplanationLanguage?: string
): DetectedPreferenceChange | null {
  const raw = (message || '').trim();
  if (!raw || raw.length > 320) return null;
  const lower = raw.toLowerCase();

  let learningLanguage: string | undefined;
  let explanationLanguage: string | undefined;

  // Pattern 1: "learn/study/practice X"
  const learnMatch = lower.match(
    /(?:want to learn|learn|study|practice|practise|teach me|switch learning to)\s+([a-z\u0600-\u06ff\u0900-\u097f\u0400-\u04ff\u3040-\u9faf]{3,20})/i
  );
  if (learnMatch?.[1]) {
    learningLanguage = matchLanguageName(learnMatch[1]);
  }

  // Pattern 2: "explain (everything/things/it) in X" / "explanations in X"
  const explainMatch = lower.match(
    /(?:explain(?: everything| it| things| lessons| grammar)?\s+in|explanations?\s+in|reply\s+in|respond\s+in|use)\s+([a-z\u0600-\u06ff\u0900-\u097f\u0400-\u04ff\u3040-\u9faf]{3,20})/i
  );
  if (explainMatch?.[1]) {
    explanationLanguage = matchLanguageName(explainMatch[1]);
  }

  // Pattern 3: Non-English direct explanation requests (Urdu / Hindi / Spanish / Russian / Arabic)
  if (!explanationLanguage) {
    if (/(اردو میں|urdu mein|urdu main|samjhao.*urdu|urdu.*samjha)/i.test(raw)) {
      explanationLanguage = 'Urdu';
    } else if (/(हिंदी में|hindi mein|hindi main|samjhao.*hindi|hindi.*samjha)/i.test(raw)) {
      explanationLanguage = 'Hindi';
    } else if (/(en español|explica(?:r|me)? en español)/i.test(raw)) {
      explanationLanguage = 'Spanish';
    } else if (/(объясни(?:те)? на русском|по-русски)/i.test(raw)) {
      explanationLanguage = 'Russian';
    } else if (/(اشرح(?:\s+لي)?\s+بالعربية|بالعربي)/i.test(raw)) {
      explanationLanguage = 'Arabic';
    }
  }

  // Ignore if it matches what is already selected
  if (
    learningLanguage &&
    currentTargetLanguage &&
    learningLanguage.toLowerCase() === currentTargetLanguage.trim().toLowerCase()
  ) {
    learningLanguage = undefined;
  }
  if (
    explanationLanguage &&
    currentExplanationLanguage &&
    explanationLanguage.toLowerCase() === currentExplanationLanguage.trim().toLowerCase()
  ) {
    explanationLanguage = undefined;
  }

  if (!learningLanguage && !explanationLanguage) return null;

  const parts: string[] = [];
  if (learningLanguage) parts.push(`learning language to ${learningLanguage}`);
  if (explanationLanguage) parts.push(`explanation language to ${explanationLanguage}`);

  return {
    learningLanguage,
    explanationLanguage,
    reason: `Update your saved ${parts.join(' and ')}?`,
  };
}

/**
 * Classifies a learner's natural-language request (English and multilingual) into a concrete
 * NixCoach 2.0 intent and mapped teaching capability.
 * Explicit user intent always overrides defaultTeachingPreference.
 */
export function detectCoachIntent(params: {
  message: string;
  sessionContext?: CoachSessionContext | null;
  hasScenario?: boolean;
  hasExamContext?: boolean;
  defaultTeachingPreference?: DefaultTeachingPreference | null;
}): DetectedCoachIntentResult {
  const pref = normalizeDefaultTeachingPreference(params.defaultTeachingPreference);
  const raw = (params.message || '').trim();
  const lower = raw.toLowerCase();

  if (params.hasScenario) {
    return {
      intent: 'conversation_practice',
      mappedMode: 'conversation',
      source: 'scenario',
      confidence: 'high',
    };
  }

  // 1. Continuation of an unanswered practice exercise unless user clearly switches topic
  if (
    params.sessionContext?.pendingExercise &&
    params.sessionContext.pendingExercise.answeredCorrectly === undefined &&
    !/\b(switch|change topic|explain instead|revision plan|study plan|new topic|start conversation|translate|roleplay)\b/i.test(
      lower
    )
  ) {
    return {
      intent: 'quiz_assessment',
      mappedMode: 'practice',
      source: 'session_pending_exercise',
      confidence: 'high',
    };
  }

  // 2. Exam preparation (explicit prompt or active exam context)
  if (
    /\b(ielts|pte|toefl|cambridge|band score|band \d|exam prep|exam preparation|speaking task|writing task [12]|essay rubric|mock test|exam tip)\b/i.test(
      lower
    ) ||
    /(امتحان|آئیلٹس|परीक्षा|экзамен|examen)/i.test(raw)
  ) {
    return {
      intent: 'exam_preparation',
      mappedMode: 'practice',
      source: 'auto_intent',
      confidence: 'high',
    };
  }

  // 3. Revision & progress review
  if (
    /\b(what should i revise|revision|revise|weak area|weaknesses|my progress|study plan|daily plan|what next|what should i study|mistakes i make|adaptive|review previously|review what i learned)\b/i.test(
      lower
    ) ||
    /(دہرائی|مراجعہ|दोहराना|पुनरावलोकन|повторить|повторение|repasar|revisión)/i.test(raw)
  ) {
    return {
      intent: 'revision',
      mappedMode: 'revision',
      source: 'auto_intent',
      confidence: 'high',
    };
  }

  // 4. Translation requests (multilingual)
  if (
    /\b(translate|translation|how do you say|how to say|say .* in (?:english|urdu|hindi|spanish|arabic|russian|french|german|japanese|chinese|korean))\b/i.test(
      lower
    ) ||
    /(ترجمہ|translate karo|tarjuma|अनुवाद|translate kar|ترجم|переведи|перевод|traduce|traduire|翻訳)/i.test(raw)
  ) {
    return {
      intent: 'translation',
      mappedMode: 'explain',
      source: 'auto_intent',
      confidence: 'high',
    };
  }

  // 5. Quiz & assessment requests (check before generic grammar/vocabulary/practice)
  if (
    /\b(quiz me|vocabulary test|vocabulary questions?|vocab questions?|grammar test|grammar questions?|practice questions?|word questions?|(?:\d+|one|two|three|four|five|six|seven|eight|nine|ten)\s+(?:vocab(?:ulary)?|grammar|practice|quiz)\s+questions?|test my understanding|test my knowledge|check my understanding|quiz me on|assess my|test my (?:english|spanish|french|german|russian|japanese|arabic|urdu|hindi|chinese|korean|turkish|portuguese|italian|past|present|future|tense|grammar|vocab(?:ulary)?)|test me|assess me|assessment|quick test|give me a quiz|give me an? exercise|fill in the blank|drill|question me|ask me a question|mcq|multiple choice|check my level|practice my saved|review my saved)\b/i.test(
      lower
    ) ||
    /(ٹیسٹ|کوئز|امتحان لیں|الفاظ کے سوالات|टेस्ट|क्विज़|тест|викторина|prueba|cuestionario|اختبار)/i.test(raw)
  ) {
    return {
      intent: 'quiz_assessment',
      mappedMode: 'practice',
      source: 'auto_intent',
      confidence: 'high',
    };
  }

  // 6. Writing improvement (SMS, email, message, essay, rewrite, proofread)
  if (
    /\b(check my writing|improve my writing|improve this|rewrite this|proofread|check this sms|check this message|check this text|before i send|my paragraph|my email|my essay|write an email|journal entry|feedback on my text|make this sound natural|make it polite|make it formal|better way to write)\b/i.test(
      lower
    ) ||
    (lower.length > 140 && /\b(check|correct|feedback|fix|improve|evaluate|rewrite)\b/i.test(lower)) ||
    /(تحریر|میسج چیک|یہ درست کریں|लिखावट|संदेश सही|исправь текст|улучши текст|corrige este texto|mejorar mi escritura|صحح هذه الرسالة)/i.test(
      raw
    )
  ) {
    return {
      intent: 'writing_improvement',
      mappedMode: 'writing',
      source: 'auto_intent',
      confidence: 'high',
    };
  }

  // 7. Grammar correction & grammar rules
  if (
    /\b(correct my grammar|check my grammar|fix my grammar|grammar correction|grammar error|is this sentence correct|is this right|correct this sentence|fix this sentence|tense|present perfect|past simple|present simple|continuous|conditional|modals?|passive|active voice|preposition|article|a\/an\/the|subject[- ]verb|clause|gerund|infinitive|grammar|punctuation|reported speech|inversion)\b/i.test(
      lower
    ) ||
    /(گرامر|جملہ درست|व्याकरण|वाक्य सही|грамматик|исправь грамматик|gramática|قواعد)/i.test(raw)
  ) {
    return {
      intent: 'grammar_correction',
      mappedMode: 'grammar',
      source: 'auto_intent',
      confidence: 'high',
    };
  }

  // 8. Speaking practice
  if (
    /\b(improve my speaking|speaking practice|practice speaking|speak with me|pronounce|pronunciation|accent|fluency|shadowing|read aloud|spoken english|spoken spanish|talk out loud|voice practice)\b/i.test(
      lower
    ) ||
    /(بولنے کی مشق|تلفظ|बोलने का अभ्यास|उच्चारण|практика речи|произношени|practicar hablar|pronunciación|التحدث|النطق)/i.test(
      raw
    )
  ) {
    return {
      intent: 'speaking_practice',
      mappedMode: 'conversation',
      source: 'auto_intent',
      confidence: 'high',
    };
  }

  // 9. Vocabulary learning
  if (
    /\b(vocabulary|vocab|new words|useful phrases|collocation|synonyms?|antonyms?|idioms?|phrasal verbs?|word bank|flashcard|meaning of the word|what does .* mean|teach me words|words for)\b/i.test(
      lower
    ) ||
    /(الفاظ|ذخیرہ الفاظ|مطلب|शब्दावली|नए शब्द|словарн|новые слова|vocabulario|palabras nuevas|مفردات|語彙)/i.test(raw)
  ) {
    return {
      intent: 'vocabulary_learning',
      mappedMode: 'vocabulary',
      source: 'auto_intent',
      confidence: 'high',
    };
  }

  // 10. Explanation requests (including "why is my answer incorrect", "explain this sentence")
  if (
    /\b(explain|why is my answer|why was that wrong|why is .* incorrect|what does|what is the difference|difference between|how do i use|why do we say|when do i use|help me understand|break this down|step by step)\b/i.test(
      lower
    ) ||
    /(سمجھا|وضاحت|کیوں غلط|समझा|मतलब क्या|अंतर क्या|объясни|почему|в чем разница|explica|por qué|اشرح|لماذا|説明)/i.test(
      raw
    )
  ) {
    return {
      intent: 'explanation',
      mappedMode: 'explain',
      source: 'auto_intent',
      confidence: 'high',
    };
  }

  // 11. Conversation / roleplay practice
  if (
    /\b(roleplay|conversation|chat with me|talk with me|pretend you are|simulate|interview practice|practice a dialogue|let's talk|let us talk|small talk|casual chat)\b/i.test(
      lower
    ) ||
    /(گفتگو|بات چیت|बातचीत|разговор|поговорим|ролевая игра|conversación|charlar|محادثة|会話)/i.test(raw)
  ) {
    return {
      intent: 'conversation_practice',
      mappedMode: 'conversation',
      source: 'auto_intent',
      confidence: 'high',
    };
  }

  // 12. General language practice requests (e.g., "Help me practice English")
  if (
    /\b(help me practi[cs]e|want to practi[cs]e|let'?s practi[cs]e|practi[cs]e with me|i need practi[cs]e|practi[cs]e (?:my )?(?:english|spanish|french|german|russian|japanese|chinese|korean|arabic|urdu|hindi|turkish|portuguese|italian))\b/i.test(
      lower
    ) ||
    /(مشق کر|مشق کریں|अभ्यास कर|практиковать|practicar|تمرین|تدرب)/i.test(raw)
  ) {
    return {
      intent: 'quiz_assessment',
      mappedMode: 'practice',
      source: 'auto_intent',
      confidence: 'medium',
    };
  }

  // Active exam context without another explicit intent
  if (params.hasExamContext) {
    return {
      intent: 'exam_preparation',
      mappedMode: 'practice',
      source: 'exam_context',
      confidence: 'medium',
    };
  }

  // General language question ending with '?'
  if (raw.includes('?') || /\b(can i say|should i say|help me with|how to learn|tips for)\b/i.test(lower)) {
    return {
      intent: 'general_language_question',
      mappedMode: 'explain',
      source: 'auto_intent',
      confidence: 'medium',
    };
  }

  // Open-ended / ambiguous message → apply optional Default Teaching Preference
  if (pref === 'explanation_first') {
    return {
      intent: 'explanation',
      mappedMode: 'explain',
      source: 'default_preference',
      confidence: 'low',
      defaultPreferenceApplied: pref,
    };
  }

  if (pref === 'practice_focused') {
    return {
      intent: 'quiz_assessment',
      mappedMode: 'practice',
      source: 'default_preference',
      confidence: 'low',
      defaultPreferenceApplied: pref,
    };
  }

  return {
    intent: 'conversation_practice',
    mappedMode: 'conversation',
    source: 'auto_intent',
    confidence: 'low',
  };
}

/**
 * Resolves which underlying teaching capability should govern the turn.
 * Preserves backward compatibility with legacy explicit `requestedMode` callers while routing
 * naturally via `detectCoachIntent` whenever mode is `'auto'` or omitted.
 */
export function resolveEffectiveTeachingMode(params: {
  requestedMode?: TeachingModeId | null;
  message: string;
  sessionContext?: CoachSessionContext | null;
  hasScenario?: boolean;
  hasExamContext?: boolean;
  defaultTeachingPreference?: DefaultTeachingPreference | null;
}): {
  mode: Exclude<TeachingModeId, 'auto'>;
  source: 'explicit' | 'scenario' | 'exam_context' | 'session_pending_exercise' | 'auto_intent' | 'default_preference';
  intent: CoachIntentId;
} {
  if (params.hasScenario) {
    return { mode: 'conversation', source: 'scenario', intent: 'conversation_practice' };
  }
  if (params.requestedMode && params.requestedMode !== 'auto') {
    const modeToIntent: Record<Exclude<TeachingModeId, 'auto'>, CoachIntentId> = {
      explain: 'explanation',
      practice: 'quiz_assessment',
      conversation: 'conversation_practice',
      grammar: 'grammar_correction',
      writing: 'writing_improvement',
      vocabulary: 'vocabulary_learning',
      revision: 'revision',
    };
    return {
      mode: params.requestedMode,
      source: 'explicit',
      intent: modeToIntent[params.requestedMode],
    };
  }

  const detected = detectCoachIntent({
    message: params.message,
    sessionContext: params.sessionContext,
    hasScenario: params.hasScenario,
    hasExamContext: params.hasExamContext,
    defaultTeachingPreference: params.defaultTeachingPreference,
  });

  return {
    mode: detected.mappedMode,
    source: detected.source,
    intent: detected.intent,
  };
}

const VALID_DESTINATIONS = new Set<CoachActionDestination>([
  'grammar_topic',
  'skill_topic',
  'exam_prep',
  'vocabulary_builder',
  'thirty_day',
  'practice_drills',
  'writing_evaluator',
  'vocabulary_review',
  'speaking_practice',
  'progress',
]);

const VALID_EXAM_TRACK_IDS = new Set<ExamTrackId>([
  'ielts_academic',
  'ielts_general',
  'pte_academic',
]);

/**
 * Validates AI-suggested deep links strictly against NixTalk's real 232 grammar topics,
 * 42 standalone skill topics, 30-day days, and IELTS/PTE exam prep tracks.
 * Any hallucinated ID is stripped so the UI never displays broken navigation links.
 */
export function validateCoachRecommendedActions(
  rawActions: unknown,
  fallbackMatchedTopics: MatchedAcademyGrammarTopic[] = [],
  personalContext?: PersonalLearningContext | null
): CoachRecommendedAction[] {
  const out: CoachRecommendedAction[] = [];
  const seenKeys = new Set<string>();

  if (Array.isArray(rawActions)) {
    for (let i = 0; i < rawActions.length && out.length < 4; i++) {
      const item = rawActions[i];
      if (!item || typeof item !== 'object') continue;
      const dest = String((item as any).destination || '').trim() as CoachActionDestination;
      if (!VALID_DESTINATIONS.has(dest)) continue;

      const label = typeof (item as any).label === 'string' ? (item as any).label.trim().slice(0, 70) : '';
      const reason = typeof (item as any).reason === 'string' ? (item as any).reason.trim().slice(0, 180) : undefined;

      if (dest === 'grammar_topic') {
        const rawTopicId = typeof (item as any).topicId === 'string' ? (item as any).topicId.trim() : '';
        const matched = rawTopicId ? findGrammarTopicById(rawTopicId) : null;
        if (!matched) continue;
        const dedupKey = `grammar:${matched.topic.id}`;
        if (seenKeys.has(dedupKey)) continue;
        seenKeys.add(dedupKey);
        out.push({
          id: `act_${out.length + 1}`,
          destination: 'grammar_topic',
          label: label || `Open: ${matched.topic.title}`,
          reason,
          topicId: matched.topic.id,
        });
        continue;
      }

      if (dest === 'skill_topic') {
        const rawSkillId =
          typeof (item as any).skillTopicId === 'string'
            ? (item as any).skillTopicId.trim()
            : typeof (item as any).topicId === 'string'
            ? (item as any).topicId.trim()
            : '';
        const matched = rawSkillId ? findSkillTopicById(rawSkillId) : null;
        if (!matched) continue;
        const dedupKey = `skill:${matched.topic.id}`;
        if (seenKeys.has(dedupKey)) continue;
        seenKeys.add(dedupKey);
        out.push({
          id: `act_${out.length + 1}`,
          destination: 'skill_topic',
          label: label || `Skill Lesson: ${matched.topic.title}`,
          reason,
          skillTopicId: matched.topic.id,
        });
        continue;
      }

      if (dest === 'exam_prep') {
        const rawTrack = typeof (item as any).examTrackId === 'string' ? (item as any).examTrackId.trim() : '';
        const examTrackId: ExamTrackId = VALID_EXAM_TRACK_IDS.has(rawTrack as ExamTrackId)
          ? (rawTrack as ExamTrackId)
          : 'ielts_academic';
        const dedupKey = `exam:${examTrackId}`;
        if (seenKeys.has(dedupKey)) continue;
        seenKeys.add(dedupKey);
        out.push({
          id: `act_${out.length + 1}`,
          destination: 'exam_prep',
          label: label || `Practice ${EXAM_PREP_TRACKS[examTrackId].shortTitle}`,
          reason,
          examTrackId,
        });
        continue;
      }

      if (dest === 'thirty_day') {
        const dayNum = Number((item as any).dayNumber) || personalContext?.thirtyDayProgress.nextDayNumber || 1;
        const clampedDay = Math.max(1, Math.min(30, Math.round(dayNum)));
        const dayObj = THIRTY_DAY_PROGRAM_PLAN.find(d => d.dayNumber === clampedDay);
        if (!dayObj) continue;
        const dedupKey = `30day:${dayObj.dayNumber}`;
        if (seenKeys.has(dedupKey)) continue;
        seenKeys.add(dedupKey);
        out.push({
          id: `act_${out.length + 1}`,
          destination: 'thirty_day',
          label: label || `Day ${dayObj.dayNumber}: ${dayObj.title}`,
          reason,
          dayNumber: dayObj.dayNumber,
        });
        continue;
      }

      if (!label) continue;
      const dedupKey = `${dest}:${label.toLowerCase()}`;
      if (seenKeys.has(dedupKey)) continue;
      seenKeys.add(dedupKey);

      out.push({
        id: `act_${out.length + 1}`,
        destination: dest,
        label,
        reason,
        drillCategory:
          typeof (item as any).drillCategory === 'string'
            ? (item as any).drillCategory.trim().slice(0, 40)
            : undefined,
        writingPrompt:
          typeof (item as any).writingPrompt === 'string'
            ? (item as any).writingPrompt.trim().slice(0, 180)
            : undefined,
        writingActivityType:
          typeof (item as any).writingActivityType === 'string'
            ? ((item as any).writingActivityType.trim() as ThirtyDayWritingActivityType)
            : undefined,
        speakingPhrase:
          typeof (item as any).speakingPhrase === 'string'
            ? (item as any).speakingPhrase.trim().slice(0, 180)
            : undefined,
      });
    }
  }

  // Ensure matched grammar topics from real query appear if none came through cleanly
  if (out.length === 0 && fallbackMatchedTopics.length > 0) {
    for (const m of fallbackMatchedTopics.slice(0, 2)) {
      out.push({
        id: `act_match_${m.topicId}`,
        destination: 'grammar_topic',
        label: `Grammar Lesson: ${m.title}`,
        reason: `${m.moduleTitle} (${m.cefr})`,
        topicId: m.topicId,
      });
    }
  }

  return out.slice(0, 4);
}

/**
 * Formats PersonalLearningContext concisely into prompt context while explicitly forbidding fabrication.
 */
export function formatPersonalLearningContextForPrompt(ctx?: PersonalLearningContext | null): string {
  if (!ctx) return '';

  const lines: string[] = [
    `- Learner Level (selected by learner — NEVER auto-change it): ${ctx.level} (${ctx.academyLevel} track)`,
    `- Preferred explanation language: ${ctx.explanationLanguage}`,
    `- Difficulty scaffolding advice: ${ctx.difficultyAdvice.scaffoldingAdjustment.toUpperCase()} — ${ctx.difficultyAdvice.reason}`,
  ];

  if (!ctx.hasGenuineProgress) {
    lines.push(
      `- Genuine Progress Status: New / no completed lessons, quizzes, writing evaluations, or vocabulary reviews recorded yet. Do NOT invent or claim past scores, completed modules, or fake mistakes.`
    );
  } else {
    lines.push(
      `- English Grammar Academy progress: ${ctx.grammarProgress.completedTopicsCount}/${ctx.grammarProgress.totalTopicsCount} topics completed (${ctx.grammarProgress.completedModulesCount}/${ctx.grammarProgress.totalModulesCount} modules).`
    );
    lines.push(
      `- 30-Day English Programme progress: ${ctx.thirtyDayProgress.completedDaysCount}/${ctx.thirtyDayProgress.totalDaysCount} days completed (${ctx.thirtyDayProgress.completedLessonsCount}/${ctx.thirtyDayProgress.totalLessonsCount} lessons). Next day: Day ${ctx.thirtyDayProgress.nextDayNumber} ("${ctx.thirtyDayProgress.nextDayTitle}").`
    );
    if (ctx.vocabularyStats.total > 0) {
      lines.push(
        `- Saved Vocabulary: ${ctx.vocabularyStats.total} words (${ctx.vocabularyStats.mastered} mastered, ${ctx.vocabularyStats.dueCount} due for SM-2 review).${
          ctx.vocabularyStats.dueWordsSample.length > 0
            ? ` Due words: ${ctx.vocabularyStats.dueWordsSample.join(', ')}.`
            : ''
        }`
      );
    }
    if (ctx.quizStats.attemptsCount > 0) {
      lines.push(
        `- Quiz & Drill Performance: ${ctx.quizStats.attemptsCount} completed attempt(s), average ${ctx.quizStats.averageScore ?? 0}%, latest ${ctx.quizStats.latestScore ?? 0}%.`
      );
    }
    if (ctx.writingStats.evaluationsCount > 0) {
      lines.push(
        `- Writing Evaluations: ${ctx.writingStats.evaluationsCount} evaluated submission(s), avg score ${ctx.writingStats.averageScore ?? 0}/100.${
          ctx.writingStats.recentErrors.length > 0
            ? ` Recent writing notes: ${ctx.writingStats.recentErrors.slice(0, 3).join('; ')}.`
            : ''
        }`
      );
    }
    if (ctx.speakingAndSessions.totalSessionsCount > 0) {
      lines.push(
        `- Practice Sessions: ${ctx.speakingAndSessions.totalSessionsCount} sessions (${ctx.speakingAndSessions.speakingSessionsCount} speaking/roleplay, ~${ctx.speakingAndSessions.totalPracticeMinutes} min logged).`
      );
    }
    if (ctx.skillCourses) {
      lines.push(
        `- Standalone Skill Courses (42 topics): Speaking ${ctx.skillCourses.speakingCompleted}/${ctx.skillCourses.speakingTotal}, Writing ${ctx.skillCourses.writingCompleted}/${ctx.skillCourses.writingTotal}, Listening ${ctx.skillCourses.listeningCompleted}/${ctx.skillCourses.listeningTotal}, Reading ${ctx.skillCourses.readingCompleted}/${ctx.skillCourses.readingTotal}.`
      );
    }
    if (ctx.examPrep?.hasAnyExamData) {
      lines.push(
        `- Separate IELTS / PTE Academic Exam Prep (strictly separate from General English): ${ctx.examPrep.totalAttempts} practice attempt(s) across ${ctx.examPrep.practicedTracks.join(', ') || 'Exam Prep'}. NEVER state official IELTS bands or PTE scores.`
      );
    }
  }

  if (ctx.weakGrammarTopics.length > 0) {
    lines.push(
      `- Genuine Weak Grammar Topics (>= 2 errors): ${ctx.weakGrammarTopics
        .slice(0, 4)
        .map(w => `${w.topicId} "${w.topicTitle}" (${w.accuracyPercent}%, ${w.incorrectCount} errors)`)
        .join('; ')}.`
    );
  }
  if (ctx.repeatedMistakePatterns.length > 0) {
    lines.push(
      `- Repeated Mistake Patterns (>= 2 occurrences): ${ctx.repeatedMistakePatterns
        .slice(0, 4)
        .map(p => `${p.label} (${p.count}x)`)
        .join(', ')}.`
    );
  }
  if (ctx.masteredTopics.length > 0) {
    lines.push(`- Mastered Concepts / Topics: ${ctx.masteredTopics.slice(0, 6).join(', ')}.`);
  }
  if (ctx.resolvedWeaknesses.length > 0) {
    lines.push(
      `- Previously weak areas that improved: ${ctx.resolvedWeaknesses.slice(0, 4).join(', ')}.`
    );
  }
  if (ctx.explicitGoals.length > 0) {
    lines.push(`- Learner's explicit goals: ${ctx.explicitGoals.join(' | ')}.`);
  }
  if (ctx.grammarProgress.nextTopics.length > 0) {
    lines.push(
      `- Next uncompleted Academy grammar topics at ${ctx.academyLevel}: ${ctx.grammarProgress.nextTopics
        .slice(0, 3)
        .map(t => `${t.topicId} ("${t.title}")`)
        .join(', ')}.`
    );
  }

  return lines.join('\n');
}

/**
 * Grounds and validates generated Daily / Personal Learning Plan JSON against real NixTalk destinations.
 */
export function sanitizeGeneratedDailyPlan(
  rawPlan: any,
  personalContext?: PersonalLearningContext | null,
  targetLanguage = 'English',
  level = 'Beginner (A1-A2)'
): PersonalLearningPlan {
  const safeGoal =
    typeof rawPlan?.dailyGoal === 'string' && rawPlan.dailyGoal.trim()
      ? rawPlan.dailyGoal.trim().slice(0, 140)
      : personalContext?.weakGrammarTopics[0]
      ? `Strengthen ${personalContext.weakGrammarTopics[0].topicTitle} & daily fluency`
      : personalContext?.thirtyDayProgress
      ? `Complete Day ${personalContext.thirtyDayProgress.nextDayNumber}: ${personalContext.thirtyDayProgress.nextDayTitle}`
      : `Build daily ${targetLanguage} confidence`;

  const validTypes = new Set(['lesson', 'vocab', 'grammar', 'scenario', 'writing', 'speaking', 'drills']);
  const rawActivities = Array.isArray(rawPlan?.activities) ? rawPlan.activities : [];

  const activities: PersonalPlanActivity[] = [];
  for (let i = 0; i < rawActivities.length && activities.length < 5; i++) {
    const a = rawActivities[i];
    if (!a || typeof a !== 'object') continue;
    const rawType = String(a.type || 'lesson').trim().toLowerCase();
    const type = (validTypes.has(rawType) ? rawType : 'lesson') as PersonalPlanActivity['type'];
    const title = typeof a.title === 'string' && a.title.trim() ? a.title.trim().slice(0, 90) : '';
    if (!title) continue;
    const description =
      typeof a.description === 'string' && a.description.trim()
        ? a.description.trim().slice(0, 220)
        : 'Guided NixTalk practice activity.';
    const reason =
      typeof a.reason === 'string' && a.reason.trim()
        ? a.reason.trim().slice(0, 180)
        : `Selected for your ${normalizeLearnLevel(level, targetLanguage)} level.`;
    const estimatedMinutes = Math.max(3, Math.min(45, Math.round(Number(a.estimatedMinutes) || 10)));

    let topicId = typeof a.topicId === 'string' ? a.topicId.trim() : undefined;
    if (topicId && !findGrammarTopicById(topicId)) {
      topicId = undefined;
    }

    let dayNumber =
      typeof a.dayNumber === 'number' && a.dayNumber >= 1 && a.dayNumber <= 30
        ? Math.round(a.dayNumber)
        : undefined;

    let destination: CoachActionDestination = 'progress';
    if (topicId || type === 'grammar') {
      destination = 'grammar_topic';
      if (!topicId && personalContext?.grammarProgress.nextTopics[0]) {
        topicId = personalContext.grammarProgress.nextTopics[0].topicId;
      }
    } else if (dayNumber || type === 'lesson') {
      destination = 'thirty_day';
      dayNumber = dayNumber || personalContext?.thirtyDayProgress.nextDayNumber || 1;
    } else if (type === 'vocab') {
      destination = 'vocabulary_review';
    } else if (type === 'writing') {
      destination = 'writing_evaluator';
    } else if (type === 'speaking' || type === 'scenario') {
      destination = 'speaking_practice';
    } else if (type === 'drills') {
      destination = 'practice_drills';
    }

    activities.push({
      type,
      title,
      description,
      reason,
      estimatedMinutes,
      status: a.status === 'completed' ? 'completed' : 'pending',
      destination,
      ...(topicId ? { topicId } : {}),
      ...(dayNumber ? { dayNumber } : {}),
      ...(typeof a.writingPrompt === 'string' && a.writingPrompt.trim()
        ? { writingPrompt: a.writingPrompt.trim().slice(0, 180) }
        : {}),
      ...(typeof a.drillCategory === 'string' && a.drillCategory.trim()
        ? { drillCategory: a.drillCategory.trim().slice(0, 40) }
        : {}),
    });
  }

  // Fallback grounded activities if Gemini returned empty array
  if (activities.length === 0) {
    const nextTopic = personalContext?.grammarProgress.nextTopics[0];
    const weakTopic = personalContext?.weakGrammarTopics[0];
    const targetTopic = weakTopic
      ? { topicId: weakTopic.topicId, title: weakTopic.topicTitle, isWeak: true }
      : nextTopic
      ? { topicId: nextTopic.topicId, title: nextTopic.title, isWeak: false }
      : null;

    if (targetTopic) {
      activities.push({
        type: 'grammar',
        title: `Grammar Focus: ${targetTopic.title}`,
        description: 'Review rules, examples, and complete the topic check.',
        reason: targetTopic.isWeak
          ? `Recommended because recent attempts showed errors on ${targetTopic.title}.`
          : `Recommended next grammar lesson at your ${personalContext?.academyLevel || 'Beginner'} level.`,
        estimatedMinutes: 10,
        status: 'pending',
        destination: 'grammar_topic',
        topicId: targetTopic.topicId,
      });
    }

    const nextDay = personalContext?.thirtyDayProgress;
    activities.push({
      type: 'lesson',
      title: `30-Day Day ${nextDay?.nextDayNumber || 1}: ${nextDay?.nextDayTitle || 'Core Lesson'}`,
      description: 'Complete today’s guided 30-Day English Programme step.',
      reason: 'Keeps steady daily continuity through the 30-Day Programme.',
      estimatedMinutes: 12,
      status: 'pending',
      destination: 'thirty_day',
      dayNumber: nextDay?.nextDayNumber || 1,
    });

    if ((personalContext?.vocabularyStats.dueCount || 0) > 0) {
      activities.push({
        type: 'vocab',
        title: `Review ${personalContext!.vocabularyStats.dueCount} Due Word(s)`,
        description: 'Spaced-repetition recall on your saved NixTalk vocabulary.',
        reason: `${personalContext!.vocabularyStats.dueCount} saved word(s) are currently due for review.`,
        estimatedMinutes: 5,
        status: 'pending',
        destination: 'vocabulary_review',
      });
    } else {
      activities.push({
        type: 'writing',
        title: 'Short Practical Writing Check',
        description: 'Write 4–5 sentences and review grammar & vocabulary suggestions.',
        reason: 'Builds active sentence construction skills.',
        estimatedMinutes: 8,
        status: 'pending',
        destination: 'writing_evaluator',
        writingPrompt: 'Describe one thing you want to accomplish this week.',
        writingActivityType: 'paragraph',
      });
    }
  }

  const summaryReason =
    typeof rawPlan?.summaryReason === 'string' && rawPlan.summaryReason.trim()
      ? rawPlan.summaryReason.trim().slice(0, 200)
      : personalContext?.difficultyAdvice?.reason;

  return {
    ...(typeof rawPlan?.id === 'string' && rawPlan.id.trim() ? { id: rawPlan.id.trim() } : {}),
    dailyGoal: safeGoal,
    ...(typeof summaryReason === 'string' && summaryReason.trim()
      ? { summaryReason: summaryReason.trim() }
      : {}),
    targetLanguage,
    level: normalizeLearnLevel(level, targetLanguage),
    date: typeof rawPlan?.date === 'string' ? rawPlan.date : new Date().toISOString().split('T')[0],
    isCompleted: Boolean(rawPlan?.isCompleted),
    activities,
  };
}
