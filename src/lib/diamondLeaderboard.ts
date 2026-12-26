/**
 * NixTalk — Diamond Leaderboards Preparation Module (Pure & Server-Authoritative Ready)
 *
 * IMPORTANT:
 * - Prepared separately and NOT activated on production routes or live Firestore yet.
 * - Supports 3 distinct leaderboard types:
 *   1. `richest_members` — current eligible Purchased Diamond balance (privacy opt-in only)
 *   2. `top_supporters` — cumulative eligible Purchased Diamond spending
 *   3. `top_gift_senders` — eligible gift activity in period (anti-farming & deduped)
 * - Strictly strips private financial fields (exact order IDs, emails, payout destinations,
 *   creator cash balances, or private wallet balances when opted out).
 */

import type { ProposedVipPrestigeId } from './diamondPrestigeConfig';
import { evaluateProposedVipPrestige } from './diamondPrestigeConfig';

export type DiamondLeaderboardType =
  | 'richest_members'
  | 'top_supporters'
  | 'top_gift_senders';

export type DiamondLeaderboardWindow = 'all_time' | 'monthly' | 'weekly';

export interface LeaderboardMemberProfile {
  uid: string;
  displayName: string;
  avatarUrl?: string;
  /** Must be true to appear on public Diamond leaderboards. */
  leaderboardOptIn: boolean;
  /** Controls whether exact balance/score may be publicly displayed. */
  showPublicScore: boolean;
  /** Server-authoritative current Purchased Diamond balance (never exposed if !showPublicScore). */
  purchasedDiamondsBalance: number;
  /** Server-authoritative cumulative eligible Purchased Diamond spending. */
  lifetimeEligiblePurchasedSpent: number;
  isSuspendedOrBanned?: boolean;
  /** Internal private fields that MUST NEVER appear in leaderboard output. */
  email?: string;
  payoutDestination?: string;
  creatorAvailableCents?: number;
  orderIds?: string[];
}

export interface LeaderboardGiftActivity {
  txId: string;
  idempotencyKey?: string;
  senderUid: string;
  recipientUid: string;
  purchasedDiamondsUsed: number;
  rewardDiamondsUsed?: number;
  status: 'completed' | 'pending' | 'failed' | 'cancelled' | 'reversed';
  createdAtMs: number;
}

export interface DiamondLeaderboardEntry {
  rank: number;
  uid: string;
  displayName: string;
  avatarUrl?: string;
  prestigeTierId: ProposedVipPrestigeId;
  prestigeTierName: string;
  /** Omitted (null) when user hides exact public score. */
  publicScore: number | null;
  scoreHidden: boolean;
  scoreLabel: 'Purchased Balance' | 'Lifetime Purchased Spent' | 'Eligible Gift Activity';
}

export interface BuildDiamondLeaderboardInput {
  type: DiamondLeaderboardType;
  window: DiamondLeaderboardWindow;
  members: LeaderboardMemberProfile[];
  giftActivities?: LeaderboardGiftActivity[];
  /** Viewer's blocked UID list (both directions should be supplied by server). */
  blockedUids?: string[];
  limit?: number;
  nowMs?: number;
}

export interface BuildDiamondLeaderboardResult {
  type: DiamondLeaderboardType;
  window: DiamondLeaderboardWindow;
  entries: DiamondLeaderboardEntry[];
  excludedBlockedCount: number;
  excludedPrivacyCount: number;
  duplicateGiftsSkipped: number;
  selfGiftsSkipped: number;
  nonCompletedGiftsSkipped: number;
}

function getWindowStartMs(window: DiamondLeaderboardWindow, nowMs: number): number {
  if (window === 'weekly') return nowMs - 7 * 24 * 60 * 60 * 1000;
  if (window === 'monthly') return nowMs - 30 * 24 * 60 * 60 * 1000;
  return 0;
}

function getScoreLabel(type: DiamondLeaderboardType): DiamondLeaderboardEntry['scoreLabel'] {
  if (type === 'richest_members') return 'Purchased Balance';
  if (type === 'top_supporters') return 'Lifetime Purchased Spent';
  return 'Eligible Gift Activity';
}

/**
 * Pure server-authoritative builder for all 3 Diamond leaderboard types.
 * Zero private financial data or PII leaks into returned entries.
 */
export function buildDiamondLeaderboard(
  input: BuildDiamondLeaderboardInput
): BuildDiamondLeaderboardResult {
  const nowMs = input.nowMs ?? Date.now();
  const limit = Math.min(100, Math.max(1, Math.floor(input.limit ?? 25)));
  const windowStartMs = getWindowStartMs(input.window, nowMs);
  const blockedSet = new Set(input.blockedUids ?? []);

  let excludedBlockedCount = 0;
  let excludedPrivacyCount = 0;
  let duplicateGiftsSkipped = 0;
  let selfGiftsSkipped = 0;
  let nonCompletedGiftsSkipped = 0;

  const memberByUid = new Map<string, LeaderboardMemberProfile>();
  for (const member of input.members) {
    if (!member.uid) continue;
    memberByUid.set(member.uid, member);
  }

  // Deduplicated, anti-farming gift aggregation map (Purchased-Diamond-funded only)
  const giftTotalsBySender = new Map<string, number>();
  if (input.giftActivities && input.giftActivities.length > 0) {
    const seenTxIds = new Set<string>();
    const seenIdemKeys = new Set<string>();

    for (const tx of input.giftActivities) {
      if (tx.status !== 'completed') {
        nonCompletedGiftsSkipped += 1;
        continue;
      }
      if (tx.createdAtMs < windowStartMs || tx.createdAtMs > nowMs + 60_000) {
        continue;
      }
      if (tx.senderUid === tx.recipientUid) {
        selfGiftsSkipped += 1;
        continue;
      }
      const txId = String(tx.txId || '').trim();
      const idem = String(tx.idempotencyKey || '').trim();
      if ((txId && seenTxIds.has(txId)) || (idem && seenIdemKeys.has(idem))) {
        duplicateGiftsSkipped += 1;
        continue;
      }
      if (txId) seenTxIds.add(txId);
      if (idem) seenIdemKeys.add(idem);

      const eligibleAmount = Math.max(0, Math.floor(Number(tx.purchasedDiamondsUsed) || 0));
      if (eligibleAmount <= 0) continue;

      giftTotalsBySender.set(tx.senderUid, (giftTotalsBySender.get(tx.senderUid) ?? 0) + eligibleAmount);
    }
  }

  const candidates: Array<{ member: LeaderboardMemberProfile; sortScore: number }> = [];

  for (const member of memberByUid.values()) {
    if (member.isSuspendedOrBanned) continue;
    if (blockedSet.has(member.uid)) {
      excludedBlockedCount += 1;
      continue;
    }
    if (!member.leaderboardOptIn) {
      excludedPrivacyCount += 1;
      continue;
    }

    let sortScore = 0;
    if (input.type === 'richest_members') {
      sortScore = Math.max(0, Math.floor(Number(member.purchasedDiamondsBalance) || 0));
    } else if (input.type === 'top_supporters') {
      if (input.window === 'all_time') {
        sortScore = Math.max(0, Math.floor(Number(member.lifetimeEligiblePurchasedSpent) || 0));
      } else {
        sortScore = giftTotalsBySender.get(member.uid) ?? 0;
      }
    } else {
      sortScore = giftTotalsBySender.get(member.uid) ?? 0;
    }

    if (sortScore <= 0) continue;
    candidates.push({ member, sortScore });
  }

  candidates.sort((a, b) => {
    if (b.sortScore !== a.sortScore) return b.sortScore - a.sortScore;
    return a.member.uid.localeCompare(b.member.uid);
  });

  const scoreLabel = getScoreLabel(input.type);
  const entries: DiamondLeaderboardEntry[] = candidates.slice(0, limit).map((item, index) => {
    const prestige = evaluateProposedVipPrestige(item.member.lifetimeEligiblePurchasedSpent);
    const hideScore = !item.member.showPublicScore;
    // Construct strictly allowlisted public projection (never spread raw member object!)
    return {
      rank: index + 1,
      uid: item.member.uid,
      displayName: item.member.displayName,
      ...(item.member.avatarUrl ? { avatarUrl: item.member.avatarUrl } : {}),
      prestigeTierId: prestige.currentTier.id,
      prestigeTierName: prestige.currentTier.name,
      publicScore: hideScore ? null : item.sortScore,
      scoreHidden: hideScore,
      scoreLabel,
    };
  });

  return {
    type: input.type,
    window: input.window,
    entries,
    excludedBlockedCount,
    excludedPrivacyCount,
    duplicateGiftsSkipped,
    selfGiftsSkipped,
    nonCompletedGiftsSkipped,
  };
}
