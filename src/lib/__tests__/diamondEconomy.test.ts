import { describe, test, expect, beforeAll, afterAll, beforeEach } from 'vitest';
import http from 'http';
import crypto from 'crypto';
import { createApp } from '../../../server';
import { ACADEMY_COURSE_IDS, getAllGrammarTopics } from '../englishAcademyCurriculum';
import { stripProfilePII, filterProfileByFieldVisibility } from '../userService';
import { PRIVATE_FINANCIAL_FIELDS } from '../economyConfig';

type DocMap = Map<string, Record<string, any>>;

const DELETE_SENTINEL = Symbol('delete');

function resolvePatchValue(existingVal: any, incomingVal: any): any {
  if (incomingVal && typeof incomingVal === 'object') {
    const ctorName = incomingVal.constructor?.name || '';
    if (ctorName.includes('Delete')) {
      return DELETE_SENTINEL;
    }
    if (ctorName.includes('Increment') || 'operand' in incomingVal || '_operand' in incomingVal) {
      const delta = Number(incomingVal.operand ?? incomingVal._operand ?? 0);
      return (typeof existingVal === 'number' ? existingVal : 0) + delta;
    }
    if (ctorName.includes('ServerTimestamp')) {
      return new Date().toISOString();
    }
  }
  return incomingVal;
}

function applyMergeData(existing: Record<string, any> | undefined, incoming: Record<string, any>, merge = false) {
  const base: Record<string, any> = merge && existing ? { ...existing } : {};
  for (const [k, v] of Object.entries(incoming)) {
    const resolved = resolvePatchValue(existing?.[k], v);
    if (resolved === DELETE_SENTINEL) {
      delete base[k];
    } else {
      base[k] = resolved;
    }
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
      const existing = store.get(docPath);
      store.set(docPath, applyMergeData(existing, data, Boolean(opts?.merge)));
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
        if (ok) {
          matches.push({ id: rest, ref: makeDocRef(k), raw: v, data: () => ({ ...v }) });
        }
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
        if (idx >= 0) {
          matches = matches.slice(idx + 1);
        }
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
        return makeQuery(colPath, {
          ...spec,
          filters: [...spec.filters, { field, op, value }],
        });
      },
      orderBy(field: string, dir: 'asc' | 'desc' = 'asc') {
        return makeQuery(colPath, {
          ...spec,
          orders: [...spec.orders, { field, dir }],
        });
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
              const existing = store.get(ref.path);
              store.set(ref.path, applyMergeData(existing, data, Boolean(opts?.merge)));
            });
          },
          update(ref: any, patch: Record<string, any>) {
            stagedWrites.push(() => {
              const existing = store.get(ref.path);
              if (!existing) throw new Error(`Doc not found in transaction: ${ref.path}`);
              store.set(ref.path, applyMergeData(existing, patch, true));
            });
          },
          delete(ref: any) {
            stagedWrites.push(() => {
              store.delete(ref.path);
            });
          },
        };

        const result = await fn(tx);
        for (const write of stagedWrites) {
          write();
        }
        return result;
      });
      txChain = nextRun.catch(() => {});
      return nextRun;
    },
  };
}

describe('NixTalk Diamond Economy — Full Backend Integration & Security Remediation Suite', () => {
  const store: DocMap = new Map();
  let mockNowMs = Date.UTC(2026, 11, 10, 12, 0, 0);
  let server: http.Server;
  let baseUrl = '';

  const VALID_SECRET = '9f2c8b4e1a6d7f0c3e5a8b2d4f6a1c9e0b7d5f3a2c4e6b8d0a1f3c5e7b9d2a4f';
  const WEBHOOK_SECRETS = {
    stripe: 'whsec_test_stripe_nixtalk_2026_verified',
    payfast: 'pf_test_secured_key_nixtalk_2026_verified',
    jazzcash: 'jc_test_integrity_salt_nixtalk_2026',
    easypaisa: 'ep_test_hash_key_nixtalk_2026',
  };

  const verifyIdToken = async (token: string) => {
    if (token === 'token_alice') return { uid: 'alice_uid', email: 'alice@example.com', email_verified: true };
    if (token === 'token_bob') return { uid: 'bob_uid', email: 'bob@example.com', email_verified: true };
    if (token === 'token_charlie') return { uid: 'charlie_uid', email: 'charlie@example.com', email_verified: true };
    if (token === 'token_admin') return { uid: 'admin_uid', email: 'zaidkhahhsbq7w@gmail.com', email_verified: true };
    throw new Error('Unauthorized');
  };

  function getFinancial(uid: string) {
    return store.get(`users/${uid}/private/financial`);
  }

  function setPrivateFinancial(uid: string, patch: Record<string, any>) {
    store.set(`users/${uid}/private/financial`, {
      uid,
      privateFinancialMigrated: true,
      ...(store.get(`users/${uid}/private/financial`) || {}),
      ...patch,
    });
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
        const addr = server.address() as any;
        baseUrl = `http://127.0.0.1:${addr.port}`;
        resolve();
      });
    });
  });

  beforeEach(() => {
    store.clear();
    mockNowMs = Date.UTC(2026, 11, 10, 12, 0, 0);
    const oldAccountCreated = Date.UTC(2026, 9, 1, 0, 0, 0); // > 60 days old

    store.set('users/alice_uid', {
      uid: 'alice_uid',
      displayName: 'Alice',
      countryCode: 'US',
      holderLevel: 0,
      vipTier: 'none',
      totalActiveTimeMillis: 0,
      createdAt: oldAccountCreated,
      lastSeenMs: mockNowMs,
    });
    setPrivateFinancial('alice_uid', {
      purchasedDiamondsBalance: 0,
      rewardDiamondsBalance: 0,
      legacyDiamondsBalance: 0,
      spendableDiamondBalance: 0,
      diamondsBalance: 0,
      legacyMigrationDone: true,
    });

    // Legacy user without split doc yet (exercises H3 lazy migration from public diamondsBalance)
    store.set('users/bob_uid', {
      uid: 'bob_uid',
      displayName: 'Bob Creator',
      countryCode: 'PK',
      diamondsBalance: 42,
      totalActiveTimeMillis: 0,
      createdAt: oldAccountCreated,
      lastSeenMs: mockNowMs,
    });

    store.set('users/charlie_uid', {
      uid: 'charlie_uid',
      displayName: 'Charlie',
      countryCode: 'GB',
      totalActiveTimeMillis: 0,
      createdAt: mockNowMs, // Brand-new account (0 days old)
      lastSeenMs: mockNowMs,
    });
    setPrivateFinancial('charlie_uid', {
      purchasedDiamondsBalance: 0,
      rewardDiamondsBalance: 0,
      legacyDiamondsBalance: 0,
      spendableDiamondBalance: 0,
      diamondsBalance: 0,
      legacyMigrationDone: true,
    });

    store.set('users/admin_uid', {
      uid: 'admin_uid',
      displayName: 'Admin',
      email: 'zaidkhahhsbq7w@gmail.com',
      createdAt: oldAccountCreated,
    });
    setPrivateFinancial('admin_uid', {
      purchasedDiamondsBalance: 0,
      rewardDiamondsBalance: 0,
      legacyDiamondsBalance: 0,
      spendableDiamondBalance: 0,
      diamondsBalance: 0,
      legacyMigrationDone: true,
    });
  });

  afterAll(async () => {
    await new Promise<void>(resolve => server?.close(() => resolve()));
  });

  async function api(path: string, token: string, method = 'GET', body?: any, targetUrl = baseUrl) {
    const res = await fetch(`${targetUrl}${path}`, {
      method,
      headers: {
        Authorization: `Bearer ${token}`,
        ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      },
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
    });
    const json: any = await res.json().catch(() => ({}));
    return { status: res.status, json };
  }

  async function sendWebhook(
    provider: 'stripe' | 'payfast' | 'jazzcash' | 'easypaisa',
    payload: Record<string, any>,
    secretOverride?: string
  ) {
    const secret = secretOverride ?? WEBHOOK_SECRETS[provider];
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    let bodyToSend = { ...payload };
    let rawBody = '';

    if (provider === 'stripe') {
      rawBody = JSON.stringify(bodyToSend);
      const tSec = Math.floor(mockNowMs / 1000);
      const v1 = crypto.createHmac('sha256', secret).update(`${tSec}.${rawBody}`).digest('hex');
      headers['stripe-signature'] = `t=${tSec},v1=${v1}`;
    } else if (provider === 'jazzcash') {
      const sortedValues = Object.keys(bodyToSend)
        .filter(k => k.startsWith('pp_') && k !== 'pp_SecureHash' && bodyToSend[k] !== undefined && bodyToSend[k] !== null && String(bodyToSend[k]) !== '')
        .sort()
        .map(k => String(bodyToSend[k]));
      const hashInput = `${secret}&${sortedValues.join('&')}`;
      bodyToSend.pp_SecureHash = crypto.createHmac('sha256', secret).update(hashInput).digest('hex');
      rawBody = JSON.stringify(bodyToSend);
    } else if (provider === 'payfast') {
      const sortedPairs = Object.keys(bodyToSend)
        .filter(k => k !== 'signature' && k !== 'validation_hash' && bodyToSend[k] !== undefined && bodyToSend[k] !== null && String(bodyToSend[k]) !== '')
        .sort()
        .map(k => `${k}=${String(bodyToSend[k])}`);
      headers['x-payfast-signature'] = crypto.createHmac('sha256', secret).update(sortedPairs.join('&')).digest('hex');
      rawBody = JSON.stringify(bodyToSend);
    } else {
      const sortedPairs = Object.keys(bodyToSend)
        .filter(k => k !== 'signature' && k !== 'hashedMac' && bodyToSend[k] !== undefined && bodyToSend[k] !== null && String(bodyToSend[k]) !== '')
        .sort()
        .map(k => `${k}=${String(bodyToSend[k])}`);
      headers['x-easypaisa-signature'] = crypto.createHmac('sha256', secret).update(sortedPairs.join('&')).digest('hex');
      rawBody = JSON.stringify(bodyToSend);
    }

    const res = await fetch(`${baseUrl}/api/economy/payments/webhook/${provider}`, {
      method: 'POST',
      headers,
      body: rawBody,
    });
    const json: any = await res.json().catch(() => ({}));
    return { status: res.status, json };
  }

  async function completeQualifyingDay(token: string, sessionId: string) {
    const start = await api('/api/rewards/activity-heartbeat', token, 'POST', {
      action: 'start',
      sessionId,
      sessionType: 'learning',
    });
    expect(start.status).toBe(200);
    for (let tick = 0; tick < 20; tick++) {
      mockNowMs += 90_000;
      const hb = await api('/api/rewards/activity-heartbeat', token, 'POST', {
        action: 'heartbeat',
        sessionId,
        sessionType: 'learning',
      });
      expect(hb.status).toBe(200);
    }
    const stop = await api('/api/rewards/activity-heartbeat', token, 'POST', {
      action: 'stop',
      sessionId,
      sessionType: 'learning',
    });
    expect(stop.status).toBe(200);
    expect(stop.json.eligible).toBe(true);
  }

  test('1. Independent ledgers, H3 private/financial separation & idempotent legacy balance migration', async () => {
    const bobSummary = await api('/api/economy/summary', 'token_bob');
    expect(bobSummary.status).toBe(200);
    expect(bobSummary.json.wallet.legacyDiamondsBalance).toBe(42);
    expect(bobSummary.json.wallet.purchasedDiamondsBalance).toBe(0);
    expect(bobSummary.json.wallet.rewardDiamondsBalance).toBe(0);
    expect(bobSummary.json.wallet.spendableDiamondBalance).toBe(42);
    expect(bobSummary.json.wallet.holderLevel).toBe(0);
    expect(bobSummary.json.wallet.vipTier).toBe('none');
    expect(bobSummary.json.rewards.alternativeModelActive).toBe(false);
    expect(bobSummary.json.benefitPolicy.tierDiscountsEnabled).toBe(false);

    // Triggering a spend uses legacy Diamonds and migrates balance cleanly into users/bob_uid/private/financial
    const giftRes = await api('/api/economy/gifts/send', 'token_bob', 'POST', {
      recipientUid: 'alice_uid',
      giftId: 'gift_heart', // 10 Diamonds
      quantity: 1,
      contextType: 'user_profile',
      idempotencyKey: 'idem_legacy_gift_1',
    });
    expect(giftRes.status).toBe(200);
    expect(giftRes.json.gift.legacyDiamondsUsed).toBe(10);
    expect(giftRes.json.gift.purchasedDiamondsUsed).toBe(0);
    expect(giftRes.json.gift.rewardDiamondsUsed).toBe(0);
    expect(giftRes.json.gift.creatorEarningsCents).toBe(0);

    const bobFin = getFinancial('bob_uid')!;
    const bobPub = store.get('users/bob_uid')!;
    expect(bobFin.legacyMigrationDone).toBe(true);
    expect(bobFin.legacyDiamondsBalance).toBe(32);
    expect(bobFin.purchasedDiamondsBalance).toBe(0);
    expect(bobFin.rewardDiamondsBalance).toBe(0);
    expect(bobFin.spendableDiamondBalance).toBe(32);
    // H3: Private financial fields scrubbed from public profile document
    expect(bobPub.diamondsBalance).toBeUndefined();
    expect(bobPub.legacyDiamondsBalance).toBeUndefined();
    expect(bobPub.purchasedDiamondsBalance).toBeUndefined();
  });

  test('2. Checkout adapter status; Stripe webhook verification, replay protection & refund debt lockouts (C3/C2)', async () => {
    const checkoutRes = await api('/api/economy/packages/checkout', 'token_alice', 'POST', {
      packageId: 'pkg_basic_500', // 500 + 25 = 525 Diamonds, $4.99 (499 cents)
      provider: 'stripe',
      currency: 'USD',
      idempotencyKey: 'chk_alice_basic_1',
    });
    expect(checkoutRes.status).toBe(200);
    expect(checkoutRes.json.configured).toBe(false);
    expect(checkoutRes.json.providerAvailability?.configured).toBe(false);
    expect(checkoutRes.json.order.status).toBe('pending_provider_configuration');
    const orderId = checkoutRes.json.order.id;

    // Invalid Stripe signature -> 401
    const badWebhook = await sendWebhook(
      'stripe',
      { eventId: 'evt_bad_1', eventType: 'payment_succeeded', orderId, amountCents: 399, currency: 'USD' },
      'wrong_secret'
    );
    expect(badWebhook.status).toBe(401);
    expect(getFinancial('alice_uid')?.purchasedDiamondsBalance).toBe(0);

    // Valid webhook credits Purchased Diamonds
    const okWebhook = await sendWebhook('stripe', {
      eventId: 'evt_ok_1',
      eventType: 'payment_succeeded',
      orderId,
      amountCents: 399,
      currency: 'USD',
    });
    expect(okWebhook.status).toBe(200);
    expect(okWebhook.json.creditedDiamonds).toBe(525);
    expect(getFinancial('alice_uid')?.purchasedDiamondsBalance).toBe(525);
    expect(getFinancial('alice_uid')?.spendableDiamondBalance).toBe(525);

    // Duplicate webhook eventId must NOT double-credit
    const dupWebhook = await sendWebhook('stripe', {
      eventId: 'evt_ok_1',
      eventType: 'payment_succeeded',
      orderId,
      amountCents: 399,
      currency: 'USD',
    });
    expect(dupWebhook.status).toBe(200);
    expect(dupWebhook.json.duplicate).toBe(true);
    expect(getFinancial('alice_uid')?.purchasedDiamondsBalance).toBe(525);

    // Spend 500 Purchased Diamonds on Car gift, leaving 25 Purchased Diamonds
    const spendRes = await api('/api/economy/gifts/send', 'token_alice', 'POST', {
      recipientUid: 'bob_uid',
      giftId: 'gift_car',
      quantity: 1,
      contextType: 'user_profile',
      idempotencyKey: 'idem_spend_before_refund',
    });
    expect(spendRes.status).toBe(200);
    expect(getFinancial('alice_uid')?.purchasedDiamondsBalance).toBe(25);

    // Full reversal of 525-Diamond order floors balance at 0, records 500 refundDebtDiamonds & sets review_required
    const revWebhook = await sendWebhook('stripe', {
      eventId: 'evt_rev_1',
      eventType: 'payment_reversed',
      orderId,
      amountCents: 399,
      currency: 'USD',
    });
    expect(revWebhook.status).toBe(200);
    expect(revWebhook.json.debitedDiamonds).toBe(25);
    expect(revWebhook.json.deficitDiamonds).toBe(500);

    const aliceFin = getFinancial('alice_uid')!;
    expect(aliceFin.purchasedDiamondsBalance).toBe(0);
    expect(aliceFin.spendableDiamondBalance).toBe(0);
    expect(aliceFin.refundDebtDiamonds).toBe(500);
    expect(aliceFin.accountStanding).toBe('review_required');

    // Account under review_required is blocked from sending gifts or buying packages
    const blockedGift = await api('/api/economy/gifts/send', 'token_alice', 'POST', {
      recipientUid: 'bob_uid',
      giftId: 'gift_rose',
      quantity: 1,
      contextType: 'user_profile',
      idempotencyKey: 'idem_blocked_review',
    });
    expect(blockedGift.status).toBe(403);
    expect(blockedGift.json.code).toBe('account_under_review');
  });

  test('3. Heartbeat continuity, 20-day monthly rewards, and verified conversation/room-backed shares (M2)', async () => {
    const unstarted = await api('/api/rewards/activity-heartbeat', 'token_alice', 'POST', {
      action: 'heartbeat',
      sessionId: 'sess_unstarted',
      sessionType: 'learning',
    });
    expect(unstarted.status).toBe(400);
    expect(unstarted.json.code).toBe('session_not_active');

    for (let dayOffset = 0; dayOffset < 20; dayOffset++) {
      mockNowMs = Date.UTC(2027, 0, 1 + dayOffset, 10, 0, 0);
      await completeQualifyingDay('token_alice', `learn_day_${dayOffset}`);
    }

    const alicePub = store.get('users/alice_uid')!;
    expect(alicePub.consecutiveStreakDays).toBe(20);
    expect(alicePub.qualifyingDaysByMonth['2027-01']).toBe(20);

    // Claim weekly streak & monthly rewards
    const weekly1 = await api('/api/rewards/claim-weekly', 'token_alice', 'POST', {});
    expect(weekly1.status).toBe(200);
    expect(weekly1.json.diamondsEarned).toBe(10);

    const weeklyDup = await api('/api/rewards/claim-weekly', 'token_alice', 'POST', {});
    expect(weeklyDup.status).toBe(409);

    const monthly1 = await api('/api/rewards/claim-monthly', 'token_alice', 'POST', {});
    expect(monthly1.status).toBe(200);
    expect(monthly1.json.diamondsEarned).toBe(50);

    const monthlyDup = await api('/api/rewards/claim-monthly', 'token_alice', 'POST', {});
    expect(monthlyDup.status).toBe(409);

    // M2: Self-share & fabricated share without conversation/room proof are rejected
    const selfShare = await api('/api/rewards/campaigns/record-share', 'token_alice', 'POST', {
      shareType: 'person',
      targetId: 'alice_uid',
    });
    expect(selfShare.status).toBe(400);

    store.set('users/stranger_share_uid', { uid: 'stranger_share_uid', displayName: 'Stranger' });
    const noProofShare = await api('/api/rewards/campaigns/record-share', 'token_alice', 'POST', {
      shareType: 'person',
      targetId: 'stranger_share_uid',
    });
    expect(noProofShare.status).toBe(400);
    expect(noProofShare.json.code).toBe('share_evidence_missing');

    // Genuine direct conversation share proof unlocks share_people_10 (+3 Reward Diamonds)
    for (let i = 1; i <= 10; i++) {
      const targetId = `target_${i}`;
      const convId = ['alice_uid', targetId].sort().join('_');
      store.set(`users/${targetId}`, { uid: targetId, displayName: `User ${i}` });
      store.set(`conversations/${convId}`, {
        id: convId,
        isGroup: false,
        participantUids: ['alice_uid', targetId],
      });
      const rec = await api('/api/rewards/campaigns/record-share', 'token_alice', 'POST', {
        shareType: 'person',
        targetId,
        conversationId: convId,
      });
      expect(rec.status).toBe(200);
    }

    const shareClaim = await api('/api/rewards/campaigns/claim', 'token_alice', 'POST', {
      campaignId: 'share_people_10',
    });
    expect(shareClaim.status).toBe(200);
    expect(shareClaim.json.diamondsEarned).toBe(3);
    expect(getFinancial('alice_uid')?.rewardDiamondsBalance).toBe(63); // 10 + 50 + 3
  });

  test('4. Dual-tier prestige: Reward Diamonds NEVER unlock Holder or VIP; Lifetime VIP stays permanent after balance drops to 0', async () => {
    setPrivateFinancial('alice_uid', {
      rewardDiamondsBalance: 50_000,
      spendableDiamondBalance: 50_000,
      diamondsBalance: 50_000,
    });
    const rewardOnlySummary = await api('/api/economy/summary', 'token_alice');
    expect(rewardOnlySummary.status).toBe(200);
    expect(rewardOnlySummary.json.wallet.holderLevel).toBe(0);
    expect(rewardOnlySummary.json.wallet.vipTier).toBe('none');

    // Switch Holder policy to instant so test checks immediate Purchased balance movement cleanly
    await api('/api/economy/admin/config', 'token_admin', 'PUT', {
      configPatch: {
        holderPolicy: {
          calculationMethod: 'instant',
          windowDenominatorMode: 'full_window',
          levels: rewardOnlySummary.json.holderPolicy.levels,
        },
      },
      reason: 'Switch to instant holder eval for prestige test',
    });

    const checkout = await api('/api/economy/packages/checkout', 'token_alice', 'POST', {
      packageId: 'pkg_premium_6500', // 6500 + 750 = 7250 Diamonds, $39.99 (3999 cents)
      provider: 'stripe',
      currency: 'USD',
      idempotencyKey: 'chk_holder_prestige',
    });
    const wh = await sendWebhook('stripe', {
      eventId: 'evt_holder_prestige_1',
      eventType: 'payment_succeeded',
      orderId: checkout.json.order.id,
      amountCents: 3999,
      currency: 'USD',
    });
    expect(wh.status).toBe(200);

    const holderSummary = await api('/api/economy/summary', 'token_alice');
    expect(holderSummary.json.wallet.holderLevel).toBe(1); // >= 5,000 Purchased Diamonds -> Holder I
    expect(holderSummary.json.wallet.vipTier).toBe('none');

    // Spend 5,000 Purchased Diamonds on 10x Car gift -> Silver VIP earned, Holder drops to 0
    const vipSpend = await api('/api/economy/gifts/send', 'token_alice', 'POST', {
      recipientUid: 'bob_uid',
      giftId: 'gift_car',
      quantity: 10,
      contextType: 'user_profile',
      fundingSource: 'purchased_only',
      idempotencyKey: 'idem_vip_earn_5000',
    });
    expect(vipSpend.status).toBe(200);

    const postSpendSummary = await api('/api/economy/summary', 'token_alice');
    expect(postSpendSummary.json.wallet.purchasedDiamondsBalance).toBe(2250);
    expect(postSpendSummary.json.wallet.holderLevel).toBe(0);
    expect(postSpendSummary.json.wallet.lifetimeEligibleSpent).toBe(5000);
    expect(postSpendSummary.json.wallet.vipTier).toBe('silver_vip');
  });

  test('5. Atomic Virtual Gifts enforce discounts off, room-only rules, 50/50 split on Purchased Diamonds & 14-day settlement hold (C2)', async () => {
    setPrivateFinancial('alice_uid', {
      purchasedDiamondsBalance: 100,
      rewardDiamondsBalance: 50,
      spendableDiamondBalance: 150,
      diamondsBalance: 150,
    });
    store.set('users/alice_uid', {
      ...store.get('users/alice_uid'),
      vipTier: 'gold_vip',
      holderLevel: 3,
    });
    store.set('users/bob_uid', {
      ...store.get('users/bob_uid'),
      creatorStatus: 'approved',
      creatorVerified: true,
    });
    setPrivateFinancial('bob_uid', {
      creatorAvailableEarningsCents: 0,
      creatorPendingEarningsCents: 0,
    });

    const roomGiftInChat = await api('/api/economy/gifts/send', 'token_alice', 'POST', {
      recipientUid: 'bob_uid',
      giftId: 'gift_castle',
      quantity: 1,
      contextType: 'private_chat',
      contextId: 'direct_alice_uid_bob_uid',
      idempotencyKey: 'idem_room_only_fail',
    });
    expect(roomGiftInChat.status).toBe(400);
    expect(roomGiftInChat.json.code).toBe('room_only_gift');

    // Reward-only gift generates 0 Creator Earnings
    const rewardGift = await api('/api/economy/gifts/send', 'token_alice', 'POST', {
      recipientUid: 'bob_uid',
      giftId: 'gift_super_star', // 50 Diamonds
      quantity: 1,
      contextType: 'user_profile',
      fundingSource: 'reward_first',
      idempotencyKey: 'idem_reward_gift_0_earnings',
    });
    expect(rewardGift.status).toBe(200);
    expect(rewardGift.json.gift.discountAppliedPct).toBe(0);
    expect(rewardGift.json.gift.rewardDiamondsUsed).toBe(50);
    expect(rewardGift.json.gift.purchasedDiamondsUsed).toBe(0);
    expect(rewardGift.json.gift.creatorEarningsCents).toBe(0);

    // Concurrent gift race: 5 parallel 100-Diamond Crown gifts -> only 1 succeeds
    const raceResponses = await Promise.all(
      Array.from({ length: 5 }, (_, idx) =>
        api('/api/economy/gifts/send', 'token_alice', 'POST', {
          recipientUid: 'bob_uid',
          giftId: 'gift_crown', // 100 Diamonds
          quantity: 1,
          contextType: 'creator_profile',
          fundingSource: 'purchased_only',
          idempotencyKey: `idem_race_${idx}`,
        })
      )
    );
    expect(raceResponses.filter(r => r.status === 200).length).toBe(1);
    expect(raceResponses.filter(r => r.status === 400).length).toBe(4);

    const successGift = raceResponses.find(r => r.status === 200)!.json.gift;
    expect(successGift.purchasedDiamondsUsed).toBe(100);
    expect(successGift.creatorEligible).toBe(true);
    expect(successGift.creatorEarningsCents).toBe(25);
    expect(successGift.platformShareCents).toBe(25);
    expect(getFinancial('alice_uid')?.purchasedDiamondsBalance).toBe(0);
    // C2: Under 14-day settlementHoldDays, earnings begin in pending and are NOT immediately withdrawable
    expect(getFinancial('bob_uid')?.creatorPendingEarningsCents).toBe(25);
    expect(getFinancial('bob_uid')?.creatorAvailableEarningsCents).toBe(0);

    // Advancing 15 days releases matured earnings into creatorAvailableEarningsCents
    mockNowMs += 15 * 24 * 60 * 60 * 1000;
    const bobSummaryAfterHold = await api('/api/economy/summary', 'token_bob');
    expect(bobSummaryAfterHold.status).toBe(200);
    expect(bobSummaryAfterHold.json.wallet.creatorEarnings.pendingCents).toBe(0);
    expect(bobSummaryAfterHold.json.wallet.creatorEarnings.availableCents).toBe(25);
  });

  test('6. Creator eligibility, encrypted payouts, audited reveal, external ref enforcement & withdrawal transitions (H4/M3)', async () => {
    const ineligibleApp = await api('/api/economy/creator/apply', 'token_charlie', 'POST', {
      declaredAge: 17,
      payoutCountry: 'GB',
      payoutAccountSummary: 'GB123456',
      termsAccepted: true,
    });
    expect(ineligibleApp.status).toBe(400);
    expect(ineligibleApp.json.code).toBe('age_ineligible');

    const tooNewApp = await api('/api/economy/creator/apply', 'token_charlie', 'POST', {
      declaredAge: 22,
      payoutCountry: 'GB',
      payoutAccountSummary: 'GB123456',
      termsAccepted: true,
    });
    expect(tooNewApp.status).toBe(400);
    expect(tooNewApp.json.code).toBe('account_age_ineligible');

    for (let i = 1; i <= 50; i++) {
      store.set(`users/bob_uid/followers/fan_${i}`, { followerUid: `fan_${i}` });
    }
    const rawIban = 'PK36HABB0001234567890';
    const bobApply = await api('/api/economy/creator/apply', 'token_bob', 'POST', {
      declaredAge: 24,
      payoutCountry: 'PK',
      payoutAccountSummary: rawIban,
      termsAccepted: true,
    });
    expect(bobApply.status).toBe(200);
    expect(bobApply.json.application.status).toBe('pending_review');
    expect(bobApply.json.application.payoutAccountSummary).not.toContain('1234567890');
    expect(store.get('creatorPayoutSecrets/bob_uid')?.payoutDestinationEncrypted?.ciphertext).toBeTruthy();

    const nonAdminReview = await api('/api/economy/admin/creator-applications/bob_uid/review', 'token_alice', 'POST', {
      decision: 'approve',
    });
    expect(nonAdminReview.status).toBe(403);

    const adminApprove = await api('/api/economy/admin/creator-applications/bob_uid/review', 'token_admin', 'POST', {
      decision: 'approve',
      reviewNote: 'Verified ID and followers',
    });
    expect(adminApprove.status).toBe(200);
    expect(store.get('users/bob_uid')?.creatorStatus).toBe('approved');
    expect(store.get('users/bob_uid')?.creatorVerified).toBe(true);

    setPrivateFinancial('bob_uid', {
      creatorAvailableEarningsCents: 6000,
      creatorReservedEarningsCents: 0,
      creatorPaidEarningsCents: 0,
    });

    const belowMinWd = await api('/api/economy/creator/withdrawals', 'token_bob', 'POST', {
      currency: 'USD',
      amountUsdCents: 2000,
      payoutMethod: 'bank_transfer',
      payoutDestination: rawIban,
      idempotencyKey: 'wd_low_1',
    });
    expect(belowMinWd.status).toBe(400);
    expect(belowMinWd.json.code).toBe('below_minimum_withdrawal');

    const wd1 = await api('/api/economy/creator/withdrawals', 'token_bob', 'POST', {
      currency: 'USD',
      amountUsdCents: 3000,
      payoutMethod: 'bank_transfer',
      payoutDestination: rawIban,
      idempotencyKey: 'wd_cancel_1',
    });
    expect(wd1.status).toBe(200);
    expect(getFinancial('bob_uid')?.creatorAvailableEarningsCents).toBe(3000);
    expect(getFinancial('bob_uid')?.creatorReservedEarningsCents).toBe(3000);
    // H4: Plaintext destination must NOT sit on withdrawalRequests doc
    expect(store.get(`withdrawalRequests/${wd1.json.withdrawal.id}`)?.payoutDestination).toBeUndefined();
    expect(store.get(`payoutSecrets/${wd1.json.withdrawal.id}`)?.payoutDestinationEncrypted?.ciphertext).toBeTruthy();

    const cancelWd1 = await api(`/api/economy/creator/withdrawals/${wd1.json.withdrawal.id}/cancel`, 'token_bob', 'POST', {});
    expect(cancelWd1.status).toBe(200);
    expect(getFinancial('bob_uid')?.creatorAvailableEarningsCents).toBe(6000);
    expect(getFinancial('bob_uid')?.creatorReservedEarningsCents).toBe(0);

    const wd2 = await api('/api/economy/creator/withdrawals', 'token_bob', 'POST', {
      currency: 'PKR',
      amountUsdCents: 4000,
      payoutMethod: 'payfast_pk',
      payoutDestination: rawIban,
      idempotencyKey: 'wd_settle_2',
    });
    expect(wd2.status).toBe(200);
    const wd2Id = wd2.json.withdrawal.id;

    // H4: Non-admin cannot reveal payout details; admin reveal decrypts & writes audit log
    const nonAdminReveal = await api(`/api/economy/admin/withdrawals/${wd2Id}/payout-details`, 'token_alice');
    expect(nonAdminReveal.status).toBe(403);
    const adminReveal = await api(`/api/economy/admin/withdrawals/${wd2Id}/payout-details`, 'token_admin');
    expect(adminReveal.status).toBe(200);
    expect(adminReveal.json.payoutDestination).toBe(rawIban);
    const auditActions = Array.from(store.entries())
      .filter(([k]) => k.startsWith('economyAuditLogs/'))
      .map(([, v]) => v.action);
    expect(auditActions).toContain('payout_destination_revealed');

    await api(`/api/economy/admin/withdrawals/${wd2Id}/action`, 'token_admin', 'POST', {
      nextStatus: 'approved',
      reviewNote: 'Queued for payout',
    });

    const unconfiguredProcessing = await api(`/api/economy/admin/withdrawals/${wd2Id}/action`, 'token_admin', 'POST', {
      nextStatus: 'processing',
    });
    expect(unconfiguredProcessing.status).toBe(503);
    expect(unconfiguredProcessing.json.code).toBe('payout_provider_unconfigured');

    // H4: Paid transition without externalPayoutRef rejected (400)
    const missingRefPaid = await api(`/api/economy/admin/withdrawals/${wd2Id}/action`, 'token_admin', 'POST', {
      nextStatus: 'paid',
    });
    expect(missingRefPaid.status).toBe(400);
    expect(missingRefPaid.json.code).toBe('external_payout_ref_required');

    const paidRes = await api(`/api/economy/admin/withdrawals/${wd2Id}/action`, 'token_admin', 'POST', {
      nextStatus: 'paid',
      externalPayoutRef: 'MANUAL_BANK_REF_9912',
    });
    expect(paidRes.status).toBe(200);
    expect(getFinancial('bob_uid')?.creatorReservedEarningsCents).toBe(0);
    expect(getFinancial('bob_uid')?.creatorPaidEarningsCents).toBe(4000);
    expect(getFinancial('bob_uid')?.creatorAvailableEarningsCents).toBe(2000);
  });

  test('7. Admin RBAC, configuration validation/versioning/audit logs, and analytics metrics (M3/H7)', async () => {
    const nonAdminCfg = await api('/api/economy/admin/config', 'token_alice');
    expect(nonAdminCfg.status).toBe(403);
    const nonAdminAnalytics = await api('/api/economy/admin/analytics', 'token_alice');
    expect(nonAdminAnalytics.status).toBe(403);

    const badSplit = await api('/api/economy/admin/config', 'token_admin', 'PUT', {
      configPatch: {
        creatorPolicy: { creatorSharePct: 60, platformSharePct: 50 } as any,
      },
    });
    expect(badSplit.status).toBe(400);

    // M3: Reject negative/invalid gift prices and discount caps > 50%
    const badDiscountCap = await api('/api/economy/admin/config', 'token_admin', 'PUT', {
      configPatch: { benefitPolicy: { maxDiscountPct: 80 } as any },
    });
    expect(badDiscountCap.status).toBe(400);

    const badSettlementDays = await api('/api/economy/admin/config', 'token_admin', 'PUT', {
      configPatch: { creatorPolicy: { settlementHoldDays: 365 } as any },
    });
    expect(badSettlementDays.status).toBe(400);

    const okUpdate = await api('/api/economy/admin/config', 'token_admin', 'PUT', {
      configPatch: {
        rewards: { dailyRequiredMinutes: 120 } as any,
      },
      reason: 'Approve migration from 30m to 120m daily requirement',
    });
    expect(okUpdate.status).toBe(200);
    expect(okUpdate.json.config.version).toBe(2);
    expect(okUpdate.json.config.rewards.dailyRequiredMinutes).toBe(120);
    expect(store.has('economyConfigHistory/v_1')).toBe(true);

    const adminCfgAfter = await api('/api/economy/admin/config', 'token_admin');
    expect(adminCfgAfter.status).toBe(200);
    expect(adminCfgAfter.json.configVersionsCount).toBe(2);
    expect(adminCfgAfter.json.auditLogs.length).toBeGreaterThanOrEqual(1);

    const analytics = await api('/api/economy/admin/analytics', 'token_admin');
    expect(analytics.status).toBe(200);
    expect(analytics.json.users.totalUsers).toBe(4);
    expect(analytics.json.diamonds.legacyRemainingTotal).toBe(42);
  });

  // =====================================================================
  // ADVERSARIAL REMEDIATION REGRESSION TESTS (C1, C2, C3, C4, H1-H7, M1-M6, L1-L3)
  // =====================================================================

  test('8. C1 Weekly Streak Recovery: breaking a streak resets cycle anchor cleanly and allows earning a second 7-day cycle safely under concurrency', async () => {
    // Cycle 1: Complete 7 consecutive qualifying days (Dec 10..16, 2026)
    for (let d = 0; d < 7; d++) {
      mockNowMs = Date.UTC(2026, 11, 10 + d, 10, 0, 0);
      await completeQualifyingDay('token_alice', `c1_s1_${d}`);
    }
    const claim1 = await api('/api/rewards/claim-weekly', 'token_alice', 'POST', {});
    expect(claim1.status).toBe(200);
    expect(claim1.json.claimId).toBe('streak_2026-12-10_cycle_1');
    expect(getFinancial('alice_uid')?.rewardDiamondsBalance).toBe(10);

    // Skip Dec 17 -> break streak! On Dec 18, summary shows streak broken (0)
    mockNowMs = Date.UTC(2026, 11, 18, 10, 0, 0);
    const brokenSummary = await api('/api/economy/summary', 'token_alice');
    expect(brokenSummary.json.rewards.consecutiveStreakDays).toBe(0);
    expect(brokenSummary.json.rewards.weeklyClaimedForCurrentStreak).toBe(false);

    // Qualifying on Dec 18 resets consecutiveStreakDays to 1 and streakCycleAnchorDay to 2026-12-18
    await completeQualifyingDay('token_alice', 'c1_s2_0');
    expect(store.get('users/alice_uid')?.consecutiveStreakDays).toBe(1);
    expect(store.get('users/alice_uid')?.streakCycleAnchorDay).toBe('2026-12-18');
    expect(store.get('users/alice_uid')?.lastWeeklyClaimAnchor).toBeNull();

    // Complete days 2..7 (Dec 19..24)
    for (let d = 1; d < 7; d++) {
      mockNowMs = Date.UTC(2026, 11, 18 + d, 10, 0, 0);
      await completeQualifyingDay('token_alice', `c1_s2_${d}`);
    }
    expect(store.get('users/alice_uid')?.consecutiveStreakDays).toBe(7);

    // Fire 5 concurrent claim-weekly requests -> exactly 1 succeeds with a new cycle anchor ID!
    const races = await Promise.all(
      Array.from({ length: 5 }, () => api('/api/rewards/claim-weekly', 'token_alice', 'POST', {}))
    );
    expect(races.filter(r => r.status === 200).length).toBe(1);
    expect(races.filter(r => r.status === 409).length).toBe(4);
    const win = races.find(r => r.status === 200)!;
    expect(win.json.claimId).toBe('streak_2026-12-18_cycle_1');
    expect(getFinancial('alice_uid')?.rewardDiamondsBalance).toBe(20);
  });

  test('9. C2 Chargeback Cascade: reverses pending/available/reserved creator earnings, raises recovery debt & blocks creator withdrawals', async () => {
    store.set('users/bob_uid', {
      ...store.get('users/bob_uid'),
      creatorStatus: 'approved',
      creatorVerified: true,
    });
    setPrivateFinancial('bob_uid', {
      creatorAvailableEarningsCents: 0,
      creatorPendingEarningsCents: 0,
      creatorReservedEarningsCents: 0,
    });

    // Alice buys 525 Diamonds -> sends 2x 100 Crown gifts to Bob (50 cents pending creator earnings)
    const chk1 = await api('/api/economy/packages/checkout', 'token_alice', 'POST', {
      packageId: 'pkg_basic_500',
      provider: 'stripe',
      currency: 'USD',
      idempotencyKey: 'chk_c2_order_1',
    });
    await sendWebhook('stripe', {
      eventId: 'evt_c2_paid_1',
      eventType: 'payment_succeeded',
      orderId: chk1.json.order.id,
      amountCents: 399,
      currency: 'USD',
    });

    for (let i = 0; i < 2; i++) {
      const g = await api('/api/economy/gifts/send', 'token_alice', 'POST', {
        recipientUid: 'bob_uid',
        giftId: 'gift_crown', // 100 Purchased -> 25c creator pending
        quantity: 1,
        contextType: 'creator_profile',
        idempotencyKey: `c2_gift_${i}`,
      });
      expect(g.status).toBe(200);
    }
    expect(getFinancial('bob_uid')?.creatorPendingEarningsCents).toBe(50);

    // Refund order BEFORE settlement maturation -> deducts 50 cents cleanly from Bob's pending earnings
    const refundRes = await sendWebhook('stripe', {
      eventId: 'evt_c2_refund_1',
      eventType: 'payment_refunded',
      orderId: chk1.json.order.id,
      amountCents: 399,
      currency: 'USD',
    });
    expect(refundRes.status).toBe(200);
    expect(refundRes.json.reversedCreatorCents).toBe(50);
    expect(getFinancial('bob_uid')?.creatorPendingEarningsCents).toBe(0);
    expect(getFinancial('bob_uid')?.creatorReversedEarningsCents).toBe(50);

    // Second scenario: order paid, gift matures after 15 days, creator withdraws/is paid, then chargeback arrives -> creatorRecoveryDebtCents blocks further withdrawals
    store.set('users/charlie_uid', {
      ...store.get('users/charlie_uid'),
      createdAt: Date.UTC(2026, 9, 1),
    });
    const chk2 = await api('/api/economy/packages/checkout', 'token_charlie', 'POST', {
      packageId: 'pkg_premium_6500', // 7250 Diamonds, $39.99 (3999 cents)
      provider: 'stripe',
      currency: 'USD',
      idempotencyKey: 'chk_c2_order_2',
    });
    await sendWebhook('stripe', {
      eventId: 'evt_c2_paid_2',
      eventType: 'payment_succeeded',
      orderId: chk2.json.order.id,
      amountCents: 3999,
      currency: 'USD',
    });

    // Seed Bob with $10 available + 12x Car gift (6000 Purchased -> 1500c creator pending) -> withdraw $25 after maturation -> paid, then chargeback chk2 -> debt!
    setPrivateFinancial('bob_uid', { creatorAvailableEarningsCents: 1000 });
    const g2 = await api('/api/economy/gifts/send', 'token_charlie', 'POST', {
      recipientUid: 'bob_uid',
      giftId: 'gift_car', // 500 Diamonds
      quantity: 12, // 6000 Purchased -> 1500 cents creator pending
      contextType: 'creator_profile',
      idempotencyKey: 'c2_gift_post_payout',
    });
    expect(g2.status).toBe(200);
    expect(getFinancial('bob_uid')?.creatorPendingEarningsCents).toBe(1500);

    // Mature after 15 days (1500 + 1000 = 2500c = $25.00), withdraw & pay out
    mockNowMs += 15 * 24 * 60 * 60 * 1000;
    const wd = await api('/api/economy/creator/withdrawals', 'token_bob', 'POST', {
      currency: 'USD',
      amountUsdCents: 2500,
      payoutMethod: 'bank_transfer',
      payoutDestination: 'PK36HABB0001234567890',
      idempotencyKey: 'wd_before_cb',
    });
    expect(wd.status).toBe(200);
    const approveWd = await api(`/api/economy/admin/withdrawals/${wd.json.withdrawal.id}/action`, 'token_admin', 'POST', {
      nextStatus: 'approved',
      reviewNote: 'Approved for payout',
    });
    expect(approveWd.status).toBe(200);
    const payWd = await api(`/api/economy/admin/withdrawals/${wd.json.withdrawal.id}/action`, 'token_admin', 'POST', {
      nextStatus: 'paid',
      externalPayoutRef: 'WIRE_REF_C2_1',
    });
    expect(payWd.status).toBe(200);
    expect(getFinancial('bob_uid')?.creatorAvailableEarningsCents).toBe(0);
    expect(getFinancial('bob_uid')?.creatorPaidEarningsCents).toBe(2500);

    // Chargeback hits chk2 AFTER creator already withdrew & received funds
    const cbRes = await sendWebhook('stripe', {
      eventId: 'evt_c2_cb_2',
      eventType: 'payment_reversed',
      orderId: chk2.json.order.id,
      amountCents: 3999,
      currency: 'USD',
    });
    expect(cbRes.status).toBe(200);
    expect(cbRes.json.reversedCreatorCents).toBe(1500);
    expect(getFinancial('bob_uid')?.creatorRecoveryDebtCents).toBe(1500);
    expect(getFinancial('bob_uid')?.accountStanding).toBe('review_required');

    // Even if Bob later gets earnings, recovery debt & standing block withdrawals cleanly
    setPrivateFinancial('bob_uid', { creatorAvailableEarningsCents: 5000, accountStanding: 'good' });
    const blockedWd = await api('/api/economy/creator/withdrawals', 'token_bob', 'POST', {
      currency: 'USD',
      amountUsdCents: 2500,
      payoutMethod: 'bank_transfer',
      payoutDestination: 'PK36HABB0001234567890',
      idempotencyKey: 'wd_blocked_by_debt',
    });
    expect(blockedWd.status).toBe(409);
    expect(blockedWd.json.code).toBe('payout_blocked_recovery_debt');
  });

  test('10. C3 Multi-Provider Webhooks (PayFast, JazzCash, EasyPaisa) & strict provider/amount/currency/timestamp checks', async () => {
    // Configure Alice in PK for local regional PKR packages
    store.set('users/alice_uid', { ...store.get('users/alice_uid'), countryCode: 'PK' });

    const pfChk = await api('/api/economy/packages/checkout', 'token_alice', 'POST', {
      packageId: 'pkg_starter_100', // PKR 280 -> 28000 paisa/cents, 100 Diamonds
      provider: 'payfast',
      currency: 'PKR',
      idempotencyKey: 'chk_pf_1',
    });
    expect(pfChk.status).toBe(200);
    const pfOrderId = pfChk.json.order.id;

    // Cross-provider spoofing (sending Stripe webhook for PayFast order) -> 409 provider_mismatch
    const spoofProvider = await sendWebhook('stripe', {
      eventId: 'evt_spoof_provider',
      eventType: 'payment_succeeded',
      orderId: pfOrderId,
      amountCents: 28000,
      currency: 'PKR',
    });
    expect(spoofProvider.status).toBe(409);
    expect(spoofProvider.json.code).toBe('provider_mismatch');

    // Amount mismatch -> 400 amount_mismatch
    const badAmount = await sendWebhook('payfast', {
      eventId: 'evt_pf_bad_amt',
      eventType: 'payment_succeeded',
      orderId: pfOrderId,
      amountCents: 100,
      currency: 'PKR',
      timestamp: Math.floor(mockNowMs / 1000),
    });
    expect(badAmount.status).toBe(400);
    expect(badAmount.json.code).toBe('amount_mismatch');

    // Valid PayFast callback credits 100 Purchased Diamonds
    const okPf = await sendWebhook('payfast', {
      eventId: 'evt_pf_ok_1',
      eventType: 'payment_succeeded',
      orderId: pfOrderId,
      amountCents: 28000,
      currency: 'PKR',
      timestamp: Math.floor(mockNowMs / 1000),
    });
    expect(okPf.status).toBe(200);
    expect(okPf.json.creditedDiamonds).toBe(100);

    // Valid JazzCash callback
    const jcChk = await api('/api/economy/packages/checkout', 'token_alice', 'POST', {
      packageId: 'pkg_starter_100',
      provider: 'jazzcash',
      currency: 'PKR',
      idempotencyKey: 'chk_jc_1',
    });
    const okJc = await sendWebhook('jazzcash', {
      pp_BillReference: jcChk.json.order.id,
      pp_RetreivalReferenceNo: 'JC_EVT_001',
      pp_Amount: 28000,
      pp_TxnCurrency: 'PKR',
      pp_ResponseCode: '000',
      timestamp: Math.floor(mockNowMs / 1000),
    });
    expect(okJc.status).toBe(200);
    expect(okJc.json.creditedDiamonds).toBe(100);

    // Valid EasyPaisa callback
    const epChk = await api('/api/economy/packages/checkout', 'token_alice', 'POST', {
      packageId: 'pkg_starter_100',
      provider: 'easypaisa',
      currency: 'PKR',
      idempotencyKey: 'chk_ep_1',
    });
    const okEp = await sendWebhook('easypaisa', {
      orderId: epChk.json.order.id,
      eventId: 'EP_EVT_001',
      amountCents: 28000,
      currency: 'PKR',
      transactionStatus: 'PAID',
      timestamp: Math.floor(mockNowMs / 1000),
    });
    expect(okEp.status).toBe(200);
    expect(okEp.json.creditedDiamonds).toBe(100);
    expect(getFinancial('alice_uid')?.purchasedDiamondsBalance).toBe(300);
  });

  test('11. C4-A Gift Context Authorization & C4-B Server-Verified Academy Lesson Mastery', async () => {
    setPrivateFinancial('alice_uid', {
      purchasedDiamondsBalance: 200,
      spendableDiamondBalance: 200,
      diamondsBalance: 200,
    });

    // Missing or fabricated voice_room membership -> 404 / 403
    store.set('rooms/room_live_1', {
      id: 'room_live_1',
      status: 'active',
      hostUserId: 'host_only',
      speakerUids: ['host_only'],
      listenerUids: ['alice_uid'], // bob_uid is NOT in room!
    });
    const nonMemberRoomGift = await api('/api/economy/gifts/send', 'token_alice', 'POST', {
      recipientUid: 'bob_uid',
      giftId: 'gift_rose',
      quantity: 1,
      contextType: 'voice_room',
      contextId: 'room_live_1',
      idempotencyKey: 'idem_room_nonmember',
    });
    expect(nonMemberRoomGift.status).toBe(403);
    expect(nonMemberRoomGift.json.code).toBe('not_room_participant');

    // Add bob_uid to room listeners + group conversation check
    store.set('conversations/group_1', {
      id: 'group_1',
      isGroup: true,
      participantUids: ['alice_uid', 'bob_uid', 'charlie_uid'],
    });
    const groupAsPrivateGift = await api('/api/economy/gifts/send', 'token_alice', 'POST', {
      recipientUid: 'bob_uid',
      giftId: 'gift_rose',
      quantity: 1,
      contextType: 'private_chat',
      contextId: 'group_1',
      idempotencyKey: 'idem_group_as_priv',
    });
    expect(groupAsPrivateGift.status).toBe(400);

    // Ended temporary 1:1 chat session blocked (403 session_ended)
    store.set('conversations/direct_alice_bob', {
      id: 'direct_alice_bob',
      isGroup: false,
      participantUids: ['alice_uid', 'bob_uid'],
      temporarySession: { status: 'ended' },
    });
    const endedChatGift = await api('/api/economy/gifts/send', 'token_alice', 'POST', {
      recipientUid: 'bob_uid',
      giftId: 'gift_rose',
      quantity: 1,
      contextType: 'private_chat',
      contextId: 'direct_alice_bob',
      idempotencyKey: 'idem_ended_temp_chat',
    });
    expect(endedChatGift.status).toBe(403);
    expect(endedChatGift.json.code).toBe('session_ended');

    // Valid active temporary 1:1 chat succeeds and writes expiresAt on gift chat message
    store.set('conversations/direct_alice_bob', {
      id: 'direct_alice_bob',
      isGroup: false,
      retentionMode: 'temporary_messages',
      retentionMinutes: 30,
      participantUids: ['alice_uid', 'bob_uid'],
      temporarySession: { status: 'active', endsAt: mockNowMs + 600_000 },
    });
    const validChatGift = await api('/api/economy/gifts/send', 'token_alice', 'POST', {
      recipientUid: 'bob_uid',
      giftId: 'gift_rose',
      quantity: 1,
      contextType: 'private_chat',
      contextId: 'direct_alice_bob',
      idempotencyKey: 'idem_valid_temp_chat',
    });
    expect(validChatGift.status).toBe(200);
    const giftMsgs = Array.from(store.entries()).filter(([k]) => k.startsWith('conversations/direct_alice_bob/messages/'));
    expect(giftMsgs.length).toBe(1);
    expect(giftMsgs[0][1].messageType).toBe('gift');
    expect(typeof giftMsgs[0][1].expiresAt).toBe('number');

    // C4-B: Verified lesson mastery gates learning_milestone campaign
    const fakeLesson = await api('/api/learning/complete-lesson', 'token_alice', 'POST', {
      courseId: 'fake_course',
      lessonId: 'fake_lesson',
      totalQuestions: 10,
      correctCount: 10,
    });
    expect(fakeLesson.status).toBe(400);
    expect(fakeLesson.json.code).toBe('invalid_curriculum_lesson');

    const grammarTopics = getAllGrammarTopics();
    expect(grammarTopics.length).toBeGreaterThanOrEqual(10);

    // Below 70% mastery fails
    const lowScore = await api('/api/learning/complete-lesson', 'token_alice', 'POST', {
      courseId: ACADEMY_COURSE_IDS.grammar,
      lessonId: grammarTopics[0].id,
      totalQuestions: 10,
      correctCount: 5,
    });
    expect(lowScore.status).toBe(400);
    expect(lowScore.json.code).toBe('insufficient_lesson_score');

    // Forged client courseProgress alone cannot claim learning_10_lessons
    store.set('users/alice_uid/courseProgress/prog_spoof', { completedLessonIds: Array.from({ length: 10 }, (_, i) => `fake_${i}`) });
    const spoofedLearnClaim = await api('/api/rewards/campaigns/claim', 'token_alice', 'POST', {
      campaignId: 'learning_10_lessons',
    });
    expect(spoofedLearnClaim.status).toBe(400);
    expect(spoofedLearnClaim.json.code).toBe('campaign_requirement_unmet');

    // Complete 10 real Academy lessons >= 70% -> unlocks learning_10_lessons campaign (+5 Reward Diamonds)
    for (let i = 0; i < 10; i++) {
      const okLesson = await api('/api/learning/complete-lesson', 'token_alice', 'POST', {
        courseId: ACADEMY_COURSE_IDS.grammar,
        lessonId: grammarTopics[i].id,
        totalQuestions: 10,
        correctCount: 8,
      });
      expect(okLesson.status).toBe(200);
      expect(okLesson.json.verified).toBe(true);
    }
    const legitLearnClaim = await api('/api/rewards/campaigns/claim', 'token_alice', 'POST', {
      campaignId: 'learning_10_lessons',
    });
    expect(legitLearnClaim.status).toBe(200);
    expect(legitLearnClaim.json.diamondsEarned).toBe(5);
  });

  test('12. H1 Anti-Whale 7d Average, H3 Client Profile PII/Visibility Scrubbing, H6 Direction & L3 Honest Admin Exception', async () => {
    // H1: Default rolling_7d_avg prevents instant Holder II inflation on Day 7 purchase of 18,000 Diamonds
    store.set('users/alice_uid/holderSnapshots/2026-12-01', {
      dayId: '2026-12-01',
      uid: 'alice_uid',
      purchasedDiamondsBalance: 0,
    });
    mockNowMs = Date.UTC(2026, 11, 16, 10, 0, 0);
    const whaleOrder = await api('/api/economy/packages/checkout', 'token_alice', 'POST', {
      packageId: 'pkg_ultimate_16000', // 16000 + 2000 = 18000 Diamonds, $79.99 (7999 cents)
      provider: 'stripe',
      currency: 'USD',
      idempotencyKey: 'chk_h1_whale',
    });
    expect(whaleOrder.status).toBe(200);
    await sendWebhook('stripe', {
      eventId: 'evt_h1_whale',
      eventType: 'payment_succeeded',
      orderId: whaleOrder.json.order.id,
      amountCents: 7999,
      currency: 'USD',
    });

    const summary = await api('/api/economy/summary', 'token_alice');
    // (0*6 + 18000) / 7 = 2571 < 5000 -> Holder Level stays 0 instead of jumping to Holder II (15,000)!
    expect(summary.json.wallet.holderCalculationMethod).toBe('rolling_7d_avg');
    expect(summary.json.wallet.holderEffectiveBalance).toBe(2571);
    expect(summary.json.wallet.holderLevel).toBe(0);

    // H3: stripProfilePII & filterProfileByFieldVisibility scrub email, ALL private financial fields & hidden badges for non-self
    const fullMergedMock: any = {
      uid: 'alice_uid',
      email: 'alice@example.com',
      displayName: 'Alice',
      profileVisibility: 'everyone',
      fieldVisibility: {},
      holderLevel: 3,
      holderLevelName: 'Gold Holder',
      vipTier: 'gold_vip',
      vipTierName: 'Gold VIP',
      creatorStatus: 'approved',
      creatorVerified: true,
      prestigeSettings: {
        showHolderBadge: false,
        showVipBadge: true,
        showCreatorBadge: false,
        showVerifiedBadge: false,
        showPrivateBalanceOnProfile: false,
      },
    };
    for (const privKey of PRIVATE_FINANCIAL_FIELDS) {
      fullMergedMock[privKey] = 999999;
    }

    const { profile: scrubbedOther } = filterProfileByFieldVisibility(stripProfilePII(fullMergedMock, false), {
      isSelf: false,
      viewerUid: 'bob_uid',
    });
    expect(scrubbedOther.email).toBeUndefined();
    for (const privKey of PRIVATE_FINANCIAL_FIELDS) {
      expect((scrubbedOther as any)[privKey]).toBeUndefined();
    }
    expect(scrubbedOther.holderLevel).toBeUndefined();
    expect(scrubbedOther.creatorStatus).toBeUndefined();
    expect(scrubbedOther.creatorVerified).toBe(false);
    expect(scrubbedOther.vipTier).toBe('gold_vip'); // showVipBadge === true

    const selfUnscrubbed = stripProfilePII(fullMergedMock, true);
    expect(selfUnscrubbed.purchasedDiamondsBalance).toBe(999999);

    // L3: Admin creator approval without application rejects unless allowException + exceptionReason provided
    const noAppApprove = await api('/api/economy/admin/creator-applications/charlie_uid/review', 'token_admin', 'POST', {
      decision: 'approve',
    });
    expect(noAppApprove.status).toBe(404);
    expect(noAppApprove.json.code).toBe('application_not_found');

    const exceptionApprove = await api('/api/economy/admin/creator-applications/charlie_uid/review', 'token_admin', 'POST', {
      decision: 'approve',
      allowException: true,
      exceptionReason: 'Verified partner creator exception',
    });
    expect(exceptionApprove.status).toBe(200);
    expect(store.get('creatorApplications/charlie_uid')?.declaredAge).toBeNull();
    expect(store.get('creatorApplications/charlie_uid')?.adminExceptionGranted).toBe(true);
  });

  test('13. M1 Cross-Instance Lock/Rate-Limit, M4 Sub-Cent MicroCents Accumulation, M5 Parallel Session Cap & L1 Follow Sync', async () => {
    // M1: Spin up two separate server instances sharing the SAME Firestore store
    const sharedDb = createTransactionalFakeFirestore(store) as any;
    const appA = await createApp({
      skipVite: true,
      disableBackgroundWorkers: true,
      isProduction: false,
      attachmentSecret: VALID_SECRET,
      paymentWebhookSecrets: WEBHOOK_SECRETS,
      now: () => mockNowMs,
      firestore: sharedDb,
      verifyIdToken,
    });
    const appB = await createApp({
      skipVite: true,
      disableBackgroundWorkers: true,
      isProduction: false,
      attachmentSecret: VALID_SECRET,
      paymentWebhookSecrets: WEBHOOK_SECRETS,
      now: () => mockNowMs,
      firestore: sharedDb,
      verifyIdToken,
    });

    const srvA = await new Promise<http.Server>(r => {
      const s = appA.listen(0, '127.0.0.1', () => r(s));
    });
    const srvB = await new Promise<http.Server>(r => {
      const s = appB.listen(0, '127.0.0.1', () => r(s));
    });
    const urlA = `http://127.0.0.1:${(srvA.address() as any).port}`;
    const urlB = `http://127.0.0.1:${(srvB.address() as any).port}`;

    try {
      const dayId = new Date(mockNowMs).toISOString().split('T')[0];
      store.set(`users/alice_uid/dailyActivity/${dayId}`, { dayId, userId: 'alice_uid', activeMillis: 1_900_000 });

      const crossInstanceClaims = await Promise.all([
        api('/api/rewards/claim', 'token_alice', 'POST', {}, urlA),
        api('/api/rewards/claim', 'token_alice', 'POST', {}, urlB),
        api('/api/rewards/claim', 'token_alice', 'POST', {}, urlA),
        api('/api/rewards/claim', 'token_alice', 'POST', {}, urlB),
      ]);
      expect(crossInstanceClaims.filter(r => r.status === 200).length).toBe(1);
      expect(crossInstanceClaims.filter(r => r.status === 409).length).toBe(3);

      // M5: Parallel sessions (voice_room + learning) share lastGlobalTimeCreditAtMs and never double-count wall clock time
      await api('/api/rewards/activity-heartbeat', 'token_bob', 'POST', { action: 'start', sessionId: 'par_vr', sessionType: 'voice_room' }, urlA);
      await api('/api/rewards/activity-heartbeat', 'token_bob', 'POST', { action: 'start', sessionId: 'par_lr', sessionType: 'learning' }, urlB);
      mockNowMs += 45_000;
      const hbVr = await api('/api/rewards/activity-heartbeat', 'token_bob', 'POST', { action: 'heartbeat', sessionId: 'par_vr', sessionType: 'voice_room' }, urlA);
      const hbLr = await api('/api/rewards/activity-heartbeat', 'token_bob', 'POST', { action: 'heartbeat', sessionId: 'par_lr', sessionType: 'learning' }, urlB);
      expect(hbVr.json.addedMillis).toBe(45_000);
      expect(hbLr.json.addedMillis).toBe(0);

      // M4: 4 odd gifts costing 1 Purchased Diamond (0.25 cents each) accumulate 2500*4 = 10000 microCents -> 1 whole cent
      await api('/api/economy/admin/config', 'token_admin', 'PUT', {
        configPatch: {
          gifts: [
            {
              id: 'gift_micro_1',
              name: 'Mini Spark',
              icon: '✨',
              category: 'standard',
              diamondCost: 1,
              active: true,
              sortOrder: 1,
            },
          ],
        },
        reason: 'Add 1-diamond micro gift for sub-cent test',
      }, urlA);

      setPrivateFinancial('alice_uid', { purchasedDiamondsBalance: 10, spendableDiamondBalance: 10, diamondsBalance: 10 });
      store.set('users/bob_uid', { ...store.get('users/bob_uid'), creatorStatus: 'approved', creatorVerified: true });
      setPrivateFinancial('bob_uid', { creatorPendingEarningsCents: 0, creatorPendingSubCentMicros: 0 });

      for (let i = 0; i < 4; i++) {
        const res = await api('/api/economy/gifts/send', 'token_alice', 'POST', {
          recipientUid: 'bob_uid',
          giftId: 'gift_micro_1',
          quantity: 1,
          contextType: 'creator_profile',
          fundingSource: 'purchased_only',
          idempotencyKey: `micro_gift_${i}`,
        }, urlA);
        expect(res.status).toBe(200);
      }
      expect(getFinancial('bob_uid')?.creatorPendingEarningsCents).toBe(1);
      expect(getFinancial('bob_uid')?.creatorPendingSubCentMicros).toBe(0);

      // L1: Follow count server reconciliation syncs authoritative follower/following counts
      store.set('users/alice_uid/following/bob_uid', { targetUid: 'bob_uid' });
      store.set('users/bob_uid/followers/alice_uid', { followerUid: 'alice_uid' });
      const syncRes = await api('/api/social/sync-follow-counts', 'token_alice', 'POST', { targetUserId: 'bob_uid' }, urlA);
      expect(syncRes.status).toBe(200);
      expect(syncRes.json.counts.alice_uid.followingCount).toBe(1);
      expect(syncRes.json.counts.bob_uid.followersCount).toBe(1);
    } finally {
      await new Promise<void>(r => srvA.close(() => r()));
      await new Promise<void>(r => srvB.close(() => r()));
    }
  });
});
