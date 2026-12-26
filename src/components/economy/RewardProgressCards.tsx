import React from 'react';
import { TrendingUp } from 'lucide-react';
import { Button } from '../common/Button';
import type { EconomySummaryResponse } from '../../types/economy';
import { claimGrowthCampaign, claimMonthlyReward, claimWeeklyReward } from '../../lib/economyService';
import { claimDailyActivityReward } from '../../lib/rewardService';
import {
  formatAvailableNumber,
  isSourceAvailable,
  UNAVAILABLE_TEXT,
} from '../../lib/readOnlyAvailability';

const CLAIM_UNKNOWN_TEXT = 'Claim status unavailable';

interface RewardProgressCardsProps {
  summary: EconomySummaryResponse;
  actionBusy: string | null;
  onRewardAction: (key: string, fn: () => Promise<any>) => void;
}

/** Reward progress. Every source is checked on its own, so one failed read never looks like 0. */
export const RewardProgressCards: React.FC<RewardProgressCardsProps> = ({
  summary,
  actionBusy,
  onRewardAction,
}) => {
  const { rewards, readOnlyAvailability: meta } = summary;
  const dailyActivityKnown = isSourceAvailable(meta, 'dailyActivityAvailable');
  const dailyClaimKnown = isSourceAvailable(meta, 'dailyClaimAvailable');
  const streakKnown = isSourceAvailable(meta, 'streakProgressAvailable');
  const monthlyClaimKnown = isSourceAvailable(meta, 'monthlyClaimAvailable');
  const campaignClaimsKnown = isSourceAvailable(meta, 'campaignClaimsAvailable');
  const followersKnown = isSourceAvailable(meta, 'followersCountAvailable');
  const dailyProgressPct = dailyActivityKnown
    ? Math.min(
        100,
        Math.round((rewards.dailyActiveMinutes / Math.max(1, rewards.dailyRequiredMinutes)) * 100)
      )
    : 0;

  return (
    <>
      <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600 dark:text-slate-300">
        <span>
          Server UTC Day: <strong className="text-[#25213D] dark:text-white">{rewards.dayId}</strong> · Cap resets daily at 00:00 UTC
        </span>
        <span>
          Daily cap:{' '}
          {!dailyClaimKnown
            ? UNAVAILABLE_TEXT
            : rewards.dailyClaimed
            ? 'Claimed'
            : `${rewards.dailyRewardDiamonds} 💎 available`}{' '}
          · Followers: {formatAvailableNumber(followersKnown, rewards.followersCount)}
        </span>
      </div>
      {/* Daily / Weekly / Monthly Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-2.5 flex flex-col justify-between">
          <div>
            <div className="font-bold text-sm text-[#25213D] dark:text-white">
              Daily Practice
            </div>
            <p className="text-slate-500 dark:text-slate-400 mt-0.5">
              {formatAvailableNumber(dailyActivityKnown, rewards.dailyActiveMinutes)} / {rewards.dailyRequiredMinutes} active mins today
            </p>
            <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-[#2B2363] mt-2 overflow-hidden">
              <div
                className="h-full bg-[#24C58A]"
                style={{ width: `${dailyProgressPct}%` }}
              />
            </div>
          </div>
          <Button
            variant="primary"
            size="sm"
            isLoading={actionBusy === 'daily'}
            disabled={!dailyClaimKnown || rewards.dailyClaimed || !rewards.dailyEligible}
            onClick={() => onRewardAction('daily', claimDailyActivityReward)}
          >
            {!dailyClaimKnown
              ? CLAIM_UNKNOWN_TEXT
              : rewards.dailyClaimed
              ? 'Claimed Today'
              : `Claim +${rewards.dailyRewardDiamonds} 💎`}
          </Button>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-2.5 flex flex-col justify-between">
          <div>
            <div className="font-bold text-sm text-[#25213D] dark:text-white">
              7-Day Streak Bonus
            </div>
            <p className="text-slate-500 dark:text-slate-400 mt-0.5">
              {formatAvailableNumber(streakKnown, rewards.consecutiveStreakDays)} / {rewards.weeklyConsecutiveDaysRequired} consecutive qualifying days
              {streakKnown && rewards.consecutiveStreakDays === 0 ? ' (New streak cycle)' : ''}
            </p>
          </div>
          <Button
            variant="primary"
            size="sm"
            isLoading={actionBusy === 'weekly'}
            disabled={
              !streakKnown || rewards.weeklyClaimedForCurrentStreak || !rewards.weeklyEligible
            }
            onClick={() => onRewardAction('weekly', claimWeeklyReward)}
          >
            {!streakKnown
              ? CLAIM_UNKNOWN_TEXT
              : rewards.weeklyClaimedForCurrentStreak
              ? 'Streak Claimed (Cycle Complete)'
              : `Claim +${rewards.weeklyRewardDiamonds} 💎`}
          </Button>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-2.5 flex flex-col justify-between">
          <div>
            <div className="font-bold text-sm text-[#25213D] dark:text-white">
              Monthly Engagement
            </div>
            <p className="text-slate-500 dark:text-slate-400 mt-0.5">
              {formatAvailableNumber(streakKnown, rewards.monthlyQualifyingDays)} / {rewards.monthlyQualifyingDaysRequired} days in {rewards.monthId}
            </p>
          </div>
          <Button
            variant="primary"
            size="sm"
            isLoading={actionBusy === 'monthly'}
            disabled={!monthlyClaimKnown || rewards.monthlyClaimed || !rewards.monthlyEligible}
            onClick={() => onRewardAction('monthly', claimMonthlyReward)}
          >
            {!monthlyClaimKnown
              ? CLAIM_UNKNOWN_TEXT
              : rewards.monthlyClaimed
              ? 'Claimed This Month'
              : `Claim +${rewards.monthlyRewardDiamonds} 💎`}
          </Button>
        </div>
      </div>

      {/* Growth Campaigns */}
      <div className="space-y-2">
        <div className="font-bold text-[#25213D] dark:text-white flex items-center gap-1.5">
          <TrendingUp className="w-4 h-4 text-[#7655F6]" /> Growth &amp; Follower Campaigns
        </div>
        <div className="divide-y divide-slate-100 dark:divide-[#2B2363] rounded-2xl border border-slate-200 dark:border-[#2B2363]">
          {summary.campaigns.map(c => {
            const claimed = rewards.claimedCampaignIds.includes(c.id);
            return (
              <div key={c.id} className="p-3.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="font-semibold text-[#25213D] dark:text-white">
                    {c.title}
                  </div>
                  <div className="text-slate-500 dark:text-slate-400">
                    {c.description}
                  </div>
                </div>
                <Button
                  variant={claimed ? 'ghost' : 'outline'}
                  size="sm"
                  isLoading={actionBusy === c.id}
                  disabled={!campaignClaimsKnown || claimed}
                  onClick={() => onRewardAction(c.id, () => claimGrowthCampaign(c.id))}
                >
                  {!campaignClaimsKnown
                    ? CLAIM_UNKNOWN_TEXT
                    : claimed
                    ? 'Claimed'
                    : `+${c.rewardDiamonds} 💎`}
                </Button>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};
