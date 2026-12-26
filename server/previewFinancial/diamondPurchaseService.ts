import crypto from 'crypto';
import type { EconomyConfigDocument } from '../../src/types/economy';
import type { AuditTrail } from './auditLog';
import type {
  DiamondOrderRecord,
  DiamondOrderStore,
  DiamondPurchaseProvider,
  RefundNotice,
} from './diamondOrderStore';
import type { FinancialDomainService } from './domainService';
import { FinancialError } from './errors';
import { isValidId } from './giftSpendingService';
import { createKeyedLock, type WithLock } from './keyedLock';

const MAX_WEBHOOK_SKEW_SECONDS = 300;
const ALLOWED_PROVIDERS = new Set<DiamondPurchaseProvider>([
  'stripe',
  'payfast',
  'jazzcash',
  'easypaisa',
  'mock_preview',
]);

export type PurchaseWebhookType =
  | 'payment_succeeded'
  | 'payment_failed'
  | 'payment_refunded'
  | 'payment_chargeback';

const WEBHOOK_TYPES = new Set<PurchaseWebhookType>([
  'payment_succeeded',
  'payment_failed',
  'payment_refunded',
  'payment_chargeback',
]);

export interface CreateDiamondCheckoutInput {
  packageId: unknown;
  provider?: unknown;
  currency?: unknown;
  expectedAmountMinor?: unknown;
  expectedTotalDiamonds?: unknown;
}

export interface DiamondCheckoutResult {
  order: DiamondOrderRecord;
  replayed: boolean;
}

export interface PurchaseWebhookEvent {
  eventId: string;
  type: PurchaseWebhookType;
  orderId: string;
  provider?: string;
  providerPaymentId?: string;
  currency?: string;
  amountMinor?: number;
  refundAmountMinor?: number;
  reason?: string;
}

export interface PurchaseWebhookResult {
  handled: boolean;
  duplicate: boolean;
  order: DiamondOrderRecord;
}

export interface DiamondPurchaseServiceOptions {
  allowPkrAccounting?: boolean;
  withLock?: WithLock;
  getNow?: () => number;
}

function isValidIdempotencyKey(value: unknown): value is string {
  return typeof value === 'string' && /^[\x21-\x7e]{8,200}$/.test(value);
}

function assertNotPaddleProvider(provider: string): void {
  const normalized = provider.toLowerCase();
  if (normalized === 'paddle' || normalized === 'paddle_sandbox') {
    throw new FinancialError(
      403,
      'paddle_virtual_currency_prohibited',
      'Paddle cannot be used to sell virtual Diamonds. Approved SaaS subscriptions only.'
    );
  }
}

/**
 * Verifies an HMAC-SHA256 preview purchase webhook signature (`ts=<unix>;h1=<hex>`)
 * over `${ts}:${rawBody}` using constant-time comparison and a 5-minute replay window.
 */
export function verifyPurchaseWebhook(params: {
  rawBody: string;
  signatureHeader: string | string[] | undefined;
  secret: string | undefined;
  nowMs?: number;
}): PurchaseWebhookEvent {
  const { rawBody, signatureHeader, secret, nowMs = Date.now() } = params;
  if (!secret || !secret.trim()) {
    throw new FinancialError(
      503,
      'purchase_webhook_not_configured',
      'Purchase webhooks are not configured.'
    );
  }
  const header = Array.isArray(signatureHeader) ? signatureHeader[0] : signatureHeader;
  if (!header || typeof header !== 'string') {
    throw new FinancialError(400, 'invalid_signature', 'Missing webhook signature.');
  }
  const parts = new Map<string, string>();
  for (const segment of header.split(';')) {
    const idx = segment.indexOf('=');
    if (idx <= 0) continue;
    parts.set(segment.slice(0, idx).trim(), segment.slice(idx + 1).trim());
  }
  const tsRaw = parts.get('ts');
  const h1 = parts.get('h1');
  if (!tsRaw || !/^\d{1,12}$/.test(tsRaw) || !h1 || !/^[0-9a-f]{64}$/i.test(h1)) {
    throw new FinancialError(400, 'invalid_signature', 'Malformed webhook signature.');
  }
  const ts = Number(tsRaw);
  const nowSec = Math.floor(nowMs / 1000);
  if (!Number.isSafeInteger(ts) || Math.abs(nowSec - ts) > MAX_WEBHOOK_SKEW_SECONDS) {
    throw new FinancialError(400, 'stale_signature', 'Webhook signature timestamp is out of window.');
  }
  const expectedHex = crypto
    .createHmac('sha256', secret.trim())
    .update(`${tsRaw}:${rawBody}`)
    .digest('hex');
  const providedBuf = Buffer.from(h1.toLowerCase(), 'hex');
  const expectedBuf = Buffer.from(expectedHex, 'hex');
  if (providedBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(providedBuf, expectedBuf)) {
    throw new FinancialError(400, 'invalid_signature', 'Webhook signature verification failed.');
  }

  let parsed: any;
  try {
    parsed = JSON.parse(rawBody);
  } catch {
    throw new FinancialError(400, 'invalid_payload', 'Webhook body must be valid JSON.');
  }
  if (!parsed || typeof parsed !== 'object') {
    throw new FinancialError(400, 'invalid_payload', 'Webhook payload must be an object.');
  }
  const eventId = typeof parsed.eventId === 'string' ? parsed.eventId.trim() : '';
  const type = typeof parsed.type === 'string' ? parsed.type.trim() : '';
  const orderId = typeof parsed.orderId === 'string' ? parsed.orderId.trim() : '';
  if (!/^[\x21-\x7e]{3,200}$/.test(eventId)) {
    throw new FinancialError(400, 'invalid_payload', 'Webhook eventId is required.');
  }
  if (!WEBHOOK_TYPES.has(type as PurchaseWebhookType)) {
    throw new FinancialError(400, 'invalid_payload', 'Unsupported webhook event type.');
  }
  if (!isValidId(orderId)) {
    throw new FinancialError(400, 'invalid_payload', 'Webhook orderId is required.');
  }
  const provider = typeof parsed.provider === 'string' ? parsed.provider.trim() : undefined;
  const providerPaymentId =
    typeof parsed.providerPaymentId === 'string' && parsed.providerPaymentId.length <= 200
      ? parsed.providerPaymentId.trim()
      : undefined;
  const currency = typeof parsed.currency === 'string' ? parsed.currency.trim().toUpperCase() : undefined;
  const reason =
    typeof parsed.reason === 'string' ? parsed.reason.trim().slice(0, 200) : undefined;

  return {
    eventId,
    type: type as PurchaseWebhookType,
    orderId,
    provider,
    providerPaymentId,
    currency,
    amountMinor: parsed.amountMinor,
    refundAmountMinor: parsed.refundAmountMinor,
    reason,
  };
}

/**
 * Preview-only Diamond purchase order service integrated with FinancialDomainService.
 * Uses the exact approved economy package catalog, NTPD asset, write-ahead AuditTrail,
 * Paddle virtual currency block, PKR accounting gate, and FIFO unspent-deposit refunds.
 */
export class DiamondPurchaseService {
  private readonly allowPkrAccounting: boolean;
  private readonly withLock: WithLock;
  private readonly getNow: () => number;

  constructor(
    private readonly store: DiamondOrderStore,
    private readonly domain: FinancialDomainService,
    private readonly audit: AuditTrail,
    private readonly getEconomyConfig: () => Promise<EconomyConfigDocument>,
    options: DiamondPurchaseServiceOptions = {}
  ) {
    this.allowPkrAccounting = Boolean(options.allowPkrAccounting);
    this.withLock = options.withLock ?? createKeyedLock();
    this.getNow = options.getNow ?? Date.now;
  }

  createCheckout(
    uid: string,
    input: CreateDiamondCheckoutInput,
    idempotencyKey: string
  ): Promise<DiamondCheckoutResult> {
    const requestedPkg = isValidId(input.packageId) ? input.packageId : undefined;
    return this.audit.run(
      {
        actorUid: uid,
        actorRole: 'user',
        action: 'purchase_checkout',
        reason: requestedPkg ? `Checkout Diamond package ${requestedPkg}` : 'Checkout Diamond package',
        targetUid: uid,
        kind: 'purchased_diamonds',
      },
      () => this.createCheckoutOnce(uid, input, idempotencyKey),
      result => ({
        amount: result.order.totalDiamonds,
        currency: 'NTPD',
        reference: result.order.id,
        ...(result.replayed ? { code: 'replayed' } : {}),
      })
    );
  }

  private async createCheckoutOnce(
    uid: string,
    input: CreateDiamondCheckoutInput,
    idempotencyKey: string
  ): Promise<DiamondCheckoutResult> {
    if (!isValidId(uid)) {
      throw new FinancialError(400, 'invalid_id', 'The user ID is not valid.');
    }
    if (!isValidIdempotencyKey(idempotencyKey)) {
      throw new FinancialError(
        400,
        'idempotency_key_required',
        'Send an Idempotency-Key header of 8 to 200 characters.'
      );
    }
    if (!isValidId(input.packageId)) {
      throw new FinancialError(400, 'invalid_package', 'Select a valid Diamond package.');
    }
    const rawProvider = typeof input.provider === 'string' ? input.provider.trim().toLowerCase() : 'stripe';
    assertNotPaddleProvider(rawProvider);
    if (!ALLOWED_PROVIDERS.has(rawProvider as DiamondPurchaseProvider)) {
      throw new FinancialError(400, 'unsupported_provider', 'Unsupported payment provider.');
    }
    const provider = rawProvider as DiamondPurchaseProvider;

    const rawCurrency = typeof input.currency === 'string' ? input.currency.trim().toUpperCase() : 'USD';
    if (rawCurrency === 'PKR' && !this.allowPkrAccounting) {
      throw new FinancialError(
        400,
        'pkr_accounting_not_approved',
        'PKR accounting is disabled until currency conversion policy is approved.'
      );
    }
    if (rawCurrency !== 'USD' && rawCurrency !== 'PKR') {
      throw new FinancialError(400, 'unsupported_currency', 'Only USD and approved PKR orders are supported.');
    }
    const currency = rawCurrency;

    const config = await this.getEconomyConfig();
    if (!config.features.purchasesEnabled) {
      throw new FinancialError(403, 'purchases_disabled', 'Diamond purchases are currently disabled.');
    }
    const pkg = config.packages.find(item => item.id === input.packageId && item.active !== false);
    if (!pkg) {
      throw new FinancialError(404, 'package_not_found', 'Diamond package not found.');
    }
    const diamonds = Math.floor(pkg.diamonds);
    const bonusDiamonds = Math.max(0, Math.floor(pkg.bonusDiamonds || 0));
    const totalDiamonds = diamonds + bonusDiamonds;
    const amountMinor = currency === 'USD' ? Math.floor(pkg.priceUsdCents) : Math.round(pkg.pricePkr * 100);

    if (input.expectedAmountMinor !== undefined && input.expectedAmountMinor !== amountMinor) {
      throw new FinancialError(400, 'amount_mismatch', 'Submitted price does not match the selected package.');
    }
    if (input.expectedTotalDiamonds !== undefined && input.expectedTotalDiamonds !== totalDiamonds) {
      throw new FinancialError(
        400,
        'quantity_mismatch',
        'Submitted Diamond quantity does not match the selected package.'
      );
    }

    const compositeKey = `${uid}:${idempotencyKey}`;
    const nowIso = new Date(this.getNow()).toISOString();
    return this.store.update(state => {
      const existingId = state.orderByIdemKey[compositeKey];
      if (existingId && state.orders[existingId]) {
        const existing = state.orders[existingId];
        if (
          existing.packageId !== pkg.id ||
          existing.currency !== currency ||
          existing.provider !== provider
        ) {
          throw new FinancialError(
            409,
            'idempotency_conflict',
            'This Idempotency-Key was already used for a different order.'
          );
        }
        return { order: existing, replayed: true };
      }

      const id = `dord_${crypto.randomUUID().replace(/-/g, '').slice(0, 20)}`;
      const order: DiamondOrderRecord = {
        id,
        uid,
        packageId: pkg.id,
        packageName: pkg.name,
        provider,
        currency,
        amountMinor,
        diamonds,
        bonusDiamonds,
        totalDiamonds,
        status: 'pending_payment',
        idempotencyKey,
        createdAt: nowIso,
        updatedAt: nowIso,
      };
      state.orders[id] = order;
      state.orderByIdemKey[compositeKey] = id;
      return { order, replayed: false };
    });
  }

  async listOrdersForUser(uid: string): Promise<DiamondOrderRecord[]> {
    const state = await this.store.read();
    return Object.values(state.orders)
      .filter(order => order.uid === uid)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  async getOrderForUser(uid: string, orderId: string, isAdmin = false): Promise<DiamondOrderRecord> {
    if (!isValidId(orderId)) {
      throw new FinancialError(400, 'invalid_id', 'orderId is not valid.');
    }
    const state = await this.store.read();
    const order = state.orders[orderId];
    if (!order || (!isAdmin && order.uid !== uid)) {
      throw new FinancialError(404, 'order_not_found', 'Order not found.');
    }
    return order;
  }

  handleWebhook(event: PurchaseWebhookEvent): Promise<PurchaseWebhookResult> {
    return this.withLock(`preview_diamond_order:${event.orderId}`, () =>
      this.audit.run(
        {
          actorUid: 'purchase_webhook',
          actorRole: 'system',
          action: `purchase_webhook_${event.type}`,
          reason: event.reason || `Purchase webhook ${event.type} for ${event.orderId}`,
          reference: event.eventId,
          kind: 'purchased_diamonds',
        },
        () => this.processWebhook(event),
        result => ({
          targetUid: result.order.uid,
          amount: result.order.totalDiamonds,
          currency: 'NTPD',
          transactionId: result.order.refundTransactionId || result.order.ledgerTransactionId,
          reference: result.order.refundReference || result.order.ledgerReference,
          ...(result.duplicate ? { code: 'replayed' } : result.order.reviewReason ? { code: result.order.reviewReason } : {}),
        })
      )
    );
  }

  private async processWebhook(event: PurchaseWebhookEvent): Promise<PurchaseWebhookResult> {
    if (event.provider) assertNotPaddleProvider(event.provider);

    const snapshot = await this.store.read();
    const order = snapshot.orders[event.orderId];
    if (!order) {
      throw new FinancialError(404, 'order_not_found', 'Order not found.');
    }
    if (snapshot.processedEventIds.includes(event.eventId)) {
      return { handled: true, duplicate: true, order };
    }

    const nowIso = new Date(this.getNow()).toISOString();

    if (event.type === 'payment_failed') {
      const updated = await this.store.update(state => {
        const current = state.orders[event.orderId];
        if (!current) throw new FinancialError(404, 'order_not_found', 'Order not found.');
        if (current.status === 'pending_payment') {
          current.status = 'failed';
          current.providerPaymentId = event.providerPaymentId || current.providerPaymentId;
          current.lastEventId = event.eventId;
          current.updatedAt = nowIso;
        }
        if (!state.processedEventIds.includes(event.eventId)) {
          state.processedEventIds.push(event.eventId);
        }
        return { ...current };
      });
      return { handled: true, duplicate: false, order: updated };
    }

    this.validateEventCurrency(event.currency, order.currency);

    if (event.type === 'payment_succeeded') {
      if (
        typeof event.amountMinor !== 'number' ||
        !Number.isSafeInteger(event.amountMinor) ||
        event.amountMinor !== order.amountMinor
      ) {
        throw new FinancialError(400, 'amount_mismatch', 'Payment amount does not match the order total.');
      }
      if (order.status !== 'pending_payment' && order.status !== 'failed') {
        const saved = await this.markEventProcessed(event.orderId, event.eventId);
        return { handled: true, duplicate: true, order: saved };
      }

      const { transaction } = await this.domain.creditPurchasedDiamondOrder(order.uid, order.totalDiamonds, {
        actorUid: 'purchase_webhook',
        actorRole: 'system',
        idempotencyKey: order.id,
        reason: `Verified Diamond purchase order ${order.id}`,
      });

      const updated = await this.store.update(state => {
        const current = state.orders[event.orderId];
        if (!current) throw new FinancialError(404, 'order_not_found', 'Order not found.');
        current.status = 'paid';
        current.providerPaymentId = event.providerPaymentId || current.providerPaymentId;
        current.ledgerTransactionId = transaction.id;
        current.ledgerReference = transaction.reference;
        current.lastEventId = event.eventId;
        current.paidAt = current.paidAt || nowIso;
        current.updatedAt = nowIso;
        if (!state.processedEventIds.includes(event.eventId)) {
          state.processedEventIds.push(event.eventId);
        }
        return { ...current };
      });
      return { handled: true, duplicate: false, order: updated };
    }

    // payment_refunded | payment_chargeback
    if (order.status === 'refunded' || order.status === 'chargeback') {
      const saved = await this.markEventProcessed(event.orderId, event.eventId);
      return { handled: true, duplicate: true, order: saved };
    }

    this.validateEventCurrency(event.currency, order.currency);

    const refundAmount = event.refundAmountMinor ?? event.amountMinor;
    if (typeof refundAmount !== 'number' || !Number.isSafeInteger(refundAmount) || refundAmount <= 0) {
      throw new FinancialError(400, 'invalid_amount', 'Refund amount must be a positive whole integer.');
    }
    if (refundAmount > order.amountMinor) {
      throw new FinancialError(400, 'refund_exceeds_order', 'Refund amount exceeds the order total.');
    }

    const notice: RefundNotice = {
      eventId: event.eventId,
      type: event.type,
      amountMinor: refundAmount,
      reason: event.reason,
      at: nowIso,
    };

    // When an order is already in review, every new valid refund or chargeback notice
    // is added to refundNotices, keeps the order in review, makes no ledger change and returns 200.
    if (order.status === 'refund_requires_review') {
      if (
        order.refundNotices?.some(n => n.eventId === event.eventId) ||
        snapshot.processedEventIds.includes(event.eventId)
      ) {
        return { handled: true, duplicate: true, order };
      }
      const held = await this.store.update(state => {
        const current = state.orders[event.orderId];
        if (!current) throw new FinancialError(404, 'order_not_found', 'Order not found.');
        if (current.refundNotices?.some(n => n.eventId === event.eventId)) {
          return { ...current };
        }
        current.refundNotices = current.refundNotices ? [...current.refundNotices, notice] : [notice];
        current.lastEventId = event.eventId;
        current.updatedAt = nowIso;
        if (!state.processedEventIds.includes(event.eventId)) {
          state.processedEventIds.push(event.eventId);
        }
        return { ...current };
      });
      return { handled: true, duplicate: false, order: held };
    }

    if (!order.ledgerTransactionId || order.status !== 'paid') {
      throw new FinancialError(409, 'order_not_paid', 'Only paid orders can be refunded.');
    }

    // Partial refunds are held for manual review to preserve full-reversal ledger parity.
    if (refundAmount < order.amountMinor) {
      const held = await this.store.update(state => {
        const current = state.orders[event.orderId];
        if (!current) throw new FinancialError(404, 'order_not_found', 'Order not found.');
        current.status = 'refund_requires_review';
        current.reviewReason = 'partial_refund_requires_review';
        current.refundNotices = current.refundNotices ? [...current.refundNotices, notice] : [notice];
        current.lastEventId = event.eventId;
        current.updatedAt = nowIso;
        if (!state.processedEventIds.includes(event.eventId)) {
          state.processedEventIds.push(event.eventId);
        }
        return { ...current };
      });
      return { handled: true, duplicate: false, order: held };
    }

    const reason =
      event.reason ||
      (event.type === 'payment_chargeback'
        ? `Chargeback for Diamond order ${order.id}`
        : `Refund for Diamond order ${order.id}`);

    try {
      const { transaction } = await this.domain.refundPurchasedDiamondOrder(order.ledgerTransactionId, {
        actorUid: 'purchase_webhook',
        actorRole: 'system',
        idempotencyKey: order.id,
        reason,
      });

      const updated = await this.store.update(state => {
        const current = state.orders[event.orderId];
        if (!current) throw new FinancialError(404, 'order_not_found', 'Order not found.');
        current.status = event.type === 'payment_chargeback' ? 'chargeback' : 'refunded';
        current.refundTransactionId = transaction.id;
        current.refundReference = transaction.reference;
        current.refundedAmountMinor = order.amountMinor;
        current.refundNotices = current.refundNotices ? [...current.refundNotices, notice] : [notice];
        current.reviewReason = undefined;
        current.lastEventId = event.eventId;
        current.refundedAt = nowIso;
        current.updatedAt = nowIso;
        if (!state.processedEventIds.includes(event.eventId)) {
          state.processedEventIds.push(event.eventId);
        }
        return { ...current };
      });
      return { handled: true, duplicate: false, order: updated };
    } catch (err) {
      if (err instanceof FinancialError && err.code === 'refund_requires_review') {
        const held = await this.store.update(state => {
          const current = state.orders[event.orderId];
          if (!current) throw new FinancialError(404, 'order_not_found', 'Order not found.');
          current.status = 'refund_requires_review';
          current.reviewReason = 'diamonds_already_spent';
          current.refundNotices = current.refundNotices ? [...current.refundNotices, notice] : [notice];
          current.lastEventId = event.eventId;
          current.updatedAt = nowIso;
          if (!state.processedEventIds.includes(event.eventId)) {
            state.processedEventIds.push(event.eventId);
          }
          return { ...current };
        });
        return { handled: true, duplicate: false, order: held };
      }
      throw err;
    }
  }

  private validateEventCurrency(eventCurrency: string | undefined, orderCurrency: 'USD' | 'PKR'): void {
    if (!eventCurrency) {
      throw new FinancialError(400, 'currency_mismatch', 'Webhook currency is required.');
    }
    if (eventCurrency === 'PKR' && !this.allowPkrAccounting) {
      throw new FinancialError(
        400,
        'pkr_accounting_not_approved',
        'PKR accounting is disabled until currency conversion policy is approved.'
      );
    }
    if (eventCurrency !== orderCurrency) {
      throw new FinancialError(400, 'currency_mismatch', 'Webhook currency does not match the order currency.');
    }
  }

  private markEventProcessed(orderId: string, eventId: string): Promise<DiamondOrderRecord> {
    return this.store.update(state => {
      const current = state.orders[orderId];
      if (!current) throw new FinancialError(404, 'order_not_found', 'Order not found.');
      if (!state.processedEventIds.includes(eventId)) {
        state.processedEventIds.push(eventId);
      }
      return { ...current };
    });
  }
}
