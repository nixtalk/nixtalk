import crypto from 'crypto';
import express from 'express';
import http from 'http';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { DEFAULT_DIAMOND_PACKAGES } from '../economyConfig';
import {
  BlnkHttpLedgerAdapter,
  IsolatedPreviewDoubleEntryLedger,
} from '../../../server/previewFinancial/ledgerAdapter';
import { PreviewFinancialDomainService } from '../../../server/previewFinancial/domainService';
import {
  PreviewDiamondPurchaseService,
  verifyPreviewPurchaseWebhookSignature,
} from '../../../server/previewFinancial/diamondPurchaseService';
import { PaddleSandboxProcessor } from '../../../server/previewFinancial/paddleSandboxAdapter';
import { registerPreviewFinancialRoutes } from '../../../server/previewFinancial/previewFinancialRoutes';

function signWebhook(rawBody: string, secret: string, tsSec = Math.floor(Date.now() / 1000)): string {
  const sig = crypto.createHmac('sha256', secret).update(`${tsSec}:${rawBody}`, 'utf8').digest('hex');
  return `ts=${tsSec};v1=${sig}`;
}

describe('Complete Preview Diamond Purchase, Paddle AUP & Blnk Settlement Flow (Mocked)', () => {
  const purchaseSecret = 'preview_whsec_test_only_2026_hmac';
  const paddleSecret = 'pdl_ntfset_sandbox_test_only_2026';

  let ledger: IsolatedPreviewDoubleEntryLedger;
  let domain: PreviewFinancialDomainService;
  let paddle: PaddleSandboxProcessor;
  let purchases: PreviewDiamondPurchaseService;
  let server: http.Server;
  let baseUrl = '';
  let paddleCheckoutFetch: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    ledger = new IsolatedPreviewDoubleEntryLedger({ namespace: 'preview_purchase_qa' });
    domain = new PreviewFinancialDomainService(ledger);
    paddle = new PaddleSandboxProcessor(ledger);
    purchases = new PreviewDiamondPurchaseService(ledger, domain, {
      paddleVirtualCurrencyWrittenApproval: false,
    });
    paddleCheckoutFetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 201,
      json: async () => ({
        data: {
          id: 'txn_sdbx_saas_001',
          checkout: { url: 'https://sandbox-buy.paddle.com/checkout/txn_sdbx_saas_001' },
        },
      }),
    });

    const app = express();
    app.use(
      express.json({
        verify: (req: any, _res, buf) => {
          req.rawBody = buf.toString('utf8');
        },
      })
    );

    registerPreviewFinancialRoutes({
      app,
      ledger,
      domain,
      paddle,
      purchases,
      paddleWebhookSecret: paddleSecret,
      previewPurchaseWebhookSecret: purchaseSecret,
      paddleApiKey: 'pdl_sdbx_test_api_key',
      isProduction: false,
      env: {
        PADDLE_ENVIRONMENT: 'sandbox',
        PADDLE_API_KEY: 'pdl_sdbx_test_api_key',
        PADDLE_WEBHOOK_SECRET: paddleSecret,
        PADDLE_PRO_PRICE_ID: 'pri_01sandbox_pro_monthly',
        PADDLE_AI_COACH_PLUS_PRICE_ID: 'pri_01sandbox_coach_plus',
        PREVIEW_PURCHASE_WEBHOOK_SECRET: purchaseSecret,
      },
      fetchImpl: paddleCheckoutFetch as any,
      requireAuthUser: async (req, res) => {
        const auth = String(req.headers.authorization || '');
        if (auth === 'Bearer tok_alice') return { uid: 'alice', isAdmin: false };
        if (auth === 'Bearer tok_bob') return { uid: 'bob', isAdmin: false };
        res.status(401).json({ error: 'Unauthorized' });
        return null;
      },
    });

    server = app.listen(0);
    await new Promise<void>(r => server.once('listening', r));
    baseUrl = `http://127.0.0.1:${(server.address() as { port: number }).port}`;
  });

  afterEach(async () => {
    await new Promise<void>(r => server.close(() => r()));
  });

  test('status snapshot exposes existing packages, blocks Paddle virtual currency, and hides secrets', async () => {
    const res = await fetch(`${baseUrl}/api/preview/financial/status`, {
      headers: { Authorization: 'Bearer tok_alice' },
    });
    expect(res.status).toBe(200);
    const json = await res.json();

    expect(json.previewMode).toBe(true);
    expect(json.paddleEnvironment).toBe('sandbox');
    expect(json.paddleVirtualCurrencyAllowed).toBe(false);
    expect(json.livePaymentsEnabled).toBe(false);
    expect(json.creatorValuationApproved).toBe(false);
    expect(json.creatorPayoutsEnabled).toBe(false);
    expect(json.packages.length).toBe(DEFAULT_DIAMOND_PACKAGES.filter(p => p.active).length);
    // Verify zero secrets leaked in status response
    const raw = JSON.stringify(json);
    expect(raw).not.toContain(purchaseSecret);
    expect(raw).not.toContain(paddleSecret);
    expect(raw).not.toContain('pdl_sdbx_test_api_key');
  });

  test('blocks Paddle for Diamond purchases (AUP compliance) while allowing approved SaaS subscriptions in Sandbox', async () => {
    const blockedRes = await fetch(`${baseUrl}/api/preview/financial/purchases/checkout`, {
      method: 'POST',
      headers: { Authorization: 'Bearer tok_alice', 'Content-Type': 'application/json' },
      body: JSON.stringify({
        packageId: 'pkg_starter_100',
        currency: 'USD',
        provider: 'paddle_sandbox',
        idempotencyKey: 'idem_paddle_blocked_1',
      }),
    });
    expect(blockedRes.status).toBe(403);
    expect((await blockedRes.json()).code).toBe('paddle_virtual_currency_prohibited');

    // SaaS checkout blocks Diamond package IDs
    const badSaasRes = await fetch(`${baseUrl}/api/preview/financial/paddle/subscriptions/checkout`, {
      method: 'POST',
      headers: { Authorization: 'Bearer tok_alice', 'Content-Type': 'application/json' },
      body: JSON.stringify({ planId: 'pkg_starter_100' }),
    });
    expect(badSaasRes.status).toBe(400);
    expect((await badSaasRes.json()).code).toBe('invalid_saas_plan');

    // Approved SaaS subscription works in Paddle Sandbox and never includes Diamonds
    const okSaasRes = await fetch(`${baseUrl}/api/preview/financial/paddle/subscriptions/checkout`, {
      method: 'POST',
      headers: { Authorization: 'Bearer tok_alice', 'Content-Type': 'application/json' },
      body: JSON.stringify({ planId: 'ai_coach_plus' }),
    });
    expect(okSaasRes.status).toBe(201);
    const saasJson = await okSaasRes.json();
    expect(saasJson.billingDomain).toBe('saas_subscription');
    expect(saasJson.includesDiamonds).toBe(false);
    expect(saasJson.transactionId).toBe('txn_sdbx_saas_001');
    expect(paddleCheckoutFetch.mock.calls[0][0]).toBe('https://sandbox-api.paddle.com/transactions');
  });

  test('executes full Diamond purchase lifecycle: create -> reject tampered/unsigned -> verified webhook -> idempotent credit -> refund reversal -> history', async () => {
    const pkg = DEFAULT_DIAMOND_PACKAGES.find(p => p.id === 'pkg_basic_500')!;
    const expectedTotal = pkg.diamonds + pkg.bonusDiamonds; // 500 + 25 = 525

    // 1. Reject client-tampered price & quantity
    const tamperedPrice = await fetch(`${baseUrl}/api/preview/financial/purchases/checkout`, {
      method: 'POST',
      headers: { Authorization: 'Bearer tok_alice', 'Content-Type': 'application/json' },
      body: JSON.stringify({
        packageId: pkg.id,
        currency: 'USD',
        provider: 'preview_webhook',
        idempotencyKey: 'idem_tamper_price',
        expectedAmountMinor: 1,
      }),
    });
    expect(tamperedPrice.status).toBe(400);

    const tamperedQty = await fetch(`${baseUrl}/api/preview/financial/purchases/checkout`, {
      method: 'POST',
      headers: { Authorization: 'Bearer tok_alice', 'Content-Type': 'application/json' },
      body: JSON.stringify({
        packageId: pkg.id,
        currency: 'USD',
        provider: 'preview_webhook',
        idempotencyKey: 'idem_tamper_qty',
        expectedTotalDiamonds: 999999,
      }),
    });
    expect(tamperedQty.status).toBe(400);

    // 2. Create order (idempotent repeat returns same order)
    const c1 = await fetch(`${baseUrl}/api/preview/financial/purchases/checkout`, {
      method: 'POST',
      headers: { Authorization: 'Bearer tok_alice', 'Content-Type': 'application/json' },
      body: JSON.stringify({
        packageId: pkg.id,
        currency: 'USD',
        provider: 'preview_webhook',
        idempotencyKey: 'idem_order_basic_1',
      }),
    });
    expect(c1.status).toBe(201);
    const c1Json = await c1.json();
    expect(c1Json.order.status).toBe('awaiting_verified_payment');
    expect(c1Json.order.totalDiamonds).toBe(expectedTotal);

    const c2 = await fetch(`${baseUrl}/api/preview/financial/purchases/checkout`, {
      method: 'POST',
      headers: { Authorization: 'Bearer tok_alice', 'Content-Type': 'application/json' },
      body: JSON.stringify({
        packageId: pkg.id,
        currency: 'USD',
        provider: 'preview_webhook',
        idempotencyKey: 'idem_order_basic_1',
      }),
    });
    expect(c2.status).toBe(200);
    expect((await c2.json()).order.id).toBe(c1Json.order.id);

    // Balance MUST still be 0 before verified webhook
    const beforeWallet = await (
      await fetch(`${baseUrl}/api/preview/financial/wallet/alice`, {
        headers: { Authorization: 'Bearer tok_alice' },
      })
    ).json();
    expect(beforeWallet.diamonds.purchased).toBe(0);
    expect(beforeWallet.diamonds.reward).toBe(0);

    // 3. Cross-user read blocked (403)
    expect(
      (
        await fetch(`${baseUrl}/api/preview/financial/purchases/orders/${c1Json.order.id}`, {
          headers: { Authorization: 'Bearer tok_bob' },
        })
      ).status
    ).toBe(403);

    // 4. Unsigned / bad signature / expired timestamp webhooks rejected (401)
    const payBody = JSON.stringify({
      event_id: 'evt_pay_ok_1',
      event_type: 'payment_succeeded',
      order_id: c1Json.order.id,
      currency: 'USD',
      amount_minor: pkg.priceUsdCents,
      payment_ref: 'pay_ref_001',
    });
    expect(
      (
        await fetch(`${baseUrl}/api/preview/financial/purchases/webhook`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: payBody,
        })
      ).status
    ).toBe(401);
    expect(
      (
        await fetch(`${baseUrl}/api/preview/financial/purchases/webhook`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Preview-Signature': signWebhook(payBody, 'wrong_secret'),
          },
          body: payBody,
        })
      ).status
    ).toBe(401);
    expect(
      verifyPreviewPurchaseWebhookSignature({
        rawBody: payBody,
        signatureHeader: signWebhook(payBody, purchaseSecret, Math.floor(Date.now() / 1000) - 999),
        secretKey: purchaseSecret,
      }).ok
    ).toBe(false);

    // 5. Wrong amount / wrong currency webhooks rejected (400)
    const wrongAmtBody = JSON.stringify({
      event_id: 'evt_wrong_amt',
      event_type: 'payment_succeeded',
      order_id: c1Json.order.id,
      currency: 'USD',
      amount_minor: 1,
    });
    expect(
      (
        await fetch(`${baseUrl}/api/preview/financial/purchases/webhook`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Preview-Signature': signWebhook(wrongAmtBody, purchaseSecret),
          },
          body: wrongAmtBody,
        })
      ).status
    ).toBe(400);

    const wrongCurBody = JSON.stringify({
      event_id: 'evt_wrong_cur',
      event_type: 'payment_succeeded',
      order_id: c1Json.order.id,
      currency: 'PKR',
      amount_minor: pkg.priceUsdCents,
    });
    expect(
      (
        await fetch(`${baseUrl}/api/preview/financial/purchases/webhook`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Preview-Signature': signWebhook(wrongCurBody, purchaseSecret),
          },
          body: wrongCurBody,
        })
      ).status
    ).toBe(400);

    // 6. Verified payment webhook credits Purchased Diamonds EXACTLY ONCE
    const okPay = await fetch(`${baseUrl}/api/preview/financial/purchases/webhook`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Preview-Signature': signWebhook(payBody, purchaseSecret),
      },
      body: payBody,
    });
    expect(okPay.status).toBe(200);
    const okPayJson = await okPay.json();
    expect(okPayJson.duplicate).toBe(false);
    expect(okPayJson.order.status).toBe('paid');

    // Duplicate event_id ignored
    const dupPay = await fetch(`${baseUrl}/api/preview/financial/purchases/webhook`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Preview-Signature': signWebhook(payBody, purchaseSecret),
      },
      body: payBody,
    });
    expect((await dupPay.json()).duplicate).toBe(true);

    // Different event_id for SAME order STILL does not double-credit
    const secondEvtBody = JSON.stringify({
      event_id: 'evt_pay_ok_replay_different_id',
      event_type: 'payment_succeeded',
      order_id: c1Json.order.id,
      currency: 'USD',
      amount_minor: pkg.priceUsdCents,
    });
    const secondEvt = await fetch(`${baseUrl}/api/preview/financial/purchases/webhook`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Preview-Signature': signWebhook(secondEvtBody, purchaseSecret),
      },
      body: secondEvtBody,
    });
    expect((await secondEvt.json()).duplicate).toBe(true);

    const afterWallet = await (
      await fetch(`${baseUrl}/api/preview/financial/wallet/alice`, {
        headers: { Authorization: 'Bearer tok_alice' },
      })
    ).json();
    expect(afterWallet.diamonds.purchased).toBe(expectedTotal);
    expect(afterWallet.diamonds.reward).toBe(0);

    // 7. Verified refund reverses Purchased Diamonds cleanly via compensating entry
    const refBody = JSON.stringify({
      event_id: 'evt_refund_1',
      event_type: 'payment_refunded',
      order_id: c1Json.order.id,
      currency: 'USD',
      amount_minor: pkg.priceUsdCents,
      reason: 'Buyer refund approved',
    });
    const refRes = await fetch(`${baseUrl}/api/preview/financial/purchases/webhook`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Preview-Signature': signWebhook(refBody, purchaseSecret),
      },
      body: refBody,
    });
    expect(refRes.status).toBe(200);
    const refJson = await refRes.json();
    expect(refJson.order.status).toBe('refunded');
    expect(refJson.order.refundTransactionId).toBeTruthy();

    const postRefundWallet = await (
      await fetch(`${baseUrl}/api/preview/financial/wallet/alice`, {
        headers: { Authorization: 'Bearer tok_alice' },
      })
    ).json();
    expect(postRefundWallet.diamonds.purchased).toBe(0);

    // 8. History reflects order + Purchased transactions separately from Rewards
    const history = await (
      await fetch(`${baseUrl}/api/preview/financial/history`, {
        headers: { Authorization: 'Bearer tok_alice' },
      })
    ).json();
    expect(history.orders).toHaveLength(1);
    expect(history.orders[0].status).toBe('refunded');
    expect(history.purchasedTransactions.length).toBeGreaterThanOrEqual(2);
    expect(history.rewardTransactions).toHaveLength(0);
    expect(await ledger.verifyDoubleEntryInvariant()).toEqual({ balanced: true, discrepancies: [] });
  });

  test('handles payment failure without crediting and applies refund deficit hold when Diamonds were already spent', async () => {
    // Failure scenario
    const failOrder = (await purchases.createPurchaseOrder({
      uid: 'alice',
      packageId: 'pkg_starter_100',
      currency: 'USD',
      provider: 'xsolla_sandbox',
      idempotencyKey: 'idem_fail_1',
    })).order;
    const failOutcome = await purchases.processVerifiedPurchaseWebhook({
      event_id: 'evt_fail_1',
      event_type: 'payment_failed',
      order_id: failOrder.id,
      currency: 'USD',
      amount_minor: 99,
      reason: 'Card declined',
    });
    expect(failOutcome.order.status).toBe('failed');
    expect((await domain.getWalletSummary({ callerUid: 'alice', targetUid: 'alice' })).diamonds.purchased).toBe(0);

    // Chargeback deficit hold scenario (buyer bought 100, spent 60, then charged back)
    const cbOrder = (await purchases.createPurchaseOrder({
      uid: 'alice',
      packageId: 'pkg_starter_100',
      currency: 'USD',
      provider: 'xsolla_sandbox',
      idempotencyKey: 'idem_cb_1',
    })).order;
    await purchases.processVerifiedPurchaseWebhook({
      event_id: 'evt_cb_paid',
      event_type: 'payment_succeeded',
      order_id: cbOrder.id,
      currency: 'USD',
      amount_minor: 99,
    });
    await domain.spendPurchasedDiamonds({
      uid: 'alice',
      amount: 60,
      reference: 'gift_spend_60',
      description: 'Gift sent before chargeback',
    });
    const cbOutcome = await purchases.processVerifiedPurchaseWebhook({
      event_id: 'evt_cb_dispute',
      event_type: 'payment_chargeback',
      order_id: cbOrder.id,
      currency: 'USD',
      amount_minor: 99,
    });
    expect(cbOutcome.order.status).toBe('refund_deficit_review_required');
    expect(cbOutcome.order.refundDeficitDiamonds).toBe(60);
    // Balance stays non-negative (40 remaining) rather than fabricating negative balances
    expect((await domain.getWalletSummary({ callerUid: 'alice', targetUid: 'alice' })).diamonds.purchased).toBe(40);
  });

  test('blocks all preview financial routes when isProduction=true', async () => {
    const prodApp = express();
    prodApp.use(express.json());
    registerPreviewFinancialRoutes({
      app: prodApp,
      ledger,
      domain,
      paddle,
      purchases,
      isProduction: true,
      requireAuthUser: async () => ({ uid: 'alice' }),
    });
    const prodServer = prodApp.listen(0);
    await new Promise<void>(r => prodServer.once('listening', r));
    const prodUrl = `http://127.0.0.1:${(prodServer.address() as { port: number }).port}`;
    try {
      const res = await fetch(`${prodUrl}/api/preview/financial/status`);
      expect(res.status).toBe(403);
      expect((await res.json()).code).toBe('preview_only');
    } finally {
      await new Promise<void>(r => prodServer.close(() => r()));
    }
  });

  test('integrates PreviewDiamondPurchaseService end-to-end with hardened BlnkHttpLedgerAdapter (mocked Blnk 0.15.x HTTP)', async () => {
    const balances = new Map<string, any>();
    const txs: any[] = [];
    const fetchMock = vi.fn().mockImplementation(async (url: string, init?: RequestInit) => {
      if (url.endsWith('/ledgers') && init?.method === 'POST') {
        return { ok: true, status: 201, json: async () => ({ ledger_id: 'ldg_blnk_e2e' }) };
      }
      if (url.endsWith('/search/balances') && init?.method === 'POST') {
        const { q } = JSON.parse(String(init.body));
        const hits = Array.from(balances.values())
          .filter(b => b.meta_data?.external_id === q)
          .map(document => ({ document }));
        return { ok: true, status: 200, json: async () => ({ hits }) };
      }
      if (url.endsWith('/balances') && init?.method === 'POST') {
        const body = JSON.parse(String(init.body));
        const id = `bln_${balances.size + 1}`;
        const rec = { balance_id: id, ledger_id: body.ledger_id, currency: body.currency, balance: 0, meta_data: body.meta_data };
        balances.set(id, rec);
        return { ok: true, status: 201, json: async () => rec };
      }
      if (url.includes('/balances/') && (!init?.method || init.method === 'GET')) {
        const id = decodeURIComponent(url.split('/balances/')[1]);
        const rec = balances.get(id);
        return rec
          ? { ok: true, status: 200, json: async () => rec }
          : { ok: false, status: 404, json: async () => ({ error: 'not found' }) };
      }
      if (url.endsWith('/transactions') && init?.method === 'POST') {
        const body = JSON.parse(String(init.body));
        const tx = { transaction_id: `txn_b_${txs.length + 1}`, status: 'APPLIED', ...body };
        txs.push(tx);
        return { ok: true, status: 201, json: async () => tx };
      }
      return { ok: true, status: 200, json: async () => ({}) };
    });

    const blnkLedger = new BlnkHttpLedgerAdapter({
      baseUrl: 'http://127.0.0.1:5001',
      apiKey: 'blnk_test_key_mock',
      namespace: 'preview_blnk_e2e',
      fetchImpl: fetchMock as any,
    });
    const blnkDomain = new PreviewFinancialDomainService(blnkLedger);
    const blnkPurchases = new PreviewDiamondPurchaseService(blnkLedger, blnkDomain);

    const { order } = await blnkPurchases.createPurchaseOrder({
      uid: 'alice',
      packageId: 'pkg_starter_100',
      currency: 'USD',
      provider: 'xsolla_sandbox',
      idempotencyKey: 'blnk_e2e_1',
    });
    const settled = await blnkPurchases.processVerifiedPurchaseWebhook({
      event_id: 'evt_blnk_e2e_1',
      event_type: 'payment_succeeded',
      order_id: order.id,
      currency: 'USD',
      amount_minor: 99,
    });

    expect(settled.order.status).toBe('paid');
    expect(txs).toHaveLength(1);
    expect(txs[0].source).toBe('@preview_blnk_e2e_sys_purchased_issuance_NIX_PURCHASED_DIAMOND');
    expect(txs[0].allow_overdraft).toBe(true);
    expect(txs[0].amount).toBe(100);
    expect(txs[0].currency).toBe('NIX_PURCHASED_DIAMOND');
  });
});
