import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import {
  buildPersonalizedVocabularyPlan,
  buildUnifiedEnglishVocabularyCatalog,
  buildWordSpeakingPrompt,
  computeVocabularyBuilderMetrics,
  evaluateLocalSentenceUsage,
  getAvailableAlphabetLetters,
  searchUnifiedVocabularyCatalog,
} from '../vocabularyBuilderEngine';
import {
  calculateNextReviewSchedule,
  doesVocabItemMatchTargetLanguage,
  filterLegacyCompatibleVocabulary,
  type UserVocabularyItem,
} from '../learningService';
import {
  buildFallbackCatalogEntryFromSavedItem,
  VocabularyBuilderView,
} from '../../components/learning/VocabularyBuilderView';
import { EnglishAcademyHub } from '../../components/learning/EnglishAcademyHub';
import { buildUnifiedLearningDashboard } from '../learningUtils';
import { computeAdaptiveLearningSnapshot } from '../adaptiveLearningEngine';

function makeVocabItem(overrides: Partial<UserVocabularyItem>): UserVocabularyItem {
  return {
    id: 'vocab_1',
    userId: 'uid_123',
    wordOrPhrase: 'clarify',
    meaning: 'Make an idea or situation clearer by explaining it.',
    targetLanguageCode: 'en',
    nativeLanguageCode: 'ur',
    source: 'manual',
    status: 'learning',
    reviewCount: 0,
    correctCount: 0,
    incorrectCount: 0,
    intervalDays: 1,
    easeFactor: 2.5,
    createdAt: new Date('2026-12-01T10:00:00.000Z'),
    ...overrides,
  };
}

describe('Vocabulary Builder Engine & Catalog Integrity', () => {
  it('merges NixTalk vocabulary sources cleanly without non-English entries or duplicates', () => {
    const catalog = buildUnifiedEnglishVocabularyCatalog([]);
    expect(catalog.length).toBeGreaterThanOrEqual(100);

    const normalizedSet = new Set(catalog.map(item => item.normalizedWord));
    expect(normalizedSet.size).toBe(catalog.length);
    expect(
      catalog.every(item => item.word.trim().length > 0 && item.simpleDefinition.trim().length > 0)
    ).toBe(true);
  });

  it('ranks exact and prefix search matches accurately and never fabricates results for unknown words', () => {
    const catalog = buildUnifiedEnglishVocabularyCatalog([]);
    const sampleWord = catalog[0].word;
    const exact = searchUnifiedVocabularyCatalog(catalog, { query: sampleWord });
    expect(exact.length).toBeGreaterThan(0);
    expect(exact[0].normalizedWord).toBe(catalog[0].normalizedWord);

    const missing = searchUnifiedVocabularyCatalog(catalog, {
      query: 'xyzqwertynonexistentword',
    });
    expect(missing).toEqual([]);

    const letters = getAvailableAlphabetLetters(catalog);
    expect(letters.length).toBeGreaterThan(10);
    const eWords = searchUnifiedVocabularyCatalog(catalog, { letter: 'E' });
    expect(eWords.every(w => w.word.toUpperCase().startsWith('E'))).toBe(true);
  });

  it('builds an adaptive session excluding already mastered words and aligning to learner goals and session size', () => {
    const catalog = buildUnifiedEnglishVocabularyCatalog([]);
    const firstWord = catalog[0].word;
    const masteredItem = makeVocabItem({
      wordOrPhrase: firstWord,
      status: 'mastered',
      reviewCount: 3,
      correctCount: 3,
    });

    const planShort = buildPersonalizedVocabularyPlan({
      catalog,
      academyLevel: 'Intermediate',
      savedVocabulary: [masteredItem],
      coachMemory: { learnGoals: ['Work', 'Speaking confidence'] },
      sessionSizePreset: 'short',
    });

    expect(planShort.entries).toHaveLength(4);
    expect(planShort.entries.some(w => w.normalizedWord === catalog[0].normalizedWord)).toBe(false);
    expect(planShort.matchedGoalLabel).toContain('Work');

    const planExtended = buildPersonalizedVocabularyPlan({
      catalog,
      academyLevel: 'Beginner',
      savedVocabulary: [],
      sessionSizePreset: 'extended',
    });
    expect(planExtended.entries).toHaveLength(10);
  });

  it('computes honest Vocabulary Builder metrics without counting viewed words as mastered', () => {
    const emptyMetrics = computeVocabularyBuilderMetrics([]);
    expect(emptyMetrics).toEqual({
      totalSaved: 0,
      practicedCount: 0,
      rememberedCount: 0,
      masteredCount: 0,
      dueForReviewCount: 0,
      needingPracticeCount: 0,
      usedInSpeakingOrSentencesCount: 0,
      reviewAccuracyPercent: null,
    });

    const items: UserVocabularyItem[] = [
      makeVocabItem({ id: 'v1', wordOrPhrase: 'clarify', status: 'learning', reviewCount: 0 }),
      makeVocabItem({
        id: 'v2',
        wordOrPhrase: 'nevertheless',
        status: 'reviewed',
        reviewCount: 2,
        correctCount: 2,
        usedInSentenceCount: 1,
      }),
      makeVocabItem({
        id: 'v3',
        wordOrPhrase: 'articulate',
        status: 'mastered',
        reviewCount: 4,
        correctCount: 4,
        usedInSpeakingCount: 1,
      }),
      makeVocabItem({
        id: 'v4',
        wordOrPhrase: 'reluctant',
        status: 'learning',
        reviewCount: 1,
        incorrectCount: 1,
      }),
    ];

    const metrics = computeVocabularyBuilderMetrics(items);
    expect(metrics.totalSaved).toBe(4);
    expect(metrics.practicedCount).toBe(3);
    expect(metrics.masteredCount).toBe(1);
    expect(metrics.usedInSpeakingOrSentencesCount).toBe(2);
    expect(metrics.needingPracticeCount).toBeGreaterThanOrEqual(1);
    expect(metrics.reviewAccuracyPercent).toBe(86);
  });

  it('validates sentence usage honestly and builds Word-to-Speaking prompts', () => {
    const tooShort = evaluateLocalSentenceUsage('clarify', 'clarify');
    expect(tooShort.isCompleteSentence).toBe(false);

    const missingWord = evaluateLocalSentenceUsage('Please explain your plan again.', 'clarify');
    expect(missingWord.includesTargetWord).toBe(false);

    const valid = evaluateLocalSentenceUsage(
      'Could you clarify the timeline for the project?',
      'clarify'
    );
    expect(valid.isCompleteSentence).toBe(true);
    expect(valid.includesTargetWord).toBe(true);

    const catalog = buildUnifiedEnglishVocabularyCatalog([]);
    const prompt = buildWordSpeakingPrompt(catalog[0]);
    expect(prompt.modelSpeakPhrase.length).toBeGreaterThan(5);
    expect(prompt.speakingPrompt.toLowerCase()).toContain(catalog[0].word.toLowerCase());
  });
});

describe('VocabularyBuilderView & EnglishAcademyHub UI Simplification Contracts', () => {
  it('renders VocabularyBuilderView cleanly with Discover/Learn/Review/Bank/Topics/A-Z navigation and honest empty state', () => {
    const html = renderToStaticMarkup(
      React.createElement(VocabularyBuilderView, {
        userId: 'uid_123',
        academyLevel: 'Intermediate',
        explanationLanguage: 'Urdu',
        explanationLanguageCode: 'ur',
        vocabulary: [],
        onQuickSaveVocabWord: vi.fn(async () => {}),
        onAskAITeacher: vi.fn(),
      })
    );

    expect(html).toContain('Vocabulary Builder');
    expect(html).toContain('Learn New Words');
    expect(html).toContain('Review Words');
    expect(html).toContain('My Word Bank');
    expect(html).toContain('Explore Topics');
    expect(html).toContain('A–Z Browse');
    expect(html).toContain('Words Saved');
    expect(html).toContain('Practiced');
    expect(html).toContain('Used in Speaking');
    expect(html).not.toContain('animate-pulse');
    expect(html).not.toContain('border-l-4');
  });

  it('renders EnglishAcademyHub overview without the duplicate 7-card destination clone grid while preserving all destinations and separate exams', () => {
    const adaptiveSnapshot = computeAdaptiveLearningSnapshot({
      testAttempts: [],
      quizResults: [],
      writingEvaluations: [],
      vocabulary: [],
      courseProgress: {},
      coachMemory: null,
      learnerAnalytics: null,
    });
    const unifiedDashboard = buildUnifiedLearningDashboard({
      sessions: [],
      quizResults: [],
      testAttempts: [],
      writingEvaluations: [],
      vocabulary: [],
      courseProgress: {},
      companionMemory: null,
      learnerAnalytics: null,
      adaptiveSnapshot,
      selectedLevel: 'Beginner (A1–A2)',
    });

    const html = renderToStaticMarkup(
      React.createElement(EnglishAcademyHub, {
        userId: 'uid_123',
        selectedLevel: 'Beginner',
        onChangeLevel: vi.fn(),
        explanationLanguage: 'Urdu',
        explanationLanguageCode: 'ur',
        onChangeExplanationLanguage: vi.fn(async () => {}),
        courseProgress: {},
        onProgressRecordUpdated: vi.fn(),
        vocabulary: [],
        testAttempts: [],
        adaptiveSnapshot,
        unifiedDashboard,
        onQuickSaveVocabWord: vi.fn(async () => {}),
        onOpenCoachWithTopic: vi.fn(),
        onOpenVocabularyTab: vi.fn(),
        onOpenVocabDueReview: vi.fn(),
        onOpenWritingEvaluator: vi.fn(),
        onOpenDrillStudio: vi.fn(),
        onOpenProgressTab: vi.fn(),
        onOpenExamPrep: vi.fn(),
        activeDestination: 'overview',
        onChangeDestination: vi.fn(),
      })
    );

    expect(html).toContain('English Learning Academy');
    expect(html).toContain('Your General English Path');
    expect(html).toContain('Core Curriculum');
    expect(html).toContain('Communication Skills');
    expect(html).toContain('English Grammar');
    expect(html).toContain('Vocabulary Builder');
    expect(html).toContain('30-Day English Programme');
    // Old numbered duplicate card headers should not appear
    expect(html).not.toContain('1. Modules 01–20');
    expect(html).not.toContain('2. Spaced Repetition');
    // Exam pathways remain separate
    expect(html).toContain('IELTS Academic');
    expect(html).toContain('IELTS General Training');
    expect(html).toContain('PTE Academic');
  });

  it('builds a valid fallback detail entry for custom saved words and preserves Add Custom Word inside Academy Vocabulary Builder', () => {
    const customItem = makeVocabItem({
      id: 'custom_123',
      wordOrPhrase: 'serendipity',
      meaning: 'Finding something valuable or pleasant by chance.',
      exampleSentence: 'Meeting my mentor at the workshop was pure serendipity.',
      personalNote: 'Remember stress on third syllable.',
      level: 'Intermediate (B1-B2)',
    });
    const fallback = buildFallbackCatalogEntryFromSavedItem(customItem);
    expect(fallback.word).toBe('serendipity');
    expect(fallback.simpleDefinition).toContain('by chance');
    expect(fallback.exampleSentences).toHaveLength(1);
    expect(fallback.level).toBe('Intermediate');
    expect(fallback.savedItem?.id).toBe('custom_123');

    const adaptiveSnapshot = computeAdaptiveLearningSnapshot({
      testAttempts: [],
      quizResults: [],
      writingEvaluations: [],
      vocabulary: [customItem],
      courseProgress: {},
      coachMemory: null,
      learnerAnalytics: null,
    });
    const unifiedDashboard = buildUnifiedLearningDashboard({
      sessions: [],
      quizResults: [],
      testAttempts: [],
      writingEvaluations: [],
      vocabulary: [customItem],
      courseProgress: {},
      companionMemory: null,
      learnerAnalytics: null,
      adaptiveSnapshot,
      selectedLevel: 'Intermediate (B1–B2)',
    });

    const html = renderToStaticMarkup(
      React.createElement(EnglishAcademyHub, {
        userId: 'uid_123',
        selectedLevel: 'Intermediate',
        onChangeLevel: vi.fn(),
        explanationLanguage: 'Urdu',
        explanationLanguageCode: 'ur',
        nativeLanguageCode: 'ur',
        onChangeExplanationLanguage: vi.fn(async () => {}),
        courseProgress: {},
        onProgressRecordUpdated: vi.fn(),
        vocabulary: [customItem],
        testAttempts: [],
        adaptiveSnapshot,
        unifiedDashboard,
        onQuickSaveVocabWord: vi.fn(async () => true),
        onOpenAddWordModal: vi.fn(),
        onDeleteVocabWord: vi.fn(async () => {}),
        onEditVocabWord: vi.fn(),
        onOpenCoachWithTopic: vi.fn(),
        onOpenVocabularyTab: vi.fn(),
        onOpenVocabDueReview: vi.fn(),
        onOpenWritingEvaluator: vi.fn(),
        onOpenDrillStudio: vi.fn(),
        onOpenProgressTab: vi.fn(),
        onOpenExamPrep: vi.fn(),
        activeDestination: 'vocabulary',
        onChangeDestination: vi.fn(),
      })
    );

    expect(html).toContain('Add Custom Word');
    expect(html).toContain('My Word Bank (1)');
  });
});

describe('Legacy Vocabulary Compatibility & SM-2 Scheduling Integrity', () => {
  it('preserves older saved English vocabulary records regardless of nativeLanguageCode or targetLanguageCode aliases', () => {
    const legacyMissingNative = makeVocabItem({
      id: 'legacy_no_native',
      wordOrPhrase: 'ubiquitous',
      targetLanguageCode: 'en',
      nativeLanguageCode: undefined as any,
    });
    const legacyEnglishName = makeVocabItem({
      id: 'legacy_full_name',
      wordOrPhrase: 'resilient',
      targetLanguageCode: 'English',
      nativeLanguageCode: 'en',
    });
    const legacyRegionCode = makeVocabItem({
      id: 'legacy_region',
      wordOrPhrase: 'articulate',
      targetLanguageCode: 'en-US',
      nativeLanguageCode: 'es',
    });
    const legacyMissingTarget = makeVocabItem({
      id: 'legacy_no_target',
      wordOrPhrase: 'commute',
      targetLanguageCode: '' as any,
      nativeLanguageCode: 'ur',
    });
    const spanishWord = makeVocabItem({
      id: 'es_word',
      wordOrPhrase: 'madrugada',
      meaning: 'Early morning before sunrise.',
      targetLanguageCode: 'es',
      nativeLanguageCode: 'en',
    });

    const all = [
      legacyMissingNative,
      legacyEnglishName,
      legacyRegionCode,
      legacyMissingTarget,
      spanishWord,
    ];

    expect(doesVocabItemMatchTargetLanguage(legacyMissingNative, 'en')).toBe(true);
    expect(doesVocabItemMatchTargetLanguage(legacyEnglishName, 'en')).toBe(true);
    expect(doesVocabItemMatchTargetLanguage(legacyRegionCode, 'en')).toBe(true);
    expect(doesVocabItemMatchTargetLanguage(legacyMissingTarget, 'en')).toBe(true);
    expect(doesVocabItemMatchTargetLanguage(spanishWord, 'en')).toBe(false);

    const englishVisible = filterLegacyCompatibleVocabulary(all, 'en');
    expect(englishVisible.map(v => v.id)).toEqual([
      'legacy_no_native',
      'legacy_full_name',
      'legacy_region',
      'legacy_no_target',
    ]);

    const spanishVisible = filterLegacyCompatibleVocabulary(all, 'Spanish');
    expect(spanishVisible.map(v => v.id)).toEqual(['es_word']);

    // Rendered VocabularyBuilderView keeps all 4 legacy English items visible even when explanation language is Urdu
    const html = renderToStaticMarkup(
      React.createElement(VocabularyBuilderView, {
        userId: 'uid_123',
        academyLevel: 'Intermediate',
        targetLanguage: 'English',
        targetLanguageCode: 'en',
        explanationLanguage: 'Urdu',
        explanationLanguageCode: 'ur',
        nativeLanguageCode: 'ur',
        vocabulary: all,
        onQuickSaveVocabWord: vi.fn(async () => true),
        onAskAITeacher: vi.fn(),
        initialSubtab: 'bank',
      })
    );
    expect(html).toContain('My Word Bank (4)');
    expect(html).toContain('ubiquitous');
    expect(html).toContain('resilient');
    expect(html).toContain('articulate');
    expect(html).toContain('commute');
    expect(html).not.toContain('madrugada');
  });

  it('advances SM-2 reviewCount, intervalDays, and nextReviewDate deterministically across review outcomes', () => {
    const firstPass = calculateNextReviewSchedule(0, 1, 2.5, 2);
    expect(firstPass.newReviewCount).toBe(1);
    expect(firstPass.newIntervalDays).toBe(1);
    expect(firstPass.newStatus).toBe('reviewed');
    expect(firstPass.nextReviewDate.getTime()).toBeGreaterThan(Date.now());

    const secondPass = calculateNextReviewSchedule(
      firstPass.newReviewCount,
      firstPass.newIntervalDays,
      firstPass.newEaseFactor,
      2
    );
    expect(secondPass.newReviewCount).toBe(2);
    expect(secondPass.newIntervalDays).toBe(4);

    const thirdPass = calculateNextReviewSchedule(
      secondPass.newReviewCount,
      secondPass.newIntervalDays,
      secondPass.newEaseFactor,
      2
    );
    expect(thirdPass.newIntervalDays).toBeGreaterThanOrEqual(7);
    expect(thirdPass.newStatus).toBe('mastered');

    const forgotten = calculateNextReviewSchedule(
      thirdPass.newReviewCount,
      thirdPass.newIntervalDays,
      thirdPass.newEaseFactor,
      0
    );
    expect(forgotten.newIntervalDays).toBe(1);
    expect(forgotten.newStatus).toBe('learning');
  });
});

