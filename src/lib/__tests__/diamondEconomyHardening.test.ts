import { describe, test, expect, beforeAll, afterAll, beforeEach } from 'vitest';
import http from 'http';
import crypto from 'crypto';
import { createApp } from '../../../server';
import { ACADEMY_COURSE_IDS, getAllGrammarTopics } from '../englishAcademyCurriculum';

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

describe('NixTalk Diamond Economy — Hardening, Webhook Anti-Spoofing & Reconciliation Suite', () => {
  const store: DocMap = new Map();
  let mockNowMs = Date.UTC(2026, 11, 10, 12, 0, 0);
  let server: http.Server;
  let baseUrl = '';

  const VALID_SECRET = '9f2c8b4e1a6d7f0c3e5a8b2d4f6a1c9e0b7d5f3a2c4e6b8d0a1f3c5e7b9d2a4f';
  const WEBHOOK_SECRETS = {
    stripe: 'whsec_test_stripe_hardening_2026',
    payfast: 'pf_test_hardening_2026',
    jazzcash: 'jc_test_hardening_2026',
    easypaisa: 'ep_test_hardening_2026',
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

  async function api(path: string, token: string, method = 'GET', body?: any) {
    const res = await fetch(`${baseUrl}${path}`, {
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
    const app = await createApp({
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

    await new Promise<void>(resolve => {
      server = app.listen(0, '127.0.0.1', () => {
        baseUrl = `http://127.0.0.1:${(server.address() as any).port}`;
        resolve();
      });
    });
  });

  afterAll(async () => {
    await new Promise<void>(resolve => server.close(() => resolve()));
  });

  beforeEach(() => {
    store.clear();
    mockNowMs = Date.UTC(2026, 11, 10, 12, 0, 0);
    const oldCreated = Date.UTC(2026, 9, 1, 0, 0, 0);
    store.set('users/alice_uid', {
      uid: 'alice_uid',
      displayName: 'Alice',
      countryCode: 'US',
      createdAt: oldCreated,
      holderLevel: 0,
      vipTier: 'none',
    });
    setPrivateFinancial('alice_uid', {
      purchasedDiamondsBalance: 0,
      rewardDiamondsBalance: 0,
      legacyDiamondsBalance: 0,
      spendableDiamondBalance: 0,
      diamondsBalance: 0,
      lifetimeEligibleSpent: 0,
    });
    store.set('users/bob_uid', {
      uid: 'bob_uid',
      displayName: 'Bob Creator',
      countryCode: 'US',
      createdAt: oldCreated,
      creatorStatus: 'approved',
      creatorVerified: true,
      holderLevel: 0,
      vipTier: 'none',
    });
    setPrivateFinancial('bob_uid', {
      purchasedDiamondsBalance: 0,
      rewardDiamondsBalance: 0,
      legacyDiamondsBalance: 0,
      spendableDiamondBalance: 0,
      diamondsBalance: 0,
      creatorAvailableEarningsCents: 0,
      creatorPendingEarningsCents: 0,
      creatorReservedEarningsCents: 0,
    });
    store.set('users/admin_uid', {
      uid: 'admin_uid',
      email: 'zaidkhahhsbq7w@gmail.com',
      displayName: 'Owner',
    });
  });

  test('1. Webhook Anti-Spoofing: rejects unpaid Stripe sessions, mismatched JazzCash/PayFast signed fields & failure codes', async () => {
    store.set('users/alice_uid', { ...store.get('users/alice_uid'), countryCode: 'PK' });

    const stripeChk = await api('/api/economy/packages/checkout', 'token_alice', 'POST', {
      packageId: 'pkg_basic_500',
      provider: 'stripe',
      currency: 'USD',
      idempotencyKey: 'spoof_stripe_1',
    });
    const unpaidSession = await sendStripeWebhook({
      id: 'evt_unpaid_sess',
      type: 'checkout.session.completed',
      data: {
        object: {
          payment_status: 'unpaid',
          amount_total: 399,
          currency: 'usd',
          metadata: { orderId: stripeChk.json.order.id },
        },
      },
    });
    expect(unpaidSession.status).toBe(400);
    expect(unpaidSession.json.code).toBe('unpaid_checkout_session');
    expect(getFinancial('alice_uid')?.purchasedDiamondsBalance).toBe(0);

    const typeConflict = await sendStripeWebhook({
      id: 'evt_type_conflict',
      type: 'charge.refunded',
      eventType: 'payment_succeeded',
      data: {
        object: {
          amount_refunded: 399,
          currency: 'usd',
          metadata: { orderId: stripeChk.json.order.id },
        },
      },
    });
    expect(typeConflict.status).toBe(400);
    expect(typeConflict.json.code).toBe('event_type_mismatch');

    // JazzCash: failed pp_ResponseCode cannot be overridden by unsigned eventType='payment_succeeded'
    const jcChk = await api('/api/economy/packages/checkout', 'token_alice', 'POST', {
      packageId: 'pkg_starter_100',
      provider: 'jazzcash',
      currency: 'PKR',
      idempotencyKey: 'spoof_jc_1',
    });
    const jcBody: Record<string, any> = {
      pp_BillReference: jcChk.json.order.id,
      pp_RetreivalReferenceNo: 'JC_FAIL_OVERRIDE',
      pp_Amount: 28000,
      pp_TxnCurrency: 'PKR',
      pp_ResponseCode: '199',
      eventType: 'payment_succeeded',
      timestamp: Math.floor(mockNowMs / 1000),
    };
    const jcSorted = Object.keys(jcBody)
      .filter(k => k.startsWith('pp_') && k !== 'pp_SecureHash')
      .sort()
      .map(k => String(jcBody[k]));
    jcBody.pp_SecureHash = crypto
      .createHmac('sha256', WEBHOOK_SECRETS.jazzcash)
      .update(`${WEBHOOK_SECRETS.jazzcash}&${jcSorted.join('&')}`)
      .digest('hex');

    const jcSpoofRes = await fetch(`${baseUrl}/api/economy/payments/webhook/jazzcash`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(jcBody),
    });
    expect(jcSpoofRes.status).toBe(400);
    expect((await jcSpoofRes.json()).code).toBe('payment_not_succeeded');

    // PayFast validation_hash: unsigned orderId overriding signed basket_id MUST fail
    const pfChk = await api('/api/economy/packages/checkout', 'token_alice', 'POST', {
      packageId: 'pkg_starter_100',
      provider: 'payfast',
      currency: 'PKR',
      idempotencyKey: 'spoof_pf_1',
    });
    const pfBasket = pfChk.json.order.id;
    const pfValHash = crypto
      .createHash('sha256')
      .update(`${pfBasket}|MERCHANT_1|${WEBHOOK_SECRETS.payfast}|000`)
      .digest('hex');
    const pfTamperRes = await fetch(`${baseUrl}/api/economy/payments/webhook/payfast`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        basket_id: pfBasket,
        merchant_id: 'MERCHANT_1',
        err_code: '000',
        validation_hash: pfValHash,
        orderId: 'order_attacker_hijacked',
        pf_payment_id: 'PF_HIJACK_1',
        amountCents: 28000,
        currency: 'PKR',
        timestamp: Math.floor(mockNowMs / 1000),
      }),
    });
    expect(pfTamperRes.status).toBe(400);
    expect((await pfTamperRes.json()).code).toBe('signed_field_mismatch');
  });

  test('2. Cumulative Partial Refunds, Over-Refund Rejection & Analytics/Orders Reconciliation', async () => {
    const chk = await api('/api/economy/packages/checkout', 'token_alice', 'POST', {
      packageId: 'pkg_basic_500', // 525 Diamonds, $3.99 (399 cents)
      provider: 'stripe',
      currency: 'USD',
      idempotencyKey: 'partial_ref_ord',
    });
    const orderId = chk.json.order.id;

    await sendStripeWebhook({
      eventId: 'evt_part_paid',
      eventType: 'payment_succeeded',
      orderId,
      amountCents: 399,
      currency: 'USD',
    });

    // Alice gifts 500 Diamonds to Bob (125c creator pending, 125c platform) and keeps 25 unspent
    await api('/api/economy/gifts/send', 'token_alice', 'POST', {
      recipientUid: 'bob_uid',
      giftId: 'gift_car',
      quantity: 1,
      contextType: 'creator_profile',
      idempotencyKey: 'part_ref_gift_1',
    });
    expect(getFinancial('alice_uid')?.purchasedDiamondsBalance).toBe(25);
    expect(getFinancial('bob_uid')?.creatorPendingEarningsCents).toBe(125);

    // Partial refund #1: $1.00 (100c) -> ~132 Diamonds reversed (25 unspent reclaimed + 107 from gift)
    const r1 = await sendStripeWebhook({
      id: 'evt_part_ref_1',
      type: 'charge.refunded',
      data: {
        object: {
          amount_refunded: 100,
          currency: 'usd',
          metadata: { orderId },
        },
      },
    });
    expect(r1.status).toBe(200);
    expect(r1.json.status).toBe('partially_refunded');
    expect(r1.json.refundedAmountCents).toBe(100);
    expect(getFinancial('alice_uid')?.purchasedDiamondsBalance).toBe(0);

    // Over-refund attempt (cumulative 500 > 399) fails cleanly
    const overRef = await sendStripeWebhook({
      id: 'evt_part_ref_over',
      type: 'charge.refunded',
      data: {
        object: {
          amount_refunded: 500,
          currency: 'usd',
          metadata: { orderId },
        },
      },
    });
    expect(overRef.status).toBe(400);
    expect(overRef.json.code).toBe('amount_mismatch');

    // Partial refund #2 (final cumulative 399c) completes full reversal -> status 'refunded'
    const r2 = await sendStripeWebhook({
      id: 'evt_part_ref_2',
      type: 'charge.refunded',
      data: {
        object: {
          amount_refunded: 399,
          currency: 'usd',
          metadata: { orderId },
        },
      },
    });
    expect(r2.status).toBe(200);
    expect(r2.json.status).toBe('refunded');
    expect(getFinancial('bob_uid')?.creatorPendingEarningsCents).toBe(0);
    expect(getFinancial('bob_uid')?.creatorReversedEarningsCents).toBe(125);

    // Admin orders endpoint authorization + analytics platform share subtraction
    const userOrdersAttempt = await api('/api/economy/admin/orders', 'token_alice');
    expect(userOrdersAttempt.status).toBe(403);

    const adminOrders = await api('/api/economy/admin/orders', 'token_admin');
    expect(adminOrders.status).toBe(200);
    expect(adminOrders.json.orders.some((o: any) => o.id === orderId && o.status === 'refunded')).toBe(true);

    const analytics = await api('/api/economy/admin/analytics', 'token_admin');
    expect(analytics.status).toBe(200);
    expect(analytics.json.businessHealth.platformRevenueShareCents).toBe(0);
    expect(analytics.json.businessHealth.reversedPlatformShareCents).toBe(125);
    expect(analytics.json.orders.refundedOrdersCount).toBe(1);
  });

  test.each([
    // An open request is rejected and its surplus returns to the creator's in-app balance.
    { before: 'pending_review', after: 'rejected', reserved: 0, available: 2000, debt: 0 },
    { before: 'approved', after: 'rejected', reserved: 0, available: 2000, debt: 0 },
    // A request already in processing keeps its status; the shortfall becomes debt.
    { before: 'processing', after: 'processing', reserved: 2000, available: 0, debt: 1000 },
  ])('3. Chargeback Waterfall turns an existing $before withdrawal into $after and never pays it', async expected => {
    const chk = await api('/api/economy/packages/checkout', 'token_alice', 'POST', {
      packageId: 'pkg_premium_6500', // 7250 Diamonds, $39.99
      provider: 'stripe',
      currency: 'USD',
      idempotencyKey: 'wd_waterfall_ord',
    });
    const orderId = chk.json.order.id;
    await sendStripeWebhook({
      eventId: 'evt_wd_wf_paid',
      eventType: 'payment_succeeded',
      orderId,
      amountCents: 3999,
      currency: 'USD',
    });

    // Alice sends 6000 Purchased -> Bob earns 1500c ($15) pending
    await api('/api/economy/gifts/send', 'token_alice', 'POST', {
      recipientUid: 'bob_uid',
      giftId: 'gift_car',
      quantity: 12,
      contextType: 'creator_profile',
      idempotencyKey: 'wd_wf_gift',
    });

    // Seed Bob with $20 previously earned legitimate available so $35 after maturation, $30 of it reserved before the lock
    setPrivateFinancial('bob_uid', { creatorAvailableEarningsCents: 2000 });
    mockNowMs += 15 * 24 * 60 * 60 * 1000;
    await api('/api/economy/summary', 'token_bob');
    expect(getFinancial('bob_uid')?.creatorAvailableEarningsCents).toBe(3500);
    setPrivateFinancial('bob_uid', { creatorAvailableEarningsCents: 500, creatorReservedEarningsCents: 3000 });
    store.set('withdrawalRequests/wd_open', {
      id: 'wd_open',
      creatorUid: 'bob_uid',
      amountUsdCents: 3000,
      status: expected.before,
    });

    // Chargeback hits $15 (1500c): consumes 500c available, then takes the other 1000c from the reserved withdrawal
    const cb = await sendStripeWebhook({
      eventId: 'evt_wd_wf_cb',
      eventType: 'payment_reversed',
      orderId,
      amountCents: 3999,
      currency: 'USD',
    });
    expect(cb.status).toBe(200);
    expect(cb.json.reversedCreatorCents).toBe(1500);
    expect(getFinancial('bob_uid')?.creatorReservedEarningsCents).toBe(expected.reserved);
    expect(getFinancial('bob_uid')?.creatorAvailableEarningsCents).toBe(expected.available);
    expect(getFinancial('bob_uid')?.creatorRecoveryDebtCents || 0).toBe(expected.debt);
    expect(getFinancial('bob_uid')?.creatorPaidEarningsCents || 0).toBe(0);
    const request = store.get('withdrawalRequests/wd_open');
    expect(request?.status).toBe(expected.after);
    expect([request?.paidAt, request?.externalPayoutRef]).toEqual([undefined, undefined]);
  });

  test('4. Paginated >200 Gift Chargeback Claws Back All 205 Gifts & Sub-Cent MicroCents', async () => {
    await api('/api/economy/admin/config', 'token_admin', 'PUT', {
      configPatch: {
        gifts: [
          {
            id: 'gift_micro_1',
            name: 'Spark',
            icon: '✨',
            category: 'standard',
            diamondCost: 1,
            active: true,
            sortOrder: 1,
          },
        ],
      },
      reason: 'Add 1-diamond gift for 205-gift + sub-cent test',
    });

    const chk = await api('/api/economy/packages/checkout', 'token_alice', 'POST', {
      packageId: 'pkg_basic_500',
      provider: 'stripe',
      currency: 'USD',
      idempotencyKey: 'bulk_205_ord',
    });
    const orderId = chk.json.order.id;
    await sendStripeWebhook({
      eventId: 'evt_bulk_205_paid',
      eventType: 'payment_succeeded',
      orderId,
      amountCents: 399,
      currency: 'USD',
    });

    // Send 205x 1-diamond gifts (exceeds old .limit(200) cap!) -> 205 * 2500 = 512,500 microCents = 51c + 2500 microCents
    for (let i = 0; i < 205; i++) {
      if (i > 0 && i % 25 === 0) {
        mockNowMs += 65_000;
      }
      const g = await api('/api/economy/gifts/send', 'token_alice', 'POST', {
        recipientUid: 'bob_uid',
        giftId: 'gift_micro_1',
        quantity: 1,
        contextType: 'creator_profile',
        fundingSource: 'purchased_only',
        idempotencyKey: `bulk_gift_${i}`,
      });
      expect(g.status).toBe(200);
    }
    expect(getFinancial('bob_uid')?.creatorPendingEarningsCents).toBe(51);
    expect(getFinancial('bob_uid')?.creatorPendingSubCentMicros).toBe(2500);

    const cb = await sendStripeWebhook({
      eventId: 'evt_bulk_205_cb',
      eventType: 'payment_reversed',
      orderId,
      amountCents: 399,
      currency: 'USD',
    });
    expect(cb.status).toBe(200);
    // ALL 205 gifts reversed (not capped at 200) and sub-cent dust cleared completely to 0
    expect(getFinancial('bob_uid')?.creatorPendingEarningsCents).toBe(0);
    expect(getFinancial('bob_uid')?.creatorPendingSubCentMicros).toBe(0);

    const remainingActiveGifts = Array.from(store.entries()).filter(
      ([k, v]) => k.startsWith('giftTransactions/') && v.status !== 'reversed'
    );
    expect(remainingActiveGifts.length).toBe(0);
  });

  test('5. Share Forgery Without Room Invite & 1-Question Quiz Exploit Are Blocked', async () => {
    store.set('rooms/room_share_test', {
      id: 'room_share_test',
      status: 'active',
      hostUserId: 'alice_uid',
      listenerUids: [],
    });

    // Alice tries to farm room share against bob_uid without inviting Bob or having direct conv
    const forgedShare = await api('/api/rewards/campaigns/record-share', 'token_alice', 'POST', {
      shareType: 'person',
      targetId: 'bob_uid',
      roomId: 'room_share_test',
    });
    expect(forgedShare.status).toBe(400);
    expect(forgedShare.json.code).toBe('share_evidence_missing');

    // Once genuine room invitation exists, record-share succeeds
    store.set('users/bob_uid/roomInvitations/inv_1', {
      roomId: 'room_share_test',
      fromUid: 'alice_uid',
      toUid: 'bob_uid',
    });
    const validShare = await api('/api/rewards/campaigns/record-share', 'token_alice', 'POST', {
      shareType: 'person',
      targetId: 'bob_uid',
      roomId: 'room_share_test',
    });
    expect(validShare.status).toBe(200);
    expect(validShare.json.recorded).toBe(true);

    // 1-question quiz completion rejected (min 2)
    const topics = getAllGrammarTopics();
    const oneQ = await api('/api/learning/complete-lesson', 'token_alice', 'POST', {
      courseId: ACADEMY_COURSE_IDS.grammar,
      lessonId: topics[0].id,
      totalQuestions: 1,
      correctCount: 1,
    });
    expect(oneQ.status).toBe(400);
    expect(oneQ.json.code).toBe('invalid_quiz_evidence');
  });

  test('6. UTC Midnight Rollover Splits Heartbeat Elapsed Accurately to New UTC Day', async () => {
    // 23:59:30 UTC on Dec 10 -> start session
    mockNowMs = Date.UTC(2026, 11, 10, 23, 59, 30);
    const start = await api('/api/rewards/activity-heartbeat', 'token_alice', 'POST', {
      action: 'start',
      sessionId: 'midnight_sess',
      sessionType: 'learning',
    });
    expect(start.status).toBe(200);

    // Advance 60 seconds -> 00:00:30 UTC on Dec 11
    mockNowMs += 60_000;
    const hb = await api('/api/rewards/activity-heartbeat', 'token_alice', 'POST', {
      action: 'heartbeat',
      sessionId: 'midnight_sess',
      sessionType: 'learning',
    });
    expect(hb.status).toBe(200);
    expect(hb.json.dayId).toBe('2026-12-11');
    expect(hb.json.addedMillis).toBe(60_000);
  });
});
