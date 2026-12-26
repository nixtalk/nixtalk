import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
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
import { toCreatorVisibleApplication, toCreatorVisibleWithdrawal } from './payoutPrivacy';
import type { EconomyLedgerResponse } from './economyService';
import type {
  CreatorEarningLedgerEntry,
  CreatorVisibleApplication,
  CreatorVisibleWithdrawal,
  EconomyConfigDocument,
  EconomySummaryResponse,
  GiftTransactionRecord,
  PaymentOrder,
  PurchasedDiamondLedgerEntry,
  ReadOnlyAvailabilityMeta,
  ReadOnlyCreatorStudioSummary,
  RewardDiamondLedgerEntry,
  VipTierId,
} from '../types/economy';

/** Firestore's own marker: true when the result came from the local cache, not the server. */
interface ReadOnlySnapshotMetadata {
  fromCache: boolean;
}

export interface ReadOnlyDocSnapshot {
  metadata?: ReadOnlySnapshotMetadata;
  exists: () => boolean;
  data: () => Record<string, any> | undefined;
}

export interface ReadOnlyQuerySnapshot {
  metadata?: ReadOnlySnapshotMetadata;
  docs: Array<{
    id: string;
    data: () => Record<string, any> | undefined;
  }>;
}

export interface ReadOnlyFirestoreReader {
  getUserDoc: (uid: string) => Promise<ReadOnlyDocSnapshot | null>;
  getPrivateFinancialDoc: (uid: string) => Promise<ReadOnlyDocSnapshot | null>;
  getConfigDoc: () => Promise<ReadOnlyDocSnapshot | null>;
  getDailyActivityDoc: (uid: string, dayId: string) => Promise<ReadOnlyDocSnapshot | null>;
  getDailyClaimDoc: (uid: string, dayId: string) => Promise<ReadOnlyDocSnapshot | null>;
  getMonthlyClaimDoc: (uid: string, monthId: string) => Promise<ReadOnlyDocSnapshot | null>;
  getCampaignClaims: (uid: string, limitCount: number) => Promise<ReadOnlyQuerySnapshot | null>;
  getCreatorApplicationDoc: (uid: string) => Promise<ReadOnlyDocSnapshot | null>;
  getCreatorEarningsLedger: (uid: string, limitCount: number) => Promise<ReadOnlyQuerySnapshot | null>;
  getUserWithdrawals: (uid: string, limitCount: number) => Promise<ReadOnlyQuerySnapshot | null>;
  getPurchasedLedger?: (uid: string, limitCount: number) => Promise<ReadOnlyQuerySnapshot | null>;
  getRewardLedger?: (uid: string, limitCount: number) => Promise<ReadOnlyQuerySnapshot | null>;
  getGiftHistory?: (uid: string, limitCount: number) => Promise<ReadOnlyQuerySnapshot | null>;
  getUserOrders?: (uid: string, limitCount: number) => Promise<ReadOnlyQuerySnapshot | null>;
}

/** Most records read when a composite index is missing and Firestore cannot sort for us. */
const UNINDEXED_READ_CAP = 200;

/** Newest entries of a subcollection that belongs to the signed-in user. */
function readNewestOwn(uid: string, subcollection: string, limitCount: number) {
  return getDocs(
    query(
      collection(db, 'users', uid, subcollection),
      orderBy('createdAt', 'desc'),
      limit(limitCount)
    )
  );
}

/**
 * Newest records of a top-level collection filtered by owner. Needs the composite index
 * (owner field, createdAt desc) from firestore.indexes.json. If that index is not deployed yet,
 * every owned record is read and sorted here. When there are too many to be sure which are the
 * newest, the error stands and the history shows as unavailable instead of an arbitrary subset.
 */
async function readNewestByOwner(
  collectionName: string,
  ownerField: string,
  uid: string,
  limitCount: number
): Promise<ReadOnlyQuerySnapshot> {
  const owned = [collection(db, collectionName), where(ownerField, '==', uid)] as const;
  try {
    return await getDocs(query(...owned, orderBy('createdAt', 'desc'), limit(limitCount)));
  } catch (err: any) {
    if (err?.code !== 'failed-precondition') throw err;
    const all = await getDocs(query(...owned, limit(UNINDEXED_READ_CAP)));
    if (all.docs.length >= UNINDEXED_READ_CAP) throw err;
    const newest = [...all.docs]
      .sort((a, b) => toMillis(b.data()?.createdAt) - toMillis(a.data()?.createdAt))
      .slice(0, limitCount);
    return { docs: newest, metadata: all.metadata };
  }
}

const DEFAULT_READER: ReadOnlyFirestoreReader = {
  getUserDoc: uid => getDoc(doc(db, 'users', uid)),
  getPrivateFinancialDoc: uid => getDoc(doc(db, 'users', uid, 'private', 'financial')),
  getConfigDoc: () => getDoc(doc(db, 'economyConfigs', 'current')),
  getDailyActivityDoc: (uid, dayId) => getDoc(doc(db, 'users', uid, 'dailyActivity', dayId)),
  getDailyClaimDoc: (uid, dayId) => getDoc(doc(db, 'users', uid, 'dailyClaims', dayId)),
  getMonthlyClaimDoc: (uid, monthId) => getDoc(doc(db, 'users', uid, 'monthlyClaims', monthId)),
  getCampaignClaims: (uid, limitCount) =>
    getDocs(query(collection(db, 'users', uid, 'campaignClaims'), limit(limitCount))),
  getCreatorApplicationDoc: uid => getDoc(doc(db, 'creatorApplications', uid)),
  getCreatorEarningsLedger: (uid, limitCount) =>
    readNewestOwn(uid, 'creatorEarningsLedger', limitCount),
  getUserWithdrawals: (uid, limitCount) =>
    readNewestByOwner('withdrawalRequests', 'creatorUid', uid, limitCount),
  getPurchasedLedger: (uid, limitCount) => readNewestOwn(uid, 'purchasedDiamondLedger', limitCount),
  getRewardLedger: (uid, limitCount) => readNewestOwn(uid, 'rewardDiamondLedger', limitCount),
  getGiftHistory: (uid, limitCount) => readNewestOwn(uid, 'giftHistory', limitCount),
  getUserOrders: (uid, limitCount) => readNewestByOwner('diamondOrders', 'uid', uid, limitCount),
};

const DAY_MS = 24 * 60 * 60 * 1000;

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

function computeUtcDayMinusDays(dayId: string, days: number, nowMs: number): string {
  const parts = String(dayId || '').split('-').map(Number);
  if (parts.length !== 3 || parts.some(n => !Number.isFinite(n))) {
    return new Date(nowMs - days * DAY_MS).toISOString().slice(0, 10);
  }
  const [y, m, d] = parts;
  return new Date(Date.UTC(y, m - 1, d) - days * DAY_MS).toISOString().slice(0, 10);
}

function isStreakActiveUtc(lastQualifiedDayId: unknown, todayDayId: string, nowMs: number): boolean {
  if (typeof lastQualifiedDayId !== 'string' || !lastQualifiedDayId) return false;
  return (
    lastQualifiedDayId === todayDayId ||
    lastQualifiedDayId === computeUtcDayMinusDays(todayDayId, 1, nowMs)
  );
}

/** Same rules as resolveLedgersFromUserData() in server/economyEngine.ts. */
function resolveBalances(data: Record<string, any>) {
  const wholeDiamonds = (val: any) => Math.max(0, Math.floor(safeNum(val)));
  const purchased = wholeDiamonds(data.purchasedDiamondsBalance);
  const reward = wholeDiamonds(data.rewardDiamondsBalance);
  const hasLegacyField =
    typeof data.legacyDiamondsBalance === 'number' && Number.isFinite(data.legacyDiamondsBalance);
  // Before the legacy migration, the old single balance still holds the user's older Diamonds.
  const legacy =
    data.legacyMigrationDone === true || hasLegacyField
      ? wholeDiamonds(data.legacyDiamondsBalance)
      : Math.max(0, wholeDiamonds(data.diamondsBalance) - purchased - reward);
  return { purchased, reward, legacy, spendable: purchased + reward + legacy };
}

/**
 * While Firestore is unreachable, a list query does not fail: it returns whatever the local cache
 * holds, often nothing. Only a result confirmed by the server may count as data or as empty.
 */
function isServerConfirmed(snap: { metadata?: ReadOnlySnapshotMetadata }): boolean {
  return snap.metadata?.fromCache !== true;
}

async function safeReadDoc(
  fn: () => Promise<ReadOnlyDocSnapshot | null>
): Promise<{ readable: boolean; snap: ReadOnlyDocSnapshot | null }> {
  try {
    const snap = await fn();
    if (!snap || !isServerConfirmed(snap)) return { readable: false, snap: null };
    return { readable: true, snap };
  } catch {
    return { readable: false, snap: null };
  }
}

async function safeReadDocs(
  fn: () => Promise<ReadOnlyQuerySnapshot | null>
): Promise<{ readable: boolean; docs: Array<{ id: string; data: Record<string, any> }> }> {
  try {
    const snap = await fn();
    if (!snap || !isServerConfirmed(snap) || !Array.isArray(snap.docs)) {
      return { readable: false, docs: [] };
    }
    return {
      readable: true,
      docs: snap.docs.map(d => ({ id: d.id, ...(d.data() ? { data: d.data() || {} } : { data: {} }) })),
    };
  } catch {
    return { readable: false, docs: [] };
  }
}

/** Creator-visible fields only, with the payout account masked again (see payoutPrivacy.ts). */
export function sanitizeReadOnlyWithdrawal(raw: Record<string, any>): CreatorVisibleWithdrawal {
  return toCreatorVisibleWithdrawal(raw);
}

/** Creator-visible fields only, with the payout account masked again (see payoutPrivacy.ts). */
export function sanitizeReadOnlyCreatorApplication(
  uid: string,
  raw: Record<string, any>
): CreatorVisibleApplication {
  return toCreatorVisibleApplication(uid, raw);
}

/**
 * Strictly READ-ONLY fallback used ONLY when server-side Admin SDK routes return
 * `firestore_permission_denied` (Google AI Studio Starter Tier IAM limitation).
 *
 * Security invariants:
 * - Reads ONLY documents already permitted to the signed-in owner by existing firestore.rules:
 *   `users/{uid}`, `users/{uid}/private/financial`, `economyConfigs/current`,
 *   `users/{uid}/dailyActivity/{dayId}`, `users/{uid}/dailyClaims/{dayId}`,
 *   `users/{uid}/monthlyClaims/{monthId}`, and `users/{uid}/campaignClaims`.
 * - Enforces permanent withdrawal lock (`withdrawalsEnabled: false`, `payoutProvidersConfigured: false`).
 * - Performs ZERO writes, ZERO balance mutations, ZERO payment actions, and NEVER sets `isAdmin: true`.
 */
export async function fetchReadOnlyEconomySummary(
  uid: string,
  reader: ReadOnlyFirestoreReader = DEFAULT_READER,
  nowMs: number = Date.now()
): Promise<EconomySummaryResponse> {
  if (!uid || uid === 'user_current') {
    throw new Error('Sign in to view your Diamond wallet.');
  }

  const now = new Date(nowMs);
  const dayId = now.toISOString().slice(0, 10);
  const monthId = now.toISOString().slice(0, 7);

  const [
    userRes,
    privateFinRes,
    configRes,
    dailyActivityRes,
    dailyClaimRes,
    monthlyClaimRes,
    campaignClaimsRes,
  ] = await Promise.all([
    safeReadDoc(() => reader.getUserDoc(uid)),
    safeReadDoc(() => reader.getPrivateFinancialDoc(uid)),
    safeReadDoc(() => reader.getConfigDoc()),
    safeReadDoc(() => reader.getDailyActivityDoc(uid, dayId)),
    safeReadDoc(() => reader.getDailyClaimDoc(uid, dayId)),
    safeReadDoc(() => reader.getMonthlyClaimDoc(uid, monthId)),
    safeReadDocs(() => reader.getCampaignClaims(uid, 50)),
  ]);

  const userDocExists = Boolean(userRes.readable && userRes.snap?.exists());
  const privateFinExists = Boolean(privateFinRes.readable && privateFinRes.snap?.exists());
  const configExists = Boolean(configRes.readable && configRes.snap?.exists());

  const userData = userDocExists ? userRes.snap!.data() || {} : {};
  const finData = privateFinExists ? privateFinRes.snap!.data() || {} : {};
  const merged = { ...userData, ...finData };

  const cfgData = configExists ? ((configRes.snap!.data() || {}) as Partial<EconomyConfigDocument>) : {};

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
    permanentOnceEarned:
      cfgData.vipPolicy?.permanentOnceEarned ?? DEFAULT_ECONOMY_CONFIG.vipPolicy.permanentOnceEarned,
  };
  const rewardsCfg = cfgData.rewards || DEFAULT_ECONOMY_CONFIG.rewards;

  const {
    purchased: purchasedDiamondsBalance,
    reward: rewardDiamondsBalance,
    legacy: legacyDiamondsBalance,
    spendable: spendableDiamondBalance,
  } = resolveBalances(merged);
  const lifetimeEligibleSpent = safeNum(merged.lifetimeEligibleSpent);
  const holderEffectiveBalance =
    typeof merged.holderEffectiveBalance === 'number'
      ? safeNum(merged.holderEffectiveBalance)
      : purchasedDiamondsBalance;

  const evaluatedHolder = evaluateHolderLevel(holderEffectiveBalance, holderPolicy.levels);
  const evaluatedVip = evaluateVipTier(
    lifetimeEligibleSpent,
    vipPolicy.tiers,
    vipPolicy.permanentOnceEarned ? (merged.vipTier as VipTierId) : undefined
  );
  const unlockedPrivileges = Array.from(
    new Set([
      ...(evaluatedHolder.currentTier?.privileges || []),
      ...(evaluatedVip.currentTier?.privileges || []),
    ])
  );

  // Permanent withdrawal lock enforcement (must match server/withdrawalLock.ts even if Firestore config overrides)
  const lockedFeatures = {
    ...DEFAULT_ECONOMY_CONFIG.features,
    ...(cfgData.features || {}),
    withdrawalsEnabled: false,
  };
  const lockedCreatorPolicy = {
    ...DEFAULT_ECONOMY_CONFIG.creatorPolicy,
    ...(cfgData.creatorPolicy || {}),
    payoutProvidersConfigured: false,
  };

  // A private record that was read but does not exist yet is a real zero, as on the server.
  // A failed read is not, even if the user record still holds older copies of the fields.
  const privateFinancialAvailable = privateFinExists || (privateFinRes.readable && userDocExists);
  // Unmigrated legacy Diamonds live on the user record, so a total needs that record too.
  const walletBalancesAvailable =
    privateFinancialAvailable && (userDocExists || finData.legacyMigrationDone === true);

  const dailyActiveMillis =
    dailyActivityRes.readable && dailyActivityRes.snap?.exists()
      ? safeNum(dailyActivityRes.snap.data()?.activeMillis)
      : 0;
  const dailyRequiredMinutes =
    rewardsCfg.dailyRequiredMinutes ?? DEFAULT_ECONOMY_CONFIG.rewards.dailyRequiredMinutes;
  const dailyRequiredMs = dailyRequiredMinutes * 60 * 1000;
  const dailyClaimed = Boolean(dailyClaimRes.readable && dailyClaimRes.snap?.exists());
  const dailyEligible =
    dailyActivityRes.readable &&
    dailyClaimRes.readable &&
    !dailyClaimed &&
    dailyActiveMillis >= dailyRequiredMs;

  const rawStreak = Math.max(
    0,
    Math.floor(safeNum(userData.consecutiveStreakDays ?? userData.streakDays))
  );
  const streakActive = isStreakActiveUtc(userData.lastQualifiedDayId, dayId, nowMs);
  const consecutiveStreakDays = streakActive ? rawStreak : 0;

  const history: string[] = Array.isArray(userData.qualifyingDayHistory)
    ? userData.qualifyingDayHistory.filter((d: unknown): d is string => typeof d === 'string')
    : [];
  const monthlyQualifyingDays = Math.max(
    history.filter(d => d.startsWith(`${monthId}-`)).length,
    safeNum(userData.qualifyingDaysByMonth?.[monthId])
  );
  const monthlyQualifyingDaysRequired =
    rewardsCfg.monthlyQualifyingDays ?? DEFAULT_ECONOMY_CONFIG.rewards.monthlyQualifyingDays;
  const monthlyClaimed = Boolean(monthlyClaimRes.readable && monthlyClaimRes.snap?.exists());
  const monthlyEligible =
    userDocExists &&
    monthlyClaimRes.readable &&
    !monthlyClaimed &&
    monthlyQualifyingDays >= monthlyQualifyingDaysRequired;

  const weeklyConsecutiveDaysRequired =
    rewardsCfg.weeklyConsecutiveDays ?? DEFAULT_ECONOMY_CONFIG.rewards.weeklyConsecutiveDays;
  const lastQualDay =
    typeof userData.lastQualifiedDayId === 'string' && userData.lastQualifiedDayId
      ? userData.lastQualifiedDayId
      : dayId;
  const effectiveAnchor = streakActive
    ? userData.streakCycleAnchorDay ||
      computeUtcDayMinusDays(lastQualDay, Math.max(0, consecutiveStreakDays - 1), nowMs)
    : null;
  const weeklyCycleIndex = Math.floor(
    consecutiveStreakDays / Math.max(1, weeklyConsecutiveDaysRequired)
  );
  const lastWeeklyMilestone = safeNum(userData.lastWeeklyClaimStreakMilestone);
  const weeklyClaimedForCurrentStreak =
    weeklyCycleIndex > 0 &&
    Boolean(effectiveAnchor) &&
    userData.lastWeeklyClaimAnchor === effectiveAnchor &&
    lastWeeklyMilestone >= weeklyCycleIndex;
  const weeklyEligible =
    userDocExists &&
    consecutiveStreakDays >= weeklyConsecutiveDaysRequired &&
    !weeklyClaimedForCurrentStreak;

  const readOnlyAvailability: ReadOnlyAvailabilityMeta = {
    userDocAvailable: userDocExists,
    privateFinancialAvailable,
    configAvailable: configRes.readable,
    walletBalancesAvailable,
    // The permanent VIP tier is stored on the user record, the amounts behind both tiers are private.
    prestigeTierAvailable: privateFinancialAvailable && userDocExists,
    creatorStatusAvailable: userDocExists,
    creatorEarningsAvailable: privateFinancialAvailable,
    streakProgressAvailable: userDocExists,
    dailyActivityAvailable: dailyActivityRes.readable,
    dailyClaimAvailable: dailyClaimRes.readable,
    monthlyClaimAvailable: monthlyClaimRes.readable,
    campaignClaimsAvailable: campaignClaimsRes.readable,
    rewardsActivityAvailable:
      dailyActivityRes.readable &&
      dailyClaimRes.readable &&
      monthlyClaimRes.readable &&
      campaignClaimsRes.readable,
    followersCountAvailable:
      userDocExists && typeof userData.followersCount === 'number' && Number.isFinite(userData.followersCount),
  };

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
      holderLevelName: evaluatedHolder.name || String(merged.holderLevelName || 'Standard'),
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
        totalPurchasedDiamondsGifted: safeNum(
          merged.creatorPurchasedDiamondsReceived ?? merged.creatorPurchasedDiamondsGifted
        ),
        totalRewardDiamondsGifted: safeNum(
          merged.creatorRewardDiamondsReceived ?? merged.creatorRewardDiamondsGifted
        ),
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
      dailyActiveMillis,
      dailyActiveMinutes: Math.floor(dailyActiveMillis / 60_000),
      dailyRequiredMinutes,
      dailyRewardDiamonds:
        rewardsCfg.dailyRewardDiamonds ?? DEFAULT_ECONOMY_CONFIG.rewards.dailyRewardDiamonds,
      dailyClaimed,
      dailyEligible,
      consecutiveStreakDays,
      weeklyConsecutiveDaysRequired,
      weeklyRewardDiamonds:
        rewardsCfg.weeklyRewardDiamonds ?? DEFAULT_ECONOMY_CONFIG.rewards.weeklyRewardDiamonds,
      weeklyClaimedForCurrentStreak,
      weeklyEligible,
      monthlyQualifyingDays,
      monthlyQualifyingDaysRequired,
      monthlyRewardDiamonds:
        rewardsCfg.monthlyRewardDiamonds ?? DEFAULT_ECONOMY_CONFIG.rewards.monthlyRewardDiamonds,
      monthlyClaimed,
      monthlyEligible,
      qualifyingDayHistory: history.slice(-31),
      alternativeModelActive: Boolean(rewardsCfg.alternativeModel?.enabled),
      claimedCampaignIds: campaignClaimsRes.readable ? campaignClaimsRes.docs.map(d => d.id) : [],
      followersCount: safeNum(userData.followersCount),
    },
    packages:
      Array.isArray(cfgData.packages) && cfgData.packages.length > 0
        ? cfgData.packages
        : DEFAULT_ECONOMY_CONFIG.packages,
    gifts:
      Array.isArray(cfgData.gifts) && cfgData.gifts.length > 0
        ? cfgData.gifts
        : DEFAULT_ECONOMY_CONFIG.gifts,
    campaigns:
      Array.isArray(cfgData.campaigns) && cfgData.campaigns.length > 0
        ? cfgData.campaigns
        : DEFAULT_ECONOMY_CONFIG.campaigns,
    paymentProviders: getPaymentProviderAvailability({}),
    holderPolicy,
    vipPolicy,
    benefitPolicy: cfgData.benefitPolicy || DEFAULT_ECONOMY_CONFIG.benefitPolicy,
    creatorPolicy: lockedCreatorPolicy,
    features: lockedFeatures,
    configVersion: safeNum(cfgData.version) || DEFAULT_ECONOMY_CONFIG.version,
    // Always false in client-side fallback — admin views remain strictly server-verified.
    isAdmin: false,
    businessDecisions: UNRESOLVED_BUSINESS_DECISIONS,
    readOnlyAvailability,
  };
}

/**
 * Strictly READ-ONLY owner Creator Studio loader used ONLY when `/api/economy/creator/summary`
 * is blocked by Starter Tier Admin SDK IAM (`firestore_permission_denied`).
 * Reads ONLY owner-permitted paths under existing firestore.rules:
 * - `creatorApplications/{uid}` (`isOwner(uid)`)
 * - `users/{uid}/creatorEarningsLedger` (`isOwner(uid)`)
 * - `withdrawalRequests` filtered by `creatorUid == uid` (redacted with strict allowlist)
 */
export async function fetchReadOnlyCreatorStudioSummary(
  uid: string,
  reader: ReadOnlyFirestoreReader = DEFAULT_READER,
  limitCount: number = 25
): Promise<ReadOnlyCreatorStudioSummary> {
  if (!uid || uid === 'user_current') {
    return {
      application: null,
      applicationAvailable: false,
      earningsHistory: [],
      earningsHistoryAvailable: false,
      withdrawals: [],
      withdrawalsAvailable: false,
    };
  }

  const safeLimit = Math.min(50, Math.max(5, Math.floor(limitCount)));
  const [appRes, earningsRes, withdrawalsRes] = await Promise.all([
    safeReadDoc(() => reader.getCreatorApplicationDoc(uid)),
    safeReadDocs(() => reader.getCreatorEarningsLedger(uid, safeLimit)),
    safeReadDocs(() => reader.getUserWithdrawals(uid, safeLimit)),
  ]);

  const rawAppData = appRes.readable && appRes.snap?.exists() ? appRes.snap.data() || {} : null;
  const application =
    rawAppData && (!rawAppData.uid || rawAppData.uid === uid)
      ? sanitizeReadOnlyCreatorApplication(uid, rawAppData)
      : null;

  const earningsHistory = earningsRes.readable
    ? sortDescByCreatedAt(
        earningsRes.docs
          .filter(d => !d.data.creatorUid || d.data.creatorUid === uid)
          .map(d => ({ id: d.id, ...d.data } as CreatorEarningLedgerEntry))
      )
    : [];

  const withdrawals = withdrawalsRes.readable
    ? sortDescByCreatedAt(
        withdrawalsRes.docs
          .filter(d => d.data.creatorUid === uid)
          .map(d => sanitizeReadOnlyWithdrawal({ id: d.id, ...d.data }))
      )
    : [];

  return {
    application,
    applicationAvailable: appRes.readable,
    earningsHistory,
    earningsHistoryAvailable: earningsRes.readable,
    withdrawals,
    withdrawalsAvailable: withdrawalsRes.readable,
  };
}

/**
 * Strictly READ-ONLY owner ledger loader used ONLY when `/api/economy/ledger`
 * is blocked by Starter Tier Admin SDK IAM (`firestore_permission_denied`).
 * Uses existing owner-only `allow list` rules (zero rule changes, zero writes).
 */
export async function fetchReadOnlyEconomyLedger(
  uid: string,
  limitCount: number = 40,
  reader: ReadOnlyFirestoreReader = DEFAULT_READER
): Promise<EconomyLedgerResponse> {
  if (!uid || uid === 'user_current') {
    return {
      purchasedLedger: [],
      rewardLedger: [],
      creatorLedger: [],
      giftHistory: [],
      orders: [],
      withdrawals: [],
      availability: {
        purchasedLedger: false,
        rewardLedger: false,
        creatorLedger: false,
        giftHistory: false,
        orders: false,
        withdrawals: false,
      },
    };
  }
  const safeLimit = Math.min(100, Math.max(5, Math.floor(limitCount)));
  const readCol = async <T extends { id: string; createdAt?: any }>(
    fn: (() => Promise<ReadOnlyQuerySnapshot | null>) | undefined
  ): Promise<{ readable: boolean; items: T[] }> => {
    if (!fn) return { readable: false, items: [] };
    const res = await safeReadDocs(fn);
    return {
      readable: res.readable,
      items: sortDescByCreatedAt(res.docs.map(d => ({ id: d.id, ...d.data } as T))),
    };
  };

  const [purchasedLedger, rewardLedger, creatorLedger, giftHistory, orders, withdrawals] =
    await Promise.all([
      readCol<PurchasedDiamondLedgerEntry>(() =>
        (reader.getPurchasedLedger || DEFAULT_READER.getPurchasedLedger!)(uid, safeLimit)
      ),
      readCol<RewardDiamondLedgerEntry>(() =>
        (reader.getRewardLedger || DEFAULT_READER.getRewardLedger!)(uid, safeLimit)
      ),
      readCol<CreatorEarningLedgerEntry>(() => reader.getCreatorEarningsLedger(uid, safeLimit)),
      readCol<GiftTransactionRecord>(() =>
        (reader.getGiftHistory || DEFAULT_READER.getGiftHistory!)(uid, safeLimit)
      ),
      readCol<PaymentOrder>(() =>
        (reader.getUserOrders || DEFAULT_READER.getUserOrders!)(uid, Math.min(30, safeLimit))
      ),
      readCol<Record<string, any> & { id: string }>(() =>
        reader.getUserWithdrawals(uid, Math.min(30, safeLimit))
      ),
    ]);

  return {
    purchasedLedger: purchasedLedger.items,
    rewardLedger: rewardLedger.items,
    creatorLedger: creatorLedger.items.filter(c => !c.creatorUid || c.creatorUid === uid),
    giftHistory: giftHistory.items,
    orders: orders.items.filter(o => o.uid === uid),
    withdrawals: withdrawals.items
      .filter(w => w.creatorUid === uid)
      .map(w => sanitizeReadOnlyWithdrawal(w)),
    availability: {
      purchasedLedger: purchasedLedger.readable,
      rewardLedger: rewardLedger.readable,
      creatorLedger: creatorLedger.readable,
      giftHistory: giftHistory.readable,
      orders: orders.readable,
      withdrawals: withdrawals.readable,
    },
  };
}
