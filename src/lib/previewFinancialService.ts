import { auth } from './firebase';
import { generateClientIdempotencyKey } from './economyService';
import type { CurrencyCode, DiamondPackage } from '../types/economy';

export type PreviewPurchaseProvider = 'xsolla_sandbox' | 'preview_webhook' | 'paddle_sandbox';

export type PreviewPurchaseOrderStatus =
  | 'awaiting_verified_payment'
  | 'paid'
  | 'failed'
  | 'refunded'
  | 'reversed'
  | 'refund_deficit_review_required';

export interface PreviewDiamondOrderDTO {
  id: string;
  uid: string;
  packageId: string;
  packageName: string;
  diamonds: number;
  bonusDiamonds: number;
  totalDiamonds: number;
  currency: CurrencyCode;
  expectedAmountMinor: number;
  provider: PreviewPurchaseProvider;
  status: PreviewPurchaseOrderStatus;
  idempotencyKey: string;
  externalPaymentRef?: string;
  ledgerTransactionId?: string;
  refundTransactionId?: string;
  refundDeficitDiamonds?: number;
  failureReason?: string;
  isPreview: true;
  createdAtMs: number;
  updatedAtMs: number;
  paidAtMs?: number;
  refundedAtMs?: number;
}

export interface PreviewSaasPlanDTO {
  id: 'nixtalk_pro' | 'ai_coach_plus';
  name: string;
  description: string;
  billingDomain: 'saas_subscription';
  paddlePermitted: true;
  includesDiamonds: false;
  sandboxPriceConfigured: boolean;
}

export interface PreviewFinancialStatusDTO {
  previewMode: true;
  ledgerMode: 'blnk_http' | 'isolated_preview_memory';
  ledgerNamespace: string;
  paddleEnvironment: 'sandbox';
  paddleVirtualCurrencyAllowed: boolean;
  paddleConfigured: boolean;
  paddlePolicyMessage: string;
  previewWebhookConfigured: boolean;
  xsollaSandboxConfigured: boolean;
  livePaymentsEnabled: false;
  creatorValuationApproved: false;
  creatorPayoutsEnabled: false;
  packages: DiamondPackage[];
  saasPlans: PreviewSaasPlanDTO[];
  unresolvedDecisionsCount: number;
}

export interface PreviewLedgerTxDTO {
  id: string;
  reference: string;
  status: string;
  description: string;
  createdAtMs: number;
  postings: Array<{
    sourceAccountId: string;
    destinationAccountId: string;
    asset: string;
    amount: number;
  }>;
}

export interface PreviewHistoryDTO {
  namespace: string;
  ledgerMode: 'blnk_http' | 'isolated_preview_memory';
  orders: PreviewDiamondOrderDTO[];
  purchasedTransactions: PreviewLedgerTxDTO[];
  rewardTransactions: PreviewLedgerTxDTO[];
}

export interface PreviewEntitlementDTO {
  subscriptionId: string;
  planCode: string;
  status: string;
  premiumAccessActive: boolean;
  currentPeriodEndsAtMs?: number;
}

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

async function previewJson<T>(url: string, options: RequestInit = {}): Promise<T> {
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
    const err: any = new Error(data?.error || `Preview financial request failed (${res.status})`);
    err.statusCode = res.status;
    err.code = data?.code;
    throw err;
  }
  return data as T;
}

export async function fetchPreviewFinancialStatus(): Promise<PreviewFinancialStatusDTO> {
  return previewJson<PreviewFinancialStatusDTO>('/api/preview/financial/status');
}

export async function fetchPreviewWallet(uid: string): Promise<{
  namespace: string;
  uid: string;
  diamonds: { reward: number; purchased: number; purchasedHeld: number; cashConvertible: false };
  prestigePreview: {
    holderLevel: number;
    holderName: string;
    vipTierId: string;
    vipTierName: string;
    lifetimePurchasedDiamondsSpent: number;
  };
}> {
  return previewJson(`/api/preview/financial/wallet/${encodeURIComponent(uid)}`);
}

export async function fetchPreviewOrders(): Promise<{ orders: PreviewDiamondOrderDTO[] }> {
  return previewJson('/api/preview/financial/purchases/orders');
}

export async function fetchPreviewOrderStatus(orderId: string): Promise<{ order: PreviewDiamondOrderDTO }> {
  return previewJson(`/api/preview/financial/purchases/orders/${encodeURIComponent(orderId)}`);
}

export async function createPreviewDiamondOrder(params: {
  packageId: string;
  currency: CurrencyCode;
  provider: PreviewPurchaseProvider;
  idempotencyKey?: string;
}): Promise<{
  success: boolean;
  order: PreviewDiamondOrderDTO;
  duplicate: boolean;
  note: string;
}> {
  return previewJson('/api/preview/financial/purchases/checkout', {
    method: 'POST',
    body: JSON.stringify({
      packageId: params.packageId,
      currency: params.currency,
      provider: params.provider,
      idempotencyKey: params.idempotencyKey || generateClientIdempotencyKey('pord'),
    }),
  });
}

export async function fetchPreviewHistory(limit = 30): Promise<PreviewHistoryDTO> {
  return previewJson(`/api/preview/financial/history?limit=${encodeURIComponent(String(limit))}`);
}

export async function createPaddleSaasSandboxCheckout(planId: 'nixtalk_pro' | 'ai_coach_plus'): Promise<{
  success: boolean;
  planId: string;
  billingDomain: 'saas_subscription';
  includesDiamonds: false;
  transactionId: string;
  checkoutUrl: string | null;
}> {
  return previewJson('/api/preview/financial/paddle/subscriptions/checkout', {
    method: 'POST',
    body: JSON.stringify({ planId }),
  });
}

export async function fetchPaddleSaasEntitlements(): Promise<{ entitlements: PreviewEntitlementDTO[] }> {
  return previewJson('/api/preview/financial/paddle/entitlements');
}
