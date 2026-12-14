import type {
  AcademyCourseLevelId,
  AcademyVocabularyCategory,
  AcademyVocabularyEntrySchema,
} from '../types/englishAcademy';
import { CURATED_COURSES, MASTER_VOCABULARY_CATALOG } from './courseCatalogData';
import {
  VOCABULARY_BUILDER_CATEGORIES,
  VOCABULARY_BUILDER_ENTRIES,
} from './skillCourses';
import {
  CoachMemoryProfile,
  doesVocabItemMatchTargetLanguage,
  UserVocabularyItem,
} from './learningService';
import {
  AdaptiveLearningSnapshot,
  isVocabularyDueForReview,
} from './adaptiveLearningEngine';

export type CefrGranularLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
export type VocabSessionSizePreset = 'short' | 'standard' | 'extended';

export interface UnifiedVocabCatalogEntry {
  id: string;
  word: string;
  normalizedWord: string;
  categoryId: string;
  categoryTitle: string;
  partOfSpeech: string;
  simpleDefinition: string;
  pronunciationGuide: string;
  exampleSentences: string[];
  commonCollocations: string[];
  synonyms: string[];
  antonyms: string[];
  commonMistakeNote: string;
  usageNote?: string;
  dialogue?: Array<{ speaker: string; text: string }>;
  level: AcademyCourseLevelId;
  cefrTag: CefrGranularLevel | 'A1-A2' | 'B1-B2' | 'C1-C2';
  meaningByNative?: Record<string, string>;
  sourceKind: 'academy_vocab' | 'course_lesson' | 'master_catalog' | 'user_saved';
  savedItem?: UserVocabularyItem;
}

export interface PersonalizedVocabularyPlan {
  sessionSizePreset: VocabSessionSizePreset;
  targetCount: number;
  entries: UnifiedVocabCatalogEntry[];
  reason: string;
  matchedGoalLabel: string | null;
  hasPersonalHistory: boolean;
}

export interface HonestVocabularyProgressMetrics {
  totalSaved: number;
  practicedCount: number;
  rememberedCount: number;
  masteredCount: number;
  dueForReviewCount: number;
  needingPracticeCount: number;
  usedInSpeakingOrSentencesCount: number;
  reviewAccuracyPercent: number | null;
}

export function normalizeVocabWordKey(word: string): string {
  return String(word || '')
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

export function mapGranularCefrToAcademyLevel(cefr?: string): AcademyCourseLevelId {
  const upper = String(cefr || '').toUpperCase();
  if (upper.includes('C1') || upper.includes('C2') || upper.includes('ADVANCED')) {
    return 'Advanced';
  }
  if (upper.includes('B1') || upper.includes('B2') || upper.includes('INTERMEDIATE')) {
    return 'Intermediate';
  }
  return 'Beginner';
}

function resolveCategoryTitle(categoryId: string): string {
  return (
    VOCABULARY_BUILDER_CATEGORIES.find(c => c.id === categoryId)?.title ||
    'General English'
  );
}

function normalizeMeaningMap(
  raw?: Record<string, string | undefined>
): Record<string, string> | undefined {
  if (!raw) return undefined;
  const cleaned: Record<string, string> = {};
  for (const [k, v] of Object.entries(raw)) {
    if (typeof v === 'string' && v.trim()) {
      cleaned[k] = v;
    }
  }
  return Object.keys(cleaned).length > 0 ? cleaned : undefined;
}

/**
 * Builds the unified, deduplicated English Vocabulary catalog combining:
 * 1) 100 rich Academy Vocabulary Builder entries (with examples, collocations, mistake watch-outs)
 * 2) English items from MASTER_VOCABULARY_CATALOG
 * 3) Curated English course lesson vocabulary (with localized meanings)
 * 4) User's personal saved Word Bank entries merged in cleanly
 *
 * Strictly zero fabricated definitions or placeholder words.
 */
export function buildUnifiedEnglishVocabularyCatalog(
  savedVocabulary: UserVocabularyItem[] = []
): UnifiedVocabCatalogEntry[] {
  const byNormWord = new Map<string, UnifiedVocabCatalogEntry>();

  const savedByWord = new Map<string, UserVocabularyItem>();
  for (const item of savedVocabulary) {
    const key = normalizeVocabWordKey(item.wordOrPhrase);
    if (!key) continue;
    const existing = savedByWord.get(key);
    if (!existing || (item.reviewCount || 0) > (existing.reviewCount || 0)) {
      savedByWord.set(key, item);
    }
  }

  // 1. Primary 100 curated Academy Vocabulary Builder entries
  for (const entry of VOCABULARY_BUILDER_ENTRIES) {
    const norm = normalizeVocabWordKey(entry.word);
    if (!norm) continue;
    byNormWord.set(norm, {
      id: entry.id,
      word: entry.word,
      normalizedWord: norm,
      categoryId: entry.categoryId,
      categoryTitle: resolveCategoryTitle(entry.categoryId),
      partOfSpeech: entry.partOfSpeech,
      simpleDefinition: entry.simpleDefinition,
      pronunciationGuide: entry.pronunciationGuide,
      exampleSentences: entry.exampleSentences,
      commonCollocations: entry.commonCollocations,
      synonyms: entry.synonyms,
      antonyms: entry.antonyms,
      commonMistakeNote: entry.commonMistakeNote,
      usageNote: entry.usageNote,
      dialogue: entry.dialogue,
      level: entry.level,
      cefrTag: entry.cefrReference,
      sourceKind: 'academy_vocab',
      savedItem: savedByWord.get(norm),
    });
  }

  // 2. English entries from MASTER_VOCABULARY_CATALOG
  for (const m of MASTER_VOCABULARY_CATALOG) {
    if (String(m.language || '').toLowerCase() !== 'english') continue;
    const norm = normalizeVocabWordKey(m.wordOrPhrase);
    if (!norm) continue;
    if (byNormWord.has(norm)) {
      const existing = byNormWord.get(norm)!;
      const normalizedMap = normalizeMeaningMap(m.meaningByNative);
      if (normalizedMap && !existing.meaningByNative) {
        existing.meaningByNative = normalizedMap;
      }
      continue;
    }
    const levelTag = (m.level || 'A2').toUpperCase();
    byNormWord.set(norm, {
      id: m.id,
      word: m.wordOrPhrase,
      normalizedWord: norm,
      categoryId: 'cat_daily_life',
      categoryTitle: 'Core English Catalog',
      partOfSpeech: m.partOfSpeech || 'expression',
      simpleDefinition: m.meaning,
      pronunciationGuide: m.pronunciation || '',
      exampleSentences: m.exampleSentence ? [m.exampleSentence] : [],
      commonCollocations: [],
      synonyms: [],
      antonyms: [],
      commonMistakeNote: 'Practice using this word inside a complete natural sentence.',
      level: mapGranularCefrToAcademyLevel(levelTag),
      cefrTag: (['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].includes(levelTag)
        ? levelTag
        : 'A1-A2') as CefrGranularLevel | 'A1-A2',
      meaningByNative: normalizeMeaningMap(m.meaningByNative),
      sourceKind: 'master_catalog',
      savedItem: savedByWord.get(norm),
    });
  }

  // 3. Curated English lesson vocabulary across CEFR A1-C2 courses
  for (const course of CURATED_COURSES) {
    if (String(course.languageCode || '').toLowerCase() !== 'en') continue;
    const courseCefr = String(course.level || 'A1').toUpperCase();
    const mappedLevel = mapGranularCefrToAcademyLevel(courseCefr);

    for (const lesson of course.lessons || []) {
      for (const v of lesson.vocabulary || []) {
        const norm = normalizeVocabWordKey(v.word);
        if (!norm || !v.meaning) continue;
        const existing = byNormWord.get(norm);
        if (existing) {
          const normalizedCourseMap = normalizeMeaningMap(v.meaningByNative);
          if (normalizedCourseMap && !existing.meaningByNative) {
            existing.meaningByNative = normalizedCourseMap;
          }
          continue;
        }
        byNormWord.set(norm, {
          id: `course_${course.id}_${norm.replace(/[^a-z0-9]+/g, '_')}`,
          word: v.word,
          normalizedWord: norm,
          categoryId: 'cat_daily_life',
          categoryTitle: 'Course Vocabulary',
          partOfSpeech: v.partOfSpeech || 'expression',
          simpleDefinition: v.meaning,
          pronunciationGuide: v.phonetic || '',
          exampleSentences: v.example ? [v.example] : [],
          commonCollocations: [],
          synonyms: [],
          antonyms: [],
          commonMistakeNote: 'Review how this word fits inside the example sentence before using it aloud.',
          level: mappedLevel,
          cefrTag: (['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].includes(courseCefr)
            ? courseCefr
            : 'A1-A2') as CefrGranularLevel | 'A1-A2',
          meaningByNative: normalizeMeaningMap(v.meaningByNative),
          sourceKind: 'course_lesson',
          savedItem: savedByWord.get(norm),
        });
      }
    }
  }

  // 4. User-saved English words that aren't in the static catalogs (preserve custom words too)
  for (const item of savedVocabulary) {
    if (!doesVocabItemMatchTargetLanguage(item, 'en')) continue;
    const norm = normalizeVocabWordKey(item.wordOrPhrase);
    if (!norm || byNormWord.has(norm)) continue;
    byNormWord.set(norm, {
      id: `saved_${item.id}`,
      word: item.wordOrPhrase,
      normalizedWord: norm,
      categoryId: 'cat_daily_life',
      categoryTitle: 'My Custom Words',
      partOfSpeech: item.partOfSpeech || 'word / phrase',
      simpleDefinition: item.meaning,
      pronunciationGuide: item.pronunciation || '',
      exampleSentences: item.exampleSentence ? [item.exampleSentence] : [],
      commonCollocations: [],
      synonyms: [],
      antonyms: [],
      commonMistakeNote:
        item.personalNote ||
        'Practice saying and writing this saved expression in your own words.',
      level: mapGranularCefrToAcademyLevel(item.level),
      cefrTag:
        mapGranularCefrToAcademyLevel(item.level) === 'Advanced'
          ? 'C1-C2'
          : mapGranularCefrToAcademyLevel(item.level) === 'Intermediate'
          ? 'B1-B2'
          : 'A1-A2',
      sourceKind: 'user_saved',
      savedItem: item,
    });
  }

  return Array.from(byNormWord.values());
}

export interface VocabSearchFilters {
  query?: string;
  categoryId?: string;
  levelFilter?: 'All' | AcademyCourseLevelId | CefrGranularLevel;
  letter?: string;
}

export function matchesVocabLevelFilter(
  entry: UnifiedVocabCatalogEntry,
  levelFilter?: 'All' | AcademyCourseLevelId | CefrGranularLevel
): boolean {
  if (!levelFilter || levelFilter === 'All') return true;
  if (levelFilter === 'Beginner' || levelFilter === 'Intermediate' || levelFilter === 'Advanced') {
    return entry.level === levelFilter;
  }
  const tag = String(entry.cefrTag || '').toUpperCase();
  if (tag === levelFilter) return true;
  // Also match broad ranges cleanly (e.g. A1 matches A1-A2)
  if ((levelFilter === 'A1' || levelFilter === 'A2') && tag === 'A1-A2') return true;
  if ((levelFilter === 'B1' || levelFilter === 'B2') && tag === 'B1-B2') return true;
  if ((levelFilter === 'C1' || levelFilter === 'C2') && tag === 'C1-C2') return true;
  return false;
}

/**
 * Searches and ranks vocabulary entries accurately across words, definitions, collocations, and saved notes.
 */
export function searchUnifiedVocabularyCatalog(
  entries: UnifiedVocabCatalogEntry[],
  filters: VocabSearchFilters
): UnifiedVocabCatalogEntry[] {
  const q = normalizeVocabWordKey(filters.query || '');
  const letter = (filters.letter || '').trim().toUpperCase();

  const filtered = entries.filter(entry => {
    if (filters.categoryId && filters.categoryId !== 'all' && entry.categoryId !== filters.categoryId) {
      return false;
    }
    if (!matchesVocabLevelFilter(entry, filters.levelFilter)) {
      return false;
    }
    if (letter && letter !== 'ALL') {
      const firstChar = entry.normalizedWord.charAt(0).toUpperCase();
      if (firstChar !== letter) return false;
    }
    if (!q) return true;

    return (
      entry.normalizedWord.includes(q) ||
      entry.simpleDefinition.toLowerCase().includes(q) ||
      entry.categoryTitle.toLowerCase().includes(q) ||
      entry.commonCollocations.some(c => c.toLowerCase().includes(q)) ||
      entry.exampleSentences.some(s => s.toLowerCase().includes(q)) ||
      (entry.savedItem?.personalNote || '').toLowerCase().includes(q)
    );
  });

  if (!q) {
    return filtered;
  }

  return [...filtered].sort((a, b) => {
    const score = (e: UnifiedVocabCatalogEntry) => {
      if (e.normalizedWord === q) return 0;
      if (e.normalizedWord.startsWith(q)) return 1;
      if (e.normalizedWord.includes(q)) return 2;
      if (e.simpleDefinition.toLowerCase().includes(q)) return 3;
      return 4;
    };
    return score(a) - score(b) || a.word.localeCompare(b.word);
  });
}

function mapGoalTextToCategoryIds(goals: string[]): { categoryIds: string[]; matchedLabel: string | null } {
  const joined = goals.join(' ').toLowerCase();
  const ids: string[] = [];
  let matchedLabel: string | null = null;

  if (joined.includes('travel') || joined.includes('airport') || joined.includes('trip')) {
    ids.push('cat_travel', 'cat_shopping', 'cat_food');
    matchedLabel = matchedLabel || 'Travel & Everyday Situations';
  }
  if (joined.includes('work') || joined.includes('career') || joined.includes('business') || joined.includes('job') || joined.includes('interview')) {
    ids.push('cat_work_business', 'cat_technology', 'cat_collocations');
    matchedLabel = matchedLabel || 'Work & Career';
  }
  if (joined.includes('conversation') || joined.includes('speaking') || joined.includes('fluent') || joined.includes('daily')) {
    ids.push('cat_daily_life', 'cat_phrasal_verbs', 'cat_idioms', 'cat_feelings_emotions');
    matchedLabel = matchedLabel || 'Daily Conversation';
  }
  if (joined.includes('exam') || joined.includes('ielts') || joined.includes('pte') || joined.includes('study') || joined.includes('academic')) {
    ids.push('cat_education', 'cat_environment', 'cat_society_culture', 'cat_advanced_vocab');
    matchedLabel = matchedLabel || 'Academic & Exam Study';
  }
  return { categoryIds: Array.from(new Set(ids)), matchedLabel };
}

/**
 * Generates an honest, personalized "Learn New Words" session grounded ONLY in genuine user context:
 * - Current level
 * - Saved goals (coachMemory.learnGoals)
 * - Excludes already-mastered words
 * - Adjusts session length cleanly (Short 4 / Standard 7 / Extended 10)
 */
export function buildPersonalizedVocabularyPlan(params: {
  catalog: UnifiedVocabCatalogEntry[];
  savedVocabulary: UserVocabularyItem[];
  academyLevel: AcademyCourseLevelId;
  coachMemory?: Partial<CoachMemoryProfile> | null;
  adaptiveSnapshot?: AdaptiveLearningSnapshot;
  sessionSizePreset?: VocabSessionSizePreset;
  categoryFilter?: string;
}): PersonalizedVocabularyPlan {
  const {
    catalog,
    savedVocabulary,
    academyLevel,
    coachMemory,
    adaptiveSnapshot,
    sessionSizePreset,
    categoryFilter,
  } = params;

  const masteredWords = new Set(
    savedVocabulary
      .filter(v => v.status === 'mastered')
      .map(v => normalizeVocabWordKey(v.wordOrPhrase))
  );

  const weakOrStrugglingWords = new Set(
    savedVocabulary
      .filter(v => (v.incorrectCount || 0) > 0 || v.status === 'learning')
      .map(v => normalizeVocabWordKey(v.wordOrPhrase))
  );

  const dueCount = adaptiveSnapshot?.dueVocabularyCount ??
    savedVocabulary.filter(v => isVocabularyDueForReview(v)).length;

  // Adaptive default session length when learner hasn't manually forced one
  const effectivePreset: VocabSessionSizePreset =
    sessionSizePreset ||
    (dueCount >= 4 ? 'short' : 'standard');

  const targetCount =
    effectivePreset === 'short' ? 4 : effectivePreset === 'extended' ? 10 : 7;

  const goals = Array.isArray(coachMemory?.learnGoals) ? coachMemory.learnGoals : [];
  const { categoryIds: goalCategoryIds, matchedLabel: matchedGoalLabel } =
    mapGoalTextToCategoryIds(goals);

  const hasPersonalHistory = Boolean(
    savedVocabulary.length > 0 ||
      goals.length > 0 ||
      (adaptiveSnapshot?.hasGenuineData ?? false)
  );

  const candidates = catalog.filter(entry => {
    if (masteredWords.has(entry.normalizedWord)) return false;
    if (categoryFilter && categoryFilter !== 'all' && entry.categoryId !== categoryFilter) {
      return false;
    }
    // Prefer rich academy entries over thin duplicates in Learn New mode
    return true;
  });

  const scored = candidates
    .map(entry => {
      let score = 0;
      if (entry.sourceKind === 'academy_vocab') score += 30;
      if (entry.level === academyLevel) score += 25;
      if (goalCategoryIds.includes(entry.categoryId)) score += 18;
      if (weakOrStrugglingWords.has(entry.normalizedWord)) score += 12;
      if (!entry.savedItem) score += 8; // Prefer uncollected new words
      return { entry, score };
    })
    .sort((a, b) => b.score - a.score);

  const picked = scored.slice(0, targetCount).map(s => s.entry);

  let reason = `Starter session matched to your ${academyLevel} level. Complete lessons or save words to personalize further.`;
  if (matchedGoalLabel && dueCount >= 4) {
    reason = `Short ${targetCount}-word focus for ${academyLevel} · ${matchedGoalLabel} while keeping review light (${dueCount} due).`;
  } else if (matchedGoalLabel) {
    reason = `Personalized for your ${academyLevel} level and goal (${matchedGoalLabel}), excluding words you have already mastered.`;
  } else if (hasPersonalHistory) {
    reason = `Matched to your ${academyLevel} level, excluding ${masteredWords.size} mastered ${
      masteredWords.size === 1 ? 'word' : 'words'
    }.`;
  }

  return {
    sessionSizePreset: effectivePreset,
    targetCount,
    entries: picked,
    reason,
    matchedGoalLabel,
    hasPersonalHistory,
  };
}

/**
 * Computes strictly honest, verifiable Vocabulary progress metrics directly from saved records.
 * Never counts viewing or opening a word as mastery.
 */
export function computeVocabularyBuilderMetrics(
  savedVocabulary: UserVocabularyItem[]
): HonestVocabularyProgressMetrics {
  const uniqueByWord = new Map<string, UserVocabularyItem>();
  for (const item of savedVocabulary || []) {
    if (!doesVocabItemMatchTargetLanguage(item, 'en')) continue;
    const key = normalizeVocabWordKey(item.wordOrPhrase);
    if (!key) continue;
    const prev = uniqueByWord.get(key);
    if (!prev || (item.reviewCount || 0) >= (prev.reviewCount || 0)) {
      uniqueByWord.set(key, item);
    }
  }

  const list = Array.from(uniqueByWord.values());
  let totalCorrect = 0;
  let totalIncorrect = 0;

  let practicedCount = 0;
  let rememberedCount = 0;
  let masteredCount = 0;
  let dueForReviewCount = 0;
  let needingPracticeCount = 0;
  let usedInSpeakingOrSentencesCount = 0;

  for (const v of list) {
    const c = Number(v.correctCount || 0);
    const inc = Number(v.incorrectCount || 0);
    totalCorrect += c;
    totalIncorrect += inc;

    const sentenceUses = Number(v.usedInSentenceCount || 0);
    const speakingUses = Number(v.usedInSpeakingCount || 0);
    const used = sentenceUses > 0 || speakingUses > 0;
    if (used) usedInSpeakingOrSentencesCount++;

    if ((v.reviewCount || 0) > 0 || c + inc > 0 || used) {
      practicedCount++;
    }
    if (v.status === 'reviewed' || v.status === 'mastered') {
      rememberedCount++;
    }
    if (v.status === 'mastered') {
      masteredCount++;
    }
    if (isVocabularyDueForReview(v)) {
      dueForReviewCount++;
    }
    if (inc > 0 || (isVocabularyDueForReview(v) && v.status === 'learning')) {
      needingPracticeCount++;
    }
  }

  const attemptsTotal = totalCorrect + totalIncorrect;

  return {
    totalSaved: list.length,
    practicedCount,
    rememberedCount,
    masteredCount,
    dueForReviewCount,
    needingPracticeCount,
    usedInSpeakingOrSentencesCount,
    reviewAccuracyPercent:
      attemptsTotal > 0 ? Math.round((totalCorrect / attemptsTotal) * 100) : null,
  };
}

/**
 * Generates a natural conversational / sentence prompt for Word-to-Speaking practice.
 */
export function buildWordSpeakingPrompt(entry: UnifiedVocabCatalogEntry): {
  speakingPrompt: string;
  modelSpeakPhrase: string;
} {
  const modelSpeakPhrase =
    entry.exampleSentences[0] || `I learned how to use "${entry.word}" in English today.`;

  const pos = (entry.partOfSpeech || '').toLowerCase();
  if (entry.categoryId === 'cat_travel') {
    return {
      speakingPrompt: `Describe a trip or journey situation using "${entry.word}".`,
      modelSpeakPhrase,
    };
  }
  if (entry.categoryId === 'cat_work_business') {
    return {
      speakingPrompt: `Use "${entry.word}" in a short sentence about your work, study, or daily responsibilities.`,
      modelSpeakPhrase,
    };
  }
  if (entry.categoryId === 'cat_feelings_emotions') {
    return {
      speakingPrompt: `Tell a quick story about a time you felt or noticed "${entry.word}".`,
      modelSpeakPhrase,
    };
  }
  if (pos.includes('verb') || pos.includes('phrasal')) {
    return {
      speakingPrompt: `Say or write an everyday sentence about what you do using "${entry.word}".`,
      modelSpeakPhrase,
    };
  }
  return {
    speakingPrompt: `Create a natural everyday sentence using "${entry.word}" (${entry.partOfSpeech}).`,
    modelSpeakPhrase,
  };
}

/**
 * Lightweight local validation for a learner's sentence using a target word.
 * Never fabricates an AI score — purely checks target word inclusion & minimum sentence completeness.
 */
export function evaluateLocalSentenceUsage(
  sentence: string,
  targetWord: string
): {
  isCompleteSentence: boolean;
  includesTargetWord: boolean;
  feedback: string;
} {
  const trimmed = sentence.trim();
  const words = trimmed.split(/\s+/).filter(Boolean);
  const normSentence = trimmed.toLowerCase();
  const normTarget = normalizeVocabWordKey(targetWord);

  // Match target word or simple inflection stem (e.g. commute -> commutes/commuted/commuting)
  const stem = normTarget.length >= 5 ? normTarget.slice(0, normTarget.length - 1) : normTarget;
  const includesTargetWord =
    normTarget.length > 0 &&
    (normSentence.includes(normTarget) || (stem.length >= 4 && normSentence.includes(stem)));

  const isCompleteSentence = words.length >= 4;

  if (!trimmed) {
    return {
      isCompleteSentence: false,
      includesTargetWord: false,
      feedback: `Write a short sentence using "${targetWord}" first.`,
    };
  }
  if (!includesTargetWord) {
    return {
      isCompleteSentence,
      includesTargetWord: false,
      feedback: `Try including "${targetWord}" directly inside your sentence.`,
    };
  }
  if (!isCompleteSentence) {
    return {
      isCompleteSentence: false,
      includesTargetWord: true,
      feedback: `Good start — try expanding to a full sentence (4+ words) so the meaning is clear.`,
    };
  }
  return {
    isCompleteSentence: true,
    includesTargetWord: true,
    feedback: `Nice sentence using "${targetWord}"! Run AI Feedback below for grammar & phrasing suggestions.`,
  };
}

export function getAvailableAlphabetLetters(entries: UnifiedVocabCatalogEntry[]): string[] {
  const letters = new Set<string>();
  for (const e of entries) {
    const ch = e.normalizedWord.charAt(0).toUpperCase();
    if (/^[A-Z]$/.test(ch)) {
      letters.add(ch);
    }
  }
  return Array.from(letters).sort();
}

export function getCategoriesWithCounts(
  entries: UnifiedVocabCatalogEntry[]
): Array<AcademyVocabularyCategory & { entryCount: number }> {
  return VOCABULARY_BUILDER_CATEGORIES.map(cat => ({
    ...cat,
    entryCount: entries.filter(e => e.categoryId === cat.id).length,
  }));
}
