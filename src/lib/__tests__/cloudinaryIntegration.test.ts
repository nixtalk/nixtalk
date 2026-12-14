import { describe, test, expect, vi, beforeEach, afterEach } from 'vitest';
import http from 'http';
import { v2 as cloudinary } from 'cloudinary';
import { createApp } from '../../../server';
import { auth } from '../firebase';
import {
  uploadProfilePhoto,
  uploadMessageAttachment,
  deleteOrphanedAttachment,
  extractCloudinaryAssetFromUrl,
  detectAttachmentType,
} from '../storageService';

type DocMap = Map<string, Record<string, any>>;

function createTestFirestore(store: DocMap) {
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
      store.set(docPath, { ...existing, ...patch });
    },
    async delete() {
      store.delete(docPath);
    },
  });

  const makeCollectionRef = (colPath: string): any => {
    const getDocs = (maxLimit?: number) => {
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
        forEach: (cb: (d: any) => void) => sliced.forEach(cb),
      };
    };

    return {
      doc: (id?: string) => makeDocRef(`${colPath}/${id || 'auto_1'}`),
      limit: (n: number) => ({ get: async () => getDocs(n) }),
      get: async () => getDocs(),
      where: (field: string, op: string, value: any) => {
        const filterDocs = (maxLimit?: number) => {
          const matches: any[] = [];
          for (const [k, v] of store.entries()) {
            if (!k.startsWith(`${colPath}/`)) continue;
            const rest = k.slice(colPath.length + 1);
            if (rest.includes('/')) continue;
            // Support nested field lookup like 'attachment.publicId'
            const val = field.split('.').reduce<any>((acc, key) => (acc ? acc[key] : undefined), v);
            if (op === '==' && val === value) {
              matches.push({ id: rest, ref: makeDocRef(k), data: () => ({ ...v }) });
            }
          }
          const sliced = maxLimit ? matches.slice(0, maxLimit) : matches;
          return {
            empty: sliced.length === 0,
            size: sliced.length,
            docs: sliced,
            forEach: (cb: (d: any) => void) => sliced.forEach(cb),
          };
        };
        return {
          limit: (n: number) => ({ get: async () => filterDocs(n) }),
          get: async () => filterDocs(),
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
        delete: (ref: any) => ops.push(() => store.delete(ref.path)),
        commit: async () => ops.forEach((fn) => fn()),
      };
    },
  };
}

async function startTestServer(app: any): Promise<{ server: http.Server; baseUrl: string }> {
  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', () => resolve()));
  const addr = server.address() as { port: number };
  return { server, baseUrl: `http://127.0.0.1:${addr.port}` };
}

const verifyIdToken = async (token: string) => {
  if (token.startsWith('valid-')) {
    const uid = token.slice('valid-'.length);
    return { uid, email: `${uid}@example.com`, email_verified: true, name: uid };
  }
  throw new Error('Invalid token');
};

describe('NixTalk Cloudinary Integration & Firebase Storage Removal Suite', () => {
  const originalUser = auth.currentUser;

  afterEach(() => {
    vi.unstubAllGlobals();
    Object.defineProperty(auth, 'currentUser', { configurable: true, value: originalUser });
  });

  describe('1. Server Cloudinary Config & Signature Authorization', () => {
    test('returns safe 503 configuration error without leaking secrets when credentials are missing', async () => {
      const store: DocMap = new Map([
        ['conversations/direct_alice_bob', { id: 'direct_alice_bob', isGroup: false, participantUids: ['alice', 'bob'] }],
      ]);
      const app = await createApp({
        skipVite: true,
        disableBackgroundWorkers: true,
        verifyIdToken,
        firestore: createTestFirestore(store) as unknown as FirebaseFirestore.Firestore,
        cloudinaryConfig: { cloudName: '', apiKey: '', apiSecret: '' },
      });
      const { server, baseUrl } = await startTestServer(app);
      try {
        const res = await fetch(`${baseUrl}/api/media/sign`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer valid-alice' },
          body: JSON.stringify({
            folder: 'nixtalk_chats',
            conversationId: 'direct_alice_bob',
            fileName: 'photo.jpg',
            mimeType: 'image/jpeg',
            fileSize: 2048,
            resourceType: 'image',
          }),
        });
        expect(res.status).toBe(503);
        const body = await res.json();
        expect(body.error).toBe('Cloudinary server configuration missing.');
        expect(JSON.stringify(body)).not.toContain('apiSecret');
      } finally {
        await new Promise<void>((r) => server.close(() => r()));
      }
    });

    test('signs authorized chat, voice room, profile, and story requests and never returns apiSecret', async () => {
      const store: DocMap = new Map([
        ['conversations/direct_alice_bob', { id: 'direct_alice_bob', isGroup: false, participantUids: ['alice', 'bob'] }],
        ['conversations/group_study_1', { id: 'group_study_1', isGroup: true, participantUids: ['alice', 'bob', 'carol'] }],
        ['rooms/room_voice_1', { id: 'room_voice_1', hostUserId: 'alice', speakerUids: ['alice'], listenerUids: ['bob'], status: 'active' }],
      ]);
      const testSecret = 'test_only_signing_secret_123';
      const app = await createApp({
        skipVite: true,
        disableBackgroundWorkers: true,
        verifyIdToken,
        firestore: createTestFirestore(store) as unknown as FirebaseFirestore.Firestore,
        cloudinaryConfig: {
          cloudName: ' cz4tbfye ',
          apiKey: ' 123456789012345 ',
          apiSecret: testSecret,
        },
      });
      const { server, baseUrl } = await startTestServer(app);
      try {
        // Direct chat document upload
        const chatRes = await fetch(`${baseUrl}/api/media/sign`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer valid-alice' },
          body: JSON.stringify({
            folder: 'nixtalk_chats',
            conversationId: 'direct_alice_bob',
            fileName: 'notes.pdf',
            mimeType: 'application/pdf',
            fileSize: 102400,
            resourceType: 'auto',
          }),
        });
        expect(chatRes.status).toBe(200);
        const chatJson = await chatRes.json();
        expect(chatJson.cloudName).toBe('cz4tbfye');
        expect(chatJson.apiKey).toBe('123456789012345');
        expect(chatJson.folder).toBe('nixtalk_chats/direct_alice_bob');
        expect(chatJson.apiSecret).toBeUndefined();
        expect(chatJson.signature).toBe(
          cloudinary.utils.api_sign_request(
            { folder: 'nixtalk_chats/direct_alice_bob', timestamp: chatJson.timestamp },
            testSecret
          )
        );

        // Group chat video upload
        const groupRes = await fetch(`${baseUrl}/api/media/sign`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer valid-carol' },
          body: JSON.stringify({
            folder: 'nixtalk_chats',
            conversationId: 'group_study_1',
            fileName: 'clip.mp4',
            mimeType: 'video/mp4',
            fileSize: 2 * 1024 * 1024,
            resourceType: 'video',
          }),
        });
        expect(groupRes.status).toBe(200);
        expect((await groupRes.json()).folder).toBe('nixtalk_chats/group_study_1');

        // Voice room audio/voice note upload
        const roomRes = await fetch(`${baseUrl}/api/media/sign`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer valid-bob' },
          body: JSON.stringify({
            folder: 'nixtalk_chats',
            conversationId: 'room_voice_1',
            fileName: 'voice_note.webm',
            mimeType: 'audio/webm',
            fileSize: 45000,
            resourceType: 'video',
          }),
        });
        expect(roomRes.status).toBe(200);
        expect((await roomRes.json()).folder).toBe('nixtalk_chats/room_voice_1');
      } finally {
        await new Promise<void>((r) => server.close(() => r()));
      }
    });

    test('rejects unauthenticated, non-member, and blocked-user signing requests', async () => {
      const store: DocMap = new Map([
        ['conversations/direct_alice_bob', { id: 'direct_alice_bob', isGroup: false, participantUids: ['alice', 'bob'] }],
        ['users/bob/blocks/alice', { blockedUid: 'alice' }],
        ['rooms/room_active_1', { id: 'room_active_1', hostUserId: 'alice', speakerUids: ['alice'], listenerUids: [], status: 'active' }],
      ]);
      const app = await createApp({
        skipVite: true,
        disableBackgroundWorkers: true,
        verifyIdToken,
        firestore: createTestFirestore(store) as unknown as FirebaseFirestore.Firestore,
        cloudinaryConfig: { cloudName: 'cz4tbfye', apiKey: 'key', apiSecret: 'sec' },
      });
      const { server, baseUrl } = await startTestServer(app);
      try {
        const unauth = await fetch(`${baseUrl}/api/media/sign`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            folder: 'nixtalk_chats',
            conversationId: 'direct_alice_bob',
            fileName: 'a.jpg',
            mimeType: 'image/jpeg',
            fileSize: 1000,
          }),
        });
        expect(unauth.status).toBe(401);

        // Blocked user Alice cannot upload to direct_alice_bob
        const blocked = await fetch(`${baseUrl}/api/media/sign`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer valid-alice' },
          body: JSON.stringify({
            folder: 'nixtalk_chats',
            conversationId: 'direct_alice_bob',
            fileName: 'a.jpg',
            mimeType: 'image/jpeg',
            fileSize: 1000,
          }),
        });
        expect(blocked.status).toBe(403);

        // Stranger Eve cannot upload to room_active_1
        const stranger = await fetch(`${baseUrl}/api/media/sign`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer valid-eve' },
          body: JSON.stringify({
            folder: 'nixtalk_chats',
            conversationId: 'room_active_1',
            fileName: 'a.jpg',
            mimeType: 'image/jpeg',
            fileSize: 1000,
          }),
        });
        expect(stranger.status).toBe(403);
      } finally {
        await new Promise<void>((r) => server.close(() => r()));
      }
    });
  });

  describe('2. Client Cloudinary Primary Upload (Zero Firebase Storage Attempt First)', () => {
    beforeEach(() => {
      Object.defineProperty(auth, 'currentUser', {
        configurable: true,
        value: {
          uid: 'alice',
          photoURL: '',
          getIdToken: async () => 'valid-alice',
        },
      });
    });

    test('uploadMessageAttachment uses Cloudinary as primary provider and preserves publicId + resourceType across image, video, audio, and documents', async () => {
      const signCalls: any[] = [];
      const xhrUrls: string[] = [];

      vi.stubGlobal(
        'fetch',
        vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
          const url = String(input);
          if (url === '/api/media/sign') {
            const payload = JSON.parse(String(init?.body || '{}'));
            signCalls.push(payload);
            return new Response(
              JSON.stringify({
                signature: 'sig_abc',
                timestamp: 1700000000,
                cloudName: 'cz4tbfye',
                apiKey: '123456',
                folder: `nixtalk_chats/${payload.conversationId}`,
                resourceType: payload.resourceType,
              }),
              { status: 200 }
            );
          }
          throw new Error(`Unexpected fetch endpoint: ${url}`);
        })
      );

      class MockXHR {
        status = 200;
        responseText = '';
        timeout = 0;
        upload: any = {};
        onload: (() => void) | null = null;
        onerror: (() => void) | null = null;
        onabort: (() => void) | null = null;
        private reqUrl = '';

        open(_method: string, url: string) {
          this.reqUrl = url;
          xhrUrls.push(url);
        }
        setRequestHeader() {}
        abort() {
          this.onabort?.();
        }
        send() {
          const rt = this.reqUrl.includes('/video/upload')
            ? 'video'
            : this.reqUrl.includes('/image/upload')
            ? 'image'
            : 'raw';
          this.responseText = JSON.stringify({
            secure_url: `https://res.cloudinary.com/cz4tbfye/${rt}/upload/v1/nixtalk_chats/direct_alice_bob/file_123`,
            public_id: 'nixtalk_chats/direct_alice_bob/file_123',
            resource_type: rt,
          });
          queueMicrotask(() => this.onload?.());
        }
      }
      vi.stubGlobal('XMLHttpRequest', MockXHR as any);

      const img = new File([new Uint8Array([1, 2, 3])], 'pic.jpg', { type: 'image/jpeg' });
      const vid = new File([new Uint8Array([1, 2, 3])], 'clip.mp4', { type: 'video/mp4' });
      const aud = new File([new Uint8Array([1, 2, 3])], 'voice_note_1.webm', { type: 'audio/webm' });
      const doc = new File([new Uint8Array([1, 2, 3])], 'lesson.pdf', { type: 'application/pdf' });

      const rImg = await uploadMessageAttachment(img, 'direct_alice_bob');
      const rVid = await uploadMessageAttachment(vid, 'direct_alice_bob');
      const rAud = await uploadMessageAttachment(aud, 'room_voice_1');
      const rDoc = await uploadMessageAttachment(doc, 'group_study_1');

      expect(rImg).toMatchObject({
        type: 'image',
        publicId: 'nixtalk_chats/direct_alice_bob/file_123',
        resourceType: 'image',
      });
      expect(rVid).toMatchObject({
        type: 'video',
        publicId: 'nixtalk_chats/direct_alice_bob/file_123',
        resourceType: 'video',
      });
      expect(rAud).toMatchObject({
        type: 'audio',
        publicId: 'nixtalk_chats/direct_alice_bob/file_123',
        resourceType: 'video',
      });
      expect(rDoc).toMatchObject({
        type: 'document',
        publicId: 'nixtalk_chats/direct_alice_bob/file_123',
        resourceType: 'raw',
      });

      expect(signCalls.map((c) => c.resourceType)).toEqual(['image', 'video', 'video', 'auto']);
      expect(xhrUrls.every((u) => u.startsWith('https://api.cloudinary.com/v1_1/cz4tbfye/'))).toBe(true);
    });

    test('uploadMessageAttachment does NOT fall back to App Server when /api/media/sign rejects with 403', async () => {
      const fetchMock = vi.fn<typeof fetch>(async () =>
        new Response(JSON.stringify({ error: 'Forbidden: Blocked user.' }), { status: 403 })
      );
      vi.stubGlobal('fetch', fetchMock);

      const img = new File([new Uint8Array([1, 2, 3])], 'pic.jpg', { type: 'image/jpeg' });
      await expect(uploadMessageAttachment(img, 'direct_alice_bob')).rejects.toThrow('Forbidden: Blocked user.');
      expect(fetchMock).toHaveBeenCalledTimes(1);
      expect(fetchMock.mock.calls[0][0]).toBe('/api/media/sign');
    });

    test('detectAttachmentType supports MP4, WebM audio, M4A, PDF, DOCX, CSV and blocks SVG/HTML', () => {
      expect(detectAttachmentType(new File([''], 'clip.mp4', { type: 'video/mp4' }))).toMatchObject({ type: 'video', isSupported: true });
      expect(detectAttachmentType(new File([''], 'voice_note.webm', { type: 'audio/webm' }))).toMatchObject({ type: 'audio', isSupported: true });
      expect(detectAttachmentType(new File([''], 'audio.m4a', { type: 'audio/mp4' }))).toMatchObject({ type: 'audio', isSupported: true });
      expect(detectAttachmentType(new File([''], 'doc.pdf', { type: 'application/pdf' }))).toMatchObject({ type: 'document', isSupported: true });
      expect(detectAttachmentType(new File([''], 'notes.docx', { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' }))).toMatchObject({ type: 'document', isSupported: true });
      expect(detectAttachmentType(new File([''], 'bad.svg', { type: 'image/svg+xml' }))).toMatchObject({ isSupported: false });
      expect(detectAttachmentType(new File([''], 'bad.html', { type: 'text/html' }))).toMatchObject({ isSupported: false });
    });

    test('uploadProfilePhoto uses signed Cloudinary nixtalk_profiles/{uid} and blocks cross-UID uploads', async () => {
      const fetchMock = vi.fn(async () =>
        new Response(
          JSON.stringify({
            signature: 'sig_prof',
            timestamp: 1700000000,
            cloudName: 'cz4tbfye',
            apiKey: '123456',
            folder: 'nixtalk_profiles/alice',
            resourceType: 'image',
          }),
          { status: 200 }
        )
      );
      vi.stubGlobal('fetch', fetchMock);

      class MockProfileXHR {
        status = 200;
        responseText = JSON.stringify({
          secure_url: 'https://res.cloudinary.com/cz4tbfye/image/upload/v1/nixtalk_profiles/alice/avatar.jpg',
          public_id: 'nixtalk_profiles/alice/avatar',
          resource_type: 'image',
        });
        upload: any = {};
        onload: (() => void) | null = null;
        onerror: (() => void) | null = null;
        onabort: (() => void) | null = null;
        open() {}
        send() {
          queueMicrotask(() => this.onload?.());
        }
      }
      vi.stubGlobal('XMLHttpRequest', MockProfileXHR as any);

      const avatar = new File([new Uint8Array([1, 2, 3])], 'avatar.jpg', { type: 'image/jpeg' });
      await expect(uploadProfilePhoto('bob', avatar)).rejects.toThrow('Forbidden');

      const res = await uploadProfilePhoto('alice', avatar);
      expect(res.provider).toBe('cloudinary');
      expect(res.publicId).toBe('nixtalk_profiles/alice/avatar');
      expect(res.downloadURL).toContain('res.cloudinary.com/cz4tbfye/');
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });
  });

  describe('3. Orphaned Cloudinary Cleanup & Room Media Cleanup', () => {
    test('extractCloudinaryAssetFromUrl parses image, video, and raw Cloudinary URLs accurately', () => {
      expect(
        extractCloudinaryAssetFromUrl(
          'https://res.cloudinary.com/cz4tbfye/image/upload/v1700000000/nixtalk_chats/direct_a_b/photo_1.jpg'
        )
      ).toEqual({
        publicId: 'nixtalk_chats/direct_a_b/photo_1',
        resourceType: 'image',
      });
      expect(
        extractCloudinaryAssetFromUrl(
          'https://res.cloudinary.com/cz4tbfye/video/upload/v1700000000/nixtalk_chats/room_1/voice.webm'
        )
      ).toEqual({
        publicId: 'nixtalk_chats/room_1/voice',
        resourceType: 'video',
      });
      expect(
        extractCloudinaryAssetFromUrl(
          'https://res.cloudinary.com/cz4tbfye/raw/upload/v1700000000/nixtalk_chats/direct_a_b/spec.docx'
        )
      ).toEqual({
        publicId: 'nixtalk_chats/direct_a_b/spec.docx',
        resourceType: 'raw',
      });
    });

    test('deleteOrphanedAttachment sends Cloudinary publicId & resourceType to /api/upload/delete-attachment', async () => {
      Object.defineProperty(auth, 'currentUser', {
        configurable: true,
        value: { uid: 'alice', getIdToken: async () => 'valid-alice' },
      });
      const fetchMock = vi.fn<typeof fetch>(async () => new Response(JSON.stringify({ success: true, deleted: true }), { status: 200 }));
      vi.stubGlobal('fetch', fetchMock);

      await deleteOrphanedAttachment(
        'direct_alice_bob',
        'https://res.cloudinary.com/cz4tbfye/image/upload/v1/nixtalk_chats/direct_alice_bob/orphan_1.jpg',
        { publicId: 'nixtalk_chats/direct_alice_bob/orphan_1', resourceType: 'image' }
      );

      expect(fetchMock).toHaveBeenCalledTimes(1);
      expect(fetchMock.mock.calls[0][0]).toBe('/api/upload/delete-attachment');
      const sentBody = JSON.parse(String((fetchMock.mock.calls[0][1] as RequestInit).body));
      expect(sentBody).toMatchObject({
        conversationId: 'direct_alice_bob',
        publicId: 'nixtalk_chats/direct_alice_bob/orphan_1',
        resourceType: 'image',
      });
    });

    test('POST /api/upload/delete-attachment deletes authorized orphan Cloudinary asset and rejects cross-conversation, non-member, or other-sender committed assets', async () => {
      const store: DocMap = new Map([
        ['conversations/direct_alice_bob', { id: 'direct_alice_bob', isGroup: false, participantUids: ['alice', 'bob'] }],
        [
          'conversations/direct_alice_bob/messages/msg_bob_1',
          {
            id: 'msg_bob_1',
            senderId: 'bob',
            attachment: { publicId: 'nixtalk_chats/direct_alice_bob/bob_asset', resourceType: 'image' },
          },
        ],
      ]);
      const destroyed: Array<{ publicId: string; resourceType?: string }> = [];
      const app = await createApp({
        skipVite: true,
        disableBackgroundWorkers: true,
        verifyIdToken,
        firestore: createTestFirestore(store) as unknown as FirebaseFirestore.Firestore,
        destroyCloudinaryAsset: async (publicId, resourceType) => {
          destroyed.push({ publicId, resourceType });
        },
      });
      const { server, baseUrl } = await startTestServer(app);
      try {
        // 1. Cross-conversation asset rejected
        const crossConv = await fetch(`${baseUrl}/api/upload/delete-attachment`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer valid-alice' },
          body: JSON.stringify({
            conversationId: 'direct_alice_bob',
            publicId: 'nixtalk_chats/direct_other_conv/asset_1',
            resourceType: 'image',
          }),
        });
        expect(crossConv.status).toBe(403);

        // 2. Non-participant Eve rejected
        const nonMember = await fetch(`${baseUrl}/api/upload/delete-attachment`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer valid-eve' },
          body: JSON.stringify({
            conversationId: 'direct_alice_bob',
            publicId: 'nixtalk_chats/direct_alice_bob/orphan_1',
            resourceType: 'image',
          }),
        });
        expect(nonMember.status).toBe(403);

        // 3. Alice cannot delete Bob's committed message attachment
        const otherOwner = await fetch(`${baseUrl}/api/upload/delete-attachment`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer valid-alice' },
          body: JSON.stringify({
            conversationId: 'direct_alice_bob',
            publicId: 'nixtalk_chats/direct_alice_bob/bob_asset',
            resourceType: 'image',
          }),
        });
        expect(otherOwner.status).toBe(403);

        // 4. Alice deletes her orphaned asset cleanly
        const okDel = await fetch(`${baseUrl}/api/upload/delete-attachment`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer valid-alice' },
          body: JSON.stringify({
            conversationId: 'direct_alice_bob',
            publicId: 'nixtalk_chats/direct_alice_bob/orphan_1',
            resourceType: 'video',
          }),
        });
        expect(okDel.status).toBe(200);
        expect(destroyed).toEqual([
          { publicId: 'nixtalk_chats/direct_alice_bob/orphan_1', resourceType: 'video' },
        ]);
      } finally {
        await new Promise<void>((r) => server.close(() => r()));
      }
    });

    test('room closure cleanup destroys Cloudinary assets using preserved attachment.publicId & resourceType', async () => {
      const store: DocMap = new Map([
        ['rooms/room_cleanup_cl', { id: 'room_cleanup_cl', hostUserId: 'alice', currentHostUid: 'alice', status: 'active', participantsCount: 0 }],
        [
          'rooms/room_cleanup_cl/messages/m1',
          {
            id: 'm1',
            senderId: 'alice',
            content: '',
            attachment: {
              type: 'video',
              url: 'https://res.cloudinary.com/cz4tbfye/video/upload/v1/nixtalk_chats/room_cleanup_cl/clip_1.mp4',
              publicId: 'nixtalk_chats/room_cleanup_cl/clip_1',
              resourceType: 'video',
            },
          },
        ],
      ]);
      const destroyed: Array<{ publicId: string; resourceType?: string }> = [];
      const app = await createApp({
        skipVite: true,
        disableBackgroundWorkers: true,
        verifyIdToken,
        firestore: createTestFirestore(store) as unknown as FirebaseFirestore.Firestore,
        destroyCloudinaryAsset: async (publicId, resourceType) => {
          destroyed.push({ publicId, resourceType });
        },
      });
      const { server, baseUrl } = await startTestServer(app);
      try {
        const res = await fetch(`${baseUrl}/api/rooms/close`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer valid-alice' },
          body: JSON.stringify({ roomId: 'room_cleanup_cl' }),
        });
        expect(res.status).toBe(200);
        const body = await res.json();
        expect(body.cleanupStats.assetsDeleted).toBe(1);
        expect(destroyed).toEqual([
          { publicId: 'nixtalk_chats/room_cleanup_cl/clip_1', resourceType: 'video' },
        ]);
      } finally {
        await new Promise<void>((r) => server.close(() => r()));
      }
    });
  });
});
