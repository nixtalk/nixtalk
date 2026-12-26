import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { BlnkHttpLedgerAdapter } from '../ledgerAdapter';
import { startTestApp } from './testApp';

const baseUrl = process.env.BLNK_API_URL || 'http://127.0.0.1:5001';
const apiKey = process.env.BLNK_API_KEY || '';
const namespace = `test_live_${Date.now()}`;

/**
 * Real HTTP tests against a running Blnk server. Opt in with BLNK_LIVE_TEST=true.
 * Every run uses its own namespace and leaves its records in the ledger.
 */
describe.skipIf(process.env.BLNK_LIVE_TEST !== 'true')('LIVE: NixTalk routes with a real Blnk server', () => {
  const ledger = new BlnkHttpLedgerAdapter({ baseUrl, apiKey });
  let app: Awaited<ReturnType<typeof startTestApp>>;
  let sequence = 0;

  const admin = (path: string, body: object, key = `key-${namespace}-${++sequence}`) =>
    app.call('POST', `/admin${path}`, 'admin_user', { reason: 'live test', ...body }, key);
  const fund = (userId: string, amount: number, kind = 'purchased_diamonds', key?: string) =>
    admin('/deposits', { userId, kind, amount }, key);
  const move = (path: string, fromUserId: string, toUserId: string, amount: number, key?: string) =>
    admin(path, { fromUserId, toUserId, kind: 'purchased_diamonds', amount }, key);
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

  it('authenticates, and fails safely with a wrong key', async () => {
    expect(await ledger.isHealthy()).toBe(true);
    const stranger = new BlnkHttpLedgerAdapter({ baseUrl, apiKey: 'wrong' });
    await expect(stranger.findAccount('@x', 'USD')).rejects.toMatchObject({ code: 'ledger_auth_failed' });
  });

  it('creates one account even when requests race', async () => {
    const accounts = await Promise.all(
      Array.from({ length: 6 }, () => ledger.ensureAccount(`@nt:${namespace}:user:race:purchased_diamonds`, 'NTPD'))
    );
    expect(new Set(accounts.map(item => item.id)).size).toBe(1);
  });

  it('keeps purchased Diamonds, reward Diamonds and earnings separate', async () => {
    await fund('split', 100);
    await fund('split', 7, 'reward_diamonds');
    await fund('split', 5000, 'creator_earnings');
    const balances = (await app.call('GET', '/accounts', 'split')).body.accounts.map((item: any) => item.balance);
    expect(balances).toEqual([100, 7, 5000]);
  });

  it('transfers with matching debit and credit, and records who and why', async () => {
    await fund('alice', 100);
    const res = await move('/transfers', 'alice', 'bob', 30);
    expect([(await account('alice')).balance, (await account('bob')).balance]).toEqual([70, 30]);
    const stored = await ledger.getTransaction(res.body.transaction.id);
    expect(stored?.metadata).toMatchObject({ nt_operation: 'transfer', nt_actor_uid: 'admin_user', nt_reason: 'live test' });
    const history = (await app.call('GET', '/transactions?kind=purchased_diamonds', 'alice')).body.transactions;
    expect(history.map((item: any) => [item.direction, item.amount])).toEqual([['out', 30], ['in', 100]]);
  });

  it('applies a repeated or concurrent request once, and rejects a changed one', async () => {
    const key = `repeat-${namespace}`;
    const results = await Promise.all(Array.from({ length: 5 }, () => fund('repeat', 40, 'purchased_diamonds', key)));
    expect(new Set(results.map(res => res.body.transaction?.id)).size).toBe(1);
    expect(results.filter(res => !res.body.replayed)).toHaveLength(1);
    expect((await fund('repeat', 41, 'purchased_diamonds', key)).body.code).toBe('idempotency_conflict');
    expect((await account('repeat')).balance).toBe(40);
  });

  it('refuses to overdraw a user, even under concurrent spending', async () => {
    await fund('spender', 50);
    expect((await move('/transfers', 'spender', 'shop', 51)).body.code).toBe('insufficient_balance');
    const results = await Promise.all(Array.from({ length: 12 }, () => move('/transfers', 'spender', 'shop', 10)));
    expect(results.filter(res => res.status === 200)).toHaveLength(5);
    expect([(await account('spender')).balance, (await account('shop')).balance]).toEqual([0, 50]);
  });

  it('reserves, partly commits and voids holds', async () => {
    await fund('holder', 100);
    const hold = (await move('/holds', 'holder', 'seller', 60)).body.transaction;
    expect(await account('holder')).toMatchObject({ balance: 100, available: 40 });
    expect((await move('/transfers', 'holder', 'seller', 41)).body.code).toBe('insufficient_balance');
    const key = `commit-${namespace}`;
    const first = await admin(`/holds/${hold.id}/commit`, { amount: 25 }, key);
    const again = await admin(`/holds/${hold.id}/commit`, { amount: 25 }, key);
    expect(again.body.transaction.id).toBe(first.body.transaction.id);
    expect((await account('seller')).balance).toBe(25);
    expect((await admin(`/holds/${hold.id}/void`, {})).status).toBe(200);
    expect(await account('holder')).toMatchObject({ balance: 75, available: 75 });
    expect((await admin(`/holds/${hold.id}/commit`, {})).body.code).toBe('hold_already_settled');
  });

  it('refunds once and never pushes a user below zero', async () => {
    const used = (await fund('buyer', 80)).body.transaction;
    await move('/transfers', 'buyer', 'friend', 50);
    const unused = (await fund('buyer', 90)).body.transaction;
    expect((await admin('/refunds', { transactionId: used.id })).body.code).toBe('refund_requires_review');
    expect((await account('buyer')).balance).toBe(120);
    expect((await admin('/refunds', { transactionId: unused.id })).body.replayed).toBe(false);
    expect((await admin('/refunds', { transactionId: unused.id })).body.replayed).toBe(true);
    expect((await account('buyer')).balance).toBe(30);
  });

  it('withdraws and restores creator earnings', async () => {
    await fund('creator', 6000, 'creator_earnings');
    const res = await admin('/withdrawals', { userId: 'creator', kind: 'creator_earnings', amount: 2500 });
    expect((await account('creator', 'creator_earnings')).balance).toBe(3500);
    await admin('/refunds', { transactionId: res.body.transaction.id });
    expect((await account('creator', 'creator_earnings')).balance).toBe(6000);
  });

  it('cannot touch transactions from outside its namespace', async () => {
    const a = await ledger.ensureAccount(`@other:${namespace}:a`, 'NTPD');
    const b = await ledger.ensureAccount(`@other:${namespace}:b`, 'NTPD');
    const { transaction } = await ledger.post({
      source: a, destination: b, amount: 1, reference: `other-${namespace}`, description: 'x', metadata: {}, allowOverdraft: true,
    });
    expect((await admin('/refunds', { transactionId: transaction.id })).body.code).toBe('transaction_not_found');
  });

  it('posts a locally signed Paddle payment to the real ledger once', async () => {
    const base = { items: [{ price: { id: 'pri_pro' } }], custom_data: { nixtalk_uid: 'subscriber' } };
    const now = new Date().toISOString();
    await app.sendWebhook({ event_id: 'evt_a', event_type: 'subscription.activated', occurred_at: now, data: { ...base, id: 'sub_l', status: 'active' } });
    const data = { ...base, id: `txn_${namespace}`, subscription_id: 'sub_l', currency_code: 'USD', details: { totals: { grand_total: '1500' } } };
    await app.sendWebhook({ event_id: 'evt_b', event_type: 'transaction.completed', occurred_at: now, data });
    await app.sendWebhook({ event_id: 'evt_c', event_type: 'transaction.completed', occurred_at: now, data });
    expect((await ledger.findAccount(`@nt:${namespace}:system:subscription_revenue`, 'USD'))?.balance).toBe(1500);
  });

  it('spends Purchased Diamonds on a gift once, even when requests race', async () => {
    await fund('giver', 5100);
    await fund('giver', 500, 'reward_diamonds');
    const gift = (giftId: string, quantity: number, key: string) =>
      app.call('POST', '/gifts', 'giver', { recipientUid: 'receiver', giftId, quantity }, key);
    const results = await Promise.all(Array.from({ length: 4 }, () => gift('gift_crown', 50, `gift-${namespace}`)));
    expect(results.map(res => res.status).sort()).toEqual([200, 409, 409, 409]);
    expect(results.find(res => res.status === 200)?.body.gift).toMatchObject({ totalDiamondCost: 5000, rewardDiamondsUsed: 0 });
    expect((await gift('gift_crown', 2, `gift-more-${namespace}`)).body.code).toBe('insufficient_purchased_balance');
    expect((await account('giver')).balance).toBe(100);
    expect((await account('giver', 'reward_diamonds')).balance).toBe(500);
    expect((await account('receiver')).balance).toBe(0);
    expect((await app.call('GET', '/prestige', 'giver')).body).toMatchObject({
      vipTier: 'silver_vip', lifetimeEligibleSpent: 5000, purchasedDiamondsBalance: 100, holderEffectiveBalance: 14,
    });
  });

  it('links the audit record to the stored ledger transaction', async () => {
    const [record] = (await app.call('GET', '/admin/audit?action=gift_spend&outcome=succeeded', 'admin_user')).body.records;
    const stored = await ledger.getTransaction(record.transactionId);
    expect(stored).toMatchObject({ reference: record.reference, amount: record.amount });
    expect(stored?.metadata).toMatchObject({ nt_operation: 'gift_spend', nt_actor_uid: record.actorUid, nt_reason: 'Sent 50x Crown' });
  });

  it('refuses a transaction labelled with this namespace but held in foreign accounts', async () => {
    const a = await ledger.ensureAccount(`@other:${namespace}:a`, 'NTPD');
    const b = await ledger.ensureAccount(`@other:${namespace}:b`, 'NTPD');
    const { transaction } = await ledger.post({
      source: a, destination: b, amount: 1, reference: `forged-${namespace}`, description: 'x', allowOverdraft: true,
      metadata: { nt_namespace: namespace, nt_operation: 'deposit' },
    });
    expect((await admin('/refunds', { transactionId: transaction.id })).body.code).toBe('transaction_not_found');
  });

  it('reconciles every account and sums to zero', async () => {
    const report = (await app.call('GET', '/admin/reconciliation', 'admin_user')).body;
    expect(report.issues).toEqual([]);
    expect(report).toMatchObject({ balanced: true, currencyTotals: { NTPD: 0, NTRD: 0, USD: 0 } });
    expect(report.transactionsChecked).toBeGreaterThan(20);
  });
});
