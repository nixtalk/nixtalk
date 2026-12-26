import React from 'react';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { renderToStaticMarkup } from 'react-dom/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';

/** A small in-memory Firestore, so the real queries of the default reader run without a network. */
const fake = vi.hoisted(() => ({
  docs: new Map<string, Record<string, any>>(),
  denied: new Set<string>(),
  /** Paths that Firestore cannot reach, so it answers from the local cache. */
  cached: new Set<string>(),
  unreachable: new Set<string>(),
  missingIndexes: new Set<string>(),
  queries: [] as Array<{ path: string; ordered: boolean; limit: number }>,
}));

vi.mock('../firebase', () => ({ db: {}, auth: { currentUser: null } }));
vi.mock('firebase/firestore', async importOriginal => {
  const failure = (code: string) => Object.assign(new Error(code), { code });
  const toMs = (value: any) => (typeof value === 'number' ? value : value.seconds * 1000);
  return {
    ...(await importOriginal<typeof import('firebase/firestore')>()),
    doc: (_db: unknown, ...parts: string[]) => ({ path: parts.join('/') }),
    collection: (_db: unknown, ...parts: string[]) => ({ path: parts.join('/') }),
    where: (field: string, _op: string, value: unknown) => ({ kind: 'where', field, value }),
    orderBy: (field: string, direction: string) => ({ kind: 'orderBy', field, direction }),
    limit: (count: number) => ({ kind: 'limit', count }),
    query: (source: any, ...constraints: any[]) => ({ path: source.path, constraints }),
    getDoc: async (ref: any) => {
      if (fake.denied.has(ref.path)) throw failure('permission-denied');
      const data = fake.docs.get(ref.path);
      const fromCache = fake.cached.has(ref.path);
      // As in the SDK: a missing document is an error while offline, a missing list is not.
      if (fake.unreachable.has(ref.path) || (fromCache && !data)) throw failure('unavailable');
      return { exists: () => data !== undefined, data: () => data, metadata: { fromCache } };
    },
    getDocs: async ({ path, constraints }: any) => {
      const order = constraints.find((c: any) => c.kind === 'orderBy');
      const filter = constraints.find((c: any) => c.kind === 'where');
      const max = constraints.find((c: any) => c.kind === 'limit').count;
      fake.queries.push({ path, ordered: Boolean(order), limit: max });
      if (fake.denied.has(path)) throw failure('permission-denied');
      if (fake.unreachable.has(path)) throw failure('unavailable');
      if (order && filter && fake.missingIndexes.has(path)) throw failure('failed-precondition');
      let rows = [...fake.docs]
        .filter(([key]) => key.startsWith(`${path}/`) && !key.slice(path.length + 1).includes('/'))
        .map(([key, data]) => ({ id: key.slice(path.length + 1), data }));
      if (filter) rows = rows.filter(row => row.data[filter.field] === filter.value);
      // Without orderBy, Firestore returns documents by id, not by date.
      rows.sort((a, b) => (a.id < b.id ? -1 : 1));
      if (order) {
        rows = rows.filter(row => row.data[order.field] !== undefined);
        rows.sort((a, b) => toMs(a.data[order.field]) - toMs(b.data[order.field]));
        if (order.direction === 'desc') rows.reverse();
      }
      return {
        docs: rows.slice(0, max).map(row => ({ id: row.id, data: () => row.data })),
        metadata: { fromCache: fake.cached.has(path) },
      };
    },
  };
});

import { CreatorReadOnlyFallback } from '../../components/economy/CreatorReadOnlyFallback';
import { RewardProgressCards } from '../../components/economy/RewardProgressCards';
import { WalletOverviewCards } from '../../components/economy/WalletOverviewCards';
import {
  fetchReadOnlyCreatorStudioSummary,
  fetchReadOnlyEconomyLedger,
  fetchReadOnlyEconomySummary,
} from '../economyReadOnlyFallback';
import {
  CREATOR_VISIBLE_APPLICATION_KEYS,
  CREATOR_VISIBLE_WITHDRAWAL_KEYS,
  maskPayoutAccount,
  toCreatorVisibleApplication,
  toCreatorVisibleWithdrawal,
} from '../payoutPrivacy';
import { formatAvailableNumber, isSourceAvailable, listUnavailableSources } from '../readOnlyAvailability';

const NOW = Date.UTC(2026, 4, 15, 12);
const FULL_ACCOUNT = 'PK36MEZN0002810104421999';
const USER = 'users/alice';
const FINANCIAL = 'users/alice/private/financial';
const loadSummary = () => fetchReadOnlyEconomySummary('alice', undefined, NOW);
/** Text only, with the comments and tags React adds taken out. */
const render = (element: React.ReactElement) =>
  renderToStaticMarkup(element).replace(/<!-- -->/g, '').replace(/<[^>]+>/g, '|');
const renderWallet = async () => render(React.createElement(WalletOverviewCards, { summary: await loadSummary() }));
const rewardsElement = async () =>
  React.createElement(RewardProgressCards, {
    summary: await loadSummary(),
    actionBusy: null,
    onRewardAction: () => {},
  });

beforeEach(() => {
  fake.docs.clear();
  fake.denied.clear();
  fake.cached.clear();
  fake.unreachable.clear();
  fake.missingIndexes.clear();
  fake.queries.length = 0;
  fake.docs.set(USER, {
    uid: 'alice',
    creatorStatus: 'approved',
    followersCount: 64,
    consecutiveStreakDays: 4,
    lastQualifiedDayId: '2026-05-15',
    qualifyingDayHistory: ['2026-05-12', '2026-05-13', '2026-05-14', '2026-05-15'],
  });
  fake.docs.set(FINANCIAL, {
    legacyMigrationDone: true,
    purchasedDiamondsBalance: 5000,
    rewardDiamondsBalance: 25,
    lifetimeEligibleSpent: 1200,
    creatorAvailableEarningsCents: 1500,
  });
  fake.docs.set('users/alice/dailyActivity/2026-05-15', { activeMillis: 35 * 60_000 });
});

describe('M1: wallet balances are never invented', () => {
  it('shows real balances when every source was read', async () => {
    const text = await renderWallet();
    expect(text).toContain('5,025 💎');
    expect(text).toContain('$15.00');
    expect(text).not.toContain('navailable');
    expect(listUnavailableSources((await loadSummary()).readOnlyAvailability)).toEqual([]);
  });

  it('shows Unavailable, not 0, when the private balance record cannot be read', async () => {
    fake.denied.add(FINANCIAL);
    const { readOnlyAvailability } = await loadSummary();
    expect(readOnlyAvailability).toMatchObject({
      userDocAvailable: true,
      privateFinancialAvailable: false,
      walletBalancesAvailable: false,
      prestigeTierAvailable: false,
      creatorEarningsAvailable: false,
      creatorStatusAvailable: true,
      streakProgressAvailable: true,
    });
    const text = await renderWallet();
    // Spendable, Purchased, Reward, Creator Cash, Holder amount and VIP amount.
    expect(text.match(/Unavailable/g)).toHaveLength(6);
    expect(text).toContain('Holder Level unavailable');
    expect(text).toContain('VIP tier unavailable');
    expect(text).not.toMatch(/\|\s*0( 💎)?\s*\|/);
    expect(text).not.toContain('$0.00');
    expect(text).not.toContain('Next live tier');
  });

  it('does not trust old copies on the user record when the private record cannot be read', async () => {
    fake.denied.add(FINANCIAL);
    fake.docs.set(USER, { uid: 'alice', purchasedDiamondsBalance: 777, creatorAvailableEarningsCents: 0 });
    const { readOnlyAvailability } = await loadSummary();
    expect(readOnlyAvailability?.walletBalancesAvailable).toBe(false);
    expect(readOnlyAvailability?.creatorEarningsAvailable).toBe(false);
    expect(await renderWallet()).not.toContain('777');
  });

  it('shows a real 0 for a new user whose private record does not exist yet', async () => {
    fake.docs.delete(FINANCIAL);
    const { readOnlyAvailability } = await loadSummary();
    expect(readOnlyAvailability?.walletBalancesAvailable).toBe(true);
    expect(readOnlyAvailability?.creatorEarningsAvailable).toBe(true);
    const text = await renderWallet();
    expect(text).toContain('0 💎');
    expect(text).toContain('$0.00');
    expect(text).not.toContain('Unavailable');
  });

  it('keeps migrated balances but hides tiers and status when only the user record fails', async () => {
    fake.denied.add(USER);
    const summary = await loadSummary();
    expect(summary.wallet.spendableDiamondBalance).toBe(5025);
    expect(summary.readOnlyAvailability).toMatchObject({
      walletBalancesAvailable: true,
      prestigeTierAvailable: false,
      creatorStatusAvailable: false,
      streakProgressAvailable: false,
      followersCountAvailable: false,
    });
    const text = await renderWallet();
    expect(text).toContain('5,025 💎');
    expect(text).toContain('Creator status unavailable');
    expect(text).not.toContain('No VIP Tier Yet');
  });

  it('hides the total when an unmigrated user record fails, because older Diamonds are stored there', async () => {
    fake.denied.add(USER);
    fake.docs.set(FINANCIAL, { purchasedDiamondsBalance: 100 });
    expect((await loadSummary()).readOnlyAvailability?.walletBalancesAvailable).toBe(false);
  });

  it('counts unmigrated legacy Diamonds the way the server does', async () => {
    fake.docs.delete(FINANCIAL);
    fake.docs.set(USER, { uid: 'alice', diamondsBalance: 500 });
    const { wallet } = await loadSummary();
    expect([wallet.legacyDiamondsBalance, wallet.spendableDiamondBalance]).toEqual([500, 500]);
  });

  it('reports a failed settings read, but not a settings record that was never created', async () => {
    expect((await loadSummary()).readOnlyAvailability?.configAvailable).toBe(true);
    fake.denied.add('economyConfigs/current');
    const { readOnlyAvailability } = await loadSummary();
    expect(readOnlyAvailability?.configAvailable).toBe(false);
    expect(listUnavailableSources(readOnlyAvailability)).toHaveLength(1);
  });

  it('treats server responses, which carry no availability data, as complete', () => {
    expect(isSourceAvailable(undefined, 'walletBalancesAvailable')).toBe(true);
    expect(listUnavailableSources(undefined)).toEqual([]);
    expect(formatAvailableNumber(true, 0)).toBe('0');
    expect(formatAvailableNumber(false, 0)).toBe('Unavailable');
  });
});

describe('M2: each reward source is tracked on its own', () => {
  const sources = [
    ['users/alice/dailyActivity/2026-05-15', 'dailyActivityAvailable'],
    ['users/alice/dailyClaims/2026-05-15', 'dailyClaimAvailable'],
    ['users/alice/monthlyClaims/2026-05', 'monthlyClaimAvailable'],
    ['users/alice/campaignClaims', 'campaignClaimsAvailable'],
  ] as const;

  it('shows progress and claim buttons when every source was read', async () => {
    const { rewards, readOnlyAvailability } = await loadSummary();
    expect(readOnlyAvailability?.rewardsActivityAvailable).toBe(true);
    expect([rewards.dailyActiveMinutes, rewards.dailyEligible, rewards.monthlyQualifyingDays]).toEqual([35, true, 4]);
    expect(render(await rewardsElement())).not.toContain('navailable');
  });

  it.each(sources)('marks only the failed source when %s cannot be read', async (path, failedKey) => {
    fake.denied.add(path);
    const { readOnlyAvailability } = await loadSummary();
    for (const [, key] of sources) expect(readOnlyAvailability?.[key]).toBe(key !== failedKey);
    // One readable source must not make the failed one look loaded.
    expect(readOnlyAvailability?.rewardsActivityAvailable).toBe(false);
    expect(listUnavailableSources(readOnlyAvailability)).toHaveLength(1);
  });

  it('shows unread practice time as Unavailable instead of 0 minutes', async () => {
    fake.denied.add(sources[0][0]);
    const text = render(await rewardsElement());
    expect(text).toMatch(/Unavailable \/ \d+ active mins today/);
    expect((await loadSummary()).rewards.dailyEligible).toBe(false);
  });

  it('does not offer a claim when the daily or monthly claim status is unknown', async () => {
    fake.denied.add(sources[1][0]);
    fake.denied.add(sources[2][0]);
    const { rewards } = await loadSummary();
    expect([rewards.dailyEligible, rewards.monthlyEligible]).toEqual([false, false]);
    const text = render(await rewardsElement());
    expect(text).toContain('Daily cap: Unavailable');
    expect(text.match(/Claim status unavailable/g)).toHaveLength(2);
  });

  it('disables every campaign button when campaign claims are unknown', async () => {
    fake.denied.add(sources[3][0]);
    const { campaigns } = await loadSummary();
    const text = render(await rewardsElement());
    expect(campaigns.length).toBeGreaterThan(0);
    expect(text.match(/Claim status unavailable/g)).toHaveLength(campaigns.length);
  });

  it('shows streak, monthly days and followers as Unavailable when the user record fails', async () => {
    fake.denied.add(USER);
    const text = render(await rewardsElement());
    expect(text).toMatch(/Unavailable \/ \d+ consecutive qualifying days/);
    expect(text).toMatch(/Unavailable \/ \d+ days in 2026-05/);
    expect(text).toContain('Followers: Unavailable');
    expect(text).not.toContain('New streak cycle');
  });

  it('reports each history list separately instead of an empty list', async () => {
    fake.denied.add('users/alice/rewardDiamondLedger');
    fake.denied.add('diamondOrders');
    const { availability } = await fetchReadOnlyEconomyLedger('alice');
    expect(availability).toEqual({
      purchasedLedger: true,
      rewardLedger: false,
      creatorLedger: true,
      giftHistory: true,
      orders: false,
      withdrawals: true,
    });
  });
});

describe('M3: payout accounts are masked again before display', () => {
  it.each([
    // Values the server already masked stay as they are.
    ['****1999', '****1999'],
    ['*****7890', '*****7890'],
    ['****', '****'],
    // Full account numbers in old or hand-made records.
    [FULL_ACCOUNT, '****1999'],
    ['PK36 MEZN 0002 8101 0442 1999', '****1999'],
    ['0281-0104-421999', '****1999'],
    [2810104421999, '****1999'],
    ['۰۲۸۱۰۱۰۴۴۲۱۹۹۹', '****۱۹۹۹'],
    // Masks that still show more than four characters.
    ['0281****421999', '****1999'],
    ['****0104421999', '****1999'],
    ['Meezan ending 1999', '****1999'],
    // Other masks that are already short enough.
    ['•••• 1999', '****1999'],
    ['xxxx-1999', '****1999'],
    // Too short, not a number, or not an account number: nothing is shown.
    ['1234567', '****'],
    ['1999', '****'],
    ['alice1990@example.com', '****'],
    ['Admin manual exception', '****'],
    ['', '****'],
    [undefined, '****'],
    [null, '****'],
    [{ account: FULL_ACCOUNT }, '****'],
  ])('masks %j as %j', (stored, shown) => {
    expect(maskPayoutAccount(stored)).toBe(shown);
    expect(maskPayoutAccount(maskPayoutAccount(stored))).toBe(shown);
  });

  it('hides a full account number stored in any legacy field', async () => {
    fake.docs.set('creatorApplications/alice', {
      uid: 'alice', status: 'approved', payoutCountry: 'PK', payoutAccountSummary: FULL_ACCOUNT, iban: FULL_ACCOUNT,
    });
    fake.docs.set('withdrawalRequests/wd_1', {
      creatorUid: 'alice', currency: 'PKR', amountLocal: 14000, status: 'paid', createdAt: 1,
      payoutMethod: `bank ${FULL_ACCOUNT}`, payoutDestinationMasked: FULL_ACCOUNT, accountNumber: FULL_ACCOUNT,
    });
    const studio = await fetchReadOnlyCreatorStudioSummary('alice');
    const ledger = await fetchReadOnlyEconomyLedger('alice');
    expect(studio.application?.payoutAccountSummary).toBe('****1999');
    expect(studio.withdrawals[0]).toMatchObject({ payoutDestinationMasked: '****1999', payoutMethod: 'other' });

    const html = renderToStaticMarkup(React.createElement(CreatorReadOnlyFallback, { readOnlyStudio: studio }));
    expect(html).toContain('****1999');
    expect(html + JSON.stringify([studio, ledger])).not.toContain('0002810104421999');
  });

  it('keeps ordinary payout methods readable', () => {
    for (const method of ['bank_transfer', 'jazzcash', 'easypaisa', 'paypal']) {
      expect(toCreatorVisibleWithdrawal({ payoutMethod: method }).payoutMethod).toBe(method);
    }
  });
});

describe('M4: history shows the newest records', () => {
  const lists = [
    ['purchasedLedger', 'users/alice/purchasedDiamondLedger'],
    ['rewardLedger', 'users/alice/rewardDiamondLedger'],
    ['creatorLedger', 'users/alice/creatorEarningsLedger'],
    ['giftHistory', 'users/alice/giftHistory'],
    ['orders', 'diamondOrders'],
    ['withdrawals', 'withdrawalRequests'],
  ] as const;
  /** Ids run against the dates, so reading by id returns the oldest records first. */
  const seed = (path: string, count: number) => {
    for (let i = 0; i < count; i++) {
      fake.docs.set(`${path}/r${String(i).padStart(3, '0')}`, {
        uid: 'alice', creatorUid: 'alice', createdAt: { seconds: 1_700_000_000 + i },
      });
    }
  };
  const newest = (count: number, take: number) =>
    Array.from({ length: take }, (_, i) => `r${String(count - 1 - i).padStart(3, '0')}`);

  it.each(lists)('returns the newest %s when there are more records than the limit', async (key, path) => {
    seed(path, 60);
    const ledger = await fetchReadOnlyEconomyLedger('alice', 10);
    expect((ledger[key] as Array<{ id: string }>).map(item => item.id)).toEqual(newest(60, 10));
    expect(fake.queries.filter(q => q.path === path)).toEqual([{ path, ordered: true, limit: 10 }]);
  });

  it('returns the newest earnings and withdrawals in Creator Studio', async () => {
    seed('users/alice/creatorEarningsLedger', 60);
    seed('withdrawalRequests', 60);
    const studio = await fetchReadOnlyCreatorStudioSummary('alice');
    expect(studio.earningsHistory.map(item => item.id)).toEqual(newest(60, 25));
    expect(studio.withdrawals.map(item => item.id)).toEqual(newest(60, 25));
  });

  it('never returns another creator’s records', async () => {
    seed('withdrawalRequests', 3);
    fake.docs.set('withdrawalRequests/zzz', { creatorUid: 'bob', createdAt: { seconds: 1_800_000_000 } });
    expect((await fetchReadOnlyCreatorStudioSummary('alice')).withdrawals).toHaveLength(3);
  });

  it('still returns the newest withdrawals while the composite index is missing', async () => {
    fake.missingIndexes.add('withdrawalRequests');
    seed('withdrawalRequests', 60);
    const studio = await fetchReadOnlyCreatorStudioSummary('alice');
    expect(studio.withdrawalsAvailable).toBe(true);
    expect(studio.withdrawals.map(item => item.id)).toEqual(newest(60, 25));
  });

  it('says unavailable when the index is missing and the newest records cannot be proven', async () => {
    fake.missingIndexes.add('withdrawalRequests');
    seed('withdrawalRequests', 200);
    const studio = await fetchReadOnlyCreatorStudioSummary('alice');
    expect([studio.withdrawalsAvailable, studio.withdrawals]).toEqual([false, []]);
  });

  it('does not retry a query that the rules refuse', async () => {
    fake.denied.add('withdrawalRequests');
    expect((await fetchReadOnlyCreatorStudioSummary('alice')).withdrawalsAvailable).toBe(false);
    expect(fake.queries.filter(q => q.path === 'withdrawalRequests')).toHaveLength(1);
  });

  it.each([
    ['withdrawalRequests', 'creatorUid'],
    ['diamondOrders', 'uid'],
  ])('declares the composite index that the %s query needs', (collectionGroup, ownerField) => {
    const { indexes } = JSON.parse(readFileSync(resolve(process.cwd(), 'firestore.indexes.json'), 'utf8'));
    expect(indexes).toContainEqual({
      collectionGroup,
      queryScope: 'COLLECTION',
      fields: [
        { fieldPath: ownerField, order: 'ASCENDING' },
        { fieldPath: 'createdAt', order: 'DESCENDING' },
      ],
    });
  });
});

describe('L1: creators do not receive internal fields', () => {
  const internal = {
    externalPayoutRef: 'WIRE_1',
    reviewNote: 'internal note',
    reviewedByUid: 'admin_uid',
    idempotencyKey: 'idem_1',
    hasEncryptedDestination: true,
    adminExceptionReason: 'internal reason',
    payoutDestinationEncrypted: 'blob',
    somethingAddedLater: 'x',
  };

  it('returns only allowed withdrawal fields', () => {
    const visible = toCreatorVisibleWithdrawal({ id: 'wd_1', status: 'paid', amountLocal: 10, ...internal });
    expect(Object.keys(visible).filter(key => !(CREATOR_VISIBLE_WITHDRAWAL_KEYS as readonly string[]).includes(key))).toEqual([]);
    for (const key of Object.keys(internal)) expect(visible).not.toHaveProperty(key);
    expect(visible).toMatchObject({ id: 'wd_1', status: 'paid', amountLocal: 10, payoutProviderConfigured: false });
  });

  it('returns only allowed application fields and always the owner’s uid', () => {
    const visible = toCreatorVisibleApplication('alice', { uid: 'bob', status: 'approved', ...internal });
    expect(Object.keys(visible).filter(key => !(CREATOR_VISIBLE_APPLICATION_KEYS as readonly string[]).includes(key))).toEqual([]);
    for (const key of Object.keys(internal)) expect(visible).not.toHaveProperty(key);
    expect(visible.uid).toBe('alice');
  });
});

describe('N1: only results confirmed by the server count', () => {
  const CAMPAIGNS = 'users/alice/campaignClaims';
  const WITHDRAWALS = 'withdrawalRequests';
  const EARNINGS = 'users/alice/creatorEarningsLedger';
  const lists = [
    ['purchasedLedger', 'users/alice/purchasedDiamondLedger'],
    ['rewardLedger', 'users/alice/rewardDiamondLedger'],
    ['creatorLedger', EARNINGS],
    ['giftHistory', 'users/alice/giftHistory'],
    ['orders', 'diamondOrders'],
    ['withdrawals', WITHDRAWALS],
  ] as const;
  const addRecord = (path: string) =>
    fake.docs.set(`${path}/r1`, { uid: 'alice', creatorUid: 'alice', status: 'paid', createdAt: { seconds: 1 } });
  const renderStudio = async () =>
    render(
      React.createElement(CreatorReadOnlyFallback, {
        readOnlyStudio: await fetchReadOnlyCreatorStudioSummary('alice'),
      })
    );

  it.each(lists)('keeps a server-confirmed empty %s as a real empty list', async key => {
    const ledger = await fetchReadOnlyEconomyLedger('alice');
    expect([ledger[key], ledger.availability?.[key]]).toEqual([[], true]);
  });

  it.each(lists)('marks an empty cached %s as unavailable, and no other list', async (key, path) => {
    fake.cached.add(path);
    const { availability } = await fetchReadOnlyEconomyLedger('alice');
    for (const [other] of lists) expect(availability?.[other]).toBe(other !== key);
  });

  it.each(lists)('does not show cached %s records as current', async (key, path) => {
    addRecord(path);
    expect((await fetchReadOnlyEconomyLedger('alice'))[key]).toHaveLength(1);
    fake.cached.add(path);
    const ledger = await fetchReadOnlyEconomyLedger('alice');
    expect([ledger[key], ledger.availability?.[key]]).toEqual([[], false]);
  });

  it.each(['denied', 'unreachable', 'cached'] as const)('says withdrawals and earnings could not be loaded when %s', async cause => {
    fake[cause].add(WITHDRAWALS).add(EARNINGS);
    const studio = await fetchReadOnlyCreatorStudioSummary('alice');
    expect([studio.withdrawalsAvailable, studio.earningsHistoryAvailable]).toEqual([false, false]);
    const text = await renderStudio();
    expect(text).toContain('Withdrawal history could not be loaded');
    expect(text).toContain('Creator earnings statement could not be loaded');
    expect(text).not.toContain('No withdrawal requests on record');
    expect(text).not.toContain('No creator gift earnings recorded yet');
  });

  it('still says that there are no withdrawals when the server confirms it', async () => {
    const text = await renderStudio();
    expect(text).toContain('No withdrawal requests on record');
    expect(text).toContain('No creator gift earnings recorded yet');
  });

  it('checks the cache marker on the path used while an index is missing', async () => {
    fake.missingIndexes.add(WITHDRAWALS);
    addRecord(WITHDRAWALS);
    expect((await fetchReadOnlyCreatorStudioSummary('alice')).withdrawalsAvailable).toBe(true);
    fake.cached.add(WITHDRAWALS);
    const studio = await fetchReadOnlyCreatorStudioSummary('alice');
    expect([studio.withdrawalsAvailable, studio.withdrawals]).toEqual([false, []]);
  });

  it('shows a campaign as unclaimed or claimed only when the server confirms it', async () => {
    const [first] = (await loadSummary()).campaigns;
    let text = render(await rewardsElement());
    expect(text).toContain(`+${first.rewardDiamonds} 💎`);
    expect(text).not.toContain('|Claimed|');

    fake.docs.set(`${CAMPAIGNS}/${first.id}`, { campaignId: first.id });
    text = render(await rewardsElement());
    expect(text).toContain('|Claimed|');
  });

  it.each([
    ['cached and empty', 'cached', false],
    ['cached with a claim', 'cached', true],
    ['refused', 'denied', true],
    ['unreachable', 'unreachable', true],
  ] as const)('never offers a campaign when its claims are %s', async (_label, cause, hasClaim) => {
    const { campaigns } = await loadSummary();
    if (hasClaim) fake.docs.set(`${CAMPAIGNS}/${campaigns[0].id}`, { campaignId: campaigns[0].id });
    fake[cause].add(CAMPAIGNS);

    const { rewards, readOnlyAvailability } = await loadSummary();
    expect(readOnlyAvailability?.campaignClaimsAvailable).toBe(false);
    expect(readOnlyAvailability?.rewardsActivityAvailable).toBe(false);
    expect(rewards.claimedCampaignIds).toEqual([]);
    const text = render(await rewardsElement());
    expect(text.match(/Claim status unavailable/g)).toHaveLength(campaigns.length);
    for (const campaign of campaigns) expect(text).not.toContain(`|+${campaign.rewardDiamonds} 💎|`);
  });

  it('keeps wallet balances exact while only the lists are cached', async () => {
    for (const [, path] of lists) fake.cached.add(path);
    fake.cached.add(CAMPAIGNS);
    const { wallet, readOnlyAvailability } = await loadSummary();
    expect([wallet.purchasedDiamondsBalance, wallet.rewardDiamondsBalance, wallet.spendableDiamondBalance]).toEqual([5000, 25, 5025]);
    expect(readOnlyAvailability?.walletBalancesAvailable).toBe(true);
  });

  it.each(['cached', 'unreachable'] as const)('shows no balance from a private record that is %s', async cause => {
    fake[cause].add(FINANCIAL);
    expect((await loadSummary()).readOnlyAvailability?.walletBalancesAvailable).toBe(false);
    const text = await renderWallet();
    expect(text).not.toContain('5,025');
    expect(text).not.toMatch(/\|\s*0( 💎)?\s*\|/);
  });

  it('does not offer a daily claim from a cached activity record', async () => {
    expect((await loadSummary()).rewards.dailyEligible).toBe(true);
    fake.cached.add('users/alice/dailyActivity/2026-05-15');
    const { rewards, readOnlyAvailability } = await loadSummary();
    expect([rewards.dailyEligible, readOnlyAvailability?.dailyActivityAvailable]).toEqual([false, false]);
  });
});
