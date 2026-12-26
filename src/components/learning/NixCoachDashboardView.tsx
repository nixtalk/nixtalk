import React from 'react';
import {
  ArrowRight,
  Calendar,
  MessageSquare,
  AlignLeft,
  PenTool,
  MessagesSquare,
  BookMarked,
} from 'lucide-react';
import { Button } from '../common/Button';
import { AnimatedNixRobot } from './AnimatedNixRobot';
import { NixCoachView } from './NixCoachSidebar';
import type { CoachConversationItem, TeachingModeId } from '../../lib/learningService';

interface NixCoachDashboardViewProps {
  displayName?: string;
  targetLanguage: string;
  explanationLanguage?: string;
  levelLabel: string;
  activeMode?: TeachingModeId;
  activeGoal?: string;
  courseCompletedLessons: number;
  courseTotalLessons: number;
  streakDays: number;
  todayMinutes: number;
  dailyGoalMinutes?: number;
  recentConversations: CoachConversationItem[];
  formatLevelLabel: (lvl: string) => string;
  onStartMode?: (mode: TeachingModeId) => void;
  onStartPrompt?: (prompt: string) => void;
  onOpenView: (view: NixCoachView) => void;
  onResumeConversation: (conv: CoachConversationItem) => void;
  onOpenIntro?: () => void;
}

export const NixCoachDashboardView: React.FC<NixCoachDashboardViewProps> = ({
  displayName,
  targetLanguage,
  explanationLanguage,
  levelLabel,
  activeGoal,
  courseCompletedLessons,
  courseTotalLessons,
  streakDays,
  todayMinutes,
  dailyGoalMinutes = 20,
  recentConversations,
  formatLevelLabel,
  onStartPrompt,
  onOpenView,
  onResumeConversation,
  onOpenIntro,
}) => {
  const firstName = (displayName || '').trim().split(/\s+/)[0];
  const safeGoal = Math.max(1, dailyGoalMinutes);
  const safeToday = Math.max(0, Math.round(todayMinutes));
  const showSeparateExplainLang =
    Boolean(explanationLanguage) &&
    explanationLanguage!.toLowerCase() !== targetLanguage.toLowerCase();

  const quickExamples = [
    {
      id: 'grammar',
      label: 'Correct a sentence',
      prompt: `Correct my grammar and explain why in ${explanationLanguage || 'English'}.`,
      icon: AlignLeft,
    },
    {
      id: 'writing',
      label: 'Improve a message',
      prompt: `Check a short ${targetLanguage} message before I send it and make it sound natural.`,
      icon: PenTool,
    },
    {
      id: 'speaking',
      label: 'Practice a conversation',
      prompt: `Let's practice a real-life ${targetLanguage} conversation at my level.`,
      icon: MessagesSquare,
    },
    {
      id: 'vocab',
      label: 'Build vocabulary',
      prompt: `Teach me 6 useful ${targetLanguage} expressions for everyday life.`,
      icon: BookMarked,
    },
  ];

  return (
    <div className="flex-1 min-h-0 overflow-y-auto scroll-touch px-4 sm:px-6 lg:px-8 py-6 bg-gradient-to-b from-[#FAF8FF]/80 via-[#FCFBFF] to-[#F8FAFC] dark:from-[#0F0C2B] dark:via-[#110D2F] dark:to-[#0E0B26]">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Welcome Header */}
        <div className="flex flex-wrap items-center justify-between gap-5">
          <div className="flex items-center gap-4 min-w-0">
            <div className="shrink-0 hidden sm:flex">
              <AnimatedNixRobot
                state="welcome"
                size="md"
                interactive={Boolean(onOpenIntro)}
                onTap={onOpenIntro}
                ariaLabel="Meet NixCoach — open quick guide"
              />
            </div>
            <div className="space-y-1.5 min-w-0">
              <p className="text-[12.5px] font-medium text-[#7551E8] dark:text-[#C8B9FF]">
                {targetLanguage} · {levelLabel}
                {showSeparateExplainLang ? ` · Explanations in ${explanationLanguage}` : ''}
              </p>
              <h2 className="text-[24px] sm:text-[26px] font-semibold tracking-tight text-[#1B1636] dark:text-white leading-tight">
                {firstName ? `Welcome back, ${firstName}` : 'Nix AI Coach'}
              </h2>
              <p className="text-[14px] text-slate-500 dark:text-slate-400 max-w-xl">
                {activeGoal
                  ? `Current focus: ${activeGoal}. Just type what you need — no mode selection required.`
                  : 'Ask anything naturally: grammar corrections, writing feedback, translations, quizzes, or conversation practice.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Button
              variant="outline"
              size="sm"
              leftIcon={<Calendar className="w-4 h-4" />}
              onClick={() => onOpenView('study_plan')}
            >
              Study Plan
            </Button>
            <Button
              variant="primary"
              size="sm"
              rightIcon={<ArrowRight className="w-4 h-4" />}
              onClick={() => onOpenView('chat')}
            >
              Open Chat
            </Button>
          </div>
        </div>

        {/* Real Learning Metrics Strip */}
        <div className="grid grid-cols-3 divide-x divide-slate-200/80 dark:divide-[#251E54] rounded-xl bg-white dark:bg-[#141033] border border-slate-200/80 dark:border-[#251E54]">
          <div className="p-4 sm:p-5">
            <div className="text-[12px] text-slate-500 dark:text-slate-400">Course progress</div>
            <div className="text-[20px] sm:text-[22px] font-semibold text-[#1B1636] dark:text-white tabular-nums mt-1">
              {courseCompletedLessons}
              <span className="text-[14px] font-normal text-slate-400">/{courseTotalLessons}</span>
            </div>
          </div>
          <div className="p-4 sm:p-5">
            <div className="text-[12px] text-slate-500 dark:text-slate-400">Learning streak</div>
            <div className="text-[20px] sm:text-[22px] font-semibold text-[#1B1636] dark:text-white tabular-nums mt-1">
              {streakDays}
              <span className="text-[14px] font-normal text-slate-400"> day{streakDays === 1 ? '' : 's'}</span>
            </div>
          </div>
          <div className="p-4 sm:p-5">
            <div className="text-[12px] text-slate-500 dark:text-slate-400">Daily goal</div>
            <div className="text-[20px] sm:text-[22px] font-semibold text-[#7551E8] dark:text-[#C8B9FF] tabular-nums mt-1">
              {safeToday}
              <span className="text-[14px] font-normal text-slate-400">/{safeGoal} min</span>
            </div>
          </div>
        </div>

        {/* Natural-Language Quick Examples (No mode selection required) */}
        <section className="space-y-3.5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-[15px] font-semibold text-[#1B1636] dark:text-white">
              Try asking NixCoach
            </h3>
            <span className="text-[12px] text-slate-500 dark:text-slate-400">
              Automatically understands how you want to learn
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {quickExamples.map(item => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (onStartPrompt) {
                      onStartPrompt(item.prompt);
                    } else {
                      onOpenView('chat');
                    }
                  }}
                  className="p-4 rounded-xl text-left border transition-colors cursor-pointer flex items-start gap-3 bg-white dark:bg-[#141033] border-slate-200/80 dark:border-[#251E54] hover:border-[#7551E8]/50 hover:bg-[#FAF9FF] dark:hover:bg-[#1A1540] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7551E8]"
                >
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-[#F3F0FF] dark:bg-[#211A4F] text-[#7551E8] dark:text-[#C8B9FF] shrink-0">
                    <Icon className="w-4 h-4" strokeWidth={2} />
                  </div>
                  <div className="min-w-0 space-y-0.5">
                    <div className="text-[13.5px] font-semibold text-[#1B1636] dark:text-white">
                      {item.label}
                    </div>
                    <p className="text-[12px] text-slate-500 dark:text-slate-400 leading-relaxed">
                      &ldquo;{item.prompt}&rdquo;
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Recent Chats */}
        <section className="space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="text-[15px] font-semibold text-[#1B1636] dark:text-white">
              Recent Chats
            </h3>
            <button
              type="button"
              onClick={() => onOpenView('my_chats')}
              className="text-[12.5px] font-medium text-[#7551E8] dark:text-[#C8B9FF] hover:underline cursor-pointer"
            >
              View all chats
            </button>
          </div>

          {recentConversations.length === 0 ? (
            <div className="px-4 py-6 rounded-xl bg-white dark:bg-[#141033] border border-slate-200/80 dark:border-[#251E54] text-center">
              <p className="text-[13px] text-slate-500 dark:text-slate-400">
                No conversations yet. Open Chat and ask anything to start your first session.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-200/80 dark:divide-[#251E54] rounded-xl bg-white dark:bg-[#141033] border border-slate-200/80 dark:border-[#251E54] overflow-hidden">
              {recentConversations.slice(0, 3).map(conv => (
                <button
                  key={conv.id}
                  type="button"
                  onClick={() => onResumeConversation(conv)}
                  className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-[#FAF9FF] dark:hover:bg-[#1A1540] transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <MessageSquare className="w-4 h-4 text-[#7551E8] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[13.5px] font-medium text-[#1B1636] dark:text-white truncate">
                        {conv.topic || 'Untitled conversation'}
                      </div>
                      <div className="text-[12px] text-slate-500 dark:text-slate-400 truncate">
                        {conv.targetLanguage} · {formatLevelLabel(conv.level)}
                        {conv.lastMessageSnippet ? ` · ${conv.lastMessageSnippet}` : ''}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                </button>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
