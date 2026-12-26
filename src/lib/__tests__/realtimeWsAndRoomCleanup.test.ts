import { describe, test, expect, beforeAll, afterAll, beforeEach } from 'vitest';
import http from 'http';
import { WebSocket } from 'ws';
import { createApp } from '../../../server';

type DocMap = Map<string, Record<string, any>>;

function createFakeFirestore(store: DocMap) {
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
    const queryResults = (maxLimit?: number) => {
      const matches: Array<{ id: string; ref: any; data: () => Record<string, any> }> = [];
      for (const [k, v] of store.entries()) {
        if (!k.startsWith(`${colPath}/`)) continue;
        const rest = k.slice(colPath.length + 1);
        if (rest.includes('/')) continue;
        matches.push({ id: rest, ref: makeDocRef(k), data: () => ({ ...v }) });
      }
      const sliced = maxLimit ? matches.slice(0, maxLimit) : matches;
      return {
        empty: sliced.length === 0,
        size: sliced.length,
        docs: sliced,
      };
    };

    return {
      doc(id?: string) {
        const docId = id || `auto_${Math.random().toString(36).slice(2, 10)}`;
        return makeDocRef(`${colPath}/${docId}`);
      },
      async add(data: Record<string, any>) {
        const docId = `auto_${Math.random().toString(36).slice(2, 10)}`;
        store.set(`${colPath}/${docId}`, { ...data });
        return makeDocRef(`${colPath}/${docId}`);
      },
      limit(n: number) {
        return {
          async get() {
            return queryResults(n);
          },
        };
      },
      async get() {
        return queryResults();
      },
      where(field: string, op: string, value: any) {
        const runFilter = (maxLimit?: number) => {
          const matches: Array<{ id: string; ref: any; data: () => Record<string, any> }> = [];
          for (const [k, v] of store.entries()) {
            if (!k.startsWith(`${colPath}/`)) continue;
            const rest = k.slice(colPath.length + 1);
            if (rest.includes('/')) continue;
            if (op === '==' && v[field] === value) {
              matches.push({ id: rest, ref: makeDocRef(k), data: () => ({ ...v }) });
            }
          }
          const sliced = maxLimit ? matches.slice(0, maxLimit) : matches;
          return {
            empty: sliced.length === 0,
            size: sliced.length,
            docs: sliced,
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
    batch() {
      const ops: Array<() => void> = [];
      return {
        delete(ref: any) {
          ops.push(() => store.delete(ref.path));
        },
        update(ref: any, patch: Record<string, any>) {
          ops.push(() => {
            const existing = store.get(ref.path) || {};
            store.set(ref.path, { ...existing, ...patch });
          });
        },
        async commit() {
          for (const fn of ops) fn();
        },
      };
    },
  };
}

class TestWsClient {
  public ws: WebSocket;
  private messages: any[] = [];
  private waiters: Array<{ predicate: (m: any) => boolean; resolve: (m: any) => void; timer: any }> = [];

  constructor(url: string) {
    this.ws = new WebSocket(url);
    this.ws.on('message', raw => {
      try {
        const parsed = JSON.parse(String(raw));
        const idx = this.waiters.findIndex(w => w.predicate(parsed));
        if (idx >= 0) {
          const [w] = this.waiters.splice(idx, 1);
          clearTimeout(w.timer);
          w.resolve(parsed);
        } else {
          this.messages.push(parsed);
        }
      } catch {
        // ignore non-json
      }
    });
  }

  async waitOpen(): Promise<void> {
    if (this.ws.readyState === WebSocket.OPEN) return;
    await new Promise<void>((resolve, reject) => {
      this.ws.once('open', () => resolve());
      this.ws.once('error', reject);
    });
  }

  send(payload: any): void {
    this.ws.send(JSON.stringify(payload));
  }

  async nextMessage(predicate: (m: any) => boolean, timeoutMs = 2000): Promise<any> {
    const existingIdx = this.messages.findIndex(predicate);
    if (existingIdx >= 0) {
      return this.messages.splice(existingIdx, 1)[0];
    }
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        const i = this.waiters.findIndex(w => w.timer === timer);
        if (i >= 0) this.waiters.splice(i, 1);
        reject(new Error('Timed out waiting for WebSocket message'));
      }, timeoutMs);
      this.waiters.push({ predicate, resolve, timer });
    });
  }

  async close(): Promise<void> {
    if (this.ws.readyState === WebSocket.CLOSED) return;
    await new Promise<void>(resolve => {
      this.ws.once('close', () => resolve());
      this.ws.close();
    });
  }
}

async function connectAndAuthWs(wsUrl: string, token: string): Promise<TestWsClient> {
  const client = new TestWsClient(wsUrl);
  await client.waitOpen();
  client.send({ type: 'auth', idToken: token });
  const ack = await client.nextMessage(m => m.type === 'auth_ok');
  expect(ack.uid).toBeTruthy();
  return client;
}

describe('Real-Time WebSocket Signaling & Abandoned Room Cleanup', () => {
  let server: http.Server;
  let wsController: { close: () => Promise<void> } | null = null;
  let baseUrl = '';
  let wsUrl = '';
  const store: DocMap = new Map();

  beforeAll(async () => {
    const app = await createApp({
      firestore: createFakeFirestore(store) as any,
      skipVite: true,
      roomDisconnectGraceMs: 60,
      verifyIdToken: async token => {
        if (token === 'token_alice') return { uid: 'alice_uid', name: 'Alice', email_verified: true };
        if (token === 'token_bob') return { uid: 'bob_uid', name: 'Bob', email_verified: true };
        throw new Error('Unauthorized');
      },
    });

    await new Promise<void>(resolve => {
      server = app.listen(0, '127.0.0.1', () => {
        const addr = server.address();
        if (addr && typeof addr === 'object') {
          baseUrl = `http://127.0.0.1:${addr.port}`;
          wsUrl = `ws://127.0.0.1:${addr.port}/ws`;
        }
        wsController = app.locals.attachRealtimeWs(server, { disconnectGraceMs: 60 });
        resolve();
      });
    });
  });

  beforeEach(() => {
    store.clear();
  });

  afterAll(async () => {
    await wsController?.close().catch(() => {});
    await new Promise<void>(resolve => server?.close(() => resolve()));
  });

  test('POST /api/rooms/beacon-leave enforces Firebase auth and immediately closes an abandoned empty room from sendBeacon text/plain payload', async () => {
    store.set('rooms/room_beacon_empty', {
      id: 'room_beacon_empty',
      hostUserId: 'alice_uid',
      currentHostUid: 'alice_uid',
      status: 'active',
      speakerUids: ['alice_uid'],
      listenerUids: [],
      participantsCount: 1,
      participantsMeta: { alice_uid: { uid: 'alice_uid', role: 'host' } },
    });

    const unauthRes = await fetch(`${baseUrl}/api/rooms/beacon-leave`, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify({ roomId: 'room_beacon_empty', idToken: 'bad_token' }),
    });
    expect(unauthRes.status).toBe(401);

    const res = await fetch(`${baseUrl}/api/rooms/beacon-leave`, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      body: JSON.stringify({ roomId: 'room_beacon_empty', idToken: 'token_alice' }),
    });
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.success).toBe(true);
    expect(json.closed).toBe(true);

    const updated = store.get('rooms/room_beacon_empty');
    expect(updated?.status).toBe('closed');
    expect(updated?.cleanupStatus).toBe('completed');
    expect(updated?.participantsCount).toBe(0);
  });

  test('Abrupt WebSocket disconnect closes an empty non-scheduled room after grace timeout while preserving active populated rooms', async () => {
    store.set('rooms/room_abrupt_solo', {
      id: 'room_abrupt_solo',
      hostUserId: 'alice_uid',
      currentHostUid: 'alice_uid',
      status: 'active',
      speakerUids: ['alice_uid'],
      listenerUids: [],
      participantsCount: 1,
      participantsMeta: { alice_uid: { uid: 'alice_uid', role: 'host' } },
    });

    store.set('rooms/room_scheduled_keep', {
      id: 'room_scheduled_keep',
      hostUserId: 'alice_uid',
      status: 'scheduled',
      isScheduled: true,
      speakerUids: ['alice_uid'],
      listenerUids: [],
      participantsCount: 1,
    });

    const alice = await connectAndAuthWs(wsUrl, 'token_alice');
    alice.send({ type: 'room_join', roomId: 'room_abrupt_solo', role: 'host', displayName: 'Alice' });
    await alice.nextMessage(m => m.type === 'room_peers');

    // Simulate PC restart / tab close (abrupt WS termination without explicit leave)
    alice.ws.terminate();

    await new Promise(r => setTimeout(r, 180));

    const soloAfter = store.get('rooms/room_abrupt_solo');
    expect(soloAfter?.status).toBe('closed');
    expect(soloAfter?.cleanupStatus).toBe('completed');

    const schedAfter = store.get('rooms/room_scheduled_keep');
    expect(schedAfter?.status).toBe('scheduled');
  });

  test('Voice room WebSocket relays peer joins and WebRTC audio signals and keeps room open when another peer stays connected', async () => {
    store.set('rooms/room_duo_audio', {
      id: 'room_duo_audio',
      hostUserId: 'alice_uid',
      currentHostUid: 'alice_uid',
      coHostUids: ['bob_uid'],
      status: 'active',
      speakerUids: ['alice_uid', 'bob_uid'],
      listenerUids: [],
      participantsCount: 2,
      participantsMeta: {
        alice_uid: { uid: 'alice_uid', role: 'host' },
        bob_uid: { uid: 'bob_uid', role: 'speaker' },
      },
    });

    const alice = await connectAndAuthWs(wsUrl, 'token_alice');
    const bob = await connectAndAuthWs(wsUrl, 'token_bob');

    alice.send({ type: 'room_join', roomId: 'room_duo_audio', role: 'host' });
    await alice.nextMessage(m => m.type === 'room_peers');

    bob.send({ type: 'room_join', roomId: 'room_duo_audio', role: 'speaker' });
    const joinedNotif = await alice.nextMessage(
      m => m.type === 'room_peer_joined' && m.peer?.uid === 'bob_uid'
    );
    expect(joinedNotif.peer.role).toBe('speaker');

    // Relay SDP offer directly between peers in the voice room
    alice.send({
      type: 'room_signal',
      roomId: 'room_duo_audio',
      targetUid: 'bob_uid',
      signalType: 'offer',
      payload: { type: 'offer', sdp: 'v=0-alice-audio-sdp' },
    });

    const bobSignal = await bob.nextMessage(
      m => m.type === 'room_signal' && m.fromUid === 'alice_uid'
    );
    expect(bobSignal.signalType).toBe('offer');
    expect(bobSignal.payload.sdp).toBe('v=0-alice-audio-sdp');

    // Alice disconnects abruptly while Bob remains connected -> room stays open with Bob promoted to co-host
    alice.ws.terminate();
    await new Promise(r => setTimeout(r, 180));

    const duoAfter = store.get('rooms/room_duo_audio');
    expect(duoAfter?.status).toBe('active');
    expect(duoAfter?.currentHostUid).toBe('bob_uid');
    expect(duoAfter?.speakerUids).toEqual(['bob_uid']);

    await bob.close();
  });

  test('1:1 Call WebSocket signaling buffers caller offers until callee sends call_ready and relays screen_share and call_status', async () => {
    const alice = await connectAndAuthWs(wsUrl, 'token_alice');
    const bob = await connectAndAuthWs(wsUrl, 'token_bob');

    alice.send({
      type: 'call_invite',
      call: {
        id: 'ws_call_test_1',
        callerUid: 'alice_uid',
        recipientUid: 'bob_uid',
        status: 'incoming',
        type: 'video',
      },
    });

    const incoming = await bob.nextMessage(m => m.type === 'call_incoming');
    expect(incoming.call.id).toBe('ws_call_test_1');

    // Caller sends initial SDP offer BEFORE callee accepts & sends call_ready
    alice.send({
      type: 'call_signal',
      callId: 'ws_call_test_1',
      targetUid: 'bob_uid',
      kind: 'offer',
      payload: { type: 'offer', sdp: 'v=0-initial-offer' },
    });

    // Callee mounts WhatsAppCallModal and signals call_ready -> buffered offer replays immediately
    bob.send({ type: 'call_ready', callId: 'ws_call_test_1' });
    const replayedOffer = await bob.nextMessage(
      m => m.type === 'call_signal' && m.kind === 'offer'
    );
    expect(replayedOffer.payload.sdp).toBe('v=0-initial-offer');

    // Screen share toggle notification
    alice.send({
      type: 'call_signal',
      callId: 'ws_call_test_1',
      targetUid: 'bob_uid',
      kind: 'screen_share',
      payload: { active: true },
    });
    const screenShareMsg = await bob.nextMessage(
      m => m.type === 'call_signal' && m.kind === 'screen_share'
    );
    expect(screenShareMsg.payload.active).toBe(true);

    // End call status
    bob.send({
      type: 'call_status',
      callId: 'ws_call_test_1',
      targetUid: 'alice_uid',
      status: 'ended',
    });
    const endedMsg = await alice.nextMessage(m => m.type === 'call_status');
    expect(endedMsg.status).toBe('ended');

    await alice.close();
    await bob.close();
  });

  test('Preserves buffered SDP offer even when >65 ICE candidates are queued before callee call_ready', async () => {
    const alice = await connectAndAuthWs(wsUrl, 'token_alice');
    const bob = await connectAndAuthWs(wsUrl, 'token_bob');

    alice.send({
      type: 'call_invite',
      call: {
        id: 'ws_call_ice_overflow',
        callerUid: 'alice_uid',
        recipientUid: 'bob_uid',
        status: 'incoming',
        type: 'video',
      },
    });
    await bob.nextMessage(m => m.type === 'call_incoming');

    // Caller writes initial offer, then floods 65 trickle ICE candidates BEFORE callee is ready
    alice.send({
      type: 'call_signal',
      callId: 'ws_call_ice_overflow',
      targetUid: 'bob_uid',
      kind: 'offer',
      payload: { type: 'offer', sdp: 'v=0-preserved-offer' },
    });
    for (let i = 0; i < 65; i++) {
      alice.send({
        type: 'call_signal',
        callId: 'ws_call_ice_overflow',
        targetUid: 'bob_uid',
        kind: 'ice',
        payload: { candidate: `candidate:${i} 1 udp 2122260223 192.0.2.${i % 250} 5000 typ host` },
      });
    }

    // Small settle so server finishes buffering before call_ready
    await new Promise(r => setTimeout(r, 80));

    bob.send({ type: 'call_ready', callId: 'ws_call_ice_overflow' });
    const replayedOffer = await bob.nextMessage(
      m => m.type === 'call_signal' && m.kind === 'offer' && m.callId === 'ws_call_ice_overflow'
    );
    expect(replayedOffer.payload.sdp).toBe('v=0-preserved-offer');

    await alice.close();
    await bob.close();
  });

  test('POST /api/upload/chat-attachment fails safely (503) by default when Firebase bucket is unavailable, and supports explicit allowDevLocalStorageFallback in non-production', async () => {
    store.set('conversations/direct_alice_uid_bob_uid', {
      id: 'direct_alice_uid_bob_uid',
      isGroup: false,
      participantUids: ['alice_uid', 'bob_uid'],
    });

    // Minimal valid JPEG magic bytes (FF D8 FF E0)
    const jpegBuf = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46]);

    // Default behavior (allowDevLocalStorageFallback unset -> disabled): must reject with 503
    const defaultRes = await fetch(`${baseUrl}/api/upload/chat-attachment`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer token_alice',
      },
      body: JSON.stringify({
        conversationId: 'direct_alice_uid_bob_uid',
        fileName: 'mobile_photo.jpg',
        mimeType: 'image/jpeg',
        fileBase64: jpegBuf.toString('base64'),
      }),
    });
    expect(defaultRes.status).toBe(503);

    // Explicit non-production opt-in server instance
    const devFallbackApp = await createApp({
      skipVite: true,
      disableBackgroundWorkers: true,
      isProduction: false,
      allowDevLocalStorageFallback: true,
      attachmentSecret: '9f2c8b4e1a6d7f0c3e5a8b2d4f6a1c9e0b7d5f3a2c4e6b8d0a1f3c5e7b9d2a4f',
      firestore: createFakeFirestore(store) as any,
      verifyIdToken: async token => {
        if (token === 'token_alice') return { uid: 'alice_uid', name: 'Alice', email_verified: true };
        throw new Error('Unauthorized');
      },
    });
    const devServer = await new Promise<http.Server>(resolve => {
      const s = devFallbackApp.listen(0, '127.0.0.1', () => resolve(s));
    });
    const addr = devServer.address() as any;
    const devBaseUrl = `http://127.0.0.1:${addr.port}`;

    try {
      const uploadRes = await fetch(`${devBaseUrl}/api/upload/chat-attachment`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer token_alice',
        },
        body: JSON.stringify({
          conversationId: 'direct_alice_uid_bob_uid',
          fileName: 'mobile_photo.jpg',
          mimeType: 'image/jpeg',
          fileBase64: jpegBuf.toString('base64'),
        }),
      });

      expect(uploadRes.status).toBe(200);
      const json = await uploadRes.json();
      expect(json.success).toBe(true);
      expect(json.provider).toBe('app-server-disk');
      expect(json.downloadUrl).toContain('/uploads/attachments/direct_alice_uid_bob_uid/');
      expect(json.downloadUrl).toContain('?sig=');

      const downloadRes = await fetch(`${devBaseUrl}${json.downloadUrl}`);
      expect(downloadRes.status).toBe(200);
      const downloadedBuf = Buffer.from(await downloadRes.arrayBuffer());
      expect(downloadedBuf.equals(jpegBuf)).toBe(true);

      const storedName = json.downloadUrl.split('?')[0].split('/').pop();
      const deleteRes = await fetch(`${devBaseUrl}/api/upload/delete-attachment`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer token_alice',
        },
        body: JSON.stringify({
          conversationId: 'direct_alice_uid_bob_uid',
          fileName: storedName,
        }),
      });
      expect(deleteRes.status).toBe(200);
    } finally {
      await new Promise<void>(resolve => devServer.close(() => resolve()));
    }
  });

  test('GET /api/rtc/ice-servers enforces Firebase auth and returns configured STUN/TURN servers', async () => {
    const unauthRes = await fetch(`${baseUrl}/api/rtc/ice-servers`);
    expect(unauthRes.status).toBe(401);

    const authedRes = await fetch(`${baseUrl}/api/rtc/ice-servers`, {
      headers: { Authorization: 'Bearer token_alice' },
    });
    expect(authedRes.status).toBe(200);
    const json = await authedRes.json();
    expect(Array.isArray(json.iceServers)).toBe(true);
    expect(json.iceServers.length).toBeGreaterThan(0);
  });
});

describe('Room Cleanup REST Fallback & Non-Host Disconnect Safeguards', () => {
  test('POST /api/rooms/close paginates Firestore REST subcollection reads with pageSize <= 100 when Admin SDK denies permission', async () => {
    const restMessages: Array<{ id: string; fields: Record<string, any> }> = Array.from({ length: 120 }, (_, i) => ({
      id: `msg_${i}`,
      fields: { content: { stringValue: `hello ${i}` } },
    }));
    const deletedPaths: string[] = [];
    const requestedPageSizes: number[] = [];
    const patchedBodies: Record<string, any>[] = [];

    const permDeniedErr = Object.assign(new Error('7 PERMISSION_DENIED: Missing or insufficient permissions'), { code: 7 });
    const failingAdminFirestore: any = {
      doc: () => ({
        get: async () => { throw permDeniedErr; },
        update: async () => { throw permDeniedErr; },
      }),
      collection: () => ({
        get: async () => { throw permDeniedErr; },
        limit: () => ({ get: async () => { throw permDeniedErr; } }),
      }),
    };

    const originalFetch = globalThis.fetch;
    let srv: http.Server | null = null;
    try {
      const app = await createApp({
        firestore: failingAdminFirestore,
        skipVite: true,
        disableBackgroundWorkers: true,
        verifyIdToken: async token => {
          if (token === 'host_tok') return { uid: 'host_1', name: 'Host', email_verified: true };
          throw new Error('Unauthorized');
        },
      });

      await new Promise<void>(resolve => {
        srv = app.listen(0, '127.0.0.1', () => resolve());
      });
      const addr = srv!.address() as any;
      const testBaseUrl = `http://127.0.0.1:${addr.port}`;

      globalThis.fetch = (async (input: any, init?: any) => {
        const urlStr = typeof input === 'string' ? input : input.url;
        if (!urlStr.startsWith('https://firestore.googleapis.com/')) {
          return originalFetch(input, init);
        }
        const parsed = new URL(urlStr);
        const method = String(init?.method || 'GET').toUpperCase();

        // Single room doc fetch
        if (parsed.pathname.endsWith('/documents/rooms/room_paginated') && method === 'GET') {
          return new Response(
            JSON.stringify({
              fields: {
                id: { stringValue: 'room_paginated' },
                hostUserId: { stringValue: 'host_1' },
                status: { stringValue: 'active' },
                participantsCount: { integerValue: '0' },
              },
            }),
            { status: 200, headers: { 'Content-Type': 'application/json' } }
          );
        }

        // Room PATCH
        if (parsed.pathname.endsWith('/documents/rooms/room_paginated') && method === 'PATCH') {
          patchedBodies.push(JSON.parse(String(init?.body || '{}')));
          return new Response(JSON.stringify({}), { status: 200 });
        }

        // Messages list
        if (parsed.pathname.endsWith('/documents/rooms/room_paginated/messages') && method === 'GET') {
          const ps = Number(parsed.searchParams.get('pageSize') || '0');
          requestedPageSizes.push(ps);
          if (ps > 100) {
            return new Response(JSON.stringify({ error: { code: 403, message: 'Limit <= 100 required' } }), { status: 403 });
          }
          const pageToken = parsed.searchParams.get('pageToken');
          if (!pageToken) {
            const page1 = restMessages.slice(0, 100).map(m => ({
              name: `projects/p/databases/d/documents/rooms/room_paginated/messages/${m.id}`,
              fields: m.fields,
            }));
            return new Response(JSON.stringify({ documents: page1, nextPageToken: 'page_2' }), { status: 200 });
          }
          const page2 = restMessages.slice(100).map(m => ({
            name: `projects/p/databases/d/documents/rooms/room_paginated/messages/${m.id}`,
            fields: m.fields,
          }));
          return new Response(JSON.stringify({ documents: page2 }), { status: 200 });
        }

        // Presence list
        if (parsed.pathname.endsWith('/documents/rooms/room_paginated/presence') && method === 'GET') {
          const ps = Number(parsed.searchParams.get('pageSize') || '0');
          requestedPageSizes.push(ps);
          if (ps > 100) {
            return new Response(JSON.stringify({ error: { code: 403, message: 'Limit <= 100 required' } }), { status: 403 });
          }
          return new Response(JSON.stringify({ documents: [] }), { status: 200 });
        }

        // Delete message
        if (method === 'DELETE' && parsed.pathname.includes('/messages/')) {
          deletedPaths.push(parsed.pathname.split('/documents/')[1]);
          return new Response(JSON.stringify({}), { status: 200 });
        }

        return new Response(JSON.stringify({}), { status: 404 });
      }) as any;

      const res = await originalFetch(`${testBaseUrl}/api/rooms/close`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer host_tok',
        },
        body: JSON.stringify({ roomId: 'room_paginated' }),
      });
      const json = await res.json();
      expect(res.status).toBe(200);
      expect(json.success).toBe(true);
      expect(json.cleanupStats.messagesDeleted).toBe(120);
      expect(deletedPaths).toHaveLength(120);
      expect(requestedPageSizes.every(ps => ps > 0 && ps <= 50)).toBe(true);
      expect(patchedBodies.length).toBeGreaterThanOrEqual(2);
    } finally {
      globalThis.fetch = originalFetch;
      if (srv) {
        await new Promise<void>(resolve => srv!.close(() => resolve()));
      }
    }
  });

  test('POST /api/rooms/beacon-leave falls back to Tier 2B self-leave instead of unauthorized cleanupRoomData when non-host leaves an empty room under REST fallback', async () => {
    const restCalls: Array<{ method: string; path: string; body?: any }> = [];
    const permDeniedErr = Object.assign(new Error('7 PERMISSION_DENIED: Missing or insufficient permissions'), { code: 7 });
    const failingAdminFirestore: any = {
      doc: () => ({
        get: async () => { throw permDeniedErr; },
        update: async () => { throw permDeniedErr; },
      }),
      collection: () => ({
        get: async () => { throw permDeniedErr; },
        limit: () => ({ get: async () => { throw permDeniedErr; } }),
      }),
    };

    const originalFetch = globalThis.fetch;
    let srv: http.Server | null = null;
    try {
      const app = await createApp({
        firestore: failingAdminFirestore,
        skipVite: true,
        disableBackgroundWorkers: true,
        verifyIdToken: async token => {
          if (token === 'guest_tok') return { uid: 'guest_1', name: 'Guest', email_verified: true };
          throw new Error('Unauthorized');
        },
      });

      await new Promise<void>(resolve => {
        srv = app.listen(0, '127.0.0.1', () => resolve());
      });
      const addr = srv!.address() as any;
      const testBaseUrl = `http://127.0.0.1:${addr.port}`;

      globalThis.fetch = (async (input: any, init?: any) => {
        const urlStr = typeof input === 'string' ? input : input.url;
        if (!urlStr.startsWith('https://firestore.googleapis.com/')) {
          return originalFetch(input, init);
        }
        const parsed = new URL(urlStr);
        const method = String(init?.method || 'GET').toUpperCase();
        const docPath = parsed.pathname.split('/documents/')[1] || '';

        if (docPath === 'rooms/room_guest_only' && method === 'GET') {
          restCalls.push({ method, path: docPath });
          return new Response(
            JSON.stringify({
              fields: {
                id: { stringValue: 'room_guest_only' },
                hostUserId: { stringValue: 'host_away' },
                isHostless: { booleanValue: true },
                status: { stringValue: 'active' },
                speakerUids: { arrayValue: { values: [] } },
                listenerUids: { arrayValue: { values: [{ stringValue: 'guest_1' }] } },
                handRaisedUids: { arrayValue: { values: [] } },
                participantsCount: { integerValue: '1' },
                participantsMeta: { mapValue: { fields: { guest_1: { mapValue: { fields: { uid: { stringValue: 'guest_1' } } } } } } },
              },
            }),
            { status: 200 }
          );
        }

        if (docPath === 'rooms/room_guest_only' && method === 'PATCH') {
          const body = JSON.parse(String(init?.body || '{}'));
          restCalls.push({ method, path: docPath, body });
          const nextStatus = body?.fields?.status?.stringValue;
          // Mirror Tier 1A / Tier 2B rule: non-host cannot transition to 'closing', only 'empty_grace_period'
          if (nextStatus === 'closing') {
            return new Response(JSON.stringify({ error: { code: 403, message: 'Forbidden' } }), { status: 403 });
          }
          return new Response(JSON.stringify({}), { status: 200 });
        }

        // Record any unexpected subcollection list attempts
        restCalls.push({ method, path: docPath });
        return new Response(JSON.stringify({ error: { code: 403 } }), { status: 403 });
      }) as any;

      const res = await originalFetch(`${testBaseUrl}/api/rooms/beacon-leave`, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify({ roomId: 'room_guest_only', idToken: 'guest_tok' }),
      });
      const json = await res.json();
      expect(res.status).toBe(200);
      expect(json.success).toBe(true);
      expect(json.closed).toBe(false);
      expect(json.updated).toBe(true);
      // Verify cleanupRoomData was NOT called with unauthorized guest token
      expect(restCalls.some(c => c.path.includes('/messages'))).toBe(false);
      expect(restCalls.some(c => c.path.includes('/presence'))).toBe(false);
      // Verify Tier 2B self-leave patch transitioned to empty_grace_period
      const leavePatch = restCalls.find(c => c.method === 'PATCH' && c.body?.fields?.status?.stringValue === 'empty_grace_period');
      expect(leavePatch).toBeTruthy();
    } finally {
      globalThis.fetch = originalFetch;
      if (srv) {
        await new Promise<void>(resolve => srv!.close(() => resolve()));
      }
    }
  });

  test('POST /api/rooms/close surfaces collection path and Firestore message on REST 403 and reports cleanupStatus failed', async () => {
    const permDeniedErr = Object.assign(new Error('7 PERMISSION_DENIED: Missing or insufficient permissions'), { code: 7 });
    const failingAdminFirestore: any = {
      doc: () => ({
        get: async () => { throw permDeniedErr; },
        update: async () => { throw permDeniedErr; },
      }),
      collection: () => ({
        get: async () => { throw permDeniedErr; },
        limit: () => ({ get: async () => { throw permDeniedErr; } }),
      }),
    };

    const originalFetch = globalThis.fetch;
    let srv: http.Server | null = null;
    try {
      const app = await createApp({
        firestore: failingAdminFirestore,
        skipVite: true,
        disableBackgroundWorkers: true,
        verifyIdToken: async token => {
          if (token === 'host_tok') return { uid: 'host_1', name: 'Host', email_verified: true };
          throw new Error('Unauthorized');
        },
      });

      await new Promise<void>(resolve => {
        srv = app.listen(0, '127.0.0.1', () => resolve());
      });
      const addr = srv!.address() as any;
      const testBaseUrl = `http://127.0.0.1:${addr.port}`;

      globalThis.fetch = (async (input: any, init?: any) => {
        const urlStr = typeof input === 'string' ? input : input.url;
        if (!urlStr.startsWith('https://firestore.googleapis.com/')) {
          return originalFetch(input, init);
        }
        const parsed = new URL(urlStr);
        const method = String(init?.method || 'GET').toUpperCase();

        if (parsed.pathname.endsWith('/documents/rooms/room_403') && method === 'GET') {
          return new Response(
            JSON.stringify({
              fields: {
                id: { stringValue: 'room_403' },
                hostUserId: { stringValue: 'host_1' },
                status: { stringValue: 'active' },
                participantsCount: { integerValue: '0' },
              },
            }),
            { status: 200, headers: { 'Content-Type': 'application/json' } }
          );
        }

        if (parsed.pathname.endsWith('/documents/rooms/room_403') && method === 'PATCH') {
          return new Response(JSON.stringify({}), { status: 200 });
        }

        if (parsed.pathname.endsWith('/documents/rooms/room_403/messages') && method === 'GET') {
          return new Response(
            JSON.stringify({ error: { code: 403, message: 'Missing or insufficient permissions.' } }),
            { status: 403, headers: { 'Content-Type': 'application/json' } }
          );
        }

        return new Response(JSON.stringify({}), { status: 404 });
      }) as any;

      const res = await originalFetch(`${testBaseUrl}/api/rooms/close`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer host_tok',
        },
        body: JSON.stringify({ roomId: 'room_403' }),
      });
      const json = await res.json();
      expect(res.status).toBe(500);
      expect(json.success).toBe(false);
      expect(json.cleanupStatus).toBe('failed');
      expect(json.error).toContain('Forbidden: Permission denied reading Firestore collection.');
      expect(json.error).toContain('rooms/room_403/messages');
      expect(json.error).toContain('Missing or insufficient permissions.');
    } finally {
      globalThis.fetch = originalFetch;
      if (srv) {
        await new Promise<void>(resolve => srv!.close(() => resolve()));
      }
    }
  });
});


