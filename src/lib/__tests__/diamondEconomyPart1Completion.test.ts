import { describe, test, expect, beforeAll, afterAll, beforeEach } from 'vitest';
import http from 'http';
import crypto from 'crypto';
import { createApp } from '../../../server';
import {
  DEFAULT_DIAMOND_PACKAGES,
  UNRESOLVED_BUSINESS_DECISIONS,
  evaluateHolderLevel,
  evaluateVipTier,
} from '../economyConfig';
import { getPaymentAdapter } from '../../../server/paymentAdapters';
import type { SandboxSimulationScenario } from '../../types/economy';

type DocMap = Map<string, Record<string, any>>;
const DELETE_SENTINEL = Symbol('delete');

function resolvePatchValue(existingVal: any, incomingVal: any): any {
  if (incomingVal && typeof incomingVal === 'object') {
    const ctorName = incomingVal.constructor?.name || '';
    if (ctorName.includes('Delete')) return DELETE_SENTINEL;
    if (ctorName.includes('Increment') || 'operand' in incomingVal || '_operand' in incomingVal) {
      const delta = Number(incomingVal.operand ?? incomingVal._operand ?? 0);
      return (typeof existingVal === 'number' ? existingVal : 0) + delta;
    }
    if (ctorName.includes('ServerTimestamp')) return new Date().toISOString();
  }
  return incomingVal;
}

function applyMergeData(existing: Record<string, any> | undefined, incoming: Record<string, any>, merge = false) {
  const base: Record<string, any> = merge && existing ? { ...existing } : {};
  for (const [k, v] of Object.entries(incoming)) {
    const resolved = resolvePatchValue(existing?.[k], v);
    if (resolved === DELETE_SENTINEL) delete base[k];
    else base[k] = resolved;
  }
  return base;
}

function compareValues(a: any, b: any): number {
  if (a === b) return 0;
  if (a === undefined || a === null) return -1;
  if (b === undefined || b === null) return 1;
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  return String(a).localeCompare(String(b));
}

function createTransactionalFakeFirestore(store: DocMap) {
  let txChain: Promise<any> = Promise.resolve();

  const makeDocRef = (docPath: string): any => ({
    id: docPath.split('/').pop() || '',
    path: docPath,
    collection(subName: string) {
      return makeCollectionRef(`${docPath}/${subName}`);
    },
    async get() {
      const data = store.get(docPath);
      return {
        exists: data !== undefined,
        id: docPath.split('/').pop() || '',
        ref: makeDocRef(docPath),
        data: () => (data ? { ...data } : undefined),
      };
    },
    async set(data: Record<string, any>, opts?: { merge?: boolean }) {
      store.set(docPath, applyMergeData(store.get(docPath), data, Boolean(opts?.merge)));
    },
    async update(patch: Record<string, any>) {
      const existing = store.get(docPath);
      if (!existing) throw new Error(`Doc not found: ${docPath}`);
      store.set(docPath, applyMergeData(existing, patch, true));
    },
    async delete() {
      store.delete(docPath);
    },
  });

  interface QuerySpec {
    filters: Array<{ field: string; op: string; value: any }>;
    orders: Array<{ field: string; dir: 'asc' | 'desc' }>;
    limitCount?: number;
    startAfterId?: string;
  }

  const makeQuery = (colPath: string, spec: QuerySpec): any => {
    const execute = async () => {
      let matches: Array<{ id: string; ref: any; raw: Record<string, any>; data: () => Record<string, any> }> = [];
      for (const [k, v] of store.entries()) {
        if (!k.startsWith(`${colPath}/`)) continue;
        const rest = k.slice(colPath.length + 1);
        if (rest.includes('/')) continue;

        let ok = true;
        for (const f of spec.filters) {
          const val = v[f.field];
          if (f.op === '==') ok = val === f.value;
          else if (f.op === '!=') ok = val !== f.value;
          else if (f.op === 'in') ok = Array.isArray(f.value) && f.value.includes(val);
          else if (f.op === 'array-contains') ok = Array.isArray(val) && val.includes(f.value);
          else if (f.op === '<') ok = compareValues(val, f.value) < 0;
          else if (f.op === '<=') ok = compareValues(val, f.value) <= 0;
          else if (f.op === '>') ok = compareValues(val, f.value) > 0;
          else if (f.op === '>=') ok = compareValues(val, f.value) >= 0;
          if (!ok) break;
        }
        if (ok) matches.push({ id: rest, ref: makeDocRef(k), raw: v, data: () => ({ ...v }) });
      }

      if (spec.orders.length > 0) {
        matches.sort((a, b) => {
          for (const ord of spec.orders) {
            const cmp = compareValues(a.raw[ord.field], b.raw[ord.field]);
            if (cmp !== 0) return ord.dir === 'desc' ? -cmp : cmp;
          }
          return 0;
        });
      }

      if (spec.startAfterId) {
        const idx = matches.findIndex(m => m.id === spec.startAfterId);
        if (idx >= 0) matches = matches.slice(idx + 1);
      }
      if (typeof spec.limitCount === 'number' && spec.limitCount >= 0) {
        matches = matches.slice(0, spec.limitCount);
      }

      const docs = matches.map(({ id, ref, data }) => ({ id, ref, data }));
      return {
        empty: docs.length === 0,
        size: docs.length,
        docs,
        forEach: (cb: (d: any) => void) => docs.forEach(cb),
      };
    };

    return {
      where(field: string, op: string, value: any) {
        return makeQuery(colPath, { ...spec, filters: [...spec.filters, { field, op, value }] });
      },
      orderBy(field: string, dir: 'asc' | 'desc' = 'asc') {
        return makeQuery(colPath, { ...spec, orders: [...spec.orders, { field, dir }] });
      },
      limit(n: number) {
        return makeQuery(colPath, { ...spec, limitCount: n });
      },
      startAfter(docSnap: any) {
        return makeQuery(colPath, { ...spec, startAfterId: docSnap?.id });
      },
      get: execute,
    };
  };

  const makeCollectionRef = (colPath: string): any => {
    const baseQuery = makeQuery(colPath, { filters: [], orders: [] });
    return {
      doc(id?: string) {
        const docId = id || `doc_${crypto.randomBytes(6).toString('hex')}`;
        return makeDocRef(`${colPath}/${docId}`);
      },
      ...baseQuery,
    };
  };

  return {
    doc: (docPath: string) => makeDocRef(docPath),
    collection: (colPath: string) => makeCollectionRef(colPath),
    runTransaction<T>(fn: (tx: any) => Promise<T>): Promise<T> {
      const nextRun = txChain.then(async () => {
        const stagedWrites: Array<() => void> = [];
        const tx = {
          async get(target: any) {
            return target.get();
          },
          set(ref: any, data: Record<string, any>, opts?: { merge?: boolean }) {
            stagedWrites.push(() => {
              store.set(ref.path, applyMergeData(store.get(ref.path), data, Boolean(opts?.merge)));
            });
          },
          update(ref: any, patch: Record<string, any>) {
            stagedWrites.push(() => {
              const existing = store.get(ref.path);
              if (!existing) throw new Error(`Doc not found: ${ref.path}`);
              store.set(ref.path, applyMergeData(existing, patch, true));
            });
          },
          delete(ref: any) {
            stagedWrites.push(() => store.delete(ref.path));
          },
        };
        const result = await fn(tx);
        for (const write of stagedWrites) write();
        return result;
      });
      txChain = nextRun.catch(() => {});
      return nextRun;
    },
  };
}

describe('NixTalk Diamond Economy — Part 1 Completion, Payment Adapters, Sandbox & Reconciliation Suite', () => {
  const store: DocMap = new Map();
  const prodStore: DocMap = new Map();
  let mockNowMs = Date.UTC(2026, 11, 10, 12, 0, 0);
  let server: http.Server;
  let prodServer: http.Server;
  let baseUrl = '';
  let prodBaseUrl = '';

  const VALID_SECRET = '9f2c8b4e1a6d7f0c3e5a8b2d4f6a1c9e0b7d5f3a2c4e6b8d0a1f3c5e7b9d2a4f';
  const WEBHOOK_SECRETS = {
    stripe: 'whsec_test_stripe_part1_2026',
    payfast: 'pf_test_part1_2026',
    jazzcash: 'jc_test_part1_2026',
    easypaisa: 'ep_test_part1_2026',
  };

  const verifyIdToken = async (token: string) => {
    if (token === 'token_alice') return { uid: 'alice_uid', email: 'alice@example.com', email_verified: true };
    if (token === 'token_bob') return { uid: 'bob_uid', email: 'bob@example.com', email_verified: true };
    if (token === 'token_admin') return { uid: 'admin_uid', email: 'zaidkhahhsbq7w@gmail.com', email_verified: true };
    throw new Error('Unauthorized');
  };

  const getFinancial = (uid: string) => store.get(`users/${uid}/private/financial`);
  const setPrivateFinancial = (uid: string, patch: Record<string, any>) => {
    store.set(`users/${uid}/private/financial`, {
      uid,
      privateFinancialMigrated: true,
      ...(store.get(`users/${uid}/private/financial`) || {}),
      ...patch,
    });
  };

  async function api(urlBase: string, path: string, token: string, method = 'GET', body?: any) {
    const res = await fetch(`${urlBase}${path}`, {
      method,
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
    return { status: res.status, json: await res.json() };
  }

  async function sendStripeWebhook(payload: Record<string, any>) {
    const raw = JSON.stringify(payload);
    const tSec = Math.floor(mockNowMs / 1000);
    const sig = crypto.createHmac('sha256', WEBHOOK_SECRETS.stripe).update(`${tSec}.${raw}`).digest('hex');
    const res = await fetch(`${baseUrl}/api/economy/payments/webhook/stripe`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'stripe-signature': `t=${tSec},v1=${sig}`,
      },
      body: raw,
    });
    return { status: res.status, json: await res.json() };
  }

  beforeAll(async () => {
    const devApp = await createApp({
      skipVite: true,
      disableBackgroundWorkers: true,
      isProduction: false,
      attachmentSecret: VALID_SECRET,
      paymentWebhookSecrets: WEBHOOK_SECRETS,
      allowDevLocalStorageFallback: false,
      now: () => mockNowMs,
      firestore: createTransactionalFakeFirestore(store) as any,
      verifyIdToken,
    });

    const prodApp = await createApp({
      skipVite: true,
      disableBackgroundWorkers: true,
      isProduction: true,
      attachmentSecret: VALID_SECRET,
      paymentWebhookSecrets: WEBHOOK_SECRETS,
      allowDevLocalStorageFallback: false,
      now: () => mockNowMs,
      firestore: createTransactionalFakeFirestore(prodStore) as any,
      verifyIdToken,
    });

    await new Promise<void>(resolve => {
      server = devApp.listen(0, '127.0.0.1', () => {
        baseUrl = `http://127.0.0.1:${(server.address() as any).port}`;
        resolve();
      });
    });

    await new Promise<void>(resolve => {
      prodServer = prodApp.listen(0, '127.0.0.1', () => {
        prodBaseUrl = `http://127.0.0.1:${(prodServer.address() as any).port}`;
        resolve();
      });
    });
  });

  afterAll(async () => {
    await new Promise<void>(resolve => server.close(() => resolve()));
    await new Promise<void>(resolve => prodServer.close(() => resolve()));
  });

  beforeEach(() => {
    store.clear();
    prodStore.clear();
    mockNowMs = Date.UTC(2026, 11, 10, 12, 0, 0);
    const oldCreated = Date.UTC(2026, 9, 1, 0, 0, 0);

    for (const target of [store, prodStore]) {
      target.set('users/alice_uid', {
        uid: 'alice_uid',
        displayName: 'Alice',
        countryCode: 'US',
        createdAt: oldCreated,
        holderLevel: 0,
        vipTier: 'none',
      });
      target.set('users/bob_uid', {
        uid: 'bob_uid',
        displayName: 'Bob Creator',
        countryCode: 'US',
        createdAt: oldCreated,
        creatorStatus: 'approved',
        creatorVerified: true,
        holderLevel: 0,
        vipTier: 'none',
      });
      target.set('users/admin_uid', {
        uid: 'admin_uid',
        displayName: 'Owner Admin',
        email: 'zaidkhahhsbq7w@gmail.com',
        createdAt: oldCreated,
      });
    }

    setPrivateFinancial('alice_uid', {
      purchasedDiamondsBalance: 0,
      rewardDiamondsBalance: 0,
      legacyDiamondsBalance: 0,
      spendableDiamondBalance: 0,
      diamondsBalance: 0,
      lifetimeEligibleSpent: 0,
    });
    setPrivateFinancial('bob_uid', {
      purchasedDiamondsBalance: 0,
      rewardDiamondsBalance: 0,
      legacyDiamondsBalance: 0,
      spendableDiamondBalance: 0,
      diamondsBalance: 0,
      creatorPendingUsdCents: 0,
      creatorPendingMicroCents: 0,
      creatorAvailableUsdCents: 0,
      creatorAvailableMicroCents: 0,
      creatorReservedUsdCents: 0,
      creatorPaidUsdCents: 0,
      creatorLifetimeUsdCents: 0,
      creatorLifetimeMicroCents: 0,
      creatorReversedUsdCents: 0,
      creatorRecoveryDebtUsdCents: 0,
      creatorRecoveryDebtMicroCents: 0,
    });
  });

  test('1. Payment adapter registry lists all 9 adapters (including xsolla sandbox prep) with liveChargesEnabled=false', async () => {
    const res = await api(baseUrl, '/api/economy/payments/adapters', 'token_alice');
    expect(res.status).toBe(200);
    expect(res.json.sandboxAvailable).toBe(true);
    expect(res.json.allowedSandboxScenarios).toHaveLength(13);

    const ids = res.json.adapters.map((a: any) => a.id);
    expect(ids).toEqual([
      'xsolla',
      'stripe',
      'payfast',
      'jazzcash',
      'easypaisa',
      'safepay',
      'raast',
      'google_play_billing',
      'apple_storekit',
    ]);
    for (const adapter of res.json.adapters) {
      expect(adapter.liveChargesEnabled).toBe(false);
    }

    // Pending adapters explicitly return 501 adapter_not_live on webhook verification
    for (const pendingId of ['safepay', 'raast', 'google_play_billing', 'apple_storekit']) {
      const adapter = getPaymentAdapter(pendingId);
      expect(adapter).not.toBeNull();
      const verifyResult = adapter!.verifyWebhook({
        rawBody: '{}',
        body: {},
        headers: {},
        secret: 'test',
        env: {},
        nowMs: mockNowMs,
      });
      expect(verifyResult.ok).toBe(false);
      if (!verifyResult.ok) {
        expect(verifyResult.statusCode).toBe(501);
        expect(verifyResult.code).toBe('adapter_not_live');
      }
    }
  });

  test('2. Sandbox mode executes all 13 scenarios with balanced reconciliation and zero production mutations', async () => {
    const financialSnapshotBefore = JSON.stringify(getFinancial('alice_uid'));

    const createOrder = async (provider = 'payfast', currency = 'PKR') => {
      const r = await api(baseUrl, '/api/economy/sandbox/orders', 'token_alice', 'POST', {
        packageId: 'pkg_standard_1200',
        provider,
        currency,
      });
      expect(r.status).toBe(200);
      expect(r.json.isSandbox).toBe(true);
      expect(r.json.order.isSandbox).toBe(true);
      return r.json.order;
    };

    const simulate = async (orderId: string, scenario: SandboxSimulationScenario, extra?: Record<string, any>) => {
      const r = await api(baseUrl, '/api/economy/sandbox/simulate-webhook', 'token_alice', 'POST', {
        orderId,
        scenario,
        ...extra,
      });
      expect(r.json.isSandbox).toBe(true);
      expect(r.json.reconciliation.balanced).toBe(true);
      expect(r.json.reconciliation.productionTouched).toBe(false);
      return r;
    };

    // Order A: pending -> invalid_signature -> wrong_amount -> wrong_currency -> payment_succeeded -> duplicate_webhook -> partial_refund -> full_refund
    const orderA = await createOrder('stripe', 'USD');
    const pendingRes = await simulate(orderA.id, 'payment_pending');
    expect(pendingRes.status).toBe(200);
    expect(pendingRes.json.order.status).toBe('pending');
    expect(pendingRes.json.reconciliation.creditedSandboxDiamonds).toBe(0);

    const badSig = await simulate(orderA.id, 'invalid_signature');
    expect(badSig.status).toBe(401);
    expect(badSig.json.code).toBe('invalid_signature');

    const badAmt = await simulate(orderA.id, 'wrong_amount');
    expect(badAmt.status).toBe(400);
    expect(badAmt.json.code).toBe('amount_mismatch');

    const badCur = await simulate(orderA.id, 'wrong_currency');
    expect(badCur.status).toBe(400);
    expect(badCur.json.code).toBe('currency_mismatch');

    const paid = await simulate(orderA.id, 'payment_succeeded');
    expect(paid.status).toBe(200);
    expect(paid.json.order.status).toBe('paid');
    const gross = orderA.diamonds + orderA.bonusDiamonds;
    expect(paid.json.reconciliation.creditedSandboxDiamonds).toBe(gross);

    const dup = await simulate(orderA.id, 'duplicate_webhook');
    expect(dup.status).toBe(200);
    expect(dup.json.duplicate).toBe(true);
    expect(dup.json.reconciliation.creditedSandboxDiamonds).toBe(gross);

    const partial = await simulate(orderA.id, 'partial_refund');
    expect(partial.status).toBe(200);
    expect(partial.json.order.status).toBe('partially_refunded');
    expect(partial.json.reconciliation.debitedSandboxDiamonds).toBeGreaterThan(0);
    expect(partial.json.reconciliation.debitedSandboxDiamonds).toBeLessThan(gross);

    const full = await simulate(orderA.id, 'full_refund');
    expect(full.status).toBe(200);
    expect(full.json.order.status).toBe('refunded');
    expect(full.json.reconciliation.netSandboxDiamonds).toBe(0);

    // Order B: payment_failed -> retry_recovery -> chargeback
    const orderB = await createOrder('payfast', 'PKR');
    const failed = await simulate(orderB.id, 'payment_failed');
    expect(failed.status).toBe(200);
    expect(failed.json.order.status).toBe('failed');

    const retry = await simulate(orderB.id, 'retry_recovery');
    expect(retry.status).toBe(200);
    expect(retry.json.order.status).toBe('paid');
    expect(retry.json.order.retryCount).toBe(1);

    const cb = await simulate(orderB.id, 'chargeback');
    expect(cb.status).toBe(200);
    expect(cb.json.order.status).toBe('reversed');
    expect(cb.json.order.reviewFlagged).toBe(true);
    expect(cb.json.reconciliation.netSandboxDiamonds).toBe(0);

    // Order C: payment_cancelled
    const orderC = await createOrder('jazzcash', 'PKR');
    const cancelled = await simulate(orderC.id, 'payment_cancelled');
    expect(cancelled.status).toBe(200);
    expect(cancelled.json.order.status).toBe('cancelled');

    // Order D: delayed_webhook
    const orderD = await createOrder('easypaisa', 'PKR');
    const delayed = await simulate(orderD.id, 'delayed_webhook');
    expect(delayed.status).toBe(200);
    expect(delayed.json.order.status).toBe('paid');
    expect(delayed.json.order.delayedArrival).toBe(true);

    // Cross-user isolation: Bob cannot simulate Alice's sandbox order
    const crossUser = await api(baseUrl, '/api/economy/sandbox/simulate-webhook', 'token_bob', 'POST', {
      orderId: orderD.id,
      scenario: 'chargeback',
    });
    expect(crossUser.status).toBe(403);

    // Confirm production financial collections were completely untouched
    expect(JSON.stringify(getFinancial('alice_uid'))).toBe(financialSnapshotBefore);
    const prodOrderKeys = [...store.keys()].filter(k => k.startsWith('diamondOrders/'));
    const prodEventKeys = [...store.keys()].filter(k => k.startsWith('paymentWebhookEvents/'));
    expect(prodOrderKeys).toHaveLength(0);
    expect(prodEventKeys).toHaveLength(0);

    // Confirm sandbox orders list works
    const listRes = await api(baseUrl, '/api/economy/sandbox/orders', 'token_alice');
    expect(listRes.status).toBe(200);
    expect(listRes.json.orders).toHaveLength(4);
  });

  test('3. Strict production isolation blocks all sandbox endpoints with 403', async () => {
    const prevAllow = process.env.ALLOW_ECONOMY_SANDBOX_IN_NONPROD;
    delete process.env.ALLOW_ECONOMY_SANDBOX_IN_NONPROD;
    try {
      const adapters = await api(prodBaseUrl, '/api/economy/payments/adapters', 'token_alice');
      expect(adapters.status).toBe(200);
      expect(adapters.json.sandboxAvailable).toBe(false);

      const getOrders = await api(prodBaseUrl, '/api/economy/sandbox/orders', 'token_alice');
      expect(getOrders.status).toBe(403);
      expect(getOrders.json.code).toBe('sandbox_disabled_in_production');

      const postOrder = await api(prodBaseUrl, '/api/economy/sandbox/orders', 'token_alice', 'POST', {
        packageId: 'pkg_starter_100',
        provider: 'stripe',
        currency: 'USD',
      });
      expect(postOrder.status).toBe(403);
      expect(postOrder.json.code).toBe('sandbox_disabled_in_production');

      const sim = await api(prodBaseUrl, '/api/economy/sandbox/simulate-webhook', 'token_alice', 'POST', {
        orderId: 'sbx_ord_fake',
        scenario: 'payment_succeeded',
      });
      expect(sim.status).toBe(403);
      expect(sim.json.code).toBe('sandbox_disabled_in_production');
    } finally {
      if (prevAllow !== undefined) process.env.ALLOW_ECONOMY_SANDBOX_IN_NONPROD = prevAllow;
    }
  });

  test('4. Full financial lifecycle reconciliation has zero unexplained discrepancy', async () => {
    // Step 1: Alice purchases pkg_premium_6500 (6500 + bonus) via Stripe webhook
    const checkout = await api(baseUrl, '/api/economy/packages/checkout', 'token_alice', 'POST', {
      packageId: 'pkg_premium_6500',
      provider: 'stripe',
      currency: 'USD',
      idempotencyKey: 'chk_reconcile_001',
    });
    expect(checkout.status).toBe(200);
    const order = checkout.json.order;
    const grossDiamonds = order.diamonds + order.bonusDiamonds;

    const wh = await sendStripeWebhook({
      id: 'evt_reconcile_001',
      type: 'checkout.session.completed',
      data: {
        object: {
          id: 'cs_reconcile_001',
          metadata: { orderId: order.id },
          amount_total: order.amountCents,
          currency: 'usd',
        },
      },
    });
    expect(wh.status).toBe(200);

    const aliceAfterBuy = getFinancial('alice_uid')!;
    expect(aliceAfterBuy.purchasedDiamondsBalance).toBe(grossDiamonds);

    // Step 2: Alice sends 50x gift_crown (50 * 100 = 5,000 diamonds) to Bob Creator
    const giftRes = await api(baseUrl, '/api/economy/gifts/send', 'token_alice', 'POST', {
      recipientUid: 'bob_uid',
      giftId: 'gift_crown',
      quantity: 50,
      contextType: 'creator_profile',
      contextId: 'bob_uid',
      fundingSource: 'purchased_first',
      idempotencyKey: 'gift_reconcile_001',
    });
    expect(giftRes.status).toBe(200);
    const gift = giftRes.json.gift;
    const giftCost = Number(gift.totalDiamondCost);

    // Duplicate gift idempotency key is rejected and buyer is charged ONLY once
    const dupGift = await api(baseUrl, '/api/economy/gifts/send', 'token_alice', 'POST', {
      recipientUid: 'bob_uid',
      giftId: 'gift_crown',
      quantity: 50,
      contextType: 'creator_profile',
      contextId: 'bob_uid',
      fundingSource: 'purchased_first',
      idempotencyKey: 'gift_reconcile_001',
    });
    expect(dupGift.status).toBe(409);

    const aliceAfterGift = getFinancial('alice_uid')!;
    expect(aliceAfterGift.purchasedDiamondsBalance).toBe(grossDiamonds - giftCost);
    expect(aliceAfterGift.lifetimeEligibleSpent).toBe(giftCost);

    // Verify receiver giftHistory and creatorEarningsLedger entries exist and split reconciles exactly
    const bobLedger = await api(baseUrl, '/api/economy/ledger', 'token_bob');
    expect(bobLedger.status).toBe(200);
    expect(bobLedger.json.giftHistory.some((g: any) => g.id === gift.id && g.direction === 'received')).toBe(true);
    const creatorEntry = bobLedger.json.creatorLedger.find((e: any) => e.giftTransactionId === gift.id);
    expect(creatorEntry).toBeDefined();
    const creatorShare = Number(creatorEntry.creatorShareCents);
    const platformShare = Number(creatorEntry.platformShareCents);
    const grossRevenue = Number(creatorEntry.grossEligibleRevenueCents);

    // Exact split reconciliation in cents
    const bobPending = getFinancial('bob_uid')!;
    expect(bobPending.creatorPendingEarningsCents).toBe(creatorShare);
    expect(creatorShare + platformShare).toBe(grossRevenue);
    expect(creatorShare).toBe(1250);
    expect(platformShare).toBe(1250);
    expect(grossRevenue).toBe(2500);

    // Step 3: Advance 15 days past the 14-day settlement hold -> available
    mockNowMs += 15 * 24 * 60 * 60 * 1000;
    const bobSummary = await api(baseUrl, '/api/economy/summary', 'token_bob');
    expect(bobSummary.status).toBe(200);
    const availableCents = bobSummary.json.wallet.creatorEarnings.availableCents;
    expect(availableCents).toBe(creatorShare);

    // Step 4: If available >= minimum ($10 / 1000 cents), create -> approve -> mark paid withdrawal
    const minWdCents = bobSummary.json.creatorPolicy.minWithdrawalUsdCents;
    if (availableCents >= minWdCents) {
      const wdCreate = await api(baseUrl, '/api/economy/creator/withdrawals', 'token_bob', 'POST', {
        currency: 'USD',
        amountUsdCents: minWdCents,
        payoutMethod: 'bank_transfer',
        payoutDestination: 'US-TEST-ROUTING-123456',
        idempotencyKey: 'wd_reconcile_001',
      });
      expect(wdCreate.status).toBe(200);
      const wdId = wdCreate.json.withdrawal.id;

      const bobReserved = getFinancial('bob_uid')!;
      expect(bobReserved.creatorAvailableEarningsCents).toBe(availableCents - minWdCents);
      expect(bobReserved.creatorReservedEarningsCents).toBe(minWdCents);

      const approve = await api(baseUrl, `/api/economy/admin/withdrawals/${wdId}/action`, 'token_admin', 'POST', {
        nextStatus: 'approved',
        reviewNote: 'Verified for reconciliation test',
      });
      expect(approve.status).toBe(200);

      // Marking paid without externalPayoutRef is rejected
      const paidNoRef = await api(baseUrl, `/api/economy/admin/withdrawals/${wdId}/action`, 'token_admin', 'POST', {
        nextStatus: 'paid',
      });
      expect(paidNoRef.status).toBe(400);

      const paid = await api(baseUrl, `/api/economy/admin/withdrawals/${wdId}/action`, 'token_admin', 'POST', {
        nextStatus: 'paid',
        externalPayoutRef: 'WIRE-RECONCILE-2026-001',
      });
      expect(paid.status).toBe(200);

      const bobFinal = getFinancial('bob_uid')!;
      expect(
        Number(bobFinal.creatorAvailableEarningsCents || 0) +
          Number(bobFinal.creatorReservedEarningsCents || 0) +
          Number(bobFinal.creatorPaidEarningsCents || 0)
      ).toBe(creatorShare);
      expect(bobFinal.creatorPaidEarningsCents).toBe(minWdCents);
    }

    // Step 5: Verify admin analytics snapshot reconciles purchased & gift volume with zero discrepancy
    const analytics = await api(baseUrl, '/api/economy/admin/analytics', 'token_admin');
    expect(analytics.status).toBe(200);
    expect(analytics.json.diamonds.purchasedIssuedTotal).toBe(grossDiamonds);
    expect(analytics.json.diamonds.purchasedSpentTotal).toBe(giftCost);
    expect(analytics.json.diamonds.purchasedRemainingTotal).toBe(grossDiamonds - giftCost);
    expect(analytics.json.gifts.totalVolumeDiamonds).toBe(giftCost);
  });

  test('5. Rewards UTC heartbeat, daily claim (+5), duplicate block (409), and reward ledger entry', async () => {
    const sessionId = 'sess_utc_reconcile_001';
    const startRes = await api(baseUrl, '/api/rewards/activity-heartbeat', 'token_alice', 'POST', {
      action: 'start',
      sessionId,
      sessionType: 'app',
    });
    expect(startRes.status).toBe(200);

    // 20 intervals * 90s = 1,800s (30 minutes required daily activity)
    for (let i = 0; i < 20; i++) {
      mockNowMs += 90 * 1000;
      const hb = await api(baseUrl, '/api/rewards/activity-heartbeat', 'token_alice', 'POST', {
        action: i === 19 ? 'stop' : 'heartbeat',
        sessionId,
        sessionType: 'app',
      });
      expect(hb.status).toBe(200);
    }

    const claim = await api(baseUrl, '/api/rewards/claim', 'token_alice', 'POST', {});
    expect(claim.status).toBe(200);
    expect(claim.json.diamondsEarned).toBe(5);

    const dupClaim = await api(baseUrl, '/api/rewards/claim', 'token_alice', 'POST', {});
    expect(dupClaim.status).toBe(409);

    const ledger = await api(baseUrl, '/api/economy/ledger', 'token_alice');
    expect(ledger.status).toBe(200);
    expect(ledger.json.rewardLedger.some((e: any) => e.amount === 5 && e.kind === 'daily_activity')).toBe(true);
  });

  test('6. VIP & Holder Plan CRUD enforces admin RBAC, versioning, audit logs, and active filtering', async () => {
    // Non-admin rejected with 403 across all 4 endpoints
    expect((await api(baseUrl, '/api/economy/admin/plans', 'token_alice')).status).toBe(403);
    expect(
      (
        await api(baseUrl, '/api/economy/admin/plans', 'token_alice', 'POST', {
          planType: 'holder',
          plan: { id: 'holder_x', level: 9, name: 'Unauthorized', minPurchasedBalance: 999999 },
        })
      ).status
    ).toBe(403);
    expect(
      (
        await api(baseUrl, '/api/economy/admin/plans/holder/holder_1', 'token_alice', 'PUT', {
          patch: { name: 'Hack' },
        })
      ).status
    ).toBe(403);
    expect(
      (
        await api(baseUrl, '/api/economy/admin/plans/holder/holder_1/status', 'token_alice', 'PATCH', {
          active: false,
        })
      ).status
    ).toBe(403);

    // Admin creates Holder level & VIP tier
    const createHolder = await api(baseUrl, '/api/economy/admin/plans', 'token_admin', 'POST', {
      planType: 'holder',
      plan: {
        id: 'holder_obsidian',
        level: 10,
        name: 'Obsidian Holder',
        minPurchasedBalance: 100000,
        badgeColor: '#334155',
        privileges: ['Obsidian ring', 'Priority room seat'],
        active: true,
      },
      reason: 'Add test holder tier',
    });
    expect(createHolder.status).toBe(201);
    expect(createHolder.json.plan.id).toBe('holder_obsidian');

    const createVip = await api(baseUrl, '/api/economy/admin/plans', 'token_admin', 'POST', {
      planType: 'vip',
      plan: {
        id: 'vip_imperial',
        rank: 10,
        name: 'Imperial VIP',
        minLifetimeEligibleSpent: 200000,
        badgeColor: '#f59e0b',
        privileges: ['Imperial crest'],
        active: true,
      },
      reason: 'Add test VIP tier',
    });
    expect(createVip.status).toBe(201);
    expect(createVip.json.plan.id).toBe('vip_imperial');

    // Update created plans
    const updVip = await api(baseUrl, '/api/economy/admin/plans/vip/vip_imperial', 'token_admin', 'PUT', {
      patch: { name: 'Imperial VIP Prime', minLifetimeEligibleSpent: 250000 },
      reason: 'Raise threshold',
    });
    expect(updVip.status).toBe(200);
    expect(updVip.json.plan.name).toBe('Imperial VIP Prime');

    // Deactivate both created plans
    const deactHolder = await api(baseUrl, '/api/economy/admin/plans/holder/holder_obsidian/status', 'token_admin', 'PATCH', {
      active: false,
    });
    expect(deactHolder.status).toBe(200);
    expect(deactHolder.json.plan.active).toBe(false);

    const deactVip = await api(baseUrl, '/api/economy/admin/plans/vip/vip_imperial/status', 'token_admin', 'PATCH', {
      active: false,
    });
    expect(deactVip.status).toBe(200);
    expect(deactVip.json.plan.active).toBe(false);

    // Inactive plans excluded from user-facing summary & skipped by evaluators
    const aliceSummary = await api(baseUrl, '/api/economy/summary', 'token_alice');
    expect(aliceSummary.status).toBe(200);
    expect(aliceSummary.json.holderPolicy.levels.some((l: any) => l.id === 'holder_obsidian')).toBe(false);
    expect(aliceSummary.json.vipPolicy.tiers.some((t: any) => t.id === 'vip_imperial')).toBe(false);

    const adminPlans = await api(baseUrl, '/api/economy/admin/plans', 'token_admin');
    expect(adminPlans.status).toBe(200);
    expect(evaluateHolderLevel(150000, adminPlans.json.holderLevels).currentTier?.id).not.toBe('holder_obsidian');
    expect(evaluateVipTier(300000, adminPlans.json.vipTiers).id).not.toBe('vip_imperial');

    // Verify rank-based reached semantics (higher VIP tier implies lower tiers are reached)
    const activeVipTiers = adminPlans.json.vipTiers.filter((t: any) => t.active !== false);
    const highestTier = activeVipTiers[activeVipTiers.length - 1];
    const reachedTiers = activeVipTiers.filter((t: any) => highestTier.rank >= t.rank);
    expect(reachedTiers.length).toBe(activeVipTiers.length);

    // Verify version history and audit logs recorded plan_created & plan_updated
    const historyKeys = [...store.keys()].filter(k => k.startsWith('economyConfigHistory/v_'));
    expect(historyKeys.length).toBeGreaterThanOrEqual(5);
    const auditLogs = [...store.entries()]
      .filter(([k]) => k.startsWith('economyAuditLogs/'))
      .map(([, v]) => v);
    expect(auditLogs.some(l => l.action === 'plan_created' && l.targetId === 'holder:holder_obsidian')).toBe(true);
    expect(auditLogs.some(l => l.action === 'plan_updated' && l.targetId === 'vip:vip_imperial')).toBe(true);
  });

  test('7. All 10 UNRESOLVED_BUSINESS_DECISIONS and proposed pricing flags remain preserved', () => {
    expect(UNRESOLVED_BUSINESS_DECISIONS).toHaveLength(10);
    for (const decision of UNRESOLVED_BUSINESS_DECISIONS) {
      expect(decision.status).toBe('awaiting_owner_approval');
    }
    for (const pkg of DEFAULT_DIAMOND_PACKAGES) {
      expect(pkg.isProposedPricing).toBe(true);
      expect(pkg.priceApproved).toBe(false);
    }
  });
});
