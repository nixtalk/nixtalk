import { describe, test, expect, beforeAll, afterAll, beforeEach, vi } from 'vitest';
import http from 'http';
import { v2 as cloudinary } from 'cloudinary';
import { createApp } from '../../../server';
import {
  detectAttachmentType,
  uploadMediaSigned,
  uploadMessageAttachment,
  uploadProfilePhoto,
  uploadProfilePhotoToFirestore,
  isStorageUnavailableUploadError,
} from '../storageService';
import { auth } from '../firebase';

const { mockUpdateDoc, mockSetDoc } = vi.hoisted(() => ({
  mockUpdateDoc: vi.fn().mockResolvedValue(undefined),
  mockSetDoc: vi.fn().mockResolvedValue(undefined),
}));

vi.mock('firebase/firestore', async () => {
  const actual = await vi.importActual<typeof import('firebase/firestore')>('firebase/firestore');
  return {
    ...actual,
    updateDoc: (...args: any[]) => mockUpdateDoc(...args),
    setDoc: (...args: any[]) => mockSetDoc(...args),
  };
});

type DocMap = Map<string, Record<string, any>>;

function createTestFirestore(store: DocMap) {
  const applyPatch = (existing: Record<string, any>, patch: Record<string, any>) => {
    const next = { ...existing };
    for (const [k, v] of Object.entries(patch)) {
      const ctorName = v && typeof v === 'object' ? v.constructor?.name : '';
      if (ctorName === 'NumericIncrementTransform' && typeof (v as any).operand === 'number') {
        next[k] = (typeof existing[k] === 'number' ? existing[k] : 0) + (v as any).operand;
      } else if (ctorName === 'ServerTimestampTransform' || ctorName === 'FieldValue') {
        next[k] = Date.now();
      } else {
        next[k] = v;
      }
    }
    return next;
  };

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
      store.set(docPath, applyPatch(existing, patch));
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
            store.set(ref.path, applyPatch(cur, patch));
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
        set(ref: any, data: Record<string, any>) {
          ops.push(() => store.set(ref.path, { ...data }));
        },
        update(ref: any, patch: Record<string, any>) {
          ops.push(() => {
            const cur = store.get(ref.path) || {};
            store.set(ref.path, applyPatch(cur, patch));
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

describe('Regression Repair & Security Consistency Suite (Phases 1–5)', () => {
  const verifyIdToken = async (token: string) => {
    if (!token.startsWith('valid-')) throw new Error('Invalid token');
    const uid = token.slice('valid-'.length);
    return { uid, name: `User ${uid}`, email: `${uid}@example.com`, email_verified: true };
  };

  describe('Phase 1 — Regression A: Voice Room Normal Closure & Cleanup Lifecycle', () => {
    const store: DocMap = new Map();
    let server: http.Server;
    let baseUrl = '';
    let appRef: any;
    let shouldFailDestroy = false;
    let destroyCalls: Array<{ publicId: string; resourceType?: string }> = [];
    const nowMs = 1_760_000_000_000;

    beforeAll(async () => {
      appRef = await createApp({
        skipVite: true,
        disableBackgroundWorkers: true,
        now: () => nowMs,
        firestore: createTestFirestore(store) as unknown as FirebaseFirestore.Firestore,
        verifyIdToken,
        destroyCloudinaryAsset: async (publicId, resourceType) => {
          destroyCalls.push({ publicId, resourceType });
          if (shouldFailDestroy) {
            throw new Error('Simulated Cloudinary outage');
          }
        },
      });
      const started = await startTestServer(appRef);
      server = started.server;
      baseUrl = started.baseUrl;
    });

    afterAll(async () => {
      await new Promise<void>((resolve) => server.close(() => resolve()));
    });

    beforeEach(() => {
      store.clear();
      destroyCalls = [];
      shouldFailDestroy = false;
    });

    test('Normal closure runs cleanup immediately, removes messages/presence/Cloudinary assets, and completes cleanly', async () => {
      store.set('rooms/room_normal_1', {
        id: 'room_normal_1',
        status: 'active',
        hostUserId: 'host_1',
        currentHostUid: 'host_1',
        participantsCount: 2,
      });
      store.set('rooms/room_normal_1/messages/m1', {
        attachment: { publicId: 'nixtalk_chats/room_normal_1/img1', resourceType: 'image' },
      });
      store.set('rooms/room_normal_1/presence/host_1', { uid: 'host_1', isOnline: true });

      const res = await fetch(`${baseUrl}/api/rooms/close`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer valid-host_1',
        },
        body: JSON.stringify({ roomId: 'room_normal_1' }),
      });

      expect(res.status).toBe(200);
      const body = await res.json();
      expect(body.success).toBe(true);
      expect(body.status).toBe('closed');
      expect(body.cleanupStatus).toBe('completed');
      expect(body.cleanupStats).toEqual({
        messagesDeleted: 1,
        assetsDeleted: 1,
        presenceDeleted: 1,
      });
      expect(destroyCalls).toEqual([{ publicId: 'nixtalk_chats/room_normal_1/img1', resourceType: 'image' }]);
      expect(store.get('rooms/room_normal_1/messages/m1')).toBeUndefined();
      expect(store.get('rooms/room_normal_1/presence/host_1')).toBeUndefined();
      expect(store.get('rooms/room_normal_1')?.status).toBe('closed');
      expect(store.get('rooms/room_normal_1')?.cleanupStatus).toBe('completed');
    });

    test('Does NOT return early when room is closed/ended with pending or missing cleanupStatus', async () => {
      store.set('rooms/room_closed_incomplete', {
        id: 'room_closed_incomplete',
        status: 'closed',
        cleanupStatus: 'pending',
        hostUserId: 'host_1',
        currentHostUid: 'host_1',
      });
      store.set('rooms/room_closed_incomplete/messages/m1', {
        attachment: { publicId: 'nixtalk_chats/room_closed_incomplete/img2', resourceType: 'image' },
      });

      const res = await fetch(`${baseUrl}/api/rooms/close`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer valid-host_1',
        },
        body: JSON.stringify({ roomId: 'room_closed_incomplete' }),
      });

      expect(res.status).toBe(200);
      const body = await res.json();
      expect(body.cleanupStatus).toBe('completed');
      expect(body.cleanupStats.assetsDeleted).toBe(1);
      expect(store.get('rooms/room_closed_incomplete/messages/m1')).toBeUndefined();
      expect(store.get('rooms/room_closed_incomplete')?.cleanupStatus).toBe('completed');
    });

    test('Failed asset cleanup preserves message, records failed status + retry count without premature closed, and succeeds on retry', async () => {
      store.set('rooms/room_retry_1', {
        id: 'room_retry_1',
        status: 'closing',
        cleanupStatus: 'pending',
        hostUserId: 'host_1',
        currentHostUid: 'host_1',
        cleanupRetryCount: 0,
      });
      store.set('rooms/room_retry_1/messages/m_fail', {
        attachment: { publicId: 'nixtalk_chats/room_retry_1/img_retry', resourceType: 'image' },
      });

      shouldFailDestroy = true;
      const failRes = await fetch(`${baseUrl}/api/rooms/close`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer valid-host_1',
        },
        body: JSON.stringify({ roomId: 'room_retry_1' }),
      });

      expect(failRes.status).toBe(500);
      const failBody = await failRes.json();
      expect(failBody.success).toBe(false);
      expect(failBody.retryable).toBe(true);
      expect(failBody.cleanupStatus).toBe('failed');
      // Message must remain intact and room must stay 'closing' so retry works
      expect(store.get('rooms/room_retry_1/messages/m_fail')).toBeDefined();
      expect(store.get('rooms/room_retry_1')?.status).toBe('closing');
      expect(store.get('rooms/room_retry_1')?.cleanupStatus).toBe('failed');
      expect(store.get('rooms/room_retry_1')?.cleanupRetryCount).toBe(1);

      // Process retry via background worker after outage ends
      shouldFailDestroy = false;
      await appRef.locals.lifecycle.processPendingCleanups();

      expect(store.get('rooms/room_retry_1')?.status).toBe('closed');
      expect(store.get('rooms/room_retry_1')?.cleanupStatus).toBe('completed');
      expect(store.get('rooms/room_retry_1/messages/m_fail')).toBeUndefined();
    });

    test('Duplicate and concurrent /api/rooms/close requests are idempotent', async () => {
      store.set('rooms/room_dup_1', {
        id: 'room_dup_1',
        status: 'active',
        hostUserId: 'host_1',
        currentHostUid: 'host_1',
      });
      store.set('rooms/room_dup_1/messages/m1', {
        attachment: { publicId: 'nixtalk_chats/room_dup_1/dup_img', resourceType: 'image' },
      });

      const [r1, r2] = await Promise.all([
        fetch(`${baseUrl}/api/rooms/close`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer valid-host_1' },
          body: JSON.stringify({ roomId: 'room_dup_1' }),
        }),
        fetch(`${baseUrl}/api/rooms/close`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer valid-host_1' },
          body: JSON.stringify({ roomId: 'room_dup_1' }),
        }),
      ]);

      expect(r1.status).toBe(200);
      expect(r2.status).toBe(200);
      expect(destroyCalls.length).toBe(1);

      // Third call after completion short-circuits cleanly
      const r3 = await fetch(`${baseUrl}/api/rooms/close`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer valid-host_1' },
        body: JSON.stringify({ roomId: 'room_dup_1' }),
      });
      expect(r3.status).toBe(200);
      const b3 = await r3.json();
      expect(b3.alreadyCleaned).toBe(true);
      expect(destroyCalls.length).toBe(1);
    });

    test('Active populated and scheduled rooms are strictly protected from cleanup & /api/rooms/close', async () => {
      store.set('rooms/room_active_keep', {
        id: 'room_active_keep',
        status: 'active',
        cleanupStatus: 'pending', // even if stale flag present
        hostUserId: 'host_1',
        participantsCount: 3,
      });
      store.set('rooms/room_active_keep/presence/host_1', {
        uid: 'host_1',
        isOnline: true,
        lastHeartbeatAt: nowMs - 2_000,
      });
      store.set('rooms/room_scheduled_keep', {
        id: 'room_scheduled_keep',
        status: 'scheduled',
        isScheduled: true,
        cleanupStatus: 'pending',
        hostUserId: 'host_1',
        currentHostUid: 'host_1',
        participantsCount: 0,
      });

      await appRef.locals.lifecycle.processPendingCleanups();
      expect(store.get('rooms/room_active_keep')?.status).toBe('active');
      expect(store.get('rooms/room_scheduled_keep')?.status).toBe('scheduled');

      const schedCloseRes = await fetch(`${baseUrl}/api/rooms/close`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer valid-host_1' },
        body: JSON.stringify({ roomId: 'room_scheduled_keep' }),
      });
      expect(schedCloseRes.status).toBe(409);
      expect(store.get('rooms/room_scheduled_keep')?.status).toBe('scheduled');
    });

    test('Client endVoiceRoom writes closing+pending before calling /api/rooms/close and retries transient failures', async () => {
      mockUpdateDoc.mockClear();
      const origUser = auth.currentUser;
      Object.defineProperty(auth, 'currentUser', {
        configurable: true,
        value: { uid: 'host_1', getIdToken: async () => 'valid-host_1' },
      });

      const fetchMock = vi
        .fn()
        .mockResolvedValueOnce(new Response(JSON.stringify({ error: 'Temporary 503' }), { status: 503 }))
        .mockResolvedValueOnce(new Response(JSON.stringify({ success: true, cleanupStatus: 'completed' }), { status: 200 }));
      vi.stubGlobal('fetch', fetchMock);

      try {
        const { endVoiceRoom } = await import('../voiceRoomService');
        await endVoiceRoom('room_client_1');

        expect(mockUpdateDoc).toHaveBeenCalledTimes(1);
        const patchArg = mockUpdateDoc.mock.calls[0][1] as Record<string, any>;
        expect(patchArg.status).toBe('closing');
        expect(patchArg.cleanupStatus).toBe('pending');
        expect(fetchMock).toHaveBeenCalledTimes(2);
        expect(fetchMock.mock.calls[0][0]).toBe('/api/rooms/close');
      } finally {
        vi.unstubAllGlobals();
        Object.defineProperty(auth, 'currentUser', { configurable: true, value: origUser });
      }
    });
  });

  describe('Phase 2 — Regression B: Audit Cleanup & REST Fallback Parity', () => {
    test('REST fallback cleans previously closed incomplete room + malformed state with timestampValue, without closing->active/closing invalid transitions', async () => {
      let restDestroyed: string[] = [];
      const restApp = await createApp({
        skipVite: true,
        disableBackgroundWorkers: true,
        now: () => 1_760_000_000_000,
        firestore: null, // Force REST fallback
        verifyIdToken,
        destroyCloudinaryAsset: async (publicId) => {
          restDestroyed.push(publicId);
        },
      });
      const { server, baseUrl } = await startTestServer(restApp);

      const patchedBodies: Array<{ url: string; fields: Record<string, any> }> = [];
      const deletedUrls: string[] = [];

      const origFetch = globalThis.fetch;
      const mockRestFetch = vi.fn(async (input: any, init?: any) => {
        const url = String(input);
        if (!url.startsWith('https://firestore.googleapis.com/')) {
          return origFetch(input, init);
        }

        if (url.includes(':runQuery')) {
          return new Response(
            JSON.stringify([
              {
                document: {
                  name: 'projects/p/databases/d/documents/rooms/room_rest_closed',
                  fields: {
                    id: { stringValue: 'room_rest_closed' },
                    title: { stringValue: 'Closed Incomplete' },
                    hostUserId: { stringValue: 'host_1' },
                    status: { stringValue: 'closed' },
                    cleanupStatus: { stringValue: 'corrupted_unknown' }, // malformed cleanupStatus
                    lastActivityAt: { integerValue: '1759990000000' },
                  },
                },
              },
              {
                document: {
                  name: 'projects/p/databases/d/documents/rooms/room_rest_scheduled',
                  fields: {
                    id: { stringValue: 'room_rest_scheduled' },
                    title: { stringValue: 'Scheduled Session' },
                    hostUserId: { stringValue: 'host_1' },
                    status: { stringValue: 'scheduled' },
                    isScheduled: { booleanValue: true },
                  },
                },
              },
              {
                document: {
                  name: 'projects/p/databases/d/documents/rooms/room_rest_active',
                  fields: {
                    id: { stringValue: 'room_rest_active' },
                    title: { stringValue: 'Live Room' },
                    hostUserId: 'host_1',
                    hostUserId_raw: undefined,
                    status: { stringValue: 'active' },
                    participantsCount: { integerValue: '2' },
                  } as any,
                },
              },
            ].map(entry => {
              if (entry.document.fields.hostUserId === 'host_1') {
                entry.document.fields.hostUserId = { stringValue: 'host_1' } as any;
                delete (entry.document.fields as any).hostUserId_raw;
              }
              return entry;
            })),
            { status: 200 }
          );
        }

        if (url.includes('/rooms/room_rest_closed') && !url.includes('/messages') && !url.includes('/presence')) {
          if (init?.method === 'PATCH') {
            const parsed = JSON.parse(init.body);
            patchedBodies.push({ url, fields: parsed.fields || {} });
            return new Response(JSON.stringify({}), { status: 200 });
          }
          return new Response(
            JSON.stringify({
              fields: {
                id: { stringValue: 'room_rest_closed' },
                hostUserId: { stringValue: 'host_1' },
                status: { stringValue: 'closed' },
                cleanupStatus: { stringValue: 'pending' },
              },
            }),
            { status: 200 }
          );
        }

        if (url.includes('/rooms/room_rest_closed/messages?')) {
          return new Response(
            JSON.stringify({
              documents: [
                {
                  name: 'projects/p/databases/d/documents/rooms/room_rest_closed/messages/m1',
                  fields: {
                    attachment: {
                      mapValue: {
                        fields: {
                          publicId: { stringValue: 'nixtalk_chats/room_rest_closed/rest_asset_1' },
                          resourceType: { stringValue: 'image' },
                        },
                      },
                    },
                  },
                },
              ],
            }),
            { status: 200 }
          );
        }

        if (url.includes('/presence?')) {
          if (url.includes('room_rest_active')) {
            return new Response(
              JSON.stringify({
                documents: [
                  {
                    name: 'projects/p/databases/d/documents/rooms/room_rest_active/presence/host_1',
                    fields: {
                      uid: { stringValue: 'host_1' },
                      isOnline: { booleanValue: true },
                      lastHeartbeatAt: { integerValue: String(1_760_000_000_000 - 1000) },
                    },
                  },
                ],
              }),
              { status: 200 }
            );
          }
          return new Response(JSON.stringify({ documents: [] }), { status: 200 });
        }

        if (init?.method === 'DELETE') {
          deletedUrls.push(url);
          return new Response(JSON.stringify({}), { status: 200 });
        }

        return new Response(JSON.stringify({}), { status: 200 });
      });

      vi.stubGlobal('fetch', mockRestFetch);
      try {
        const res = await origFetch(`${baseUrl}/api/rooms/audit-and-cleanup-my-rooms`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer valid-host_1',
          },
        });

        expect(res.status).toBe(200);
        const body = await res.json();
        expect(body.roomsCleaned).toBe(1);
        expect(body.roomsPreserved).toBe(2);
        expect(restDestroyed).toEqual(['nixtalk_chats/room_rest_closed/rest_asset_1']);
        expect(deletedUrls.some(u => u.endsWith('/rooms/room_rest_closed/messages/m1'))).toBe(true);

        // Ensure REST patches on previously closed room NEVER set status:'closing' and ALWAYS used timestampValue for cleanedAt
        expect(patchedBodies.length).toBeGreaterThanOrEqual(2);
        for (const p of patchedBodies) {
          expect(p.fields.status).toBeUndefined();
        }
        const finalPatch = patchedBodies[patchedBodies.length - 1];
        expect(finalPatch.fields.cleanupStatus).toEqual({ stringValue: 'completed' });
        expect(finalPatch.fields.cleanedAt?.timestampValue).toBeTypeOf('string');
        expect(finalPatch.fields.cleanedAt?.stringValue).toBeUndefined();
      } finally {
        vi.unstubAllGlobals();
        await new Promise<void>((resolve) => server.close(() => resolve()));
      }
    });
  });

  describe('Phase 3, 4 & 5A — SVG UX Rejection, Error Reporting & Signed Profile Photo', () => {
    test('SVG files are rejected immediately across detectAttachmentType, uploadMediaSigned, uploadMessageAttachment, and uploadProfilePhoto before /api/media/sign', async () => {
      const svgFile = new File(['<svg xmlns="http://www.w3.org/2000/svg"></svg>'], 'icon.svg', {
        type: 'image/svg+xml',
      });
      const renamedSvg = new File(['<svg></svg>'], 'avatar.svg', { type: '' });

      const detected = detectAttachmentType(svgFile);
      expect(detected.isSupported).toBe(false);
      expect(detected.rejectionReason).toContain('SVG');

      const detectedRenamed = detectAttachmentType(renamedSvg);
      expect(detectedRenamed.isSupported).toBe(false);
      expect(detectedRenamed.rejectionReason).toContain('SVG');

      const fetchSpy = vi.fn();
      vi.stubGlobal('fetch', fetchSpy);
      try {
        await expect(uploadMediaSigned(svgFile, 'nixtalk_chats', undefined, 'room_1')).rejects.toThrow('SVG');
        await expect(uploadMessageAttachment(svgFile, 'direct_a_b')).rejects.toThrow('SVG');
        await expect(uploadProfilePhoto('uid_1', svgFile)).rejects.toThrow('SVG');
        expect(fetchSpy).not.toHaveBeenCalled();
      } finally {
        vi.unstubAllGlobals();
      }
    });

    test('uploadProfilePhoto surfaces actual backend 503 error instead of earlier Cloudinary failure and preserves photoURL', async () => {
      const origUser = auth.currentUser;
      const existingPhoto = 'https://cdn.example.com/existing-avatar.jpg';
      const userObj = {
        uid: 'uid_alice',
        photoURL: existingPhoto,
        getIdToken: async () => 'valid-uid_alice',
      };
      Object.defineProperty(auth, 'currentUser', { configurable: true, value: userObj });

      const fetchMock = vi
        .fn()
        // 1. Signed Cloudinary /api/media/sign fails (e.g. unconfigured 503)
        .mockResolvedValueOnce(
          new Response(JSON.stringify({ error: 'Cloudinary server configuration missing.' }), { status: 503 })
        )
        // 2. Backend Storage fallback returns specific 503 error
        .mockResolvedValueOnce(
          new Response(
            JSON.stringify({ error: 'Firebase Storage bucket unavailable for profile uploads.' }),
            { status: 503 }
          )
        );
      vi.stubGlobal('fetch', fetchMock);
      vi.stubGlobal(
        'FileReader',
        class MockFileReader {
          result = 'data:image/jpeg;base64,ZmFrZS1qcGctYnl0ZXM=';
          onload: ((ev: any) => void) | null = null;
          onerror: ((ev: any) => void) | null = null;
          readAsDataURL() {
            queueMicrotask(() => this.onload?.({ target: this }));
          }
        }
      );

      try {
        const jpgFile = new File(['fake-jpg-bytes'], 'avatar.jpg', { type: 'image/jpeg' });
        await expect(uploadProfilePhoto('uid_alice', jpgFile, true)).rejects.toThrow(
          'Firebase Storage bucket unavailable for profile uploads.'
        );
        expect(fetchMock).toHaveBeenCalledTimes(2);
        expect(fetchMock.mock.calls[0][0]).toBe('/api/media/sign');
        expect(fetchMock.mock.calls[1][0]).toBe('/api/upload/profile-photo');
        // Existing profile photo preserved on failure
        expect(auth.currentUser?.photoURL).toBe(existingPhoto);
      } finally {
        vi.unstubAllGlobals();
        Object.defineProperty(auth, 'currentUser', { configurable: true, value: origUser });
      }
    });

    test('/api/media/sign enforces UID-scoped nixtalk_profiles signing and blocks cross-UID / SVG / oversized uploads', async () => {
      const app = await createApp({
        skipVite: true,
        disableBackgroundWorkers: true,
        verifyIdToken,
        firestore: createTestFirestore(new Map()) as unknown as FirebaseFirestore.Firestore,
        cloudinaryConfig: {
          cloudName: 'test_cloud',
          apiKey: 'test_key',
          apiSecret: 'secret_profile_test_key',
        },
      });
      const { server, baseUrl } = await startTestServer(app);
      try {
        const crossUid = await fetch(`${baseUrl}/api/media/sign`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer valid-alice' },
          body: JSON.stringify({
            folder: 'nixtalk_profiles',
            userId: 'bob',
            fileName: 'avatar.jpg',
            mimeType: 'image/jpeg',
            fileSize: 2048,
            resourceType: 'image',
          }),
        });
        expect(crossUid.status).toBe(403);

        const svgRes = await fetch(`${baseUrl}/api/media/sign`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer valid-alice' },
          body: JSON.stringify({
            folder: 'nixtalk_profiles',
            userId: 'alice',
            fileName: 'xss.svg',
            mimeType: 'image/svg+xml',
            fileSize: 1024,
            resourceType: 'image',
          }),
        });
        expect(svgRes.status).toBe(400);

        const okRes = await fetch(`${baseUrl}/api/media/sign`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer valid-alice' },
          body: JSON.stringify({
            folder: 'nixtalk_profiles',
            userId: 'alice',
            fileName: 'avatar.webp',
            mimeType: 'image/webp',
            fileSize: 4096,
            resourceType: 'image',
          }),
        });
        expect(okRes.status).toBe(200);
        const signed = await okRes.json();
        expect(signed.folder).toBe('nixtalk_profiles/alice');
        expect(signed.signature).toBe(
          cloudinary.utils.api_sign_request(
            { folder: 'nixtalk_profiles/alice', timestamp: signed.timestamp },
            'secret_profile_test_key'
          )
        );
      } finally {
        await new Promise<void>((resolve) => server.close(() => resolve()));
      }
    });
  });

  describe('Phase 5B — Legacy Messaging & Invitation Route Hardening + Anti-Bypass Client Guard', () => {
    test('Starter Tier (firestore:null) still enforces REST privacy blocks (403) and rate limits (429) on send-direct, and client does NOT fall back on 429', async () => {
      const app = await createApp({
        skipVite: true,
        disableBackgroundWorkers: true,
        firestore: null,
        verifyIdToken,
      });
      const { server, baseUrl } = await startTestServer(app);
      const origFetch = globalThis.fetch;

      const mockedRest = vi.fn(async (input: any, init?: any) => {
        const url = String(input);
        if (!url.startsWith('https://firestore.googleapis.com/')) {
          return origFetch(input, init);
        }
        // Bob blocked Alice
        if (url.endsWith('/users/bob/blocks/alice')) {
          return new Response(JSON.stringify({ fields: { blockedUid: { stringValue: 'alice' } } }), { status: 200 });
        }
        return new Response(JSON.stringify({}), { status: 404 });
      });

      vi.stubGlobal('fetch', mockedRest);
      try {
        const blockedRes = await origFetch(`${baseUrl}/api/messages/send-direct`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer valid-alice' },
          body: JSON.stringify({ recipientUid: 'bob', content: 'Hi Bob' }),
        });
        expect(blockedRes.status).toBe(403);

        // Also check other legacy routes return 503 (never 200) when Admin DB is unavailable
        const delChatRes = await origFetch(`${baseUrl}/api/messages/delete-chat`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer valid-alice' },
          body: JSON.stringify({ conversationId: 'direct_alice_bob' }),
        });
        expect(delChatRes.status).toBe(503);
        const delChatBody = await delChatRes.json();
        expect(delChatBody.success).toBe(false);
        expect(delChatBody.delegatedToClient).toBe(true);
      } finally {
        vi.unstubAllGlobals();
        await new Promise<void>((resolve) => server.close(() => resolve()));
      }

      // Verify messagingService.sendTextMessage throws on 429 and does NOT touch client Firestore
      mockSetDoc.mockClear();
      const origUser = auth.currentUser;
      Object.defineProperty(auth, 'currentUser', {
        configurable: true,
        value: { uid: 'alice', getIdToken: async () => 'valid-alice' },
      });
      vi.stubGlobal(
        'fetch',
        vi.fn().mockResolvedValue(
          new Response(JSON.stringify({ error: 'Too many messages sent. Please slow down and try again.' }), {
            status: 429,
            headers: { 'Content-Type': 'application/json' },
          })
        )
      );

      try {
        const { sendTextMessage } = await import('../messagingService');
        await expect(
          sendTextMessage(
            'direct_alice_bob',
            { id: 'alice', uid: 'alice', displayName: 'Alice' } as any,
            'Spam test',
            'bob'
          )
        ).rejects.toThrow('Too many messages');
        expect(mockSetDoc).not.toHaveBeenCalled();
      } finally {
        vi.unstubAllGlobals();
        Object.defineProperty(auth, 'currentUser', { configurable: true, value: origUser });
      }
    });
  });

  describe('Phase 6 — Firestore Profile Photo Fallback & Serving Endpoint', () => {
    test('isStorageUnavailableUploadError distinguishes storage outages from security/validation errors', () => {
      expect(isStorageUnavailableUploadError(new Error('Cloudinary server configuration missing.'))).toBe(true);
      expect(
        isStorageUnavailableUploadError(
          new Error('Firebase Storage profile photo upload failed. Storage service is unavailable.')
        )
      ).toBe(true);
      expect(isStorageUnavailableUploadError(new Error('SVG files are not supported for security reasons.'))).toBe(
        false
      );
      expect(
        isStorageUnavailableUploadError(
          new Error('Forbidden: Profile photo can only be uploaded for your own account.')
        )
      ).toBe(false);
      expect(
        isStorageUnavailableUploadError(
          new Error('Authentication expired. Please sign in again to upload your profile photo.')
        )
      ).toBe(false);
    });

    test('uploadProfilePhotoToFirestore writes /profilePhotos/{uid} and returns /api/profile-photo/{uid} URL while rejecting SVG and cross-UID', async () => {
      mockSetDoc.mockClear();
      const origUser = auth.currentUser;
      Object.defineProperty(auth, 'currentUser', {
        configurable: true,
        value: { uid: 'uid_alice', photoURL: '', getIdToken: async () => 'valid-uid_alice' },
      });

      vi.stubGlobal(
        'FileReader',
        class MockFileReader {
          result = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/';
          onload: ((ev: any) => void) | null = null;
          onerror: ((ev: any) => void) | null = null;
          readAsDataURL() {
            queueMicrotask(() => this.onload?.({ target: this }));
          }
        }
      );

      try {
        const svgFile = new File(['<svg></svg>'], 'avatar.svg', { type: 'image/svg+xml' });
        await expect(uploadProfilePhotoToFirestore('uid_alice', svgFile)).rejects.toThrow('SVG');

        const jpgFile = new File([new Uint8Array([0xff, 0xd8, 0xff, 0xe0])], 'avatar.jpg', {
          type: 'image/jpeg',
        });
        await expect(uploadProfilePhotoToFirestore('uid_bob', jpgFile)).rejects.toThrow('Forbidden');

        const result = await uploadProfilePhotoToFirestore('uid_alice', jpgFile);
        expect(result.provider).toBe('firestore');
        expect(result.downloadURL).toMatch(/^\/api\/profile-photo\/uid_alice\?v=\d+$/);
        expect(mockSetDoc).toHaveBeenCalledTimes(1);
        const [, payload] = mockSetDoc.mock.calls[0];
        expect(payload.uid).toBe('uid_alice');
        expect(payload.mimeType).toBe('image/jpeg');
        expect(payload.dataBase64).toBe('/9j/4AAQSkZJRgABAQAAAQABAAD/');
      } finally {
        vi.unstubAllGlobals();
        Object.defineProperty(auth, 'currentUser', { configurable: true, value: origUser });
      }
    });

    test('GET /api/profile-photo/:uid serves binary JPEG securely and blocks SVG or invalid IDs', async () => {
      const jpegBytes = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46]);
      const store: DocMap = new Map([
        [
          'profilePhotos/uid_alice',
          {
            uid: 'uid_alice',
            mimeType: 'image/jpeg',
            dataBase64: jpegBytes.toString('base64'),
          },
        ],
        [
          'profilePhotos/uid_spoofed',
          {
            uid: 'uid_spoofed',
            mimeType: 'image/png',
            dataBase64: Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"></svg>').toString('base64'),
          },
        ],
      ]);

      const app = await createApp({
        skipVite: true,
        disableBackgroundWorkers: true,
        verifyIdToken,
        firestore: createTestFirestore(store) as unknown as FirebaseFirestore.Firestore,
      });
      const { server, baseUrl } = await startTestServer(app);
      try {
        const okRes = await fetch(`${baseUrl}/api/profile-photo/uid_alice`);
        expect(okRes.status).toBe(200);
        expect(okRes.headers.get('content-type')).toContain('image/jpeg');
        expect(okRes.headers.get('x-content-type-options')).toBe('nosniff');
        const bodyBuf = Buffer.from(await okRes.arrayBuffer());
        expect(bodyBuf.equals(jpegBytes)).toBe(true);

        const missingRes = await fetch(`${baseUrl}/api/profile-photo/uid_nobody`);
        expect(missingRes.status).toBe(404);

        const invalidIdRes = await fetch(`${baseUrl}/api/profile-photo/bad$id!`);
        expect(invalidIdRes.status).toBe(400);

        const svgSpoofRes = await fetch(`${baseUrl}/api/profile-photo/uid_spoofed`);
        expect(svgSpoofRes.status).toBe(400);
      } finally {
        await new Promise<void>((resolve) => server.close(() => resolve()));
      }
    });
  });

  describe('Phase 7 — Server Direct Message Sending with Disappearing OFF & Residual Temporary Sessions', () => {
    test('/api/messages/send-direct allows sending when retentionMode is saved or unset even if an ended temporarySession exists, and blocks only temporary_messages + ended session', async () => {
      const store: DocMap = new Map([
        ['users/alice', { uid: 'alice', displayName: 'Alice', messagePrivacy: 'everyone' }],
        ['users/bob', { uid: 'bob', displayName: 'Bob', messagePrivacy: 'everyone' }],
        [
          'conversations/direct_alice_bob',
          {
            id: 'direct_alice_bob',
            isGroup: false,
            participantUids: ['alice', 'bob'],
            retentionMode: undefined,
            temporarySession: {
              id: 'sess_legacy',
              status: 'ended',
              startedBy: 'alice',
              startedAt: 1_700_000_000_000,
              endsAt: 1_700_000_600_000,
              durationMinutes: 10,
            },
          },
        ],
      ]);

      const app = await createApp({
        skipVite: true,
        disableBackgroundWorkers: true,
        now: () => 1_760_000_000_000,
        verifyIdToken,
        firestore: createTestFirestore(store) as unknown as FirebaseFirestore.Firestore,
      });
      const { server, baseUrl } = await startTestServer(app);
      try {
        // 1. Legacy unset retentionMode + ended session -> allowed (200), no expiresAt
        const legacyRes = await fetch(`${baseUrl}/api/messages/send-direct`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer valid-alice' },
          body: JSON.stringify({ recipientUid: 'bob', content: 'Hello in unset retentionMode' }),
        });
        expect(legacyRes.status).toBe(200);
        const legacyBody = await legacyRes.json();
        expect(legacyBody.success).toBe(true);
        expect(legacyBody.expiresAt).toBeNull();

        // 2. Explicit saved retentionMode + ended session -> allowed (200)
        store.set('conversations/direct_alice_bob', {
          ...store.get('conversations/direct_alice_bob'),
          retentionMode: 'saved',
          retentionMinutes: null,
        });
        const savedRes = await fetch(`${baseUrl}/api/messages/send-direct`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer valid-alice' },
          body: JSON.stringify({ recipientUid: 'bob', content: 'Hello in saved mode' }),
        });
        expect(savedRes.status).toBe(200);
        const savedBody = await savedRes.json();
        expect(savedBody.expiresAt).toBeNull();

        // 3. Explicit temporary_messages retentionMode + ended session -> blocked (403 sessionLocked)
        store.set('conversations/direct_alice_bob', {
          ...store.get('conversations/direct_alice_bob'),
          retentionMode: 'temporary_messages',
          retentionMinutes: 60,
        });
        const lockedRes = await fetch(`${baseUrl}/api/messages/send-direct`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer valid-alice' },
          body: JSON.stringify({ recipientUid: 'bob', content: 'Blocked while temp session ended' }),
        });
        expect(lockedRes.status).toBe(403);
        const lockedBody = await lockedRes.json();
        expect(lockedBody.sessionLocked).toBe(true);
      } finally {
        await new Promise<void>((resolve) => server.close(() => resolve()));
      }
    });
  });
});
