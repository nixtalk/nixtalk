import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { PADDLE_SANDBOX_API_URL, PaddleSandboxAdapter } from '../paddleSandboxAdapter';
import { FakeLedger } from './fakeLedger';
import { startTestApp, TEST_PADDLE } from './testApp';

let sequence = 0;
const at = (minute: number) => new Date(Date.UTC(2026, 0, 1, 0, minute)).toISOString();
const event = (type: string, data: object, minute = 0) => ({
  event_id: `evt_${++sequence}`, event_type: type, occurred_at: at(minute), data,
});
const items = [{ price: { id: 'pri_pro' }, quantity: 1 }];
const custom_data = { nixtalk_uid: 'alice' };
const subscription = (status: string, minute: number, extra: object = {}) =>
  event(`subscription.${status === 'active' ? 'activated' : status}`, {
    id: 'sub_1', status, items, custom_data, current_billing_period: { ends_at: '2026-02-01T00:00:00Z' }, ...extra,
  }, minute);
const payment = (id: string, minute: number, origin = 'web', total = '999') =>
  event('transaction.completed', {
    id, subscription_id: 'sub_1', custom_data, items, origin, currency_code: 'USD', details: { totals: { grand_total: total } },
  }, minute);

describe('MOCKED: Paddle Sandbox subscriptions (signed locally, not sent by Paddle)', () => {
  let ledger: FakeLedger;
  let app: Awaited<ReturnType<typeof startTestApp>>;
  let paddleFetch: ReturnType<typeof vi.fn>;
  const current = async (uid = 'alice') => (await app.subscriptions.listForUser(uid))[0];
  const revenue = () => ledger.accounts.get('@nt:test_unit:system:subscription_revenue|USD')?.balance ?? 0;

  beforeEach(async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    ledger = new FakeLedger();
    paddleFetch = vi.fn();
    app = await startTestApp(ledger, { paddleFetch: paddleFetch as any });
  });
  afterEach(async () => {
    await app.stop();
    vi.restoreAllMocks();
  });

  it('refuses live credentials', () => {
    expect(() => new PaddleSandboxAdapter({ ...TEST_PADDLE, apiKey: 'pdl_live_apikey_x' })).toThrow(/Live keys are refused/);
    expect(() => new PaddleSandboxAdapter({ ...TEST_PADDLE, clientToken: 'live_x' })).toThrow(/Live tokens are refused/);
  });

  it('creates a sandbox checkout tied to the signed-in user', async () => {
    paddleFetch.mockResolvedValue(Response.json({ data: { id: 'txn_1', checkout: { url: 'https://pay.test/?_ptxn=txn_1' } } }));
    const res = await app.call('POST', '/subscriptions/checkout', 'alice', { planId: 'nixtalk_pro', uid: 'bob', priceId: 'pri_x' });
    expect(res.body).toEqual({ transactionId: 'txn_1', checkoutUrl: 'https://pay.test/?_ptxn=txn_1' });
    const [url, init] = paddleFetch.mock.calls[0];
    expect(url).toBe(`${PADDLE_SANDBOX_API_URL}/transactions`);
    expect(JSON.parse(init.body)).toEqual({ items: [{ price_id: 'pri_pro', quantity: 1 }], custom_data });
  });

  it('never sells Diamonds through Paddle', async () => {
    const res = await app.call('POST', '/subscriptions/checkout', 'alice', { planId: 'pkg_starter_100' });
    expect(res.body.code).toBe('invalid_plan');
    expect(paddleFetch).not.toHaveBeenCalled();
  });

  it('hides another user\'s checkout', async () => {
    paddleFetch.mockImplementation(async () => Response.json({ data: { id: 'txn_1', status: 'completed', custom_data } }));
    expect((await app.call('GET', '/subscriptions/checkout/txn_1', 'alice')).body.status).toBe('completed');
    expect((await app.call('GET', '/subscriptions/checkout/txn_1', 'bob')).status).toBe(404);
  });

  it('activates a subscription and records its payment', async () => {
    expect((await app.sendWebhook(subscription('active', 1))).status).toBe(200);
    await app.sendWebhook(payment('txn_1', 2));
    expect(await current()).toMatchObject({ planId: 'nixtalk_pro', status: 'active', entitled: true });
    expect(revenue()).toBe(999);
  });

  it('rejects a wrong secret, a changed body and an old timestamp', async () => {
    const ts = Math.floor(Date.now() / 1000) - 60;
    expect((await app.sendWebhook(subscription('active', 1), { secret: 'wrong' })).body.code).toBe('invalid_signature');
    expect((await app.sendWebhook(subscription('active', 1), { tamper: true })).body.code).toBe('invalid_signature');
    expect((await app.sendWebhook(subscription('active', 1), { ts })).body.code).toBe('stale_signature');
    expect(await current()).toBeUndefined();
  });

  it('applies a duplicate webhook only once', async () => {
    await app.sendWebhook(subscription('active', 1));
    const paid = payment('txn_1', 2);
    expect((await app.sendWebhook(paid)).body.duplicate).toBe(false);
    expect((await app.sendWebhook(paid)).body.duplicate).toBe(true);
    // The same payment under a new event ID must not be counted twice either.
    await app.sendWebhook(payment('txn_1', 3));
    expect(revenue()).toBe(999);
  });

  it('counts renewals', async () => {
    await app.sendWebhook(subscription('active', 1));
    await app.sendWebhook(payment('txn_1', 2));
    await app.sendWebhook(payment('txn_2', 3, 'subscription_recurring'));
    expect((await app.store.read()).subscriptions.sub_1.renewalCount).toBe(1);
    expect(revenue()).toBe(1998);
  });

  it('handles a payment that arrives before its subscription', async () => {
    await app.sendWebhook(payment('txn_1', 1));
    await app.sendWebhook(subscription('active', 2));
    const state = await app.store.read();
    expect(Object.values(state.events).every(record => record.state === 'processed')).toBe(true);
    expect(revenue()).toBe(999);
  });

  it('removes access when payment fails and ignores late events', async () => {
    await app.sendWebhook(subscription('active', 1));
    await app.sendWebhook(event('transaction.payment_failed', { id: 'txn_2', subscription_id: 'sub_1' }, 5));
    expect((await current()).entitled).toBe(true);
    await app.sendWebhook(subscription('past_due', 6));
    await app.sendWebhook(subscription('active', 2));
    expect(await current()).toMatchObject({ status: 'past_due', entitled: false });
    expect((await app.store.read()).subscriptions.sub_1.lastPaymentFailedAt).toBe(at(5));
  });

  it('cancels at the end of the paid period, for the owner only', async () => {
    await app.sendWebhook(subscription('active', 1));
    paddleFetch.mockResolvedValue(Response.json({ data: { id: 'sub_1' } }));
    expect((await app.call('POST', '/subscriptions/sub_1/cancel', 'bob', {})).status).toBe(404);
    expect(paddleFetch).not.toHaveBeenCalled();
    expect((await app.call('POST', '/subscriptions/sub_1/cancel', 'alice', {})).status).toBe(200);
    expect(JSON.parse(paddleFetch.mock.calls[0][1].body)).toEqual({ effective_from: 'next_billing_period' });
    await app.sendWebhook(subscription('canceled', 9));
    expect(await current()).toMatchObject({ status: 'canceled', entitled: false });
  });

  it('reverses approved refunds once and flags the subscription for review', async () => {
    await app.sendWebhook(subscription('active', 1));
    await app.sendWebhook(payment('txn_1', 2));
    const adjustment = (status: string, minute: number) =>
      event('adjustment.updated', {
        id: 'adj_1', action: 'refund', status, subscription_id: 'sub_1', currency_code: 'USD', totals: { total: '400' },
      }, minute);
    await app.sendWebhook(adjustment('pending_approval', 3));
    expect(revenue()).toBe(999);
    await app.sendWebhook(adjustment('approved', 4));
    await app.sendWebhook(adjustment('approved', 5));
    expect(revenue()).toBe(599);
    expect((await current()).reviewRequired).toBe(true);
  });

  it('keeps the event and retries when the ledger is down', async () => {
    await app.sendWebhook(subscription('active', 1));
    ledger.failNext = 1;
    expect((await app.sendWebhook(payment('txn_1', 2))).status).toBe(200);
    expect(revenue()).toBe(0);
    await app.subscriptions.drain();
    expect(revenue()).toBe(999);
  });

  it('ignores subscriptions that are not linked to a user, plan or the same owner', async () => {
    await app.sendWebhook(subscription('active', 1, { custom_data: null }));
    await app.sendWebhook(subscription('active', 1, { items: [{ price: { id: 'pri_other' } }] }));
    expect(await current()).toBeUndefined();
    await app.sendWebhook(subscription('active', 2));
    await app.sendWebhook(subscription('active', 3, { custom_data: { nixtalk_uid: 'mallory' } }));
    expect(await current('mallory')).toBeUndefined();
  });

  it('ignores missing currency, unsupported EUR, and PKR by default', async () => {
    await app.sendWebhook(subscription('active', 1));
    await app.sendWebhook(event('transaction.completed', {
      id: 'txn_nocur', subscription_id: 'sub_1', custom_data, items, origin: 'web', details: { totals: { grand_total: '999' } },
    }, 2));
    await app.sendWebhook(event('transaction.completed', {
      id: 'txn_eur', subscription_id: 'sub_1', custom_data, items, origin: 'web', currency_code: 'EUR', details: { totals: { grand_total: '999' } },
    }, 3));
    await app.sendWebhook(event('transaction.completed', {
      id: 'txn_pkr', subscription_id: 'sub_1', custom_data, items, origin: 'web', currency_code: 'PKR', details: { totals: { grand_total: '28000' } },
    }, 4));
    const events = Object.values((await app.store.read()).events);
    expect(events.some(e => e.note === 'missing_currency')).toBe(true);
    expect(events.some(e => e.note === 'unsupported_currency')).toBe(true);
    expect(events.some(e => e.note === 'pkr_accounting_not_approved')).toBe(true);
    expect(revenue()).toBe(0);
  });

  it('allows PKR subscription payments only when allowPkrAccounting is enabled', async () => {
    const pkrLedger = new FakeLedger();
    const pkrApp = await startTestApp(pkrLedger, { allowPkrAccounting: true });
    try {
      await pkrApp.sendWebhook(subscription('active', 1));
      await pkrApp.sendWebhook(event('transaction.completed', {
        id: 'txn_pkr_ok', subscription_id: 'sub_1', custom_data, items, origin: 'web', currency_code: 'PKR', details: { totals: { grand_total: '28000' } },
      }, 2));
      expect(pkrLedger.accounts.get('@nt:test_unit:system:subscription_revenue|PKR')?.balance).toBe(28000);
    } finally {
      await pkrApp.stop();
    }
  });

  it('blocks duplicate adjustment IDs and cumulative over-refunds', async () => {
    await app.sendWebhook(subscription('active', 1));
    await app.sendWebhook(payment('txn_paid', 2, 'web', '999'));
    await app.sendWebhook(event('adjustment.updated', {
      id: 'adj_dup', transaction_id: 'txn_paid', action: 'refund', status: 'approved', subscription_id: 'sub_1', currency_code: 'USD', totals: { total: '400' },
    }, 3));
    // Distinct event_id, same adjustment.id
    await app.sendWebhook(event('adjustment.updated', {
      id: 'adj_dup', transaction_id: 'txn_paid', action: 'refund', status: 'approved', subscription_id: 'sub_1', currency_code: 'USD', totals: { total: '400' },
    }, 4));
    // Cumulative 400 + 700 = 1100 > 999
    await app.sendWebhook(event('adjustment.updated', {
      id: 'adj_over', transaction_id: 'txn_paid', action: 'refund', status: 'approved', subscription_id: 'sub_1', currency_code: 'USD', totals: { total: '700' },
    }, 5));
    expect(revenue()).toBe(599);
    const events = Object.values((await app.store.read()).events);
    expect(events.some(e => e.note === 'duplicate_adjustment')).toBe(true);
    expect(events.some(e => e.note === 'refund_exceeds_payment')).toBe(true);
  });
});
