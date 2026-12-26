import React, { useEffect, useState } from 'react';
import type { PrestigeView } from '../../../server/previewFinancial/prestige';
import { fetchPreviewPrestige } from '../../lib/previewFinancialService';
import { PrestigeBadges } from './PrestigeBadges';

/** Shows VIP and Holder standing from the preview ledger. It never changes the live standing. */
export const PreviewPrestigeCard: React.FC = () => {
  const [prestige, setPrestige] = useState<PrestigeView | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let current = true;
    fetchPreviewPrestige().then(
      result => current && setPrestige(result),
      err => current && setError(err?.message || 'Preview standing is unavailable.')
    );
    return () => {
      current = false;
    };
  }, []);

  return (
    <div className="p-4 rounded-2xl bg-white dark:bg-[#18143F] border border-dashed border-[#7655F6]/50 space-y-2">
      <div className="font-bold text-[#25213D] dark:text-white">Preview ledger (test Diamonds)</div>
      {error ? (
        <p role="alert" className="text-[11px] text-rose-600 dark:text-rose-300">{error}</p>
      ) : prestige ? (
        <PreviewPrestigeDetails prestige={prestige} />
      ) : (
        <p className="text-[11px] text-slate-500 dark:text-slate-400">Loading preview standing...</p>
      )}
    </div>
  );
};

export const PreviewPrestigeDetails: React.FC<{ prestige: PrestigeView }> = ({ prestige }) => {
  const { nextHolderLevel, nextVipTier } = prestige;
  return (
    <>
      <PrestigeBadges profile={{ holderLevel: prestige.holderLevel, vipTier: prestige.vipTier }} />
      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-[11px] text-slate-600 dark:text-slate-300 tabular-nums">
        <div>
          <dt className="font-semibold">Holder: {prestige.holderLevelName}</dt>
          <dd>
            {prestige.holderEffectiveBalance.toLocaleString()}
            {nextHolderLevel && ` / ${nextHolderLevel.minPurchasedBalance.toLocaleString()} for ${nextHolderLevel.name}`} 💎
            {` (${prestige.holderCalculationMethod.replace(/_/g, ' ')})`}
          </dd>
        </div>
        <div>
          <dt className="font-semibold">VIP: {prestige.vipTierName}</dt>
          <dd>
            {prestige.lifetimeEligibleSpent.toLocaleString()}
            {nextVipTier && ` / ${nextVipTier.minLifetimeEligibleSpent.toLocaleString()} for ${nextVipTier.name}`} 💎 spent
          </dd>
        </div>
      </dl>
      <p className="text-[11px] text-slate-500 dark:text-slate-400">
        {prestige.purchasedDiamondsBalance.toLocaleString()} Purchased 💎 in the preview ledger. Reward Diamonds do not count.
      </p>
    </>
  );
};
