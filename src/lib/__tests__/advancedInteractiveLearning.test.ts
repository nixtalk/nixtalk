import { describe, expect, it } from 'vitest';
import {
  buildSmartAcademyQuiz,
  buildStructuredFeedback,
  buildWordChipsForSentence,
  checkInteractiveAnswer,
  normalizeAnswerText,
} from '../interactivePracticeEngine';
import {
  computeAdaptiveLearningSnapshot,
  getModuleTitleForTopic,
  isVocabularyDueForReview,
} from '../adaptiveLearningEngine';
import { calculateGenuineProgressMetrics } from '../learningUtils';
import {
  buildVocabularyQuizItems,
  getListeningDrillsForLevel,
  getMatchPairRoundsForLevel,
  getSentenceDrillsForLevel,
  SentenceDrillCategory,
} from '../learnPracticeBank';
import { ENGLISH_GRAMMAR_MODULES, getAllGrammarTopics } from '../englishAcademyCurriculum';
import { TestAttemptRecord, UserVocabularyItem } from '../learningService';

describe('NixTalk Advanced Interactive English Learning System (Prompt 03)', () => {
  describe('1. Interactive Answer Validation & Normalization', () => {
    it('normalizes whitespace, curly quotes, case, and optional trailing periods', () => {
      expect(normalizeAnswerText('  She  went\tHome.  ')).toBe('she went home.');
      expect(normalizeAnswerText('She doesn’t “know”')).toBe('she doesn\'t "know"');

      const res = checkInteractiveAnswer('she visited her friends', 'She visited her friends.');
      expect(res.isCorrect).toBe(true);
      expect(res.usedAlternative).toBe(false);
    });

    it('accepts multiple acceptableAnswers[] and reports alternative matches', () => {
      const res = checkInteractiveAnswer(
        'Because it was raining, I stayed home.',
        'I stayed home because it was raining.',
        ['Because it was raining, I stayed home.']
      );
      expect(res.isCorrect).toBe(true);
      expect(res.usedAlternative).toBe(true);
    });

    it('expands common English contractions equivalently even when not duplicated in acceptableAnswers', () => {
      const res = checkInteractiveAnswer(
        "They've finished the report.",
        'They have finished the report.'
      );
      expect(res.isCorrect).toBe(true);
    });

    it('rejects empty/whitespace-only answers cleanly', () => {
      expect(checkInteractiveAnswer('   ', 'Yes').isCorrect).toBe(false);
      expect(checkInteractiveAnswer('He go home', 'He goes home').isCorrect).toBe(false);
    });
  });

  describe('2. Deterministic Word Chips & Duplicate Word Handling', () => {
    it('scrambles multi-word sentences deterministically and preserves duplicate tokens', () => {
      const sentence = 'The cat saw the dog.';
      const chips = buildWordChipsForSentence(sentence, 'seed_1');
      expect(chips).toHaveLength(5);
      expect([...chips].sort()).toEqual(['The', 'cat', 'dog.', 'saw', 'the'].sort());
      // Must differ from original solved order when multiple distinct tokens exist
      expect(chips.join(' ')).not.toBe(sentence);
    });
  });

  describe('3. Structured 6-Part Pedagogical Feedback', () => {
    it('tailors feedback explanation prefix to Beginner, Intermediate, and Advanced levels', () => {
      const ex = {
        type: 'fill_in_blank' as const,
        prompt: 'She ___ to school daily.',
        correctAnswer: 'walks',
        acceptableAnswers: ['runs'],
        hint: 'Add -s for she/he/it.',
        explanation: 'Present simple adds -s to base verbs after third-person singular subjects.',
      };

      const beg = buildStructuredFeedback({
        exercise: ex,
        isCorrect: false,
        level: 'Beginner',
        lessonExamples: ['walks', 'He walks every morning.'],
      });
      expect(beg.statusLabel).toBe('Needs Correction');
      expect(beg.ruleExplanation.startsWith('Simple rule: ')).toBe(true);
      expect(beg.acceptableAlternatives).toEqual(['runs']);
      expect(beg.extraExample).toBe('He walks every morning.');

      const adv = buildStructuredFeedback({
        exercise: ex,
        isCorrect: true,
        level: 'Advanced',
      });
      expect(adv.statusLabel).toBe('Correct');
      expect(adv.ruleExplanation.startsWith('Usage & precision note: ')).toBe(true);
    });
  });

  describe('4. Smart Quiz Generator Across All 232 Preserved Grammar Topics', () => {
    it('preserves all 20 grammar modules and 232 topics untouched', () => {
      expect(ENGLISH_GRAMMAR_MODULES).toHaveLength(20);
      expect(getAllGrammarTopics()).toHaveLength(232);
    });

    it('generates topic, module, and mixed quizzes without duplicate question IDs', () => {
      const topicQuiz = buildSmartAcademyQuiz({
        scope: 'topic',
        topicId: 'en_gram_m12_t01',
        level: 'Beginner',
        desiredCount: 5,
      });
      expect(topicQuiz.questions.length).toBeGreaterThan(0);
      expect(topicQuiz.questions.length).toBeLessThanOrEqual(5);
      expect(new Set(topicQuiz.questions.map(q => q.id)).size).toBe(topicQuiz.questions.length);

      const moduleQuiz = buildSmartAcademyQuiz({
        scope: 'module',
        moduleId: 'en_gram_m12',
        level: 'Intermediate',
        desiredCount: 8,
      });
      expect(moduleQuiz.questions.length).toBeGreaterThan(0);
      expect(new Set(moduleQuiz.questions.map(q => q.id)).size).toBe(moduleQuiz.questions.length);
      expect(moduleQuiz.questions.every(q => q.moduleId === 'en_gram_m12')).toBe(true);

      const mixedQuiz = buildSmartAcademyQuiz({
        scope: 'mixed',
        level: 'Advanced',
        desiredCount: 10,
      });
      expect(mixedQuiz.questions).toHaveLength(10);
      expect(new Set(mixedQuiz.questions.map(q => q.id)).size).toBe(10);
      // Should prioritize Advanced-level topics cleanly
      expect(mixedQuiz.questions.filter(q => q.level === 'Advanced').length).toBeGreaterThan(5);
    });

    it('prioritizes previously missed questions and reports honest bank exhaustion', () => {
      const firstRun = buildSmartAcademyQuiz({
        scope: 'module',
        moduleId: 'en_gram_m01',
        level: 'Beginner',
        desiredCount: 6,
      });
      const targetMissedId = firstRun.questions[firstRun.questions.length - 1].id;

      const retryRun = buildSmartAcademyQuiz({
        scope: 'module',
        moduleId: 'en_gram_m01',
        level: 'Beginner',
        desiredCount: 6,
        attemptNumber: 2,
        previouslyMissedQuestionIds: [targetMissedId],
      });
      expect(retryRun.questions.some(q => q.id === targetMissedId && q.wasPreviouslyMissed)).toBe(true);
      expect(retryRun.prioritizedMissedCount).toBeGreaterThanOrEqual(1);

      // Exhaust all questions in module m01 pool
      const allModuleQs = buildSmartAcademyQuiz({
        scope: 'module',
        moduleId: 'en_gram_m01',
        level: 'Beginner',
        desiredCount: 500,
      });
      const exhaustedRun = buildSmartAcademyQuiz({
        scope: 'module',
        moduleId: 'en_gram_m01',
        level: 'Beginner',
        desiredCount: 6,
        attemptNumber: 3,
        seenQuestionIds: allModuleQs.questions.map(q => q.id),
      });
      expect(exhaustedRun.bankExhausted).toBe(true);
      expect(exhaustedRun.exhaustionNotice).toContain('without inventing');
    });
  });

  describe('5. Adaptive Learning Engine & Zero-Fabrication Safeguards', () => {
    it('returns honest empty state when user has no activity', () => {
      const snap = computeAdaptiveLearningSnapshot({});
      expect(snap.hasGenuineData).toBe(false);
      expect(snap.weakTopics).toEqual([]);
      expect(snap.recommendations).toEqual([]);
      expect(snap.bestScore).toBeNull();
      expect(snap.latestScore).toBeNull();
    });

    it('does NOT flag a learner as weak from 1 single wrong answer', () => {
      const singleErrorAttempt: TestAttemptRecord = {
        id: 'att_1',
        userId: 'u1',
        lessonId: 'en_gram_m12_t01',
        moduleId: 'en_gram_m12',
        topicTitle: 'Present Simple',
        score: 80,
        totalQuestions: 5,
        correctCount: 4,
        incorrectCount: 1,
        missedQuestionIds: ['q1'],
        missedTopicIds: ['en_gram_m12_t01'],
        exerciseTypeStats: { fill_in_blank: { attempts: 3, incorrect: 1 } },
        completedAt: new Date().toISOString(),
      };

      const snap = computeAdaptiveLearningSnapshot({ testAttempts: [singleErrorAttempt] });
      expect(snap.hasGenuineData).toBe(true);
      expect(snap.weakTopics).toHaveLength(0);
      expect(snap.difficultExerciseTypes).toHaveLength(0);
      expect(snap.recommendations).toHaveLength(0);
    });

    it('surfaces explainable recommendations only when >= 2 repeated errors occur', () => {
      const attempts: TestAttemptRecord[] = [
        {
          id: 'att_1',
          userId: 'u1',
          lessonId: 'en_gram_m12_t05',
          moduleId: 'en_gram_m12',
          topicTitle: 'Present Perfect Simple',
          score: 50,
          totalQuestions: 4,
          correctCount: 2,
          incorrectCount: 2,
          missedQuestionIds: ['q_pp_1', 'q_pp_2'],
          missedTopicIds: ['en_gram_m12_t05'],
          exerciseTypeStats: { sentence_correction: { attempts: 2, incorrect: 2 } },
          completedAt: '2026-11-28T01:00:00Z',
        },
      ];

      const snap = computeAdaptiveLearningSnapshot({ testAttempts: attempts });
      expect(snap.weakTopics).toHaveLength(1);
      expect(snap.weakTopics[0].topicId).toBe('en_gram_m12_t05');
      expect(snap.difficultExerciseTypes[0].exerciseType).toBe('sentence_correction');
      expect(snap.recommendations.length).toBeGreaterThanOrEqual(1);
      expect(snap.recommendations.every(r => r.reason.startsWith('Recommended because'))).toBe(true);
      expect(getModuleTitleForTopic('en_gram_m12_t05').length).toBeGreaterThan(0);
    });

    it('detects due vocabulary cleanly and computes genuine metrics from testAttempts', () => {
      const now = new Date('2026-11-28T12:00:00Z');
      const vocab: UserVocabularyItem[] = [
        {
          id: 'v1',
          userId: 'u1',
          wordOrPhrase: 'mitigate',
          meaning: 'Make less severe',
          targetLanguageCode: 'en',
          nativeLanguageCode: 'es',
          source: 'manual',
          status: 'learning',
          reviewCount: 1,
          correctCount: 0,
          incorrectCount: 2,
          intervalDays: 1,
          easeFactor: 2.3,
          nextReviewAt: '2026-11-27T00:00:00Z',
          createdAt: '2026-11-25T00:00:00Z',
        },
        {
          id: 'v2',
          userId: 'u1',
          wordOrPhrase: 'pragmatic',
          meaning: 'Practical and realistic',
          targetLanguageCode: 'en',
          nativeLanguageCode: 'es',
          source: 'academy_lesson',
          status: 'mastered',
          reviewCount: 4,
          correctCount: 4,
          incorrectCount: 0,
          intervalDays: 14,
          easeFactor: 2.8,
          nextReviewAt: new Date(Date.now() + 14 * 86400 * 1000).toISOString(),
          createdAt: '2026-11-01T00:00:00Z',
        },
      ];

      expect(isVocabularyDueForReview(vocab[0], now)).toBe(true);
      expect(isVocabularyDueForReview(vocab[1], now)).toBe(false);

      const dueQuiz = buildVocabularyQuizItems(vocab, 'Advanced (C1-C2)', 'mixed', true);
      expect(dueQuiz.usesSavedWords).toBe(true);
      expect(dueQuiz.items).toHaveLength(1);
      expect(dueQuiz.items[0].id).toBe('v1');

      const metrics = calculateGenuineProgressMetrics({
        sessions: [],
        quizResults: [],
        testAttempts: [
          {
            id: 't1',
            userId: 'u1',
            lessonId: 'en_gram_m01_t01',
            score: 80,
            totalQuestions: 5,
            correctCount: 4,
            completedAt: '2026-11-28T10:00:00Z',
          },
          {
            id: 't2',
            userId: 'u1',
            lessonId: 'en_gram_m01_t02',
            score: 100,
            totalQuestions: 5,
            correctCount: 5,
            completedAt: '2026-11-28T09:00:00Z',
          },
        ],
        writingEvaluations: [],
        vocabulary: vocab,
      });

      expect(metrics.hasAnyActivity).toBe(true);
      expect(metrics.questionsAttemptedCount).toBe(10);
      expect(metrics.questionsCorrectCount).toBe(9);
      expect(metrics.questionsIncorrectCount).toBe(1);
      expect(metrics.bestQuizScore).toBe(100);
      expect(metrics.latestQuizScore).toBe(80);
    });
  });

  describe('6. Multi-Category Drills, Match Pairs & Listening Comprehension', () => {
    it('covers all 8 sentence/grammar drill categories across levels with hints & explanations', () => {
      const levels = ['Beginner (A1-A2)', 'Intermediate (B1-B2)', 'Advanced (C1-C2)'];
      const seenCategories = new Set<SentenceDrillCategory>();
      for (const lvl of levels) {
        const drills = getSentenceDrillsForLevel(lvl);
        expect(drills.length).toBeGreaterThanOrEqual(7);
        for (const d of drills) {
          seenCategories.add(d.category);
          expect(d.hint.length).toBeGreaterThan(5);
          expect(d.ruleExplanation.length).toBeGreaterThan(5);
          expect(d.correctAnswer.length).toBeGreaterThan(0);
        }
        expect(getMatchPairRoundsForLevel(lvl).length).toBeGreaterThan(0);
        expect(getListeningDrillsForLevel(lvl).length).toBeGreaterThan(0);
      }

      const expectedCategories: SentenceDrillCategory[] = [
        'word_order',
        'identify_svo',
        'affirmative_negative',
        'statement_question',
        'error_correction',
        'tense_transform',
        'combine_sentences',
        'rewrite_structure',
      ];
      for (const cat of expectedCategories) {
        expect(seenCategories.has(cat)).toBe(true);
      }
    });
  });
});
