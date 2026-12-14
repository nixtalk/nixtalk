import { describe, test, expect, beforeAll, afterAll, vi } from 'vitest';
import http from 'http';
import fs from 'fs';
import path from 'path';
import { v2 as cloudinary } from 'cloudinary';
import firebaseConfig from '../../../firebase-applet-config.json';
import {
  createApp,
  getConfiguredAdminApp,
  getConfiguredStorageBucket,
} from '../../../server';

type DocMap = Map<string, Record<string, any>>;

function createRichFakeFirestore(store: DocMap) {
  const makeDocRef = (docPath: string): any => ({
    id: docPath.split('/').pop() || '',
    path: docPath,
    collection: (subName: string) => makeCollectionRef(`${docPath}/${subName}`),
    async get() {
      const data = store.get(docPath);
      return {
        exists: data !== undefined,
        id: docPath.split('/').pop() || '',
        ref: makeDocRef(docPath),
        data: () => (data ? { ...data } : undefined),
      };
    },
    async set(data: Record<string, any>) {
      store.set(docPath, { ...data });
    },
    async update(patch: Record<string, any>) {
      const existing = store.get(docPath);
      if (!existing) throw new Error(`Doc not found: ${docPath}`);
      const next = { ...existing };
      for (const [k, v] of Object.entries(patch)) {
        if (v && typeof v === 'object' && v.constructor?.name === 'FieldValue') {
          next[k] = Date.now();
        } else {
          next[k] = v;
        }
      }
      store.set(docPath, next);
    },
    async delete() {
      store.delete(docPath);
    },
  });

  const makeCollectionRef = (colPath: string): any => {
    const getAllDocs = (maxLimit?: number) => {
      const matches: any[] = [];
      for (const [k, v] of store.entries()) {
        if (!k.startsWith(`${colPath}/`)) continue;
        const rest = k.slice(colPath.length + 1);
        if (rest.includes('/')) continue;
        matches.push({
          id: rest,
          ref: makeDocRef(k),
          data: () => ({ ...v }),
        });
      }
      const sliced = maxLimit ? matches.slice(0, maxLimit) : matches;
      return {
        empty: sliced.length === 0,
        size: sliced.length,
        docs: sliced,
        forEach: (cb: (doc: any) => void) => sliced.forEach(cb),
      };
    };

    return {
      doc(id?: string) {
        const docId = id || `auto_${Math.random().toString(36).slice(2, 10)}`;
        return makeDocRef(`${colPath}/${docId}`);
      },
      limit(n: number) {
        return {
          async get() {
            return getAllDocs(n);
          },
        };
      },
      async get() {
        return getAllDocs();
      },
      where(field: string, op: string, value: any) {
        const runFilter = (maxLimit?: number) => {
          const matches: any[] = [];
          for (const [k, v] of store.entries()) {
            if (!k.startsWith(`${colPath}/`)) continue;
            const rest = k.slice(colPath.length + 1);
            if (rest.includes('/')) continue;
            const hit =
              op === '=='
                ? v[field] === value
                : op === 'in' && Array.isArray(value)
                ? value.includes(v[field])
                : false;
            if (hit) {
              matches.push({
                id: rest,
                ref: makeDocRef(k),
                data: () => ({ ...v }),
              });
            }
          }
          const sliced = maxLimit ? matches.slice(0, maxLimit) : matches;
          return {
            empty: sliced.length === 0,
            size: sliced.length,
            docs: sliced,
            forEach: (cb: (doc: any) => void) => sliced.forEach(cb),
          };
        };
        return {
          limit(n: number) {
            return {
              async get() {
                return runFilter(n);
              },
            };
          },
          async get() {
            return runFilter();
          },
        };
      },
    };
  };

  return {
    doc: (docPath: string) => makeDocRef(docPath),
    collection: (colPath: string) => makeCollectionRef(colPath),
    batch: () => {
      const ops: Array<() => void> = [];
      return {
        delete(ref: any) {
          ops.push(() => store.delete(ref.path));
        },
        update(ref: any, patch: Record<string, any>) {
          ops.push(() => {
            const cur = store.get(ref.path) || {};
            store.set(ref.path, { ...cur, ...patch });
          });
        },
        async commit() {
          for (const op of ops) op();
        },
      };
    },
    async runTransaction(fn: (tx: any) => Promise<any>) {
      const ops: Array<() => void> = [];
      const tx = {
        async get(target: any) {
          return target.get();
        },
        update(ref: any, patch: Record<string, any>) {
          ops.push(() => {
            const cur = store.get(ref.path) || {};
            store.set(ref.path, { ...cur, ...patch });
          });
        },
      };
      await fn(tx);
      for (const op of ops) op();
    },
  };
}

async function startTestServer(app: any): Promise<{ server: http.Server; baseUrl: string }> {
  return new Promise((resolve) => {
    const srv = app.listen(0, '127.0.0.1', () => {
      const addr = srv.address();
      const url = addr && typeof addr !== 'string' ? `http://127.0.0.1:${addr.port}` : '';
      resolve({ server: srv, baseUrl: url });
    });
  });
}

describe('Final Backend Security Remediation — All 14 Regression Scenarios', () => {
  const store: DocMap = new Map();
  let server: http.Server;
  let baseUrl = '';
  let currentTimeMs = 1_700_000_000_000;
  const destroyedAssets: Array<{ publicId: string; resourceType?: string }> = [];
  const dispatchedOtps = new Map<string, string>();
  let appRef: any;

  const verifyIdToken = async (token: string) => {
    if (!token.startsWith('valid-')) {
      throw new Error('Invalid token');
    }
    const uid = token.slice('valid-'.length);
    return { uid, name: `User ${uid}`, email_verified: true };
  };

  beforeAll(async () => {
    store.set('rooms/room_owner_1', {
      id: 'room_owner_1',
      status: 'active',
      hostUserId: 'host_uid',
      currentHostUid: 'host_uid',
      coHostUids: ['cohost_uid'],
      moderatorUids: ['mod_uid'],
      speakerUids: ['host_uid', 'speaker_uid'],
      listenerUids: ['listener_uid'],
      isHostless: false,
      participantsCount: 2,
      lastActivityAt: currentTimeMs - 10_000,
    });
    store.set('rooms/room_owner_1/messages/msg_1', {
      senderId: 'host_uid',
      attachment: {
        type: 'image',
        publicId: 'nixtalk_chats/room_owner_1/photo_1',
        resourceType: 'image',
      },
    });
    store.set('rooms/room_owner_1/presence/host_uid', {
      uid: 'host_uid',
      isOnline: true,
      lastHeartbeatAt: currentTimeMs - 5_000,
    });

    store.set('rooms/room_other_2', {
      id: 'room_other_2',
      status: 'active',
      hostUserId: 'other_host_uid',
      currentHostUid: 'other_host_uid',
      coHostUids: [],
      moderatorUids: [],
      speakerUids: ['other_host_uid'],
      listenerUids: [],
    });
    store.set('rooms/room_other_2/messages/msg_secret', {
      senderId: 'other_host_uid',
      attachment: {
        type: 'image',
        publicId: 'nixtalk_chats/room_other_2/secret_asset',
        resourceType: 'image',
      },
    });

    store.set('rooms/room_scheduled_1', {
      id: 'room_scheduled_1',
      title: 'Scheduled Spanish Session',
      status: 'scheduled',
      isScheduled: true,
      hostUserId: 'host_uid',
      participantsCount: 0,
      lastActivityAt: currentTimeMs - 60 * 60 * 1000,
    });

    store.set('rooms/room_abandoned_1', {
      id: 'room_abandoned_1',
      title: 'Abandoned Room',
      status: 'active',
      isScheduled: false,
      hostUserId: 'host_uid',
      participantsCount: 0,
      lastActivityAt: currentTimeMs - 20 * 60 * 1000,
    });
    store.set('rooms/room_abandoned_1/messages/msg_old', {
      senderId: 'host_uid',
      attachment: {
        type: 'image',
        publicId: 'nixtalk_chats/room_abandoned_1/old_img',
        resourceType: 'image',
      },
    });

    store.set('conversations/direct_alice_uid_bob_uid', {
      id: 'direct_alice_uid_bob_uid',
      isGroup: false,
      participantUids: ['alice_uid', 'bob_uid'],
    });
    store.set('users/bob_uid/blocks/blocked_uid', { blockedUid: 'blocked_uid' });

    const fakeDb = createRichFakeFirestore(store) as unknown as FirebaseFirestore.Firestore;

    appRef = await createApp({
      skipVite: true,
      disableBackgroundWorkers: true,
      now: () => currentTimeMs,
      firestore: fakeDb,
      verifyIdToken,
      cloudinaryConfig: {
        cloudName: 'test_cloud',
        apiKey: 'test_api_key',
        apiSecret: 'test_cloudinary_secret_123456',
      },
      destroyCloudinaryAsset: async (publicId, resourceType) => {
        destroyedAssets.push({ publicId, resourceType });
      },
      sendVerificationEmail: async (toEmail, otpCode) => {
        dispatchedOtps.set(toEmail, otpCode);
        return { success: true };
      },
    });

    const started = await startTestServer(appRef);
    server = started.server;
    baseUrl = started.baseUrl;
  });

  afterAll(async () => {
    await new Promise<void>((resolve) => {
      if (server) server.close(() => resolve());
      else resolve();
    });
  });

  describe('Phase 1 — Critical Media Authorization', () => {
    test('1. Unauthorized room media cleanup is rejected (401 unauth, 403 non-host/listener)', async () => {
      const unauth = await fetch(`${baseUrl}/api/rooms/cleanup-media`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roomId: 'room_owner_1' }),
      });
      expect(unauth.status).toBe(401);

      const listenerRes = await fetch(`${baseUrl}/api/rooms/cleanup-media`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer valid-listener_uid',
        },
        body: JSON.stringify({ roomId: 'room_owner_1' }),
      });
      expect(listenerRes.status).toBe(403);

      const strangerRes = await fetch(`${baseUrl}/api/rooms/cleanup-media`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer valid-stranger_uid',
        },
        body: JSON.stringify({ roomId: 'room_owner_1' }),
      });
      expect(strangerRes.status).toBe(403);
      expect(destroyedAssets.length).toBe(0);
    });

    test('3. Cross-room and fabricated asset deletion is rejected with 403', async () => {
      const crossRoom = await fetch(`${baseUrl}/api/rooms/cleanup-media`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer valid-host_uid',
        },
        body: JSON.stringify({
          roomId: 'room_owner_1',
          assetPublicIds: ['nixtalk_chats/room_other_2/secret_asset'],
        }),
      });
      expect(crossRoom.status).toBe(403);

      const unownedId = await fetch(`${baseUrl}/api/rooms/cleanup-media`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer valid-host_uid',
        },
        body: JSON.stringify({
          roomId: 'room_owner_1',
          assetPublicIds: ['nixtalk_chats/room_owner_1/fabricated_asset'],
        }),
      });
      expect(unownedId.status).toBe(403);
      expect(destroyedAssets.length).toBe(0);
    });

    test('2. Authorized room media cleanup succeeds and deletes only verified room assets', async () => {
      const res = await fetch(`${baseUrl}/api/rooms/cleanup-media`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer valid-cohost_uid',
        },
        body: JSON.stringify({
          roomId: 'room_owner_1',
          assetPublicIds: ['nixtalk_chats/room_owner_1/photo_1'],
        }),
      });
      expect(res.status).toBe(200);
      const data = await res.json();
      expect(data.assetsDeleted).toBe(1);
      expect(destroyedAssets).toEqual([
        { publicId: 'nixtalk_chats/room_owner_1/photo_1', resourceType: 'image' },
      ]);
    });

    test('4. Unauthorized Cloudinary signing is rejected (401/403)', async () => {
      const unauth = await fetch(`${baseUrl}/api/media/sign`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          folder: 'nixtalk_chats',
          conversationId: 'direct_alice_uid_bob_uid',
          fileName: 'photo.jpg',
          mimeType: 'image/jpeg',
          fileSize: 1024,
        }),
      });
      expect(unauth.status).toBe(401);

      const strangerConv = await fetch(`${baseUrl}/api/media/sign`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer valid-stranger_uid',
        },
        body: JSON.stringify({
          folder: 'nixtalk_chats',
          conversationId: 'direct_alice_uid_bob_uid',
          fileName: 'photo.jpg',
          mimeType: 'image/jpeg',
          fileSize: 1024,
        }),
      });
      expect(strangerConv.status).toBe(403);

      const blockedDirect = await fetch(`${baseUrl}/api/media/sign`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer valid-blocked_uid',
        },
        body: JSON.stringify({
          folder: 'nixtalk_chats',
          conversationId: 'direct_blocked_uid_bob_uid',
          fileName: 'photo.jpg',
          mimeType: 'image/jpeg',
          fileSize: 1024,
        }),
      });
      expect(blockedDirect.status).toBe(403);

      const spoofedStory = await fetch(`${baseUrl}/api/media/sign`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer valid-stranger_uid',
        },
        body: JSON.stringify({
          folder: 'nixtalk_stories',
          userId: 'alice_uid',
          fileName: 'story.jpg',
          mimeType: 'image/jpeg',
          fileSize: 1024,
        }),
      });
      expect(spoofedStory.status).toBe(403);
    });

    test('5. Arbitrary signature parameter injection is rejected with 400', async () => {
      const injected = await fetch(`${baseUrl}/api/media/sign`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer valid-alice_uid',
        },
        body: JSON.stringify({
          folder: 'nixtalk_chats',
          conversationId: 'direct_alice_uid_bob_uid',
          fileName: 'photo.jpg',
          mimeType: 'image/jpeg',
          fileSize: 1024,
          params: {
            overwrite: true,
            invalidate: true,
            callback: 'https://attacker.example/hook',
            folder: 'nixtalk_chats/other_conv',
          },
        }),
      });
      expect(injected.status).toBe(400);
    });

    test('6. Folder and path manipulation is rejected with 400', async () => {
      for (const badFolder of ['nixtalk_chats/../admin', 'nixtalk_chats/other_conv', 'arbitrary_root', '../etc']) {
        const res = await fetch(`${baseUrl}/api/media/sign`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer valid-alice_uid',
          },
          body: JSON.stringify({
            folder: badFolder,
            conversationId: 'direct_alice_uid_bob_uid',
            fileName: 'photo.jpg',
            mimeType: 'image/jpeg',
            fileSize: 1024,
          }),
        });
        expect(res.status).toBe(400);
      }

      const badConv = await fetch(`${baseUrl}/api/media/sign`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer valid-alice_uid',
        },
        body: JSON.stringify({
          folder: 'nixtalk_chats',
          conversationId: '../direct_alice_uid_bob_uid',
          fileName: 'photo.jpg',
          mimeType: 'image/jpeg',
          fileSize: 1024,
        }),
      });
      expect(badConv.status).toBe(400);
    });

    test('7. Valid authorized media signing returns scoped folder and verifiable Cloudinary signature', async () => {
      const convRes = await fetch(`${baseUrl}/api/media/sign`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer valid-alice_uid',
        },
        body: JSON.stringify({
          folder: 'nixtalk_chats',
          conversationId: 'direct_alice_uid_bob_uid',
          fileName: 'lesson.jpg',
          mimeType: 'image/jpeg',
          fileSize: 2048,
          resourceType: 'image',
        }),
      });
      expect(convRes.status).toBe(200);
      const convData = await convRes.json();
      expect(convData.folder).toBe('nixtalk_chats/direct_alice_uid_bob_uid');
      expect(convData.signature).toBe(
        cloudinary.utils.api_sign_request(
          { folder: 'nixtalk_chats/direct_alice_uid_bob_uid', timestamp: convData.timestamp },
          'test_cloudinary_secret_123456'
        )
      );

      const storyRes = await fetch(`${baseUrl}/api/media/sign`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer valid-alice_uid',
        },
        body: JSON.stringify({
          folder: 'nixtalk_stories',
          fileName: 'clip.mp4',
          mimeType: 'video/mp4',
          fileSize: 500_000,
          resourceType: 'video',
        }),
      });
      expect(storyRes.status).toBe(200);
      const storyData = await storyRes.json();
      expect(storyData.folder).toBe('nixtalk_stories/alice_uid');
    });
  });

  describe('Phase 2 — OTP Rate Limiting, Cooldown, Expiration & Attempt Limits', () => {
    test('8. Enforces resend cooldown, per-email rate limit, and per-IP rate limit (429)', async () => {
      const email = 'cooldown-user@example.com';
      const first = await fetch(`${baseUrl}/api/auth/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '203.0.113.10' },
        body: JSON.stringify({ email }),
      });
      expect(first.status).toBe(200);

      // Immediate resend hits 60s cooldown
      const immediate = await fetch(`${baseUrl}/api/auth/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '203.0.113.10' },
        body: JSON.stringify({ email }),
      });
      expect(immediate.status).toBe(429);

      // Even after 61s cooldown clears, >5 requests within 15 min hits per-email limit
      for (let i = 0; i < 4; i++) {
        currentTimeMs += 65_000;
        const okRes = await fetch(`${baseUrl}/api/auth/send-otp`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '203.0.113.10' },
          body: JSON.stringify({ email }),
        });
        expect(okRes.status).toBe(200);
      }

      currentTimeMs += 65_000;
      const sixthEmailReq = await fetch(`${baseUrl}/api/auth/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '203.0.113.10' },
        body: JSON.stringify({ email }),
      });
      expect(sixthEmailReq.status).toBe(429);

      // Per-IP limit blocks >10 requests from same IP across distinct emails
      for (let i = 0; i < 10; i++) {
        const res = await fetch(`${baseUrl}/api/auth/send-otp`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '203.0.113.99' },
          body: JSON.stringify({ email: `ip-burst-${i}@example.com` }),
        });
        expect(res.status).toBe(200);
      }
      const eleventhIp = await fetch(`${baseUrl}/api/auth/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '203.0.113.99' },
        body: JSON.stringify({ email: 'ip-burst-overflow@example.com' }),
      });
      expect(eleventhIp.status).toBe(429);
    });

    test('9. Enforces OTP expiration, brute-force attempt limit, and valid verification', async () => {
      const expireEmail = 'expire-user@example.com';
      const sendRes = await fetch(`${baseUrl}/api/auth/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '203.0.113.20' },
        body: JSON.stringify({ email: expireEmail }),
      });
      expect(sendRes.status).toBe(200);
      const validCode = dispatchedOtps.get(expireEmail)!;
      expect(validCode).toMatch(/^\d{6}$/);

      // Advance clock past 10m TTL -> expired (400)
      currentTimeMs += 11 * 60 * 1000;
      const expiredVerify = await fetch(`${baseUrl}/api/auth/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '203.0.113.20' },
        body: JSON.stringify({ email: expireEmail, code: validCode }),
      });
      expect(expiredVerify.status).toBe(400);

      // Brute-force attempt limit (5 wrong tries triggers 429 lockout)
      const bruteEmail = 'brute-user@example.com';
      await fetch(`${baseUrl}/api/auth/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '203.0.113.21' },
        body: JSON.stringify({ email: bruteEmail }),
      });
      for (let i = 0; i < 4; i++) {
        const wrong = await fetch(`${baseUrl}/api/auth/verify-otp`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '203.0.113.21' },
          body: JSON.stringify({ email: bruteEmail, code: '000001' }),
        });
        expect(wrong.status).toBe(400);
      }
      const fifthWrong = await fetch(`${baseUrl}/api/auth/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '203.0.113.21' },
        body: JSON.stringify({ email: bruteEmail, code: '000001' }),
      });
      expect(fifthWrong.status).toBe(429);

      // Happy path valid code succeeds once and invalidates code
      const happyEmail = 'happy-user@example.com';
      await fetch(`${baseUrl}/api/auth/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '203.0.113.22' },
        body: JSON.stringify({ email: happyEmail }),
      });
      const code = dispatchedOtps.get(happyEmail)!;
      const okVerify = await fetch(`${baseUrl}/api/auth/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '203.0.113.22' },
        body: JSON.stringify({ email: happyEmail, code }),
      });
      expect(okVerify.status).toBe(200);
    });
  });

  describe('Phase 3 — Firebase Storage Initialization & Honest Failure Reporting', () => {
    test('10. Firebase Admin initializes with intended storageBucket and getStorage().bucket() resolves cleanly', () => {
      const adminApp = getConfiguredAdminApp();
      expect(adminApp.options.storageBucket).toBe(firebaseConfig.storageBucket);
      const bucket = getConfiguredStorageBucket();
      expect(bucket.name).toBe(firebaseConfig.storageBucket);
    });

    test('11. Storage failure returns 503 error when dev fallback is disabled (never disk or data-URL fallback)', async () => {
      const failingApp = await createApp({
        skipVite: true,
        disableBackgroundWorkers: true,
        firestore: createRichFakeFirestore(store) as unknown as FirebaseFirestore.Firestore,
        verifyIdToken,
        allowDevLocalStorageFallback: false,
        getStorageBucket: () => ({
          name: firebaseConfig.storageBucket,
          file: () => ({
            save: async () => {
              throw new Error('The specified bucket does not exist.');
            },
            getSignedUrl: async () => ['https://never'],
            delete: async () => undefined,
          }),
        }),
      });

      const { server: failSrv, baseUrl: failUrl } = await startTestServer(failingApp);
      try {
        const validPngBase64 =
          'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=';

        const chatRes = await fetch(`${failUrl}/api/upload/chat-attachment`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer valid-alice_uid',
          },
          body: JSON.stringify({
            conversationId: 'direct_alice_uid_bob_uid',
            fileName: 'fail.png',
            mimeType: 'image/png',
            fileBase64: validPngBase64,
          }),
        });
        expect(chatRes.status).toBe(503);
        const chatBody = await chatRes.json();
        expect(chatBody.error).toContain('Firebase Storage');
        expect(chatBody.downloadUrl).toBeUndefined();

        const photoRes = await fetch(`${failUrl}/api/upload/profile-photo`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer valid-alice_uid',
          },
          body: JSON.stringify({
            imageBase64: validPngBase64,
            mimeType: 'image/png',
          }),
        });
        expect(photoRes.status).toBe(503);
        const photoBody = await photoRes.json();
        expect(photoBody.downloadUrl).toBeUndefined();
      } finally {
        await new Promise<void>(r => failSrv.close(() => r()));
      }
    });
  });

  describe('Phase 4 — Fail-Closed Permissions, Cleanup Authorization & Active Room Preservation', () => {
    test('12. Permission check fails closed (503 allowed:false) on backend failure and in client messagingService', async () => {
      const brokenDbApp = await createApp({
        skipVite: true,
        disableBackgroundWorkers: true,
        firestore: null,
        verifyIdToken,
      });
      const { server: brokenSrv, baseUrl: brokenUrl } = await startTestServer(brokenDbApp);

      const prevFetch = globalThis.fetch;
      try {
        // Without a real Firebase ID token, Firestore REST call returns 401/503 -> must fail closed, never allowed:true
        const permRes = await prevFetch(`${brokenUrl}/api/messages/check-permission`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer valid-alice_uid',
          },
          body: JSON.stringify({ targetUid: 'bob_uid' }),
        });
        expect([403, 503]).toContain(permRes.status);
        const permData = await permRes.json();
        expect(permData.allowed).toBe(false);
        expect(permData.delegatedToClient).toBeUndefined();

        // Client messagingService.ts also fails closed on server 403 or unreachable Firestore
        const { auth } = await import('../firebase');
        const originalCurrentUser = auth.currentUser;
        Object.defineProperty(auth, 'currentUser', {
          configurable: true,
          value: { uid: 'alice_uid', getIdToken: async () => 'valid-alice_uid' },
        });
        vi.stubGlobal(
          'fetch',
          vi.fn().mockResolvedValue(
            new Response(
              JSON.stringify({
                allowed: false,
                status: 'recipient_restricted',
                reason: 'Permission denied by security rules.',
                policy: 'nobody',
              }),
              { status: 403, headers: { 'Content-Type': 'application/json' } }
            )
          )
        );
        const { checkMessagingPermission } = await import('../messagingService');
        const denied = await checkMessagingPermission('bob_uid');
        expect(denied.allowed).toBe(false);

        vi.unstubAllGlobals();
        Object.defineProperty(auth, 'currentUser', {
          configurable: true,
          value: originalCurrentUser,
        });
      } finally {
        await new Promise<void>(r => brokenSrv.close(() => r()));
      }
    });

    test('13 & 14. Room cleanup requires ownership, cleans abandoned empty rooms, and preserves active & scheduled rooms', async () => {
      // Refresh timestamps relative to current test clock (earlier OTP tests advanced currentTimeMs)
      store.set('rooms/room_owner_1/presence/host_uid', {
        uid: 'host_uid',
        isOnline: true,
        lastHeartbeatAt: currentTimeMs - 5_000,
      });
      store.set('rooms/room_owner_1', {
        ...store.get('rooms/room_owner_1')!,
        lastActivityAt: currentTimeMs - 10_000,
      });

      // Unauthenticated audit rejected
      const unauth = await fetch(`${baseUrl}/api/rooms/audit-and-cleanup-my-rooms`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });
      expect(unauth.status).toBe(401);

      // Foreign hostUserId rejected with 403
      const foreign = await fetch(`${baseUrl}/api/rooms/audit-and-cleanup-my-rooms`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer valid-stranger_uid',
        },
        body: JSON.stringify({ hostUserId: 'host_uid' }),
      });
      expect(foreign.status).toBe(403);

      // Authorized host runs audit
      const res = await fetch(`${baseUrl}/api/rooms/audit-and-cleanup-my-rooms`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer valid-host_uid',
        },
      });
      expect(res.status).toBe(200);
      const data = await res.json();
      expect(data.roomsCleaned).toBe(1);
      expect(data.roomsPreserved).toBe(2);

      // Active room & scheduled room preserved untouched
      expect(store.get('rooms/room_owner_1')?.status).toBe('active');
      expect(store.get('rooms/room_owner_1/messages/msg_1')).toBeDefined();
      expect(store.get('rooms/room_scheduled_1')?.status).toBe('scheduled');

      // Abandoned empty room cleaned up
      expect(store.get('rooms/room_abandoned_1')?.status).toBe('closed');
      expect(store.get('rooms/room_abandoned_1/messages/msg_old')).toBeUndefined();

      // Background reconcileRoomPresenceAndStatus preserves active room with online heartbeat & scheduled room
      await appRef.locals.lifecycle.reconcileRoomPresenceAndStatus('room_owner_1');
      await appRef.locals.lifecycle.reconcileRoomPresenceAndStatus('room_scheduled_1');
      expect(store.get('rooms/room_owner_1')?.status).toBe('active');
      expect(store.get('rooms/room_scheduled_1')?.status).toBe('scheduled');

      // Background cleanupRoomData also refuses to wipe active/scheduled rooms even if called directly
      await appRef.locals.lifecycle.cleanupRoomData('room_owner_1');
      await appRef.locals.lifecycle.cleanupRoomData('room_scheduled_1');
      expect(store.get('rooms/room_owner_1')?.status).toBe('active');
      expect(store.get('rooms/room_scheduled_1')?.status).toBe('scheduled');

      // Foreign room completely untouched
      expect(store.get('rooms/room_other_2')?.status).toBe('active');
      expect(store.get('rooms/room_other_2/messages/msg_secret')).toBeDefined();

      // Cleanup failure when DB unavailable returns 503 fail-closed (never permissive delegateToClient)
      const brokenDbApp = await createApp({
        skipVite: true,
        disableBackgroundWorkers: true,
        firestore: null,
        verifyIdToken,
      });
      const { server: brokenSrv, baseUrl: brokenUrl } = await startTestServer(brokenDbApp);
      try {
        const failAudit = await fetch(`${brokenUrl}/api/rooms/audit-and-cleanup-my-rooms`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer valid-host_uid',
          },
        });
        expect([403, 503]).toContain(failAudit.status);
        const failBody = await failAudit.json();
        expect(failBody.success).toBe(false);
        expect(failBody.delegateToClient).toBeUndefined();
      } finally {
        await new Promise<void>(r => brokenSrv.close(() => r()));
      }
    });
  });
});
