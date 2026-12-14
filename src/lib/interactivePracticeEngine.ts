/**
 * NixTalk Interactive Practice & Smart Quiz Engine
 * Handles multi-answer validation, word-chip scrambling, structured 6-part feedback,
 * and level-matched, missed-question-prioritizing smart quizzes across all 232 grammar topics.
 */

import {
  AcademyCourseLevelId,
  GrammarTopicDefinition,
  LessonExampleSentenceItem,
  LessonInteractiveExerciseSpec,
  LessonQuizQuestionSpec,
} from '../types/englishAcademy';
import { ENGLISH_GRAMMAR_MODULES, findGrammarTopicById } from './englishAcademyCurriculum';

const CONTRACTION_EXPANSIONS: Array<[RegExp, string]> = [
  [/\bi'm\b/g, 'i am'],
  [/\byou're\b/g, 'you are'],
  [/\bhe's\b/g, 'he is'],
  [/\bshe's\b/g, 'she is'],
  [/\bit's\b/g, 'it is'],
  [/\bwe're\b/g, 'we are'],
  [/\bthey're\b/g, 'they are'],
  [/\bthat's\b/g, 'that is'],
  [/\bthere's\b/g, 'there is'],
  [/\bi've\b/g, 'i have'],
  [/\byou've\b/g, 'you have'],
  [/\bwe've\b/g, 'we have'],
  [/\bthey've\b/g, 'they have'],
  [/\bi'll\b/g, 'i will'],
  [/\byou'll\b/g, 'you will'],
  [/\bhe'll\b/g, 'he will'],
  [/\bshe'll\b/g, 'she will'],
  [/\bwe'll\b/g, 'we will'],
  [/\bthey'll\b/g, 'they will'],
  [/\bi'd\b/g, 'i would'],
  [/\byou'd\b/g, 'you would'],
  [/\bdon't\b/g, 'do not'],
  [/\bdoesn't\b/g, 'does not'],
  [/\bdidn't\b/g, 'did not'],
  [/\bisn't\b/g, 'is not'],
  [/\baren't\b/g, 'are not'],
  [/\bwasn't\b/g, 'was not'],
  [/\bweren't\b/g, 'were not'],
  [/\bhaven't\b/g, 'have not'],
  [/\bhasn't\b/g, 'has not'],
  [/\bhadn't\b/g, 'had not'],
  [/\bcan't\b/g, 'cannot'],
  [/\bcouldn't\b/g, 'could not'],
  [/\bwon't\b/g, 'will not'],
  [/\bwouldn't\b/g, 'would not'],
  [/\bshouldn't\b/g, 'should not'],
  [/\bmustn't\b/g, 'must not'],
  [/\blet's\b/g, 'let us'],
];

/**
 * Normalizes English learner responses cleanly for punctuation, curly quotes, spacing, and contractions.
 */
export function normalizeAnswerText(val: string, expandContractions = false): string {
  let clean = (val || '')
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/[“”]/g, '"')
    .replace(/[’‘`]/g, "'")
    .toLowerCase();

  if (expandContractions) {
    for (const [pattern, replacement] of CONTRACTION_EXPANSIONS) {
      clean = clean.replace(pattern, replacement);
    }
    clean = clean.replace(/\bcannot\b/g, 'can not').replace(/\bcan not\b/g, 'cannot');
  }

  return clean;
}

function stripEndPunctuation(val: string): string {
  return val.replace(/[.!?]+$/g, '').trim();
}

export interface AnswerCheckResult {
  isCorrect: boolean;
  matchedAnswer?: string;
  usedAlternative: boolean;
}

/**
 * Checks a learner's answer against primary correctAnswer AND acceptableAnswers[],
 * tolerating harmless trailing periods and common equivalent English contractions unless exact punctuation is required.
 */
export function checkInteractiveAnswer(
  userAnswer: string,
  correctAnswer?: string,
  acceptableAnswers: string[] = []
): AnswerCheckResult {
  const normUserRaw = normalizeAnswerText(userAnswer, false);
  if (!normUserRaw) {
    return { isCorrect: false, usedAlternative: false };
  }
  const normUserExpanded = normalizeAnswerText(userAnswer, true);
  const candidates = [correctAnswer, ...acceptableAnswers].filter(
    (c): c is string => Boolean(c && c.trim())
  );

  for (let i = 0; i < candidates.length; i++) {
    const candidate = candidates[i];
    const normCandRaw = normalizeAnswerText(candidate, false);
    const normCandExpanded = normalizeAnswerText(candidate, true);

    const exactMatch = normUserRaw === normCandRaw || normUserExpanded === normCandExpanded;
    const lenientPunctMatch =
      stripEndPunctuation(normUserRaw) === stripEndPunctuation(normCandRaw) ||
      stripEndPunctuation(normUserExpanded) === stripEndPunctuation(normCandExpanded);

    if (exactMatch || lenientPunctMatch) {
      return {
        isCorrect: true,
        matchedAnswer: candidate,
        usedAlternative: i > 0,
      };
    }
  }

  return { isCorrect: false, usedAlternative: false };
}

/**
 * Splits a sentence into clean word chips for interactive word-ordering drills
 * without inventing invalid tokens. Deterministic seeded shuffle prevents already-solved order.
 */
export function buildWordChipsForSentence(
  sentence: string,
  seedKey = ''
): string[] {
  const tokens = (sentence || '').trim().split(/\s+/).filter(Boolean);
  if (tokens.length <= 1) return tokens;

  let hash = 0;
  for (let i = 0; i < seedKey.length; i++) {
    hash = (hash * 31 + seedKey.charCodeAt(i)) >>> 0;
  }

  const scrambled = [...tokens];
  for (let i = scrambled.length - 1; i > 0; i--) {
    hash = (hash * 1664525 + 1013904223) >>> 0;
    const j = hash % (i + 1);
    const tmp = scrambled[i];
    scrambled[i] = scrambled[j];
    scrambled[j] = tmp;
  }

  // Ensure scrambled order differs from solved order whenever > 1 distinct token exists
  const isSame = scrambled.every((tok, idx) => tok === tokens[idx]);
  if (isSame && new Set(tokens).size > 1) {
    const first = scrambled.shift()!;
    scrambled.push(first);
  }
  return scrambled;
}

export interface StructuredAnswerFeedback {
  statusLabel: string;
  isCorrect: boolean;
  correctionNotice: string;
  hint: string;
  ruleExplanation: string;
  correctAnswer: string;
  acceptableAlternatives: string[];
  extraExample?: string;
  nextPracticeSuggestion: string;
}

/**
 * Generates consistent 6-part pedagogical feedback tailored to Beginner / Intermediate / Advanced.
 */
export function buildStructuredFeedback(params: {
  exercise: Pick<
    LessonInteractiveExerciseSpec,
    'type' | 'prompt' | 'correctAnswer' | 'acceptableAnswers' | 'hint' | 'explanation'
  >;
  isCorrect: boolean;
  level: AcademyCourseLevelId;
  topicTitle?: string;
  lessonExamples?: Array<string | LessonExampleSentenceItem>;
}): StructuredAnswerFeedback {
  const { exercise, isCorrect, level, topicTitle, lessonExamples = [] } = params;
  const correctAnswer = exercise.correctAnswer || '';

  const fallbackHint =
    exercise.type === 'sentence_correction'
      ? 'Check verb tense, subject-verb agreement, and word order step by step.'
      : exercise.type === 'reorder_words'
      ? 'Start with the subject (or question word / auxiliary), then place the main verb and object.'
      : exercise.type === 'fill_in_blank'
      ? 'Look closely at the time clue and the subject before the blank.'
      : 'Read the full sentence and test how each structure fits the meaning.';

  const hint = exercise.hint?.trim() || fallbackHint;

  const rawExplanation = exercise.explanation?.trim() || '';
  const levelPrefix =
    level === 'Beginner'
      ? 'Simple rule: '
      : level === 'Intermediate'
      ? 'Grammar rule: '
      : 'Usage & precision note: ';

  const ruleExplanation = rawExplanation
    ? rawExplanation.toLowerCase().startsWith('simple rule') ||
      rawExplanation.toLowerCase().startsWith('grammar rule') ||
      rawExplanation.toLowerCase().startsWith('usage')
      ? rawExplanation
      : `${levelPrefix}${rawExplanation}`
    : topicTitle
    ? `${levelPrefix}Apply the core pattern from "${topicTitle}" carefully.`
    : `${levelPrefix}Match the verb, form, and structure to the sentence context.`;

  const extraExampleStrings = lessonExamples
    .map(ex => (typeof ex === 'string' ? ex : ex.english))
    .filter(
      s =>
        Boolean(s && s.trim()) &&
        normalizeAnswerText(s, false) !== normalizeAnswerText(correctAnswer, false)
    );

  return {
    statusLabel: isCorrect ? 'Correct' : 'Needs Correction',
    isCorrect,
    correctionNotice: isCorrect
      ? 'Great work — your answer follows the rule accurately.'
      : 'This answer needs correction. Use the hint and rule below, then try again or check the answer.',
    hint,
    ruleExplanation,
    correctAnswer,
    acceptableAlternatives: (exercise.acceptableAnswers || []).filter(
      a => a.trim() && normalizeAnswerText(a) !== normalizeAnswerText(correctAnswer)
    ),
    extraExample: extraExampleStrings[0],
    nextPracticeSuggestion: isCorrect
      ? 'Move to the next question or test yourself with the Smart Quiz.'
      : 'Try adjusting your answer or practice another question in this topic.',
  };
}

export interface SmartQuizQuestion extends LessonQuizQuestionSpec {
  topicId: string;
  topicTitle: string;
  moduleId: string;
  moduleTitle: string;
  level: AcademyCourseLevelId;
  wasPreviouslyMissed: boolean;
}

export interface SmartQuizBuildResult {
  questions: SmartQuizQuestion[];
  poolSize: number;
  unseenAvailableCount: number;
  prioritizedMissedCount: number;
  bankExhausted: boolean;
  exhaustionNotice: string | null;
  levelMatched: boolean;
}

/**
 * Deterministic hash for variation across attempts without inventing invalid questions.
 */
function deterministicOrderScore(id: string, attemptSeed: number): number {
  let hash = (attemptSeed + 17) * 2654435761;
  for (let i = 0; i < id.length; i++) {
    hash = ((hash << 5) - hash + id.charCodeAt(i)) >>> 0;
  }
  return hash;
}

/**
 * Builds an adaptive, varied multi-question quiz from real authored grammar topics.
 * - Scope: 'topic' (single topic), 'module' (all topics in the module), or 'mixed' (across modules)
 * - Difficulty: prioritizes questions matching selected level (Beginner / Intermediate / Advanced)
 * - Prioritizes previously missed question IDs and topics with errors
 * - Guarantees no duplicate question IDs inside a single attempt
 * - Never claims questions are unique once the available bank has been cycled through
 */
export function buildSmartAcademyQuiz(params: {
  scope: 'topic' | 'module' | 'mixed';
  topicId?: string;
  moduleId?: string;
  level: AcademyCourseLevelId;
  desiredCount?: number;
  attemptNumber?: number;
  previouslyMissedQuestionIds?: string[];
  weakTopicIds?: string[];
  seenQuestionIds?: string[];
}): SmartQuizBuildResult {
  const {
    scope,
    topicId,
    moduleId,
    level,
    desiredCount = scope === 'topic' ? 5 : 8,
    attemptNumber = 1,
    previouslyMissedQuestionIds = [],
    weakTopicIds = [],
    seenQuestionIds = [],
  } = params;

  const missedSet = new Set(previouslyMissedQuestionIds);
  const weakTopicSet = new Set(weakTopicIds);
  const seenSet = new Set(seenQuestionIds);

  const candidates: SmartQuizQuestion[] = [];
  const seenQuestionKeySet = new Set<string>();

  const pushTopicQuestions = (modId: string, modTitle: string, t?: GrammarTopicDefinition) => {
    if (!t?.workedSchema?.quiz?.length) return;
    for (const q of t.workedSchema.quiz) {
      if (!q?.id || seenQuestionKeySet.has(q.id)) continue;
      seenQuestionKeySet.add(q.id);
      candidates.push({
        ...q,
        topicId: t.id,
        topicTitle: t.title,
        moduleId: modId,
        moduleTitle: modTitle,
        level: t.level,
        wasPreviouslyMissed: missedSet.has(q.id) || weakTopicSet.has(t.id),
      });
    }
  };

  if (scope === 'topic' && topicId) {
    const match = findGrammarTopicById(topicId);
    if (match) {
      pushTopicQuestions(match.module.id, match.module.title, match.topic);
      // Optionally broaden to sibling module topics only when desiredCount > topic quiz length
      if (candidates.length < desiredCount) {
        const siblingPool = match.module.topics.filter(t => t.id !== topicId && t.level === level);
        const fallbackSiblingPool = match.module.topics.filter(t => t.id !== topicId);
        for (const sib of [...siblingPool, ...fallbackSiblingPool]) {
          pushTopicQuestions(match.module.id, match.module.title, sib);
        }
      }
    }
  } else if (scope === 'module' && moduleId) {
    const mod = ENGLISH_GRAMMAR_MODULES.find(m => m.id === moduleId);
    if (mod) {
      for (const t of mod.topics) {
        pushTopicQuestions(mod.id, mod.title, t);
      }
    }
  } else {
    for (const mod of ENGLISH_GRAMMAR_MODULES) {
      for (const t of mod.topics) {
        pushTopicQuestions(mod.id, mod.title, t);
      }
    }
  }

  // Filter strictly by level first when module/mixed pool has enough questions at learner's level
  const exactLevelCandidates = candidates.filter(q => q.level === level);
  const levelMatched = exactLevelCandidates.length >= Math.min(desiredCount, 3) || scope !== 'topic';
  const activePool =
    exactLevelCandidates.length >= Math.min(desiredCount, 3) ? exactLevelCandidates : candidates;

  const unseenInPool = activePool.filter(q => !seenSet.has(q.id));
  const poolSize = activePool.length;
  const bankExhausted = poolSize > 0 && unseenInPool.length === 0;

  // Priority ranking:
  // 1. Exact topic (if topic scope & attempt 1)
  // 2. Previously missed question ID / weak topic
  // 3. Unseen questions before already-seen questions
  // 4. Deterministic seed rotation for attempt variation
  const ranked = [...activePool].sort((a, b) => {
    const aExactTopic = scope === 'topic' && a.topicId === topicId ? 1 : 0;
    const bExactTopic = scope === 'topic' && b.topicId === topicId ? 1 : 0;
    if (aExactTopic !== bExactTopic) return bExactTopic - aExactTopic;

    if (a.wasPreviouslyMissed !== b.wasPreviouslyMissed) {
      return Number(b.wasPreviouslyMissed) - Number(a.wasPreviouslyMissed);
    }

    const aUnseen = !seenSet.has(a.id);
    const bUnseen = !seenSet.has(b.id);
    if (aUnseen !== bUnseen) return Number(bUnseen) - Number(aUnseen);

    return (
      deterministicOrderScore(a.id, attemptNumber) -
      deterministicOrderScore(b.id, attemptNumber)
    );
  });

  // Spread across different topics inside module/mixed scopes so a quiz doesn't cluster on 1 topic
  const selected: SmartQuizQuestion[] = [];
  const selectedIds = new Set<string>();

  if (scope !== 'topic') {
    const topicBucketUsed = new Set<string>();
    for (const q of ranked) {
      if (selected.length >= desiredCount) break;
      if (!topicBucketUsed.has(q.topicId) && !selectedIds.has(q.id)) {
        selected.push(q);
        selectedIds.add(q.id);
        topicBucketUsed.add(q.topicId);
      }
    }
  }

  for (const q of ranked) {
    if (selected.length >= desiredCount) break;
    if (!selectedIds.has(q.id)) {
      selected.push(q);
      selectedIds.add(q.id);
    }
  }

  // Note: If attemptNumber > 1 and topic pool is small (e.g., strictly single topic with 2 questions),
  // rotate order cleanly while remaining honest about bank size.
  const finalQuestions =
    attemptNumber > 1 && selected.length > 1
      ? [
          ...selected.slice((attemptNumber - 1) % selected.length),
          ...selected.slice(0, (attemptNumber - 1) % selected.length),
        ]
      : selected;

  return {
    questions: finalQuestions,
    poolSize,
    unseenAvailableCount: unseenInPool.length,
    prioritizedMissedCount: finalQuestions.filter(q => q.wasPreviouslyMissed).length,
    bankExhausted,
    exhaustionNotice: bankExhausted
      ? `You have practiced all ${poolSize} questions currently available in this bank. Retries prioritize any previously missed items and rotate sequence without inventing unverified questions.`
      : null,
    levelMatched,
  };
}
