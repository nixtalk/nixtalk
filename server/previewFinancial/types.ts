/**
 * NixTalk Financial Infrastructure — Isolated Preview/Testing Domain Types
 *
 * STRICT ISOLATION:
 * - Namespaced strictly for preview/testing (`preview_test_*`).
 * - Never touches production Firestore records, live balances, or existing economy routes.
 * - Never exposes credentials to frontend code.
 */

export type LedgerAsset =
  | 'NIX_REWARD_DIAMOND'     // Internal virtual reward credits (NO cash conversion)
  | 'NIX_PURCHASED_DIAMOND'  // Purchased virtual Diamonds (separate from rewards)
  | 'USD_CENT'               // Integer USD cents (real-money liability / accounting)
  | 'PKR_PAISA';             // Integer PKR paisa (regional accounting)

export type LedgerAccountDomain =
  | 'system_issuance'        // Source/sink for minted rewards, purchases, external settlements
  | 'user_reward_diamonds'   // User virtual reward Diamonds
  | 'user_purchased_diamonds'// User purchased virtual Diamonds
  | 'user_wallet_usd'        // User USD wallet (distinct from Diamonds)
  | 'creator_earnings_pending'
  | 'creator_earnings_approved'
  | 'creator_payout_hold'
  | 'creator_payout_settled'
  | 'platform_revenue'
  | 'paddle_settlement'      // Strictly separated Paddle MoR payment records
  | 'refund_reserve';

export type LedgerTransactionStatus = 'QUEUED' | 'INFLIGHT' | 'APPLIED' | 'VOID' | 'REVERSED';

export interface LedgerAccount {
  id: string;
  namespace: string;
  ownerUid: string | null; // null for system accounts
  domain: LedgerAccountDomain;
  asset: LedgerAsset;
  allowOverdraft: boolean; // only system_issuance / settlement clearing accounts
  balance: number;         // posted balance (integer minor units)
  inflightDebitBalance: number;  // held outgoing amount (reduces available)
  inflightCreditBalance: number; // pending incoming amount (not yet available)
  createdAtMs: number;
  metadata?: Record<string, string | number | boolean>;
}

export interface LedgerBalanceView {
  accountId: string;
  ownerUid: string | null;
  domain: LedgerAccountDomain;
  asset: LedgerAsset;
  posted: number;
  heldOutgoing: number;    // inflight debits
  pendingIncoming: number; // inflight credits
  available: number;       // posted - heldOutgoing
  settled: number;         // posted (committed entries only)
}

export interface LedgerPosting {
  sourceAccountId: string;
  destinationAccountId: string;
  asset: LedgerAsset;
  amount: number; // strictly positive integer
}

export interface LedgerTransaction {
  id: string;
  namespace: string;
  reference: string; // idempotency key (unique per namespace)
  status: LedgerTransactionStatus;
  postings: LedgerPosting[];
  description: string;
  parentTransactionId?: string;
  reversedByTransactionId?: string;
  actorUid: string;
  actorRole: 'user' | 'system' | 'webhook' | 'admin';
  metadata?: Record<string, string | number | boolean>;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface AuditLogEntry {
  id: string;
  namespace: string;
  action: string;
  actorUid: string;
  actorRole: 'user' | 'system' | 'webhook' | 'admin';
  targetAccountId?: string;
  targetTransactionId?: string;
  targetUid?: string;
  outcome: 'success' | 'denied' | 'duplicate' | 'error';
  reason?: string;
  timestampMs: number;
  metadata?: Record<string, string | number | boolean>;
}

export interface TransferRequest {
  reference: string;
  sourceAccountId: string;
  destinationAccountId: string;
  asset: LedgerAsset;
  amount: number;
  description: string;
  inflight?: boolean;
  actorUid: string;
  actorRole: 'user' | 'system' | 'webhook' | 'admin';
  metadata?: Record<string, string | number | boolean>;
}

export interface TransferResult {
  transaction: LedgerTransaction;
  duplicate: boolean;
}

export interface WithdrawalRecord {
  id: string;
  creatorUid: string;
  asset: 'USD_CENT' | 'PKR_PAISA';
  amount: number;
  status: 'held_pending_review' | 'approved_paid' | 'cancelled_released';
  holdTransactionId: string;
  settlementTransactionId?: string;
  idempotencyKey: string;
  createdAtMs: number;
  updatedAtMs: number;
}

export type PaddleSubscriptionStatus =
  | 'inactive'
  | 'trialing'
  | 'active'
  | 'past_due'
  | 'paused'
  | 'canceled';

export interface PaddleSubscriptionEntitlement {
  subscriptionId: string;
  uid: string;
  customerId: string;
  priceId: string;
  planCode: string;
  status: PaddleSubscriptionStatus;
  premiumAccessActive: boolean;
  currentPeriodEndsAtMs?: number;
  lastEventId: string;
  lastEventOccurredAtMs: number;
  updatedAtMs: number;
}

export interface PaddlePaymentLedgerRecord {
  eventId: string;
  transactionId?: string;
  subscriptionId?: string;
  adjustmentId?: string;
  uid: string;
  eventType: string;
  currency: 'USD' | 'PKR';
  amountMinor: number;
  ledgerTransactionId?: string;
  occurredAtMs: number;
  processedAtMs: number;
}

export interface FinancialLedgerError extends Error {
  statusCode: number;
  code: string;
}

export function createFinancialError(
  statusCode: number,
  message: string,
  code: string
): FinancialLedgerError {
  const err = new Error(message) as FinancialLedgerError;
  err.statusCode = statusCode;
  err.code = code;
  return err;
}
