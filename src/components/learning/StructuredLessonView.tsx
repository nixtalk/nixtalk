import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  BookOpen,
  Volume2,
  Award,
  Sparkles,
  RotateCcw,
  Check,
  X,
  Target,
  ArrowRight,
  BookmarkPlus,
  HelpCircle,
} from 'lucide-react';
import { Lesson, Course, getLocalizedText } from '../../lib/courseCatalogData';
import { Button } from '../common/Button';
import { PronunciationButton } from '../common/PronunciationButton';
import { PracticeMode } from './PracticeMode';

interface StructuredLessonViewProps {
  course: Course;
  lesson: Lesson;
  nativeLanguageCode: string;
  nativeLanguage: string;
  targetLanguageCode: string;
  onCompleteLesson: (score: number) => Promise<void>;
  onExitLesson: () => void;
  onNextLesson?: () => void;
  onSaveToNotebook?: (word: string, meaning: string, example?: string) => Promise<void>;
}

type LessonStage = 'overview' | 'grammar' | 'vocabulary' | 'practice' | 'quiz' | 'summary';

export const StructuredLessonView: React.FC<StructuredLessonViewProps> = ({
  course,
  lesson,
  nativeLanguageCode,
  nativeLanguage,
  targetLanguageCode,
  onCompleteLesson,
  onExitLesson,
  onNextLesson,
  onSaveToNotebook,
}) => {
  const [activeStage, setActiveStage] = useState<LessonStage>('overview');
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [selectedQuizAnswers, setSelectedQuizAnswers] = useState<Record<string, string>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [savedWords, setSavedWords] = useState<Record<string, boolean>>({});
  const [savingWord, setSavingWord] = useState<string | null>(null);

  const lessonTitle = getLocalizedText(lesson.title, lesson.titleByNative, nativeLanguageCode);
  const lessonDesc = getLocalizedText(lesson.description, lesson.descriptionByNative, nativeLanguageCode);
  const nativeExpl = getLocalizedText(lesson.nativeExplanation, lesson.nativeExplanationByNative, nativeLanguageCode);
  const summaryText = getLocalizedText(lesson.summary, lesson.summaryByNative, nativeLanguageCode);

  const stages: { id: LessonStage; label: string; number: number }[] = [
    { id: 'overview', label: '1. Objectives & Overview', number: 1 },
    { id: 'grammar', label: '2. Grammar & Rules', number: 2 },
    { id: 'vocabulary', label: '3. Vocabulary & Audio', number: 3 },
    { id: 'practice', label: '4. Interactive Practice', number: 4 },
    { id: 'quiz', label: '5. Mastery Quiz', number: 5 },
    { id: 'summary', label: '6. Summary & Next', number: 6 },
  ];

  const currentStageIndex = stages.findIndex(s => s.id === activeStage);

  const handleNextStage = () => {
    if (currentStageIndex < stages.length - 1) {
      setActiveStage(stages[currentStageIndex + 1].id);
    }
  };

  const handlePrevStage = () => {
    if (currentStageIndex > 0) {
      setActiveStage(stages[currentStageIndex - 1].id);
    }
  };

  const handleSaveWord = async (word: string, meaning: string, example?: string) => {
    if (!onSaveToNotebook) return;
    setSavingWord(word);
    try {
      await onSaveToNotebook(word, meaning, example);
      setSavedWords(prev => ({ ...prev, [word]: true }));
    } finally {
      setSavingWord(null);
    }
  };

  const handleSelectQuizOption = (qId: string, option: string) => {
    if (quizSubmitted) return;
    setSelectedQuizAnswers(prev => ({ ...prev, [qId]: option }));
  };

  const handleSubmitQuiz = async () => {
    const questions = lesson.quizQuestions || [];
    let correct = 0;
    questions.forEach(q => {
      if (selectedQuizAnswers[q.id] === q.correctAnswer) {
        correct++;
      }
    });

    const percent = questions.length > 0 ? Math.round((correct / questions.length) * 100) : 100;
    setQuizScore(percent);
    setQuizSubmitted(true);

    // Record completion in Firestore
    await onCompleteLesson(percent);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto w-full animate-in fade-in duration-300 pb-16">
      {/* Top Header & Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-[#2B2363]">
        <div className="flex items-center gap-3">
          <button
            onClick={onExitLesson}
            className="p-2 rounded-xl text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#130F35] transition-colors cursor-pointer"
            aria-label="Back to course"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span>{course.title}</span>
              <span aria-hidden="true">·</span>
              <span>Lesson {lesson.lessonNumber}</span>
              <span aria-hidden="true">·</span>
              <span>Explanation: {nativeLanguage}</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
              {lessonTitle}
            </h2>
          </div>
        </div>

        <Button variant="ghost" size="sm" onClick={onExitLesson}>
          Exit Lesson
        </Button>
      </div>

      {/* 12-Stage Visual Stepper */}
      <div className="p-3 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] shadow-xs">
        <div className="flex items-center justify-between gap-1 overflow-x-auto pb-1 sm:pb-0">
          {stages.map((st, idx) => {
            const isActive = st.id === activeStage;
            const isPassed = idx < currentStageIndex;

            return (
              <button
                key={st.id}
                onClick={() => setActiveStage(st.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-[#7958F5] text-white shadow-xs'
                    : isPassed
                    ? 'text-emerald-600 dark:text-emerald-400 hover:bg-slate-100 dark:hover:bg-[#130F35]'
                    : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#130F35]'
                }`}
              >
                {isPassed ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <span className="w-4 h-4 rounded-full bg-slate-200 dark:bg-[#2B2363] text-slate-600 dark:text-slate-300 text-[10px] flex items-center justify-center font-bold">
                    {st.number}
                  </span>
                )}
                <span>{st.label.split('. ')[1]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ========================================================= */}
      {/* STAGE 1: LESSON OBJECTIVES & NATIVE EXPLANATION          */}
      {/* ========================================================= */}
      {activeStage === 'overview' && (
        <div className="space-y-6">
          {/* Objectives Card */}
          <div className="p-6 rounded-3xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7958F5]">
              <Target className="w-4 h-4" />
              Stage 1 · Lesson Objectives
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              {lessonTitle}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {lessonDesc}
            </p>

            <div className="space-y-2 pt-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Key Learning Outcomes:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(lesson.objectives || []).map((obj, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-200 p-2.5 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-100 dark:border-[#2B2363]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{obj}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Native Explanation Card */}
          <div className="p-6 rounded-3xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                <Lightbulb className="w-4 h-4 text-amber-500" />
                Stage 2 · Concept Explanation ({nativeLanguage})
              </div>
              <span className="text-xs text-slate-400">
                Language: {nativeLanguage}
              </span>
            </div>

            <div className={`p-4 rounded-2xl bg-amber-500/5 border border-amber-500/15 text-sm leading-relaxed text-slate-800 dark:text-slate-200 ${
              nativeLanguageCode === 'ur' ? 'font-urdu text-right text-base' : ''
            }`}>
              {nativeExpl}
            </div>
          </div>

          {/* Stage Controls */}
          <div className="flex justify-end pt-2">
            <Button
              variant="primary"
              rightIcon={<ArrowRight className="w-4 h-4" />}
              onClick={handleNextStage}
            >
              Continue to Grammar Rules
            </Button>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* STAGE 2: GRAMMAR RULES & COMMON MISTAKES                 */}
      {/* ========================================================= */}
      {activeStage === 'grammar' && (
        <div className="space-y-6">
          {/* Grammar Rules Section */}
          <div className="p-6 rounded-3xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] shadow-xs space-y-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7958F5]">
              <BookOpen className="w-4 h-4" />
              Stage 3 · Core Grammar Rules & Structures
            </div>

            <div className="space-y-4">
              {(lesson.grammarRules || []).map((rule, idx) => {
                const ruleExpl = getLocalizedText(rule.explanation, rule.explanationByNative, nativeLanguageCode);
                return (
                  <div key={idx} className="p-4 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-3">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      {rule.rule}
                    </h4>
                    <p className={`text-xs text-slate-600 dark:text-slate-300 leading-relaxed ${
                      nativeLanguageCode === 'ur' ? 'font-urdu text-right text-sm' : ''
                    }`}>
                      {ruleExpl}
                    </p>

                    {rule.examples && rule.examples.length > 0 && (
                      <div className="space-y-2 pt-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          Examples & Translations:
                        </span>
                        <div className="space-y-1.5">
                          {rule.examples.map((ex, eIdx) => {
                            const exTrans = getLocalizedText(ex.translation, ex.translationByNative, nativeLanguageCode);
                            return (
                              <div key={eIdx} className="p-2.5 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200/60 dark:border-[#2B2363] flex items-center justify-between gap-3">
                                <div className="space-y-0.5">
                                  <div className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                    <span>{ex.target}</span>
                                    <PronunciationButton text={ex.target} language={course.language} size="sm" />
                                  </div>
                                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                                    {exTrans}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Common Mistakes Section */}
          {(lesson.commonMistakes || []).length > 0 && (
            <div className="p-6 rounded-3xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] shadow-xs space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-500">
                <AlertCircle className="w-4 h-4" />
                Stage 4 · Common Learner Mistakes to Avoid
              </div>

              <div className="grid grid-cols-1 gap-3">
                {lesson.commonMistakes.map((cm, cIdx) => {
                  const cmExpl = getLocalizedText(cm.explanation, cm.explanationByNative, nativeLanguageCode);
                  return (
                    <div key={cIdx} className="p-4 rounded-2xl bg-rose-500/5 border border-rose-500/20 space-y-2">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 text-xs">
                        <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 font-medium">
                          <X className="w-3.5 h-3.5 shrink-0" />
                          <span className="line-through">{cm.wrong}</span>
                        </div>
                        <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold">
                          <Check className="w-3.5 h-3.5 shrink-0" />
                          <span>{cm.right}</span>
                        </div>
                      </div>
                      <p className={`text-xs text-slate-600 dark:text-slate-400 ${
                        nativeLanguageCode === 'ur' ? 'font-urdu text-right text-xs' : ''
                      }`}>
                        {cmExpl}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Stage Controls */}
          <div className="flex items-center justify-between pt-2">
            <Button variant="ghost" onClick={handlePrevStage}>
              Back to Overview
            </Button>
            <Button variant="primary" rightIcon={<ArrowRight className="w-4 h-4" />} onClick={handleNextStage}>
              Continue to Vocabulary
            </Button>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* STAGE 3: VOCABULARY & AUDIO PRONUNCIATION                 */}
      {/* ========================================================= */}
      {activeStage === 'vocabulary' && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7958F5]">
                <Volume2 className="w-4 h-4" />
                Stage 5 · Essential Vocabulary & Audio
              </div>
              <span className="text-xs text-slate-400">
                Click audio speaker to hear native pronunciation
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(lesson.vocabulary || []).map((vItem, vIdx) => {
                const meaning = getLocalizedText(vItem.meaning, vItem.meaningByNative, nativeLanguageCode);
                const exTrans = getLocalizedText(vItem.exampleTranslation, vItem.exampleTranslationByNative, nativeLanguageCode);
                const isSaved = Boolean(savedWords[vItem.word]);

                return (
                  <div
                    key={vIdx}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] flex flex-col justify-between space-y-3"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="text-base font-bold text-slate-900 dark:text-white">
                              {vItem.word}
                            </h4>
                            <PronunciationButton text={vItem.word} language={course.language} size="sm" />
                          </div>
                          <span className="text-[11px] text-slate-400 font-mono">
                            {vItem.phonetic} · {vItem.partOfSpeech}
                          </span>
                        </div>

                        {onSaveToNotebook && (
                          <button
                            onClick={() => handleSaveWord(vItem.word, meaning, vItem.example)}
                            disabled={isSaved || savingWord === vItem.word}
                            className={`p-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                              isSaved
                                ? 'text-emerald-500 bg-emerald-500/10'
                                : 'text-slate-400 hover:text-[#7958F5] hover:bg-slate-200/60 dark:hover:bg-[#2B2363]'
                            }`}
                            title="Save to private vocabulary notebook"
                          >
                            <BookmarkPlus className="w-4 h-4" />
                          </button>
                        )}
                      </div>

                      <p className={`text-xs font-semibold text-slate-700 dark:text-slate-200 mt-2 ${
                        nativeLanguageCode === 'ur' ? 'font-urdu text-sm' : ''
                      }`}>
                        {meaning}
                      </p>
                    </div>

                    {vItem.example && (
                      <div className="pt-2 border-t border-slate-200/60 dark:border-[#2B2363] text-xs space-y-0.5">
                        <div className="flex items-center gap-1.5 font-medium text-slate-900 dark:text-slate-100">
                          <span>{vItem.example}</span>
                          <PronunciationButton text={vItem.example} language={course.language} size="sm" />
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          {exTrans}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Stage Controls */}
          <div className="flex items-center justify-between pt-2">
            <Button variant="ghost" onClick={handlePrevStage}>
              Back to Grammar
            </Button>
            <Button variant="primary" rightIcon={<ArrowRight className="w-4 h-4" />} onClick={handleNextStage}>
              Continue to Exercises
            </Button>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* STAGE 4: INTERACTIVE PRACTICE EXERCISES                   */}
      {/* ========================================================= */}
      {activeStage === 'practice' && (
        <div className="space-y-6">
          <div className="p-4 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] shadow-xs">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7958F5] mb-2">
              <Sparkles className="w-4 h-4" />
              Stage 6 · Guided & Independent Practice
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Interactive flashcards, multiple choice, sentence builders, and translation drills.
            </p>
          </div>

          <PracticeMode
            items={lesson.items as any || []}
            targetLanguageCode={targetLanguageCode}
            onComplete={() => {
              setActiveStage('quiz');
            }}
            onExit={handlePrevStage}
          />

          <div className="flex justify-between items-center pt-2">
            <Button variant="ghost" onClick={handlePrevStage}>
              Back to Vocabulary
            </Button>
            <Button variant="primary" rightIcon={<ArrowRight className="w-4 h-4" />} onClick={handleNextStage}>
              Skip to Mastery Quiz
            </Button>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* STAGE 5: LESSON QUIZ ASSESSMENT                          */}
      {/* ========================================================= */}
      {activeStage === 'quiz' && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] shadow-xs space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7958F5]">
                <Award className="w-4 h-4" />
                Stage 7 · Lesson Mastery Quiz
              </div>
              {quizSubmitted && quizScore !== null && (
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                  quizScore >= 70 ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-rose-500/10 text-rose-600'
                }`}>
                  Score: {quizScore}%
                </span>
              )}
            </div>

            <div className="space-y-6">
              {(lesson.quizQuestions || []).map((q, qIdx) => {
                const questionText = getLocalizedText(q.question, q.questionByNative, nativeLanguageCode);
                const selectedOpt = selectedQuizAnswers[q.id];
                const isCorrect = selectedOpt === q.correctAnswer;
                const qExpl = getLocalizedText(q.explanation || '', q.explanationByNative, nativeLanguageCode);

                return (
                  <div key={q.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] space-y-3">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      {qIdx + 1}. {questionText}
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, oIdx) => {
                        const isChosen = selectedOpt === opt;
                        let btnStyle = 'bg-white dark:bg-[#18143F] border-slate-200 dark:border-[#2B2363] text-slate-800 dark:text-slate-200 hover:border-[#7958F5]';

                        if (quizSubmitted) {
                          if (opt === q.correctAnswer) {
                            btnStyle = 'bg-emerald-500/10 border-emerald-500 text-emerald-700 dark:text-emerald-300 font-bold';
                          } else if (isChosen) {
                            btnStyle = 'bg-rose-500/10 border-rose-500 text-rose-700 dark:text-rose-300';
                          }
                        } else if (isChosen) {
                          btnStyle = 'bg-[#7958F5]/10 border-[#7958F5] text-[#7958F5] font-bold';
                        }

                        return (
                          <button
                            key={oIdx}
                            disabled={quizSubmitted}
                            onClick={() => handleSelectQuizOption(q.id, opt)}
                            className={`p-3 rounded-xl border text-xs text-left transition-all cursor-pointer flex items-center justify-between ${btnStyle}`}
                          >
                            <span>{opt}</span>
                            {quizSubmitted && opt === q.correctAnswer && (
                              <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {quizSubmitted && (
                      <div className="pt-2 border-t border-slate-200/60 dark:border-[#2B2363] text-xs text-slate-600 dark:text-slate-300 flex items-start gap-2">
                        <HelpCircle className="w-3.5 h-3.5 text-[#7958F5] shrink-0 mt-0.5" />
                        <span>{qExpl}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="pt-2 flex justify-end">
              {!quizSubmitted ? (
                <Button
                  variant="primary"
                  onClick={handleSubmitQuiz}
                  disabled={Object.keys(selectedQuizAnswers).length === 0}
                >
                  Submit Quiz Answers
                </Button>
              ) : (
                <Button
                  variant="primary"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                  onClick={() => setActiveStage('summary')}
                >
                  View Summary & Complete
                </Button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* STAGE 6: SUMMARY & NEXT LESSON UNLOCK                     */}
      {/* ========================================================= */}
      {activeStage === 'summary' && (
        <div className="space-y-6">
          <div className="p-8 rounded-3xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-center space-y-4 shadow-sm">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto">
              <Award className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <h3 className="text-2xl font-black text-slate-900 dark:text-white">
                Lesson Completed! 🎉
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                You successfully mastered "{lessonTitle}"
              </p>
            </div>

            <div className="max-w-md mx-auto p-4 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] text-left space-y-2 text-xs">
              <span className="font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                Key Takeaways:
              </span>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                {summaryText}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
              <Button variant="outline" onClick={onExitLesson}>
                Back to Course Overview
              </Button>
              {onNextLesson && (
                <Button
                  variant="primary"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                  onClick={onNextLesson}
                >
                  Continue to Next Lesson
                </Button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
