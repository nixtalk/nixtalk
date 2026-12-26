import crypto from 'node:crypto';
import { describe, expect, it } from 'vitest';
import {
  buildXsollaSandboxCheckoutUrl,
  buildXsollaSandboxTokenRequest,
  getMissingXsollaEnvVars,
  getXsollaAdapterInfo,
  resolveXsollaEnvironment,
  verifyAndParseXsollaWebhook,
  verifyXsollaWebhookSignature,
} from '../../../server/xsollaAdapter';
import {
  getAllPaymentAdaptersStatus,
  getPaymentAdapter,
} from '../../../server/paymentAdapters';
import {
  createSandboxOrder,
  simulateSandboxWebhook,
} from '../../../server/economySandbox';
import {
  DEFAULT_CREATOR_POLICY,
  DEFAULT_DIAMOND_PACKAGES,
} from '../economyConfig';

function signXsolla(rawBody: string, secret: string): string {
  const hex = crypto.createHash('sha1').update(rawBody + secret, 'utf8').digest('hex');
  return `Signature ${hex}`;
}

function createInMemorySandboxDb() {
  const store = new Map<string, any>();
  const makeSnap = (id: string, data: any) => ({
    id,
    exists: data !== undefined,
    data: () => (data !== undefined ? structuredClone(data) : undefined),
  });
  return {
    store,
    doc: (path: string) => ({
      path,
      get: async () => makeSnap(path.split('/').pop() || path, store.get(path)),
      set: async (data: any) => {
        store.set(path, structuredClone(data));
      },
    }),
    collection: (name: string) => ({
      where: (field: string, _op: string, value: any) => ({
        get: async () => {
          const docs = Array.from(store.entries())
            .filter(([k, v]) => k.startsWith(`${name}/`) && v?.[field] === value)
            .map(([k, v]) => makeSnap(k.split('/').pop() || k, v));
          return { docs };
        },
      }),
      get: async () => {
        const docs = Array.from(store.entries())
          .filter(([k]) => k.startsWith(`${name}/`))
          .map(([k, v]) => makeSnap(k.split('/').pop() || k, v));
        return { docs };
      },
    }),
    runTransaction: async <T>(fn: (tx: any) => Promise<T>): Promise<T> => {
      const staged = new Map<string, any>();
      const tx = {
        get: async (ref: any) => {
          const data = staged.has(ref.path) ? staged.get(ref.path) : store.get(ref.path);
          return makeSnap(ref.path.split('/').pop() || ref.path, data);
        },
        set: (ref: any, data: any) => {
          staged.set(ref.path, structuredClone(data));
        },
      };
      const result = await fn(tx);
      for (const [k, v] of staged.entries()) {
        store.set(k, v);
      }
      return result;
    },
  };
}

const serialLock = async <T>(_key: string, fn: () => Promise<T>) => fn();

describe('Xsolla Sandbox Adapter & Secure Payment Flow', () => {
  const testSecret = 'xsolla_test_webhook_secret_placeholder';

  it('keeps Xsolla registered as sandbox-only with liveChargesEnabled=false and honest missing env reporting', () => {
    const missing = getMissingXsollaEnvVars({});
    expect(missing).toEqual([
      'XSOLLA_MERCHANT_ID',
      'XSOLLA_PROJECT_ID',
      'XSOLLA_API_KEY',
      'XSOLLA_WEBHOOK_SECRET_KEY',
    ]);

    const infoUnconfigured = getXsollaAdapterInfo({});
    expect(infoUnconfigured.id).toBe('xsolla');
    expect(infoUnconfigured.configured).toBe(false);
    expect(infoUnconfigured.liveChargesEnabled).toBe(false);
    expect(infoUnconfigured.statusMessage).toMatch(/pending/i);

    const infoConfigured = getXsollaAdapterInfo({
      XSOLLA_MERCHANT_ID: 'm_test',
      XSOLLA_PROJECT_ID: 'p_test',
      XSOLLA_API_KEY: 'k_test',
      XSOLLA_WEBHOOK_SECRET_KEY: testSecret,
    });
    expect(infoConfigured.configured).toBe(true);
    expect(infoConfigured.liveChargesEnabled).toBe(false);

    expect(getPaymentAdapter('xsolla')).not.toBeNull();
    expect(getAllPaymentAdaptersStatus({}).some(a => a.id === 'xsolla')).toBe(true);
  });

  it('preserves live $0.005 USD Diamond valuation and 50/50 Creator share policy', () => {
    expect(DEFAULT_CREATOR_POLICY.diamondNetValueUsdCents).toBe(0.5);
    expect(DEFAULT_CREATOR_POLICY.creatorSharePct).toBe(50);
    expect(DEFAULT_CREATOR_POLICY.platformSharePct).toBe(50);
  });

  it('enforces sandbox vs production environment separation and blocks production checkout URLs', () => {
    expect(resolveXsollaEnvironment({})).toBe('sandbox');
    expect(
      resolveXsollaEnvironment({
        XSOLLA_SANDBOX_MODE: 'false',
        XSOLLA_MERCHANT_APPROVED: 'true',
      })
    ).toBe('production_blocked');

    expect(buildXsollaSandboxCheckoutUrl('tok_1234567890', true)).toContain(
      'https://sandbox-secure.xsolla.com/paystation4/?token=tok_1234567890'
    );
    expect(() => buildXsollaSandboxCheckoutUrl('tok_1234567890', false)).toThrow(
      /disabled pending merchant approval/i
    );
  });

  it('creates validated sandbox token requests and rejects invalid package, currency, or tampered amount', () => {
    const pkg = DEFAULT_DIAMOND_PACKAGES[0];
    const req = buildXsollaSandboxTokenRequest({
      uid: 'user_abc123',
      packageId: pkg.id,
      currency: 'USD',
      packages: DEFAULT_DIAMOND_PACKAGES,
      expectedAmountCents: pkg.priceUsdCents,
    });

    expect(req.environment).toBe('sandbox');
    expect(req.sandbox).toBe(true);
    expect(req.merchantApproved).toBe(false);
    expect(req.liveChargeAllowed).toBe(false);
    expect(req.payload.settings.mode).toBe('sandbox');
    expect(req.payload.purchase.checkout.amount).toBe(Number((pkg.priceUsdCents / 100).toFixed(2)));
    expect(req.payload.custom_parameters.diamonds).toBe(pkg.diamonds);

    expect(() =>
      buildXsollaSandboxTokenRequest({
        uid: 'user_abc123',
        packageId: 'nonexistent_pkg',
        currency: 'USD',
        packages: DEFAULT_DIAMOND_PACKAGES,
      })
    ).toThrow(/not found/i);

    expect(() =>
      buildXsollaSandboxTokenRequest({
        uid: 'user_abc123',
        packageId: pkg.id,
        currency: 'USD',
        packages: DEFAULT_DIAMOND_PACKAGES,
        expectedAmountCents: 1, // tampered amount
      })
    ).toThrow(/Amount mismatch/i);

    expect(() =>
      buildXsollaSandboxTokenRequest({
        uid: 'user_abc123',
        packageId: pkg.id,
        currency: 'EUR' as any,
        packages: DEFAULT_DIAMOND_PACKAGES,
      })
    ).toThrow(/Unsupported currency/i);
  });

  it('verifies Xsolla webhook SHA-1 Authorization signature strictly and rejects tampering', () => {
    const payload = JSON.stringify({
      notification_type: 'order_paid',
      settings: { mode: 'sandbox' },
      transaction: { id: 'tx_1001', external_id: 'sbx_xsolla_order1' },
      purchase: { checkout: { currency: 'USD', amount: 3.99 } },
    });
    const validSig = signXsolla(payload, testSecret);

    expect(verifyXsollaWebhookSignature(payload, validSig, testSecret)).toBe(true);
    expect(verifyXsollaWebhookSignature(payload + ' ', validSig, testSecret)).toBe(false);
    expect(verifyXsollaWebhookSignature(payload, validSig, 'wrong_secret')).toBe(false);
    expect(verifyXsollaWebhookSignature(payload, undefined, testSecret)).toBe(false);
    expect(verifyXsollaWebhookSignature(payload, 'Bearer abc', testSecret)).toBe(false);

    const parsed = verifyAndParseXsollaWebhook({
      rawBody: payload,
      headers: { authorization: validSig },
      secret: testSecret,
      env: { XSOLLA_SANDBOX_MODE: 'true' },
    });
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(parsed.event.eventType).toBe('payment_succeeded');
      expect(parsed.event.orderId).toBe('sbx_xsolla_order1');
      expect(parsed.event.amountCents).toBe(399);
      expect(parsed.event.currency).toBe('USD');
      expect(parsed.event.isSandbox).toBe(true);
    }

    // Reject production-mode webhook while locked to sandbox
    const prodPayload = JSON.stringify({
      notification_type: 'order_paid',
      settings: { mode: 'production' },
      transaction: { id: 'tx_prod', external_id: 'prod_order_1' },
      purchase: { checkout: { currency: 'USD', amount: 3.99 } },
    });
    const prodRes = verifyAndParseXsollaWebhook({
      rawBody: prodPayload,
      headers: { authorization: signXsolla(prodPayload, testSecret) },
      secret: testSecret,
      env: { XSOLLA_SANDBOX_MODE: 'true' },
    });
    expect(prodRes.ok).toBe(false);
    if (!prodRes.ok) {
      expect(prodRes.statusCode).toBe(403);
      expect(prodRes.code).toBe('sandbox_only_violation');
    }

    // Reject invalid currency / zero amount
    const badCurrencyPayload = JSON.stringify({
      notification_type: 'order_paid',
      sandbox: true,
      transaction: { id: 'tx_eur', external_id: 'sbx_order_eur' },
      purchase: { checkout: { currency: 'EUR', amount: 5 } },
    });
    const badCurRes = verifyAndParseXsollaWebhook({
      rawBody: badCurrencyPayload,
      headers: { authorization: signXsolla(badCurrencyPayload, testSecret) },
      secret: testSecret,
    });
    expect(badCurRes.ok).toBe(false);
    if (!badCurRes.ok) {
      expect(badCurRes.code).toBe('invalid_currency');
    }
  });

  it('handles full isolated Xsolla sandbox lifecycle: invalid sig, failed, cancelled, success, duplicate, partial/full refund, chargeback', async () => {
    const db = createInMemorySandboxDb();
    const pkg = DEFAULT_DIAMOND_PACKAGES[1];
    const nowMs = Date.UTC(2026, 11, 21, 12, 0, 0);

    // 1. Order creation (isolated from production)
    const order = await createSandboxOrder({
      db,
      uid: 'user_alice',
      packageId: pkg.id,
      provider: 'xsolla',
      currency: 'USD',
      nowMs,
      isProduction: false,
    });
    expect(order.isSandbox).toBe(true);
    expect(order.provider).toBe('xsolla');
    expect(order.creditedSandboxDiamonds).toBe(0);

    // 2. Unauthorized cross-user access rejected
    await expect(
      simulateSandboxWebhook({
        db,
        uid: 'user_mallory',
        orderId: order.id,
        scenario: 'payment_succeeded',
        nowMs,
        isProduction: false,
        withLock: serialLock,
      })
    ).rejects.toThrow(/another user/i);

    // 3. Invalid signature / wrong amount / wrong currency leave credited Diamonds at 0
    for (const scenario of ['invalid_signature', 'wrong_amount', 'wrong_currency'] as const) {
      const r = await simulateSandboxWebhook({
        db,
        uid: 'user_alice',
        orderId: order.id,
        scenario,
        nowMs,
        isProduction: false,
        withLock: serialLock,
      });
      expect(r.accepted).toBe(false);
      expect(r.order.creditedSandboxDiamonds).toBe(0);
      expect(r.reconciliation.productionTouched).toBe(false);
    }

    // 4. Failed & cancelled payments credit 0 Diamonds
    const failedRes = await simulateSandboxWebhook({
      db,
      uid: 'user_alice',
      orderId: order.id,
      scenario: 'payment_failed',
      nowMs,
      isProduction: false,
      withLock: serialLock,
    });
    expect(failedRes.order.status).toBe('failed');
    expect(failedRes.order.creditedSandboxDiamonds).toBe(0);

    const cancelRes = await simulateSandboxWebhook({
      db,
      uid: 'user_alice',
      orderId: order.id,
      scenario: 'payment_cancelled',
      nowMs,
      isProduction: false,
      withLock: serialLock,
    });
    expect(cancelRes.order.status).toBe('cancelled');
    expect(cancelRes.order.creditedSandboxDiamonds).toBe(0);

    // 5. Verified payment success credits exact package total (base + bonus) in sandbox only
    const paidRes = await simulateSandboxWebhook({
      db,
      uid: 'user_alice',
      orderId: order.id,
      scenario: 'payment_succeeded',
      eventId: 'xsolla_evt_paid_1',
      nowMs,
      isProduction: false,
      withLock: serialLock,
    });
    expect(paidRes.accepted).toBe(true);
    expect(paidRes.order.status).toBe('paid');
    expect(paidRes.order.creditedSandboxDiamonds).toBe(pkg.diamonds + pkg.bonusDiamonds);
    expect(paidRes.reconciliation.balanced).toBe(true);
    expect(paidRes.reconciliation.productionTouched).toBe(false);

    // 6. Duplicate webhook ignored idempotently (no double credit)
    const dupRes = await simulateSandboxWebhook({
      db,
      uid: 'user_alice',
      orderId: order.id,
      scenario: 'duplicate_webhook',
      nowMs,
      isProduction: false,
      withLock: serialLock,
    });
    expect(dupRes.duplicate).toBe(true);
    expect(dupRes.order.creditedSandboxDiamonds).toBe(pkg.diamonds + pkg.bonusDiamonds);

    // 7. Partial refund reverses proportional Diamonds cleanly
    const partialRes = await simulateSandboxWebhook({
      db,
      uid: 'user_alice',
      orderId: order.id,
      scenario: 'partial_refund',
      partialRefundAmountCents: 100,
      nowMs,
      isProduction: false,
      withLock: serialLock,
    });
    expect(partialRes.order.status).toBe('partially_refunded');
    expect(partialRes.order.debitedSandboxDiamonds).toBeGreaterThan(0);
    expect(partialRes.reconciliation.balanced).toBe(true);

    // 8. Full refund reverses remainder cleanly
    const fullRefRes = await simulateSandboxWebhook({
      db,
      uid: 'user_alice',
      orderId: order.id,
      scenario: 'full_refund',
      nowMs,
      isProduction: false,
      withLock: serialLock,
    });
    expect(fullRefRes.order.status).toBe('refunded');
    expect(fullRefRes.reconciliation.netSandboxDiamonds).toBe(0);

    // 9. Chargeback on a fresh paid order marks review_required and reverses Diamonds
    const order2 = await createSandboxOrder({
      db,
      uid: 'user_alice',
      packageId: pkg.id,
      provider: 'xsolla',
      currency: 'USD',
      nowMs,
      isProduction: false,
    });
    await simulateSandboxWebhook({
      db,
      uid: 'user_alice',
      orderId: order2.id,
      scenario: 'payment_succeeded',
      nowMs,
      isProduction: false,
      withLock: serialLock,
    });
    const cbRes = await simulateSandboxWebhook({
      db,
      uid: 'user_alice',
      orderId: order2.id,
      scenario: 'chargeback',
      nowMs,
      isProduction: false,
      withLock: serialLock,
    });
    expect(cbRes.order.status).toBe('reversed');
    expect(cbRes.order.reviewFlagged).toBe(true);
    expect(cbRes.reconciliation.netSandboxDiamonds).toBe(0);
    expect(cbRes.reconciliation.productionTouched).toBe(false);
  });

  it('validates Xsolla user_validation by user.id, parses refund/chargeback/cancel/fail, and blocks non-settlement adapter calls', () => {
    // 1. user_validation succeeds with valid user.id (no external orderId required)
    const uvBody = JSON.stringify({
      notification_type: 'user_validation',
      settings: { mode: 'sandbox' },
      user: { id: 'user_alice_123' },
    });
    const uvRes = verifyAndParseXsollaWebhook({
      rawBody: uvBody,
      headers: { authorization: signXsolla(uvBody, testSecret) },
      secret: testSecret,
    });
    expect(uvRes.ok).toBe(true);
    if (uvRes.ok) {
      expect(uvRes.event.eventType).toBe('user_validation');
      expect(uvRes.event.orderId).toBe('user_alice_123');
    }

    // 2. user_validation rejects missing user.id
    const uvBadBody = JSON.stringify({
      notification_type: 'user_validation',
      settings: { mode: 'sandbox' },
      user: {},
    });
    const uvBadRes = verifyAndParseXsollaWebhook({
      rawBody: uvBadBody,
      headers: { authorization: signXsolla(uvBadBody, testSecret) },
      secret: testSecret,
    });
    expect(uvBadRes.ok).toBe(false);
    if (!uvBadRes.ok) {
      expect(uvBadRes.code).toBe('invalid_webhook_payload');
    }

    // 3. Refund & chargeback parse using transaction amount fallback
    for (const [notificationType, expectedType] of [
      ['refund', 'payment_refunded'],
      ['chargeback', 'payment_reversed'],
      ['order_canceled', 'payment_cancelled'],
      ['payment_failed', 'payment_failed'],
    ] as const) {
      const body = JSON.stringify({
        notification_type: notificationType,
        settings: { mode: 'sandbox' },
        transaction: { id: `tx_${notificationType}`, external_id: 'sbx_ord_99', amount: 8.99, currency: 'USD' },
      });
      const res = verifyAndParseXsollaWebhook({
        rawBody: body,
        headers: { authorization: signXsolla(body, testSecret) },
        secret: testSecret,
      });
      expect(res.ok).toBe(true);
      if (res.ok) {
        expect(res.event.eventType).toBe(expectedType);
        expect(res.event.amountCents).toBe(899);
        expect(res.event.orderId).toBe('sbx_ord_99');
      }
    }

    // 4. Adapter registry rejects non-settlement events from triggering Diamond ledger credits
    const adapter = getPaymentAdapter('xsolla')!;
    const cancelBody = JSON.stringify({
      notification_type: 'order_canceled',
      settings: { mode: 'sandbox' },
      transaction: { id: 'tx_cancel_1', external_id: 'sbx_ord_99', amount: 3.99, currency: 'USD' },
    });
    const settleCheck = adapter.verifyWebhook({
      rawBody: cancelBody,
      body: JSON.parse(cancelBody),
      headers: { authorization: signXsolla(cancelBody, testSecret) },
      secret: testSecret,
      env: { XSOLLA_SANDBOX_MODE: 'true' },
      nowMs: Date.now(),
    });
    expect(settleCheck.ok).toBe(false);
    if (!settleCheck.ok) {
      expect(settleCheck.code).toBe('non_settlement_event');
    }
  });
});
