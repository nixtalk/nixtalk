import React from 'react';
import { AlertCircle } from 'lucide-react';
import type { CreatorEarningsSummary, CreatorStatus } from '../../types/economy';

export interface CreatorReadOnlyFallbackProps {
  creatorStatus?: CreatorStatus | string | null;
  creatorEarnings?: Partial<CreatorEarningsSummary> | null;
}

function formatCentsOrUnavailable(value: unknown): { text: string; available: boolean } {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return { text: `$${(value / 100).toFixed(2)}`, available: true };
  }
  return { text: 'Unavailable', available: false };
}

function formatStatusOrUnavailable(value: unknown): { text: string; available: boolean } {
  if (typeof value === 'string' && value.trim().length > 0) {
    return { text: value.trim().replace(/_/g, ' '), available: true };
  }
  return { text: 'Unavailable', available: false };
}

export const CreatorReadOnlyFallback: React.FC<CreatorReadOnlyFallbackProps> = ({
  creatorStatus,
  creatorEarnings,
}) => {
  const pending = formatCentsOrUnavailable(creatorEarnings?.pendingCents);
  const available = formatCentsOrUnavailable(creatorEarnings?.availableCents);
  const reserved = formatCentsOrUnavailable(creatorEarnings?.reservedWithdrawalCents);
  const paid = formatCentsOrUnavailable(creatorEarnings?.paidCents);
  const status = formatStatusOrUnavailable(creatorStatus);

  const reversedCents =
    typeof creatorEarnings?.reversedCents === 'number' &&
    Number.isFinite(creatorEarnings.reversedCents)
      ? creatorEarnings.reversedCents
      : 0;
  const recoveryDebtCents =
    typeof creatorEarnings?.recoveryDebtCents === 'number' &&
    Number.isFinite(creatorEarnings.recoveryDebtCents)
      ? creatorEarnings.recoveryDebtCents
      : 0;

  return (
    <div className="space-y-4 text-xs" data-testid="creator-readonly-fallback">
      <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-800 dark:text-amber-200 flex items-start gap-2.5">
        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1">
          <div className="font-bold text-xs text-amber-900 dark:text-amber-100">
            Creator Studio — Read-Only Mode
          </div>
          <p className="leading-relaxed">
            Creator write actions (applications, payout account updates, and withdrawal requests) are
            unavailable because of current Firestore Starter Tier permissions. Full application
            details, live earnings statements, and withdrawal history require server-side Firestore
            Admin access.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363]">
          <div className="text-[11px] text-slate-500 dark:text-slate-400">Pending</div>
          <div
            className={`font-bold tabular-nums mt-0.5 ${
              pending.available
                ? 'text-base text-slate-600 dark:text-slate-300'
                : 'text-xs text-slate-400 dark:text-slate-500'
            }`}
          >
            {pending.text}
          </div>
        </div>

        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363]">
          <div className="text-[11px] text-slate-500 dark:text-slate-400">Available</div>
          <div
            className={`font-bold tabular-nums mt-0.5 ${
              available.available
                ? 'text-base text-[#24C58A]'
                : 'text-xs text-slate-400 dark:text-slate-500'
            }`}
          >
            {available.text}
          </div>
        </div>

        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363]">
          <div className="text-[11px] text-slate-500 dark:text-slate-400">Reserved</div>
          <div
            className={`font-bold tabular-nums mt-0.5 ${
              reserved.available
                ? 'text-base text-amber-500'
                : 'text-xs text-slate-400 dark:text-slate-500'
            }`}
          >
            {reserved.text}
          </div>
        </div>

        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363]">
          <div className="text-[11px] text-slate-500 dark:text-slate-400">Paid Out</div>
          <div
            className={`font-bold tabular-nums mt-0.5 ${
              paid.available
                ? 'text-base text-[#25213D] dark:text-white'
                : 'text-xs text-slate-400 dark:text-slate-500'
            }`}
          >
            {paid.text}
          </div>
        </div>

        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363]">
          <div className="text-[11px] text-slate-500 dark:text-slate-400">Status</div>
          <div
            className={`font-bold capitalize mt-0.5 ${
              status.available
                ? 'text-sm text-[#7655F6] dark:text-[#A085FF]'
                : 'text-xs text-slate-400 dark:text-slate-500'
            }`}
          >
            {status.text}
          </div>
        </div>
      </div>

      {(reversedCents > 0 || recoveryDebtCents > 0) && (
        <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-700 dark:text-rose-300 flex flex-wrap gap-x-4 gap-y-1">
          {reversedCents > 0 && <span>Reversed: ${(reversedCents / 100).toFixed(2)}</span>}
          {recoveryDebtCents > 0 && (
            <span className="font-semibold">
              Recovery Debt: ${(recoveryDebtCents / 100).toFixed(2)}
            </span>
          )}
        </div>
      )}
    </div>
  );
};
