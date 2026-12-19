import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  where,
} from 'firebase/firestore';
import { db } from './firebase';
import {
  DEFAULT_ECONOMY_CONFIG,
  evaluateHolderLevel,
  evaluateVipTier,
  getPaymentProviderAvailability,
  UNRESOLVED_BUSINESS_DECISIONS,
} from './economyConfig';
import type { EconomyLedgerResponse } from './economyService';
import type {
  CreatorEarningLedgerEntry,
  EconomyConfigDocument,
  EconomySummaryResponse,
  GiftTransactionRecord,
  PaymentOrder,
  PurchasedDiamondLedgerEntry,
  RewardDiamondLedgerEntry,
  WithdrawalRequest,
} from '../types/economy';

function toMillis(val: any): number {
  if (!val) return 0;
  if (typeof val === 'number') return val;
  if (typeof val?.toMillis === 'function') return val.toMillis();
  if (typeof val?.seconds === 'number') return val.seconds * 1000;
  if (typeof val === 'string') {
    const parsed = Date.parse(val);
    return Number.isFinite(parsed) ? parsed : 0;
  }
  return 0;
}

function sortDescByCreatedAt<T extends { createdAt?: any }>(items: T[]): T[] {
  return [...items].sort((a, b) => toMillis(b.createdAt) - toMillis(a.createdAt));
}

function safeNum(val: any): number {
  return typeof val === 'number' && Number.isFinite(val) ? val : 0;
}

/**
 * Strictly READ-ONLY fallback used ONLY when server-side Admin SDK routes return
 * `firestore_permission_denied` (Google AI Studio Starter Tier IAM limitation).
 *
 * Security invariants:
 * - Reads ONLY documents already permitted to the signed-in owner by existing firestore.rules:
 *   `users/{uid}`, `users/{uid}/private/financial`, and `economyConfigs/current`.
 * - Performs ZERO writes, ZERO balance mutations, ZERO payment actions, and NEVER sets `isAdmin: true`.
 */
export async function fetchReadOnlyEconomySummary(uid: string): Promise<EconomySummaryResponse> {
  if (!uid || uid === 'user_current') {
    throw new Error('Sign in to view your Diamond wallet.');
  }

  const [userSnap, privateFinSnap, configSnap] = await Promise.all([
    getDoc(doc(db, 'users', uid)),
    getDoc(doc(db, 'users', uid, 'private', 'financial')).catch(() => null),
    getDoc(doc(db, 'economyConfigs', 'current')).catch(() => null),
  ]);

  const userData = userSnap.exists() ? userSnap.data() || {} : {};
  const finData = privateFinSnap && privateFinSnap.exists() ? privateFinSnap.data() || {} : {};
  const merged = { ...userData, ...finData };

  const cfgData = configSnap && configSnap.exists()
    ? (configSnap.data() as Partial<EconomyConfigDocument>)
    : {};

  const holderPolicy = {
    calculationMethod:
      cfgData.holderPolicy?.calculationMethod || DEFAULT_ECONOMY_CONFIG.holderPolicy.calculationMethod,
    levels:
      Array.isArray(cfgData.holderPolicy?.levels) && cfgData.holderPolicy.levels.length > 0
        ? cfgData.holderPolicy.levels
        : DEFAULT_ECONOMY_CONFIG.holderPolicy.levels,
  };
  const vipPolicy = {
    tiers:
      Array.isArray(cfgData.vipPolicy?.tiers) && cfgData.vipPolicy.tiers.length > 0
        ? cfgData.vipPolicy.tiers
        : DEFAULT_ECONOMY_CONFIG.vipPolicy.tiers,
    permanentOnceEarned: cfgData.vipPolicy?.permanentOnceEarned ?? DEFAULT_ECONOMY_CONFIG.vipPolicy.permanentOnceEarned,
  };
  const rewardsCfg = cfgData.rewards || DEFAULT_ECONOMY_CONFIG.rewards;

  const purchasedDiamondsBalance = safeNum(merged.purchasedDiamondsBalance);
  const rewardDiamondsBalance = safeNum(merged.rewardDiamondsBalance);
  const legacyDiamondsBalance = safeNum(merged.legacyDiamondsBalance);
  const spendableDiamondBalance =
    typeof merged.spendableDiamondBalance === 'number'
      ? safeNum(merged.spendableDiamondBalance)
      : purchasedDiamondsBalance + rewardDiamondsBalance + legacyDiamondsBalance;
  const lifetimeEligibleSpent = safeNum(merged.lifetimeEligibleSpent);
  const holderEffectiveBalance =
    typeof merged.holderEffectiveBalance === 'number'
      ? safeNum(merged.holderEffectiveBalance)
      : purchasedDiamondsBalance;

  const evaluatedHolder = evaluateHolderLevel(holderEffectiveBalance, holderPolicy.levels);
  const evaluatedVip = evaluateVipTier(lifetimeEligibleSpent, vipPolicy.tiers);
  const unlockedPrivileges = Array.from(
    new Set([
      ...(evaluatedHolder.currentTier?.privileges || []),
      ...(evaluatedVip.currentTier?.privileges || []),
    ])
  );

  const now = new Date();
  const dayId = now.toISOString().slice(0, 10);
  const monthId = now.toISOString().slice(0, 7);

  return {
    wallet: {
      uid,
      purchasedDiamondsBalance,
      rewardDiamondsBalance,
      legacyDiamondsBalance,
      spendableDiamondBalance,
      lifetimeEligibleSpent,
      legacyMigrationDone: Boolean(merged.legacyMigrationDone),
      holderLevel: evaluatedHolder.level,
      holderLevelName: evaluatedHolder.name || String(merged.holderLevelName || 'None'),
      holderEffectiveBalance,
      holderCalculationMethod: holderPolicy.calculationMethod,
      nextHolderLevel: evaluatedHolder.nextTier || null,
      vipTier: evaluatedVip.id,
      vipTierName: evaluatedVip.name || String(merged.vipTierName || 'None'),
      nextVipTier: evaluatedVip.nextTier || null,
      unlockedPrivileges,
      creatorStatus: (merged.creatorStatus as any) || 'none',
      creatorVerified: Boolean(merged.creatorVerified),
      creatorEarnings: {
        pendingCents: safeNum(merged.creatorPendingEarningsCents),
        availableCents: safeNum(merged.creatorAvailableEarningsCents),
        reservedWithdrawalCents: safeNum(merged.creatorReservedEarningsCents),
        paidCents: safeNum(merged.creatorPaidEarningsCents),
        adjustedCents: safeNum(merged.creatorAdjustedEarningsCents),
        reversedCents: safeNum(merged.creatorReversedEarningsCents),
        recoveryDebtCents: safeNum(merged.creatorRecoveryDebtCents),
        totalGiftsReceivedCount: safeNum(merged.creatorGiftsReceivedCount),
        totalPurchasedDiamondsGifted: safeNum(merged.creatorPurchasedDiamondsGifted),
        totalRewardDiamondsGifted: safeNum(merged.creatorRewardDiamondsGifted),
      },
      prestigeSettings: {
        showHolderBadge: userData.prestigeSettings?.showHolderBadge !== false,
        showVipBadge: userData.prestigeSettings?.showVipBadge !== false,
        showCreatorBadge: userData.prestigeSettings?.showCreatorBadge !== false,
        showVerifiedBadge: userData.prestigeSettings?.showVerifiedBadge !== false,
        showPrivateBalanceOnProfile: Boolean(userData.prestigeSettings?.showPrivateBalanceOnProfile),
      },
    },
    rewards: {
      dayId,
      monthId,
      dailyActiveMillis: 0,
      dailyActiveMinutes: 0,
      dailyRequiredMinutes:
        rewardsCfg.dailyRequiredMinutes ?? DEFAULT_ECONOMY_CONFIG.rewards.dailyRequiredMinutes,
      dailyRewardDiamonds:
        rewardsCfg.dailyRewardDiamonds ?? DEFAULT_ECONOMY_CONFIG.rewards.dailyRewardDiamonds,
      dailyClaimed: false,
      dailyEligible: false,
      consecutiveStreakDays: safeNum(userData.streakDays),
      weeklyConsecutiveDaysRequired:
        rewardsCfg.weeklyConsecutiveDays ?? DEFAULT_ECONOMY_CONFIG.rewards.weeklyConsecutiveDays,
      weeklyRewardDiamonds:
        rewardsCfg.weeklyRewardDiamonds ?? DEFAULT_ECONOMY_CONFIG.rewards.weeklyRewardDiamonds,
      weeklyClaimedForCurrentStreak: false,
      weeklyEligible: false,
      monthlyQualifyingDays: 0,
      monthlyQualifyingDaysRequired:
        rewardsCfg.monthlyQualifyingDays ?? DEFAULT_ECONOMY_CONFIG.rewards.monthlyQualifyingDays,
      monthlyRewardDiamonds:
        rewardsCfg.monthlyRewardDiamonds ?? DEFAULT_ECONOMY_CONFIG.rewards.monthlyRewardDiamonds,
      monthlyClaimed: false,
      monthlyEligible: false,
      qualifyingDayHistory: [],
      alternativeModelActive: false,
      claimedCampaignIds: [],
      followersCount: safeNum(userData.followersCount),
    },
    packages: Array.isArray(cfgData.packages) && cfgData.packages.length > 0
      ? cfgData.packages
      : DEFAULT_ECONOMY_CONFIG.packages,
    gifts: Array.isArray(cfgData.gifts) && cfgData.gifts.length > 0
      ? cfgData.gifts
      : DEFAULT_ECONOMY_CONFIG.gifts,
    campaigns: Array.isArray(cfgData.campaigns) && cfgData.campaigns.length > 0
      ? cfgData.campaigns
      : DEFAULT_ECONOMY_CONFIG.campaigns,
    paymentProviders: getPaymentProviderAvailability({}),
    holderPolicy,
    vipPolicy,
    benefitPolicy: cfgData.benefitPolicy || DEFAULT_ECONOMY_CONFIG.benefitPolicy,
    creatorPolicy: cfgData.creatorPolicy || DEFAULT_ECONOMY_CONFIG.creatorPolicy,
    features: cfgData.features || DEFAULT_ECONOMY_CONFIG.features,
    configVersion: safeNum(cfgData.version) || DEFAULT_ECONOMY_CONFIG.version,
    // Always false in client-side fallback — admin views remain strictly server-verified.
    isAdmin: false,
    businessDecisions: UNRESOLVED_BUSINESS_DECISIONS,
  };
}

/**
 * Strictly READ-ONLY owner ledger loader used ONLY when `/api/economy/ledger`
 * is blocked by Starter Tier Admin SDK IAM (`firestore_permission_denied`).
 * Uses existing owner-only `allow list` rules (zero rule changes, zero writes).
 */
export async function fetchReadOnlyEconomyLedger(
  uid: string,
  limitCount: number = 40
): Promise<EconomyLedgerResponse> {
  if (!uid || uid === 'user_current') {
    return {
      purchasedLedger: [],
      rewardLedger: [],
      creatorLedger: [],
      giftHistory: [],
      orders: [],
      withdrawals: [],
    };
  }
  const safeLimit = Math.min(100, Math.max(5, Math.floor(limitCount)));
  const readCol = async <T extends { id: string; createdAt?: any }>(qRef: any): Promise<T[]> => {
    try {
      const snap = await getDocs(qRef);
      return sortDescByCreatedAt(
        snap.docs.map(d => ({ id: d.id, ...(d.data() as Record<string, any>) } as T))
      );
    } catch {
      return [];
    }
  };

  const [purchasedLedger, rewardLedger, creatorLedger, giftHistory, orders, withdrawals] =
    await Promise.all([
      readCol<PurchasedDiamondLedgerEntry>(
        query(collection(db, 'users', uid, 'purchasedDiamondLedger'), limit(safeLimit))
      ),
      readCol<RewardDiamondLedgerEntry>(
        query(collection(db, 'users', uid, 'rewardDiamondLedger'), limit(safeLimit))
      ),
      readCol<CreatorEarningLedgerEntry>(
        query(collection(db, 'users', uid, 'creatorEarningsLedger'), limit(safeLimit))
      ),
      readCol<GiftTransactionRecord>(
        query(collection(db, 'users', uid, 'giftHistory'), limit(safeLimit))
      ),
      readCol<PaymentOrder>(
        query(collection(db, 'diamondOrders'), where('uid', '==', uid), limit(Math.min(30, safeLimit)))
      ),
      readCol<WithdrawalRequest>(
        query(
          collection(db, 'withdrawalRequests'),
          where('creatorUid', '==', uid),
          limit(Math.min(30, safeLimit))
        )
      ),
    ]);

  return {
    purchasedLedger,
    rewardLedger,
    creatorLedger,
    giftHistory,
    orders,
    withdrawals: withdrawals.map((w: any) => {
      const { payoutDestinationEncrypted: _hidden, ...rest } = w;
      return rest;
    }),
  };
}
