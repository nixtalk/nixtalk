import React from 'react';
import { AlertCircle } from 'lucide-react';
import type {
  CreatorEarningsSummary,
  CreatorStatus,
  ReadOnlyAvailabilityMeta,
  ReadOnlyCreatorStudioSummary,
} from '../../types/economy';

export interface CreatorReadOnlyFallbackProps {
  creatorStatus?: CreatorStatus | string | null;
  creatorEarnings?: Partial<CreatorEarningsSummary> | null;
  readOnlyAvailability?: ReadOnlyAvailabilityMeta;
  readOnlyStudio?: ReadOnlyCreatorStudioSummary | null;
  studioLoading?: boolean;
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
  readOnlyAvailability,
  readOnlyStudio,
  studioLoading = false,
}) => {
  const effectiveStatus =
    readOnlyAvailability?.creatorStatusAvailable === false ? null : creatorStatus;
  const effectiveEarnings =
    readOnlyAvailability?.creatorEarningsAvailable === false ? null : creatorEarnings;

  const pending = formatCentsOrUnavailable(effectiveEarnings?.pendingCents);
  const available = formatCentsOrUnavailable(effectiveEarnings?.availableCents);
  const reserved = formatCentsOrUnavailable(effectiveEarnings?.reservedWithdrawalCents);
  const paid = formatCentsOrUnavailable(effectiveEarnings?.paidCents);
  const status = formatStatusOrUnavailable(effectiveStatus);

  const reversedCents =
    typeof effectiveEarnings?.reversedCents === 'number' &&
    Number.isFinite(effectiveEarnings.reversedCents)
      ? effectiveEarnings.reversedCents
      : 0;
  const recoveryDebtCents =
    typeof effectiveEarnings?.recoveryDebtCents === 'number' &&
    Number.isFinite(effectiveEarnings.recoveryDebtCents)
      ? effectiveEarnings.recoveryDebtCents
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
            disabled because of current Firestore Starter Tier permissions and NixTalk&apos;s permanent
            withdrawal lock. Only owner-permitted read-only status, masked application summaries,
            earnings entries, and masked withdrawal records are displayed.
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

      {(studioLoading || readOnlyStudio) && (
        <div className="space-y-3" data-testid="creator-readonly-details">
          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-2">
            <div className="font-bold text-[#25213D] dark:text-white">
              Creator Application (Read-Only)
            </div>
            {studioLoading && !readOnlyStudio ? (
              <p className="text-slate-500 dark:text-slate-400">Loading creator application record...</p>
            ) : !readOnlyStudio?.applicationAvailable ? (
              <p className="text-slate-500 dark:text-slate-400">
                Creator application record could not be loaded under current permissions.
              </p>
            ) : !readOnlyStudio.application ? (
              <p className="text-slate-500 dark:text-slate-400">
                No creator application on file. New applications and payout account edits require server-side Firestore Admin access.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-600 dark:text-slate-300">
                <div>
                  <span className="text-slate-500">Status: </span>
                  <span className="font-semibold capitalize text-[#25213D] dark:text-white">
                    {String(readOnlyStudio.application.status || '').replace(/_/g, ' ')}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500">Verification: </span>
                  <span className="font-semibold capitalize">
                    {String(readOnlyStudio.application.identityVerificationStatus || 'pending')}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500">Payout Country: </span>
                  <span className="font-semibold">{readOnlyStudio.application.payoutCountry}</span>
                </div>
                <div>
                  <span className="text-slate-500">Account Summary: </span>
                  <span className="font-semibold">{readOnlyStudio.application.payoutAccountSummary}</span>
                </div>
              </div>
            )}
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-2">
            <div className="font-bold text-[#25213D] dark:text-white">
              Withdrawals (Read-Only)
            </div>
            <p className="text-slate-500 dark:text-slate-400">
              Withdrawals are permanently disabled. Past requests remain visible here with masked payout destinations only.
            </p>
            {studioLoading && !readOnlyStudio ? (
              <p className="text-slate-500 dark:text-slate-400">Loading withdrawal history...</p>
            ) : !readOnlyStudio?.withdrawalsAvailable ? (
              <p className="text-slate-500 dark:text-slate-400">
                Withdrawal history could not be loaded under current permissions.
              </p>
            ) : readOnlyStudio.withdrawals.length === 0 ? (
              <p className="text-slate-500 dark:text-slate-400">No withdrawal requests on record.</p>
            ) : (
              <div className="space-y-1.5 pt-1 border-t border-slate-200 dark:border-[#2B2363]">
                {readOnlyStudio.withdrawals.slice(0, 10).map(w => (
                  <div
                    key={w.id}
                    className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/50 dark:border-[#2B2363] pb-1 last:border-b-0"
                  >
                    <div className="min-w-0">
                      <span className="font-semibold text-[#25213D] dark:text-white">
                        {w.currency} {w.amountLocal}
                      </span>{' '}
                      <span className="capitalize text-slate-500">
                        ({String(w.status || '').replace(/_/g, ' ')})
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-500 truncate">
                      {w.payoutMethod} · {w.payoutDestinationMasked}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-2">
            <div className="font-bold text-[#25213D] dark:text-white">
              Creator Earnings Statement (
              {readOnlyStudio?.earningsHistoryAvailable
                ? readOnlyStudio.earningsHistory.length
                : 'Not loaded'}
              )
            </div>
            {studioLoading && !readOnlyStudio ? (
              <p className="text-slate-500 dark:text-slate-400">Loading creator earnings ledger...</p>
            ) : !readOnlyStudio?.earningsHistoryAvailable ? (
              <p className="text-slate-500 dark:text-slate-400">
                Creator earnings statement could not be loaded under current permissions.
              </p>
            ) : readOnlyStudio.earningsHistory.length === 0 ? (
              <p className="text-slate-500 dark:text-slate-400">No creator gift earnings recorded yet.</p>
            ) : (
              <div className="space-y-1.5 max-h-44 overflow-y-auto">
                {readOnlyStudio.earningsHistory.slice(0, 15).map(entry => (
                  <div
                    key={entry.id}
                    className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/50 dark:border-[#2B2363] pb-1 last:border-b-0"
                  >
                    <div className="min-w-0">
                      <span className="font-semibold text-[#25213D] dark:text-white">
                        {entry.giftName}
                      </span>{' '}
                      <span className="text-[11px] text-slate-500">
                        ({entry.purchasedDiamondsUsed}P / {entry.rewardDiamondsUsed}R · {entry.status})
                      </span>
                    </div>
                    <span
                      className={`font-bold tabular-nums ${
                        entry.status === 'reversed' ? 'text-rose-500 line-through' : 'text-[#24C58A]'
                      }`}
                    >
                      +${(Number(entry.creatorShareCents || 0) / 100).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
