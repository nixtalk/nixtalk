import { describe, test, expect, beforeAll, afterAll } from 'vitest';
import http from 'http';
import fs from 'fs';
import path from 'path';
import { createApp } from '../../../server';
import { resolveVoiceRoomSuccession } from '../voiceRoomService';

type DocMap = Map<string, Record<string, any>>;

function createFakeFirestore(store: DocMap) {
  const makeDocRef = (docPath: string) => ({
    id: docPath.split('/').pop() || '',
    path: docPath,
    async get() {
      const data = store.get(docPath);
      return {
        exists: data !== undefined,
        id: docPath.split('/').pop() || '',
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
  });

  const makeCollectionRef = (colPath: string) => ({
    doc(id?: string) {
      const docId = id || `auto_${Math.random().toString(36).slice(2, 10)}`;
      return makeDocRef(`${colPath}/${docId}`);
    },
    async add(data: Record<string, any>) {
      const docId = `auto_${Math.random().toString(36).slice(2, 10)}`;
      store.set(`${colPath}/${docId}`, { ...data });
      return makeDocRef(`${colPath}/${docId}`);
    },
    where(field: string, op: string, value: any) {
      const runFilter = (maxLimit?: number) => {
        const matches: Array<{ id: string; data: () => Record<string, any> }> = [];
        for (const [k, v] of store.entries()) {
          if (!k.startsWith(`${colPath}/`)) continue;
          const rest = k.slice(colPath.length + 1);
          if (rest.includes('/')) continue;
          if (op === '==' && v[field] === value) {
            matches.push({ id: rest, data: () => ({ ...v }) });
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
  });

  return {
    doc: (docPath: string) => makeDocRef(docPath),
    collection: (colPath: string) => makeCollectionRef(colPath),
  };
}

describe('Security Remediation — Backend HTTP Routes & Voice Room Succession', () => {
  let server: http.Server;
  let baseUrl = '';
  const store: DocMap = new Map();
  const createdUploadConvIds: string[] = [];

  beforeAll(async () => {
    // Seed test fixtures into fake Firestore
    store.set('rooms/room_active_1', {
      id: 'room_active_1',
      status: 'active',
      hostUserId: 'host_uid',
      currentHostUid: 'host_uid',
      coHostUids: ['cohost_uid'],
      moderatorUids: ['mod_uid'],
      speakerUids: ['host_uid', 'cohost_uid', 'speaker_uid'],
      listenerUids: ['listener_uid'],
      isHostless: false,
    });

    store.set('rooms/room_acting_1', {
      id: 'room_acting_1',
      status: 'active',
      hostUserId: 'host_uid',
      currentHostUid: 'cohost_uid',
      coHostUids: ['cohost_uid'],
      moderatorUids: ['mod_uid'],
      speakerUids: ['cohost_uid', 'speaker_uid'],
      listenerUids: ['listener_uid'],
      isHostless: false,
    });

    store.set('rooms/room_closed_1', {
      id: 'room_closed_1',
      status: 'closed',
      hostUserId: 'host_uid',
      currentHostUid: null,
      coHostUids: [],
      moderatorUids: [],
      speakerUids: ['host_uid'],
      listenerUids: [],
    });

    store.set('calls/call_active_1', {
      id: 'call_active_1',
      roomId: 'call_room_1',
      callerUid: 'alice_uid',
      recipientUid: 'bob_uid',
      status: 'accepted',
    });

    store.set('calls/call_ended_1', {
      id: 'call_ended_1',
      roomId: 'call_room_ended',
      callerUid: 'alice_uid',
      recipientUid: 'bob_uid',
      status: 'ended',
    });

    store.set('conversations/direct_alice_uid_bob_uid', {
      id: 'direct_alice_uid_bob_uid',
      isGroup: false,
      participantUids: ['alice_uid', 'bob_uid'],
    });

    store.set('users/bob_uid/blocks/blocked_uid', {
      blockedUid: 'blocked_uid',
    });

    store.set('users/bob_uid', {
      uid: 'bob_uid',
      pushNotificationsEnabled: true,
    });

    const fakeDb = createFakeFirestore(store) as unknown as FirebaseFirestore.Firestore;

    const fakeAiClient = {
      models: {
        generateContent: async () => ({
          text: JSON.stringify({
            reply: 'Hola!',
            correction: '',
            grammarTip: '',
            suggestedNextPhrases: ['Buenos dias'],
            keyVocabulary: [],
            explanation: 'Greeting',
            grammarBreakdown: 'Interjection',
            alternatives: [],
            exercise: { question: 'Q', options: ['A'], correctIndex: 0, explanation: 'E' },
            correctedText: 'Hola amigo.',
            score: 95,
            feedback: 'Nice!',
            grammaticalErrors: [],
            vocabularySuggestions: [],
            activities: [],
            dailyGoal: '10m',
            lessonsCompleted: 1,
          }),
        }),
        generateContentStream: async function* () {
          yield { text: '{"reply":"Hola!","correction":"","grammarTip":"","suggestedNextPhrases":[],"keyVocabulary":[]}' };
        },
      },
    } as any;

    const app = await createApp({
      skipVite: true,
      disableBackgroundWorkers: true,
      firestore: fakeDb,
      aiClient: fakeAiClient,
      verifyIdToken: async (token: string) => {
        if (!token.startsWith('valid-')) {
          throw new Error('Invalid token');
        }
        const uid = token.slice('valid-'.length);
        return { uid, name: `User ${uid}`, email_verified: true };
      },
      getStorageBucket: () => ({
        name: 'concentrated-cacao-gzp2g.firebasestorage.app',
        file: (filePath: string) => ({
          save: async () => undefined,
          getSignedUrl: async () => [`https://storage.example.test/${filePath}?sig=mock`],
          delete: async () => undefined,
        }),
      }),
      livekitConfig: {
        apiKey: 'lk_test_key',
        apiSecret: 'lk_test_secret_12345678901234567890',
        url: 'wss://test.livekit.local',
      },
      issueLiveKitJwt: async ({ identity, room, canPublish }) =>
        `mock_jwt_${identity}_${room}_pub_${canPublish}`,
      createRoomService: () => ({
        listRooms: async () => [],
        listParticipants: async (roomId: string) => [
          { identity: 'host_uid', name: 'Host', state: 1, joinedAt: 1000 },
          { identity: 'speaker_uid', name: 'Speaker', state: 1, joinedAt: 1001 },
        ],
      }),
    });

    await new Promise<void>((resolve) => {
      server = app.listen(0, '127.0.0.1', () => {
        const addr = server.address();
        if (addr && typeof addr !== 'string') {
          baseUrl = `http://127.0.0.1:${addr.port}`;
        }
        resolve();
      });
    });
  });

  afterAll(async () => {
    await new Promise<void>((resolve) => {
      if (server) server.close(() => resolve());
      else resolve();
    });
    for (const convId of createdUploadConvIds) {
      const dir = path.resolve('public/uploads/attachments', convId);
      if (fs.existsSync(dir)) {
        fs.rmSync(dir, { recursive: true, force: true });
      }
    }
  });

  describe('Phase 1: LiveKit Token & Room Participant Authorization', () => {
    test('POST /api/livekit/token rejects unauthenticated requests with 401', async () => {
      const res = await fetch(`${baseUrl}/api/livekit/token`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roomId: 'room_active_1' }),
      });
      expect(res.status).toBe(401);
    });

    test('POST /api/livekit/token rejects invalid bearer token with 401', async () => {
      const res = await fetch(`${baseUrl}/api/livekit/token`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer invalid-token',
        },
        body: JSON.stringify({ roomId: 'room_active_1' }),
      });
      expect(res.status).toBe(401);
    });

    test('POST /api/livekit/token rejects userId identity spoofing with 403', async () => {
      const res = await fetch(`${baseUrl}/api/livekit/token`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer valid-listener_uid',
        },
        body: JSON.stringify({ roomId: 'room_active_1', userId: 'host_uid' }),
      });
      expect(res.status).toBe(403);
    });

    test('POST /api/livekit/token rejects non-members of voice room with 403', async () => {
      const res = await fetch(`${baseUrl}/api/livekit/token`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer valid-stranger_uid',
        },
        body: JSON.stringify({ roomId: 'room_active_1' }),
      });
      expect(res.status).toBe(403);
    });

    test('POST /api/livekit/token rejects closed voice rooms with 403', async () => {
      const res = await fetch(`${baseUrl}/api/livekit/token`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer valid-host_uid',
        },
        body: JSON.stringify({ roomId: 'room_closed_1' }),
      });
      expect(res.status).toBe(403);
    });

    test('POST /api/livekit/token denies non-participants and ended 1:1 calls with 403', async () => {
      const resNonPart = await fetch(`${baseUrl}/api/livekit/token`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer valid-stranger_uid',
        },
        body: JSON.stringify({ roomId: 'call_room_1', callId: 'call_active_1' }),
      });
      expect(resNonPart.status).toBe(403);

      const resEnded = await fetch(`${baseUrl}/api/livekit/token`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer valid-alice_uid',
        },
        body: JSON.stringify({ roomId: 'call_room_ended', callId: 'call_ended_1' }),
      });
      expect(resEnded.status).toBe(403);
    });

    test('POST /api/livekit/token ignores client role:host spoof and issues canPublish:false for listener', async () => {
      const res = await fetch(`${baseUrl}/api/livekit/token`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer valid-listener_uid',
        },
        body: JSON.stringify({ roomId: 'room_active_1', role: 'host' }),
      });
      expect(res.status).toBe(200);
      const data = await res.json();
      expect(data.canPublish).toBe(false);
      expect(data.token).toContain('pub_false');
    });

    test('POST /api/livekit/token grants canPublish:true for speaker/host and active 1:1 call participant', async () => {
      const speakerRes = await fetch(`${baseUrl}/api/livekit/token`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer valid-speaker_uid',
        },
        body: JSON.stringify({ roomId: 'room_active_1' }),
      });
      expect(speakerRes.status).toBe(200);
      const speakerData = await speakerRes.json();
      expect(speakerData.canPublish).toBe(true);

      const callRes = await fetch(`${baseUrl}/api/livekit/token`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer valid-bob_uid',
        },
        body: JSON.stringify({ roomId: 'call_room_1', callId: 'call_active_1' }),
      });
      expect(callRes.status).toBe(200);
      const callData = await callRes.json();
      expect(callData.canPublish).toBe(true);
    });

    test('GET /api/livekit/room-participants/:roomId enforces auth and membership', async () => {
      const unauth = await fetch(`${baseUrl}/api/livekit/room-participants/room_active_1`);
      expect(unauth.status).toBe(401);

      const nonMember = await fetch(`${baseUrl}/api/livekit/room-participants/room_active_1`, {
        headers: { Authorization: 'Bearer valid-stranger_uid' },
      });
      expect(nonMember.status).toBe(403);

      const member = await fetch(`${baseUrl}/api/livekit/room-participants/room_active_1`, {
        headers: { Authorization: 'Bearer valid-listener_uid' },
      });
      expect(member.status).toBe(200);
      const body = await member.json();
      expect(body.count).toBe(2);
    });
  });

  describe('Phase 3: AI Route Authentication, SSE Pre-Header Guard & Rate Limits', () => {
    test('All AI endpoints reject unauthenticated requests with 401 before opening SSE streams', async () => {
      const chatRes = await fetch(`${baseUrl}/api/ai/coach/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [{ role: 'user', content: 'Hola' }] }),
      });
      expect(chatRes.status).toBe(401);

      const streamRes = await fetch(`${baseUrl}/api/ai/coach/chat/stream`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [{ role: 'user', content: 'Hola' }] }),
      });
      expect(streamRes.status).toBe(401);
      expect(streamRes.headers.get('content-type')).toContain('application/json');

      const explainRes = await fetch(`${baseUrl}/api/ai/explain`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: 'Hola' }),
      });
      expect(explainRes.status).toBe(401);

      const evalRes = await fetch(`${baseUrl}/api/ai/evaluate-writing`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: 'Hola mundo' }),
      });
      expect(evalRes.status).toBe(401);

      const pronRes = await fetch(`${baseUrl}/api/ai/evaluate-pronunciation`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ expectedText: 'Hola' }),
      });
      expect(pronRes.status).toBe(401);

      const planRes = await fetch(`${baseUrl}/api/ai/generate-daily-plan`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nativeLanguage: 'English' }),
      });
      expect(planRes.status).toBe(401);

      const sumRes = await fetch(`${baseUrl}/api/ai/summarize-session`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionData: {} }),
      });
      expect(sumRes.status).toBe(401);
    });

    test('AI endpoints enforce per-UID rate limit (429)', async () => {
      // /api/ai/generate-daily-plan limit is 15 req/min
      for (let i = 0; i < 15; i++) {
        const res = await fetch(`${baseUrl}/api/ai/generate-daily-plan`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer valid-ratelimit_uid',
          },
          body: JSON.stringify({ nativeLanguage: 'English' }),
        });
        expect(res.status).toBe(200);
      }

      const throttled = await fetch(`${baseUrl}/api/ai/generate-daily-plan`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer valid-ratelimit_uid',
        },
        body: JSON.stringify({ nativeLanguage: 'English' }),
      });
      expect(throttled.status).toBe(429);
    });
  });

  describe('Phase 3 & 4: Push Notification & Upload Security', () => {
    test('POST /api/notifications/push enforces auth, no self-push, block list, and verified context', async () => {
      const unauth = await fetch(`${baseUrl}/api/notifications/push`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ recipientUid: 'bob_uid', title: 'Hi' }),
      });
      expect(unauth.status).toBe(401);

      const selfPush = await fetch(`${baseUrl}/api/notifications/push`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer valid-alice_uid',
        },
        body: JSON.stringify({ recipientUid: 'alice_uid', title: 'Self' }),
      });
      expect(selfPush.status).toBe(400);

      const blockedPush = await fetch(`${baseUrl}/api/notifications/push`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer valid-blocked_uid',
        },
        body: JSON.stringify({
          recipientUid: 'bob_uid',
          title: 'Hello',
          data: { roomId: 'room_active_1' },
        }),
      });
      expect(blockedPush.status).toBe(403);

      const noCtxPush = await fetch(`${baseUrl}/api/notifications/push`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer valid-alice_uid',
        },
        body: JSON.stringify({ recipientUid: 'bob_uid', title: 'Spam' }),
      });
      expect(noCtxPush.status).toBe(403);

      const forgedCallPush = await fetch(`${baseUrl}/api/notifications/push`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer valid-stranger_uid',
        },
        body: JSON.stringify({
          recipientUid: 'bob_uid',
          title: 'Incoming Call',
          data: { callId: 'call_active_1' },
        }),
      });
      expect(forgedCallPush.status).toBe(403);

      const validPush = await fetch(`${baseUrl}/api/notifications/push`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer valid-alice_uid',
        },
        body: JSON.stringify({
          recipientUid: 'bob_uid',
          title: 'Incoming Call',
          data: { callId: 'call_active_1' },
        }),
      });
      expect(validPush.status).toBe(200);
    });

    test('POST /api/upload/chat-attachment enforces room membership, block list, and rejects room-attachment', async () => {
      const validPngBase64 = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=';

      const placeholderRes = await fetch(`${baseUrl}/api/upload/chat-attachment`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer valid-speaker_uid',
        },
        body: JSON.stringify({
          conversationId: 'room-attachment',
          fileName: 'test.png',
          mimeType: 'image/png',
          fileBase64: validPngBase64,
        }),
      });
      expect(placeholderRes.status).toBe(400);

      const nonRoomMember = await fetch(`${baseUrl}/api/upload/chat-attachment`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer valid-stranger_uid',
        },
        body: JSON.stringify({
          conversationId: 'room_active_1',
          fileName: 'test.png',
          mimeType: 'image/png',
          fileBase64: validPngBase64,
        }),
      });
      expect(nonRoomMember.status).toBe(403);

      const blockedDirect = await fetch(`${baseUrl}/api/upload/chat-attachment`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer valid-blocked_uid',
        },
        body: JSON.stringify({
          conversationId: 'direct_blocked_uid_bob_uid',
          fileName: 'test.png',
          mimeType: 'image/png',
          fileBase64: validPngBase64,
        }),
      });
      expect(blockedDirect.status).toBe(403);

      const activeRoomMember = await fetch(`${baseUrl}/api/upload/chat-attachment`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer valid-speaker_uid',
        },
        body: JSON.stringify({
          conversationId: 'room_active_1',
          fileName: 'test.png',
          mimeType: 'image/png',
          fileBase64: validPngBase64,
        }),
      });
      expect(activeRoomMember.status).toBe(200);
      createdUploadConvIds.push('room_active_1');
    });

    test('POST /api/upload/profile-photo enforces auth and rejects image/svg+xml', async () => {
      const unauth = await fetch(`${baseUrl}/api/upload/profile-photo`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64: 'YWJj', mimeType: 'image/png' }),
      });
      expect(unauth.status).toBe(401);

      const svgRes = await fetch(`${baseUrl}/api/upload/profile-photo`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer valid-alice_uid',
        },
        body: JSON.stringify({
          imageBase64: Buffer.from('<svg onload="alert(1)"></svg>').toString('base64'),
          mimeType: 'image/svg+xml',
        }),
      });
      expect(svgRes.status).toBe(400);
    });
  });

  describe('Phase 5: Room Closure & Voice Room Succession Governance', () => {
    test('POST /api/rooms/close enforces auth and primary/acting host ownership', async () => {
      const unauth = await fetch(`${baseUrl}/api/rooms/close`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roomId: 'room_active_1' }),
      });
      expect(unauth.status).toBe(401);

      const listenerClose = await fetch(`${baseUrl}/api/rooms/close`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer valid-listener_uid',
        },
        body: JSON.stringify({ roomId: 'room_active_1' }),
      });
      expect(listenerClose.status).toBe(403);

      const nonActingCoHostClose = await fetch(`${baseUrl}/api/rooms/close`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer valid-cohost_uid',
        },
        body: JSON.stringify({ roomId: 'room_active_1' }),
      });
      expect(nonActingCoHostClose.status).toBe(403);

      const actingHostClose = await fetch(`${baseUrl}/api/rooms/close`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer valid-cohost_uid',
        },
        body: JSON.stringify({ roomId: 'room_acting_1' }),
      });
      expect(actingHostClose.status).toBe(200);

      const primaryHostClose = await fetch(`${baseUrl}/api/rooms/close`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer valid-host_uid',
        },
        body: JSON.stringify({ roomId: 'room_active_1' }),
      });
      expect(primaryHostClose.status).toBe(200);
    });

    test('resolveVoiceRoomSuccession follows Co-Host -> Moderator -> Hostless hierarchy (never random participant)', () => {
      // 1. Co-Host takes priority over Moderator & regular speakers
      const coHostFirst = resolveVoiceRoomSuccession(
        {
          hostUserId: 'host',
          currentHostUid: 'host',
          coHostUids: ['cohost_a'],
          moderatorUids: ['mod_a'],
          speakerUids: ['host', 'speaker_random', 'mod_a'],
          listenerUids: ['cohost_a', 'listener_random'],
        },
        'host'
      );
      expect(coHostFirst.hostWasLeaving).toBe(true);
      expect(coHostFirst.nextHostUid).toBe('cohost_a');
      expect(coHostFirst.isHostless).toBe(false);

      // 2. Moderator takes over when no Co-Host remains
      const modSecond = resolveVoiceRoomSuccession(
        {
          hostUserId: 'host',
          currentHostUid: 'host',
          coHostUids: [],
          moderatorUids: ['mod_a'],
          speakerUids: ['host', 'speaker_random'],
          listenerUids: ['mod_a', 'listener_random'],
        },
        'host'
      );
      expect(modSecond.nextHostUid).toBe('mod_a');
      expect(modSecond.isHostless).toBe(false);

      // 3. No Co-Host or Moderator -> Hostless Mode (never elect speaker_random / listener_random)
      const hostless = resolveVoiceRoomSuccession(
        {
          hostUserId: 'host',
          currentHostUid: 'host',
          coHostUids: [],
          moderatorUids: [],
          speakerUids: ['host', 'speaker_random'],
          listenerUids: ['listener_random'],
        },
        'host'
      );
      expect(hostless.nextHostUid).toBeNull();
      expect(hostless.isHostless).toBe(true);

      // 4. Last user leaving enters empty hostless state
      const empty = resolveVoiceRoomSuccession(
        {
          hostUserId: 'host',
          currentHostUid: 'host',
          coHostUids: [],
          moderatorUids: [],
          speakerUids: ['host'],
          listenerUids: [],
        },
        'host'
      );
      expect(empty.nextHostUid).toBeNull();
      expect(empty.isHostless).toBe(true);
      expect(empty.remainingUids).toEqual([]);

      // 5. Regular participant leaving does not alter host
      const listenerLeaves = resolveVoiceRoomSuccession(
        {
          hostUserId: 'host',
          currentHostUid: 'host',
          coHostUids: ['cohost_a'],
          moderatorUids: [],
          speakerUids: ['host'],
          listenerUids: ['listener_1'],
        },
        'listener_1'
      );
      expect(listenerLeaves.hostWasLeaving).toBe(false);
      expect(listenerLeaves.nextHostUid).toBe('host');
      expect(listenerLeaves.isHostless).toBe(false);
    });
  });
});
