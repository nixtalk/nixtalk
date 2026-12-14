/**
 * NixTalk Adaptive Learning Engine
 * Computes genuine learner strengths, repeated weaknesses, mistake patterns,
 * due vocabulary revision, and explainable revision recommendations
 * strictly from recorded attempts (never fabricating weaknesses or changing user levels).
 */

import {
  CoachMemoryProfile,
  LearnerAnalyticsData,
  QuizResultItem,
  TestAttemptRecord,
  UserVocabularyItem,
  WritingEvaluationRecord,
} from './learningService';
import { ENGLISH_GRAMMAR_MODULES, findGrammarTopicById } from './englishAcademyCurriculum';

export interface TopicPerformanceStat {
  topicId: string;
  topicTitle: string;
  moduleId?: string;
  attemptsCount: number;
  questionsAttempted: number;
  correctCount: number;
  incorrectCount: number;
  accuracyPercent: number;
  bestScore: number;
  latestScore: number;
}

export interface AdaptiveRevisionRecommendation {
  id: string;
  kind: 'grammar_comparison' | 'topic_revision' | 'exercise_drill' | 'vocabulary_review';
  title: string;
  reason: string;
  primaryTopicId?: string;
  comparisonTopicIds?: string[];
  exerciseTypeFocus?: string;
  evidenceCount: number;
}

export interface AdaptiveLearningSnapshot {
  hasGenuineData: boolean;
  totalQuestionsAttempted: number;
  totalCorrectAnswers: number;
  totalIncorrectAnswers: number;
  totalQuizAttempts: number;
  bestScore: number | null;
  latestScore: number | null;
  masteredTopics: TopicPerformanceStat[];
  weakTopics: TopicPerformanceStat[];
  lessonsNeedingPractice: TopicPerformanceStat[];
  difficultExerciseTypes: Array<{
    exerciseType: string;
    label: string;
    attempts: number;
    incorrectCount: number;
  }>;
  repeatedMistakes: Array<{
    label: string;
    count: number;
    source: 'attempts' | 'writing' | 'coach';
  }>;
  dueVocabularyCount: number;
  weakVocabularyItems: UserVocabularyItem[];
  recommendations: AdaptiveRevisionRecommendation[];
  previouslyMissedQuestionIds: string[];
}

const EXERCISE_TYPE_LABELS: Record<string, string> = {
  multiple_choice: 'Multiple Choice',
  identify_form: 'Grammar Identification',
  fill_in_blank: 'Fill in the Blank',
  sentence_correction: 'Sentence Correction',
  reorder_words: 'Word Ordering',
  writing_prompt: 'Writing Prompts',
  speaking_prompt: 'Speaking Prompts',
  word_order: 'Sentence Word Order',
  identify_svo: 'Subject / Verb / Object',
  affirmative_negative: 'Affirmative ↔ Negative',
  statement_question: 'Statement ↔ Question',
  error_correction: 'Error Correction',
  tense_transform: 'Tense Transformation',
  combine_sentences: 'Sentence Combining',
  rewrite_structure: 'Sentence Rewriting',
};

const MISTAKE_PATTERN_MAPPINGS: Array<{
  id: string;
  keywords: RegExp;
  label: string;
  recTitle: string;
  topicIds: string[];
}> = [
  {
    id: 'present_perfect_vs_past_simple',
    keywords: /(present perfect|past simple|since|for|already|yet|en_gram_m12_t02|en_gram_m12_t05)/i,
    label: 'Present Perfect vs. Past Simple',
    recTitle: 'Compare Present Perfect vs. Past Simple',
    topicIds: ['en_gram_m12_t05', 'en_gram_m12_t02'],
  },
  {
    id: 'subject_verb_agreement',
    keywords: /(subject[- ]verb|agreement|third[- ]person|singular|plural|doesn't|does not|en_gram_m05)/i,
    label: 'Subject–Verb Agreement',
    recTitle: 'Revise Subject–Verb Agreement Rules',
    topicIds: ['en_gram_m05_t01', 'en_gram_m12_t01'],
  },
  {
    id: 'articles_determiners',
    keywords: /(article|a\/an|the |zero article|determiner|en_gram_m04)/i,
    label: 'Articles (a / an / the)',
    recTitle: 'Revise Articles & Determiners',
    topicIds: ['en_gram_m04_t01', 'en_gram_m04_t02'],
  },
  {
    id: 'prepositions_time_place',
    keywords: /(preposition|in \/ on \/ at|in\/on\/at|en_gram_m09)/i,
    label: 'Prepositions of Time & Place',
    recTitle: 'Practise Prepositions in Context',
    topicIds: ['en_gram_m09_t01', 'en_gram_m09_t02'],
  },
  {
    id: 'modals_and_auxiliaries',
    keywords: /(modal|auxiliary|do \/ does|should|must|might|en_gram_m13)/i,
    label: 'Modal Verbs & Auxiliaries',
    recTitle: 'Review Modal Verbs & Auxiliaries',
    topicIds: ['en_gram_m13_t01', 'en_gram_m13_t02'],
  },
  {
    id: 'conditionals',
    keywords: /(conditional|if[- ]clause|would|en_gram_m16)/i,
    label: 'Conditionals',
    recTitle: 'Revise Conditional Structures',
    topicIds: ['en_gram_m16_t01', 'en_gram_m16_t02'],
  },
  {
    id: 'passive_voice',
    keywords: /(passive|by \+|past participle|en_gram_m15)/i,
    label: 'Active vs. Passive Voice',
    recTitle: 'Compare Active & Passive Structures',
    topicIds: ['en_gram_m15_t01', 'en_gram_m15_t02'],
  },
];

function toTimestampMs(val: any): number {
  if (!val) return 0;
  if (typeof val?.toMillis === 'function') return val.toMillis();
  if (val instanceof Date) return val.getTime();
  if (typeof val === 'string' || typeof val === 'number') {
    const parsed = Date.parse(String(val));
    return Number.isNaN(parsed) ? 0 : parsed;
  }
  return 0;
}

export function isVocabularyDueForReview(
  item: Pick<UserVocabularyItem, 'nextReviewAt'>,
  nowDate = new Date()
): boolean {
  if (!item.nextReviewAt) return true;
  const dueMs = toTimestampMs(item.nextReviewAt);
  if (!dueMs) return true;
  return dueMs <= nowDate.getTime();
}

/**
 * Computes genuine adaptive analytics from recorded attempts, quizzes, writing evaluations,
 * vocabulary review history, and companion memory.
 * Strict safeguards:
 * - Never labels a learner weak from a single wrong answer (requires repeated errors >= 2).
 * - Never modifies the user's selected difficulty level.
 * - Explains why every recommendation appears.
 */
export function computeAdaptiveLearningSnapshot(params: {
  testAttempts?: TestAttemptRecord[];
  quizResults?: QuizResultItem[];
  writingEvaluations?: WritingEvaluationRecord[];
  vocabulary?: UserVocabularyItem[];
  courseProgress?: Record<string, any>;
  coachMemory?: CoachMemoryProfile | null;
  learnerAnalytics?: LearnerAnalyticsData | null;
  now?: Date;
}): AdaptiveLearningSnapshot {
  const attempts = [...(params.testAttempts || [])].sort(
    (a, b) => toTimestampMs(b.completedAt) - toTimestampMs(a.completedAt)
  );
  const quizzes = [...(params.quizResults || [])].sort(
    (a, b) => toTimestampMs(b.timestamp) - toTimestampMs(a.timestamp)
  );
  const writings = params.writingEvaluations || [];
  const vocabulary = params.vocabulary || [];
  const now = params.now || new Date();

  // Combine testAttempts & quizResults for high-level metrics cleanly
  let totalQuestionsAttempted = 0;
  let totalCorrectAnswers = 0;
  let totalIncorrectAnswers = 0;
  const allScores: number[] = [];

  for (const att of attempts) {
    const total = Math.max(0, Number(att.totalQuestions) || 0);
    const correct = Math.max(0, Math.min(total, Number(att.correctCount) || 0));
    const incorrect = Math.max(0, total - correct);
    totalQuestionsAttempted += total;
    totalCorrectAnswers += correct;
    totalIncorrectAnswers += incorrect;
    if (typeof att.score === 'number' && Number.isFinite(att.score)) {
      allScores.push(att.score);
    }
  }

  for (const q of quizzes) {
    if (typeof q.scorePercentage === 'number' && Number.isFinite(q.scorePercentage)) {
      allScores.push(q.scorePercentage);
    }
    // Only add quiz questions when not already tracked via testAttempts for the same event
    if (attempts.length === 0) {
      const total = Math.max(0, Number(q.totalQuestions) || 0);
      const correct = Math.max(0, Math.min(total, Number(q.correctCount) || 0));
      totalQuestionsAttempted += total;
      totalCorrectAnswers += correct;
      totalIncorrectAnswers += Math.max(0, total - correct);
    }
  }

  const bestScore = allScores.length > 0 ? Math.max(...allScores) : null;
  const latestScore =
    attempts.length > 0 && typeof attempts[0].score === 'number'
      ? attempts[0].score
      : quizzes.length > 0 && typeof quizzes[0].scorePercentage === 'number'
      ? quizzes[0].scorePercentage
      : null;

  // Aggregate per-topic stats from recorded attempts
  const topicMap = new Map<
    string,
    {
      topicId: string;
      topicTitle: string;
      moduleId?: string;
      attemptsCount: number;
      questionsAttempted: number;
      correctCount: number;
      incorrectCount: number;
      bestScore: number;
      latestScore: number;
    }
  >();

  const exerciseTypeCounts = new Map<string, { attempts: number; incorrectCount: number }>();
  const missedQuestionIdsSet = new Set<string>();
  const mistakeSignalStrings: Array<{ text: string; source: 'attempts' | 'writing' | 'coach' }> = [];

  for (const att of attempts) {
    const tId = att.lessonId;
    const matchedTopic = findGrammarTopicById(tId);
    const topicTitle = att.topicTitle || matchedTopic?.topic.title || tId;
    const modId = att.moduleId || matchedTopic?.module.id;
    const total = Math.max(0, Number(att.totalQuestions) || 0);
    const correct = Math.max(0, Math.min(total, Number(att.correctCount) || 0));
    const incorrect = Math.max(0, total - correct);

    if (tId) {
      const prev = topicMap.get(tId);
      if (!prev) {
        topicMap.set(tId, {
          topicId: tId,
          topicTitle,
          moduleId: modId,
          attemptsCount: 1,
          questionsAttempted: total,
          correctCount: correct,
          incorrectCount: incorrect,
          bestScore: att.score,
          latestScore: att.score,
        });
      } else {
        prev.attemptsCount += 1;
        prev.questionsAttempted += total;
        prev.correctCount += correct;
        prev.incorrectCount += incorrect;
        prev.bestScore = Math.max(prev.bestScore, att.score);
      }
    }

    // Track per-missed-topic inside module-wide smart quizzes too
    if (Array.isArray(att.missedTopicIds)) {
      for (const missedT of att.missedTopicIds) {
        const matchedMissed = findGrammarTopicById(missedT);
        mistakeSignalStrings.push({
          text: `${missedT} ${matchedMissed?.topic.title || ''}`,
          source: 'attempts',
        });
        if (missedT !== tId) {
          const prevMissed = topicMap.get(missedT);
          if (!prevMissed) {
            topicMap.set(missedT, {
              topicId: missedT,
              topicTitle: matchedMissed?.topic.title || missedT,
              moduleId: matchedMissed?.module.id,
              attemptsCount: 1,
              questionsAttempted: 1,
              correctCount: 0,
              incorrectCount: 1,
              bestScore: 0,
              latestScore: 0,
            });
          } else {
            prevMissed.questionsAttempted += 1;
            prevMissed.incorrectCount += 1;
          }
        }
      }
    }

    if (Array.isArray(att.missedQuestionIds)) {
      att.missedQuestionIds.forEach(qId => missedQuestionIdsSet.add(qId));
    }

    if (att.exerciseTypeStats && typeof att.exerciseTypeStats === 'object') {
      for (const [exType, stat] of Object.entries(att.exerciseTypeStats)) {
        const prevEx = exerciseTypeCounts.get(exType) || { attempts: 0, incorrectCount: 0 };
        prevEx.attempts += Number(stat?.attempts) || 0;
        prevEx.incorrectCount += Number(stat?.incorrect) || 0;
        exerciseTypeCounts.set(exType, prevEx);
      }
    }

    if (incorrect > 0 && topicTitle) {
      mistakeSignalStrings.push({ text: `${tId} ${topicTitle}`, source: 'attempts' });
    }
  }

  for (const w of writings) {
    for (const err of w.grammaticalErrors || []) {
      mistakeSignalStrings.push({ text: err, source: 'writing' });
    }
  }
  for (const err of params.coachMemory?.frequentMistakes || []) {
    mistakeSignalStrings.push({ text: err, source: 'coach' });
  }

  const allTopicStats: TopicPerformanceStat[] = Array.from(topicMap.values()).map(s => ({
    ...s,
    accuracyPercent:
      s.questionsAttempted > 0
        ? Math.round((s.correctCount / s.questionsAttempted) * 100)
        : 0,
  }));

  // Mastered: genuine accuracy >= 80% with at least 2 questions attempted
  const masteredTopics = allTopicStats
    .filter(s => s.questionsAttempted >= 2 && s.accuracyPercent >= 80)
    .sort((a, b) => b.accuracyPercent - a.accuracyPercent);

  // Weak Topics: STRICT threshold — requires >= 2 incorrect answers (never 1 wrong answer!)
  const weakTopics = allTopicStats
    .filter(s => s.incorrectCount >= 2 && s.accuracyPercent < 75)
    .sort((a, b) => b.incorrectCount - a.incorrectCount || a.accuracyPercent - b.accuracyPercent);

  // Lessons needing practice: repeated mistakes OR best score < 70% with >= 2 questions
  const lessonsNeedingPractice = allTopicStats
    .filter(
      s =>
        s.incorrectCount >= 2 ||
        (s.questionsAttempted >= 2 && s.bestScore < 70)
    )
    .sort((a, b) => a.accuracyPercent - b.accuracyPercent);

  const difficultExerciseTypes = Array.from(exerciseTypeCounts.entries())
    .filter(([, val]) => val.incorrectCount >= 2)
    .map(([exType, val]) => ({
      exerciseType: exType,
      label: EXERCISE_TYPE_LABELS[exType] || exType.replace(/_/g, ' '),
      attempts: val.attempts,
      incorrectCount: val.incorrectCount,
    }))
    .sort((a, b) => b.incorrectCount - a.incorrectCount);

  // Detect repeated mistake patterns across >= 2 genuine signals
  const patternMatches = new Map<
    string,
    { label: string; count: number; source: 'attempts' | 'writing' | 'coach'; mapping: (typeof MISTAKE_PATTERN_MAPPINGS)[0] }
  >();

  for (const sig of mistakeSignalStrings) {
    for (const mapping of MISTAKE_PATTERN_MAPPINGS) {
      if (mapping.keywords.test(sig.text)) {
        const prev = patternMatches.get(mapping.id);
        if (!prev) {
          patternMatches.set(mapping.id, {
            label: mapping.label,
            count: 1,
            source: sig.source,
            mapping,
          });
        } else {
          prev.count += 1;
        }
      }
    }
  }

  const repeatedMistakes = Array.from(patternMatches.values())
    .filter(p => p.count >= 2)
    .map(p => ({
      label: p.label,
      count: p.count,
      source: p.source,
    }))
    .sort((a, b) => b.count - a.count);

  const dueVocabularyItems = vocabulary.filter(item => isVocabularyDueForReview(item, now));
  const weakVocabularyItems = vocabulary.filter(
    item =>
      (typeof item.incorrectCount === 'number' && item.incorrectCount >= 2) ||
      (item.status === 'learning' && isVocabularyDueForReview(item, now))
  );

  // Build explainable recommendations
  const recommendations: AdaptiveRevisionRecommendation[] = [];

  for (const pattern of Array.from(patternMatches.values()).filter(p => p.count >= 2)) {
    recommendations.push({
      id: `rec_pattern_${pattern.mapping.id}`,
      kind: 'grammar_comparison',
      title: pattern.mapping.recTitle,
      reason: `Recommended because "${pattern.label}" appeared in ${pattern.count} recent mistakes or evaluations.`,
      primaryTopicId: pattern.mapping.topicIds[0],
      comparisonTopicIds: pattern.mapping.topicIds,
      evidenceCount: pattern.count,
    });
  }

  for (const weakT of weakTopics.slice(0, 3)) {
    const alreadyCovered = recommendations.some(
      r => r.primaryTopicId === weakT.topicId || r.comparisonTopicIds?.includes(weakT.topicId)
    );
    if (!alreadyCovered) {
      recommendations.push({
        id: `rec_topic_${weakT.topicId}`,
        kind: 'topic_revision',
        title: `Revise "${weakT.topicTitle}"`,
        reason: `Recommended because you had ${weakT.incorrectCount} incorrect answers (${weakT.accuracyPercent}% accuracy across ${weakT.questionsAttempted} questions).`,
        primaryTopicId: weakT.topicId,
        evidenceCount: weakT.incorrectCount,
      });
    }
  }

  for (const exDiff of difficultExerciseTypes.slice(0, 2)) {
    recommendations.push({
      id: `rec_ex_${exDiff.exerciseType}`,
      kind: 'exercise_drill',
      title: `Practice ${exDiff.label} Drills`,
      reason: `Recommended because ${exDiff.label} exercises accounted for ${exDiff.incorrectCount} recent errors across ${exDiff.attempts} attempts.`,
      exerciseTypeFocus: exDiff.exerciseType,
      evidenceCount: exDiff.incorrectCount,
    });
  }

  if (dueVocabularyItems.length >= 3) {
    recommendations.push({
      id: 'rec_vocab_due',
      kind: 'vocabulary_review',
      title: `Review ${dueVocabularyItems.length} Due Vocabulary Words`,
      reason: `Recommended because ${dueVocabularyItems.length} saved words are due for spaced-repetition review today.`,
      evidenceCount: dueVocabularyItems.length,
    });
  }

  const hasGenuineData =
    attempts.length > 0 ||
    quizzes.length > 0 ||
    writings.length > 0 ||
    vocabulary.length > 0;

  return {
    hasGenuineData,
    totalQuestionsAttempted,
    totalCorrectAnswers,
    totalIncorrectAnswers,
    totalQuizAttempts: attempts.length + (attempts.length === 0 ? quizzes.length : 0),
    bestScore,
    latestScore,
    masteredTopics,
    weakTopics,
    lessonsNeedingPractice,
    difficultExerciseTypes,
    repeatedMistakes,
    dueVocabularyCount: dueVocabularyItems.length,
    weakVocabularyItems,
    recommendations,
    previouslyMissedQuestionIds: Array.from(missedQuestionIdsSet),
  };
}

/**
 * Helper to look up module info for a grammar topic ID cleanly.
 */
export function getModuleTitleForTopic(topicId: string): string {
  const match = findGrammarTopicById(topicId);
  if (match) return match.module.title;
  const modMatch = ENGLISH_GRAMMAR_MODULES.find(m => topicId.startsWith(m.id));
  return modMatch?.title || 'English Grammar';
}
