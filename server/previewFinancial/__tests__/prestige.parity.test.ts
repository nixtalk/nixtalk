import { describe, expect, it } from 'vitest';
import { computeEffectiveHolderBalance, DEFAULT_ECONOMY_CONFIG } from '../../../src/lib/economyConfig';
import type { HolderCalculationMethod } from '../../../src/types/economy';
import { getUtcDayId, resolveHolderWindowSnapshots, sendVirtualGift } from '../../economyEngine';
import type { LedgerTransaction } from '../ledgerAdapter';
import { evaluatePrestige } from '../prestige';
import { FakeLedger } from './fakeLedger';
import { startTestApp } from './testApp';

const DAY = 86_400_000;
const START = Date.UTC(2026, 10, 1, 9);

/** Just enough of Firestore to run the live economy engine unchanged. */
class FakeFirestore {
  docs = new Map<string, any>();
  private nextId = 0;

  doc(path: string) {
    const write = (data: any, options?: { merge?: boolean }) =>
      void this.docs.set(path, { ...(options?.merge ? this.docs.get(path) : {}), ...data });
    return {
      id: path.split('/').pop()!,
      get: async () => ({ exists: this.docs.has(path), id: path.split('/').pop()!, data: () => this.docs.get(path) }),
      set: async (data: any, options?: { merge?: boolean }) => write(data, options),
      update: async (data: any) => write(data, { merge: true }),
      write,
    };
  }

  collection(path: string) {
    return {
      doc: () => this.doc(`${path}/auto_${(this.nextId += 1)}`),
      get: async () => ({
        docs: [...this.docs].filter(([key]) => key.startsWith(`${path}/`)).map(([key, data]) => ({ id: key.split('/').pop(), data: () => data })),
      }),
    };
  }

  async runTransaction<T>(work: (tx: any) => Promise<T>): Promise<T> {
    return work({
      get: (ref: any) => ref.get(),
      set: (ref: any, data: any, options: any) => ref.write(data, options),
      update: (ref: any, data: any) => ref.write(data, { merge: true }),
    });
  }
}

/** Small repeatable random number generator. */
function randomFrom(seed: number) {
  let state = seed;
  return (max: number) => {
    state = (state * 48271) % 2147483647;
    return state % max;
  };
}

describe('PARITY: preview rules against the live economy engine', () => {
  it('charges the same price and reaches the same VIP and Holder standing as sendVirtualGift', async () => {
    const random = randomFrom(7);
    let nowMs = START;
    const ledger = new FakeLedger(() => nowMs);
    const app = await startTestApp(ledger, { getNow: () => nowMs });
    const db = new FakeFirestore();
    db.docs.set('users/alice', { displayName: 'Alice' });
    db.docs.set('users/bob', { displayName: 'Bob' });
    db.docs.set('users/alice/private/financial', { legacyMigrationDone: true, purchasedDiamondsBalance: 200_000 });
    db.docs.set(`users/alice/holderSnapshots/${getUtcDayId(nowMs)}`, {
      dayId: getUtcDayId(nowMs), purchasedDiamondsBalance: 200_000,
    });
    const top = { userId: 'alice', kind: 'purchased_diamonds', amount: 200_000, reason: 'same start' };
    await app.call('POST', '/admin/deposits', 'admin_user', top, 'starting-balance');

    const gifts = ['gift_rose', 'gift_crown', 'gift_car', 'gift_phoenix', 'gift_universe', 'gift_castle'];
    const outcomes = new Set<string>();
    for (let i = 0; i < 60; i += 1) {
      nowMs += random(3) * DAY;
      const request = { recipientUid: 'bob', giftId: gifts[random(gifts.length)], quantity: 1 + random(9) };
      const live = await sendVirtualGift({
        db, senderUid: 'alice', ...request, contextType: 'user_profile', fundingSource: 'purchased_only',
        idempotencyKey: `gift_${i}`, nowMs, withLock: (_key, fn) => fn(),
      }).then(
        gift => ({
          cost: gift.totalDiamondCost, unit: gift.unitCost, left: gift.senderBalances.purchasedDiamondsBalance,
          holder: gift.senderBalances.holderLevel, vip: gift.senderBalances.vipTier,
        }),
        err => ({ status: err.statusCode, code: err.code })
      );
      const res = await app.call('POST', '/gifts', 'alice', request, `gift_${i}`);
      const { gift } = res.body;
      const preview = gift
        ? {
            cost: gift.totalDiamondCost, unit: gift.unitCost, left: gift.prestige.purchasedDiamondsBalance,
            holder: gift.prestige.holderLevel, vip: gift.prestige.vipTier,
          }
        : { status: res.status, code: res.body.code };
      expect([i, request, preview]).toEqual([i, request, live]);
      outcomes.add('code' in live ? live.code : `${live.vip}/${live.holder}`);
    }
    await app.stop();
    // The comparison is only worth something if it met refusals and several tiers.
    expect(outcomes).toContain('room_only_gift');
    expect(outcomes).toContain('vip_tier_required');
    expect(outcomes).toContain('insufficient_purchased_balance');
    expect(outcomes.size).toBeGreaterThan(6);
  });

  it.each<HolderCalculationMethod>(['rolling_7d_avg', 'rolling_14d_avg', 'monthly_snapshot', 'instant'])(
    'calculates the same Holder balance as the live engine (%s)',
    async method => {
      for (let seed = 1; seed <= 40; seed += 1) {
        const random = randomFrom(seed);
        const db = new FakeFirestore();
        const rows: LedgerTransaction[] = [];
        let balance = 0;
        let nowMs = START;
        for (let i = 0; i < 25; i += 1) {
          nowMs += random(3) * DAY + random(3600) * 1000;
          const credit = balance === 0 || random(2) === 0;
          const amount = 1 + random(credit ? 60_000 : balance);
          balance += credit ? amount : -amount;
          rows.unshift({
            id: `txn_${i}`, parentId: '', reference: `ref_${i}`, amount, currency: 'NTPD', status: 'APPLIED', description: '',
            sourceId: credit ? 'issuance' : 'alice', destinationId: credit ? 'alice' : 'spent',
            createdAt: new Date(nowMs).toISOString(), metadata: { nt_operation: credit ? 'deposit' : 'transfer' },
          });
          const dayId = getUtcDayId(nowMs);
          db.docs.set(`users/alice/holderSnapshots/${dayId}`, { dayId, purchasedDiamondsBalance: balance });
        }
        nowMs += random(9) * DAY;
        const snapshots = await resolveHolderWindowSnapshots({
          db, uid: 'alice', method, todayDayId: getUtcDayId(nowMs), overrideTodayBalance: balance,
        });
        const config = { ...DEFAULT_ECONOMY_CONFIG, holderPolicy: { ...DEFAULT_ECONOMY_CONFIG.holderPolicy, calculationMethod: method } };
        const preview = evaluatePrestige({ accountId: 'alice', rows, config, nowMs });
        expect(preview.purchasedDiamondsBalance).toBe(balance);
        expect(preview.holderEffectiveBalance).toBe(computeEffectiveHolderBalance(balance, snapshots, method, 'full_window'));
      }
    }
  );

  it('removes a refunded purchase from earlier days, as the live engine does', () => {
    const row = (id: string, day: number, amount: number, metadata: object, credit = true): LedgerTransaction => ({
      id, parentId: '', reference: id, amount, currency: 'NTPD', status: 'APPLIED', description: '',
      sourceId: credit ? 'issuance' : 'alice', destinationId: credit ? 'alice' : 'issuance',
      createdAt: new Date(START + day * DAY).toISOString(), metadata: metadata as any,
    });
    const rows = [
      row('refund', 6, 70_000, { nt_operation: 'refund', nt_refund_of: 'refunded' }, false),
      row('refunded', 0, 70_000, { nt_operation: 'deposit' }),
      row('kept', 0, 35_000, { nt_operation: 'deposit' }),
    ];
    const result = evaluatePrestige({ accountId: 'alice', rows, config: DEFAULT_ECONOMY_CONFIG, nowMs: START + 6 * DAY });
    expect(result).toMatchObject({ holderEffectiveBalance: 35_000, holderLevel: 3, purchasedDiamondsBalance: 35_000 });
  });
});
