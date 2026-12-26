import React, { useState } from 'react';
import { Award, Crown, Gift, Info, Lock, ShieldCheck, Trophy } from 'lucide-react';
import type {
  DiamondLeaderboardEntry,
  DiamondLeaderboardType,
  DiamondLeaderboardWindow,
} from '../../lib/diamondLeaderboard';
import { VipPrestigeBadge } from './VipPrestigeBadge';

interface DiamondLeaderboardsPanelProps {
  /** Optional server-verified entries; stays empty when feature is not yet activated. */
  entries?: DiamondLeaderboardEntry[];
  isFeatureActive?: boolean;
  isReadOnlyFallback?: boolean;
}

const LEADERBOARD_TABS: Array<{
  id: DiamondLeaderboardType;
  label: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    id: 'richest_members',
    label: 'Richest Members',
    description: 'Ranked by current eligible Purchased Diamond balance (opt-in only).',
    icon: Crown,
  },
  {
    id: 'top_supporters',
    label: 'Top Supporters',
    description: 'Ranked by cumulative eligible Purchased Diamond spending.',
    icon: Trophy,
  },
  {
    id: 'top_gift_senders',
    label: 'Top Gift Senders',
    description: 'Ranked by deduplicated eligible gift activity (no self-gifting).',
    icon: Gift,
  },
];

const WINDOW_OPTIONS: Array<{ id: DiamondLeaderboardWindow; label: string }> = [
  { id: 'weekly', label: 'Weekly' },
  { id: 'monthly', label: 'Monthly' },
  { id: 'all_time', label: 'All-Time' },
];

/**
 * Diamond Leaderboards UI Shell — displays 3 distinct ranking boards with strict privacy
 * messaging and honest empty/unavailable states (zero fabricated rankings or balances).
 */
export const DiamondLeaderboardsPanel: React.FC<DiamondLeaderboardsPanelProps> = ({
  entries = [],
  isFeatureActive = false,
  isReadOnlyFallback = false,
}) => {
  const [boardType, setBoardType] = useState<DiamondLeaderboardType>('top_supporters');
  const [timeWindow, setTimeWindow] = useState<DiamondLeaderboardWindow>('monthly');

  const activeMeta =
    LEADERBOARD_TABS.find(t => t.id === boardType) ?? LEADERBOARD_TABS[0];

  return (
    <div className="space-y-4 text-xs">
      {/* Status Banner */}
      <div className="p-3 rounded-2xl bg-[#F5F3FF] dark:bg-[#221B54] border border-[#7655F6]/25 flex items-start gap-2.5 text-[#25213D] dark:text-slate-200">
        <Info className="w-4 h-4 text-[#7655F6] shrink-0 mt-0.5" />
        <div className="space-y-0.5">
          <div className="font-bold">
            {isFeatureActive
              ? 'Diamond Leaderboards'
              : 'Diamond Leaderboards — Prepared (Pending Activation)'}
          </div>
          <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
            {isReadOnlyFallback
              ? 'Live leaderboard aggregation requires server-side Firestore IAM access, which is currently unavailable on Starter Tier.'
              : 'Privacy-safe rankings are prepared and awaiting owner approval before live activation. No fabricated members or balances are shown.'}
          </p>
        </div>
      </div>

      {/* 3 Board Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {LEADERBOARD_TABS.map(tab => {
          const Icon = tab.icon;
          const active = boardType === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setBoardType(tab.id)}
              className={`p-3 rounded-2xl border text-left transition-colors cursor-pointer min-h-[56px] ${
                active
                  ? 'bg-[#7655F6] text-white border-[#7655F6]'
                  : 'bg-white dark:bg-[#18143F] text-[#25213D] dark:text-slate-200 border-slate-200 dark:border-[#2B2363] hover:border-[#7655F6]/50'
              }`}
            >
              <div className="flex items-center gap-1.5 font-bold">
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{tab.label}</span>
              </div>
              <div
                className={`text-[10px] mt-1 leading-snug ${
                  active ? 'text-white/85' : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {tab.description}
              </div>
            </button>
          );
        })}
      </div>

      {/* Time Window Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="font-bold text-[#25213D] dark:text-white flex items-center gap-1.5">
          <Award className="w-4 h-4 text-[#7655F6]" />
          <span>{activeMeta.label}</span>
        </div>
        <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363]">
          {WINDOW_OPTIONS.map(opt => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setTimeWindow(opt.id)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                timeWindow === opt.id
                  ? 'bg-[#6240E8] text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:text-[#25213D] dark:hover:text-white'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Entries or Honest Empty State */}
      {!isFeatureActive || entries.length === 0 ? (
        <div className="py-8 px-4 rounded-2xl bg-[#F8FAFC] dark:bg-[#130F35] border border-dashed border-slate-300 dark:border-[#2B2363] text-center space-y-2">
          <Lock className="w-6 h-6 text-[#7655F6] mx-auto" />
          <div className="font-bold text-[#25213D] dark:text-white">
            No Live Rankings Available Yet
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            {activeMeta.label} ({WINDOW_OPTIONS.find(w => w.id === timeWindow)?.label}) will populate
            from server-verified Purchased Diamond records once approved and enabled.
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {entries.map(entry => (
            <div
              key={`${boardType}_${timeWindow}_${entry.uid}`}
              className="p-3 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-7 h-7 rounded-lg bg-[#F5F3FF] dark:bg-[#221B54] text-[#6240E8] dark:text-[#C4B5FD] font-bold flex items-center justify-center shrink-0 tabular-nums">
                  #{entry.rank}
                </span>
                <div className="min-w-0">
                  <div className="font-bold text-[#25213D] dark:text-white truncate">
                    {entry.displayName}
                  </div>
                  <VipPrestigeBadge tierId={entry.prestigeTierId} />
                </div>
              </div>
              <div className="text-right shrink-0">
                {entry.scoreHidden || entry.publicScore === null ? (
                  <span className="text-[11px] text-slate-400 font-medium">Private</span>
                ) : (
                  <div className="font-bold text-[#6240E8] dark:text-[#a085ff] tabular-nums">
                    {entry.publicScore.toLocaleString()} 💎
                  </div>
                )}
                <div className="text-[10px] text-slate-400">{entry.scoreLabel}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Privacy & Anti-Abuse Guarantees */}
      <div className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] flex items-start gap-2 text-[11px] text-slate-500 dark:text-slate-400">
        <ShieldCheck className="w-4 h-4 text-[#24C58A] shrink-0 mt-0.5" />
        <span>
          Privacy controls: Opt-in participation only, private payout and order data are never exposed, blocked users are excluded, and duplicate/self-gifting activity is ignored.
        </span>
      </div>
    </div>
  );
};
