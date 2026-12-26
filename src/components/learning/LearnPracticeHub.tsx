import React, { useState, useRef } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Edit3,
  GraduationCap,
  Layers,
  MessageSquare,
  RotateCw,
  Sliders,
  Sparkles,
  Target,
  Volume2,
  XCircle,
} from 'lucide-react';
import { Button } from '../common/Button';
import { PronunciationButton } from '../common/PronunciationButton';
import {
  calculateNextReviewSchedule,
  LearnerAnalyticsData,
  recordLearningSession,
  recordQuizResult,
  recordTestAttempt,
  saveLessonProgress,
  saveUserVocabulary,
  TestAttemptRecord,
  updateLearnerAnalytics,
  updateUserVocabulary,
  UserVocabularyItem,
  WritingEvaluationData,
} from '../../lib/learningService';
import {
  buildVocabularyQuizItems,
  getEverydayExercisesForLevel,
  getGrammarPracticeForLevel,
  getSentenceExercisesForLevel,
  SentenceDrillCategory,
} from '../../lib/learnPracticeBank';
import { AdaptiveLearningSnapshot } from '../../lib/adaptiveLearningEngine';
import { normalizeLearnLevel } from '../../lib/companionMemory';
import { Course, Lesson, getLocalizedText } from '../../lib/courseCatalogData';
import { PracticeMode } from './PracticeMode';
import { SentenceBuilderExercise } from './SentenceBuilderExercise';
import { WritingActivityType, WritingEvaluator } from './WritingEvaluator';
import { TutorScenario, TutorScenarioSelector } from './TutorScenarioSelector';
import { CourseOverview } from './CourseOverview';
import { StructuredLessonView } from './StructuredLessonView';
import { GrammarDrillStudio } from './GrammarDrillStudio';

export type PracticeModeView =
  | 'hub'
  | 'drills'
  | 'grammar'
  | 'sentence'
  | 'vocab_quiz'
  | 'everyday'
  | 'writing'
  | 'roleplay'
  | 'courses';

interface LearnPracticeHubProps {
  userId: string;
  targetLanguage: string;
  targetLanguageCode: string;
  nativeLanguage: string;
  nativeLanguageCode: string;
  level: string;
  vocabulary: UserVocabularyItem[];
  knownWeaknesses?: string[];
  learnerAnalytics?: LearnerAnalyticsData | null;
  adaptiveSnapshot?: AdaptiveLearningSnapshot;
  testAttempts?: TestAttemptRecord[];
  courses: Course[];
  courseProgress: Record<string, any>;
  onCourseProgressUpdated: (courseId: string, lessonId: string, score: number) => void;
  onStartRoleplayInCoach: (scenario: TutorScenario) => void;
  onPracticeToast: (text: string, type?: 'info' | 'error') => void;
  onWritingMistakesCaptured?: (errors: string[]) => void;
  initialMode?: PracticeModeView;
  initialDrillCategory?: SentenceDrillCategory | 'all';
  initialWritingPrompt?: string;
  initialWritingActivityType?: WritingActivityType;
  onClearWritingPrompt?: () => void;
  onOpenAcademyTopic?: (topicId: string) => void;
}

export const LearnPracticeHub: React.FC<LearnPracticeHubProps> = ({
  userId,
  targetLanguage,
  targetLanguageCode,
  nativeLanguage,
  nativeLanguageCode,
  level,
  vocabulary,
  knownWeaknesses = [],
  learnerAnalytics,
  adaptiveSnapshot,
  testAttempts = [],
  courses,
  courseProgress,
  onCourseProgressUpdated,
  onStartRoleplayInCoach,
  onPracticeToast,
  onWritingMistakesCaptured,
  initialMode = 'hub',
  initialDrillCategory = 'all',
  initialWritingPrompt,
  initialWritingActivityType,
  onClearWritingPrompt,
  onOpenAcademyTopic,
}) => {
  const [mode, setMode] = useState<PracticeModeView>(initialMode);
  const [drillCategory, setDrillCategory] = useState<SentenceDrillCategory | 'all'>(initialDrillCategory);
  const startedAtRef = useRef<number>(Date.now());

  const normalizedLevel = normalizeLearnLevel(level, targetLanguage);

  // Grammar Drill State
  const grammarQuestions = React.useMemo(
    () => getGrammarPracticeForLevel(normalizedLevel, knownWeaknesses),
    [normalizedLevel, knownWeaknesses]
  );
  const [grammarIdx, setGrammarIdx] = useState(0);
  const [grammarSelected, setGrammarSelected] = useState<number | null>(null);
  const [grammarScore, setGrammarScore] = useState(0);
  const [grammarDone, setGrammarDone] = useState(false);
  const [grammarMissedIds, setGrammarMissedIds] = useState<string[]>([]);
  const [grammarMissedTopics, setGrammarMissedTopics] = useState<string[]>([]);

  // Sentence Building State
  const sentenceItems = React.useMemo(
    () => getSentenceExercisesForLevel(normalizedLevel),
    [normalizedLevel]
  );
  const [sentenceIdx, setSentenceIdx] = useState(0);
  const [sentenceAnswered, setSentenceAnswered] = useState(false);
  const [sentenceScore, setSentenceScore] = useState(0);
  const [sentenceDone, setSentenceDone] = useState(false);

  // Everyday English State
  const everydayItems = React.useMemo(
    () => getEverydayExercisesForLevel(normalizedLevel),
    [normalizedLevel]
  );
  const [everydayIdx, setEverydayIdx] = useState(0);
  const [everydaySelected, setEverydaySelected] = useState<number | null>(null);
  const [everydayScore, setEverydayScore] = useState(0);
  const [everydayDone, setEverydayDone] = useState(false);

  // Vocabulary Quiz State
  const [quizFormat, setQuizFormat] = useState<'mixed' | 'flashcard' | 'multiple_choice'>('mixed');
  const [dueOnlyVocab, setDueOnlyVocab] = useState(false);
  const vocabQuizData = React.useMemo(
    () => buildVocabularyQuizItems(vocabulary, normalizedLevel, quizFormat, dueOnlyVocab),
    [vocabulary, normalizedLevel, quizFormat, dueOnlyVocab]
  );

  // Course / Lesson sub-navigation
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

  const openMode = (next: PracticeModeView) => {
    startedAtRef.current = Date.now();
    setMode(next);
    if (next === 'grammar') {
      setGrammarIdx(0);
      setGrammarSelected(null);
      setGrammarScore(0);
      setGrammarDone(false);
      setGrammarMissedIds([]);
      setGrammarMissedTopics([]);
    } else if (next === 'sentence') {
      setSentenceIdx(0);
      setSentenceAnswered(false);
      setSentenceScore(0);
      setSentenceDone(false);
    } else if (next === 'everyday') {
      setEverydayIdx(0);
      setEverydaySelected(null);
      setEverydayScore(0);
      setEverydayDone(false);
    }
  };

  const getElapsedSeconds = () => {
    const secs = Math.round((Date.now() - startedAtRef.current) / 1000);
    return Math.max(5, Math.min(3600, secs));
  };

  const persistQuizAndSession = async (params: {
    quizType: 'grammar' | 'sentence_building' | 'everyday_english' | 'flashcards' | 'multiple_choice';
    activityType: 'grammar' | 'sentence' | 'vocab_quiz' | 'everyday';
    topic: string;
    totalQuestions: number;
    correctCount: number;
  }) => {
    if (!userId || userId === 'user_current') return;
    const durationSeconds = getElapsedSeconds();
    const scorePercentage =
      params.totalQuestions > 0
        ? Math.round((params.correctCount / params.totalQuestions) * 100)
        : 0;
    try {
      await recordQuizResult(userId, {
        quizType: params.quizType,
        language: targetLanguageCode || targetLanguage,
        totalQuestions: params.totalQuestions,
        correctCount: params.correctCount,
        scorePercentage,
        durationSeconds,
      });
      await recordLearningSession(userId, {
        language: targetLanguage,
        level: normalizedLevel,
        topic: params.topic,
        activityType: params.activityType,
        durationSeconds,
        messageCount: params.totalQuestions,
        summary: `Completed ${params.topic}: ${params.correctCount}/${params.totalQuestions} (${scorePercentage}%).`,
      });
    } catch (err: any) {
      onPracticeToast(`Could not save practice score: ${err?.message || 'Unknown error'}`, 'error');
    }
  };

  // Hub View
  if (mode === 'hub') {
    const dueCount = vocabulary.filter(
      v => !v.nextReviewAt || new Date(v.nextReviewAt) <= new Date()
    ).length;

    const hasPriorPractice =
      testAttempts.length > 0 ||
      Object.keys(courseProgress).length > 0 ||
      Boolean(adaptiveSnapshot?.hasGenuineData);

    const practiceCategories: Array<{
      id: string;
      heading: string;
      items: Array<{
        id: PracticeModeView;
        title: string;
        desc: string;
        icon: typeof BookOpen;
        accent: string;
      }>;
    }> = [
      {
        id: 'grammar_sentences',
        heading: 'Grammar & Sentences',
        items: [
          {
            id: 'drills',
            title: 'Grammar, Sentence & Speaking Studio',
            desc: '8-type sentence drills, match pairs, listening comprehension & mic speaking lab',
            icon: Sliders,
            accent: 'bg-[#7958F5]/12 text-[#7958F5]',
          },
          {
            id: 'grammar',
            title: 'Grammar Practice',
            desc: `Targeted ${normalizedLevel} drills with instant rules`,
            icon: Sparkles,
            accent: 'bg-sky-500/10 text-sky-600 dark:text-sky-400',
          },
          {
            id: 'sentence',
            title: 'Sentence Building',
            desc: 'Arrange words into natural English sentences',
            icon: Layers,
            accent: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
          },
        ],
      },
      {
        id: 'vocabulary',
        heading: 'Vocabulary',
        items: [
          {
            id: 'vocab_quiz',
            title: 'Vocabulary Quiz & Flashcards',
            desc:
              vocabulary.length > 0
                ? `Review ${vocabulary.length} saved words (${dueCount} due)`
                : `Practice essential ${normalizedLevel} English words`,
            icon: BookOpen,
            accent: 'bg-violet-500/10 text-violet-600 dark:text-violet-400',
          },
        ],
      },
      {
        id: 'speaking_listening',
        heading: 'Speaking & Listening',
        items: [
          {
            id: 'everyday',
            title: 'Everyday English',
            desc: 'Real-life expressions, listening prompts & natural replies',
            icon: Volume2,
            accent: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
          },
          {
            id: 'roleplay',
            title: 'Short Conversation Roleplay',
            desc: 'Practice real speaking situations directly with Nix AI',
            icon: MessageSquare,
            accent: 'bg-purple-500/10 text-purple-600 dark:text-purple-400',
          },
        ],
      },
      {
        id: 'reading_writing',
        heading: 'Reading & Writing',
        items: [
          {
            id: 'writing',
            title: 'Writing Practice',
            desc: 'Write a short paragraph and get detailed AI feedback',
            icon: Edit3,
            accent: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400',
          },
          ...(courses.length > 0
            ? [
                {
                  id: 'courses' as const,
                  title: `Guided Lessons (${courses.length})`,
                  desc: 'Structured reading and comprehension units for your level',
                  icon: GraduationCap,
                  accent: 'bg-[#7958F5]/10 text-[#7958F5]',
                },
              ]
            : []),
        ],
      },
    ];

    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">
              Practice Hub
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Adapted for <strong className="text-[#7958F5] dark:text-[#b8a5ff]">{targetLanguage}</strong> · {normalizedLevel}
            </p>
          </div>
          {courses.length > 0 && (
            <Button
              variant="outline"
              size="sm"
              className="min-h-[44px] self-start sm:self-auto"
              leftIcon={<GraduationCap className="w-4 h-4 text-[#7958F5]" />}
              onClick={() => openMode('courses')}
            >
              Guided Lessons ({courses.length})
            </Button>
          )}
        </div>

        {/* Focused Entry Banner: Continue Practice only when real attempts exist */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
              {hasPriorPractice ? 'Continue Practice' : 'Choose your first practice'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              {hasPriorPractice
                ? 'Jump straight back into an interactive drill or pick any skill group below.'
                : 'No prior practice recorded yet. Pick any activity below or start a quick interactive drill.'}
            </p>
          </div>
          <Button
            type="button"
            variant="primary"
            size="sm"
            className="min-h-[44px] shrink-0"
            onClick={() => {
              setDrillCategory('all');
              openMode('drills');
            }}
          >
            {hasPriorPractice ? 'Resume Interactive Studio' : 'Start Quick Practice'}
          </Button>
        </div>

        {/* Adaptive Revision Queue (Only when genuine repeated errors or due vocab exist) */}
        {adaptiveSnapshot && adaptiveSnapshot.recommendations.length > 0 && (
          <div className="p-4 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-2.5">
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-[#7655F6]" />
              <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                Adaptive Focus Queue
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {adaptiveSnapshot.recommendations.slice(0, 2).map(rec => (
                <div
                  key={rec.id}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] flex items-center justify-between gap-2"
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="text-xs font-bold text-slate-900 dark:text-white leading-snug">
                      {rec.title}
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2">{rec.reason}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (rec.kind === 'vocabulary_review') {
                        setDueOnlyVocab(true);
                        openMode('vocab_quiz');
                      } else if (rec.primaryTopicId && onOpenAcademyTopic) {
                        onOpenAcademyTopic(rec.primaryTopicId);
                      } else {
                        setDrillCategory('all');
                        openMode('drills');
                      }
                    }}
                    className="min-h-[44px] sm:min-h-[40px] px-3 py-1.5 rounded-lg bg-[#7655F6]/10 text-[#7655F6] dark:text-[#b8a5ff] text-xs font-bold shrink-0 cursor-pointer hover:bg-[#7655F6]/20"
                  >
                    Practice
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Categorized Practice Modes */}
        <div className="space-y-5">
          {practiceCategories.map(category => (
            <section key={category.id} className="space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {category.heading}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {category.items.map(card => {
                  const Icon = card.icon;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => {
                        if (card.id === 'drills') {
                          setDrillCategory('all');
                        }
                        openMode(card.id);
                      }}
                      className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] hover:border-[#7655F6]/60 text-left transition-all cursor-pointer flex flex-col justify-between gap-3 shadow-xs min-h-[120px]"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${card.accent}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug">
                          {card.title}
                        </h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                          {card.desc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    );
  }

  // Interactive Grammar, Sentence, Listening & Speaking Studio
  if (mode === 'drills') {
    return (
      <GrammarDrillStudio
        userId={userId}
        level={normalizedLevel}
        targetLanguage={targetLanguage}
        targetLanguageCode={targetLanguageCode}
        nativeLanguage={nativeLanguage}
        initialCategory={drillCategory}
        vocabulary={vocabulary}
        onOpenGrammarTopic={onOpenAcademyTopic}
        onBack={() => setMode('hub')}
      />
    );
  }

  // Back Header Helper
  const renderSubHeader = (title: string, subtitle?: string) => (
    <div className="flex items-center justify-between gap-3 pb-2 border-b border-slate-200 dark:border-[#2B2363]">
      <div className="flex items-center gap-2.5 min-w-0">
        <button
          type="button"
          onClick={() => {
            setSelectedCourse(null);
            setSelectedLesson(null);
            setMode('hub');
          }}
          className="min-h-[44px] min-w-[44px] px-3 rounded-xl bg-slate-100 dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-slate-700 dark:text-slate-200 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer hover:border-[#7958F5]/60 shrink-0"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Practice</span>
        </button>
        <div className="min-w-0">
          <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate">
            {title}
          </h3>
          {subtitle && (
            <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </div>
  );

  // 1. Grammar Practice Mode
  if (mode === 'grammar') {
    const q = grammarQuestions[grammarIdx];
    return (
      <div className="space-y-5 max-w-2xl mx-auto">
        {renderSubHeader('Grammar Practice', `${normalizedLevel} · Question ${grammarIdx + 1} of ${grammarQuestions.length}`)}

        {grammarDone ? (
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
            <h4 className="text-xl font-black text-slate-900 dark:text-white">
              Grammar Drill Complete
            </h4>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              You scored <strong>{grammarScore}</strong> out of <strong>{grammarQuestions.length}</strong> (
              {Math.round((grammarScore / grammarQuestions.length) * 100)}%).
            </p>
            <div className="flex flex-wrap justify-center gap-2 pt-2">
              <Button variant="outline" size="md" className="min-h-[44px]" onClick={() => openMode('grammar')}>
                Practice Again
              </Button>
              <Button variant="primary" size="md" className="min-h-[44px]" onClick={() => setMode('hub')}>
                Back to Practice Hub
              </Button>
            </div>
          </div>
        ) : q ? (
          <div className="space-y-4">
            <div className="p-6 rounded-3xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#7958F5] dark:text-[#a085ff]">
                {q.topic}
              </span>
              <p className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug">
                {q.prompt}
              </p>
            </div>

            <div className="space-y-2.5">
              {q.options.map((opt, idx) => {
                const answered = grammarSelected !== null;
                const isSelected = grammarSelected === idx;
                const isRight = idx === q.correctIndex;
                let cls =
                  'bg-white dark:bg-[#18143F] border-slate-200 dark:border-[#2B2363] text-slate-800 dark:text-slate-100 hover:border-[#7958F5]';
                if (answered) {
                  if (isRight) {
                    cls = 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-500 text-emerald-900 dark:text-emerald-200';
                  } else if (isSelected) {
                    cls = 'bg-rose-50 dark:bg-rose-950/30 border-rose-500 text-rose-900 dark:text-rose-200';
                  } else {
                    cls = 'bg-slate-50 dark:bg-[#130F35] border-slate-200 dark:border-[#2B2363] text-slate-400 opacity-60';
                  }
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={answered}
                    onClick={() => {
                      setGrammarSelected(idx);
                      if (isRight) {
                        setGrammarScore(s => s + 1);
                      } else {
                        setGrammarMissedIds(prev => (prev.includes(q.id) ? prev : [...prev, q.id]));
                        setGrammarMissedTopics(prev => [...prev, q.topic]);
                      }
                    }}
                    className={`w-full min-h-[52px] px-4 py-3 rounded-2xl border-2 text-left text-sm font-bold flex items-center justify-between gap-2 transition-colors cursor-pointer ${cls}`}
                  >
                    <span>{opt}</span>
                    {answered && isRight && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
                    {answered && isSelected && !isRight && <XCircle className="w-5 h-5 text-rose-600 shrink-0" />}
                  </button>
                );
              })}
            </div>

            {grammarSelected !== null && (
              <div className="p-4 rounded-2xl bg-slate-100 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-3">
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  <strong>Rule:</strong> {q.explanation}
                </p>
                <Button
                  variant="primary"
                  size="md"
                  className="w-full min-h-[44px]"
                  rightIcon={<ChevronRight className="w-4 h-4" />}
                  onClick={async () => {
                    if (grammarIdx < grammarQuestions.length - 1) {
                      setGrammarIdx(i => i + 1);
                      setGrammarSelected(null);
                    } else {
                      setGrammarDone(true);
                      await persistQuizAndSession({
                        quizType: 'grammar',
                        activityType: 'grammar',
                        topic: `Grammar (${normalizedLevel})`,
                        totalQuestions: grammarQuestions.length,
                        correctCount: grammarScore,
                      });
                      if (userId && userId !== 'user_current') {
                        const scorePct = grammarQuestions.length > 0
                          ? Math.round((grammarScore / grammarQuestions.length) * 100)
                          : 0;
                        await recordTestAttempt(userId, {
                          lessonId: `practice_grammar_${normalizedLevel.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`,
                          topicTitle: `Grammar Practice (${normalizedLevel})`,
                          quizScope: 'drill',
                          difficulty: normalizedLevel,
                          score: scorePct,
                          totalQuestions: grammarQuestions.length,
                          correctCount: grammarScore,
                          incorrectCount: Math.max(0, grammarQuestions.length - grammarScore),
                          questionIds: grammarQuestions.map(item => item.id),
                          missedQuestionIds: grammarMissedIds,
                          missedTopicIds: grammarMissedTopics,
                          durationSeconds: getElapsedSeconds(),
                        }).catch(() => {});

                        // Only mark a grammar topic weak when >= 2 errors occur across current + past attempts
                        const errorCounts = new Map<string, number>();
                        for (const t of grammarMissedTopics) {
                          errorCounts.set(t, (errorCounts.get(t) || 0) + 1);
                        }
                        for (const att of testAttempts) {
                          for (const missedT of att.missedTopicIds || []) {
                            errorCounts.set(missedT, (errorCounts.get(missedT) || 0) + 1);
                          }
                        }
                        const confirmedWeak = Array.from(errorCounts.entries())
                          .filter(([, count]) => count >= 2)
                          .map(([topicName]) => topicName);
                        if (confirmedWeak.length > 0) {
                          await updateLearnerAnalytics(userId, {
                            targetLanguage,
                            weakGrammarTopics: Array.from(
                              new Set([...(learnerAnalytics?.weakGrammarTopics || []), ...confirmedWeak])
                            ).slice(0, 12),
                          }).catch(() => {});
                        }
                      }
                    }
                  }}
                >
                  {grammarIdx < grammarQuestions.length - 1 ? 'Next Question' : 'Finish Grammar Drill'}
                </Button>
              </div>
            )}
          </div>
        ) : null}
      </div>
    );
  }

  // 2. Sentence Building Mode
  if (mode === 'sentence') {
    const currentSentence = sentenceItems[sentenceIdx];
    return (
      <div className="space-y-5 max-w-2xl mx-auto">
        {renderSubHeader('Sentence Building', `${normalizedLevel} · ${sentenceIdx + 1} of ${sentenceItems.length}`)}

        {sentenceDone ? (
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
            <h4 className="text-xl font-black text-slate-900 dark:text-white">
              Sentence Practice Complete
            </h4>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              You built <strong>{sentenceScore}</strong> of <strong>{sentenceItems.length}</strong> sentences accurately.
            </p>
            <div className="flex flex-wrap justify-center gap-2 pt-2">
              <Button variant="outline" size="md" className="min-h-[44px]" onClick={() => openMode('sentence')}>
                Try Again
              </Button>
              <Button variant="primary" size="md" className="min-h-[44px]" onClick={() => setMode('hub')}>
                Back to Practice Hub
              </Button>
            </div>
          </div>
        ) : currentSentence ? (
          <div className="space-y-4">
            <SentenceBuilderExercise
              key={currentSentence.id}
              meaning={currentSentence.meaning}
              correctSentence={currentSentence.correctSentence}
              language={targetLanguage}
              scrambledWords={currentSentence.scrambledWords}
              onAnswer={correct => {
                setSentenceAnswered(true);
                if (correct) setSentenceScore(s => s + 1);
              }}
            />

            {sentenceAnswered && (
              <Button
                variant="primary"
                size="md"
                className="w-full min-h-[48px]"
                rightIcon={<ChevronRight className="w-4 h-4" />}
                onClick={async () => {
                  if (sentenceIdx < sentenceItems.length - 1) {
                    setSentenceIdx(i => i + 1);
                    setSentenceAnswered(false);
                  } else {
                    setSentenceDone(true);
                    await persistQuizAndSession({
                      quizType: 'sentence_building',
                      activityType: 'sentence',
                      topic: `Sentence Building (${normalizedLevel})`,
                      totalQuestions: sentenceItems.length,
                      correctCount: sentenceScore,
                    });
                  }
                }}
              >
                {sentenceIdx < sentenceItems.length - 1 ? 'Next Sentence' : 'Finish Practice'}
              </Button>
            )}
          </div>
        ) : null}
      </div>
    );
  }

  // 3. Vocabulary Quiz Mode
  if (mode === 'vocab_quiz') {
    return (
      <div className="space-y-5 max-w-2xl mx-auto">
        {renderSubHeader(
          'Vocabulary Quiz & Flashcards',
          vocabQuizData.usesSavedWords
            ? 'Using your saved vocabulary deck'
            : `Curated ${normalizedLevel} vocabulary pack`
        )}

        <div className="flex flex-wrap items-center gap-2">
          {([
            { id: 'mixed', label: 'Mixed Quiz' },
            { id: 'flashcard', label: 'Flashcards' },
            { id: 'multiple_choice', label: 'Multiple Choice' },
          ] as const).map(opt => (
            <button
              key={opt.id}
              type="button"
              onClick={() => {
                startedAtRef.current = Date.now();
                setQuizFormat(opt.id);
              }}
              className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer border ${
                quizFormat === opt.id
                  ? 'bg-[#7655F6] text-white border-[#7655F6]'
                  : 'bg-white dark:bg-[#18143F] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-[#2B2363]'
              }`}
            >
              {opt.label}
            </button>
          ))}

          {vocabQuizData.dueCount > 0 && (
            <button
              type="button"
              onClick={() => {
                startedAtRef.current = Date.now();
                setDueOnlyVocab(prev => !prev);
              }}
              className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer border ${
                dueOnlyVocab
                  ? 'bg-amber-500 text-white border-amber-500'
                  : 'bg-white dark:bg-[#18143F] text-amber-700 dark:text-amber-300 border-slate-200 dark:border-[#2B2363]'
              }`}
            >
              Due for Review Only ({vocabQuizData.dueCount})
            </button>
          )}
        </div>

        <PracticeMode
          key={`${quizFormat}_${dueOnlyVocab}_${vocabQuizData.items.map(i => i.id).join(',')}`}
          items={vocabQuizData.items}
          targetLanguageCode={targetLanguageCode}
          onComplete={async (score, results) => {
            if (userId && userId !== 'user_current') {
              if (vocabQuizData.usesSavedWords) {
                for (const r of results) {
                  const vocabItem = vocabulary.find(v => v.id === r.itemId);
                  if (vocabItem) {
                    const schedule = calculateNextReviewSchedule(
                      vocabItem.reviewCount,
                      vocabItem.intervalDays,
                      vocabItem.easeFactor,
                      r.quality
                    );
                    await updateUserVocabulary(userId, vocabItem.id, {
                      reviewCount: schedule.newReviewCount,
                      correctCount: (vocabItem.correctCount || 0) + (r.quality >= 1 ? 1 : 0),
                      incorrectCount: (vocabItem.incorrectCount || 0) + (r.quality === 0 ? 1 : 0),
                      intervalDays: schedule.newIntervalDays,
                      easeFactor: schedule.newEaseFactor,
                      status: schedule.newStatus,
                      nextReviewAt: schedule.nextReviewDate.toISOString(),
                      lastReviewedAt: new Date().toISOString(),
                    }).catch(() => {});
                  }
                }
              }
              await persistQuizAndSession({
                quizType: quizFormat === 'flashcard' ? 'flashcards' : 'multiple_choice',
                activityType: 'vocab_quiz',
                topic: dueOnlyVocab
                  ? 'Due Vocabulary Revision'
                  : vocabQuizData.usesSavedWords
                  ? 'Saved Vocabulary Quiz'
                  : `${normalizedLevel} Vocabulary Quiz`,
                totalQuestions: vocabQuizData.items.length,
                correctCount: score,
              });
            }
          }}
          onExit={() => setMode('hub')}
        />
      </div>
    );
  }

  // 4. Everyday English Mode
  if (mode === 'everyday') {
    const item = everydayItems[everydayIdx];
    return (
      <div className="space-y-5 max-w-2xl mx-auto">
        {renderSubHeader('Everyday English', `${normalizedLevel} · ${everydayIdx + 1} of ${everydayItems.length}`)}

        {everydayDone ? (
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
            <h4 className="text-xl font-black text-slate-900 dark:text-white">
              Everyday English Complete
            </h4>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              You scored <strong>{everydayScore}</strong> of <strong>{everydayItems.length}</strong>.
            </p>
            <div className="flex flex-wrap justify-center gap-2 pt-2">
              <Button variant="outline" size="md" className="min-h-[44px]" onClick={() => openMode('everyday')}>
                Practice Again
              </Button>
              <Button variant="primary" size="md" className="min-h-[44px]" onClick={() => setMode('hub')}>
                Back to Practice Hub
              </Button>
            </div>
          </div>
        ) : item ? (
          <div className="space-y-4">
            <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                {item.situation}
              </span>
              <div className="flex items-start justify-between gap-2">
                <p className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  "{item.phrase}"
                </p>
                <PronunciationButton text={item.phrase} language={targetLanguage} size="sm" />
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">{item.meaning}</p>
              <div className="pt-2 border-t border-slate-100 dark:border-[#2B2363]">
                <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
                  {item.responsePrompt}
                </p>
              </div>
            </div>

            <div className="space-y-2.5">
              {item.options.map((opt, idx) => {
                const answered = everydaySelected !== null;
                const isSelected = everydaySelected === idx;
                const isRight = idx === item.correctIndex;
                let cls =
                  'bg-white dark:bg-[#18143F] border-slate-200 dark:border-[#2B2363] text-slate-800 dark:text-slate-100 hover:border-[#7958F5]';
                if (answered) {
                  if (isRight) {
                    cls = 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-500 text-emerald-900 dark:text-emerald-200';
                  } else if (isSelected) {
                    cls = 'bg-rose-50 dark:bg-rose-950/30 border-rose-500 text-rose-900 dark:text-rose-200';
                  } else {
                    cls = 'bg-slate-50 dark:bg-[#130F35] border-slate-200 dark:border-[#2B2363] text-slate-400 opacity-60';
                  }
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={answered}
                    onClick={() => {
                      setEverydaySelected(idx);
                      if (isRight) setEverydayScore(s => s + 1);
                    }}
                    className={`w-full min-h-[52px] px-4 py-3 rounded-2xl border-2 text-left text-sm font-semibold flex items-center justify-between gap-2 transition-colors cursor-pointer ${cls}`}
                  >
                    <span>{opt}</span>
                    {answered && isRight && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
                    {answered && isSelected && !isRight && <XCircle className="w-5 h-5 text-rose-600 shrink-0" />}
                  </button>
                );
              })}
            </div>

            {everydaySelected !== null && (
              <div className="p-4 rounded-2xl bg-slate-100 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-3">
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  <strong>Tip:</strong> {item.explanation}
                </p>
                <Button
                  variant="primary"
                  size="md"
                  className="w-full min-h-[44px]"
                  rightIcon={<ChevronRight className="w-4 h-4" />}
                  onClick={async () => {
                    if (everydayIdx < everydayItems.length - 1) {
                      setEverydayIdx(i => i + 1);
                      setEverydaySelected(null);
                    } else {
                      setEverydayDone(true);
                      await persistQuizAndSession({
                        quizType: 'everyday_english',
                        activityType: 'everyday',
                        topic: `Everyday English (${normalizedLevel})`,
                        totalQuestions: everydayItems.length,
                        correctCount: everydayScore,
                      });
                    }
                  }}
                >
                  {everydayIdx < everydayItems.length - 1 ? 'Next Situation' : 'Finish Practice'}
                </Button>
              </div>
            )}
          </div>
        ) : null}
      </div>
    );
  }

  // 5. Writing Practice Mode
  if (mode === 'writing') {
    return (
      <div className="space-y-5 max-w-6xl mx-auto w-full">
        {renderSubHeader('Writing Practice', `${targetLanguage} · ${normalizedLevel}`)}
        <WritingEvaluator
          userId={userId}
          targetLanguage={targetLanguage}
          nativeLanguage={nativeLanguage}
          level={normalizedLevel}
          initialPrompt={initialWritingPrompt}
          initialActivityType={initialWritingActivityType}
          onClearInitialPrompt={onClearWritingPrompt}
          onEvaluationSaved={(evalData: WritingEvaluationData) => {
            if (evalData.grammaticalErrors?.length && onWritingMistakesCaptured) {
              onWritingMistakesCaptured(evalData.grammaticalErrors);
            }
          }}
        />
      </div>
    );
  }

  // 6. Conversation Roleplay Mode
  if (mode === 'roleplay') {
    return (
      <div className="space-y-5 max-w-6xl mx-auto w-full">
        {renderSubHeader('Short Conversational Roleplay', 'Pick a real-world situation to start with Nix')}
        <div className="bg-white dark:bg-[#18143F] rounded-3xl p-4 sm:p-6 border border-slate-200 dark:border-[#2B2363]">
          <TutorScenarioSelector
            onSelect={scenario => {
              onStartRoleplayInCoach(scenario);
            }}
          />
        </div>
      </div>
    );
  }

  // 7. Guided Courses & Structured Lessons
  return (
    <div className="space-y-5 max-w-6xl mx-auto w-full">
      {renderSubHeader('Guided Lessons', `${targetLanguage} curriculum`)}
      {selectedCourse && selectedLesson ? (
        <StructuredLessonView
          course={selectedCourse}
          lesson={selectedLesson}
          nativeLanguageCode={nativeLanguageCode}
          nativeLanguage={nativeLanguage}
          targetLanguageCode={targetLanguageCode}
          onCompleteLesson={async score => {
            if (userId && userId !== 'user_current') {
              await saveLessonProgress(userId, {
                courseId: selectedCourse.id,
                lessonId: selectedLesson.id,
                status: 'completed',
                targetLanguageCode,
                nativeLanguageCode,
                score,
              });
              const totalQ = selectedLesson.quizQuestions?.length || selectedLesson.items?.length || 1;
              await recordTestAttempt(userId, {
                lessonId: selectedLesson.id,
                courseId: selectedCourse.id,
                score,
                totalQuestions: totalQ,
                correctCount: Math.round((score / 100) * totalQ),
              });
              await recordLearningSession(userId, {
                language: targetLanguage,
                level: normalizedLevel,
                topic: getLocalizedText(selectedLesson.title, undefined, nativeLanguageCode),
                activityType: 'lesson',
                durationSeconds: getElapsedSeconds(),
                messageCount: totalQ,
                summary: `Completed lesson with ${score}% score.`,
              }).catch(() => {});
              onCourseProgressUpdated(selectedCourse.id, selectedLesson.id, score);
            }
          }}
          onExitLesson={() => setSelectedLesson(null)}
          onNextLesson={() => {
            const list = selectedCourse.lessons || [];
            const idx = list.findIndex(l => l.id === selectedLesson.id);
            if (idx >= 0 && idx < list.length - 1) {
              setSelectedLesson(list[idx + 1]);
            } else {
              setSelectedLesson(null);
            }
          }}
          onSaveToNotebook={async (word, meaning, example) => {
            if (userId && userId !== 'user_current') {
              await saveUserVocabulary(userId, {
                wordOrPhrase: word,
                meaning,
                targetLanguageCode,
                nativeLanguageCode,
                exampleSentence: example || '',
                source: 'manual',
              });
              onPracticeToast(`Saved "${word}" to Vocabulary!`);
            }
          }}
        />
      ) : selectedCourse ? (
        <CourseOverview
          course={selectedCourse}
          nativeLanguageCode={nativeLanguageCode}
          nativeLanguage={nativeLanguage}
          courseProgress={courseProgress}
          onSelectLesson={lesson => {
            startedAtRef.current = Date.now();
            setSelectedLesson(lesson);
          }}
          onBackToCatalog={() => setSelectedCourse(null)}
        />
      ) : courses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {courses.map(course => {
            const courseLessons = course.lessons || [];
            const completedCount = courseLessons.filter(
              l => courseProgress[`${course.id}_${l.id}`]?.status === 'completed'
            ).length;
            const percent =
              courseLessons.length > 0 ? Math.round((completedCount / courseLessons.length) * 100) : 0;
            const title = getLocalizedText(course.title, course.titleByNative, nativeLanguageCode);
            const desc = getLocalizedText(course.description, course.descriptionByNative, nativeLanguageCode);

            return (
              <div
                key={course.id}
                onClick={() => setSelectedCourse(course)}
                className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] hover:border-[#7958F5]/60 cursor-pointer space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xl">{course.flag || '📘'}</span>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-lg bg-[#7958F5]/10 text-[#7958F5]">
                      {course.level}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">{title}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">{desc}</p>
                </div>
                <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-[#2B2363]">
                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span>{courseLessons.length} lessons</span>
                    <span className="font-bold text-[#7958F5]">
                      {completedCount}/{courseLessons.length} ({percent}%)
                    </span>
                  </div>
                  <Button
                    variant="primary"
                    size="sm"
                    className="w-full min-h-[44px]"
                    onClick={e => {
                      e.stopPropagation();
                      setSelectedCourse(course);
                    }}
                  >
                    {completedCount > 0 ? 'Continue Lesson' : 'Start Lesson'}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="p-8 rounded-3xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-center space-y-3">
          <RotateCw className="w-8 h-8 text-slate-400 mx-auto" />
          <p className="text-sm font-bold text-slate-900 dark:text-white">
            No structured lessons available for {targetLanguage} yet.
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Use Grammar Practice, Sentence Building, Everyday English, or AI Coach for full tailored practice.
          </p>
        </div>
      )}
    </div>
  );
};
