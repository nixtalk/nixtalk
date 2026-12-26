import { auth } from './firebase';
import type {
  CreatorApplication,
  CreatorEarningLedgerEntry,
  CreatorEarningsSummary,
  CreatorPolicyConfig,
  CreatorStatus,
  CreatorVisibleApplication,
  CreatorVisibleWithdrawal,
  CurrencyCode,
  EconomyAnalyticsSnapshot,
  EconomyAuditLogEntry,
  EconomyConfigDocument,
  EconomyLedgerAvailability,
  EconomySummaryResponse,
  GiftTransactionRecord,
  HolderLevelTier,
  PaymentAdapterId,
  PaymentAdapterInfo,
  PaymentOrder,
  PaymentProviderId,
  PrestigeDisplaySettings,
  PurchasedDiamondLedgerEntry,
  RewardDiamondLedgerEntry,
  SandboxOrderRecord,
  SandboxSimulationResult,
  SandboxSimulationScenario,
  VipTierDefinition,
  WithdrawalRequest,
  WithdrawalStatus,
} from '../types/economy';

async function authHeaders(): Promise<Record<string, string>> {
  const token = await auth.currentUser?.getIdToken();
  if (!token) {
    throw new Error('Authentication required. Please sign in again.');
  }
  return {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  };
}

async function apiJson<T>(url: string, options: RequestInit = {}): Promise<T> {
  const headers = await authHeaders();
  const res = await fetch(url, {
    ...options,
    headers: {
      ...headers,
      ...(options.headers || {}),
    },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err: any = new Error(data?.error || data?.message || `Request failed (${res.status})`);
    err.statusCode = res.status;
    err.code = data?.code;
    throw err;
  }
  return data as T;
}

export function generateClientIdempotencyKey(prefix = 'nt'): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID().replace(/-/g, '')}`;
  }
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 12)}`;
}

export async function fetchEconomySummary(): Promise<EconomySummaryResponse> {
  return apiJson<EconomySummaryResponse>('/api/economy/summary');
}

export interface EconomyLedgerResponse {
  purchasedLedger: PurchasedDiamondLedgerEntry[];
  rewardLedger: RewardDiamondLedgerEntry[];
  creatorLedger: CreatorEarningLedgerEntry[];
  giftHistory: GiftTransactionRecord[];
  orders: PaymentOrder[];
  withdrawals: CreatorVisibleWithdrawal[];
  /** Set only by the read-only fallback. Server responses are always complete. */
  availability?: EconomyLedgerAvailability;
}

export async function fetchEconomyLedger(): Promise<EconomyLedgerResponse> {
  return apiJson<EconomyLedgerResponse>('/api/economy/ledger');
}

export async function updatePrestigeDisplaySettings(
  settings: Partial<PrestigeDisplaySettings>
): Promise<{ success: boolean; prestigeSettings: PrestigeDisplaySettings }> {
  return apiJson('/api/economy/prestige-settings', {
    method: 'PATCH',
    body: JSON.stringify(settings),
  });
}

export async function claimWeeklyReward(): Promise<{
  success: boolean;
  message: string;
  diamondsEarned: number;
  rewardDiamondsBalance: number;
  claimId: string;
}> {
  return apiJson('/api/rewards/claim-weekly', {
    method: 'POST',
    body: JSON.stringify({}),
  });
}

export async function claimMonthlyReward(): Promise<{
  success: boolean;
  message: string;
  diamondsEarned: number;
  monthId: string;
}> {
  return apiJson('/api/rewards/claim-monthly', {
    method: 'POST',
    body: JSON.stringify({}),
  });
}

export async function recordVerifiedShare(
  shareType: 'person' | 'group',
  targetId: string,
  options?: { conversationId?: string; roomId?: string }
): Promise<{ success: boolean; recorded: boolean; duplicate: boolean; shareKey: string }> {
  return apiJson('/api/rewards/campaigns/record-share', {
    method: 'POST',
    body: JSON.stringify({
      shareType,
      targetId,
      ...(options?.conversationId ? { conversationId: options.conversationId } : {}),
      ...(options?.roomId ? { roomId: options.roomId } : {}),
    }),
  });
}

export async function completeVerifiedLesson(params: {
  courseId: string;
  lessonId: string;
  totalQuestions: number;
  correctCount: number;
  durationSeconds?: number;
}): Promise<{
  success: boolean;
  verified: boolean;
  duplicate: boolean;
  lessonKey: string;
  score: number;
}> {
  return apiJson('/api/learning/complete-lesson', {
    method: 'POST',
    body: JSON.stringify(params),
  });
}

export async function syncFollowCounts(targetUserId?: string): Promise<{
  success: boolean;
  counts: Record<string, { followersCount: number; followingCount: number }>;
}> {
  return apiJson('/api/social/sync-follow-counts', {
    method: 'POST',
    body: JSON.stringify(targetUserId ? { targetUserId } : {}),
  });
}

export async function claimGrowthCampaign(campaignId: string): Promise<{
  success: boolean;
  message: string;
  diamondsEarned: number;
}> {
  return apiJson('/api/rewards/campaigns/claim', {
    method: 'POST',
    body: JSON.stringify({ campaignId }),
  });
}

export async function createPackageCheckout(params: {
  packageId: string;
  provider: PaymentProviderId;
  currency: CurrencyCode;
  idempotencyKey?: string;
}): Promise<{
  order: PaymentOrder;
  providerAvailability: {
    provider: PaymentProviderId;
    label: string;
    configured: boolean;
    statusMessage: string;
  };
}> {
  return apiJson('/api/economy/packages/checkout', {
    method: 'POST',
    body: JSON.stringify({
      ...params,
      idempotencyKey: params.idempotencyKey || generateClientIdempotencyKey('ord'),
    }),
  });
}

export async function sendVirtualGift(params: {
  recipientUid: string;
  giftId: string;
  quantity: number;
  contextType: 'private_chat' | 'voice_room' | 'user_profile' | 'creator_profile';
  contextId?: string;
  fundingSource: 'purchased_first' | 'reward_first' | 'purchased_only';
  idempotencyKey?: string;
}): Promise<{ success: boolean; gift: GiftTransactionRecord }> {
  return apiJson('/api/economy/gifts/send', {
    method: 'POST',
    body: JSON.stringify({
      ...params,
      idempotencyKey: params.idempotencyKey || generateClientIdempotencyKey('gift'),
    }),
  });
}

export async function applyForCreatorMonetization(params: {
  declaredAge: number;
  payoutCountry: string;
  payoutAccountSummary: string;
  termsAccepted: boolean;
}): Promise<{ success: boolean; application: CreatorApplication }> {
  return apiJson('/api/economy/creator/apply', {
    method: 'POST',
    body: JSON.stringify(params),
  });
}

export interface CreatorStudioSummaryResponse {
  creatorStatus: CreatorStatus;
  creatorVerified: boolean;
  creatorEarnings: CreatorEarningsSummary;
  creatorPolicy: CreatorPolicyConfig;
  application: CreatorVisibleApplication | null;
  earningsHistory: CreatorEarningLedgerEntry[];
  withdrawals: CreatorVisibleWithdrawal[];
}

export async function fetchCreatorStudioSummary(): Promise<CreatorStudioSummaryResponse> {
  return apiJson<CreatorStudioSummaryResponse>('/api/economy/creator/summary');
}

export async function requestCreatorWithdrawal(params: {
  currency: CurrencyCode;
  amountUsdCents: number;
  payoutMethod: string;
  payoutDestination: string;
  idempotencyKey?: string;
}): Promise<{ success: boolean; withdrawal: WithdrawalRequest }> {
  return apiJson('/api/economy/creator/withdrawals', {
    method: 'POST',
    body: JSON.stringify({
      ...params,
      idempotencyKey: params.idempotencyKey || generateClientIdempotencyKey('wd'),
    }),
  });
}

export async function cancelCreatorWithdrawal(withdrawalId: string): Promise<{
  success: boolean;
  status: WithdrawalStatus;
}> {
  return apiJson(`/api/economy/creator/withdrawals/${encodeURIComponent(withdrawalId)}/cancel`, {
    method: 'POST',
    body: JSON.stringify({}),
  });
}

// Admin Operations (server verifies owner/admin claims strictly)
export async function fetchAdminEconomyConfig(): Promise<{
  config: EconomyConfigDocument;
  businessDecisions: EconomySummaryResponse['businessDecisions'];
  auditLogs: EconomyAuditLogEntry[];
  configVersionsCount: number;
}> {
  return apiJson('/api/economy/admin/config');
}

export async function updateAdminEconomyConfig(
  configPatch: Partial<EconomyConfigDocument>,
  reason?: string
): Promise<{ success: boolean; config: EconomyConfigDocument }> {
  return apiJson('/api/economy/admin/config', {
    method: 'PUT',
    body: JSON.stringify({ configPatch, reason }),
  });
}

export async function fetchAdminEconomyAnalytics(): Promise<EconomyAnalyticsSnapshot> {
  return apiJson<EconomyAnalyticsSnapshot>('/api/economy/admin/analytics');
}

export async function fetchAdminCreatorApplications(): Promise<{
  applications: CreatorApplication[];
}> {
  return apiJson('/api/economy/admin/creator-applications');
}

export async function reviewAdminCreatorApplication(
  targetUid: string,
  decision: 'approve' | 'reject' | 'suspend',
  reviewNote?: string,
  allowException?: boolean,
  exceptionReason?: string
): Promise<{ success: boolean }> {
  return apiJson(`/api/economy/admin/creator-applications/${encodeURIComponent(targetUid)}/review`, {
    method: 'POST',
    body: JSON.stringify({ decision, reviewNote, allowException, exceptionReason }),
  });
}

export async function fetchAdminWithdrawals(): Promise<{
  withdrawals: WithdrawalRequest[];
}> {
  return apiJson('/api/economy/admin/withdrawals');
}

export async function revealAdminWithdrawalPayoutDetails(withdrawalId: string): Promise<{
  success: boolean;
  withdrawalId: string;
  creatorUid: string;
  payoutMethod: string;
  payoutDestination: string;
  payoutDestinationMasked: string;
}> {
  return apiJson(`/api/economy/admin/withdrawals/${encodeURIComponent(withdrawalId)}/payout-details`);
}

export async function actionAdminWithdrawal(
  withdrawalId: string,
  nextStatus: WithdrawalStatus,
  reviewNote?: string,
  externalPayoutRef?: string
): Promise<{ success: boolean; status: WithdrawalStatus }> {
  return apiJson(`/api/economy/admin/withdrawals/${encodeURIComponent(withdrawalId)}/action`, {
    method: 'POST',
    body: JSON.stringify({ nextStatus, reviewNote, externalPayoutRef }),
  });
}

export async function fetchAdminOrders(statusFilter?: string): Promise<{
  orders: PaymentOrder[];
}> {
  const qs = statusFilter ? `?status=${encodeURIComponent(statusFilter)}` : '';
  return apiJson(`/api/economy/admin/orders${qs}`);
}

export async function fetchPaymentAdapters(): Promise<{
  adapters: PaymentAdapterInfo[];
  sandboxAvailable: boolean;
  allowedSandboxScenarios: SandboxSimulationScenario[];
}> {
  return apiJson('/api/economy/payments/adapters');
}

export async function fetchSandboxOrders(): Promise<{
  isSandbox: true;
  orders: SandboxOrderRecord[];
}> {
  return apiJson('/api/economy/sandbox/orders');
}

export async function createSandboxCheckoutOrder(params: {
  packageId: string;
  provider: PaymentAdapterId;
  currency: CurrencyCode;
}): Promise<{ success: boolean; isSandbox: true; order: SandboxOrderRecord }> {
  return apiJson('/api/economy/sandbox/orders', {
    method: 'POST',
    body: JSON.stringify(params),
  });
}

export async function simulateSandboxPaymentWebhook(params: {
  orderId: string;
  scenario: SandboxSimulationScenario;
  eventId?: string;
  partialRefundAmountCents?: number;
}): Promise<SandboxSimulationResult> {
  const headers = await authHeaders();
  const res = await fetch('/api/economy/sandbox/simulate-webhook', {
    method: 'POST',
    headers,
    body: JSON.stringify(params),
  });
  const data = await res.json().catch(() => ({}));
  if (!data || typeof data !== 'object' || !('reconciliation' in data)) {
    const err: any = new Error(data?.error || `Sandbox request failed (${res.status})`);
    err.statusCode = res.status;
    err.code = data?.code;
    throw err;
  }
  return data as SandboxSimulationResult;
}

export async function fetchAdminPlans(): Promise<{
  version: number;
  holderLevels: HolderLevelTier[];
  vipTiers: VipTierDefinition[];
  calculationMethod: string;
  permanentOnceEarned: boolean;
}> {
  return apiJson('/api/economy/admin/plans');
}

export async function createAdminPlan(params: {
  planType: 'holder' | 'vip';
  plan: Record<string, any>;
  reason?: string;
}): Promise<{ success: boolean; config: EconomyConfigDocument; plan: HolderLevelTier | VipTierDefinition }> {
  return apiJson('/api/economy/admin/plans', {
    method: 'POST',
    body: JSON.stringify(params),
  });
}

export async function updateAdminPlan(params: {
  planType: 'holder' | 'vip';
  planId: string;
  patch: Record<string, any>;
  reason?: string;
}): Promise<{ success: boolean; config: EconomyConfigDocument; plan: HolderLevelTier | VipTierDefinition }> {
  return apiJson(`/api/economy/admin/plans/${params.planType}/${encodeURIComponent(params.planId)}`, {
    method: 'PUT',
    body: JSON.stringify({ patch: params.patch, reason: params.reason }),
  });
}

export async function toggleAdminPlanStatus(params: {
  planType: 'holder' | 'vip';
  planId: string;
  active: boolean;
  reason?: string;
}): Promise<{ success: boolean; config: EconomyConfigDocument; plan: HolderLevelTier | VipTierDefinition }> {
  return apiJson(`/api/economy/admin/plans/${params.planType}/${encodeURIComponent(params.planId)}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ active: params.active, reason: params.reason }),
  });
}
