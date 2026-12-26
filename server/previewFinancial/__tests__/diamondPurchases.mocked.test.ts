import fs from 'fs/promises';
import os from 'os';
import path from 'path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AuditTrail } from '../auditLog';
import { FileDiamondOrderStore } from '../diamondOrderStore';
import { DiamondPurchaseService } from '../diamondPurchaseService';
import { FinancialDomainService } from '../domainService';
import { createKeyedLock } from '../keyedLock';
import { DEFAULT_ECONOMY_CONFIG } from '../../../src/lib/economyConfig';
import { FakeLedger } from './fakeLedger';
import { startTestApp } from './testApp';

describe('MOCKED: preview Diamond purchases and webhooks', () => {
  let ledger: FakeLedger;
  let app: Awaited<ReturnType<typeof startTestApp>>;
  let dataDir: string;

  beforeEach(async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    ledger = new FakeLedger();
    dataDir = await fs.mkdtemp(path.join(os.tmpdir(), 'nt-purchase-test-'));
    app = await startTestApp(ledger, { dataDir, keepDir: true });
  });

  afterEach(async () => {
    await app.stop();
    await fs.rm(dataDir, { recursive: true, force: true });
    vi.restoreAllMocks();
  });

  it('requires authentication and isolates orders per user (admin can inspect)', async () => {
    expect((await app.call('POST', '/purchases/checkout', null, { packageId: 'pkg_starter_100' }, 'idem-auth-1')).status).toBe(401);
    expect((await app.call('GET', '/purchases/orders', null)).status).toBe(401);

    const created = await app.call('POST', '/purchases/checkout', 'alice', { packageId: 'pkg_starter_100' }, 'idem-owner-1');
    expect(created.status).toBe(200);
    const orderId = created.body.order.id;

    expect((await app.call('GET', '/purchases/orders', 'bob')).body.orders).toEqual([]);
    expect((await app.call('GET', `/purchases/orders/${orderId}`, 'bob')).status).toBe(404);
    expect((await app.call('GET', `/purchases/orders/${orderId}`, 'alice')).status).toBe(200);
    expect((await app.call('GET', `/purchases/orders/${orderId}`, 'admin_user')).status).toBe(200);
  });

  it('enforces idempotency and rejects conflicting payloads under the same key', async () => {
    const first = await app.call(
      'POST',
      '/purchases/checkout',
      'alice',
      { packageId: 'pkg_basic_500', provider: 'stripe', currency: 'USD' },
      'idem-checkout-1'
    );
    expect(first.status).toBe(200);
    expect(first.body.replayed).toBe(false);
    expect(first.body.order).toMatchObject({
      packageId: 'pkg_basic_500',
      amountMinor: 399,
      diamonds: 500,
      bonusDiamonds: 25,
      totalDiamonds: 525,
      status: 'pending_payment',
    });

    const replay = await app.call(
      'POST',
      '/purchases/checkout',
      'alice',
      { packageId: 'pkg_basic_500', provider: 'stripe', currency: 'USD' },
      'idem-checkout-1'
    );
    expect(replay.status).toBe(200);
    expect(replay.body.replayed).toBe(true);
    expect(replay.body.order.id).toBe(first.body.order.id);

    const conflict = await app.call(
      'POST',
      '/purchases/checkout',
      'alice',
      { packageId: 'pkg_starter_100', provider: 'stripe', currency: 'USD' },
      'idem-checkout-1'
    );
    expect(conflict.status).toBe(409);
    expect(conflict.body.code).toBe('idempotency_conflict');
  });

  it('blocks Paddle for virtual Diamonds, blocks PKR by default, and rejects tampered price or quantity', async () => {
    const paddleAttempt = await app.call(
      'POST',
      '/purchases/checkout',
      'alice',
      { packageId: 'pkg_starter_100', provider: 'paddle' },
      'idem-paddle-block-1'
    );
    expect([paddleAttempt.status, paddleAttempt.body.code]).toEqual([403, 'paddle_virtual_currency_prohibited']);

    const paddleSandboxAttempt = await app.call(
      'POST',
      '/purchases/checkout',
      'alice',
      { packageId: 'pkg_starter_100', provider: 'paddle_sandbox' },
      'idem-paddle-block-2'
    );
    expect([paddleSandboxAttempt.status, paddleSandboxAttempt.body.code]).toEqual([403, 'paddle_virtual_currency_prohibited']);

    const pkrAttempt = await app.call(
      'POST',
      '/purchases/checkout',
      'alice',
      { packageId: 'pkg_starter_100', provider: 'payfast', currency: 'PKR' },
      'idem-pkr-block-1'
    );
    expect([pkrAttempt.status, pkrAttempt.body.code]).toEqual([400, 'pkr_accounting_not_approved']);

    const badPrice = await app.call(
      'POST',
      '/purchases/checkout',
      'alice',
      { packageId: 'pkg_starter_100', expectedAmountMinor: 1 },
      'idem-tamper-price-1'
    );
    expect([badPrice.status, badPrice.body.code]).toEqual([400, 'amount_mismatch']);

    const badQty = await app.call(
      'POST',
      '/purchases/checkout',
      'alice',
      { packageId: 'pkg_starter_100', expectedTotalDiamonds: 99999 },
      'idem-tamper-qty-1'
    );
    expect([badQty.status, badQty.body.code]).toEqual([400, 'quantity_mismatch']);
  });

  it('allows PKR checkout and settlement only when allowPkrAccounting is explicitly enabled', async () => {
    const pkrLedger = new FakeLedger();
    const pkrApp = await startTestApp(pkrLedger, { allowPkrAccounting: true });
    try {
      const checkout = await pkrApp.call(
        'POST',
        '/purchases/checkout',
        'alice',
        { packageId: 'pkg_starter_100', provider: 'payfast', currency: 'PKR' },
        'idem-pkr-ok-1'
      );
      expect(checkout.status).toBe(200);
      expect(checkout.body.order).toMatchObject({ currency: 'PKR', amountMinor: 28000, totalDiamonds: 100 });

      const paid = await pkrApp.sendPurchaseWebhook({
        eventId: 'evt_pkr_1',
        type: 'payment_succeeded',
        orderId: checkout.body.order.id,
        currency: 'PKR',
        amountMinor: 28000,
      });
      expect(paid.status).toBe(200);
      expect(paid.body.order.status).toBe('paid');
      expect(pkrLedger.accounts.get('@nt:test_unit:user:alice:purchased_diamonds|NTPD')?.balance).toBe(100);
    } finally {
      await pkrApp.stop();
    }
  });

  it('fails closed with 503 when purchase webhook secret is not configured', async () => {
    const unconfigured = await startTestApp(new FakeLedger(), { purchaseWebhookSecret: '' });
    try {
      const res = await unconfigured.sendPurchaseWebhook({
        eventId: 'evt_unconf',
        type: 'payment_succeeded',
        orderId: 'dord_missing',
        currency: 'USD',
        amountMinor: 99,
      });
      expect([res.status, res.body.code]).toEqual([503, 'purchase_webhook_not_configured']);
    } finally {
      await unconfigured.stop();
    }
  });

  it('rejects bad signature, tampered body, stale timestamp, and credits once across duplicate replays', async () => {
    const checkout = await app.call(
      'POST',
      '/purchases/checkout',
      'alice',
      { packageId: 'pkg_basic_500' },
      'idem-webhook-1'
    );
    const orderId = checkout.body.order.id;
    const event = {
      eventId: 'evt_paid_1',
      type: 'payment_succeeded',
      orderId,
      currency: 'USD',
      amountMinor: 399,
      providerPaymentId: 'pi_test_1',
    };

    expect((await app.sendPurchaseWebhook(event, { secret: 'wrong-secret' })).body.code).toBe('invalid_signature');
    expect((await app.sendPurchaseWebhook(event, { tamper: true })).body.code).toBe('invalid_signature');
    expect((await app.sendPurchaseWebhook(event, { ts: Math.floor(Date.now() / 1000) - 600 })).body.code).toBe('stale_signature');
    expect(ledger.transactions).toHaveLength(0);

    const first = await app.sendPurchaseWebhook(event);
    expect(first.status).toBe(200);
    expect(first.body.duplicate).toBe(false);
    expect(first.body.order.status).toBe('paid');

    const replay = await app.sendPurchaseWebhook(event);
    expect(replay.status).toBe(200);
    expect(replay.body.duplicate).toBe(true);

    const newEventSameOrder = await app.sendPurchaseWebhook({ ...event, eventId: 'evt_paid_2' });
    expect(newEventSameOrder.status).toBe(200);
    expect(newEventSameOrder.body.duplicate).toBe(true);

    expect(ledger.accounts.get('@nt:test_unit:user:alice:purchased_diamonds|NTPD')?.balance).toBe(525);
    expect((await app.domain.reconcile()).balanced).toBe(true);

    // Persists across simulated restart using the same dataDir
    await app.stop();
    app = await startTestApp(ledger, { dataDir, keepDir: true });
    const persisted = await app.call('GET', `/purchases/orders/${orderId}`, 'alice');
    expect(persisted.body.order.status).toBe('paid');
    expect(persisted.body.order.ledgerTransactionId).toBe(first.body.order.ledgerTransactionId);
  });

  it('leaves zero ledger movement on payment_failed and ignores late payment_failed after paid', async () => {
    const failedOrder = await app.call('POST', '/purchases/checkout', 'alice', { packageId: 'pkg_starter_100' }, 'idem-fail-1');
    const res = await app.sendPurchaseWebhook({
      eventId: 'evt_fail_1',
      type: 'payment_failed',
      orderId: failedOrder.body.order.id,
    });
    expect(res.status).toBe(200);
    expect(res.body.order.status).toBe('failed');
    expect(ledger.transactions).toHaveLength(0);

    const paidOrder = await app.call('POST', '/purchases/checkout', 'alice', { packageId: 'pkg_starter_100' }, 'idem-fail-2');
    await app.sendPurchaseWebhook({
      eventId: 'evt_paid_then_fail_1',
      type: 'payment_succeeded',
      orderId: paidOrder.body.order.id,
      currency: 'USD',
      amountMinor: 99,
    });
    const lateFail = await app.sendPurchaseWebhook({
      eventId: 'evt_paid_then_fail_2',
      type: 'payment_failed',
      orderId: paidOrder.body.order.id,
    });
    expect(lateFail.body.order.status).toBe('paid');
  });

  it('handles full refund, over-refund block, partial refund review hold, and FIFO spent-diamond review hold', async () => {
    // 1. Full refund on unspent order succeeds and balances ledger to 0
    const order1 = (await app.call('POST', '/purchases/checkout', 'alice', { packageId: 'pkg_starter_100' }, 'idem-ref-1')).body.order;
    await app.sendPurchaseWebhook({
      eventId: 'evt_ref_paid_1',
      type: 'payment_succeeded',
      orderId: order1.id,
      currency: 'USD',
      amountMinor: 99,
    });
    const overRefund = await app.sendPurchaseWebhook({
      eventId: 'evt_ref_over_1',
      type: 'payment_refunded',
      orderId: order1.id,
      currency: 'USD',
      refundAmountMinor: 100,
    });
    expect([overRefund.status, overRefund.body.code]).toEqual([400, 'refund_exceeds_order']);

    const fullRefund = await app.sendPurchaseWebhook({
      eventId: 'evt_ref_full_1',
      type: 'payment_refunded',
      orderId: order1.id,
      currency: 'USD',
      refundAmountMinor: 99,
    });
    expect(fullRefund.status).toBe(200);
    expect(fullRefund.body.order.status).toBe('refunded');
    expect(ledger.accounts.get('@nt:test_unit:user:alice:purchased_diamonds|NTPD')?.balance).toBe(0);

    // 2. Partial refund is held for manual review without negative balance
    const order2 = (await app.call('POST', '/purchases/checkout', 'bob', { packageId: 'pkg_basic_500' }, 'idem-ref-2')).body.order;
    await app.sendPurchaseWebhook({
      eventId: 'evt_ref_paid_2',
      type: 'payment_succeeded',
      orderId: order2.id,
      currency: 'USD',
      amountMinor: 399,
    });
    const partial = await app.sendPurchaseWebhook({
      eventId: 'evt_ref_partial_2',
      type: 'payment_refunded',
      orderId: order2.id,
      currency: 'USD',
      refundAmountMinor: 100,
    });
    expect(partial.status).toBe(200);
    expect(partial.body.order).toMatchObject({
      status: 'refund_requires_review',
      reviewReason: 'partial_refund_requires_review',
    });
    expect(partial.body.order.refundedAmountMinor).toBeUndefined();
    expect(partial.body.order.refundNotices).toHaveLength(1);
    expect(partial.body.order.refundNotices[0]).toMatchObject({
      eventId: 'evt_ref_partial_2',
      type: 'payment_refunded',
      amountMinor: 100,
    });
    expect(ledger.accounts.get('@nt:test_unit:user:bob:purchased_diamonds|NTPD')?.balance).toBe(525);

    // 3. Full refund after spending Purchased Diamonds on a gift triggers FIFO refund_requires_review
    const order3 = (await app.call('POST', '/purchases/checkout', 'carol', { packageId: 'pkg_starter_100' }, 'idem-ref-3')).body.order;
    await app.sendPurchaseWebhook({
      eventId: 'evt_ref_paid_3',
      type: 'payment_succeeded',
      orderId: order3.id,
      currency: 'USD',
      amountMinor: 99,
    });
    const giftRes = await app.call(
      'POST',
      '/gifts',
      'carol',
      { recipientUid: 'dave', giftId: 'gift_heart', quantity: 1, contextType: 'user_profile' },
      'gift-carol-1'
    );
    expect(giftRes.status).toBe(200);
    const spentRefund = await app.sendPurchaseWebhook({
      eventId: 'evt_ref_spent_3',
      type: 'payment_chargeback',
      orderId: order3.id,
      currency: 'USD',
      refundAmountMinor: 99,
    });
    expect(spentRefund.status).toBe(200);
    expect(spentRefund.body.order).toMatchObject({
      status: 'refund_requires_review',
      reviewReason: 'diamonds_already_spent',
    });
    expect(spentRefund.body.order.refundedAmountMinor).toBeUndefined();
    expect(spentRefund.body.order.refundNotices).toHaveLength(1);
    expect(spentRefund.body.order.refundNotices[0]).toMatchObject({
      eventId: 'evt_ref_spent_3',
      type: 'payment_chargeback',
      amountMinor: 99,
    });
    expect(ledger.accounts.get('@nt:test_unit:user:carol:purchased_diamonds|NTPD')?.balance).toBe(90);
    expect((await app.domain.reconcile()).balanced).toBe(true);

    // Audit trail records attempted + final entries for checkout, deposits, and refund checks
    const records = await app.audit.search({}, 50);
    expect(records.some(r => r.action === 'purchase_checkout' && r.outcome === 'succeeded')).toBe(true);
    expect(records.some(r => r.action === 'purchase_deposit' && r.outcome === 'succeeded')).toBe(true);
    expect(records.some(r => r.action === 'purchase_refund' && r.code === 'refund_requires_review')).toBe(true);
  });

  it('rejects a refund with no amount', async () => {
    const order = (await app.call('POST', '/purchases/checkout', 'alice', { packageId: 'pkg_starter_100' }, 'idem-no-amt')).body.order;
    await app.sendPurchaseWebhook({
      eventId: 'evt_no_amt_paid',
      type: 'payment_succeeded',
      orderId: order.id,
      currency: 'USD',
      amountMinor: 99,
    });
    const res = await app.sendPurchaseWebhook({
      eventId: 'evt_no_amt_refund',
      type: 'payment_refunded',
      orderId: order.id,
      currency: 'USD',
    });
    expect(res.status).toBe(400);
    expect(res.body.code).toBe('invalid_amount');
  });

  it('saves the partial refund notice in refundNotices and leaves refundedAmountMinor unset during review', async () => {
    const order = (await app.call('POST', '/purchases/checkout', 'alice', { packageId: 'pkg_basic_500' }, 'idem-part-save')).body.order;
    await app.sendPurchaseWebhook({
      eventId: 'evt_part_save_paid',
      type: 'payment_succeeded',
      orderId: order.id,
      currency: 'USD',
      amountMinor: 399,
    });
    const res = await app.sendPurchaseWebhook({
      eventId: 'evt_part_save_ref',
      type: 'payment_refunded',
      orderId: order.id,
      currency: 'USD',
      refundAmountMinor: 150,
    });
    expect(res.status).toBe(200);
    expect(res.body.order).toMatchObject({
      status: 'refund_requires_review',
      reviewReason: 'partial_refund_requires_review',
    });
    expect(res.body.order.refundedAmountMinor).toBeUndefined();
    expect(res.body.order.refundNotices).toHaveLength(1);
    expect(res.body.order.refundNotices[0]).toMatchObject({
      eventId: 'evt_part_save_ref',
      type: 'payment_refunded',
      amountMinor: 150,
    });
    const persisted = await app.orderStore.read();
    expect(persisted.orders[order.id].refundedAmountMinor).toBeUndefined();
    expect(persisted.orders[order.id].refundNotices?.[0].amountMinor).toBe(150);
  });

  it('(1) handles a partial refund followed by a full chargeback while preserving review status', async () => {
    const order = (await app.call('POST', '/purchases/checkout', 'alice', { packageId: 'pkg_basic_500' }, 'idem-pf-fc')).body.order;
    await app.sendPurchaseWebhook({
      eventId: 'evt_pf_fc_paid',
      type: 'payment_succeeded',
      orderId: order.id,
      currency: 'USD',
      amountMinor: 399,
    });

    const partial = await app.sendPurchaseWebhook({
      eventId: 'evt_pf_fc_part',
      type: 'payment_refunded',
      orderId: order.id,
      currency: 'USD',
      refundAmountMinor: 100,
      reason: 'customer partial refund',
    });
    expect(partial.status).toBe(200);
    expect(partial.body.order.status).toBe('refund_requires_review');
    expect(partial.body.order.refundedAmountMinor).toBeUndefined();
    expect(partial.body.order.refundNotices).toHaveLength(1);

    const initialBalance = ledger.accounts.get('@nt:test_unit:user:alice:purchased_diamonds|NTPD')?.balance;

    const chargeback = await app.sendPurchaseWebhook({
      eventId: 'evt_pf_fc_cb',
      type: 'payment_chargeback',
      orderId: order.id,
      currency: 'USD',
      refundAmountMinor: 399,
      reason: 'full chargeback',
    });
    expect(chargeback.status).toBe(200);
    expect(chargeback.body.received).toBe(true);
    expect(chargeback.body.duplicate).toBe(false);
    expect(chargeback.body.order.status).toBe('refund_requires_review');
    expect(chargeback.body.order.refundedAmountMinor).toBeUndefined();
    expect(chargeback.body.order.refundNotices).toHaveLength(2);
    expect(chargeback.body.order.refundNotices[0]).toMatchObject({
      eventId: 'evt_pf_fc_part',
      type: 'payment_refunded',
      amountMinor: 100,
    });
    expect(chargeback.body.order.refundNotices[1]).toMatchObject({
      eventId: 'evt_pf_fc_cb',
      type: 'payment_chargeback',
      amountMinor: 399,
      reason: 'full chargeback',
    });

    // Confirms no ledger change was made
    expect(ledger.accounts.get('@nt:test_unit:user:alice:purchased_diamonds|NTPD')?.balance).toBe(initialBalance);
  });

  it('(2) handles two partial refunds, keeping both amounts in refundNotices', async () => {
    const order = (await app.call('POST', '/purchases/checkout', 'bob', { packageId: 'pkg_basic_500' }, 'idem-two-part')).body.order;
    await app.sendPurchaseWebhook({
      eventId: 'evt_two_part_paid',
      type: 'payment_succeeded',
      orderId: order.id,
      currency: 'USD',
      amountMinor: 399,
    });

    const first = await app.sendPurchaseWebhook({
      eventId: 'evt_two_part_1',
      type: 'payment_refunded',
      orderId: order.id,
      currency: 'USD',
      refundAmountMinor: 100,
    });
    expect(first.status).toBe(200);
    expect(first.body.order.status).toBe('refund_requires_review');
    expect(first.body.order.refundedAmountMinor).toBeUndefined();
    expect(first.body.order.refundNotices).toHaveLength(1);
    expect(first.body.order.refundNotices[0].amountMinor).toBe(100);

    const second = await app.sendPurchaseWebhook({
      eventId: 'evt_two_part_2',
      type: 'payment_refunded',
      orderId: order.id,
      currency: 'USD',
      refundAmountMinor: 150,
    });
    expect(second.status).toBe(200);
    expect(second.body.order.status).toBe('refund_requires_review');
    expect(second.body.order.refundedAmountMinor).toBeUndefined();
    expect(second.body.order.refundNotices).toHaveLength(2);
    expect(second.body.order.refundNotices[0].amountMinor).toBe(100);
    expect(second.body.order.refundNotices[1].amountMinor).toBe(150);

    const persisted = await app.orderStore.read();
    expect(persisted.orders[order.id].refundedAmountMinor).toBeUndefined();
    expect(persisted.orders[order.id].refundNotices).toHaveLength(2);
    expect(persisted.orders[order.id].refundNotices?.[0].amountMinor).toBe(100);
    expect(persisted.orders[order.id].refundNotices?.[1].amountMinor).toBe(150);
  });

  it('(3) handles a repeated spent-Diamonds chargeback with a new event ID', async () => {
    const order = (await app.call('POST', '/purchases/checkout', 'carol', { packageId: 'pkg_starter_100' }, 'idem-spent-repeat')).body.order;
    await app.sendPurchaseWebhook({
      eventId: 'evt_spent_rep_paid',
      type: 'payment_succeeded',
      orderId: order.id,
      currency: 'USD',
      amountMinor: 99,
    });
    const giftRes = await app.call(
      'POST',
      '/gifts',
      'carol',
      { recipientUid: 'dave', giftId: 'gift_heart', quantity: 1, contextType: 'user_profile' },
      'gift-carol-spent-repeat'
    );
    expect(giftRes.status).toBe(200);

    const initialCb = await app.sendPurchaseWebhook({
      eventId: 'evt_spent_cb_1',
      type: 'payment_chargeback',
      orderId: order.id,
      currency: 'USD',
      refundAmountMinor: 99,
    });
    expect(initialCb.status).toBe(200);
    expect(initialCb.body.order.status).toBe('refund_requires_review');
    expect(initialCb.body.order.reviewReason).toBe('diamonds_already_spent');
    expect(initialCb.body.order.refundedAmountMinor).toBeUndefined();
    expect(initialCb.body.order.refundNotices).toHaveLength(1);
    expect(initialCb.body.order.refundNotices[0].eventId).toBe('evt_spent_cb_1');

    const balanceBeforeRepeat = ledger.accounts.get('@nt:test_unit:user:carol:purchased_diamonds|NTPD')?.balance;

    const repeatedCb = await app.sendPurchaseWebhook({
      eventId: 'evt_spent_cb_2',
      type: 'payment_chargeback',
      orderId: order.id,
      currency: 'USD',
      refundAmountMinor: 99,
      reason: 'Dispute re-filed under new case',
    });
    expect(repeatedCb.status).toBe(200);
    expect(repeatedCb.body.received).toBe(true);
    expect(repeatedCb.body.duplicate).toBe(false);
    expect(repeatedCb.body.order.status).toBe('refund_requires_review');
    expect(repeatedCb.body.order.refundedAmountMinor).toBeUndefined();
    expect(repeatedCb.body.order.refundNotices).toHaveLength(2);
    expect(repeatedCb.body.order.refundNotices[1].eventId).toBe('evt_spent_cb_2');
    expect(repeatedCb.body.order.refundNotices[1].amountMinor).toBe(99);

    // Ledger balance untouched
    expect(ledger.accounts.get('@nt:test_unit:user:carol:purchased_diamonds|NTPD')?.balance).toBe(balanceBeforeRepeat);
  });

  it('(4) handles a repeated event ID when order is already in refund_requires_review without re-adding', async () => {
    const order = (await app.call('POST', '/purchases/checkout', 'alice', { packageId: 'pkg_basic_500' }, 'idem-rep-evt')).body.order;
    await app.sendPurchaseWebhook({
      eventId: 'evt_rep_paid',
      type: 'payment_succeeded',
      orderId: order.id,
      currency: 'USD',
      amountMinor: 399,
    });
    const first = await app.sendPurchaseWebhook({
      eventId: 'evt_rep_notice_1',
      type: 'payment_refunded',
      orderId: order.id,
      currency: 'USD',
      refundAmountMinor: 100,
    });
    expect(first.status).toBe(200);
    expect(first.body.order.refundNotices).toHaveLength(1);

    // Replay with exact same event ID
    const replay = await app.sendPurchaseWebhook({
      eventId: 'evt_rep_notice_1',
      type: 'payment_refunded',
      orderId: order.id,
      currency: 'USD',
      refundAmountMinor: 100,
    });
    expect(replay.status).toBe(200);
    expect(replay.body.received).toBe(true);
    expect(replay.body.duplicate).toBe(true);
    expect(replay.body.order.status).toBe('refund_requires_review');
    expect(replay.body.order.refundNotices).toHaveLength(1);

    const persisted = await app.orderStore.read();
    expect(persisted.orders[order.id].refundNotices).toHaveLength(1);

    // Also verify rejection of missing amount or single notice > order total while in review
    const noAmt = await app.sendPurchaseWebhook({
      eventId: 'evt_review_no_amt',
      type: 'payment_refunded',
      orderId: order.id,
      currency: 'USD',
    });
    expect(noAmt.status).toBe(400);
    expect(noAmt.body.code).toBe('invalid_amount');

    const overAmt = await app.sendPurchaseWebhook({
      eventId: 'evt_review_over_amt',
      type: 'payment_refunded',
      orderId: order.id,
      currency: 'USD',
      refundAmountMinor: 1000,
    });
    expect(overAmt.status).toBe(400);
    expect(overAmt.body.code).toBe('refund_exceeds_order');
  });

  it('returns duplicate for an already refunded or charged-back order before checking the amount', async () => {
    const order1 = (await app.call('POST', '/purchases/checkout', 'alice', { packageId: 'pkg_starter_100' }, 'idem-dup-ref-1')).body.order;
    await app.sendPurchaseWebhook({
      eventId: 'evt_dup_ref_paid_1',
      type: 'payment_succeeded',
      orderId: order1.id,
      currency: 'USD',
      amountMinor: 99,
    });
    const fullRefund = await app.sendPurchaseWebhook({
      eventId: 'evt_dup_ref_refund_1',
      type: 'payment_refunded',
      orderId: order1.id,
      currency: 'USD',
      refundAmountMinor: 99,
    });
    expect(fullRefund.status).toBe(200);
    expect(fullRefund.body.order.status).toBe('refunded');

    const dupNoAmount = await app.sendPurchaseWebhook({
      eventId: 'evt_dup_ref_no_amt',
      type: 'payment_refunded',
      orderId: order1.id,
      currency: 'USD',
    });
    expect(dupNoAmount.status).toBe(200);
    expect(dupNoAmount.body.duplicate).toBe(true);
    expect(dupNoAmount.body.order.status).toBe('refunded');

    const dupOverAmount = await app.sendPurchaseWebhook({
      eventId: 'evt_dup_ref_over_amt',
      type: 'payment_refunded',
      orderId: order1.id,
      currency: 'USD',
      refundAmountMinor: 99999,
    });
    expect(dupOverAmount.status).toBe(200);
    expect(dupOverAmount.body.duplicate).toBe(true);
    expect(dupOverAmount.body.order.status).toBe('refunded');

    const order2 = (await app.call('POST', '/purchases/checkout', 'bob', { packageId: 'pkg_starter_100' }, 'idem-dup-cb-2')).body.order;
    await app.sendPurchaseWebhook({
      eventId: 'evt_dup_cb_paid_2',
      type: 'payment_succeeded',
      orderId: order2.id,
      currency: 'USD',
      amountMinor: 99,
    });
    const chargeback = await app.sendPurchaseWebhook({
      eventId: 'evt_dup_cb_first',
      type: 'payment_chargeback',
      orderId: order2.id,
      currency: 'USD',
      refundAmountMinor: 99,
    });
    expect(chargeback.status).toBe(200);
    expect(chargeback.body.order.status).toBe('chargeback');

    const dupCbNoAmount = await app.sendPurchaseWebhook({
      eventId: 'evt_dup_cb_no_amt',
      type: 'payment_chargeback',
      orderId: order2.id,
      currency: 'USD',
    });
    expect(dupCbNoAmount.status).toBe(200);
    expect(dupCbNoAmount.body.duplicate).toBe(true);
    expect(dupCbNoAmount.body.order.status).toBe('chargeback');
  });

  it('refuses checkout with 503 audit_unavailable when audit storage fails', async () => {
    const brokenAudit = new AuditTrail(
      {
        append: async () => {
          throw new Error('disk full');
        },
        search: async () => [],
      },
      'test_unit'
    );
    const isolatedDir = await fs.mkdtemp(path.join(os.tmpdir(), 'nt-audit-fail-'));
    try {
      const store = new FileDiamondOrderStore(isolatedDir);
      const domain = new FinancialDomainService({
        ledger: new FakeLedger(),
        namespace: 'test_unit',
        audit: brokenAudit,
        getEconomyConfig: async () => DEFAULT_ECONOMY_CONFIG,
        withLock: createKeyedLock(),
        getNow: Date.now,
      });
      const service = new DiamondPurchaseService(
        store,
        domain,
        brokenAudit,
        async () => DEFAULT_ECONOMY_CONFIG
      );
      await expect(
        service.createCheckout('alice', { packageId: 'pkg_starter_100' }, 'idem-audit-fail-1')
      ).rejects.toMatchObject({ statusCode: 503, code: 'audit_unavailable' });
      expect((await store.read()).orders).toEqual({});
    } finally {
      await fs.rm(isolatedDir, { recursive: true, force: true });
    }
  });
});
