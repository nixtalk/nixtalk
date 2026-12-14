import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  BookmarkCheck,
  BookmarkPlus,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Edit3,
  Eye,
  EyeOff,
  Headphones,
  HelpCircle,
  Languages,
  Layers,
  ListChecks,
  Loader2,
  MessageSquare,
  RotateCcw,
  Sparkles,
  Square,
  Target,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  AcademyCourseLevelId,
  GrammarTopicDefinition,
  ThirtyDayAudioQuestion,
  ThirtyDayDayPlan,
  ThirtyDayFullDayContent,
  ThirtyDayInteractiveExercise,
  ThirtyDayReadingQuestion,
  ThirtyDayWritingActivityType,
} from '../../types/englishAcademy';
import { MessageTranslationUiEntry } from '../../types';
import { Button } from '../common/Button';
import { PronunciationButton } from '../common/PronunciationButton';
import { TranslationBlock } from '../common/TranslationBlock';
import { SpeakingPracticeWidget } from './SpeakingPracticeWidget';
import { translateText } from '../../lib/translationService';
import { computeContentHash } from '../../lib/translationPolicy';
import { speak, stopPlayback } from '../../lib/pronunciationService';
import { ACADEMY_COURSE_IDS } from '../../lib/englishAcademyCurriculum';
import {
  buildAcademyProgressDocId,
  recordAcademyQuizAttempt,
} from '../../lib/englishAcademyService';
import { TestAttemptRecord } from '../../lib/learningService';
import {
  buildStructuredFeedback,
  buildWordChipsForSentence,
  checkInteractiveAnswer,
} from '../../lib/interactivePracticeEngine';
import { loadThirtyDayContent } from '../../lib/thirtyDayCourseLoader';

export interface ThirtyDayLessonViewProps {
  day: ThirtyDayDayPlan;
  linkedGrammarTopics: GrammarTopicDefinition[];
  userId: string;
  selectedLevel?: AcademyCourseLevelId;
  explanationLanguage: string;
  explanationLanguageCode: string;
  completionStatus: 'not_started' | 'in_progress' | 'completed';
  testAttempts?: TestAttemptRecord[];
  courseProgressEntry?: Record<string, any>;
  onBack: () => void;
  onToggleCompleted: (nextStatus: 'completed' | 'in_progress') => Promise<void>;
  onAskCoach: (topicPrompt: string, level: AcademyCourseLevelId) => void;
  onOpenWritingEvaluator?: (
    promptTitle: string,
    activityType?: ThirtyDayWritingActivityType
  ) => void;
  onOpenGrammarTopic?: (topicId: string) => void;
  onQuickSaveVocabWord?: (word: string, meaning: string, example?: string) => Promise<void>;
  onQuizRecorded?: (docId: string, patch: Record<string, any>) => void;
  previousLesson?: { id: string; title: string } | null;
  nextLesson?: { id: string; title: string } | null;
  onSelectLesson?: (lessonId: string) => void;
}

type LessonSectionTab =
  | 'overview'
  | 'vocab'
  | 'dialogue'
  | 'listening_reading'
  | 'writing'
  | 'practice_quiz'
  | 'review';

const LESSON_TABS: Array<{ id: LessonSectionTab; label: string; shortLabel: string }> = [
  { id: 'overview', label: '1. Lesson & Grammar', shortLabel: 'Lesson' },
  { id: 'vocab', label: '2. Vocabulary & Phrases', shortLabel: 'Vocab' },
  { id: 'dialogue', label: '3. Dialogue & Speaking', shortLabel: 'Speaking' },
  { id: 'listening_reading', label: '4. Listening & Reading', shortLabel: 'Listen & Read' },
  { id: 'writing', label: '5. Writing & Guided', shortLabel: 'Writing' },
  { id: 'practice_quiz', label: '6. Exercises & Quiz', shortLabel: 'Practice & Quiz' },
  { id: 'review', label: '7. Mistakes & Review', shortLabel: 'Review' },
];

const LEVEL_TABS: Array<{ id: AcademyCourseLevelId; label: string; cefr: string }> = [
  { id: 'Beginner', label: 'Beginner', cefr: 'A1–A2' },
  { id: 'Intermediate', label: 'Intermediate', cefr: 'B1–B2' },
  { id: 'Advanced', label: 'Advanced', cefr: 'C1–C2' },
];

const WRITING_TYPE_LABELS: Record<ThirtyDayWritingActivityType, string> = {
  sentence: 'Sentence Writing',
  paragraph: 'Paragraph Writing',
  journal: 'Daily Journal',
  descriptive: 'Descriptive Writing',
  email: 'Email Writing',
  essay: 'Short Essay',
  grammar_correction: 'Grammar Rewrite',
};

const EXERCISE_TYPE_LABELS: Record<ThirtyDayInteractiveExercise['type'], string> = {
  multiple_choice: 'Multiple Choice',
  fill_in_blank: 'Fill in the Blank',
  sentence_correction: 'Sentence Correction',
  reorder_words: 'Word Order Practice',
  identify_form: 'Identify Form',
  matching: 'Matching Pairs',
  dialogue_completion: 'Dialogue Completion',
  short_writing: 'Short Writing',
};

function deterministicHash(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function seededShuffle<T>(items: T[], seed: string): T[] {
  const arr = [...items];
  let state = deterministicHash(seed) || 1;
  for (let i = arr.length - 1; i > 0; i--) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const j = state % (i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  if (arr.length > 1 && arr.every((val, idx) => val === items[idx])) {
    const first = arr.shift()!;
    arr.push(first);
  }
  return arr;
}

function countWords(text: string): number {
  return (text || '').trim().split(/\s+/).filter(Boolean).length;
}

export const ThirtyDayLessonView: React.FC<ThirtyDayLessonViewProps> = ({
  day,
  linkedGrammarTopics,
  userId,
  selectedLevel,
  explanationLanguage,
  explanationLanguageCode,
  completionStatus,
  testAttempts = [],
  courseProgressEntry,
  onBack,
  onToggleCompleted,
  onAskCoach,
  onOpenWritingEvaluator,
  onOpenGrammarTopic,
  onQuickSaveVocabWord,
  onQuizRecorded,
  previousLesson = null,
  nextLesson = null,
  onSelectLesson,
}) => {
  const [dayContent, setDayContent] = useState<ThirtyDayFullDayContent | null>(null);
  const [loadStatus, setLoadStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [activeLevelTab, setActiveLevelTab] = useState<AcademyCourseLevelId>(
    selectedLevel || day.levelFocus
  );
  const [activeSectionTab, setActiveSectionTab] = useState<LessonSectionTab>('overview');
  const [showAllSections, setShowAllSections] = useState(false);

  // Translation state
  const [translationEntries, setTranslationEntries] = useState<
    Record<string, MessageTranslationUiEntry>
  >({});

  // Vocabulary save state
  const [savingVocabId, setSavingVocabId] = useState<string | null>(null);
  const [savedVocabIds, setSavedVocabIds] = useState<Record<string, boolean>>({});

  // Dialogue & Listening audio playback state
  const speechAbortRef = useRef<{ cancelled: boolean }>({ cancelled: false });
  const [playingSequenceKey, setPlayingSequenceKey] = useState<string | null>(null);
  const [activeAudioLineIdx, setActiveAudioLineIdx] = useState<number | null>(null);
  const [audioSpeed, setAudioSpeed] = useState<0.85 | 1.0>(1.0);
  const [showListeningTranscript, setShowListeningTranscript] = useState(false);

  // Comprehension answers (Listening & Reading)
  const [listeningAnswers, setListeningAnswers] = useState<Record<string, number>>({});
  const [readingAnswers, setReadingAnswers] = useState<Record<string, number>>({});

  // Speaking sample toggle
  const [showSpeakingSample, setShowSpeakingSample] = useState(false);

  // Guided practice & Writing state
  const [guidedDrafts, setGuidedDrafts] = useState<Record<string, string>>({});
  const [revealedGuided, setRevealedGuided] = useState<Record<string, boolean>>({});
  const [writingDraft, setWritingDraft] = useState('');
  const [writingChecklistChecked, setWritingChecklistChecked] = useState<Record<number, boolean>>({});
  const [showWritingSample, setShowWritingSample] = useState(false);

  // Interactive exercises state
  const [exerciseInputs, setExerciseInputs] = useState<Record<string, string>>({});
  const [reorderPickedTokens, setReorderPickedTokens] = useState<
    Record<string, Array<{ uid: string; word: string }>>
  >({});
  const [matchingSelectedLeft, setMatchingSelectedLeft] = useState<Record<string, string | null>>({});
  const [matchingPairsState, setMatchingPairsState] = useState<
    Record<string, Record<string, string>>
  >({});
  const [exerciseChecked, setExerciseChecked] = useState<
    Record<string, { checked: boolean; isCorrect: boolean; note?: string }>
  >({});
  const [exerciseHintsVisible, setExerciseHintsVisible] = useState<Record<string, boolean>>({});
  const [exerciseAnswersShown, setExerciseAnswersShown] = useState<Record<string, boolean>>({});

  // Daily quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizAttemptNumber, setQuizAttemptNumber] = useState(1);
  const [quizStepIdx, setQuizStepIdx] = useState(0);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizSubmitting, setQuizSubmitting] = useState(false);
  const [quizStartedAtMs, setQuizStartedAtMs] = useState<number>(() => Date.now());
  const [persistedQuizSummary, setPersistedQuizSummary] = useState<{
    score: number;
    bestScore: number;
    attemptsCount: number;
  } | null>(null);

  // Completion criteria checks + completion toggle
  const [criteriaChecked, setCriteriaChecked] = useState<Record<number, boolean>>({});
  const [savingCompletion, setSavingCompletion] = useState(false);

  const speechSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  const stopSequencePlayback = () => {
    speechAbortRef.current.cancelled = true;
    stopPlayback();
    setPlayingSequenceKey(null);
    setActiveAudioLineIdx(null);
  };

  useEffect(() => {
    return () => {
      stopSequencePlayback();
    };
  }, []);

  // Load 30-day lesson bundle dynamically
  useEffect(() => {
    let active = true;
    setLoadStatus('loading');
    loadThirtyDayContent(day.dayNumber)
      .then(data => {
        if (!active) return;
        if (data) {
          setDayContent(data);
          setLoadStatus('ready');
        } else {
          setLoadStatus('error');
        }
      })
      .catch(() => {
        if (active) setLoadStatus('error');
      });

    return () => {
      active = false;
    };
  }, [day.dayNumber]);

  // Reset per-day interaction state when opening another day
  useEffect(() => {
    stopSequencePlayback();
    setActiveLevelTab(selectedLevel || day.levelFocus);
    setActiveSectionTab('overview');
    setTranslationEntries({});
    setSavedVocabIds({});
    setShowListeningTranscript(false);
    setListeningAnswers({});
    setReadingAnswers({});
    setShowSpeakingSample(false);
    setGuidedDrafts({});
    setRevealedGuided({});
    setWritingDraft('');
    setWritingChecklistChecked({});
    setShowWritingSample(false);
    setExerciseInputs({});
    setReorderPickedTokens({});
    setMatchingSelectedLeft({});
    setMatchingPairsState({});
    setExerciseChecked({});
    setExerciseHintsVisible({});
    setExerciseAnswersShown({});
    setQuizAnswers({});
    setQuizAttemptNumber(1);
    setQuizStepIdx(0);
    setQuizSubmitted(false);
    setQuizStartedAtMs(Date.now());
    setPersistedQuizSummary(null);
    setCriteriaChecked({});
  }, [day.id, selectedLevel, day.levelFocus]);

  // Stop audio and clear exercise/quiz view state safely when switching level variant
  const handleSelectLevelTab = (nextLevel: AcademyCourseLevelId) => {
    if (nextLevel === activeLevelTab) return;
    stopSequencePlayback();
    setActiveLevelTab(nextLevel);
    setTranslationEntries({});
    setListeningAnswers({});
    setReadingAnswers({});
    setShowSpeakingSample(false);
    setGuidedDrafts({});
    setRevealedGuided({});
    setWritingDraft('');
    setWritingChecklistChecked({});
    setShowWritingSample(false);
    setExerciseInputs({});
    setReorderPickedTokens({});
    setMatchingSelectedLeft({});
    setMatchingPairsState({});
    setExerciseChecked({});
    setExerciseHintsVisible({});
    setExerciseAnswersShown({});
    setQuizAnswers({});
    setQuizStepIdx(0);
    setQuizSubmitted(false);
    setQuizStartedAtMs(Date.now());
  };

  const levelContent = dayContent?.levels?.[activeLevelTab] || null;

  const attemptStats = useMemo(() => {
    const matchingAttempts = testAttempts.filter(a => a.lessonId === day.id);
    const bestScore =
      typeof courseProgressEntry?.bestScore === 'number'
        ? courseProgressEntry.bestScore
        : matchingAttempts.length > 0
        ? Math.max(...matchingAttempts.map(a => a.score))
        : typeof courseProgressEntry?.score === 'number'
        ? courseProgressEntry.score
        : null;
    const latestScore =
      typeof courseProgressEntry?.latestScore === 'number'
        ? courseProgressEntry.latestScore
        : matchingAttempts[0]?.score ?? null;
    const attemptsCount = Math.max(
      Number(courseProgressEntry?.attemptsCount) || 0,
      matchingAttempts.length
    );
    return { bestScore, latestScore, attemptsCount };
  }, [testAttempts, day.id, courseProgressEntry]);

  // Order dailyQuiz deterministically across retries (keeping canonical option mapping)
  const displayedQuizQuestions = useMemo(() => {
    if (!levelContent?.dailyQuiz?.length) return [];
    const baseList =
      quizAttemptNumber > 1
        ? seededShuffle(levelContent.dailyQuiz, `${day.id}_${activeLevelTab}_q_${quizAttemptNumber}`)
        : levelContent.dailyQuiz;

    return baseList.map(q => {
      const indexedOptions = q.options.map((text, canonicalIndex) => ({
        text,
        canonicalIndex,
      }));
      const displayOptions =
        quizAttemptNumber > 1
          ? seededShuffle(indexedOptions, `${q.id}_opts_${quizAttemptNumber}`)
          : indexedOptions;
      return {
        ...q,
        displayOptions,
      };
    });
  }, [levelContent?.dailyQuiz, quizAttemptNumber, day.id, activeLevelTab]);

  const quizStats = useMemo(() => {
    const total = displayedQuizQuestions.length;
    const answered = displayedQuizQuestions.filter(q => quizAnswers[q.id] !== undefined).length;
    const correct = displayedQuizQuestions.filter(
      q => quizAnswers[q.id] === q.correctIndex
    ).length;
    return { total, answered, correct };
  }, [displayedQuizQuestions, quizAnswers]);

  const handleToggleTranslation = async (
    key: string,
    englishText: string,
    forceTranslate = false
  ) => {
    const existing = translationEntries[key];
    const hash = computeContentHash(englishText);

    if (
      existing &&
      !forceTranslate &&
      existing.targetLanguage === explanationLanguage &&
      existing.contentHash === hash &&
      existing.status === 'success'
    ) {
      setTranslationEntries(prev => ({
        ...prev,
        [key]: { ...existing, visible: !existing.visible },
      }));
      return;
    }

    if (!userId || userId === 'user_current') {
      setTranslationEntries(prev => ({
        ...prev,
        [key]: {
          status: 'error',
          visible: true,
          contentHash: hash,
          targetLanguage: explanationLanguage,
          error: 'Sign in with your account to translate lesson explanations.',
        },
      }));
      return;
    }

    setTranslationEntries(prev => ({
      ...prev,
      [key]: {
        status: 'loading',
        visible: true,
        contentHash: hash,
        targetLanguage: explanationLanguage,
      },
    }));

    try {
      const result = await translateText({
        uid: userId,
        request: {
          text: englishText,
          sourceLanguage: 'English',
          targetLanguage: explanationLanguage,
          contentType: 'lesson',
          scopeType: 'learn',
          messageId: `${day.id}_${activeLevelTab}_${key}`,
          forceTranslate,
        },
        skipCache: forceTranslate,
      });

      setTranslationEntries(prev => ({
        ...prev,
        [key]: {
          status: 'success',
          visible: true,
          contentHash: hash,
          targetLanguage: explanationLanguage,
          result,
        },
      }));
    } catch (err: any) {
      setTranslationEntries(prev => ({
        ...prev,
        [key]: {
          status: 'error',
          visible: true,
          contentHash: hash,
          targetLanguage: explanationLanguage,
          error: err?.message || 'Unable to translate right now. Tap Retry.',
        },
      }));
    }
  };

  const renderTranslationControl = (key: string, englishText: string) => {
    const entry = translationEntries[key];
    const isLoading = entry?.status === 'loading';
    const isError = entry?.status === 'error';
    const isShowingSuccess = entry?.status === 'success' && Boolean(entry.visible);

    const buttonLabel = isLoading
      ? `Translating to ${explanationLanguage}...`
      : isError
      ? `Retry ${explanationLanguage} Translation`
      : isShowingSuccess
      ? `Hide ${explanationLanguage} Translation`
      : `Show ${explanationLanguage} Explanation`;

    return (
      <div className="pt-2 space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            disabled={isLoading}
            onClick={() => handleToggleTranslation(key, englishText, isError)}
            className="min-h-[40px] px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-[#130F35] hover:bg-[#7958F5]/10 text-xs font-semibold text-[#7958F5] dark:text-[#b8a5ff] inline-flex items-center gap-1.5 cursor-pointer transition-colors disabled:opacity-60 disabled:cursor-wait"
          >
            <Languages className="w-3.5 h-3.5 shrink-0" />
            <span>{buttonLabel}</span>
          </button>
          {explanationLanguageCode === 'en' && (
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              Switch Explanation Language above for bilingual support
            </span>
          )}
        </div>

        <TranslationBlock
          entry={entry}
          variant="card"
          onRetry={() => handleToggleTranslation(key, englishText, true)}
          onForceTranslate={() => handleToggleTranslation(key, englishText, true)}
          onToggleVisibility={() =>
            setTranslationEntries(prev => ({
              ...prev,
              [key]: prev[key] ? { ...prev[key], visible: !prev[key].visible } : prev[key],
            }))
          }
          onDismissError={() =>
            setTranslationEntries(prev => {
              const next = { ...prev };
              delete next[key];
              return next;
            })
          }
        />
      </div>
    );
  };

  const playScriptSequence = async (
    sequenceKey: string,
    lines: Array<{ speaker: string; text: string }>
  ) => {
    if (!speechSupported) return;
    if (playingSequenceKey === sequenceKey) {
      stopSequencePlayback();
      return;
    }

    stopSequencePlayback();
    const token = { cancelled: false };
    speechAbortRef.current = token;
    setPlayingSequenceKey(sequenceKey);

    try {
      for (let i = 0; i < lines.length; i++) {
        if (token.cancelled) break;
        setActiveAudioLineIdx(i);
        await speak(lines[i].text, 'English', { rate: audioSpeed });
      }
    } catch {
      // Browser speech synthesis errors handled silently; user retains text/transcript
    } finally {
      if (!token.cancelled) {
        setPlayingSequenceKey(null);
        setActiveAudioLineIdx(null);
      }
    }
  };

  const handleSaveVocab = async (
    vocabId: string,
    word: string,
    meaning: string,
    example?: string
  ) => {
    if (!onQuickSaveVocabWord) return;
    setSavingVocabId(vocabId);
    try {
      await onQuickSaveVocabWord(word, meaning, example);
      setSavedVocabIds(prev => ({ ...prev, [vocabId]: true }));
    } finally {
      setSavingVocabId(null);
    }
  };

  const handleCheckExercise = (ex: ThirtyDayInteractiveExercise) => {
    if (ex.type === 'matching' && ex.matchingPairs?.length) {
      const currentLinks = matchingPairsState[ex.id] || {};
      const totalPairs = ex.matchingPairs.length;
      const matchedCount = ex.matchingPairs.filter(
        pair => currentLinks[pair.left] === pair.right
      ).length;
      const allMatched = matchedCount === totalPairs;
      setExerciseChecked(prev => ({
        ...prev,
        [ex.id]: {
          checked: true,
          isCorrect: allMatched,
          note: `${matchedCount}/${totalPairs} pairs matched correctly.`,
        },
      }));
      return;
    }

    const rawVal =
      ex.type === 'reorder_words'
        ? (reorderPickedTokens[ex.id] || []).map(t => t.word).join(' ')
        : exerciseInputs[ex.id] || '';

    const result = checkInteractiveAnswer(
      rawVal,
      ex.correctAnswer,
      ex.acceptableAnswers || []
    );

    setExerciseChecked(prev => ({
      ...prev,
      [ex.id]: {
        checked: true,
        isCorrect: result.isCorrect,
        note: result.usedAlternative ? 'Accepted valid phrasing.' : undefined,
      },
    }));
  };

  const handleSubmitDailyQuiz = async () => {
    if (!levelContent || quizSubmitting || displayedQuizQuestions.length === 0) return;
    setQuizSubmitting(true);

    const questionIds = displayedQuizQuestions.map(q => q.id);
    const missedQuestionIds = displayedQuizQuestions
      .filter(q => quizAnswers[q.id] !== q.correctIndex)
      .map(q => q.id);
    const answers = displayedQuizQuestions.map(q => ({
      questionId: q.id,
      isCorrect: quizAnswers[q.id] === q.correctIndex,
      topicId: day.grammarTopicIds[0] || day.id,
    }));

    const elapsedSec = Math.max(15, Math.round((Date.now() - quizStartedAtMs) / 1000));
    const docId = buildAcademyProgressDocId(ACADEMY_COURSE_IDS.program30Day, day.id);

    try {
      const summary = await recordAcademyQuizAttempt({
        userId,
        courseId: ACADEMY_COURSE_IDS.program30Day,
        lessonId: day.id,
        moduleId: day.phaseId,
        topicTitle: levelContent.title,
        quizScope: 'topic',
        difficulty: activeLevelTab,
        skillArea: 'program_30_day',
        nativeLanguageCode: explanationLanguageCode,
        totalQuestions: displayedQuizQuestions.length,
        correctCount: quizStats.correct,
        questionIds,
        missedQuestionIds,
        missedTopicIds: missedQuestionIds.length > 0 ? day.grammarTopicIds : [],
        answers,
        durationSeconds: elapsedSec,
        existingProgress: courseProgressEntry,
      });

      setPersistedQuizSummary({
        score: summary.score,
        bestScore: summary.bestScore,
        attemptsCount: summary.attemptsCount,
      });
      setQuizSubmitted(true);

      onQuizRecorded?.(docId, {
        courseId: ACADEMY_COURSE_IDS.program30Day,
        lessonId: day.id,
        moduleId: day.phaseId,
        skillArea: 'program_30_day',
        level: activeLevelTab,
        status: summary.status,
        score: summary.bestScore,
        bestScore: summary.bestScore,
        latestScore: summary.score,
        attemptsCount: summary.attemptsCount,
        lastAccessedAt: new Date().toISOString(),
        lastPracticedAt: new Date().toISOString(),
      });
    } finally {
      setQuizSubmitting(false);
    }
  };

  const handleToggleDayComplete = async () => {
    setSavingCompletion(true);
    try {
      await onToggleCompleted(completionStatus === 'completed' ? 'in_progress' : 'completed');
    } finally {
      setSavingCompletion(false);
    }
  };

  const renderSectionNavFooter = (currentIdx: number) => {
    if (showAllSections) return null;
    const prevTab = currentIdx > 0 ? LESSON_TABS[currentIdx - 1] : null;
    const nextTab = currentIdx < LESSON_TABS.length - 1 ? LESSON_TABS[currentIdx + 1] : null;

    return (
      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-[#2B2363]">
        {prevTab ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="min-h-[44px]"
            leftIcon={<ChevronLeft className="w-4 h-4" />}
            onClick={() => setActiveSectionTab(prevTab.id)}
          >
            {prevTab.label}
          </Button>
        ) : (
          <div />
        )}

        {nextTab && (
          <Button
            type="button"
            variant="primary"
            size="sm"
            className="min-h-[44px]"
            rightIcon={<ChevronRight className="w-4 h-4" />}
            onClick={() => setActiveSectionTab(nextTab.id)}
          >
            Next: {nextTab.label}
          </Button>
        )}
      </div>
    );
  };

  if (loadStatus === 'loading') {
    return (
      <div className="p-8 rounded-3xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] flex flex-col items-center justify-center text-center gap-3 min-h-[280px]">
        <Loader2 className="w-7 h-7 animate-spin text-[#7958F5]" />
        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
          Loading Day {day.dayNumber} interactive lesson...
        </p>
      </div>
    );
  }

  if (loadStatus === 'error' || !dayContent || !levelContent) {
    return (
      <div className="p-6 rounded-3xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-4">
        <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 font-bold text-sm">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>Unable to load Day {day.dayNumber} lesson content right now.</span>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" className="min-h-[44px]" onClick={onBack}>
            Back to 30-Day Programme
          </Button>
          <Button
            variant="primary"
            size="sm"
            className="min-h-[44px]"
            onClick={() => {
              setLoadStatus('loading');
              loadThirtyDayContent(day.dayNumber)
                .then(d => {
                  setDayContent(d);
                  setLoadStatus(d ? 'ready' : 'error');
                })
                .catch(() => setLoadStatus('error'));
            }}
          >
            Retry
          </Button>
        </div>
      </div>
    );
  }

  const writingWords = countWords(writingDraft);
  const currentTabIndex = LESSON_TABS.findIndex(t => t.id === activeSectionTab);

  const shouldRenderSection = (tabId: LessonSectionTab) =>
    showAllSections || activeSectionTab === tabId;

  return (
    <div className="space-y-5 pb-12">
      {/* Top Return & Progress Header Bar */}
      <div className="p-4 sm:p-6 rounded-3xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              stopSequencePlayback();
              onBack();
            }}
            className="min-h-[44px] inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#7958F5] dark:text-[#b8a5ff] hover:underline cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back to 30-Day Programme</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {onSelectLesson && (previousLesson || nextLesson) && (
              <div className="inline-flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={!previousLesson}
                  onClick={() => {
                    if (!previousLesson) return;
                    stopSequencePlayback();
                    onSelectLesson(previousLesson.id);
                  }}
                  title={previousLesson ? `Previous: ${previousLesson.title}` : 'Day 1'}
                  className="min-h-[44px] px-3 rounded-xl bg-slate-100 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1 cursor-pointer hover:border-[#7958F5] disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Prev Day</span>
                </button>
                <button
                  type="button"
                  disabled={!nextLesson}
                  onClick={() => {
                    if (!nextLesson) return;
                    stopSequencePlayback();
                    onSelectLesson(nextLesson.id);
                  }}
                  title={nextLesson ? `Next: ${nextLesson.title}` : 'Day 30'}
                  className="min-h-[44px] px-3 rounded-xl bg-slate-100 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1 cursor-pointer hover:border-[#7958F5] disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <span>Next Day</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowAllSections(v => !v)}
              className="min-h-[40px] px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-[#130F35] text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-[#7958F5] border border-transparent cursor-pointer"
            >
              {showAllSections ? 'Step-by-Step Tabs' : 'Show All Sections'}
            </button>

            <Button
              type="button"
              variant={completionStatus === 'completed' ? 'secondary' : 'primary'}
              size="sm"
              className="min-h-[44px]"
              disabled={savingCompletion}
              leftIcon={
                completionStatus === 'completed' ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                ) : (
                  <Check className="w-4 h-4" />
                )
              }
              onClick={handleToggleDayComplete}
            >
              {completionStatus === 'completed' ? 'Day Completed' : 'Mark Day Complete'}
            </Button>
          </div>
        </div>

        {/* Clean Unboxed Metadata Line */}
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span className="text-[#7958F5] dark:text-[#b8a5ff] font-bold">
              {dayContent.weekLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span>{levelContent.level} ({levelContent.cefrReference.replace('-', '–')})</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Clock className="w-3.5 h-3.5" />
              {levelContent.estimatedMinutes} min
            </span>
            {attemptStats.attemptsCount > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-emerald-700 dark:text-emerald-300 font-bold tabular-nums">
                  Best Quiz: {attemptStats.bestScore}% ({attemptStats.attemptsCount}{' '}
                  {attemptStats.attemptsCount === 1 ? 'attempt' : 'attempts'})
                </span>
              </>
            )}
          </div>

          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight text-balance">
            {levelContent.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {levelContent.subtitle}
          </p>
        </div>

        {/* Level Switcher (Beginner / Intermediate / Advanced) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-[#2B2363]">
          <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-[#130F35] w-fit">
            {LEVEL_TABS.map(tab => {
              const active = activeLevelTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSelectLevelTab(tab.id)}
                  className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white dark:bg-[#231D57] text-[#7958F5] dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {tab.label} ({tab.cefr})
                </button>
              );
            })}
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            className="min-h-[40px] w-fit"
            leftIcon={<Sparkles className="w-4 h-4 text-[#7958F5]" />}
            onClick={() =>
              onAskCoach(
                `Help me practice "${levelContent.title}" (${activeLevelTab}). Give me a quick conversation check based on today’s goal: ${day.learningObjective}`,
                activeLevelTab
              )
            }
          >
            Practice with AI Coach
          </Button>
        </div>

        {/* 7-Step Interactive Section Tabs */}
        {!showAllSections && (
          <nav
            aria-label="Daily lesson sections"
            className="flex items-center gap-1.5 overflow-x-auto pb-1 scroll-touch"
          >
            {LESSON_TABS.map(tab => {
              const active = activeSectionTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveSectionTab(tab.id)}
                  className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                    active
                      ? 'bg-[#7958F5] text-white border-[#7958F5]'
                      : 'bg-slate-50 dark:bg-[#130F35] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-[#2B2363] hover:border-[#7958F5]'
                  }`}
                >
                  <span className="hidden sm:inline">{tab.label}</span>
                  <span className="sm:hidden">{tab.shortLabel}</span>
                </button>
              );
            })}
          </nav>
        )}
      </div>

      {/* ================================================================= */}
      {/* SECTION 1: OVERVIEW, OBJECTIVES, MAIN EXPLANATION & GRAMMAR RULES */}
      {/* ================================================================= */}
      {shouldRenderSection('overview') && (
        <section className="p-4 sm:p-6 rounded-3xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-6">
          {/* Introduction */}
          <div className="space-y-2">
            <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#7958F5] shrink-0" />
              <span>Today’s Lesson Introduction</span>
            </h2>
            <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              {levelContent.introduction}
            </p>
            {renderTranslationControl('intro', levelContent.introduction)}
          </div>

          {/* Learning Objectives */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#7958F5] dark:text-[#b8a5ff] flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5" />
              <span>Learning Objectives</span>
            </h3>
            <ul className="space-y-1.5">
              {levelContent.learningObjectives.map((obj, idx) => (
                <li
                  key={idx}
                  className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 flex items-start gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Main Explanation */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                How It Works & Everyday Usage
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-1.5">
                <div className="text-xs font-bold text-[#7958F5] dark:text-[#b8a5ff]">
                  What It Means
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {levelContent.mainExplanation.whatItMeans}
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-1.5">
                <div className="text-xs font-bold text-[#7958F5] dark:text-[#b8a5ff]">
                  When to Use It
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {levelContent.mainExplanation.whenUsed}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-2">
              <div className="text-xs font-bold text-slate-900 dark:text-white">
                Step-by-Step Breakdown
              </div>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                {levelContent.mainExplanation.howItWorks}
              </p>
              {renderTranslationControl(
                'main_exp',
                `${levelContent.mainExplanation.whatItMeans}\n\n${levelContent.mainExplanation.howItWorks}\n\nWhy mistakes happen: ${levelContent.mainExplanation.whyMistakesHappen}`
              )}
            </div>

            {/* Correct vs Incorrect */}
            {levelContent.mainExplanation.correctVsIncorrect.length > 0 && (
              <div className="space-y-2.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Correct vs. Incorrect Examples
                </h4>
                <div className="space-y-2.5">
                  {levelContent.mainExplanation.correctVsIncorrect.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-1.5 text-xs sm:text-sm"
                    >
                      <div className="flex items-start gap-2 text-rose-700 dark:text-rose-300">
                        <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>
                          <strong>Avoid:</strong> {item.incorrect}
                        </span>
                      </div>
                      <div className="flex items-start gap-2 text-emerald-700 dark:text-emerald-300">
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>
                          <strong>Natural:</strong> {item.correct}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 pl-6">
                        {item.why}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Why Mistakes Happen + Comparisons + Everyday Notes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-1.5">
                <div className="text-xs font-bold text-amber-700 dark:text-amber-300">
                  Why Mistakes Happen
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {levelContent.mainExplanation.whyMistakesHappen}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-1.5">
                <div className="text-xs font-bold text-[#7958F5] dark:text-[#b8a5ff]">
                  Everyday Usage Tips
                </div>
                <ul className="space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                  {levelContent.mainExplanation.everydayUsageNotes.map((note, idx) => (
                    <li key={idx}>• {note}</li>
                  ))}
                </ul>
              </div>
            </div>

            {levelContent.mainExplanation.comparisons.map((cmp, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-2"
              >
                <div className="text-xs font-bold text-slate-900 dark:text-white">
                  Compare: {cmp.relatedConcept}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  {cmp.differenceSummary}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-slate-700 dark:text-slate-200">
                    {cmp.contrastExampleA}
                  </div>
                  <div className="p-2.5 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-slate-700 dark:text-slate-200">
                    {cmp.contrastExampleB}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Grammar Focus & Rules */}
          <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-[#2B2363]">
            <h3 className="text-base font-black text-slate-900 dark:text-white">
              Grammar Rules & Linked Modules
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              {levelContent.grammarFocusSummary}
            </p>

            {linkedGrammarTopics.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {linkedGrammarTopics.map(topic => (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => onOpenGrammarTopic?.(topic.id)}
                    className="min-h-[40px] px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] hover:border-[#7958F5] text-xs font-semibold text-slate-800 dark:text-slate-100 inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-[#7958F5]" />
                    <span>{topic.title}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                  </button>
                ))}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {levelContent.grammarRules.map((rule, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-2"
                >
                  <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                    {rule.ruleTitle}
                  </div>
                  {rule.pattern && (
                    <div className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-xs font-mono text-[#7958F5] dark:text-[#b8a5ff]">
                      {rule.pattern}
                    </div>
                  )}
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {rule.explanation}
                  </p>
                  {rule.examples && rule.examples.length > 0 && (
                    <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-200 pt-1">
                      {rule.examples.map((ex, eIdx) => (
                        <li key={eIdx} className="flex items-start gap-2">
                          <PronunciationButton text={ex} language="English" size="sm" />
                          <span className="pt-0.5">{ex}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>

          {renderSectionNavFooter(0)}
        </section>
      )}

      {/* ================================================================= */}
      {/* SECTION 2: VOCABULARY LIST & USEFUL PHRASES                       */}
      {/* ================================================================= */}
      {shouldRenderSection('vocab') && (
        <section className="p-4 sm:p-6 rounded-3xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#7958F5]" />
                <span>Essential Vocabulary ({levelContent.vocabularyList.length})</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {levelContent.vocabularyList.map(item => {
                const isSaved = Boolean(savedVocabIds[item.id]);
                const isSaving = savingVocabId === item.id;
                return (
                  <div
                    key={item.id}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex flex-wrap items-baseline gap-2">
                            <span className="text-sm sm:text-base font-black text-slate-900 dark:text-white">
                              {item.word}
                            </span>
                            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                              {item.partOfSpeech}
                              {item.pronunciationGuide ? ` · ${item.pronunciationGuide}` : ''}
                            </span>
                          </div>
                          {item.collocation && (
                            <p className="text-[11px] font-semibold text-[#7958F5] dark:text-[#b8a5ff]">
                              Common pair: {item.collocation}
                            </p>
                          )}
                        </div>
                        <PronunciationButton text={item.word} language="English" size="sm" />
                      </div>

                      <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                        {item.meaning}
                      </p>

                      <div className="flex items-start gap-2 pt-1 text-xs text-slate-600 dark:text-slate-300">
                        <PronunciationButton text={item.example} language="English" size="sm" />
                        <span className="italic pt-0.5">“{item.example}”</span>
                      </div>
                    </div>

                    {onQuickSaveVocabWord && (
                      <button
                        type="button"
                        disabled={isSaving || isSaved}
                        onClick={() =>
                          handleSaveVocab(item.id, item.word, item.meaning, item.example)
                        }
                        className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 border transition-colors cursor-pointer ${
                          isSaved
                            ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-400 text-emerald-700 dark:text-emerald-300'
                            : 'bg-white dark:bg-[#18143F] border-slate-200 dark:border-[#2B2363] text-slate-700 dark:text-slate-200 hover:border-[#7958F5]'
                        }`}
                      >
                        {isSaved ? (
                          <>
                            <BookmarkCheck className="w-3.5 h-3.5" />
                            <span>Saved to Notebook</span>
                          </>
                        ) : (
                          <>
                            <BookmarkPlus className="w-3.5 h-3.5" />
                            <span>{isSaving ? 'Saving...' : 'Save to Vocabulary Notebook'}</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Useful Phrases */}
          <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-[#2B2363]">
            <h3 className="text-base font-black text-slate-900 dark:text-white">
              Useful Everyday Phrases ({levelContent.usefulPhrases.length})
            </h3>
            <div className="space-y-2.5">
              {levelContent.usefulPhrases.map(phrase => (
                <div
                  key={phrase.id}
                  className="p-4 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-1.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-sm font-bold text-slate-900 dark:text-white">
                      “{phrase.phrase}”
                    </span>
                    <div className="flex items-center gap-2 shrink-0">
                      <PronunciationButton text={phrase.phrase} language="English" size="sm" />
                      {onQuickSaveVocabWord && (
                        <button
                          type="button"
                          disabled={Boolean(savedVocabIds[phrase.id])}
                          onClick={() =>
                            handleSaveVocab(
                              phrase.id,
                              phrase.phrase,
                              phrase.meaning,
                              phrase.example
                            )
                          }
                          className="min-h-[34px] px-2.5 py-1 rounded-lg bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:border-[#7958F5] cursor-pointer"
                        >
                          {savedVocabIds[phrase.id] ? 'Saved' : '+ Save'}
                        </button>
                      )}
                    </div>
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-200">
                    <strong>Meaning:</strong> {phrase.meaning}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    <strong>When to use:</strong> {phrase.whenToUse}
                  </p>
                  <p className="text-xs text-slate-700 dark:text-slate-200 italic">
                    Example: “{phrase.example}”
                  </p>
                </div>
              ))}
            </div>
          </div>

          {renderSectionNavFooter(1)}
        </section>
      )}

      {/* ================================================================= */}
      {/* SECTION 3: REAL-LIFE DIALOGUE & SPEAKING PRACTICE                 */}
      {/* ================================================================= */}
      {shouldRenderSection('dialogue') && (
        <section className="p-4 sm:p-6 rounded-3xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-6">
          {/* Dialogue */}
          <div className="space-y-3">
            <div className="space-y-3">
              <div className="space-y-1">
                <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-[#7958F5] shrink-0" />
                  <span>{levelContent.dialogue.title}</span>
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {levelContent.dialogue.setting}
                </p>
              </div>

              {speechSupported && (
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    type="button"
                    variant={playingSequenceKey === 'dialogue' ? 'danger' : 'primary'}
                    size="sm"
                    className="min-h-[40px]"
                    leftIcon={
                      playingSequenceKey === 'dialogue' ? (
                        <Square className="w-3.5 h-3.5" />
                      ) : (
                        <Volume2 className="w-4 h-4" />
                      )
                    }
                    onClick={() => playScriptSequence('dialogue', levelContent.dialogue.lines)}
                  >
                    {playingSequenceKey === 'dialogue' ? 'Stop Audio' : 'Play Dialogue'}
                  </Button>
                  <button
                    type="button"
                    onClick={() => setAudioSpeed(s => (s === 1.0 ? 0.85 : 1.0))}
                    className="min-h-[40px] px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-[#130F35] text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer tabular-nums"
                  >
                    Speed: {audioSpeed === 0.85 ? '0.85x Slow' : '1.0x Normal'}
                  </button>
                </div>
              )}
            </div>

            <div className="space-y-2.5">
              {levelContent.dialogue.lines.map((line, idx) => {
                const isActive =
                  playingSequenceKey === 'dialogue' && activeAudioLineIdx === idx;
                return (
                  <div
                    key={idx}
                    className={`p-3.5 rounded-2xl border transition-colors flex items-start justify-between gap-3 ${
                      isActive
                        ? 'bg-[#7958F5]/10 border-[#7958F5]'
                        : 'bg-slate-50 dark:bg-[#130F35] border-slate-200/80 dark:border-[#2B2363]'
                    }`}
                  >
                    <div className="space-y-0.5 text-xs sm:text-sm">
                      <span className="font-bold text-[#7958F5] dark:text-[#b8a5ff]">
                        {line.speaker}:
                      </span>{' '}
                      <span className="text-slate-800 dark:text-slate-100">{line.text}</span>
                      {line.note && (
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          Note: {line.note}
                        </p>
                      )}
                    </div>
                    <PronunciationButton text={line.text} language="English" size="sm" />
                  </div>
                );
              })}
            </div>

            {renderTranslationControl(
              'dialogue',
              levelContent.dialogue.lines.map(l => `${l.speaker}: ${l.text}`).join('\n')
            )}
          </div>

          {/* Speaking Activity */}
          <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-[#2B2363]">
            <h3 className="text-base font-black text-slate-900 dark:text-white">
              Speaking Practice: {levelContent.speakingActivity.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              {levelContent.speakingActivity.instruction}
            </p>

            <SpeakingPracticeWidget
              targetPhrase={levelContent.speakingActivity.targetPhrase}
              targetLanguage="English"
              nativeLanguage={explanationLanguage}
              userId={userId}
              promptHint={levelContent.speakingActivity.pronunciationTip}
            />

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-2">
              <div className="text-xs font-bold text-slate-900 dark:text-white">
                Follow-Up Prompt
              </div>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                {levelContent.speakingActivity.followUpPrompt}
              </p>

              <button
                type="button"
                onClick={() => setShowSpeakingSample(v => !v)}
                className="min-h-[38px] inline-flex items-center gap-1.5 text-xs font-semibold text-[#7958F5] dark:text-[#b8a5ff] hover:underline cursor-pointer"
              >
                {showSpeakingSample ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>{showSpeakingSample ? 'Hide Sample Response' : 'View Sample Response'}</span>
              </button>

              {showSpeakingSample && (
                <div className="p-3 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] flex items-start justify-between gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                  <span>{levelContent.speakingActivity.sampleResponse}</span>
                  <PronunciationButton
                    text={levelContent.speakingActivity.sampleResponse}
                    language="English"
                    size="sm"
                  />
                </div>
              )}
            </div>
          </div>

          {renderSectionNavFooter(2)}
        </section>
      )}

      {/* ================================================================= */}
      {/* SECTION 4: LISTENING ACTIVITY & READING COMPREHENSION             */}
      {/* ================================================================= */}
      {shouldRenderSection('listening_reading') && (
        <section className="p-4 sm:p-6 rounded-3xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-6">
          {/* Listening */}
          <div className="space-y-4">
            <div className="space-y-3">
              <div className="space-y-1">
                <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
                  <Headphones className="w-4 h-4 text-[#7958F5] shrink-0" />
                  <span>Listening: {levelContent.listeningActivity.title}</span>
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {levelContent.listeningActivity.speakerContext}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {speechSupported && (
                  <>
                    <Button
                      type="button"
                      variant={playingSequenceKey === 'listening' ? 'danger' : 'primary'}
                      size="sm"
                      className="min-h-[40px]"
                      leftIcon={
                        playingSequenceKey === 'listening' ? (
                          <Square className="w-3.5 h-3.5" />
                        ) : (
                          <Volume2 className="w-4 h-4" />
                        )
                      }
                      onClick={() =>
                        playScriptSequence(
                          'listening',
                          levelContent.listeningActivity.scriptLines
                        )
                      }
                    >
                      {playingSequenceKey === 'listening' ? 'Stop Audio' : 'Play Listening Script'}
                    </Button>
                    <button
                      type="button"
                      onClick={() => setAudioSpeed(s => (s === 1.0 ? 0.85 : 1.0))}
                      className="min-h-[40px] px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-[#130F35] text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer tabular-nums"
                    >
                      {audioSpeed === 0.85 ? '0.85x Slow' : '1.0x Normal'}
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={() => setShowListeningTranscript(v => !v)}
                  className="min-h-[40px] px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-[#130F35] text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer inline-flex items-center gap-1.5"
                >
                  {showListeningTranscript ? (
                    <EyeOff className="w-3.5 h-3.5" />
                  ) : (
                    <Eye className="w-3.5 h-3.5" />
                  )}
                  <span>{showListeningTranscript ? 'Hide Transcript' : 'Show Transcript'}</span>
                </button>
              </div>
            </div>

            {!speechSupported && (
              <p className="text-xs text-amber-700 dark:text-amber-300">
                Browser speech synthesis is unavailable on this device — use Show Transcript below to read the listening script.
              </p>
            )}

            {showListeningTranscript && (
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-2">
                {levelContent.listeningActivity.scriptLines.map((line, idx) => (
                  <p
                    key={idx}
                    className={`text-xs sm:text-sm leading-relaxed ${
                      playingSequenceKey === 'listening' && activeAudioLineIdx === idx
                        ? 'font-bold text-[#7958F5] dark:text-[#b8a5ff]'
                        : 'text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    <strong>{line.speaker}:</strong> {line.text}
                  </p>
                ))}
                {renderTranslationControl(
                  'listening_script',
                  levelContent.listeningActivity.scriptLines
                    .map(l => `${l.speaker}: ${l.text}`)
                    .join('\n')
                )}
              </div>
            )}

            <div className="space-y-3">
              {levelContent.listeningActivity.questions.map((q: ThirtyDayAudioQuestion, qIdx) => {
                const picked = listeningAnswers[q.id];
                const answered = picked !== undefined;
                return (
                  <div
                    key={q.id}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-2.5"
                  >
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#7958F5] dark:text-[#b8a5ff]">
                      Question {qIdx + 1} · {q.focus.replace('_', ' ')}
                    </div>
                    <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                      {q.question}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, oIdx) => {
                        const isPicked = picked === oIdx;
                        const isRight = oIdx === q.correctIndex;
                        let cls =
                          'bg-white dark:bg-[#18143F] border-slate-200 dark:border-[#2B2363] text-slate-800 dark:text-slate-100 hover:border-[#7958F5]';
                        if (answered) {
                          if (isRight) {
                            cls =
                              'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-500 text-emerald-900 dark:text-emerald-200';
                          } else if (isPicked) {
                            cls =
                              'bg-rose-50 dark:bg-rose-950/30 border-rose-500 text-rose-900 dark:text-rose-200';
                          } else {
                            cls =
                              'bg-white/60 dark:bg-[#18143F]/60 border-slate-200 dark:border-[#2B2363] text-slate-400';
                          }
                        }
                        return (
                          <button
                            key={oIdx}
                            type="button"
                            onClick={() =>
                              setListeningAnswers(prev => ({ ...prev, [q.id]: oIdx }))
                            }
                            className={`min-h-[44px] px-3 py-2 rounded-xl border text-left text-xs font-semibold flex items-center justify-between gap-2 cursor-pointer transition-colors ${cls}`}
                          >
                            <span>{opt}</span>
                            {answered && isRight && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                            )}
                            {answered && isPicked && !isRight && (
                              <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                    {answered && (
                      <p className="text-xs text-slate-600 dark:text-slate-300 pt-1">
                        <strong>{picked === q.correctIndex ? 'Correct:' : 'Check:'}</strong>{' '}
                        {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Reading Passage & Comprehension */}
          <div className="space-y-4 pt-5 border-t border-slate-100 dark:border-[#2B2363]">
            <div className="space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#7958F5] dark:text-[#b8a5ff]">
                Reading · {levelContent.readingPassage.textType}
              </div>
              <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#7958F5]" />
                <span>{levelContent.readingPassage.title}</span>
              </h3>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-3">
              {levelContent.readingPassage.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className="text-sm text-slate-800 dark:text-slate-100 leading-relaxed"
                >
                  {p}
                </p>
              ))}
              {renderTranslationControl(
                'reading',
                levelContent.readingPassage.paragraphs.join('\n\n')
              )}
            </div>

            <div className="space-y-3">
              {levelContent.readingQuestions.map((q: ThirtyDayReadingQuestion, qIdx) => {
                const picked = readingAnswers[q.id];
                const answered = picked !== undefined;
                return (
                  <div
                    key={q.id}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-2.5"
                  >
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#7958F5] dark:text-[#b8a5ff]">
                      Reading Check {qIdx + 1} · {q.focus.replace(/_/g, ' ')}
                    </div>
                    <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                      {q.question}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, oIdx) => {
                        const isPicked = picked === oIdx;
                        const isRight = oIdx === q.correctIndex;
                        let cls =
                          'bg-white dark:bg-[#18143F] border-slate-200 dark:border-[#2B2363] text-slate-800 dark:text-slate-100 hover:border-[#7958F5]';
                        if (answered) {
                          if (isRight) {
                            cls =
                              'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-500 text-emerald-900 dark:text-emerald-200';
                          } else if (isPicked) {
                            cls =
                              'bg-rose-50 dark:bg-rose-950/30 border-rose-500 text-rose-900 dark:text-rose-200';
                          } else {
                            cls =
                              'bg-white/60 dark:bg-[#18143F]/60 border-slate-200 dark:border-[#2B2363] text-slate-400';
                          }
                        }
                        return (
                          <button
                            key={oIdx}
                            type="button"
                            onClick={() =>
                              setReadingAnswers(prev => ({ ...prev, [q.id]: oIdx }))
                            }
                            className={`min-h-[44px] px-3 py-2 rounded-xl border text-left text-xs font-semibold flex items-center justify-between gap-2 cursor-pointer transition-colors ${cls}`}
                          >
                            <span>{opt}</span>
                            {answered && isRight && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                            )}
                            {answered && isPicked && !isRight && (
                              <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                    {answered && (
                      <p className="text-xs text-slate-600 dark:text-slate-300 pt-1">
                        <strong>{picked === q.correctIndex ? 'Correct:' : 'Check:'}</strong>{' '}
                        {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {renderSectionNavFooter(3)}
        </section>
      )}

      {/* ================================================================= */}
      {/* SECTION 5: GUIDED PRACTICE & WRITING ACTIVITY                     */}
      {/* ================================================================= */}
      {shouldRenderSection('writing') && (
        <section className="p-4 sm:p-6 rounded-3xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-6">
          {/* Guided Practice */}
          <div className="space-y-3">
            <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
              Guided Practice ({levelContent.guidedPractice.length})
            </h2>
            <div className="space-y-3">
              {levelContent.guidedPractice.map((gp, idx) => {
                const revealed = Boolean(revealedGuided[gp.id]);
                return (
                  <div
                    key={gp.id}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-2.5"
                  >
                    <div className="text-xs font-bold text-[#7958F5] dark:text-[#b8a5ff]">
                      Prompt {idx + 1}: {gp.instruction}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-100 font-medium">
                      {gp.prompt}
                    </p>
                    <textarea
                      rows={2}
                      value={guidedDrafts[gp.id] || ''}
                      onChange={e =>
                        setGuidedDrafts(prev => ({ ...prev, [gp.id]: e.target.value }))
                      }
                      placeholder="Try writing your response here before checking the model..."
                      className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#7958F5]"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedGuided(prev => ({ ...prev, [gp.id]: !prev[gp.id] }))
                      }
                      className="min-h-[38px] inline-flex items-center gap-1.5 text-xs font-semibold text-[#7958F5] dark:text-[#b8a5ff] hover:underline cursor-pointer"
                    >
                      {revealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      <span>{revealed ? 'Hide Model Answer' : 'Reveal Model Answer'}</span>
                    </button>
                    {revealed && (
                      <div className="p-3 rounded-xl bg-white dark:bg-[#18143F] border border-emerald-300 dark:border-emerald-800 text-xs sm:text-sm text-slate-800 dark:text-slate-100">
                        <strong className="text-emerald-700 dark:text-emerald-300">
                          Model Answer:
                        </strong>{' '}
                        {gp.modelAnswer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Writing Activity */}
          <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-[#2B2363]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#7958F5] dark:text-[#b8a5ff]">
                  {WRITING_TYPE_LABELS[levelContent.writingActivity.activityType]} · Target:{' '}
                  {levelContent.writingActivity.targetWordCount}
                </div>
                <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
                  <Edit3 className="w-4 h-4 text-[#7958F5]" />
                  <span>{levelContent.writingActivity.title}</span>
                </h3>
              </div>

              {onOpenWritingEvaluator && (
                <Button
                  type="button"
                  variant="primary"
                  size="sm"
                  className="min-h-[44px]"
                  leftIcon={<Sparkles className="w-4 h-4" />}
                  onClick={() =>
                    onOpenWritingEvaluator(
                      `${levelContent.writingActivity.title}: ${levelContent.writingActivity.instruction}`,
                      levelContent.writingActivity.activityType
                    )
                  }
                >
                  Open AI Writing Evaluator
                </Button>
              )}
            </div>

            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              {levelContent.writingActivity.instruction}
            </p>

            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setWritingDraft(prev =>
                      prev.trim()
                        ? `${prev}\n\n${levelContent.writingActivity.starterTemplate}`
                        : levelContent.writingActivity.starterTemplate
                    )
                  }
                  className="min-h-[36px] px-3 py-1 rounded-xl bg-slate-100 dark:bg-[#130F35] text-xs font-semibold text-[#7958F5] dark:text-[#b8a5ff] cursor-pointer hover:bg-[#7958F5]/10"
                >
                  Insert Starter Template
                </button>
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400 tabular-nums">
                  {writingWords} {writingWords === 1 ? 'word' : 'words'}
                </span>
              </div>

              <textarea
                rows={5}
                value={writingDraft}
                onChange={e => setWritingDraft(e.target.value)}
                placeholder="Write your draft here..."
                className="w-full p-3.5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#7958F5]"
              />
            </div>

            {/* Self-Check Checklist */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-2">
              <div className="text-xs font-bold text-slate-900 dark:text-white">
                Writing Self-Check
              </div>
              <div className="space-y-1.5">
                {levelContent.writingActivity.checklist.map((item, idx) => (
                  <label
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={Boolean(writingChecklistChecked[idx])}
                      onChange={() =>
                        setWritingChecklistChecked(prev => ({
                          ...prev,
                          [idx]: !prev[idx],
                        }))
                      }
                      className="mt-0.5 rounded border-slate-300 text-[#7958F5] focus:ring-[#7958F5]"
                    />
                    <span>{item}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={() => setShowWritingSample(v => !v)}
                className="min-h-[38px] inline-flex items-center gap-1.5 text-xs font-semibold text-[#7958F5] dark:text-[#b8a5ff] hover:underline cursor-pointer"
              >
                {showWritingSample ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>
                  {showWritingSample ? 'Hide Sample Response' : 'Compare with Sample Response'}
                </span>
              </button>

              {showWritingSample && (
                <div className="mt-2 p-4 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-xs sm:text-sm text-slate-800 dark:text-slate-100 whitespace-pre-line leading-relaxed">
                  {levelContent.writingActivity.sampleResponse}
                </div>
              )}
            </div>
          </div>

          {renderSectionNavFooter(4)}
        </section>
      )}

      {/* ================================================================= */}
      {/* SECTION 6: INTERACTIVE EXERCISES & DAILY QUIZ                     */}
      {/* ================================================================= */}
      {shouldRenderSection('practice_quiz') && (
        <section className="p-4 sm:p-6 rounded-3xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-6">
          {/* Interactive Exercises */}
          <div className="space-y-4">
            <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
              <ListChecks className="w-4 h-4 text-[#7958F5]" />
              <span>Interactive Exercises ({levelContent.interactiveExercises.length})</span>
            </h2>

            <div className="space-y-4">
              {levelContent.interactiveExercises.map((ex, idx) => {
                const checkedInfo = exerciseChecked[ex.id];
                const isHintOpen = Boolean(exerciseHintsVisible[ex.id]);
                const isAnswerShown = Boolean(exerciseAnswersShown[ex.id]);
                const feedback = checkedInfo?.checked
                  ? buildStructuredFeedback({
                      exercise: {
                        type: ex.type === 'matching' || ex.type === 'dialogue_completion' || ex.type === 'short_writing'
                          ? 'multiple_choice'
                          : ex.type,
                        prompt: ex.prompt,
                        correctAnswer: ex.correctAnswer,
                        acceptableAnswers: ex.acceptableAnswers,
                        hint: ex.hint,
                        explanation: ex.explanation,
                      },
                      isCorrect: checkedInfo.isCorrect,
                      level: activeLevelTab,
                      topicTitle: levelContent.title,
                    })
                  : null;

                const allReorderTokens =
                  ex.type === 'reorder_words' && ex.correctAnswer
                    ? buildWordChipsForSentence(
                        ex.correctAnswer,
                        `${day.id}_${activeLevelTab}_${ex.id}`
                      ).map((word, wIdx) => ({ uid: `${ex.id}_tok_${wIdx}`, word }))
                    : [];
                const pickedTokens = reorderPickedTokens[ex.id] || [];
                const pickedSet = new Set(pickedTokens.map(t => t.uid));

                const shuffledRights =
                  ex.type === 'matching' && ex.matchingPairs
                    ? seededShuffle(
                        ex.matchingPairs.map(p => p.right),
                        `${day.id}_${activeLevelTab}_${ex.id}_match`
                      )
                    : [];
                const selectedLeft = matchingSelectedLeft[ex.id] || null;
                const currentMatches = matchingPairsState[ex.id] || {};

                return (
                  <div
                    key={ex.id}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#7958F5] dark:text-[#b8a5ff]">
                        Exercise {idx + 1} · {EXERCISE_TYPE_LABELS[ex.type]}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setExerciseHintsVisible(prev => ({ ...prev, [ex.id]: !prev[ex.id] }))
                        }
                        className="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-[#7958F5] inline-flex items-center gap-1 cursor-pointer"
                      >
                        <HelpCircle className="w-3.5 h-3.5" />
                        <span>{isHintOpen ? 'Hide Hint' : 'Hint'}</span>
                      </button>
                    </div>

                    <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                      {ex.prompt}
                    </p>

                    {isHintOpen && (
                      <p className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200">
                        <strong>Hint:</strong> {ex.hint}
                      </p>
                    )}

                    {/* Options-based exercises */}
                    {ex.options && ex.options.length > 0 && ex.type !== 'matching' && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {ex.options.map((opt, oIdx) => {
                          const selected = exerciseInputs[ex.id] === opt;
                          return (
                            <button
                              key={oIdx}
                              type="button"
                              onClick={() => {
                                setExerciseInputs(prev => ({ ...prev, [ex.id]: opt }));
                                setExerciseChecked(prev => {
                                  const next = { ...prev };
                                  delete next[ex.id];
                                  return next;
                                });
                              }}
                              className={`min-h-[44px] px-3 py-2 rounded-xl border text-left text-xs font-semibold cursor-pointer transition-colors ${
                                selected
                                  ? 'bg-[#7958F5]/10 border-[#7958F5] text-[#7958F5] dark:text-white'
                                  : 'bg-white dark:bg-[#18143F] border-slate-200 dark:border-[#2B2363] text-slate-800 dark:text-slate-100 hover:border-[#7958F5]'
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* Text input exercises */}
                    {(!ex.options || ex.options.length === 0) &&
                      ex.type !== 'reorder_words' &&
                      ex.type !== 'matching' && (
                        <input
                          type="text"
                          value={exerciseInputs[ex.id] || ''}
                          onChange={e => {
                            setExerciseInputs(prev => ({ ...prev, [ex.id]: e.target.value }));
                            setExerciseChecked(prev => {
                              const next = { ...prev };
                              delete next[ex.id];
                              return next;
                            });
                          }}
                          placeholder="Type your answer..."
                          className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#7958F5]"
                        />
                      )}

                    {/* Reorder words chip builder */}
                    {ex.type === 'reorder_words' && (
                      <div className="space-y-2.5">
                        <div className="min-h-[48px] p-2.5 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] flex flex-wrap gap-1.5 items-center">
                          {pickedTokens.length === 0 ? (
                            <span className="text-xs text-slate-400">
                              Tap words below in order to build the sentence...
                            </span>
                          ) : (
                            pickedTokens.map(tok => (
                              <button
                                key={tok.uid}
                                type="button"
                                onClick={() => {
                                  setReorderPickedTokens(prev => ({
                                    ...prev,
                                    [ex.id]: (prev[ex.id] || []).filter(t => t.uid !== tok.uid),
                                  }));
                                  setExerciseChecked(prev => {
                                    const next = { ...prev };
                                    delete next[ex.id];
                                    return next;
                                  });
                                }}
                                className="min-h-[34px] px-2.5 py-1 rounded-lg bg-[#7958F5] text-white text-xs font-bold cursor-pointer"
                              >
                                {tok.word}
                              </button>
                            ))
                          )}
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {allReorderTokens.map(tok => {
                            const used = pickedSet.has(tok.uid);
                            return (
                              <button
                                key={tok.uid}
                                type="button"
                                disabled={used}
                                onClick={() => {
                                  setReorderPickedTokens(prev => ({
                                    ...prev,
                                    [ex.id]: [...(prev[ex.id] || []), tok],
                                  }));
                                  setExerciseChecked(prev => {
                                    const next = { ...prev };
                                    delete next[ex.id];
                                    return next;
                                  });
                                }}
                                className={`min-h-[36px] px-3 py-1 rounded-lg border text-xs font-semibold cursor-pointer ${
                                  used
                                    ? 'bg-slate-200 dark:bg-[#231D57] border-transparent text-slate-400 opacity-50 cursor-default'
                                    : 'bg-white dark:bg-[#18143F] border-slate-200 dark:border-[#2B2363] text-slate-800 dark:text-slate-100 hover:border-[#7958F5]'
                                }`}
                              >
                                {tok.word}
                              </button>
                            );
                          })}
                          {pickedTokens.length > 0 && (
                            <button
                              type="button"
                              onClick={() =>
                                setReorderPickedTokens(prev => ({ ...prev, [ex.id]: [] }))
                              }
                              className="min-h-[36px] px-2.5 py-1 text-xs font-semibold text-slate-500 hover:text-slate-800 dark:text-slate-400 cursor-pointer"
                            >
                              Clear
                            </button>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Matching pairs interactive picker */}
                    {ex.type === 'matching' && ex.matchingPairs && (
                      <div className="space-y-2.5">
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          Tap a prompt on the left, then tap its matching partner on the right.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <div className="space-y-1.5">
                            {ex.matchingPairs.map(pair => {
                              const isActiveLeft = selectedLeft === pair.left;
                              const linkedRight = currentMatches[pair.left];
                              return (
                                <button
                                  key={pair.left}
                                  type="button"
                                  onClick={() =>
                                    setMatchingSelectedLeft(prev => ({
                                      ...prev,
                                      [ex.id]: isActiveLeft ? null : pair.left,
                                    }))
                                  }
                                  className={`w-full min-h-[44px] px-3 py-2 rounded-xl border text-left text-xs font-semibold flex items-center justify-between gap-2 cursor-pointer ${
                                    isActiveLeft
                                      ? 'bg-[#7958F5]/10 border-[#7958F5] text-[#7958F5] dark:text-white'
                                      : linkedRight
                                      ? 'bg-white dark:bg-[#18143F] border-slate-300 dark:border-[#3d3285] text-slate-900 dark:text-white'
                                      : 'bg-white dark:bg-[#18143F] border-slate-200 dark:border-[#2B2363] text-slate-800 dark:text-slate-100'
                                  }`}
                                >
                                  <span>{pair.left}</span>
                                  {linkedRight && (
                                    <span className="text-[11px] text-[#7958F5] dark:text-[#b8a5ff] truncate max-w-[140px]">
                                      → {linkedRight}
                                    </span>
                                  )}
                                </button>
                              );
                            })}
                          </div>

                          <div className="space-y-1.5">
                            {shuffledRights.map(rightText => {
                              const isUsed = Object.values(currentMatches).includes(rightText);
                              return (
                                <button
                                  key={rightText}
                                  type="button"
                                  disabled={!selectedLeft}
                                  onClick={() => {
                                    if (!selectedLeft) return;
                                    setMatchingPairsState(prev => ({
                                      ...prev,
                                      [ex.id]: {
                                        ...(prev[ex.id] || {}),
                                        [selectedLeft]: rightText,
                                      },
                                    }));
                                    setMatchingSelectedLeft(prev => ({ ...prev, [ex.id]: null }));
                                    setExerciseChecked(prev => {
                                      const next = { ...prev };
                                      delete next[ex.id];
                                      return next;
                                    });
                                  }}
                                  className={`w-full min-h-[44px] px-3 py-2 rounded-xl border text-left text-xs font-medium transition-colors ${
                                    selectedLeft
                                      ? 'bg-white dark:bg-[#18143F] border-[#7958F5]/60 hover:bg-[#7958F5]/10 text-slate-900 dark:text-white cursor-pointer'
                                      : isUsed
                                      ? 'bg-slate-100 dark:bg-[#18143F]/70 border-slate-200 dark:border-[#2B2363] text-slate-500'
                                      : 'bg-white dark:bg-[#18143F] border-slate-200 dark:border-[#2B2363] text-slate-700 dark:text-slate-200'
                                  }`}
                                >
                                  {rightText}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Action buttons */}
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <Button
                        type="button"
                        variant="primary"
                        size="sm"
                        className="min-h-[40px]"
                        onClick={() => handleCheckExercise(ex)}
                      >
                        Check Answer
                      </Button>

                      <button
                        type="button"
                        onClick={() =>
                          setExerciseAnswersShown(prev => ({ ...prev, [ex.id]: !prev[ex.id] }))
                        }
                        className="min-h-[40px] px-3 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-[#7958F5] cursor-pointer"
                      >
                        {isAnswerShown ? 'Hide Answer' : 'Show Answer'}
                      </button>
                    </div>

                    {isAnswerShown && (
                      <div className="p-3 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-xs text-slate-700 dark:text-slate-200">
                        {ex.matchingPairs ? (
                          <div className="space-y-1">
                            <strong>Correct Pairs:</strong>
                            {ex.matchingPairs.map(p => (
                              <div key={p.left}>
                                • {p.left} → {p.right}
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div>
                            <strong>Answer:</strong> {ex.correctAnswer}
                          </div>
                        )}
                      </div>
                    )}

                    {feedback && (
                      <div
                        className={`p-3 rounded-xl border text-xs space-y-1 ${
                          feedback.isCorrect
                            ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                            : 'bg-rose-50 dark:bg-rose-950/30 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-200'
                        }`}
                      >
                        <div className="font-bold flex items-center gap-1.5">
                          {feedback.isCorrect ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          ) : (
                            <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                          )}
                          <span>{feedback.statusLabel}</span>
                          {checkedInfo?.note && <span>— {checkedInfo.note}</span>}
                        </div>
                        <p>{feedback.ruleExplanation}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Daily Quiz */}
          <div className="space-y-4 pt-5 border-t border-slate-100 dark:border-[#2B2363]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
                  Daily Quiz ({displayedQuizQuestions.length} Questions)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Score 70% or higher to automatically record Day {day.dayNumber} completion.
                </p>
              </div>
              <span className="text-xs font-bold text-[#7958F5] dark:text-[#b8a5ff] tabular-nums">
                {quizStats.answered}/{quizStats.total} answered
              </span>
            </div>

            {quizSubmitted ? (
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      Quiz Completed
                    </div>
                    <div className="text-2xl font-black text-slate-900 dark:text-white tabular-nums">
                      {quizStats.correct}/{quizStats.total} ({persistedQuizSummary?.score ?? Math.round((quizStats.correct / quizStats.total) * 100)}%)
                    </div>
                    {persistedQuizSummary && (
                      <p className="text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                        Best Score: {persistedQuizSummary.bestScore}% · Attempts: {persistedQuizSummary.attemptsCount}
                      </p>
                    )}
                  </div>

                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="min-h-[44px]"
                    leftIcon={<RotateCcw className="w-4 h-4" />}
                    onClick={() => {
                      setQuizAnswers({});
                      setQuizSubmitted(false);
                      setQuizStepIdx(0);
                      setQuizAttemptNumber(n => n + 1);
                      setQuizStartedAtMs(Date.now());
                    }}
                  >
                    Retake Quiz (Rotated Order)
                  </Button>
                </div>

                <div className="space-y-2.5">
                  {displayedQuizQuestions.map((q, idx) => {
                    const isRight = quizAnswers[q.id] === q.correctIndex;
                    return (
                      <div
                        key={q.id}
                        className="p-3.5 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-1 text-xs"
                      >
                        <div className="flex items-start gap-2 font-bold text-slate-900 dark:text-white">
                          {isRight ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          ) : (
                            <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                          )}
                          <span>
                            {idx + 1}. {q.question}
                          </span>
                        </div>
                        <p className="pl-6 text-slate-600 dark:text-slate-300">
                          <strong>Answer:</strong> {q.options[q.correctIndex]} — {q.explanation}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : displayedQuizQuestions[quizStepIdx] ? (
              (() => {
                const q = displayedQuizQuestions[quizStepIdx];
                const pickedCanonical = quizAnswers[q.id];
                return (
                  <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-3.5">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400 tabular-nums">
                      <span>
                        Question {quizStepIdx + 1} of {displayedQuizQuestions.length}
                      </span>
                      <span>{activeLevelTab} Level</span>
                    </div>

                    <p className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                      {q.question}
                    </p>

                    <div className="space-y-2">
                      {q.displayOptions.map(opt => {
                        const selected = pickedCanonical === opt.canonicalIndex;
                        return (
                          <button
                            key={opt.canonicalIndex}
                            type="button"
                            onClick={() =>
                              setQuizAnswers(prev => ({
                                ...prev,
                                [q.id]: opt.canonicalIndex,
                              }))
                            }
                            className={`w-full min-h-[48px] px-4 py-2.5 rounded-xl border text-left text-xs sm:text-sm font-semibold cursor-pointer transition-colors ${
                              selected
                                ? 'bg-[#7958F5]/10 border-[#7958F5] text-[#7958F5] dark:text-white'
                                : 'bg-white dark:bg-[#18143F] border-slate-200 dark:border-[#2B2363] text-slate-800 dark:text-slate-100 hover:border-[#7958F5]'
                            }`}
                          >
                            {opt.text}
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="min-h-[44px]"
                        disabled={quizStepIdx === 0}
                        onClick={() => setQuizStepIdx(i => Math.max(0, i - 1))}
                      >
                        Previous
                      </Button>

                      {quizStepIdx < displayedQuizQuestions.length - 1 ? (
                        <Button
                          type="button"
                          variant="primary"
                          size="sm"
                          className="min-h-[44px]"
                          rightIcon={<ChevronRight className="w-4 h-4" />}
                          onClick={() =>
                            setQuizStepIdx(i =>
                              Math.min(displayedQuizQuestions.length - 1, i + 1)
                            )
                          }
                        >
                          Next Question
                        </Button>
                      ) : (
                        <Button
                          type="button"
                          variant="primary"
                          size="sm"
                          className="min-h-[44px]"
                          disabled={quizStats.answered < quizStats.total || quizSubmitting}
                          onClick={handleSubmitDailyQuiz}
                        >
                          {quizSubmitting ? 'Submitting...' : 'Submit Daily Quiz'}
                        </Button>
                      )}
                    </div>
                  </div>
                );
              })()
            ) : null}
          </div>

          {renderSectionNavFooter(5)}
        </section>
      )}

      {/* ================================================================= */}
      {/* SECTION 7: COMMON MISTAKES, SUMMARY, CHALLENGE & COMPLETION       */}
      {/* ================================================================= */}
      {shouldRenderSection('review') && (
        <section className="p-4 sm:p-6 rounded-3xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-6">
          {/* Common Mistakes */}
          <div className="space-y-3">
            <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
              Common Mistakes & Corrections
            </h2>
            <div className="space-y-2.5">
              {levelContent.commonMistakes.map((m, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-1.5 text-xs sm:text-sm"
                >
                  <div className="flex items-start gap-2 text-rose-700 dark:text-rose-300">
                    <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>
                      <strong>Incorrect:</strong> {m.incorrect}
                    </span>
                  </div>
                  <div className="flex items-start gap-2 text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>
                      <strong>Correct:</strong> {m.correct}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 pl-6">{m.why}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Revision Summary */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-1.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#7958F5] dark:text-[#b8a5ff]">
              Day {day.dayNumber} Revision Summary
            </h3>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              {levelContent.revisionSummary}
            </p>
            {renderTranslationControl('revision_summary', levelContent.revisionSummary)}
          </div>

          {/* Daily Challenge */}
          <div className="p-4 rounded-2xl bg-[#7958F5]/5 dark:bg-[#231D57]/60 border border-[#7958F5]/25 space-y-1.5">
            <div className="text-xs font-bold text-[#7958F5] dark:text-[#b8a5ff]">
              Daily Real-Life Challenge: {levelContent.dailyChallenge.title}
            </div>
            <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
              {levelContent.dailyChallenge.task}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              <strong>Success tip:</strong> {levelContent.dailyChallenge.successTip}
            </p>
          </div>

          {/* Completion Criteria & Final CTA */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Completion Checklist
            </div>
            <div className="space-y-1.5">
              {levelContent.completionCriteria.map((c, idx) => (
                <label
                  key={idx}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={Boolean(criteriaChecked[idx])}
                    onChange={() =>
                      setCriteriaChecked(prev => ({ ...prev, [idx]: !prev[idx] }))
                    }
                    className="mt-0.5 rounded border-slate-300 text-[#7958F5] focus:ring-[#7958F5]"
                  />
                  <span>{c}</span>
                </label>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200/70 dark:border-[#2B2363]">
              <Button
                type="button"
                variant={completionStatus === 'completed' ? 'secondary' : 'primary'}
                size="md"
                className="min-h-[44px]"
                disabled={savingCompletion}
                leftIcon={<CheckCircle2 className="w-4 h-4" />}
                onClick={handleToggleDayComplete}
              >
                {completionStatus === 'completed'
                  ? 'Completed (Tap to Unmark)'
                  : `Complete Day ${day.dayNumber}`}
              </Button>

              <Button
                type="button"
                variant="outline"
                size="md"
                className="min-h-[44px]"
                leftIcon={<Sparkles className="w-4 h-4 text-[#7958F5]" />}
                onClick={() =>
                  onAskCoach(
                    `Review my Day ${day.dayNumber} English progress on "${levelContent.title}" (${activeLevelTab}) and test me with 2 short follow-up prompts.`,
                    activeLevelTab
                  )
                }
              >
                Ask AI Coach for Bonus Practice
              </Button>
            </div>
          </div>

          {renderSectionNavFooter(6)}
        </section>
      )}

      {/* Sequential 30-Day Navigation Footer */}
      {onSelectLesson && (previousLesson || nextLesson) && (
        <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 border-t border-slate-200 dark:border-[#2B2363]">
          {previousLesson ? (
            <button
              type="button"
              onClick={() => {
                stopSequencePlayback();
                onSelectLesson(previousLesson.id);
              }}
              className="min-h-[44px] px-4 py-2.5 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] hover:border-[#7958F5] text-left flex items-center gap-2 cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-4 h-4 text-[#7958F5] shrink-0" />
              <div className="min-w-0">
                <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  Previous Day
                </div>
                <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                  {previousLesson.title}
                </div>
              </div>
            </button>
          ) : (
            <div />
          )}

          {nextLesson && (
            <button
              type="button"
              onClick={() => {
                stopSequencePlayback();
                onSelectLesson(nextLesson.id);
              }}
              className="min-h-[44px] px-4 py-2.5 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] hover:border-[#7958F5] text-right flex items-center justify-end gap-2 cursor-pointer transition-colors sm:ml-auto"
            >
              <div className="min-w-0">
                <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  Next Day
                </div>
                <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                  {nextLesson.title}
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#7958F5] shrink-0" />
            </button>
          )}
        </div>
      )}
    </div>
  );
};
