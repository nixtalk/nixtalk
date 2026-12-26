import crypto from 'crypto';
import type { FinancialLedgerAdapter } from './ledgerAdapter';
import {
  createFinancialError,
  type PaddlePaymentLedgerRecord,
  type PaddleSubscriptionEntitlement,
  type PaddleSubscriptionStatus,
} from './types';

export const PADDLE_SANDBOX_API_BASE = 'https://sandbox-api.paddle.com';
const DEFAULT_TOLERANCE_SECONDS = 300;

/**
 * Guard ensuring live Paddle credentials or endpoints can NEVER be used
 * in Preview/Testing mode.
 */
export function assertPaddleSandboxConfig(params: {
  apiKey?: string;
  apiBaseUrl?: string;
  environment?: string;
}): void {
  const env = String(params.environment || 'sandbox').toLowerCase();
  if (env !== 'sandbox') {
    throw createFinancialError(
      403,
      `Live Paddle environment ("${env}") is blocked. Sandbox only.`,
      'paddle_live_blocked'
    );
  }
  const base = String(params.apiBaseUrl || PADDLE_SANDBOX_API_BASE).trim().replace(/\/+$/, '');
  if (base !== PADDLE_SANDBOX_API_BASE) {
    throw createFinancialError(
      403,
      `Only Paddle Sandbox API (${PADDLE_SANDBOX_API_BASE}) is allowed in Preview mode.`,
      'paddle_live_url_blocked'
    );
  }
  if (params.apiKey && params.apiKey.startsWith('pdl_live_')) {
    throw createFinancialError(
      403,
      'Live Paddle API key detected. Refusing to execute in Sandbox mode.',
      'paddle_live_key_blocked'
    );
  }
}

/**
 * Verifies official Paddle Billing v2 `Paddle-Signature` header (`ts=<unix>;h1=<hex>`).
 * Signed payload = `${ts}:${rawBody}` using HMAC-SHA256 and timing-safe comparison.
 */
export function verifyPaddleWebhookSignature(params: {
  rawBody: string;
  signatureHeader: string | undefined;
  secretKey: string | undefined;
  nowMs?: number;
  toleranceSeconds?: number;
}): { ok: true; timestampSec: number } | { ok: false; statusCode: number; error: string; code: string } {
  const { rawBody, signatureHeader, secretKey } = params;
  const nowSec = Math.floor((params.nowMs ?? Date.now()) / 1000);
  const tolerance = params.toleranceSeconds ?? DEFAULT_TOLERANCE_SECONDS;

  if (!secretKey || !secretKey.trim()) {
    return { ok: false, statusCode: 503, error: 'Paddle webhook secret is not configured.', code: 'provider_not_configured' };
  }
  if (!signatureHeader || typeof signatureHeader !== 'string') {
    return { ok: false, statusCode: 401, error: 'Missing Paddle-Signature header.', code: 'missing_signature' };
  }

  const parts = signatureHeader.split(';').map(p => p.trim()).filter(Boolean);
  let tsRaw = '';
  const h1List: string[] = [];
  for (const part of parts) {
    const eqIdx = part.indexOf('=');
    if (eqIdx <= 0) continue;
    const k = part.slice(0, eqIdx).trim();
    const v = part.slice(eqIdx + 1).trim();
    if (k === 'ts') tsRaw = v;
    if (k === 'h1' && v) h1List.push(v.toLowerCase());
  }

  const tsSec = Number(tsRaw);
  if (!/^\d+$/.test(tsRaw) || !Number.isFinite(tsSec) || h1List.length === 0) {
    return { ok: false, statusCode: 401, error: 'Malformed Paddle-Signature header.', code: 'malformed_signature' };
  }

  if (Math.abs(nowSec - tsSec) > tolerance) {
    return { ok: false, statusCode: 401, error: 'Paddle webhook timestamp expired (replay protection).', code: 'signature_expired' };
  }

  const signedPayload = `${tsRaw}:${rawBody}`;
  const expectedHex = crypto.createHmac('sha256', secretKey.trim()).update(signedPayload).digest('hex').toLowerCase();
  const expectedBuf = Buffer.from(expectedHex, 'utf8');

  const matched = h1List.some(candidate => {
    if (candidate.length !== expectedHex.length) return false;
    return crypto.timingSafeEqual(expectedBuf, Buffer.from(candidate, 'utf8'));
  });

  if (!matched) {
    return { ok: false, statusCode: 401, error: 'Invalid Paddle webhook signature.', code: 'invalid_signature' };
  }
  return { ok: true, timestampSec: tsSec };
}

export async function createPaddleSandboxCheckout(params: {
  apiKey: string;
  priceId: string;
  uid: string;
  planCode: string;
  customerEmail?: string;
  environment?: string;
  apiBaseUrl?: string;
  fetchImpl?: typeof fetch;
}): Promise<{ transactionId: string; checkoutUrl: string | null }> {
  assertPaddleSandboxConfig({
    apiKey: params.apiKey,
    apiBaseUrl: params.apiBaseUrl,
    environment: params.environment,
  });
  if (!params.apiKey || !params.apiKey.trim()) {
    throw createFinancialError(503, 'PADDLE_API_KEY is not configured.', 'provider_not_configured');
  }
  if (!/^pri_[a-zA-Z0-9_]{6,64}$/.test(params.priceId)) {
    throw createFinancialError(400, 'Invalid Paddle priceId format.', 'invalid_price_id');
  }

  const fetchImpl = params.fetchImpl || fetch;
  const res = await fetchImpl(`${PADDLE_SANDBOX_API_BASE}/transactions`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${params.apiKey.trim()}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      items: [{ price_id: params.priceId, quantity: 1 }],
      custom_data: {
        uid: params.uid,
        plan_code: params.planCode,
        billing_domain: 'saas_subscription', // NEVER mixed with virtual Diamonds
      },
      ...(params.customerEmail ? { customer_email: params.customerEmail } : {}),
    }),
  });
  const json: any = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw createFinancialError(
      res.status >= 400 && res.status < 500 ? 400 : 502,
      String(json?.error?.detail || json?.error?.message || `Paddle Sandbox error (${res.status})`),
      'paddle_sandbox_error'
    );
  }
  return {
    transactionId: String(json?.data?.id || ''),
    checkoutUrl: typeof json?.data?.checkout?.url === 'string' ? json.data.checkout.url : null,
  };
}

/**
 * Isolated Paddle Billing v2 Sandbox Lifecycle Processor
 *
 * Strictly separates Paddle SaaS subscription entitlements from internal virtual Diamonds.
 * Never grants Premium from a frontend redirect — only verified backend webhook events.
 */
export class PaddleSandboxProcessor {
  private readonly processedEventIds = new Set<string>();
  private readonly entitlementsBySub = new Map<string, PaddleSubscriptionEntitlement>();
  private readonly paymentRecords: PaddlePaymentLedgerRecord[] = [];
  private readonly subscriptionEventTimes = new Map<string, number>();

  constructor(private readonly ledger: FinancialLedgerAdapter) {}

  private async ensurePaddleSystemAccounts() {
    await this.ledger.ensureAccount({
      id: 'sys_paddle_clearing_USD_CENT',
      ownerUid: null,
      domain: 'paddle_settlement',
      asset: 'USD_CENT',
      allowOverdraft: true,
    });
    await this.ledger.ensureAccount({
      id: 'sys_platform_revenue_USD_CENT',
      ownerUid: null,
      domain: 'platform_revenue',
      asset: 'USD_CENT',
      allowOverdraft: true,
    });
    await this.ledger.ensureAccount({
      id: 'sys_refund_reserve_USD_CENT',
      ownerUid: null,
      domain: 'refund_reserve',
      asset: 'USD_CENT',
      allowOverdraft: true,
    });
  }

  getEntitlementForSubscription(subscriptionId: string): PaddleSubscriptionEntitlement | null {
    const e = this.entitlementsBySub.get(subscriptionId);
    return e ? { ...e } : null;
  }

  listEntitlementsForUser(uid: string): PaddleSubscriptionEntitlement[] {
    return Array.from(this.entitlementsBySub.values())
      .filter(e => e.uid === uid)
      .map(e => ({ ...e }));
  }

  listPaymentRecords(): PaddlePaymentLedgerRecord[] {
    return this.paymentRecords.map(r => ({ ...r }));
  }

  async processVerifiedWebhookEvent(event: Record<string, any>): Promise<{
    handled: boolean;
    duplicate: boolean;
    outOfOrder?: boolean;
    eventId: string;
    eventType: string;
    ledgerTransactionId?: string;
    entitlement?: PaddleSubscriptionEntitlement | null;
  }> {
    const eventId = String(event.event_id || '').trim();
    const eventType = String(event.event_type || '').trim();
    const occurredAtMs = Date.parse(String(event.occurred_at || '')) || Date.now();
    const data = (event.data || {}) as Record<string, any>;

    if (!eventId || !eventType) {
      throw createFinancialError(400, 'Missing Paddle event_id or event_type.', 'invalid_paddle_event');
    }

    if (this.processedEventIds.has(eventId)) {
      await this.ledger.recordAudit({
        action: 'paddle.webhook.duplicate',
        actorUid: 'paddle_webhook',
        actorRole: 'webhook',
        outcome: 'duplicate',
        reason: `Duplicate Paddle event ${eventId}`,
      });
      return { handled: false, duplicate: true, eventId, eventType };
    }

    await this.ensurePaddleSystemAccounts();

    const customData = (data.custom_data || {}) as Record<string, any>;
    const uid = String(customData.uid || data.customer_id || 'unknown_user');
    const currencyRaw = String(data.currency_code || 'USD').toUpperCase();
    const currency: 'USD' | 'PKR' = currencyRaw === 'PKR' ? 'PKR' : 'USD';

    let ledgerTxId: string | undefined;
    let updatedEntitlement: PaddleSubscriptionEntitlement | null = null;
    let outOfOrder = false;

    const handleSubStatus = (status: PaddleSubscriptionStatus, subId: string) => {
      const prevTime = this.subscriptionEventTimes.get(subId);
      if (prevTime !== undefined && occurredAtMs < prevTime) {
        outOfOrder = true;
        return;
      }
      const prev = this.entitlementsBySub.get(subId);
      const next: PaddleSubscriptionEntitlement = {
        subscriptionId: subId,
        uid: String(customData.uid || prev?.uid || uid),
        customerId: String(data.customer_id || prev?.customerId || ''),
        priceId: String(data.items?.[0]?.price?.id || prev?.priceId || ''),
        planCode: String(customData.plan_code || prev?.planCode || 'pro'),
        status,
        premiumAccessActive: status === 'active' || status === 'trialing',
        currentPeriodEndsAtMs:
          Date.parse(String(data.current_billing_period?.ends_at || '')) || prev?.currentPeriodEndsAtMs,
        lastEventId: eventId,
        lastEventOccurredAtMs: occurredAtMs,
        updatedAtMs: Date.now(),
      };
      this.subscriptionEventTimes.set(subId, occurredAtMs);
      this.entitlementsBySub.set(subId, next);
      updatedEntitlement = next;
    };

    if (eventType === 'transaction.completed') {
      const totalRaw = Number(data.details?.totals?.grand_total ?? data.details?.totals?.total ?? 0);
      const amountMinor = Number.isFinite(totalRaw) ? Math.floor(totalRaw) : 0;
      if (amountMinor > 0 && currency === 'USD') {
        const res = await this.ledger.postTransfer({
          reference: `paddle_tx:${eventId}`,
          sourceAccountId: 'sys_paddle_clearing_USD_CENT',
          destinationAccountId: 'sys_platform_revenue_USD_CENT',
          asset: 'USD_CENT',
          amount: amountMinor,
          description: `Paddle Sandbox subscription payment (${String(data.id || eventId)})`,
          actorUid: 'paddle_webhook',
          actorRole: 'webhook',
          metadata: {
            paddleTransactionId: String(data.id || ''),
            paddleSubscriptionId: String(data.subscription_id || ''),
            uid,
            billingDomain: 'saas_subscription',
          },
        });
        ledgerTxId = res.transaction.id;
      }
      this.paymentRecords.push({
        eventId,
        transactionId: String(data.id || ''),
        subscriptionId: data.subscription_id ? String(data.subscription_id) : undefined,
        uid,
        eventType,
        currency,
        amountMinor,
        ledgerTransactionId: ledgerTxId,
        occurredAtMs,
        processedAtMs: Date.now(),
      });
    } else if (eventType === 'transaction.payment_failed') {
      const subId = data.subscription_id ? String(data.subscription_id) : '';
      if (subId) {
        handleSubStatus('past_due', subId);
      }
      this.paymentRecords.push({
        eventId,
        transactionId: String(data.id || ''),
        subscriptionId: subId || undefined,
        uid,
        eventType,
        currency,
        amountMinor: 0,
        occurredAtMs,
        processedAtMs: Date.now(),
      });
    } else if (eventType === 'subscription.created' || eventType === 'subscription.activated' || eventType === 'subscription.updated') {
      const subId = String(data.id || '');
      const statusRaw = String(data.status || (eventType === 'subscription.activated' ? 'active' : 'inactive'));
      const validStatus: PaddleSubscriptionStatus = (
        ['inactive', 'trialing', 'active', 'past_due', 'paused', 'canceled'].includes(statusRaw)
          ? statusRaw
          : 'inactive'
      ) as PaddleSubscriptionStatus;
      if (subId) handleSubStatus(validStatus, subId);
    } else if (eventType === 'subscription.canceled') {
      const subId = String(data.id || '');
      if (subId) handleSubStatus('canceled', subId);
    } else if (eventType === 'adjustment.created' && String(data.action || '') === 'refund') {
      const refundRaw = Number(data.totals?.total ?? data.totals?.grand_total ?? 0);
      const amountMinor = Number.isFinite(refundRaw) ? Math.floor(Math.abs(refundRaw)) : 0;
      if (amountMinor > 0 && currency === 'USD') {
        const res = await this.ledger.postTransfer({
          reference: `paddle_refund:${eventId}`,
          sourceAccountId: 'sys_platform_revenue_USD_CENT',
          destinationAccountId: 'sys_refund_reserve_USD_CENT',
          asset: 'USD_CENT',
          amount: amountMinor,
          description: `Paddle Sandbox refund adjustment (${String(data.id || eventId)})`,
          actorUid: 'paddle_webhook',
          actorRole: 'webhook',
          metadata: {
            paddleAdjustmentId: String(data.id || ''),
            paddleTransactionId: String(data.transaction_id || ''),
            uid,
          },
        });
        ledgerTxId = res.transaction.id;
      }
      if (data.subscription_id) {
        handleSubStatus('canceled', String(data.subscription_id));
      }
      this.paymentRecords.push({
        eventId,
        transactionId: data.transaction_id ? String(data.transaction_id) : undefined,
        subscriptionId: data.subscription_id ? String(data.subscription_id) : undefined,
        adjustmentId: String(data.id || ''),
        uid,
        eventType: 'adjustment.refund',
        currency,
        amountMinor,
        ledgerTransactionId: ledgerTxId,
        occurredAtMs,
        processedAtMs: Date.now(),
      });
    }

    this.processedEventIds.add(eventId);
    await this.ledger.recordAudit({
      action: outOfOrder ? 'paddle.webhook.out_of_order_ignored' : 'paddle.webhook.processed',
      actorUid: 'paddle_webhook',
      actorRole: 'webhook',
      targetUid: uid !== 'unknown_user' ? uid : undefined,
      targetTransactionId: ledgerTxId,
      outcome: 'success',
      metadata: { eventId, eventType, outOfOrder },
    });

    return {
      handled: !outOfOrder,
      duplicate: false,
      outOfOrder,
      eventId,
      eventType,
      ledgerTransactionId: ledgerTxId,
      entitlement: updatedEntitlement,
    };
  }

  /**
   * Reconciles Paddle recorded gross USD cents & refunds against the internal
   * double-entry `sys_platform_revenue_USD_CENT` and `sys_refund_reserve_USD_CENT` balances.
   */
  async reconcileWithLedger() {
    await this.ensurePaddleSystemAccounts();
    const expectedGrossCents = this.paymentRecords
      .filter(r => r.eventType === 'transaction.completed' && r.currency === 'USD')
      .reduce((acc, r) => acc + r.amountMinor, 0);
    const expectedRefundCents = this.paymentRecords
      .filter(r => r.eventType === 'adjustment.refund' && r.currency === 'USD')
      .reduce((acc, r) => acc + r.amountMinor, 0);
    const expectedNetCents = expectedGrossCents - expectedRefundCents;

    const revBal = await this.ledger.getBalance('sys_platform_revenue_USD_CENT');
    const refundBal = await this.ledger.getBalance('sys_refund_reserve_USD_CENT');
    const invariant = await this.ledger.verifyDoubleEntryInvariant();

    return {
      expectedGrossCents,
      expectedRefundCents,
      expectedNetCents,
      ledgerRevenueNetCents: revBal.posted,
      ledgerRefundReserveCents: refundBal.posted,
      balanced:
        invariant.balanced &&
        revBal.posted === expectedNetCents &&
        refundBal.posted === expectedRefundCents,
      doubleEntryBalanced: invariant.balanced,
    };
  }
}
