import express from 'express';
import type { Server } from 'http';
import type { AddressInfo } from 'net';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { DEFAULT_ECONOMY_CONFIG } from '../../src/lib/economyConfig';
import { createWithdrawalRequest, getEffectiveEconomyConfig, transitionWithdrawalStatus } from '../economyEngine';
import { registerEconomyRoutes } from '../economyRoutes';

const store = new Map<string, any>();
let writes: string[] = [];
let configReadFails = false;

const docRef = (path: string): any => ({
  path,
  id: path.split('/').pop(),
  async get() {
    if (configReadFails && path.startsWith('economyConfigs/')) throw new Error('Firestore is unavailable');
    const data = store.get(path);
    return { exists: data !== undefined, id: path.split('/').pop(), ref: docRef(path), data: () => data && { ...data } };
  },
  async set(data: any) {
    writes.push(path);
    store.set(path, data);
  },
  async update(data: any) {
    writes.push(path);
    store.set(path, { ...store.get(path), ...data });
  },
});

const query = (prefix: string, filters: Array<[string, any]> = []): any => ({
  doc: (id = `auto_${store.size}`) => docRef(`${prefix}/${id}`),
  where: (field: string, _op: string, value: any) => query(prefix, [...filters, [field, value]]),
  orderBy: () => query(prefix, filters),
  limit: () => query(prefix, filters),
  async get() {
    const paths = [...store.keys()].filter(
      path =>
        path.startsWith(`${prefix}/`) &&
        !path.slice(prefix.length + 1).includes('/') &&
        filters.every(([field, value]) => store.get(path)[field] === value)
    );
    const docs = paths.map(path => ({ id: path.split('/').pop(), ref: docRef(path), data: () => ({ ...store.get(path) }) }));
    return { docs, size: docs.length, empty: docs.length === 0 };
  },
});

const db = {
  doc: docRef,
  collection: (path: string) => query(path),
  runTransaction: (run: any) =>
    run({ get: (ref: any) => ref.get(), set: (ref: any, data: any) => ref.set(data), update: (ref: any, data: any) => ref.update(data) }),
};

const STATUSES = ['pending_review', 'approved', 'processing', 'paid', 'rejected', 'failed', 'cancelled'];
const ACTIONS = ['approved', 'processing', 'paid', 'rejected', 'failed', 'cancelled'];
const IBAN = 'PK36HABB0001234567890';

describe('Creator withdrawal lock', () => {
  let server: Server;
  let base: string;

  const call = async (method: string, path: string, uid: string, body?: object) => {
    const res = await fetch(`${base}/api/economy${path}`, {
      method,
      headers: { 'Content-Type': 'application/json', Authorization: uid },
      body: body && JSON.stringify(body),
    });
    return { status: res.status, body: (await res.json()) as any };
  };
  const request = (extra: object = {}) =>
    call('POST', '/creator/withdrawals', 'creator', {
      currency: 'USD', amountUsdCents: 5000, payoutMethod: 'bank_transfer', payoutDestination: IBAN, idempotencyKey: 'wd_new_1', ...extra,
    });

  /** Runs a call and proves that nothing in the database was written or changed. */
  const expectRefused = async (attempt: Promise<{ status: number; body: any }>, code: string) => {
    const before = structuredClone([...store]);
    writes = [];
    const res = await attempt;
    expect([res.status, res.body.code]).toEqual([403, code]);
    expect(writes).toEqual([]);
    expect([...store]).toEqual(before);
    return res;
  };

  beforeAll(async () => {
    const app = express();
    app.use(express.json());
    registerEconomyRoutes({
      app,
      getDb: () => db,
      getNow: () => Date.UTC(2026, 11, 27),
      requireAuthUser: async (req: any) => ({ uid: req.headers.authorization, decoded: { admin: req.headers.authorization === 'boss' } }),
      withLock: (_key: string, run: any) => run(),
      enforceRateLimit: () => true,
      isAdminPermissionDenied: () => false,
      isProduction: false,
    } as any);
    server = app.listen(0, '127.0.0.1');
    await new Promise(resolve => server.once('listening', resolve));
    base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  });
  afterAll(() => void server.close());

  beforeEach(() => {
    store.clear();
    configReadFails = false;
    // A verified creator with funds, and a stored configuration that says everything is allowed.
    store.set('users/creator', { uid: 'creator', creatorStatus: 'approved', creatorVerified: true });
    store.set('users/creator/private/financial', {
      creatorAvailableEarningsCents: 90_000, creatorReservedEarningsCents: 35_000, creatorPaidEarningsCents: 4000,
    });
    store.set('economyConfigs/current', {
      features: { withdrawalsEnabled: true }, creatorPolicy: { payoutProvidersConfigured: true },
    });
    for (const status of STATUSES) {
      store.set(`withdrawalRequests/wd_${status}`, {
        id: `wd_${status}`, creatorUid: 'creator', creatorName: 'Creator', currency: 'PKR', amountUsdCents: 5000, status,
        payoutDestinationMasked: '*****7890', payoutDestination: IBAN, payoutDestinationEncrypted: { ciphertext: 'secret' },
        ...(status === 'paid' ? { externalPayoutRef: 'WIRE_OLD_1' } : {}),
      });
      store.set(`payoutSecrets/wd_${status}`, { payoutDestinationEncrypted: { ciphertext: 'secret' } });
    }
    store.set('economyAuditLogs/old', { action: 'withdrawal_paid', targetId: 'wd_paid' });
  });

  it.each(['USD', 'PKR'])('refuses a new %s request before touching the database', async currency => {
    await expectRefused(request({ currency }), 'withdrawals_disabled');
  });

  it.each(STATUSES.flatMap(from => ACTIONS.map(to => [from, to])))('refuses an administrator moving %s to %s', async (from, to) => {
    const body = { nextStatus: to, externalPayoutRef: 'WIRE_9999', reviewNote: 'x' };
    await expectRefused(call('POST', `/admin/withdrawals/wd_${from}/action`, 'boss', body), 'withdrawals_disabled');
  });

  it('refuses a creator cancelling, which would release reserved earnings', async () => {
    await expectRefused(call('POST', '/creator/withdrawals/wd_pending_review/cancel', 'creator'), 'withdrawals_disabled');
  });

  it('still tells non-administrators apart', async () => {
    await expectRefused(call('POST', '/admin/withdrawals/wd_approved/action', 'creator', { nextStatus: 'paid' }), 'admin_required');
  });

  it('is enforced in the engine itself, whoever calls it', async () => {
    writes = [];
    await expect(createWithdrawalRequest({} as any)).rejects.toMatchObject({ code: 'withdrawals_disabled' });
    await expect(transitionWithdrawalStatus({ isAdmin: true, nextStatus: 'paid' } as any)).rejects.toMatchObject({ code: 'withdrawals_disabled' });
    expect(writes).toEqual([]);
  });

  it('stays locked when the configuration allows it, is missing, or cannot be read', async () => {
    const setups = [() => {}, () => void store.delete('economyConfigs/current'), () => void (configReadFails = true)];
    for (const setup of setups) {
      setup();
      const config = await getEffectiveEconomyConfig(db);
      expect([config.features.withdrawalsEnabled, config.creatorPolicy.payoutProvidersConfigured]).toEqual([false, false]);
      await expectRefused(request(), 'withdrawals_disabled');
    }
    expect((await getEffectiveEconomyConfig(null)).features.withdrawalsEnabled).toBe(false);
    expect(DEFAULT_ECONOMY_CONFIG.features.withdrawalsEnabled).toBe(false);
  });

  it.each([true, 'true', 1, null])('refuses an administrator setting the switches to %j', async value => {
    const save = (configPatch: object) => call('PUT', '/admin/config', 'boss', { configPatch, reason: 'try' });
    await expectRefused(save({ features: { withdrawalsEnabled: value } }), 'withdrawals_locked');
    await expectRefused(save({ creatorPolicy: { payoutProvidersConfigured: value } }), 'withdrawals_locked');
  });

  it('still saves other settings and keeps the approved values', async () => {
    const res = await call('PUT', '/admin/config', 'boss', { configPatch: { features: { campaignsEnabled: false } }, reason: 'pause' });
    expect(res.status).toBe(200);
    expect(store.get('economyConfigs/current')).toMatchObject({
      features: { campaignsEnabled: false, withdrawalsEnabled: false, purchasesEnabled: true, giftsEnabled: true },
      creatorPolicy: { creatorSharePct: 50, platformSharePct: 50, diamondNetValueUsdCents: 0.5, payoutProvidersConfigured: false },
    });
  });

  it('hides full payout details but keeps the history readable', async () => {
    const reveal = await expectRefused(call('GET', '/admin/withdrawals/wd_approved/payout-details', 'boss'), 'payout_details_hidden');
    const admin = await call('GET', '/admin/withdrawals', 'boss');
    const own = await call('GET', '/ledger', 'creator');
    for (const list of [admin.body.withdrawals, own.body.withdrawals]) {
      expect(list.map((item: any) => item.status).sort()).toEqual([...STATUSES].sort());
      expect(list.every((item: any) => item.payoutDestinationMasked === '*****7890')).toBe(true);
    }
    expect(admin.body.withdrawals.find((item: any) => item.status === 'paid').externalPayoutRef).toBe('WIRE_OLD_1');
    const visible = JSON.stringify([reveal.body, admin.body, own.body]);
    expect(visible).not.toContain(IBAN);
    expect(visible).not.toContain('ciphertext');
  });
});
