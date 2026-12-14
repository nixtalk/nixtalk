import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  BookmarkCheck,
  BookmarkPlus,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Edit3,
  Eye,
  EyeOff,
  HelpCircle,
  Languages,
  Layers,
  ListChecks,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  AcademyCourseLevelId,
  AcademyLessonContentSchema,
  AcademySkillLessonContent,
  AcademySkillTopic,
  GrammarModuleDefinition,
  GrammarTopicDefinition,
  LessonInteractiveExerciseSpec,
  ThirtyDayDayPlan,
} from '../../types/englishAcademy';
import { MessageTranslationUiEntry } from '../../types';
import { Button } from '../common/Button';
import { PronunciationButton } from '../common/PronunciationButton';
import { TranslationBlock } from '../common/TranslationBlock';
import { SpeakingPracticeWidget } from './SpeakingPracticeWidget';
import { translateText } from '../../lib/translationService';
import { computeContentHash } from '../../lib/translationPolicy';
import { getLanguageCode } from '../../lib/languageUtils';
import { ACADEMY_COURSE_IDS, findGrammarTopicById } from '../../lib/englishAcademyCurriculum';
import { getSkillLessonContent } from '../../lib/skillCourses';
import {
  buildAcademyProgressDocId,
  inferAcademySkillArea,
  recordAcademyQuizAttempt,
} from '../../lib/englishAcademyService';
import { TestAttemptRecord } from '../../lib/learningService';
import {
  buildSmartAcademyQuiz,
  buildStructuredFeedback,
  buildWordChipsForSentence,
  checkInteractiveAnswer,
  SmartQuizQuestion,
} from '../../lib/interactivePracticeEngine';

export type AcademySelectedDetail =
  | {
      kind: 'grammar';
      module: GrammarModuleDefinition;
      topic: GrammarTopicDefinition;
    }
  | {
      kind: 'skill';
      skillTitle: string;
      courseId: string;
      topic: AcademySkillTopic;
    }
  | {
      kind: 'thirty_day';
      day: ThirtyDayDayPlan;
      linkedGrammarTopics: GrammarTopicDefinition[];
    };

interface AcademyLessonBlueprintViewProps {
  detail: AcademySelectedDetail;
  userId: string;
  selectedLevel?: AcademyCourseLevelId;
  explanationLanguage: string;
  explanationLanguageCode: string;
  completionStatus: 'not_started' | 'in_progress' | 'completed';
  testAttempts?: TestAttemptRecord[];
  courseProgressEntry?: Record<string, any>;
  previouslyMissedQuestionIds?: string[];
  weakTopicIds?: string[];
  onBack: () => void;
  onToggleCompleted: (nextStatus: 'completed' | 'in_progress') => Promise<void>;
  onAskCoach: (topicPrompt: string, level: AcademyCourseLevelId) => void;
  onOpenWritingEvaluator?: (promptTitle: string) => void;
  onOpenGrammarTopic?: (topicId: string) => void;
  onQuickSaveVocabWord?: (word: string, meaning: string, example?: string) => Promise<void>;
  onQuizRecorded?: (docId: string, patch: Record<string, any>) => void;
  previousLesson?: { id: string; title: string } | null;
  nextLesson?: { id: string; title: string } | null;
  onSelectLesson?: (lessonId: string) => void;
}

const LEVEL_TABS: Array<{ id: AcademyCourseLevelId; label: string; cefr: string }> = [
  { id: 'Beginner', label: 'Beginner', cefr: 'A1–A2' },
  { id: 'Intermediate', label: 'Intermediate', cefr: 'B1–B2' },
  { id: 'Advanced', label: 'Advanced', cefr: 'C1–C2' },
];

const EXERCISE_TYPE_LABELS: Record<LessonInteractiveExerciseSpec['type'], string> = {
  multiple_choice: 'Multiple Choice',
  identify_form: 'Identify Form / Role',
  fill_in_blank: 'Fill in the Blank',
  sentence_correction: 'Sentence Correction',
  reorder_words: 'Word Order Practice',
  speaking_prompt: 'Speaking Prompt',
  writing_prompt: 'Writing Prompt',
};

function isExerciseAnswerCorrect(
  userVal: string,
  ex: LessonInteractiveExerciseSpec
): boolean {
  return checkInteractiveAnswer(
    userVal,
    ex.correctAnswer,
    ex.acceptableAnswers || []
  ).isCorrect;
}

export const AcademyLessonBlueprintView: React.FC<AcademyLessonBlueprintViewProps> = ({
  detail,
  userId,
  selectedLevel,
  explanationLanguage,
  explanationLanguageCode,
  completionStatus,
  testAttempts = [],
  courseProgressEntry,
  previouslyMissedQuestionIds = [],
  weakTopicIds = [],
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
  const itemId =
    detail.kind === 'grammar'
      ? detail.topic.id
      : detail.kind === 'skill'
      ? detail.topic.id
      : detail.day.id;

  const title =
    detail.kind === 'grammar'
      ? detail.topic.title
      : detail.kind === 'skill'
      ? detail.topic.title
      : detail.day.title;

  const level: AcademyCourseLevelId =
    detail.kind === 'grammar'
      ? detail.topic.level
      : detail.kind === 'skill'
      ? detail.topic.level
      : detail.day.levelFocus;

  const cefrRef =
    detail.kind === 'grammar'
      ? detail.topic.cefrReference
      : detail.kind === 'skill'
      ? detail.topic.cefrReference
      : level === 'Beginner'
      ? 'A1-A2'
      : level === 'Intermediate'
      ? 'B1-B2'
      : 'C1-C2';

  const estimatedMinutes =
    detail.kind === 'grammar'
      ? detail.topic.estimatedMinutes
      : detail.kind === 'skill'
      ? detail.topic.estimatedMinutes
      : detail.day.estimatedMinutes;

  const summaryText =
    detail.kind === 'grammar'
      ? detail.topic.objectiveSummary
      : detail.kind === 'skill'
      ? detail.topic.objectiveSummary
      : detail.day.learningObjective;

  const workedSchema: AcademyLessonContentSchema | undefined =
    detail.kind === 'grammar' ? detail.topic.workedSchema : undefined;

  const skillLesson: AcademySkillLessonContent | null = useMemo(
    () => (detail.kind === 'skill' ? getSkillLessonContent(detail.topic.id) : null),
    [detail]
  );

  const [translationEntries, setTranslationEntries] = useState<
    Record<string, MessageTranslationUiEntry>
  >({});
  const [activeLevelTab, setActiveLevelTab] = useState<AcademyCourseLevelId>(
    selectedLevel || level
  );
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizScope, setQuizScope] = useState<'topic' | 'module'>('topic');
  const [quizAttemptNumber, setQuizAttemptNumber] = useState(1);
  const [seenQuizQuestionIds, setSeenQuizQuestionIds] = useState<string[]>([]);
  const [quizStepIdx, setQuizStepIdx] = useState(0);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizSubmitting, setQuizSubmitting] = useState(false);
  const [persistedQuizSummary, setPersistedQuizSummary] = useState<{
    score: number;
    bestScore: number;
    attemptsCount: number;
  } | null>(null);
  const [guidedDrafts, setGuidedDrafts] = useState<Record<string, string>>({});
  const [revealedGuidedPractice, setRevealedGuidedPractice] = useState<Record<string, boolean>>({});
  const [exerciseInputs, setExerciseInputs] = useState<Record<string, string>>({});
  const [reorderPickedTokens, setReorderPickedTokens] = useState<
    Record<string, Array<{ uid: string; word: string }>>
  >({});
  const [exerciseChecked, setExerciseChecked] = useState<
    Record<string, { checked: boolean; isCorrect: boolean }>
  >({});
  const [exerciseHintsVisible, setExerciseHintsVisible] = useState<Record<string, boolean>>({});
  const [exerciseAnswersShown, setExerciseAnswersShown] = useState<Record<string, boolean>>({});
  const [savingCompletion, setSavingCompletion] = useState(false);
  const [savedExampleKeys, setSavedExampleKeys] = useState<Record<string, boolean>>({});
  const [savingExampleKey, setSavingExampleKey] = useState<string | null>(null);
  const [ttsSpeaking, setTtsSpeaking] = useState(false);
  const [ttsRate, setTtsRate] = useState<0.85 | 1 | 1.15>(1);
  const [showSkillTranscript, setShowSkillTranscript] = useState(false);
  const [showSkillWritingModel, setShowSkillWritingModel] = useState(false);

  const stopSkillTts = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setTtsSpeaking(false);
  };

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Reset interactive lesson state cleanly if user navigates directly to another topic
  useEffect(() => {
    stopSkillTts();
    setTranslationEntries({});
    setActiveLevelTab(selectedLevel || level);
    setQuizAnswers({});
    setQuizScope('topic');
    setQuizAttemptNumber(1);
    setSeenQuizQuestionIds([]);
    setQuizStepIdx(0);
    setQuizSubmitted(false);
    setPersistedQuizSummary(null);
    setGuidedDrafts({});
    setRevealedGuidedPractice({});
    setExerciseInputs({});
    setReorderPickedTokens({});
    setExerciseChecked({});
    setExerciseHintsVisible({});
    setExerciseAnswersShown({});
    setSavedExampleKeys({});
    setSavingExampleKey(null);
    setShowSkillTranscript(false);
    setShowSkillWritingModel(false);
  }, [itemId, selectedLevel, level]);

  const relatedTopics = useMemo(() => {
    if (detail.kind !== 'grammar' || !detail.topic.relatedTopicIds?.length) return [];
    return detail.topic.relatedTopicIds
      .map(id => findGrammarTopicById(id))
      .filter((match): match is NonNullable<ReturnType<typeof findGrammarTopicById>> => Boolean(match));
  }, [detail]);

  const smartQuizResult = useMemo(() => {
    if (detail.kind !== 'grammar' || !workedSchema?.quiz?.length) return null;
    return buildSmartAcademyQuiz({
      scope: quizScope,
      topicId: detail.topic.id,
      moduleId: detail.module.id,
      level: activeLevelTab,
      desiredCount: quizScope === 'topic' ? Math.max(5, workedSchema.quiz.length) : 8,
      attemptNumber: quizAttemptNumber,
      previouslyMissedQuestionIds,
      weakTopicIds,
      seenQuestionIds: seenQuizQuestionIds,
    });
  }, [
    detail,
    workedSchema?.quiz?.length,
    quizScope,
    activeLevelTab,
    quizAttemptNumber,
    previouslyMissedQuestionIds,
    weakTopicIds,
    seenQuizQuestionIds,
  ]);

  const orderedQuizQuestions: SmartQuizQuestion[] = useMemo(() => {
    if (smartQuizResult?.questions?.length) return smartQuizResult.questions;
    const base = workedSchema?.quiz || skillLesson?.quiz || [];
    return base.map(q => ({
      ...q,
      topicId: itemId,
      topicTitle: title,
      moduleId: detail.kind === 'grammar' ? detail.module.id : detail.kind === 'skill' ? detail.courseId : '',
      moduleTitle: detail.kind === 'grammar' ? detail.module.title : detail.kind === 'skill' ? detail.skillTitle : '',
      level: activeLevelTab,
      wasPreviouslyMissed: previouslyMissedQuestionIds.includes(q.id),
    }));
  }, [smartQuizResult, workedSchema?.quiz, skillLesson?.quiz, itemId, title, detail, activeLevelTab, previouslyMissedQuestionIds]);

  const topicAttemptStats = useMemo(() => {
    const matchingAttempts = testAttempts.filter(a => a.lessonId === itemId);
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
  }, [testAttempts, itemId, courseProgressEntry]);

  const activeExercisesList = workedSchema?.interactiveExercises || skillLesson?.interactiveExercises || [];

  const exerciseStats = useMemo(() => {
    const exercises = activeExercisesList;
    const checkedCount = exercises.filter(ex => exerciseChecked[ex.id]?.checked).length;
    const correctCount = exercises.filter(ex => exerciseChecked[ex.id]?.isCorrect).length;
    const hasProgress =
      Object.values(exerciseInputs).some(val => Boolean(val && val.trim())) ||
      checkedCount > 0 ||
      Object.values(exerciseHintsVisible).some(Boolean) ||
      Object.values(exerciseAnswersShown).some(Boolean);
    return {
      total: exercises.length,
      checked: checkedCount,
      correct: correctCount,
      hasProgress,
    };
  }, [
    activeExercisesList,
    exerciseInputs,
    exerciseChecked,
    exerciseHintsVisible,
    exerciseAnswersShown,
  ]);

  const quizStats = useMemo(() => {
    const questions = orderedQuizQuestions;
    const answeredCount = questions.filter(q => quizAnswers[q.id] !== undefined).length;
    const correctCount = questions.filter(q => quizAnswers[q.id] === q.correctIndex).length;
    return {
      total: questions.length,
      answered: answeredCount,
      correct: correctCount,
    };
  }, [orderedQuizQuestions, quizAnswers]);

  const handleToggleTranslation = async (key: string, englishText: string, forceTranslate = false) => {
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
          error: 'Sign in with your account to translate explanations.',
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
          contentType: detail.kind === 'grammar' ? 'grammar' : 'lesson',
          scopeType: 'learn',
          messageId: `${itemId}_${key}`,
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
      <div className="pt-2 space-y-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            disabled={isLoading}
            onClick={() => handleToggleTranslation(key, englishText, isError)}
            className="min-h-[36px] px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-[#130F35] hover:bg-[#7958F5]/10 text-xs font-semibold text-[#7958F5] dark:text-[#b8a5ff] inline-flex items-center gap-1.5 cursor-pointer transition-colors disabled:opacity-60 disabled:cursor-wait"
          >
            <Languages className="w-3.5 h-3.5 shrink-0" />
            <span>{buttonLabel}</span>
          </button>
          {explanationLanguageCode === 'en' && (
            <span className="text-[11px] text-slate-400">
              Change Explanation Language above for non-English support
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

  const handleToggleDone = async () => {
    if (savingCompletion) return;
    setSavingCompletion(true);
    try {
      await onToggleCompleted(completionStatus === 'completed' ? 'in_progress' : 'completed');
    } finally {
      setSavingCompletion(false);
    }
  };

  const handleCheckExercise = (ex: LessonInteractiveExerciseSpec, valueOverride?: string) => {
    const val = valueOverride ?? exerciseInputs[ex.id] ?? '';
    const isCorrect = isExerciseAnswerCorrect(val, ex);
    setExerciseChecked(prev => ({
      ...prev,
      [ex.id]: { checked: true, isCorrect },
    }));
  };

  const handleSaveExampleToVocab = async (
    key: string,
    wordOrPhrase: string,
    meaning: string,
    example?: string
  ) => {
    if (!onQuickSaveVocabWord || savingExampleKey === key || savedExampleKeys[key]) return;
    setSavingExampleKey(key);
    try {
      await onQuickSaveVocabWord(wordOrPhrase, meaning, example);
      setSavedExampleKeys(prev => ({ ...prev, [key]: true }));
    } finally {
      setSavingExampleKey(null);
    }
  };

  const handleSubmitSmartQuiz = async () => {
    if (quizSubmitting || orderedQuizQuestions.length === 0) return;
    setQuizSubmitting(true);
    try {
      const totalQuestions = orderedQuizQuestions.length;
      const correctCount = orderedQuizQuestions.filter(
        q => quizAnswers[q.id] === q.correctIndex
      ).length;
      const missedQuestions = orderedQuizQuestions.filter(
        q => quizAnswers[q.id] !== q.correctIndex
      );
      const missedQuestionIds = missedQuestions.map(q => q.id);
      const missedTopicIds = Array.from(new Set(missedQuestions.map(q => q.topicId)));
      const questionIds = orderedQuizQuestions.map(q => q.id);

      setSeenQuizQuestionIds(prev => Array.from(new Set([...prev, ...questionIds])));
      setQuizSubmitted(true);

      const courseId =
        detail.kind === 'grammar'
          ? ACADEMY_COURSE_IDS.grammar
          : detail.kind === 'skill'
          ? detail.courseId
          : ACADEMY_COURSE_IDS.program30Day;
      const moduleId = detail.kind === 'grammar' ? detail.module.id : undefined;

      const recorded = await recordAcademyQuizAttempt({
        userId,
        courseId,
        lessonId: quizScope === 'module' && moduleId ? `module_${moduleId}` : itemId,
        moduleId,
        topicTitle:
          quizScope === 'module' && detail.kind === 'grammar'
            ? `${detail.module.shortTitle} Smart Quiz`
            : title,
        quizScope,
        difficulty: activeLevelTab,
        nativeLanguageCode: explanationLanguageCode,
        totalQuestions,
        correctCount,
        questionIds,
        missedQuestionIds,
        missedTopicIds,
        exerciseTypeStats: {
          smart_quiz: {
            attempts: totalQuestions,
            incorrect: missedQuestionIds.length,
          },
        },
        answers: orderedQuizQuestions.map(q => ({
          questionId: q.id,
          topicId: q.topicId,
          isCorrect: quizAnswers[q.id] === q.correctIndex,
        })),
        durationSeconds: Math.max(30, totalQuestions * 20),
        existingProgress: courseProgressEntry,
      });

      setPersistedQuizSummary({
        score: recorded.score,
        bestScore: recorded.bestScore,
        attemptsCount: recorded.attemptsCount,
      });

      if (quizScope === 'topic') {
        const docId = buildAcademyProgressDocId(courseId, itemId);
        onQuizRecorded?.(docId, {
          courseId,
          lessonId: itemId,
          moduleId,
          skillArea: inferAcademySkillArea(courseId),
          level: activeLevelTab,
          status: recorded.status,
          score: recorded.bestScore,
          bestScore: recorded.bestScore,
          latestScore: recorded.score,
          attemptsCount: recorded.attemptsCount,
          lastPracticedAt: new Date().toISOString(),
        });
      }
    } finally {
      setQuizSubmitting(false);
    }
  };

  const activeLevelData = workedSchema?.levelAdaptations?.[activeLevelTab];

  return (
    <div className="space-y-5 max-w-4xl mx-auto pb-8">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-[#2B2363]">
        <div className="flex items-start gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[44px] min-w-[44px] px-3 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-slate-700 dark:text-slate-200 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer hover:border-[#7958F5]/60 shrink-0"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back</span>
          </button>

          <div className="min-w-0">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 truncate">
              {detail.kind === 'grammar'
                ? `${detail.module.title} · Topic ${detail.topic.order}`
                : detail.kind === 'skill'
                ? `${detail.skillTitle} · Topic ${detail.topic.order}`
                : `30-Day English Programme · Day ${detail.day.dayNumber} of 30`}
            </p>
            <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white tracking-tight">
              {title}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Level: <strong className="text-slate-800 dark:text-slate-200">{level}</strong>
              <span aria-hidden="true"> · </span>
              CEFR Ref: {cefrRef.replace('-', '–')}
              <span aria-hidden="true"> · </span>
              Est. {estimatedMinutes} min
              {detail.kind === 'grammar' && detail.topic.contentStatus === 'complete' && (
                <>
                  <span aria-hidden="true"> · </span>
                  <span className="text-[#7958F5] dark:text-[#b8a5ff] font-semibold">
                    Complete Lesson
                  </span>
                </>
              )}
              <span aria-hidden="true"> · </span>
              <span
                className={
                  completionStatus === 'completed'
                    ? 'text-emerald-600 dark:text-emerald-400 font-bold'
                    : ''
                }
              >
                {completionStatus === 'completed'
                  ? 'Completed'
                  : completionStatus === 'in_progress'
                  ? 'In Progress'
                  : 'Not Started'}
              </span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {onSelectLesson && (previousLesson || nextLesson) && (
            <div className="inline-flex items-center gap-1.5">
              <button
                type="button"
                disabled={!previousLesson}
                onClick={() => previousLesson && onSelectLesson(previousLesson.id)}
                title={previousLesson ? `Previous: ${previousLesson.title}` : 'First lesson'}
                className="min-h-[44px] px-3 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-slate-700 dark:text-slate-200 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer hover:border-[#7958F5]/60 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                disabled={!nextLesson}
                onClick={() => nextLesson && onSelectLesson(nextLesson.id)}
                title={nextLesson ? `Next: ${nextLesson.title}` : 'Last lesson'}
                className="min-h-[44px] px-3 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-slate-700 dark:text-slate-200 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer hover:border-[#7958F5]/60 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          <Button
            variant={completionStatus === 'completed' ? 'outline' : 'primary'}
            size="sm"
            className="min-h-[44px]"
            disabled={savingCompletion}
            leftIcon={<CheckCircle2 className="w-4 h-4" />}
            onClick={handleToggleDone}
          >
            {savingCompletion
              ? 'Saving...'
              : completionStatus === 'completed'
              ? 'Completed (Revisit Anytime)'
              : 'Mark Completed'}
          </Button>
        </div>
      </div>

      {/* Primary English Focus + Inline Explanation Language Translation */}
      <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#7958F5] dark:text-[#b8a5ff]">
            English Learning Focus
          </span>
          <PronunciationButton text={`${title}. ${summaryText}`} language="English" size="sm" />
        </div>

        <p className="text-sm sm:text-base text-slate-800 dark:text-slate-100 leading-relaxed">
          {workedSchema ? workedSchema.introduction : skillLesson ? skillLesson.introduction : summaryText}
        </p>

        {renderTranslationControl(
          'overview',
          workedSchema
            ? `${workedSchema.introduction}\n\n${workedSchema.definition}\n\n${workedSchema.detailedEnglishExplanation}`
            : skillLesson
            ? `${skillLesson.introduction}\n\n${skillLesson.levelVariants[activeLevelTab].explanation}`
            : `${title}: ${summaryText}`
        )}
      </div>

      {/* Full Authored Lesson / Worked Schema View */}
      {workedSchema ? (
        <div className="space-y-4">
          {/* 1. Definition & Detailed Explanation + Learning Objectives */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#7958F5]" />
                Definition & Core Explanation
              </h3>
              <p className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100 leading-relaxed">
                {workedSchema.definition}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {workedSchema.detailedEnglishExplanation}
              </p>
              {renderTranslationControl(
                'definition',
                `${workedSchema.definition}\n${workedSchema.detailedEnglishExplanation}`
              )}
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#7958F5]" />
                Learning Objectives
              </h3>
              <ul className="space-y-2">
                {workedSchema.learningObjectives.map((obj, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-200"
                  >
                    <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
              {workedSchema.examples.length > 0 && (
                <div className="pt-2 border-t border-slate-100 dark:border-[#2B2363]">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                    Quick Keyword & Form Examples
                  </p>
                  <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 leading-relaxed">
                    {workedSchema.examples.join(' · ')}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* 2. Level-Progressive Study Guide (Beginner / Intermediate / Advanced) */}
          {workedSchema.levelAdaptations && activeLevelData && (
            <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Compass className="w-4 h-4 text-[#7958F5]" />
                    Level-by-Level Depth Guide
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Switch between Beginner, Intermediate, and Advanced explanations anytime.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-1.5 shrink-0">
                  {LEVEL_TABS.map(tab => {
                    const isSelected = activeLevelTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveLevelTab(tab.id)}
                        className={`min-h-[40px] px-3 py-1.5 rounded-xl border text-xs font-bold cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-[#7958F5] text-white border-[#7958F5]'
                            : 'bg-slate-50 dark:bg-[#130F35] border-slate-200 dark:border-[#2B2363] text-slate-700 dark:text-slate-200 hover:border-[#7958F5]/60'
                        }`}
                      >
                        <span>{tab.label}</span>
                        <span
                          className={`hidden sm:inline ml-1 text-[10px] font-normal ${
                            isSelected ? 'text-white/85' : 'text-slate-400'
                          }`}
                        >
                          ({tab.cefr})
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-3">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#7958F5] dark:text-[#b8a5ff]">
                    {activeLevelTab} Focus
                  </span>
                  <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                    {activeLevelData.focus}
                  </p>
                  <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed mt-1">
                    {activeLevelData.explanation}
                  </p>
                </div>

                {activeLevelData.keyRules.length > 0 && (
                  <ul className="space-y-1.5 pt-1">
                    {activeLevelData.keyRules.map((rule, rIdx) => (
                      <li
                        key={rIdx}
                        className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-200"
                      >
                        <Check className="w-3.5 h-3.5 text-[#7958F5] shrink-0 mt-0.5" />
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {activeLevelData.examples.length > 0 && (
                  <div className="space-y-1.5 pt-2 border-t border-slate-200/70 dark:border-[#2B2363]">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {activeLevelTab} Examples
                    </p>
                    {activeLevelData.examples.map((exText, eIdx) => (
                      <div
                        key={eIdx}
                        className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-800 dark:text-slate-100"
                      >
                        <span>“{exText}”</span>
                        <PronunciationButton text={exText} language="English" size="sm" />
                      </div>
                    ))}
                  </div>
                )}

                {renderTranslationControl(
                  `level_${activeLevelTab}`,
                  `${activeLevelData.focus}. ${activeLevelData.explanation}\n${activeLevelData.keyRules.join('\n')}`
                )}
              </div>
            </div>
          )}

          {/* 3. Key Grammar Rules & Sentence Structures */}
          {workedSchema.rulesAndStructures && workedSchema.rulesAndStructures.length > 0 && (
            <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <ListChecks className="w-4 h-4 text-[#7958F5]" />
                Grammar Rules & Sentence Patterns
              </h3>
              <div className="space-y-3">
                {workedSchema.rulesAndStructures.map((rule, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-1.5"
                  >
                    <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                      {rule.ruleTitle}
                    </div>
                    {rule.pattern && (
                      <div className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] font-mono text-[11px] text-[#7958F5] dark:text-[#b8a5ff]">
                        {rule.pattern}
                      </div>
                    )}
                    <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                      {rule.explanation}
                    </p>
                    {rule.examples && rule.examples.length > 0 && (
                      <ul className="space-y-1 pt-1">
                        {rule.examples.map((ex, i) => (
                          <li
                            key={i}
                            className="text-xs font-medium text-slate-800 dark:text-slate-100"
                          >
                            • {ex}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
              {renderTranslationControl(
                'rules',
                workedSchema.rulesAndStructures
                  .map(r => `${r.ruleTitle}: ${r.explanation}`)
                  .join('\n')
              )}
            </div>
          )}

          {/* 4. Parts of Speech Classifications & Same-Word Multi-Function (Module 02) */}
          {workedSchema.partsOfSpeechClassifications && (
            <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Types & Classifications
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {workedSchema.partsOfSpeechClassifications.map((item, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] text-xs font-medium text-slate-800 dark:text-slate-200"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          )}

          {workedSchema.sameWordMultiFunctionExamples &&
            workedSchema.sameWordMultiFunctionExamples.length > 0 && (
              <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    Same Word, Different Roles in English
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    In English, a single word can change part of speech depending on how it works in the sentence.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {workedSchema.sameWordMultiFunctionExamples.map((item, idx) => {
                    const saveKey = `multifn_${idx}`;
                    const isSaved = Boolean(savedExampleKeys[saveKey]);
                    return (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-slate-900 dark:text-white">
                            “{item.word}” →{' '}
                            <span className="text-[#7958F5] dark:text-[#b8a5ff]">{item.role}</span>
                          </span>
                          <div className="flex items-center gap-1.5 shrink-0">
                            {onQuickSaveVocabWord && (
                              <button
                                type="button"
                                disabled={isSaved || savingExampleKey === saveKey}
                                onClick={() =>
                                  handleSaveExampleToVocab(
                                    saveKey,
                                    item.word,
                                    `${item.role}: ${item.explanation}`,
                                    item.sentence
                                  )
                                }
                                title="Save word to Vocabulary Notebook"
                                aria-label={`Save "${item.word}" to vocabulary`}
                                className={`min-w-[32px] min-h-[32px] px-2 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer border ${
                                  isSaved
                                    ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-400 text-emerald-700 dark:text-emerald-300'
                                    : 'bg-white dark:bg-[#18143F] border-slate-200 dark:border-[#2B2363] text-slate-600 dark:text-slate-300 hover:border-[#7958F5]'
                                }`}
                              >
                                {isSaved ? (
                                  <BookmarkCheck className="w-3.5 h-3.5" />
                                ) : (
                                  <BookmarkPlus className="w-3.5 h-3.5" />
                                )}
                              </button>
                            )}
                            <PronunciationButton text={item.sentence} language="English" size="sm" />
                          </div>
                        </div>
                        <p className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                          {item.sentence}
                        </p>
                        <p className="text-[11px] text-slate-600 dark:text-slate-300">
                          {item.explanation}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

          {/* 5. Tense 13-Field Formula Matrix (Module 12) */}
          {workedSchema.tenseFormula && (
            <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Sentence Formulas & Time Expressions
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363]">
                  <span className="font-bold text-slate-500 dark:text-slate-400 block mb-1">
                    Affirmative
                  </span>
                  <span className="font-mono text-slate-900 dark:text-white">
                    {workedSchema.tenseFormula.affirmative}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363]">
                  <span className="font-bold text-slate-500 dark:text-slate-400 block mb-1">
                    Negative
                  </span>
                  <span className="font-mono text-slate-900 dark:text-white">
                    {workedSchema.tenseFormula.negative}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363]">
                  <span className="font-bold text-slate-500 dark:text-slate-400 block mb-1">
                    Interrogative (Yes/No)
                  </span>
                  <span className="font-mono text-slate-900 dark:text-white">
                    {workedSchema.tenseFormula.interrogative}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363]">
                  <span className="font-bold text-slate-500 dark:text-slate-400 block mb-1">
                    WH-Question
                  </span>
                  <span className="font-mono text-slate-900 dark:text-white">
                    {workedSchema.tenseFormula.whQuestion}
                  </span>
                </div>
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-300 space-y-1">
                <p>
                  <strong className="text-slate-800 dark:text-slate-100">Time Expressions:</strong>{' '}
                  {workedSchema.tenseFormula.timeExpressions.join(' · ')}
                </p>
                <p>
                  <strong className="text-slate-800 dark:text-slate-100">Tense Comparison:</strong>{' '}
                  {workedSchema.tenseFormula.comparisonNote}
                </p>
              </div>
            </div>
          )}

          {/* 6. Complete Example Sentences & Audio + Inline Translation */}
          <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Volume2 className="w-4 h-4 text-[#7958F5]" />
              Examples in Complete Sentences
            </h3>
            <div className="space-y-2.5">
              {workedSchema.exampleSentences.map((ex, i) => {
                const saveKey = `exsent_${i}`;
                const isSaved = Boolean(savedExampleKeys[saveKey]);
                return (
                  <div
                    key={i}
                    className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] flex items-start justify-between gap-3"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        {ex.sentenceType && (
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#7958F5] dark:text-[#b8a5ff]">
                            {ex.sentenceType}
                          </span>
                        )}
                        {ex.usageContext && (
                          <span className="text-[11px] text-slate-500 dark:text-slate-400">
                            {ex.sentenceType ? '· ' : ''}
                            {ex.usageContext}
                          </span>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                        {ex.english}
                      </p>
                      {(ex.highlightFocus || ex.whyCorrect) && (
                        <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                          {ex.highlightFocus ? (
                            <>
                              <strong className="text-slate-700 dark:text-slate-200">Focus:</strong>{' '}
                              {ex.highlightFocus}
                              {ex.whyCorrect ? ' — ' : ''}
                            </>
                          ) : null}
                          {ex.whyCorrect}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {onQuickSaveVocabWord && (
                        <button
                          type="button"
                          disabled={isSaved || savingExampleKey === saveKey}
                          onClick={() =>
                            handleSaveExampleToVocab(
                              saveKey,
                              ex.english,
                              ex.whyCorrect || ex.usageContext || `Example from ${title}`,
                              ex.english
                            )
                          }
                          title="Save example to Vocabulary Notebook"
                          aria-label={`Save example "${ex.english}" to vocabulary`}
                          className={`min-w-[34px] min-h-[34px] px-2 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer border ${
                            isSaved
                              ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-400 text-emerald-700 dark:text-emerald-300'
                              : 'bg-white dark:bg-[#18143F] border-slate-200 dark:border-[#2B2363] text-slate-600 dark:text-slate-300 hover:border-[#7958F5]'
                          }`}
                        >
                          {isSaved ? (
                            <BookmarkCheck className="w-3.5 h-3.5" />
                          ) : (
                            <BookmarkPlus className="w-3.5 h-3.5" />
                          )}
                        </button>
                      )}
                      <PronunciationButton text={ex.english} language="English" size="sm" />
                    </div>
                  </div>
                );
              })}
            </div>
            {renderTranslationControl(
              'examples',
              workedSchema.exampleSentences.map(s => s.english).join('\n')
            )}
          </div>

          {/* 7. Real-Life Usage & Comparisons (plus Optional Comparison Table) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Real-Life Usage
              </h3>
              <ul className="space-y-2">
                {workedSchema.realLifeUsage.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-200 leading-relaxed"
                  >
                    <Check className="w-3.5 h-3.5 text-[#7958F5] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Compare with Related Concepts
              </h3>
              <div className="space-y-2.5">
                {workedSchema.comparisonWithRelatedConcepts.map((cmp, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-1 text-xs"
                  >
                    <div className="font-bold text-slate-900 dark:text-white">
                      {cmp.relatedConcept}
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      {cmp.differenceSummary}
                    </p>
                    <div className="pt-1 space-y-0.5 text-[11px] text-slate-700 dark:text-slate-200">
                      <p>• {cmp.contrastExampleA}</p>
                      <p>• {cmp.contrastExampleB}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {workedSchema.comparisonTable && (
            <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3 overflow-x-auto">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Quick Comparison Table
              </h3>
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-[#2B2363] text-slate-500 dark:text-slate-400">
                    {workedSchema.comparisonTable.columns.map((col, idx) => (
                      <th key={idx} className="py-2 pr-3 font-bold">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-[#2B2363]">
                  {workedSchema.comparisonTable.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="text-slate-700 dark:text-slate-200">
                      <td className="py-2.5 pr-3 font-semibold text-slate-900 dark:text-white">
                        {row[0]}
                      </td>
                      <td className="py-2.5 pr-3">{row[1]}</td>
                      <td className="py-2.5 pr-3">{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* 8. Common Mistakes & Guided Practice */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-500" />
                Common Mistakes to Avoid
              </h3>
              <div className="space-y-2.5">
                {workedSchema.commonMistakes.map((cm, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-1 text-xs"
                  >
                    <p className="text-rose-600 dark:text-rose-400 line-through">{cm.incorrect}</p>
                    <p className="text-emerald-600 dark:text-emerald-400 font-bold">{cm.correct}</p>
                    <p className="text-slate-600 dark:text-slate-300">{cm.why}</p>
                  </div>
                ))}
              </div>
              {renderTranslationControl(
                'mistakes',
                workedSchema.commonMistakes.map(m => `${m.correct} — ${m.why}`).join('\n')
              )}
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Edit3 className="w-4 h-4 text-[#7958F5]" />
                Guided Practice
              </h3>
              <div className="space-y-3">
                {workedSchema.guidedPractice.map(gp => {
                  const isRevealed = Boolean(revealedGuidedPractice[gp.id]);
                  return (
                    <div
                      key={gp.id}
                      className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-2 text-xs"
                    >
                      <p className="font-bold text-[#7958F5] dark:text-[#b8a5ff]">
                        {gp.instruction}
                      </p>
                      <p className="font-semibold text-slate-900 dark:text-white">{gp.prompt}</p>
                      <input
                        type="text"
                        value={guidedDrafts[gp.id] || ''}
                        onChange={e =>
                          setGuidedDrafts(prev => ({ ...prev, [gp.id]: e.target.value }))
                        }
                        placeholder="Type your try here before checking..."
                        className="w-full min-h-[40px] px-3 py-1.5 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#7958F5]"
                      />
                      <div className="flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setRevealedGuidedPractice(prev => ({
                              ...prev,
                              [gp.id]: !isRevealed,
                            }))
                          }
                          className="min-h-[36px] px-3 py-1.5 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] hover:border-[#7958F5] text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          {isRevealed ? (
                            <>
                              <EyeOff className="w-3.5 h-3.5" />
                              <span>Hide Model Answer</span>
                            </>
                          ) : (
                            <>
                              <Eye className="w-3.5 h-3.5" />
                              <span>Check Model Answer</span>
                            </>
                          )}
                        </button>
                      </div>
                      {isRevealed && (
                        <div className="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 text-emerald-800 dark:text-emerald-200 font-semibold">
                          Model Answer: {gp.modelAnswer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 9. Interactive Exercises (All exercises rendered with Check / Hint / Reveal) */}
          {workedSchema.interactiveExercises.length > 0 && (
            <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    Interactive Practice Exercises ({workedSchema.interactiveExercises.length})
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Practice applying the rules directly and check your answers immediately.
                  </p>
                </div>
                {exerciseStats.hasProgress && (
                  <div className="flex items-center gap-2">
                    {exerciseStats.checked > 0 && (
                      <span className="text-xs font-bold text-[#7958F5] dark:text-[#b8a5ff] tabular-nums">
                        Checked: {exerciseStats.correct}/{exerciseStats.total}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setExerciseInputs({});
                        setReorderPickedTokens({});
                        setExerciseChecked({});
                        setExerciseHintsVisible({});
                        setExerciseAnswersShown({});
                      }}
                      className="min-h-[34px] px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-[#130F35] text-[11px] font-semibold text-slate-600 dark:text-slate-300 inline-flex items-center gap-1 cursor-pointer hover:text-[#7958F5]"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Reset Exercises</span>
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-3.5">
                {workedSchema.interactiveExercises.map((ex, idx) => {
                  const userVal = exerciseInputs[ex.id] || '';
                  const status = exerciseChecked[ex.id];
                  const showHint = Boolean(exerciseHintsVisible[ex.id]);
                  const showAnswer = Boolean(exerciseAnswersShown[ex.id]);
                  const hasOptions =
                    (ex.type === 'multiple_choice' || ex.type === 'identify_form') &&
                    Array.isArray(ex.options) &&
                    ex.options.length > 0;

                  const chipSource =
                    ex.type === 'reorder_words' && ex.correctAnswer
                      ? buildWordChipsForSentence(ex.correctAnswer, `${itemId}_${ex.id}`).map(
                          (word, wIdx) => ({ uid: `${ex.id}_w_${wIdx}`, word })
                        )
                      : [];
                  const pickedTokens = reorderPickedTokens[ex.id] || [];
                  const pickedUidSet = new Set(pickedTokens.map(t => t.uid));
                  const remainingChips = chipSource.filter(c => !pickedUidSet.has(c.uid));

                  const structured =
                    status?.checked || showAnswer
                      ? buildStructuredFeedback({
                          exercise: ex,
                          isCorrect: Boolean(status?.isCorrect),
                          level: activeLevelTab,
                          topicTitle: title,
                          lessonExamples: workedSchema.exampleSentences,
                        })
                      : null;

                  return (
                    <div
                      key={ex.id}
                      className="p-4 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        <span>
                          Exercise {idx + 1} · {EXERCISE_TYPE_LABELS[ex.type] || 'Practice'}
                        </span>
                        {status?.checked && (
                          <span
                            className={
                              status.isCorrect
                                ? 'text-emerald-600 dark:text-emerald-400'
                                : 'text-rose-600 dark:text-rose-400'
                            }
                          >
                            {status.isCorrect ? 'Correct' : 'Needs Correction'}
                          </span>
                        )}
                      </div>

                      <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white">
                        {ex.prompt}
                      </p>

                      {hasOptions ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {ex.options!.map(opt => {
                            const isPicked = userVal === opt;
                            const isRightOpt =
                              status?.checked && isExerciseAnswerCorrect(opt, ex);
                            const isWrongPicked =
                              status?.checked && isPicked && !status.isCorrect;

                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => {
                                  setExerciseInputs(prev => ({ ...prev, [ex.id]: opt }));
                                  handleCheckExercise(ex, opt);
                                }}
                                className={`w-full min-h-[44px] px-3 py-2 rounded-xl border text-left text-xs font-semibold flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                                  status?.checked
                                    ? isRightOpt
                                      ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-500 text-emerald-800 dark:text-emerald-200'
                                      : isWrongPicked
                                      ? 'bg-rose-50 dark:bg-rose-950/30 border-rose-500 text-rose-800 dark:text-rose-200'
                                      : 'bg-white dark:bg-[#18143F] border-slate-200 dark:border-[#2B2363] text-slate-500'
                                    : isPicked
                                    ? 'bg-[#7958F5]/10 border-[#7958F5] text-slate-900 dark:text-white'
                                    : 'bg-white dark:bg-[#18143F] border-slate-200 dark:border-[#2B2363] text-slate-800 dark:text-slate-100 hover:border-[#7958F5]'
                                }`}
                              >
                                <span>{opt}</span>
                                {isRightOpt && (
                                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                                )}
                                {isWrongPicked && (
                                  <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      ) : ex.type === 'reorder_words' && chipSource.length > 1 ? (
                        <div className="space-y-2.5">
                          <div className="min-h-[48px] p-2.5 rounded-xl bg-white dark:bg-[#18143F] border-2 border-dashed border-slate-200 dark:border-[#2B2363] flex flex-wrap gap-1.5 items-center">
                            {pickedTokens.length === 0 ? (
                              <span className="text-xs text-slate-400">
                                Tap the word chips below in order to build the sentence...
                              </span>
                            ) : (
                              pickedTokens.map(tok => (
                                <button
                                  key={tok.uid}
                                  type="button"
                                  onClick={() => {
                                    const nextTokens = pickedTokens.filter(t => t.uid !== tok.uid);
                                    setReorderPickedTokens(prev => ({
                                      ...prev,
                                      [ex.id]: nextTokens,
                                    }));
                                    setExerciseInputs(prev => ({
                                      ...prev,
                                      [ex.id]: nextTokens.map(t => t.word).join(' '),
                                    }));
                                    if (exerciseChecked[ex.id]?.checked) {
                                      setExerciseChecked(prev => {
                                        const next = { ...prev };
                                        delete next[ex.id];
                                        return next;
                                      });
                                    }
                                  }}
                                  className="min-h-[34px] px-2.5 py-1 rounded-lg bg-[#7958F5] text-white text-xs font-bold cursor-pointer hover:bg-[#6746e3]"
                                >
                                  {tok.word}
                                </button>
                              ))
                            )}
                          </div>

                          <div className="flex flex-wrap gap-1.5">
                            {remainingChips.map(tok => (
                              <button
                                key={tok.uid}
                                type="button"
                                onClick={() => {
                                  const nextTokens = [...pickedTokens, tok];
                                  setReorderPickedTokens(prev => ({
                                    ...prev,
                                    [ex.id]: nextTokens,
                                  }));
                                  setExerciseInputs(prev => ({
                                    ...prev,
                                    [ex.id]: nextTokens.map(t => t.word).join(' '),
                                  }));
                                  if (exerciseChecked[ex.id]?.checked) {
                                    setExerciseChecked(prev => {
                                      const next = { ...prev };
                                      delete next[ex.id];
                                      return next;
                                    });
                                  }
                                }}
                                className="min-h-[36px] px-3 py-1 rounded-lg bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] hover:border-[#7958F5] text-xs font-semibold text-slate-800 dark:text-slate-100 cursor-pointer"
                              >
                                {tok.word}
                              </button>
                            ))}
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            <Button
                              variant="primary"
                              size="sm"
                              className="min-h-[40px]"
                              disabled={pickedTokens.length === 0}
                              onClick={() =>
                                handleCheckExercise(
                                  ex,
                                  pickedTokens.map(t => t.word).join(' ')
                                )
                              }
                            >
                              Check Sentence
                            </Button>
                            {pickedTokens.length > 0 && (
                              <button
                                type="button"
                                onClick={() => {
                                  setReorderPickedTokens(prev => ({ ...prev, [ex.id]: [] }));
                                  setExerciseInputs(prev => ({ ...prev, [ex.id]: '' }));
                                  setExerciseChecked(prev => {
                                    const next = { ...prev };
                                    delete next[ex.id];
                                    return next;
                                  });
                                }}
                                className="min-h-[36px] px-2.5 text-xs font-semibold text-slate-500 hover:text-[#7958F5] cursor-pointer"
                              >
                                Clear Tiles
                              </button>
                            )}
                          </div>
                        </div>
                      ) : ex.type === 'speaking_prompt' ? (
                        <div className="space-y-3">
                          <SpeakingPracticeWidget
                            targetPhrase={ex.correctAnswer || ex.prompt}
                            targetLanguage="English"
                            nativeLanguage={explanationLanguage}
                            userId={userId}
                            promptHint={ex.hint}
                          />
                          <textarea
                            rows={2}
                            value={userVal}
                            onChange={e =>
                              setExerciseInputs(prev => ({ ...prev, [ex.id]: e.target.value }))
                            }
                            placeholder="Optional: write down the sentence you practiced..."
                            className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#7958F5]"
                          />
                        </div>
                      ) : ex.type === 'writing_prompt' ? (
                        <div className="space-y-2.5">
                          <textarea
                            rows={2}
                            value={userVal}
                            onChange={e => {
                              setExerciseInputs(prev => ({ ...prev, [ex.id]: e.target.value }));
                              if (exerciseChecked[ex.id]?.checked) {
                                setExerciseChecked(prev => {
                                  const next = { ...prev };
                                  delete next[ex.id];
                                  return next;
                                });
                              }
                            }}
                            placeholder="Write your response here..."
                            className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#7958F5]"
                          />
                          <div className="flex flex-wrap items-center gap-2">
                            {userVal.trim() && (
                              <Button
                                variant="primary"
                                size="sm"
                                className="min-h-[38px]"
                                onClick={() => handleCheckExercise(ex)}
                              >
                                Check Response
                              </Button>
                            )}
                            {onOpenWritingEvaluator && (
                              <Button
                                variant="outline"
                                size="sm"
                                className="min-h-[38px]"
                                leftIcon={<Edit3 className="w-3.5 h-3.5 text-[#7958F5]" />}
                                onClick={() => onOpenWritingEvaluator(`${title}: ${ex.prompt}`)}
                              >
                                Practice in Writing Evaluator
                              </Button>
                            )}
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                          <input
                            type="text"
                            value={userVal}
                            onChange={e => {
                              setExerciseInputs(prev => ({ ...prev, [ex.id]: e.target.value }));
                              if (exerciseChecked[ex.id]?.checked) {
                                setExerciseChecked(prev => {
                                  const next = { ...prev };
                                  delete next[ex.id];
                                  return next;
                                });
                              }
                            }}
                            onKeyDown={e => {
                              if (e.key === 'Enter' && userVal.trim()) {
                                handleCheckExercise(ex);
                              }
                            }}
                            placeholder={
                              ex.type === 'sentence_correction'
                                ? 'Type the corrected sentence...'
                                : ex.type === 'reorder_words'
                                ? 'Type the words in correct order...'
                                : 'Type your answer...'
                            }
                            className="flex-1 min-h-[44px] px-3 py-2 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#7958F5]"
                          />
                          <Button
                            variant="primary"
                            size="sm"
                            className="min-h-[44px] shrink-0"
                            disabled={!userVal.trim()}
                            onClick={() => handleCheckExercise(ex)}
                          >
                            Check Answer
                          </Button>
                        </div>
                      )}

                      <div className="flex flex-wrap items-center gap-2">
                        {(ex.hint || structured?.hint) && (
                          <button
                            type="button"
                            onClick={() =>
                              setExerciseHintsVisible(prev => ({
                                ...prev,
                                [ex.id]: !showHint,
                              }))
                            }
                            className="min-h-[34px] px-2.5 py-1 rounded-lg bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-[11px] font-semibold text-slate-600 dark:text-slate-300 inline-flex items-center gap-1 cursor-pointer hover:border-[#7958F5]"
                          >
                            <HelpCircle className="w-3.5 h-3.5 text-[#7958F5]" />
                            <span>{showHint ? 'Hide Hint' : 'Show Hint'}</span>
                          </button>
                        )}
                        {ex.correctAnswer && !hasOptions && (
                          <button
                            type="button"
                            onClick={() =>
                              setExerciseAnswersShown(prev => ({
                                ...prev,
                                [ex.id]: !showAnswer,
                              }))
                            }
                            className="min-h-[34px] px-2.5 py-1 rounded-lg bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-[11px] font-semibold text-slate-600 dark:text-slate-300 inline-flex items-center gap-1 cursor-pointer hover:border-[#7958F5]"
                          >
                            {showAnswer ? (
                              <>
                                <EyeOff className="w-3.5 h-3.5" />
                                <span>Hide Answer</span>
                              </>
                            ) : (
                              <>
                                <Eye className="w-3.5 h-3.5" />
                                <span>Show Answer</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>

                      {showHint && (ex.hint || structured?.hint) && (
                        <p className="text-xs text-[#7958F5] dark:text-[#b8a5ff]">
                          Hint: {ex.hint || structured?.hint}
                        </p>
                      )}

                      {structured && (
                        <div
                          className={`p-3.5 rounded-xl border text-xs space-y-1.5 ${
                            status?.checked && !status.isCorrect && !showAnswer
                              ? 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800/60 text-rose-900 dark:text-rose-100'
                              : 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/60 text-emerald-900 dark:text-emerald-100'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-bold">
                              {showAnswer && !status?.checked
                                ? 'Model Answer'
                                : structured.statusLabel}
                            </span>
                            {status?.checked && !status.isCorrect && (
                              <button
                                type="button"
                                onClick={() => {
                                  setExerciseInputs(prev => ({ ...prev, [ex.id]: '' }));
                                  setReorderPickedTokens(prev => ({ ...prev, [ex.id]: [] }));
                                  setExerciseChecked(prev => {
                                    const next = { ...prev };
                                    delete next[ex.id];
                                    return next;
                                  });
                                  setExerciseAnswersShown(prev => ({ ...prev, [ex.id]: false }));
                                }}
                                className="inline-flex items-center gap-1 font-bold underline cursor-pointer"
                              >
                                <RotateCcw className="w-3 h-3" />
                                <span>Try Again</span>
                              </button>
                            )}
                          </div>

                          {ex.correctAnswer && (status?.isCorrect || showAnswer) && (
                            <p className="font-bold">Answer: {ex.correctAnswer}</p>
                          )}

                          {status?.checked && !status.isCorrect && !showAnswer && (
                            <p>{structured.correctionNotice}</p>
                          )}

                          <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                            {structured.ruleExplanation}
                          </p>

                          {structured.acceptableAlternatives.length > 0 &&
                            (status?.isCorrect || showAnswer) && (
                              <p className="text-[11px] text-slate-600 dark:text-slate-300">
                                Also accepted: {structured.acceptableAlternatives.join(' · ')}
                              </p>
                            )}

                          {structured.extraExample && (
                            <p className="text-[11px] text-slate-600 dark:text-slate-300 italic">
                              Example: “{structured.extraExample}”
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 10. Smart Multi-Question Quiz (Stepped Navigation + Module Scope + Persistence) */}
          {orderedQuizQuestions.length > 0 && (
            <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    Smart Grammar Quiz ({orderedQuizQuestions.length} Questions · {activeLevelTab})
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Prioritizes missed items and records genuine attempt scores to your progress.
                    {topicAttemptStats.attemptsCount > 0 && (
                      <>
                        {' '}
                        · Attempts: {topicAttemptStats.attemptsCount}
                        {topicAttemptStats.bestScore !== null ? ` · Best: ${topicAttemptStats.bestScore}%` : ''}
                        {topicAttemptStats.latestScore !== null ? ` · Latest: ${topicAttemptStats.latestScore}%` : ''}
                      </>
                    )}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setQuizScope('topic');
                      setQuizAnswers({});
                      setQuizStepIdx(0);
                      setQuizSubmitted(false);
                    }}
                    className={`min-h-[36px] px-3 py-1 rounded-xl text-xs font-semibold border cursor-pointer ${
                      quizScope === 'topic'
                        ? 'bg-[#7958F5] text-white border-[#7958F5]'
                        : 'bg-slate-50 dark:bg-[#130F35] border-slate-200 dark:border-[#2B2363] text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    This Lesson
                  </button>
                  {detail.kind === 'grammar' && (
                    <button
                      type="button"
                      onClick={() => {
                        setQuizScope('module');
                        setQuizAnswers({});
                        setQuizStepIdx(0);
                        setQuizSubmitted(false);
                      }}
                      className={`min-h-[36px] px-3 py-1 rounded-xl text-xs font-semibold border cursor-pointer ${
                        quizScope === 'module'
                          ? 'bg-[#7958F5] text-white border-[#7958F5]'
                          : 'bg-slate-50 dark:bg-[#130F35] border-slate-200 dark:border-[#2B2363] text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      Module Smart Quiz
                    </button>
                  )}
                </div>
              </div>

              {smartQuizResult?.exhaustionNotice && (
                <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 text-xs text-amber-800 dark:text-amber-200">
                  {smartQuizResult.exhaustionNotice}
                </div>
              )}

              {quizSubmitted ? (
                /* Quiz Review Screen */
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-0.5">
                      <p className="text-sm font-black text-slate-900 dark:text-white tabular-nums">
                        Quiz Complete: {quizStats.correct}/{quizStats.total} (
                        {quizStats.total > 0
                          ? Math.round((quizStats.correct / quizStats.total) * 100)
                          : 0}
                        %)
                      </p>
                      {persistedQuizSummary && (
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                          Best score: {persistedQuizSummary.bestScore}% · Total saved attempts:{' '}
                          {persistedQuizSummary.attemptsCount}
                        </p>
                      )}
                    </div>
                    <Button
                      variant="primary"
                      size="sm"
                      className="min-h-[40px]"
                      leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
                      onClick={() => {
                        setQuizAnswers({});
                        setQuizStepIdx(0);
                        setQuizSubmitted(false);
                        setQuizAttemptNumber(prev => prev + 1);
                      }}
                    >
                      Retry with Varied Questions
                    </Button>
                  </div>

                  <div className="space-y-2.5">
                    {orderedQuizQuestions.map((q, idx) => {
                      const pickedIdx = quizAnswers[q.id];
                      const isCorrect = pickedIdx === q.correctIndex;
                      return (
                        <div
                          key={q.id}
                          className={`p-3.5 rounded-xl border text-xs space-y-1.5 ${
                            isCorrect
                              ? 'bg-emerald-50/70 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/50'
                              : 'bg-rose-50/70 dark:bg-rose-950/20 border-rose-200 dark:border-rose-800/50'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-bold text-slate-900 dark:text-white">
                              {idx + 1}. {q.question}
                            </span>
                            <span
                              className={`font-bold shrink-0 ${
                                isCorrect
                                  ? 'text-emerald-700 dark:text-emerald-300'
                                  : 'text-rose-700 dark:text-rose-300'
                              }`}
                            >
                              {isCorrect ? 'Correct' : 'Missed'}
                            </span>
                          </div>
                          {!isCorrect && pickedIdx !== undefined && (
                            <p className="text-rose-700 dark:text-rose-300">
                              Your answer: {q.options[pickedIdx]}
                            </p>
                          )}
                          <p className="font-semibold text-emerald-700 dark:text-emerald-300">
                            Correct answer: {q.options[q.correctIndex]}
                          </p>
                          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                            {q.explanation}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                /* Stepped Single-Question Quiz Flow */
                (() => {
                  const safeStepIdx = Math.min(quizStepIdx, orderedQuizQuestions.length - 1);
                  const activeQ = orderedQuizQuestions[safeStepIdx];
                  if (!activeQ) return null;
                  const pickedIdx = quizAnswers[activeQ.id];
                  const answered = pickedIdx !== undefined;
                  const allAnswered = quizStats.answered >= orderedQuizQuestions.length;
                  const progressPct = Math.round(
                    ((safeStepIdx + 1) / orderedQuizQuestions.length) * 100
                  );

                  return (
                    <div className="space-y-3.5">
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                          <span>
                            Question {safeStepIdx + 1} of {orderedQuizQuestions.length}
                            {activeQ.topicTitle && quizScope === 'module'
                              ? ` · ${activeQ.topicTitle}`
                              : ''}
                            {activeQ.wasPreviouslyMissed ? ' · Priority Review' : ''}
                          </span>
                          <span className="tabular-nums">
                            {quizStats.answered}/{orderedQuizQuestions.length} answered
                          </span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-[#130F35] overflow-hidden">
                          <div
                            className="h-full bg-[#7958F5] transition-all duration-300"
                            style={{ width: `${progressPct}%` }}
                          />
                        </div>
                      </div>

                      <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-3">
                        <p className="text-sm font-bold text-slate-900 dark:text-white">
                          {activeQ.question}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {activeQ.options.map((opt, optIdx) => {
                            const isRight = optIdx === activeQ.correctIndex;
                            const isPicked = pickedIdx === optIdx;
                            return (
                              <button
                                key={`${activeQ.id}_${optIdx}`}
                                type="button"
                                onClick={() =>
                                  setQuizAnswers(prev => ({ ...prev, [activeQ.id]: optIdx }))
                                }
                                className={`w-full min-h-[44px] px-3 py-2 rounded-xl border text-left text-xs font-semibold flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                                  answered
                                    ? isRight
                                      ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-500 text-emerald-800 dark:text-emerald-200'
                                      : isPicked
                                      ? 'bg-rose-50 dark:bg-rose-950/30 border-rose-500 text-rose-800 dark:text-rose-200'
                                      : 'bg-white dark:bg-[#18143F] border-slate-200 dark:border-[#2B2363] text-slate-400'
                                    : 'bg-white dark:bg-[#18143F] border-slate-200 dark:border-[#2B2363] text-slate-800 dark:text-slate-100 hover:border-[#7958F5]'
                                }`}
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
                          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
                            <strong>Explanation:</strong> {activeQ.explanation}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="min-h-[40px]"
                          disabled={safeStepIdx === 0}
                          leftIcon={<ChevronLeft className="w-4 h-4" />}
                          onClick={() => setQuizStepIdx(i => Math.max(0, i - 1))}
                        >
                          Previous
                        </Button>

                        <div className="flex items-center gap-2">
                          {safeStepIdx < orderedQuizQuestions.length - 1 ? (
                            <Button
                              variant="primary"
                              size="sm"
                              className="min-h-[40px]"
                              rightIcon={<ChevronRight className="w-4 h-4" />}
                              onClick={() =>
                                setQuizStepIdx(i =>
                                  Math.min(orderedQuizQuestions.length - 1, i + 1)
                                )
                              }
                            >
                              Next Question
                            </Button>
                          ) : (
                            <Button
                              variant="primary"
                              size="sm"
                              className="min-h-[40px]"
                              disabled={!allAnswered || quizSubmitting}
                              isLoading={quizSubmitting}
                              onClick={handleSubmitSmartQuiz}
                            >
                              Finish & Review Quiz
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })()
              )}
            </div>
          )}

          {/* 11. Lesson Summary & Related Topics */}
          <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Lesson Summary</h3>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              {workedSchema.summary}
            </p>
            {renderTranslationControl('summary', workedSchema.summary)}

            {relatedTopics.length > 0 && onOpenGrammarTopic && (
              <div className="pt-3 border-t border-slate-100 dark:border-[#2B2363] space-y-2">
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  Continue to Connected Grammar Topics
                </p>
                <div className="flex flex-wrap gap-2">
                  {relatedTopics.map(rel => (
                    <button
                      key={rel.topic.id}
                      type="button"
                      onClick={() => onOpenGrammarTopic(rel.topic.id)}
                      className="min-h-[40px] px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] hover:border-[#7958F5] text-xs font-semibold text-slate-800 dark:text-slate-100 inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>
                        {rel.module.shortTitle}: {rel.topic.title}
                      </span>
                      <ChevronRight className="w-3.5 h-3.5 text-[#7958F5]" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      ) : skillLesson ? (
        /* Complete 3-Level Standalone Skill Course View (Speaking, Writing, Listening, Reading) */
        (() => {
          const levelContent = skillLesson.levelVariants[activeLevelTab];
          const playAudioLines = (lines: Array<{ speaker: string; text: string }>) => {
            if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
            window.speechSynthesis.cancel();
            const fullText = lines.map(l => `${l.speaker ? `${l.speaker}: ` : ''}${l.text}`).join('. ');
            const utt = new SpeechSynthesisUtterance(fullText);
            utt.lang = 'en-US';
            utt.rate = ttsRate;
            utt.onend = () => setTtsSpeaking(false);
            utt.onerror = () => setTtsSpeaking(false);
            setTtsSpeaking(true);
            window.speechSynthesis.speak(utt);
          };

          return (
            <div className="space-y-4">
              {/* Objectives + Level Switcher */}
              <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <Compass className="w-4 h-4 text-[#7958F5]" />
                      Level-Adapted Skill Guide ({activeLevelTab})
                    </h3>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Switch Beginner, Intermediate, or Advanced depth anytime without losing progress.
                    </p>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 shrink-0">
                    {LEVEL_TABS.map(tab => {
                      const isSelected = activeLevelTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => {
                            stopSkillTts();
                            setActiveLevelTab(tab.id);
                          }}
                          className={`min-h-[40px] px-3 py-1.5 rounded-xl border text-xs font-bold cursor-pointer transition-colors ${
                            isSelected
                              ? 'bg-[#7958F5] text-white border-[#7958F5]'
                              : 'bg-slate-50 dark:bg-[#130F35] border-slate-200 dark:border-[#2B2363] text-slate-700 dark:text-slate-200 hover:border-[#7958F5]/60'
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-2">
                    <div className="text-xs font-bold text-[#7958F5] dark:text-[#b8a5ff]">
                      {levelContent.focus}
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                      {levelContent.explanation}
                    </p>
                    {renderTranslationControl(
                      `skill_exp_${activeLevelTab}`,
                      `${levelContent.focus}. ${levelContent.explanation}`
                    )}
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-2">
                    <div className="text-xs font-bold text-slate-900 dark:text-white">
                      Learning Objectives & Key Strategies
                    </div>
                    <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-200">
                      {skillLesson.objectives.map((o, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{o}</span>
                        </li>
                      ))}
                      {levelContent.keyStrategies.map((st, i) => (
                        <li key={`st_${i}`} className="flex items-start gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-[#7958F5] shrink-0 mt-0.5" />
                          <span>{st}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Key Vocabulary & Useful Expressions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    Key Topic Vocabulary
                  </h3>
                  <div className="space-y-2.5">
                    {skillLesson.keyVocabulary.map((kv, i) => {
                      const saveKey = `skill_kv_${i}`;
                      const isSaved = Boolean(savedExampleKeys[saveKey]);
                      return (
                        <div
                          key={i}
                          className="p-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-1 text-xs"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-bold text-slate-900 dark:text-white">
                              {kv.word}{' '}
                              <span className="font-normal text-slate-500">({kv.partOfSpeech})</span>
                            </span>
                            <div className="flex items-center gap-1.5">
                              {onQuickSaveVocabWord && (
                                <button
                                  type="button"
                                  disabled={isSaved || savingExampleKey === saveKey}
                                  onClick={() =>
                                    handleSaveExampleToVocab(saveKey, kv.word, kv.meaning, kv.example)
                                  }
                                  className={`px-2 py-1 rounded-lg border text-[11px] font-semibold cursor-pointer ${
                                    isSaved
                                      ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-400 text-emerald-700'
                                      : 'bg-white dark:bg-[#18143F] border-slate-200 dark:border-[#2B2363] text-slate-700 dark:text-slate-200'
                                  }`}
                                >
                                  {isSaved ? 'Saved' : 'Save Word'}
                                </button>
                              )}
                              <PronunciationButton text={kv.word} language="English" size="sm" />
                            </div>
                          </div>
                          <p className="text-slate-700 dark:text-slate-200">{kv.meaning}</p>
                          <p className="text-slate-500 dark:text-slate-400 italic">"{kv.example}"</p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    Useful Expressions ({activeLevelTab})
                  </h3>
                  <div className="space-y-2.5">
                    {levelContent.usefulExpressions.map((expr, i) => (
                      <div
                        key={i}
                        className="p-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-1 text-xs"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-[#7958F5] dark:text-[#b8a5ff]">
                            {expr.expression}
                          </span>
                          <PronunciationButton text={expr.example} language="English" size="sm" />
                        </div>
                        <p className="text-slate-600 dark:text-slate-300">{expr.meaning}</p>
                        <p className="text-slate-800 dark:text-slate-100">"{expr.example}"</p>
                      </div>
                    ))}
                  </div>
                  {renderTranslationControl(
                    `skill_expr_${activeLevelTab}`,
                    levelContent.usefulExpressions.map(e => `${e.expression}: ${e.meaning} — "${e.example}"`).join('\n')
                  )}
                </div>
              </div>

              {/* Listening Web Speech Preview Audio Script */}
              {levelContent.audioScript && (
                <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
                  <div className="space-y-3">
                    <div className="space-y-1">
                      <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <Volume2 className="w-4 h-4 text-[#7958F5] shrink-0" />
                        <span>{levelContent.audioScript.title}</span>
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        {levelContent.audioScript.speakerContext}
                      </p>
                    </div>

                    <p className="text-xs text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/25 border border-amber-200/70 dark:border-amber-900/40 rounded-xl px-3 py-2 leading-relaxed">
                      Browser Speech Synthesis preview (generated from script — not an official studio recording).
                    </p>

                    <div className="flex flex-wrap items-center gap-2">
                      <Button
                        variant={ttsSpeaking ? 'outline' : 'primary'}
                        size="sm"
                        className="min-h-[40px]"
                        onClick={() =>
                          ttsSpeaking
                            ? stopSkillTts()
                            : playAudioLines(levelContent.audioScript!.scriptLines)
                        }
                      >
                        {ttsSpeaking ? 'Stop Audio' : 'Play Listening Audio'}
                      </Button>
                      <div className="inline-flex items-center gap-1.5">
                        {([0.85, 1, 1.15] as const).map(rate => (
                          <button
                            key={rate}
                            type="button"
                            onClick={() => setTtsRate(rate)}
                            className={`min-h-[40px] px-3 rounded-xl border text-xs font-bold cursor-pointer tabular-nums ${
                              ttsRate === rate
                                ? 'bg-[#7958F5] text-white border-[#7958F5]'
                                : 'bg-slate-50 dark:bg-[#130F35] border-slate-200 dark:border-[#2B2363] text-slate-700 dark:text-slate-200'
                            }`}
                          >
                            {rate}x
                          </button>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowSkillTranscript(v => !v)}
                        className="min-h-[40px] px-3 rounded-xl bg-slate-100 dark:bg-[#130F35] text-xs font-bold text-[#7958F5] dark:text-[#b8a5ff] hover:bg-[#7958F5]/10 cursor-pointer"
                      >
                        {showSkillTranscript ? 'Hide Transcript' : 'Show Transcript'}
                      </button>
                    </div>
                  </div>

                  <div>
                    {showSkillTranscript && (
                      <div className="mt-2 p-3.5 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-2 text-xs">
                        {levelContent.audioScript.scriptLines.map((line, i) => (
                          <p key={i} className="text-slate-800 dark:text-slate-100 leading-relaxed">
                            <strong className="text-[#7958F5] dark:text-[#b8a5ff]">{line.speaker}: </strong>
                            {line.text}
                          </p>
                        ))}
                        {renderTranslationControl(
                          `skill_transcript_${activeLevelTab}`,
                          levelContent.audioScript.scriptLines.map(l => `${l.speaker}: ${l.text}`).join('\n')
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Reading Passage */}
              {levelContent.readingPassage && (
                <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#7958F5] dark:text-[#b8a5ff]">
                        {levelContent.readingPassage.textType}
                      </span>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        {levelContent.readingPassage.title}
                      </h3>
                    </div>
                    <PronunciationButton
                      text={levelContent.readingPassage.paragraphs.join(' ')}
                      language="English"
                      size="sm"
                    />
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-3 text-xs sm:text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
                    {levelContent.readingPassage.paragraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                  {renderTranslationControl(
                    `skill_reading_${activeLevelTab}`,
                    levelContent.readingPassage.paragraphs.join('\n\n')
                  )}
                </div>
              )}

              {/* Speaking Dialogue & Challenge */}
              {levelContent.dialogue && (
                <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                        {levelContent.dialogue.title}
                      </h3>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {levelContent.dialogue.setting}
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        ttsSpeaking
                          ? stopSkillTts()
                          : playAudioLines(levelContent.dialogue!.lines)
                      }
                    >
                      {ttsSpeaking ? 'Stop Audio' : 'Listen to Dialogue'}
                    </Button>
                  </div>
                  <div className="space-y-2 text-xs">
                    {levelContent.dialogue.lines.map((line, i) => (
                      <div
                        key={i}
                        className="p-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] flex items-start justify-between gap-2"
                      >
                        <div>
                          <strong className="text-[#7958F5] dark:text-[#b8a5ff]">{line.speaker}: </strong>
                          <span className="text-slate-800 dark:text-slate-100">{line.text}</span>
                          {line.note && (
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                              {line.note}
                            </p>
                          )}
                        </div>
                        <PronunciationButton text={line.text} language="English" size="sm" />
                      </div>
                    ))}
                  </div>
                  {renderTranslationControl(
                    `skill_dialogue_${activeLevelTab}`,
                    levelContent.dialogue.lines.map(l => `${l.speaker}: ${l.text}`).join('\n')
                  )}
                </div>
              )}

              {levelContent.speakingChallenge && (
                <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    Speaking Practice Challenge
                  </h3>
                  <p className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                    {levelContent.speakingChallenge.prompt}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Pronunciation tip: {levelContent.speakingChallenge.pronunciationFocus}
                  </p>
                  <SpeakingPracticeWidget
                    targetPhrase={levelContent.speakingChallenge.targetPhrase}
                    targetLanguage="English"
                    nativeLanguage={explanationLanguage}
                    userId={userId}
                    promptHint={levelContent.speakingChallenge.followUpPrompt}
                  />
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] text-xs">
                    <strong>Sample Response:</strong> {levelContent.speakingChallenge.sampleResponse}
                  </div>
                </div>
              )}

              {/* Writing Task Blueprint */}
              {levelContent.writingTask && (
                <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                        {levelContent.writingTask.title}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        {levelContent.writingTask.instruction}
                      </p>
                    </div>
                    {onOpenWritingEvaluator && (
                      <Button
                        variant="primary"
                        size="sm"
                        className="min-h-[40px] shrink-0"
                        onClick={() => onOpenWritingEvaluator(levelContent.writingTask!.instruction)}
                      >
                        Practice in AI Writing Evaluator
                      </Button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-1.5">
                      <strong className="text-slate-900 dark:text-white">Structure Guide</strong>
                      {levelContent.writingTask.structureGuide.map((s, i) => (
                        <p key={i} className="text-slate-700 dark:text-slate-200">
                          {i + 1}. {s}
                        </p>
                      ))}
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-1.5">
                      <strong className="text-slate-900 dark:text-white">Self-Check Checklist</strong>
                      {levelContent.writingTask.checklist.map((c, i) => (
                        <p key={i} className="text-slate-700 dark:text-slate-200">
                          • {c}
                        </p>
                      ))}
                    </div>
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={() => setShowSkillWritingModel(v => !v)}
                      className="text-xs font-bold text-[#7958F5] dark:text-[#b8a5ff] hover:underline cursor-pointer"
                    >
                      {showSkillWritingModel ? 'Hide Model Answer & Improvements' : 'Show Model Answer & Improvements'}
                    </button>
                    {showSkillWritingModel && (
                      <div className="mt-2 p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/50 space-y-2 text-xs">
                        <p className="text-slate-900 dark:text-white whitespace-pre-line font-medium">
                          {levelContent.writingTask.modelAnswer}
                        </p>
                        <ul className="space-y-1 text-emerald-800 dark:text-emerald-200">
                          {levelContent.writingTask.improvementNotes.map((n, i) => (
                            <li key={i}>• {n}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Common Mistakes & Guided Practice */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-rose-500" />
                    Common Mistakes
                  </h3>
                  <div className="space-y-2.5 text-xs">
                    {levelContent.commonMistakes.map((cm, i) => (
                      <div
                        key={i}
                        className="p-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-1"
                      >
                        <p className="text-rose-600 dark:text-rose-400 line-through">{cm.incorrect}</p>
                        <p className="text-emerald-600 dark:text-emerald-400 font-bold">{cm.correct}</p>
                        <p className="text-slate-600 dark:text-slate-300">{cm.why}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Edit3 className="w-4 h-4 text-[#7958F5]" />
                    Guided Practice
                  </h3>
                  <div className="space-y-2.5 text-xs">
                    {levelContent.guidedPractice.map(gp => {
                      const isRev = Boolean(revealedGuidedPractice[gp.id]);
                      return (
                        <div
                          key={gp.id}
                          className="p-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-2"
                        >
                          <p className="font-bold text-[#7958F5] dark:text-[#b8a5ff]">{gp.instruction}</p>
                          <p className="font-semibold text-slate-900 dark:text-white">{gp.prompt}</p>
                          <input
                            type="text"
                            value={guidedDrafts[gp.id] || ''}
                            onChange={e =>
                              setGuidedDrafts(prev => ({ ...prev, [gp.id]: e.target.value }))
                            }
                            placeholder="Write your draft response..."
                            className="w-full min-h-[38px] px-3 py-1.5 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-xs text-slate-900 dark:text-white"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setRevealedGuidedPractice(prev => ({ ...prev, [gp.id]: !isRev }))
                            }
                            className="text-xs font-bold text-[#7958F5] dark:text-[#b8a5ff] cursor-pointer"
                          >
                            {isRev ? 'Hide Model Answer' : 'Show Model Answer'}
                          </button>
                          {isRev && (
                            <div className="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-200 font-semibold">
                              Model Answer: {gp.modelAnswer}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Interactive Skill Exercises */}
              {skillLesson.interactiveExercises.length > 0 && (
                <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    Interactive Skill Exercises ({skillLesson.interactiveExercises.length})
                  </h3>
                  <div className="space-y-3">
                    {skillLesson.interactiveExercises.map((ex, idx) => {
                      const val = exerciseInputs[ex.id] || '';
                      const st = exerciseChecked[ex.id];
                      const hasOpts = Array.isArray(ex.options) && ex.options.length > 0;
                      return (
                        <div
                          key={ex.id}
                          className="p-4 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-2.5 text-xs"
                        >
                          <div className="font-bold text-slate-900 dark:text-white">
                            {idx + 1}. {ex.prompt}
                          </div>
                          {hasOpts ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {ex.options!.map(opt => (
                                <button
                                  key={opt}
                                  type="button"
                                  onClick={() => {
                                    setExerciseInputs(prev => ({ ...prev, [ex.id]: opt }));
                                    handleCheckExercise(ex, opt);
                                  }}
                                  className={`min-h-[40px] px-3 py-2 rounded-xl border text-left font-semibold cursor-pointer ${
                                    st?.checked && isExerciseAnswerCorrect(opt, ex)
                                      ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-500 text-emerald-800 dark:text-emerald-200'
                                      : st?.checked && val === opt && !st.isCorrect
                                      ? 'bg-rose-50 dark:bg-rose-950/30 border-rose-500 text-rose-800 dark:text-rose-200'
                                      : 'bg-white dark:bg-[#18143F] border-slate-200 dark:border-[#2B2363] text-slate-800 dark:text-slate-100'
                                  }`}
                                >
                                  {opt}
                                </button>
                              ))}
                            </div>
                          ) : (
                            <div className="flex flex-col sm:flex-row gap-2">
                              <input
                                type="text"
                                value={val}
                                onChange={e =>
                                  setExerciseInputs(prev => ({ ...prev, [ex.id]: e.target.value }))
                                }
                                placeholder="Type your answer..."
                                className="flex-1 min-h-[40px] px-3 py-1.5 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-xs text-slate-900 dark:text-white"
                              />
                              <Button
                                variant="primary"
                                size="sm"
                                disabled={!val.trim()}
                                onClick={() => handleCheckExercise(ex)}
                              >
                                Check Answer
                              </Button>
                            </div>
                          )}
                          {st?.checked && (
                            <p
                              className={`font-semibold ${
                                st.isCorrect
                                  ? 'text-emerald-700 dark:text-emerald-300'
                                  : 'text-rose-700 dark:text-rose-300'
                              }`}
                            >
                              {st.isCorrect ? 'Correct! ' : `Expected: ${ex.correctAnswer || ''}. `}
                              <span className="font-normal text-slate-600 dark:text-slate-300">
                                {ex.explanation}
                              </span>
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* End-of-Lesson Skill Quiz */}
              {orderedQuizQuestions.length > 0 && (
                <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                        Skill Check Quiz ({orderedQuizQuestions.length} Questions)
                      </h3>
                      {topicAttemptStats.attemptsCount > 0 && (
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          Attempts: {topicAttemptStats.attemptsCount}
                          {topicAttemptStats.bestScore !== null ? ` · Best: ${topicAttemptStats.bestScore}%` : ''}
                        </p>
                      )}
                    </div>
                    {quizSubmitted && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setQuizAnswers({});
                          setQuizSubmitted(false);
                        }}
                      >
                        Retry Quiz
                      </Button>
                    )}
                  </div>

                  <div className="space-y-3">
                    {orderedQuizQuestions.map((q, qIdx) => {
                      const pickedIdx = quizAnswers[q.id];
                      const isRight = pickedIdx === q.correctIndex;
                      return (
                        <div
                          key={q.id}
                          className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-2 text-xs"
                        >
                          <p className="font-bold text-slate-900 dark:text-white">
                            {qIdx + 1}. {q.question}
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                            {q.options.map((opt, oIdx) => (
                              <button
                                key={`${q.id}_${oIdx}`}
                                type="button"
                                disabled={quizSubmitted}
                                onClick={() =>
                                  setQuizAnswers(prev => ({ ...prev, [q.id]: oIdx }))
                                }
                                className={`min-h-[38px] px-3 py-1.5 rounded-xl border text-left font-semibold cursor-pointer ${
                                  quizSubmitted
                                    ? oIdx === q.correctIndex
                                      ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-500 text-emerald-800 dark:text-emerald-200'
                                      : pickedIdx === oIdx
                                      ? 'bg-rose-50 dark:bg-rose-950/30 border-rose-500 text-rose-800 dark:text-rose-200'
                                      : 'bg-white dark:bg-[#18143F] border-slate-200 dark:border-[#2B2363] text-slate-400'
                                    : pickedIdx === oIdx
                                    ? 'bg-[#7958F5]/10 border-[#7958F5] text-slate-900 dark:text-white'
                                    : 'bg-white dark:bg-[#18143F] border-slate-200 dark:border-[#2B2363] text-slate-800 dark:text-slate-100'
                                }`}
                              >
                                {opt}
                              </button>
                            ))}
                          </div>
                          {quizSubmitted && (
                            <p className={isRight ? 'text-emerald-600' : 'text-rose-600'}>
                              {q.explanation}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {!quizSubmitted ? (
                    <Button
                      variant="primary"
                      size="sm"
                      disabled={quizStats.answered < orderedQuizQuestions.length || quizSubmitting}
                      isLoading={quizSubmitting}
                      onClick={handleSubmitSmartQuiz}
                    >
                      Submit Quiz & Save Progress
                    </Button>
                  ) : (
                    persistedQuizSummary && (
                      <p className="text-xs font-bold text-[#7958F5] dark:text-[#b8a5ff]">
                        Saved Score: {persistedQuizSummary.score}% · Best: {persistedQuizSummary.bestScore}%
                      </p>
                    )
                  )}
                </div>
              )}

              {/* Related Grammar Links + Summary */}
              <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">Lesson Summary</h3>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {skillLesson.summary}
                </p>
                {renderTranslationControl('skill_summary', skillLesson.summary)}
                {skillLesson.relatedGrammarTopicIds.length > 0 && onOpenGrammarTopic && (
                  <div className="pt-2 border-t border-slate-100 dark:border-[#2B2363] flex flex-wrap gap-2">
                    {skillLesson.relatedGrammarTopicIds.map(tid => {
                      const matched = findGrammarTopicById(tid);
                      if (!matched) return null;
                      return (
                        <button
                          key={tid}
                          type="button"
                          onClick={() => onOpenGrammarTopic(tid)}
                          className="min-h-[36px] px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] hover:border-[#7958F5] text-xs font-semibold text-slate-800 dark:text-slate-100 cursor-pointer"
                        >
                          Grammar Link: {matched.topic.title} →
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          );
        })()
      ) : (
        <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Lesson Overview
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {summaryText}
          </p>
          {detail.kind === 'thirty_day' && detail.linkedGrammarTopics.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
              {detail.linkedGrammarTopics.map(gt => (
                <button
                  key={gt.id}
                  type="button"
                  onClick={() => onOpenGrammarTopic?.(gt.id)}
                  className="min-h-[44px] p-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] hover:border-[#7958F5] text-left cursor-pointer"
                >
                  <p className="text-xs font-bold text-slate-900 dark:text-white">{gt.title}</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                    {gt.objectiveSummary}
                  </p>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Action Footer: AI Coach & Existing Writing Evaluator */}
      <div className="p-4 sm:p-5 rounded-2xl bg-slate-100/80 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-bold text-slate-900 dark:text-white">
            Practice right now with existing NixTalk tools
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Ask Nix AI Coach for live examples in English with {explanationLanguage} support
            {detail.kind === 'skill' && detail.topic.supportsWritingEvaluator
              ? ' or test a paragraph in Writing Evaluator.'
              : '.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {detail.kind === 'skill' && detail.topic.supportsWritingEvaluator && onOpenWritingEvaluator && (
            <Button
              variant="outline"
              size="sm"
              className="min-h-[44px]"
              leftIcon={<Edit3 className="w-4 h-4 text-[#7958F5]" />}
              onClick={() => onOpenWritingEvaluator(title)}
            >
              Open Writing Evaluator
            </Button>
          )}
          <Button
            variant="primary"
            size="sm"
            className="min-h-[44px]"
            leftIcon={<Sparkles className="w-4 h-4" />}
            onClick={() =>
              onAskCoach(
                `Please teach and practice "${title}" (${level}, CEFR ${cefrRef}) with clear English examples and brief explanations.`,
                level
              )
            }
          >
            Practice with AI Coach
          </Button>
        </div>
      </div>

      {/* Sequential Lesson Navigation Footer */}
      {onSelectLesson && (previousLesson || nextLesson) && (
        <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 border-t border-slate-200 dark:border-[#2B2363]">
          {previousLesson ? (
            <button
              type="button"
              onClick={() => onSelectLesson(previousLesson.id)}
              className="min-h-[44px] px-4 py-2.5 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] hover:border-[#7958F5] text-left flex items-center gap-2 cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-4 h-4 text-[#7958F5] shrink-0" />
              <div className="min-w-0">
                <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  Previous Lesson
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
              onClick={() => onSelectLesson(nextLesson.id)}
              className="min-h-[44px] px-4 py-2.5 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] hover:border-[#7958F5] text-right flex items-center justify-end gap-2 cursor-pointer transition-colors sm:ml-auto"
            >
              <div className="min-w-0">
                <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  Next Lesson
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

export function getSafeExplanationLanguageCode(lang: string): string {
  return getLanguageCode(lang);
}
