import type {
  BenefitDiscountPolicy,
  BusinessDecisionItem,
  CreatorPolicyConfig,
  DiamondPackage,
  EconomyConfigDocument,
  GiftCatalogItem,
  GrowthCampaignDefinition,
  HolderCalculationMethod,
  HolderLevelTier,
  HolderWindowDenominatorMode,
  PaymentProviderAvailability,
  VipTierDefinition,
  VipTierId,
} from '../types/economy';

export const DEFAULT_DIAMOND_PACKAGES: DiamondPackage[] = [
  {
    id: 'pkg_starter_100',
    name: 'Starter',
    diamonds: 100,
    bonusDiamonds: 0,
    priceUsdCents: 99,
    pricePkr: 280,
    currencyDefault: 'USD',
    eligibleRegions: ['ALL'],
    active: true,
    displayPriority: 1,
    isProposedPricing: true,
    priceApproved: false,
  },
  {
    id: 'pkg_basic_500',
    name: 'Basic',
    diamonds: 500,
    bonusDiamonds: 25,
    priceUsdCents: 399,
    pricePkr: 1120,
    currencyDefault: 'USD',
    eligibleRegions: ['ALL'],
    active: true,
    displayPriority: 2,
    isProposedPricing: true,
    priceApproved: false,
  },
  {
    id: 'pkg_standard_1200',
    name: 'Standard',
    diamonds: 1200,
    bonusDiamonds: 100,
    priceUsdCents: 899,
    pricePkr: 2500,
    currencyDefault: 'USD',
    eligibleRegions: ['ALL'],
    active: true,
    displayPriority: 3,
    isProposedPricing: true,
    priceApproved: false,
  },
  {
    id: 'pkg_popular_2500',
    name: 'Popular',
    diamonds: 2500,
    bonusDiamonds: 250,
    priceUsdCents: 1699,
    pricePkr: 4750,
    currencyDefault: 'USD',
    eligibleRegions: ['ALL'],
    active: true,
    displayPriority: 4,
    isFeatured: true,
    badgeText: 'Most Popular',
    isProposedPricing: true,
    priceApproved: false,
  },
  {
    id: 'pkg_premium_6500',
    name: 'Premium',
    diamonds: 6500,
    bonusDiamonds: 750,
    priceUsdCents: 3999,
    pricePkr: 11200,
    currencyDefault: 'USD',
    eligibleRegions: ['ALL'],
    active: true,
    displayPriority: 5,
    isProposedPricing: true,
    priceApproved: false,
  },
  {
    id: 'pkg_ultimate_16000',
    name: 'Ultimate',
    diamonds: 16000,
    bonusDiamonds: 2000,
    priceUsdCents: 7999,
    pricePkr: 22400,
    currencyDefault: 'USD',
    eligibleRegions: ['ALL'],
    active: true,
    displayPriority: 6,
    badgeText: 'Best Value',
    isProposedPricing: true,
    priceApproved: false,
  },
];

export const DEFAULT_HOLDER_LEVELS: HolderLevelTier[] = [
  {
    level: 1,
    id: 'holder_1',
    name: 'Holder I',
    minPurchasedBalance: 5_000,
    privileges: ['Holder I Profile Badge', 'Silver Chat Accent Frame'],
    badgeColor: '#64748B',
  },
  {
    level: 2,
    id: 'holder_2',
    name: 'Holder II',
    minPurchasedBalance: 15_000,
    privileges: ['Holder II Profile Badge', 'Exclusive Profile Frame', 'Priority Support Queue'],
    badgeColor: '#0EA5E9',
  },
  {
    level: 3,
    id: 'holder_3',
    name: 'Holder III',
    minPurchasedBalance: 30_000,
    privileges: ['Holder III Profile Badge', 'Premium Chat Effects', 'Room Host Entrance Highlight'],
    badgeColor: '#8B5CF6',
  },
  {
    level: 4,
    id: 'holder_4',
    name: 'Holder IV',
    minPurchasedBalance: 50_000,
    privileges: ['Holder IV Profile Badge', 'Exclusive Room Access', 'Extended Room Co-Host Slots'],
    badgeColor: '#EC4899',
  },
  {
    level: 5,
    id: 'holder_5',
    name: 'Holder V',
    minPurchasedBalance: 100_000,
    privileges: ['Holder V Profile Badge', 'Exclusive Gift Catalog Unlock', 'Private Event Invitations'],
    badgeColor: '#F59E0B',
  },
  {
    level: 6,
    id: 'holder_6',
    name: 'Holder VI',
    minPurchasedBalance: 250_000,
    privileges: ['Apex Holder VI Badge', 'All Holder Conveniences', 'Dedicated VIP Concierge'],
    badgeColor: '#10B981',
  },
];

export const DEFAULT_VIP_TIERS: VipTierDefinition[] = [
  {
    id: 'silver_vip',
    rank: 1,
    name: 'Silver VIP',
    minLifetimeEligibleSpent: 5_000,
    privileges: ['Permanent Silver VIP Badge', 'Silver Profile Trim', 'Priority Support'],
    badgeColor: '#94A3B8',
  },
  {
    id: 'gold_vip',
    rank: 2,
    name: 'Gold VIP',
    minLifetimeEligibleSpent: 25_000,
    privileges: ['Permanent Gold VIP Badge', 'Gold Animated Identity Frame', 'VIP Exclusive Gifts'],
    badgeColor: '#F59E0B',
  },
  {
    id: 'platinum_vip',
    rank: 3,
    name: 'Platinum VIP',
    minLifetimeEligibleSpent: 100_000,
    privileges: ['Permanent Platinum VIP Badge', 'Premium Profile Themes', 'VIP Room Recognition'],
    badgeColor: '#6366F1',
  },
  {
    id: 'diamond_elite',
    rank: 4,
    name: 'Diamond Elite',
    minLifetimeEligibleSpent: 500_000,
    privileges: ['Permanent Diamond Elite Badge', 'Early Feature Access', 'Founder VIP Events'],
    badgeColor: '#06B6D4',
  },
];

export const DEFAULT_BENEFIT_POLICY: BenefitDiscountPolicy = {
  tierDiscountsEnabled: false,
  mode: 'privileges_only',
  maxDiscountPct: 0,
  selectedGiftIds: [],
  tierDiscountPctMap: {},
};

export const DEFAULT_GIFT_CATALOG: GiftCatalogItem[] = [
  {
    id: 'gift_heart',
    name: 'Heart',
    diamondCost: 10,
    category: 'social',
    icon: '❤️',
    animationKey: 'pulse_heart',
    soundKey: 'soft_chime',
    isFeatured: true,
    active: true,
    sortOrder: 1,
  },
  {
    id: 'gift_rose',
    name: 'Rose',
    diamondCost: 25,
    category: 'social',
    icon: '🌹',
    animationKey: 'petal_float',
    soundKey: 'warm_bell',
    isFeatured: true,
    active: true,
    sortOrder: 2,
  },
  {
    id: 'gift_super_star',
    name: 'Super Star',
    diamondCost: 50,
    category: 'celebration',
    icon: '🌟',
    animationKey: 'starburst',
    soundKey: 'sparkle',
    active: true,
    sortOrder: 3,
  },
  {
    id: 'gift_crown',
    name: 'Crown',
    diamondCost: 100,
    category: 'celebration',
    icon: '👑',
    animationKey: 'royal_shine',
    soundKey: 'fanfare_short',
    isFeatured: true,
    active: true,
    sortOrder: 4,
  },
  {
    id: 'gift_car',
    name: 'Car',
    diamondCost: 500,
    category: 'luxury',
    icon: '🏎️',
    animationKey: 'turbo_glide',
    soundKey: 'engine_whoosh',
    active: true,
    sortOrder: 5,
  },
  {
    id: 'gift_phoenix',
    name: 'Phoenix',
    diamondCost: 1000,
    category: 'vip',
    icon: '🔥',
    animationKey: 'phoenix_rise',
    soundKey: 'epic_chord',
    isVipOnly: true,
    minVipTier: 'silver_vip',
    active: true,
    sortOrder: 6,
  },
  {
    id: 'gift_castle',
    name: 'Castle',
    diamondCost: 5000,
    category: 'room',
    icon: '🏰',
    animationKey: 'castle_gates',
    soundKey: 'grand_anthem',
    isRoomOnly: true,
    active: true,
    sortOrder: 7,
  },
  {
    id: 'gift_universe',
    name: 'Universe',
    diamondCost: 10000,
    category: 'vip',
    icon: '🌌',
    animationKey: 'galaxy_bloom',
    soundKey: 'cosmic_swell',
    isFeatured: true,
    isVipOnly: true,
    minVipTier: 'gold_vip',
    active: true,
    sortOrder: 8,
  },
];

export const DEFAULT_GROWTH_CAMPAIGNS: GrowthCampaignDefinition[] = [
  {
    id: 'followers_50',
    title: '50 Genuine Followers',
    description: 'Reach 50 verified followers on NixTalk.',
    category: 'follower_milestone',
    threshold: 50,
    rewardDiamonds: 25,
    maxClaimsPerUser: 1,
    active: true,
    requiresVerification: true,
  },
  {
    id: 'followers_100',
    title: '100 Genuine Followers',
    description: 'Reach 100 verified followers on NixTalk.',
    category: 'follower_milestone',
    threshold: 100,
    rewardDiamonds: 40,
    maxClaimsPerUser: 1,
    active: true,
    requiresVerification: true,
  },
  {
    id: 'followers_500',
    title: '500 Genuine Followers',
    description: 'Reach 500 verified followers on NixTalk.',
    category: 'follower_milestone',
    threshold: 500,
    rewardDiamonds: 100,
    maxClaimsPerUser: 1,
    active: true,
    requiresVerification: true,
  },
  {
    id: 'followers_1000',
    title: '1,000 Genuine Followers',
    description: 'Reach 1,000 verified followers on NixTalk.',
    category: 'follower_milestone',
    threshold: 1000,
    rewardDiamonds: 200,
    maxClaimsPerUser: 1,
    active: true,
    requiresVerification: true,
  },
  {
    id: 'share_people_10',
    title: 'Share With 10 Partners',
    description: 'Send verified invites to 10 distinct learners.',
    category: 'share_people',
    threshold: 10,
    rewardDiamonds: 3,
    maxClaimsPerUser: 1,
    active: true,
    requiresVerification: true,
  },
  {
    id: 'share_groups_5',
    title: 'Share In 5 Eligible Groups',
    description: 'Share practice rooms or study links in 5 distinct groups.',
    category: 'share_groups',
    threshold: 5,
    rewardDiamonds: 3,
    maxClaimsPerUser: 1,
    active: true,
    requiresVerification: true,
  },
  {
    id: 'learning_10_lessons',
    title: 'Complete 10 Lessons',
    description: 'Complete 10 Academy or Practice lessons.',
    category: 'learning_milestone',
    threshold: 10,
    rewardDiamonds: 5,
    maxClaimsPerUser: 1,
    active: true,
    requiresVerification: true,
  },
];

export const DEFAULT_CREATOR_POLICY: CreatorPolicyConfig = {
  enabled: true,
  minAgeYears: 18,
  minAccountAgeDays: 30,
  minGenuineFollowers: 50,
  requireVerifiedIdentity: true,
  requireGoodStanding: true,
  creatorSharePct: 50,
  platformSharePct: 50,
  diamondNetValueUsdCents: 0.5, // Proposed $0.005 net revenue basis per Purchased Diamond -> 50/50 split
  pkrPerUsdRate: 280,
  minWithdrawalUsdCents: 2500, // $25
  minWithdrawalPkr: 10000, // PKR 10,000
  settlementHoldDays: 14, // Pending settlement hold window before creator earnings mature to withdrawable
  refundDebtRecoveryMode: 'hold_and_review',
  payoutProvidersConfigured: false,
};

export const DEFAULT_ECONOMY_CONFIG: EconomyConfigDocument = {
  version: 1,
  updatedAt: '2026-01-01T00:00:00.000Z',
  updatedByUid: 'system_default',
  isProposedDefault: true,
  features: {
    purchasesEnabled: true,
    rewardsEnabled: true,
    campaignsEnabled: true,
    giftsEnabled: true,
    creatorMonetizationEnabled: true,
    withdrawalsEnabled: false, // Locked in server/withdrawalLock.ts; changing this alone has no effect
    vipPrestigeEnabled: true,
  },
  packages: DEFAULT_DIAMOND_PACKAGES,
  rewards: {
    dailyRequiredMinutes: 30, // Preserves existing production-independent code & security tests until migrated
    proposedDailyRequiredMinutes: 120,
    dailyRewardDiamonds: 5,
    weeklyConsecutiveDays: 7,
    weeklyRewardDiamonds: 10,
    monthlyQualifyingDays: 20,
    monthlyRewardDiamonds: 50,
    followerSingleBonusDiamonds: 1,
    alternativeModel: {
      enabled: false,
      label: 'Graduated Activity Experiment (Inactive)',
      tiers: [
        { id: 'alt_30m', type: 'daily_minutes', threshold: 30, diamonds: 1 },
        { id: 'alt_60m', type: 'daily_minutes', threshold: 60, diamonds: 2 },
        { id: 'alt_120m', type: 'daily_minutes', threshold: 120, diamonds: 3 },
        { id: 'alt_7d', type: 'streak_days', threshold: 7, diamonds: 5 },
        { id: 'alt_15d', type: 'streak_days', threshold: 15, diamonds: 10 },
        { id: 'alt_30d', type: 'streak_days', threshold: 30, diamonds: 20 },
      ],
    },
  },
  campaigns: DEFAULT_GROWTH_CAMPAIGNS,
  holderPolicy: {
    calculationMethod: 'rolling_7d_avg',
    windowDenominatorMode: 'full_window',
    levels: DEFAULT_HOLDER_LEVELS,
  },
  vipPolicy: {
    tiers: DEFAULT_VIP_TIERS,
    permanentOnceEarned: true,
  },
  benefitPolicy: DEFAULT_BENEFIT_POLICY,
  gifts: DEFAULT_GIFT_CATALOG,
  creatorPolicy: DEFAULT_CREATOR_POLICY,
  restrictedCountries: [],
};

export const UNRESOLVED_BUSINESS_DECISIONS: BusinessDecisionItem[] = [
  {
    id: 'daily_activity_threshold_migration',
    topic: 'Daily Activity Threshold (30 mins live vs 120 mins proposed)',
    currentBehavior: '30 minutes server-verified activity unlocks +5 Reward Diamonds (preserving existing code and tests).',
    proposedOption: '2 hours (120 minutes) daily active usage for +5 Reward Diamonds.',
    status: 'awaiting_owner_approval',
  },
  {
    id: 'intermediate_package_pricing',
    topic: 'Intermediate Diamond Package Pricing & PKR FX',
    currentBehavior: 'Starter ($0.99 / 100) and Ultimate ($79.99 / 16,000) anchor the range; intermediate tiers carry editable placeholder proposals.',
    proposedOption: 'Final approved USD/PKR pricing and bonus quantities for Basic, Standard, Popular, and Premium.',
    status: 'awaiting_owner_approval',
  },
  {
    id: 'holder_calculation_method',
    topic: 'Holder Level Balance Measurement Method',
    currentBehavior: 'Rolling 7-day average across Purchased Diamond balance snapshots (Reward Diamonds excluded).',
    proposedOption: 'Confirm between instant balance, 7-day rolling average, 14-day rolling average, or monthly snapshot.',
    status: 'awaiting_owner_approval',
  },
  {
    id: 'vip_discount_policy',
    topic: 'VIP Gift Discount Policy',
    currentBehavior: 'Privileges-only mode active; tier-based gift discounts disabled (0%).',
    proposedOption: 'Keep privileges-only, enable discounts on selected VIP gifts, or enable capped tier-based discounts.',
    status: 'awaiting_owner_approval',
  },
  {
    id: 'creator_diamond_valuation_basis',
    topic: 'Gift Diamond-to-Cash Net Revenue Basis (50/50 Split)',
    currentBehavior: 'Configurable 0.5 USD cents net revenue valuation per Purchased Diamond spent (50% Creator / 50% Platform).',
    proposedOption: 'Finance sign-off on exact net revenue formula after store/payment processor fees.',
    status: 'awaiting_owner_approval',
  },
  {
    id: 'regional_payout_methods',
    topic: 'Regional Payout Rails & Settlement Schedule',
    currentBehavior: 'Manual review & fund reservation implemented; automated payouts marked unconfigured pending provider keys.',
    proposedOption: 'Select Pakistan (Bank/JazzCash/EasyPaisa) and International (Stripe Connect/Payoneer/Wise) payout providers.',
    status: 'awaiting_owner_approval',
  },
  {
    id: 'legacy_diamond_reconciliation',
    topic: 'Legacy Diamond Balance Classification',
    currentBehavior: 'Pre-existing diamondsBalance preserved intact in legacyDiamondsBalance without guessing purchase vs reward origin.',
    proposedOption: 'Approve whether legacy balances remain spendable-only without Creator Earnings generation or migrate by audit date.',
    status: 'awaiting_owner_approval',
  },
  {
    id: 'creator_settlement_hold_days',
    topic: 'Creator Earnings Settlement Hold Window (Chargeback Protection)',
    currentBehavior: 'Gifted Purchased Diamond creator earnings enter Pending Settlement for 14 days before maturing to Withdrawable.',
    proposedOption: 'Confirm final pending settlement duration (e.g. 7, 14, or 21 days) based on Stripe/PayFast/JazzCash dispute windows.',
    status: 'awaiting_owner_approval',
  },
  {
    id: 'refund_debt_recovery_policy',
    topic: 'Buyer Refund Deficit & Recovery Mode',
    currentBehavior: 'Hold & Review: accounts with refundDebtDiamonds are flagged review_required and blocked from purchases/gifting/withdrawals.',
    proposedOption: 'Keep hold_and_review or allow offset_future_purchases after manual clearance.',
    status: 'awaiting_owner_approval',
  },
  {
    id: 'alternative_reward_schedule',
    topic: 'Graduated Alternative Reward Model (30m/60m/120m -> 1/2/3)',
    currentBehavior: 'Inactive (disabled) in configuration.',
    proposedOption: 'Retire permanently or A/B test on new cohorts only.',
    status: 'awaiting_owner_approval',
  },
];

export function evaluateHolderLevel(
  effectivePurchasedBalance: number,
  levels: HolderLevelTier[] = DEFAULT_HOLDER_LEVELS
): { level: number; name: string; currentTier: HolderLevelTier | null; nextTier: HolderLevelTier | null } {
  const sorted = [...levels]
    .filter(t => t.active !== false)
    .sort((a, b) => a.minPurchasedBalance - b.minPurchasedBalance);
  let matched: HolderLevelTier | null = null;
  for (const tier of sorted) {
    if (effectivePurchasedBalance >= tier.minPurchasedBalance) {
      matched = tier;
    }
  }
  const nextTier = sorted.find(t => t.minPurchasedBalance > effectivePurchasedBalance) || null;
  return {
    level: matched ? matched.level : 0,
    name: matched ? matched.name : 'Standard',
    currentTier: matched,
    nextTier,
  };
}

export function evaluateVipTier(
  lifetimeEligibleSpent: number,
  tiers: VipTierDefinition[] = DEFAULT_VIP_TIERS,
  existingPermanentTierId?: VipTierId
): { id: VipTierId; rank: number; name: string; currentTier: VipTierDefinition | null; nextTier: VipTierDefinition | null } {
  const sorted = [...tiers]
    .filter(t => t.active !== false)
    .sort((a, b) => a.minLifetimeEligibleSpent - b.minLifetimeEligibleSpent);
  let matched: VipTierDefinition | null = null;
  for (const tier of sorted) {
    if (lifetimeEligibleSpent >= tier.minLifetimeEligibleSpent) {
      matched = tier;
    }
  }
  if (existingPermanentTierId && existingPermanentTierId !== 'none') {
    const existingDef = sorted.find(t => t.id === existingPermanentTierId);
    if (existingDef && (!matched || existingDef.rank > matched.rank)) {
      // Permanent VIP cannot be silently downgraded simply by spending/holding lower balances;
      // server still explicitly recomputes downward only during verified refund/chargeback reversals.
      matched = existingDef;
    }
  }
  const nextTier = sorted.find(t => !matched || t.rank > matched.rank) || null;
  return {
    id: matched ? matched.id : 'none',
    rank: matched ? matched.rank : 0,
    name: matched ? matched.name : 'None',
    currentTier: matched,
    nextTier,
  };
}

export function computeEffectiveHolderBalance(
  currentPurchasedBalance: number,
  snapshotBalances: number[],
  method: HolderCalculationMethod,
  denominatorMode: HolderWindowDenominatorMode = 'full_window'
): number {
  const safeCurrent = Math.max(0, Math.floor(currentPurchasedBalance || 0));
  if (method === 'instant') {
    return safeCurrent;
  }
  const cleanSnapshots = snapshotBalances
    .filter(n => typeof n === 'number' && Number.isFinite(n) && n >= 0)
    .map(n => Math.floor(n));
  if (method === 'monthly_snapshot') {
    return cleanSnapshots.length > 0 ? cleanSnapshots[cleanSnapshots.length - 1] : safeCurrent;
  }
  const windowSize = method === 'rolling_14d_avg' ? 14 : 7;
  const recent = cleanSnapshots.slice(-windowSize);
  if (recent.length === 0) {
    // Before daily snapshots accumulate: full_window treats unrecorded days as 0 to deter 1-day inflation;
    // observed_days divides by recorded days.
    return denominatorMode === 'observed_days' ? safeCurrent : Math.floor(safeCurrent / windowSize);
  }
  const sum = recent.reduce((acc, val) => acc + val, 0);
  const denom = denominatorMode === 'observed_days' ? recent.length : windowSize;
  return Math.floor(sum / Math.max(1, denom));
}

export function resolveGiftDiscountPct(
  gift: GiftCatalogItem,
  holderLevel: number,
  vipTier: VipTierId,
  policy: BenefitDiscountPolicy
): number {
  if (!policy.tierDiscountsEnabled || policy.mode === 'privileges_only') {
    return 0;
  }
  if (policy.mode === 'selected_gifts' && !policy.selectedGiftIds.includes(gift.id)) {
    return 0;
  }
  const vipDiscount = policy.tierDiscountPctMap[vipTier] ?? 0;
  const holderDiscount = policy.tierDiscountPctMap[`holder_${holderLevel}`] ?? 0;
  // Never stack duplicate discounts; take single highest eligible capped percentage (50% max safeguard)
  const raw = Math.max(vipDiscount, holderDiscount);
  const cap = Math.min(Math.max(0, policy.maxDiscountPct || 0), 50);
  return Math.max(0, Math.min(raw, cap));
}

export function getPaymentProviderAvailability(env: Record<string, string | undefined> = {}): PaymentProviderAvailability[] {
  const stripeReady = Boolean(env.STRIPE_SECRET_KEY && env.STRIPE_WEBHOOK_SECRET);
  const payfastReady = Boolean(env.PAYFAST_MERCHANT_ID && env.PAYFAST_SECURED_KEY);
  const jazzcashReady = Boolean(env.JAZZCASH_MERCHANT_ID && env.JAZZCASH_INTEGRITY_SALT);
  const easypaisaReady = Boolean(env.EASYPAISA_STORE_ID && env.EASYPAISA_HASH_KEY);

  return [
    {
      provider: 'stripe',
      label: 'Cards & Apple/Google Pay (Stripe)',
      regions: ['INTL', 'US', 'UK', 'EU'],
      configured: stripeReady,
      statusMessage: stripeReady
        ? 'Ready for checkout'
        : 'Pending Stripe credentials (STRIPE_SECRET_KEY / STRIPE_WEBHOOK_SECRET)',
    },
    {
      provider: 'payfast',
      label: 'PayFast Pakistan (Cards & Bank)',
      regions: ['PK'],
      configured: payfastReady,
      statusMessage: payfastReady
        ? 'Ready for checkout'
        : 'Pending PayFast credentials (PAYFAST_MERCHANT_ID / PAYFAST_SECURED_KEY)',
    },
    {
      provider: 'jazzcash',
      label: 'JazzCash Mobile Wallet (Pakistan)',
      regions: ['PK'],
      configured: jazzcashReady,
      statusMessage: jazzcashReady
        ? 'Ready for checkout'
        : 'Pending JazzCash merchant credentials',
    },
    {
      provider: 'easypaisa',
      label: 'EasyPaisa Wallet (Pakistan)',
      regions: ['PK'],
      configured: easypaisaReady,
      statusMessage: easypaisaReady
        ? 'Ready for checkout'
        : 'Pending EasyPaisa merchant credentials',
    },
  ];
}

export function isVipRankSufficient(userTier: VipTierId, requiredTier?: VipTierId): boolean {
  if (!requiredTier || requiredTier === 'none') return true;
  const ranks: Record<VipTierId, number> = {
    none: 0,
    silver_vip: 1,
    gold_vip: 2,
    platinum_vip: 3,
    diamond_elite: 4,
  };
  return (ranks[userTier] || 0) >= (ranks[requiredTier] || 0);
}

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

