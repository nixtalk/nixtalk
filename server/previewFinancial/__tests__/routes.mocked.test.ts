import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { FakeLedger } from './fakeLedger';
import { startTestApp } from './testApp';

describe('MOCKED: preview financial routes', () => {
  let app: Awaited<ReturnType<typeof startTestApp>>;
  const ledger = new FakeLedger();
  const deposit = { userId: 'alice', kind: 'purchased_diamonds', amount: 100, reason: 'test top-up' };

  beforeAll(async () => {
    vi.spyOn(console, 'info').mockImplementation(() => {});
    app = await startTestApp(ledger);
  });
  afterAll(async () => {
    await app.stop();
    vi.restoreAllMocks();
  });

  it('requires sign-in everywhere', async () => {
    for (const [method, url] of [['GET', '/accounts'], ['GET', '/transactions'], ['GET', '/subscriptions'], ['POST', '/admin/deposits']]) {
      expect((await app.call(method, url, null)).status).toBe(401);
    }
  });

  it('refuses every administrator route to ordinary users', async () => {
    const routes = [
      ['GET', '/admin/health'], ['GET', '/admin/users/bob/accounts'], ['GET', '/admin/reconciliation'],
      ['POST', '/admin/deposits'], ['POST', '/admin/withdrawals'], ['POST', '/admin/transfers'], ['POST', '/admin/holds'],
      ['POST', '/admin/holds/txn_1/commit'], ['POST', '/admin/holds/txn_1/void'], ['POST', '/admin/refunds'],
    ];
    for (const [method, url] of routes) {
      const res = await app.call(method, url, 'alice', method === 'POST' ? deposit : undefined, 'key-12345');
      expect([url, res.status, res.body.code]).toEqual([url, 403, 'admin_required']);
    }
    expect(ledger.transactions).toHaveLength(0);
  });

  it('shows users only their own accounts, whatever they ask for', async () => {
    await app.call('POST', '/admin/deposits', 'admin_user', deposit, 'deposit-1');
    const alice = await app.call('GET', '/accounts', 'alice');
    const bob = await app.call('GET', '/accounts?uid=alice&userId=alice', 'bob');
    expect(alice.body.accounts[0]).toMatchObject({ kind: 'purchased_diamonds', balance: 100 });
    expect(bob.body.accounts.every((account: any) => account.balance === 0)).toBe(true);
    expect((await app.call('GET', '/transactions?kind=purchased_diamonds&uid=alice', 'bob')).body.transactions).toEqual([]);
  });

  it('requires an idempotency key, a reason and valid input', async () => {
    const send = (body: object, key?: string) => app.call('POST', '/admin/deposits', 'admin_user', body, key);
    expect((await send(deposit)).body.code).toBe('idempotency_key_required');
    expect((await send({ ...deposit, reason: '' }, 'key-12345')).body.code).toBe('reason_required');
    expect((await send({ ...deposit, kind: 'constructor' }, 'key-12345')).body.code).toBe('invalid_account_kind');
    expect((await send({ ...deposit, userId: 'a/../b' }, 'key-12345')).body.code).toBe('invalid_id');
    for (const amount of ['100', 1.5, -1, 0, null]) {
      expect((await send({ ...deposit, amount }, 'key-12345')).body.code).toBe('invalid_amount');
    }
  });

  it('keeps existing Diamond and withdrawal policies', async () => {
    const withdraw = (kind: string, amount: number) =>
      app.call('POST', '/admin/withdrawals', 'admin_user', { ...deposit, kind, amount }, `w-${kind}-${amount}`);
    expect((await withdraw('purchased_diamonds', 5000)).body.code).toBe('diamonds_not_cash_convertible');
    expect((await withdraw('reward_diamonds', 5000)).body.code).toBe('diamonds_not_cash_convertible');
    expect((await withdraw('creator_earnings', 2499)).body.code).toBe('below_minimum_withdrawal');
  });

  it('writes an audit entry for refused and successful attempts', async () => {
    const info = vi.mocked(console.info);
    info.mockClear();
    await app.call('POST', '/admin/deposits', 'alice', deposit, 'audit-key-1');
    await app.call('POST', '/admin/deposits', 'admin_user', deposit, 'audit-key-2');
    const entries = info.mock.calls.map(call => JSON.parse(call[1]));
    expect(entries.map(entry => [entry.actor, entry.outcome])).toEqual([['alice', 'admin_required'], ['admin_user', 'ok']]);
  });
});
