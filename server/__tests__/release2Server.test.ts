import { describe, expect, test } from 'vitest';
import express from 'express';
import type { Server } from 'http';
import { redactPayoutForAdmin } from '../../src/lib/payoutPrivacy';
import { registerEconomyRoutes } from '../economyRoutes';

describe('Admin payout lists', () => {
  test('hide account details typed into free text', () => {
    const shown = redactPayoutForAdmin({
      payoutMethod: 'PK36SCBL0000001123456702',
      reviewNote: 'Send to PK36 SCBL 0000 0011 2345 6702 or ali@bank.pk, card 4111-1111-1111-1111, phone ۰۳۰۰۱۲۳۴۵۶۷',
      adminExceptionReason: 'account 00123456789012',
    });
    const text = JSON.stringify(shown);
    for (const secret of ['6702', '1111', 'ali@', '789012', '۴۵۶۷']) expect(text).not.toContain(secret);
    expect(shown.payoutMethod).toBe('other');
  });
  test('keep ordinary notes and methods, and do not change the stored record', () => {
    const raw = { payoutMethod: 'Easypaisa', reviewNote: 'Approved on 2026-12-01 after 3 checks, ticket 4821.' };
    const copy = { ...raw };
    expect(redactPayoutForAdmin(raw)).toEqual(copy);
    expect(raw).toEqual(copy);
    expect(redactPayoutForAdmin({ id: 'w1' })).toEqual({ id: 'w1' });
  });
});

describe('Badge settings route', () => {
  async function withServer(run: (patch: (body: any) => Promise<Response>, state: any) => Promise<void>, allowed = 30) {
    const state: any = { data: { prestigeSettings: {} }, version: 0, calls: 0 };
    const app = express();
    app.use(express.json());
    const db = {
      doc: (path: string) => ({ path }),
      // Retries like Firestore when the document changed between read and write.
      runTransaction: async (fn: any) => {
        for (;;) {
          const seen = state.version;
          let write: any = null;
          const result = await fn({
            get: async () => { const data = structuredClone(state.data); await new Promise(r => setTimeout(r, 5)); return { exists: true, data: () => data }; },
            update: (_ref: any, data: any) => { write = data; },
          });
          if (state.version !== seen) continue;
          state.data = { ...state.data, prestigeSettings: write.prestigeSettings };
          state.version += 1;
          return result;
        }
      },
    };
    registerEconomyRoutes({
      app, getDb: () => db, getNow: () => 1, withLock: (_k: string, fn: any) => fn(), isAdminPermissionDenied: () => false,
      requireAuthUser: async () => ({ uid: 'u1', token: 't', decoded: {} }),
      enforceRateLimit: async (_key: string, _max: number, _ms: number, res: any, message: string) => {
        state.calls += 1;
        if (state.calls <= allowed) return true;
        res.status(429).json({ error: message });
        return false;
      },
    } as any);
    const server = await new Promise<Server>(done => { const s = app.listen(0, '127.0.0.1', () => done(s)); });
    const url = `http://127.0.0.1:${(server.address() as any).port}/api/economy/prestige-settings`;
    try {
      await run(body => fetch(url, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }), state);
    } finally {
      await new Promise(done => server.close(done));
    }
  }

  test('two quick changes are both kept', async () => {
    await withServer(async (patch, state) => {
      const replies = await Promise.all([patch({ showVipBadge: false }), patch({ showHolderBadge: false })]);
      expect(replies.map(r => r.status)).toEqual([200, 200]);
      expect(state.data.prestigeSettings).toMatchObject({ showVipBadge: false, showHolderBadge: false, showCreatorBadge: true });
    });
  });
  test('too many changes are refused', async () => {
    await withServer(async patch => {
      expect((await patch({ showVipBadge: false })).status).toBe(200);
      expect((await patch({ showVipBadge: true })).status).toBe(429);
    }, 1);
  });
});
