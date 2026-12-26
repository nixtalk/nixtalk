import fs from 'fs/promises';
import path from 'path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { AuditRecord } from '../auditLog';
import { FakeLedger } from './fakeLedger';
import { startTestApp } from './testApp';

describe('MOCKED: financial audit records', () => {
  let app: Awaited<ReturnType<typeof startTestApp>>;
  let ledger: FakeLedger;
  let nowMs: number;
  const deposit = { userId: 'alice', kind: 'purchased_diamonds', amount: 100, reason: 'test top-up' };
  const search = async (query = ''): Promise<AuditRecord[]> =>
    (await app.call('GET', `/admin/audit${query}`, 'admin_user')).body.records;

  beforeEach(async () => {
    nowMs = Date.UTC(2026, 11, 20);
    ledger = new FakeLedger();
    app = await startTestApp(ledger, { getNow: () => nowMs });
  });
  afterEach(async () => {
    await app.stop();
    vi.restoreAllMocks();
  });

  it('records actor, action, reason and transaction for each administrator operation', async () => {
    const paid = (await app.call('POST', '/admin/deposits', 'admin_user', deposit, 'deposit-1')).body.transaction;
    const [done, attempted] = await search('?action=deposit');
    expect(done).toMatchObject({
      actorUid: 'admin_user', actorRole: 'admin', action: 'deposit', outcome: 'succeeded', reason: 'test top-up',
      targetUid: 'alice', kind: 'purchased_diamonds', amount: 100, currency: 'NTPD',
      transactionId: paid.id, reference: paid.reference, namespace: 'test_unit', at: '2026-12-20T00:00:00.000Z',
    });
    expect(attempted).toMatchObject({ outcome: 'attempted', operationId: done.operationId });

    await app.call('POST', '/admin/deposits', 'admin_user', deposit, 'deposit-1');
    expect((await search('?action=deposit'))[0]).toMatchObject({ outcome: 'succeeded', code: 'replayed', transactionId: paid.id });
  });

  it('records who settled a hold and why', async () => {
    await app.call('POST', '/admin/deposits', 'admin_user', deposit, 'deposit-1');
    const body = { fromUserId: 'alice', toUserId: 'bob', kind: 'purchased_diamonds', amount: 10, reason: 'escrow' };
    const hold = (await app.call('POST', '/admin/holds', 'admin_user', body, 'hold-key-1')).body.transaction;
    await app.call('POST', `/admin/holds/${hold.id}/void`, 'admin_user', { reason: 'order cancelled' }, 'void-key-1');
    const records = await search('?action=hold_void');
    expect(records.map(item => item.outcome)).toEqual(['succeeded', 'attempted']);
    expect(records[1]).toMatchObject({ actorUid: 'admin_user', reason: 'order cancelled', transactionId: hold.id });
  });

  it('records refused and failed attempts once each', async () => {
    await app.call('POST', '/admin/deposits', 'mallory', deposit, 'deposit-1');
    expect(await search('?actorUid=mallory')).toMatchObject([{ outcome: 'denied', code: 'admin_required', actorRole: 'user' }]);
    await app.call('POST', '/admin/deposits', 'admin_user', { ...deposit, amount: -5 }, 'deposit-2');
    expect(await search('?outcome=failed')).toMatchObject([{ action: 'post /deposits', code: 'invalid_amount' }]);
    await app.call('POST', '/admin/withdrawals', 'admin_user', { ...deposit, amount: 5000 }, 'withdraw-1');
    expect((await search('?outcome=failed')).map(item => item.code)).toEqual(['diamonds_not_cash_convertible', 'invalid_amount']);
  });

  it('filters by person, transaction and time, and validates filters', async () => {
    await app.call('POST', '/admin/deposits', 'admin_user', deposit, 'deposit-1');
    nowMs += 86_400_000;
    const second = (await app.call('POST', '/admin/deposits', 'admin_user', { ...deposit, userId: 'bob' }, 'deposit-2')).body.transaction;
    expect((await search('?action=deposit&targetUid=bob')).map(item => item.targetUid)).toEqual(['bob', 'bob']);
    expect(await search(`?transactionId=${second.id}`)).toHaveLength(1);
    expect((await search('?action=deposit&to=2026-12-20')).every(item => item.targetUid === 'alice')).toBe(true);
    expect((await search('?action=deposit&from=2026-12-21')).every(item => item.targetUid === 'bob')).toBe(true);
    expect(await search('?action=deposit&limit=1')).toHaveLength(1);
    expect((await app.call('GET', '/admin/audit?from=yesterday', 'admin_user')).body.code).toBe('invalid_filter');
    expect((await app.call('GET', '/admin/audit?action=a&action=b', 'admin_user')).body.code).toBe('invalid_filter');
  });

  it('records administrators reading user data, and Paddle money', async () => {
    await app.call('GET', '/admin/users/alice/accounts', 'admin_user');
    expect(await search('?targetUid=alice')).toMatchObject([{ action: 'get /users/:uid/accounts', outcome: 'succeeded' }]);
    await app.domain.recordSubscriptionMoney({ type: 'payment', externalId: 'txn_p', amount: 999, currency: 'USD', uid: 'alice' });
    expect((await search('?action=subscription_payment'))[0]).toMatchObject({ actorUid: 'paddle_webhook', actorRole: 'system', amount: 999 });
  });

  it('moves no value when the attempt cannot be recorded', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    await fs.mkdir(path.join(app.dir, 'audit.jsonl'));
    const res = await app.call('POST', '/admin/deposits', 'admin_user', deposit, 'deposit-1');
    expect([res.status, res.body.code]).toEqual([503, 'audit_unavailable']);
    expect(ledger.transactions).toHaveLength(0);
  });

  it('survives a line cut short by a crash, and keeps the file private', async () => {
    const file = path.join(app.dir, 'audit.jsonl');
    await app.call('POST', '/admin/deposits', 'admin_user', deposit, 'deposit-1');
    await fs.appendFile(file, '\n{"id":"cut');
    await app.call('POST', '/admin/deposits', 'admin_user', deposit, 'deposit-2');
    expect(await search('?action=deposit')).toHaveLength(4);
    expect((await fs.stat(file)).mode & 0o777).toBe(0o600);
  });
});
