import {
  computeEffectiveHolderBalance,
  evaluateHolderLevel,
  evaluateVipTier,
} from '../../src/lib/economyConfig';
import type {
  EconomyConfigDocument,
  HolderCalculationMethod,
  VipTierId,
  WalletBalancesSummary,
} from '../../src/types/economy';
import type { LedgerTransaction } from './ledgerAdapter';

const DAY_MS = 86_400_000;

/** Same field names as the live wallet summary, so existing displays can use it. */
export type PrestigeView = Pick<
  WalletBalancesSummary,
  | 'purchasedDiamondsBalance'
  | 'lifetimeEligibleSpent'
  | 'holderLevel'
  | 'holderLevelName'
  | 'holderEffectiveBalance'
  | 'holderCalculationMethod'
  | 'nextHolderLevel'
  | 'vipTier'
  | 'vipTierName'
  | 'nextVipTier'
  | 'unlockedPrivileges'
>;

/** Window lengths used by the live economy engine. */
function windowDays(method: HolderCalculationMethod): number {
  if (method === 'rolling_14d_avg') return 14;
  if (method === 'monthly_snapshot') return 30;
  return 7;
}

function signedAmount(row: LedgerTransaction, accountId: string): number {
  return row.destinationId === accountId ? row.amount : -row.amount;
}

/**
 * End-of-day Purchased Diamond balances, oldest first and ending today (UTC). Like the live
 * engine, a refunded purchase is removed from every day, as if it had never been held.
 */
export function dailyBalances(accountId: string, rows: LedgerTransaction[], days: number, nowMs: number): number[] {
  const byId = new Map(rows.map(row => [row.id, row]));
  const cancelled = new Set<string>();
  for (const row of rows) {
    const original = byId.get(String(row.metadata.nt_refund_of ?? ''));
    if (original?.metadata.nt_operation === 'deposit') {
      cancelled.add(row.id);
      cancelled.add(original.id);
    }
  }
  const counted = rows
    .filter(row => row.status === 'APPLIED' && !cancelled.has(row.id))
    .map(row => ({ day: Math.floor(Date.parse(row.createdAt) / DAY_MS), amount: signedAmount(row, accountId) }));
  const today = Math.floor(nowMs / DAY_MS);
  return Array.from({ length: days }, (_, index) => {
    const day = today - days + 1 + index;
    const balance = counted.reduce((sum, row) => (row.day <= day ? sum + row.amount : sum), 0);
    return Math.max(0, balance);
  });
}

/**
 * How much of one purchase is still unspent. The live engine spends the oldest purchase first
 * and refunds each purchase from its own remainder.
 */
export function unspentFromDeposit(accountId: string, rows: LedgerTransaction[], depositId: string): number {
  const lots: Array<{ id: string; left: number }> = [];
  const oldestFirst = rows
    .filter(row => row.status === 'APPLIED')
    .sort((a, b) => Date.parse(a.createdAt) - Date.parse(b.createdAt));
  for (const row of oldestFirst) {
    if (row.destinationId === accountId) {
      lots.push({ id: row.id, left: row.amount });
      continue;
    }
    let remaining = row.amount;
    const ownLot = lots.filter(lot => lot.id === row.metadata.nt_refund_of);
    for (const lot of [...ownLot, ...lots]) {
      const take = Math.min(lot.left, remaining);
      lot.left -= take;
      remaining -= take;
    }
  }
  return lots.find(lot => lot.id === depositId)?.left ?? 0;
}

/** Applies the existing VIP and Holder rules to one user's Purchased Diamond ledger history. */
export function evaluatePrestige(params: {
  accountId: string;
  rows: LedgerTransaction[];
  config: EconomyConfigDocument;
  nowMs: number;
  /** Used to work out the tier a spend will reach before it is posted. */
  pendingSpend?: number;
}): PrestigeView {
  const { accountId, rows, config, nowMs, pendingSpend = 0 } = params;
  const { holderPolicy, vipPolicy } = config;
  const method = holderPolicy.calculationMethod;
  const balances = dailyBalances(accountId, rows, windowDays(method), nowMs);
  balances[balances.length - 1] -= pendingSpend;
  const purchased = balances[balances.length - 1];
  const effective = computeEffectiveHolderBalance(purchased, balances, method, holderPolicy.windowDenominatorMode);
  const holder = evaluateHolderLevel(effective, holderPolicy.levels);

  const spends = rows.filter(
    row => row.status === 'APPLIED' && row.sourceId === accountId && row.metadata.nt_operation === 'gift_spend'
  );
  const lifetimeSpent = spends.reduce((sum, row) => sum + row.amount, pendingSpend);
  const earned = spends.map(row => row.metadata.nt_vip_tier as VipTierId);
  const rank = (id?: VipTierId) => vipPolicy.tiers.find(tier => tier.id === id)?.rank ?? 0;
  const highestEarned = earned.reduce<VipTierId | undefined>((best, id) => (rank(id) > rank(best) ? id : best), undefined);
  const vip = evaluateVipTier(lifetimeSpent, vipPolicy.tiers, vipPolicy.permanentOnceEarned ? highestEarned : undefined);

  return {
    purchasedDiamondsBalance: purchased,
    lifetimeEligibleSpent: lifetimeSpent,
    holderLevel: holder.level,
    holderLevelName: holder.name,
    holderEffectiveBalance: effective,
    holderCalculationMethod: method,
    nextHolderLevel: holder.nextTier,
    vipTier: vip.id,
    vipTierName: vip.name,
    nextVipTier: vip.nextTier,
    unlockedPrivileges: [
      ...new Set([...(holder.currentTier?.privileges ?? []), ...(vip.currentTier?.privileges ?? [])]),
    ],
  };
}
