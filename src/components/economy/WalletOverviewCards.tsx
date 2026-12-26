import React from 'react';
import { Award, Crown } from 'lucide-react';
import type { EconomySummaryResponse } from '../../types/economy';
import {
  formatAvailableNumber,
  isSourceAvailable,
  UNAVAILABLE_TEXT,
} from '../../lib/readOnlyAvailability';

/** Wallet balances and tiers. A value that could not be read shows as unavailable, never as 0. */
export const WalletOverviewCards: React.FC<{ summary: EconomySummaryResponse }> = ({ summary }) => {
  const { wallet, readOnlyAvailability: meta } = summary;
  const balancesKnown = isSourceAvailable(meta, 'walletBalancesAvailable');
  const tiersKnown = isSourceAvailable(meta, 'prestigeTierAvailable');

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="p-3.5 rounded-2xl bg-[#F5F3FF] dark:bg-[#221B54] border border-[#7655F6]/25">
          <div className="text-[11px] font-medium text-slate-500 dark:text-slate-300">
            Total Spendable
          </div>
          <div className="text-xl font-bold text-[#7655F6] dark:text-[#a085ff] tabular-nums mt-0.5">
            {formatAvailableNumber(balancesKnown, wallet.spendableDiamondBalance, ' 💎')}
          </div>
        </div>
        <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363]">
          <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            Purchased 💎
          </div>
          <div className="text-xl font-bold text-[#25213D] dark:text-white tabular-nums mt-0.5">
            {formatAvailableNumber(balancesKnown, wallet.purchasedDiamondsBalance)}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">VIP + Holder + Creator share</div>
        </div>
        <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363]">
          <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            Reward 💎
          </div>
          <div className="text-xl font-bold text-[#24C58A] tabular-nums mt-0.5">
            {formatAvailableNumber(balancesKnown, wallet.rewardDiamondsBalance)}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">Daily / Streak / Growth</div>
        </div>
        <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363]">
          <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            Creator Cash
          </div>
          <div className="text-xl font-bold text-amber-600 dark:text-amber-400 tabular-nums mt-0.5">
            {isSourceAvailable(meta, 'creatorEarningsAvailable')
              ? `$${(wallet.creatorEarnings.availableCents / 100).toFixed(2)}`
              : UNAVAILABLE_TEXT}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">
            {!isSourceAvailable(meta, 'creatorStatusAvailable')
              ? 'Creator status unavailable'
              : wallet.creatorStatus === 'approved'
              ? 'Available payout balance'
              : 'Apply in Creator tab'}
          </div>
        </div>
      </div>

      {balancesKnown && wallet.legacyDiamondsBalance > 0 && (
        <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-xs flex items-center justify-between">
          <span className="text-slate-600 dark:text-slate-300">
            Pre-migration Legacy Balance (spendable for gifts)
          </span>
          <span className="font-bold tabular-nums text-[#25213D] dark:text-white">
            {wallet.legacyDiamondsBalance.toLocaleString()} 💎
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="p-4 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-[#25213D] dark:text-white flex items-center gap-1.5">
              <Award className="w-4 h-4 text-[#7655F6]" />
              {tiersKnown ? wallet.holderLevelName : 'Holder Level unavailable'}
            </span>
            <span className="text-[11px] text-slate-500">
              Effective: {formatAvailableNumber(tiersKnown, wallet.holderEffectiveBalance, ' 💎')}
            </span>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Based on your Purchased Diamonds balance ({summary.holderPolicy.calculationMethod.replace(/_/g, ' ')}). Reward Diamonds do not grant Holder Level.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-[#25213D] dark:text-white flex items-center gap-1.5">
              <Crown className="w-4 h-4 text-amber-500" />
              {!tiersKnown
                ? 'VIP tier unavailable'
                : wallet.vipTierName === 'None'
                ? 'No VIP Tier Yet'
                : wallet.vipTierName}
            </span>
            <span className="text-[11px] text-slate-500 tabular-nums">
              Spent: {formatAvailableNumber(tiersKnown, wallet.lifetimeEligibleSpent, ' 💎')}
            </span>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Permanent once earned through Purchased Diamond spending.
          </p>
          {tiersKnown && wallet.nextVipTier && (
            <div className="space-y-1 pt-1">
              <div className="flex justify-between text-[10px] font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                <span>Next live tier: {wallet.nextVipTier.name}</span>
                <span>
                  {wallet.lifetimeEligibleSpent.toLocaleString()} / {wallet.nextVipTier.minLifetimeEligibleSpent.toLocaleString()} 💎
                </span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-[#130F35] overflow-hidden">
                <div
                  className="h-full bg-[#7655F6]"
                  style={{
                    width: `${Math.min(
                      100,
                      Math.round(
                        (wallet.lifetimeEligibleSpent /
                          Math.max(1, wallet.nextVipTier.minLifetimeEligibleSpent)) *
                          100
                      )
                    )}%`,
                  }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};
