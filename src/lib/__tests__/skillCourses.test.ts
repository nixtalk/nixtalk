import { describe, expect, it } from 'vitest';
import {
  ACADEMY_SKILL_MODULES,
  ACADEMY_VOCABULARY_CATEGORIES,
  findGrammarTopicById,
} from '../englishAcademyCurriculum';
import {
  ALL_SKILL_LESSONS,
  VOCABULARY_BUILDER_CATEGORIES,
  VOCABULARY_BUILDER_ENTRIES,
  getSkillLessonContent,
  getVocabularyEntriesForCategory,
} from '../skillCourses';

describe('Standalone English Skill Courses & Expanded Vocabulary Builder', () => {
  it('covers all 42 standalone skill topics across Speaking (13), Writing (12), Listening (8), and Reading (9)', () => {
    const speakingTopics = ACADEMY_SKILL_MODULES.speaking.topics;
    const writingTopics = ACADEMY_SKILL_MODULES.writing.topics;
    const listeningTopics = ACADEMY_SKILL_MODULES.listening.topics;
    const readingTopics = ACADEMY_SKILL_MODULES.reading.topics;

    expect(speakingTopics).toHaveLength(13);
    expect(writingTopics).toHaveLength(12);
    expect(listeningTopics).toHaveLength(8);
    expect(readingTopics).toHaveLength(9);

    const allCurriculumTopics = [
      ...speakingTopics,
      ...writingTopics,
      ...listeningTopics,
      ...readingTopics,
    ];
    expect(allCurriculumTopics).toHaveLength(42);
    expect(Object.keys(ALL_SKILL_LESSONS)).toHaveLength(42);

    for (const topic of allCurriculumTopics) {
      expect(topic.contentStatus).toBe('complete');
      const lesson = getSkillLessonContent(topic.id);
      expect(lesson).toBeDefined();
      expect(lesson!.topicId).toBe(topic.id);
      expect(lesson!.skillArea).toBe(topic.skillArea);
      expect(lesson!.objectives.length).toBeGreaterThanOrEqual(2);
      expect(lesson!.keyVocabulary.length).toBeGreaterThanOrEqual(2);
      expect(lesson!.interactiveExercises.length).toBeGreaterThanOrEqual(2);
      expect(lesson!.quiz.length).toBeGreaterThanOrEqual(2);

      for (const relId of lesson!.relatedGrammarTopicIds) {
        expect(findGrammarTopicById(relId)).not.toBeNull();
      }

      for (const lvl of ['Beginner', 'Intermediate', 'Advanced'] as const) {
        const variant = lesson!.levelVariants[lvl];
        expect(variant).toBeDefined();
        expect(variant.explanation.trim().length).toBeGreaterThan(30);
        expect(variant.keyStrategies.length).toBeGreaterThanOrEqual(2);
        expect(variant.usefulExpressions.length).toBeGreaterThanOrEqual(1);
        expect(variant.guidedPractice.length).toBeGreaterThanOrEqual(1);
        expect(variant.commonMistakes.length).toBeGreaterThanOrEqual(1);

        if (topic.skillArea === 'listening') {
          expect(variant.audioScript?.scriptLines.length).toBeGreaterThanOrEqual(1);
          expect(variant.audioScript?.scriptLines[0]?.text.trim().length).toBeGreaterThan(40);
        }
        if (topic.skillArea === 'reading') {
          expect(variant.readingPassage?.paragraphs.length).toBeGreaterThanOrEqual(1);
          expect(variant.readingPassage?.paragraphs[0]?.trim().length).toBeGreaterThan(40);
        }
        if (topic.skillArea === 'writing') {
          expect(variant.writingTask?.modelAnswer.trim().length).toBeGreaterThan(40);
        }
        if (topic.skillArea === 'speaking') {
          expect(variant.speakingChallenge?.targetPhrase.trim().length).toBeGreaterThan(8);
        }
      }
    }
  });

  it('provides all 20 Vocabulary Builder categories with 100 complete entries while preserving legacy 13 categories', () => {
    expect(ACADEMY_VOCABULARY_CATEGORIES).toHaveLength(13);
    expect(VOCABULARY_BUILDER_CATEGORIES).toHaveLength(20);
    expect(VOCABULARY_BUILDER_ENTRIES).toHaveLength(100);

    const expectedIds = [
      'cat_daily_life', 'cat_family', 'cat_food', 'cat_shopping', 'cat_travel',
      'cat_education', 'cat_work_business', 'cat_technology', 'cat_health_wellbeing',
      'cat_feelings_emotions', 'cat_relationships', 'cat_environment', 'cat_society_culture',
      'cat_common_verbs', 'cat_adjectives', 'cat_adverbs', 'cat_phrasal_verbs',
      'cat_idioms', 'cat_collocations', 'cat_advanced_vocab',
    ];
    for (const id of expectedIds) {
      expect(VOCABULARY_BUILDER_CATEGORIES.some(c => c.id === id)).toBe(true);
    }

    const seenWords = new Set<string>();
    for (const cat of VOCABULARY_BUILDER_CATEGORIES) {
      const catEntries = getVocabularyEntriesForCategory(cat.id);
      expect(catEntries.length).toBeGreaterThanOrEqual(5);

      for (const entry of catEntries) {
        expect(entry.simpleDefinition.trim().length).toBeGreaterThan(8);
        expect(entry.pronunciationGuide.trim().length).toBeGreaterThan(2);
        expect(entry.exampleSentences.length).toBeGreaterThanOrEqual(2);
        expect(entry.commonCollocations.length).toBeGreaterThanOrEqual(2);
        expect(entry.commonMistakeNote.trim().length).toBeGreaterThan(8);

        const normWord = entry.word.trim().toLowerCase();
        expect(seenWords.has(normWord)).toBe(false);
        seenWords.add(normWord);
      }
    }
  });
});
