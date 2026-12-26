/**
 * NixTalk — Proposed Diamond Valuation & Lifetime Accounting Module (Prepared, NOT Activated)
 *
 * IMPORTANT:
 * - This module does NOT overwrite live DEFAULT_CREATOR_POLICY (0.5 USD cents/diamond)
 *   or activate payments/payouts.
 * - Existing UNRESOLVED_BUSINESS_DECISIONS invariants remain untouched.
 * - All monetary math uses integer USD cents / micro-cents (1 cent = 10,000 micro-cents)
 *   to avoid floating-point drift.
 */

export const MICRO_CENTS_PER_CENT = 10_000;

export interface DiamondValuationConfig {
  id: string;
  version: number;
  /** Internal reference value of 1 Purchased Diamond in USD cents (1 = $0.01 USD). */
  referenceValueUsdCentsPerDiamond: number;
  /** Share of eligible Purchased Diamond reference value allocated to approved Creators (0-100). */
  creatorSharePct: number;
  /** Share of eligible Purchased Diamond reference value retained by the Platform (0-100). */
  platformSharePct: number;
  /** Reward Diamonds never generate cash payout liability. */
  rewardDiamondsPayoutEligible: false;
  /** Reward Diamonds never qualify toward VIP Prestige spending. */
  rewardDiamondsVipEligible: false;
  /** Explicit governance flags — must stay false until owner approval. */
  approved: boolean;
  active: boolean;
}

/**
 * Proposed internal reference model: 1 Purchased Diamond = $0.01 USD (1 USD cent).
 * Prepared separately from live DEFAULT_CREATOR_POLICY (currently 0.5 USD cents).
 */
export const PROPOSED_DIAMOND_VALUATION_CONFIG: DiamondValuationConfig = {
  id: 'proposed_v1_one_cent_ref',
  version: 1,
  referenceValueUsdCentsPerDiamond: 1, // $0.01 USD internal reference
  creatorSharePct: 50,
  platformSharePct: 50,
  rewardDiamondsPayoutEligible: false,
  rewardDiamondsVipEligible: false,
  approved: false,
  active: false,
};

export interface ReferenceValuationExample {
  diamonds: number;
  referenceUsdCents: number;
  referenceUsdDisplay: string;
  creatorShareAt50PctUsdCents: number;
  platformShareAt50PctUsdCents: number;
}

export const PROPOSED_REFERENCE_EXAMPLES: ReferenceValuationExample[] = [
  100, 500, 1_000, 5_000, 10_000,
].map(diamonds => {
  const referenceUsdCents = diamonds * PROPOSED_DIAMOND_VALUATION_CONFIG.referenceValueUsdCentsPerDiamond;
  const creatorShareAt50PctUsdCents = Math.floor(referenceUsdCents / 2);
  const platformShareAt50PctUsdCents = referenceUsdCents - creatorShareAt50PctUsdCents;
  return {
    diamonds,
    referenceUsdCents,
    referenceUsdDisplay: `$${(referenceUsdCents / 100).toFixed(2)}`,
    creatorShareAt50PctUsdCents,
    platformShareAt50PctUsdCents,
  };
});

export interface ValuationBreakdownInput {
  purchasedDiamonds: number;
  /** Actual customer selling price charged (separate from internal reference value). */
  packagePriceUsdCents: number;
  /** Payment processor fee in USD cents (e.g., Stripe/Play/Apple fee). */
  providerFeeUsdCents?: number;
  /** Estimated tax/VAT/regional withholding in USD cents. */
  taxUsdCents?: number;
  /** Optional regional pricing adjustment metadata (display only). */
  currency?: string;
  region?: string;
  config?: DiamondValuationConfig;
}

export interface ValuationBreakdownResult {
  purchasedDiamonds: number;
  currency: string;
  region: string;
  internalReferenceValueUsdCents: number;
  customerPackagePriceUsdCents: number;
  providerFeeUsdCents: number;
  taxUsdCents: number;
  netReceiptsAfterFeesAndTaxUsdCents: number;
  /** Variance between customer net receipts and internal reference value (can be negative if discounted/high fees). */
  receiptVsReferenceDeltaUsdCents: number;
  creatorEligibleRevenueUsdCents: number;
  platformRevenueOnReferenceUsdCents: number;
  platformNetMarginAfterFeesAndTaxUsdCents: number;
  isApprovedPolicy: boolean;
  isActivePolicy: boolean;
}

function assertNonNegativeInt(value: number, label: string): number {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error(`${label} must be a non-negative finite number.`);
  }
  return Math.floor(value);
}

/**
 * Separates internal Diamond reference value, customer package purchase price,
 * payment provider fees, taxes/regional pricing, creator eligible revenue, and platform revenue.
 */
export function computeValuationBreakdown(input: ValuationBreakdownInput): ValuationBreakdownResult {
  const cfg = input.config ?? PROPOSED_DIAMOND_VALUATION_CONFIG;
  if (cfg.creatorSharePct + cfg.platformSharePct !== 100) {
    throw new Error('creatorSharePct + platformSharePct must equal 100.');
  }

  const purchasedDiamonds = assertNonNegativeInt(input.purchasedDiamonds, 'purchasedDiamonds');
  const customerPackagePriceUsdCents = assertNonNegativeInt(
    input.packagePriceUsdCents,
    'packagePriceUsdCents'
  );
  const providerFeeUsdCents = assertNonNegativeInt(input.providerFeeUsdCents ?? 0, 'providerFeeUsdCents');
  const taxUsdCents = assertNonNegativeInt(input.taxUsdCents ?? 0, 'taxUsdCents');

  const internalReferenceValueUsdCents = Math.round(
    purchasedDiamonds * cfg.referenceValueUsdCentsPerDiamond
  );
  const netReceiptsAfterFeesAndTaxUsdCents =
    customerPackagePriceUsdCents - providerFeeUsdCents - taxUsdCents;

  const creatorEligibleRevenueUsdCents = Math.floor(
    (internalReferenceValueUsdCents * cfg.creatorSharePct) / 100
  );
  const platformRevenueOnReferenceUsdCents =
    internalReferenceValueUsdCents - creatorEligibleRevenueUsdCents;

  return {
    purchasedDiamonds,
    currency: (input.currency || 'USD').toUpperCase(),
    region: input.region || 'global',
    internalReferenceValueUsdCents,
    customerPackagePriceUsdCents,
    providerFeeUsdCents,
    taxUsdCents,
    netReceiptsAfterFeesAndTaxUsdCents,
    receiptVsReferenceDeltaUsdCents:
      netReceiptsAfterFeesAndTaxUsdCents - internalReferenceValueUsdCents,
    creatorEligibleRevenueUsdCents,
    platformRevenueOnReferenceUsdCents,
    platformNetMarginAfterFeesAndTaxUsdCents:
      netReceiptsAfterFeesAndTaxUsdCents - creatorEligibleRevenueUsdCents,
    isApprovedPolicy: cfg.approved,
    isActivePolicy: cfg.active,
  };
}

export interface CreatorGiftRevenueSplitInput {
  purchasedDiamondsUsed: number;
  rewardDiamondsUsed?: number;
  legacyDiamondsUsed?: number;
  recipientApprovedCreator: boolean;
  config?: DiamondValuationConfig;
}

export interface CreatorGiftRevenueSplitResult {
  purchasedDiamondsUsed: number;
  rewardDiamondsUsed: number;
  legacyDiamondsUsed: number;
  creatorEligible: boolean;
  grossReferenceMicroCents: number;
  grossReferenceUsdCents: number;
  creatorShareMicroCents: number;
  creatorShareUsdCents: number;
  platformShareMicroCents: number;
  platformShareUsdCents: number;
  rewardCashLiabilityUsdCents: 0;
  legacyCashLiabilityUsdCents: 0;
  vipEligibleDiamondsAdded: number;
  creatorSharePctApplied: number;
  platformSharePctApplied: number;
}

/**
 * Calculates Creator 50/50 revenue share strictly on Purchased-Diamond-funded gifts.
 * Reward Diamonds and Legacy Diamonds ALWAYS produce $0 cash payout liability
 * and NEVER advance Lifetime Purchased Diamond spending.
 */
export function computeCreatorGiftRevenueSplit(
  input: CreatorGiftRevenueSplitInput
): CreatorGiftRevenueSplitResult {
  const cfg = input.config ?? PROPOSED_DIAMOND_VALUATION_CONFIG;
  if (cfg.creatorSharePct + cfg.platformSharePct !== 100) {
    throw new Error('creatorSharePct + platformSharePct must equal 100.');
  }

  const purchasedDiamondsUsed = assertNonNegativeInt(
    input.purchasedDiamondsUsed,
    'purchasedDiamondsUsed'
  );
  const rewardDiamondsUsed = assertNonNegativeInt(input.rewardDiamondsUsed ?? 0, 'rewardDiamondsUsed');
  const legacyDiamondsUsed = assertNonNegativeInt(input.legacyDiamondsUsed ?? 0, 'legacyDiamondsUsed');

  const creatorEligible = input.recipientApprovedCreator && purchasedDiamondsUsed > 0;
  const grossReferenceMicroCents = creatorEligible
    ? Math.round(purchasedDiamondsUsed * cfg.referenceValueUsdCentsPerDiamond * MICRO_CENTS_PER_CENT)
    : 0;
  const creatorShareMicroCents = creatorEligible
    ? Math.floor((grossReferenceMicroCents * cfg.creatorSharePct) / 100)
    : 0;
  const platformShareMicroCents = creatorEligible
    ? Math.max(0, grossReferenceMicroCents - creatorShareMicroCents)
    : 0;

  return {
    purchasedDiamondsUsed,
    rewardDiamondsUsed,
    legacyDiamondsUsed,
    creatorEligible,
    grossReferenceMicroCents,
    grossReferenceUsdCents: Math.round(grossReferenceMicroCents / MICRO_CENTS_PER_CENT),
    creatorShareMicroCents,
    creatorShareUsdCents: Math.floor(creatorShareMicroCents / MICRO_CENTS_PER_CENT),
    platformShareMicroCents,
    platformShareUsdCents: Math.round(platformShareMicroCents / MICRO_CENTS_PER_CENT),
    rewardCashLiabilityUsdCents: 0,
    legacyCashLiabilityUsdCents: 0,
    vipEligibleDiamondsAdded: purchasedDiamondsUsed,
    creatorSharePctApplied: cfg.creatorSharePct,
    platformSharePctApplied: cfg.platformSharePct,
  };
}

export type AccountingTxStatus = 'completed' | 'pending' | 'failed' | 'cancelled';

export interface PurchasedAccountingEntry {
  id: string;
  idempotencyKey?: string;
  kind:
    | 'purchase_credit'
    | 'gift_spend'
    | 'privilege_spend'
    | 'refund_debit'
    | 'reversal_debit'
    | 'admin_adjustment';
  /** Positive for credits, negative for spends/refunds/reversals. */
  amount: number;
  status?: AccountingTxStatus;
  /** Optional: true when a reversal/refund reverses a previously counted eligible spend. */
  reversesEligibleSpend?: boolean;
}

export interface RewardAccountingEntry {
  id: string;
  idempotencyKey?: string;
  kind:
    | 'daily_activity'
    | 'streak_bonus'
    | 'weekly_reward'
    | 'monthly_reward'
    | 'campaign_bonus'
    | 'gift_spend'
    | 'reversal_debit'
    | 'admin_adjustment';
  /** Positive for earned rewards, negative for gift spends/reversals. */
  amount: number;
  status?: AccountingTxStatus;
}

export interface LifetimeDiamondMetrics {
  lifetimePurchasedAcquired: number;
  lifetimePurchasedSpent: number;
  lifetimePurchasedRefundedOrReversed: number;
  lifetimePurchasedEligibleVipSpent: number;
  currentPurchasedBalance: number;
  lifetimeRewardAcquired: number;
  lifetimeRewardSpent: number;
  currentRewardBalance: number;
  duplicatePurchasedSkipped: number;
  duplicateRewardSkipped: number;
  nonCompletedPurchasedIgnored: number;
  nonCompletedRewardIgnored: number;
}

function isCountableStatus(status?: AccountingTxStatus): boolean {
  return !status || status === 'completed';
}

/**
 * Pure reconciliation calculator for separate Purchased vs Reward Diamond lifetime metrics.
 * - Deduplicates by transaction `id` and `idempotencyKey`.
 * - Ignores `pending`, `failed`, and `cancelled` entries.
 * - Separates refunds/reversals cleanly and never mixes Reward Diamonds into VIP spending.
 */
export function computeLifetimeDiamondMetrics(
  purchasedEntries: PurchasedAccountingEntry[],
  rewardEntries: RewardAccountingEntry[]
): LifetimeDiamondMetrics {
  const seenPurchasedIds = new Set<string>();
  const seenPurchasedIdem = new Set<string>();

  let lifetimePurchasedAcquired = 0;
  let lifetimePurchasedSpent = 0;
  let lifetimePurchasedRefundedOrReversed = 0;
  let reversedEligibleSpend = 0;
  let currentPurchasedBalance = 0;
  let duplicatePurchasedSkipped = 0;
  let nonCompletedPurchasedIgnored = 0;

  for (const entry of purchasedEntries) {
    if (!isCountableStatus(entry.status)) {
      nonCompletedPurchasedIgnored += 1;
      continue;
    }
    const idKey = String(entry.id || '').trim();
    const idemKey = String(entry.idempotencyKey || '').trim();
    if ((idKey && seenPurchasedIds.has(idKey)) || (idemKey && seenPurchasedIdem.has(idemKey))) {
      duplicatePurchasedSkipped += 1;
      continue;
    }
    if (idKey) seenPurchasedIds.add(idKey);
    if (idemKey) seenPurchasedIdem.add(idemKey);

    const amt = Math.trunc(Number(entry.amount) || 0);
    if (amt === 0) continue;

    if (entry.kind === 'purchase_credit' && amt > 0) {
      lifetimePurchasedAcquired += amt;
      currentPurchasedBalance += amt;
    } else if ((entry.kind === 'gift_spend' || entry.kind === 'privilege_spend') && amt < 0) {
      const absAmt = Math.abs(amt);
      lifetimePurchasedSpent += absAmt;
      currentPurchasedBalance -= absAmt;
    } else if ((entry.kind === 'refund_debit' || entry.kind === 'reversal_debit') && amt < 0) {
      const absAmt = Math.abs(amt);
      lifetimePurchasedRefundedOrReversed += absAmt;
      currentPurchasedBalance -= absAmt;
      if (entry.reversesEligibleSpend) {
        reversedEligibleSpend += absAmt;
      }
    } else if (entry.kind === 'admin_adjustment') {
      currentPurchasedBalance += amt;
      if (amt > 0) lifetimePurchasedAcquired += amt;
    }
  }

  const seenRewardIds = new Set<string>();
  const seenRewardIdem = new Set<string>();

  let lifetimeRewardAcquired = 0;
  let lifetimeRewardSpent = 0;
  let currentRewardBalance = 0;
  let duplicateRewardSkipped = 0;
  let nonCompletedRewardIgnored = 0;

  for (const entry of rewardEntries) {
    if (!isCountableStatus(entry.status)) {
      nonCompletedRewardIgnored += 1;
      continue;
    }
    const idKey = String(entry.id || '').trim();
    const idemKey = String(entry.idempotencyKey || '').trim();
    if ((idKey && seenRewardIds.has(idKey)) || (idemKey && seenRewardIdem.has(idemKey))) {
      duplicateRewardSkipped += 1;
      continue;
    }
    if (idKey) seenRewardIds.add(idKey);
    if (idemKey) seenRewardIdem.add(idemKey);

    const amt = Math.trunc(Number(entry.amount) || 0);
    if (amt === 0) continue;

    if (entry.kind === 'gift_spend' && amt < 0) {
      const absAmt = Math.abs(amt);
      lifetimeRewardSpent += absAmt;
      currentRewardBalance -= absAmt;
    } else if (entry.kind === 'reversal_debit' && amt < 0) {
      currentRewardBalance -= Math.abs(amt);
    } else if (amt > 0) {
      lifetimeRewardAcquired += amt;
      currentRewardBalance += amt;
    }
  }

  const lifetimePurchasedEligibleVipSpent = Math.max(
    0,
    lifetimePurchasedSpent - reversedEligibleSpend
  );

  return {
    lifetimePurchasedAcquired,
    lifetimePurchasedSpent,
    lifetimePurchasedRefundedOrReversed,
    lifetimePurchasedEligibleVipSpent,
    currentPurchasedBalance: Math.max(0, currentPurchasedBalance),
    lifetimeRewardAcquired,
    lifetimeRewardSpent,
    currentRewardBalance: Math.max(0, currentRewardBalance),
    duplicatePurchasedSkipped,
    duplicateRewardSkipped,
    nonCompletedPurchasedIgnored,
    nonCompletedRewardIgnored,
  };
}
