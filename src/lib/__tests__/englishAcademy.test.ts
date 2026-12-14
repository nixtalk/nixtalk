import { describe, expect, it } from 'vitest';
import {
  ACADEMY_CEFR_DISCLAIMER,
  ACADEMY_COURSE_IDS,
  ACADEMY_COURSE_LEVELS,
  ACADEMY_DESTINATIONS,
  ACADEMY_SKILL_MODULES,
  ACADEMY_VOCABULARY_CATEGORIES,
  ENGLISH_GRAMMAR_MODULES,
  findGrammarTopicById,
  FUTURE_EXAM_TRACK_HOOKS,
  getAllGrammarTopics,
  mapLearnLevelToAcademyLevel,
  TARGET_LANGUAGE_EXTENSIBILITY_HOOKS,
  THIRTY_DAY_PHASES,
  THIRTY_DAY_PROGRAM_PLAN,
} from '../englishAcademyCurriculum';
import {
  buildAcademyProgressDocId,
  computeAcademyProgressSummary,
  isRealAuthenticatedUser,
  isValidFirestoreId,
} from '../englishAcademyService';

describe('NixTalk English Learning Academy Architecture (Prompt 01)', () => {
  it('defines all 8 primary academy destinations cleanly', () => {
    expect(ACADEMY_DESTINATIONS).toHaveLength(8);
    expect(ACADEMY_DESTINATIONS.map(d => d.id)).toEqual([
      'grammar',
      'vocabulary',
      'speaking',
      'writing',
      'listening',
      'reading',
      'program_30_day',
      'progress',
    ]);
  });

  it('defines 3 learning levels with CEFR references and non-certification disclaimer', () => {
    expect(ACADEMY_COURSE_LEVELS.map(l => l.id)).toEqual([
      'Beginner',
      'Intermediate',
      'Advanced',
    ]);
    expect(ACADEMY_COURSE_LEVELS.map(l => l.cefrReference)).toEqual([
      'A1-A2',
      'B1-B2',
      'C1-C2',
    ]);
    expect(ACADEMY_CEFR_DISCLAIMER.toLowerCase()).toContain('not represent official');
    expect(mapLearnLevelToAcademyLevel('Beginner (A1-A2)')).toBe('Beginner');
    expect(mapLearnLevelToAcademyLevel('Intermediate (B1-B2)')).toBe('Intermediate');
    expect(mapLearnLevelToAcademyLevel('Advanced (C1-C2)')).toBe('Advanced');
  });

  it('includes all 20 English Grammar modules with exact syllabus topic counts and Firestore-safe IDs', () => {
    expect(ENGLISH_GRAMMAR_MODULES).toHaveLength(20);
    const expectedCounts = [
      10, 8, 14, 14, 18, 13, 13, 13, 8, 7, 18, 12, 13, 14, 9, 7, 10, 10, 9, 12,
    ];
    expect(ENGLISH_GRAMMAR_MODULES.map(m => m.topics.length)).toEqual(expectedCounts);

    const allTopics = getAllGrammarTopics();
    expect(allTopics).toHaveLength(232);

    const seenIds = new Set<string>();
    for (const topic of allTopics) {
      expect(seenIds.has(topic.id)).toBe(false);
      seenIds.add(topic.id);
      const docId = buildAcademyProgressDocId(ACADEMY_COURSE_IDS.grammar, topic.id);
      expect(isValidFirestoreId(docId)).toBe(true);
    }
  });

  it('configures Module 02 (Parts of Speech) and Module 12 (12 Tenses) with full structural capabilities', () => {
    const mod2 = ENGLISH_GRAMMAR_MODULES.find(m => m.moduleNumber === 2);
    expect(mod2?.topics).toHaveLength(8);
    for (const t of mod2!.topics) {
      expect(t.partsOfSpeechSupport).toEqual({
        definition: true,
        simpleExplanation: true,
        preferredLanguageExplanation: true,
        typesAndClassifications: true,
        examples: true,
        completeSentenceExamples: true,
        commonMistakes: true,
        practicalUsage: true,
        revisionExercises: true,
        quizIntegration: true,
      });
    }

    const noun = findGrammarTopicById('en_gram_m02_t01');
    expect(noun?.topic.workedSchema?.learningObjectives.length).toBeGreaterThan(0);
    expect(noun?.topic.workedSchema?.preferredLanguageExplanationSupport.preservesOriginalEnglish).toBe(true);

    const mod12 = ENGLISH_GRAMMAR_MODULES.find(m => m.moduleNumber === 12);
    expect(mod12?.topics).toHaveLength(12);
    for (const t of mod12!.topics) {
      expect(t.tenseSupport).toEqual({
        definition: true,
        usageSituations: true,
        sentenceFormula: true,
        affirmativeStructure: true,
        negativeStructure: true,
        interrogativeStructure: true,
        whQuestionStructure: true,
        clearExamples: true,
        preferredLanguageTranslation: true,
        timeExpressions: true,
        commonLearnerMistakes: true,
        tenseComparison: true,
        exercises: true,
      });
    }

    const presentSimple = findGrammarTopicById('en_gram_m12_t01');
    expect(presentSimple?.topic.workedSchema?.tenseFormula?.affirmative).toBeTruthy();
    expect(presentSimple?.topic.workedSchema?.tenseFormula?.negative).toBeTruthy();
    expect(presentSimple?.topic.workedSchema?.tenseFormula?.interrogative).toBeTruthy();
    expect(presentSimple?.topic.workedSchema?.tenseFormula?.whQuestion).toBeTruthy();
  });

  it('defines Vocabulary Builder (13 categories) and Speaking/Writing/Listening/Reading curricula accurately', () => {
    expect(ACADEMY_VOCABULARY_CATEGORIES).toHaveLength(13);
    expect(ACADEMY_SKILL_MODULES.speaking.topics).toHaveLength(13);
    expect(ACADEMY_SKILL_MODULES.writing.topics).toHaveLength(12);
    expect(ACADEMY_SKILL_MODULES.listening.topics).toHaveLength(8);
    expect(ACADEMY_SKILL_MODULES.reading.topics).toHaveLength(9);

    for (const skillMod of Object.values(ACADEMY_SKILL_MODULES)) {
      for (const topic of skillMod.topics) {
        const docId = buildAcademyProgressDocId(skillMod.courseId, topic.id);
        expect(isValidFirestoreId(docId)).toBe(true);
      }
    }
  });

  it('keeps all 30 days of the 30-Day English Programme completely unlocked and open', () => {
    expect(THIRTY_DAY_PHASES).toHaveLength(5);
    expect(THIRTY_DAY_PROGRAM_PLAN).toHaveLength(30);
    for (let i = 0; i < 30; i++) {
      const day = THIRTY_DAY_PROGRAM_PLAN[i];
      expect(day.dayNumber).toBe(i + 1);
      expect(day.unlockMode).toBe('open');
      expect(day.isLocked).toBe(false);
      expect(isValidFirestoreId(buildAcademyProgressDocId(ACADEMY_COURSE_IDS.program30Day, day.id))).toBe(true);
    }
  });

  it('computes honest zero progress when empty and accurate counts from real progress records', () => {
    const emptySummary = computeAcademyProgressSummary({});
    expect(emptySummary.grammarCompleted).toBe(0);
    expect(emptySummary.grammarPercent).toBe(0);
    expect(emptySummary.thirtyDayCompleted).toBe(0);
    expect(emptySummary.totalAcademyCompleted).toBe(0);
    expect(emptySummary.lastAccessedItem).toBeNull();

    const populated = computeAcademyProgressSummary({
      academy_en_grammar_en_gram_m02_t01: {
        courseId: ACADEMY_COURSE_IDS.grammar,
        lessonId: 'en_gram_m02_t01',
        status: 'completed',
        lastAccessedAt: '2026-11-27T05:00:00.000Z',
      },
      academy_en_30day_day_05: {
        courseId: ACADEMY_COURSE_IDS.program30Day,
        lessonId: 'day_05',
        status: 'completed',
        lastAccessedAt: '2026-11-27T06:00:00.000Z',
      },
      academy_en_writing_en_writing_t01: {
        courseId: ACADEMY_COURSE_IDS.writing,
        lessonId: 'en_writing_t01',
        status: 'in_progress',
        lastAccessedAt: '2026-11-27T07:00:00.000Z',
      },
    });

    expect(populated.grammarCompleted).toBe(1);
    expect(populated.thirtyDayCompleted).toBe(1);
    expect(populated.writingCompleted).toBe(0);
    expect(populated.totalAcademyCompleted).toBe(2);
    expect(populated.lastAccessedItem?.lessonId).toBe('en_writing_t01');
    expect(populated.lastAccessedItem?.destination).toBe('writing');
    expect(populated.lastAccessedItem?.programmeLabel).toBe('Writing Skills');
    expect(populated.lastAccessedItem?.status).toBe('in_progress');
    expect(populated.lastAccessedItem?.estimatedMinutes).toBeGreaterThan(0);
    expect(populated.lastAccessedItem?.level).toBeDefined();
    expect(populated.lastAccessedItem?.cefrReference).toBeDefined();
    expect(populated.lastAccessedItem?.moduleProgressTotal).toBeGreaterThan(0);
  });

  it('enforces safe user IDs and explicitly marks future IELTS/PTE tracks as planned', () => {
    expect(isRealAuthenticatedUser('')).toBe(false);
    expect(isRealAuthenticatedUser('user_current')).toBe(false);
    expect(isRealAuthenticatedUser('uid_alice_123')).toBe(true);

    expect(FUTURE_EXAM_TRACK_HOOKS.map(h => h.id)).toEqual([
      'ielts_academic',
      'ielts_general',
      'pte_academic',
    ]);
    for (const hook of FUTURE_EXAM_TRACK_HOOKS) {
      expect(hook.status).toBe('planned_future_phase');
    }
    expect(TARGET_LANGUAGE_EXTENSIBILITY_HOOKS[0].languageCode).toBe('en');
    expect(TARGET_LANGUAGE_EXTENSIBILITY_HOOKS[0].status).toBe('active_primary');
  });
});

describe('NixTalk English Grammar Lesson Content — Modules 01–05 (Prompt 02)', () => {
  it('provides complete, wired 18-section lessons for all 64 topics in Modules 01–05', () => {
    const modules1To5 = ENGLISH_GRAMMAR_MODULES.filter(
      m => m.moduleNumber >= 1 && m.moduleNumber <= 5
    );
    expect(modules1To5).toHaveLength(5);

    const topics1To5 = modules1To5.flatMap(m => m.topics);
    expect(topics1To5).toHaveLength(64);

    for (const topic of topics1To5) {
      expect(topic.contentStatus).toBe('complete');
      const lesson = topic.workedSchema;
      expect(lesson).toBeDefined();
      expect(lesson!.id).toBe(topic.id);
      expect(lesson!.title).toBe(topic.title);

      expect(lesson!.learningObjectives.length).toBeGreaterThanOrEqual(2);
      expect(lesson!.introduction.trim().length).toBeGreaterThan(20);
      expect(lesson!.definition.trim().length).toBeGreaterThan(15);
      expect(lesson!.detailedEnglishExplanation.trim().length).toBeGreaterThan(40);
      expect(lesson!.summary.trim().length).toBeGreaterThan(20);

      expect(lesson!.preferredLanguageExplanationSupport.translationMode).toBe(
        'dynamic_inline_toggle'
      );
      expect(lesson!.preferredLanguageExplanationSupport.preservesOriginalEnglish).toBe(true);

      // Rules & level-progressive adaptations
      expect(lesson!.rulesAndStructures?.length).toBeGreaterThanOrEqual(1);
      expect(lesson!.levelAdaptations).toBeDefined();
      for (const lvl of ['Beginner', 'Intermediate', 'Advanced'] as const) {
        const adapt = lesson!.levelAdaptations![lvl];
        expect(adapt.focus.trim().length).toBeGreaterThan(5);
        expect(adapt.explanation.trim().length).toBeGreaterThan(15);
        expect(adapt.keyRules.length).toBeGreaterThanOrEqual(1);
        expect(adapt.examples.length).toBeGreaterThanOrEqual(1);
      }

      expect(lesson!.examples.length).toBeGreaterThanOrEqual(3);
      expect(lesson!.exampleSentences.length).toBeGreaterThanOrEqual(3);
      for (const exSent of lesson!.exampleSentences) {
        expect(exSent.english.trim().length).toBeGreaterThan(5);
      }

      expect(lesson!.realLifeUsage.length).toBeGreaterThanOrEqual(1);
      expect(lesson!.comparisonWithRelatedConcepts.length).toBeGreaterThanOrEqual(1);
      expect(lesson!.commonMistakes.length).toBeGreaterThanOrEqual(1);
      expect(lesson!.guidedPractice.length).toBeGreaterThanOrEqual(1);

      // Interactive exercises & answers
      expect(lesson!.interactiveExercises.length).toBeGreaterThanOrEqual(3);
      for (const ex of lesson!.interactiveExercises) {
        expect(ex.id).toBeTruthy();
        expect(ex.prompt.trim().length).toBeGreaterThan(5);
        expect(ex.correctAnswer?.trim().length).toBeGreaterThan(0);
        if (ex.type === 'multiple_choice' || ex.type === 'identify_form') {
          expect(ex.options?.length).toBeGreaterThanOrEqual(2);
        }
      }

      // Multi-question knowledge check quiz
      expect(lesson!.quiz.length).toBeGreaterThanOrEqual(2);
      for (const q of lesson!.quiz) {
        expect(q.options.length).toBeGreaterThanOrEqual(3);
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(q.options.length);
        expect(q.explanation.trim().length).toBeGreaterThan(10);
      }
    }
  });

  it('populates Parts of Speech classifications and multi-function examples across all 8 Module 02 topics', () => {
    const mod2 = ENGLISH_GRAMMAR_MODULES.find(m => m.moduleNumber === 2)!;
    for (const topic of mod2.topics) {
      expect(topic.workedSchema?.partsOfSpeechClassifications?.length).toBeGreaterThanOrEqual(2);
      expect(topic.workedSchema?.sameWordMultiFunctionExamples?.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('upgrades Module 12 Present Simple and all 12 English Tenses to complete status with full tenseFormula', () => {
    const mod12 = ENGLISH_GRAMMAR_MODULES.find(m => m.moduleNumber === 12)!;
    expect(mod12.topics).toHaveLength(12);
    for (const topic of mod12.topics) {
      expect(topic.contentStatus).toBe('complete');
      expect(topic.workedSchema?.tenseFormula?.affirmative).toBeTruthy();
      expect(topic.workedSchema?.tenseFormula?.negative).toBeTruthy();
      expect(topic.workedSchema?.tenseFormula?.interrogative).toBeTruthy();
      expect(topic.workedSchema?.tenseFormula?.whQuestion).toBeTruthy();
      expect(topic.workedSchema?.tenseFormula?.timeExpressions.length).toBeGreaterThanOrEqual(3);
    }
  });
});

describe('NixTalk English Grammar Lesson Content — Modules 06–20 & Full 232-Topic Suite (Prompt 02B)', () => {
  it('completes all 168 remaining topics in Modules 06–20 and reaches 232/232 complete lessons', () => {
    const modules6To20 = ENGLISH_GRAMMAR_MODULES.filter(
      m => m.moduleNumber >= 6 && m.moduleNumber <= 20
    );
    expect(modules6To20).toHaveLength(15);

    const topics6To20 = modules6To20.flatMap(m => m.topics);
    expect(topics6To20).toHaveLength(168);

    const allTopics = getAllGrammarTopics();
    expect(allTopics).toHaveLength(232);

    const seenIds = new Set<string>();
    for (const topic of allTopics) {
      expect(seenIds.has(topic.id)).toBe(false);
      seenIds.add(topic.id);

      expect(topic.contentStatus).toBe('complete');
      const lesson = topic.workedSchema;
      expect(lesson).toBeDefined();
      expect(lesson!.id).toBe(topic.id);
      expect(lesson!.title).toBe(topic.title);

      expect(lesson!.learningObjectives.length).toBeGreaterThanOrEqual(2);
      expect(lesson!.introduction.trim().length).toBeGreaterThan(20);
      expect(lesson!.definition.trim().length).toBeGreaterThan(15);
      expect(lesson!.detailedEnglishExplanation.trim().length).toBeGreaterThan(40);
      expect(lesson!.summary.trim().length).toBeGreaterThan(20);

      expect(lesson!.preferredLanguageExplanationSupport.translationMode).toBe(
        'dynamic_inline_toggle'
      );
      expect(lesson!.preferredLanguageExplanationSupport.preservesOriginalEnglish).toBe(true);

      expect(lesson!.rulesAndStructures?.length).toBeGreaterThanOrEqual(1);
      expect(lesson!.levelAdaptations).toBeDefined();
      const begExp = lesson!.levelAdaptations!.Beginner.explanation.trim();
      const intExp = lesson!.levelAdaptations!.Intermediate.explanation.trim();
      const advExp = lesson!.levelAdaptations!.Advanced.explanation.trim();
      expect(begExp).not.toBe(intExp);
      expect(intExp).not.toBe(advExp);

      for (const lvl of ['Beginner', 'Intermediate', 'Advanced'] as const) {
        const adapt = lesson!.levelAdaptations![lvl];
        expect(adapt.focus.trim().length).toBeGreaterThan(5);
        expect(adapt.explanation.trim().length).toBeGreaterThan(15);
        expect(adapt.keyRules.length).toBeGreaterThanOrEqual(1);
        expect(adapt.examples.length).toBeGreaterThanOrEqual(1);
      }

      expect(lesson!.examples.length).toBeGreaterThanOrEqual(3);
      expect(lesson!.exampleSentences.length).toBeGreaterThanOrEqual(3);
      for (const exSent of lesson!.exampleSentences) {
        expect(exSent.english.trim().length).toBeGreaterThan(5);
      }

      expect(lesson!.realLifeUsage.length).toBeGreaterThanOrEqual(1);
      expect(lesson!.comparisonWithRelatedConcepts.length).toBeGreaterThanOrEqual(1);
      expect(lesson!.commonMistakes.length).toBeGreaterThanOrEqual(1);
      for (const cm of lesson!.commonMistakes) {
        expect(cm.incorrect.trim().length).toBeGreaterThan(2);
        expect(cm.correct.trim().length).toBeGreaterThan(2);
        expect(cm.why.trim().length).toBeGreaterThan(5);
      }
      expect(lesson!.guidedPractice.length).toBeGreaterThanOrEqual(1);
      for (const gp of lesson!.guidedPractice) {
        expect(gp.id).toBeTruthy();
        expect(gp.instruction.trim().length).toBeGreaterThan(3);
        expect(gp.prompt.trim().length).toBeGreaterThan(3);
        expect(gp.modelAnswer.trim().length).toBeGreaterThan(2);
      }

      const validExerciseTypes = new Set([
        'multiple_choice',
        'fill_in_blank',
        'sentence_correction',
        'identify_form',
        'reorder_words',
        'speaking_prompt',
        'writing_prompt',
      ]);
      expect(lesson!.interactiveExercises.length).toBeGreaterThanOrEqual(3);
      for (const ex of lesson!.interactiveExercises) {
        expect(ex.id).toBeTruthy();
        expect(validExerciseTypes.has(ex.type)).toBe(true);
        expect(ex.prompt.trim().length).toBeGreaterThan(5);
        expect(ex.correctAnswer?.trim().length).toBeGreaterThan(0);
        if (ex.type === 'multiple_choice' || ex.type === 'identify_form') {
          expect(ex.options?.length).toBeGreaterThanOrEqual(2);
          expect(ex.options).toContain(ex.correctAnswer);
        }
      }

      expect(lesson!.quiz.length).toBeGreaterThanOrEqual(2);
      for (const q of lesson!.quiz) {
        expect(q.options.length).toBeGreaterThanOrEqual(2);
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(q.options.length);
        expect(q.explanation.trim().length).toBeGreaterThan(10);
      }
    }
  });
});

