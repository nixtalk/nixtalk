import express from 'express';
import type { Server } from 'http';
import type { AddressInfo } from 'net';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { registerEconomyRoutes } from '../economyRoutes';

const FULL_ACCOUNT = 'PK36HABB0001234567890';
const REVIEW = {
  reviewNote: 'internal note',
  reviewedByUid: 'admin_uid',
};
/** Old records that hold a full account number where a mask belongs. */
const store = new Map<string, any>([
  ['users/creator', { uid: 'creator', creatorStatus: 'approved' }],
  ['creatorApplications/creator', {
    uid: 'creator', displayName: 'Creator', status: 'approved', payoutCountry: 'PK', payoutAccountSummary: FULL_ACCOUNT,
    iban: FULL_ACCOUNT, adminExceptionReason: 'internal reason', ...REVIEW,
  }],
  ['withdrawalRequests/wd_1', {
    creatorUid: 'creator', creatorName: 'Creator', currency: 'PKR', amountUsdCents: 5000, amountLocal: 14000, status: 'paid',
    payoutMethod: 'bank_transfer', payoutDestinationMasked: FULL_ACCOUNT, payoutDestination: FULL_ACCOUNT, accountNumber: FULL_ACCOUNT,
    payoutDestinationEncrypted: 'blob', hasEncryptedDestination: true, externalPayoutRef: 'WIRE_1', idempotencyKey: 'idem_1', ...REVIEW,
  }],
]);
const writes: string[] = [];

const docRef = (path: string): any => {
  const write = async () => void writes.push(path);
  const id = path.split('/').pop();
  return { path, id, get: async () => ({ id, exists: store.has(path), data: () => store.get(path) }), set: write, update: write };
};
const query = (prefix: string, filters: Array<[string, any]> = []): any => ({
  doc: (id: string) => docRef(`${prefix}/${id}`),
  where: (field: string, _op: string, value: any) => query(prefix, [...filters, [field, value]]),
  orderBy: () => query(prefix, filters),
  limit: () => query(prefix, filters),
  async get() {
    const docs = [...store]
      .filter(([path, data]) => path.startsWith(`${prefix}/`) && !path.slice(prefix.length + 1).includes('/') &&
        filters.every(([field, value]) => data[field] === value))
      .map(([path, data]) => ({ id: path.split('/').pop(), data: () => ({ ...data }) }));
    return { docs, size: docs.length, empty: docs.length === 0 };
  },
});

describe('Payout privacy in server responses', () => {
  let server: Server;
  const get = async (path: string, uid: string): Promise<any> => {
    const { port } = server.address() as AddressInfo;
    const res = await fetch(`http://127.0.0.1:${port}/api/economy${path}`, { headers: { Authorization: uid } });
    expect(res.status).toBe(200);
    return res.json();
  };

  beforeAll(async () => {
    const app = express();
    registerEconomyRoutes({
      app,
      getDb: () => ({ doc: docRef, collection: (path: string) => query(path) }),
      getNow: () => Date.UTC(2026, 11, 27),
      requireAuthUser: async (req: any) => ({ uid: req.headers.authorization, decoded: { admin: req.headers.authorization === 'boss' } }),
      withLock: (_key: string, run: any) => run(),
      enforceRateLimit: () => true,
      isAdminPermissionDenied: () => false,
    } as any);
    server = app.listen(0, '127.0.0.1');
    await new Promise(done => server.once('listening', done));
  });
  afterAll(() => void server.close());

  it.each(['/ledger', '/creator/summary'])('GET %s gives the creator masked, creator-visible fields only', async path => {
    const body = await get(path, 'creator');
    expect(body.withdrawals).toEqual([{
      id: 'wd_1', creatorUid: 'creator', creatorName: 'Creator', currency: 'PKR', amountUsdCents: 5000, amountLocal: 14000,
      status: 'paid', payoutMethod: 'bank_transfer', payoutDestinationMasked: '****7890', payoutProviderConfigured: false,
    }]);
    const text = JSON.stringify(body);
    for (const secret of [FULL_ACCOUNT, 'internal', 'admin_uid', 'WIRE_1', 'idem_1', 'blob']) expect(text).not.toContain(secret);
  });

  it('GET /creator/summary masks the application', async () => {
    expect((await get('/creator/summary', 'creator')).application).toEqual({
      uid: 'creator', displayName: 'Creator', status: 'approved', payoutCountry: 'PK', payoutAccountSummary: '****7890',
    });
  });

  it('GET /creator/summary returns no application when none exists', async () => {
    expect((await get('/creator/summary', 'someone_else')).application).toBeNull();
  });

  it('gives administrators their review fields, but no full account number', async () => {
    const [{ withdrawals }, { applications }] = [
      await get('/admin/withdrawals', 'boss'),
      await get('/admin/creator-applications', 'boss'),
    ];
    expect(withdrawals[0]).toMatchObject({ payoutDestinationMasked: '****7890', externalPayoutRef: 'WIRE_1', ...REVIEW });
    expect(applications[0]).toMatchObject({ payoutAccountSummary: '****7890', ...REVIEW });
    expect(JSON.stringify([withdrawals, applications])).not.toContain(FULL_ACCOUNT);
  });

  it('never changes the stored records', () => {
    expect(store.get('withdrawalRequests/wd_1').payoutDestinationMasked).toBe(FULL_ACCOUNT);
    expect(writes.filter(path => /withdrawal|creatorApplications/.test(path))).toEqual([]);
  });
});
