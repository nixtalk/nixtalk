import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { BlnkHttpLedgerAdapter } from '../ledgerAdapter';
import { startTestApp } from './testApp';

const baseUrl = process.env.BLNK_API_URL || 'http://127.0.0.1:5001';
const apiKey = process.env.BLNK_API_KEY || '';
const namespace = `test_live_dp_${Date.now()}`;

/**
 * Real HTTP tests against a running Blnk server for the Diamond purchase flow.
 * Opt in with BLNK_LIVE_TEST=true. Every run uses its own isolated namespace.
 */
describe.skipIf(process.env.BLNK_LIVE_TEST !== 'true')(
  'LIVE: NixTalk Diamond purchases with a real Blnk server',
  () => {
    const ledger = new BlnkHttpLedgerAdapter({ baseUrl, apiKey });
    let app: Awaited<ReturnType<typeof startTestApp>>;
    let sequence = 0;

    const account = async (uid: string, kind = 'purchased_diamonds') =>
      (await app.call('GET', '/accounts', uid)).body.accounts.find((item: any) => item.kind === kind);

    beforeAll(async () => {
      vi.spyOn(console, 'info').mockImplementation(() => {});
      vi.spyOn(console, 'error').mockImplementation(() => {});
      app = await startTestApp(ledger, { namespace });
    });

    afterAll(async () => {
      await app?.stop();
      vi.restoreAllMocks();
    });

    it('credits purchased Diamonds once, even if the webhook repeats or arrives twice at the same time', async () => {
      const order = (
        await app.call(
          'POST',
          '/purchases/checkout',
          'live_buyer_success',
          { packageId: 'pkg_starter_100' },
          `idem-live-success-${++sequence}`
        )
      ).body.order;
      expect(order.status).toBe('pending_payment');
      expect(order.totalDiamonds).toBe(100);
      expect(order.amountMinor).toBe(99);

      const event = {
        eventId: `evt_live_success_${Date.now()}_${++sequence}`,
        type: 'payment_succeeded' as const,
        orderId: order.id,
        currency: 'USD',
        amountMinor: 99,
      };

      // Arrives twice concurrently
      const [first, second] = await Promise.all([
        app.sendPurchaseWebhook(event),
        app.sendPurchaseWebhook(event),
      ]);

      expect(first.status).toBe(200);
      expect(second.status).toBe(200);
      const duplicates = [first.body.duplicate, second.body.duplicate];
      expect(duplicates.filter(d => !d)).toHaveLength(1);
      expect(duplicates.filter(d => d)).toHaveLength(1);

      // Repeats sequentially
      const third = await app.sendPurchaseWebhook(event);
      expect(third.status).toBe(200);
      expect(third.body.duplicate).toBe(true);
      expect(third.body.order.status).toBe('paid');

      const userAccount = await account('live_buyer_success');
      expect(userAccount.balance).toBe(100);
      expect(userAccount.available).toBe(100);
    });

    it('reverses the credit once on a full refund, even on repeated webhooks', async () => {
      const order = (
        await app.call(
          'POST',
          '/purchases/checkout',
          'live_buyer_refund',
          { packageId: 'pkg_starter_100' },
          `idem-live-ref-${++sequence}`
        )
      ).body.order;

      await app.sendPurchaseWebhook({
        eventId: `evt_live_ref_paid_${++sequence}`,
        type: 'payment_succeeded',
        orderId: order.id,
        currency: 'USD',
        amountMinor: 99,
      });

      expect((await account('live_buyer_refund')).balance).toBe(100);

      const refundEvent = {
        eventId: `evt_live_ref_evt_${++sequence}`,
        type: 'payment_refunded' as const,
        orderId: order.id,
        currency: 'USD',
        refundAmountMinor: 99,
      };

      const refundRes = await app.sendPurchaseWebhook(refundEvent);
      expect(refundRes.status).toBe(200);
      expect(refundRes.body.received).toBe(true);
      expect(refundRes.body.duplicate).toBe(false);
      expect(refundRes.body.order.status).toBe('refunded');
      expect(refundRes.body.order.refundedAmountMinor).toBe(99);

      // Ledger reversed once
      expect((await account('live_buyer_refund')).balance).toBe(0);

      // Duplicate refund webhook returns duplicate: true and leaves balance at 0
      const repeatRes = await app.sendPurchaseWebhook(refundEvent);
      expect(repeatRes.status).toBe(200);
      expect(repeatRes.body.received).toBe(true);
      expect(repeatRes.body.duplicate).toBe(true);
      expect((await account('live_buyer_refund')).balance).toBe(0);
    });

    it('reverses the credit once on a full chargeback, even on repeated webhooks', async () => {
      const order = (
        await app.call(
          'POST',
          '/purchases/checkout',
          'live_buyer_cb',
          { packageId: 'pkg_starter_100' },
          `idem-live-cb-${++sequence}`
        )
      ).body.order;

      await app.sendPurchaseWebhook({
        eventId: `evt_live_cb_paid_${++sequence}`,
        type: 'payment_succeeded',
        orderId: order.id,
        currency: 'USD',
        amountMinor: 99,
      });

      expect((await account('live_buyer_cb')).balance).toBe(100);

      const chargebackEvent = {
        eventId: `evt_live_cb_evt_${++sequence}`,
        type: 'payment_chargeback' as const,
        orderId: order.id,
        currency: 'USD',
        refundAmountMinor: 99,
        reason: 'Fraud dispute',
      };

      const cbRes = await app.sendPurchaseWebhook(chargebackEvent);
      expect(cbRes.status).toBe(200);
      expect(cbRes.body.received).toBe(true);
      expect(cbRes.body.duplicate).toBe(false);
      expect(cbRes.body.order.status).toBe('chargeback');
      expect(cbRes.body.order.refundedAmountMinor).toBe(99);

      // Ledger reversed once
      expect((await account('live_buyer_cb')).balance).toBe(0);

      // Duplicate chargeback webhook
      const repeatRes = await app.sendPurchaseWebhook(chargebackEvent);
      expect(repeatRes.status).toBe(200);
      expect(repeatRes.body.received).toBe(true);
      expect(repeatRes.body.duplicate).toBe(true);
      expect((await account('live_buyer_cb')).balance).toBe(0);
    });

    it('places a refund on review hold when Diamonds are already spent, with no ledger change', async () => {
      const order = (
        await app.call(
          'POST',
          '/purchases/checkout',
          'live_buyer_spent',
          { packageId: 'pkg_starter_100' },
          `idem-live-spent-${++sequence}`
        )
      ).body.order;

      await app.sendPurchaseWebhook({
        eventId: `evt_live_spent_paid_${++sequence}`,
        type: 'payment_succeeded',
        orderId: order.id,
        currency: 'USD',
        amountMinor: 99,
      });

      expect((await account('live_buyer_spent')).balance).toBe(100);

      // Spend 10 Diamonds on a gift (gift_heart = 10 NTPD)
      const giftRes = await app.call(
        'POST',
        '/gifts',
        'live_buyer_spent',
        { recipientUid: 'live_recipient_1', giftId: 'gift_heart', quantity: 1, contextType: 'user_profile' },
        `idem-live-spent-gift-${++sequence}`
      );
      expect(giftRes.status).toBe(200);
      expect((await account('live_buyer_spent')).balance).toBe(90);

      const refundRes = await app.sendPurchaseWebhook({
        eventId: `evt_live_spent_refund_${++sequence}`,
        type: 'payment_refunded',
        orderId: order.id,
        currency: 'USD',
        refundAmountMinor: 99,
      });

      expect(refundRes.status).toBe(200);
      expect(refundRes.body.received).toBe(true);
      expect(refundRes.body.order.status).toBe('refund_requires_review');
      expect(refundRes.body.order.reviewReason).toBe('diamonds_already_spent');
      expect(refundRes.body.order.refundedAmountMinor).toBeUndefined();
      expect(refundRes.body.order.refundNotices).toHaveLength(1);
      expect(refundRes.body.order.refundNotices[0].amountMinor).toBe(99);

      // Crucial: No ledger change! Buyer balance remains exactly 90
      expect((await account('live_buyer_spent')).balance).toBe(90);
    });

    it('places a partial refund on review hold, with no ledger change', async () => {
      const order = (
        await app.call(
          'POST',
          '/purchases/checkout',
          'live_buyer_partial',
          { packageId: 'pkg_basic_500' },
          `idem-live-part-${++sequence}`
        )
      ).body.order;

      await app.sendPurchaseWebhook({
        eventId: `evt_live_part_paid_${++sequence}`,
        type: 'payment_succeeded',
        orderId: order.id,
        currency: 'USD',
        amountMinor: 399,
      });

      expect((await account('live_buyer_partial')).balance).toBe(525);

      const partialRes = await app.sendPurchaseWebhook({
        eventId: `evt_live_part_refund_${++sequence}`,
        type: 'payment_refunded',
        orderId: order.id,
        currency: 'USD',
        refundAmountMinor: 150,
      });

      expect(partialRes.status).toBe(200);
      expect(partialRes.body.received).toBe(true);
      expect(partialRes.body.order.status).toBe('refund_requires_review');
      expect(partialRes.body.order.reviewReason).toBe('partial_refund_requires_review');
      expect(partialRes.body.order.refundedAmountMinor).toBeUndefined();
      expect(partialRes.body.order.refundNotices).toHaveLength(1);
      expect(partialRes.body.order.refundNotices[0].amountMinor).toBe(150);

      // Crucial: No ledger change! Buyer balance remains exactly 525
      expect((await account('live_buyer_partial')).balance).toBe(525);
    });

    it('rejects a wrong amount or wrong currency, with no ledger change', async () => {
      const order = (
        await app.call(
          'POST',
          '/purchases/checkout',
          'live_buyer_wrong',
          { packageId: 'pkg_starter_100' },
          `idem-live-wrong-${++sequence}`
        )
      ).body.order;

      // 1. Wrong payment amount
      const wrongAmt = await app.sendPurchaseWebhook({
        eventId: `evt_live_wrong_amt_${++sequence}`,
        type: 'payment_succeeded',
        orderId: order.id,
        currency: 'USD',
        amountMinor: 50,
      });
      expect(wrongAmt.status).toBe(400);
      expect(wrongAmt.body.code).toBe('amount_mismatch');
      expect((await account('live_buyer_wrong'))?.balance ?? 0).toBe(0);

      // 2. Wrong payment currency
      const wrongCurr = await app.sendPurchaseWebhook({
        eventId: `evt_live_wrong_curr_${++sequence}`,
        type: 'payment_succeeded',
        orderId: order.id,
        currency: 'EUR',
        amountMinor: 99,
      });
      expect(wrongCurr.status).toBe(400);
      expect(wrongCurr.body.code).toBe('currency_mismatch');
      expect((await account('live_buyer_wrong'))?.balance ?? 0).toBe(0);

      // Now pay legitimately
      const payRes = await app.sendPurchaseWebhook({
        eventId: `evt_live_wrong_ok_${++sequence}`,
        type: 'payment_succeeded',
        orderId: order.id,
        currency: 'USD',
        amountMinor: 99,
      });
      expect(payRes.status).toBe(200);
      expect((await account('live_buyer_wrong')).balance).toBe(100);

      // 3. Wrong refund currency
      const wrongRefundCurr = await app.sendPurchaseWebhook({
        eventId: `evt_live_ref_wrong_curr_${++sequence}`,
        type: 'payment_refunded',
        orderId: order.id,
        currency: 'EUR',
        refundAmountMinor: 99,
      });
      expect(wrongRefundCurr.status).toBe(400);
      expect(wrongRefundCurr.body.code).toBe('currency_mismatch');
      expect((await account('live_buyer_wrong')).balance).toBe(100);

      // 4. Over-refund amount (> order total)
      const overRefundAmt = await app.sendPurchaseWebhook({
        eventId: `evt_live_ref_over_amt_${++sequence}`,
        type: 'payment_refunded',
        orderId: order.id,
        currency: 'USD',
        refundAmountMinor: 500,
      });
      expect(overRefundAmt.status).toBe(400);
      expect(overRefundAmt.body.code).toBe('refund_exceeds_order');
      expect((await account('live_buyer_wrong')).balance).toBe(100);

      // 5. Missing refund amount
      const noRefundAmt = await app.sendPurchaseWebhook({
        eventId: `evt_live_ref_no_amt_${++sequence}`,
        type: 'payment_refunded',
        orderId: order.id,
        currency: 'USD',
      });
      expect(noRefundAmt.status).toBe(400);
      expect(noRefundAmt.body.code).toBe('invalid_amount');
      expect((await account('live_buyer_wrong')).balance).toBe(100);
    });

    it('reconciles all accounts and confirms double-entry sum to zero', async () => {
      const report = (await app.call('GET', '/admin/reconciliation', 'admin_user')).body;
      expect(report.issues).toEqual([]);
      expect(report).toMatchObject({
        balanced: true,
        currencyTotals: { NTPD: 0 },
      });
      expect(report.transactionsChecked).toBeGreaterThan(0);
    });
  }
);
