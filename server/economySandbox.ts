import crypto from 'crypto';
import type {
  CurrencyCode,
  PaymentAdapterId,
  SandboxOrderRecord,
  SandboxSimulationResult,
  SandboxSimulationScenario,
} from '../src/types/economy';
import { createEconomyError, getEffectiveEconomyConfig, isValidId } from './economyEngine';
import { getPaymentAdapter } from './paymentAdapters';

const SANDBOX_ORDERS_COLLECTION = 'sandboxDiamondOrders';
const SANDBOX_EVENTS_COLLECTION = 'sandboxPaymentWebhookEvents';

export const ALLOWED_SANDBOX_SCENARIOS: ReadonlyArray<SandboxSimulationScenario> = [
  'payment_succeeded',
  'payment_failed',
  'payment_cancelled',
  'payment_pending',
  'duplicate_webhook',
  'invalid_signature',
  'wrong_amount',
  'wrong_currency',
  'full_refund',
  'partial_refund',
  'chargeback',
  'delayed_webhook',
  'retry_recovery',
];

export function isSandboxEnabled(isProduction?: boolean, env: Record<string, string | undefined> = process.env): boolean {
  if (isProduction) {
    return env.ALLOW_ECONOMY_SANDBOX_IN_NONPROD === 'true' && env.NODE_ENV !== 'production';
  }
  return env.DISABLE_ECONOMY_SANDBOX !== 'true';
}

function assertSandboxAllowed(isProduction?: boolean) {
  if (!isSandboxEnabled(isProduction)) {
    throw createEconomyError(
      403,
      'Sandbox payment simulation is disabled in production environments.',
      'sandbox_disabled_in_production'
    );
  }
}

function buildReconciliation(order: SandboxOrderRecord) {
  const expectedGrossDiamonds = order.diamonds + order.bonusDiamonds;
  const netSandboxDiamonds = Math.max(0, order.creditedSandboxDiamonds - order.debitedSandboxDiamonds);
  const balanced =
    order.creditedSandboxDiamonds >= order.debitedSandboxDiamonds &&
    order.refundedAmountCents <= order.amountCents &&
    order.creditedSandboxDiamonds <= expectedGrossDiamonds;
  return {
    expectedGrossDiamonds,
    creditedSandboxDiamonds: order.creditedSandboxDiamonds,
    debitedSandboxDiamonds: order.debitedSandboxDiamonds,
    netSandboxDiamonds,
    amountCents: order.amountCents,
    refundedAmountCents: order.refundedAmountCents,
    balanced,
    productionTouched: false as const,
  };
}

export async function createSandboxOrder(params: {
  db: any;
  uid: string;
  packageId: string;
  provider: PaymentAdapterId;
  currency: CurrencyCode;
  nowMs: number;
  isProduction?: boolean;
}): Promise<SandboxOrderRecord> {
  const { db, uid, packageId, provider, currency, nowMs, isProduction } = params;
  assertSandboxAllowed(isProduction);

  const adapter = getPaymentAdapter(provider);
  if (!adapter) {
    throw createEconomyError(400, `Unsupported payment adapter '${provider}'.`, 'unsupported_provider');
  }
  if (currency !== 'USD' && currency !== 'PKR') {
    throw createEconomyError(400, 'Currency must be USD or PKR.', 'invalid_currency');
  }

  const config = await getEffectiveEconomyConfig(db);
  const pkg = config.packages.find(p => p.id === packageId && p.active);
  if (!pkg) {
    throw createEconomyError(404, 'Selected Diamond package was not found.', 'package_not_found');
  }

  const orderId = `sbx_ord_${crypto.randomBytes(6).toString('hex')}`;
  const amountCents = currency === 'PKR' ? Math.round(pkg.pricePkr * 100) : pkg.priceUsdCents;
  const record: SandboxOrderRecord = {
    id: orderId,
    uid,
    packageId: pkg.id,
    packageName: pkg.name,
    diamonds: pkg.diamonds,
    bonusDiamonds: pkg.bonusDiamonds,
    provider,
    currency,
    amountCents,
    refundedAmountCents: 0,
    creditedSandboxDiamonds: 0,
    debitedSandboxDiamonds: 0,
    status: 'pending',
    isSandbox: true,
    reviewFlagged: false,
    delayedArrival: false,
    retryCount: 0,
    createdAtMs: nowMs,
    updatedAtMs: nowMs,
  };

  await db.doc(`${SANDBOX_ORDERS_COLLECTION}/${orderId}`).set(record);
  return record;
}

export async function listSandboxOrdersForUser(params: {
  db: any;
  uid: string;
  isProduction?: boolean;
}): Promise<SandboxOrderRecord[]> {
  const { db, uid, isProduction } = params;
  assertSandboxAllowed(isProduction);
  const col = db.collection(SANDBOX_ORDERS_COLLECTION);
  const snap =
    typeof col.where === 'function' ? await col.where('uid', '==', uid).get() : await col.get();
  const rows: SandboxOrderRecord[] = (snap.docs || [])
    .map((d: any) => d.data() as SandboxOrderRecord)
    .filter((o: SandboxOrderRecord) => o && o.uid === uid && o.isSandbox === true)
    .sort((a: SandboxOrderRecord, b: SandboxOrderRecord) => (b.createdAtMs || 0) - (a.createdAtMs || 0));
  return rows.slice(0, 30);
}

export async function simulateSandboxWebhook(params: {
  db: any;
  uid: string;
  orderId: string;
  scenario: SandboxSimulationScenario;
  eventId?: string;
  partialRefundAmountCents?: number;
  nowMs: number;
  isProduction?: boolean;
  withLock: <T>(key: string, fn: () => Promise<T>) => Promise<T>;
}): Promise<SandboxSimulationResult> {
  const {
    db,
    uid,
    orderId,
    scenario,
    eventId: rawEventId,
    partialRefundAmountCents,
    nowMs,
    isProduction,
    withLock,
  } = params;
  assertSandboxAllowed(isProduction);

  if (!isValidId(orderId)) {
    throw createEconomyError(400, 'Invalid sandbox orderId.', 'invalid_order_id');
  }
  if (!ALLOWED_SANDBOX_SCENARIOS.includes(scenario)) {
    throw createEconomyError(400, `Unsupported sandbox scenario '${scenario}'.`, 'invalid_scenario');
  }

  return withLock(`sandbox_order:${orderId}`, async () =>
    db.runTransaction(async (tx: any) => {
      const orderRef = db.doc(`${SANDBOX_ORDERS_COLLECTION}/${orderId}`);
      const orderSnap = await tx.get(orderRef);
      if (!orderSnap.exists) {
        throw createEconomyError(404, 'Sandbox order not found.', 'order_not_found');
      }

      const order = { ...(orderSnap.data() as SandboxOrderRecord) };
      if (order.uid !== uid) {
        throw createEconomyError(403, 'Forbidden: Sandbox order belongs to another user.', 'forbidden');
      }

      const totalDiamonds = order.diamonds + order.bonusDiamonds;
      const eventId =
        scenario === 'duplicate_webhook'
          ? order.lastEventId || `sbx_evt_dup_${orderId}`
          : rawEventId && isValidId(rawEventId)
          ? rawEventId
          : `sbx_evt_${crypto.randomBytes(5).toString('hex')}`;

      const eventRef = db.doc(`${SANDBOX_EVENTS_COLLECTION}/${eventId}`);
      const eventSnap = await tx.get(eventRef);

      // Helper to persist audit event without mutating production tables
      const recordEvent = (accepted: boolean, code: string | undefined, message: string) => {
        tx.set(eventRef, {
          id: eventId,
          orderId: order.id,
          uid,
          provider: order.provider,
          scenario,
          accepted,
          code: code || null,
          message,
          isSandbox: true,
          createdAtMs: nowMs,
        });
      };

      // 1. Duplicate webhook check
      if (scenario === 'duplicate_webhook' || eventSnap.exists) {
        const msg = 'Duplicate sandbox webhook ignored safely (idempotent replay protection verified).';
        if (!eventSnap.exists) {
          recordEvent(true, 'duplicate_webhook', msg);
        }
        return {
          isSandbox: true,
          scenario,
          eventId,
          accepted: true,
          duplicate: true,
          statusCode: 200,
          code: 'duplicate_webhook',
          message: msg,
          order,
          reconciliation: buildReconciliation(order),
        };
      }

      // 2. Invalid signature rejection
      if (scenario === 'invalid_signature') {
        const msg = 'Webhook rejected: HMAC signature verification failed. No sandbox Diamonds credited.';
        recordEvent(false, 'invalid_signature', msg);
        return {
          isSandbox: true,
          scenario,
          eventId,
          accepted: false,
          duplicate: false,
          statusCode: 401,
          code: 'invalid_signature',
          message: msg,
          order,
          reconciliation: buildReconciliation(order),
        };
      }

      // 3. Wrong amount rejection
      if (scenario === 'wrong_amount') {
        const msg = `Webhook rejected: reported amount mismatch vs expected ${order.amountCents} minor units.`;
        recordEvent(false, 'amount_mismatch', msg);
        return {
          isSandbox: true,
          scenario,
          eventId,
          accepted: false,
          duplicate: false,
          statusCode: 400,
          code: 'amount_mismatch',
          message: msg,
          order,
          reconciliation: buildReconciliation(order),
        };
      }

      // 4. Wrong currency rejection
      if (scenario === 'wrong_currency') {
        const wrongCur = order.currency === 'USD' ? 'PKR' : 'USD';
        const msg = `Webhook rejected: currency mismatch (${wrongCur} vs expected ${order.currency}).`;
        recordEvent(false, 'currency_mismatch', msg);
        return {
          isSandbox: true,
          scenario,
          eventId,
          accepted: false,
          duplicate: false,
          statusCode: 400,
          code: 'currency_mismatch',
          message: msg,
          order,
          reconciliation: buildReconciliation(order),
        };
      }

      let message = '';
      let accepted = true;
      let statusCode = 200;
      let code: string | undefined;

      if (scenario === 'payment_succeeded' || scenario === 'delayed_webhook' || scenario === 'retry_recovery') {
        if (order.creditedSandboxDiamonds > 0 && order.status === 'paid') {
          message = 'Order already paid in sandbox; skipped duplicate credit.';
          code = 'already_paid';
        } else {
          order.status = 'paid';
          order.creditedSandboxDiamonds = totalDiamonds;
          order.delayedArrival = scenario === 'delayed_webhook';
          if (scenario === 'retry_recovery') {
            order.retryCount = (order.retryCount || 0) + 1;
          }
          order.lastEventId = eventId;
          order.lastScenario = scenario;
          order.updatedAtMs = nowMs;
          message =
            scenario === 'delayed_webhook'
              ? `Delayed sandbox webhook reconciled: +${totalDiamonds} test Diamonds recorded (isolated from production).`
              : scenario === 'retry_recovery'
              ? `Retry recovery succeeded (attempt #${order.retryCount}): +${totalDiamonds} test Diamonds recorded.`
              : `Sandbox payment succeeded: +${totalDiamonds} test Diamonds recorded (isolated from production).`;
        }
      } else if (scenario === 'payment_pending') {
        order.status = 'pending';
        order.lastEventId = eventId;
        order.lastScenario = scenario;
        order.updatedAtMs = nowMs;
        message = 'Sandbox order remains pending awaiting provider confirmation.';
      } else if (scenario === 'payment_failed') {
        if (order.status === 'paid') {
          accepted = false;
          statusCode = 409;
          code = 'already_paid';
          message = 'Cannot mark an already-paid sandbox order as failed.';
        } else {
          order.status = 'failed';
          order.lastEventId = eventId;
          order.lastScenario = scenario;
          order.updatedAtMs = nowMs;
          message = 'Sandbox payment failed. Zero Diamonds credited; eligible for retry recovery.';
        }
      } else if (scenario === 'payment_cancelled') {
        if (order.status === 'paid') {
          accepted = false;
          statusCode = 409;
          code = 'already_paid';
          message = 'Cannot cancel an already-paid sandbox order; use refund or chargeback instead.';
        } else {
          order.status = 'cancelled';
          order.lastEventId = eventId;
          order.lastScenario = scenario;
          order.updatedAtMs = nowMs;
          message = 'Sandbox checkout cancelled by customer. Zero Diamonds credited.';
        }
      } else if (scenario === 'partial_refund') {
        if (order.creditedSandboxDiamonds <= 0) {
          accepted = false;
          statusCode = 400;
          code = 'order_not_paid';
          message = 'Refund rejected: sandbox order has not been paid yet.';
        } else {
          const remainingAmount = Math.max(0, order.amountCents - order.refundedAmountCents);
          const defaultSlice = Math.max(1, Math.min(remainingAmount, Math.floor(order.amountCents / 4)));
          const slice =
            typeof partialRefundAmountCents === 'number' && partialRefundAmountCents > 0
              ? Math.floor(partialRefundAmountCents)
              : defaultSlice;
          if (slice <= 0 || slice > remainingAmount) {
            accepted = false;
            statusCode = 400;
            code = 'amount_mismatch';
            message = `Partial refund (${slice}) exceeds remaining refundable amount (${remainingAmount}).`;
          } else {
            const nextRefunded = order.refundedAmountCents + slice;
            const targetDebited =
              nextRefunded >= order.amountCents
                ? order.creditedSandboxDiamonds
                : Math.min(
                    order.creditedSandboxDiamonds,
                    Math.ceil((order.creditedSandboxDiamonds * nextRefunded) / Math.max(1, order.amountCents))
                  );
            const deltaDebited = Math.max(0, targetDebited - order.debitedSandboxDiamonds);
            order.refundedAmountCents = nextRefunded;
            order.debitedSandboxDiamonds = targetDebited;
            order.status = nextRefunded >= order.amountCents ? 'refunded' : 'partially_refunded';
            order.lastEventId = eventId;
            order.lastScenario = scenario;
            order.updatedAtMs = nowMs;
            message = `Sandbox partial refund processed (${slice} minor units): -${deltaDebited} test Diamonds reversed.`;
          }
        }
      } else if (scenario === 'full_refund') {
        if (order.creditedSandboxDiamonds <= 0) {
          accepted = false;
          statusCode = 400;
          code = 'order_not_paid';
          message = 'Refund rejected: sandbox order has not been paid yet.';
        } else {
          const deltaDebited = Math.max(0, order.creditedSandboxDiamonds - order.debitedSandboxDiamonds);
          order.refundedAmountCents = order.amountCents;
          order.debitedSandboxDiamonds = order.creditedSandboxDiamonds;
          order.status = 'refunded';
          order.lastEventId = eventId;
          order.lastScenario = scenario;
          order.updatedAtMs = nowMs;
          message = `Sandbox full refund completed: -${deltaDebited} test Diamonds reversed cleanly.`;
        }
      } else if (scenario === 'chargeback') {
        if (order.creditedSandboxDiamonds <= 0) {
          accepted = false;
          statusCode = 400;
          code = 'order_not_paid';
          message = 'Chargeback rejected: sandbox order has not been paid yet.';
        } else {
          const deltaDebited = Math.max(0, order.creditedSandboxDiamonds - order.debitedSandboxDiamonds);
          order.refundedAmountCents = order.amountCents;
          order.debitedSandboxDiamonds = order.creditedSandboxDiamonds;
          order.status = 'reversed';
          order.reviewFlagged = true;
          order.lastEventId = eventId;
          order.lastScenario = scenario;
          order.updatedAtMs = nowMs;
          message = `Sandbox chargeback reversed -${deltaDebited} test Diamonds and flagged account standing simulation as review_required.`;
        }
      }

      if (accepted) {
        tx.set(orderRef, order);
      }
      recordEvent(accepted, code, message);

      return {
        isSandbox: true,
        scenario,
        eventId,
        accepted,
        duplicate: false,
        statusCode,
        ...(code ? { code } : {}),
        message,
        order,
        reconciliation: buildReconciliation(order),
      };
    })
  );
}
