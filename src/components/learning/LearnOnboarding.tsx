import React, { useState } from 'react';
import { ArrowRight, Check, Sparkles, ChevronLeft } from 'lucide-react';
import { Button } from '../common/Button';
import { AnimatedNixRobot } from './AnimatedNixRobot';
import { LearnLevelTier } from '../../lib/companionMemory';

export interface LearnOnboardingResult {
  level: LearnLevelTier;
  goals: string[];
}

interface LearnOnboardingProps {
  initialLevel?: LearnLevelTier;
  initialGoals?: string[];
  displayName?: string;
  onComplete: (result: LearnOnboardingResult) => Promise<void> | void;
}

const LEVEL_OPTIONS: Array<{
  value: LearnLevelTier;
  title: string;
  subtitle: string;
  example: string;
}> = [
  {
    value: 'Beginner (A1-A2)',
    title: 'Beginner (A1–A2)',
    subtitle: 'Simple everyday words, short sentences, clear and patient explanations.',
    example: 'Ideal if you are building core daily expressions and confidence.',
  },
  {
    value: 'Intermediate (B1-B2)',
    title: 'Intermediate (B1–B2)',
    subtitle: 'Everyday conversations, expressing opinions, and cleaner grammar.',
    example: 'Ideal if you can hold basic chats and want natural fluency.',
  },
  {
    value: 'Advanced (C1-C2)',
    title: 'Advanced (C1–C2)',
    subtitle: 'Nuance, natural idioms, persuasive writing, and subtle feedback.',
    example: 'Ideal if you are comfortable in English and want sharp precision.',
  },
];

const GOAL_OPTIONS = [
  'Everyday Conversation',
  'Speaking Confidence',
  'Grammar',
  'Vocabulary',
  'Work and Business English',
  'Writing Skills',
];

export const LearnOnboarding: React.FC<LearnOnboardingProps> = ({
  initialLevel = 'Beginner (A1-A2)',
  initialGoals = [],
  displayName,
  onComplete,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedLevel, setSelectedLevel] = useState<LearnLevelTier>(initialLevel);
  const [selectedGoals, setSelectedGoals] = useState<string[]>(initialGoals);
  const [saving, setSaving] = useState(false);

  const toggleGoal = (goal: string) => {
    setSelectedGoals(prev =>
      prev.includes(goal) ? prev.filter(g => g !== goal) : [...prev, goal]
    );
  };

  const handleFinish = async (goalsToSave: string[]) => {
    if (saving) return;
    setSaving(true);
    try {
      await onComplete({
        level: selectedLevel,
        goals: goalsToSave,
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex-1 min-h-0 overflow-y-auto scroll-touch bg-slate-50 dark:bg-[#100D2B] px-4 py-6 sm:py-10 flex items-center justify-center">
      <div className="w-full max-w-lg rounded-3xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] shadow-lg p-5 sm:p-8 space-y-6">
        {/* Progress Dots */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5" aria-label={`Step ${step} of 4`}>
            {[1, 2, 3, 4].map(n => (
              <span
                key={n}
                className={`h-1.5 rounded-full transition-all ${
                  n === step
                    ? 'w-7 bg-[#7958F5]'
                    : n < step
                    ? 'w-3 bg-[#7958F5]/60'
                    : 'w-3 bg-slate-200 dark:bg-[#2B2363]'
                }`}
              />
            ))}
          </div>
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            Step {step} of 4
          </span>
        </div>

        {/* Step 1: Welcome */}
        {step === 1 && (
          <div className="text-center space-y-5 py-2">
            <div className="flex justify-center">
              <AnimatedNixRobot state="encouraging" size="md" personality="enthusiastic" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-white">
                Meet Your AI Learning Companion
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-md mx-auto">
                Practice English naturally with Nix{displayName ? `, ${displayName}` : ''}. Get gentle corrections, save helpful words, and track real progress at your own pace.
              </p>
            </div>
            <Button
              variant="primary"
              size="lg"
              className="w-full min-h-[48px]"
              rightIcon={<ArrowRight className="w-4 h-4" />}
              onClick={() => setStep(2)}
            >
              Get Started
            </Button>
          </div>
        )}

        {/* Step 2: Choose English Level */}
        {step === 2 && (
          <div className="space-y-4">
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                Choose Your English Level
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Pick what feels comfortable today. You can change this anytime in settings.
              </p>
            </div>

            <div className="space-y-2.5">
              {LEVEL_OPTIONS.map(opt => {
                const active = selectedLevel === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setSelectedLevel(opt.value)}
                    className={`w-full min-h-[64px] p-4 rounded-2xl border-2 text-left transition-all cursor-pointer flex items-start justify-between gap-3 ${
                      active
                        ? 'border-[#7958F5] bg-[#7958F5]/8 dark:bg-[#7958F5]/15'
                        : 'border-slate-200 dark:border-[#2B2363] bg-slate-50/70 dark:bg-[#130F35] hover:border-[#7958F5]/50'
                    }`}
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="text-sm font-bold text-slate-900 dark:text-white">
                        {opt.title}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-snug">
                        {opt.subtitle}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {opt.example}
                      </p>
                    </div>
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 border ${
                        active
                          ? 'bg-[#7958F5] border-[#7958F5] text-white'
                          : 'border-slate-300 dark:border-[#392F7A]'
                      }`}
                    >
                      {active && <Check className="w-3.5 h-3.5" />}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 pt-2">
              <Button
                variant="ghost"
                size="md"
                className="min-h-[44px]"
                leftIcon={<ChevronLeft className="w-4 h-4" />}
                onClick={() => setStep(1)}
              >
                Back
              </Button>
              <Button
                variant="primary"
                size="md"
                className="flex-1 min-h-[48px]"
                rightIcon={<ArrowRight className="w-4 h-4" />}
                onClick={() => setStep(3)}
              >
                Continue
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Optional Learning Goals */}
        {step === 3 && (
          <div className="space-y-4">
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                What Would You Like to Focus On?
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Optional — pick one or more goals, or skip for general practice.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {GOAL_OPTIONS.map(goal => {
                const selected = selectedGoals.includes(goal);
                return (
                  <button
                    key={goal}
                    type="button"
                    onClick={() => toggleGoal(goal)}
                    className={`min-h-[48px] px-3.5 py-2.5 rounded-2xl border-2 text-left text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center justify-between gap-2 ${
                      selected
                        ? 'border-[#7958F5] bg-[#7958F5]/10 text-[#5b3bd6] dark:text-[#c4b5fd]'
                        : 'border-slate-200 dark:border-[#2B2363] bg-slate-50 dark:bg-[#130F35] text-slate-700 dark:text-slate-200 hover:border-[#7958F5]/50'
                    }`}
                  >
                    <span className="truncate">{goal}</span>
                    {selected && <Check className="w-4 h-4 text-[#7958F5] shrink-0" />}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-2 pt-2">
              <Button
                variant="ghost"
                size="md"
                className="min-h-[44px]"
                leftIcon={<ChevronLeft className="w-4 h-4" />}
                onClick={() => setStep(2)}
              >
                Back
              </Button>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="md"
                  className="min-h-[44px]"
                  onClick={() => {
                    setSelectedGoals([]);
                    setStep(4);
                  }}
                >
                  Skip
                </Button>
                <Button
                  variant="primary"
                  size="md"
                  className="min-h-[44px]"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                  onClick={() => setStep(4)}
                >
                  Next
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Enter AI Coach */}
        {step === 4 && (
          <div className="text-center space-y-5 py-1">
            <div className="flex justify-center">
              <AnimatedNixRobot state="speaking" size="md" personality="enthusiastic" />
            </div>
            <div className="space-y-2">
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                Your Companion Is Ready
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-md mx-auto">
                Tailored to <strong className="text-[#7958F5] dark:text-[#b8a5ff]">{selectedLevel}</strong>
                {selectedGoals.length > 0
                  ? ` with a focus on ${selectedGoals.slice(0, 3).join(', ')}.`
                  : ' for natural everyday English.'}
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-left text-xs text-slate-700 dark:text-slate-200 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-[#7958F5] dark:text-[#a085ff]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Private to your account</span>
              </div>
              <p className="leading-relaxed text-slate-600 dark:text-slate-300">
                Your conversations, saved words, and personal memory stay strictly isolated to you and can be edited or cleared anytime.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="md"
                className="min-h-[44px]"
                leftIcon={<ChevronLeft className="w-4 h-4" />}
                onClick={() => setStep(3)}
              >
                Back
              </Button>
              <Button
                variant="primary"
                size="lg"
                isLoading={saving}
                className="flex-1 min-h-[48px]"
                rightIcon={<ArrowRight className="w-4 h-4" />}
                onClick={() => handleFinish(selectedGoals)}
              >
                Start Talking with Nix
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
