import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bookmark,
  CheckCircle2,
  Compass,
  Edit2,
  Grid,
  Layers,
  Loader2,
  Mic,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react';
import type { AcademyCourseLevelId } from '../../types/englishAcademy';
import type { MessageTranslationUiEntry } from '../../types';
import {
  AdaptiveLearningSnapshot,
  isVocabularyDueForReview,
} from '../../lib/adaptiveLearningEngine';
import {
  calculateNextReviewSchedule,
  CoachMemoryProfile,
  deleteUserVocabulary,
  evaluateWriting,
  filterLegacyCompatibleVocabulary,
  recordLearningSession,
  recordQuizResult,
  recordVocabularyUsage,
  updateUserVocabulary,
  UserVocabularyItem,
  WritingEvaluationData,
} from '../../lib/learningService';
import { buildVocabularyQuizItems } from '../../lib/learnPracticeBank';
import { getAcademyLevelMeta } from '../../lib/englishAcademyCurriculum';
import { translateText } from '../../lib/translationService';
import { computeContentHash } from '../../lib/translationPolicy';
import {
  buildPersonalizedVocabularyPlan,
  buildUnifiedEnglishVocabularyCatalog,
  buildWordSpeakingPrompt,
  CefrGranularLevel,
  computeVocabularyBuilderMetrics,
  evaluateLocalSentenceUsage,
  getAvailableAlphabetLetters,
  getCategoriesWithCounts,
  mapGranularCefrToAcademyLevel,
  normalizeVocabWordKey,
  searchUnifiedVocabularyCatalog,
  UnifiedVocabCatalogEntry,
  VocabSessionSizePreset,
} from '../../lib/vocabularyBuilderEngine';
import { Button } from '../common/Button';
import { PronunciationButton } from '../common/PronunciationButton';
import { TranslationBlock } from '../common/TranslationBlock';
import { PracticeMode } from './PracticeMode';
import { SpeakingPracticeWidget } from './SpeakingPracticeWidget';

export type VocabularyBuilderSubtab = 'home' | 'learn' | 'review' | 'bank' | 'topics' | 'az';

export function buildFallbackCatalogEntryFromSavedItem(
  item: UserVocabularyItem
): UnifiedVocabCatalogEntry {
  const mappedLevel = mapGranularCefrToAcademyLevel(item.level);
  return {
    id: `saved_${item.id}`,
    word: item.wordOrPhrase,
    normalizedWord: normalizeVocabWordKey(item.wordOrPhrase),
    categoryId: 'cat_daily_life',
    categoryTitle: 'My Word Bank',
    partOfSpeech: item.partOfSpeech || 'word / phrase',
    simpleDefinition: item.meaning,
    pronunciationGuide: item.pronunciation || '',
    exampleSentences: item.exampleSentence ? [item.exampleSentence] : [],
    commonCollocations: [],
    synonyms: [],
    antonyms: [],
    commonMistakeNote:
      item.personalNote ||
      'Practice saying and writing this saved expression naturally in your own words.',
    level: mappedLevel,
    cefrTag:
      mappedLevel === 'Advanced'
        ? 'C1-C2'
        : mappedLevel === 'Intermediate'
        ? 'B1-B2'
        : 'A1-A2',
    sourceKind: 'user_saved',
    savedItem: item,
  };
}

interface VocabularyBuilderViewProps {
  userId: string;
  academyLevel: AcademyCourseLevelId;
  targetLanguage?: string;
  targetLanguageCode?: string;
  explanationLanguage: string;
  explanationLanguageCode: string;
  nativeLanguageCode?: string;
  vocabulary: UserVocabularyItem[];
  coachMemory?: Partial<CoachMemoryProfile> | null;
  adaptiveSnapshot?: AdaptiveLearningSnapshot;
  onQuickSaveVocabWord: (
    word: string,
    meaning: string,
    example?: string,
    initialStatus?: 'learning' | 'reviewed' | 'mastered'
  ) => Promise<boolean | void>;
  onDeleteVocabWord?: (item: UserVocabularyItem) => Promise<void>;
  onEditVocabWord?: (item: UserVocabularyItem) => void;
  onOpenAddWordModal?: () => void;
  onVocabularyStateUpdated?: (updater: (prev: UserVocabularyItem[]) => UserVocabularyItem[]) => void;
  onAskAITeacher: (promptText: string) => void;
  onBackToLearn?: () => void;
  initialSubtab?: VocabularyBuilderSubtab;
}

const AZ_PAGE_SIZE = 12;

export const VocabularyBuilderView: React.FC<VocabularyBuilderViewProps> = ({
  userId,
  academyLevel,
  targetLanguage = 'English',
  targetLanguageCode = 'en',
  explanationLanguage,
  explanationLanguageCode,
  nativeLanguageCode,
  vocabulary,
  coachMemory,
  adaptiveSnapshot,
  onQuickSaveVocabWord,
  onDeleteVocabWord,
  onEditVocabWord,
  onOpenAddWordModal,
  onVocabularyStateUpdated,
  onAskAITeacher,
  onBackToLearn,
  initialSubtab = 'home',
}) => {
  const [subtab, setSubtab] = useState<VocabularyBuilderSubtab>(initialSubtab);
  const [selectedEntry, setSelectedEntry] = useState<UnifiedVocabCatalogEntry | null>(null);

  // Home Search
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllSearchResults, setShowAllSearchResults] = useState(false);

  // Adaptive Learn New Words Session
  const [sessionPreset, setSessionPreset] = useState<VocabSessionSizePreset | undefined>(undefined);
  const [learnSessionCategoryId, setLearnSessionCategoryId] = useState<string>('all');
  const [learnCardIndex, setLearnCardIndex] = useState(0);
  const [learnSessionComplete, setLearnSessionComplete] = useState(false);
  const [sessionSavedWords, setSessionSavedWords] = useState<string[]>([]);
  const [sessionUsedWords, setSessionUsedWords] = useState<string[]>([]);

  // Review Words (SM-2)
  const [reviewFormat, setReviewFormat] = useState<'mixed' | 'flashcard' | 'multiple_choice'>('mixed');
  const [reviewDueOnly, setReviewDueOnly] = useState(true);
  const [reviewRefreshKey, setReviewRefreshKey] = useState(0);

  // My Word Bank filters
  const [bankSearch, setBankSearch] = useState('');
  const [bankStatusFilter, setBankStatusFilter] = useState<
    'all' | 'due' | 'learning' | 'reviewed' | 'mastered'
  >('all');

  // Topics & A-Z Browser
  const [selectedTopicId, setSelectedTopicId] = useState<string>('cat_daily_life');
  const [azLetter, setAzLetter] = useState<string>('A');
  const [azLevelFilter, setAzLevelFilter] = useState<
    'All' | AcademyCourseLevelId | CefrGranularLevel
  >('All');
  const [azVisibleCount, setAzVisibleCount] = useState<number>(AZ_PAGE_SIZE);

  // Word Detail Interactive States
  const [savingWordKey, setSavingWordKey] = useState<string | null>(null);
  const [savedKeysLocal, setSavedKeysLocal] = useState<Record<string, boolean>>({});
  const [vocabActionError, setVocabActionError] = useState<string | null>(null);
  const [reviewPersistError, setReviewPersistError] = useState<string | null>(null);
  const [translations, setTranslations] = useState<Record<string, MessageTranslationUiEntry>>({});
  const [sentenceDraft, setSentenceDraft] = useState('');
  const [sentenceLocalCheck, setSentenceLocalCheck] = useState<{
    isCompleteSentence: boolean;
    includesTargetWord: boolean;
    feedback: string;
  } | null>(null);
  const [sentenceEvalLoading, setSentenceEvalLoading] = useState(false);
  const [sentenceEvalResult, setSentenceEvalResult] = useState<WritingEvaluationData | null>(null);
  const [sentenceEvalNotice, setSentenceEvalNotice] = useState<string | null>(null);
  const [speakingRecordedWord, setSpeakingRecordedWord] = useState<string | null>(null);
  const [speakingUsageNotice, setSpeakingUsageNotice] = useState<string | null>(null);

  const isAuthenticated = Boolean(userId && userId !== 'user_current');
  const levelMeta = getAcademyLevelMeta(academyLevel);
  const activeTargetCode = (targetLanguageCode || 'en').toLowerCase();
  const activeTargetName = (targetLanguage || 'english').toLowerCase();
  const effectiveStoreNativeCode = nativeLanguageCode || explanationLanguageCode || 'en';

  const scopedVocabulary = useMemo(() => {
    return filterLegacyCompatibleVocabulary(vocabulary, activeTargetCode || activeTargetName);
  }, [vocabulary, activeTargetCode, activeTargetName]);

  const unifiedCatalog = useMemo(
    () => buildUnifiedEnglishVocabularyCatalog(scopedVocabulary),
    [scopedVocabulary]
  );

  const metrics = useMemo(
    () => computeVocabularyBuilderMetrics(scopedVocabulary),
    [scopedVocabulary]
  );

  const personalizedPlan = useMemo(
    () =>
      buildPersonalizedVocabularyPlan({
        catalog: unifiedCatalog,
        savedVocabulary: scopedVocabulary,
        academyLevel,
        coachMemory,
        adaptiveSnapshot,
        sessionSizePreset: sessionPreset,
        categoryFilter: learnSessionCategoryId,
      }),
    [
      unifiedCatalog,
      scopedVocabulary,
      academyLevel,
      coachMemory,
      adaptiveSnapshot,
      sessionPreset,
      learnSessionCategoryId,
    ]
  );

  const categoriesWithCounts = useMemo(
    () => getCategoriesWithCounts(unifiedCatalog),
    [unifiedCatalog]
  );

  const availableLetters = useMemo(
    () => getAvailableAlphabetLetters(unifiedCatalog),
    [unifiedCatalog]
  );

  const homeSearchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return searchUnifiedVocabularyCatalog(unifiedCatalog, { query: searchQuery });
  }, [unifiedCatalog, searchQuery]);

  const azFilteredEntries = useMemo(
    () =>
      searchUnifiedVocabularyCatalog(unifiedCatalog, {
        letter: azLetter,
        levelFilter: azLevelFilter,
      }),
    [unifiedCatalog, azLetter, azLevelFilter]
  );

  const topicEntries = useMemo(
    () =>
      searchUnifiedVocabularyCatalog(unifiedCatalog, {
        categoryId: selectedTopicId,
      }),
    [unifiedCatalog, selectedTopicId]
  );

  const bankFilteredItems = useMemo(() => {
    const q = bankSearch.trim().toLowerCase();
    return scopedVocabulary.filter(item => {
      const matchesStatus =
        bankStatusFilter === 'all'
          ? true
          : bankStatusFilter === 'due'
          ? isVocabularyDueForReview(item)
          : item.status === bankStatusFilter;
      if (!matchesStatus) return false;
      if (!q) return true;
      return (
        item.wordOrPhrase.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q) ||
        (item.personalNote || '').toLowerCase().includes(q)
      );
    });
  }, [scopedVocabulary, bankSearch, bankStatusFilter]);

  const reviewQuizData = useMemo(
    () =>
      buildVocabularyQuizItems(
        scopedVocabulary,
        levelMeta.legacyLearnLevel,
        reviewFormat,
        reviewDueOnly && metrics.dueForReviewCount > 0
      ),
    [scopedVocabulary, levelMeta.legacyLearnLevel, reviewFormat, reviewDueOnly, metrics.dueForReviewCount]
  );

  const getSavedItemForEntry = (entry: UnifiedVocabCatalogEntry): UserVocabularyItem | undefined => {
    return (
      entry.savedItem ||
      scopedVocabulary.find(v => normalizeVocabWordKey(v.wordOrPhrase) === entry.normalizedWord)
    );
  };

  const resetDetailPracticeState = () => {
    setSentenceDraft('');
    setSentenceLocalCheck(null);
    setSentenceEvalResult(null);
    setSentenceEvalNotice(null);
    setSpeakingRecordedWord(null);
    setSpeakingUsageNotice(null);
    setVocabActionError(null);
  };

  const handleOpenWordDetail = (entry: UnifiedVocabCatalogEntry) => {
    resetDetailPracticeState();
    setSelectedEntry(entry);
  };

  const handleSaveEntryToBank = async (entry: UnifiedVocabCatalogEntry) => {
    setVocabActionError(null);
    if (!isAuthenticated) {
      await onQuickSaveVocabWord(
        entry.word,
        entry.simpleDefinition,
        entry.exampleSentences[0],
        'learning'
      ).catch(() => {});
      setVocabActionError('Please sign in to save words to your personal Word Bank.');
      return;
    }

    setSavingWordKey(entry.normalizedWord);
    try {
      const savedOk = await onQuickSaveVocabWord(
        entry.word,
        entry.simpleDefinition,
        entry.exampleSentences[0],
        'learning'
      );
      if (savedOk === false) {
        setVocabActionError(`Could not save "${entry.word}" to your Word Bank. Please try again.`);
        return;
      }
      setSavedKeysLocal(prev => ({ ...prev, [entry.normalizedWord]: true }));
      if (subtab === 'learn') {
        setSessionSavedWords(prev =>
          prev.includes(entry.word) ? prev : [...prev, entry.word]
        );
      }
    } catch (err: any) {
      setVocabActionError(err?.message || `Could not save "${entry.word}" right now.`);
    } finally {
      setSavingWordKey(null);
    }
  };

  const handleDeleteSavedItem = async (item: UserVocabularyItem) => {
    setVocabActionError(null);
    if (!isAuthenticated) {
      setVocabActionError('Please sign in to remove words from your personal Word Bank.');
      return;
    }
    const wordKey = normalizeVocabWordKey(item.wordOrPhrase);
    try {
      if (onDeleteVocabWord) {
        await onDeleteVocabWord(item);
      } else {
        await deleteUserVocabulary(userId, item.id);
        onVocabularyStateUpdated?.(prev => prev.filter(v => v.id !== item.id));
      }
      setSavedKeysLocal(prev => {
        if (!prev[wordKey]) return prev;
        const next = { ...prev };
        delete next[wordKey];
        return next;
      });
    } catch (err: any) {
      setVocabActionError(err?.message || `Could not remove "${item.wordOrPhrase}" right now.`);
    }
  };

  const handleTranslateEntry = async (entry: UnifiedVocabCatalogEntry) => {
    const englishText = `${entry.word}: ${entry.simpleDefinition}${
      entry.exampleSentences[0] ? `\nExample: ${entry.exampleSentences[0]}` : ''
    }`;
    const hash = computeContentHash(englishText);
    const existing = translations[entry.id];

    if (
      existing &&
      existing.targetLanguage === explanationLanguage &&
      existing.contentHash === hash &&
      existing.status === 'success'
    ) {
      setTranslations(prev => ({
        ...prev,
        [entry.id]: { ...existing, visible: !existing.visible },
      }));
      return;
    }

    if (!isAuthenticated) {
      setTranslations(prev => ({
        ...prev,
        [entry.id]: {
          status: 'error',
          visible: true,
          contentHash: hash,
          targetLanguage: explanationLanguage,
          error: 'Sign in to load live localized explanations.',
        },
      }));
      return;
    }

    setTranslations(prev => ({
      ...prev,
      [entry.id]: {
        status: 'loading',
        visible: true,
        contentHash: hash,
        targetLanguage: explanationLanguage,
      },
    }));

    try {
      const res = await translateText({
        uid: userId,
        request: {
          text: englishText,
          sourceLanguage: 'English',
          targetLanguage: explanationLanguage,
          contentType: 'lesson',
          scopeType: 'learn',
          messageId: `vocab_${entry.id}`,
        },
      });
      setTranslations(prev => ({
        ...prev,
        [entry.id]: {
          status: 'success',
          visible: true,
          contentHash: hash,
          targetLanguage: explanationLanguage,
          result: res,
        },
      }));
    } catch (err: any) {
      setTranslations(prev => ({
        ...prev,
        [entry.id]: {
          status: 'error',
          visible: true,
          contentHash: hash,
          targetLanguage: explanationLanguage,
          error: err?.message || 'Unable to translate right now.',
        },
      }));
    }
  };

  const handleRecordWordUsage = async (
    entry: UnifiedVocabCatalogEntry,
    usageType: 'sentence' | 'speaking',
    practicedText?: string
  ): Promise<boolean> => {
    if (!isAuthenticated) return false;
    try {
      const vocabId = await recordVocabularyUsage(
        userId,
        {
          wordOrPhrase: entry.word,
          meaning: entry.simpleDefinition,
          targetLanguageCode: targetLanguageCode || 'en',
          nativeLanguageCode: effectiveStoreNativeCode,
          pronunciation: entry.pronunciationGuide,
          partOfSpeech: entry.partOfSpeech,
          level: entry.level,
          exampleSentence: entry.exampleSentences[0],
        },
        usageType,
        practicedText
      );
      setSessionUsedWords(prev => (prev.includes(entry.word) ? prev : [...prev, entry.word]));
      onVocabularyStateUpdated?.(prev => {
        const existingIdx = prev.findIndex(
          v => v.id === vocabId || normalizeVocabWordKey(v.wordOrPhrase) === entry.normalizedWord
        );
        const nowIso = new Date().toISOString();
        if (existingIdx >= 0) {
          const cur = prev[existingIdx];
          const updated: UserVocabularyItem = {
            ...cur,
            status: cur.status === 'learning' ? 'reviewed' : cur.status,
            usedInSentenceCount:
              usageType === 'sentence'
                ? Number(cur.usedInSentenceCount || 0) + 1
                : Number(cur.usedInSentenceCount || 0),
            usedInSpeakingCount:
              usageType === 'speaking'
                ? Number(cur.usedInSpeakingCount || 0) + 1
                : Number(cur.usedInSpeakingCount || 0),
            lastPracticedSentence: practicedText?.trim() || cur.lastPracticedSentence,
            lastUsedAt: nowIso,
          };
          return prev.map((item, idx) => (idx === existingIdx ? updated : item));
        }
        return [
          {
            id: vocabId,
            userId,
            wordOrPhrase: entry.word,
            pronunciation: entry.pronunciationGuide,
            partOfSpeech: entry.partOfSpeech,
            meaning: entry.simpleDefinition,
            targetLanguageCode: targetLanguageCode || 'en',
            nativeLanguageCode: effectiveStoreNativeCode,
            level: entry.level,
            exampleSentence: entry.exampleSentences[0] || '',
            source: 'academy_lesson',
            status: 'reviewed',
            reviewCount: 0,
            correctCount: 0,
            incorrectCount: 0,
            intervalDays: 1,
            easeFactor: 2.5,
            usedInSentenceCount: usageType === 'sentence' ? 1 : 0,
            usedInSpeakingCount: usageType === 'speaking' ? 1 : 0,
            lastPracticedSentence: practicedText?.trim(),
            lastUsedAt: nowIso,
            createdAt: new Date(),
          },
          ...prev,
        ];
      });
      return true;
    } catch {
      return false;
    }
  };

  const handleSubmitSentencePractice = async (entry: UnifiedVocabCatalogEntry) => {
    if (sentenceEvalLoading) return;
    const localCheck = evaluateLocalSentenceUsage(sentenceDraft, entry.word);
    setSentenceLocalCheck(localCheck);
    setSentenceEvalNotice(null);
    setSentenceEvalResult(null);

    if (!localCheck.includesTargetWord || !localCheck.isCompleteSentence) {
      return;
    }

    if (!isAuthenticated) {
      setSentenceEvalNotice(
        'Sentence checked locally! Sign in with your account to get AI grammar feedback and save sentence practice.'
      );
      return;
    }

    setSentenceEvalLoading(true);
    try {
      const res = await evaluateWriting({
        text: sentenceDraft.trim(),
        targetLanguage,
        nativeLanguage: explanationLanguage,
        level: levelMeta.legacyLearnLevel,
        activityType: 'vocabulary_sentence',
        promptTitle: `Use "${entry.word}" in a natural sentence`,
      });
      const usageSaved = await handleRecordWordUsage(entry, 'sentence', sentenceDraft.trim());
      if (res?.configured && res.data) {
        setSentenceEvalResult(res.data);
        if (!usageSaved) {
          setSentenceEvalNotice(
            'AI feedback is shown above, but we could not save your sentence practice to your Word Bank right now.'
          );
        }
      } else if (usageSaved) {
        setSentenceEvalNotice(
          res?.error ||
            'Your sentence was recorded in your Word Bank. Live AI writing feedback is unavailable right now.'
        );
      } else {
        setSentenceEvalNotice(
          res?.error ||
            'Could not reach AI feedback or save your sentence to your Word Bank right now. Please try again.'
        );
      }
    } catch (err: any) {
      setSentenceEvalNotice(
        err?.message || 'Could not reach AI feedback right now, please try again.'
      );
    } finally {
      setSentenceEvalLoading(false);
    }
  };

  const handleExplainMoreWithTeacher = (entry: UnifiedVocabCatalogEntry) => {
    const prompt = `Please explain the English word "${entry.word}" (${entry.partOfSpeech}, ${entry.level} ${entry.cefrTag}) — verified definition: "${entry.simpleDefinition}". Teach me for my ${levelMeta.legacyLearnLevel} level with clear explanations in ${explanationLanguage}, 2 natural spoken examples, and one common mistake to avoid.`;
    onAskAITeacher(prompt);
  };

  const startLearnNewSession = (preset?: VocabSessionSizePreset, catId?: string) => {
    if (preset !== undefined) setSessionPreset(preset);
    if (catId !== undefined) setLearnSessionCategoryId(catId);
    setLearnCardIndex(0);
    setLearnSessionComplete(false);
    setSessionSavedWords([]);
    setSessionUsedWords([]);
    resetDetailPracticeState();
    setSelectedEntry(null);
    setSubtab('learn');
  };

  const renderWordDetailView = (entry: UnifiedVocabCatalogEntry, showBackButton: boolean) => {
    const savedDoc = getSavedItemForEntry(entry);
    const isSaved = Boolean(savedDoc || savedKeysLocal[entry.normalizedWord]);
    const isSaving = savingWordKey === entry.normalizedWord;
    const transEntry = translations[entry.id];
    const nativeCodeShort = (explanationLanguageCode || '').toLowerCase().slice(0, 2);
    const curatedNativeMeaning =
      (nativeCodeShort && entry.meaningByNative?.[nativeCodeShort]) ||
      entry.meaningByNative?.[explanationLanguageCode];
    const speakingSetup = buildWordSpeakingPrompt(entry);
    const activeSpeakTarget =
      sentenceLocalCheck?.isCompleteSentence &&
      sentenceLocalCheck?.includesTargetWord &&
      sentenceDraft.trim().length > 0
        ? sentenceDraft.trim()
        : speakingSetup.modelSpeakPhrase;

    return (
      <div className="space-y-4">
        {showBackButton && (
          <button
            type="button"
            onClick={() => {
              resetDetailPracticeState();
              setSelectedEntry(null);
            }}
            className="min-h-[44px] px-3.5 py-2 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] hover:border-[#7655F6] text-xs font-semibold text-[#25213D] dark:text-slate-200 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
        )}

        {/* Word Understanding Card */}
        <article className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#18143F] border border-[#E5E1FA] dark:border-[#2B2363] space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="space-y-1.5 min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span className="text-[#7655F6] dark:text-[#b8a5ff]">{entry.categoryTitle}</span>
                <span aria-hidden="true">·</span>
                <span>{entry.partOfSpeech}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {entry.level} ({String(entry.cefrTag).replace('-', '–')})
                </span>
                {savedDoc && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="capitalize text-emerald-700 dark:text-emerald-300">
                      {savedDoc.status} ({savedDoc.reviewCount || 0} reviews)
                    </span>
                  </>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="text-2xl sm:text-3xl font-bold text-[#25213D] dark:text-white tracking-tight">
                  {entry.word}
                </h3>
                <PronunciationButton text={entry.word} language={targetLanguage} size="md" />
              </div>

              {entry.pronunciationGuide && (
                <p className="text-xs sm:text-sm font-mono text-[#7655F6] dark:text-[#b8a5ff]">
                  {entry.pronunciationGuide}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <Button
                variant={isSaved ? 'outline' : 'primary'}
                size="sm"
                className="min-h-[44px] px-4"
                disabled={isSaved || isSaving}
                leftIcon={
                  isSaving ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : isSaved ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Bookmark className="w-4 h-4" />
                  )
                }
                onClick={() => handleSaveEntryToBank(entry)}
              >
                {isSaved ? 'Saved in Word Bank' : 'Save Word'}
              </Button>

              {savedDoc && (
                <button
                  type="button"
                  onClick={() => handleDeleteSavedItem(savedDoc)}
                  className="min-h-[44px] px-3 py-2 rounded-xl border border-slate-200 dark:border-[#2B2363] text-xs font-semibold text-slate-500 hover:text-rose-600 hover:border-rose-300 cursor-pointer inline-flex items-center gap-1"
                  aria-label={`Remove ${entry.word} from Word Bank`}
                >
                  <Trash2 className="w-4 h-4" />
                  <span className="hidden sm:inline">Remove</span>
                </button>
              )}

              <Button
                variant="outline"
                size="sm"
                className="min-h-[44px] px-3.5"
                leftIcon={<Sparkles className="w-4 h-4 text-[#7655F6]" />}
                onClick={() => handleExplainMoreWithTeacher(entry)}
              >
                Explain More
              </Button>
            </div>
          </div>

          {vocabActionError && (
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 text-xs text-rose-700 dark:text-rose-200 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
              <span>{vocabActionError}</span>
            </div>
          )}

          {/* Definition + Localized Explanation */}
          <div className="p-4 rounded-xl bg-[#F5F3FF]/70 dark:bg-[#130F35] border border-[#E5E1FA] dark:border-[#2B2363] space-y-2">
            <div className="text-xs font-semibold text-[#7655F6] dark:text-[#b8a5ff]">
              Meaning
            </div>
            <p className="text-sm sm:text-base font-semibold text-[#25213D] dark:text-white leading-relaxed">
              {entry.simpleDefinition}
            </p>
            {curatedNativeMeaning && (
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                {explanationLanguage}: <strong className="text-[#25213D] dark:text-white">{curatedNativeMeaning}</strong>
              </p>
            )}
            <div className="pt-1">
              <button
                type="button"
                onClick={() => handleTranslateEntry(entry)}
                className="min-h-[44px] sm:min-h-[36px] text-xs font-semibold text-[#7655F6] dark:text-[#b8a5ff] hover:underline cursor-pointer"
              >
                {transEntry?.visible
                  ? `Hide ${explanationLanguage} Explanation`
                  : `Translate Definition & Example to ${explanationLanguage}`}
              </button>
              {transEntry && (
                <div className="mt-2">
                  <TranslationBlock
                    entry={transEntry}
                    variant="card"
                    onRetry={() => handleTranslateEntry(entry)}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Examples */}
          {entry.exampleSentences.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Natural Examples
              </h4>
              <div className="space-y-2">
                {entry.exampleSentences.map((sentence, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] flex items-center justify-between gap-2.5"
                  >
                    <p className="text-xs sm:text-sm text-[#25213D] dark:text-slate-100 leading-relaxed">
                      “{sentence}”
                    </p>
                    <PronunciationButton text={sentence} language={targetLanguage} size="sm" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Dialogue if present */}
          {entry.dialogue && entry.dialogue.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                In Conversation
              </h4>
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-1.5 text-xs sm:text-sm">
                {entry.dialogue.map((line, i) => (
                  <p key={i} className="text-slate-700 dark:text-slate-200">
                    <strong className="text-[#25213D] dark:text-white">{line.speaker}:</strong>{' '}
                    {line.text}
                  </p>
                ))}
              </div>
            </div>
          )}

          {/* Collocations, Synonyms & Mistake Watch-out */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            {(entry.commonCollocations.length > 0 || entry.synonyms.length > 0) && (
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-1.5">
                {entry.commonCollocations.length > 0 && (
                  <p className="text-slate-700 dark:text-slate-200">
                    <strong className="text-[#25213D] dark:text-white">Common Phrases:</strong>{' '}
                    {entry.commonCollocations.join(', ')}
                  </p>
                )}
                {entry.synonyms.length > 0 && (
                  <p className="text-slate-600 dark:text-slate-300">
                    <strong className="text-[#25213D] dark:text-white">Similar Words:</strong>{' '}
                    {entry.synonyms.join(', ')}
                    {entry.antonyms.length > 0 ? ` · Opposite: ${entry.antonyms.join(', ')}` : ''}
                  </p>
                )}
              </div>
            )}

            <div className="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-900/40 space-y-1">
              <p className="font-bold text-amber-800 dark:text-amber-300">Watch Out</p>
              <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                {entry.commonMistakeNote}
              </p>
            </div>
          </div>
        </article>

        {/* Signature Word-to-Speaking Studio */}
        <section
          aria-labelledby={`use-word-${entry.id}`}
          className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#18143F] border border-[#7655F6]/35 dark:border-[#7655F6]/45 space-y-4"
        >
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-[#7655F6] dark:text-[#b8a5ff]">
              <Mic className="w-4 h-4 shrink-0" />
              <span>Use This Word (Word-to-Speaking Practice)</span>
            </div>
            <h4
              id={`use-word-${entry.id}`}
              className="text-base sm:text-lg font-bold text-[#25213D] dark:text-white"
            >
              {speakingSetup.speakingPrompt}
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Write your own sentence for real feedback, or record yourself speaking aloud.
            </p>
          </div>

          {/* 1. Type a sentence with target word */}
          <div className="space-y-2.5">
            <label
              htmlFor={`sentence-practice-${entry.id}`}
              className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              Write a sentence using “{entry.word}”
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                id={`sentence-practice-${entry.id}`}
                type="text"
                value={sentenceDraft}
                onChange={e => {
                  setSentenceDraft(e.target.value);
                  if (sentenceLocalCheck) setSentenceLocalCheck(null);
                  if (sentenceEvalNotice) setSentenceEvalNotice(null);
                }}
                placeholder={`Example: ${entry.exampleSentences[0] || `Write a sentence with ${entry.word}...`}`}
                className="flex-1 min-h-[44px] px-3.5 py-2 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-white focus:outline-none focus:border-[#7655F6]"
              />
              <Button
                type="button"
                variant="primary"
                size="sm"
                className="min-h-[44px] bg-[#7655F6] hover:bg-[#6443E5] px-4 shrink-0"
                disabled={sentenceEvalLoading || !sentenceDraft.trim()}
                onClick={() => handleSubmitSentencePractice(entry)}
              >
                {sentenceEvalLoading ? 'Checking...' : 'Check My Sentence'}
              </Button>
            </div>

            {sentenceLocalCheck && (
              <div
                className={`p-3 rounded-xl text-xs flex items-start gap-2 ${
                  sentenceLocalCheck.includesTargetWord && sentenceLocalCheck.isCompleteSentence
                    ? 'bg-emerald-50 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-900/40 text-emerald-800 dark:text-emerald-200'
                    : 'bg-amber-50 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-900/40 text-amber-800 dark:text-amber-200'
                }`}
              >
                {sentenceLocalCheck.includesTargetWord && sentenceLocalCheck.isCompleteSentence ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                )}
                <span>{sentenceLocalCheck.feedback}</span>
              </div>
            )}

            {sentenceEvalNotice && (
              <p className="text-xs text-slate-600 dark:text-slate-300">{sentenceEvalNotice}</p>
            )}

            {sentenceEvalResult && (
              <div className="p-3.5 rounded-xl bg-[#F5F3FF]/70 dark:bg-[#130F35] border border-[#E5E1FA] dark:border-[#2B2363] space-y-1.5 text-xs">
                <div className="flex items-center justify-between gap-2 font-bold text-[#25213D] dark:text-white">
                  <span>Writing Feedback</span>
                  <span className="text-[#7655F6] dark:text-[#b8a5ff] tabular-nums">
                    Score: {sentenceEvalResult.score}/100
                  </span>
                </div>
                {sentenceEvalResult.correctedText && (
                  <p className="text-slate-700 dark:text-slate-200">
                    <strong>Natural phrasing:</strong> “{sentenceEvalResult.correctedText}”
                  </p>
                )}
                {sentenceEvalResult.feedback && (
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    {sentenceEvalResult.feedback}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* 2. Speak aloud with existing SpeakingPracticeWidget */}
          <div className="space-y-2">
            <SpeakingPracticeWidget
              targetPhrase={activeSpeakTarget}
              targetLanguage={targetLanguage}
              nativeLanguage={explanationLanguage}
              userId={userId}
              promptHint={
                sentenceDraft.trim() &&
                sentenceLocalCheck?.isCompleteSentence &&
                sentenceLocalCheck?.includesTargetWord
                  ? 'Practicing aloud using your own sentence above.'
                  : 'Listen to the model phrase, then record yourself saying it clearly.'
              }
              onPracticeEvaluated={async (_score, transcript) => {
                setSpeakingUsageNotice(null);
                const savedOk = await handleRecordWordUsage(
                  entry,
                  'speaking',
                  transcript || activeSpeakTarget
                );
                if (savedOk) {
                  setSpeakingRecordedWord(entry.word);
                } else {
                  setSpeakingRecordedWord(null);
                  setSpeakingUsageNotice(
                    'Pronunciation feedback is ready above, but we could not save spoken usage to your Word Bank right now.'
                  );
                }
              }}
            />

            {speakingRecordedWord === entry.word && (
              <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Recorded spoken practice for “{entry.word}” in your Word Bank.</span>
              </p>
            )}

            {speakingUsageNotice && (
              <p className="text-xs text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{speakingUsageNotice}</span>
              </p>
            )}
          </div>
        </section>
      </div>
    );
  };

  return (
    <div className="max-w-5xl mx-auto w-full space-y-5">
      {/* Header + Mode Strip */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-[#E5E1FA] dark:border-[#2B2363] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            {onBackToLearn && (
              <button
                type="button"
                onClick={onBackToLearn}
                className="mb-1 min-h-[44px] sm:min-h-[32px] pr-2 text-xs font-semibold text-[#7655F6] dark:text-[#b8a5ff] hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Learn</span>
              </button>
            )}
            <h2 className="text-xl sm:text-2xl font-bold text-[#25213D] dark:text-white tracking-tight">
              Vocabulary Builder
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 tabular-nums">
              Discover words for your {academyLevel} ({levelMeta.cefrDisplay}) level, use them in sentences &amp; speaking, and review with spaced repetition.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {onOpenAddWordModal && (
              <Button
                variant="outline"
                size="sm"
                className="min-h-[44px] px-3.5"
                leftIcon={<Plus className="w-4 h-4 text-[#7655F6]" />}
                onClick={onOpenAddWordModal}
              >
                Add Custom Word
              </Button>
            )}
          </div>
        </div>

        {/* Navigation Strip */}
        <nav
          aria-label="Vocabulary sections"
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5"
        >
          {(
            [
              { id: 'home', label: 'Vocabulary Home' },
              { id: 'learn', label: 'Learn New Words' },
              {
                id: 'review',
                label:
                  metrics.dueForReviewCount > 0
                    ? `Review Words (${metrics.dueForReviewCount})`
                    : 'Review Words',
              },
              { id: 'bank', label: `My Word Bank (${metrics.totalSaved})` },
              { id: 'topics', label: 'Explore Topics (20)' },
              { id: 'az', label: 'A–Z Browse' },
            ] as Array<{ id: VocabularyBuilderSubtab; label: string }>
          ).map(tab => {
            const active = subtab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setSelectedEntry(null);
                  resetDetailPracticeState();
                  setSubtab(tab.id);
                }}
                className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap border transition-colors cursor-pointer shrink-0 ${
                  active
                    ? 'bg-[#7655F6] text-white border-[#7655F6]'
                    : 'bg-slate-50 dark:bg-[#130F35] border-slate-200 dark:border-[#2B2363] text-slate-700 dark:text-slate-200 hover:border-[#7655F6]/60'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Word Detail Focus Mode (if user selected a word from Search / Topics / A–Z / Bank) */}
      {selectedEntry ? (
        renderWordDetailView(selectedEntry, true)
      ) : (
        <>
          {/* ============================================================ */}
          {/* TAB 1: VOCABULARY HOME (SEARCH + 4 MODES + HONEST METRICS)   */}
          {/* ============================================================ */}
          {subtab === 'home' && (
            <div className="space-y-6">
              {/* A. Search Any Word or Phrase */}
              <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-[#E5E1FA] dark:border-[#2B2363] space-y-3">
                <label
                  htmlFor="vocab-home-search"
                  className="block text-sm font-bold text-[#25213D] dark:text-white"
                >
                  Search Any Word or Phrase
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    id="vocab-home-search"
                    type="text"
                    value={searchQuery}
                    onChange={e => {
                      setSearchQuery(e.target.value);
                      setShowAllSearchResults(false);
                    }}
                    placeholder="Search words, meanings, collocations, or saved notes (e.g. commute, prioritize, routine)..."
                    className="w-full min-h-[46px] pl-10 pr-4 py-2 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-white focus:outline-none focus:border-[#7655F6]"
                  />
                </div>

                {searchQuery.trim().length > 0 && (
                  <div className="pt-2 space-y-3">
                    {homeSearchResults.length === 0 ? (
                      <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="space-y-0.5 text-xs">
                          <p className="font-semibold text-[#25213D] dark:text-white">
                            No verified catalog entry matched “{searchQuery.trim()}”.
                          </p>
                          <p className="text-slate-600 dark:text-slate-300">
                            Ask AI Teacher for an accurate definition and examples, or add it as a custom word.
                          </p>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          className="min-h-[44px] sm:min-h-[40px] shrink-0"
                          leftIcon={<Sparkles className="w-4 h-4 text-[#7655F6]" />}
                          onClick={() =>
                            onAskAITeacher(
                              `Explain the meaning, pronunciation, and two natural examples of "${searchQuery.trim()}" for my ${levelMeta.legacyLearnLevel} level, with notes in ${explanationLanguage}.`
                            )
                          }
                        >
                          Ask AI Teacher
                        </Button>
                      </div>
                    ) : (
                      <>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                          {(showAllSearchResults
                            ? homeSearchResults
                            : homeSearchResults.slice(0, 8)
                          ).map(entry => {
                            const saved = Boolean(getSavedItemForEntry(entry));
                            return (
                              <button
                                key={entry.id}
                                type="button"
                                onClick={() => handleOpenWordDetail(entry)}
                                className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] hover:border-[#7655F6] text-left flex items-start justify-between gap-3 cursor-pointer transition-colors"
                              >
                                <div className="min-w-0 space-y-0.5">
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm font-bold text-[#25213D] dark:text-white">
                                      {entry.word}
                                    </span>
                                    <span className="text-[11px] font-mono text-[#7655F6] dark:text-[#b8a5ff]">
                                      {entry.cefrTag}
                                    </span>
                                    {saved && (
                                      <CheckCircle2
                                        className="w-3.5 h-3.5 text-emerald-600 shrink-0"
                                        aria-label="Saved in Word Bank"
                                      />
                                    )}
                                  </div>
                                  <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                                    {entry.simpleDefinition}
                                  </p>
                                </div>
                                <ArrowRight className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                              </button>
                            );
                          })}
                        </div>
                        {homeSearchResults.length > 8 && !showAllSearchResults && (
                          <button
                            type="button"
                            onClick={() => setShowAllSearchResults(true)}
                            className="text-xs font-semibold text-[#7655F6] dark:text-[#b8a5ff] hover:underline cursor-pointer"
                          >
                            Show all {homeSearchResults.length} results
                          </button>
                        )}
                      </>
                    )}
                  </div>
                )}
              </div>

              {/* B. Core Actions Grid: Learn New, Review Words, My Word Bank, Explore Topics */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* 1. Learn New Words (Personalized & Adaptive) */}
                <article className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-[#E5E1FA] dark:border-[#2B2363] flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-base sm:text-lg font-bold text-[#25213D] dark:text-white">
                          Learn New Words
                        </h3>
                        <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
                          {personalizedPlan.reason}
                        </p>
                      </div>
                      <BookOpen className="w-5 h-5 text-[#7655F6] shrink-0" />
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      {(
                        [
                          { id: 'short', label: 'Quick · 4 words' },
                          { id: 'standard', label: 'Standard · 7 words' },
                          { id: 'extended', label: 'Extended · 10 words' },
                        ] as const
                      ).map(opt => {
                        const isSelected = personalizedPlan.sessionSizePreset === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setSessionPreset(opt.id)}
                            className={`min-h-[44px] sm:min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                              isSelected
                                ? 'bg-[#F5F3FF] dark:bg-[#221B54] border-[#7655F6] text-[#5B3BD6] dark:text-[#C4B5FD]'
                                : 'bg-slate-50 dark:bg-[#130F35] border-slate-200 dark:border-[#2B2363] text-slate-600 dark:text-slate-300'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <Button
                    variant="primary"
                    size="md"
                    className="min-h-[44px] w-full justify-between px-4 bg-[#7655F6] hover:bg-[#6443E5]"
                    rightIcon={<ArrowRight className="w-4 h-4" />}
                    onClick={() => startLearnNewSession(personalizedPlan.sessionSizePreset, 'all')}
                  >
                    Start Word Session ({personalizedPlan.entries.length} words)
                  </Button>
                </article>

                {/* 2. Review Words (Spaced Repetition SM-2) */}
                <article className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200/90 dark:border-[#2B2363] flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-base sm:text-lg font-bold text-[#25213D] dark:text-white">
                          Review Words
                        </h3>
                        <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
                          {metrics.dueForReviewCount > 0
                            ? `${metrics.dueForReviewCount} saved ${
                                metrics.dueForReviewCount === 1 ? 'word is' : 'words are'
                              } due for spaced-repetition recall.`
                            : metrics.totalSaved > 0
                            ? `All ${metrics.totalSaved} saved words are up to date. Practice anytime with flashcards or quizzes.`
                            : 'Practice level-matched vocabulary now, or save words to build your spaced-repetition queue.'}
                        </p>
                      </div>
                      <RefreshCw className="w-5 h-5 text-[#7655F6] shrink-0" />
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    size="md"
                    className="min-h-[44px] w-full justify-between px-4 border-slate-200 dark:border-[#2B2363] hover:border-[#7655F6] text-[#25213D] dark:text-white"
                    rightIcon={<ArrowRight className="w-4 h-4 text-[#7655F6]" />}
                    onClick={() => {
                      setReviewDueOnly(metrics.dueForReviewCount > 0);
                      setSubtab('review');
                    }}
                  >
                    {metrics.dueForReviewCount > 0
                      ? `Review Due Words (${metrics.dueForReviewCount})`
                      : 'Open Vocabulary Review'}
                  </Button>
                </article>

                {/* 3. My Word Bank */}
                <article className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200/90 dark:border-[#2B2363] flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-base sm:text-lg font-bold text-[#25213D] dark:text-white">
                          My Word Bank
                        </h3>
                        <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed tabular-nums">
                          {metrics.totalSaved > 0
                            ? `${metrics.totalSaved} saved · ${metrics.masteredCount} mastered · ${metrics.usedInSpeakingOrSentencesCount} used in speaking or sentences.`
                            : 'Your personal notebook for words saved from lessons, AI Teacher, or custom notes.'}
                        </p>
                      </div>
                      <Layers className="w-5 h-5 text-[#7655F6] shrink-0" />
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    size="md"
                    className="min-h-[44px] w-full justify-between px-4 border-slate-200 dark:border-[#2B2363] hover:border-[#7655F6] text-[#25213D] dark:text-white"
                    rightIcon={<ArrowRight className="w-4 h-4 text-[#7655F6]" />}
                    onClick={() => setSubtab('bank')}
                  >
                    Open Word Bank ({metrics.totalSaved})
                  </Button>
                </article>

                {/* 4. Explore Topics + Secondary A-Z */}
                <article className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200/90 dark:border-[#2B2363] flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-base sm:text-lg font-bold text-[#25213D] dark:text-white">
                          Explore Topics
                        </h3>
                        <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
                          20 curated topics from Everyday English, Travel, and Work to Phrasal Verbs and Collocations.
                        </p>
                      </div>
                      <Compass className="w-5 h-5 text-[#7655F6] shrink-0" />
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="md"
                      className="min-h-[44px] flex-1 justify-between px-4 border-slate-200 dark:border-[#2B2363] hover:border-[#7655F6] text-[#25213D] dark:text-white"
                      rightIcon={<ArrowRight className="w-4 h-4 text-[#7655F6]" />}
                      onClick={() => setSubtab('topics')}
                    >
                      Browse 20 Topics
                    </Button>
                    <button
                      type="button"
                      onClick={() => setSubtab('az')}
                      className="min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-[#2B2363] hover:border-[#7655F6] text-xs font-semibold text-[#25213D] dark:text-slate-200 cursor-pointer whitespace-nowrap"
                    >
                      A–Z List
                    </button>
                  </div>
                </article>
              </div>

              {/* C. Honest Vocabulary Progress Metrics */}
              <section
                aria-labelledby="vocab-metrics-heading"
                className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200/90 dark:border-[#2B2363] space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3
                    id="vocab-metrics-heading"
                    className="text-sm font-bold text-[#25213D] dark:text-white"
                  >
                    Your Vocabulary Progress
                  </h3>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Mastery updates only after genuine recall reviews — never just for viewing a word.
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/70 dark:border-[#2B2363]">
                    <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      Words Saved
                    </div>
                    <div className="text-xl font-bold text-[#25213D] dark:text-white tabular-nums mt-0.5">
                      {metrics.totalSaved}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/70 dark:border-[#2B2363]">
                    <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      Practiced
                    </div>
                    <div className="text-xl font-bold text-[#25213D] dark:text-white tabular-nums mt-0.5">
                      {metrics.practicedCount}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/70 dark:border-[#2B2363]">
                    <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      Mastered
                    </div>
                    <div className="text-xl font-bold text-emerald-700 dark:text-emerald-300 tabular-nums mt-0.5">
                      {metrics.masteredCount}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/70 dark:border-[#2B2363]">
                    <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      Needs Practice
                    </div>
                    <div className="text-xl font-bold text-amber-700 dark:text-amber-300 tabular-nums mt-0.5">
                      {metrics.needingPracticeCount}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/70 dark:border-[#2B2363] col-span-2 sm:col-span-1">
                    <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      Used in Speaking / Sentences
                    </div>
                    <div className="text-xl font-bold text-[#7655F6] dark:text-[#b8a5ff] tabular-nums mt-0.5">
                      {metrics.usedInSpeakingOrSentencesCount}
                    </div>
                  </div>
                </div>
              </section>
            </div>
          )}

          {/* ============================================================ */}
          {/* TAB 2: LEARN NEW WORDS (FOCUSED GUIDED SESSION)              */}
          {/* ============================================================ */}
          {subtab === 'learn' && (
            <div className="space-y-4">
              {learnSessionComplete || personalizedPlan.entries.length === 0 ? (
                <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#18143F] border border-[#E5E1FA] dark:border-[#2B2363] text-center space-y-4">
                  <CheckCircle2 className="w-11 h-11 text-emerald-600 mx-auto" />
                  <h3 className="text-xl font-bold text-[#25213D] dark:text-white">
                    {personalizedPlan.entries.length === 0
                      ? 'All words in this filter are already mastered'
                      : 'Word Session Complete'}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                    {personalizedPlan.entries.length === 0
                      ? 'Switch topic filter or review your saved Word Bank to keep recall fresh.'
                      : `You explored ${personalizedPlan.entries.length} words (${sessionSavedWords.length} saved, ${sessionUsedWords.length} used in sentences or speaking).`}
                  </p>
                  <div className="flex flex-wrap justify-center gap-2.5 pt-1">
                    <Button
                      variant="primary"
                      size="md"
                      className="min-h-[44px] bg-[#7655F6] hover:bg-[#6443E5]"
                      onClick={() => startLearnNewSession(personalizedPlan.sessionSizePreset, 'all')}
                    >
                      Start Another Session
                    </Button>
                    <Button
                      variant="outline"
                      size="md"
                      className="min-h-[44px]"
                      onClick={() => setSubtab('review')}
                    >
                      Practice Review
                    </Button>
                    <Button
                      variant="ghost"
                      size="md"
                      className="min-h-[44px]"
                      onClick={() => setSubtab('home')}
                    >
                      Vocabulary Home
                    </Button>
                  </div>
                </div>
              ) : (
                (() => {
                  const safeIdx = Math.min(learnCardIndex, personalizedPlan.entries.length - 1);
                  const currentWord = personalizedPlan.entries[safeIdx];
                  return (
                    <div className="space-y-4">
                      <div className="p-4 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] flex flex-wrap items-center justify-between gap-3">
                        <div className="text-xs font-semibold text-slate-600 dark:text-slate-300 tabular-nums">
                          Word {safeIdx + 1} of {personalizedPlan.entries.length} ·{' '}
                          <span className="text-[#7655F6] dark:text-[#b8a5ff]">
                            {personalizedPlan.reason}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            className="min-h-[44px] sm:min-h-[40px]"
                            disabled={safeIdx === 0}
                            onClick={() => {
                              resetDetailPracticeState();
                              setLearnCardIndex(i => Math.max(0, i - 1));
                            }}
                          >
                            Previous
                          </Button>
                          <Button
                            variant="primary"
                            size="sm"
                            className="min-h-[44px] sm:min-h-[40px] bg-[#7655F6] hover:bg-[#6443E5]"
                            rightIcon={<ArrowRight className="w-4 h-4" />}
                            onClick={() => {
                              resetDetailPracticeState();
                              if (safeIdx < personalizedPlan.entries.length - 1) {
                                setLearnCardIndex(i => i + 1);
                              } else {
                                setLearnSessionComplete(true);
                              }
                            }}
                          >
                            {safeIdx < personalizedPlan.entries.length - 1
                              ? 'Next Word'
                              : 'Finish Session'}
                          </Button>
                        </div>
                      </div>

                      {renderWordDetailView(currentWord, false)}
                    </div>
                  );
                })()
              )}
            </div>
          )}

          {/* ============================================================ */}
          {/* TAB 3: REVIEW WORDS (INTEGRATED SM-2 SPACED REPETITION)      */}
          {/* ============================================================ */}
          {subtab === 'review' && (
            <div className="space-y-4 max-w-3xl mx-auto">
              <div className="p-4 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {(
                    [
                      { id: 'mixed', label: 'Mixed Quiz' },
                      { id: 'flashcard', label: 'Flashcards' },
                      { id: 'multiple_choice', label: 'Multiple Choice' },
                    ] as const
                  ).map(opt => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setReviewFormat(opt.id);
                        setReviewRefreshKey(k => k + 1);
                      }}
                      className={`min-h-[44px] sm:min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                        reviewFormat === opt.id
                          ? 'bg-[#7655F6] text-white border-[#7655F6]'
                          : 'bg-slate-50 dark:bg-[#130F35] border-slate-200 dark:border-[#2B2363] text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}

                  {metrics.dueForReviewCount > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setReviewDueOnly(prev => !prev);
                        setReviewRefreshKey(k => k + 1);
                      }}
                      className={`min-h-[44px] sm:min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                        reviewDueOnly
                          ? 'bg-amber-500 text-white border-amber-500'
                          : 'bg-slate-50 dark:bg-[#130F35] border-slate-200 dark:border-[#2B2363] text-amber-700 dark:text-amber-300'
                      }`}
                    >
                      Due Only ({metrics.dueForReviewCount})
                    </button>
                  )}
                </div>

                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {reviewQuizData.usesSavedWords
                    ? 'Reviewing your saved Word Bank (SM-2)'
                    : `Practicing ${academyLevel} starter deck`}
                </span>
              </div>

              {reviewPersistError && (
                <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 text-xs text-amber-800 dark:text-amber-200 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>{reviewPersistError}</span>
                </div>
              )}

              <PracticeMode
                key={`${reviewFormat}_${reviewDueOnly}_${reviewRefreshKey}_${reviewQuizData.items
                  .map(i => i.id)
                  .join(',')}`}
                items={reviewQuizData.items}
                targetLanguageCode={targetLanguageCode}
                onComplete={async (score, results) => {
                  setReviewPersistError(null);
                  if (!isAuthenticated) return;
                  let hadPersistenceFailure = false;
                  if (reviewQuizData.usesSavedWords) {
                    for (const r of results) {
                      const vocabItem = scopedVocabulary.find(v => v.id === r.itemId);
                      if (vocabItem) {
                        const schedule = calculateNextReviewSchedule(
                          vocabItem.reviewCount,
                          vocabItem.intervalDays,
                          vocabItem.easeFactor,
                          r.quality
                        );
                        try {
                          await updateUserVocabulary(userId, vocabItem.id, {
                            reviewCount: schedule.newReviewCount,
                            correctCount: (vocabItem.correctCount || 0) + (r.quality >= 1 ? 1 : 0),
                            incorrectCount: (vocabItem.incorrectCount || 0) + (r.quality === 0 ? 1 : 0),
                            intervalDays: schedule.newIntervalDays,
                            easeFactor: schedule.newEaseFactor,
                            status: schedule.newStatus,
                            nextReviewAt: schedule.nextReviewDate.toISOString(),
                            lastReviewedAt: new Date().toISOString(),
                          });
                        } catch {
                          hadPersistenceFailure = true;
                        }
                      }
                    }
                  }
                  const totalQ = reviewQuizData.items.length || 1;
                  const pct = Math.round((score / totalQ) * 100);
                  try {
                    await recordQuizResult(userId, {
                      quizType: reviewFormat === 'flashcard' ? 'flashcards' : 'multiple_choice',
                      language: targetLanguageCode || targetLanguage,
                      totalQuestions: totalQ,
                      correctCount: score,
                      scorePercentage: pct,
                    });
                  } catch {
                    hadPersistenceFailure = true;
                  }
                  try {
                    await recordLearningSession(userId, {
                      language: targetLanguage,
                      level: levelMeta.legacyLearnLevel,
                      topic:
                        reviewDueOnly && metrics.dueForReviewCount > 0
                          ? 'Due Vocabulary Review'
                          : 'Vocabulary Builder Review',
                      activityType: 'vocab_quiz',
                      messageCount: totalQ,
                      summary: `Reviewed ${totalQ} words: ${score}/${totalQ} (${pct}%).`,
                    });
                  } catch {
                    hadPersistenceFailure = true;
                  }
                  if (hadPersistenceFailure) {
                    setReviewPersistError(
                      'Your review finished, but part of your review history could not be saved right now.'
                    );
                  }
                }}
                onExit={() => setSubtab('home')}
              />
            </div>
          )}

          {/* ============================================================ */}
          {/* TAB 4: MY WORD BANK (SAVED VOCABULARY + CRUD)                */}
          {/* ============================================================ */}
          {subtab === 'bank' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={bankSearch}
                    onChange={e => setBankSearch(e.target.value)}
                    placeholder="Search your saved words, meanings, or personal notes..."
                    className="w-full min-h-[44px] pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-white focus:outline-none focus:border-[#7655F6]"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    aria-label="Filter saved words by status"
                    value={bankStatusFilter}
                    onChange={e => setBankStatusFilter(e.target.value as any)}
                    className="min-h-[44px] px-3 py-2 text-xs font-semibold rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-white"
                  >
                    <option value="all">All Statuses</option>
                    <option value="due">Due for Review ({metrics.dueForReviewCount})</option>
                    <option value="learning">Learning</option>
                    <option value="reviewed">Reviewed</option>
                    <option value="mastered">Mastered</option>
                  </select>

                  {metrics.dueForReviewCount > 0 && (
                    <Button
                      variant="primary"
                      size="sm"
                      className="min-h-[44px] bg-[#7655F6] hover:bg-[#6443E5]"
                      onClick={() => {
                        setReviewDueOnly(true);
                        setSubtab('review');
                      }}
                    >
                      Review Due ({metrics.dueForReviewCount})
                    </Button>
                  )}
                </div>
              </div>

              {vocabActionError && (
                <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 text-xs text-rose-700 dark:text-rose-200 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>{vocabActionError}</span>
                </div>
              )}

              {bankFilteredItems.length === 0 ? (
                <div className="p-8 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-center space-y-3">
                  <BookOpen className="w-10 h-10 text-[#7655F6] mx-auto" />
                  <h3 className="text-base font-bold text-[#25213D] dark:text-white">
                    {scopedVocabulary.length === 0 ? 'Your Word Bank is empty' : 'No matching saved words'}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                    Save words from Learn New Words, lessons, or AI Teacher replies to build your spaced-repetition review deck.
                  </p>
                  <div className="flex flex-wrap justify-center gap-2">
                    <Button
                      variant="primary"
                      size="sm"
                      className="min-h-[44px] bg-[#7655F6] hover:bg-[#6443E5]"
                      onClick={() => startLearnNewSession()}
                    >
                      Learn New Words
                    </Button>
                    {onOpenAddWordModal && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="min-h-[44px]"
                        leftIcon={<Plus className="w-4 h-4" />}
                        onClick={onOpenAddWordModal}
                      >
                        Add Custom Word
                      </Button>
                    )}
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {bankFilteredItems.map(item => {
                    const matchedCatalogEntry =
                      unifiedCatalog.find(
                        e => e.normalizedWord === normalizeVocabWordKey(item.wordOrPhrase)
                      ) || null;
                    const usageTotal =
                      Number(item.usedInSentenceCount || 0) + Number(item.usedInSpeakingCount || 0);

                    return (
                      <div
                        key={item.id}
                        className="p-4 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] flex flex-col justify-between gap-3"
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                            <span className="font-semibold text-[#7655F6] dark:text-[#b8a5ff]">
                              {item.partOfSpeech || 'word'}
                              {item.level ? ` · ${item.level}` : ''}
                            </span>
                            <span className="capitalize font-semibold">
                              {item.status} · {item.reviewCount || 0} reviews
                              {usageTotal > 0 ? ` · Used ${usageTotal}x` : ''}
                            </span>
                          </div>

                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <h4 className="text-base font-bold text-[#25213D] dark:text-white break-words">
                                {item.wordOrPhrase}
                              </h4>
                              {item.pronunciation && (
                                <p className="text-xs font-mono text-[#7655F6] dark:text-[#b8a5ff]">
                                  {item.pronunciation}
                                </p>
                              )}
                            </div>
                            <PronunciationButton
                              text={item.wordOrPhrase}
                              language={targetLanguage}
                              size="sm"
                            />
                          </div>

                          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                            {item.meaning}
                          </p>
                          {item.exampleSentence && (
                            <p className="text-xs italic text-slate-500 dark:text-slate-400">
                              “{item.exampleSentence}”
                            </p>
                          )}
                        </div>

                        <div className="pt-2 border-t border-slate-100 dark:border-[#2B2363] flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              handleOpenWordDetail(
                                matchedCatalogEntry || buildFallbackCatalogEntryFromSavedItem(item)
                              );
                            }}
                            className="min-h-[44px] sm:min-h-[40px] text-xs font-semibold text-[#7655F6] dark:text-[#b8a5ff] hover:underline cursor-pointer"
                          >
                            Practice &amp; Speak →
                          </button>

                          <div className="flex items-center gap-1">
                            {onEditVocabWord && (
                              <button
                                type="button"
                                onClick={() => onEditVocabWord(item)}
                                className="min-w-[44px] min-h-[44px] sm:min-w-[40px] sm:min-h-[40px] flex items-center justify-center rounded-lg text-slate-400 hover:text-[#25213D] dark:hover:text-white cursor-pointer"
                                aria-label={`Edit ${item.wordOrPhrase}`}
                              >
                                <Edit2 className="w-4 h-4" />
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => handleDeleteSavedItem(item)}
                              className="min-w-[44px] min-h-[44px] sm:min-w-[40px] sm:min-h-[40px] flex items-center justify-center rounded-lg text-slate-400 hover:text-rose-500 cursor-pointer"
                              aria-label={`Delete ${item.wordOrPhrase}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* ============================================================ */}
          {/* TAB 5: EXPLORE TOPICS (20 CURATED CATEGORIES)                */}
          {/* ============================================================ */}
          {subtab === 'topics' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
              <div className="lg:col-span-5 p-3 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-1.5 max-h-[540px] overflow-y-auto">
                {categoriesWithCounts.map(cat => {
                  const isActive = selectedTopicId === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedTopicId(cat.id)}
                      className={`w-full min-h-[52px] px-3.5 py-2.5 rounded-xl text-left border flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                        isActive
                          ? 'bg-[#F5F3FF] dark:bg-[#221B54] border-[#7655F6] text-[#25213D] dark:text-white'
                          : 'bg-slate-50 dark:bg-[#130F35] border-transparent hover:border-[#7655F6]/40 text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-bold truncate">
                          {cat.order}. {cat.title}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                          {cat.levelFocus.join(' / ')} · {cat.entryCount} words
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-7 p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-4">
                {(() => {
                  const activeCat = categoriesWithCounts.find(c => c.id === selectedTopicId);
                  return (
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-[#2B2363]">
                      <div className="space-y-0.5">
                        <h3 className="text-base sm:text-lg font-bold text-[#25213D] dark:text-white">
                          {activeCat?.title}
                        </h3>
                        <p className="text-xs text-slate-600 dark:text-slate-300">
                          {activeCat?.description}
                        </p>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        className="min-h-[44px] sm:min-h-[40px] shrink-0"
                        onClick={() => startLearnNewSession('standard', selectedTopicId)}
                      >
                        Practice Topic
                      </Button>
                    </div>
                  );
                })()}

                <div className="space-y-2.5">
                  {topicEntries.map(entry => {
                    const saved = Boolean(getSavedItemForEntry(entry));
                    return (
                      <button
                        key={entry.id}
                        type="button"
                        onClick={() => handleOpenWordDetail(entry)}
                        className="w-full p-3.5 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] hover:border-[#7655F6] text-left flex items-center justify-between gap-3 cursor-pointer transition-colors"
                      >
                        <div className="min-w-0 space-y-0.5">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-[#25213D] dark:text-white">
                              {entry.word}
                            </span>
                            <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                              {entry.pronunciationGuide}
                            </span>
                            {saved && (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            )}
                          </div>
                          <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-1">
                            {entry.simpleDefinition}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ============================================================ */}
          {/* TAB 6: OPTIONAL SECONDARY A–Z BROWSE (PAGINATED)             */}
          {/* ============================================================ */}
          {subtab === 'az' && (
            <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-[#25213D] dark:text-white flex items-center gap-2">
                    <Grid className="w-4 h-4 text-[#7655F6]" />
                    <span>A–Z Word Discovery</span>
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    Optional alphabetical browser across curated English vocabulary with CEFR filtering.
                  </p>
                </div>

                <select
                  aria-label="Filter A-Z words by CEFR level"
                  value={azLevelFilter}
                  onChange={e => {
                    setAzLevelFilter(e.target.value as any);
                    setAzVisibleCount(AZ_PAGE_SIZE);
                  }}
                  className="min-h-[44px] sm:min-h-[40px] px-3 py-1.5 text-xs font-semibold rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-white"
                >
                  <option value="All">All Levels</option>
                  <option value="Beginner">Beginner (A1–A2)</option>
                  <option value="Intermediate">Intermediate (B1–B2)</option>
                  <option value="Advanced">Advanced (C1–C2)</option>
                  <option value="A1">A1</option>
                  <option value="A2">A2</option>
                  <option value="B1">B1</option>
                  <option value="B2">B2</option>
                  <option value="C1">C1</option>
                  <option value="C2">C2</option>
                </select>
              </div>

              {/* Letter Selector */}
              <div className="flex flex-wrap gap-1.5">
                {['ALL', ...availableLetters].map(letter => (
                  <button
                    key={letter}
                    type="button"
                    onClick={() => {
                      setAzLetter(letter);
                      setAzVisibleCount(AZ_PAGE_SIZE);
                    }}
                    className={`min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] px-2.5 rounded-lg text-xs font-bold border cursor-pointer ${
                      azLetter === letter
                        ? 'bg-[#7655F6] text-white border-[#7655F6]'
                        : 'bg-slate-50 dark:bg-[#130F35] border-slate-200 dark:border-[#2B2363] text-slate-700 dark:text-slate-200 hover:border-[#7655F6]'
                    }`}
                  >
                    {letter === 'ALL' ? 'All' : letter}
                  </button>
                ))}
              </div>

              {azFilteredEntries.length === 0 ? (
                <p className="text-xs text-slate-500 dark:text-slate-400 py-4 text-center">
                  No words match this letter and CEFR filter. Try “All Levels” or another letter.
                </p>
              ) : (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {azFilteredEntries.slice(0, azVisibleCount).map(entry => {
                      const saved = Boolean(getSavedItemForEntry(entry));
                      return (
                        <button
                          key={entry.id}
                          type="button"
                          onClick={() => handleOpenWordDetail(entry)}
                          className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] hover:border-[#7655F6] text-left flex items-start justify-between gap-3 cursor-pointer"
                        >
                          <div className="min-w-0 space-y-0.5">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-bold text-[#25213D] dark:text-white">
                                {entry.word}
                              </span>
                              <span className="text-[11px] font-mono text-[#7655F6] dark:text-[#b8a5ff]">
                                {entry.cefrTag}
                              </span>
                              {saved && (
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                              )}
                            </div>
                            <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                              {entry.simpleDefinition}
                            </p>
                          </div>
                          <ArrowRight className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                        </button>
                      );
                    })}
                  </div>

                  {azFilteredEntries.length > azVisibleCount && (
                    <div className="flex justify-center pt-1">
                      <Button
                        variant="outline"
                        size="sm"
                        className="min-h-[44px] sm:min-h-[40px]"
                        onClick={() => setAzVisibleCount(c => c + AZ_PAGE_SIZE)}
                      >
                        Load More ({azFilteredEntries.length - azVisibleCount} remaining)
                      </Button>
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
};
