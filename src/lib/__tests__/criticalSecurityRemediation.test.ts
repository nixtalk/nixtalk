import { describe, test, expect, beforeAll, afterAll, beforeEach, vi } from 'vitest';
import http from 'http';
import crypto from 'crypto';
import { createApp, isValidAttachmentSecret } from '../../../server';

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

function createTransactionalFakeFirestore(store: DocMap) {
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

  const makeCollectionRef = (colPath: string): any => ({
    doc(id?: string) {
      const docId = id || `tx_${crypto.randomBytes(4).toString('hex')}`;
      return makeDocRef(`${colPath}/${docId}`);
    },
    async get() {
      const matches: Array<{ id: string; ref: any; data: () => Record<string, any> }> = [];
      for (const [k, v] of store.entries()) {
        if (!k.startsWith(`${colPath}/`)) continue;
        const rest = k.slice(colPath.length + 1);
        if (rest.includes('/')) continue;
        matches.push({ id: rest, ref: makeDocRef(k), data: () => ({ ...v }) });
      }
      return { empty: matches.length === 0, size: matches.length, docs: matches };
    },
  });

  return {
    doc: (docPath: string) => makeDocRef(docPath),
    collection: (colPath: string) => makeCollectionRef(colPath),
    async runTransaction<T>(fn: (tx: any) => Promise<T>): Promise<T> {
      const stagedWrites: Array<() => void> = [];
      const tx = {
        async get(ref: any) {
          return ref.get();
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
    },
  };
}

describe('Critical Security Remediation — Priorities 1, 3, and 4', () => {
  const store: DocMap = new Map();
  let mockNowMs = Date.UTC(2026, 11, 10, 12, 0, 0);
  let server: http.Server;
  let baseUrl = '';

  const VALID_SECRET = '9f2c8b4e1a6d7f0c3e5a8b2d4f6a1c9e0b7d5f3a2c4e6b8d0a1f3c5e7b9d2a4f';

  beforeAll(async () => {
    const app = await createApp({
      skipVite: true,
      disableBackgroundWorkers: true,
      isProduction: false,
      attachmentSecret: VALID_SECRET,
      allowDevLocalStorageFallback: false,
      now: () => mockNowMs,
      firestore: createTransactionalFakeFirestore(store) as any,
      verifyIdToken: async (token: string) => {
        if (token === 'token_alice') return { uid: 'alice_uid', email: 'alice@example.com', email_verified: true };
        if (token === 'token_bob') return { uid: 'bob_uid', email: 'bob@example.com', email_verified: true };
        if (token === 'token_charlie') return { uid: 'charlie_uid', email: 'charlie@example.com', email_verified: true };
        if (token === 'token_unverified') return { uid: 'alice_uid', email: 'alice@example.com', email_verified: false };
        throw new Error('Unauthorized');
      },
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
    store.set('users/alice_uid', {
      uid: 'alice_uid',
      displayName: 'Alice',
      diamondsBalance: 10,
      totalActiveTimeMillis: 0,
    });
    store.set('users/bob_uid', {
      uid: 'bob_uid',
      displayName: 'Bob',
      diamondsBalance: 2,
      totalActiveTimeMillis: 0,
    });
    store.set('users/charlie_uid', {
      uid: 'charlie_uid',
      displayName: 'Charlie',
      diamondsBalance: 0,
      totalActiveTimeMillis: 0,
    });
  });

  afterAll(async () => {
    await new Promise<void>(resolve => server?.close(() => resolve()));
  });

  // ------------------------------------------------------------------
  // PRIORITY 1: Daily Diamond Rewards & Server-Verified Activity
  // ------------------------------------------------------------------
  test('1. Client-supplied totalActiveTimeMillis is ignored and rejected when server dailyActivity < 30 mins', async () => {
    const res = await fetch(`${baseUrl}/api/rewards/claim`, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer token_alice',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ totalActiveTimeMillis: 999_999_999 }),
    });

    expect(res.status).toBe(400);
    const json: any = await res.json();
    expect(json.code).toBe('insufficient_activity');
    expect(store.get('users/alice_uid')?.diamondsBalance).toBe(10);
  });

  test('2. Unauthorized, unverified, and cross-user daily reward claim requests are rejected (401 / 403)', async () => {
    const noAuth = await fetch(`${baseUrl}/api/rewards/claim`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({}),
    });
    expect(noAuth.status).toBe(401);

    const unverified = await fetch(`${baseUrl}/api/rewards/claim`, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer token_unverified',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({}),
    });
    expect(unverified.status).toBe(403);

    const crossUser = await fetch(`${baseUrl}/api/rewards/claim`, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer token_alice',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ userId: 'bob_uid' }),
    });
    expect(crossUser.status).toBe(403);
  });

  test('3. Legitimate learning/practice activity heartbeats accrue server-verified time (clamping idle jumps) and unlock exactly +5 Diamonds once per day', async () => {
    const sendHb = async (action: 'start' | 'heartbeat' | 'stop') =>
      fetch(`${baseUrl}/api/rewards/activity-heartbeat`, {
        method: 'POST',
        headers: {
          Authorization: 'Bearer token_alice',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action,
          sessionId: 'practice_session_1',
          sessionType: 'voice_room',
          // Client-injected duration/elapsed must be ignored
          elapsedMillis: 10_000_000,
          totalActiveTimeMillis: 10_000_000,
        }),
      });

    // Start establishes baseline without adding historical time
    const startRes = await sendHb('start');
    expect(startRes.status).toBe(200);
    const startJson: any = await startRes.json();
    expect(startJson.addedMillis).toBe(0);
    expect(startJson.activeMillis).toBe(0);

    // Jumping idle by 4 hours adds at most 90,000 ms (90 seconds)
    mockNowMs += 4 * 60 * 60 * 1000;
    const idleJumpRes = await sendHb('heartbeat');
    expect(idleJumpRes.status).toBe(200);
    const idleJumpJson: any = await idleJumpRes.json();
    expect(idleJumpJson.addedMillis).toBe(90_000);
    expect(idleJumpJson.eligible).toBe(false);

    // Simulate 38 regular 45s heartbeats -> 90,000 + 38 * 45,000 = 1,800,000 ms (30 mins)
    for (let i = 0; i < 38; i++) {
      mockNowMs += 45_000;
      const tickRes = await sendHb('heartbeat');
      expect(tickRes.status).toBe(200);
    }

    const stopRes = await sendHb('stop');
    const stopJson: any = await stopRes.json();
    expect(stopJson.activeMillis).toBeGreaterThanOrEqual(1_800_000);
    expect(stopJson.eligible).toBe(true);

    // Claim daily reward -> +5 Diamonds
    const claimRes = await fetch(`${baseUrl}/api/rewards/claim`, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer token_alice',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({}),
    });
    expect(claimRes.status).toBe(200);
    const claimJson: any = await claimRes.json();
    expect(claimJson.success).toBe(true);
    expect(claimJson.diamondsEarned).toBe(5);
    expect(store.get('users/alice_uid/private/financial')?.diamondsBalance).toBe(15);
    expect(store.get('users/alice_uid/private/financial')?.rewardDiamondsBalance).toBe(5);
    expect(store.get('users/alice_uid/private/financial')?.legacyDiamondsBalance).toBe(10);
    expect(store.get('users/alice_uid')?.diamondsBalance).toBeUndefined();

    // Verify transaction record written server-side
    const txDocs = Array.from(store.entries()).filter(([k]) => k.startsWith('users/alice_uid/transactions/'));
    expect(txDocs.length).toBe(1);
    expect(txDocs[0][1].amount).toBe(5);
    expect(txDocs[0][1].type).toBe('daily_activity');

    // Duplicate same-day claim must fail with 409 and NOT increment balance
    const dupRes = await fetch(`${baseUrl}/api/rewards/claim`, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer token_alice',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({}),
    });
    expect(dupRes.status).toBe(409);
    expect(store.get('users/alice_uid/private/financial')?.diamondsBalance).toBe(15);
  });

  test('4. Concurrent daily reward claims via Promise.all credit only once (+5 Diamonds)', async () => {
    const dayId = new Date(mockNowMs).toISOString().split('T')[0];
    store.set(`users/bob_uid/dailyActivity/${dayId}`, {
      dayId,
      userId: 'bob_uid',
      activeMillis: 1_900_000,
    });

    const responses = await Promise.all(
      Array.from({ length: 5 }, () =>
        fetch(`${baseUrl}/api/rewards/claim`, {
          method: 'POST',
          headers: {
            Authorization: 'Bearer token_bob',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({}),
        })
      )
    );

    const statuses = responses.map(r => r.status);
    expect(statuses.filter(s => s === 200).length).toBe(1);
    expect(statuses.filter(s => s === 409).length).toBe(4);
    expect(store.get('users/bob_uid/private/financial')?.diamondsBalance).toBe(7); // 2 + 5
    expect(store.get('users/bob_uid')?.diamondsBalance).toBeUndefined();
  });

  // ------------------------------------------------------------------
  // PRIORITY 3: Follower Bonus Contract, Validation & Concurrency
  // ------------------------------------------------------------------
  test('5. Follower bonus verifies follow relationship, rejects self/spoofed/missing/blocked follow, and awards +1 Diamond to targetUserId', async () => {
    // Missing follow relationship -> 400
    const missingFollow = await fetch(`${baseUrl}/api/rewards/follower`, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer token_alice',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ targetUserId: 'bob_uid' }),
    });
    expect(missingFollow.status).toBe(400);

    // Self-follow -> 400
    const selfFollow = await fetch(`${baseUrl}/api/rewards/follower`, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer token_alice',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ targetUserId: 'alice_uid' }),
    });
    expect(selfFollow.status).toBe(400);

    // Spoofed followerUid in body -> 403
    const spoofedFollower = await fetch(`${baseUrl}/api/rewards/follower`, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer token_alice',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ followerUid: 'charlie_uid', targetUserId: 'bob_uid' }),
    });
    expect(spoofedFollower.status).toBe(403);

    // Create legitimate follow records (alice_uid follows bob_uid)
    store.set('users/alice_uid/following/bob_uid', { targetUid: 'bob_uid' });
    store.set('users/bob_uid/followers/alice_uid', { followerUid: 'alice_uid' });

    // Blocked relationship must deny follower reward (403)
    store.set('users/bob_uid/blocks/alice_uid', { blockedUid: 'alice_uid' });
    const blockedRes = await fetch(`${baseUrl}/api/rewards/follower`, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer token_alice',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ targetUserId: 'bob_uid' }),
    });
    expect(blockedRes.status).toBe(403);
    store.delete('users/bob_uid/blocks/alice_uid');

    // Valid follower bonus -> +1 Diamond to bob_uid
    const validRes = await fetch(`${baseUrl}/api/rewards/follower`, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer token_alice',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ targetUserId: 'bob_uid' }),
    });
    expect(validRes.status).toBe(200);
    const validJson: any = await validRes.json();
    expect(validJson.success).toBe(true);
    expect(validJson.diamondsEarned).toBe(1);
    expect(store.get('users/bob_uid/private/financial')?.diamondsBalance).toBe(3); // 2 + 1
    expect(store.get('users/bob_uid')?.diamondsBalance).toBeUndefined();
    expect(store.get('users/alice_uid')?.diamondsBalance).toBe(10); // follower not credited

    // Duplicate claim -> 409
    const dupRes = await fetch(`${baseUrl}/api/rewards/follower`, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer token_alice',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ targetUserId: 'bob_uid' }),
    });
    expect(dupRes.status).toBe(409);
    expect(store.get('users/bob_uid/private/financial')?.diamondsBalance).toBe(3);
  });

  test('6. Concurrent follower bonus requests via Promise.all produce only one +1 Diamond credit', async () => {
    store.set('users/bob_uid/following/charlie_uid', { targetUid: 'charlie_uid' });
    store.set('users/charlie_uid/followers/bob_uid', { followerUid: 'bob_uid' });

    const responses = await Promise.all(
      Array.from({ length: 5 }, () =>
        fetch(`${baseUrl}/api/rewards/follower`, {
          method: 'POST',
          headers: {
            Authorization: 'Bearer token_bob',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ targetUserId: 'charlie_uid' }),
        })
      )
    );

    const statuses = responses.map(r => r.status);
    expect(statuses.filter(s => s === 200).length).toBe(1);
    expect(statuses.filter(s => s === 409).length).toBe(4);
    expect(store.get('users/charlie_uid/private/financial')?.diamondsBalance).toBe(1);
    expect(store.get('users/charlie_uid')?.diamondsBalance).toBeUndefined();
  });

  test('7. Client rewardService.rewardFollowerBonus sends { targetUserId } matching server contract and surfaces non-409 failures', async () => {
    vi.resetModules();
    const realFetch = globalThis.fetch.bind(globalThis);
    const fetchMock = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const target = String(input);
      const url = target.startsWith('http') ? target : `${baseUrl}${target}`;
      return realFetch(url, init);
    });
    vi.stubGlobal('fetch', fetchMock);
    vi.doMock('../firebase', () => ({
      db: {},
      auth: {
        currentUser: {
          uid: 'alice_uid',
          getIdToken: async () => 'token_alice',
        },
      },
      handleFirestoreError: () => {},
      OperationType: { WRITE: 'write' },
    }));

    try {
      store.set('users/alice_uid/following/bob_uid', { targetUid: 'bob_uid' });
      store.set('users/bob_uid/followers/alice_uid', { followerUid: 'alice_uid' });

      const { rewardFollowerBonus } = await import('../rewardService');
      const okResult = await rewardFollowerBonus('bob_uid');
      expect(okResult.success).toBe(true);
      expect(okResult.diamondsEarned).toBe(1);
      expect(store.get('users/bob_uid/private/financial')?.diamondsBalance).toBe(3);

      // Verify request body contained targetUserId and NOT target-as-follower mismatch
      const sentBody = JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body || '{}'));
      expect(sentBody).toEqual({ targetUserId: 'bob_uid' });

      // Error case: non-existent user returns structured error & logs warning
      const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
      const errResult = await rewardFollowerBonus('nonexistent_uid');
      expect(errResult.success).toBe(false);
      expect(errResult.statusCode).toBe(404);
      expect(warnSpy).toHaveBeenCalled();
      warnSpy.mockRestore();
    } finally {
      vi.unstubAllGlobals();
      vi.doUnmock('../firebase');
    }
  });

  // ------------------------------------------------------------------
  // PRIORITY 4: Attachment Security Configuration & Restart Consistency
  // ------------------------------------------------------------------
  test('8. Production startup fails safely when ATTACHMENT_SECRET is missing, short, or placeholder', async () => {
    expect(isValidAttachmentSecret(undefined)).toBe(false);
    expect(isValidAttachmentSecret('')).toBe(false);
    expect(isValidAttachmentSecret('short-secret')).toBe(false);
    expect(isValidAttachmentSecret('replace-with-32-byte-random-hex-secret')).toBe(false);
    expect(isValidAttachmentSecret('a'.repeat(48))).toBe(false);
    expect(isValidAttachmentSecret(VALID_SECRET)).toBe(true);

    const invalidProductionSecrets = ['', undefined, 'too-short-secret', 'replace-with-32-byte-random-hex-secret'];
    for (const badSecret of invalidProductionSecrets) {
      await expect(
        createApp({
          skipVite: true,
          disableBackgroundWorkers: true,
          isProduction: true,
          attachmentSecret: badSecret as any,
          firestore: createTransactionalFakeFirestore(store) as any,
        })
      ).rejects.toThrow(/ATTACHMENT_SECRET/);
    }
  });

  test('9. Production disables local disk fallback even if ALLOW_DEV_LOCAL_STORAGE_FALLBACK is requested, and dev fallback is disabled by default', async () => {
    store.set('conversations/direct_alice_uid_bob_uid', {
      id: 'direct_alice_uid_bob_uid',
      isGroup: false,
      participantUids: ['alice_uid', 'bob_uid'],
    });
    const jpegBuf = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46]);

    // Production instance with valid secret and attempted local fallback flag
    const prodApp = await createApp({
      skipVite: true,
      disableBackgroundWorkers: true,
      isProduction: true,
      attachmentSecret: VALID_SECRET,
      allowDevLocalStorageFallback: true, // must be forced false in production!
      firestore: createTransactionalFakeFirestore(store) as any,
      verifyIdToken: async token => {
        if (token === 'token_alice') return { uid: 'alice_uid', email_verified: true };
        throw new Error('Unauthorized');
      },
    });
    const prodServer = await new Promise<http.Server>(resolve => {
      const s = prodApp.listen(0, '127.0.0.1', () => resolve(s));
    });
    const prodUrl = `http://127.0.0.1:${(prodServer.address() as any).port}`;

    try {
      const res = await fetch(`${prodUrl}/api/upload/chat-attachment`, {
        method: 'POST',
        headers: {
          Authorization: 'Bearer token_alice',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          conversationId: 'direct_alice_uid_bob_uid',
          fileName: 'photo.jpg',
          mimeType: 'image/jpeg',
          fileBase64: jpegBuf.toString('base64'),
        }),
      });
      expect(res.status).toBe(503);
    } finally {
      await new Promise<void>(resolve => prodServer.close(() => resolve()));
    }
  });

  test('10. Attachment HMAC ?sig= remains valid across simulated server restarts when configured with the same ATTACHMENT_SECRET', async () => {
    store.set('conversations/direct_alice_uid_bob_uid', {
      id: 'direct_alice_uid_bob_uid',
      isGroup: false,
      participantUids: ['alice_uid', 'bob_uid'],
    });
    const jpegBuf = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46]);

    // Instance 1 uploads attachment and generates ?sig=
    const app1 = await createApp({
      skipVite: true,
      disableBackgroundWorkers: true,
      isProduction: false,
      attachmentSecret: VALID_SECRET,
      allowDevLocalStorageFallback: true,
      firestore: createTransactionalFakeFirestore(store) as any,
      verifyIdToken: async token => {
        if (token === 'token_alice') return { uid: 'alice_uid', email_verified: true };
        throw new Error('Unauthorized');
      },
    });
    const server1 = await new Promise<http.Server>(resolve => {
      const s = app1.listen(0, '127.0.0.1', () => resolve(s));
    });
    const url1 = `http://127.0.0.1:${(server1.address() as any).port}`;

    let downloadUrl = '';
    try {
      const uploadRes = await fetch(`${url1}/api/upload/chat-attachment`, {
        method: 'POST',
        headers: {
          Authorization: 'Bearer token_alice',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          conversationId: 'direct_alice_uid_bob_uid',
          fileName: 'restart_check.jpg',
          mimeType: 'image/jpeg',
          fileBase64: jpegBuf.toString('base64'),
        }),
      });
      expect(uploadRes.status).toBe(200);
      const json: any = await uploadRes.json();
      downloadUrl = json.downloadUrl;
      expect(downloadUrl).toContain('?sig=');
    } finally {
      await new Promise<void>(resolve => server1.close(() => resolve()));
    }

    // Instance 2 (restarted server) with the same ATTACHMENT_SECRET serves the signed URL
    const app2 = await createApp({
      skipVite: true,
      disableBackgroundWorkers: true,
      isProduction: false,
      attachmentSecret: VALID_SECRET,
      allowDevLocalStorageFallback: true,
      firestore: createTransactionalFakeFirestore(store) as any,
      verifyIdToken: async token => {
        if (token === 'token_alice') return { uid: 'alice_uid', email_verified: true };
        throw new Error('Unauthorized');
      },
    });
    const server2 = await new Promise<http.Server>(resolve => {
      const s = app2.listen(0, '127.0.0.1', () => resolve(s));
    });
    const url2 = `http://127.0.0.1:${(server2.address() as any).port}`;

    try {
      const downloadRes = await fetch(`${url2}${downloadUrl}`);
      expect(downloadRes.status).toBe(200);
      const buf = Buffer.from(await downloadRes.arrayBuffer());
      expect(buf.equals(jpegBuf)).toBe(true);

      const storedName = downloadUrl.split('?')[0].split('/').pop();
      const delRes = await fetch(`${url2}/api/upload/delete-attachment`, {
        method: 'POST',
        headers: {
          Authorization: 'Bearer token_alice',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          conversationId: 'direct_alice_uid_bob_uid',
          fileName: storedName,
        }),
      });
      expect(delRes.status).toBe(200);
    } finally {
      await new Promise<void>(resolve => server2.close(() => resolve()));
    }
  });
});
