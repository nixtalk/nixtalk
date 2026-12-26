import crypto from 'crypto';
import express from 'express';
import http from 'http';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import {
  BlnkHttpLedgerAdapter,
  IsolatedPreviewDoubleEntryLedger,
  assertValidPreviewNamespace,
  type BlnkAuditStore,
} from '../../../server/previewFinancial/ledgerAdapter';
import { PreviewFinancialDomainService } from '../../../server/previewFinancial/domainService';
import {
  PADDLE_SANDBOX_API_BASE,
  PaddleSandboxProcessor,
  assertPaddleSandboxConfig,
  createPaddleSandboxCheckout,
  verifyPaddleWebhookSignature,
} from '../../../server/previewFinancial/paddleSandboxAdapter';
import { registerPreviewFinancialRoutes } from '../../../server/previewFinancial/previewFinancialRoutes';

function signPaddleBody(rawBody: string, secret: string, tsSec = Math.floor(Date.now() / 1000)): string {
  const h1 = crypto.createHmac('sha256', secret).update(`${tsSec}:${rawBody}`).digest('hex');
  return `ts=${tsSec};h1=${h1}`;
}

describe('Preview Financial Infrastructure — Comprehensive QA Suite (A–G)', () => {
  let ledger: IsolatedPreviewDoubleEntryLedger;
  let domain: PreviewFinancialDomainService;
  let paddle: PaddleSandboxProcessor;

  beforeEach(() => {
    ledger = new IsolatedPreviewDoubleEntryLedger({ namespace: 'preview_test_suite' });
    domain = new PreviewFinancialDomainService(ledger);
    paddle = new PaddleSandboxProcessor(ledger);
  });

  // ------------------------------------------------------------------
  // A. LEDGER
  // ------------------------------------------------------------------
  describe('A. Double-Entry Ledger Core', () => {
    test('enforces preview-only namespace guard', () => {
      expect(() => assertValidPreviewNamespace('production')).toThrow();
      expect(() => assertValidPreviewNamespace('prod_live_v1')).toThrow();
      expect(assertValidPreviewNamespace('preview_test_v1')).toBe('preview_test_v1');
      expect(assertValidPreviewNamespace('test_ci_01')).toBe('test_ci_01');
    });

    test('supports account creation, credit/debit, transfers, and keeps double-entry sum at 0', async () => {
      await ledger.ensureAccount({ id: 'sys_mint', ownerUid: null, domain: 'system_issuance', asset: 'USD_CENT', allowOverdraft: true });
      await ledger.ensureAccount({ id: 'alice_usd', ownerUid: 'alice', domain: 'user_wallet_usd', asset: 'USD_CENT' });
      await ledger.ensureAccount({ id: 'bob_usd', ownerUid: 'bob', domain: 'user_wallet_usd', asset: 'USD_CENT' });

      await ledger.postTransfer({
        reference: 'credit_1',
        sourceAccountId: 'sys_mint',
        destinationAccountId: 'alice_usd',
        asset: 'USD_CENT',
        amount: 5000,
        description: 'Test credit',
        actorUid: 'system',
        actorRole: 'system',
      });
      await ledger.postTransfer({
        reference: 'transfer_1',
        sourceAccountId: 'alice_usd',
        destinationAccountId: 'bob_usd',
        asset: 'USD_CENT',
        amount: 1750,
        description: 'Test transfer',
        actorUid: 'alice',
        actorRole: 'user',
      });

      expect((await ledger.getBalance('alice_usd')).available).toBe(3250);
      expect((await ledger.getBalance('bob_usd')).available).toBe(1750);
      expect(await ledger.verifyDoubleEntryInvariant()).toEqual({ balanced: true, discrepancies: [] });
    });

    test('rejects insufficient balance and prevents concurrent double-spending', async () => {
      await ledger.ensureAccount({ id: 'sys_mint', ownerUid: null, domain: 'system_issuance', asset: 'USD_CENT', allowOverdraft: true });
      await ledger.ensureAccount({ id: 'alice_usd', ownerUid: 'alice', domain: 'user_wallet_usd', asset: 'USD_CENT' });
      await ledger.ensureAccount({ id: 'sink_usd', ownerUid: null, domain: 'platform_revenue', asset: 'USD_CENT', allowOverdraft: true });

      await ledger.postTransfer({
        reference: 'seed_100',
        sourceAccountId: 'sys_mint',
        destinationAccountId: 'alice_usd',
        asset: 'USD_CENT',
        amount: 100,
        description: 'Seed 100 cents',
        actorUid: 'system',
        actorRole: 'system',
      });

      // Fire 5 concurrent 60-cent spends: EXACTLY ONE must succeed!
      const results = await Promise.allSettled(
        [1, 2, 3, 4, 5].map(i =>
          ledger.postTransfer({
            reference: `race_spend_${i}`,
            sourceAccountId: 'alice_usd',
            destinationAccountId: 'sink_usd',
            asset: 'USD_CENT',
            amount: 60,
            description: `Race spend ${i}`,
            actorUid: 'alice',
            actorRole: 'user',
          })
        )
      );

      const fulfilled = results.filter(r => r.status === 'fulfilled');
      const rejected = results.filter(r => r.status === 'rejected');
      expect(fulfilled).toHaveLength(1);
      expect(rejected).toHaveLength(4);
      expect((await ledger.getBalance('alice_usd')).available).toBe(40);
      expect(await ledger.verifyDoubleEntryInvariant()).toEqual({ balanced: true, discrepancies: [] });
    });

    test('deduplicates idempotent references, handles inflight hold commit/void, reversals, and audit history', async () => {
      await ledger.ensureAccount({ id: 'sys_mint', ownerUid: null, domain: 'system_issuance', asset: 'USD_CENT', allowOverdraft: true });
      await ledger.ensureAccount({ id: 'alice_usd', ownerUid: 'alice', domain: 'user_wallet_usd', asset: 'USD_CENT' });
      await ledger.ensureAccount({ id: 'hold_usd', ownerUid: 'alice', domain: 'creator_payout_hold', asset: 'USD_CENT' });

      const first = await ledger.postTransfer({
        reference: 'idem_deposit_1',
        sourceAccountId: 'sys_mint',
        destinationAccountId: 'alice_usd',
        asset: 'USD_CENT',
        amount: 1000,
        description: 'Initial deposit',
        actorUid: 'system',
        actorRole: 'system',
      });
      const dup = await ledger.postTransfer({
        reference: 'idem_deposit_1',
        sourceAccountId: 'sys_mint',
        destinationAccountId: 'alice_usd',
        asset: 'USD_CENT',
        amount: 1000,
        description: 'Duplicate replay',
        actorUid: 'system',
        actorRole: 'system',
      });
      expect(first.duplicate).toBe(false);
      expect(dup.duplicate).toBe(true);
      expect((await ledger.getBalance('alice_usd')).available).toBe(1000);

      // Inflight hold & void
      const holdToVoid = await ledger.postTransfer({
        reference: 'hold_void_1',
        sourceAccountId: 'alice_usd',
        destinationAccountId: 'hold_usd',
        asset: 'USD_CENT',
        amount: 400,
        description: 'Hold to void',
        inflight: true,
        actorUid: 'alice',
        actorRole: 'user',
      });
      expect((await ledger.getBalance('alice_usd')).available).toBe(600);
      expect((await ledger.getBalance('alice_usd')).heldOutgoing).toBe(400);
      expect((await ledger.getBalance('hold_usd')).pendingIncoming).toBe(400);

      await ledger.voidHold({
        transactionId: holdToVoid.transaction.id,
        reference: 'void_1',
        actorUid: 'admin_1',
        actorRole: 'admin',
        reason: 'Cancelled by user',
      });
      expect((await ledger.getBalance('alice_usd')).available).toBe(1000);
      expect((await ledger.getBalance('hold_usd')).pendingIncoming).toBe(0);

      // Reversal preserves original entry & adds compensating entry
      const rev = await ledger.reverseTransaction({
        transactionId: first.transaction.id,
        reference: 'rev_deposit_1',
        actorUid: 'admin_1',
        actorRole: 'admin',
        reason: 'Chargeback reversal',
      });
      expect(rev.transaction.parentTransactionId).toBe(first.transaction.id);
      expect((await ledger.getBalance('alice_usd')).available).toBe(0);

      const history = await ledger.listTransactionsForAccount('alice_usd');
      expect(history.length).toBeGreaterThanOrEqual(4);
      const audits = await ledger.listAuditLogs();
      expect(audits.some(a => a.action === 'ledger.transaction.reverse')).toBe(true);
      expect(audits.some(a => a.action === 'ledger.transfer.duplicate')).toBe(true);
      expect(await ledger.verifyDoubleEntryInvariant()).toEqual({ balanced: true, discrepancies: [] });
    });

    test('blocks cross-asset transfers (no implicit Diamond/currency conversion)', async () => {
      await ledger.ensureAccount({ id: 'rew', ownerUid: 'alice', domain: 'user_reward_diamonds', asset: 'NIX_REWARD_DIAMOND', allowOverdraft: true });
      await ledger.ensureAccount({ id: 'usd', ownerUid: 'alice', domain: 'user_wallet_usd', asset: 'USD_CENT' });
      await expect(
        ledger.postTransfer({
          reference: 'bad_cross_asset',
          sourceAccountId: 'rew',
          destinationAccountId: 'usd',
          asset: 'NIX_REWARD_DIAMOND',
          amount: 100,
          description: 'Invalid conversion',
          actorUid: 'alice',
          actorRole: 'user',
        })
      ).rejects.toThrow(/Cross-asset transfer blocked/);
    });

    test('BlnkHttpLedgerAdapter conforms to Blnk REST contract (mocked fetch)', async () => {
      const fetchMock = vi.fn().mockImplementation(async (url: string, init?: RequestInit) => {
        if (url.endsWith('/transactions') && init?.method === 'POST') {
          return {
            ok: true,
            status: 201,
            json: async () => ({ transaction_id: 'txn_blnk_001', status: 'INFLIGHT' }),
          };
        }
        if (url.includes('/transactions/inflight/txn_blnk_001') && init?.method === 'PUT') {
          return {
            ok: true,
            status: 200,
            json: async () => ({ transaction_id: 'txn_blnk_001', status: 'APPLIED' }),
          };
        }
        return { ok: true, status: 200, json: async () => ({}) };
      });

      const blnk = new BlnkHttpLedgerAdapter({
        baseUrl: 'http://127.0.0.1:5001',
        apiKey: 'test_blnk_key_only',
        ledgerId: 'ldg_preview_01',
        namespace: 'preview_blnk_contract',
        fetchImpl: fetchMock as any,
      });

      const created = await blnk.postTransfer({
        reference: 'ref_1',
        sourceAccountId: '@WorldUSD',
        destinationAccountId: 'bal_alice',
        asset: 'USD_CENT',
        amount: 999,
        description: 'Blnk contract hold',
        inflight: true,
        actorUid: 'system',
        actorRole: 'system',
      });
      expect(created.transaction.status).toBe('INFLIGHT');
      const sentBody = JSON.parse(String(fetchMock.mock.calls[0][1].body));
      expect(sentBody.reference).toBe('preview_blnk_contract:ref_1');
      expect(sentBody.inflight).toBe(true);
      expect(fetchMock.mock.calls[0][1].headers['X-Blnk-Key']).toBe('test_blnk_key_only');

      const committed = await blnk.commitHold({
        transactionId: created.transaction.id,
        reference: 'ref_commit_1',
        actorUid: 'admin',
        actorRole: 'admin',
      });
      expect(committed.transaction.status).toBe('APPLIED');
    });
  });

  // ------------------------------------------------------------------
  // B, C, D. WALLET, DIAMONDS & VIP/HOLDER
  // ------------------------------------------------------------------
  describe('B/C/D. Wallet Isolation, Diamond Separation & Prestige', () => {
    test('separates Reward vs Purchased Diamonds, blocks duplicate rewards & cash conversion, and computes VIP/Holder read-only', async () => {
      const r1 = await domain.grantRewardDiamonds({
        uid: 'alice',
        amount: 5,
        claimReference: 'daily_2026-12-26',
        reason: 'Daily activity reward',
      });
      const r2 = await domain.grantRewardDiamonds({
        uid: 'alice',
        amount: 5,
        claimReference: 'daily_2026-12-26',
        reason: 'Duplicate daily reward',
      });
      expect(r1.duplicate).toBe(false);
      expect(r2.duplicate).toBe(true);

      await domain.creditPurchasedDiamonds({
        uid: 'alice',
        amount: 5000,
        orderReference: 'ord_test_1',
        reason: 'Test Purchased Diamonds',
      });

      const beforeSpend = await domain.getWalletSummary({ callerUid: 'alice', targetUid: 'alice' });
      expect(beforeSpend.diamonds.reward).toBe(5);
      expect(beforeSpend.diamonds.purchased).toBe(5000);
      expect(beforeSpend.diamonds.cashConvertible).toBe(false);
      expect(beforeSpend.prestigePreview.holderLevel).toBeGreaterThanOrEqual(1);

      // Spend Purchased Diamonds toward VIP progression (Reward Diamonds excluded!)
      await domain.spendPurchasedDiamonds({
        uid: 'alice',
        amount: 5000,
        reference: 'gift_test_1',
        description: 'Test gift',
      });
      const afterSpend = await domain.getWalletSummary({ callerUid: 'alice', targetUid: 'alice' });
      expect(afterSpend.diamonds.reward).toBe(5);
      expect(afterSpend.diamonds.purchased).toBe(0);
      expect(afterSpend.prestigePreview.lifetimePurchasedDiamondsSpent).toBe(5000);
      expect(afterSpend.prestigePreview.vipTierId).not.toBe('none');

      // Unauthorized cash conversion & tier override blocked
      await expect(domain.attemptDiamondToCashConversion({ callerUid: 'alice', amount: 500 })).rejects.toThrow(/disabled/i);
      await expect(domain.attemptUserTierOverride({ callerUid: 'alice', targetTier: 'diamond_elite' })).rejects.toThrow(/Forbidden/i);

      // Cross-user wallet access denied
      await expect(domain.getWalletSummary({ callerUid: 'bob', targetUid: 'alice' })).rejects.toThrow(/Forbidden/i);
    });
  });

  // ------------------------------------------------------------------
  // E. CREATOR EARNINGS & WITHDRAWALS
  // ------------------------------------------------------------------
  describe('E. Creator Earnings & Payout Holds', () => {
    test('tracks pending -> approved -> held -> settled earnings and blocks below-threshold or duplicate payouts', async () => {
      await domain.recordCreatorPendingEarning({
        creatorUid: 'creator_1',
        amountUsdCents: 3000,
        reference: 'gift_rev_1',
        description: 'Eligible gifted share',
      });
      let summary = await domain.getWalletSummary({ callerUid: 'creator_1', targetUid: 'creator_1' });
      expect(summary.creatorEarningsUsdCents.pending).toBe(3000);
      expect(summary.creatorEarningsUsdCents.approved).toBe(0);

      await domain.approveCreatorPendingEarning({
        creatorUid: 'creator_1',
        amountUsdCents: 3000,
        reference: 'gift_rev_1',
        adminUid: 'admin_1',
      });

      // Below $25 minimum threshold rejected
      await expect(
        domain.requestCreatorWithdrawal({
          creatorUid: 'creator_1',
          amountUsdCents: 1000,
          idempotencyKey: 'wd_too_small',
        })
      ).rejects.toThrow(/Minimum withdrawal/);

      const wd1 = await domain.requestCreatorWithdrawal({
        creatorUid: 'creator_1',
        amountUsdCents: 2500,
        idempotencyKey: 'wd_ok_1',
      });
      const wdDup = await domain.requestCreatorWithdrawal({
        creatorUid: 'creator_1',
        amountUsdCents: 2500,
        idempotencyKey: 'wd_ok_1',
      });
      expect(wd1.duplicate).toBe(false);
      expect(wdDup.duplicate).toBe(true);

      summary = await domain.getWalletSummary({ callerUid: 'creator_1', targetUid: 'creator_1' });
      expect(summary.creatorEarningsUsdCents.approved).toBe(500);

      const s1 = await domain.settleCreatorWithdrawal({
        withdrawalId: wd1.withdrawal.id,
        adminUid: 'admin_1',
        externalPayoutRef: 'WIRE_PREVIEW_001',
      });
      const s2 = await domain.settleCreatorWithdrawal({
        withdrawalId: wd1.withdrawal.id,
        adminUid: 'admin_1',
        externalPayoutRef: 'WIRE_PREVIEW_001',
      });
      expect(s1.duplicate).toBe(false);
      expect(s2.duplicate).toBe(true);

      summary = await domain.getWalletSummary({ callerUid: 'creator_1', targetUid: 'creator_1' });
      expect(summary.creatorEarningsUsdCents.settledPaid).toBe(2500);
      expect(await ledger.verifyDoubleEntryInvariant()).toEqual({ balanced: true, discrepancies: [] });
    });
  });

  // ------------------------------------------------------------------
  // F. PADDLE BILLING v2 SANDBOX
  // ------------------------------------------------------------------
  describe('F. Paddle Billing v2 Sandbox Lifecycle & Reconciliation', () => {
    const secret = 'pdl_ntfset_preview_test_secret_2026';

    test('blocks live Paddle keys, environments, and URLs', () => {
      expect(() => assertPaddleSandboxConfig({ environment: 'production' })).toThrow(/blocked/i);
      expect(() => assertPaddleSandboxConfig({ apiBaseUrl: 'https://api.paddle.com' })).toThrow(/Sandbox/i);
      expect(() => assertPaddleSandboxConfig({ apiKey: 'pdl_live_secret_xyz' })).toThrow(/Live Paddle API key/i);
      expect(() =>
        assertPaddleSandboxConfig({
          environment: 'sandbox',
          apiBaseUrl: PADDLE_SANDBOX_API_BASE,
          apiKey: 'pdl_sdbx_apikey_test',
        })
      ).not.toThrow();
    });

    test('creates sandbox checkout transaction using sandbox-api.paddle.com', async () => {
      const fetchMock = vi.fn().mockResolvedValue({
        ok: true,
        status: 201,
        json: async () => ({
          data: { id: 'txn_sdbx_123', checkout: { url: 'https://sandbox-buy.paddle.com/checkout/txn_sdbx_123' } },
        }),
      });
      const res = await createPaddleSandboxCheckout({
        apiKey: 'pdl_sdbx_fake_test_key',
        priceId: 'pri_01sandbox_pro',
        uid: 'alice',
        planCode: 'nix_pro',
        fetchImpl: fetchMock as any,
      });
      expect(res.transactionId).toBe('txn_sdbx_123');
      expect(fetchMock.mock.calls[0][0]).toBe('https://sandbox-api.paddle.com/transactions');
      const body = JSON.parse(String(fetchMock.mock.calls[0][1].body));
      expect(body.custom_data.billing_domain).toBe('saas_subscription');
    });

    test('verifies Paddle-Signature and rejects tampered/expired signatures', () => {
      const raw = JSON.stringify({ event_id: 'evt_1', event_type: 'transaction.completed' });
      const nowMs = Date.now();
      const nowSec = Math.floor(nowMs / 1000);
      const validHeader = signPaddleBody(raw, secret, nowSec);

      expect(verifyPaddleWebhookSignature({ rawBody: raw, signatureHeader: validHeader, secretKey: secret, nowMs }).ok).toBe(true);
      expect(verifyPaddleWebhookSignature({ rawBody: `${raw} `, signatureHeader: validHeader, secretKey: secret, nowMs }).ok).toBe(false);
      expect(verifyPaddleWebhookSignature({ rawBody: raw, signatureHeader: signPaddleBody(raw, 'wrong_secret', nowSec), secretKey: secret, nowMs }).ok).toBe(false);
      expect(verifyPaddleWebhookSignature({ rawBody: raw, signatureHeader: signPaddleBody(raw, secret, nowSec - 999), secretKey: secret, nowMs }).ok).toBe(false);
    });

    test('handles activation, renewal, duplicate, out-of-order, failed payment, cancellation, refund & reconciles cleanly', async () => {
      // 1. Activate subscription
      await paddle.processVerifiedWebhookEvent({
        event_id: 'evt_sub_act_1',
        event_type: 'subscription.activated',
        occurred_at: '2026-12-26T10:00:00Z',
        data: {
          id: 'sub_001',
          customer_id: 'ctm_001',
          status: 'active',
          custom_data: { uid: 'alice', plan_code: 'pro_monthly' },
          items: [{ price: { id: 'pri_pro_monthly' } }],
          current_billing_period: { ends_at: '2027-01-26T10:00:00Z' },
        },
      });
      expect(paddle.getEntitlementForSubscription('sub_001')?.premiumAccessActive).toBe(true);

      // 2. Payment succeeded ($9.99 = 999 cents)
      await paddle.processVerifiedWebhookEvent({
        event_id: 'evt_tx_ok_1',
        event_type: 'transaction.completed',
        occurred_at: '2026-12-26T10:00:05Z',
        data: {
          id: 'txn_001',
          subscription_id: 'sub_001',
          currency_code: 'USD',
          details: { totals: { grand_total: '999' } },
          custom_data: { uid: 'alice' },
        },
      });

      // 3. Duplicate payment webhook ignored
      const dupTx = await paddle.processVerifiedWebhookEvent({
        event_id: 'evt_tx_ok_1',
        event_type: 'transaction.completed',
        occurred_at: '2026-12-26T10:00:06Z',
        data: {
          id: 'txn_001',
          subscription_id: 'sub_001',
          currency_code: 'USD',
          details: { totals: { grand_total: '999' } },
          custom_data: { uid: 'alice' },
        },
      });
      expect(dupTx.duplicate).toBe(true);

      // 4. Out-of-order older canceled event must NOT overwrite newer active event
      const ooo = await paddle.processVerifiedWebhookEvent({
        event_id: 'evt_ooo_old',
        event_type: 'subscription.canceled',
        occurred_at: '2026-12-26T09:00:00Z',
        data: { id: 'sub_001', status: 'canceled', custom_data: { uid: 'alice' } },
      });
      expect(ooo.outOfOrder).toBe(true);
      expect(paddle.getEntitlementForSubscription('sub_001')?.premiumAccessActive).toBe(true);

      // 5. Renewal payment ($9.99)
      await paddle.processVerifiedWebhookEvent({
        event_id: 'evt_tx_renew_2',
        event_type: 'transaction.completed',
        occurred_at: '2027-01-26T10:00:00Z',
        data: {
          id: 'txn_002',
          subscription_id: 'sub_001',
          currency_code: 'USD',
          details: { totals: { grand_total: '999' } },
          custom_data: { uid: 'alice' },
        },
      });

      // 6. Failed payment moves subscription to past_due (revokes active premium)
      await paddle.processVerifiedWebhookEvent({
        event_id: 'evt_tx_fail_3',
        event_type: 'transaction.payment_failed',
        occurred_at: '2027-02-26T10:00:00Z',
        data: {
          id: 'txn_003',
          subscription_id: 'sub_001',
          currency_code: 'USD',
          custom_data: { uid: 'alice' },
        },
      });
      expect(paddle.getEntitlementForSubscription('sub_001')?.status).toBe('past_due');
      expect(paddle.getEntitlementForSubscription('sub_001')?.premiumAccessActive).toBe(false);

      // 7. Refund adjustment ($9.99) and cancellation
      await paddle.processVerifiedWebhookEvent({
        event_id: 'evt_adj_ref_1',
        event_type: 'adjustment.created',
        occurred_at: '2027-02-27T10:00:00Z',
        data: {
          id: 'adj_001',
          action: 'refund',
          transaction_id: 'txn_002',
          subscription_id: 'sub_001',
          currency_code: 'USD',
          totals: { total: '999' },
          custom_data: { uid: 'alice' },
        },
      });
      expect(paddle.getEntitlementForSubscription('sub_001')?.status).toBe('canceled');

      // 8. Reconcile Paddle events against double-entry ledger (1998 gross - 999 refund = 999 net)
      const rec = await paddle.reconcileWithLedger();
      expect(rec).toEqual({
        expectedGrossCents: 1998,
        expectedRefundCents: 999,
        expectedNetCents: 999,
        ledgerRevenueNetCents: 999,
        ledgerRefundReserveCents: 999,
        balanced: true,
        doubleEntryBalanced: true,
      });

      // Ensure Paddle payments did NOT create or modify Diamonds
      const aliceWallet = await domain.getWalletSummary({ callerUid: 'alice', targetUid: 'alice' });
      expect(aliceWallet.diamonds.reward).toBe(0);
      expect(aliceWallet.diamonds.purchased).toBe(0);
    });
  });

  // ------------------------------------------------------------------
  // G. SECURITY HTTP ROUTE ENFORCEMENT
  // ------------------------------------------------------------------
  describe('G. HTTP Security & Authorization Gates', () => {
    let server: http.Server;
    let baseUrl = '';
    const webhookSecret = 'pdl_ntfset_route_test_secret';

    beforeEach(async () => {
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
        paddleWebhookSecret: webhookSecret,
        requireAuthUser: async (req, res) => {
          const h = String(req.headers.authorization || '');
          if (h === 'Bearer tok_alice') return { uid: 'alice', isAdmin: false };
          if (h === 'Bearer tok_bob') return { uid: 'bob', isAdmin: false };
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

    test('blocks unauthenticated (401), cross-user (403), forged balances (403), forged webhooks (401), and tier escalation (403)', async () => {
      expect((await fetch(`${baseUrl}/api/preview/financial/wallet/alice`)).status).toBe(401);
      expect(
        (await fetch(`${baseUrl}/api/preview/financial/wallet/alice`, { headers: { Authorization: 'Bearer tok_bob' } })).status
      ).toBe(403);
      expect(
        (
          await fetch(`${baseUrl}/api/preview/financial/wallet/alice/balance`, {
            method: 'POST',
            headers: { Authorization: 'Bearer tok_alice', 'Content-Type': 'application/json' },
            body: JSON.stringify({ purchased: 9999999 }),
          })
        ).status
      ).toBe(403);
      expect(
        (
          await fetch(`${baseUrl}/api/preview/financial/diamonds/convert-cash`, {
            method: 'POST',
            headers: { Authorization: 'Bearer tok_alice', 'Content-Type': 'application/json' },
            body: JSON.stringify({ amount: 5000 }),
          })
        ).status
      ).toBe(403);
      expect(
        (
          await fetch(`${baseUrl}/api/preview/financial/prestige/override`, {
            method: 'POST',
            headers: { Authorization: 'Bearer tok_alice', 'Content-Type': 'application/json' },
            body: JSON.stringify({ tier: 'diamond_elite' }),
          })
        ).status
      ).toBe(403);

      // Forged Paddle webhook rejected
      const payload = JSON.stringify({ event_id: 'evt_forged', event_type: 'transaction.completed', data: { details: { totals: { grand_total: '9999' } } } });
      expect(
        (
          await fetch(`${baseUrl}/api/preview/financial/paddle/webhook`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Paddle-Signature': 'ts=1;h1=deadbeef' },
            body: payload,
          })
        ).status
      ).toBe(401);

      // Valid signed Paddle webhook accepted
      const okPayload = JSON.stringify({
        event_id: 'evt_route_ok',
        event_type: 'subscription.activated',
        occurred_at: new Date().toISOString(),
        data: { id: 'sub_route_1', customer_id: 'ctm_route_1', status: 'active', custom_data: { uid: 'alice', plan_code: 'pro' } },
      });
      const okRes = await fetch(`${baseUrl}/api/preview/financial/paddle/webhook`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Paddle-Signature': signPaddleBody(okPayload, webhookSecret),
        },
        body: okPayload,
      });
      expect(okRes.status).toBe(200);

      const entRes = await fetch(`${baseUrl}/api/preview/financial/paddle/entitlements`, {
        headers: { Authorization: 'Bearer tok_alice' },
      });
      const entJson = await entRes.json();
      expect(entJson.entitlements).toHaveLength(1);
      expect(entJson.entitlements[0].premiumAccessActive).toBe(true);
    });
  });

  // ------------------------------------------------------------------
  // H. BLNK HTTP ADAPTER STAGE 2 HARDENED CONTRACT TESTS
  // ------------------------------------------------------------------
  describe('H. BlnkHttpLedgerAdapter Stage 2 Hardening (Mocked HTTP)', () => {
    const baseUrl = 'http://127.0.0.1:5001';
    const apiKey = 'test_blnk_stage2_key';
    const namespace = 'preview_blnk_s2';

    const jsonRes = (status: number, payload: any) => ({
      ok: status >= 200 && status < 300,
      status,
      json: async () => payload,
    });

    test('1. Bootstraps ledger via POST /ledgers once (single-flight), skips when ledgerId provided, and retries after error', async () => {
      let ledgerCalls = 0;
      const fetchMock = vi.fn().mockImplementation(async (url: string, init?: RequestInit) => {
        if (url === `${baseUrl}/ledgers` && init?.method === 'POST') {
          ledgerCalls += 1;
          if (ledgerCalls === 1) {
            return jsonRes(503, { error: 'Temporary Blnk unavailability' });
          }
          await new Promise(r => setTimeout(r, 10));
          return jsonRes(201, { ledger_id: 'ldg_boot_001' });
        }
        return jsonRes(200, {});
      });

      const blnk = new BlnkHttpLedgerAdapter({
        baseUrl,
        apiKey,
        namespace,
        ledgerName: 'NixTalk Preview Ledger',
        fetchImpl: fetchMock as any,
      });

      // First attempt fails transiently — promise must NOT stay poisoned
      await expect(blnk.ensureLedger()).rejects.toMatchObject({ statusCode: 503, code: 'blnk_api_error' });

      // Concurrent retry calls must issue only ONE additional POST /ledgers
      const [id1, id2, id3] = await Promise.all([
        blnk.ensureLedger(),
        blnk.ensureLedger(),
        blnk.ensureLedger(),
      ]);
      expect(id1).toBe('ldg_boot_001');
      expect(id2).toBe('ldg_boot_001');
      expect(id3).toBe('ldg_boot_001');
      expect(ledgerCalls).toBe(2);

      const secondCallInit = fetchMock.mock.calls[1][1] as RequestInit;
      expect((secondCallInit.headers as Record<string, string>)['X-Blnk-Key']).toBe(apiKey);
      expect(JSON.parse(String(secondCallInit.body))).toEqual({
        name: 'NixTalk Preview Ledger',
        meta_data: {
          namespace,
          environment: 'preview',
        },
      });

      // Missing ledger_id response rejected cleanly
      const badBlnk = new BlnkHttpLedgerAdapter({
        baseUrl,
        apiKey,
        namespace,
        fetchImpl: vi.fn().mockResolvedValue(jsonRes(201, {})) as any,
      });
      await expect(badBlnk.ensureLedger()).rejects.toMatchObject({ statusCode: 502, code: 'blnk_invalid_response' });

      // Pre-configured ledgerId skips POST /ledgers entirely
      const presetFetch = vi.fn();
      const presetBlnk = new BlnkHttpLedgerAdapter({
        baseUrl,
        apiKey,
        ledgerId: 'ldg_existing_99',
        namespace,
        fetchImpl: presetFetch as any,
      });
      expect(await presetBlnk.ensureLedger()).toBe('ldg_existing_99');
      expect(presetFetch).not.toHaveBeenCalled();
    });

    test('2. Maps internal sys_* accounts to @-prefixed overdraft accounts without creating regular /balances rows', async () => {
      const fetchMock = vi.fn().mockImplementation(async (url: string, init?: RequestInit) => {
        if (url === `${baseUrl}/transactions` && init?.method === 'POST') {
          return jsonRes(201, { transaction_id: 'txn_sys_1', status: 'APPLIED' });
        }
        if (url.startsWith(`${baseUrl}/balances/`) && (!init?.method || init.method === 'GET')) {
          return jsonRes(200, {
            balance_id: decodeURIComponent(url.split('/balances/')[1]),
            currency: 'USD_CENT',
            balance: -500,
            inflight_debit_balance: 0,
            inflight_credit_balance: 0,
            meta_data: { owner_uid: 'system', domain: 'paddle_settlement', allow_overdraft: true },
          });
        }
        return jsonRes(200, {});
      });

      const blnk = new BlnkHttpLedgerAdapter({
        baseUrl,
        apiKey,
        ledgerId: 'ldg_sys_01',
        namespace,
        fetchImpl: fetchMock as any,
      });

      const sysAcc = await blnk.ensureAccount({
        id: 'sys_paddle_clearing_USD_CENT',
        ownerUid: null,
        domain: 'paddle_settlement',
        asset: 'USD_CENT',
        allowOverdraft: true,
      });
      const expectedMapped = `@${namespace}_sys_paddle_clearing_USD_CENT`;
      expect(sysAcc.id).toBe(expectedMapped);
      expect(sysAcc.allowOverdraft).toBe(true);
      expect(blnk.getMappedBalanceId('sys_paddle_clearing_USD_CENT')).toBe(expectedMapped);
      // No POST /balances call should have occurred for internal sys_* accounts
      expect(fetchMock).not.toHaveBeenCalled();

      // Transfer from sys_* sets @-prefixed source and allow_overdraft: true
      await blnk.postTransfer({
        reference: 'ref_sys_credit',
        sourceAccountId: 'sys_paddle_clearing_USD_CENT',
        destinationAccountId: 'bln_user_001',
        asset: 'USD_CENT',
        amount: 500,
        description: 'System credit test',
        actorUid: 'system',
        actorRole: 'system',
      });
      const txInit = fetchMock.mock.calls[0][1] as RequestInit;
      const txBody = JSON.parse(String(txInit.body));
      expect(txBody.source).toBe(expectedMapped);
      expect(txBody.destination).toBe('bln_user_001');
      expect(txBody.allow_overdraft).toBe(true);
      expect((txInit.headers as Record<string, string>)['Idempotency-Key']).toBe(`${namespace}:ref_sys_credit`);

      // Transfer from regular user balance keeps allow_overdraft: false
      await blnk.postTransfer({
        reference: 'ref_user_debit',
        sourceAccountId: 'bln_user_001',
        destinationAccountId: 'bln_user_002',
        asset: 'USD_CENT',
        amount: 100,
        description: 'User transfer test',
        actorUid: 'alice',
        actorRole: 'user',
      });
      const userTxBody = JSON.parse(String((fetchMock.mock.calls[1][1] as RequestInit).body));
      expect(userTxBody.allow_overdraft).toBe(false);

      // getBalance resolves sys_* ID to encoded @-prefixed path
      const bal = await blnk.getBalance('sys_paddle_clearing_USD_CENT');
      expect(bal.posted).toBe(-500);
      expect(fetchMock.mock.calls[2][0]).toBe(`${baseUrl}/balances/${encodeURIComponent(expectedMapped)}`);
    });

    test('3. Sends refund description, meta_data, namespaced reference, Idempotency-Key, and handles duplicate refunds', async () => {
      let refundCalls = 0;
      const fetchMock = vi.fn().mockImplementation(async (url: string, init?: RequestInit) => {
        if (url === `${baseUrl}/refund-transaction/txn_orig_77` && init?.method === 'POST') {
          refundCalls += 1;
          return jsonRes(200, {
            transaction_id: 'txn_refund_77',
            status: 'APPLIED',
            duplicate: refundCalls > 1,
            source: 'bln_dest',
            destination: 'bln_src',
            currency: 'USD_CENT',
            amount: 999,
          });
        }
        return jsonRes(200, {});
      });

      const blnk = new BlnkHttpLedgerAdapter({
        baseUrl,
        apiKey,
        ledgerId: 'ldg_ref_01',
        namespace,
        fetchImpl: fetchMock as any,
      });

      const first = await blnk.reverseTransaction({
        transactionId: 'txn_orig_77',
        reference: 'refund_order_77',
        actorUid: 'admin_qa',
        actorRole: 'admin',
        reason: 'Customer requested cancellation',
        description: 'Full refund for order 77',
        metadata: { ticketId: 'SUP-77' },
      });
      expect(first.duplicate).toBe(false);
      expect(first.transaction.id).toBe('txn_refund_77');
      expect(first.transaction.parentTransactionId).toBe('txn_orig_77');
      expect(first.transaction.postings).toEqual([
        { sourceAccountId: 'bln_dest', destinationAccountId: 'bln_src', asset: 'USD_CENT', amount: 999 },
      ]);

      const refundInit = fetchMock.mock.calls[0][1] as RequestInit;
      const headers = refundInit.headers as Record<string, string>;
      expect(headers['X-Blnk-Key']).toBe(apiKey);
      expect(headers['Idempotency-Key']).toBe(`${namespace}:refund_order_77`);
      expect(JSON.parse(String(refundInit.body))).toEqual({
        reference: `${namespace}:refund_order_77`,
        description: 'Full refund for order 77',
        meta_data: {
          original_transaction_id: 'txn_orig_77',
          idempotency_reference: `${namespace}:refund_order_77`,
          actor_uid: 'admin_qa',
          actor_role: 'admin',
          reason: 'Customer requested cancellation',
          ticketId: 'SUP-77',
        },
      });

      // Replayed refund propagates duplicate: true
      const replay = await blnk.reverseTransaction({
        transactionId: 'txn_orig_77',
        reference: 'refund_order_77',
        actorUid: 'admin_qa',
        actorRole: 'admin',
        reason: 'Customer requested cancellation',
      });
      expect(replay.duplicate).toBe(true);

      // Missing transactionId rejected before network call
      await expect(
        blnk.reverseTransaction({
          transactionId: '',
          reference: 'refund_bad',
          actorUid: 'admin_qa',
          actorRole: 'admin',
          reason: 'Invalid',
        })
      ).rejects.toMatchObject({ statusCode: 400, code: 'invalid_transaction_id' });
    });

    test('4. Implements listTransactionsForAccount via POST /search/transactions and isolates audit storage', async () => {
      const fetchMock = vi.fn().mockImplementation(async (url: string, init?: RequestInit) => {
        if (url === `${baseUrl}/search/transactions` && init?.method === 'POST') {
          return jsonRes(200, {
            hits: [
              {
                document: {
                  transaction_id: 'tx_old',
                  reference: `${namespace}:ref_old`,
                  status: 'APPLIED',
                  source: 'bln_alice',
                  destination: 'bln_bob',
                  amount: 200,
                  currency: 'USD_CENT',
                  description: 'Older transfer',
                  created_at: '2026-12-25T10:00:00Z',
                  meta_data: { actor_uid: 'alice', actor_role: 'user' },
                },
              },
              {
                document: {
                  transaction_id: 'tx_new',
                  reference: `${namespace}:ref_new`,
                  status: 'APPLIED',
                  source: 'bln_sys',
                  destination: 'bln_alice',
                  amount: 500,
                  currency: 'USD_CENT',
                  description: 'Newer credit',
                  created_at: '2026-12-26T10:00:00Z',
                  meta_data: { actor_uid: 'system', actor_role: 'system' },
                },
              },
              {
                document: {
                  transaction_id: 'tx_other_ns',
                  reference: 'other_ns:ref_leak',
                  status: 'APPLIED',
                  source: 'bln_alice',
                  destination: 'bln_bob',
                  amount: 999,
                  currency: 'USD_CENT',
                  created_at: '2026-12-26T11:00:00Z',
                },
              },
              {
                document: {
                  transaction_id: 'tx_unrelated',
                  reference: `${namespace}:ref_unrelated`,
                  status: 'APPLIED',
                  source: 'bln_carol',
                  destination: 'bln_dave',
                  amount: 100,
                  currency: 'USD_CENT',
                  created_at: '2026-12-26T12:00:00Z',
                },
              },
            ],
          });
        }
        return jsonRes(200, {});
      });

      const memAuditBlnk = new BlnkHttpLedgerAdapter({
        baseUrl,
        apiKey,
        ledgerId: 'ldg_search_01',
        namespace,
        maxAuditBufferSize: 2,
        fetchImpl: fetchMock as any,
      });
      expect(memAuditBlnk.auditStorageMode).toBe('isolated_memory_buffer');

      const txs = await memAuditBlnk.listTransactionsForAccount('bln_alice', 10);
      expect(txs.map(t => t.id)).toEqual(['tx_new', 'tx_old']);
      expect(txs[0].reference).toBe('ref_new');
      expect(txs[1].reference).toBe('ref_old');
      expect(JSON.parse(String((fetchMock.mock.calls[0][1] as RequestInit).body))).toEqual({
        q: 'bln_alice',
        query_by: 'source,destination',
        per_page: 10,
        sort_by: 'created_at:desc',
      });

      // Bounded isolated memory audit buffer retains latest entries and tags storage mode
      await memAuditBlnk.recordAudit({ action: 'a1', actorUid: 'u1', actorRole: 'user', targetUid: 'alice', outcome: 'success' });
      await memAuditBlnk.recordAudit({ action: 'a2', actorUid: 'u1', actorRole: 'user', targetUid: 'bob', outcome: 'success' });
      await memAuditBlnk.recordAudit({ action: 'a3', actorUid: 'u1', actorRole: 'user', targetUid: 'alice', outcome: 'denied' });
      const recent = await memAuditBlnk.listAuditLogs();
      expect(recent.map(a => a.action)).toEqual(['a3', 'a2']);
      expect(recent[0].metadata?.audit_storage).toBe('isolated_memory_buffer');
      const aliceOnly = await memAuditBlnk.listAuditLogs({ targetUid: 'alice' });
      expect(aliceOnly.map(a => a.action)).toEqual(['a3']);

      // Injectable external audit store
      const stored: any[] = [];
      const customStore: BlnkAuditStore = {
        record: async entry => {
          stored.push(entry);
          return entry;
        },
        list: async filter => stored.filter(e => !filter?.action || e.action === filter.action),
      };
      const extAuditBlnk = new BlnkHttpLedgerAdapter({
        baseUrl,
        apiKey,
        ledgerId: 'ldg_search_01',
        namespace,
        auditStore: customStore,
        fetchImpl: fetchMock as any,
      });
      expect(extAuditBlnk.auditStorageMode).toBe('external_store');
      await extAuditBlnk.recordAudit({ action: 'ext.test', actorUid: 'admin', actorRole: 'admin', outcome: 'success' });
      expect((await extAuditBlnk.listAuditLogs({ action: 'ext.test' }))).toHaveLength(1);
    });

    test('5. Prevents duplicate Blnk balances via cache, single-flight coalescing, and POST /search/balances lookup', async () => {
      let createCalls = 0;
      let searchCalls = 0;
      const balancesDb = new Map<string, any>();

      const fetchMock = vi.fn().mockImplementation(async (url: string, init?: RequestInit) => {
        if (url === `${baseUrl}/ledgers` && init?.method === 'POST') {
          return jsonRes(201, { ledger_id: 'ldg_dedupe_01' });
        }
        if (url === `${baseUrl}/search/balances` && init?.method === 'POST') {
          searchCalls += 1;
          const { q } = JSON.parse(String(init.body));
          const hits = Array.from(balancesDb.values())
            .filter(b => b.meta_data?.external_id === q)
            .map(document => ({ document }));
          return jsonRes(200, { hits });
        }
        if (url === `${baseUrl}/balances` && init?.method === 'POST') {
          createCalls += 1;
          await new Promise(r => setTimeout(r, 10));
          const body = JSON.parse(String(init.body));
          const balanceId = `bln_created_${createCalls}`;
          const rec = {
            balance_id: balanceId,
            ledger_id: body.ledger_id,
            currency: body.currency,
            balance: 0,
            inflight_debit_balance: 0,
            inflight_credit_balance: 0,
            meta_data: body.meta_data,
          };
          balancesDb.set(balanceId, rec);
          return jsonRes(201, rec);
        }
        if (url.startsWith(`${baseUrl}/balances/`) && (!init?.method || init.method === 'GET')) {
          const id = decodeURIComponent(url.split('/balances/')[1]);
          const rec = balancesDb.get(id);
          return rec ? jsonRes(200, rec) : jsonRes(404, { error: 'Not found' });
        }
        return jsonRes(200, {});
      });

      const blnk1 = new BlnkHttpLedgerAdapter({
        baseUrl,
        apiKey,
        namespace,
        fetchImpl: fetchMock as any,
      });

      // Concurrent ensureAccount calls coalesce into ONE POST /balances
      const [a1, a2, a3] = await Promise.all([
        blnk1.ensureAccount({ id: 'usr_alice_wallet_usd', ownerUid: 'alice', domain: 'user_wallet_usd', asset: 'USD_CENT' }),
        blnk1.ensureAccount({ id: 'usr_alice_wallet_usd', ownerUid: 'alice', domain: 'user_wallet_usd', asset: 'USD_CENT' }),
        blnk1.ensureAccount({ id: 'usr_alice_wallet_usd', ownerUid: 'alice', domain: 'user_wallet_usd', asset: 'USD_CENT' }),
      ]);
      expect(a1.id).toBe('bln_created_1');
      expect(a2.id).toBe('bln_created_1');
      expect(a3.id).toBe('bln_created_1');
      expect(createCalls).toBe(1);
      expect(searchCalls).toBe(1);

      // Repeated call uses cache (GET /balances/:id) and does NOT create a duplicate
      const repeat = await blnk1.ensureAccount({
        id: 'usr_alice_wallet_usd',
        ownerUid: 'alice',
        domain: 'user_wallet_usd',
        asset: 'USD_CENT',
      });
      expect(repeat.id).toBe('bln_created_1');
      expect(createCalls).toBe(1);

      // Incompatible asset/domain on cached balance throws 409 account_conflict
      await expect(
        blnk1.ensureAccount({
          id: 'usr_alice_wallet_usd',
          ownerUid: 'alice',
          domain: 'user_wallet_usd',
          asset: 'PKR_PAISA',
        })
      ).rejects.toMatchObject({ statusCode: 409, code: 'account_conflict' });

      // Fresh adapter instance (simulating restart) discovers existing balance via POST /search/balances
      const blnk2 = new BlnkHttpLedgerAdapter({
        baseUrl,
        apiKey,
        ledgerId: 'ldg_dedupe_01',
        namespace,
        fetchImpl: fetchMock as any,
      });
      const rediscovered = await blnk2.ensureAccount({
        id: 'usr_alice_wallet_usd',
        ownerUid: 'alice',
        domain: 'user_wallet_usd',
        asset: 'USD_CENT',
      });
      expect(rediscovered.id).toBe('bln_created_1');
      expect(createCalls).toBe(1);
      expect(searchCalls).toBe(2);

      // Stale cached balance returning 404 is evicted and cleanly recreated
      balancesDb.delete('bln_created_1');
      const recreated = await blnk1.ensureAccount({
        id: 'usr_alice_wallet_usd',
        ownerUid: 'alice',
        domain: 'user_wallet_usd',
        asset: 'USD_CENT',
      });
      expect(recreated.id).toBe('bln_created_2');
      expect(createCalls).toBe(2);
    });

    test('6. Enforces request timeouts (504), handles network/API errors, and verifies duplicate transfer idempotency', async () => {
      // Invalid timeout rejected immediately
      expect(
        () => new BlnkHttpLedgerAdapter({ baseUrl, apiKey, namespace, timeoutMs: 0 })
      ).toThrow(/timeoutMs/);

      // Hung request times out via AbortSignal -> 504 blnk_timeout
      const hangingFetch = vi.fn().mockImplementation(async (_url: string, init?: RequestInit) => {
        return new Promise((_resolve, reject) => {
          init?.signal?.addEventListener('abort', () => {
            const err = new Error('The operation was aborted');
            err.name = 'AbortError';
            reject(err);
          });
        });
      });
      const slowBlnk = new BlnkHttpLedgerAdapter({
        baseUrl,
        apiKey,
        ledgerId: 'ldg_timeout_01',
        namespace,
        timeoutMs: 25,
        fetchImpl: hangingFetch as any,
      });
      await expect(slowBlnk.getAccount('bln_slow')).rejects.toMatchObject({
        statusCode: 504,
        code: 'blnk_timeout',
      });
      expect(hangingFetch.mock.calls[0][1].signal).toBeInstanceOf(AbortSignal);

      // Network failure -> 502 blnk_network_error
      const netErrBlnk = new BlnkHttpLedgerAdapter({
        baseUrl,
        apiKey,
        ledgerId: 'ldg_err_01',
        namespace,
        fetchImpl: vi.fn().mockRejectedValue(new TypeError('fetch failed: ECONNREFUSED')) as any,
      });
      await expect(netErrBlnk.getAccount('bln_down')).rejects.toMatchObject({
        statusCode: 502,
        code: 'blnk_network_error',
      });

      // API 401 error propagates cleanly with status code and message
      const authErrBlnk = new BlnkHttpLedgerAdapter({
        baseUrl,
        apiKey: 'wrong_key',
        ledgerId: 'ldg_err_01',
        namespace,
        fetchImpl: vi.fn().mockResolvedValue(jsonRes(401, { message: 'Invalid X-Blnk-Key' })) as any,
      });
      await expect(authErrBlnk.getAccount('bln_auth')).rejects.toMatchObject({
        statusCode: 401,
        code: 'blnk_api_error',
        message: 'Invalid X-Blnk-Key',
      });

      // Duplicate transaction response surfaced cleanly with Idempotency-Key
      const dupFetch = vi.fn().mockResolvedValue(
        jsonRes(200, { transaction_id: 'txn_idem_1', status: 'APPLIED', duplicate: true })
      );
      const idemBlnk = new BlnkHttpLedgerAdapter({
        baseUrl,
        apiKey,
        ledgerId: 'ldg_idem_01',
        namespace,
        fetchImpl: dupFetch as any,
      });
      const dupRes = await idemBlnk.postTransfer({
        reference: 'idem_key_99',
        sourceAccountId: '@WorldUSD',
        destinationAccountId: 'bln_alice',
        asset: 'USD_CENT',
        amount: 250,
        description: 'Duplicate replay test',
        actorUid: 'system',
        actorRole: 'system',
      });
      expect(dupRes.duplicate).toBe(true);
      expect(dupRes.transaction.id).toBe('txn_idem_1');
      expect((dupFetch.mock.calls[0][1].headers as Record<string, string>)['Idempotency-Key']).toBe(
        `${namespace}:idem_key_99`
      );
    });
  });
});
