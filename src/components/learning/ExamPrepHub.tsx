import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Eye,
  EyeOff,
  FileText,
  Headphones,
  Info,
  Loader2,
  Play,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Square,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  BookOpen,
  Compass,
  History,
  Layers,
  Target,
} from 'lucide-react';
import {
  AcademyCourseLevelId,
  AcademySkillArea,
  ExamObjectiveQuestion,
  ExamPracticeTask,
  ExamPrepBridgeRecommendation,
  ExamPrepTimelineId,
  ExamSkillSectionId,
  ExamStageId,
  ExamTeacherContext,
  ExamTrackId,
} from '../../types/englishAcademy';
import {
  EXAM_PREP_DISCLAIMER,
  EXAM_PREP_TRACKS,
  EXAM_TIMELINE_OPTIONS,
  GradedExamQuestionResult,
  buildExamCourseId,
  buildGeneralEnglishExamBridge,
  computeExamPrepTimelinePlan,
  getExamTaskStageId,
  scoreExamTaskQuestions,
} from '../../lib/examPrepCurriculum';
import { findGrammarTopicById } from '../../lib/englishAcademyCurriculum';
import { AdaptiveLearningSnapshot } from '../../lib/adaptiveLearningEngine';
import {
  ExamPracticeEvaluationResult,
  TestAttemptRecord,
  UserVocabularyItem,
  WritingEvaluationRecord,
  evaluateExamPractice,
} from '../../lib/learningService';
import { saveExamPracticeAttempt } from '../../lib/englishAcademyService';
import { getLocaleForLanguage } from '../../lib/pronunciationService';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';
import { SpeakingPracticeWidget } from './SpeakingPracticeWidget';

export interface ExamPrepHubProps {
  userId: string;
  courseProgress: Record<string, any>;
  initialTrackId?: ExamTrackId;
  learnerLevel?: AcademyCourseLevelId;
  explanationLanguage: string;
  explanationLanguageCode: string;
  adaptiveSnapshot?: AdaptiveLearningSnapshot | null;
  testAttempts?: TestAttemptRecord[];
  vocabulary?: UserVocabularyItem[];
  writingEvaluations?: WritingEvaluationRecord[];
  onProgressRecordUpdated: (docId: string, record: Record<string, any>) => void;
  onOpenGrammarTopic?: (topicId: string) => void;
  onOpenSkillModule?: (skillArea: AcademySkillArea) => void;
  onOpenDrillStudio?: () => void;
  onOpenVocabularyReview?: () => void;
  onOpenWritingEvaluator?: (promptTitle?: string) => void;
  onAskCoach?: (promptText: string, context: ExamTeacherContext) => void;
  onBackToAcademy?: () => void;
}

const TRACK_ORDER: ExamTrackId[] = ['ielts_academic', 'ielts_general', 'pte_academic'];

function formatCountdown(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function countWords(text: string): number {
  return (text || '').trim().split(/\s+/).filter(Boolean).length;
}

function countSentences(text: string): number {
  const cleaned = (text || '').trim();
  if (!cleaned) return 0;
  return cleaned.split(/[.!?]+/).filter(s => s.trim().length > 0).length;
}

function buildInitialAnswersForTask(task?: ExamPracticeTask): Record<string, unknown> {
  if (!task?.questions?.length) return {};
  const initial: Record<string, unknown> = {};
  for (const q of task.questions) {
    if (q.questionType === 'reorder_paragraphs' && Array.isArray(q.items)) {
      initial[q.id] = [...q.items];
    } else if (
      q.questionType === 'multiple_choice_multi' ||
      q.questionType === 'highlight_incorrect_words'
    ) {
      initial[q.id] = [];
    } else if (q.questionType === 'dropdown_fill_blanks') {
      initial[q.id] = {};
    } else {
      initial[q.id] = '';
    }
  }
  return initial;
}

export const ExamPrepHub: React.FC<ExamPrepHubProps> = ({
  userId,
  courseProgress,
  initialTrackId,
  learnerLevel = 'Intermediate',
  explanationLanguage,
  explanationLanguageCode,
  adaptiveSnapshot = null,
  testAttempts = [],
  vocabulary = [],
  writingEvaluations = [],
  onProgressRecordUpdated,
  onOpenGrammarTopic,
  onOpenSkillModule,
  onOpenDrillStudio,
  onOpenVocabularyReview,
  onOpenWritingEvaluator,
  onAskCoach,
  onBackToAcademy,
}) => {
  const [selectedTrackId, setSelectedTrackId] = useState<ExamTrackId>(
    initialTrackId || 'ielts_academic'
  );
  const [selectedTimelineId, setSelectedTimelineId] =
    useState<ExamPrepTimelineId>('standard_4w');
  const [selectedStageFilter, setSelectedStageFilter] = useState<
    ExamStageId | 'all'
  >('all');
  const [selectedSectionFilter, setSelectedSectionFilter] = useState<
    ExamSkillSectionId | 'all'
  >('all');
  const [showFormatBreakdown, setShowFormatBreakdown] = useState(false);
  const [showTaskInstructions, setShowTaskInstructions] = useState(false);
  const [showExamInfoModal, setShowExamInfoModal] = useState(false);
  const [viewAllQuestions, setViewAllQuestions] = useState(false);
  const [lastSubmittedBridgeContext, setLastSubmittedBridgeContext] = useState<{
    task: ExamPracticeTask;
    scorePercent: number | null;
  } | null>(null);
  const activeWorkspaceRef = useRef<HTMLDivElement | null>(null);

  const track = EXAM_PREP_TRACKS[selectedTrackId];

  const timelinePlan = useMemo(
    () =>
      computeExamPrepTimelinePlan(
        selectedTrackId,
        learnerLevel,
        selectedTimelineId,
        courseProgress
      ),
    [selectedTrackId, learnerLevel, selectedTimelineId, courseProgress]
  );

  const visibleTasks = useMemo(() => {
    return track.tasks.filter(t => {
      if (selectedStageFilter !== 'all' && getExamTaskStageId(t) !== selectedStageFilter) {
        return false;
      }
      if (selectedSectionFilter !== 'all' && t.section !== selectedSectionFilter) {
        return false;
      }
      return true;
    });
  }, [track, selectedStageFilter, selectedSectionFilter]);

  const [selectedTaskId, setSelectedTaskId] = useState<string>(
    () => track.tasks[0]?.id || ''
  );

  const activeTask: ExamPracticeTask | undefined = useMemo(() => {
    return (
      visibleTasks.find(t => t.id === selectedTaskId) ||
      visibleTasks[0] ||
      track.tasks.find(t => t.id === selectedTaskId) ||
      track.tasks[0]
    );
  }, [visibleTasks, track, selectedTaskId]);

  const resumeOrNextTask: ExamPracticeTask | undefined = useMemo(() => {
    const courseId = buildExamCourseId(selectedTrackId);
    return (
      track.tasks.find(
        t => courseProgress[`${courseId}_${t.id}`]?.status !== 'completed'
      ) || track.tasks[0]
    );
  }, [selectedTrackId, track.tasks, courseProgress]);

  const nextVisibleTask: ExamPracticeTask | undefined = useMemo(() => {
    if (!activeTask) return undefined;
    const idx = visibleTasks.findIndex(t => t.id === activeTask.id);
    if (idx >= 0 && idx + 1 < visibleTasks.length) {
      return visibleTasks[idx + 1];
    }
    const trackIdx = track.tasks.findIndex(t => t.id === activeTask.id);
    if (trackIdx >= 0 && trackIdx + 1 < track.tasks.length) {
      return track.tasks[trackIdx + 1];
    }
    return undefined;
  }, [activeTask, visibleTasks, track.tasks]);

  const geBridge = useMemo(
    () =>
      buildGeneralEnglishExamBridge({
        trackId: selectedTrackId,
        activeTask: activeTask || null,
        lastSubmittedTask:
          lastSubmittedBridgeContext?.task.trackId === selectedTrackId
            ? lastSubmittedBridgeContext.task
            : null,
        lastSubmittedScorePercent:
          lastSubmittedBridgeContext?.task.trackId === selectedTrackId
            ? lastSubmittedBridgeContext.scorePercent
            : null,
        courseProgress,
        testAttempts,
        writingEvaluations,
        vocabulary,
        adaptiveSnapshot,
      }),
    [
      selectedTrackId,
      activeTask,
      lastSubmittedBridgeContext,
      courseProgress,
      testAttempts,
      writingEvaluations,
      vocabulary,
      adaptiveSnapshot,
    ]
  );

  const trackAttemptHistory = useMemo(() => {
    const examCourseId = buildExamCourseId(selectedTrackId);
    const entries: Array<{
      id: string;
      title: string;
      subtitle: string;
      scoreLabel: string;
      sortMs: number;
    }> = [];

    for (const att of testAttempts) {
      if (att.examTrackId === selectedTrackId || att.courseId === examCourseId) {
        const dt = att.completedAt?.toMillis
          ? att.completedAt.toMillis()
          : att.completedAt
          ? Date.parse(String(att.completedAt)) || 0
          : 0;
        entries.push({
          id: `att_${att.id}`,
          title: att.topicTitle || att.lessonId,
          subtitle: `${att.correctCount}/${att.totalQuestions} items · Objective Check`,
          scoreLabel: `${att.score}% (Practice Estimate)`,
          sortMs: dt,
        });
      }
    }

    for (const w of writingEvaluations) {
      if (w.examTrackId === selectedTrackId) {
        const dt = w.createdAt?.toMillis
          ? w.createdAt.toMillis()
          : w.createdAt
          ? Date.parse(String(w.createdAt)) || 0
          : 0;
        entries.push({
          id: `w_${w.id}`,
          title: w.promptTitle || 'Exam Writing Practice',
          subtitle: 'AI Practice Feedback',
          scoreLabel: `${w.score}% (Practice Estimate)`,
          sortMs: dt,
        });
      }
    }

    return entries.sort((a, b) => b.sortMs - a.sortMs).slice(0, 6);
  }, [selectedTrackId, testAttempts, writingEvaluations]);

  useEffect(() => {
    if (initialTrackId && EXAM_PREP_TRACKS[initialTrackId]) {
      setSelectedTrackId(initialTrackId);
      setSelectedStageFilter('all');
      setSelectedSectionFilter('all');
      setSelectedTaskId(EXAM_PREP_TRACKS[initialTrackId].tasks[0]?.id || '');
    }
  }, [initialTrackId]);

  // Countdown timer state (prepSeconds -> timedSeconds)
  const [timerPhase, setTimerPhase] = useState<'prep' | 'response'>('response');
  const [secondsLeft, setSecondsLeft] = useState<number>(activeTask?.timedSeconds || 120);
  const [timerRunning, setTimerRunning] = useState(false);

  // Audio script preview (Web Speech synthesis)
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioSpeed, setAudioSpeed] = useState<0.85 | 1.0 | 1.15>(1.0);
  const [showScript, setShowScript] = useState(false);
  const audioAbortRef = useRef<{ cancelled: boolean }>({ cancelled: false });

  // Per-task preserved drafts & results
  type SubmittedTaskResult = {
    results: GradedExamQuestionResult[];
    earnedPoints: number;
    maxPoints: number;
    accuracyPercent: number;
  };
  const [draftAnswersByTaskId, setDraftAnswersByTaskId] = useState<
    Record<string, Record<string, unknown>>
  >({});
  const [submittedResultsByTaskId, setSubmittedResultsByTaskId] = useState<
    Record<string, SubmittedTaskResult>
  >({});
  const [questionIdxByTaskId, setQuestionIdxByTaskId] = useState<Record<string, number>>({});
  const [savingAttempt, setSavingAttempt] = useState(false);

  // Productive writing / speaking per-task state
  const [draftWritingByTaskId, setDraftWritingByTaskId] = useState<Record<string, string>>({});
  const [draftSpeakingNotesByTaskId, setDraftSpeakingNotesByTaskId] = useState<
    Record<string, string>
  >({});
  const [isEvaluatingWriting, setIsEvaluatingWriting] = useState(false);
  const [writingEvalError, setWritingEvalError] = useState<string | null>(null);
  const [writingEvalResultByTaskId, setWritingEvalResultByTaskId] = useState<
    Record<string, ExamPracticeEvaluationResult>
  >({});
  const [showModelAnswer, setShowModelAnswer] = useState(false);
  const [taskMarkedCompleteMsg, setTaskMarkedCompleteMsg] = useState<string | null>(null);
  const taskStartedAtRef = useRef<number>(Date.now());

  const activeTaskId = activeTask?.id || '';
  const answers = useMemo(() => {
    if (!activeTaskId) return {};
    return draftAnswersByTaskId[activeTaskId] ?? buildInitialAnswersForTask(activeTask);
  }, [activeTaskId, activeTask, draftAnswersByTaskId]);

  const setAnswers = (
    updater:
      | Record<string, unknown>
      | ((prev: Record<string, unknown>) => Record<string, unknown>)
  ) => {
    if (!activeTaskId) return;
    setDraftAnswersByTaskId(prev => {
      const current = prev[activeTaskId] ?? buildInitialAnswersForTask(activeTask);
      const next = typeof updater === 'function' ? updater(current) : updater;
      return { ...prev, [activeTaskId]: next };
    });
  };

  const submittedResults = activeTaskId ? submittedResultsByTaskId[activeTaskId] || null : null;
  const writingResponse = activeTaskId ? draftWritingByTaskId[activeTaskId] || '' : '';
  const setWritingResponse = (value: string) => {
    if (!activeTaskId) return;
    setDraftWritingByTaskId(prev => ({ ...prev, [activeTaskId]: value }));
  };

  const speakingPrepNotes = activeTaskId ? draftSpeakingNotesByTaskId[activeTaskId] || '' : '';
  const setSpeakingPrepNotes = (value: string) => {
    if (!activeTaskId) return;
    setDraftSpeakingNotesByTaskId(prev => ({ ...prev, [activeTaskId]: value }));
  };

  const writingEvalResult = activeTaskId ? writingEvalResultByTaskId[activeTaskId] || null : null;

  const activeQuestionCount = activeTask?.questions?.length || 0;
  const activeQuestionIdx = Math.min(
    Math.max(0, activeTaskId ? questionIdxByTaskId[activeTaskId] || 0 : 0),
    Math.max(0, activeQuestionCount - 1)
  );
  const setActiveQuestionIdx = (nextIdx: number) => {
    if (!activeTaskId) return;
    setQuestionIdxByTaskId(prev => ({ ...prev, [activeTaskId]: nextIdx }));
  };

  const handleResetActiveTask = () => {
    if (!activeTask) return;
    stopAudioPlayback();
    setDraftAnswersByTaskId(prev => ({
      ...prev,
      [activeTask.id]: buildInitialAnswersForTask(activeTask),
    }));
    setSubmittedResultsByTaskId(prev => {
      const copy = { ...prev };
      delete copy[activeTask.id];
      return copy;
    });
    setQuestionIdxByTaskId(prev => ({ ...prev, [activeTask.id]: 0 }));
    setViewAllQuestions(false);
    setWritingEvalError(null);
    setTaskMarkedCompleteMsg(null);
    setTimerRunning(false);
    if (activeTask.prepSeconds && activeTask.prepSeconds > 0) {
      setTimerPhase('prep');
      setSecondsLeft(activeTask.prepSeconds);
    } else {
      setTimerPhase('response');
      setSecondsLeft(activeTask.timedSeconds || 180);
    }
    taskStartedAtRef.current = Date.now();
  };

  const speechSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  const stopAudioPlayback = () => {
    audioAbortRef.current.cancelled = true;
    if (speechSupported) {
      try {
        window.speechSynthesis.cancel();
      } catch {}
    }
    setIsPlayingAudio(false);
  };

  // Cleanup Web Speech on unmount
  useEffect(() => {
    return () => {
      audioAbortRef.current.cancelled = true;
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
        } catch {}
      }
    };
  }, []);

  // Reset UI playback/timers cleanly on task change while preserving per-task drafts & results
  useEffect(() => {
    stopAudioPlayback();
    setTimerRunning(false);
    setWritingEvalError(null);
    setShowModelAnswer(false);
    setShowScript(false);
    setShowTaskInstructions(false);
    setViewAllQuestions(false);
    setTaskMarkedCompleteMsg(null);
    taskStartedAtRef.current = Date.now();

    if (activeTask) {
      if (activeTask.prepSeconds && activeTask.prepSeconds > 0) {
        setTimerPhase('prep');
        setSecondsLeft(activeTask.prepSeconds);
      } else {
        setTimerPhase('response');
        setSecondsLeft(activeTask.timedSeconds || 180);
      }
    }
  }, [activeTask?.id]);

  // Countdown tick effect
  useEffect(() => {
    if (!timerRunning || !activeTask) return;
    const id = setInterval(() => {
      setSecondsLeft(prev => {
        if (prev > 1) return prev - 1;
        if (timerPhase === 'prep') {
          setTimerPhase('response');
          return activeTask.timedSeconds || 120;
        }
        setTimerRunning(false);
        return 0;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning, timerPhase, activeTask]);

  const handlePlayAudioScript = async () => {
    if (!activeTask?.audioScript || !speechSupported) return;
    if (isPlayingAudio) {
      stopAudioPlayback();
      return;
    }

    const token = { cancelled: false };
    audioAbortRef.current = token;
    setIsPlayingAudio(true);

    try {
      window.speechSynthesis.cancel();
      for (const line of activeTask.audioScript.speakers) {
        if (token.cancelled) break;
        await new Promise<void>(resolve => {
          const utterance = new SpeechSynthesisUtterance(line.text);
          utterance.lang = getLocaleForLanguage('English');
          utterance.rate = audioSpeed;
          utterance.onend = () => resolve();
          utterance.onerror = () => resolve();
          try {
            window.speechSynthesis.speak(utterance);
          } catch {
            resolve();
          }
        });
      }
    } finally {
      if (!token.cancelled) {
        setIsPlayingAudio(false);
      }
    }
  };

  const trackProgressSummary = useMemo(() => {
    const courseId = buildExamCourseId(selectedTrackId);
    let completed = 0;
    for (const t of track.tasks) {
      if (courseProgress[`${courseId}_${t.id}`]?.status === 'completed') {
        completed += 1;
      }
    }
    return { completed, total: track.tasks.length };
  }, [selectedTrackId, track.tasks, courseProgress]);

  const handleSubmitObjectiveTask = async () => {
    if (!activeTask || !activeTask.questions?.length) return;
    const scored = scoreExamTaskQuestions(activeTask, answers);
    setSubmittedResultsByTaskId(prev => ({
      ...prev,
      [activeTask.id]: scored,
    }));
    setLastSubmittedBridgeContext({
      task: activeTask,
      scorePercent: scored.accuracyPercent,
    });

    const correctCount = scored.results.filter(r => r.isCorrect).length;
    const totalQuestions = scored.results.length;
    const elapsed = Math.max(
      15,
      Math.round((Date.now() - taskStartedAtRef.current) / 1000)
    );
    const courseId = buildExamCourseId(activeTask.trackId);
    const docId = `${courseId}_${activeTask.id}`;
    const existing = courseProgress[docId];

    setSavingAttempt(true);
    try {
      const saved = await saveExamPracticeAttempt({
        userId,
        trackId: activeTask.trackId,
        taskId: activeTask.id,
        section: activeTask.section,
        taskTitle: activeTask.title,
        scorePercent: scored.accuracyPercent,
        correctCount,
        totalQuestions,
        nativeLanguageCode: explanationLanguageCode,
        durationSeconds: elapsed,
        existingProgress: existing,
      });

      onProgressRecordUpdated(docId, {
        courseId,
        lessonId: activeTask.id,
        moduleId: activeTask.section,
        skillArea: 'exam_prep',
        trackType: activeTask.trackId,
        status: saved.status,
        score: saved.bestScore ?? undefined,
        bestScore: saved.bestScore ?? undefined,
        latestScore: scored.accuracyPercent,
        attemptsCount: saved.attemptsCount,
        lastAccessedAt: new Date().toISOString(),
        lastPracticedAt: new Date().toISOString(),
      });
    } finally {
      setSavingAttempt(false);
    }
  };

  const handleEvaluateProductiveWriting = async () => {
    if (!activeTask?.productivePrompt || !writingResponse.trim()) return;
    setWritingEvalError(null);
    setIsEvaluatingWriting(true);
    try {
      const res = await evaluateExamPractice({
        trackId: activeTask.trackId,
        section: activeTask.section,
        taskTitle: activeTask.title,
        taskId: activeTask.id,
        stageId: getExamTaskStageId(activeTask),
        taskTypeLabel: activeTask.taskTypeLabel,
        promptText: activeTask.productivePrompt.promptText,
        responseText: writingResponse.trim(),
        nativeLanguage: explanationLanguage || 'English',
        minWords: activeTask.productivePrompt.minWords,
        maxWords: activeTask.productivePrompt.maxWords,
      });

      if (res.data) {
        const evalData = res.data;
        setWritingEvalResultByTaskId(prev => ({
          ...prev,
          [activeTask.id]: evalData,
        }));
        setLastSubmittedBridgeContext({
          task: activeTask,
          scorePercent: evalData.scorePercent,
        });
        const courseId = buildExamCourseId(activeTask.trackId);
        const docId = `${courseId}_${activeTask.id}`;
        const existing = courseProgress[docId];
        const saved = await saveExamPracticeAttempt({
          userId,
          trackId: activeTask.trackId,
          taskId: activeTask.id,
          section: activeTask.section,
          taskTitle: activeTask.title,
          scorePercent: res.data.scorePercent,
          correctCount: 0,
          totalQuestions: 0,
          nativeLanguageCode: explanationLanguageCode,
          durationSeconds: Math.max(
            30,
            Math.round((Date.now() - taskStartedAtRef.current) / 1000)
          ),
          existingProgress: existing,
        });
        onProgressRecordUpdated(docId, {
          courseId,
          lessonId: activeTask.id,
          moduleId: activeTask.section,
          skillArea: 'exam_prep',
          trackType: activeTask.trackId,
          status: saved.status,
          score: saved.bestScore ?? undefined,
          bestScore: saved.bestScore ?? undefined,
          latestScore: res.data.scorePercent,
          attemptsCount: saved.attemptsCount,
          lastAccessedAt: new Date().toISOString(),
          lastPracticedAt: new Date().toISOString(),
        });
      }
    } catch (err: any) {
      setWritingEvalError(
        err?.message || 'Could not evaluate practice writing right now.'
      );
    } finally {
      setIsEvaluatingWriting(false);
    }
  };

  const handleCompleteSpeakingTask = async (
    scorePercent: number | null,
    isUngradedSelfCheck = false
  ) => {
    if (!activeTask) return;
    if (!isUngradedSelfCheck && typeof scorePercent === 'number') {
      setLastSubmittedBridgeContext({
        task: activeTask,
        scorePercent,
      });
    }
    const courseId = buildExamCourseId(activeTask.trackId);
    const docId = `${courseId}_${activeTask.id}`;
    const existing = courseProgress[docId];
    const saved = await saveExamPracticeAttempt({
      userId,
      trackId: activeTask.trackId,
      taskId: activeTask.id,
      section: activeTask.section,
      taskTitle: activeTask.title,
      scorePercent,
      correctCount: 0,
      totalQuestions: 0,
      isUngradedSelfCheck,
      nativeLanguageCode: explanationLanguageCode,
      durationSeconds: Math.max(
        20,
        Math.round((Date.now() - taskStartedAtRef.current) / 1000)
      ),
      existingProgress: existing,
    });
    onProgressRecordUpdated(docId, {
      courseId,
      lessonId: activeTask.id,
      moduleId: activeTask.section,
      skillArea: 'exam_prep',
      trackType: activeTask.trackId,
      status: saved.status,
      ...(saved.bestScore !== null ? { score: saved.bestScore, bestScore: saved.bestScore } : {}),
      ...(!isUngradedSelfCheck && typeof scorePercent === 'number'
        ? { latestScore: scorePercent }
        : {}),
      isUngradedSelfCheck,
      attemptsCount: saved.attemptsCount,
      lastAccessedAt: new Date().toISOString(),
      lastPracticedAt: new Date().toISOString(),
    });
    setTaskMarkedCompleteMsg(
      isUngradedSelfCheck
        ? 'Speaking practice marked as completed (self-check logged separately — no synthetic score assigned).'
        : 'Speaking evaluation saved separately under Exam Prep.'
    );
  };

  const handleBridgeAction = (rec: ExamPrepBridgeRecommendation) => {
    if (rec.destination === 'grammar' && rec.topicId) {
      onOpenGrammarTopic?.(rec.topicId);
    } else if (rec.destination === 'drill_studio') {
      onOpenDrillStudio?.();
    } else if (rec.destination === 'vocabulary') {
      onOpenVocabularyReview?.();
    } else if (rec.destination === 'writing_evaluator') {
      onOpenWritingEvaluator?.(activeTask?.title);
    } else if (rec.destination === 'skill' && rec.skillArea) {
      onOpenSkillModule?.(rec.skillArea);
    }
  };

  const handleAskExamTeacher = () => {
    if (!activeTask || !onAskCoach) return;
    const stageId = getExamTaskStageId(activeTask);
    const stageDef = track.stages.find(s => s.id === stageId);
    const prompt = `Coach me on this ${track.shortTitle} task: "${activeTask.title}" (${activeTask.taskTypeLabel}). Give step-by-step technique tips, common pitfalls to watch for, and 1 quick practice check we can do together.`;
    onAskCoach(prompt, {
      trackId: track.id,
      trackTitle: track.shortTitle,
      stageId,
      stageTitle: stageDef?.title,
      section: activeTask.section,
      taskId: activeTask.id,
      taskTitle: activeTask.title,
      taskTypeLabel: activeTask.taskTypeLabel,
      rubricCriteria: activeTask.productivePrompt?.rubricCriteria,
    });
  };

  const moveReorderItem = (questionId: string, index: number, delta: -1 | 1) => {
    const current = Array.isArray(answers[questionId])
      ? [...(answers[questionId] as string[])]
      : [];
    const target = index + delta;
    if (target < 0 || target >= current.length) return;
    const tmp = current[index];
    current[index] = current[target];
    current[target] = tmp;
    setAnswers(prev => ({ ...prev, [questionId]: current }));
  };

  const toggleArrayAnswer = (questionId: string, value: string) => {
    const current = Array.isArray(answers[questionId])
      ? [...(answers[questionId] as string[])]
      : [];
    const exists = current.includes(value);
    const next = exists ? current.filter(v => v !== value) : [...current, value];
    setAnswers(prev => ({ ...prev, [questionId]: next }));
  };

  const hasNegativeMarkingQuestions = Boolean(
    activeTask?.questions?.some(q => q.negativeMarking)
  );

  const wordCount = countWords(writingResponse);
  const sentenceCount = countSentences(writingResponse);
  const isSwtSingleSentenceTask = Boolean(activeTask?.id.includes('swt'));

  return (
    <div className="max-w-6xl mx-auto w-full space-y-6">
      {/* Header + Track Selector */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            {onBackToAcademy && (
              <button
                type="button"
                onClick={onBackToAcademy}
                className="inline-flex items-center gap-1 font-semibold text-[#7655F6] hover:underline cursor-pointer min-h-[44px] sm:min-h-[36px] px-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>English Academy</span>
              </button>
            )}
            {onBackToAcademy && <span aria-hidden="true">/</span>}
            <span>Separate Exam Preparation Area</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            IELTS &amp; PTE Academic Practice Hub
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Track progress stays separate from your General English Academy and 30-Day metrics.
          </p>
        </div>

        {/* Interactive Track Switcher */}
        <div
          role="tablist"
          aria-label="Exam preparation track"
          className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] overflow-x-auto no-scrollbar max-w-full"
        >
          {TRACK_ORDER.map(tId => {
            const def = EXAM_PREP_TRACKS[tId];
            const active = selectedTrackId === tId;
            return (
              <button
                key={tId}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => {
                  setSelectedTrackId(tId);
                  setSelectedStageFilter('all');
                  setSelectedSectionFilter('all');
                  setSelectedTaskId(def.tasks[0]?.id || '');
                }}
                className={`min-h-[44px] px-3.5 py-2 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-white dark:bg-[#18143F] text-[#7655F6] shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {def.shortTitle}
              </button>
            );
          })}
        </div>
      </div>

      {/* Explicit Non-Certification Disclaimer & Track Brief */}
      <div className="rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] p-4 sm:p-5 space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-bold text-slate-800 dark:text-slate-200">
                {track.title}
              </span>
              <span aria-hidden="true">·</span>
              <span>{track.totalExamTime}</span>
              <span aria-hidden="true">·</span>
              <span>{track.scaleLabel}</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              {track.officialSourceSummary}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {track.differenceHighlight}
            </p>
          </div>

          <div className="shrink-0 flex flex-row md:flex-col items-center md:items-end justify-between gap-3">
            <div className="text-left md:text-right">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Practice Progress
              </p>
              <p className="text-lg font-black text-slate-900 dark:text-white tabular-nums">
                {trackProgressSummary.completed} / {trackProgressSummary.total} tasks
              </p>
            </div>
            {resumeOrNextTask && (
              <Button
                type="button"
                variant="primary"
                size="sm"
                className="min-h-[44px]"
                rightIcon={<ArrowRight className="w-4 h-4" />}
                onClick={() => {
                  setSelectedStageFilter('all');
                  setSelectedSectionFilter('all');
                  setSelectedTaskId(resumeOrNextTask.id);
                  activeWorkspaceRef.current?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                  });
                }}
              >
                {trackProgressSummary.completed > 0
                  ? 'Continue Next Task'
                  : 'Start First Task'}
              </Button>
            )}
          </div>
        </div>

        <div className="pt-3 border-t border-slate-100 dark:border-[#2B2363]/80 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5 min-w-0">
            <ShieldAlert className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
            <span>Practice simulations &amp; AI estimates only — not an official IELTS or PTE score.</span>
          </p>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setShowExamInfoModal(true)}
              className="min-h-[44px] px-3 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#130F35] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Info className="w-3.5 h-3.5 text-[#7655F6]" />
              <span>About Mock Exams</span>
            </button>
            <button
              type="button"
              onClick={() => setShowFormatBreakdown(prev => !prev)}
              className="min-h-[44px] px-3 rounded-lg text-xs font-semibold text-[#7655F6] hover:bg-[#7655F6]/10 inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Test Structure &amp; Pitfalls</span>
              {showFormatBreakdown ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {showFormatBreakdown && (
          <div className="pt-3 border-t border-slate-100 dark:border-[#2B2363]/80 space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
              {track.sections.map(sec => (
                <div
                  key={sec.id}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/70 dark:border-[#2B2363] space-y-1.5"
                >
                  <p className="text-xs font-bold text-slate-900 dark:text-white">
                    {sec.title}
                  </p>
                  <p className="text-[11px] font-medium text-[#7958F5] dark:text-[#b8a5ff]">
                    {sec.timingSummary}
                  </p>
                  <ul className="text-[11px] text-slate-600 dark:text-slate-300 space-y-0.5 list-disc pl-4">
                    {sec.taskTypesSummary.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            {track.commonPitfalls.length > 0 && (
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/70 dark:border-[#2B2363] space-y-1">
                <p className="text-xs font-bold text-slate-900 dark:text-white">
                  Common Scoring Pitfalls in {track.shortTitle}
                </p>
                <ul className="text-[11px] text-slate-600 dark:text-slate-300 space-y-0.5 list-disc pl-4">
                  {track.commonPitfalls.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 5-Stage Open-Access Exam Roadmap + Study Timeline Planner */}
      <div className="rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-[#7958F5] dark:text-[#b8a5ff]">
                <Compass className="w-3.5 h-3.5" />
                5-Stage Learning Pathway
              </span>
              <span aria-hidden="true">·</span>
              <span>{timelinePlan.pacingHeadline}</span>
              <span aria-hidden="true">·</span>
              <span>Open access (jump to any stage)</span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {timelinePlan.levelGuidance}
            </p>
          </div>

          {/* Timeline Selector */}
          <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] overflow-x-auto no-scrollbar max-w-full shrink-0">
            {EXAM_TIMELINE_OPTIONS.map(opt => {
              const active = selectedTimelineId === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSelectedTimelineId(opt.id)}
                  title={`${opt.durationNote} (${opt.weeklyHoursHint})`}
                  className={`min-h-[44px] sm:min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white dark:bg-[#18143F] text-[#7655F6] shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Numbered 5-Stage Open-Access Roadmap */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          {timelinePlan.stages.map((st, stageIdx) => {
            const isSelected = selectedStageFilter === st.stage.id;
            const isNextUp = st.stage.id === timelinePlan.nextRecommendedStageId;
            return (
              <button
                key={st.stage.id}
                type="button"
                onClick={() => {
                  const nextStage = isSelected ? 'all' : st.stage.id;
                  setSelectedStageFilter(nextStage);
                  const firstMatch =
                    nextStage === 'all'
                      ? track.tasks[0]
                      : track.tasks.find(t => getExamTaskStageId(t) === nextStage);
                  if (firstMatch) setSelectedTaskId(firstMatch.id);
                }}
                className={`min-h-[88px] p-3 rounded-xl border text-left transition-colors cursor-pointer flex flex-col justify-between gap-1.5 ${
                  isSelected
                    ? 'bg-[#7958F5]/8 border-[#7958F5] ring-1 ring-[#7958F5]'
                    : isNextUp
                    ? 'bg-slate-50 dark:bg-[#130F35] border-[#7958F5]/50 hover:border-[#7958F5]'
                    : 'bg-slate-50 dark:bg-[#130F35] border-slate-200 dark:border-[#2B2363] hover:border-[#7958F5]/50'
                }`}
              >
                <div className="flex items-center justify-between gap-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded-full bg-[#7958F5]/12 text-[#7958F5] dark:text-[#b8a5ff] font-bold inline-flex items-center justify-center text-[11px] tabular-nums">
                      {stageIdx + 1}
                    </span>
                    <span>{st.recommendedTimingLabel}</span>
                  </span>
                  <span className="tabular-nums text-slate-700 dark:text-slate-200">
                    {st.completedCount}/{st.totalCount}
                  </span>
                </div>
                <p className="text-xs font-bold text-slate-900 dark:text-white leading-snug">
                  {st.stage.title.replace(/^\d+\.\s*/, '')}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* General English <-> Exam Prep Adaptive Bridge (Zero contradiction) */}
      <div className="rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] p-4 sm:p-5 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#7958F5]" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                General English Foundation Bridge
              </h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {geBridge.summaryLine}
            </p>
          </div>
          {onOpenDrillStudio && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="min-h-[44px] sm:min-h-[40px] text-xs shrink-0"
              onClick={onOpenDrillStudio}
            >
              Open Drill Studio
            </Button>
          )}
        </div>

        {!geBridge.hasDetectedGaps &&
          onOpenGrammarTopic &&
          activeTask?.foundationGrammarTopicIds?.[0] &&
          (() => {
            const match = findGrammarTopicById(
              activeTask.foundationGrammarTopicIds![0]
            );
            if (!match) return null;
            return (
              <div className="pt-1 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => onOpenGrammarTopic(match.topic.id)}
                  className="min-h-[40px] px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] hover:border-[#7958F5] text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#7958F5] shrink-0" />
                  <span>
                    Suggested foundation lesson (optional): {match.topic.title}
                  </span>
                </button>
              </div>
            );
          })()}

        {geBridge.hasDetectedGaps &&
          (geBridge.postTaskRecommendations.length > 0 ||
            geBridge.preTaskRecommendations.length > 0) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {geBridge.postTaskRecommendations.map(rec => (
                <div
                  key={rec.id}
                  className="p-3 rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-900/40 flex flex-col justify-between gap-2"
                >
                  <div className="space-y-0.5">
                    <div className="text-[11px] font-semibold text-amber-800 dark:text-amber-300">
                      Post-Task Follow-up · {rec.sourceSignal}
                    </div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white">
                      {rec.title}
                    </p>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                      {rec.reason}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleBridgeAction(rec)}
                    className="self-start min-h-[44px] sm:min-h-[36px] text-xs font-bold text-[#7655F6] dark:text-[#b8a5ff] hover:underline cursor-pointer"
                  >
                    {rec.actionLabel} →
                  </button>
                </div>
              ))}

              {geBridge.preTaskRecommendations.map(rec => (
                <div
                  key={rec.id}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] flex flex-col justify-between gap-2"
                >
                  <div className="space-y-0.5">
                    <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      {rec.sourceSignal}
                    </div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white">
                      {rec.title}
                    </p>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                      {rec.reason}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleBridgeAction(rec)}
                    className="self-start min-h-[44px] sm:min-h-[36px] text-xs font-bold text-[#7655F6] dark:text-[#b8a5ff] hover:underline cursor-pointer"
                  >
                    {rec.actionLabel} →
                  </button>
                </div>
              ))}
            </div>
          )}
      </div>

      {/* Stage & Section Filter Controls */}
      <div className="flex flex-wrap items-center gap-1.5">
        {selectedStageFilter !== 'all' && (
          <button
            type="button"
            onClick={() => {
              setSelectedStageFilter('all');
              setSelectedSectionFilter('all');
              setSelectedTaskId(track.tasks[0]?.id || '');
            }}
            className="min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap bg-slate-100 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-700 dark:text-slate-200 hover:border-[#7958F5]"
          >
            Clear Stage Filter
          </button>
        )}
        <button
          type="button"
          onClick={() => {
            setSelectedSectionFilter('all');
            const firstMatch =
              selectedStageFilter === 'all'
                ? track.tasks[0]
                : track.tasks.find(t => getExamTaskStageId(t) === selectedStageFilter);
            if (firstMatch) setSelectedTaskId(firstMatch.id);
          }}
          className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap ${
            selectedSectionFilter === 'all'
              ? 'bg-[#7958F5] text-white'
              : 'bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-slate-700 dark:text-slate-200'
          }`}
        >
          All Sections ({track.tasks.filter(t => selectedStageFilter === 'all' || getExamTaskStageId(t) === selectedStageFilter).length})
        </button>
        {track.sections.map(sec => {
          const count = track.tasks.filter(
            t =>
              t.section === sec.id &&
              (selectedStageFilter === 'all' || getExamTaskStageId(t) === selectedStageFilter)
          ).length;
          if (count === 0) return null;
          const active = selectedSectionFilter === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => {
                setSelectedSectionFilter(sec.id);
                const firstMatch = track.tasks.find(
                  t =>
                    t.section === sec.id &&
                    (selectedStageFilter === 'all' || getExamTaskStageId(t) === selectedStageFilter)
                );
                if (firstMatch) setSelectedTaskId(firstMatch.id);
              }}
              className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-[#7958F5] text-white'
                  : 'bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-slate-700 dark:text-slate-200'
              }`}
            >
              {sec.title} ({count})
            </button>
          );
        })}
      </div>

      {/* Horizontal Task Switcher + Full-Width Active Practice Stage */}
      <div ref={activeWorkspaceRef} className="space-y-4">
        <div
          aria-label="Exam tasks in current track"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5"
        >
          {visibleTasks.map((taskItem, idx) => {
            const docId = `${buildExamCourseId(taskItem.trackId)}_${taskItem.id}`;
            const prog = courseProgress[docId];
            const isSelected = activeTask?.id === taskItem.id;
            const isDone = prog?.status === 'completed';

            return (
              <button
                key={taskItem.id}
                type="button"
                onClick={() => setSelectedTaskId(taskItem.id)}
                className={`w-full text-left p-3.5 rounded-xl border transition-colors cursor-pointer flex flex-col justify-between gap-1.5 min-h-[84px] ${
                  isSelected
                    ? 'bg-[#7958F5]/8 border-[#7958F5] ring-1 ring-[#7958F5]'
                    : 'bg-white dark:bg-[#18143F] border-slate-200 dark:border-[#2B2363] hover:border-[#7958F5]/50'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                  <span className="font-bold text-[#7958F5] dark:text-[#b8a5ff] tabular-nums">
                    Task {idx + 1} · {taskItem.section.replace('_', ' ')}
                  </span>
                  {isDone && (
                    <span className="inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400 shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Done</span>
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-snug">
                  {taskItem.title}
                </p>
                <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                  <span>{taskItem.officialTimingNote}</span>
                  {typeof prog?.bestScore === 'number' && (
                    <span className="font-semibold text-slate-700 dark:text-slate-200">
                      {prog.bestScore}%
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Full-Width Interactive Practice Stage */}
        {activeTask && (
          <div className="rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] p-5 sm:p-6 space-y-5">
            {/* Task Header + Ask AI Teacher + Collapsible Instructions + Countdown Timer */}
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-4 border-b border-slate-100 dark:border-[#2B2363]">
              <div className="space-y-2 min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold text-[#7958F5] dark:text-[#b8a5ff]">
                    {activeTask.taskTypeLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {track.stages.find(s => s.id === getExamTaskStageId(activeTask))?.title || 'Practice'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeTask.difficultyNote}</span>
                </div>
                <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
                  {activeTask.title}
                </h3>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setShowTaskInstructions(prev => !prev)}
                    className="min-h-[44px] sm:min-h-[40px] px-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] hover:border-[#7655F6] text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>
                      {showTaskInstructions ? 'Hide instructions' : 'Read instructions'}
                    </span>
                    {showTaskInstructions ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>

                  {onAskCoach && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="min-h-[44px] sm:min-h-[40px] text-xs"
                      leftIcon={<Sparkles className="w-3.5 h-3.5 text-[#7655F6]" />}
                      onClick={handleAskExamTeacher}
                    >
                      Ask AI Teacher
                    </Button>
                  )}

                  {onOpenGrammarTopic &&
                    (activeTask.foundationGrammarTopicIds || []).slice(0, 1).map(tid => {
                      const match = findGrammarTopicById(tid);
                      if (!match) return null;
                      return (
                        <button
                          key={tid}
                          type="button"
                          onClick={() => onOpenGrammarTopic(tid)}
                          className="min-h-[44px] sm:min-h-[40px] px-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] hover:border-[#7655F6] text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <BookOpen className="w-3.5 h-3.5 text-[#7655F6]" />
                          <span>Suggested foundation lesson (optional): {match.topic.title}</span>
                        </button>
                      );
                    })}
                </div>
              </div>

              {/* Timer Widget */}
              <div className="shrink-0 p-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-2 min-w-[200px]">
                <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1 font-semibold">
                    <Clock className="w-3.5 h-3.5 text-[#7655F6]" />
                    {timerPhase === 'prep' ? 'Prep Countdown' : 'Response Timer'}
                  </span>
                  <span className="font-mono font-bold text-sm text-slate-900 dark:text-white tabular-nums">
                    {formatCountdown(secondsLeft)}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setTimerRunning(prev => !prev)}
                    className="flex-1 min-h-[44px] sm:min-h-[38px] px-2.5 rounded-lg text-xs font-semibold bg-[#7655F6] text-white hover:bg-[#6240E8] cursor-pointer"
                  >
                    {timerRunning ? 'Pause' : 'Start'}
                  </button>
                  {timerPhase === 'prep' && (
                    <button
                      type="button"
                      onClick={() => {
                        setTimerPhase('response');
                        setSecondsLeft(activeTask.timedSeconds || 120);
                      }}
                      className="min-h-[44px] sm:min-h-[38px] px-2.5 rounded-lg text-xs font-semibold bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-slate-700 dark:text-slate-200 cursor-pointer"
                    >
                      Skip Prep
                    </button>
                  )}
                  <button
                    type="button"
                    aria-label="Reset timer"
                    onClick={() => {
                      setTimerRunning(false);
                      if (activeTask.prepSeconds) {
                        setTimerPhase('prep');
                        setSecondsLeft(activeTask.prepSeconds);
                      } else {
                        setTimerPhase('response');
                        setSecondsLeft(activeTask.timedSeconds || 180);
                      }
                    }}
                    className="min-h-[44px] min-w-[44px] sm:min-h-[38px] sm:min-w-[38px] flex items-center justify-center rounded-lg bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-slate-600 dark:text-slate-300 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Collapsible Instructions & Strategy Tips */}
            {showTaskInstructions && (
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-3">
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {activeTask.instructions}
                </p>
                {activeTask.strategyChecklist && activeTask.strategyChecklist.length > 0 && (
                  <div className="pt-2 border-t border-slate-200 dark:border-[#2B2363] space-y-1.5">
                    <p className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                      <Target className="w-3.5 h-3.5 text-[#7958F5]" />
                      <span>Exam Strategy Checklist</span>
                    </p>
                    <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-0.5 list-disc pl-4">
                      {activeTask.strategyChecklist.map((tip, i) => (
                        <li key={i}>{tip}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* Full-Width Stacked Audio Script Preview Player */}
            {activeTask.audioScript && (
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-3">
                <div className="space-y-1">
                  <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <Headphones className="w-4 h-4 text-[#7958F5] shrink-0" />
                    <span>{activeTask.audioScript.contextLabel}</span>
                  </p>
                  <p className="text-xs text-amber-700 dark:text-amber-300">
                    Browser Speech Synthesis preview (generated from script — not an official studio recording).
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {speechSupported && (
                    <Button
                      type="button"
                      variant={isPlayingAudio ? 'outline' : 'primary'}
                      size="sm"
                      className="min-h-[44px]"
                      leftIcon={
                        isPlayingAudio ? (
                          <Square className="w-3.5 h-3.5" />
                        ) : (
                          <Play className="w-3.5 h-3.5" />
                        )
                      }
                      onClick={handlePlayAudioScript}
                    >
                      {isPlayingAudio ? 'Stop Audio' : 'Play Audio'}
                    </Button>
                  )}
                  <div className="inline-flex items-center gap-1">
                    {([0.85, 1.0, 1.15] as const).map(spd => (
                      <button
                        key={spd}
                        type="button"
                        onClick={() => setAudioSpeed(spd)}
                        className={`min-h-[44px] px-3 rounded-xl text-xs font-semibold tabular-nums cursor-pointer ${
                          audioSpeed === spd
                            ? 'bg-[#7958F5] text-white'
                            : 'bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {spd}x
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowScript(s => !s)}
                    className="min-h-[44px] px-3.5 rounded-xl text-xs font-semibold bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    {showScript ? (
                      <EyeOff className="w-3.5 h-3.5" />
                    ) : (
                      <Eye className="w-3.5 h-3.5" />
                    )}
                    <span>{showScript ? 'Hide Script' : 'Show Script'}</span>
                  </button>
                </div>

                {showScript && (
                  <div className="pt-3 border-t border-slate-200 dark:border-[#2B2363] space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                    {activeTask.audioScript.speakers.map((line, idx) => (
                      <p key={idx} className="leading-relaxed">
                        <strong className="text-slate-900 dark:text-white">
                          {line.speaker}:
                        </strong>{' '}
                        {line.text}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Reading / Source Passage */}
            {activeTask.passageParagraphs && activeTask.passageParagraphs.length > 0 && (
              <div className="p-4 sm:p-5 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-3">
                {activeTask.passageTitle && (
                  <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#7958F5]" />
                    <span>{activeTask.passageTitle}</span>
                  </h4>
                )}
                <div className="space-y-3 text-sm text-slate-700 dark:text-slate-200 leading-relaxed max-w-[72ch]">
                  {activeTask.passageParagraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              </div>
            )}

            {/* Visual Data Table & Accessible Bar Chart */}
            {activeTask.visualDataSummary && (
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-4">
                <p className="text-xs font-bold text-slate-900 dark:text-white">
                  {activeTask.visualDataSummary.caption}
                </p>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-[#2B2363] text-slate-500 dark:text-slate-400">
                        {activeTask.visualDataSummary.headers.map((h, i) => (
                          <th key={i} className="py-2 pr-4 font-semibold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200/70 dark:divide-[#2B2363]/70 text-slate-800 dark:text-slate-200 tabular-nums">
                      {activeTask.visualDataSummary.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`py-2 pr-4 ${
                                cIdx === 0 ? 'font-semibold' : 'font-mono'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {activeTask.visualDataSummary.chartBars &&
                  activeTask.visualDataSummary.chartBars.length > 0 && (
                    <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-[#2B2363]">
                      <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        Visual Comparison Bars
                      </p>
                      <div className="space-y-2">
                        {(() => {
                          const maxVal = Math.max(
                            1,
                            ...activeTask.visualDataSummary!.chartBars!.map(b => b.value)
                          );
                          return activeTask.visualDataSummary!.chartBars!.map(
                            (bar, bIdx) => {
                              const widthPct = Math.max(
                                4,
                                Math.round((bar.value / maxVal) * 100)
                              );
                              return (
                                <div key={bIdx} className="space-y-1">
                                  <div className="flex items-center justify-between text-xs tabular-nums">
                                    <span className="text-slate-700 dark:text-slate-200 font-medium">
                                      {bar.label}
                                    </span>
                                    <span className="font-mono font-bold text-slate-900 dark:text-white">
                                      {bar.value}
                                      {bar.unit || ''}
                                    </span>
                                  </div>
                                  <svg
                                    role="img"
                                    aria-label={`${bar.label}: ${bar.value}${bar.unit || ''}`}
                                    className="w-full h-2.5 rounded-full overflow-hidden bg-slate-200 dark:bg-[#1E194D]"
                                    viewBox="0 0 100 10"
                                    preserveAspectRatio="none"
                                  >
                                    <rect
                                      x="0"
                                      y="0"
                                      width={widthPct}
                                      height="10"
                                      fill="#7958F5"
                                    />
                                  </svg>
                                </div>
                              );
                            }
                          );
                        })()}
                      </div>
                    </div>
                  )}
              </div>
            )}

            {/* Objective Question Runner with Step Mode & Completion Summary */}
            {activeTask.questions && activeTask.questions.length > 0 && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-1 border-b border-slate-100 dark:border-[#2B2363]/80">
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-300 tabular-nums">
                    {viewAllQuestions || activeTask.questions.length <= 1
                      ? `${activeTask.questions.length} ${
                          activeTask.questions.length === 1 ? 'Question' : 'Questions'
                        }`
                      : `Question ${activeQuestionIdx + 1} of ${activeTask.questions.length}`}
                  </span>
                  {activeTask.questions.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setViewAllQuestions(v => !v)}
                      className="min-h-[44px] sm:min-h-[36px] px-2.5 rounded-lg text-xs font-semibold text-[#7655F6] hover:bg-[#7655F6]/10 cursor-pointer"
                    >
                      {viewAllQuestions ? 'Step-by-step view' : 'View all questions'}
                    </button>
                  )}
                </div>

                {hasNegativeMarkingQuestions && (
                  <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 flex items-start gap-2 text-xs text-amber-800 dark:text-amber-200">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>
                      Negative marking applies to multi-select or highlight incorrect word items below: each wrong selection deducts 1 point, floored at 0 per question.
                    </span>
                  </div>
                )}

                {activeTask.questions.map((q: ExamObjectiveQuestion, qIdx: number) => {
                  if (
                    !viewAllQuestions &&
                    activeTask.questions!.length > 1 &&
                    qIdx !== activeQuestionIdx
                  ) {
                    return null;
                  }
                  const graded = submittedResults?.results.find(
                    r => r.questionId === q.id
                  );

                  return (
                    <div
                      key={q.id}
                      className="p-4 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold text-slate-900 dark:text-white">
                          <span className="text-[#7958F5] mr-1.5 tabular-nums">
                            Q{qIdx + 1}.
                          </span>
                          {q.prompt}
                        </p>
                        {q.negativeMarking && (
                          <span className="text-[11px] font-semibold text-amber-700 dark:text-amber-300 whitespace-nowrap shrink-0">
                            Negative marking
                          </span>
                        )}
                      </div>

                      {/* Single Choice Radio Options */}
                      {(q.questionType === 'multiple_choice' ||
                        q.questionType === 'true_false_not_given' ||
                        q.questionType === 'matching_headings') &&
                        q.options && (
                          <div className="grid grid-cols-1 gap-2">
                            {q.options.map((opt, optIdx) => {
                              const picked = answers[q.id] === opt;
                              return (
                                <button
                                  key={optIdx}
                                  type="button"
                                  onClick={() =>
                                    setAnswers(prev => ({ ...prev, [q.id]: opt }))
                                  }
                                  className={`min-h-[44px] text-left px-3.5 py-2.5 rounded-xl text-xs sm:text-sm border transition-colors cursor-pointer flex items-center gap-2.5 ${
                                    picked
                                      ? 'bg-[#7958F5]/10 border-[#7958F5] text-slate-900 dark:text-white font-semibold'
                                      : 'bg-white dark:bg-[#18143F] border-slate-200 dark:border-[#2B2363] text-slate-700 dark:text-slate-200'
                                  }`}
                                >
                                  <span
                                    className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                                      picked
                                        ? 'border-[#7958F5] bg-[#7958F5]'
                                        : 'border-slate-400'
                                    }`}
                                  >
                                    {picked && (
                                      <span className="w-1.5 h-1.5 rounded-full bg-white" />
                                    )}
                                  </span>
                                  <span>{opt}</span>
                                </button>
                              );
                            })}
                          </div>
                        )}

                      {/* Multi-Select Checkboxes */}
                      {q.questionType === 'multiple_choice_multi' && q.options && (
                        <div className="grid grid-cols-1 gap-2">
                          {q.options.map((opt, optIdx) => {
                            const selectedList = Array.isArray(answers[q.id])
                              ? (answers[q.id] as string[])
                              : [];
                            const checked = selectedList.includes(opt);
                            return (
                              <button
                                key={optIdx}
                                type="button"
                                onClick={() => toggleArrayAnswer(q.id, opt)}
                                className={`min-h-[44px] text-left px-3.5 py-2.5 rounded-xl text-xs sm:text-sm border transition-colors cursor-pointer flex items-center gap-2.5 ${
                                  checked
                                    ? 'bg-[#7958F5]/10 border-[#7958F5] text-slate-900 dark:text-white font-semibold'
                                    : 'bg-white dark:bg-[#18143F] border-slate-200 dark:border-[#2B2363] text-slate-700 dark:text-slate-200'
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  readOnly
                                  checked={checked}
                                  aria-label={opt}
                                  className="w-4 h-4 accent-[#7958F5] shrink-0 pointer-events-none"
                                />
                                <span>{opt}</span>
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {/* Text Inputs */}
                      {(q.questionType === 'fill_in_blank' ||
                        q.questionType === 'write_from_dictation' ||
                        q.questionType === 'short_answer') && (
                        <input
                          type="text"
                          value={typeof answers[q.id] === 'string' ? (answers[q.id] as string) : ''}
                          onChange={e =>
                            setAnswers(prev => ({ ...prev, [q.id]: e.target.value }))
                          }
                          placeholder={
                            q.questionType === 'write_from_dictation'
                              ? 'Type the exact sentence you heard...'
                              : 'Type your answer...'
                          }
                          className="w-full min-h-[44px] px-3.5 py-2 rounded-xl text-sm bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white focus:outline-none focus:border-[#7958F5]"
                        />
                      )}

                      {/* Dropdown Fill in the Blanks */}
                      {q.questionType === 'dropdown_fill_blanks' && q.blanks && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {q.blanks.map(blank => {
                            const currentMap =
                              (answers[q.id] as Record<string, string>) || {};
                            return (
                              <label
                                key={blank.blankId}
                                className="flex flex-col gap-1 text-xs font-medium text-slate-700 dark:text-slate-200"
                              >
                                <span>{blank.label}</span>
                                <select
                                  value={currentMap[blank.blankId] || ''}
                                  onChange={e =>
                                    setAnswers(prev => ({
                                      ...prev,
                                      [q.id]: {
                                        ...((prev[q.id] as Record<string, string>) || {}),
                                        [blank.blankId]: e.target.value,
                                      },
                                    }))
                                  }
                                  className="min-h-[44px] px-3 py-2 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-sm text-slate-900 dark:text-white"
                                >
                                  <option value="">Select word...</option>
                                  {(blank.options || []).map(opt => (
                                    <option key={opt} value={opt}>
                                      {opt}
                                    </option>
                                  ))}
                                </select>
                              </label>
                            );
                          })}
                        </div>
                      )}

                      {/* Reorder Paragraphs */}
                      {q.questionType === 'reorder_paragraphs' && (
                        <div className="space-y-2">
                          {(Array.isArray(answers[q.id])
                            ? (answers[q.id] as string[])
                            : q.items || []
                          ).map((itemText, idx, arr) => (
                            <div
                              key={itemText}
                              className="p-3 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] flex items-center justify-between gap-3"
                            >
                              <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed flex-1">
                                <span className="font-mono font-bold text-[#7958F5] mr-2 tabular-nums">
                                  {idx + 1}.
                                </span>
                                {itemText}
                              </p>
                              <div className="flex items-center gap-1 shrink-0">
                                <button
                                  type="button"
                                  disabled={idx === 0}
                                  aria-label="Move paragraph up"
                                  onClick={() => moveReorderItem(q.id, idx, -1)}
                                  className="min-w-[44px] min-h-[44px] sm:min-w-[38px] sm:min-h-[38px] flex items-center justify-center rounded-lg border border-slate-200 dark:border-[#2B2363] text-slate-600 dark:text-slate-300 disabled:opacity-35 cursor-pointer"
                                >
                                  <ArrowUp className="w-4 h-4" />
                                </button>
                                <button
                                  type="button"
                                  disabled={idx === arr.length - 1}
                                  aria-label="Move paragraph down"
                                  onClick={() => moveReorderItem(q.id, idx, 1)}
                                  className="min-w-[44px] min-h-[44px] sm:min-w-[38px] sm:min-h-[38px] flex items-center justify-center rounded-lg border border-slate-200 dark:border-[#2B2363] text-slate-600 dark:text-slate-300 disabled:opacity-35 cursor-pointer"
                                >
                                  <ArrowDown className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Highlight Incorrect Words */}
                      {q.questionType === 'highlight_incorrect_words' && q.items && (
                        <div className="flex flex-wrap gap-1.5 p-3 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363]">
                          {q.items.map((token, tIdx) => {
                            const selectedList = Array.isArray(answers[q.id])
                              ? (answers[q.id] as string[])
                              : [];
                            const active = selectedList.includes(token);
                            return (
                              <button
                                key={`${token}_${tIdx}`}
                                type="button"
                                onClick={() => toggleArrayAnswer(q.id, token)}
                                className={`min-h-[40px] sm:min-h-[36px] px-2.5 py-1 rounded-lg text-sm transition-colors cursor-pointer ${
                                  active
                                    ? 'bg-amber-100 dark:bg-amber-900/50 border border-amber-500 text-amber-900 dark:text-amber-100 font-bold underline'
                                    : 'bg-transparent border border-transparent hover:bg-slate-100 dark:hover:bg-[#130F35] text-slate-800 dark:text-slate-200'
                                }`}
                              >
                                {token}
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {/* Question Result Feedback */}
                      {graded && (
                        <div
                          className={`p-3 rounded-xl border text-xs space-y-1 ${
                            graded.isCorrect
                              ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/60 text-emerald-900 dark:text-emerald-200'
                              : 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800/60 text-rose-900 dark:text-rose-200'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 font-bold">
                            <span className="inline-flex items-center gap-1.5">
                              {graded.isCorrect ? (
                                <CheckCircle2 className="w-4 h-4" />
                              ) : (
                                <XCircle className="w-4 h-4" />
                              )}
                              {graded.isCorrect ? 'Correct' : 'Needs Review'}
                            </span>
                            <span className="tabular-nums">
                              {graded.earnedPoints} / {graded.maxPoints} pts
                            </span>
                          </div>
                          <p>
                            <strong>Your answer:</strong> {graded.userAnswerSummary}
                          </p>
                          <p>
                            <strong>Expected:</strong> {graded.correctAnswerSummary}
                          </p>
                          <p className="text-slate-700 dark:text-slate-300 pt-0.5">
                            {graded.explanation}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* Navigation & Submit Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  {!viewAllQuestions && activeTask.questions.length > 1 ? (
                    <>
                      <div className="flex items-center gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          className="min-h-[44px]"
                          disabled={activeQuestionIdx === 0}
                          leftIcon={<ChevronLeft className="w-4 h-4" />}
                          onClick={() =>
                            setActiveQuestionIdx(Math.max(0, activeQuestionIdx - 1))
                          }
                        >
                          Previous
                        </Button>
                        {activeQuestionIdx < activeTask.questions.length - 1 ? (
                          <Button
                            type="button"
                            variant="primary"
                            size="sm"
                            className="min-h-[44px]"
                            rightIcon={<ChevronRight className="w-4 h-4" />}
                            onClick={() =>
                              setActiveQuestionIdx(
                                Math.min(
                                  activeTask.questions!.length - 1,
                                  activeQuestionIdx + 1
                                )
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
                            disabled={savingAttempt}
                            onClick={handleSubmitObjectiveTask}
                          >
                            {savingAttempt
                              ? 'Saving Practice Check...'
                              : 'Finish & Submit Check'}
                          </Button>
                        )}
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="min-h-[44px]"
                        disabled={savingAttempt}
                        onClick={handleSubmitObjectiveTask}
                      >
                        {savingAttempt ? 'Saving...' : 'Submit All Now'}
                      </Button>
                    </>
                  ) : (
                    <Button
                      type="button"
                      variant="primary"
                      size="sm"
                      className="min-h-[44px]"
                      disabled={savingAttempt}
                      onClick={handleSubmitObjectiveTask}
                    >
                      {savingAttempt
                        ? 'Saving Practice Check...'
                        : 'Finish & Submit Check'}
                    </Button>
                  )}
                </div>

                {/* Scored Completion Summary Card */}
                {submittedResults && (
                  <div className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-800/60 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Award className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        <div>
                          <p className="text-sm font-black text-slate-900 dark:text-white tabular-nums">
                            Practice Check Score: {submittedResults.earnedPoints} /{' '}
                            {submittedResults.maxPoints} ({submittedResults.accuracyPercent}%)
                          </p>
                          <p className="text-xs text-slate-600 dark:text-slate-300">
                            Practice estimate saved under {track.shortTitle} (not an official test score).
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {!viewAllQuestions && activeTask.questions.length > 1 && (
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          className="min-h-[44px]"
                          onClick={() => setViewAllQuestions(true)}
                        >
                          Review All Answers
                        </Button>
                      )}
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="min-h-[44px]"
                        leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
                        onClick={handleResetActiveTask}
                      >
                        Practice Again
                      </Button>
                      {nextVisibleTask && (
                        <Button
                          type="button"
                          variant="primary"
                          size="sm"
                          className="min-h-[44px]"
                          rightIcon={<ArrowRight className="w-4 h-4" />}
                          onClick={() => setSelectedTaskId(nextVisibleTask.id)}
                        >
                          Next Task: {nextVisibleTask.title}
                        </Button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Productive Writing / Speaking Prompt */}
            {activeTask.productivePrompt && (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-2.5">
                  <p className="text-sm font-bold text-slate-900 dark:text-white leading-relaxed">
                    {activeTask.productivePrompt.promptText}
                  </p>
                  {activeTask.productivePrompt.cueCardBullets && (
                    <ul className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 list-disc pl-5 space-y-1">
                      {activeTask.productivePrompt.cueCardBullets.map((b, idx) => (
                        <li key={idx}>{b}</li>
                      ))}
                    </ul>
                  )}
                  <div className="pt-2 border-t border-slate-200/70 dark:border-[#2B2363]/70">
                    <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
                      Marking Rubric Focus
                    </p>
                    <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-0.5 list-disc pl-4">
                      {activeTask.productivePrompt.rubricCriteria.map((c, idx) => (
                        <li key={idx}>{c}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {activeTask.productivePrompt.mode === 'writing' ? (
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-slate-700 dark:text-slate-200">
                        Your Draft Response
                      </span>
                      <div className="flex flex-wrap items-center gap-3 tabular-nums">
                        <span className="font-mono font-bold text-slate-900 dark:text-white">
                          Words: {wordCount}
                        </span>
                        {activeTask.productivePrompt.minWords !== undefined && (
                          <span
                            className={
                              wordCount < activeTask.productivePrompt.minWords
                                ? 'text-amber-600 dark:text-amber-300 font-semibold'
                                : 'text-emerald-600 dark:text-emerald-400 font-semibold'
                            }
                          >
                            Min {activeTask.productivePrompt.minWords}w
                          </span>
                        )}
                        {activeTask.productivePrompt.maxWords !== undefined && (
                          <span
                            className={
                              wordCount > activeTask.productivePrompt.maxWords
                                ? 'text-rose-600 dark:text-rose-400 font-semibold'
                                : 'text-slate-500 dark:text-slate-400'
                            }
                          >
                            Max {activeTask.productivePrompt.maxWords}w
                          </span>
                        )}
                        {isSwtSingleSentenceTask && (
                          <span
                            className={
                              sentenceCount > 1
                                ? 'text-rose-600 dark:text-rose-400 font-semibold'
                                : 'text-emerald-600 dark:text-emerald-400'
                            }
                          >
                            Sentences: {sentenceCount} (target: 1 sentence)
                          </span>
                        )}
                      </div>
                    </div>

                    <textarea
                      rows={7}
                      value={writingResponse}
                      onChange={e => setWritingResponse(e.target.value)}
                      placeholder="Write your response here..."
                      className="w-full p-3.5 rounded-xl text-sm bg-white dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white focus:outline-none focus:border-[#7958F5]"
                    />

                    <div className="flex flex-wrap items-center gap-2">
                      <Button
                        type="button"
                        variant="primary"
                        size="sm"
                        className="min-h-[44px]"
                        disabled={isEvaluatingWriting || writingResponse.trim().length < 20}
                        leftIcon={
                          isEvaluatingWriting ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <Sparkles className="w-4 h-4" />
                          )
                        }
                        onClick={handleEvaluateProductiveWriting}
                      >
                        {isEvaluatingWriting
                          ? 'Evaluating Practice Draft...'
                          : 'Get AI Practice Feedback'}
                      </Button>

                      <button
                        type="button"
                        onClick={() => setShowModelAnswer(s => !s)}
                        className="min-h-[44px] px-3.5 rounded-xl text-xs font-semibold bg-white dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-700 dark:text-slate-200 cursor-pointer"
                      >
                        {showModelAnswer ? 'Hide Model Answer' : 'View Model Answer'}
                      </button>
                    </div>

                    {writingEvalError && (
                      <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-200">
                        {writingEvalError}
                      </div>
                    )}

                    {writingEvalResult && (
                      <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <Award className="w-4 h-4 text-[#7958F5]" />
                            <span className="text-sm font-bold text-slate-900 dark:text-white">
                              Estimated Practice Feedback
                            </span>
                          </div>
                          <span className="text-xs font-bold text-[#7958F5] dark:text-[#b8a5ff] tabular-nums">
                            Practice Estimate: {writingEvalResult.scorePercent}% ·{' '}
                            {writingEvalResult.estimatedPracticeRange}
                          </span>
                        </div>

                        <p className="text-[11px] text-amber-700 dark:text-amber-300">
                          {writingEvalResult.disclaimer || EXAM_PREP_DISCLAIMER}
                        </p>

                        {writingEvalResult.criterionFeedback?.length > 0 && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {writingEvalResult.criterionFeedback.map((cf, i) => (
                              <div
                                key={i}
                                className="p-2.5 rounded-lg bg-white dark:bg-[#18143F] border border-slate-200/70 dark:border-[#2B2363] text-xs"
                              >
                                <p className="font-bold text-slate-900 dark:text-white">
                                  {cf.criterion}
                                </p>
                                <p className="text-slate-600 dark:text-slate-300 mt-0.5">
                                  {cf.note}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}

                        {writingEvalResult.improvements?.length > 0 && (
                          <div className="text-xs text-slate-700 dark:text-slate-200 space-y-1">
                            <p className="font-bold">Key Improvements:</p>
                            <ul className="list-disc pl-4 space-y-0.5">
                              {writingEvalResult.improvements.map((imp, idx) => (
                                <li key={idx}>{imp}</li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {writingEvalResult.correctedExcerpt && (
                          <div className="p-3 rounded-lg bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-xs text-slate-700 dark:text-slate-200">
                            <p className="font-bold mb-1">Improved Excerpt Suggestion:</p>
                            <p className="italic">{writingEvalResult.correctedExcerpt}</p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                        Quick Prep Notes (Keywords / Outline)
                      </label>
                      <textarea
                        rows={3}
                        value={speakingPrepNotes}
                        onChange={e => setSpeakingPrepNotes(e.target.value)}
                        placeholder="Jot short bullet keywords while the prep timer runs..."
                        className="w-full p-3 rounded-xl text-sm bg-white dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white focus:outline-none focus:border-[#7958F5]"
                      />
                    </div>

                    <SpeakingPracticeWidget
                      targetPhrase={
                        activeTask.productivePrompt.targetPhraseToSpeak ||
                        activeTask.productivePrompt.promptText
                      }
                      targetLanguage="English"
                      nativeLanguage={explanationLanguage || 'English'}
                      userId={userId}
                      promptHint={activeTask.instructions}
                      onPracticeEvaluated={score => {
                        handleCompleteSpeakingTask(score, false).catch(() => {});
                      }}
                    />

                    <div className="flex flex-wrap items-center gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="min-h-[44px]"
                        leftIcon={<Volume2 className="w-4 h-4" />}
                        onClick={() => handleCompleteSpeakingTask(null, true)}
                      >
                        Mark Speaking Practice Completed
                      </Button>
                      <button
                        type="button"
                        onClick={() => setShowModelAnswer(s => !s)}
                        className="min-h-[44px] px-3.5 rounded-xl text-xs font-semibold bg-white dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-700 dark:text-slate-200 cursor-pointer"
                      >
                        {showModelAnswer ? 'Hide Sample Response' : 'View Sample Response'}
                      </button>
                    </div>

                    {taskMarkedCompleteMsg && (
                      <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                        {taskMarkedCompleteMsg}
                      </p>
                    )}
                  </div>
                )}

                {showModelAnswer && (
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                    <p className="font-bold text-slate-900 dark:text-white">
                      Sample High-Clarity Response (Practice Reference Only)
                    </p>
                    <p className="whitespace-pre-line leading-relaxed">
                      {activeTask.productivePrompt.modelAnswer}
                    </p>
                    {activeTask.productivePrompt.examinerNotes.length > 0 && (
                      <div className="pt-2 border-t border-slate-200 dark:border-[#2B2363]">
                        <p className="font-bold text-xs text-slate-900 dark:text-white mb-1">
                          Key Technique Notes
                        </p>
                        <ul className="list-disc pl-4 space-y-0.5 text-xs">
                          {activeTask.productivePrompt.examinerNotes.map((note, idx) => (
                            <li key={idx}>{note}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Track-Isolated Attempt History */}
      <div className="rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <History className="w-4 h-4 text-[#7958F5]" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              {track.shortTitle} Practice History (Separate from Other Tracks)
            </h3>
          </div>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Non-official practice estimates
          </span>
        </div>

        {trackAttemptHistory.length === 0 ? (
          <p className="text-xs text-slate-500 dark:text-slate-400">
            No {track.shortTitle} practice checks saved yet. Complete any objective task, AI writing check, or spoken evaluation above to start tracking readiness.
          </p>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-[#2B2363]">
            {trackAttemptHistory.map(item => (
              <div
                key={item.id}
                className="py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs"
              >
                <div className="min-w-0">
                  <span className="font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400 ml-2">
                    {item.subtitle}
                  </span>
                </div>
                <span className="font-semibold text-[#7958F5] dark:text-[#b8a5ff] tabular-nums shrink-0">
                  {item.scoreLabel}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* About Mock Exams & Scoring Scale Modal */}
      <Modal
        isOpen={showExamInfoModal}
        onClose={() => setShowExamInfoModal(false)}
        title="About IELTS & PTE Practice"
        description="Important notes on practice estimates vs. official testing."
        maxWidth="md"
      >
        <div className="space-y-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          <div className="p-3.5 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-900/40 text-amber-900 dark:text-amber-200 flex items-start gap-2.5">
            <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{EXAM_PREP_DISCLAIMER}</span>
          </div>
          <div className="space-y-1.5">
            <p className="font-bold text-slate-900 dark:text-white">{track.title}</p>
            <p>{track.officialSourceSummary}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {track.totalExamTime} · {track.scaleLabel}
            </p>
          </div>
          <div className="flex justify-end pt-1">
            <Button
              type="button"
              variant="primary"
              size="sm"
              className="min-h-[44px] bg-[#7655F6] hover:bg-[#6240E8]"
              onClick={() => setShowExamInfoModal(false)}
            >
              Got it
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
