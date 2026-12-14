import { beforeEach, describe, expect, it } from 'vitest';
import {
  ACADEMY_COURSE_IDS,
  ENGLISH_GRAMMAR_MODULES,
  findGrammarTopicById,
  getAllGrammarTopics,
  THIRTY_DAY_PHASES,
  THIRTY_DAY_PROGRAM_PLAN,
} from '../englishAcademyCurriculum';
import {
  buildAcademyProgressDocId,
  computeAcademyProgressSummary,
  isValidFirestoreId,
  recordAcademyQuizAttempt,
} from '../englishAcademyService';
import {
  buildStructuredFeedback,
  buildWordChipsForSentence,
  checkInteractiveAnswer,
} from '../interactivePracticeEngine';
import {
  clearThirtyDayCourseCache,
  loadAllThirtyDayContent,
  loadThirtyDayContent,
} from '../thirtyDayCourseLoader';
import {
  AcademyCourseLevelId,
  ThirtyDayFullDayContent,
  ThirtyDayWritingActivityType,
} from '../../types/englishAcademy';

const LEVELS: AcademyCourseLevelId[] = ['Beginner', 'Intermediate', 'Advanced'];
const EXPECTED_CEFR: Record<AcademyCourseLevelId, string> = {
  Beginner: 'A1-A2',
  Intermediate: 'B1-B2',
  Advanced: 'C1-C2',
};
const VALID_WRITING_TYPES = new Set<ThirtyDayWritingActivityType>([
  'sentence',
  'paragraph',
  'journal',
  'descriptive',
  'email',
  'essay',
  'grammar_correction',
]);
const VALID_INTERACTIVE_TYPES = new Set([
  'multiple_choice',
  'fill_in_blank',
  'sentence_correction',
  'reorder_words',
  'identify_form',
  'matching',
  'dialogue_completion',
  'short_writing',
]);

describe('NixTalk 30-Day English Learning Programme (Master Prompt 04)', () => {
  beforeEach(() => {
    clearThirtyDayCourseCache();
  });

  it('preserves all 20 English grammar modules (232 topics) and open-access 30-day curriculum plan', () => {
    expect(ENGLISH_GRAMMAR_MODULES).toHaveLength(20);
    expect(getAllGrammarTopics()).toHaveLength(232);
    expect(THIRTY_DAY_PHASES).toHaveLength(5);
    expect(THIRTY_DAY_PROGRAM_PLAN).toHaveLength(30);

    for (let i = 0; i < 30; i++) {
      const plan = THIRTY_DAY_PROGRAM_PLAN[i];
      const expectedId = `day_${String(i + 1).padStart(2, '0')}`;
      expect(plan.dayNumber).toBe(i + 1);
      expect(plan.id).toBe(expectedId);
      expect(plan.isLocked).toBe(false);
      expect(plan.unlockMode).toBe('open');
      expect(plan.contentStatus).toBe('complete');
      expect(plan.grammarTopicIds.length).toBeGreaterThanOrEqual(1);
      for (const topicId of plan.grammarTopicIds) {
        expect(findGrammarTopicById(topicId)).toBeDefined();
      }
      expect(
        isValidFirestoreId(buildAcademyProgressDocId(ACADEMY_COURSE_IDS.program30Day, plan.id))
      ).toBe(true);
    }
  });

  it('dynamically loads Days 01-30 with caching and rejects out-of-range days cleanly', async () => {
    expect(await loadThirtyDayContent(0)).toBeNull();
    expect(await loadThirtyDayContent(31)).toBeNull();

    const day1First = await loadThirtyDayContent(1);
    const day1Cached = await loadThirtyDayContent(1);
    expect(day1First).not.toBeNull();
    expect(day1Cached).toBe(day1First);

    const allDays = await loadAllThirtyDayContent();
    expect(allDays).toHaveLength(30);
    expect(allDays.map(d => d.dayNumber)).toEqual(
      Array.from({ length: 30 }, (_, idx) => idx + 1)
    );
  });

  it('completes all 90 level lessons (30 days × 3 CEFR levels) with all 21 pedagogical sections & zero IELTS/PTE content', async () => {
    const allDays: ThirtyDayFullDayContent[] = await loadAllThirtyDayContent();
    expect(allDays).toHaveLength(30);

    const seenQuizIds = new Set<string>();
    const seenExerciseIds = new Set<string>();
    const examLeakRegex = /\b(ielts|pte)\b/i;

    for (const day of allDays) {
      const plan = THIRTY_DAY_PROGRAM_PLAN.find(p => p.dayNumber === day.dayNumber);
      expect(plan).toBeDefined();
      expect(day.dayId).toBe(plan!.id);
      expect(day.weekLabel.trim().length).toBeGreaterThan(2);
      expect(day.weekTheme.trim().length).toBeGreaterThan(4);

      const levelTitles = new Set<string>();
      const levelIntros = new Set<string>();
      const levelMeanings = new Set<string>();
      const levelPassages = new Set<string>();

      for (const lvl of LEVELS) {
        const lesson = day.levels[lvl];
        expect(lesson).toBeDefined();
        expect(lesson.level).toBe(lvl);
        expect(lesson.cefrReference).toBe(EXPECTED_CEFR[lvl]);
        expect(lesson.title.trim().length).toBeGreaterThan(4);
        expect(lesson.subtitle.trim().length).toBeGreaterThan(6);
        expect(lesson.introduction.trim().length).toBeGreaterThan(25);
        expect(lesson.estimatedMinutes).toBeGreaterThanOrEqual(15);

        levelTitles.add(lesson.title.trim());
        levelIntros.add(lesson.introduction.trim());
        levelMeanings.add(lesson.mainExplanation.whatItMeans.trim());
        levelPassages.add(lesson.readingPassage.paragraphs[0].trim());

        // Learning objectives & grammar explanations
        expect(lesson.learningObjectives.length).toBeGreaterThanOrEqual(3);
        expect(lesson.mainExplanation.whatItMeans.trim().length).toBeGreaterThan(25);
        expect(lesson.mainExplanation.whenUsed.trim().length).toBeGreaterThan(20);
        expect(lesson.mainExplanation.howItWorks.trim().length).toBeGreaterThan(25);
        expect(lesson.mainExplanation.whyMistakesHappen.trim().length).toBeGreaterThan(20);
        expect(lesson.mainExplanation.correctVsIncorrect.length).toBeGreaterThanOrEqual(1);
        expect(lesson.mainExplanation.comparisons.length).toBeGreaterThanOrEqual(1);
        expect(lesson.mainExplanation.everydayUsageNotes.length).toBeGreaterThanOrEqual(1);

        expect(lesson.grammarFocusSummary.trim().length).toBeGreaterThan(15);
        expect(lesson.grammarRules.length).toBeGreaterThanOrEqual(2);
        for (const rule of lesson.grammarRules) {
          expect(rule.ruleTitle.trim().length).toBeGreaterThan(3);
          expect(rule.explanation.trim().length).toBeGreaterThan(15);
        }

        // Vocabulary & phrases
        expect(lesson.vocabularyList.length).toBeGreaterThanOrEqual(5);
        for (const v of lesson.vocabularyList) {
          expect(v.id).toBeTruthy();
          expect(v.word.trim().length).toBeGreaterThan(1);
          expect(v.partOfSpeech.trim().length).toBeGreaterThan(1);
          expect(v.meaning.trim().length).toBeGreaterThan(4);
          expect(v.example.trim().length).toBeGreaterThan(8);
        }

        expect(lesson.usefulPhrases.length).toBeGreaterThanOrEqual(3);
        for (const p of lesson.usefulPhrases) {
          expect(p.id).toBeTruthy();
          expect(p.phrase.trim().length).toBeGreaterThan(2);
          expect(p.meaning.trim().length).toBeGreaterThan(4);
          expect(p.whenToUse.trim().length).toBeGreaterThan(4);
          expect(p.example.trim().length).toBeGreaterThan(8);
        }

        // Dialogue & speaking
        expect(lesson.dialogue.title.trim().length).toBeGreaterThan(3);
        expect(lesson.dialogue.setting.trim().length).toBeGreaterThan(4);
        expect(lesson.dialogue.lines.length).toBeGreaterThanOrEqual(4);
        for (const line of lesson.dialogue.lines) {
          expect(line.speaker.trim().length).toBeGreaterThan(0);
          expect(line.text.trim().length).toBeGreaterThan(3);
        }

        expect(lesson.speakingActivity.title.trim().length).toBeGreaterThan(3);
        expect(lesson.speakingActivity.targetPhrase.trim().length).toBeGreaterThan(6);
        expect(lesson.speakingActivity.sampleResponse.trim().length).toBeGreaterThan(10);
        expect(lesson.speakingActivity.pronunciationTip.trim().length).toBeGreaterThan(8);

        // Listening script & questions
        expect(lesson.listeningActivity.title.trim().length).toBeGreaterThan(3);
        expect(lesson.listeningActivity.speakerContext.trim().length).toBeGreaterThan(5);
        expect(lesson.listeningActivity.scriptLines.length).toBeGreaterThanOrEqual(2);
        expect(lesson.listeningActivity.questions.length).toBeGreaterThanOrEqual(3);
        for (const lq of lesson.listeningActivity.questions) {
          expect(lq.options.length).toBeGreaterThanOrEqual(3);
          expect(lq.correctIndex).toBeGreaterThanOrEqual(0);
          expect(lq.correctIndex).toBeLessThan(lq.options.length);
          expect(lq.explanation.trim().length).toBeGreaterThan(10);
        }

        // Reading passage & questions
        expect(lesson.readingPassage.title.trim().length).toBeGreaterThan(3);
        expect(lesson.readingPassage.textType.trim().length).toBeGreaterThan(2);
        expect(lesson.readingPassage.paragraphs.length).toBeGreaterThanOrEqual(2);
        expect(lesson.readingQuestions.length).toBeGreaterThanOrEqual(3);
        for (const rq of lesson.readingQuestions) {
          expect(rq.options.length).toBeGreaterThanOrEqual(3);
          expect(rq.correctIndex).toBeGreaterThanOrEqual(0);
          expect(rq.correctIndex).toBeLessThan(rq.options.length);
          expect(rq.explanation.trim().length).toBeGreaterThan(10);
        }

        // Writing activity
        expect(VALID_WRITING_TYPES.has(lesson.writingActivity.activityType)).toBe(true);
        expect(lesson.writingActivity.instruction.trim().length).toBeGreaterThan(15);
        expect(lesson.writingActivity.starterTemplate.trim().length).toBeGreaterThan(5);
        expect(lesson.writingActivity.checklist.length).toBeGreaterThanOrEqual(2);
        expect(lesson.writingActivity.sampleResponse.trim().length).toBeGreaterThan(20);

        // Guided practice & interactive exercises
        expect(lesson.guidedPractice.length).toBeGreaterThanOrEqual(2);
        for (const gp of lesson.guidedPractice) {
          expect(gp.id).toBeTruthy();
          expect(gp.instruction.trim().length).toBeGreaterThan(4);
          expect(gp.prompt.trim().length).toBeGreaterThan(4);
          expect(gp.modelAnswer.trim().length).toBeGreaterThan(4);
        }

        expect(lesson.interactiveExercises.length).toBeGreaterThanOrEqual(5);
        for (const ex of lesson.interactiveExercises) {
          expect(ex.id).toBeTruthy();
          expect(seenExerciseIds.has(ex.id)).toBe(false);
          seenExerciseIds.add(ex.id);
          expect(VALID_INTERACTIVE_TYPES.has(ex.type)).toBe(true);
          expect(ex.prompt.trim().length).toBeGreaterThan(5);
          expect(ex.hint.trim().length).toBeGreaterThan(5);
          expect(ex.explanation.trim().length).toBeGreaterThan(8);

          if (ex.type === 'matching') {
            expect(ex.matchingPairs?.length).toBeGreaterThanOrEqual(3);
            for (const pair of ex.matchingPairs!) {
              expect(pair.left.trim().length).toBeGreaterThan(0);
              expect(pair.right.trim().length).toBeGreaterThan(0);
            }
          } else {
            expect(ex.correctAnswer?.trim().length).toBeGreaterThan(0);
            if (ex.type === 'multiple_choice' || ex.type === 'identify_form') {
              expect(ex.options?.length).toBeGreaterThanOrEqual(3);
              expect(ex.options).toContain(ex.correctAnswer);
            }
            if (ex.type === 'reorder_words') {
              const tokens = ex.correctAnswer!.trim().split(/\s+/).filter(Boolean);
              expect(tokens.length).toBeGreaterThanOrEqual(3);
            }
          }
        }

        // Daily quiz (5 distinct MCQs per level variant)
        expect(lesson.dailyQuiz).toHaveLength(5);
        for (const q of lesson.dailyQuiz) {
          expect(q.id).toBeTruthy();
          expect(seenQuizIds.has(q.id)).toBe(false);
          seenQuizIds.add(q.id);
          expect(q.options.length).toBeGreaterThanOrEqual(3);
          expect(q.correctIndex).toBeGreaterThanOrEqual(0);
          expect(q.correctIndex).toBeLessThan(q.options.length);
          expect(q.explanation.trim().length).toBeGreaterThan(10);
        }

        // Common mistakes, revision, daily challenge, completion criteria
        expect(lesson.commonMistakes.length).toBeGreaterThanOrEqual(2);
        expect(lesson.revisionSummary.trim().length).toBeGreaterThan(20);
        expect(lesson.dailyChallenge.title.trim().length).toBeGreaterThan(3);
        expect(lesson.dailyChallenge.task.trim().length).toBeGreaterThan(15);
        expect(lesson.dailyChallenge.successTip.trim().length).toBeGreaterThan(10);
        expect(lesson.completionCriteria.length).toBeGreaterThanOrEqual(3);

        // Strict General English scope check (no IELTS / PTE exam content inside 30-day course)
        const serializedLesson = JSON.stringify(lesson);
        expect(examLeakRegex.test(serializedLesson)).toBe(false);
      }

      // Meaningful differentiation across Beginner / Intermediate / Advanced on each day
      expect(levelIntros.size).toBe(3);
      expect(levelMeanings.size).toBe(3);
      expect(levelPassages.size).toBe(3);
    }

    // 90 variants × 5 quiz questions = 450 distinct quiz questions
    expect(seenQuizIds.size).toBe(450);
  });

  it('verifies Days 01–03 end-to-end interactive validation, word scrambling, structured feedback & real quiz progress math', async () => {
    for (const dayNum of [1, 2, 3]) {
      const day = await loadThirtyDayContent(dayNum);
      expect(day).not.toBeNull();

      for (const lvl of LEVELS) {
        const lesson = day!.levels[lvl];

        // Validate every non-matching interactive exercise validates its own correctAnswer & acceptableAnswers
        for (const ex of lesson.interactiveExercises) {
          if (ex.type === 'matching') continue;

          const primaryCheck = checkInteractiveAnswer(
            ex.correctAnswer || '',
            ex.correctAnswer,
            ex.acceptableAnswers || []
          );
          expect(primaryCheck.isCorrect).toBe(true);

          if (ex.acceptableAnswers?.length) {
            const altCheck = checkInteractiveAnswer(
              ex.acceptableAnswers[0],
              ex.correctAnswer,
              ex.acceptableAnswers
            );
            expect(altCheck.isCorrect).toBe(true);
          }

          if (ex.type === 'reorder_words' && ex.correctAnswer) {
            const chips = buildWordChipsForSentence(ex.correctAnswer, `${lesson.level}_${ex.id}`);
            const expectedTokens = ex.correctAnswer.trim().split(/\s+/).filter(Boolean);
            expect(chips).toHaveLength(expectedTokens.length);
            expect([...chips].sort()).toEqual([...expectedTokens].sort());
          }

          const feedback = buildStructuredFeedback({
            exercise: {
              ...ex,
              type:
                ex.type === 'dialogue_completion' || ex.type === 'short_writing'
                  ? 'multiple_choice'
                  : ex.type,
            },
            isCorrect: false,
            level: lvl,
            topicTitle: lesson.title,
            lessonExamples: lesson.vocabularyList.map(v => v.example),
          });
          expect(feedback.statusLabel).toBe('Needs Correction');
          expect(feedback.hint.length).toBeGreaterThan(0);
          expect(feedback.ruleExplanation.length).toBeGreaterThan(0);
          expect(feedback.correctAnswer).toBe(ex.correctAnswer);
        }

        // Verify passing daily quiz recording math without fake auth writes
        const passResult = await recordAcademyQuizAttempt({
          userId: '', // bypasses Firestore write cleanly while exercising score/bestScore/status computation
          courseId: ACADEMY_COURSE_IDS.program30Day,
          lessonId: day!.dayId,
          topicTitle: `Day ${day!.dayNumber}: ${lesson.title}`,
          quizScope: 'topic',
          difficulty: lvl,
          skillArea: 'program_30_day',
          totalQuestions: lesson.dailyQuiz.length,
          correctCount: 4,
          questionIds: lesson.dailyQuiz.map(q => q.id),
          missedQuestionIds: [lesson.dailyQuiz[4].id],
          missedTopicIds: [day!.dayId],
        });
        expect(passResult).toEqual({
          score: 80,
          bestScore: 80,
          attemptsCount: 1,
          status: 'completed',
        });

        // Verify lower score retry preserves higher bestScore & completed status
        const retryResult = await recordAcademyQuizAttempt({
          userId: '',
          courseId: ACADEMY_COURSE_IDS.program30Day,
          lessonId: day!.dayId,
          topicTitle: `Day ${day!.dayNumber}: ${lesson.title}`,
          quizScope: 'topic',
          difficulty: lvl,
          skillArea: 'program_30_day',
          totalQuestions: lesson.dailyQuiz.length,
          correctCount: 3,
          questionIds: lesson.dailyQuiz.map(q => q.id),
          missedQuestionIds: [lesson.dailyQuiz[0].id, lesson.dailyQuiz[1].id],
          missedTopicIds: [day!.dayId],
          existingProgress: {
            bestScore: 80,
            attemptsCount: 1,
            status: 'completed',
          },
        });
        expect(retryResult).toEqual({
          score: 60,
          bestScore: 80,
          attemptsCount: 2,
          status: 'completed',
        });
      }
    }

    // Verify Academy summary computes 3/30 = 10% when Days 01-03 are marked completed
    const summary = computeAcademyProgressSummary({
      [buildAcademyProgressDocId(ACADEMY_COURSE_IDS.program30Day, 'day_01')]: {
        courseId: ACADEMY_COURSE_IDS.program30Day,
        lessonId: 'day_01',
        status: 'completed',
        score: 80,
        lastAccessedAt: '2026-11-28T01:00:00.000Z',
      },
      [buildAcademyProgressDocId(ACADEMY_COURSE_IDS.program30Day, 'day_02')]: {
        courseId: ACADEMY_COURSE_IDS.program30Day,
        lessonId: 'day_02',
        status: 'completed',
        score: 100,
        lastAccessedAt: '2026-11-28T02:00:00.000Z',
      },
      [buildAcademyProgressDocId(ACADEMY_COURSE_IDS.program30Day, 'day_03')]: {
        courseId: ACADEMY_COURSE_IDS.program30Day,
        lessonId: 'day_03',
        status: 'completed',
        score: 80,
        lastAccessedAt: '2026-11-28T03:00:00.000Z',
      },
    });
    expect(summary.thirtyDayCompleted).toBe(3);
    expect(summary.thirtyDayTotal).toBe(30);
    expect(summary.thirtyDayPercent).toBe(10);
    expect(summary.lastAccessedItem?.lessonId).toBe('day_03');
    expect(summary.lastAccessedItem?.destination).toBe('program_30_day');
  });
});
