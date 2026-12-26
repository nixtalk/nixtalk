/**
 * NixTalk Integrated Diamond Economy Types
 * Three independent accounting ledgers, Dual-Tier Prestige, Gifts, Creator Monetization, & Admin Config.
 */

export type CurrencyCode = 'USD' | 'PKR';

export type HolderCalculationMethod =
  | 'rolling_7d_avg'
  | 'rolling_14d_avg'
  | 'monthly_snapshot'
  | 'instant';

export type HolderWindowDenominatorMode = 'full_window' | 'observed_days';

export type VipTierId =
  | 'none'
  | 'silver_vip'
  | 'gold_vip'
  | 'platinum_vip'
  | 'diamond_elite';

export type CreatorStatus =
  | 'none'
  | 'pending_review'
  | 'approved'
  | 'rejected'
  | 'suspended';

export type WithdrawalStatus =
  | 'pending_review'
  | 'approved'
  | 'processing'
  | 'paid'
  | 'rejected'
  | 'failed'
  | 'cancelled';

export type PaymentProviderId = 'stripe' | 'payfast' | 'jazzcash' | 'easypaisa';

export type PaymentOrderStatus =
  | 'pending_provider_configuration'
  | 'created'
  | 'paid'
  | 'partially_refunded'
  | 'refunded'
  | 'reversed'
  | 'failed'
  | 'cancelled';

export interface DiamondPackage {
  id: string;
  name: string;
  diamonds: number;
  bonusDiamonds: number;
  priceUsdCents: number;
  pricePkr: number;
  currencyDefault: CurrencyCode;
  eligibleRegions: string[]; // ['ALL'] or ['PK', 'US', ...]
  active: boolean;
  displayPriority: number;
  isFeatured?: boolean;
  isProposedPricing: boolean;
  priceApproved: boolean;
  badgeText?: string;
}

export interface AlternativeRewardTier {
  id: string;
  type: 'daily_minutes' | 'streak_days';
  threshold: number;
  diamonds: number;
}

export interface RewardPolicyConfig {
  /** Current live threshold in minutes (preserved at 30 unless admin migrates to 120) */
  dailyRequiredMinutes: number;
  /** Target launch proposal threshold (120 mins) awaiting approval/migration */
  proposedDailyRequiredMinutes: number;
  dailyRewardDiamonds: number;
  weeklyConsecutiveDays: number;
  weeklyRewardDiamonds: number;
  monthlyQualifyingDays: number;
  monthlyRewardDiamonds: number;
  followerSingleBonusDiamonds: number;
  alternativeModel: {
    enabled: boolean; // MUST remain false by default
    label: string;
    tiers: AlternativeRewardTier[];
  };
}

export interface GrowthCampaignDefinition {
  id: string;
  title: string;
  description: string;
  category:
    | 'follower_milestone'
    | 'share_people'
    | 'share_groups'
    | 'referral'
    | 'learning_milestone'
    | 'seasonal_event';
  threshold: number;
  rewardDiamonds: number;
  maxClaimsPerUser: number;
  active: boolean;
  requiresVerification: boolean;
}

export interface HolderLevelTier {
  level: number;
  id: string;
  name: string;
  minPurchasedBalance: number;
  privileges: string[];
  badgeColor: string;
  active?: boolean;
}

export interface VipTierDefinition {
  id: VipTierId;
  rank: number;
  name: string;
  minLifetimeEligibleSpent: number;
  privileges: string[];
  badgeColor: string;
  active?: boolean;
}

export interface BenefitDiscountPolicy {
  tierDiscountsEnabled: boolean; // MUST remain false by default
  mode: 'privileges_only' | 'selected_gifts' | 'tier_all_gifts';
  maxDiscountPct: number;
  selectedGiftIds: string[];
  tierDiscountPctMap: Record<string, number>;
}

export type GiftCategory = 'social' | 'celebration' | 'luxury' | 'vip' | 'room';

export interface GiftCatalogItem {
  id: string;
  name: string;
  diamondCost: number;
  category: GiftCategory;
  icon: string;
  imageUrl?: string;
  animationKey: string;
  soundKey: string;
  isFeatured?: boolean;
  isVipOnly?: boolean;
  isRoomOnly?: boolean;
  minHolderLevel?: number;
  minVipTier?: VipTierId;
  limitedUntil?: string | null;
  active: boolean;
  sortOrder: number;
}

export interface CreatorPolicyConfig {
  enabled: boolean;
  minAgeYears: number;
  minAccountAgeDays: number;
  minGenuineFollowers: number;
  requireVerifiedIdentity: boolean;
  requireGoodStanding: boolean;
  creatorSharePct: number;
  platformSharePct: number;
  /** Proposed net USD cents per Purchased Diamond used in Creator Earnings split; configurable */
  diamondNetValueUsdCents: number;
  pkrPerUsdRate: number;
  minWithdrawalUsdCents: number;
  minWithdrawalPkr: number;
  /** Pending settlement hold window in days before gifted creator earnings become withdrawable (default 14 days; requires owner approval) */
  settlementHoldDays: number;
  /** Policy when a charged-back buyer has spent unbacked Diamonds */
  refundDebtRecoveryMode: 'hold_and_review' | 'offset_future_purchases';
  /** Pending real payout rails setup */
  payoutProvidersConfigured: boolean;
}

export interface EconomyFeatureFlags {
  purchasesEnabled: boolean;
  rewardsEnabled: boolean;
  campaignsEnabled: boolean;
  giftsEnabled: boolean;
  creatorMonetizationEnabled: boolean;
  withdrawalsEnabled: boolean;
  vipPrestigeEnabled: boolean;
}

export interface BusinessDecisionItem {
  id: string;
  topic: string;
  currentBehavior: string;
  proposedOption: string;
  status: 'awaiting_owner_approval';
}

export interface EconomyConfigDocument {
  version: number;
  updatedAt: string;
  updatedByUid: string;
  updatedByEmail?: string;
  isProposedDefault: boolean;
  features: EconomyFeatureFlags;
  packages: DiamondPackage[];
  rewards: RewardPolicyConfig;
  campaigns: GrowthCampaignDefinition[];
  holderPolicy: {
    calculationMethod: HolderCalculationMethod;
    windowDenominatorMode: HolderWindowDenominatorMode;
    levels: HolderLevelTier[];
  };
  vipPolicy: {
    tiers: VipTierDefinition[];
    permanentOnceEarned: boolean;
  };
  benefitPolicy: BenefitDiscountPolicy;
  gifts: GiftCatalogItem[];
  creatorPolicy: CreatorPolicyConfig;
  restrictedCountries: string[];
}

export interface PrestigeDisplaySettings {
  showHolderBadge: boolean;
  showVipBadge: boolean;
  showCreatorBadge: boolean;
  showVerifiedBadge: boolean;
  showPrivateBalanceOnProfile: boolean; // always false by default
}

export interface CreatorEarningsSummary {
  pendingCents: number;
  pendingMicroCents?: number;
  availableCents: number;
  reservedWithdrawalCents: number;
  paidCents: number;
  adjustedCents: number;
  reversedCents: number;
  recoveryDebtCents?: number;
  totalGiftsReceivedCount: number;
  totalPurchasedDiamondsGifted: number;
  totalRewardDiamondsGifted: number;
}

export interface WalletBalancesSummary {
  uid: string;
  purchasedDiamondsBalance: number;
  rewardDiamondsBalance: number;
  legacyDiamondsBalance: number;
  spendableDiamondBalance: number;
  lifetimeEligibleSpent: number;
  legacyMigrationDone: boolean;
  holderLevel: number;
  holderLevelName: string;
  holderEffectiveBalance: number;
  holderCalculationMethod: HolderCalculationMethod;
  nextHolderLevel?: HolderLevelTier | null;
  vipTier: VipTierId;
  vipTierName: string;
  nextVipTier?: VipTierDefinition | null;
  unlockedPrivileges: string[];
  creatorStatus: CreatorStatus;
  creatorVerified: boolean;
  creatorEarnings: CreatorEarningsSummary;
  prestigeSettings: PrestigeDisplaySettings;
}

export interface RewardProgressSummary {
  dayId: string;
  monthId: string;
  dailyActiveMillis: number;
  dailyActiveMinutes: number;
  dailyRequiredMinutes: number;
  dailyRewardDiamonds: number;
  dailyClaimed: boolean;
  dailyEligible: boolean;
  consecutiveStreakDays: number;
  weeklyConsecutiveDaysRequired: number;
  weeklyRewardDiamonds: number;
  weeklyClaimedForCurrentStreak: boolean;
  weeklyEligible: boolean;
  monthlyQualifyingDays: number;
  monthlyQualifyingDaysRequired: number;
  monthlyRewardDiamonds: number;
  monthlyClaimed: boolean;
  monthlyEligible: boolean;
  qualifyingDayHistory: string[];
  alternativeModelActive: boolean;
  claimedCampaignIds: string[];
  followersCount: number;
}

export interface PurchasedDiamondLedgerEntry {
  id: string;
  uid: string;
  kind: 'purchase_credit' | 'gift_spend' | 'privilege_spend' | 'refund_debit' | 'reversal_debit' | 'admin_adjustment';
  amount: number; // positive credit, negative debit
  balanceAfter: number;
  orderId?: string;
  giftTransactionId?: string;
  provider?: PaymentProviderId;
  idempotencyKey?: string;
  description: string;
  createdAt: any;
}

export interface RewardDiamondLedgerEntry {
  id: string;
  uid: string;
  kind:
    | 'daily_activity'
    | 'weekly_streak'
    | 'monthly_engagement'
    | 'follower_reward'
    | 'campaign_reward'
    | 'gift_spend'
    | 'admin_adjustment';
  amount: number;
  balanceAfter: number;
  claimId?: string;
  campaignId?: string;
  giftTransactionId?: string;
  description: string;
  createdAt: any;
}

export interface PurchasedOrderLot {
  orderId: string;
  provider: PaymentProviderId;
  remainingDiamonds: number;
  purchasedAtMs: number;
}

export interface GiftOrderAllocation {
  orderId: string;
  provider: PaymentProviderId;
  diamonds: number;
  creatorCents: number;
  creatorMicroCents: number;
  platformCents: number;
}

export interface CreatorEarningLedgerEntry {
  id: string;
  creatorUid: string;
  senderUid: string;
  giftTransactionId: string;
  giftId: string;
  giftName: string;
  giftDiamondCost: number;
  purchasedDiamondsUsed: number;
  rewardDiamondsUsed: number;
  legacyDiamondsUsed: number;
  diamondNetValueUsdCentsSnapshot: number;
  grossEligibleRevenueCents: number;
  creatorSharePctSnapshot: number;
  platformSharePctSnapshot: number;
  creatorShareCents: number;
  creatorShareMicroCents?: number;
  platformShareCents: number;
  reversedCents?: number;
  reversedOrderIds?: string[];
  sourceOrderIds?: string[];
  sourceOrderAllocations?: GiftOrderAllocation[];
  availableAtMs?: number;
  releasedAtMs?: number;
  status: 'available' | 'pending' | 'reversed' | 'adjusted';
  configVersion: number;
  createdAt: any;
}

export interface GiftTransactionRecord {
  id: string;
  idempotencyKey: string;
  senderUid: string;
  senderName: string;
  recipientUid: string;
  recipientName: string;
  direction?: 'sent' | 'received';
  contextType: 'private_chat' | 'voice_room' | 'user_profile' | 'creator_profile';
  contextId?: string;
  giftId: string;
  giftName: string;
  giftIcon: string;
  quantity: number;
  unitCost: number;
  discountAppliedPct: number;
  totalDiamondCost: number;
  purchasedDiamondsUsed: number;
  rewardDiamondsUsed: number;
  legacyDiamondsUsed: number;
  creatorEligible: boolean;
  creatorEarningsCents: number;
  creatorEarningsMicroCents?: number;
  platformShareCents: number;
  sourceOrderIds?: string[];
  sourceOrderAllocations?: GiftOrderAllocation[];
  reversalStatus?: 'none' | 'partially_reversed' | 'reversed';
  reversedOrderIds?: string[];
  reversedDiamondsByOrder?: Record<string, number>;
  reversedCreatorCents?: number;
  reversedCreatorMicroCents?: number;
  reversedPlatformCents?: number;
  configVersion: number;
  status: 'completed' | 'reversed';
  createdAt: any;
}

export interface PaymentOrder {
  id: string;
  uid: string;
  packageId: string;
  packageName: string;
  diamonds: number;
  bonusDiamonds: number;
  provider: PaymentProviderId;
  currency: CurrencyCode;
  amountCents: number;
  refundedAmountCents?: number;
  reversedDiamondsTotal?: number;
  status: PaymentOrderStatus;
  providerConfigured: boolean;
  providerSessionId?: string;
  idempotencyKey: string;
  createdAt: any;
  updatedAt?: any;
  paidAt?: any;
  refundedAt?: any;
}

export interface CreatorApplication {
  uid: string;
  displayName: string;
  countryCode?: string;
  declaredAge: number;
  accountAgeDaysAtApply: number;
  followersCountAtApply: number;
  identityVerificationStatus: 'pending' | 'verified' | 'rejected';
  payoutCountry: string;
  payoutAccountSummary: string;
  termsAccepted: boolean;
  status: CreatorStatus;
  reviewNote?: string;
  reviewedByUid?: string;
  reviewedAt?: any;
  createdAt: any;
  updatedAt?: any;
}

export interface WithdrawalRequest {
  id: string;
  creatorUid: string;
  creatorName: string;
  currency: CurrencyCode;
  amountUsdCents: number;
  amountLocal: number;
  payoutMethod: string;
  payoutDestinationMasked: string;
  hasEncryptedDestination?: boolean;
  status: WithdrawalStatus;
  payoutProviderConfigured: boolean;
  externalPayoutRef?: string;
  reviewNote?: string;
  reviewedByUid?: string;
  idempotencyKey: string;
  createdAt: any;
  updatedAt?: any;
  paidAt?: any;
}

/** What a creator may see of their own withdrawal. Internal review and payout fields are left out. */
export type CreatorVisibleWithdrawal = Omit<
  WithdrawalRequest,
  'hasEncryptedDestination' | 'externalPayoutRef' | 'reviewNote' | 'reviewedByUid' | 'idempotencyKey'
>;

/** What a creator may see of their own application. Internal review fields are left out. */
export type CreatorVisibleApplication = Omit<CreatorApplication, 'reviewNote' | 'reviewedByUid'>;

export interface EconomyAuditLogEntry {
  id: string;
  actorUid: string;
  actorEmail?: string;
  action: string;
  targetType: 'config' | 'creator_application' | 'withdrawal' | 'order' | 'user_adjustment';
  targetId: string;
  previousVersion?: number;
  newVersion?: number;
  summary: string;
  metadata?: Record<string, any>;
  createdAt: any;
}

export interface EconomyAnalyticsSnapshot {
  generatedAt: string;
  users: {
    totalUsers: number;
    dau: number;
    wau: number;
    mau: number;
    qualifyingDailyUsersToday: number;
    retentionEstimate: {
      day1ActivePct: number;
      day7ActivePct: number;
      day30ActivePct: number;
    };
  };
  diamonds: {
    purchasedIssuedTotal: number;
    purchasedSpentTotal: number;
    purchasedRemainingTotal: number;
    refundDebtDiamondsTotal?: number;
    rewardIssuedTotal: number;
    rewardSpentTotal: number;
    rewardRemainingTotal: number;
    legacyRemainingTotal: number;
    activeHoldersCount: number;
    holderLevelDistribution: Record<string, number>;
    vipTierDistribution: Record<string, number>;
  };
  gifts: {
    totalTransactions: number;
    totalVolumeDiamonds: number;
    purchasedFundedDiamonds: number;
    rewardFundedDiamonds: number;
  };
  orders?: {
    totalOrders: number;
    paidOrdersCount: number;
    partiallyRefundedOrdersCount: number;
    refundedOrdersCount: number;
    reversedOrdersCount: number;
    pendingOrdersCount: number;
  };
  creators: {
    approvedCreatorsCount: number;
    pendingApplicationsCount: number;
    totalCreatorEarningsAvailableCents: number;
    totalCreatorEarningsPendingCents: number;
    totalCreatorEarningsReservedCents: number;
    totalCreatorEarningsPaidCents: number;
    totalCreatorRecoveryDebtCents?: number;
    pendingWithdrawalsCount: number;
    paidWithdrawalsCount?: number;
    rejectedWithdrawalsCount?: number;
  };
  businessHealth: {
    grossPurchaseCashCents: number;
    refundedPurchaseCashCents: number;
    platformRevenueShareCents: number;
    reversedPlatformShareCents?: number;
    creatorShareObligationCents: number;
    notes: string[];
  };
}

export interface PaymentProviderAvailability {
  provider: PaymentProviderId;
  label: string;
  regions: string[];
  configured: boolean;
  statusMessage: string;
}

export type PaymentAdapterId =
  | PaymentProviderId
  | 'safepay'
  | 'raast'
  | 'google_play_billing'
  | 'apple_storekit';

export type PaymentAdapterChannel = 'web_card_wallet' | 'mobile_iap' | 'local_bank_rail';

export interface PaymentAdapterInfo {
  id: PaymentAdapterId;
  label: string;
  channel: PaymentAdapterChannel;
  regions: string[];
  configured: boolean;
  liveChargesEnabled: boolean;
  supportsRecurring: boolean;
  supportsWebhooks: boolean;
  supportsRefunds: boolean;
  webhookVerificationMode: string;
  statusMessage: string;
  onboardingRequirements: string[];
}

export type SandboxSimulationScenario =
  | 'payment_succeeded'
  | 'payment_failed'
  | 'payment_cancelled'
  | 'payment_pending'
  | 'duplicate_webhook'
  | 'invalid_signature'
  | 'wrong_amount'
  | 'wrong_currency'
  | 'full_refund'
  | 'partial_refund'
  | 'chargeback'
  | 'delayed_webhook'
  | 'retry_recovery';

export interface SandboxOrderRecord {
  id: string;
  uid: string;
  packageId: string;
  packageName: string;
  diamonds: number;
  bonusDiamonds: number;
  provider: PaymentAdapterId;
  currency: CurrencyCode;
  amountCents: number;
  refundedAmountCents: number;
  creditedSandboxDiamonds: number;
  debitedSandboxDiamonds: number;
  status: 'pending' | 'paid' | 'failed' | 'cancelled' | 'partially_refunded' | 'refunded' | 'reversed';
  isSandbox: true;
  reviewFlagged: boolean;
  delayedArrival: boolean;
  retryCount: number;
  lastEventId?: string;
  lastScenario?: SandboxSimulationScenario;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface SandboxSimulationResult {
  isSandbox: true;
  scenario: SandboxSimulationScenario;
  eventId: string;
  accepted: boolean;
  duplicate: boolean;
  statusCode: number;
  code?: string;
  message: string;
  order: SandboxOrderRecord;
  reconciliation: {
    expectedGrossDiamonds: number;
    creditedSandboxDiamonds: number;
    debitedSandboxDiamonds: number;
    netSandboxDiamonds: number;
    amountCents: number;
    refundedAmountCents: number;
    balanced: boolean;
    productionTouched: false;
  };
}

/** `false` means the source could not be read, so its values must show as unavailable, never as 0. */
export interface ReadOnlyAvailabilityMeta {
  userDocAvailable: boolean;
  /** Read successfully. A new user has no private record yet, which is a real zero. */
  privateFinancialAvailable: boolean;
  configAvailable: boolean;
  walletBalancesAvailable: boolean;
  prestigeTierAvailable: boolean;
  creatorStatusAvailable: boolean;
  creatorEarningsAvailable: boolean;
  /** Streak and monthly qualifying days, both stored on the user record. */
  streakProgressAvailable: boolean;
  dailyActivityAvailable: boolean;
  dailyClaimAvailable: boolean;
  monthlyClaimAvailable: boolean;
  campaignClaimsAvailable: boolean;
  /** True only when daily activity and every claim source were read. */
  rewardsActivityAvailable: boolean;
  followersCountAvailable: boolean;
}

export interface EconomyLedgerAvailability {
  purchasedLedger: boolean;
  rewardLedger: boolean;
  creatorLedger: boolean;
  giftHistory: boolean;
  orders: boolean;
  withdrawals: boolean;
}

export interface ReadOnlyCreatorStudioSummary {
  application: CreatorVisibleApplication | null;
  applicationAvailable: boolean;
  earningsHistory: CreatorEarningLedgerEntry[];
  earningsHistoryAvailable: boolean;
  withdrawals: CreatorVisibleWithdrawal[];
  withdrawalsAvailable: boolean;
}

export interface EconomySummaryResponse {
  wallet: WalletBalancesSummary;
  rewards: RewardProgressSummary;
  packages: DiamondPackage[];
  gifts: GiftCatalogItem[];
  campaigns: GrowthCampaignDefinition[];
  paymentProviders: PaymentProviderAvailability[];
  holderPolicy: {
    calculationMethod: HolderCalculationMethod;
    levels: HolderLevelTier[];
  };
  vipPolicy: {
    tiers: VipTierDefinition[];
    permanentOnceEarned: boolean;
  };
  benefitPolicy: BenefitDiscountPolicy;
  creatorPolicy: CreatorPolicyConfig;
  features: EconomyFeatureFlags;
  configVersion: number;
  isAdmin: boolean;
  businessDecisions: BusinessDecisionItem[];
  readOnlyAvailability?: ReadOnlyAvailabilityMeta;
}
