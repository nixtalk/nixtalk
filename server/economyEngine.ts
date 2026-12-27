import crypto from 'crypto';
import { FieldValue } from 'firebase-admin/firestore';
import {
  DEFAULT_ECONOMY_CONFIG,
  UNRESOLVED_BUSINESS_DECISIONS,
  computeEffectiveHolderBalance,
  evaluateHolderLevel,
  evaluateVipTier,
  getPaymentProviderAvailability,
  isVipRankSufficient,
  resolveGiftDiscountPct,
} from '../src/lib/economyConfig';
import {
  ACADEMY_COURSE_IDS,
  findGrammarTopicById,
  findSkillTopicById,
  findThirtyDayPlanById,
} from '../src/lib/englishAcademyCurriculum';
import { EXAM_PREP_TRACKS } from '../src/lib/examPrepCurriculum';
import { assertPatchKeepsCreatorTerms } from './creatorTermsLock';
import {
  assertPatchKeepsWithdrawalsLocked,
  assertPayoutDetailsVisible,
  assertWithdrawalsUnlocked,
  lockWithdrawalSettings,
} from './withdrawalLock';
import type {
  CreatorApplication,
  CreatorEarningLedgerEntry,
  CreatorEarningsSummary,
  CreatorStatus,
  CurrencyCode,
  EconomyAnalyticsSnapshot,
  EconomyConfigDocument,
  EconomySummaryResponse,
  GiftCatalogItem,
  GiftOrderAllocation,
  GiftTransactionRecord,
  HolderCalculationMethod,
  HolderLevelTier,
  PaymentOrder,
  PaymentOrderStatus,
  PaymentProviderId,
  PrestigeDisplaySettings,
  PurchasedOrderLot,
  RewardProgressSummary,
  VipTierDefinition,
  VipTierId,
  WalletBalancesSummary,
  WithdrawalRequest,
  WithdrawalStatus,
} from '../src/types/economy';

export const ALLOWED_ACTIVITY_SESSION_TYPES = new Set([
  'voice_room',
  'app',
  'learning',
  'practice',
]);
export const MAX_ACTIVITY_HEARTBEAT_DELTA_MS = 90 * 1000;
const BOOTSTRAPPED_OWNER_ADMIN_EMAIL = 'zaidkhahhsbq7w@gmail.com';
const MICRO_CENTS_PER_CENT = 10_000;
const DAY_MS = 24 * 60 * 60 * 1000;

const DEV_EPHEMERAL_PAYOUT_KEY = crypto.randomBytes(32);

const PLACEHOLDER_PAYOUT_KEYS = new Set([
  'changeme',
  'secret',
  'dev-secret',
  'test-secret',
  'payout-encryption-key',
  'your-secret-here',
  'replace-with-32-byte-random-hex-secret',
]);

export const PRIVATE_FINANCIAL_FIELDS = [
  'purchasedDiamondsBalance',
  'rewardDiamondsBalance',
  'legacyDiamondsBalance',
  'spendableDiamondBalance',
  'diamondsBalance',
  'legacyMigrationDone',
  'lifetimeEligibleSpent',
  'holderEffectiveBalance',
  'creatorAvailableEarningsCents',
  'creatorPendingEarningsCents',
  'creatorPendingSubCentMicros',
  'creatorAvailableSubCentMicros',
  'creatorReservedEarningsCents',
  'creatorPaidEarningsCents',
  'creatorReversedEarningsCents',
  'creatorAdjustedEarningsCents',
  'creatorRecoveryDebtCents',
  'creatorGiftsReceivedCount',
  'creatorPurchasedDiamondsReceived',
  'creatorRewardDiamondsReceived',
  'purchasedOrderLots',
  'refundDebtDiamonds',
  'accountStanding',
  'activeSessionState',
  'activeSessionsMap',
  'lastGlobalTimeCreditAtMs',
  'privateFinancialMigrated',
] as const;

export function createEconomyError(
  statusCode: number,
  message: string,
  code?: string
): Error & { statusCode: number; code?: string } {
  const err: any = new Error(message);
  err.statusCode = statusCode;
  if (code) err.code = code;
  return err;
}

export function isValidId(raw: unknown): raw is string {
  return typeof raw === 'string' && /^[a-zA-Z0-9_-]{3,128}$/.test(raw.trim());
}

export function getUtcDayId(nowMs: number): string {
  return new Date(nowMs).toISOString().split('T')[0];
}

export function getUtcMonthId(nowMs: number): string {
  return getUtcDayId(nowMs).slice(0, 7);
}

export function getPreviousUtcDayId(dayId: string): string {
  return computeUtcDayMinusDays(dayId, 1);
}

export function computeUtcDayMinusDays(dayId: string, days: number): string {
  const parts = String(dayId || '').split('-').map(Number);
  if (parts.length !== 3 || parts.some(n => !Number.isFinite(n))) {
    return getUtcDayId(Date.now() - days * DAY_MS);
  }
  const [y, m, d] = parts;
  const targetMs = Date.UTC(y, m - 1, d) - days * DAY_MS;
  return new Date(targetMs).toISOString().split('T')[0];
}

export function isStreakStillActive(lastQualifiedDayId: unknown, todayDayId: string): boolean {
  if (typeof lastQualifiedDayId !== 'string' || !lastQualifiedDayId) return false;
  return lastQualifiedDayId === todayDayId || lastQualifiedDayId === getPreviousUtcDayId(todayDayId);
}

export function toMillis(val: any): number {
  if (!val) return 0;
  if (typeof val === 'number' && Number.isFinite(val)) return val;
  if (typeof val === 'string') {
    const parsed = Date.parse(val);
    return Number.isFinite(parsed) ? parsed : 0;
  }
  if (typeof val?.toMillis === 'function') {
    return val.toMillis();
  }
  if (typeof val?.seconds === 'number') {
    return val.seconds * 1000;
  }
  return 0;
}

export function maskDestination(raw: string): string {
  const trimmed = String(raw || '').trim();
  if (trimmed.length <= 4) return '****';
  return `${'*'.repeat(Math.max(4, trimmed.length - 4))}${trimmed.slice(-4)}`;
}

// =====================================================================
// PAYOUT ENCRYPTION KEY & DESTINATION VALIDATION (H4)
// =====================================================================

export function isValidPayoutEncryptionKey(raw?: string | null): boolean {
  if (typeof raw !== 'string') return false;
  const trimmed = raw.trim();
  if (trimmed.length < 32) return false;
  const lower = trimmed.toLowerCase();
  if (PLACEHOLDER_PAYOUT_KEYS.has(lower)) return false;
  if (lower.includes('replace-with') || lower.includes('placeholder') || lower.includes('changeme')) {
    return false;
  }
  if (new Set(trimmed).size < 6) return false;
  return true;
}

export function resolvePayoutEncryptionKey(
  rawOverride?: string | null,
  isProductionOverride?: boolean
): Buffer {
  const isProd = isProductionOverride ?? process.env.NODE_ENV === 'production';
  const raw = rawOverride !== undefined ? rawOverride : process.env.PAYOUT_ENCRYPTION_KEY;

  if (isProd && !isValidPayoutEncryptionKey(raw)) {
    throw createEconomyError(
      503,
      'PAYOUT_ENCRYPTION_KEY must be configured with a strong secret (>= 32 non-placeholder characters) in production.',
      'payout_encryption_unconfigured'
    );
  }

  if (typeof raw === 'string' && raw.trim().length > 0) {
    if (!isValidPayoutEncryptionKey(raw)) {
      throw createEconomyError(
        500,
        'PAYOUT_ENCRYPTION_KEY is weak or invalid (minimum 32 non-placeholder characters).',
        'invalid_payout_encryption_key'
      );
    }
    const trimmed = raw.trim();
    if (/^[0-9a-fA-F]{64}$/.test(trimmed)) {
      return Buffer.from(trimmed, 'hex');
    }
    const b64 = Buffer.from(trimmed, 'base64');
    if (b64.length === 32 && b64.toString('base64').replace(/=+$/, '') === trimmed.replace(/=+$/, '')) {
      return b64;
    }
    return crypto.createHash('sha256').update(trimmed, 'utf8').digest();
  }

  return DEV_EPHEMERAL_PAYOUT_KEY;
}

export function encryptPayoutDestination(
  plaintext: string,
  opts?: { keyOverride?: string | null; isProduction?: boolean }
): { ciphertext: string; iv: string; authTag: string; keyVersion: number } {
  const key = resolvePayoutEncryptionKey(opts?.keyOverride, opts?.isProduction);
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const encrypted = Buffer.concat([cipher.update(plaintext, 'utf8'), cipher.final()]);
  const authTag = cipher.getAuthTag();
  return {
    ciphertext: encrypted.toString('base64'),
    iv: iv.toString('base64'),
    authTag: authTag.toString('base64'),
    keyVersion: 1,
  };
}

export function decryptPayoutDestination(
  blob: { ciphertext: string; iv: string; authTag: string },
  opts?: { keyOverride?: string | null; isProduction?: boolean }
): string {
  const key = resolvePayoutEncryptionKey(opts?.keyOverride, opts?.isProduction);
  const decipher = crypto.createDecipheriv(
    'aes-256-gcm',
    key,
    Buffer.from(blob.iv, 'base64')
  );
  decipher.setAuthTag(Buffer.from(blob.authTag, 'base64'));
  const decrypted = Buffer.concat([
    decipher.update(Buffer.from(blob.ciphertext, 'base64')),
    decipher.final(),
  ]);
  return decrypted.toString('utf8');
}

export function validatePayoutDestination(payoutMethod: string, payoutDestination: string): string {
  const trimmed = String(payoutDestination || '').trim();
  if (trimmed.length < 6 || trimmed.length > 160) {
    throw createEconomyError(
      400,
      'Payout destination must be between 6 and 160 characters.',
      'invalid_payout_destination'
    );
  }
  if (/[\u0000-\u001F\u007F<>]/.test(trimmed)) {
    throw createEconomyError(
      400,
      'Payout destination contains disallowed characters.',
      'invalid_payout_destination'
    );
  }
  const methodLower = String(payoutMethod || '').toLowerCase();
  if (methodLower.includes('jazzcash') || methodLower.includes('easypaisa')) {
    const digits = trimmed.replace(/[^0-9+]/g, '');
    if (digits.length < 9 || digits.length > 16) {
      throw createEconomyError(
        400,
        'Mobile wallet payout destination must be a valid mobile account number.',
        'invalid_payout_destination'
      );
    }
  } else if (methodLower.includes('paypal') || methodLower.includes('payoneer') || methodLower.includes('wise')) {
    if (!trimmed.includes('@') && trimmed.replace(/[^a-zA-Z0-9_-]/g, '').length < 6) {
      throw createEconomyError(
        400,
        'International wallet payout destination must be a valid email or account ID.',
        'invalid_payout_destination'
      );
    }
  } else {
    const clean = trimmed.replace(/[\s-]/g, '');
    if (!/^[a-zA-Z0-9_.@+]{6,160}$/.test(clean)) {
      throw createEconomyError(
        400,
        'Bank/IBAN payout destination format is invalid.',
        'invalid_payout_destination'
      );
    }
  }
  return trimmed;
}

// =====================================================================
// AUTH & PRIVATE FINANCIAL SEPARATION HELPERS (H3)
// =====================================================================

export async function isAuthorizedAdmin(
  db: any,
  authUser: { uid: string; decoded?: Record<string, any> }
): Promise<boolean> {
  const decoded = authUser.decoded || {};
  if (decoded.admin === true || decoded.role === 'admin' || decoded.role === 'super_admin') {
    return true;
  }
  const email = typeof decoded.email === 'string' ? decoded.email.trim().toLowerCase() : '';
  const emailVerified = decoded.email_verified === true;
  if (email && emailVerified) {
    const envAdmins = String(process.env.ADMIN_EMAILS || '')
      .split(',')
      .map(s => s.trim().toLowerCase())
      .filter(Boolean);
    if (email === BOOTSTRAPPED_OWNER_ADMIN_EMAIL || envAdmins.includes(email)) {
      return true;
    }
  }
  if (db) {
    try {
      const adminSnap = await db.doc(`admins/${authUser.uid}`).get();
      if (adminSnap.exists && adminSnap.data()?.active === true) {
        return true;
      }
    } catch {
      // deny on lookup failure
    }
  }
  return false;
}

/**
 * Every signed-in user can read economyConfigs/current, so it never names an admin's email.
 * The admin-only economyAuditLogs record keeps it.
 */
function removeAdminEmailFromConfig(config: Record<string, any>): void {
  delete config.updatedByEmail;
}

export async function getEffectiveEconomyConfig(db: any): Promise<EconomyConfigDocument> {
  if (!db) return lockWithdrawalSettings(DEFAULT_ECONOMY_CONFIG);
  try {
    const snap = await db.doc('economyConfigs/current').get();
    if (!snap.exists) {
      return lockWithdrawalSettings(DEFAULT_ECONOMY_CONFIG);
    }
    const raw = snap.data() || {};
    return lockWithdrawalSettings({
      ...DEFAULT_ECONOMY_CONFIG,
      ...raw,
      features: { ...DEFAULT_ECONOMY_CONFIG.features, ...(raw.features || {}) },
      rewards: {
        ...DEFAULT_ECONOMY_CONFIG.rewards,
        ...(raw.rewards || {}),
        alternativeModel: {
          ...DEFAULT_ECONOMY_CONFIG.rewards.alternativeModel,
          ...(raw.rewards?.alternativeModel || {}),
        },
      },
      holderPolicy: {
        ...DEFAULT_ECONOMY_CONFIG.holderPolicy,
        ...(raw.holderPolicy || {}),
        levels: Array.isArray(raw.holderPolicy?.levels)
          ? raw.holderPolicy.levels
          : DEFAULT_ECONOMY_CONFIG.holderPolicy.levels,
      },
      vipPolicy: {
        ...DEFAULT_ECONOMY_CONFIG.vipPolicy,
        ...(raw.vipPolicy || {}),
        tiers: Array.isArray(raw.vipPolicy?.tiers)
          ? raw.vipPolicy.tiers
          : DEFAULT_ECONOMY_CONFIG.vipPolicy.tiers,
      },
      benefitPolicy: {
        ...DEFAULT_ECONOMY_CONFIG.benefitPolicy,
        ...(raw.benefitPolicy || {}),
      },
      creatorPolicy: {
        ...DEFAULT_ECONOMY_CONFIG.creatorPolicy,
        ...(raw.creatorPolicy || {}),
      },
      packages: Array.isArray(raw.packages) ? raw.packages : DEFAULT_ECONOMY_CONFIG.packages,
      campaigns: Array.isArray(raw.campaigns) ? raw.campaigns : DEFAULT_ECONOMY_CONFIG.campaigns,
      gifts: Array.isArray(raw.gifts) ? raw.gifts : DEFAULT_ECONOMY_CONFIG.gifts,
      restrictedCountries: Array.isArray(raw.restrictedCountries)
        ? raw.restrictedCountries
        : DEFAULT_ECONOMY_CONFIG.restrictedCountries,
    });
  } catch {
    return lockWithdrawalSettings(DEFAULT_ECONOMY_CONFIG);
  }
}

export function getPrivateFinancialRef(db: any, uid: string) {
  return db.doc(`users/${uid}/private/financial`);
}

export function mergePublicAndPrivateFinancialData(
  publicData: Record<string, any> = {},
  privateData?: Record<string, any> | null
): Record<string, any> {
  if (!privateData) return { ...publicData };
  return {
    ...publicData,
    ...privateData,
  };
}

export async function readUserAndFinancialData(
  reader: { get: (ref: any) => Promise<any> },
  db: any,
  uid: string
): Promise<{
  userDoc: any;
  finDoc: any;
  publicData: Record<string, any>;
  privateData: Record<string, any>;
  mergedData: Record<string, any>;
}> {
  const userRef = db.doc(`users/${uid}`);
  const finRef = getPrivateFinancialRef(db, uid);
  const [userDoc, finDoc] = await Promise.all([reader.get(userRef), reader.get(finRef)]);
  const publicData = userDoc.exists ? userDoc.data() || {} : {};
  const privateData = finDoc.exists ? finDoc.data() || {} : {};
  return {
    userDoc,
    finDoc,
    publicData,
    privateData,
    mergedData: mergePublicAndPrivateFinancialData(publicData, finDoc.exists ? privateData : null),
  };
}

function buildPublicCleanupPatch(publicData: Record<string, any>): Record<string, any> {
  const patch: Record<string, any> = {};
  for (const key of PRIVATE_FINANCIAL_FIELDS) {
    if (key in publicData) {
      patch[key] = FieldValue.delete();
    }
  }
  return patch;
}

function applySplitWrites(
  tx: any,
  db: any,
  uid: string,
  publicData: Record<string, any>,
  publicPatch: Record<string, any>,
  privatePatch: Record<string, any>
) {
  const userRef = db.doc(`users/${uid}`);
  const finRef = getPrivateFinancialRef(db, uid);

  const cleanup = buildPublicCleanupPatch(publicData);
  const migratedFromPublic: Record<string, any> = {};
  if (Object.keys(cleanup).length > 0) {
    for (const privKey of PRIVATE_FINANCIAL_FIELDS) {
      if (privKey in publicData && !(privKey in privatePatch)) {
        migratedFromPublic[privKey] = publicData[privKey];
      }
    }
    if (publicData.legacyMigrationDone !== true && 'diamondsBalance' in publicData) {
      const resolved = resolveLedgersFromUserData(publicData);
      if (!('purchasedDiamondsBalance' in privatePatch) && !('purchasedDiamondsBalance' in migratedFromPublic)) {
        migratedFromPublic.purchasedDiamondsBalance = resolved.purchased;
      }
      if (!('rewardDiamondsBalance' in privatePatch) && !('rewardDiamondsBalance' in migratedFromPublic)) {
        migratedFromPublic.rewardDiamondsBalance = resolved.reward;
      }
      if (!('legacyDiamondsBalance' in privatePatch) && !('legacyDiamondsBalance' in migratedFromPublic)) {
        migratedFromPublic.legacyDiamondsBalance = resolved.legacy;
      }
      if (!('spendableDiamondBalance' in privatePatch) && !('spendableDiamondBalance' in migratedFromPublic)) {
        migratedFromPublic.spendableDiamondBalance = resolved.spendable;
      }
      if (!('diamondsBalance' in privatePatch)) {
        migratedFromPublic.diamondsBalance = resolved.spendable;
      }
      if (!('legacyMigrationDone' in privatePatch)) {
        migratedFromPublic.legacyMigrationDone = true;
      }
    }
  }

  const finalPublicPatch: Record<string, any> = {
    ...cleanup,
    ...publicPatch,
    updatedAt: FieldValue.serverTimestamp(),
  };
  for (const privKey of PRIVATE_FINANCIAL_FIELDS) {
    if (!(privKey in publicData) && privKey in finalPublicPatch) {
      delete finalPublicPatch[privKey];
    }
  }

  const mergedPrivateWrite = {
    ...migratedFromPublic,
    ...privatePatch,
  };
  if (Object.keys(mergedPrivateWrite).length > 0) {
    tx.set(
      finRef,
      {
        uid,
        privateFinancialMigrated: true,
        ...mergedPrivateWrite,
        updatedAt: FieldValue.serverTimestamp(),
      },
      { merge: true }
    );
  }
  tx.update(userRef, finalPublicPatch);
}

export interface ResolvedLedgers {
  purchased: number;
  reward: number;
  legacy: number;
  spendable: number;
  lifetimeEligibleSpent: number;
  needsLegacyMigration: boolean;
}

export function resolveLedgersFromUserData(userData: Record<string, any> = {}): ResolvedLedgers {
  const purchased =
    typeof userData.purchasedDiamondsBalance === 'number' && Number.isFinite(userData.purchasedDiamondsBalance)
      ? Math.max(0, Math.floor(userData.purchasedDiamondsBalance))
      : 0;
  const reward =
    typeof userData.rewardDiamondsBalance === 'number' && Number.isFinite(userData.rewardDiamondsBalance)
      ? Math.max(0, Math.floor(userData.rewardDiamondsBalance))
      : 0;

  let legacy = 0;
  const migrated = userData.legacyMigrationDone === true;
  if (migrated) {
    legacy =
      typeof userData.legacyDiamondsBalance === 'number' && Number.isFinite(userData.legacyDiamondsBalance)
        ? Math.max(0, Math.floor(userData.legacyDiamondsBalance))
        : 0;
  } else {
    const rawTotal =
      typeof userData.diamondsBalance === 'number' && Number.isFinite(userData.diamondsBalance)
        ? Math.max(0, Math.floor(userData.diamondsBalance))
        : 0;
    const explicitLegacy =
      typeof userData.legacyDiamondsBalance === 'number' && Number.isFinite(userData.legacyDiamondsBalance)
        ? Math.max(0, Math.floor(userData.legacyDiamondsBalance))
        : null;
    legacy = explicitLegacy !== null ? explicitLegacy : Math.max(0, rawTotal - purchased - reward);
  }

  const lifetimeEligibleSpent =
    typeof userData.lifetimeEligibleSpent === 'number' && Number.isFinite(userData.lifetimeEligibleSpent)
      ? Math.max(0, Math.floor(userData.lifetimeEligibleSpent))
      : 0;

  return {
    purchased,
    reward,
    legacy,
    spendable: purchased + reward + legacy,
    lifetimeEligibleSpent,
    needsLegacyMigration: !migrated,
  };
}

export function resolveCreatorEarningsFromUserData(userData: Record<string, any> = {}): CreatorEarningsSummary {
  return {
    pendingCents: Math.max(0, Math.floor(Number(userData.creatorPendingEarningsCents || 0))),
    pendingMicroCents: Math.max(0, Math.floor(Number(userData.creatorPendingSubCentMicros || 0))),
    availableCents: Math.max(0, Math.floor(Number(userData.creatorAvailableEarningsCents || 0))),
    reservedWithdrawalCents: Math.max(0, Math.floor(Number(userData.creatorReservedEarningsCents || 0))),
    paidCents: Math.max(0, Math.floor(Number(userData.creatorPaidEarningsCents || 0))),
    adjustedCents: Math.floor(Number(userData.creatorAdjustedEarningsCents || 0)),
    reversedCents: Math.max(0, Math.floor(Number(userData.creatorReversedEarningsCents || 0))),
    recoveryDebtCents: Math.max(0, Math.floor(Number(userData.creatorRecoveryDebtCents || 0))),
    totalGiftsReceivedCount: Math.max(0, Math.floor(Number(userData.creatorGiftsReceivedCount || 0))),
    totalPurchasedDiamondsGifted: Math.max(0, Math.floor(Number(userData.creatorPurchasedDiamondsReceived || 0))),
    totalRewardDiamondsGifted: Math.max(0, Math.floor(Number(userData.creatorRewardDiamondsReceived || 0))),
  };
}

export function resolvePrestigeSettings(userData: Record<string, any> = {}): PrestigeDisplaySettings {
  const s = userData.prestigeSettings || {};
  return {
    showHolderBadge: s.showHolderBadge !== false,
    showVipBadge: s.showVipBadge !== false,
    showCreatorBadge: s.showCreatorBadge !== false,
    showVerifiedBadge: s.showVerifiedBadge !== false,
    showPrivateBalanceOnProfile: s.showPrivateBalanceOnProfile === true,
  };
}

// =====================================================================
// DETERMINISTIC BOUNDED ROLLING HOLDER WINDOW (H1)
// =====================================================================

function getHolderWindowSize(method: HolderCalculationMethod): number {
  if (method === 'rolling_14d_avg') return 14;
  if (method === 'monthly_snapshot') return 30;
  return 7;
}

export async function resolveHolderWindowSnapshots(params: {
  db: any;
  uid: string;
  method: HolderCalculationMethod;
  todayDayId: string;
  overrideTodayBalance?: number;
  tx?: any;
}): Promise<number[]> {
  const { db, uid, method, todayDayId, overrideTodayBalance, tx } = params;
  const windowSize = getHolderWindowSize(method);
  const dayIds: string[] = [];
  for (let i = windowSize - 1; i >= 0; i--) {
    dayIds.push(computeUtcDayMinusDays(todayDayId, i));
  }
  const oldestDayId = dayIds[0];

  try {
    const col = db.collection(`users/${uid}/holderSnapshots`);
    let docs: any[] = [];
    if (typeof col.orderBy === 'function') {
      const q = col.orderBy('dayId', 'desc').limit(windowSize + 15);
      const snap = tx ? await tx.get(q) : await q.get();
      docs = snap.docs || [];
    } else {
      const snap = await col.get();
      docs = snap.docs || [];
    }

    const byDay = new Map<string, number>();
    let anchorBeforeWindow: { dayId: string; balance: number } | null = null;

    for (const d of docs) {
      const data = d.data() || {};
      const dId = String(data.dayId || d.id || '');
      if (!/^\d{4}-\d{2}-\d{2}$/.test(dId)) continue;
      const bal = Math.max(0, Math.floor(Number(data.purchasedDiamondsBalance || 0)));
      if (dId < oldestDayId) {
        if (!anchorBeforeWindow || dId > anchorBeforeWindow.dayId) {
          anchorBeforeWindow = { dayId: dId, balance: bal };
        }
      } else if (dId <= todayDayId) {
        byDay.set(dId, bal);
      }
    }

    if (overrideTodayBalance !== undefined) {
      byDay.set(todayDayId, Math.max(0, Math.floor(overrideTodayBalance)));
    }

    let running = anchorBeforeWindow ? anchorBeforeWindow.balance : 0;
    const series: number[] = [];
    for (const dId of dayIds) {
      if (byDay.has(dId)) {
        running = byDay.get(dId)!;
      }
      series.push(running);
    }
    return series;
  } catch {
    if (overrideTodayBalance !== undefined) {
      const arr = new Array(windowSize).fill(0);
      arr[windowSize - 1] = Math.max(0, Math.floor(overrideTodayBalance));
      return arr;
    }
    return [];
  }
}

export function buildWalletUpdateFields(params: {
  userData: Record<string, any>;
  nextPurchased: number;
  nextReward: number;
  nextLegacy: number;
  nextLifetimeEligibleSpent?: number;
  snapshotBalances: number[];
  config: EconomyConfigDocument;
  allowVipDowngrade?: boolean;
}) {
  const {
    userData,
    nextPurchased,
    nextReward,
    nextLegacy,
    snapshotBalances,
    config,
    allowVipDowngrade = false,
  } = params;
  if (nextPurchased < 0 || nextReward < 0 || nextLegacy < 0) {
    throw createEconomyError(400, 'Insufficient Diamond balance for this operation.', 'insufficient_balance');
  }
  const spendable = nextPurchased + nextReward + nextLegacy;
  const nextLifetime =
    params.nextLifetimeEligibleSpent !== undefined
      ? Math.max(0, Math.floor(params.nextLifetimeEligibleSpent))
      : Math.max(0, Math.floor(Number(userData.lifetimeEligibleSpent || 0)));

  const effectiveHolderBalance = computeEffectiveHolderBalance(
    nextPurchased,
    snapshotBalances,
    config.holderPolicy.calculationMethod,
    config.holderPolicy.windowDenominatorMode
  );
  const holderEval = evaluateHolderLevel(effectiveHolderBalance, config.holderPolicy.levels);
  const existingVipTier = (userData.vipTier as VipTierId) || 'none';
  const vipEval = evaluateVipTier(
    nextLifetime,
    config.vipPolicy.tiers,
    allowVipDowngrade || !config.vipPolicy.permanentOnceEarned ? undefined : existingVipTier
  );

  const publicPatch: Record<string, any> = {
    holderLevel: holderEval.level,
    holderLevelName: holderEval.name,
    vipTier: vipEval.id,
    vipTierName: vipEval.name,
  };

  const privatePatch: Record<string, any> = {
    purchasedDiamondsBalance: nextPurchased,
    rewardDiamondsBalance: nextReward,
    legacyDiamondsBalance: nextLegacy,
    spendableDiamondBalance: spendable,
    diamondsBalance: spendable,
    legacyMigrationDone: true,
    lifetimeEligibleSpent: nextLifetime,
    holderEffectiveBalance: effectiveHolderBalance,
  };

  return {
    publicPatch,
    privatePatch,
    holderLevel: holderEval.level,
    holderLevelName: holderEval.name,
    vipTier: vipEval.id,
    vipTierName: vipEval.name,
    effectiveHolderBalance,
    spendable,
  };
}

// =====================================================================
// 1. ACTIVITY HEARTBEAT & DAILY / WEEKLY / MONTHLY REWARD ENGINE
// =====================================================================

export async function recordActivityHeartbeat(params: {
  db: any;
  userId: string;
  action: 'start' | 'heartbeat' | 'stop';
  sessionId: string;
  sessionType: string;
  nowMs: number;
  withLock: <T>(key: string, fn: () => Promise<T>) => Promise<T>;
}) {
  const { db, userId, action, sessionId, sessionType, nowMs, withLock } = params;
  if (!ALLOWED_ACTIVITY_SESSION_TYPES.has(sessionType)) {
    throw createEconomyError(400, 'Invalid activity sessionType.', 'invalid_session_type');
  }
  if (!isValidId(sessionId)) {
    throw createEconomyError(400, 'Invalid activity sessionId.', 'invalid_session_id');
  }

  const config = await getEffectiveEconomyConfig(db);
  const dailyRequiredMs = Math.max(1, config.rewards.dailyRequiredMinutes) * 60 * 1000;
  const dayId = getUtcDayId(nowMs);
  const monthId = getUtcMonthId(nowMs);
  const activityRef = db.doc(`users/${userId}/dailyActivity/${dayId}`);

  return withLock<{
    dayId: string;
    activeMillis: number;
    addedMillis: number;
    requiredMillis: number;
    eligible: boolean;
  }>(`activity:${userId}`, () =>
    db.runTransaction(async (tx: any) => {
      const [{ userDoc, publicData, mergedData }, activityDoc] = await Promise.all([
        readUserAndFinancialData(tx, db, userId),
        tx.get(activityRef),
      ]);
      if (!userDoc.exists) {
        throw createEconomyError(404, 'User profile not found.', 'user_not_found');
      }
      const existingAct = activityDoc.exists ? activityDoc.data() || {} : {};
      const prevActiveMillis =
        typeof existingAct.activeMillis === 'number' && Number.isFinite(existingAct.activeMillis)
          ? Math.max(0, existingAct.activeMillis)
          : 0;

      const prevSessionsMap: Record<string, any> = {
        ...(mergedData.activeSessionsMap && typeof mergedData.activeSessionsMap === 'object'
          ? mergedData.activeSessionsMap
          : {}),
      };
      // Prune stale sessions older than 6 hours
      for (const [k, s] of Object.entries(prevSessionsMap)) {
        if (!s || nowMs - Number(s.lastHeartbeatAtMs || 0) > 6 * 60 * 60 * 1000) {
          delete prevSessionsMap[k];
        }
      }

      const legacyUserSession = mergedData.activeSessionState || null;
      const matchedMapEntry = prevSessionsMap[sessionId];
      const isSessionMatchInMap = Boolean(matchedMapEntry?.active);
      const isSessionMatchOnUser =
        Boolean(legacyUserSession?.active) && legacyUserSession?.sessionId === sessionId;
      const isSessionMatchOnAct =
        Boolean(existingAct.sessionActive) && existingAct.activeSessionId === sessionId;

      let addedMillis = 0;

      if (action === 'start') {
        addedMillis = 0;
      } else {
        if (!isSessionMatchInMap && !isSessionMatchOnUser && !isSessionMatchOnAct) {
          throw createEconomyError(
            400,
            'No active session found for this sessionId. Call start before sending heartbeats.',
            'session_not_active'
          );
        }
        const prevHeartbeatMs = isSessionMatchInMap
          ? Number(matchedMapEntry.lastHeartbeatAtMs || 0)
          : isSessionMatchOnUser
          ? Number(legacyUserSession.lastHeartbeatAtMs || 0)
          : Number(existingAct.lastHeartbeatAtMs || 0);

        if (prevHeartbeatMs > 0 && nowMs > prevHeartbeatMs) {
          const rawSessionDelta = Math.min(nowMs - prevHeartbeatMs, MAX_ACTIVITY_HEARTBEAT_DELTA_MS);
          const lastGlobalCreditAtMs = Number(mergedData.lastGlobalTimeCreditAtMs || 0);
          if (lastGlobalCreditAtMs > 0 && lastGlobalCreditAtMs < nowMs) {
            // Prevent parallel sessions (e.g. voice_room + learning) from double-counting elapsed wall-clock time
            addedMillis = Math.min(rawSessionDelta, nowMs - lastGlobalCreditAtMs);
          } else if (lastGlobalCreditAtMs >= nowMs) {
            addedMillis = 0;
          } else {
            addedMillis = rawSessionDelta;
          }
        }
      }

      if (action === 'stop') {
        delete prevSessionsMap[sessionId];
      } else {
        prevSessionsMap[sessionId] = {
          sessionId,
          sessionType,
          active: true,
          startedAtMs:
            action === 'start'
              ? nowMs
              : Number(matchedMapEntry?.startedAtMs || legacyUserSession?.startedAtMs || nowMs),
          lastHeartbeatAtMs: nowMs,
        };
      }

      const anyRemainingActive = Object.values(prevSessionsMap).some((s: any) => Boolean(s?.active));
      const nextActiveMillis = prevActiveMillis + addedMillis;
      const qualifiedToday = nextActiveMillis >= dailyRequiredMs;
      const wasQualifiedBefore = existingAct.qualified === true;

      tx.set(
        activityRef,
        {
          dayId,
          monthId,
          userId,
          activeMillis: nextActiveMillis,
          lastHeartbeatAtMs: nowMs,
          lastAction: action,
          sessionActive: anyRemainingActive,
          activeSessionId: action === 'stop' ? null : sessionId,
          lastSessionId: sessionId,
          lastSessionType: sessionType,
          qualified: qualifiedToday,
          ...(qualifiedToday && !wasQualifiedBefore ? { qualifiedAtMs: nowMs } : {}),
          updatedAt: FieldValue.serverTimestamp(),
        },
        { merge: true }
      );

      const publicUpdates: Record<string, any> = {
        isOnline: anyRemainingActive,
        lastActiveAt: FieldValue.serverTimestamp(),
        lastSeenMs: nowMs,
      };
      const privateUpdates: Record<string, any> = {
        activeSessionsMap: prevSessionsMap,
        activeSessionState: {
          sessionId,
          sessionType,
          active: action !== 'stop',
          startedAtMs:
            action === 'start'
              ? nowMs
              : Number(matchedMapEntry?.startedAtMs || legacyUserSession?.startedAtMs || nowMs),
          lastHeartbeatAtMs: nowMs,
        },
      };

      if (addedMillis > 0) {
        publicUpdates.totalActiveTimeMillis = FieldValue.increment(addedMillis);
        privateUpdates.lastGlobalTimeCreditAtMs = nowMs;
      }

      // Atomically advance qualifying day streak & monthly count when crossing daily threshold (C1)
      if (qualifiedToday && !wasQualifiedBefore) {
        const prevHistory: string[] = Array.isArray(publicData.qualifyingDayHistory)
          ? publicData.qualifyingDayHistory
          : [];
        const nextHistorySet = new Set(prevHistory);
        nextHistorySet.add(dayId);
        const nextHistory = Array.from(nextHistorySet).sort().slice(-90);

        const yesterdayId = getPreviousUtcDayId(dayId);
        const lastQualifiedDayId = publicData.lastQualifiedDayId || null;
        const prevStreak = Math.max(0, Math.floor(Number(publicData.consecutiveStreakDays || publicData.streakDays || 0)));

        let nextStreak = 1;
        let nextAnchorDay = dayId;
        let resetWeeklyClaim = true;

        if (lastQualifiedDayId === dayId) {
          nextStreak = Math.max(1, prevStreak);
          nextAnchorDay =
            publicData.streakCycleAnchorDay || computeUtcDayMinusDays(dayId, Math.max(0, nextStreak - 1));
          resetWeeklyClaim = false;
        } else if (lastQualifiedDayId === yesterdayId) {
          nextStreak = prevStreak + 1;
          nextAnchorDay =
            publicData.streakCycleAnchorDay ||
            computeUtcDayMinusDays(yesterdayId, Math.max(0, prevStreak - 1));
          resetWeeklyClaim = false;
        } else {
          // Streak broken or brand new -> reset anchor and weekly claim milestone so user can earn future cycles!
          nextStreak = 1;
          nextAnchorDay = dayId;
          resetWeeklyClaim = true;
        }

        const monthlyMap = { ...(publicData.qualifyingDaysByMonth || {}) };
        monthlyMap[monthId] = nextHistory.filter(d => d.startsWith(`${monthId}-`)).length;

        publicUpdates.lastQualifiedDayId = dayId;
        publicUpdates.consecutiveStreakDays = nextStreak;
        publicUpdates.streakDays = nextStreak;
        publicUpdates.streakCycleAnchorDay = nextAnchorDay;
        publicUpdates.qualifyingDayHistory = nextHistory;
        publicUpdates.qualifyingDaysByMonth = monthlyMap;
        if (resetWeeklyClaim) {
          publicUpdates.lastWeeklyClaimAnchor = null;
          publicUpdates.lastWeeklyClaimStreakMilestone = 0;
        }
      }

      applySplitWrites(tx, db, userId, publicData, publicUpdates, privateUpdates);

      return {
        dayId,
        activeMillis: nextActiveMillis,
        addedMillis,
        requiredMillis: dailyRequiredMs,
        eligible: qualifiedToday,
      };
    })
  );
}

export async function claimDailyReward(params: {
  db: any;
  userId: string;
  nowMs: number;
  withLock: <T>(key: string, fn: () => Promise<T>) => Promise<T>;
}) {
  const { db, userId, nowMs, withLock } = params;
  const config = await getEffectiveEconomyConfig(db);
  if (!config.features.rewardsEnabled) {
    throw createEconomyError(403, 'Rewards are currently disabled by configuration.', 'rewards_disabled');
  }
  if (config.rewards.alternativeModel.enabled) {
    throw createEconomyError(
      409,
      'Alternative reward schedule is active; primary daily 5-Diamond claim is paused to prevent stacking.',
      'alternative_model_active'
    );
  }

  const dailyRequiredMs = Math.max(1, config.rewards.dailyRequiredMinutes) * 60 * 1000;
  const rewardAmount = config.rewards.dailyRewardDiamonds;
  const dayId = getUtcDayId(nowMs);
  const monthId = getUtcMonthId(nowMs);
  const claimRef = db.doc(`users/${userId}/dailyClaims/${dayId}`);
  const activityRef = db.doc(`users/${userId}/dailyActivity/${dayId}`);

  const snapshotBalances = await resolveHolderWindowSnapshots({
    db,
    uid: userId,
    method: config.holderPolicy.calculationMethod,
    todayDayId: dayId,
  });

  return withLock<{
    diamondsEarned: number;
    rewardDiamondsBalance: number;
    dayId: string;
  }>(`daily_claim:${userId}:${dayId}`, () =>
    db.runTransaction(async (tx: any) => {
      const [{ userDoc, publicData, mergedData }, claimDoc, activityDoc] = await Promise.all([
        readUserAndFinancialData(tx, db, userId),
        tx.get(claimRef),
        tx.get(activityRef),
      ]);

      if (!userDoc.exists) {
        throw createEconomyError(404, 'User profile not found.');
      }
      if (claimDoc.exists) {
        throw createEconomyError(409, 'Already claimed reward today', 'already_claimed');
      }

      const serverActiveMillis = activityDoc.exists ? Number(activityDoc.data()?.activeMillis || 0) : 0;
      if (!Number.isFinite(serverActiveMillis) || serverActiveMillis < dailyRequiredMs) {
        const minsRecorded = Math.floor(Math.max(0, serverActiveMillis || 0) / 60_000);
        throw createEconomyError(
          400,
          `Insufficient verified active time today (${minsRecorded}/${config.rewards.dailyRequiredMinutes} mins recorded).`,
          'insufficient_activity'
        );
      }

      const ledgers = resolveLedgersFromUserData(mergedData);
      const nextReward = ledgers.reward + rewardAmount;
      const walletPatch = buildWalletUpdateFields({
        userData: mergedData,
        nextPurchased: ledgers.purchased,
        nextReward,
        nextLegacy: ledgers.legacy,
        snapshotBalances,
        config,
      });

      const prevHistory: string[] = Array.isArray(publicData.qualifyingDayHistory)
        ? publicData.qualifyingDayHistory
        : [];
      const nextHistorySet = new Set(prevHistory);
      nextHistorySet.add(dayId);
      const nextHistory = Array.from(nextHistorySet).sort().slice(-90);
      const monthlyMap = { ...(publicData.qualifyingDaysByMonth || {}) };
      monthlyMap[monthId] = nextHistory.filter(d => d.startsWith(`${monthId}-`)).length;

      const prevStreak = Math.max(0, Math.floor(Number(publicData.consecutiveStreakDays || publicData.streakDays || 0)));
      const publicUpdates: Record<string, any> = {
        ...walletPatch.publicPatch,
        lastQualifiedDayId: dayId,
        qualifyingDayHistory: nextHistory,
        qualifyingDaysByMonth: monthlyMap,
      };

      if (publicData.lastQualifiedDayId !== dayId) {
        const yesterdayId = getPreviousUtcDayId(dayId);
        if (publicData.lastQualifiedDayId === yesterdayId) {
          const nextStreak = prevStreak + 1;
          publicUpdates.consecutiveStreakDays = nextStreak;
          publicUpdates.streakDays = nextStreak;
          publicUpdates.streakCycleAnchorDay =
            publicData.streakCycleAnchorDay ||
            computeUtcDayMinusDays(yesterdayId, Math.max(0, prevStreak - 1));
        } else {
          // Streak was broken -> reset cleanly to 1 and new cycle anchor (C1)
          publicUpdates.consecutiveStreakDays = 1;
          publicUpdates.streakDays = 1;
          publicUpdates.streakCycleAnchorDay = dayId;
          publicUpdates.lastWeeklyClaimAnchor = null;
          publicUpdates.lastWeeklyClaimStreakMilestone = 0;
        }
      }

      const txRef = db.collection(`users/${userId}/transactions`).doc();
      const rewardLedgerRef = db.collection(`users/${userId}/rewardDiamondLedger`).doc();

      tx.set(claimRef, {
        dayId,
        userId,
        verifiedActiveMillis: serverActiveMillis,
        diamondsEarned: rewardAmount,
        configVersion: config.version,
        claimedAt: FieldValue.serverTimestamp(),
      });
      tx.set(rewardLedgerRef, {
        id: rewardLedgerRef.id,
        uid: userId,
        kind: 'daily_activity',
        amount: rewardAmount,
        balanceAfter: nextReward,
        claimId: dayId,
        description: `Daily engagement reward (${config.rewards.dailyRequiredMinutes}+ mins verified active usage)`,
        createdAt: FieldValue.serverTimestamp(),
      });
      tx.set(txRef, {
        id: txRef.id,
        userId,
        amount: rewardAmount,
        type: 'daily_activity',
        ledger: 'reward',
        description: `Daily activity reward for ${config.rewards.dailyRequiredMinutes}+ mins of practice`,
        timestamp: FieldValue.serverTimestamp(),
      });

      applySplitWrites(tx, db, userId, publicData, publicUpdates, walletPatch.privatePatch);

      return { diamondsEarned: rewardAmount, rewardDiamondsBalance: nextReward, dayId };
    })
  );
}

export async function claimWeeklyStreakReward(params: {
  db: any;
  userId: string;
  nowMs: number;
  withLock: <T>(key: string, fn: () => Promise<T>) => Promise<T>;
}) {
  const { db, userId, nowMs, withLock } = params;
  const config = await getEffectiveEconomyConfig(db);
  if (!config.features.rewardsEnabled) {
    throw createEconomyError(403, 'Rewards are currently disabled.', 'rewards_disabled');
  }
  if (config.rewards.alternativeModel.enabled) {
    throw createEconomyError(409, 'Alternative reward model is active; primary weekly reward paused.', 'alternative_model_active');
  }

  const requiredDays = Math.max(1, config.rewards.weeklyConsecutiveDays);
  const rewardAmount = config.rewards.weeklyRewardDiamonds;
  const todayDayId = getUtcDayId(nowMs);
  const snapshotBalances = await resolveHolderWindowSnapshots({
    db,
    uid: userId,
    method: config.holderPolicy.calculationMethod,
    todayDayId,
  });

  return withLock<{
    diamondsEarned: number;
    rewardDiamondsBalance: number;
    claimId: string;
  }>(`weekly_claim:${userId}`, () =>
    db.runTransaction(async (tx: any) => {
      const { userDoc, publicData, mergedData } = await readUserAndFinancialData(tx, db, userId);
      if (!userDoc.exists) {
        throw createEconomyError(404, 'User profile not found.');
      }

      const rawStreak = Math.max(
        0,
        Math.floor(Number(publicData.consecutiveStreakDays || publicData.streakDays || 0))
      );
      const streakActive = isStreakStillActive(publicData.lastQualifiedDayId, todayDayId);
      const currentStreak = streakActive ? rawStreak : 0;

      if (currentStreak < requiredDays) {
        throw createEconomyError(
          400,
          `Requires ${requiredDays} consecutive qualifying active days (currently ${currentStreak}/${requiredDays}).`,
          'insufficient_streak'
        );
      }

      const cycleIndex = Math.floor(currentStreak / requiredDays);
      const lastQualDay =
        typeof publicData.lastQualifiedDayId === 'string' && publicData.lastQualifiedDayId
          ? publicData.lastQualifiedDayId
          : todayDayId;
      const streakCycleStartDay =
        publicData.streakCycleAnchorDay ||
        computeUtcDayMinusDays(lastQualDay, Math.max(0, currentStreak - 1));

      const claimKey = `streak_${streakCycleStartDay}_cycle_${cycleIndex}`;
      const claimRef = db.doc(`users/${userId}/weeklyClaims/${claimKey}`);
      const claimDoc = await tx.get(claimRef);
      const lastClaimedCycle = Number(publicData.lastWeeklyClaimStreakMilestone || 0);

      if (
        claimDoc.exists ||
        (publicData.lastWeeklyClaimAnchor === streakCycleStartDay && lastClaimedCycle >= cycleIndex)
      ) {
        throw createEconomyError(
          409,
          'Weekly streak reward already claimed for this 7-day period.',
          'already_claimed'
        );
      }

      const ledgers = resolveLedgersFromUserData(mergedData);
      const nextReward = ledgers.reward + rewardAmount;
      const walletPatch = buildWalletUpdateFields({
        userData: mergedData,
        nextPurchased: ledgers.purchased,
        nextReward,
        nextLegacy: ledgers.legacy,
        snapshotBalances,
        config,
      });

      const rewardLedgerRef = db.collection(`users/${userId}/rewardDiamondLedger`).doc();
      const txRef = db.collection(`users/${userId}/transactions`).doc();

      tx.set(claimRef, {
        id: claimKey,
        userId,
        consecutiveStreakDays: currentStreak,
        cycleIndex,
        streakCycleStartDay,
        diamondsEarned: rewardAmount,
        claimedAt: FieldValue.serverTimestamp(),
      });
      tx.set(rewardLedgerRef, {
        id: rewardLedgerRef.id,
        uid: userId,
        kind: 'weekly_streak',
        amount: rewardAmount,
        balanceAfter: nextReward,
        claimId: claimKey,
        description: `Weekly streak reward (${requiredDays} consecutive qualifying days)`,
        createdAt: FieldValue.serverTimestamp(),
      });
      tx.set(txRef, {
        id: txRef.id,
        userId,
        amount: rewardAmount,
        type: 'weekly_streak',
        ledger: 'reward',
        description: `Weekly ${requiredDays}-day streak reward`,
        timestamp: FieldValue.serverTimestamp(),
      });

      applySplitWrites(
        tx,
        db,
        userId,
        publicData,
        {
          ...walletPatch.publicPatch,
          streakCycleAnchorDay: streakCycleStartDay,
          lastWeeklyClaimAnchor: streakCycleStartDay,
          lastWeeklyClaimStreakMilestone: cycleIndex,
        },
        walletPatch.privatePatch
      );

      return { diamondsEarned: rewardAmount, rewardDiamondsBalance: nextReward, claimId: claimKey };
    })
  );
}

export async function claimMonthlyEngagementReward(params: {
  db: any;
  userId: string;
  nowMs: number;
  withLock: <T>(key: string, fn: () => Promise<T>) => Promise<T>;
}) {
  const { db, userId, nowMs, withLock } = params;
  const config = await getEffectiveEconomyConfig(db);
  if (!config.features.rewardsEnabled) {
    throw createEconomyError(403, 'Rewards are currently disabled.', 'rewards_disabled');
  }
  if (config.rewards.alternativeModel.enabled) {
    throw createEconomyError(409, 'Alternative reward model is active; primary monthly reward paused.', 'alternative_model_active');
  }

  const requiredDays = Math.max(1, config.rewards.monthlyQualifyingDays);
  const rewardAmount = config.rewards.monthlyRewardDiamonds;
  const dayId = getUtcDayId(nowMs);
  const monthId = getUtcMonthId(nowMs);
  const snapshotBalances = await resolveHolderWindowSnapshots({
    db,
    uid: userId,
    method: config.holderPolicy.calculationMethod,
    todayDayId: dayId,
  });

  return withLock<{
    diamondsEarned: number;
    rewardDiamondsBalance: number;
    monthId: string;
  }>(`monthly_claim:${userId}:${monthId}`, () =>
    db.runTransaction(async (tx: any) => {
      const claimRef = db.doc(`users/${userId}/monthlyClaims/${monthId}`);
      const [{ userDoc, publicData, mergedData }, claimDoc] = await Promise.all([
        readUserAndFinancialData(tx, db, userId),
        tx.get(claimRef),
      ]);

      if (!userDoc.exists) {
        throw createEconomyError(404, 'User profile not found.');
      }
      if (claimDoc.exists) {
        throw createEconomyError(409, `Monthly reward already claimed for ${monthId}.`, 'already_claimed');
      }

      const history: string[] = Array.isArray(publicData.qualifyingDayHistory)
        ? publicData.qualifyingDayHistory
        : [];
      const historyCountForMonth = history.filter(d => typeof d === 'string' && d.startsWith(`${monthId}-`)).length;
      const recordedMonthCount = Number(publicData.qualifyingDaysByMonth?.[monthId] || 0);
      const qualifyingDaysCount = Math.max(historyCountForMonth, recordedMonthCount);

      if (qualifyingDaysCount < requiredDays) {
        throw createEconomyError(
          400,
          `Requires ${requiredDays} qualifying active days in ${monthId} (${qualifyingDaysCount}/${requiredDays} recorded).`,
          'insufficient_monthly_days'
        );
      }

      const ledgers = resolveLedgersFromUserData(mergedData);
      const nextReward = ledgers.reward + rewardAmount;
      const walletPatch = buildWalletUpdateFields({
        userData: mergedData,
        nextPurchased: ledgers.purchased,
        nextReward,
        nextLegacy: ledgers.legacy,
        snapshotBalances,
        config,
      });

      const rewardLedgerRef = db.collection(`users/${userId}/rewardDiamondLedger`).doc();
      const txRef = db.collection(`users/${userId}/transactions`).doc();

      tx.set(claimRef, {
        monthId,
        userId,
        qualifyingDaysCount,
        diamondsEarned: rewardAmount,
        claimedAt: FieldValue.serverTimestamp(),
      });
      tx.set(rewardLedgerRef, {
        id: rewardLedgerRef.id,
        uid: userId,
        kind: 'monthly_engagement',
        amount: rewardAmount,
        balanceAfter: nextReward,
        claimId: monthId,
        description: `Monthly engagement reward (${qualifyingDaysCount}/${requiredDays} qualifying days in ${monthId})`,
        createdAt: FieldValue.serverTimestamp(),
      });
      tx.set(txRef, {
        id: txRef.id,
        userId,
        amount: rewardAmount,
        type: 'monthly_engagement',
        ledger: 'reward',
        description: `Monthly reward for ${monthId}`,
        timestamp: FieldValue.serverTimestamp(),
      });

      applySplitWrites(tx, db, userId, publicData, walletPatch.publicPatch, walletPatch.privatePatch);

      return { diamondsEarned: rewardAmount, rewardDiamondsBalance: nextReward, monthId };
    })
  );
}

export async function claimFollowerSingleBonus(params: {
  db: any;
  followerUid: string;
  targetUserId: string;
  withLock: <T>(key: string, fn: () => Promise<T>) => Promise<T>;
}) {
  const { db, followerUid, targetUserId, withLock } = params;
  const config = await getEffectiveEconomyConfig(db);
  const bonusAmount = config.rewards.followerSingleBonusDiamonds;
  const dayId = getUtcDayId(Date.now());
  const snapshotBalances = await resolveHolderWindowSnapshots({
    db,
    uid: targetUserId,
    method: config.holderPolicy.calculationMethod,
    todayDayId: dayId,
  });

  const rewardKey = `follower_${followerUid}`;
  const rewardRef = db.doc(`users/${targetUserId}/followerRewards/${rewardKey}`);
  const followingRef = db.doc(`users/${followerUid}/following/${targetUserId}`);
  const followerRecordRef = db.doc(`users/${targetUserId}/followers/${followerUid}`);
  const targetBlockedFollowerRef = db.doc(`users/${targetUserId}/blocks/${followerUid}`);
  const followerBlockedTargetRef = db.doc(`users/${followerUid}/blocks/${targetUserId}`);

  await withLock(`follower_reward:${targetUserId}:${followerUid}`, () =>
    db.runTransaction(async (tx: any) => {
      const [
        { userDoc: targetUserDoc, publicData: targetPublicData, mergedData: targetMergedData },
        rewardDoc,
        followingDoc,
        followerDoc,
        targetBlockedDoc,
        followerBlockedDoc,
      ] = await Promise.all([
        readUserAndFinancialData(tx, db, targetUserId),
        tx.get(rewardRef),
        tx.get(followingRef),
        tx.get(followerRecordRef),
        tx.get(targetBlockedFollowerRef),
        tx.get(followerBlockedTargetRef),
      ]);

      if (!targetUserDoc.exists) {
        throw createEconomyError(404, 'Target user not found.');
      }
      if (targetBlockedDoc.exists || followerBlockedDoc.exists) {
        throw createEconomyError(403, 'Follower reward is not allowed between blocked users.');
      }
      if (rewardDoc.exists) {
        throw createEconomyError(409, 'Reward already claimed for this follower', 'already_claimed');
      }
      if (!followingDoc.exists || !followerDoc.exists) {
        throw createEconomyError(400, 'No valid follow relationship found');
      }

      const ledgers = resolveLedgersFromUserData(targetMergedData);
      const nextReward = ledgers.reward + bonusAmount;
      const walletPatch = buildWalletUpdateFields({
        userData: targetMergedData,
        nextPurchased: ledgers.purchased,
        nextReward,
        nextLegacy: ledgers.legacy,
        snapshotBalances,
        config,
      });

      const txRef = db.collection(`users/${targetUserId}/transactions`).doc();
      const rewardLedgerRef = db.collection(`users/${targetUserId}/rewardDiamondLedger`).doc();

      tx.set(rewardRef, {
        followerUid,
        targetUserId,
        diamondsEarned: bonusAmount,
        createdAt: FieldValue.serverTimestamp(),
      });
      tx.set(rewardLedgerRef, {
        id: rewardLedgerRef.id,
        uid: targetUserId,
        kind: 'follower_reward',
        amount: bonusAmount,
        balanceAfter: nextReward,
        claimId: rewardKey,
        description: 'Bonus Reward Diamond for gaining a new follower',
        createdAt: FieldValue.serverTimestamp(),
      });
      tx.set(txRef, {
        id: txRef.id,
        userId: targetUserId,
        amount: bonusAmount,
        type: 'follower_reward',
        ledger: 'reward',
        description: 'Bonus Diamond for gaining a new follower',
        timestamp: FieldValue.serverTimestamp(),
      });
      applySplitWrites(tx, db, targetUserId, targetPublicData, walletPatch.publicPatch, walletPatch.privatePatch);
    })
  );

  return { diamondsEarned: bonusAmount };
}

export async function syncUserFollowCounts(params: {
  db: any;
  userId: string;
  targetUserId?: string;
}) {
  const { db, userId, targetUserId } = params;
  const uidsToSync = Array.from(new Set([userId, ...(targetUserId && isValidId(targetUserId) ? [targetUserId] : [])]));

  const results: Record<string, { followersCount: number; followingCount: number }> = {};
  for (const uid of uidsToSync) {
    const userRef = db.doc(`users/${uid}`);
    const userSnap = await userRef.get();
    if (!userSnap.exists) continue;
    const [followersSnap, followingSnap] = await Promise.all([
      db.collection(`users/${uid}/followers`).get(),
      db.collection(`users/${uid}/following`).get(),
    ]);
    const followersCount = followersSnap.size;
    const followingCount = followingSnap.size;
    await userRef.update({
      followersCount,
      followingCount,
      updatedAt: FieldValue.serverTimestamp(),
    });
    results[uid] = { followersCount, followingCount };
  }
  return results;
}

// =====================================================================
// VERIFIED SHARES & VERIFIED LEARNING LESSONS (C4-B, M2)
// =====================================================================

export function isValidAuthoritativeCurriculumLesson(courseId: string, lessonId: string): boolean {
  if (!isValidId(courseId) || !isValidId(lessonId)) return false;
  if (courseId === ACADEMY_COURSE_IDS.grammar) {
    return Boolean(findGrammarTopicById(lessonId));
  }
  if (courseId === ACADEMY_COURSE_IDS.program30Day) {
    return Boolean(findThirtyDayPlanById(lessonId));
  }
  if (
    courseId === ACADEMY_COURSE_IDS.speaking ||
    courseId === ACADEMY_COURSE_IDS.writing ||
    courseId === ACADEMY_COURSE_IDS.listening ||
    courseId === ACADEMY_COURSE_IDS.reading
  ) {
    const match = findSkillTopicById(lessonId);
    return Boolean(match && match.module.courseId === courseId);
  }
  if (courseId.startsWith('academy_en_exam_')) {
    const trackId = courseId.slice('academy_en_exam_'.length) as keyof typeof EXAM_PREP_TRACKS;
    const track = EXAM_PREP_TRACKS[trackId];
    if (!track) return false;
    return track.stages.some((stage: any) => stage.id === lessonId);
  }
  return false;
}

export async function recordVerifiedLessonCompletion(params: {
  db: any;
  userId: string;
  courseId: string;
  lessonId: string;
  totalQuestions: number;
  correctCount: number;
  durationSeconds?: number;
  nowMs: number;
}) {
  const { db, userId, courseId, lessonId, totalQuestions, correctCount, durationSeconds = 60, nowMs } = params;

  if (!isValidAuthoritativeCurriculumLesson(courseId, lessonId)) {
    throw createEconomyError(
      400,
      'Unrecognized courseId or lessonId in authoritative NixTalk curriculum.',
      'invalid_curriculum_lesson'
    );
  }

  if (!Number.isInteger(totalQuestions) || totalQuestions < 2 || totalQuestions > 100) {
    throw createEconomyError(400, 'Invalid quiz totalQuestions (minimum 2 questions).', 'invalid_quiz_evidence');
  }
  if (!Number.isInteger(correctCount) || correctCount < 0 || correctCount > totalQuestions) {
    throw createEconomyError(400, 'Invalid quiz correctCount.', 'invalid_quiz_evidence');
  }
  const score = Math.round((correctCount / totalQuestions) * 100);
  if (score < 70) {
    throw createEconomyError(
      400,
      `Lesson mastery requires at least 70% accuracy (${score}% achieved).`,
      'insufficient_lesson_score'
    );
  }

  const lessonKey = `${courseId}_${lessonId}`;
  if (!isValidId(lessonKey)) {
    throw createEconomyError(400, 'Invalid lesson verification key.');
  }

  const verifiedRef = db.doc(`users/${userId}/verifiedLessons/${lessonKey}`);
  const existing = await verifiedRef.get();
  if (existing.exists) {
    return { verified: true, duplicate: true, lessonKey, score };
  }

  await verifiedRef.set({
    id: lessonKey,
    userId,
    courseId,
    lessonId,
    score,
    totalQuestions,
    correctCount,
    durationSeconds: Math.max(10, Math.min(3600, Math.floor(Number(durationSeconds || 60)))),
    verifiedAtMs: nowMs,
    verifiedAt: FieldValue.serverTimestamp(),
  });

  return { verified: true, duplicate: false, lessonKey, score };
}

export async function recordVerifiedShareEvent(params: {
  db: any;
  userId: string;
  shareType: 'person' | 'group';
  targetId: string;
  conversationId?: string;
  roomId?: string;
  nowMs: number;
}) {
  const { db, userId, shareType, targetId, conversationId, roomId, nowMs } = params;
  if (!isValidId(targetId)) {
    throw createEconomyError(400, 'Invalid share targetId.', 'invalid_target');
  }
  if (shareType === 'person' && targetId === userId) {
    throw createEconomyError(400, 'Self-shares do not qualify.', 'self_share_rejected');
  }

  let verifiedEvidence: Record<string, any> = {};

  if (shareType === 'person') {
    const sortedPair = [userId, targetId].sort();
    const fallbackPairConvId = `${sortedPair[0]}_${sortedPair[1]}`;
    const convIdToCheck = isValidId(conversationId) ? conversationId : fallbackPairConvId;

    const [targetDoc, blockedByTarget, blockedTarget, convDoc, roomInvDoc] = await Promise.all([
      db.doc(`users/${targetId}`).get(),
      db.doc(`users/${targetId}/blocks/${userId}`).get(),
      db.doc(`users/${userId}/blocks/${targetId}`).get(),
      db.doc(`conversations/${convIdToCheck}`).get(),
      isValidId(roomId) ? db.doc(`rooms/${roomId}`).get() : Promise.resolve(null),
    ]);
    if (!targetDoc.exists) {
      throw createEconomyError(404, 'Shared recipient user not found.', 'target_not_found');
    }
    if (blockedByTarget.exists || blockedTarget.exists) {
      throw createEconomyError(403, 'Cannot earn share rewards with blocked users.', 'blocked');
    }

    // Require genuine share evidence (an existing direct conversation with target + recent invite/activity, or room invite proof)
    const convParticipants: string[] = convDoc.exists && Array.isArray(convDoc.data()?.participantUids)
      ? convDoc.data().participantUids
      : [];
    const hasConvProof =
      convDoc.exists &&
      convDoc.data()?.isGroup !== true &&
      convParticipants.includes(userId) &&
      convParticipants.includes(targetId);

    let hasRoomProof = false;
    if (roomInvDoc && roomInvDoc.exists) {
      const rData = roomInvDoc.data() || {};
      const members = new Set<string>([
        rData.hostUserId,
        rData.currentHostUid,
        ...(rData.coHostUids || []),
        ...(rData.moderatorUids || []),
        ...(rData.speakerUids || []),
        ...(rData.listenerUids || []),
      ].filter(Boolean));
      const invitedUids = new Set<string>(
        Array.isArray(rData.invitedListenerUids) ? rData.invitedListenerUids.filter(Boolean) : []
      );
      if (members.has(userId)) {
        if (members.has(targetId) || invitedUids.has(targetId)) {
          hasRoomProof = true;
        } else {
          // Verify explicit room invitation sent from sender to target
          try {
            const invCol = db.collection(`users/${targetId}/roomInvitations`);
            if (typeof invCol.where === 'function') {
              const q = invCol.where('roomId', '==', roomId).where('fromUid', '==', userId).limit(1);
              const invSnap = await q.get();
              hasRoomProof = !invSnap.empty;
            } else {
              const invSnap = await invCol.get();
              hasRoomProof = (invSnap.docs || []).some((d: any) => {
                const data = d.data() || {};
                return data.roomId === roomId && (data.fromUid === userId || data.inviterUid === userId);
              });
            }
          } catch {
            hasRoomProof = false;
          }
        }
      }
    }

    if (!hasConvProof && !hasRoomProof) {
      throw createEconomyError(
        400,
        'Verified person share requires an active invite conversation or verified room invitation.',
        'share_evidence_missing'
      );
    }

    verifiedEvidence = {
      evidenceType: hasConvProof ? 'direct_conversation_invite' : 'room_invite',
      conversationId: hasConvProof ? convIdToCheck : undefined,
      roomId: roomId || undefined,
    };
  } else {
    const groupDoc = await db.doc(`conversations/${targetId}`).get();
    if (!groupDoc.exists || groupDoc.data()?.isGroup !== true) {
      throw createEconomyError(404, 'Eligible group conversation not found.', 'group_not_found');
    }
    const members: string[] = Array.isArray(groupDoc.data()?.participantUids)
      ? groupDoc.data().participantUids
      : [];
    if (!members.includes(userId)) {
      throw createEconomyError(403, 'You must be a member of the group to share.', 'not_group_member');
    }
    verifiedEvidence = {
      evidenceType: 'group_conversation_share',
      conversationId: targetId,
      ...(roomId ? { roomId } : {}),
    };
  }

  const shareKey = `${shareType}_${targetId}`;
  const shareRef = db.doc(`users/${userId}/verifiedShares/${shareKey}`);
  const existing = await shareRef.get();
  if (existing.exists) {
    return { recorded: false, duplicate: true, shareKey };
  }
  await shareRef.set({
    id: shareKey,
    userId,
    shareType,
    targetId,
    ...verifiedEvidence,
    createdAtMs: nowMs,
    createdAt: FieldValue.serverTimestamp(),
  });
  return { recorded: true, duplicate: false, shareKey };
}

export async function claimGrowthCampaignReward(params: {
  db: any;
  userId: string;
  campaignId: string;
  nowMs: number;
  withLock: <T>(key: string, fn: () => Promise<T>) => Promise<T>;
}) {
  const { db, userId, campaignId, nowMs, withLock } = params;
  const config = await getEffectiveEconomyConfig(db);
  if (!config.features.campaignsEnabled) {
    throw createEconomyError(403, 'Growth campaigns are currently disabled.', 'campaigns_disabled');
  }
  const campaign = config.campaigns.find(c => c.id === campaignId && c.active);
  if (!campaign) {
    throw createEconomyError(404, 'Active campaign not found.', 'campaign_not_found');
  }

  // Re-verify server-authoritative evidence (C4-B: learning_milestone reads server-only verifiedLessons!)
  let verifiedProgressCount = 0;
  if (campaign.category === 'follower_milestone') {
    const followersSnap = await db.collection(`users/${userId}/followers`).get();
    verifiedProgressCount = followersSnap.size;
  } else if (campaign.category === 'share_people') {
    const sharesSnap = await db.collection(`users/${userId}/verifiedShares`).get();
    verifiedProgressCount = sharesSnap.docs.filter((d: any) => d.data()?.shareType === 'person').length;
  } else if (campaign.category === 'share_groups') {
    const sharesSnap = await db.collection(`users/${userId}/verifiedShares`).get();
    verifiedProgressCount = sharesSnap.docs.filter((d: any) => d.data()?.shareType === 'group').length;
  } else if (campaign.category === 'learning_milestone') {
    const verifiedLessonsSnap = await db.collection(`users/${userId}/verifiedLessons`).get();
    verifiedProgressCount = verifiedLessonsSnap.size;
  } else {
    throw createEconomyError(400, 'Campaign requires server-verified referral or event completion.', 'verification_required');
  }

  if (verifiedProgressCount < campaign.threshold) {
    throw createEconomyError(
      400,
      `Campaign requirement not yet met (${verifiedProgressCount}/${campaign.threshold}).`,
      'campaign_requirement_unmet'
    );
  }

  const snapshotBalances = await resolveHolderWindowSnapshots({
    db,
    uid: userId,
    method: config.holderPolicy.calculationMethod,
    todayDayId: getUtcDayId(nowMs),
  });

  return withLock<{
    campaignId: string;
    diamondsEarned: number;
    rewardDiamondsBalance: number;
  }>(`campaign_claim:${userId}:${campaignId}`, () =>
    db.runTransaction(async (tx: any) => {
      const claimRef = db.doc(`users/${userId}/campaignClaims/${campaignId}`);
      const [{ userDoc, publicData, mergedData }, claimDoc] = await Promise.all([
        readUserAndFinancialData(tx, db, userId),
        tx.get(claimRef),
      ]);

      if (!userDoc.exists) {
        throw createEconomyError(404, 'User profile not found.');
      }
      if (claimDoc.exists) {
        throw createEconomyError(409, 'Campaign reward already claimed.', 'already_claimed');
      }

      const ledgers = resolveLedgersFromUserData(mergedData);
      const nextReward = ledgers.reward + campaign.rewardDiamonds;
      const walletPatch = buildWalletUpdateFields({
        userData: mergedData,
        nextPurchased: ledgers.purchased,
        nextReward,
        nextLegacy: ledgers.legacy,
        snapshotBalances,
        config,
      });

      const rewardLedgerRef = db.collection(`users/${userId}/rewardDiamondLedger`).doc();
      const txRef = db.collection(`users/${userId}/transactions`).doc();

      tx.set(claimRef, {
        campaignId,
        category: campaign.category,
        verifiedProgressCount,
        diamondsEarned: campaign.rewardDiamonds,
        claimedAtMs: nowMs,
        claimedAt: FieldValue.serverTimestamp(),
      });
      tx.set(rewardLedgerRef, {
        id: rewardLedgerRef.id,
        uid: userId,
        kind: 'campaign_reward',
        amount: campaign.rewardDiamonds,
        balanceAfter: nextReward,
        campaignId,
        claimId: campaignId,
        description: `${campaign.title} reward`,
        createdAt: FieldValue.serverTimestamp(),
      });
      tx.set(txRef, {
        id: txRef.id,
        userId,
        amount: campaign.rewardDiamonds,
        type: 'campaign_reward',
        ledger: 'reward',
        description: `${campaign.title} campaign reward`,
        timestamp: FieldValue.serverTimestamp(),
      });
      applySplitWrites(tx, db, userId, publicData, walletPatch.publicPatch, walletPatch.privatePatch);

      return {
        campaignId,
        diamondsEarned: campaign.rewardDiamonds,
        rewardDiamondsBalance: nextReward,
      };
    })
  );
}

// =====================================================================
// 2. DIAMOND PACKAGES, REAL WEBHOOK VERIFICATION & CHARGEBACK REVERSAL (C2, C3, M5)
// =====================================================================

function enforceGoodAccountStanding(
  mergedData: Record<string, any>,
  actionLabel: string,
  options?: { allowReviewWithOffset?: boolean }
) {
  const standing = String(mergedData.accountStanding || 'good');
  if (standing === 'suspended') {
    throw createEconomyError(
      403,
      `Your account is suspended from ${actionLabel}.`,
      'account_suspended'
    );
  }
  if (standing === 'review_required' && !options?.allowReviewWithOffset) {
    throw createEconomyError(
      403,
      `Your account is under financial review and temporarily restricted from ${actionLabel}.`,
      'account_under_review'
    );
  }
}

export async function createCheckoutOrder(params: {
  db: any;
  userId: string;
  packageId: string;
  provider: PaymentProviderId;
  currency: CurrencyCode;
  idempotencyKey: string;
  env: Record<string, string | undefined>;
  nowMs: number;
  withLock: <T>(key: string, fn: () => Promise<T>) => Promise<T>;
}) {
  const { db, userId, packageId, provider, currency, idempotencyKey, env, nowMs, withLock } = params;
  const config = await getEffectiveEconomyConfig(db);
  if (!config.features.purchasesEnabled) {
    throw createEconomyError(403, 'Diamond purchases are currently disabled.', 'purchases_disabled');
  }
  const pkg = config.packages.find(p => p.id === packageId && p.active);
  if (!pkg) {
    throw createEconomyError(404, 'Selected Diamond package is unavailable.', 'package_not_found');
  }

  const { userDoc, mergedData } = await readUserAndFinancialData(
    { get: (r: any) => r.get() },
    db,
    userId
  );
  if (!userDoc.exists) {
    throw createEconomyError(404, 'User profile not found.');
  }

  enforceGoodAccountStanding(mergedData, 'making Diamond purchases');

  const userCountry = String(mergedData.countryCode || '').toUpperCase();
  if (userCountry && config.restrictedCountries.includes(userCountry)) {
    throw createEconomyError(403, 'Diamond purchases are restricted in your region.', 'region_restricted');
  }

  // M5: Enforce package eligibleRegions
  const pkgRegions = Array.isArray(pkg.eligibleRegions)
    ? pkg.eligibleRegions.map(r => String(r).toUpperCase())
    : ['ALL'];
  if (!pkgRegions.includes('ALL')) {
    if (!userCountry || !pkgRegions.includes(userCountry)) {
      throw createEconomyError(
        403,
        `Package "${pkg.name}" is not available in your region (${userCountry || 'unknown'}).`,
        'package_region_ineligible'
      );
    }
  }

  const providers = getPaymentProviderAvailability(env);
  const providerInfo = providers.find(p => p.provider === provider);
  if (!providerInfo) {
    throw createEconomyError(400, 'Unsupported payment provider.', 'invalid_provider');
  }

  const amountCents = currency === 'PKR' ? pkg.pricePkr * 100 : pkg.priceUsdCents;
  const safeIdemKey = isValidId(idempotencyKey)
    ? idempotencyKey
    : `ord_${crypto.createHash('sha256').update(`${userId}:${packageId}:${Math.floor(nowMs / 10000)}`).digest('hex').slice(0, 16)}`;

  return withLock(`checkout:${userId}:${safeIdemKey}`, async () => {
    const orderId = `order_${userId.slice(0, 10)}_${safeIdemKey}`;
    const orderRef = db.doc(`diamondOrders/${orderId}`);
    const existing = await orderRef.get();
    if (existing.exists) {
      return {
        order: existing.data() as PaymentOrder,
        configured: providerInfo.configured,
        livePaymentsAvailable: providerInfo.configured,
        providerAvailability: providerInfo,
        message: providerInfo.statusMessage,
      };
    }

    const order: PaymentOrder = {
      id: orderId,
      uid: userId,
      packageId: pkg.id,
      packageName: pkg.name,
      diamonds: pkg.diamonds,
      bonusDiamonds: pkg.bonusDiamonds,
      provider,
      currency,
      amountCents,
      status: providerInfo.configured ? 'created' : 'pending_provider_configuration',
      providerConfigured: providerInfo.configured,
      idempotencyKey: safeIdemKey,
      createdAt: FieldValue.serverTimestamp(),
    };

    await orderRef.set(order);
    return {
      order,
      configured: providerInfo.configured,
      livePaymentsAvailable: providerInfo.configured,
      providerAvailability: providerInfo,
      message: providerInfo.configured
        ? 'Order initialized cleanly; await signed provider confirmation webhook.'
        : `Live payments unavailable pending configuration: ${providerInfo.statusMessage}`,
    };
  });
}

function timingSafeHexEqual(aHex: string, bHex: string): boolean {
  const a = String(aHex || '').trim().toLowerCase();
  const b = String(bHex || '').trim().toLowerCase();
  if (!a || a.length !== b.length) return false;
  return crypto.timingSafeEqual(Buffer.from(a, 'utf8'), Buffer.from(b, 'utf8'));
}

export function verifyProviderWebhookSignature(
  rawBody: string,
  signatureHeader: string | undefined,
  secret: string | undefined
): boolean {
  if (!secret || !signatureHeader) return false;
  const expected = crypto.createHmac('sha256', secret).update(rawBody).digest('hex');
  const provided = signatureHeader.replace(/^sha256=/i, '').trim();
  return timingSafeHexEqual(expected, provided);
}

export interface ParsedWebhookEvent {
  eventId: string;
  eventType: 'payment_succeeded' | 'payment_refunded' | 'payment_reversed';
  orderId: string;
  amountCents: number;
  currency: CurrencyCode;
  cumulativeRefundedAmountCents?: number;
}

function parseJazzCashTimestampMs(raw: unknown): number | null {
  if (typeof raw !== 'string' || !/^\d{14}$/.test(raw.trim())) return null;
  const s = raw.trim();
  const y = Number(s.slice(0, 4));
  const m = Number(s.slice(4, 6)) - 1;
  const d = Number(s.slice(6, 8));
  const hh = Number(s.slice(8, 10));
  const mm = Number(s.slice(10, 12));
  const ss = Number(s.slice(12, 14));
  const ms = Date.UTC(y, m, d, hh, mm, ss);
  return Number.isFinite(ms) ? ms : null;
}

export function verifyAndParseProviderWebhook(params: {
  provider: PaymentProviderId;
  rawBody: string;
  body: Record<string, any>;
  headers: Record<string, string | string[] | undefined>;
  secret: string;
  env: Record<string, string | undefined>;
  nowMs: number;
}): { ok: true; event: ParsedWebhookEvent } | { ok: false; statusCode: number; error: string; code: string } {
  const { provider, rawBody, body, headers, secret, env, nowMs } = params;
  const headerVal = (name: string): string | undefined => {
    const v = headers[name] ?? headers[name.toLowerCase()];
    return Array.isArray(v) ? v[0] : v;
  };

  if (provider === 'stripe') {
    const sigHeader = headerVal('stripe-signature');
    if (!sigHeader) {
      return {
        ok: false,
        statusCode: 401,
        error: 'Missing stripe-signature header.',
        code: 'invalid_signature',
      };
    }

    const parts = sigHeader.split(',').map(p => p.trim());
    let tSec = NaN;
    const v1Sigs: string[] = [];
    for (const part of parts) {
      const [k, v] = part.split('=');
      if (k === 't') tSec = Number(v);
      if (k === 'v1' && v) v1Sigs.push(v);
    }

    if (!Number.isFinite(tSec) || v1Sigs.length === 0) {
      return {
        ok: false,
        statusCode: 401,
        error: 'Malformed stripe-signature header.',
        code: 'invalid_signature',
      };
    }

    const nowSec = Math.floor(nowMs / 1000);
    if (Math.abs(nowSec - tSec) > 300) {
      return {
        ok: false,
        statusCode: 401,
        error: 'Expired Stripe webhook signature timestamp.',
        code: 'signature_expired',
      };
    }

    const expected = crypto.createHmac('sha256', secret).update(`${tSec}.${rawBody}`).digest('hex');
    const matched = v1Sigs.some(sig => timingSafeHexEqual(expected, sig));
    if (!matched) {
      return {
        ok: false,
        statusCode: 401,
        error: 'Invalid Stripe webhook signature.',
        code: 'invalid_signature',
      };
    }

    // Normalize both official Stripe Event shape and signed canonical payload
    const eventId = String(body.id || body.eventId || '');
    let eventTypeRaw = String(body.eventType || '');
    let orderId = String(body.orderId || '');
    let amountCents = Number(body.amountCents);
    let currencyRaw = String(body.currency || '').toUpperCase();
    let stripeCumulativeAmountRefunded: number | undefined;

    if (body.data?.object) {
      const obj = body.data.object;
      const stripeEventType = String(body.type || '');
      let mappedEventType = '';
      if (stripeEventType === 'checkout.session.completed' || stripeEventType === 'payment_intent.succeeded') {
        mappedEventType = 'payment_succeeded';
      } else if (stripeEventType === 'charge.refunded') {
        mappedEventType = 'payment_refunded';
      } else if (stripeEventType === 'charge.dispute.created' || stripeEventType === 'charge.dispute.funds_withdrawn') {
        mappedEventType = 'payment_reversed';
      }

      if (eventTypeRaw && mappedEventType && eventTypeRaw !== mappedEventType) {
        return {
          ok: false,
          statusCode: 400,
          error: 'Stripe event type conflicts with body.eventType.',
          code: 'event_type_mismatch',
        };
      }
      eventTypeRaw = mappedEventType || eventTypeRaw;

      if (stripeEventType === 'checkout.session.completed' && obj.payment_status !== undefined) {
        if (String(obj.payment_status).toLowerCase() !== 'paid') {
          return {
            ok: false,
            statusCode: 400,
            error: `Stripe checkout session is not paid (${obj.payment_status}).`,
            code: 'unpaid_checkout_session',
          };
        }
      }
      if (stripeEventType === 'payment_intent.succeeded' && obj.status !== undefined) {
        if (String(obj.status).toLowerCase() !== 'succeeded') {
          return {
            ok: false,
            statusCode: 400,
            error: `Stripe PaymentIntent is not succeeded (${obj.status}).`,
            code: 'unpaid_payment_intent',
          };
        }
      }

      orderId = String(obj.metadata?.orderId || obj.client_reference_id || orderId || '');
      if (stripeEventType === 'charge.refunded') {
        if (obj.amount_refunded !== undefined && Number.isFinite(Number(obj.amount_refunded))) {
          stripeCumulativeAmountRefunded = Math.floor(Number(obj.amount_refunded));
        }
        amountCents = Number(obj.amount_refunded ?? obj.amount ?? obj.amount_total ?? amountCents);
      } else {
        amountCents = Number(obj.amount_total ?? obj.amount_refunded ?? obj.amount ?? amountCents);
      }
      currencyRaw = String(obj.currency || currencyRaw || '').toUpperCase();
    }

    if (!['payment_succeeded', 'payment_refunded', 'payment_reversed'].includes(eventTypeRaw)) {
      return { ok: false, statusCode: 400, error: 'Unsupported Stripe webhook eventType.', code: 'unsupported_event' };
    }
    if (!isValidId(eventId) || !isValidId(orderId) || !Number.isInteger(amountCents) || amountCents <= 0) {
      return {
        ok: false,
        statusCode: 400,
        error: 'Missing or invalid Stripe eventId, orderId, or amountCents.',
        code: 'invalid_webhook_payload',
      };
    }
    if (currencyRaw !== 'USD' && currencyRaw !== 'PKR') {
      return { ok: false, statusCode: 400, error: 'Unsupported currency in webhook.', code: 'invalid_currency' };
    }

    return {
      ok: true,
      event: {
        eventId,
        eventType: eventTypeRaw as ParsedWebhookEvent['eventType'],
        orderId,
        amountCents,
        currency: currencyRaw,
        ...(stripeCumulativeAmountRefunded !== undefined
          ? { cumulativeRefundedAmountCents: stripeCumulativeAmountRefunded }
          : {}),
      },
    };
  }

  if (provider === 'jazzcash') {
    if (env.JAZZCASH_MERCHANT_ID && body.pp_MerchantID && String(body.pp_MerchantID) !== env.JAZZCASH_MERCHANT_ID) {
      return { ok: false, statusCode: 401, error: 'JazzCash merchant ID mismatch.', code: 'merchant_mismatch' };
    }

    const txnTsMs = parseJazzCashTimestampMs(body.pp_TxnDateTime) ??
      (typeof body.timestamp === 'number' ? body.timestamp * (body.timestamp < 1e12 ? 1000 : 1) : null);
    if (txnTsMs !== null && Math.abs(nowMs - txnTsMs) > 900_000) {
      return { ok: false, statusCode: 401, error: 'Expired JazzCash webhook timestamp.', code: 'signature_expired' };
    }

    const providedHash = String(body.pp_SecureHash || '');
    if (!providedHash) {
      return { ok: false, statusCode: 401, error: 'Missing JazzCash pp_SecureHash.', code: 'invalid_signature' };
    }
    const sortedValues = Object.keys(body)
      .filter(k => k.startsWith('pp_') && k !== 'pp_SecureHash' && body[k] !== undefined && body[k] !== null && String(body[k]) !== '')
      .sort()
      .map(k => String(body[k]));
    const hashInput = `${secret}&${sortedValues.join('&')}`;
    const expectedHash = crypto.createHmac('sha256', secret).update(hashInput).digest('hex');
    if (!timingSafeHexEqual(expectedHash, providedHash)) {
      return { ok: false, statusCode: 401, error: 'Invalid JazzCash pp_SecureHash.', code: 'invalid_signature' };
    }

    // pp_SecureHash only authenticates pp_* fields: prevent unsigned overrides of signed fields or failed responses
    const signedOrderId = body.pp_BillReference || body.pp_TxnRefNo;
    if (signedOrderId && body.orderId && String(body.orderId) !== String(signedOrderId)) {
      return { ok: false, statusCode: 400, error: 'Unsigned orderId mismatches signed JazzCash reference.', code: 'signed_field_mismatch' };
    }
    if (body.pp_Amount !== undefined && body.amountCents !== undefined && Number(body.amountCents) !== Number(body.pp_Amount)) {
      return { ok: false, statusCode: 400, error: 'Unsigned amountCents mismatches signed pp_Amount.', code: 'signed_field_mismatch' };
    }
    if (body.pp_TxnCurrency && body.currency && String(body.currency).toUpperCase() !== String(body.pp_TxnCurrency).toUpperCase()) {
      return { ok: false, statusCode: 400, error: 'Unsigned currency mismatches signed pp_TxnCurrency.', code: 'signed_field_mismatch' };
    }

    if (
      body.pp_ResponseCode !== undefined &&
      String(body.pp_ResponseCode) !== '000' &&
      (!body.eventType || body.eventType === 'payment_succeeded')
    ) {
      return { ok: false, statusCode: 400, error: 'JazzCash pp_ResponseCode indicates payment did not succeed.', code: 'payment_not_succeeded' };
    }

    const eventTypeRaw = String(
      body.pp_ResponseCode === '000'
        ? body.eventType || 'payment_succeeded'
        : body.eventType || ''
    );
    if (!['payment_succeeded', 'payment_refunded', 'payment_reversed'].includes(eventTypeRaw)) {
      return { ok: false, statusCode: 400, error: 'Unsupported JazzCash eventType.', code: 'unsupported_event' };
    }

    const orderId = String(signedOrderId || body.orderId || '');
    const eventId = String(body.pp_RetreivalReferenceNo || body.pp_TxnRefNo || body.eventId || '');
    const amountCents = body.pp_Amount !== undefined ? Number(body.pp_Amount) : Number(body.amountCents);
    const currencyRaw = String(body.pp_TxnCurrency || body.currency || 'PKR').toUpperCase();

    if (!isValidId(eventId) || !isValidId(orderId) || !Number.isInteger(amountCents) || amountCents <= 0) {
      return { ok: false, statusCode: 400, error: 'Invalid JazzCash payload fields.', code: 'invalid_webhook_payload' };
    }
    if (currencyRaw !== 'USD' && currencyRaw !== 'PKR') {
      return { ok: false, statusCode: 400, error: 'Unsupported JazzCash currency.', code: 'invalid_currency' };
    }

    return {
      ok: true,
      event: {
        eventId,
        eventType: eventTypeRaw as ParsedWebhookEvent['eventType'],
        orderId,
        amountCents,
        currency: currencyRaw,
      },
    };
  }

  if (provider === 'payfast') {
    if (env.PAYFAST_MERCHANT_ID && body.merchant_id && String(body.merchant_id) !== env.PAYFAST_MERCHANT_ID) {
      return { ok: false, statusCode: 401, error: 'PayFast merchant_id mismatch.', code: 'merchant_mismatch' };
    }
    const tsRaw = Number(body.ts ?? body.timestamp);
    if (Number.isFinite(tsRaw) && Math.abs(nowMs - tsRaw * (tsRaw < 1e12 ? 1000 : 1)) > 300_000) {
      return { ok: false, statusCode: 401, error: 'Expired PayFast callback timestamp.', code: 'signature_expired' };
    }

    const headerSig = headerVal('x-payfast-signature');
    const bodySig = typeof body.signature === 'string' ? body.signature : '';
    const validationHash = typeof body.validation_hash === 'string' ? body.validation_hash : '';
    let verified = false;
    let verifiedViaValidationHash = false;

    if (validationHash && body.basket_id && body.merchant_id) {
      const expectedSha = crypto
        .createHash('sha256')
        .update(`${body.basket_id}|${body.merchant_id}|${secret}|${body.err_code ?? '000'}`)
        .digest('hex');
      verified = timingSafeHexEqual(expectedSha, validationHash);
      verifiedViaValidationHash = verified;
    }

    const providedSig = headerSig || bodySig;
    if (!verified && providedSig) {
      const sortedPairs = Object.keys(body)
        .filter(k => k !== 'signature' && k !== 'validation_hash' && body[k] !== undefined && body[k] !== null && String(body[k]) !== '')
        .sort()
        .map(k => `${k}=${String(body[k])}`);
      if (env.PAYFAST_PASSPHRASE) {
        sortedPairs.push(`passphrase=${env.PAYFAST_PASSPHRASE}`);
      }
      const canonical = sortedPairs.join('&');
      const expectedHmac = crypto.createHmac('sha256', secret).update(canonical).digest('hex');
      verified = timingSafeHexEqual(expectedHmac, providedSig);
    }

    if (!verified) {
      return { ok: false, statusCode: 401, error: 'Invalid PayFast webhook signature.', code: 'invalid_signature' };
    }

    if (verifiedViaValidationHash && body.orderId && String(body.orderId) !== String(body.basket_id)) {
      return { ok: false, statusCode: 400, error: 'Unsigned orderId mismatches signed PayFast basket_id.', code: 'signed_field_mismatch' };
    }

    if (body.err_code !== undefined && String(body.err_code) !== '000' && body.eventType === 'payment_succeeded') {
      return { ok: false, statusCode: 400, error: 'PayFast err_code indicates payment failure.', code: 'payment_not_succeeded' };
    }
    if (
      body.payment_status !== undefined &&
      String(body.payment_status).toUpperCase() !== 'COMPLETE' &&
      body.eventType === 'payment_succeeded'
    ) {
      return { ok: false, statusCode: 400, error: 'PayFast payment_status is not COMPLETE.', code: 'payment_not_succeeded' };
    }

    const eventTypeRaw = String(
      body.eventType || (body.payment_status === 'COMPLETE' || body.err_code === '000' ? 'payment_succeeded' : '')
    );
    if (!['payment_succeeded', 'payment_refunded', 'payment_reversed'].includes(eventTypeRaw)) {
      return { ok: false, statusCode: 400, error: 'Unsupported PayFast eventType.', code: 'unsupported_event' };
    }
    const orderId = verifiedViaValidationHash
      ? String(body.basket_id || '')
      : String(body.orderId || body.m_payment_id || body.basket_id || '');
    const eventId = String(body.eventId || body.pf_payment_id || body.transaction_id || '');
    const amountCents =
      body.amountCents !== undefined
        ? Number(body.amountCents)
        : Math.round(Number(body.amount_gross ?? body.tx_amount ?? 0) * 100);
    const currencyRaw = String(body.currency || body.currency_code || 'PKR').toUpperCase();

    if (!isValidId(eventId) || !isValidId(orderId) || !Number.isInteger(amountCents) || amountCents <= 0) {
      return { ok: false, statusCode: 400, error: 'Invalid PayFast payload fields.', code: 'invalid_webhook_payload' };
    }
    if (currencyRaw !== 'USD' && currencyRaw !== 'PKR') {
      return { ok: false, statusCode: 400, error: 'Unsupported PayFast currency.', code: 'invalid_currency' };
    }

    return {
      ok: true,
      event: {
        eventId,
        eventType: eventTypeRaw as ParsedWebhookEvent['eventType'],
        orderId,
        amountCents,
        currency: currencyRaw,
      },
    };
  }

  // easypaisa
  if (env.EASYPAISA_STORE_ID && body.storeId && String(body.storeId) !== env.EASYPAISA_STORE_ID) {
    return { ok: false, statusCode: 401, error: 'EasyPaisa storeId mismatch.', code: 'merchant_mismatch' };
  }
  const epTs = Number(body.timestamp);
  if (Number.isFinite(epTs) && Math.abs(nowMs - epTs * (epTs < 1e12 ? 1000 : 1)) > 900_000) {
    return { ok: false, statusCode: 401, error: 'Expired EasyPaisa callback timestamp.', code: 'signature_expired' };
  }

  const epSig = headerVal('x-easypaisa-signature') || String(body.signature || body.hashedMac || '');
  if (!epSig) {
    return { ok: false, statusCode: 401, error: 'Missing EasyPaisa signature.', code: 'invalid_signature' };
  }
  const epCanonical = Object.keys(body)
    .filter(k => k !== 'signature' && k !== 'hashedMac' && body[k] !== undefined && body[k] !== null && String(body[k]) !== '')
    .sort()
    .map(k => `${k}=${String(body[k])}`)
    .join('&');
  const expectedEp = crypto.createHmac('sha256', secret).update(epCanonical).digest('hex');
  if (!timingSafeHexEqual(expectedEp, epSig)) {
    return { ok: false, statusCode: 401, error: 'Invalid EasyPaisa webhook signature.', code: 'invalid_signature' };
  }

  const epEventType = String(
    body.eventType || (body.transactionStatus === 'PAID' || body.responseCode === '0000' ? 'payment_succeeded' : '')
  );
  if (!['payment_succeeded', 'payment_refunded', 'payment_reversed'].includes(epEventType)) {
    return { ok: false, statusCode: 400, error: 'Unsupported EasyPaisa eventType.', code: 'unsupported_event' };
  }
  const epOrderId = String(body.orderId || body.orderRefNum || '');
  const epEventId = String(body.eventId || body.transactionId || '');
  const epAmountCents =
    body.amountCents !== undefined
      ? Number(body.amountCents)
      : Math.round(Number(body.amount ?? body.transactionAmount ?? 0) * 100);
  const epCurrency = String(body.currency || 'PKR').toUpperCase();

  if (!isValidId(epEventId) || !isValidId(epOrderId) || !Number.isInteger(epAmountCents) || epAmountCents <= 0) {
    return { ok: false, statusCode: 400, error: 'Invalid EasyPaisa payload fields.', code: 'invalid_webhook_payload' };
  }
  if (epCurrency !== 'USD' && epCurrency !== 'PKR') {
    return { ok: false, statusCode: 400, error: 'Unsupported EasyPaisa currency.', code: 'invalid_currency' };
  }

  return {
    ok: true,
    event: {
      eventId: epEventId,
      eventType: epEventType as ParsedWebhookEvent['eventType'],
      orderId: epOrderId,
      amountCents: epAmountCents,
      currency: epCurrency,
    },
  };
}

export async function processVerifiedPaymentWebhook(params: {
  db: any;
  provider: PaymentProviderId;
  eventId: string;
  eventType: 'payment_succeeded' | 'payment_refunded' | 'payment_reversed';
  orderId: string;
  amountCents?: number;
  cumulativeRefundedAmountCents?: number;
  currency?: CurrencyCode;
  nowMs: number;
  withLock: <T>(key: string, fn: () => Promise<T>) => Promise<T>;
}) {
  const {
    db,
    provider,
    eventId,
    eventType,
    orderId,
    amountCents,
    cumulativeRefundedAmountCents,
    currency,
    nowMs,
    withLock,
  } = params;
  if (!isValidId(eventId) || !isValidId(orderId)) {
    throw createEconomyError(400, 'Invalid eventId or orderId.', 'invalid_webhook_payload');
  }

  const config = await getEffectiveEconomyConfig(db);
  const dayId = getUtcDayId(nowMs);

  return withLock(`webhook_order:${orderId}`, async () => {
    const orderSnap = await db.doc(`diamondOrders/${orderId}`).get();
    if (!orderSnap.exists) {
      throw createEconomyError(404, 'Referenced Diamond order not found.', 'order_not_found');
    }
    const preOrder = orderSnap.data() as PaymentOrder;
    const orderUid = preOrder.uid;

    // C3: Strict provider, amount & currency binding check before mutating state
    if (preOrder.provider !== provider) {
      throw createEconomyError(
        409,
        `Webhook provider (${provider}) does not match order provider (${preOrder.provider}).`,
        'provider_mismatch'
      );
    }

    const prevRefundedAmountCents = Math.max(0, Math.floor(Number(preOrder.refundedAmountCents || 0)));
    if (eventType === 'payment_refunded') {
      if (amountCents !== undefined) {
        if (cumulativeRefundedAmountCents !== undefined && cumulativeRefundedAmountCents > 0) {
          if (
            cumulativeRefundedAmountCents <= prevRefundedAmountCents ||
            cumulativeRefundedAmountCents > preOrder.amountCents
          ) {
            throw createEconomyError(
              400,
              `Webhook cumulative refund amount mismatch (${cumulativeRefundedAmountCents} vs order ${preOrder.amountCents}, already refunded ${prevRefundedAmountCents}).`,
              'amount_mismatch'
            );
          }
        } else if (
          amountCents <= 0 ||
          prevRefundedAmountCents + amountCents > preOrder.amountCents
        ) {
          throw createEconomyError(
            400,
            `Webhook refund amount mismatch (${amountCents} vs remaining refundable ${Math.max(0, preOrder.amountCents - prevRefundedAmountCents)}).`,
            'amount_mismatch'
          );
        }
      }
    } else if (amountCents !== undefined && amountCents !== preOrder.amountCents) {
      throw createEconomyError(
        400,
        `Webhook amount mismatch (${amountCents} vs expected ${preOrder.amountCents}).`,
        'amount_mismatch'
      );
    }

    if (currency !== undefined && currency !== preOrder.currency) {
      throw createEconomyError(
        400,
        `Webhook currency mismatch (${currency} vs expected ${preOrder.currency}).`,
        'currency_mismatch'
      );
    }

    const preSnapshots = await resolveHolderWindowSnapshots({
      db,
      uid: orderUid,
      method: config.holderPolicy.calculationMethod,
      todayDayId: dayId,
    });

    // Paginate ALL giftTransactions funded by this order (no 200-doc truncation)
    const affectedGiftsDocs: any[] = [];
    if (eventType !== 'payment_succeeded') {
      const giftsCol = db.collection('giftTransactions');
      if (typeof giftsCol.where === 'function') {
        const baseQ = giftsCol.where('sourceOrderIds', 'array-contains', orderId);
        let lastGiftDoc: any = null;
        while (affectedGiftsDocs.length < 2000) {
          const q =
            lastGiftDoc && typeof baseQ.startAfter === 'function'
              ? baseQ.startAfter(lastGiftDoc).limit(200)
              : baseQ.limit(200);
          const snap = await q.get();
          const docs = snap.docs || [];
          affectedGiftsDocs.push(...docs);
          if (docs.length < 200 || typeof baseQ.startAfter !== 'function') break;
          lastGiftDoc = docs[docs.length - 1];
        }
      } else {
        const snap = await giftsCol.get();
        for (const d of snap.docs || []) {
          const ids = d.data()?.sourceOrderIds;
          if (Array.isArray(ids) && ids.includes(orderId)) affectedGiftsDocs.push(d);
        }
      }
    }

    return db.runTransaction(async (tx: any) => {
      const eventRef = db.doc(`paymentWebhookEvents/${provider}_${eventId}`);
      const orderRef = db.doc(`diamondOrders/${orderId}`);
      const holderSnapRef = db.doc(`users/${orderUid}/holderSnapshots/${dayId}`);

      const [
        eventDoc,
        txOrderDoc,
        { userDoc, publicData, mergedData },
      ] = await Promise.all([
        tx.get(eventRef),
        tx.get(orderRef),
        readUserAndFinancialData(tx, db, orderUid),
        tx.get(holderSnapRef),
      ]);

      if (eventDoc.exists) {
        return { duplicate: true, orderId, eventId, status: txOrderDoc.data()?.status };
      }
      if (!userDoc.exists) {
        throw createEconomyError(404, 'Order owner profile not found.');
      }

      const order = txOrderDoc.data() as PaymentOrder;
      const ledgers = resolveLedgersFromUserData(mergedData);
      const totalOrderDiamonds = Math.max(0, Math.floor((order.diamonds || 0) + (order.bonusDiamonds || 0)));

      if (eventType === 'payment_succeeded') {
        if (order.status === 'paid' || order.status === 'partially_refunded') {
          tx.set(eventRef, { eventId, provider, orderId, eventType, processedAt: FieldValue.serverTimestamp() });
          return { duplicate: true, orderId, eventId, status: order.status };
        }
        if (order.status === 'refunded' || order.status === 'reversed') {
          throw createEconomyError(409, 'Cannot mark an already refunded/reversed order as paid.', 'invalid_state');
        }

        const existingDebt = Math.max(0, Math.floor(Number(mergedData.refundDebtDiamonds || 0)));
        const debtOffset =
          existingDebt > 0 && config.creatorPolicy.refundDebtRecoveryMode === 'offset_future_purchases'
            ? Math.min(existingDebt, totalOrderDiamonds)
            : 0;
        const netCredited = totalOrderDiamonds - debtOffset;
        const nextDebt = existingDebt - debtOffset;

        const nextPurchased = ledgers.purchased + netCredited;
        const existingLots: PurchasedOrderLot[] = Array.isArray(mergedData.purchasedOrderLots)
          ? mergedData.purchasedOrderLots.map((l: any) => ({ ...l }))
          : [];
        if (netCredited > 0) {
          existingLots.push({
            orderId,
            provider,
            remainingDiamonds: netCredited,
            purchasedAtMs: nowMs,
          });
        }

        const nextSnapshots =
          preSnapshots.length > 0
            ? [...preSnapshots.slice(0, -1), nextPurchased]
            : [nextPurchased];

        const walletPatch = buildWalletUpdateFields({
          userData: mergedData,
          nextPurchased,
          nextReward: ledgers.reward,
          nextLegacy: ledgers.legacy,
          snapshotBalances: nextSnapshots,
          config,
        });

        const ledgerRef = db.collection(`users/${orderUid}/purchasedDiamondLedger`).doc();
        const txRef = db.collection(`users/${orderUid}/transactions`).doc();

        tx.set(eventRef, { eventId, provider, orderId, eventType, processedAt: FieldValue.serverTimestamp() });
        tx.update(orderRef, {
          status: 'paid',
          providerConfigured: true,
          paidAtMs: nowMs,
          paidAt: FieldValue.serverTimestamp(),
          updatedAt: FieldValue.serverTimestamp(),
        });
        tx.set(ledgerRef, {
          id: ledgerRef.id,
          uid: orderUid,
          kind: 'purchase_credit',
          amount: netCredited,
          balanceAfter: nextPurchased,
          orderId,
          provider,
          idempotencyKey: eventId,
          description:
            debtOffset > 0
              ? `Purchased ${order.packageName} (${netCredited} Diamonds after ${debtOffset} refund debt offset)`
              : `Purchased ${order.packageName} (${netCredited} Diamonds)`,
          createdAt: FieldValue.serverTimestamp(),
        });
        tx.set(txRef, {
          id: txRef.id,
          userId: orderUid,
          amount: netCredited,
          type: 'purchase_credit',
          ledger: 'purchased',
          description: `Purchased ${order.packageName}`,
          timestamp: FieldValue.serverTimestamp(),
        });
        tx.set(
          holderSnapRef,
          {
            dayId,
            uid: orderUid,
            purchasedDiamondsBalance: nextPurchased,
            updatedAt: FieldValue.serverTimestamp(),
          },
          { merge: true }
        );

        applySplitWrites(tx, db, orderUid, publicData, walletPatch.publicPatch, {
          ...walletPatch.privatePatch,
          purchasedOrderLots: existingLots,
          ...(debtOffset > 0
            ? {
                refundDebtDiamonds: nextDebt,
                ...(nextDebt === 0 && mergedData.accountStanding === 'review_required'
                  ? { accountStanding: 'good' }
                  : {}),
              }
            : {}),
        });

        return {
          duplicate: false,
          orderId,
          status: 'paid',
          creditedDiamonds: netCredited,
          debtOffsetDiamonds: debtOffset,
          purchasedDiamondsBalance: nextPurchased,
        };
      }

      // =================================================================
      // REFUND / CHARGEBACK REVERSAL WITH PARTIAL REFUND & CREATOR TRACEABILITY (C2)
      // =================================================================
      const canRefundOrReverse =
        order.status === 'paid' ||
        order.status === 'partially_refunded' ||
        (eventType === 'payment_reversed' && order.status === 'refunded' && Number(order.reversedDiamondsTotal || 0) < totalOrderDiamonds);

      if (!canRefundOrReverse) {
        tx.set(eventRef, { eventId, provider, orderId, eventType, ignored: true, processedAt: FieldValue.serverTimestamp() });
        return { duplicate: false, orderId, status: order.status, debitedDiamonds: 0, reversedCreatorCents: 0 };
      }

      const txPrevRefundedAmount = Math.max(0, Math.floor(Number(order.refundedAmountCents || 0)));
      const txPrevReversedDiamonds = Math.max(0, Math.floor(Number(order.reversedDiamondsTotal || 0)));

      let deltaRefundCents = order.amountCents;
      let nextRefundedAmountCents = order.amountCents;
      let isFullOrderReversal = true;
      let deltaOrderDiamonds = Math.max(0, totalOrderDiamonds - txPrevReversedDiamonds);

      if (eventType === 'payment_refunded' && amountCents !== undefined) {
        if (cumulativeRefundedAmountCents !== undefined && cumulativeRefundedAmountCents > 0) {
          nextRefundedAmountCents = Math.min(order.amountCents, cumulativeRefundedAmountCents);
          deltaRefundCents = Math.max(0, nextRefundedAmountCents - txPrevRefundedAmount);
        } else {
          deltaRefundCents = Math.max(0, Math.floor(amountCents));
          nextRefundedAmountCents = Math.min(order.amountCents, txPrevRefundedAmount + deltaRefundCents);
        }
        isFullOrderReversal = nextRefundedAmountCents >= order.amountCents;
        const targetCumulativeDiamonds = isFullOrderReversal
          ? totalOrderDiamonds
          : Math.min(
              totalOrderDiamonds,
              Math.round((nextRefundedAmountCents / Math.max(1, order.amountCents)) * totalOrderDiamonds)
            );
        deltaOrderDiamonds = Math.max(0, targetCumulativeDiamonds - txPrevReversedDiamonds);
      }

      // Pre-read all impacted gift docs, recipient docs, creator earnings ledgers & open withdrawals BEFORE writes!
      const recipientIds = new Set<string>();
      const giftRefs = affectedGiftsDocs.map((d: any) => db.doc(`giftTransactions/${d.id}`));
      const txGiftDocs = await Promise.all(giftRefs.map((ref: any) => tx.get(ref)));

      const impactedGifts: Array<{ ref: any; data: GiftTransactionRecord; alloc: GiftOrderAllocation }> = [];
      for (const gDoc of txGiftDocs) {
        if (!gDoc.exists) continue;
        const gData = gDoc.data() as GiftTransactionRecord;
        const prevRevForOrder = Number(gData.reversedDiamondsByOrder?.[orderId] || 0);
        const alloc = Array.isArray(gData.sourceOrderAllocations)
          ? gData.sourceOrderAllocations.find(a => a.orderId === orderId)
          : undefined;
        if (!alloc) continue;
        const alreadyFullyReversed =
          (Array.isArray(gData.reversedOrderIds) && gData.reversedOrderIds.includes(orderId)) ||
          prevRevForOrder >= alloc.diamonds;
        if (alreadyFullyReversed) continue;
        impactedGifts.push({ ref: gDoc.ref, data: gData, alloc });
        recipientIds.add(gData.recipientUid);
      }

      // Read recipient user+financial state and their open withdrawal requests inside tx
      const recipientStates = new Map<string, { publicData: Record<string, any>; mergedData: Record<string, any> }>();
      const recipientOpenWithdrawals = new Map<string, Array<{ ref: any; data: WithdrawalRequest }>>();
      await Promise.all(
        Array.from(recipientIds).map(async recUid => {
          const recState = await readUserAndFinancialData(tx, db, recUid);
          recipientStates.set(recUid, recState);

          const wdCol = db.collection('withdrawalRequests');
          let wdSnaps: any[] = [];
          if (typeof wdCol.where === 'function') {
            const snap = await wdCol.where('creatorUid', '==', recUid).get();
            wdSnaps = snap.docs || [];
          } else {
            const snap = await wdCol.get();
            wdSnaps = (snap.docs || []).filter((d: any) => d.data()?.creatorUid === recUid);
          }
          const openRefs = wdSnaps
            .filter((d: any) => ['pending_review', 'approved'].includes(String(d.data()?.status || '')))
            .map((d: any) => d.ref);
          const txWdDocs = await Promise.all(openRefs.map((r: any) => tx.get(r)));
          const activeOpenWds = txWdDocs
            .filter((d: any) => d.exists && ['pending_review', 'approved'].includes(String(d.data()?.status || '')))
            .map((d: any) => ({ ref: d.ref, data: d.data() as WithdrawalRequest }))
            .sort((a, b) => toMillis(b.data.createdAt) - toMillis(a.data.createdAt));
          recipientOpenWithdrawals.set(recUid, activeOpenWds);
        })
      );

      // Query & re-read creatorEarningsLedger docs by giftTransactionId (include sub-cent entries!)
      const creatorLedgerByGiftId = new Map<string, { ref: any; data: CreatorEarningLedgerEntry }>();
      await Promise.all(
        impactedGifts
          .filter(g => (g.alloc.creatorCents || 0) > 0 || (g.alloc.creatorMicroCents || 0) > 0)
          .map(async g => {
            const ledgerCol = db.collection(`users/${g.data.recipientUid}/creatorEarningsLedger`);
            const snap =
              typeof ledgerCol.where === 'function'
                ? await ledgerCol.where('giftTransactionId', '==', g.data.id).limit(1).get()
                : { empty: false, docs: [] };
            if (!snap.empty) {
              const ledgerRef = snap.docs[0].ref;
              const ledgerTxDoc = await tx.get(ledgerRef);
              if (ledgerTxDoc.exists) {
                creatorLedgerByGiftId.set(g.data.id, {
                  ref: ledgerRef,
                  data: ledgerTxDoc.data() as CreatorEarningLedgerEntry,
                });
              }
            }
          })
      );

      // Read recent buyer holder snapshots in window so we can scrub inflated snapshot balances (H1)
      const orderPaidDayId = toMillis(order.paidAt || (order as any).paidAtMs)
        ? getUtcDayId(toMillis(order.paidAt || (order as any).paidAtMs))
        : dayId;
      const buyerSnapshotDocsToCap: Array<{ ref: any; doc: any }> = [];
      for (let i = 0; i < 14; i++) {
        const dId = computeUtcDayMinusDays(dayId, i);
        if (dId >= orderPaidDayId && dId !== dayId) {
          const ref = db.doc(`users/${orderUid}/holderSnapshots/${dId}`);
          const d = await tx.get(ref);
          if (d.exists) buyerSnapshotDocsToCap.push({ ref, doc: d });
        }
      }

      // Compute lot debit on buyer (reclaiming unspent diamonds up to deltaOrderDiamonds)
      const existingLots: PurchasedOrderLot[] = Array.isArray(mergedData.purchasedOrderLots)
        ? mergedData.purchasedOrderLots.map((l: any) => ({ ...l }))
        : [];
      const lotIdx = existingLots.findIndex(l => l.orderId === orderId);
      let unspentFromOrder = 0;
      if (lotIdx >= 0) {
        const lotRemaining = Math.max(0, Math.floor(Number(existingLots[lotIdx].remainingDiamonds || 0)));
        if (isFullOrderReversal) {
          unspentFromOrder = lotRemaining;
          existingLots.splice(lotIdx, 1);
        } else {
          unspentFromOrder = Math.min(lotRemaining, deltaOrderDiamonds);
          const nextLotRemaining = lotRemaining - unspentFromOrder;
          if (nextLotRemaining <= 0) {
            existingLots.splice(lotIdx, 1);
          } else {
            existingLots[lotIdx] = { ...existingLots[lotIdx], remainingDiamonds: nextLotRemaining };
          }
        }
      } else if (impactedGifts.length === 0 && txPrevReversedDiamonds === 0) {
        unspentFromOrder = deltaOrderDiamonds;
      }

      const debitable = Math.min(ledgers.purchased, Math.max(0, unspentFromOrder));
      const deficit = Math.max(0, deltaOrderDiamonds - debitable);
      const nextPurchased = ledgers.purchased - debitable;

      // Scrub reversed delta diamonds from historical snapshots between paidDayId and today (H1)
      for (const snapItem of buyerSnapshotDocsToCap) {
        const prevBal = Math.max(0, Math.floor(Number(snapItem.doc.data()?.purchasedDiamondsBalance || 0)));
        const adjusted = Math.max(0, prevBal - deltaOrderDiamonds);
        tx.set(
          snapItem.ref,
          {
            purchasedDiamondsBalance: adjusted,
            updatedAt: FieldValue.serverTimestamp(),
          },
          { merge: true }
        );
      }

      const nextSnapshots =
        preSnapshots.length > 0
          ? [...preSnapshots.slice(0, -1), nextPurchased]
          : [nextPurchased];

      // Decide how much of impacted gifts to reverse in this event
      let giftDiamondsRemainingToReverse = isFullOrderReversal ? Number.MAX_SAFE_INTEGER : deficit;
      const giftReversals: Array<{
        ref: any;
        data: GiftTransactionRecord;
        alloc: GiftOrderAllocation;
        takeDiamonds: number;
        fullyReversingThisOrder: boolean;
        revCents: number;
        revMicroCents: number;
        revPlatformCents: number;
      }> = [];

      let newlyReversedGiftDiamonds = 0;
      for (const item of impactedGifts) {
        if (!isFullOrderReversal && giftDiamondsRemainingToReverse <= 0) break;
        const alreadyRevDiamondsForOrder = Math.max(
          0,
          Math.floor(Number(item.data.reversedDiamondsByOrder?.[orderId] || 0))
        );
        const remainingAllocDiamonds = Math.max(0, item.alloc.diamonds - alreadyRevDiamondsForOrder);
        if (remainingAllocDiamonds <= 0) continue;

        const takeDiamonds = isFullOrderReversal
          ? remainingAllocDiamonds
          : Math.min(remainingAllocDiamonds, giftDiamondsRemainingToReverse);
        if (takeDiamonds <= 0) continue;

        const fullyReversingThisOrder = takeDiamonds >= remainingAllocDiamonds;
        const ratio = item.alloc.diamonds > 0 ? takeDiamonds / item.alloc.diamonds : 0;

        const totalAllocCents = Math.max(0, Math.floor(item.alloc.creatorCents || 0));
        const prevRevCentsForOrder = Math.max(
          0,
          Math.floor(Number((item.data as any).reversedCreatorCentsByOrder?.[orderId] || 0))
        );
        const remAllocCents = Math.max(0, totalAllocCents - prevRevCentsForOrder);
        const revCents = fullyReversingThisOrder
          ? remAllocCents
          : Math.min(remAllocCents, Math.round(totalAllocCents * ratio));

        const rawMicro = Math.max(
          0,
          Math.floor(
            item.alloc.creatorMicroCents !== undefined
              ? item.alloc.creatorMicroCents
              : (item.alloc.creatorCents || 0) * MICRO_CENTS_PER_CENT
          )
        );
        const prevRevMicroForOrder = Math.max(
          0,
          Math.floor(Number((item.data as any).reversedCreatorMicroCentsByOrder?.[orderId] || 0))
        );
        const remAllocMicro = Math.max(0, rawMicro - prevRevMicroForOrder);
        const revMicroCents = fullyReversingThisOrder
          ? remAllocMicro
          : Math.min(remAllocMicro, Math.round(rawMicro * ratio));

        const totalAllocPlatform = Math.max(0, Math.floor(item.alloc.platformCents || 0));
        const prevRevPlatForOrder = Math.max(
          0,
          Math.floor(Number((item.data as any).reversedPlatformCentsByOrder?.[orderId] || 0))
        );
        const remAllocPlat = Math.max(0, totalAllocPlatform - prevRevPlatForOrder);
        const revPlatformCents = fullyReversingThisOrder
          ? remAllocPlat
          : Math.min(remAllocPlat, Math.round(totalAllocPlatform * ratio));

        giftReversals.push({
          ...item,
          takeDiamonds,
          fullyReversingThisOrder,
          revCents,
          revMicroCents,
          revPlatformCents,
        });
        newlyReversedGiftDiamonds += takeDiamonds;
        if (!isFullOrderReversal) {
          giftDiamondsRemainingToReverse -= takeDiamonds;
        }
      }

      // Reverse VIP eligible spend for unbacked spent diamonds (at least newlyReversedGiftDiamonds or deficit)
      const spendToReverse = Math.max(deficit, newlyReversedGiftDiamonds);
      const nextLifetimeSpent = Math.max(0, ledgers.lifetimeEligibleSpent - spendToReverse);

      const walletPatch = buildWalletUpdateFields({
        userData: mergedData,
        nextPurchased,
        nextReward: ledgers.reward,
        nextLegacy: ledgers.legacy,
        nextLifetimeEligibleSpent: nextLifetimeSpent,
        snapshotBalances: nextSnapshots,
        config,
        allowVipDowngrade: spendToReverse > 0,
      });

      const nextStatus: PaymentOrderStatus =
        eventType === 'payment_reversed'
          ? 'reversed'
          : isFullOrderReversal
          ? 'refunded'
          : 'partially_refunded';
      const ledgerRef = db.collection(`users/${orderUid}/purchasedDiamondLedger`).doc();
      const txRef = db.collection(`users/${orderUid}/transactions`).doc();

      tx.set(eventRef, { eventId, provider, orderId, eventType, processedAt: FieldValue.serverTimestamp() });
      tx.update(orderRef, {
        status: nextStatus,
        refundedAmountCents: nextRefundedAmountCents,
        reversedDiamondsTotal: txPrevReversedDiamonds + deltaOrderDiamonds,
        refundedAt: FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp(),
      });
      tx.set(ledgerRef, {
        id: ledgerRef.id,
        uid: orderUid,
        kind: eventType === 'payment_refunded' ? 'refund_debit' : 'reversal_debit',
        amount: -debitable,
        balanceAfter: nextPurchased,
        orderId,
        provider,
        idempotencyKey: eventId,
        description: `Order ${orderId} ${nextStatus} (-${debitable} unspent Diamonds${deficit > 0 ? `, deficit ${deficit}` : ''})`,
        createdAt: FieldValue.serverTimestamp(),
      });
      tx.set(txRef, {
        id: txRef.id,
        userId: orderUid,
        amount: -debitable,
        type: nextStatus,
        ledger: 'purchased',
        description: `Order ${nextStatus}`,
        timestamp: FieldValue.serverTimestamp(),
      });
      tx.set(
        holderSnapRef,
        {
          dayId,
          uid: orderUid,
          purchasedDiamondsBalance: nextPurchased,
          updatedAt: FieldValue.serverTimestamp(),
        },
        { merge: true }
      );

      applySplitWrites(tx, db, orderUid, publicData, walletPatch.publicPatch, {
        ...walletPatch.privatePatch,
        purchasedOrderLots: existingLots,
        ...(deficit > 0
          ? {
              refundDebtDiamonds: FieldValue.increment(deficit),
              accountStanding: 'review_required',
            }
          : {}),
      });

      // Propagate chargeback/refund reversals to impacted Gifts and Recipient Creator Earnings
      let totalReversedCreatorCents = 0;
      const recipientDeductions = new Map<string, { cents: number; microCents: number }>();

      for (const revItem of giftReversals) {
        const {
          ref: gRef,
          data: gData,
          takeDiamonds,
          fullyReversingThisOrder,
          revCents,
          revMicroCents,
          revPlatformCents,
        } = revItem;

        const prevReversedOrders = Array.isArray(gData.reversedOrderIds) ? gData.reversedOrderIds : [];
        const nextReversedOrders = fullyReversingThisOrder
          ? Array.from(new Set([...prevReversedOrders, orderId]))
          : prevReversedOrders;
        const prevRevByOrder = { ...(gData.reversedDiamondsByOrder || {}) };
        prevRevByOrder[orderId] = Math.max(0, Math.floor(Number(prevRevByOrder[orderId] || 0))) + takeDiamonds;
        const prevRevCentsByOrder = { ...((gData as any).reversedCreatorCentsByOrder || {}) };
        prevRevCentsByOrder[orderId] = Math.max(0, Math.floor(Number(prevRevCentsByOrder[orderId] || 0))) + revCents;
        const prevRevMicroByOrder = { ...((gData as any).reversedCreatorMicroCentsByOrder || {}) };
        prevRevMicroByOrder[orderId] = Math.max(0, Math.floor(Number(prevRevMicroByOrder[orderId] || 0))) + revMicroCents;
        const prevRevPlatByOrder = { ...((gData as any).reversedPlatformCentsByOrder || {}) };
        prevRevPlatByOrder[orderId] = Math.max(0, Math.floor(Number(prevRevPlatByOrder[orderId] || 0))) + revPlatformCents;

        const allOrderIds = Array.isArray(gData.sourceOrderIds) ? gData.sourceOrderIds : [];
        const allReversed =
          allOrderIds.length > 0 && allOrderIds.every(id => nextReversedOrders.includes(id));

        totalReversedCreatorCents += revCents;
        if (revCents > 0 || revMicroCents > 0) {
          const cur = recipientDeductions.get(gData.recipientUid) || { cents: 0, microCents: 0 };
          cur.cents += revCents;
          cur.microCents += revMicroCents;
          recipientDeductions.set(gData.recipientUid, cur);
        }

        tx.update(gRef, {
          status: allReversed ? 'reversed' : gData.status,
          reversalStatus: allReversed ? 'reversed' : 'partially_reversed',
          reversedOrderIds: nextReversedOrders,
          reversedDiamondsByOrder: prevRevByOrder,
          reversedCreatorCentsByOrder: prevRevCentsByOrder,
          reversedCreatorMicroCentsByOrder: prevRevMicroByOrder,
          reversedPlatformCentsByOrder: prevRevPlatByOrder,
          reversedCreatorCents: FieldValue.increment(revCents),
          reversedCreatorMicroCents: FieldValue.increment(revMicroCents),
          reversedPlatformCents: FieldValue.increment(revPlatformCents),
          updatedAt: FieldValue.serverTimestamp(),
        });

        const cEntry = creatorLedgerByGiftId.get(gData.id);
        if (cEntry) {
          const prevEntryRev = Math.max(0, Math.floor(Number(cEntry.data.reversedCents || 0)));
          const nextEntryRev = prevEntryRev + revCents;
          const fullyReversed =
            nextEntryRev >= cEntry.data.creatorShareCents &&
            (revMicroCents > 0 || cEntry.data.creatorShareCents === 0 ? allReversed : true);
          tx.update(cEntry.ref, {
            status: fullyReversed ? 'reversed' : 'adjusted',
            reversedCents: nextEntryRev,
            reversedOrderIds: nextReversedOrders,
            updatedAt: FieldValue.serverTimestamp(),
          });
        }
      }

      // Deduct from each impacted recipient creator in waterfall:
      // Pending (micro-cent accurate) -> Available (micro-cent accurate) -> Cancel open withdrawals (Reserved) -> RecoveryDebt
      for (const [recUid, deduct] of recipientDeductions.entries()) {
        const recState = recipientStates.get(recUid);
        if (!recState) continue;
        const m = recState.mergedData;

        let pending = Math.max(0, Math.floor(Number(m.creatorPendingEarningsCents || 0)));
        let pendingSubCentMicros = Math.max(0, Math.floor(Number(m.creatorPendingSubCentMicros || 0)));
        let available = Math.max(0, Math.floor(Number(m.creatorAvailableEarningsCents || 0)));
        let availableSubCentMicros = Math.max(0, Math.floor(Number(m.creatorAvailableSubCentMicros || 0)));
        let reserved = Math.max(0, Math.floor(Number(m.creatorReservedEarningsCents || 0)));
        let debt = Math.max(0, Math.floor(Number(m.creatorRecoveryDebtCents || 0)));

        let remMicro = Math.max(deduct.cents * MICRO_CENTS_PER_CENT, deduct.microCents);

        const pendingMicroPool = pending * MICRO_CENTS_PER_CENT + pendingSubCentMicros;
        const fromPendingMicro = Math.min(pendingMicroPool, remMicro);
        const nextPendingMicroPool = pendingMicroPool - fromPendingMicro;
        pending = Math.floor(nextPendingMicroPool / MICRO_CENTS_PER_CENT);
        pendingSubCentMicros = nextPendingMicroPool % MICRO_CENTS_PER_CENT;
        remMicro -= fromPendingMicro;

        const availMicroPool = available * MICRO_CENTS_PER_CENT + availableSubCentMicros;
        const fromAvailMicro = Math.min(availMicroPool, remMicro);
        const nextAvailMicroPool = availMicroPool - fromAvailMicro;
        available = Math.floor(nextAvailMicroPool / MICRO_CENTS_PER_CENT);
        availableSubCentMicros = nextAvailMicroPool % MICRO_CENTS_PER_CENT;
        remMicro -= fromAvailMicro;

        // Convert remaining shortfall after pending + available to whole cents
        let remCents = Math.floor(remMicro / MICRO_CENTS_PER_CENT);
        const openWithdrawals = recipientOpenWithdrawals.get(recUid) || [];

        if (remCents > 0 && openWithdrawals.length > 0) {
          for (const wd of openWithdrawals) {
            if (remCents <= 0 || reserved <= 0) break;
            const wdAmount = Math.max(0, Math.floor(Number(wd.data.amountUsdCents || 0)));
            const releasable = Math.min(reserved, wdAmount);
            if (releasable <= 0) continue;

            reserved -= releasable;
            const seize = Math.min(releasable, remCents);
            remCents -= seize;
            const unseizedSurplus = releasable - seize;
            if (unseizedSurplus > 0) {
              available += unseizedSurplus;
            }

            tx.update(wd.ref, {
              status: 'rejected',
              reviewNote: `Auto-rejected due to upstream payment ${nextStatus} (${orderId})`,
              updatedAt: FieldValue.serverTimestamp(),
            });
            const auditRef = db.collection('economyAuditLogs').doc();
            tx.set(auditRef, {
              id: auditRef.id,
              actorUid: 'system_webhook',
              action: 'withdrawal_auto_rejected_chargeback',
              targetType: 'withdrawal',
              targetId: wd.data.id,
              summary: `Auto-rejected open withdrawal ${wd.data.id} ($${(wdAmount / 100).toFixed(2)}) to cover chargeback ($${(seize / 100).toFixed(2)}) for order ${orderId}`,
              createdAt: FieldValue.serverTimestamp(),
            });
          }
        }

        // Only in-flight non-cancellable reserved funds (e.g. 'processing') or already-paid shortfalls become RecoveryDebt (no double-counting!)
        let addedDebt = 0;
        if (remCents > 0) {
          const fromNonCancellableReserved = Math.min(reserved, remCents);
          reserved -= fromNonCancellableReserved;
          remCents -= fromNonCancellableReserved;
          addedDebt = remCents + fromNonCancellableReserved;
          debt += addedDebt;
        }

        const cAdjLedgerRef = db.collection(`users/${recUid}/creatorEarningsLedger`).doc();
        tx.set(cAdjLedgerRef, {
          id: cAdjLedgerRef.id,
          creatorUid: recUid,
          senderUid: orderUid,
          giftTransactionId: giftReversals.find(g => g.data.recipientUid === recUid)?.data.id || orderId,
          giftId: 'chargeback_reversal',
          giftName: `Chargeback Reversal (${orderId})`,
          giftDiamondCost: 0,
          purchasedDiamondsUsed: 0,
          rewardDiamondsUsed: 0,
          legacyDiamondsUsed: 0,
          diamondNetValueUsdCentsSnapshot: 0,
          grossEligibleRevenueCents: 0,
          creatorSharePctSnapshot: 0,
          platformSharePctSnapshot: 0,
          creatorShareCents: -deduct.cents,
          creatorShareMicroCents: -deduct.microCents,
          platformShareCents: 0,
          status: 'reversed',
          configVersion: config.version,
          createdAt: FieldValue.serverTimestamp(),
        });

        applySplitWrites(
          tx,
          db,
          recUid,
          recState.publicData,
          {},
          {
            creatorPendingEarningsCents: pending,
            creatorPendingSubCentMicros: pendingSubCentMicros,
            creatorAvailableEarningsCents: available,
            creatorAvailableSubCentMicros: availableSubCentMicros,
            creatorReservedEarningsCents: reserved,
            creatorRecoveryDebtCents: debt,
            creatorReversedEarningsCents: FieldValue.increment(deduct.cents),
            creatorAdjustedEarningsCents: FieldValue.increment(-deduct.cents),
            ...(addedDebt > 0 ? { accountStanding: 'review_required' } : {}),
          }
        );
      }

      return {
        duplicate: false,
        orderId,
        status: nextStatus,
        refundedAmountCents: nextRefundedAmountCents,
        debitedDiamonds: debitable,
        deficitDiamonds: deficit,
        reversedCreatorCents: totalReversedCreatorCents,
      };
    });
  });
}

// =====================================================================
// CREATOR PENDING EARNINGS MATURATION ENGINE (C2)
// =====================================================================

export async function releaseMaturedCreatorEarnings(params: {
  db: any;
  creatorUid: string;
  nowMs: number;
  withLock?: <T>(key: string, fn: () => Promise<T>) => Promise<T>;
}): Promise<{ releasedCents: number; offsetDebtCents: number; maturedCount: number }> {
  const { db, creatorUid, nowMs, withLock } = params;
  const run = async () => {
    const ledgerCol = db.collection(`users/${creatorUid}/creatorEarningsLedger`);
    let totalReleasedCents = 0;
    let totalOffsetDebtCents = 0;
    let totalMaturedCount = 0;

    for (let batch = 0; batch < 10; batch++) {
      let pendingDocs: any[] = [];
      if (typeof ledgerCol.where === 'function') {
        const q = ledgerCol.where('status', '==', 'pending').orderBy('availableAtMs', 'asc').limit(100);
        const snap = await q.get();
        pendingDocs = snap.docs || [];
      } else {
        const snap = await ledgerCol.get();
        pendingDocs = (snap.docs || []).filter((d: any) => d.data()?.status === 'pending').slice(0, 100);
      }

      const dueDocs = pendingDocs.filter(d => {
        const availAt = Number(d.data()?.availableAtMs || 0);
        return availAt <= nowMs;
      });
      if (dueDocs.length === 0) break;

      const batchRes = await db.runTransaction(async (tx: any) => {
        const [{ userDoc, publicData, mergedData }, ...txLedgerDocs] = await Promise.all([
          readUserAndFinancialData(tx, db, creatorUid),
          ...dueDocs.map((d: any) => tx.get(d.ref)),
        ]);
        if (!userDoc.exists) {
          return { releasedCents: 0, offsetDebtCents: 0, maturedCount: 0 };
        }

        let rawMaturedCents = 0;
        let maturedCount = 0;
        const refsToRelease: any[] = [];
        for (const lDoc of txLedgerDocs) {
          if (!lDoc.exists) continue;
          const lData = lDoc.data() || {};
          if (lData.status !== 'pending' || Number(lData.availableAtMs || 0) > nowMs) continue;
          const netShare = Math.max(
            0,
            Math.floor(Number(lData.creatorShareCents || 0) - Number(lData.reversedCents || 0))
          );
          rawMaturedCents += netShare;
          maturedCount += 1;
          refsToRelease.push(lDoc.ref);
        }

        if (maturedCount === 0) {
          return { releasedCents: 0, offsetDebtCents: 0, maturedCount: 0 };
        }

        const currentPending = Math.max(0, Math.floor(Number(mergedData.creatorPendingEarningsCents || 0)));
        const releasable = Math.min(currentPending, rawMaturedCents);
        const nextPending = currentPending - releasable;

        const currentDebt = Math.max(0, Math.floor(Number(mergedData.creatorRecoveryDebtCents || 0)));
        const offsetDebtCents = Math.min(currentDebt, releasable);
        const netToAvailable = releasable - offsetDebtCents;
        const nextDebt = currentDebt - offsetDebtCents;
        const currentAvail = Math.max(0, Math.floor(Number(mergedData.creatorAvailableEarningsCents || 0)));

        for (const ref of refsToRelease) {
          tx.update(ref, {
            status: 'available',
            releasedAtMs: nowMs,
            updatedAt: FieldValue.serverTimestamp(),
          });
        }

        applySplitWrites(
          tx,
          db,
          creatorUid,
          publicData,
          {},
          {
            creatorPendingEarningsCents: nextPending,
            creatorAvailableEarningsCents: currentAvail + netToAvailable,
            ...(offsetDebtCents > 0 ? { creatorRecoveryDebtCents: nextDebt } : {}),
          }
        );

        return { releasedCents: netToAvailable, offsetDebtCents, maturedCount };
      });

      totalReleasedCents += batchRes.releasedCents;
      totalOffsetDebtCents += batchRes.offsetDebtCents;
      totalMaturedCount += batchRes.maturedCount;

      if (dueDocs.length < 100 || batchRes.maturedCount === 0) break;
    }

    return {
      releasedCents: totalReleasedCents,
      offsetDebtCents: totalOffsetDebtCents,
      maturedCount: totalMaturedCount,
    };
  };

  if (withLock) {
    return withLock(`creator_maturation:${creatorUid}`, run);
  }
  return run();
}

// =====================================================================
// 3. ATOMIC VIRTUAL GIFTS & CREATOR 50/50 REVENUE SHARING ENGINE (H2, H6, M4)
// =====================================================================

export async function sendVirtualGift(params: {
  db: any;
  senderUid: string;
  recipientUid: string;
  giftId: string;
  quantity: number;
  contextType: 'private_chat' | 'voice_room' | 'user_profile' | 'creator_profile';
  contextId?: string;
  fundingSource?: 'purchased_first' | 'reward_first' | 'purchased_only';
  idempotencyKey: string;
  nowMs: number;
  withLock: <T>(key: string, fn: () => Promise<T>) => Promise<T>;
}) {
  const {
    db,
    senderUid,
    recipientUid,
    giftId,
    quantity,
    contextType,
    contextId,
    fundingSource = 'purchased_first',
    idempotencyKey,
    nowMs,
    withLock,
  } = params;

  if (!isValidId(recipientUid) || senderUid === recipientUid) {
    throw createEconomyError(400, 'Invalid gift recipient.', 'invalid_recipient');
  }
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 100) {
    throw createEconomyError(400, 'Gift quantity must be an integer between 1 and 100.', 'invalid_quantity');
  }
  if (!isValidId(idempotencyKey)) {
    throw createEconomyError(400, 'Valid idempotencyKey is required.', 'invalid_idempotency_key');
  }

  // H2 pre-check for required contextIds
  if ((contextType === 'voice_room' || contextType === 'private_chat') && !isValidId(contextId)) {
    throw createEconomyError(400, `A valid contextId is required for ${contextType} gifts.`, 'invalid_context');
  }

  const config = await getEffectiveEconomyConfig(db);
  if (!config.features.giftsEnabled) {
    throw createEconomyError(403, 'Virtual gifts are currently disabled.', 'gifts_disabled');
  }

  const gift = config.gifts.find(g => g.id === giftId && g.active);
  if (!gift) {
    throw createEconomyError(404, 'Selected gift is unavailable.', 'gift_not_found');
  }
  if (gift.limitedUntil && Date.parse(gift.limitedUntil) < nowMs) {
    throw createEconomyError(400, 'This limited-time gift has expired.', 'gift_expired');
  }
  if (gift.isRoomOnly && contextType !== 'voice_room') {
    throw createEconomyError(400, `${gift.name} can only be sent inside a Voice Room.`, 'room_only_gift');
  }

  const dayId = getUtcDayId(nowMs);
  const snapshotBalances = await resolveHolderWindowSnapshots({
    db,
    uid: senderUid,
    method: config.holderPolicy.calculationMethod,
    todayDayId: dayId,
  });

  let privateChatMeta: any = null;

  const giftTxRecord = await withLock<GiftTransactionRecord & { senderBalances: Record<string, any> }>(
    `gift_sender:${senderUid}`,
    () =>
      db.runTransaction(async (tx: any) => {
        const idemRef = db.doc(`giftIdempotency/${senderUid}_${idempotencyKey}`);
        const blockARef = db.doc(`users/${recipientUid}/blocks/${senderUid}`);
        const blockBRef = db.doc(`users/${senderUid}/blocks/${recipientUid}`);
        const holderSnapRef = db.doc(`users/${senderUid}/holderSnapshots/${dayId}`);
        const contextRef =
          contextType === 'voice_room' && contextId
            ? db.doc(`rooms/${contextId}`)
            : contextType === 'private_chat' && contextId
            ? db.doc(`conversations/${contextId}`)
            : null;

        const [
          idemDoc,
          senderState,
          recipientState,
          blockADoc,
          blockBDoc,
          holderSnapDoc,
          contextDoc,
        ] = await Promise.all([
          tx.get(idemRef),
          readUserAndFinancialData(tx, db, senderUid),
          readUserAndFinancialData(tx, db, recipientUid),
          tx.get(blockARef),
          tx.get(blockBRef),
          tx.get(holderSnapRef),
          contextRef ? tx.get(contextRef) : Promise.resolve(null),
        ]);

        if (idemDoc.exists) {
          throw createEconomyError(409, 'Duplicate gift submission blocked.', 'duplicate_gift');
        }
        if (!senderState.userDoc.exists || !recipientState.userDoc.exists) {
          throw createEconomyError(404, 'Sender or recipient profile not found.', 'user_not_found');
        }
        if (blockADoc.exists || blockBDoc.exists) {
          throw createEconomyError(403, 'Cannot send gifts between blocked users.', 'blocked');
        }

        const senderData = senderState.mergedData;
        const recipientData = recipientState.mergedData;

        // C2: Enforce accountStanding (suspended & review_required)
        enforceGoodAccountStanding(senderData, 'sending gifts');

        // H2: Transactional gift context authorization
        if (contextType === 'voice_room') {
          if (!contextDoc || !contextDoc.exists) {
            throw createEconomyError(404, 'Voice room not found.', 'room_not_found');
          }
          const rData = contextDoc.data() || {};
          if (!['active', 'empty_grace_period'].includes(String(rData.status || ''))) {
            throw createEconomyError(400, 'Gifts can only be sent inside active Voice Rooms.', 'room_not_active');
          }
          const roster = new Set<string>(
            [
              rData.hostUserId,
              rData.currentHostUid,
              ...(Array.isArray(rData.coHostUids) ? rData.coHostUids : []),
              ...(Array.isArray(rData.moderatorUids) ? rData.moderatorUids : []),
              ...(Array.isArray(rData.speakerUids) ? rData.speakerUids : []),
              ...(Array.isArray(rData.listenerUids) ? rData.listenerUids : []),
            ].filter(Boolean)
          );
          if (!roster.has(senderUid) || !roster.has(recipientUid)) {
            throw createEconomyError(
              403,
              'Both sender and recipient must be active participants in the Voice Room.',
              'not_room_participant'
            );
          }
        } else if (contextType === 'private_chat') {
          if (!contextDoc || !contextDoc.exists) {
            throw createEconomyError(404, 'Direct conversation not found.', 'conversation_not_found');
          }
          const cData = contextDoc.data() || {};
          if (cData.isGroup === true) {
            throw createEconomyError(400, 'Private chat gifts require a 1:1 direct conversation.', 'invalid_context');
          }
          const participants: string[] = Array.isArray(cData.participantUids) ? cData.participantUids : [];
          if (!participants.includes(senderUid) || !participants.includes(recipientUid)) {
            throw createEconomyError(403, 'You are not a participant of this conversation.', 'not_conversation_participant');
          }
          if (cData.temporarySession?.status === 'ended') {
            throw createEconomyError(403, 'Temporary chat session has ended.', 'session_ended');
          }
          const endsAtMs = toMillis(cData.temporarySession?.endsAt);
          if (endsAtMs > 0 && endsAtMs <= nowMs) {
            throw createEconomyError(403, 'Temporary chat session has expired.', 'session_expired');
          }
          privateChatMeta = {
            retentionMode: cData.retentionMode,
            retentionMinutes: typeof cData.retentionMinutes === 'number' ? cData.retentionMinutes : undefined,
          };
        } else if (contextType === 'creator_profile') {
          if (recipientData.creatorStatus !== 'approved') {
            throw createEconomyError(400, 'Recipient is not an approved creator.', 'recipient_not_creator');
          }
        }

        const senderHolderLevel = Number(senderState.publicData.holderLevel || 0);
        const senderVipTier = (senderState.publicData.vipTier as VipTierId) || 'none';

        if (gift.minHolderLevel && senderHolderLevel < gift.minHolderLevel) {
          throw createEconomyError(
            403,
            `${gift.name} requires Holder Level ${gift.minHolderLevel}+.`,
            'holder_level_required'
          );
        }
        if (gift.minVipTier && !isVipRankSufficient(senderVipTier, gift.minVipTier)) {
          throw createEconomyError(
            403,
            `${gift.name} requires ${gift.minVipTier.replace('_', ' ')} status.`,
            'vip_tier_required'
          );
        }
        if (gift.isVipOnly && !gift.minVipTier && senderVipTier === 'none') {
          throw createEconomyError(403, `${gift.name} is exclusive to Lifetime VIP members.`, 'vip_required');
        }

        const discountPct = resolveGiftDiscountPct(gift, senderHolderLevel, senderVipTier, config.benefitPolicy);
        const discountedUnitCost = Math.max(1, Math.round(gift.diamondCost * (1 - discountPct / 100)));
        const totalDiamondCost = discountedUnitCost * quantity;
        if (totalDiamondCost <= 0) {
          throw createEconomyError(400, 'Invalid computed gift cost.');
        }

        const ledgers = resolveLedgersFromUserData(senderData);

        let purchasedUsed = 0;
        let rewardUsed = 0;
        let legacyUsed = 0;

        if (fundingSource === 'purchased_only') {
          if (ledgers.purchased < totalDiamondCost) {
            throw createEconomyError(
              400,
              `Insufficient Purchased Diamonds (${ledgers.purchased}/${totalDiamondCost}).`,
              'insufficient_purchased_balance'
            );
          }
          purchasedUsed = totalDiamondCost;
        } else {
          if (ledgers.spendable < totalDiamondCost) {
            throw createEconomyError(
              400,
              `Insufficient Diamonds (${ledgers.spendable}/${totalDiamondCost} needed).`,
              'insufficient_balance'
            );
          }
          let remaining = totalDiamondCost;
          if (fundingSource === 'reward_first') {
            rewardUsed = Math.min(ledgers.reward, remaining);
            remaining -= rewardUsed;
            purchasedUsed = Math.min(ledgers.purchased, remaining);
            remaining -= purchasedUsed;
            legacyUsed = Math.min(ledgers.legacy, remaining);
            remaining -= legacyUsed;
          } else {
            purchasedUsed = Math.min(ledgers.purchased, remaining);
            remaining -= purchasedUsed;
            legacyUsed = Math.min(ledgers.legacy, remaining);
            remaining -= legacyUsed;
            rewardUsed = Math.min(ledgers.reward, remaining);
            remaining -= rewardUsed;
          }
          if (remaining !== 0) {
            throw createEconomyError(400, 'Unable to allocate Diamond balance atomically.', 'insufficient_balance');
          }
        }

        // C2: FIFO Purchased Order Lot attribution
        const nextLots: PurchasedOrderLot[] = Array.isArray(senderData.purchasedOrderLots)
          ? senderData.purchasedOrderLots
              .filter((l: any) => l && Number(l.remainingDiamonds) > 0)
              .map((l: any) => ({ ...l, remainingDiamonds: Math.floor(Number(l.remainingDiamonds)) }))
          : [];
        const trackedLotTotal = nextLots.reduce((acc, l) => acc + l.remainingDiamonds, 0);
        if (trackedLotTotal < ledgers.purchased) {
          nextLots.unshift({
            orderId: 'legacy_unattributed',
            provider: 'stripe',
            remainingDiamonds: ledgers.purchased - trackedLotTotal,
            purchasedAtMs: 0,
          });
        }

        const consumedLots: Array<{ orderId: string; provider: PaymentProviderId; diamonds: number }> = [];
        let remToConsume = purchasedUsed;
        const remainingLotsAfterSpend: PurchasedOrderLot[] = [];
        for (const lot of nextLots) {
          if (remToConsume > 0 && lot.remainingDiamonds > 0) {
            const take = Math.min(lot.remainingDiamonds, remToConsume);
            consumedLots.push({ orderId: lot.orderId, provider: lot.provider, diamonds: take });
            remToConsume -= take;
            const left = lot.remainingDiamonds - take;
            if (left > 0) {
              remainingLotsAfterSpend.push({ ...lot, remainingDiamonds: left });
            }
          } else if (lot.remainingDiamonds > 0) {
            remainingLotsAfterSpend.push(lot);
          }
        }

        const nextPurchased = ledgers.purchased - purchasedUsed;
        const nextReward = ledgers.reward - rewardUsed;
        const nextLegacy = ledgers.legacy - legacyUsed;
        const nextLifetimeSpent = ledgers.lifetimeEligibleSpent + purchasedUsed;

        const nextSnapshots =
          snapshotBalances.length > 0
            ? [...snapshotBalances.slice(0, -1), nextPurchased]
            : [nextPurchased];

        const senderWalletPatch = buildWalletUpdateFields({
          userData: senderData,
          nextPurchased,
          nextReward,
          nextLegacy,
          nextLifetimeEligibleSpent: nextLifetimeSpent,
          snapshotBalances: nextSnapshots,
          config,
        });

        // M4 + C2: Exact Micro-Cents Creator Revenue Calculation (1 cent = 10,000 microCents)
        const recipientApprovedCreator = recipientData.creatorStatus === 'approved';
        const creatorEligible = recipientApprovedCreator && purchasedUsed > 0;
        const grossMicroCents = creatorEligible
          ? Math.round(purchasedUsed * config.creatorPolicy.diamondNetValueUsdCents * MICRO_CENTS_PER_CENT)
          : 0;
        const creatorShareMicroCents = creatorEligible
          ? Math.floor((grossMicroCents * config.creatorPolicy.creatorSharePct) / 100)
          : 0;
        const platformShareMicroCents = creatorEligible ? Math.max(0, grossMicroCents - creatorShareMicroCents) : 0;

        const holdDays = Math.max(0, Math.floor(Number(config.creatorPolicy.settlementHoldDays ?? 14)));
        const usePendingSettlement = holdDays > 0;

        // Roll fractional sub-cent buffer cleanly into integer cents so odd diamond gifts never permanently drop fractions!
        const prevSubCent = usePendingSettlement
          ? Math.max(0, Math.floor(Number(recipientData.creatorPendingSubCentMicros || 0)))
          : Math.max(0, Math.floor(Number(recipientData.creatorAvailableSubCentMicros || 0)));
        const combinedMicro = prevSubCent + creatorShareMicroCents;
        const creditedWholeCents = Math.floor(combinedMicro / MICRO_CENTS_PER_CENT);
        const nextSubCentMicros = combinedMicro % MICRO_CENTS_PER_CENT;
        const grossEligibleRevenueCents = Math.round(grossMicroCents / MICRO_CENTS_PER_CENT);
        const creatorEarningsCents = creditedWholeCents;
        const platformShareCents = Math.round(platformShareMicroCents / MICRO_CENTS_PER_CENT);

        // Allocate creator/platform cents proportionally across consumed order lots for exact chargeback reversal
        const sourceOrderAllocations: GiftOrderAllocation[] = [];
        if (consumedLots.length > 0) {
          let allocCreatorCentsRem = creatorEarningsCents;
          let allocCreatorMicroRem = creatorShareMicroCents;
          let allocPlatformCentsRem = platformShareCents;
          consumedLots.forEach((lot, idx) => {
            const isLast = idx === consumedLots.length - 1;
            const ratio = purchasedUsed > 0 ? lot.diamonds / purchasedUsed : 0;
            const cCents = isLast ? allocCreatorCentsRem : Math.floor(creatorEarningsCents * ratio);
            const cMicro = isLast ? allocCreatorMicroRem : Math.floor(creatorShareMicroCents * ratio);
            const pCents = isLast ? allocPlatformCentsRem : Math.floor(platformShareCents * ratio);
            allocCreatorCentsRem -= cCents;
            allocCreatorMicroRem -= cMicro;
            allocPlatformCentsRem -= pCents;
            sourceOrderAllocations.push({
              orderId: lot.orderId,
              provider: lot.provider,
              diamonds: lot.diamonds,
              creatorCents: cCents,
              creatorMicroCents: cMicro,
              platformCents: pCents,
            });
          });
        }
        const sourceOrderIds = Array.from(new Set(sourceOrderAllocations.map(a => a.orderId)));

        const giftTxRef = db.collection('giftTransactions').doc();
        const giftTxId = giftTxRef.id;

        const baseRecord: GiftTransactionRecord = {
          id: giftTxId,
          idempotencyKey,
          senderUid,
          senderName: String(senderData.displayName || 'NixTalk Member'),
          recipientUid,
          recipientName: String(recipientData.displayName || 'NixTalk Member'),
          contextType,
          ...(contextId ? { contextId } : {}),
          giftId: gift.id,
          giftName: gift.name,
          giftIcon: gift.icon,
          quantity,
          unitCost: discountedUnitCost,
          discountAppliedPct: discountPct,
          totalDiamondCost,
          purchasedDiamondsUsed: purchasedUsed,
          rewardDiamondsUsed: rewardUsed,
          legacyDiamondsUsed: legacyUsed,
          creatorEligible,
          creatorEarningsCents,
          creatorEarningsMicroCents: creatorShareMicroCents,
          platformShareCents,
          ...(sourceOrderIds.length > 0 ? { sourceOrderIds, sourceOrderAllocations } : {}),
          reversalStatus: 'none',
          configVersion: config.version,
          status: 'completed',
          createdAt: FieldValue.serverTimestamp(),
        };

        tx.set(idemRef, {
          giftTxId,
          senderUid,
          idempotencyKey,
          createdAt: FieldValue.serverTimestamp(),
        });
        tx.set(giftTxRef, baseRecord);
        // The payment orders behind a gift belong to its sender. Refunds read them from giftTransactions.
        const { sourceOrderIds: _orderIds, sourceOrderAllocations: _allocations, ...receivedRecord } = baseRecord;
        // H6: Explicit direction on each user's personal giftHistory subcollection
        tx.set(db.doc(`users/${senderUid}/giftHistory/${giftTxId}`), {
          ...baseRecord,
          direction: 'sent',
        });
        tx.set(db.doc(`users/${recipientUid}/giftHistory/${giftTxId}`), {
          ...receivedRecord,
          direction: 'received',
        });

        if (purchasedUsed > 0) {
          const pRef = db.collection(`users/${senderUid}/purchasedDiamondLedger`).doc();
          tx.set(pRef, {
            id: pRef.id,
            uid: senderUid,
            kind: 'gift_spend',
            amount: -purchasedUsed,
            balanceAfter: nextPurchased,
            giftTransactionId: giftTxId,
            description: `Sent ${quantity}x ${gift.name} to ${baseRecord.recipientName}`,
            createdAt: FieldValue.serverTimestamp(),
          });
        }
        if (rewardUsed > 0) {
          const rRef = db.collection(`users/${senderUid}/rewardDiamondLedger`).doc();
          tx.set(rRef, {
            id: rRef.id,
            uid: senderUid,
            kind: 'gift_spend',
            amount: -rewardUsed,
            balanceAfter: nextReward,
            giftTransactionId: giftTxId,
            description: `Sent ${quantity}x ${gift.name} to ${baseRecord.recipientName} (Reward Diamonds)`,
            createdAt: FieldValue.serverTimestamp(),
          });
        }

        // L2: Explicit ledger label on legacy-compatible transactions subcollection
        const ledgerTag =
          purchasedUsed > 0 && rewardUsed === 0 && legacyUsed === 0
            ? 'purchased'
            : rewardUsed > 0 && purchasedUsed === 0 && legacyUsed === 0
            ? 'reward'
            : legacyUsed > 0 && purchasedUsed === 0 && rewardUsed === 0
            ? 'legacy'
            : 'mixed';
        const senderTxRef = db.collection(`users/${senderUid}/transactions`).doc();
        tx.set(senderTxRef, {
          id: senderTxRef.id,
          userId: senderUid,
          amount: -totalDiamondCost,
          type: 'spent',
          ledger: ledgerTag,
          description: `Gifted ${quantity}x ${gift.name} to ${baseRecord.recipientName}`,
          timestamp: FieldValue.serverTimestamp(),
        });

        tx.set(
          holderSnapRef,
          {
            dayId,
            uid: senderUid,
            purchasedDiamondsBalance: nextPurchased,
            updatedAt: FieldValue.serverTimestamp(),
          },
          { merge: true }
        );
        applySplitWrites(tx, db, senderUid, senderState.publicData, senderWalletPatch.publicPatch, {
          ...senderWalletPatch.privatePatch,
          purchasedOrderLots: remainingLotsAfterSpend,
        });

        // Update recipient creator counters / earnings ledger atomically in users/{recipientUid}/private/financial
        const recipientPrivateUpdates: Record<string, any> = {
          creatorGiftsReceivedCount: FieldValue.increment(quantity),
          creatorPurchasedDiamondsReceived: FieldValue.increment(purchasedUsed),
          creatorRewardDiamondsReceived: FieldValue.increment(rewardUsed),
        };
        if (creatorEligible && creatorShareMicroCents > 0) {
          const availableAtMs = usePendingSettlement ? nowMs + holdDays * DAY_MS : nowMs;
          const cLedgerRef = db.collection(`users/${recipientUid}/creatorEarningsLedger`).doc();
          tx.set(cLedgerRef, {
            id: cLedgerRef.id,
            creatorUid: recipientUid,
            senderUid,
            giftTransactionId: giftTxId,
            giftId: gift.id,
            giftName: gift.name,
            giftDiamondCost: totalDiamondCost,
            purchasedDiamondsUsed: purchasedUsed,
            rewardDiamondsUsed: rewardUsed,
            legacyDiamondsUsed: legacyUsed,
            diamondNetValueUsdCentsSnapshot: config.creatorPolicy.diamondNetValueUsdCents,
            grossEligibleRevenueCents,
            creatorSharePctSnapshot: config.creatorPolicy.creatorSharePct,
            platformSharePctSnapshot: config.creatorPolicy.platformSharePct,
            creatorShareCents: creditedWholeCents,
            creatorShareMicroCents,
            platformShareCents,
            availableAtMs,
            status: usePendingSettlement ? 'pending' : 'available',
            configVersion: config.version,
            createdAt: FieldValue.serverTimestamp(),
          });

          if (usePendingSettlement) {
            if (creditedWholeCents > 0) {
              recipientPrivateUpdates.creatorPendingEarningsCents = FieldValue.increment(creditedWholeCents);
            }
            recipientPrivateUpdates.creatorPendingSubCentMicros = nextSubCentMicros;
          } else {
            if (creditedWholeCents > 0) {
              recipientPrivateUpdates.creatorAvailableEarningsCents = FieldValue.increment(creditedWholeCents);
            }
            recipientPrivateUpdates.creatorAvailableSubCentMicros = nextSubCentMicros;
          }
        }
        applySplitWrites(tx, db, recipientUid, recipientState.publicData, {}, recipientPrivateUpdates);

        return {
          ...baseRecord,
          senderBalances: {
            purchasedDiamondsBalance: nextPurchased,
            rewardDiamondsBalance: nextReward,
            legacyDiamondsBalance: nextLegacy,
            spendableDiamondBalance: nextPurchased + nextReward + nextLegacy,
            holderLevel: senderWalletPatch.holderLevel,
            holderLevelName: senderWalletPatch.holderLevelName,
            vipTier: senderWalletPatch.vipTier,
            vipTierName: senderWalletPatch.vipTierName,
          },
        };
      })
  );

  // Best-effort non-financial context & notification writes (respecting conversation retention/expiry)
  try {
    if (contextType === 'private_chat' && contextId && isValidId(contextId)) {
      const isTempChat =
        privateChatMeta?.retentionMode === 'temporary' ||
        privateChatMeta?.retentionMode === 'temporary_messages';
      const ttlMins =
        typeof privateChatMeta?.retentionMinutes === 'number' && privateChatMeta.retentionMinutes > 0
          ? privateChatMeta.retentionMinutes
          : typeof privateChatMeta?.retentionPolicy?.global === 'number' && privateChatMeta.retentionPolicy.global > 0
          ? privateChatMeta.retentionPolicy.global
          : 0;
      const expiresAt = isTempChat && ttlMins > 0 ? nowMs + ttlMins * 60_000 : null;
      const msgRef = db.collection(`conversations/${contextId}/messages`).doc();
      await msgRef.set({
        id: msgRef.id,
        conversationId: contextId,
        senderId: senderUid,
        senderName: giftTxRecord.senderName,
        content: `Sent ${quantity}x ${gift.icon} ${gift.name} (${giftTxRecord.totalDiamondCost} Diamonds)`,
        messageType: 'gift',
        ...(expiresAt ? { expiresAt } : {}),
        giftPayload: {
          giftId: gift.id,
          giftName: gift.name,
          giftIcon: gift.icon,
          quantity,
          totalDiamondCost: giftTxRecord.totalDiamondCost,
          recipientUid,
          recipientName: giftTxRecord.recipientName,
          giftTransactionId: giftTxRecord.id,
        },
        status: 'sent',
        timestamp: FieldValue.serverTimestamp(),
      });
      await db.doc(`conversations/${contextId}`).update({
        lastMessage: `${gift.icon} Sent ${quantity}x ${gift.name}`,
        lastMessageSenderId: senderUid,
        lastMessageSenderName: giftTxRecord.senderName,
        lastMessageTime: FieldValue.serverTimestamp(),
      }).catch(() => {});
    } else if (contextType === 'voice_room' && contextId && isValidId(contextId)) {
      const msgRef = db.collection(`rooms/${contextId}/messages`).doc();
      await msgRef.set({
        id: msgRef.id,
        roomId: contextId,
        senderId: senderUid,
        senderName: giftTxRecord.senderName,
        content: `🎁 gifted ${quantity}x ${gift.icon} ${gift.name} to ${giftTxRecord.recipientName}`,
        messageType: 'gift',
        giftPayload: {
          giftId: gift.id,
          giftName: gift.name,
          giftIcon: gift.icon,
          quantity,
          totalDiamondCost: giftTxRecord.totalDiamondCost,
          recipientUid,
          recipientName: giftTxRecord.recipientName,
          giftTransactionId: giftTxRecord.id,
        },
        timestamp: FieldValue.serverTimestamp(),
      });
    }

    const notifRef = db.collection(`users/${recipientUid}/notifications`).doc();
    await notifRef.set({
      id: notifRef.id,
      recipientId: recipientUid,
      senderId: senderUid,
      senderName: giftTxRecord.senderName,
      type: 'gift_received',
      title: `Received ${quantity}x ${gift.icon} ${gift.name}`,
      body: `${giftTxRecord.senderName} sent you a virtual gift.`,
      read: false,
      createdAt: FieldValue.serverTimestamp(),
    });
  } catch {
    // Non-blocking UI event write
  }

  return giftTxRecord;
}

// =====================================================================
// 4. CREATOR MONETIZATION, ENCRYPTED PAYOUTS & WITHDRAWALS (H4, L3)
// =====================================================================

export async function submitCreatorApplication(params: {
  db: any;
  uid: string;
  declaredAge: number;
  payoutCountry: string;
  payoutAccountSummary: string;
  termsAccepted: boolean;
  nowMs: number;
  isProduction?: boolean;
}) {
  const { db, uid, declaredAge, payoutCountry, payoutAccountSummary, termsAccepted, nowMs, isProduction } = params;
  const config = await getEffectiveEconomyConfig(db);
  if (!config.features.creatorMonetizationEnabled) {
    throw createEconomyError(403, 'Creator applications are currently paused.', 'creator_disabled');
  }
  if (!termsAccepted) {
    throw createEconomyError(400, 'You must accept creator monetization terms.');
  }
  if (!Number.isFinite(declaredAge) || declaredAge < config.creatorPolicy.minAgeYears) {
    throw createEconomyError(
      400,
      `Creator eligibility requires minimum age of ${config.creatorPolicy.minAgeYears}.`,
      'age_ineligible'
    );
  }
  const cleanPayoutDest = validatePayoutDestination('bank_transfer', payoutAccountSummary);

  const [{ userDoc, mergedData }, followersSnap, existingAppDoc] = await Promise.all([
    readUserAndFinancialData({ get: (r: any) => r.get() }, db, uid),
    db.collection(`users/${uid}/followers`).get(),
    db.doc(`creatorApplications/${uid}`).get(),
  ]);

  if (!userDoc.exists) {
    throw createEconomyError(404, 'User profile not found.');
  }
  enforceGoodAccountStanding(mergedData, 'applying for creator monetization');

  if (existingAppDoc.exists && existingAppDoc.data()?.status === 'approved') {
    throw createEconomyError(409, 'Creator account is already approved.', 'already_approved');
  }

  const createdAtMs = toMillis(mergedData.createdAt) || nowMs;
  const accountAgeDays = Math.max(0, Math.floor((nowMs - createdAtMs) / DAY_MS));
  const genuineFollowersCount = Math.max(followersSnap.size, Number(mergedData.followersCount || 0));

  if (accountAgeDays < config.creatorPolicy.minAccountAgeDays) {
    throw createEconomyError(
      400,
      `Account must be at least ${config.creatorPolicy.minAccountAgeDays} days old (currently ${accountAgeDays} days).`,
      'account_age_ineligible'
    );
  }
  if (genuineFollowersCount < config.creatorPolicy.minGenuineFollowers) {
    throw createEconomyError(
      400,
      `Requires at least ${config.creatorPolicy.minGenuineFollowers} genuine followers (currently ${genuineFollowersCount}).`,
      'followers_ineligible'
    );
  }

  const encryptedSecret = encryptPayoutDestination(cleanPayoutDest, { isProduction });

  const appDoc: CreatorApplication = {
    uid,
    displayName: String(mergedData.displayName || 'Member'),
    countryCode: mergedData.countryCode || payoutCountry,
    declaredAge: Math.floor(declaredAge),
    accountAgeDaysAtApply: accountAgeDays,
    followersCountAtApply: genuineFollowersCount,
    identityVerificationStatus: 'pending',
    payoutCountry: String(payoutCountry || mergedData.countryCode || 'PK').slice(0, 12),
    payoutAccountSummary: maskDestination(cleanPayoutDest),
    termsAccepted: true,
    status: 'pending_review',
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
  };

  await db.doc(`creatorPayoutSecrets/${uid}`).set({
    uid,
    payoutDestinationEncrypted: encryptedSecret,
    updatedAt: FieldValue.serverTimestamp(),
  });
  await db.doc(`creatorApplications/${uid}`).set(appDoc, { merge: true });
  await db.doc(`users/${uid}`).update({
    creatorStatus: 'pending_review',
    updatedAt: FieldValue.serverTimestamp(),
  });

  return appDoc;
}

export async function reviewCreatorApplication(params: {
  db: any;
  targetUid: string;
  actorUid: string;
  actorEmail?: string;
  decision: 'approve' | 'reject' | 'suspend';
  reviewNote?: string;
  allowException?: boolean;
  exceptionReason?: string;
  nowMs?: number;
}) {
  const {
    db,
    targetUid,
    actorUid,
    actorEmail,
    decision,
    reviewNote,
    allowException = false,
    exceptionReason,
    nowMs = Date.now(),
  } = params;
  const appRef = db.doc(`creatorApplications/${targetUid}`);
  const userRef = db.doc(`users/${targetUid}`);
  const publicProfileRef = db.doc(`publicProfiles/${targetUid}`);

  await db.runTransaction(async (tx: any) => {
    const [appDoc, { userDoc, mergedData }, publicProfileDoc] = await Promise.all([
      tx.get(appRef),
      readUserAndFinancialData(tx, db, targetUid),
      tx.get(publicProfileRef),
    ]);
    if (!userDoc.exists) {
      throw createEconomyError(404, 'Target user not found.');
    }

    if (decision === 'approve') {
      enforceGoodAccountStanding(mergedData, 'creator approval');
      if (Number(mergedData.creatorRecoveryDebtCents || 0) > 0) {
        throw createEconomyError(409, 'Cannot approve creator while recovery debt is unresolved.', 'recovery_debt_pending');
      }
    }

    const nextStatus: CreatorStatus =
      decision === 'approve' ? 'approved' : decision === 'reject' ? 'rejected' : 'suspended';
    const verified = decision === 'approve';

    if (appDoc.exists) {
      tx.update(appRef, {
        status: nextStatus,
        identityVerificationStatus: verified ? 'verified' : 'rejected',
        reviewNote: String(reviewNote || '').slice(0, 400),
        reviewedByUid: actorUid,
        reviewedAt: FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp(),
      });
    } else {
      // L3: Never fabricate eligibility (age 18 / accountAge 30); require explicit admin exception + reason
      if (decision !== 'suspend' && (!allowException || !String(exceptionReason || '').trim())) {
        throw createEconomyError(
          404,
          'Creator application not found. Provide allowException=true with a documented exceptionReason for exceptional manual review.',
          'application_not_found'
        );
      }
      const createdAtMs = toMillis(mergedData.createdAt) || nowMs;
      const realAccountAgeDays = Math.max(0, Math.floor((nowMs - createdAtMs) / DAY_MS));
      tx.set(appRef, {
        uid: targetUid,
        displayName: String(mergedData.displayName || 'Creator'),
        declaredAge: null,
        accountAgeDaysAtApply: realAccountAgeDays,
        followersCountAtApply: Number(mergedData.followersCount || 0),
        identityVerificationStatus: verified ? 'verified' : 'rejected',
        payoutCountry: String(mergedData.countryCode || 'INTL'),
        payoutAccountSummary: 'Admin manual exception',
        termsAccepted: false,
        adminExceptionGranted: allowException,
        adminExceptionReason: String(exceptionReason || reviewNote || '').slice(0, 400),
        status: nextStatus,
        reviewNote: String(reviewNote || '').slice(0, 400),
        reviewedByUid: actorUid,
        reviewedAt: FieldValue.serverTimestamp(),
        createdAt: FieldValue.serverTimestamp(),
      });
    }

    tx.update(userRef, {
      creatorStatus: nextStatus,
      creatorVerified: verified,
      updatedAt: FieldValue.serverTimestamp(),
    });
    // Discovery shows the public copy, so a suspended creator must lose that badge at the same moment.
    if (publicProfileDoc?.exists) {
      tx.update(publicProfileRef, {
        creatorStatus: nextStatus,
        creatorVerified: verified,
        updatedAt: FieldValue.serverTimestamp(),
      });
    }

    const auditRef = db.collection('economyAuditLogs').doc();
    tx.set(auditRef, {
      id: auditRef.id,
      actorUid,
      actorEmail: actorEmail || '',
      action: `creator_${decision}`,
      targetType: 'creator_application',
      targetId: targetUid,
      summary: `Creator status updated to ${nextStatus}`,
      metadata: {
        reviewNote: reviewNote || '',
        ...(allowException ? { allowException: true, exceptionReason: exceptionReason || '' } : {}),
      },
      createdAt: FieldValue.serverTimestamp(),
    });
  });
}

export async function createWithdrawalRequest(params: {
  db: any;
  uid: string;
  currency: CurrencyCode;
  amountUsdCents: number;
  payoutMethod: string;
  payoutDestination: string;
  idempotencyKey: string;
  nowMs?: number;
  isProduction?: boolean;
  withLock: <T>(key: string, fn: () => Promise<T>) => Promise<T>;
}) {
  assertWithdrawalsUnlocked();
  const {
    db,
    uid,
    currency,
    amountUsdCents,
    payoutMethod,
    payoutDestination,
    idempotencyKey,
    nowMs = Date.now(),
    isProduction,
    withLock,
  } = params;
  const config = await getEffectiveEconomyConfig(db);
  if (!config.features.withdrawalsEnabled) {
    throw createEconomyError(403, 'Creator withdrawals are currently paused.', 'withdrawals_disabled');
  }
  if (!isValidId(idempotencyKey)) {
    throw createEconomyError(400, 'Valid idempotencyKey is required.', 'invalid_idempotency_key');
  }
  if (!Number.isInteger(amountUsdCents) || amountUsdCents <= 0) {
    throw createEconomyError(400, 'Invalid withdrawal amount.', 'invalid_amount');
  }

  const safeMethod = String(payoutMethod || 'bank_transfer').trim().slice(0, 60);
  const validatedDest = validatePayoutDestination(safeMethod, payoutDestination);
  const encryptedDest = encryptPayoutDestination(validatedDest, { isProduction });

  const pkrAmount = Math.round((amountUsdCents / 100) * config.creatorPolicy.pkrPerUsdRate);
  if (currency === 'PKR') {
    if (pkrAmount < config.creatorPolicy.minWithdrawalPkr) {
      throw createEconomyError(
        400,
        `Minimum withdrawal for Pakistan is PKR ${config.creatorPolicy.minWithdrawalPkr.toLocaleString()}.`,
        'below_minimum_withdrawal'
      );
    }
  } else {
    if (amountUsdCents < config.creatorPolicy.minWithdrawalUsdCents) {
      throw createEconomyError(
        400,
        `Minimum international withdrawal is $${(config.creatorPolicy.minWithdrawalUsdCents / 100).toFixed(2)}.`,
        'below_minimum_withdrawal'
      );
    }
  }

  // Release any matured pending earnings right before balance evaluation
  await releaseMaturedCreatorEarnings({ db, creatorUid: uid, nowMs });

  return withLock<WithdrawalRequest>(`withdrawal_create:${uid}`, () =>
    db.runTransaction(async (tx: any) => {
      const reqId = `wd_${uid.slice(0, 10)}_${idempotencyKey}`;
      const reqRef = db.doc(`withdrawalRequests/${reqId}`);
      const secretRef = db.doc(`payoutSecrets/${reqId}`);
      const [existingReq, { userDoc, publicData, mergedData }] = await Promise.all([
        tx.get(reqRef),
        readUserAndFinancialData(tx, db, uid),
      ]);

      if (existingReq.exists) {
        throw createEconomyError(409, 'Duplicate withdrawal request blocked.', 'duplicate_withdrawal');
      }
      if (!userDoc.exists) {
        throw createEconomyError(404, 'Creator account not found.');
      }

      enforceGoodAccountStanding(mergedData, 'requesting withdrawals');

      if (mergedData.creatorStatus !== 'approved' || mergedData.creatorVerified !== true) {
        throw createEconomyError(
          403,
          'Only verified approved creators can request withdrawals. Diamonds cannot be withdrawn.',
          'creator_not_approved'
        );
      }

      const recoveryDebt = Math.max(0, Math.floor(Number(mergedData.creatorRecoveryDebtCents || 0)));
      if (recoveryDebt > 0) {
        throw createEconomyError(
          409,
          `Withdrawals are paused while $${(recoveryDebt / 100).toFixed(2)} in chargeback recovery debt is unresolved.`,
          'payout_blocked_recovery_debt'
        );
      }

      const availableCents = Math.max(0, Math.floor(Number(mergedData.creatorAvailableEarningsCents || 0)));
      if (availableCents < amountUsdCents) {
        throw createEconomyError(
          400,
          `Insufficient available Creator Earnings ($${(availableCents / 100).toFixed(2)} available).`,
          'insufficient_creator_earnings'
        );
      }

      const record: WithdrawalRequest = {
        id: reqId,
        creatorUid: uid,
        creatorName: String(mergedData.displayName || 'Creator'),
        currency,
        amountUsdCents,
        amountLocal: currency === 'PKR' ? pkrAmount : amountUsdCents / 100,
        payoutMethod: safeMethod,
        payoutDestinationMasked: maskDestination(validatedDest),
        hasEncryptedDestination: true,
        status: 'pending_review',
        payoutProviderConfigured: config.creatorPolicy.payoutProvidersConfigured,
        idempotencyKey,
        createdAt: FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp(),
      };

      tx.set(reqRef, record);
      tx.set(secretRef, {
        withdrawalId: reqId,
        creatorUid: uid,
        payoutMethod: safeMethod,
        payoutDestinationEncrypted: encryptedDest,
        createdAt: FieldValue.serverTimestamp(),
      });
      applySplitWrites(tx, db, uid, publicData, {}, {
        creatorAvailableEarningsCents: availableCents - amountUsdCents,
        creatorReservedEarningsCents: FieldValue.increment(amountUsdCents),
      });

      return record;
    })
  );
}

export async function revealWithdrawalPayoutDestination(params: {
  db: any;
  withdrawalId: string;
  actorUid: string;
  actorEmail?: string;
  isProduction?: boolean;
}) {
  assertPayoutDetailsVisible();
  const { db, withdrawalId, actorUid, actorEmail, isProduction } = params;
  if (!isValidId(withdrawalId)) {
    throw createEconomyError(400, 'Invalid withdrawalId.');
  }
  const [wdDoc, secretDoc] = await Promise.all([
    db.doc(`withdrawalRequests/${withdrawalId}`).get(),
    db.doc(`payoutSecrets/${withdrawalId}`).get(),
  ]);
  if (!wdDoc.exists) {
    throw createEconomyError(404, 'Withdrawal request not found.');
  }
  if (!secretDoc.exists || !secretDoc.data()?.payoutDestinationEncrypted) {
    throw createEconomyError(404, 'Encrypted payout details unavailable for this withdrawal.', 'payout_secret_missing');
  }

  const plaintext = decryptPayoutDestination(secretDoc.data().payoutDestinationEncrypted, { isProduction });

  const auditRef = db.collection('economyAuditLogs').doc();
  await auditRef.set({
    id: auditRef.id,
    actorUid,
    actorEmail: actorEmail || '',
    action: 'payout_destination_revealed',
    targetType: 'withdrawal',
    targetId: withdrawalId,
    summary: `Admin viewed decrypted payout destination for withdrawal ${withdrawalId}`,
    createdAt: FieldValue.serverTimestamp(),
  });

  return {
    withdrawalId,
    payoutMethod: wdDoc.data().payoutMethod,
    payoutDestination: plaintext,
    payoutDestinationMasked: wdDoc.data().payoutDestinationMasked,
  };
}

const VALID_WITHDRAWAL_TRANSITIONS: Record<WithdrawalStatus, WithdrawalStatus[]> = {
  pending_review: ['approved', 'rejected', 'cancelled'],
  approved: ['processing', 'paid', 'rejected', 'cancelled'],
  processing: ['paid', 'failed'],
  paid: [],
  rejected: [],
  failed: [],
  cancelled: [],
};

export async function transitionWithdrawalStatus(params: {
  db: any;
  withdrawalId: string;
  actorUid: string;
  actorEmail?: string;
  isAdmin: boolean;
  nextStatus: WithdrawalStatus;
  reviewNote?: string;
  externalPayoutRef?: string;
  withLock: <T>(key: string, fn: () => Promise<T>) => Promise<T>;
}) {
  // Reject, cancel and failed are locked too: each one moves reserved earnings back to available.
  assertWithdrawalsUnlocked();
  const { db, withdrawalId, actorUid, actorEmail, isAdmin, nextStatus, reviewNote, externalPayoutRef, withLock } = params;
  if (!isValidId(withdrawalId)) {
    throw createEconomyError(400, 'Invalid withdrawalId.');
  }
  const config = await getEffectiveEconomyConfig(db);

  return withLock<{
    id: string;
    previousStatus: WithdrawalStatus;
    status: WithdrawalStatus;
    amountUsdCents: number;
  }>(`withdrawal_tx:${withdrawalId}`, () =>
    db.runTransaction(async (tx: any) => {
      const reqRef = db.doc(`withdrawalRequests/${withdrawalId}`);
      const reqDoc = await tx.get(reqRef);
      if (!reqDoc.exists) {
        throw createEconomyError(404, 'Withdrawal request not found.');
      }

      const wd = reqDoc.data() as WithdrawalRequest;
      const isCreatorCancellingOwn =
        !isAdmin && wd.creatorUid === actorUid && nextStatus === 'cancelled' && wd.status === 'pending_review';

      if (!isAdmin && !isCreatorCancellingOwn) {
        throw createEconomyError(403, 'Forbidden: Admin authorization required for withdrawal state changes.');
      }

      const allowed = VALID_WITHDRAWAL_TRANSITIONS[wd.status] || [];
      if (!allowed.includes(nextStatus)) {
        throw createEconomyError(
          409,
          `Invalid withdrawal transition from ${wd.status} to ${nextStatus}.`,
          'invalid_transition'
        );
      }

      if (nextStatus === 'paid') {
        const cleanRef = typeof externalPayoutRef === 'string' ? externalPayoutRef.trim() : '';
        if (cleanRef.length < 4) {
          throw createEconomyError(
            400,
            'Marking a withdrawal as paid requires a valid externalPayoutRef (minimum 4 characters).',
            'external_payout_ref_required'
          );
        }
      }

      if (nextStatus === 'processing' && !config.creatorPolicy.payoutProvidersConfigured && !externalPayoutRef) {
        throw createEconomyError(
          503,
          'Automated payout provider is not configured. Configure a payout provider or settle manually with an external reference.',
          'payout_provider_unconfigured'
        );
      }

      const { userDoc, publicData, mergedData } = await readUserAndFinancialData(tx, db, wd.creatorUid);
      if (!userDoc.exists) {
        throw createEconomyError(404, 'Creator user profile missing.');
      }

      if (nextStatus === 'approved' || nextStatus === 'processing' || nextStatus === 'paid') {
        if (mergedData.creatorStatus === 'suspended') {
          throw createEconomyError(409, 'Creator account is suspended; reject or cancel payout instead.', 'creator_suspended');
        }
        enforceGoodAccountStanding(mergedData, 'settling payouts');
        if (Number(mergedData.creatorRecoveryDebtCents || 0) > 0) {
          throw createEconomyError(
            409,
            'Creator has unresolved chargeback recovery debt; payout cannot proceed.',
            'payout_blocked_recovery_debt'
          );
        }
      }

      const privateUpdates: Record<string, any> = {};
      const currentReserved = Math.max(0, Math.floor(Number(mergedData.creatorReservedEarningsCents || 0)));
      const releaseAmount = Math.min(currentReserved, wd.amountUsdCents);

      if (nextStatus === 'rejected' || nextStatus === 'cancelled' || nextStatus === 'failed') {
        privateUpdates.creatorReservedEarningsCents = currentReserved - releaseAmount;
        privateUpdates.creatorAvailableEarningsCents = FieldValue.increment(releaseAmount);
      } else if (nextStatus === 'paid') {
        privateUpdates.creatorReservedEarningsCents = currentReserved - releaseAmount;
        privateUpdates.creatorPaidEarningsCents = FieldValue.increment(releaseAmount);
      }

      tx.update(reqRef, {
        status: nextStatus,
        reviewNote: String(reviewNote || '').slice(0, 400),
        ...(externalPayoutRef ? { externalPayoutRef: String(externalPayoutRef).trim().slice(0, 128) } : {}),
        reviewedByUid: actorUid,
        ...(nextStatus === 'paid' ? { paidAt: FieldValue.serverTimestamp() } : {}),
        updatedAt: FieldValue.serverTimestamp(),
      });
      applySplitWrites(tx, db, wd.creatorUid, publicData, {}, privateUpdates);

      const auditRef = db.collection('economyAuditLogs').doc();
      tx.set(auditRef, {
        id: auditRef.id,
        actorUid,
        actorEmail: actorEmail || '',
        action: `withdrawal_${nextStatus}`,
        targetType: 'withdrawal',
        targetId: withdrawalId,
        summary: `Withdrawal ${withdrawalId} transitioned ${wd.status} -> ${nextStatus}`,
        metadata: {
          amountUsdCents: wd.amountUsdCents,
          reviewNote: reviewNote || '',
          ...(externalPayoutRef ? { externalPayoutRef: String(externalPayoutRef).trim().slice(0, 128) } : {}),
        },
        createdAt: FieldValue.serverTimestamp(),
      });

      return { id: withdrawalId, previousStatus: wd.status, status: nextStatus, amountUsdCents: wd.amountUsdCents };
    })
  );
}

// =====================================================================
// 5. ADMIN CONFIGURATION (M3 VALIDATION), SUMMARY & ANALYTICS (H7)
// =====================================================================

export async function updateEconomyConfiguration(params: {
  db: any;
  actorUid: string;
  actorEmail?: string;
  patch: Partial<EconomyConfigDocument>;
  reason?: string;
  withLock: <T>(key: string, fn: () => Promise<T>) => Promise<T>;
}) {
  const { db, actorUid, actorEmail, patch, reason, withLock } = params;
  assertPatchKeepsWithdrawalsLocked(patch);

  return withLock('economy_config_update', async () => {
    const current = await getEffectiveEconomyConfig(db);

    const nextCreatorPolicy = { ...current.creatorPolicy, ...(patch.creatorPolicy || {}) };
    if (
      !Number.isFinite(nextCreatorPolicy.creatorSharePct) ||
      !Number.isFinite(nextCreatorPolicy.platformSharePct) ||
      nextCreatorPolicy.creatorSharePct < 0 ||
      nextCreatorPolicy.platformSharePct < 0 ||
      nextCreatorPolicy.creatorSharePct + nextCreatorPolicy.platformSharePct !== 100
    ) {
      throw createEconomyError(400, 'creatorSharePct + platformSharePct must equal 100.');
    }
    if (
      !Number.isFinite(nextCreatorPolicy.diamondNetValueUsdCents) ||
      nextCreatorPolicy.diamondNetValueUsdCents < 0 ||
      !Number.isFinite(nextCreatorPolicy.minWithdrawalUsdCents) ||
      nextCreatorPolicy.minWithdrawalUsdCents < 0 ||
      !Number.isFinite(nextCreatorPolicy.minWithdrawalPkr) ||
      nextCreatorPolicy.minWithdrawalPkr < 0
    ) {
      throw createEconomyError(400, 'Creator revenue valuation and minimums cannot be negative.');
    }
    assertPatchKeepsCreatorTerms(patch, current);
    if (!Number.isFinite(nextCreatorPolicy.pkrPerUsdRate) || nextCreatorPolicy.pkrPerUsdRate <= 0) {
      throw createEconomyError(400, 'pkrPerUsdRate must be greater than 0.');
    }
    if (!Number.isFinite(nextCreatorPolicy.settlementHoldDays) || nextCreatorPolicy.settlementHoldDays < 0 || nextCreatorPolicy.settlementHoldDays > 90) {
      throw createEconomyError(400, 'settlementHoldDays must be between 0 and 90 days.');
    }

    const nextRewards = {
      ...current.rewards,
      ...(patch.rewards || {}),
      alternativeModel: {
        ...current.rewards.alternativeModel,
        ...(patch.rewards?.alternativeModel || {}),
      },
    };
    if (
      !Number.isFinite(nextRewards.dailyRequiredMinutes) ||
      nextRewards.dailyRequiredMinutes < 1 ||
      nextRewards.dailyRequiredMinutes > 1440 ||
      !Number.isFinite(nextRewards.proposedDailyRequiredMinutes) ||
      nextRewards.proposedDailyRequiredMinutes < 1 ||
      nextRewards.proposedDailyRequiredMinutes > 1440
    ) {
      throw createEconomyError(400, 'Daily required minutes must be between 1 and 1440.');
    }
    if (
      !Number.isInteger(nextRewards.dailyRewardDiamonds) ||
      nextRewards.dailyRewardDiamonds < 0 ||
      !Number.isInteger(nextRewards.weeklyRewardDiamonds) ||
      nextRewards.weeklyRewardDiamonds < 0 ||
      !Number.isInteger(nextRewards.monthlyRewardDiamonds) ||
      nextRewards.monthlyRewardDiamonds < 0 ||
      !Number.isInteger(nextRewards.followerSingleBonusDiamonds) ||
      nextRewards.followerSingleBonusDiamonds < 0
    ) {
      throw createEconomyError(400, 'Reward Diamond amounts must be non-negative integers.');
    }
    if (
      !Number.isInteger(nextRewards.weeklyConsecutiveDays) ||
      nextRewards.weeklyConsecutiveDays < 1 ||
      !Number.isInteger(nextRewards.monthlyQualifyingDays) ||
      nextRewards.monthlyQualifyingDays < 1 ||
      nextRewards.monthlyQualifyingDays > 31
    ) {
      throw createEconomyError(400, 'Invalid weekly or monthly qualifying day thresholds.');
    }

    const nextBenefitPolicy = { ...current.benefitPolicy, ...(patch.benefitPolicy || {}) };
    if (
      !Number.isFinite(nextBenefitPolicy.maxDiscountPct) ||
      nextBenefitPolicy.maxDiscountPct < 0 ||
      nextBenefitPolicy.maxDiscountPct > 50
    ) {
      throw createEconomyError(400, 'Discount cap must be between 0% and 50%.');
    }

    const nextPackages = Array.isArray(patch.packages) ? patch.packages : current.packages;
    for (const pkg of nextPackages) {
      if (
        !pkg.id ||
        !pkg.name ||
        !Number.isInteger(pkg.diamonds) ||
        pkg.diamonds <= 0 ||
        !Number.isInteger(pkg.bonusDiamonds) ||
        pkg.bonusDiamonds < 0 ||
        !Number.isFinite(pkg.priceUsdCents) ||
        pkg.priceUsdCents <= 0 ||
        !Number.isFinite(pkg.pricePkr) ||
        pkg.pricePkr <= 0 ||
        !Array.isArray(pkg.eligibleRegions) ||
        pkg.eligibleRegions.length === 0
      ) {
        throw createEconomyError(400, `Invalid package configuration for ${pkg?.id || 'unknown'}.`);
      }
    }

    const nextHolderPolicy = { ...current.holderPolicy, ...(patch.holderPolicy || {}) };
    if (!Array.isArray(nextHolderPolicy.levels) || nextHolderPolicy.levels.length === 0) {
      throw createEconomyError(400, 'holderPolicy.levels must be a non-empty array.');
    }
    for (const lvl of nextHolderPolicy.levels) {
      if (!lvl.id || !lvl.name || !Number.isFinite(lvl.level) || lvl.level < 1 || !Number.isFinite(lvl.minPurchasedBalance) || lvl.minPurchasedBalance < 0) {
        throw createEconomyError(400, `Invalid holder level definition for ${lvl?.id || 'unknown'}.`);
      }
    }

    const nextVipPolicy = { ...current.vipPolicy, ...(patch.vipPolicy || {}) };
    if (!Array.isArray(nextVipPolicy.tiers) || nextVipPolicy.tiers.length === 0) {
      throw createEconomyError(400, 'vipPolicy.tiers must be a non-empty array.');
    }
    for (const vt of nextVipPolicy.tiers) {
      if (!vt.id || !vt.name || !Number.isFinite(vt.rank) || vt.rank < 1 || !Number.isFinite(vt.minLifetimeEligibleSpent) || vt.minLifetimeEligibleSpent < 0) {
        throw createEconomyError(400, `Invalid VIP tier definition for ${vt?.id || 'unknown'}.`);
      }
    }

    const nextGifts: GiftCatalogItem[] = Array.isArray(patch.gifts) ? patch.gifts : current.gifts;
    for (const g of nextGifts) {
      if (!g.id || !g.name || typeof g.diamondCost !== 'number' || !Number.isFinite(g.diamondCost) || g.diamondCost <= 0) {
        throw createEconomyError(400, `Invalid gift item cost for ${g.id || 'unknown'}.`);
      }
    }

    const nextVersion = current.version + 1;
    const nextConfig: EconomyConfigDocument = {
      ...current,
      ...patch,
      features: { ...current.features, ...(patch.features || {}) },
      rewards: nextRewards,
      holderPolicy: nextHolderPolicy,
      vipPolicy: nextVipPolicy,
      benefitPolicy: nextBenefitPolicy,
      creatorPolicy: nextCreatorPolicy,
      packages: nextPackages,
      gifts: nextGifts,
      version: nextVersion,
      updatedAt: new Date().toISOString(),
      updatedByUid: actorUid,
    };
    removeAdminEmailFromConfig(nextConfig);

    const historyRef = db.doc(`economyConfigHistory/v_${current.version}`);
    const currentRef = db.doc('economyConfigs/current');
    const auditRef = db.collection('economyAuditLogs').doc();

    await db.runTransaction(async (tx: any) => {
      tx.set(historyRef, { ...current, archivedAt: FieldValue.serverTimestamp() });
      tx.set(currentRef, nextConfig);
      tx.set(auditRef, {
        id: auditRef.id,
        actorUid,
        actorEmail: actorEmail || '',
        action: 'economy_config_updated',
        targetType: 'config',
        targetId: 'current',
        previousVersion: current.version,
        newVersion: nextVersion,
        summary: reason || `Updated economy config v${current.version} -> v${nextVersion}`,
        createdAt: FieldValue.serverTimestamp(),
      });
    });

    return nextConfig;
  });
}

export async function buildEconomySummaryForUser(params: {
  db: any;
  uid: string;
  decoded?: Record<string, any>;
  env: Record<string, string | undefined>;
  nowMs: number;
}): Promise<EconomySummaryResponse> {
  const { db, uid, decoded, env, nowMs } = params;
  const config = await getEffectiveEconomyConfig(db);
  const dayId = getUtcDayId(nowMs);
  const monthId = getUtcMonthId(nowMs);

  // Release any matured pending creator earnings lazily when user views wallet/creator studio
  await releaseMaturedCreatorEarnings({ db, creatorUid: uid, nowMs }).catch(() => {});

  const [
    userState,
    activityDoc,
    dailyClaimDoc,
    monthlyClaimDoc,
    followersSnap,
    campaignClaimsSnap,
    snapshotBalances,
    adminFlag,
  ] = await Promise.all([
    readUserAndFinancialData({ get: (r: any) => r.get() }, db, uid),
    db.doc(`users/${uid}/dailyActivity/${dayId}`).get(),
    db.doc(`users/${uid}/dailyClaims/${dayId}`).get(),
    db.doc(`users/${uid}/monthlyClaims/${monthId}`).get(),
    db.collection(`users/${uid}/followers`).get(),
    db.collection(`users/${uid}/campaignClaims`).get(),
    resolveHolderWindowSnapshots({
      db,
      uid,
      method: config.holderPolicy.calculationMethod,
      todayDayId: dayId,
    }),
    isAuthorizedAdmin(db, { uid, decoded }),
  ]);

  const userData = userState.mergedData;
  const ledgers = resolveLedgersFromUserData(userData);
  const syncedSnapshots =
    snapshotBalances.length > 0
      ? [...snapshotBalances.slice(0, -1), ledgers.purchased]
      : [ledgers.purchased];
  const effectiveHolderBalance = computeEffectiveHolderBalance(
    ledgers.purchased,
    syncedSnapshots,
    config.holderPolicy.calculationMethod,
    config.holderPolicy.windowDenominatorMode
  );
  const holderEval = evaluateHolderLevel(effectiveHolderBalance, config.holderPolicy.levels);
  const vipEval = evaluateVipTier(
    ledgers.lifetimeEligibleSpent,
    config.vipPolicy.tiers,
    config.vipPolicy.permanentOnceEarned ? (userState.publicData.vipTier as VipTierId) : undefined
  );

  const unlockedPrivileges = Array.from(
    new Set([
      ...(holderEval.currentTier?.privileges || []),
      ...(vipEval.currentTier?.privileges || []),
    ])
  );

  const wallet: WalletBalancesSummary = {
    uid,
    purchasedDiamondsBalance: ledgers.purchased,
    rewardDiamondsBalance: ledgers.reward,
    legacyDiamondsBalance: ledgers.legacy,
    spendableDiamondBalance: ledgers.spendable,
    lifetimeEligibleSpent: ledgers.lifetimeEligibleSpent,
    legacyMigrationDone: !ledgers.needsLegacyMigration,
    holderLevel: holderEval.level,
    holderLevelName: holderEval.name,
    holderEffectiveBalance: effectiveHolderBalance,
    holderCalculationMethod: config.holderPolicy.calculationMethod,
    nextHolderLevel: holderEval.nextTier,
    vipTier: vipEval.id,
    vipTierName: vipEval.name,
    nextVipTier: vipEval.nextTier,
    unlockedPrivileges,
    creatorStatus: (userState.publicData.creatorStatus as CreatorStatus) || 'none',
    creatorVerified: userState.publicData.creatorVerified === true,
    creatorEarnings: resolveCreatorEarningsFromUserData(userData),
    prestigeSettings: resolvePrestigeSettings(userState.publicData),
  };

  const dailyActiveMillis = activityDoc.exists ? Number(activityDoc.data()?.activeMillis || 0) : 0;
  const dailyRequiredMs = config.rewards.dailyRequiredMinutes * 60 * 1000;
  const rawStreak = Math.max(
    0,
    Math.floor(Number(userState.publicData.consecutiveStreakDays || userState.publicData.streakDays || 0))
  );
  const streakActive = isStreakStillActive(userState.publicData.lastQualifiedDayId, dayId);
  const consecutiveStreakDays = streakActive ? rawStreak : 0;

  const history: string[] = Array.isArray(userState.publicData.qualifyingDayHistory)
    ? userState.publicData.qualifyingDayHistory
    : [];
  const monthlyQualifyingDays = Math.max(
    history.filter(d => typeof d === 'string' && d.startsWith(`${monthId}-`)).length,
    Number(userState.publicData.qualifyingDaysByMonth?.[monthId] || 0)
  );

  const lastQualDay =
    typeof userState.publicData.lastQualifiedDayId === 'string' && userState.publicData.lastQualifiedDayId
      ? userState.publicData.lastQualifiedDayId
      : dayId;
  const effectiveAnchor = streakActive
    ? userState.publicData.streakCycleAnchorDay ||
      computeUtcDayMinusDays(lastQualDay, Math.max(0, consecutiveStreakDays - 1))
    : null;
  const weeklyCycleIndex = Math.floor(
    consecutiveStreakDays / Math.max(1, config.rewards.weeklyConsecutiveDays)
  );
  const lastWeeklyMilestone = Number(userState.publicData.lastWeeklyClaimStreakMilestone || 0);
  const weeklyClaimedForCurrentStreak =
    weeklyCycleIndex > 0 &&
    Boolean(effectiveAnchor) &&
    userState.publicData.lastWeeklyClaimAnchor === effectiveAnchor &&
    lastWeeklyMilestone >= weeklyCycleIndex;

  const rewards: RewardProgressSummary = {
    dayId,
    monthId,
    dailyActiveMillis,
    dailyActiveMinutes: Math.floor(dailyActiveMillis / 60_000),
    dailyRequiredMinutes: config.rewards.dailyRequiredMinutes,
    dailyRewardDiamonds: config.rewards.dailyRewardDiamonds,
    dailyClaimed: dailyClaimDoc.exists,
    dailyEligible: !dailyClaimDoc.exists && dailyActiveMillis >= dailyRequiredMs,
    consecutiveStreakDays,
    weeklyConsecutiveDaysRequired: config.rewards.weeklyConsecutiveDays,
    weeklyRewardDiamonds: config.rewards.weeklyRewardDiamonds,
    weeklyClaimedForCurrentStreak,
    weeklyEligible:
      consecutiveStreakDays >= config.rewards.weeklyConsecutiveDays && !weeklyClaimedForCurrentStreak,
    monthlyQualifyingDays,
    monthlyQualifyingDaysRequired: config.rewards.monthlyQualifyingDays,
    monthlyRewardDiamonds: config.rewards.monthlyRewardDiamonds,
    monthlyClaimed: monthlyClaimDoc.exists,
    monthlyEligible:
      !monthlyClaimDoc.exists && monthlyQualifyingDays >= config.rewards.monthlyQualifyingDays,
    qualifyingDayHistory: history.slice(-31),
    alternativeModelActive: config.rewards.alternativeModel.enabled,
    claimedCampaignIds: campaignClaimsSnap.docs.map((d: any) => d.id),
    followersCount: Math.max(followersSnap.size, Number(userState.publicData.followersCount || 0)),
  };

  return {
    wallet,
    rewards,
    packages: config.packages.filter(p => p.active).sort((a, b) => a.displayPriority - b.displayPriority),
    gifts: config.gifts.filter(g => g.active).sort((a, b) => a.sortOrder - b.sortOrder),
    campaigns: config.campaigns.filter(c => c.active),
    paymentProviders: getPaymentProviderAvailability(env),
    holderPolicy: {
      calculationMethod: config.holderPolicy.calculationMethod,
      levels: config.holderPolicy.levels.filter(l => l.active !== false),
    },
    vipPolicy: {
      ...config.vipPolicy,
      tiers: config.vipPolicy.tiers.filter(t => t.active !== false),
    },
    benefitPolicy: config.benefitPolicy,
    creatorPolicy: config.creatorPolicy,
    features: config.features,
    configVersion: config.version,
    isAdmin: adminFlag,
    businessDecisions: UNRESOLVED_BUSINESS_DECISIONS,
  };
}

async function fetchBoundedCollectionDocs(
  db: any,
  colPath: string,
  pageSize = 250,
  maxDocs = 2000
): Promise<any[]> {
  const col = db.collection(colPath);
  if (typeof col.limit !== 'function') {
    const snap = await col.get();
    return snap.docs || [];
  }
  const allDocs: any[] = [];
  let lastDoc: any = null;
  while (allDocs.length < maxDocs) {
    const q = lastDoc && typeof col.startAfter === 'function'
      ? col.startAfter(lastDoc).limit(pageSize)
      : col.limit(pageSize);
    const snap = await q.get();
    const docs = snap.docs || [];
    allDocs.push(...docs);
    if (docs.length < pageSize || typeof col.startAfter !== 'function') break;
    lastDoc = docs[docs.length - 1];
  }
  return allDocs;
}

export async function computeEconomyAnalytics(db: any, nowMs: number): Promise<EconomyAnalyticsSnapshot> {
  const [config, userDocs, giftDocs, orderDocs, wdDocs, appDocs] = await Promise.all([
    getEffectiveEconomyConfig(db),
    fetchBoundedCollectionDocs(db, 'users', 250, 2000),
    fetchBoundedCollectionDocs(db, 'giftTransactions', 250, 2000),
    fetchBoundedCollectionDocs(db, 'diamondOrders', 250, 2000),
    fetchBoundedCollectionDocs(db, 'withdrawalRequests', 250, 1000),
    fetchBoundedCollectionDocs(db, 'creatorApplications', 250, 1000),
  ]);

  const pkrPerUsdRate = Math.max(1, Number(config.creatorPolicy.pkrPerUsdRate || 280));
  const dayId = getUtcDayId(nowMs);
  const oneDayMs = DAY_MS;
  let dau = 0;
  let wau = 0;
  let mau = 0;
  let qualifyingToday = 0;
  let purchasedRemainingTotal = 0;
  let refundDebtDiamondsTotal = 0;
  let rewardRemainingTotal = 0;
  let legacyRemainingTotal = 0;
  let purchasedSpentTotal = 0;
  let activeHoldersCount = 0;
  let approvedCreatorsCount = 0;
  let totalCreatorAvailableCents = 0;
  let totalCreatorPendingCents = 0;
  let totalCreatorReservedCents = 0;
  let totalCreatorPaidCents = 0;
  let totalCreatorRecoveryDebtCents = 0;

  const holderLevelDistribution: Record<string, number> = {};
  const vipTierDistribution: Record<string, number> = {};

  // Read private financial docs cleanly in batches alongside users
  const privateSnaps = await Promise.all(
    userDocs.map((d: any) => db.doc(`users/${d.id}/private/financial`).get().catch(() => null))
  );

  for (let idx = 0; idx < userDocs.length; idx++) {
    const docSnap = userDocs[idx];
    const pub = docSnap.data() || {};
    const privSnap = privateSnaps[idx];
    const u = mergePublicAndPrivateFinancialData(pub, privSnap?.exists ? privSnap.data() : null);

    const lastSeen = Number(pub.lastSeenMs || 0) || toMillis(pub.lastActiveAt);
    if (lastSeen > 0) {
      const age = nowMs - lastSeen;
      if (age <= oneDayMs) dau += 1;
      if (age <= 7 * oneDayMs) wau += 1;
      if (age <= 30 * oneDayMs) mau += 1;
    }
    if (pub.lastQualifiedDayId === dayId) qualifyingToday += 1;

    const ledgers = resolveLedgersFromUserData(u);
    purchasedRemainingTotal += ledgers.purchased;
    refundDebtDiamondsTotal += Math.max(0, Math.floor(Number(u.refundDebtDiamonds || 0)));
    rewardRemainingTotal += ledgers.reward;
    legacyRemainingTotal += ledgers.legacy;
    purchasedSpentTotal += ledgers.lifetimeEligibleSpent;

    const hl = Number(pub.holderLevel || 0);
    if (hl > 0) activeHoldersCount += 1;
    holderLevelDistribution[`holder_${hl}`] = (holderLevelDistribution[`holder_${hl}`] || 0) + 1;

    const vt = String(pub.vipTier || 'none');
    vipTierDistribution[vt] = (vipTierDistribution[vt] || 0) + 1;

    if (pub.creatorStatus === 'approved') approvedCreatorsCount += 1;
    const ce = resolveCreatorEarningsFromUserData(u);
    totalCreatorAvailableCents += ce.availableCents;
    totalCreatorPendingCents += ce.pendingCents;
    totalCreatorReservedCents += ce.reservedWithdrawalCents;
    totalCreatorPaidCents += ce.paidCents;
    totalCreatorRecoveryDebtCents += ce.recoveryDebtCents ?? 0;
  }

  let totalVolumeDiamonds = 0;
  let purchasedFundedDiamonds = 0;
  let rewardFundedDiamonds = 0;
  let platformRevenueShareCents = 0;
  let reversedPlatformShareCents = 0;
  let creatorShareObligationCents = 0;

  for (const gDoc of giftDocs) {
    const g = gDoc.data() || {};
    if (g.status === 'reversed') {
      reversedPlatformShareCents += Number(g.reversedPlatformCents ?? g.platformShareCents ?? 0);
      continue;
    }
    totalVolumeDiamonds += Number(g.totalDiamondCost || 0);
    purchasedFundedDiamonds += Number(g.purchasedDiamondsUsed || 0);
    rewardFundedDiamonds += Number(g.rewardDiamondsUsed || 0);
    const revPlat = Number(g.reversedPlatformCents || 0);
    reversedPlatformShareCents += revPlat;
    platformRevenueShareCents += Math.max(0, Number(g.platformShareCents || 0) - revPlat);
    creatorShareObligationCents += Math.max(
      0,
      Number(g.creatorEarningsCents || 0) - Number(g.reversedCreatorCents || 0)
    );
  }

  let purchasedIssuedTotal = 0;
  let grossPurchaseCashCents = 0;
  let refundedPurchaseCashCents = 0;
  let paidOrdersCount = 0;
  let partiallyRefundedOrdersCount = 0;
  let refundedOrdersCount = 0;
  let reversedOrdersCount = 0;
  let pendingOrdersCount = 0;

  for (const oDoc of orderDocs) {
    const o = oDoc.data() || {};
    const totalD = Number(o.diamonds || 0) + Number(o.bonusDiamonds || 0);
    const toUsdCents = (rawCents: number) =>
      o.currency === 'USD' ? rawCents : Math.round(rawCents / pkrPerUsdRate);
    const usdCents = toUsdCents(Number(o.amountCents || 0));
    const refundedUsdCents = toUsdCents(Math.max(0, Number(o.refundedAmountCents || 0)));

    if (o.status === 'paid') {
      paidOrdersCount += 1;
      purchasedIssuedTotal += totalD;
      grossPurchaseCashCents += usdCents;
    } else if (o.status === 'partially_refunded') {
      partiallyRefundedOrdersCount += 1;
      purchasedIssuedTotal += Math.max(0, totalD - Number(o.reversedDiamondsTotal || 0));
      grossPurchaseCashCents += Math.max(0, usdCents - refundedUsdCents);
      refundedPurchaseCashCents += refundedUsdCents;
    } else if (o.status === 'refunded') {
      refundedOrdersCount += 1;
      refundedPurchaseCashCents += usdCents;
    } else if (o.status === 'reversed') {
      reversedOrdersCount += 1;
      refundedPurchaseCashCents += usdCents;
    } else if (o.status === 'created' || o.status === 'pending_provider_configuration') {
      pendingOrdersCount += 1;
    }
  }

  const pendingWithdrawalsCount = wdDocs.filter((d: any) =>
    ['pending_review', 'approved', 'processing'].includes(d.data()?.status)
  ).length;
  const paidWithdrawalsCount = wdDocs.filter((d: any) => d.data()?.status === 'paid').length;
  const rejectedWithdrawalsCount = wdDocs.filter((d: any) =>
    ['rejected', 'failed', 'cancelled'].includes(d.data()?.status)
  ).length;
  const pendingApplicationsCount = appDocs.filter((d: any) => d.data()?.status === 'pending_review').length;

  const totalUsers = userDocs.length || 1;
  return {
    generatedAt: new Date(nowMs).toISOString(),
    users: {
      totalUsers: userDocs.length,
      dau,
      wau,
      mau,
      qualifyingDailyUsersToday: qualifyingToday,
      retentionEstimate: {
        day1ActivePct: Math.round((dau / totalUsers) * 100),
        day7ActivePct: Math.round((wau / totalUsers) * 100),
        day30ActivePct: Math.round((mau / totalUsers) * 100),
      },
    },
    diamonds: {
      purchasedIssuedTotal,
      purchasedSpentTotal,
      purchasedRemainingTotal,
      refundDebtDiamondsTotal,
      rewardIssuedTotal: rewardRemainingTotal + rewardFundedDiamonds,
      rewardSpentTotal: rewardFundedDiamonds,
      rewardRemainingTotal,
      legacyRemainingTotal,
      activeHoldersCount,
      holderLevelDistribution,
      vipTierDistribution,
    },
    gifts: {
      totalTransactions: giftDocs.length,
      totalVolumeDiamonds,
      purchasedFundedDiamonds,
      rewardFundedDiamonds,
    },
    orders: {
      totalOrders: orderDocs.length,
      paidOrdersCount,
      partiallyRefundedOrdersCount,
      refundedOrdersCount,
      reversedOrdersCount,
      pendingOrdersCount,
    },
    creators: {
      approvedCreatorsCount,
      pendingApplicationsCount,
      totalCreatorEarningsAvailableCents: totalCreatorAvailableCents,
      totalCreatorEarningsPendingCents: totalCreatorPendingCents,
      totalCreatorEarningsReservedCents: totalCreatorReservedCents,
      totalCreatorEarningsPaidCents: totalCreatorPaidCents,
      totalCreatorRecoveryDebtCents,
      pendingWithdrawalsCount,
      paidWithdrawalsCount,
      rejectedWithdrawalsCount,
    },
    businessHealth: {
      grossPurchaseCashCents,
      refundedPurchaseCashCents,
      platformRevenueShareCents,
      reversedPlatformShareCents,
      creatorShareObligationCents,
      notes: [
        'Issued Diamonds are virtual platform entitlements, not direct company revenue.',
        'Reward Diamond gifts generate 0 withdrawable Creator Earnings.',
      ],
    },
  };
}

export async function listAdminDiamondOrders(
  db: any,
  opts?: { limitCount?: number; statusFilter?: string }
): Promise<PaymentOrder[]> {
  const limitCount = Math.min(100, Math.max(5, Math.floor(opts?.limitCount || 50)));
  const statusFilter = opts?.statusFilter?.trim() || undefined;
  let q: any = db.collection('diamondOrders');
  if (statusFilter && typeof q.where === 'function') {
    q = q.where('status', '==', statusFilter);
  }
  if (typeof q.orderBy === 'function') {
    q = q.orderBy('createdAt', 'desc');
  }
  if (typeof q.limit === 'function') {
    q = q.limit(limitCount);
  }
  const snap = await q.get();
  let rows = (snap.docs || []).map((d: any) => ({ id: d.id, ...(d.data() || {}) }));
  if (statusFilter) {
    rows = rows.filter((r: any) => r.status === statusFilter);
  }
  return rows
    .sort((a: any, b: any) => toMillis(b.createdAt) - toMillis(a.createdAt))
    .slice(0, limitCount) as PaymentOrder[];
}

export type EconomyPlanType = 'holder' | 'vip';

function sanitizePrivilegesList(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map(p => String(p || '').trim())
    .filter(Boolean)
    .slice(0, 12);
}

function isValidHexColor(raw: unknown): boolean {
  return typeof raw === 'string' && /^#[0-9a-fA-F]{6}$/.test(raw.trim());
}

export async function listEconomyPlans(db: any): Promise<{
  version: number;
  holderLevels: HolderLevelTier[];
  vipTiers: VipTierDefinition[];
  calculationMethod: HolderCalculationMethod;
  permanentOnceEarned: boolean;
}> {
  const config = await getEffectiveEconomyConfig(db);
  return {
    version: config.version,
    holderLevels: [...config.holderPolicy.levels]
      .map(l => ({ ...l, active: l.active !== false }))
      .sort((a, b) => a.level - b.level),
    vipTiers: [...config.vipPolicy.tiers]
      .map(t => ({ ...t, active: t.active !== false }))
      .sort((a, b) => a.rank - b.rank),
    calculationMethod: config.holderPolicy.calculationMethod,
    permanentOnceEarned: config.vipPolicy.permanentOnceEarned,
  };
}

export async function createEconomyPlan(params: {
  db: any;
  planType: EconomyPlanType;
  plan: Record<string, any>;
  actorUid: string;
  actorEmail?: string;
  reason?: string;
  withLock: <T>(key: string, fn: () => Promise<T>) => Promise<T>;
}): Promise<{ config: EconomyConfigDocument; plan: HolderLevelTier | VipTierDefinition }> {
  const { db, planType, plan, actorUid, actorEmail, reason, withLock } = params;
  return withLock('economy_config_update', async () => {
    const current = await getEffectiveEconomyConfig(db);
    const id = String(plan?.id || '').trim();
    const name = String(plan?.name || '').trim();
    const privileges = sanitizePrivilegesList(plan?.privileges);
    const badgeColor = isValidHexColor(plan?.badgeColor) ? String(plan.badgeColor).trim() : '#7655F6';
    const active = plan?.active !== false;

    if (!isValidId(id) || !name || name.length > 60) {
      throw createEconomyError(400, 'Plan requires a valid id (3-128 safe chars) and name (<= 60 chars).', 'invalid_plan');
    }

    let createdPlan: HolderLevelTier | VipTierDefinition;
    let nextHolderPolicy = current.holderPolicy;
    let nextVipPolicy = current.vipPolicy;

    if (planType === 'holder') {
      if (current.holderPolicy.levels.some(l => l.id === id)) {
        throw createEconomyError(409, `Holder level '${id}' already exists.`, 'plan_exists');
      }
      const level = Math.floor(Number(plan?.level));
      const minPurchasedBalance = Math.floor(Number(plan?.minPurchasedBalance));
      if (!Number.isFinite(level) || level < 1 || level > 50) {
        throw createEconomyError(400, 'Holder level number must be between 1 and 50.', 'invalid_plan');
      }
      if (!Number.isFinite(minPurchasedBalance) || minPurchasedBalance < 0) {
        throw createEconomyError(400, 'minPurchasedBalance must be a non-negative integer.', 'invalid_plan');
      }
      createdPlan = {
        id,
        level,
        name,
        minPurchasedBalance,
        privileges,
        badgeColor,
        active,
      };
      nextHolderPolicy = {
        ...current.holderPolicy,
        levels: [...current.holderPolicy.levels, createdPlan].sort((a, b) => a.level - b.level),
      };
    } else if (planType === 'vip') {
      if (current.vipPolicy.tiers.some(t => t.id === id)) {
        throw createEconomyError(409, `VIP tier '${id}' already exists.`, 'plan_exists');
      }
      const rank = Math.floor(Number(plan?.rank));
      const minLifetimeEligibleSpent = Math.floor(Number(plan?.minLifetimeEligibleSpent));
      if (!Number.isFinite(rank) || rank < 1 || rank > 50) {
        throw createEconomyError(400, 'VIP rank must be between 1 and 50.', 'invalid_plan');
      }
      if (!Number.isFinite(minLifetimeEligibleSpent) || minLifetimeEligibleSpent < 0) {
        throw createEconomyError(400, 'minLifetimeEligibleSpent must be a non-negative integer.', 'invalid_plan');
      }
      createdPlan = {
        id: id as VipTierId,
        rank,
        name,
        minLifetimeEligibleSpent,
        privileges,
        badgeColor,
        active,
      };
      nextVipPolicy = {
        ...current.vipPolicy,
        tiers: [...current.vipPolicy.tiers, createdPlan].sort((a, b) => a.rank - b.rank),
      };
    } else {
      throw createEconomyError(400, 'planType must be holder or vip.', 'invalid_plan_type');
    }

    const nextVersion = current.version + 1;
    const nextConfig: EconomyConfigDocument = {
      ...current,
      holderPolicy: nextHolderPolicy,
      vipPolicy: nextVipPolicy,
      version: nextVersion,
      updatedAt: new Date().toISOString(),
      updatedByUid: actorUid,
    };
    removeAdminEmailFromConfig(nextConfig);

    const historyRef = db.doc(`economyConfigHistory/v_${current.version}`);
    const currentRef = db.doc('economyConfigs/current');
    const auditRef = db.collection('economyAuditLogs').doc();

    await db.runTransaction(async (tx: any) => {
      tx.set(historyRef, { ...current, archivedAt: FieldValue.serverTimestamp() });
      tx.set(currentRef, nextConfig);
      tx.set(auditRef, {
        id: auditRef.id,
        actorUid,
        actorEmail: actorEmail || '',
        action: 'plan_created',
        targetType: 'config',
        targetId: `${planType}:${id}`,
        previousVersion: current.version,
        newVersion: nextVersion,
        summary: reason || `Created ${planType.toUpperCase()} plan '${name}' (${id})`,
        metadata: { planType, planId: id, active },
        createdAt: FieldValue.serverTimestamp(),
      });
    });

    return { config: nextConfig, plan: createdPlan };
  });
}

export async function updateEconomyPlan(params: {
  db: any;
  planType: EconomyPlanType;
  planId: string;
  patch: Record<string, any>;
  actorUid: string;
  actorEmail?: string;
  reason?: string;
  withLock: <T>(key: string, fn: () => Promise<T>) => Promise<T>;
}): Promise<{ config: EconomyConfigDocument; plan: HolderLevelTier | VipTierDefinition }> {
  const { db, planType, planId, patch, actorUid, actorEmail, reason, withLock } = params;
  return withLock('economy_config_update', async () => {
    const current = await getEffectiveEconomyConfig(db);
    let updatedPlan: HolderLevelTier | VipTierDefinition;
    let nextHolderPolicy = current.holderPolicy;
    let nextVipPolicy = current.vipPolicy;

    if (planType === 'holder') {
      const idx = current.holderPolicy.levels.findIndex(l => l.id === planId);
      if (idx < 0) {
        throw createEconomyError(404, `Holder level '${planId}' not found.`, 'plan_not_found');
      }
      const existing = current.holderPolicy.levels[idx];
      const name = patch.name !== undefined ? String(patch.name).trim() : existing.name;
      const level = patch.level !== undefined ? Math.floor(Number(patch.level)) : existing.level;
      const minPurchasedBalance =
        patch.minPurchasedBalance !== undefined
          ? Math.floor(Number(patch.minPurchasedBalance))
          : existing.minPurchasedBalance;
      const privileges =
        patch.privileges !== undefined ? sanitizePrivilegesList(patch.privileges) : existing.privileges;
      const badgeColor =
        patch.badgeColor !== undefined && isValidHexColor(patch.badgeColor)
          ? String(patch.badgeColor).trim()
          : existing.badgeColor;
      const active = patch.active !== undefined ? Boolean(patch.active) : existing.active !== false;

      if (!name || name.length > 60 || !Number.isFinite(level) || level < 1 || !Number.isFinite(minPurchasedBalance) || minPurchasedBalance < 0) {
        throw createEconomyError(400, 'Invalid holder level update fields.', 'invalid_plan');
      }
      updatedPlan = { ...existing, name, level, minPurchasedBalance, privileges, badgeColor, active };
      const nextLevels = [...current.holderPolicy.levels];
      nextLevels[idx] = updatedPlan;
      nextHolderPolicy = {
        ...current.holderPolicy,
        levels: nextLevels.sort((a, b) => a.level - b.level),
      };
    } else if (planType === 'vip') {
      const idx = current.vipPolicy.tiers.findIndex(t => t.id === planId);
      if (idx < 0) {
        throw createEconomyError(404, `VIP tier '${planId}' not found.`, 'plan_not_found');
      }
      const existing = current.vipPolicy.tiers[idx];
      const name = patch.name !== undefined ? String(patch.name).trim() : existing.name;
      const rank = patch.rank !== undefined ? Math.floor(Number(patch.rank)) : existing.rank;
      const minLifetimeEligibleSpent =
        patch.minLifetimeEligibleSpent !== undefined
          ? Math.floor(Number(patch.minLifetimeEligibleSpent))
          : existing.minLifetimeEligibleSpent;
      const privileges =
        patch.privileges !== undefined ? sanitizePrivilegesList(patch.privileges) : existing.privileges;
      const badgeColor =
        patch.badgeColor !== undefined && isValidHexColor(patch.badgeColor)
          ? String(patch.badgeColor).trim()
          : existing.badgeColor;
      const active = patch.active !== undefined ? Boolean(patch.active) : existing.active !== false;

      if (!name || name.length > 60 || !Number.isFinite(rank) || rank < 1 || !Number.isFinite(minLifetimeEligibleSpent) || minLifetimeEligibleSpent < 0) {
        throw createEconomyError(400, 'Invalid VIP tier update fields.', 'invalid_plan');
      }
      updatedPlan = { ...existing, name, rank, minLifetimeEligibleSpent, privileges, badgeColor, active };
      const nextTiers = [...current.vipPolicy.tiers];
      nextTiers[idx] = updatedPlan;
      nextVipPolicy = {
        ...current.vipPolicy,
        tiers: nextTiers.sort((a, b) => a.rank - b.rank),
      };
    } else {
      throw createEconomyError(400, 'planType must be holder or vip.', 'invalid_plan_type');
    }

    const nextVersion = current.version + 1;
    const nextConfig: EconomyConfigDocument = {
      ...current,
      holderPolicy: nextHolderPolicy,
      vipPolicy: nextVipPolicy,
      version: nextVersion,
      updatedAt: new Date().toISOString(),
      updatedByUid: actorUid,
    };
    removeAdminEmailFromConfig(nextConfig);

    const historyRef = db.doc(`economyConfigHistory/v_${current.version}`);
    const currentRef = db.doc('economyConfigs/current');
    const auditRef = db.collection('economyAuditLogs').doc();

    await db.runTransaction(async (tx: any) => {
      tx.set(historyRef, { ...current, archivedAt: FieldValue.serverTimestamp() });
      tx.set(currentRef, nextConfig);
      tx.set(auditRef, {
        id: auditRef.id,
        actorUid,
        actorEmail: actorEmail || '',
        action: 'plan_updated',
        targetType: 'config',
        targetId: `${planType}:${planId}`,
        previousVersion: current.version,
        newVersion: nextVersion,
        summary: reason || `Updated ${planType.toUpperCase()} plan '${updatedPlan.name}' (${planId})`,
        metadata: { planType, planId, active: updatedPlan.active !== false },
        createdAt: FieldValue.serverTimestamp(),
      });
    });

    return { config: nextConfig, plan: updatedPlan };
  });
}

export async function setEconomyPlanStatus(params: {
  db: any;
  planType: EconomyPlanType;
  planId: string;
  active: boolean;
  actorUid: string;
  actorEmail?: string;
  reason?: string;
  withLock: <T>(key: string, fn: () => Promise<T>) => Promise<T>;
}): Promise<{ config: EconomyConfigDocument; plan: HolderLevelTier | VipTierDefinition }> {
  return updateEconomyPlan({
    db: params.db,
    planType: params.planType,
    planId: params.planId,
    patch: { active: params.active },
    actorUid: params.actorUid,
    actorEmail: params.actorEmail,
    reason:
      params.reason ||
      `${params.active ? 'Activated' : 'Deactivated'} ${params.planType.toUpperCase()} plan '${params.planId}'`,
    withLock: params.withLock,
  });
}
