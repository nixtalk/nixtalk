import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, RefreshCw, CheckCircle2, AlertCircle, Award, Lightbulb, TrendingUp, Loader2, PenLine } from 'lucide-react';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import {
  evaluateWriting,
  recordLearningSession,
  saveWritingEvaluation,
  WritingEvaluationData,
} from '../../lib/learningService';
import { auth } from '../../lib/firebase';

export type WritingActivityType =
  | 'sentence'
  | 'paragraph'
  | 'journal'
  | 'descriptive'
  | 'email'
  | 'essay'
  | 'grammar_correction';

const WRITING_ACTIVITY_MODES: Array<{
  id: WritingActivityType;
  label: string;
  hint: string;
}> = [
  { id: 'paragraph', label: 'Paragraph Writing', hint: 'Write 4–6 clear connected sentences.' },
  { id: 'sentence', label: 'Sentence Writing', hint: 'Practice 2–3 accurate target sentences.' },
  { id: 'journal', label: 'Daily Journal', hint: 'Reflect on your day, routines, or goals.' },
  { id: 'descriptive', label: 'Descriptive Writing', hint: 'Describe a place, event, or experience.' },
  { id: 'email', label: 'Email Writing', hint: 'Write a polite work or everyday email.' },
  { id: 'essay', label: 'Short Essay', hint: 'State an opinion with 2 supporting reasons.' },
  { id: 'grammar_correction', label: 'Grammar Rewrite', hint: 'Fix or rewrite a tricky grammar structure.' },
];

function getStarterPromptForMode(activityType: WritingActivityType, level: string): {
  title: string;
  starter: string;
} {
  const lower = (level || '').toLowerCase();
  const tier = lower.includes('advanced') || lower.includes('c1') || lower.includes('c2')
    ? 'Advanced'
    : lower.includes('intermediate') || lower.includes('b1') || lower.includes('b2')
    ? 'Intermediate'
    : 'Beginner';

  const prompts: Record<WritingActivityType, Record<'Beginner' | 'Intermediate' | 'Advanced', { title: string; starter: string }>> = {
    sentence: {
      Beginner: { title: 'Daily Routine Sentences', starter: 'Every morning I wake up at..., then I...' },
      Intermediate: { title: 'Experience Since Last Year', starter: 'Since last year, I have learned how to...' },
      Advanced: { title: 'Hypothetical Outcome', starter: 'Had I known earlier about the change, I would have...' },
    },
    paragraph: {
      Beginner: { title: 'A Memorable Weekend', starter: 'Last weekend I visited... The weather was... We enjoyed...' },
      Intermediate: { title: 'A Helpful Skill I Learned', starter: 'One practical skill I recently developed is... At first it seemed difficult, however...' },
      Advanced: { title: 'Balancing Speed and Accuracy', starter: 'In modern communication, clarity often outweighs speed because...' },
    },
    journal: {
      Beginner: { title: 'Today in My Life', starter: 'Today I felt... In the afternoon I worked on...' },
      Intermediate: { title: 'Progress Check-In', starter: 'This week has taught me that consistent practice...' },
      Advanced: { title: 'Personal Reflection on Growth', starter: 'Looking back over the past few months, the most noticeable shift in my routine has been...' },
    },
    descriptive: {
      Beginner: { title: 'My Favorite Place', starter: 'My favorite place in my city is... It looks... People go there to...' },
      Intermediate: { title: 'A Busy Public Space', starter: 'When you step inside the market on Saturday morning, the first thing you notice is...' },
      Advanced: { title: 'Atmosphere & Detail', starter: 'Beneath the quiet hum of the evening rain, the street took on an unexpected calm...' },
    },
    email: {
      Beginner: { title: 'Short Friendly Email', starter: 'Hi Sam,\nThank you for your message. Could we meet on Tuesday at...' },
      Intermediate: { title: 'Rescheduling a Meeting', starter: 'Dear Alex,\nI am writing to ask if we could move Thursday’s call to...' },
      Advanced: { title: 'Stakeholder Proposal Follow-Up', starter: 'Dear Team,\nFollowing our earlier discussion regarding the Q3 timeline, I would like to propose...' },
    },
    essay: {
      Beginner: { title: 'Learning at Home vs. Class', starter: 'I prefer learning at home because... First,... Second,...' },
      Intermediate: { title: 'Remote Work Advantages', starter: 'While office collaboration builds quick rapport, flexible schedules allow people to...' },
      Advanced: { title: 'Lifelong Adaptability', starter: 'As industries evolve faster than formal curricula, continuous self-directed study has become indispensable...' },
    },
    grammar_correction: {
      Beginner: { title: 'Fix & Expand: Past Actions', starter: 'Yesterday I went to the store and bought...' },
      Intermediate: { title: 'Fix & Expand: Present Perfect vs Past', starter: 'I have lived here for three years, and last month I moved to...' },
      Advanced: { title: 'Fix & Expand: Inversion & Modals', starter: 'Not only did the team resolve the issue, but they also prevented future delays by...' },
    },
  };

  return prompts[activityType][tier];
}

interface WritingEvaluatorProps {
  userId: string;
  targetLanguage: string;
  nativeLanguage: string;
  level: string;
  initialPrompt?: string;
  initialActivityType?: WritingActivityType;
  onClearInitialPrompt?: () => void;
  onEvaluationSaved?: (data: WritingEvaluationData) => void;
}

export const WritingEvaluator: React.FC<WritingEvaluatorProps> = ({
  userId,
  targetLanguage,
  nativeLanguage,
  level,
  initialPrompt,
  initialActivityType = 'paragraph',
  onClearInitialPrompt,
  onEvaluationSaved,
}) => {
  const [activityType, setActivityType] = useState<WritingActivityType>(initialActivityType);
  const [activePromptTitle, setActivePromptTitle] = useState<string>(initialPrompt || '');
  const [text, setText] = useState('');
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evaluation, setEvaluation] = useState<WritingEvaluationData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const sessionStartRef = useRef<number | null>(null);

  useEffect(() => {
    if (initialPrompt && initialPrompt.trim()) {
      setActivePromptTitle(initialPrompt.trim());
    }
  }, [initialPrompt]);

  useEffect(() => {
    setActivityType(initialActivityType);
  }, [initialActivityType]);

  const activeModeMeta =
    WRITING_ACTIVITY_MODES.find(m => m.id === activityType) || WRITING_ACTIVITY_MODES[0];
  const suggestedPrompt = getStarterPromptForMode(activityType, level);

  const handleTextChange = (val: string) => {
    if (!sessionStartRef.current && val.trim().length > 0) {
      sessionStartRef.current = Date.now();
    }
    setText(val);
  };

  const handleEvaluate = async () => {
    if (!text.trim() || isEvaluating) return;

    setIsEvaluating(true);
    setError(null);

    let idToken: string | undefined;
    try {
      idToken = await auth.currentUser?.getIdToken();
    } catch (tokenErr) {
      console.warn('[WritingEvaluator]: Could not fetch ID token:', tokenErr);
    }

    try {
      const cleanText = text.trim();
      const promptForEval = activePromptTitle || suggestedPrompt.title;
      const durationSeconds = sessionStartRef.current
        ? Math.max(10, Math.min(3600, Math.round((Date.now() - sessionStartRef.current) / 1000)))
        : 30;
      const res = await evaluateWriting(
        {
          text: cleanText,
          targetLanguage,
          nativeLanguage,
          level,
          activityType,
          promptTitle: promptForEval,
          durationSeconds,
        },
        idToken
      );

      if (res && res.data && typeof res.data.score === 'number') {
        const evalData = res.data;
        setEvaluation(evalData);

        if (userId && userId !== 'user_current') {
          if (!res.persisted) {
            saveWritingEvaluation(userId, {
              ...evalData,
              originalText: cleanText,
              targetLanguage,
              nativeLanguage,
              level,
              activityType,
              promptTitle: promptForEval,
              durationSeconds,
            }).catch(() => {});
          }

          recordLearningSession(userId, {
            language: targetLanguage,
            level,
            topic: `Writing: ${activeModeMeta.label}`,
            activityType: 'writing',
            durationSeconds,
            messageCount: 1,
            summary: `${activeModeMeta.label} practice (${evalData.score}/100) in ${targetLanguage}.`,
          }).catch(() => {});
        }
        onEvaluationSaved?.(evalData);
      } else {
        throw new Error(res.error || 'Received an incomplete evaluation from AI server.');
      }
    } catch (err: any) {
      console.error('[WritingEvaluator Error]:', err);
      setError(err?.message || 'Failed to connect to writing evaluator. Please try again.');
    } finally {
      setIsEvaluating(false);
    }
  };

  const handleReset = () => {
    setText('');
    setEvaluation(null);
    setError(null);
    setActivePromptTitle('');
    sessionStartRef.current = null;
    onClearInitialPrompt?.();
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Input Area */}
      {!evaluation ? (
        <div className="bg-white dark:bg-[#130F35] rounded-3xl border border-slate-100 dark:border-[#2B2363] shadow-xl shadow-slate-200/50 dark:shadow-none overflow-hidden">
          <div className="p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[#7958F5]/10 text-[#7958F5]">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white">AI Writing Evaluator</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {activeModeMeta.hint}
                  </p>
                </div>
              </div>
              <Badge variant="neutral">{targetLanguage} · {level}</Badge>
            </div>

            {/* Activity Mode Selector */}
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Writing activity type">
              {WRITING_ACTIVITY_MODES.map(m => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActivityType(m.id)}
                  className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                    activityType === m.id
                      ? 'bg-[#7958F5] text-white border-[#7958F5]'
                      : 'bg-slate-50 dark:bg-[#1C1847] border-slate-200 dark:border-[#2B2363] text-slate-700 dark:text-slate-200 hover:border-[#7958F5]/60'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            {/* Active Lesson Prompt OR Suggested Prompt */}
            {activePromptTitle ? (
              <div className="p-3.5 rounded-2xl bg-[#7958F5]/8 dark:bg-[#7958F5]/15 border border-[#7958F5]/25 flex items-start justify-between gap-3">
                <div className="space-y-0.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#7958F5] dark:text-[#b8a5ff]">
                    Active Lesson Prompt
                  </span>
                  <p className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100">
                    {activePromptTitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActivePromptTitle('');
                    onClearInitialPrompt?.();
                  }}
                  className="text-xs font-semibold text-slate-500 hover:text-slate-800 dark:text-slate-300 dark:hover:text-white cursor-pointer shrink-0"
                >
                  Clear
                </button>
              </div>
            ) : (
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#1C1847] border border-slate-200/80 dark:border-[#2B2363] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div className="space-y-0.5 min-w-0">
                  <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                    Idea ({level}): {suggestedPrompt.title}
                  </span>
                  <p className="text-xs text-slate-700 dark:text-slate-200 italic truncate">
                    "{suggestedPrompt.starter}"
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (!text.trim()) {
                      handleTextChange(suggestedPrompt.starter + ' ');
                    }
                    setActivePromptTitle(suggestedPrompt.title);
                  }}
                  className="min-h-[38px] px-3 py-1.5 rounded-xl bg-white dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-xs font-semibold text-[#7958F5] dark:text-[#b8a5ff] hover:border-[#7958F5] inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                >
                  <PenLine className="w-3.5 h-3.5" />
                  <span>{text.trim() ? 'Use Topic Title' : 'Insert Starter'}</span>
                </button>
              </div>
            )}

            <textarea
              value={text}
              onChange={(e) => handleTextChange(e.target.value)}
              disabled={isEvaluating}
              placeholder={`Write in ${targetLanguage} (${activeModeMeta.label.toLowerCase()})...`}
              className="w-full h-48 p-4 text-sm rounded-2xl bg-slate-50 dark:bg-[#1C1847] border-2 border-transparent focus:border-[#7958F5] focus:bg-white dark:focus:bg-[#1C1847] outline-none transition-all resize-none text-slate-800 dark:text-slate-100 disabled:opacity-60"
            />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                AI practice feedback — scores are for study improvement and do not represent official IELTS, PTE, or CEFR certification.
              </p>
              <Button
                onClick={handleEvaluate}
                disabled={!text.trim() || isEvaluating}
                isLoading={isEvaluating}
                leftIcon={isEvaluating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                className="rounded-xl px-6 shadow-lg shadow-[#7958F5]/20 min-w-[200px] min-h-[44px] shrink-0"
              >
                {isEvaluating ? 'Evaluating writing...' : 'Evaluate Writing'}
              </Button>
            </div>
          </div>
        </div>
      ) : (
        /* Evaluation Results */
        <div className="space-y-6">
          {/* Summary Card */}
          <div className="bg-gradient-to-br from-[#7958F5] to-[#3878F6] rounded-3xl p-6 sm:p-8 text-white shadow-xl shadow-[#7958F5]/30">
            <div className="flex flex-col md:flex-row gap-6 sm:gap-8 items-center">
              <div className="flex-shrink-0 text-center space-y-2">
                <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border-4 border-white/30">
                  <span className="text-4xl font-black tabular-nums">{evaluation.score}</span>
                </div>
                <p className="text-xs font-bold uppercase tracking-widest opacity-80">Practice Score</p>
              </div>

              <div className="flex-1 space-y-3">
                <div className="flex items-center gap-2">
                  <Award className="w-6 h-6" />
                  <h3 className="text-xl sm:text-2xl font-black tracking-tight">
                    Writing Assessment Complete
                  </h3>
                </div>
                <p className="text-white/95 leading-relaxed font-medium text-sm sm:text-base">
                  {evaluation.feedback}
                </p>
                <div className="text-xs text-white/85 pt-1">
                  {activeModeMeta.label} · {targetLanguage} · {level}
                </div>
                <p className="text-[11px] text-white/75">
                  Practice feedback only — not an official IELTS, PTE, or CEFR test score.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Correction & Improvement */}
            <div className="bg-white dark:bg-[#130F35] rounded-3xl border border-slate-100 dark:border-[#2B2363] p-6 space-y-6 shadow-sm">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-emerald-500">
                  <CheckCircle2 className="w-5 h-5" />
                  <h4 className="font-bold">Corrected Version</h4>
                </div>
                <div className="p-4 rounded-2xl bg-emerald-50/50 dark:bg-emerald-500/5 border border-emerald-100 dark:border-emerald-500/10 text-slate-800 dark:text-slate-200 text-sm leading-relaxed">
                  {evaluation.correctedText}
                </div>
              </div>

              {evaluation.vocabularySuggestions.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-[#7958F5]">
                    <Lightbulb className="w-5 h-5" />
                    <h4 className="font-bold">Vocabulary Enhancements</h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {evaluation.vocabularySuggestions.map((vocab, i) => (
                      <span key={i} className="px-3 py-1.5 rounded-xl bg-[#7958F5]/5 dark:bg-[#7958F5]/10 text-[#7958F5] dark:text-[#b8a5ff] text-xs font-bold border border-[#7958F5]/15">
                        {vocab}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Critical Errors */}
            <div className="bg-white dark:bg-[#130F35] rounded-3xl border border-slate-100 dark:border-[#2B2363] p-6 space-y-4 shadow-sm">
              <div className="flex items-center gap-2 text-amber-500">
                <AlertCircle className="w-5 h-5" />
                <h4 className="font-bold">Grammar, Clarity & Spelling Notes</h4>
              </div>

              {evaluation.grammaticalErrors.length > 0 ? (
                <div className="space-y-3">
                  {evaluation.grammaticalErrors.map((errText, i) => (
                    <div key={i} className="flex gap-3 p-3 rounded-xl bg-slate-50 dark:bg-[#1C1847] border border-slate-100 dark:border-[#2B2363]">
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 shrink-0" />
                      <p className="text-xs text-slate-700 dark:text-slate-300 leading-normal">
                        {errText}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-8 text-center space-y-3 opacity-80">
                  <div className="p-4 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-500">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <p className="text-xs font-bold text-slate-600 dark:text-slate-300">
                    No major grammar or spelling errors found!
                  </p>
                </div>
              )}

              <div className="pt-4 border-t border-slate-100 dark:border-[#2B2363] flex justify-end">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleReset}
                  leftIcon={<RefreshCw className="w-4 h-4" />}
                  className="rounded-xl border-slate-200 dark:border-[#2B2363] min-h-[44px]"
                >
                  Start New Session
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {error && (
        <div className="p-4 rounded-2xl bg-red-50 dark:bg-red-500/10 border border-red-100 dark:border-red-500/20 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
          <div className="space-y-1">
            <p className="text-sm font-bold text-red-800 dark:text-red-400">Evaluation Error</p>
            <p className="text-xs text-red-600 dark:text-red-400">{error}</p>
            <Button variant="ghost" size="sm" onClick={handleEvaluate} className="mt-2 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/20">
              Try Again
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
