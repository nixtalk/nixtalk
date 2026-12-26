import crypto from 'crypto';
import {
  DEFAULT_DIAMOND_PACKAGES,
  UNRESOLVED_BUSINESS_DECISIONS,
} from '../../src/lib/economyConfig';
import type { CurrencyCode, DiamondPackage } from '../../src/types/economy';
import type { PreviewFinancialDomainService } from './domainService';
import type { FinancialLedgerAdapter } from './ledgerAdapter';
import {
  createFinancialError,
  type LedgerTransaction,
} from './types';

export type PreviewPurchaseProvider = 'xsolla_sandbox' | 'preview_webhook' | 'paddle_sandbox';

export type PreviewPurchaseOrderStatus =
  | 'awaiting_verified_payment'
  | 'paid'
  | 'failed'
  | 'refunded'
  | 'reversed'
  | 'refund_deficit_review_required';

export interface PreviewDiamondOrder {
  id: string;
  uid: string;
  packageId: string;
  packageName: string;
  diamonds: number;
  bonusDiamonds: number;
  totalDiamonds: number;
  currency: CurrencyCode;
  expectedAmountMinor: number; // USD cents or PKR paisa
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

export interface PreviewSaasPlanDefinition {
  id: 'nixtalk_pro' | 'ai_coach_plus';
  name: string;
  description: string;
  billingDomain: 'saas_subscription';
  priceEnvKey: 'PADDLE_PRO_PRICE_ID' | 'PADDLE_AI_COACH_PLUS_PRICE_ID';
  paddlePermitted: true;
  includesDiamonds: false;
}

export const PREVIEW_SAAS_PLANS: PreviewSaasPlanDefinition[] = [
  {
    id: 'nixtalk_pro',
    name: 'NixTalk Pro',
    description: 'Ad-free experience, extended translation quotas, and priority voice rooms.',
    billingDomain: 'saas_subscription',
    priceEnvKey: 'PADDLE_PRO_PRICE_ID',
    paddlePermitted: true,
    includesDiamonds: false,
  },
  {
    id: 'ai_coach_plus',
    name: 'AI Coach Plus',
    description: 'Expanded AI Coach practice sessions, structured feedback, and study plans.',
    billingDomain: 'saas_subscription',
    priceEnvKey: 'PADDLE_AI_COACH_PLUS_PRICE_ID',
    paddlePermitted: true,
    includesDiamonds: false,
  },
];

export type PreviewWebhookEventType =
  | 'payment_succeeded'
  | 'payment_failed'
  | 'payment_refunded'
  | 'payment_chargeback';

export interface PreviewPurchaseWebhookPayload {
  event_id: string;
  event_type: PreviewWebhookEventType;
  order_id: string;
  currency: CurrencyCode;
  amount_minor: number;
  payment_ref?: string;
  reason?: string;
  occurred_at?: string;
}

const DEFAULT_REPLAY_TOLERANCE_SEC = 300;

function timingSafeHexEquals(aHex: string, bHex: string): boolean {
  const a = String(aHex || '').trim().toLowerCase();
  const b = String(bHex || '').trim().toLowerCase();
  if (!a || a.length !== b.length || !/^[0-9a-f]+$/.test(a) || !/^[0-9a-f]+$/.test(b)) {
    return false;
  }
  return crypto.timingSafeEqual(Buffer.from(a, 'utf8'), Buffer.from(b, 'utf8'));
}

/**
 * Verifies an HMAC-SHA256 signature (`ts=<unix>;v1=<hex>`) for preview purchase webhooks.
 * Enforces timestamp replay protection (default 300 seconds) and constant-time comparison.
 */
export function verifyPreviewPurchaseWebhookSignature(params: {
  rawBody: string;
  signatureHeader: string | undefined;
  secretKey: string | undefined;
  nowMs?: number;
  toleranceSeconds?: number;
}): { ok: true; timestampSec: number } | { ok: false; statusCode: number; error: string; code: string } {
  const { rawBody, signatureHeader, secretKey } = params;
  const nowSec = Math.floor((params.nowMs ?? Date.now()) / 1000);
  const tolerance = params.toleranceSeconds ?? DEFAULT_REPLAY_TOLERANCE_SEC;

  if (!secretKey || !secretKey.trim()) {
    return {
      ok: false,
      statusCode: 503,
      error: 'PREVIEW_PURCHASE_WEBHOOK_SECRET is not configured on the server.',
      code: 'provider_not_configured',
    };
  }
  if (!signatureHeader || typeof signatureHeader !== 'string') {
    return {
      ok: false,
      statusCode: 401,
      error: 'Missing X-Preview-Signature header.',
      code: 'missing_signature',
    };
  }

  const parts = signatureHeader.split(';').map(p => p.trim()).filter(Boolean);
  let tsRaw = '';
  let sigHex = '';
  for (const part of parts) {
    const eq = part.indexOf('=');
    if (eq <= 0) continue;
    const k = part.slice(0, eq).trim();
    const v = part.slice(eq + 1).trim();
    if (k === 'ts') tsRaw = v;
    if (k === 'v1' || k === 'h1') sigHex = v;
  }

  const tsSec = Number(tsRaw);
  if (!/^\d+$/.test(tsRaw) || !Number.isFinite(tsSec) || !sigHex) {
    return {
      ok: false,
      statusCode: 401,
      error: 'Malformed webhook signature header.',
      code: 'malformed_signature',
    };
  }
  if (Math.abs(nowSec - tsSec) > tolerance) {
    return {
      ok: false,
      statusCode: 401,
      error: 'Webhook signature timestamp expired (replay protection).',
      code: 'signature_expired',
    };
  }

  const expectedHex = crypto
    .createHmac('sha256', secretKey.trim())
    .update(`${tsRaw}:${rawBody}`, 'utf8')
    .digest('hex')
    .toLowerCase();

  if (!timingSafeHexEquals(expectedHex, sigHex)) {
    return {
      ok: false,
      statusCode: 401,
      error: 'Invalid webhook signature.',
      code: 'invalid_signature',
    };
  }
  return { ok: true, timestampSec: tsSec };
}

export interface PreviewDiamondPurchaseServiceOptions {
  /**
   * Paddle Acceptable Use Policy prohibits selling virtual currency / stored-value
   * Diamonds without explicit written approval. Must stay `false` by default.
   */
  paddleVirtualCurrencyWrittenApproval?: boolean;
  /** Optional custom package catalog for testing (defaults strictly to DEFAULT_DIAMOND_PACKAGES). */
  packages?: DiamondPackage[];
  /** Optional clock override for deterministic tests. */
  getNow?: () => number;
}

/**
 * Preview-Only Purchased Diamond Order & Verified Webhook Settlement Service.
 *
 * Guarantees:
 * - Uses existing `DEFAULT_DIAMOND_PACKAGES` without inventing prices or bonuses.
 * - Never credits Diamonds at checkout initialization or from frontend redirects.
 * - Only verified backend webhook events can trigger `domain.creditPurchasedDiamonds`.
 * - Enforces duplicate webhook protection (`event_id`) and idempotent order crediting.
 * - Strictly blocks Paddle for virtual Diamond sales unless written approval is explicitly configured.
 * - Keeps Purchased Diamonds strictly separate from Reward Diamonds and SaaS subscriptions.
 * - Never activates Diamond cash valuation or Creator real-money payouts.
 */
export class PreviewDiamondPurchaseService {
  private readonly orders = new Map<string, PreviewDiamondOrder>();
  private readonly orderByIdemKey = new Map<string, string>();
  private readonly processedEventIds = new Set<string>();
  private readonly paddleVirtualCurrencyAllowed: boolean;
  private readonly packages: DiamondPackage[];
  private readonly getNow: () => number;

  constructor(
    private readonly ledger: FinancialLedgerAdapter,
    private readonly domain: PreviewFinancialDomainService,
    options?: PreviewDiamondPurchaseServiceOptions
  ) {
    this.paddleVirtualCurrencyAllowed = options?.paddleVirtualCurrencyWrittenApproval === true;
    this.packages = options?.packages ?? DEFAULT_DIAMOND_PACKAGES;
    this.getNow = options?.getNow ?? (() => Date.now());
  }

  getActivePackages(): DiamondPackage[] {
    return this.packages
      .filter(p => p.active)
      .sort((a, b) => a.displayPriority - b.displayPriority)
      .map(p => ({ ...p }));
  }

  getStatusSnapshot(env: Record<string, string | undefined> = process.env) {
    return {
      previewMode: true as const,
      ledgerMode: this.ledger.mode,
      ledgerNamespace: this.ledger.namespace,
      paddleEnvironment: 'sandbox' as const,
      paddleVirtualCurrencyAllowed: this.paddleVirtualCurrencyAllowed,
      paddleConfigured: Boolean(env.PADDLE_API_KEY && env.PADDLE_WEBHOOK_SECRET),
      paddlePolicyMessage: this.paddleVirtualCurrencyAllowed
        ? 'Paddle virtual currency flag enabled for isolated preview testing only.'
        : 'Paddle Acceptable Use Policy prohibits virtual currency / stored-value Diamond sales without written approval. Use Paddle Sandbox only for SaaS subscriptions (NixTalk Pro / AI Coach Plus).',
      previewWebhookConfigured: Boolean(env.PREVIEW_PURCHASE_WEBHOOK_SECRET),
      xsollaSandboxConfigured: Boolean(
        env.XSOLLA_MERCHANT_ID &&
          env.XSOLLA_PROJECT_ID &&
          env.XSOLLA_API_KEY &&
          env.XSOLLA_WEBHOOK_SECRET_KEY
      ),
      livePaymentsEnabled: false as const,
      creatorValuationApproved: false as const,
      creatorPayoutsEnabled: false as const,
      packages: this.getActivePackages(),
      saasPlans: PREVIEW_SAAS_PLANS.map(plan => ({
        ...plan,
        sandboxPriceConfigured: Boolean(env[plan.priceEnvKey]),
      })),
      unresolvedDecisionsCount: UNRESOLVED_BUSINESS_DECISIONS.length,
    };
  }

  private cloneOrder(o: PreviewDiamondOrder): PreviewDiamondOrder {
    return { ...o };
  }

  async createPurchaseOrder(params: {
    uid: string;
    packageId: string;
    currency: CurrencyCode;
    provider: PreviewPurchaseProvider;
    idempotencyKey: string;
    clientExpectedAmountMinor?: number;
    clientExpectedTotalDiamonds?: number;
  }): Promise<{ order: PreviewDiamondOrder; duplicate: boolean }> {
    const uid = String(params.uid || '').trim();
    if (!/^[a-zA-Z0-9_-]{3,128}$/.test(uid)) {
      throw createFinancialError(400, 'Invalid authenticated user ID.', 'invalid_uid');
    }

    const idempotencyKey = String(params.idempotencyKey || '').trim();
    if (!idempotencyKey || idempotencyKey.length > 120 || !/^[a-zA-Z0-9_.:-]+$/.test(idempotencyKey)) {
      throw createFinancialError(400, 'A valid idempotencyKey is required.', 'invalid_idempotency_key');
    }

    const currency = String(params.currency || 'USD').toUpperCase() as CurrencyCode;
    if (currency !== 'USD' && currency !== 'PKR') {
      throw createFinancialError(400, 'Unsupported currency. Only USD and PKR are allowed.', 'invalid_currency');
    }

    const provider = params.provider;
    if (!['xsolla_sandbox', 'preview_webhook', 'paddle_sandbox'].includes(provider)) {
      throw createFinancialError(400, 'Unsupported preview purchase provider.', 'invalid_provider');
    }

    // Strict Paddle AUP guard — never permit virtual Diamond sales via Paddle without written approval
    if (provider === 'paddle_sandbox' && !this.paddleVirtualCurrencyAllowed) {
      await this.ledger.recordAudit({
        action: 'diamond.purchase.paddle_blocked',
        actorUid: uid,
        actorRole: 'user',
        targetUid: uid,
        outcome: 'denied',
        reason: 'Paddle AUP prohibits virtual currency / stored-value Diamond sales without written approval.',
        metadata: { packageId: params.packageId, currency },
      });
      throw createFinancialError(
        403,
        'Diamond purchases via Paddle are disabled: Paddle Acceptable Use Policy prohibits virtual currency and stored-value credits without written approval. Use Paddle Sandbox only for SaaS subscriptions.',
        'paddle_virtual_currency_prohibited'
      );
    }

    // Idempotent return on repeated checkout click / retry
    const scopedIdem = `${uid}:${idempotencyKey}`;
    const existingId = this.orderByIdemKey.get(scopedIdem);
    if (existingId) {
      const existing = this.orders.get(existingId)!;
      return { order: this.cloneOrder(existing), duplicate: true };
    }

    const pkg = this.packages.find(p => p.id === params.packageId && p.active);
    if (!pkg) {
      throw createFinancialError(404, `Active Diamond package not found: ${params.packageId}`, 'package_not_found');
    }

    const expectedAmountMinor =
      currency === 'PKR' ? Math.round(pkg.pricePkr * 100) : pkg.priceUsdCents;
    const totalDiamonds = pkg.diamonds + pkg.bonusDiamonds;

    // Never trust client-supplied prices or quantities — reject tampering explicitly
    if (
      params.clientExpectedAmountMinor !== undefined &&
      Math.floor(Number(params.clientExpectedAmountMinor)) !== expectedAmountMinor
    ) {
      await this.ledger.recordAudit({
        action: 'diamond.purchase.price_mismatch_blocked',
        actorUid: uid,
        actorRole: 'user',
        targetUid: uid,
        outcome: 'denied',
        reason: `Client amount ${params.clientExpectedAmountMinor} != authoritative ${expectedAmountMinor}`,
        metadata: { packageId: pkg.id, currency },
      });
      throw createFinancialError(
        400,
        'Checkout amount does not match the authoritative package price.',
        'amount_mismatch'
      );
    }
    if (
      params.clientExpectedTotalDiamonds !== undefined &&
      Math.floor(Number(params.clientExpectedTotalDiamonds)) !== totalDiamonds
    ) {
      throw createFinancialError(
        400,
        'Requested Diamond quantity does not match the authoritative package definition.',
        'quantity_mismatch'
      );
    }

    await this.domain.ensureUserAccounts(uid);

    const now = this.getNow();
    const order: PreviewDiamondOrder = {
      id: `pord_${crypto.randomUUID().replace(/-/g, '').slice(0, 16)}`,
      uid,
      packageId: pkg.id,
      packageName: pkg.name,
      diamonds: pkg.diamonds,
      bonusDiamonds: pkg.bonusDiamonds,
      totalDiamonds,
      currency,
      expectedAmountMinor,
      provider,
      status: 'awaiting_verified_payment',
      idempotencyKey,
      isPreview: true,
      createdAtMs: now,
      updatedAtMs: now,
    };

    this.orders.set(order.id, order);
    this.orderByIdemKey.set(scopedIdem, order.id);

    await this.ledger.recordAudit({
      action: 'diamond.purchase.order_created',
      actorUid: uid,
      actorRole: 'user',
      targetUid: uid,
      outcome: 'success',
      metadata: {
        orderId: order.id,
        packageId: pkg.id,
        currency,
        expectedAmountMinor,
        totalDiamonds,
        provider,
      },
    });

    return { order: this.cloneOrder(order), duplicate: false };
  }

  /**
   * Processes a verified server-side payment webhook event for a preview Diamond order.
   * Must ONLY be invoked after cryptographic signature verification passes.
   */
  async processVerifiedPurchaseWebhook(event: PreviewPurchaseWebhookPayload): Promise<{
    handled: boolean;
    duplicate: boolean;
    order: PreviewDiamondOrder;
    ledgerTransactionId?: string;
  }> {
    const eventId = String(event.event_id || '').trim();
    const eventType = event.event_type;
    const orderId = String(event.order_id || '').trim();

    if (!eventId || !eventType || !orderId) {
      throw createFinancialError(400, 'Missing event_id, event_type, or order_id.', 'invalid_webhook_payload');
    }
    if (!['payment_succeeded', 'payment_failed', 'payment_refunded', 'payment_chargeback'].includes(eventType)) {
      throw createFinancialError(400, `Unsupported webhook event_type: ${eventType}`, 'unsupported_event');
    }

    const order = this.orders.get(orderId);
    if (!order) {
      throw createFinancialError(404, `Preview Diamond order not found: ${orderId}`, 'order_not_found');
    }

    if (this.processedEventIds.has(eventId)) {
      await this.ledger.recordAudit({
        action: 'diamond.purchase.webhook_duplicate',
        actorUid: 'webhook',
        actorRole: 'webhook',
        targetUid: order.uid,
        outcome: 'duplicate',
        reason: `Duplicate webhook event ${eventId}`,
        metadata: { orderId, eventType },
      });
      return {
        handled: false,
        duplicate: true,
        order: this.cloneOrder(order),
        ledgerTransactionId: order.ledgerTransactionId,
      };
    }

    const eventCurrency = String(event.currency || '').toUpperCase() as CurrencyCode;
    const eventAmount = Math.floor(Number(event.amount_minor));

    if (eventType === 'payment_succeeded') {
      if (eventCurrency !== order.currency) {
        await this.ledger.recordAudit({
          action: 'diamond.purchase.currency_mismatch',
          actorUid: 'webhook',
          actorRole: 'webhook',
          targetUid: order.uid,
          outcome: 'denied',
          reason: `Webhook currency ${eventCurrency} != order currency ${order.currency}`,
          metadata: { orderId, eventId },
        });
        throw createFinancialError(
          400,
          `Payment currency mismatch (${eventCurrency} != ${order.currency}).`,
          'currency_mismatch'
        );
      }
      if (!Number.isFinite(eventAmount) || eventAmount !== order.expectedAmountMinor) {
        await this.ledger.recordAudit({
          action: 'diamond.purchase.amount_mismatch',
          actorUid: 'webhook',
          actorRole: 'webhook',
          targetUid: order.uid,
          outcome: 'denied',
          reason: `Webhook amount ${eventAmount} != expected ${order.expectedAmountMinor}`,
          metadata: { orderId, eventId },
        });
        throw createFinancialError(
          400,
          `Payment amount mismatch (${eventAmount} != ${order.expectedAmountMinor}).`,
          'amount_mismatch'
        );
      }

      // Guard against already refunded/reversed orders receiving a delayed payment_succeeded
      if (order.status === 'refunded' || order.status === 'reversed' || order.status === 'refund_deficit_review_required') {
        this.processedEventIds.add(eventId);
        return {
          handled: false,
          duplicate: true,
          order: this.cloneOrder(order),
          ledgerTransactionId: order.ledgerTransactionId,
        };
      }

      // Idempotent Purchased Diamond crediting via authoritative ledger adapter
      const creditRes = await this.domain.creditPurchasedDiamonds({
        uid: order.uid,
        amount: order.totalDiamonds,
        orderReference: order.id,
        reason: `Verified ${order.provider} purchase: ${order.packageName} (${order.diamonds} + ${order.bonusDiamonds} bonus)`,
      });

      const now = this.getNow();
      order.status = 'paid';
      order.ledgerTransactionId = creditRes.transaction.id;
      if (event.payment_ref) order.externalPaymentRef = String(event.payment_ref);
      order.paidAtMs = order.paidAtMs ?? now;
      order.updatedAtMs = now;
      this.processedEventIds.add(eventId);

      await this.ledger.recordAudit({
        action: creditRes.duplicate
          ? 'diamond.purchase.credit_duplicate_skipped'
          : 'diamond.purchase.credited',
        actorUid: 'webhook',
        actorRole: 'webhook',
        targetUid: order.uid,
        targetTransactionId: creditRes.transaction.id,
        outcome: creditRes.duplicate ? 'duplicate' : 'success',
        metadata: {
          orderId: order.id,
          eventId,
          totalDiamonds: order.totalDiamonds,
          currency: order.currency,
          amountMinor: order.expectedAmountMinor,
        },
      });

      return {
        handled: !creditRes.duplicate,
        duplicate: creditRes.duplicate,
        order: this.cloneOrder(order),
        ledgerTransactionId: creditRes.transaction.id,
      };
    }

    if (eventType === 'payment_failed') {
      if (order.status !== 'paid' && order.status !== 'refunded' && order.status !== 'reversed') {
        order.status = 'failed';
        order.failureReason = String(event.reason || 'Payment declined or failed.');
        order.updatedAtMs = this.getNow();
      }
      this.processedEventIds.add(eventId);
      await this.ledger.recordAudit({
        action: 'diamond.purchase.payment_failed',
        actorUid: 'webhook',
        actorRole: 'webhook',
        targetUid: order.uid,
        outcome: 'denied',
        reason: order.failureReason,
        metadata: { orderId: order.id, eventId },
      });
      return { handled: true, duplicate: false, order: this.cloneOrder(order) };
    }

    // Refund or chargeback handling — compensating ledger reversal (or safe deficit review hold)
    if (!order.ledgerTransactionId) {
      this.processedEventIds.add(eventId);
      order.status = eventType === 'payment_chargeback' ? 'reversed' : 'refunded';
      order.refundedAtMs = this.getNow();
      order.updatedAtMs = order.refundedAtMs;
      return { handled: true, duplicate: false, order: this.cloneOrder(order) };
    }

    if (order.refundTransactionId || order.status === 'refund_deficit_review_required') {
      this.processedEventIds.add(eventId);
      return {
        handled: false,
        duplicate: true,
        order: this.cloneOrder(order),
        ledgerTransactionId: order.refundTransactionId,
      };
    }

    const userPurchasedAccountId = this.domain.userAccountId(order.uid, 'purchased');
    const bal = await this.ledger.getBalance(userPurchasedAccountId);

    if (bal.available < order.totalDiamonds) {
      // Do NOT invent negative balances; place order in hold_and_review deficit state
      const deficit = order.totalDiamonds - Math.max(0, bal.available);
      order.status = 'refund_deficit_review_required';
      order.refundDeficitDiamonds = deficit;
      order.refundedAtMs = this.getNow();
      order.updatedAtMs = order.refundedAtMs;
      this.processedEventIds.add(eventId);

      await this.ledger.recordAudit({
        action: 'diamond.purchase.refund_deficit_hold',
        actorUid: 'webhook',
        actorRole: 'webhook',
        targetUid: order.uid,
        targetTransactionId: order.ledgerTransactionId,
        outcome: 'denied',
        reason: `Insufficient Purchased Diamond balance for full ${eventType}; deficit=${deficit}. Hold & Review applied.`,
        metadata: { orderId: order.id, eventId, deficitDiamonds: deficit },
      });
      return { handled: true, duplicate: false, order: this.cloneOrder(order) };
    }

    const revRes = await this.ledger.reverseTransaction({
      transactionId: order.ledgerTransactionId,
      reference: `refund_order:${order.id}:${eventId}`,
      actorUid: 'webhook',
      actorRole: 'webhook',
      reason: String(event.reason || (eventType === 'payment_chargeback' ? 'Verified chargeback reversal' : 'Verified refund reversal')),
      description: `${eventType === 'payment_chargeback' ? 'Chargeback' : 'Refund'} for ${order.packageName} (${order.id})`,
      metadata: {
        orderId: order.id,
        eventId,
        eventType,
        totalDiamonds: order.totalDiamonds,
      },
    });

    const now = this.getNow();
    order.status = eventType === 'payment_chargeback' ? 'reversed' : 'refunded';
    order.refundTransactionId = revRes.transaction.id;
    order.refundedAtMs = now;
    order.updatedAtMs = now;
    this.processedEventIds.add(eventId);

    await this.ledger.recordAudit({
      action:
        eventType === 'payment_chargeback'
          ? 'diamond.purchase.chargeback_reversed'
          : 'diamond.purchase.refund_reversed',
      actorUid: 'webhook',
      actorRole: 'webhook',
      targetUid: order.uid,
      targetTransactionId: revRes.transaction.id,
      outcome: 'success',
      metadata: {
        orderId: order.id,
        eventId,
        originalTxId: order.ledgerTransactionId,
        totalDiamonds: order.totalDiamonds,
      },
    });

    return {
      handled: true,
      duplicate: false,
      order: this.cloneOrder(order),
      ledgerTransactionId: revRes.transaction.id,
    };
  }

  async listOrdersForUser(params: {
    callerUid: string;
    targetUid: string;
    isAdmin?: boolean;
  }): Promise<PreviewDiamondOrder[]> {
    if (params.callerUid !== params.targetUid && !params.isAdmin) {
      await this.ledger.recordAudit({
        action: 'diamond.orders.read_denied',
        actorUid: params.callerUid,
        actorRole: 'user',
        targetUid: params.targetUid,
        outcome: 'denied',
        reason: 'Cross-user order history read blocked.',
      });
      throw createFinancialError(403, 'Forbidden: cannot read another user orders.', 'cross_user_access_denied');
    }
    return Array.from(this.orders.values())
      .filter(o => o.uid === params.targetUid)
      .sort((a, b) => b.createdAtMs - a.createdAtMs)
      .map(o => this.cloneOrder(o));
  }

  async getOrderForUser(params: {
    callerUid: string;
    orderId: string;
    isAdmin?: boolean;
  }): Promise<PreviewDiamondOrder> {
    const order = this.orders.get(params.orderId);
    if (!order) {
      throw createFinancialError(404, 'Preview Diamond order not found.', 'order_not_found');
    }
    if (order.uid !== params.callerUid && !params.isAdmin) {
      await this.ledger.recordAudit({
        action: 'diamond.order.read_denied',
        actorUid: params.callerUid,
        actorRole: 'user',
        targetUid: order.uid,
        outcome: 'denied',
        reason: `Cross-user order read blocked for ${params.orderId}`,
      });
      throw createFinancialError(403, 'Forbidden: cannot view another user order.', 'cross_user_access_denied');
    }
    return this.cloneOrder(order);
  }

  async getTransactionHistoryForUser(params: {
    callerUid: string;
    targetUid: string;
    isAdmin?: boolean;
    limit?: number;
  }): Promise<{
    namespace: string;
    ledgerMode: 'blnk_http' | 'isolated_preview_memory';
    orders: PreviewDiamondOrder[];
    purchasedTransactions: LedgerTransaction[];
    rewardTransactions: LedgerTransaction[];
  }> {
    if (params.callerUid !== params.targetUid && !params.isAdmin) {
      throw createFinancialError(403, 'Forbidden: cannot read another user history.', 'cross_user_access_denied');
    }
    const limit = Math.min(Math.max(1, Math.floor(params.limit ?? 50)), 100);
    await this.domain.ensureUserAccounts(params.targetUid);
    const [orders, purchasedTransactions, rewardTransactions] = await Promise.all([
      this.listOrdersForUser(params),
      this.ledger.listTransactionsForAccount(this.domain.userAccountId(params.targetUid, 'purchased'), limit),
      this.ledger.listTransactionsForAccount(this.domain.userAccountId(params.targetUid, 'reward'), limit),
    ]);
    return {
      namespace: this.ledger.namespace,
      ledgerMode: this.ledger.mode,
      orders: orders.slice(0, limit),
      purchasedTransactions,
      rewardTransactions,
    };
  }
}
