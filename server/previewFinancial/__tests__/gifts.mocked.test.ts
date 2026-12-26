import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { DEFAULT_ECONOMY_CONFIG, DEFAULT_GIFT_CATALOG } from '../../../src/lib/economyConfig';
import type { GiftCatalogItem } from '../../../src/types/economy';
import { firestoreGiftProfiles } from '../giftSpendingService';
import { FakeLedger } from './fakeLedger';
import { startTestApp, type TestAppOptions } from './testApp';

const gift = (change: Partial<GiftCatalogItem>): GiftCatalogItem => ({ ...DEFAULT_GIFT_CATALOG[0], ...change });

describe('MOCKED: spending Purchased Diamonds on gifts', () => {
  let app: Awaited<ReturnType<typeof startTestApp>>;
  let ledger: FakeLedger;
  let options: TestAppOptions;
  let sequence = 0;

  const fund = (amount: number, kind = 'purchased_diamonds', userId = 'alice') =>
    app.call('POST', '/admin/deposits', 'admin_user', { userId, kind, amount, reason: 'fund' }, `fund-${++sequence}-key`);
  const send = (giftId: string, change: object = {}, key = `gift-${++sequence}-key`) =>
    app.call('POST', '/gifts', 'alice', { recipientUid: 'bob', giftId, quantity: 1, ...change }, key);
  const balances = async (uid = 'alice') =>
    (await app.call('GET', '/accounts', uid)).body.accounts.map((account: any) => account.balance);
  const prestige = async () => (await app.call('GET', '/prestige', 'alice')).body;

  beforeEach(async () => {
    ledger = new FakeLedger();
    options = {};
    options.profiles = {};
    app = await startTestApp(ledger, options);
  });
  afterEach(() => app.stop());

  it('charges the existing catalog price to Purchased Diamonds only', async () => {
    await fund(200);
    await fund(70, 'reward_diamonds');
    const res = await send('gift_rose', { quantity: 3, unitCost: 1, amount: 1, vipTier: 'diamond_elite' });
    expect(res.body.gift).toMatchObject({
      unitCost: 25, totalDiamondCost: 75, purchasedDiamondsUsed: 75, rewardDiamondsUsed: 0, discountAppliedPct: 0,
    });
    expect(await balances()).toEqual([125, 70, 0]);
    expect(await balances('bob')).toEqual([0, 0, 0]);
    expect(ledger.transactions.at(-1)?.metadata).toMatchObject({
      nt_operation: 'gift_spend', nt_actor_uid: 'alice', nt_reason: 'Sent 3x Rose', nt_recipient_uid: 'bob', nt_unit_cost: 25,
    });
  });

  it('never uses Reward Diamonds to cover a shortfall', async () => {
    await fund(20);
    await fund(1000, 'reward_diamonds');
    const res = await send('gift_rose');
    expect([res.status, res.body.code]).toEqual([400, 'insufficient_purchased_balance']);
    expect(await balances()).toEqual([20, 1000, 0]);
    expect((await prestige()).lifetimeEligibleSpent).toBe(0);
  });

  it('blocks a duplicate request, and a race on the same balance', async () => {
    await fund(100);
    expect((await send('gift_heart', {}, 'same-key')).status).toBe(200);
    const again = await send('gift_heart', {}, 'same-key');
    expect([again.status, again.body.code]).toEqual([409, 'duplicate_gift']);
    expect((await balances())[0]).toBe(90);
    const race = await Promise.all(Array.from({ length: 6 }, () => send('gift_super_star')));
    expect(race.filter(res => res.status === 200)).toHaveLength(1);
    expect((await balances())[0]).toBe(40);
  });

  it("does not let one user block another user's idempotency key", async () => {
    await fund(50);
    await fund(50, 'purchased_diamonds', 'carol');
    expect((await send('gift_heart', {}, 'shared-key')).status).toBe(200);
    const other = await app.call('POST', '/gifts', 'carol', { recipientUid: 'bob', giftId: 'gift_heart' }, 'shared-key');
    expect(other.status).toBe(200);
  });

  it('can be retried with the same key after an outage', async () => {
    await fund(50);
    ledger.failNext = 1;
    expect((await send('gift_heart', {}, 'outage-key')).body.code).toBe('ledger_unavailable');
    expect((await send('gift_heart', {}, 'outage-key')).status).toBe(200);
    expect((await balances())[0]).toBe(40);
  });

  it('applies the existing request rules', async () => {
    await fund(10_000);
    const code = async (giftId: string, change: object = {}, key?: string) => (await send(giftId, change, key)).body.code;
    expect(await code('gift_heart', { recipientUid: 'alice' })).toBe('invalid_recipient');
    expect(await code('gift_heart', { recipientUid: 'a:b' })).toBe('invalid_recipient');
    for (const quantity of [0, 101, 1.5, '2', null]) expect(await code('gift_heart', { quantity })).toBe('invalid_quantity');
    expect(await code('gift_heart', {}, 'x')).toBe('invalid_idempotency_key');
    expect(await code('gift_unknown')).toBe('gift_not_found');
    expect(await code('gift_castle')).toBe('room_only_gift');
    expect(await code('gift_heart', { contextType: 'voice_room' })).toBe('context_not_supported');
    expect((await balances())[0]).toBe(10_000);
  });

  it('applies the existing profile rules, and refuses gifts to approved creators', async () => {
    await fund(100);
    const cases = [
      [{ recipientExists: false }, 'user_not_found'],
      [{ blocked: true }, 'blocked'],
      [{ senderStanding: 'suspended' }, 'account_suspended'],
      [{ senderStanding: 'review_required' }, 'account_under_review'],
      [{ recipientIsCreator: true }, 'creator_gift_not_supported'],
    ] as const;
    for (const [profile, code] of cases) {
      options.profiles = profile;
      expect((await send('gift_heart')).body.code).toBe(code);
    }
    expect((await balances())[0]).toBe(100);
  });

  it('unlocks VIP gifts only at the existing thresholds', async () => {
    await fund(20_000);
    expect((await send('gift_phoenix')).body.code).toBe('vip_tier_required');
    await send('gift_crown', { quantity: 49 });
    expect((await prestige()).vipTier).toBe('none');
    expect((await send('gift_crown')).body.gift.prestige.vipTier).toBe('silver_vip');
    expect(await prestige()).toMatchObject({ vipTier: 'silver_vip', lifetimeEligibleSpent: 5000 });
    expect((await send('gift_phoenix')).status).toBe(200);
    expect((await send('gift_universe')).body.code).toBe('vip_tier_required');
  });

  it('applies Holder, expiry, discount and switch settings from the economy configuration', async () => {
    options.economyConfig = {
      ...DEFAULT_ECONOMY_CONFIG,
      gifts: [
        gift({ id: 'holder_gift', minHolderLevel: 1 }),
        gift({ id: 'old_gift', limitedUntil: '2020-01-01T00:00:00Z' }),
        gift({ id: 'vip_gift', isVipOnly: true }),
        gift({ id: 'any_gift', diamondCost: 1000 }),
      ],
      holderPolicy: { ...DEFAULT_ECONOMY_CONFIG.holderPolicy, calculationMethod: 'instant' },
      benefitPolicy: {
        tierDiscountsEnabled: true, mode: 'tier_all_gifts', maxDiscountPct: 10, selectedGiftIds: [],
        tierDiscountPctMap: { holder_1: 25 },
      },
    };
    await fund(4999);
    expect((await send('holder_gift')).body.code).toBe('holder_level_required');
    expect((await send('old_gift')).body.code).toBe('gift_expired');
    expect((await send('vip_gift')).body.code).toBe('vip_required');
    await fund(5000);
    expect((await send('any_gift')).body.gift).toMatchObject({ discountAppliedPct: 10, totalDiamondCost: 900 });
    options.economyConfig = { ...options.economyConfig, features: { ...DEFAULT_ECONOMY_CONFIG.features, giftsEnabled: false } };
    expect((await send('any_gift')).body.code).toBe('gifts_disabled');
  });

  it('keeps a permanent VIP tier, and refuses to refund Diamonds that were spent', async () => {
    const spent = (await fund(5000)).body.transaction;
    await send('gift_super_star', { quantity: 100 });
    const later = (await fund(6000)).body.transaction;
    const refund = (transactionId: string) =>
      app.call('POST', '/admin/refunds', 'admin_user', { transactionId, reason: 'chargeback' }, `refund-${++sequence}`);
    expect((await refund(spent.id)).body.code).toBe('refund_requires_review');
    expect((await refund(later.id)).status).toBe(200);
    expect(await prestige()).toMatchObject({ vipTier: 'silver_vip', lifetimeEligibleSpent: 5000, purchasedDiamondsBalance: 0 });
    options.economyConfig = {
      ...DEFAULT_ECONOMY_CONFIG,
      vipPolicy: {
        ...DEFAULT_ECONOMY_CONFIG.vipPolicy,
        tiers: DEFAULT_ECONOMY_CONFIG.vipPolicy.tiers.map(tier => ({ ...tier, minLifetimeEligibleSpent: 1_000_000 })),
      },
    };
    expect((await prestige()).vipTier).toBe('silver_vip');
  });

  it('cannot refund a gift or run an administrator operation as a user', async () => {
    await fund(100);
    const { transactionId } = (await send('gift_heart')).body.gift;
    const res = await app.call('POST', '/admin/refunds', 'admin_user', { transactionId, reason: 'undo gift' }, 'refund-gift');
    expect(res.body.code).toBe('not_refundable');
    const ctx = { actorUid: 'alice', actorRole: 'user', idempotencyKey: 'direct-call', reason: 'direct call' } as const;
    await expect(app.domain.deposit('alice', 'purchased_diamonds', 5, ctx)).rejects.toMatchObject({ code: 'admin_required' });
    await expect(app.domain.getAccounts('a:b')).rejects.toMatchObject({ code: 'invalid_id' });
  });

  it('audits spending with the actor, reason and transaction', async () => {
    await fund(100);
    const sent = (await send('gift_heart', { quantity: 2 })).body.gift;
    await send('gift_heart', { quantity: 100 });
    const records = (await app.call('GET', '/admin/audit?action=gift_spend', 'admin_user')).body.records;
    expect(records.map((item: any) => item.outcome)).toEqual(['failed', 'attempted', 'succeeded', 'attempted']);
    expect(records[2]).toMatchObject({
      actorUid: 'alice', actorRole: 'user', reason: 'Send 2x gift_heart', targetUid: 'alice', counterpartyUid: 'bob',
      amount: 20, transactionId: sent.transactionId, reference: sent.reference,
    });
    expect(records[0].code).toBe('insufficient_purchased_balance');
  });
});

describe('MOCKED: reading gift profiles from Firestore', () => {
  const dbWith = (docs: Record<string, object>) => ({
    doc: (path: string) => ({ get: async () => ({ exists: path in docs, data: () => docs[path] }) }),
  });

  it('prefers private financial values and sees blocks in both directions', async () => {
    const docs = {
      'users/alice': { accountStanding: 'good' },
      'users/alice/private/financial': { accountStanding: 'suspended' },
      'users/bob': { creatorStatus: 'approved' },
      'users/alice/blocks/bob': {},
    };
    expect(await firestoreGiftProfiles(() => dbWith(docs))('alice', 'bob')).toEqual({
      senderExists: true, recipientExists: true, blocked: true, senderStanding: 'suspended', recipientIsCreator: true,
    });
  });

  it('refuses instead of guessing when Firestore cannot be read', async () => {
    const denied = { doc: () => ({ get: async () => { throw new Error('PERMISSION_DENIED'); } }) };
    for (const db of [null, denied]) {
      await expect(firestoreGiftProfiles(() => db)('alice', 'bob')).rejects.toMatchObject({ code: 'profile_check_unavailable' });
    }
  });
});
