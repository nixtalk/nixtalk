import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  CheckCircle2,
  BookOpen,
  MessageSquare,
  Brain,
  PenTool,
  Mic,
  Layers,
  RefreshCw,
} from 'lucide-react';
import { Button } from '../common/Button';
import { useAuth } from '../../context/AuthContext';
import { generateDailyPlan, updateDailyPlanActivity } from '../../lib/learningService';
import type {
  PersonalLearningContext,
  PersonalLearningPlan,
  PersonalPlanActivity,
} from '../../lib/personalTeacherEngine';

export interface DailyPlanViewProps {
  userId: string;
  nativeLanguage: string;
  targetLanguage: string;
  level: string;
  personalContext?: PersonalLearningContext | null;
  savedPlan?: PersonalLearningPlan | null;
  onRefreshPlan?: () => void;
  onStartActivity: (activity: PersonalPlanActivity, index: number, planId: string) => void;
}

const PLAN_ADJUSTMENT_CHIPS = [
  'Make it a quick 10-minute plan',
  'Focus more on my grammar mistakes',
  'Include writing practice today',
  'Focus on vocabulary revision',
];

export const DailyPlanView: React.FC<DailyPlanViewProps> = ({
  userId,
  nativeLanguage,
  targetLanguage,
  level,
  personalContext,
  savedPlan,
  onRefreshPlan,
  onStartActivity,
}) => {
  const [plan, setPlan] = useState<PersonalLearningPlan | null>(savedPlan || null);
  const [loading, setLoading] = useState(!savedPlan);
  const [modifying, setModifying] = useState(false);
  const [adjustPrompt, setAdjustPrompt] = useState('');
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();

  useEffect(() => {
    if (savedPlan && !plan) {
      setPlan(savedPlan);
      setLoading(false);
    }
  }, [savedPlan]);

  const requestPlan = async (modificationInstruction?: string) => {
    if (!user) return;
    const isAdjust = Boolean(modificationInstruction && plan);
    if (isAdjust) {
      setModifying(true);
    } else {
      setLoading(true);
    }
    setError(null);
    try {
      const token = await user.getIdToken();
      const res = await generateDailyPlan(token, {
        userId,
        nativeLanguage,
        targetLanguage,
        level,
        personalContext: personalContext || null,
        modificationInstruction: modificationInstruction || undefined,
        previousPlan: isAdjust ? plan : undefined,
        planId: isAdjust ? plan?.id : undefined,
        weakAreas: personalContext?.weakGrammarTopics.map(w => w.topicTitle) || [],
        dueVocabCount: personalContext?.vocabularyStats.dueCount || 0,
      });
      if (res.data) {
        setPlan(res.data);
        setAdjustPrompt('');
        onRefreshPlan?.();
      } else {
        setError(res.error || 'Could not generate study plan right now.');
      }
    } catch (err: any) {
      setError(err?.message || 'Could not generate study plan right now.');
    } finally {
      setLoading(false);
      setModifying(false);
    }
  };

  useEffect(() => {
    if (!savedPlan && user) {
      requestPlan();
    } else if (savedPlan) {
      setLoading(false);
    }
  }, [userId, targetLanguage, user]);

  const handleToggleComplete = async (idx: number) => {
    if (!plan) return;
    const updatedActivities = plan.activities.map((act, i) =>
      i === idx
        ? { ...act, status: (act.status === 'completed' ? 'pending' : 'completed') as 'pending' | 'completed' }
        : act
    );
    setPlan({ ...plan, activities: updatedActivities });
    if (plan.id && userId && userId !== 'user_current') {
      await updateDailyPlanActivity(userId, plan.id, idx, 'completed').catch(() => {});
    }
  };

  const renderActivityIcon = (type: PersonalPlanActivity['type']) => {
    switch (type) {
      case 'vocab':
        return <Brain className="w-5 h-5" />;
      case 'grammar':
        return <CheckCircle2 className="w-5 h-5" />;
      case 'writing':
        return <PenTool className="w-5 h-5" />;
      case 'speaking':
      case 'scenario':
        return <Mic className="w-5 h-5" />;
      case 'drills':
        return <Layers className="w-5 h-5" />;
      default:
        return <BookOpen className="w-5 h-5" />;
    }
  };

  if (loading) {
    return (
      <div className="p-8 text-center space-y-2 text-xs text-slate-500 dark:text-slate-400">
        <RefreshCw className="w-5 h-5 text-[#7958F5] animate-spin mx-auto" />
        <p>Preparing a study plan based on your NixTalk progress...</p>
      </div>
    );
  }

  if (error && !plan) {
    return (
      <div className="p-6 rounded-2xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 text-center space-y-3">
        <p className="text-xs text-rose-700 dark:text-rose-300">{error}</p>
        <Button variant="outline" size="sm" onClick={() => requestPlan()} className="min-h-[44px]">
          Retry
        </Button>
      </div>
    );
  }

  if (!plan) {
    return (
      <div className="p-6 text-center space-y-3">
        <p className="text-xs text-slate-500 dark:text-slate-400">No study plan generated yet.</p>
        <Button variant="primary" size="sm" onClick={() => requestPlan()} className="min-h-[44px]">
          Create Today's Plan
        </Button>
      </div>
    );
  }

  const completedCount = plan.activities.filter(a => a.status === 'completed').length;
  const totalMinutes = plan.activities.reduce((sum, a) => sum + (Number(a.estimatedMinutes) || 0), 0);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#7958F5]" />
            Personal Study Plan
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {completedCount}/{plan.activities.length} completed · ~{totalMinutes} mins · {level}
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          disabled={modifying}
          onClick={() => requestPlan()}
          className="min-h-[40px] text-xs"
          leftIcon={<RefreshCw className={`w-3.5 h-3.5 ${modifying ? 'animate-spin' : ''}`} />}
        >
          Regenerate
        </Button>
      </div>

      {error && (
        <div className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 text-xs text-rose-700 dark:text-rose-300">
          {error}
        </div>
      )}

      <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-4">
        <div className="space-y-1">
          <h4 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
            {plan.dailyGoal || 'Daily English Focus'}
          </h4>
          {plan.summaryReason && (
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              {plan.summaryReason}
            </p>
          )}
        </div>

        <div className="space-y-2.5">
          {plan.activities?.map((activity, idx) => {
            const isDone = activity.status === 'completed';
            return (
              <div
                key={`${activity.title}_${idx}`}
                className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <button
                    type="button"
                    onClick={() => handleToggleComplete(idx)}
                    aria-label={isDone ? 'Completed activity' : 'Mark activity completed'}
                    className={`mt-0.5 min-w-[36px] min-h-[36px] rounded-xl flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                      isDone
                        ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                        : 'bg-[#7958F5]/10 text-[#7958F5]'
                    }`}
                  >
                    {renderActivityIcon(activity.type)}
                  </button>
                  <div className="min-w-0">
                    <p
                      className={`text-sm font-semibold ${
                        isDone
                          ? 'line-through text-slate-400 dark:text-slate-500'
                          : 'text-slate-900 dark:text-white'
                      }`}
                    >
                      {activity.title}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                      {activity.description}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
                      {activity.estimatedMinutes} mins · {activity.reason}
                    </p>
                  </div>
                </div>

                <Button
                  size="sm"
                  variant={isDone ? 'outline' : 'primary'}
                  onClick={() => onStartActivity(activity, idx, plan.id || '')}
                  className="min-h-[44px] px-4 shrink-0 whitespace-nowrap"
                >
                  {isDone ? 'Review Again' : 'Start'}
                </Button>
              </div>
            );
          })}
        </div>

        {/* Modify Plan with AI Teacher */}
        <div className="pt-3 border-t border-slate-200 dark:border-[#2B2363] space-y-2.5">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
            <MessageSquare className="w-3.5 h-3.5 text-[#7958F5]" />
            Adjust Plan with AI Teacher
          </p>
          <div className="flex flex-wrap gap-1.5">
            {PLAN_ADJUSTMENT_CHIPS.map(chip => (
              <button
                key={chip}
                type="button"
                disabled={modifying}
                onClick={() => requestPlan(chip)}
                className="min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-[#130F35] hover:bg-[#7958F5]/10 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-[#2B2363] cursor-pointer disabled:opacity-50"
              >
                {chip}
              </button>
            ))}
          </div>
          <form
            onSubmit={e => {
              e.preventDefault();
              if (!adjustPrompt.trim() || modifying) return;
              requestPlan(adjustPrompt.trim());
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={adjustPrompt}
              onChange={e => setAdjustPrompt(e.target.value)}
              maxLength={240}
              placeholder="e.g. Swap lesson for polite email writing today..."
              className="flex-1 min-w-0 min-h-[44px] px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white focus:border-[#7958F5] focus:outline-none"
            />
            <Button
              type="submit"
              variant="primary"
              size="sm"
              disabled={!adjustPrompt.trim() || modifying}
              className="min-h-[44px] px-4 shrink-0 whitespace-nowrap"
            >
              {modifying ? 'Updating...' : 'Update Plan'}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

