import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import http from 'http';
import fs from 'fs';
import path from 'path';
import {
  sanitizeDailyDomain,
  sanitizeDailyRoomName,
  buildDailyRoomUrl,
  createDailyApiClient,
  DailyApiError,
} from '../dailyServer';
import { createApp } from '../../../server';

// ---------------------------------------------------------------------------
// Hoisted Mocks for Client DailyCallManager Tests
// ---------------------------------------------------------------------------
class MockMediaStreamTrack {
  id: string;
  kind: 'audio' | 'video';
  enabled = true;
  muted = false;
  readyState: MediaStreamTrackState = 'live';
  onunmute: ((this: MediaStreamTrack, ev: Event) => any) | null = null;
  onmute: ((this: MediaStreamTrack, ev: Event) => any) | null = null;
  onended: ((this: MediaStreamTrack, ev: Event) => any) | null = null;
  private listeners: Map<string, Set<(...args: any[]) => void>> = new Map();

  constructor(kind: 'audio' | 'video', id = `daily_trk_${Math.random().toString(36).slice(2)}`) {
    this.kind = kind;
    this.id = id;
  }

  addEventListener(type: string, fn: (...args: any[]) => void) {
    if (!this.listeners.has(type)) this.listeners.set(type, new Set());
    this.listeners.get(type)!.add(fn);
  }

  removeEventListener(type: string, fn: (...args: any[]) => void) {
    this.listeners.get(type)?.delete(fn);
  }

  stop() {
    this.readyState = 'ended';
    this.onended?.call(this as any, {} as Event);
    this.listeners.get('ended')?.forEach((fn) => fn());
  }
}

class MockMediaStream {
  private tracks: MockMediaStreamTrack[];

  constructor(tracks: MockMediaStreamTrack[] = []) {
    this.tracks = [...tracks];
  }

  getTracks() {
    return [...this.tracks];
  }

  getAudioTracks() {
    return this.tracks.filter((t) => t.kind === 'audio');
  }

  getVideoTracks() {
    return this.tracks.filter((t) => t.kind === 'video');
  }

  addTrack(track: MockMediaStreamTrack) {
    if (!this.tracks.includes(track)) this.tracks.push(track);
  }

  removeTrack(track: MockMediaStreamTrack) {
    this.tracks = this.tracks.filter((t) => t !== track);
  }
}

if (typeof (globalThis as any).MediaStream === 'undefined') {
  (globalThis as any).MediaStream = MockMediaStream;
}

const { mockDailyCallState, mockFirebaseAuth } = vi.hoisted(() => {
  const listeners = new Map<string, Set<(...args: any[]) => void>>();
  const localAudioTrack = {
    id: 'local_audio_1',
    kind: 'audio' as const,
    enabled: true,
    muted: false,
    readyState: 'live' as MediaStreamTrackState,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    stop: vi.fn(),
  };
  const localVideoTrack = {
    id: 'local_video_1',
    kind: 'video' as const,
    enabled: true,
    muted: false,
    readyState: 'live' as MediaStreamTrackState,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    stop: vi.fn(),
  };
  const localScreenVideoTrack = {
    id: 'local_screen_video_1',
    kind: 'video' as const,
    enabled: true,
    muted: false,
    readyState: 'live' as MediaStreamTrackState,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    stop: vi.fn(),
  };
  const localScreenAudioTrack = {
    id: 'local_screen_audio_1',
    kind: 'audio' as const,
    enabled: true,
    muted: false,
    readyState: 'live' as MediaStreamTrackState,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    stop: vi.fn(),
  };

  const state: any = {
    listeners,
    localAudioTrack,
    localVideoTrack,
    localScreenVideoTrack,
    localScreenAudioTrack,
    localAudioEnabled: true,
    localVideoEnabled: true,
    failNextJoinWithVideo: false,
    failFirstScreenShareWithOverconstrained: false,
    cancelNextScreenShare: false,
    joinCalls: [] as any[],
    screenShareCalls: [] as any[],
    inputDeviceCalls: [] as any[],
    cycleCameraCalls: [] as any[],
    reset() {
      listeners.clear();
      this.localAudioEnabled = true;
      this.localVideoEnabled = true;
      this.failNextJoinWithVideo = false;
      this.failFirstScreenShareWithOverconstrained = false;
      this.cancelNextScreenShare = false;
      this.joinCalls = [];
      this.screenShareCalls = [];
      this.inputDeviceCalls = [];
      this.cycleCameraCalls = [];
      localAudioTrack.enabled = true;
      localVideoTrack.enabled = true;
      localScreenAudioTrack.enabled = true;
    },
    emit(event: string, payload: any) {
      listeners.get(event)?.forEach((fn) => fn(payload));
    },
  };

  const callObjMock = {
    on: vi.fn((event: string, fn: (...args: any[]) => void) => {
      if (!state.listeners.has(event)) state.listeners.set(event, new Set());
      state.listeners.get(event)!.add(fn);
      return callObjMock;
    }),
    join: vi.fn(async (opts: any) => {
      state.joinCalls.push(opts);
      if (opts?.videoSource && state.failNextJoinWithVideo) {
        state.failNextJoinWithVideo = false;
        const err = new Error('Camera in use');
        err.name = 'NotReadableError';
        throw err;
      }
      state.localAudioEnabled = Boolean(opts?.audioSource);
      state.localVideoEnabled = Boolean(opts?.videoSource);
      return callObjMock.participants();
    }),
    participants: vi.fn(() => ({
      local: {
        session_id: 'local_sess',
        local: true,
        audio: state.localAudioEnabled,
        video: state.localVideoEnabled,
        tracks: {
          audio: {
            state: state.localAudioEnabled ? 'playable' : 'off',
            persistentTrack: state.localAudioTrack,
          },
          video: {
            state: state.localVideoEnabled ? 'playable' : 'off',
            persistentTrack: state.localVideoEnabled ? state.localVideoTrack : undefined,
          },
          screenVideo: {
            state: 'playable',
            persistentTrack: state.localScreenVideoTrack,
          },
          screenAudio: {
            state: 'playable',
            persistentTrack: state.localScreenAudioTrack,
          },
        },
      },
    })),
    setLocalAudio: vi.fn((enabled: boolean) => {
      state.localAudioEnabled = enabled;
      state.localAudioTrack.enabled = enabled;
    }),
    setLocalVideo: vi.fn((enabled: boolean) => {
      state.localVideoEnabled = enabled;
      state.localVideoTrack.enabled = enabled;
    }),
    updateInputSettings: vi.fn(async (settings: any) => ({ inputSettings: settings })),
    setInputDevicesAsync: vi.fn(async (devices: any) => {
      state.inputDeviceCalls.push(devices);
      return {};
    }),
    cycleCamera: vi.fn(async (props?: any) => {
      state.cycleCameraCalls.push(props);
      return { device: { deviceId: 'cam_back', label: 'Back Camera' } };
    }),
    startScreenShare: vi.fn((opts: any) => {
      state.screenShareCalls.push(opts);
      setTimeout(() => {
        if (state.cancelNextScreenShare) {
          state.cancelNextScreenShare = false;
          state.emit('local-screen-share-canceled', { action: 'local-screen-share-canceled' });
          return;
        }
        if (state.failFirstScreenShareWithOverconstrained) {
          state.failFirstScreenShareWithOverconstrained = false;
          state.emit('nonfatal-error', {
            action: 'nonfatal-error',
            type: 'screen-share-error',
            errorMsg: 'OverconstrainedError: resolution unavailable on mobile',
          });
          return;
        }
        state.emit('local-screen-share-started', { action: 'local-screen-share-started' });
      }, 0);
    }),
    stopScreenShare: vi.fn(),
    getNetworkStats: vi.fn(async () => ({
      networkState: 'good',
      networkStateReasons: [],
      threshold: 'good',
      stats: {
        latest: {
          audioRecvBitsPerSecond: 44000,
          audioRecvPacketLoss: 0.01,
          audioRecvJitter: 0.008,
          networkRoundTripTime: 34,
        },
        averageNetworkRoundTripTime: 34,
      },
    })),
    leave: vi.fn(async () => {}),
    destroy: vi.fn(async () => {}),
  };

  state.callObjMock = callObjMock;

  return {
    mockDailyCallState: state,
    mockFirebaseAuth: {
      currentUser: {
        uid: 'user_caller_daily',
        displayName: 'Caller Daily',
        getIdToken: vi.fn().mockResolvedValue('mock_firebase_jwt'),
      } as any,
    },
  };
});

vi.mock('@daily-co/daily-js', () => ({
  default: {
    createCallObject: vi.fn(() => mockDailyCallState.callObjMock),
  },
}));

vi.mock('../firebase', () => ({
  auth: mockFirebaseAuth,
  db: {},
}));

import { DailyCallManager } from '../dailyCallManager';

// ---------------------------------------------------------------------------
// Test Helpers for Express / Firestore Integration Tests
// ---------------------------------------------------------------------------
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
        matches.push({ id: rest, ref: makeDocRef(k), data: () => ({ ...v }) });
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
  };
}

async function startTestServer(app: any): Promise<{ server: http.Server; baseUrl: string }> {
  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', () => resolve()));
  const addr = server.address() as { port: number };
  return { server, baseUrl: `http://127.0.0.1:${addr.port}` };
}

const verifyIdToken = async (token: string) => {
  if (token === 'unverified-bob') {
    return { uid: 'bob', email: 'bob@example.com', email_verified: false, name: 'Bob' };
  }
  if (token.startsWith('valid-')) {
    const uid = token.slice('valid-'.length);
    return { uid, email: `${uid}@example.com`, email_verified: true, name: uid };
  }
  throw new Error('Invalid token');
};

describe('Daily.co Integration & Security Suite', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  // =========================================================================
  // 1. Server-Side Daily Validation & Client Helpers
  // =========================================================================
  describe('1. Server-side Daily Domain & REST API Client', () => {
    it('sanitizes Daily domains and rejects unsafe/SSRF hosts', () => {
      expect(sanitizeDailyDomain('nixtalk.daily.co')).toBe('nixtalk.daily.co');
      expect(sanitizeDailyDomain('https://NixTalk.Daily.co/some/path/')).toBe('nixtalk.daily.co');
      expect(sanitizeDailyDomain('nixtalk.daily.co:443')).toBe('nixtalk.daily.co');
      expect(sanitizeDailyDomain('localhost')).toBeNull();
      expect(sanitizeDailyDomain('127.0.0.1')).toBeNull();
      expect(sanitizeDailyDomain('169.254.169.254')).toBeNull();
      expect(sanitizeDailyDomain('')).toBeNull();
      expect(sanitizeDailyDomain(null)).toBeNull();
    });

    it('validates room names strictly and builds HTTPS Daily URLs', () => {
      expect(sanitizeDailyRoomName('call_room_123-abc')).toBe('call_room_123-abc');
      expect(sanitizeDailyRoomName('../escape')).toBeNull();
      expect(sanitizeDailyRoomName('a')).toBeNull();
      expect(sanitizeDailyRoomName('bad room name')).toBeNull();
      expect(buildDailyRoomUrl('https://nixtalk.daily.co/', 'call_abc_123')).toBe(
        'https://nixtalk.daily.co/call_abc_123'
      );
    });

    it('rejects initialization without API key or valid domain', () => {
      expect(() =>
        createDailyApiClient({ apiKey: '', domain: 'nixtalk.daily.co' })
      ).toThrowError(DailyApiError);
      expect(() =>
        createDailyApiClient({ apiKey: 'secret-val', domain: 'localhost' })
      ).toThrowError(DailyApiError);
    });

    it('creates private rooms, recovers from duplicate 400, and recreates expired rooms', async () => {
      const calls: Array<{ url: string; method: string; body?: any }> = [];
      let phase: 'create_ok' | 'duplicate_active' | 'duplicate_expired' = 'create_ok';
      let deletedExpired = false;

      const mockFetch: typeof fetch = vi.fn(async (input: any, init?: any) => {
        const url = String(input);
        const method = init?.method || 'GET';
        const body = init?.body ? JSON.parse(init.body) : undefined;
        calls.push({ url, method, body });

        if (url.endsWith('/rooms') && method === 'POST') {
          if (phase === 'create_ok' || deletedExpired) {
            return new Response(
              JSON.stringify({
                id: 'room_1',
                name: body.name,
                url: `https://nixtalk.daily.co/${body.name}`,
                privacy: 'private',
                config: { exp: body.properties.exp },
              }),
              { status: 200 }
            );
          }
          return new Response(
            JSON.stringify({ error: 'invalid-request-error', info: 'room already exists' }),
            { status: 400 }
          );
        }

        if (url.includes('/rooms/call_room_1') && method === 'GET') {
          return new Response(
            JSON.stringify({
              id: 'room_1',
              name: 'call_room_1',
              url: 'https://nixtalk.daily.co/call_room_1',
              privacy: 'private',
              config: { exp: phase === 'duplicate_expired' ? 900 : 2500 },
            }),
            { status: 200 }
          );
        }

        if (url.includes('/rooms/call_room_1') && method === 'DELETE') {
          deletedExpired = true;
          return new Response(JSON.stringify({ deleted: true }), { status: 200 });
        }

        return new Response('{}', { status: 404 });
      }) as any;

      const client = createDailyApiClient({
        apiKey: 'daily_test_secret_12345',
        domain: 'nixtalk.daily.co',
        fetchFn: mockFetch,
        nowSec: () => 1000,
      });

      const created = await client.ensurePrivateRoom({ roomName: 'call_room_1' });
      expect(created.privacy).toBe('private');
      expect(created.url).toBe('https://nixtalk.daily.co/call_room_1');
      expect(calls[0].body.properties.enable_screenshare).toBe(true);
      expect(calls[0].body.properties.eject_at_room_exp).toBe(true);

      phase = 'duplicate_active';
      const existing = await client.ensurePrivateRoom({ roomName: 'call_room_1' });
      expect(existing.exp).toBe(2500);

      phase = 'duplicate_expired';
      deletedExpired = false;
      const recreated = await client.ensurePrivateRoom({ roomName: 'call_room_1' });
      expect(deletedExpired).toBe(true);
      expect(recreated.exp).toBe(1000 + 4 * 3600);
    });

    it('classifies 401, 429, and request timeouts without exposing DAILY_API_KEY', async () => {
      const secretKey = 'daily_super_secret_token_never_expose';

      const client401 = createDailyApiClient({
        apiKey: secretKey,
        domain: 'nixtalk.daily.co',
        fetchFn: vi.fn(async () => new Response('Unauthorized', { status: 401 })) as any,
      });
      await expect(client401.verifyCredentials()).rejects.toMatchObject({
        statusCode: 401,
        code: 'daily_unauthorized',
      });
      try {
        await client401.verifyCredentials();
      } catch (e: any) {
        expect(e.message).not.toContain(secretKey);
      }

      const client429 = createDailyApiClient({
        apiKey: secretKey,
        domain: 'nixtalk.daily.co',
        fetchFn: vi.fn(async () => new Response('Rate limited', { status: 429 })) as any,
      });
      await expect(client429.verifyCredentials()).rejects.toMatchObject({
        statusCode: 429,
        code: 'daily_rate_limited',
      });

      const clientTimeout = createDailyApiClient({
        apiKey: secretKey,
        domain: 'nixtalk.daily.co',
        fetchFn: vi.fn(async () => {
          const err = new Error('Aborted');
          err.name = 'AbortError';
          throw err;
        }) as any,
      });
      await expect(clientTimeout.verifyCredentials()).rejects.toMatchObject({
        statusCode: 504,
        code: 'daily_timeout',
      });
    });
  });

  // =========================================================================
  // 2. Backend HTTP Endpoint Auth, Permissions & Room/Token Minting
  // =========================================================================
  describe('2. Express /api/daily/* Endpoints & Security Enforcement', () => {
    it('reports unconfigured state honestly on /api/daily/status and falls back cleanly on /api/daily/token', async () => {
      const store: DocMap = new Map([
        [
          'calls/call_unconf_1',
          {
            roomId: 'call_room_unconf',
            callerUid: 'alice',
            recipientUid: 'bob',
            status: 'accepted',
          },
        ],
      ]);

      const app = await createApp({
        skipVite: true,
        disableBackgroundWorkers: true,
        verifyIdToken,
        firestore: createTestFirestore(store) as unknown as FirebaseFirestore.Firestore,
        dailyConfig: { apiKey: '', domain: 'nixtalk.daily.co' },
      });
      const { server, baseUrl } = await startTestServer(app);
      try {
        const statusRes = await fetch(`${baseUrl}/api/daily/status`);
        expect(statusRes.status).toBe(200);
        const statusBody = await statusRes.json();
        expect(statusBody.configured).toBe(false);
        expect(statusBody.apiKeyConfigured).toBe(false);
        expect(statusBody.domain).toBe('nixtalk.daily.co');

        const tokenRes = await fetch(`${baseUrl}/api/daily/token`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer valid-alice',
          },
          body: JSON.stringify({
            roomId: 'call_room_unconf',
            callId: 'call_unconf_1',
            userId: 'alice',
            userName: 'Alice',
          }),
        });
        expect(tokenRes.status).toBe(200);
        const tokenBody = await tokenRes.json();
        expect(tokenBody.configured).toBe(false);
        expect(tokenBody.token).toBeNull();
      } finally {
        await new Promise<void>((r) => server.close(() => r()));
      }
    });

    it('enforces auth, email verification, identity matching, and room/call permissions on /api/daily/*', async () => {
      const dailySecret = 'daily_test_api_secret_do_not_leak';
      const store: DocMap = new Map([
        [
          'calls/call_active_1',
          {
            roomId: 'call_active_room',
            callerUid: 'alice',
            recipientUid: 'bob',
            status: 'accepted',
          },
        ],
        [
          'calls/call_ended_1',
          {
            roomId: 'call_ended_room',
            callerUid: 'alice',
            recipientUid: 'bob',
            status: 'ended',
          },
        ],
        [
          'rooms/voice_room_1',
          {
            status: 'live',
            hostUserId: 'alice',
            speakerUids: ['speaker_1'],
            listenerUids: ['listener_1'],
          },
        ],
      ]);

      const mockDailyFetch: typeof fetch = vi.fn(async (input: any, init?: any) => {
        const url = String(input);
        const method = init?.method || 'GET';
        const body = init?.body ? JSON.parse(init.body) : undefined;
        expect(init?.headers?.Authorization).toBe(`Bearer ${dailySecret}`);

        if (url.endsWith('/rooms?limit=1') && method === 'GET') {
          return new Response(JSON.stringify({ total_count: 0, data: [] }), { status: 200 });
        }
        if (url.endsWith('/rooms') && method === 'POST') {
          return new Response(
            JSON.stringify({
              id: 'd_room_1',
              name: body.name,
              url: `https://nixtalk.daily.co/${body.name}`,
              privacy: 'private',
              config: { exp: body.properties.exp },
            }),
            { status: 200 }
          );
        }
        if (url.endsWith('/meeting-tokens') && method === 'POST') {
          return new Response(
            JSON.stringify({
              token: `daily.jwt.${body.properties.room_name}.${body.properties.user_id}.owner_${body.properties.is_owner}.scr_${body.properties.enable_screenshare}`,
            }),
            { status: 200 }
          );
        }
        if (url.endsWith('/presence') && method === 'GET') {
          return new Response(
            JSON.stringify({
              total_count: 2,
              data: [
                { id: 'p1', userId: 'alice', userName: 'Alice' },
                { id: 'p2', userId: 'bob', userName: 'Bob' },
              ],
            }),
            { status: 200 }
          );
        }
        return new Response('{}', { status: 404 });
      }) as any;

      const app = await createApp({
        skipVite: true,
        disableBackgroundWorkers: true,
        verifyIdToken,
        firestore: createTestFirestore(store) as unknown as FirebaseFirestore.Firestore,
        dailyConfig: { apiKey: dailySecret, domain: 'nixtalk.daily.co', fetchFn: mockDailyFetch },
      });

      const { server, baseUrl } = await startTestServer(app);
      try {
        // 1. /api/daily/status verifies live API key cleanly without exposing secret
        const statusRes = await fetch(`${baseUrl}/api/daily/status`);
        const statusBody = await statusRes.json();
        expect(statusRes.status).toBe(200);
        expect(statusBody.configured).toBe(true);
        expect(statusBody.valid).toBe(true);
        expect(JSON.stringify(statusBody)).not.toContain(dailySecret);

        // 2. Unauthenticated request rejected with 401
        const unauthRes = await fetch(`${baseUrl}/api/daily/token`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ roomId: 'call_active_room', callId: 'call_active_1' }),
        });
        expect(unauthRes.status).toBe(401);

        // 3. Unverified email rejected with 403
        const unverifiedRes = await fetch(`${baseUrl}/api/daily/token`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer unverified-bob',
          },
          body: JSON.stringify({ roomId: 'call_active_room', callId: 'call_active_1' }),
        });
        expect(unverifiedRes.status).toBe(403);
        const unverifiedBody = await unverifiedRes.json();
        expect(unverifiedBody.code).toBe('email_not_verified');

        // 4. Identity spoofing rejected with 403
        const spoofRes = await fetch(`${baseUrl}/api/daily/token`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer valid-alice',
          },
          body: JSON.stringify({
            roomId: 'call_active_room',
            callId: 'call_active_1',
            userId: 'bob',
          }),
        });
        expect(spoofRes.status).toBe(403);

        // 5. Non-participant blocked with 403
        const outsiderRes = await fetch(`${baseUrl}/api/daily/token`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer valid-charlie',
          },
          body: JSON.stringify({ roomId: 'call_active_room', callId: 'call_active_1' }),
        });
        expect(outsiderRes.status).toBe(403);

        // 6. Ended call blocked with 403
        const endedRes = await fetch(`${baseUrl}/api/daily/token`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer valid-alice',
          },
          body: JSON.stringify({ roomId: 'call_ended_room', callId: 'call_ended_1' }),
        });
        expect(endedRes.status).toBe(403);

        // 7. Listen-only member cannot provision room via POST /api/daily/room
        const listenerRoomRes = await fetch(`${baseUrl}/api/daily/room`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer valid-listener_1',
          },
          body: JSON.stringify({ roomId: 'voice_room_1' }),
        });
        expect(listenerRoomRes.status).toBe(403);

        // 8. Authorized 1:1 call participant creates private room & receives scoped meeting token
        const roomRes = await fetch(`${baseUrl}/api/daily/room`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer valid-alice',
          },
          body: JSON.stringify({
            roomId: 'call_active_room',
            callId: 'call_active_1',
            userId: 'alice',
            callType: 'video',
          }),
        });
        expect(roomRes.status).toBe(200);
        const roomBody = await roomRes.json();
        expect(roomBody.configured).toBe(true);
        expect(roomBody.privacy).toBe('private');
        expect(roomBody.roomUrl).toBe('https://nixtalk.daily.co/call_active_room');

        const tokenRes = await fetch(`${baseUrl}/api/daily/token`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer valid-bob',
          },
          body: JSON.stringify({
            roomId: 'call_active_room',
            callId: 'call_active_1',
            userId: 'bob',
            userName: 'Bob Mobile',
            callType: 'video',
          }),
        });
        expect(tokenRes.status).toBe(200);
        const tokenBody = await tokenRes.json();
        expect(tokenBody.configured).toBe(true);
        expect(tokenBody.identity).toBe('bob');
        expect(tokenBody.enableScreenshare).toBe(true);
        expect(tokenBody.token).toContain('call_active_room.bob.owner_false.scr_true');
        expect(JSON.stringify(tokenBody)).not.toContain(dailySecret);

        // 9. Listener token disables screenshare & speaker ownership
        const listenerTokenRes = await fetch(`${baseUrl}/api/daily/token`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer valid-listener_1',
          },
          body: JSON.stringify({ roomId: 'voice_room_1' }),
        });
        expect(listenerTokenRes.status).toBe(200);
        const listenerTokenBody = await listenerTokenRes.json();
        expect(listenerTokenBody.canPublish).toBe(false);
        expect(listenerTokenBody.token).toContain('voice_room_1.listener_1.owner_false.scr_false');

        // 10. Host token grants owner & screenshare permissions
        const hostTokenRes = await fetch(`${baseUrl}/api/daily/token`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer valid-alice',
          },
          body: JSON.stringify({ roomId: 'voice_room_1' }),
        });
        expect(hostTokenRes.status).toBe(200);
        const hostTokenBody = await hostTokenRes.json();
        expect(hostTokenBody.token).toContain('voice_room_1.alice.owner_true.scr_true');

        // 11. Authorized room presence check succeeds & blocks outsider
        const presenceOutsider = await fetch(
          `${baseUrl}/api/daily/room-participants/voice_room_1`,
          { headers: { Authorization: 'Bearer valid-stranger' } }
        );
        expect(presenceOutsider.status).toBe(403);

        const presenceOk = await fetch(
          `${baseUrl}/api/daily/room-participants/voice_room_1`,
          { headers: { Authorization: 'Bearer valid-alice' } }
        );
        expect(presenceOk.status).toBe(200);
        const presenceBody = await presenceOk.json();
        expect(presenceBody.count).toBe(2);
      } finally {
        await new Promise<void>((r) => server.close(() => r()));
      }
    });
  });

  // =========================================================================
  // 3. Client DailyCallManager Lifecycle, Media, Screen Share & Fallback Tests
  // =========================================================================
  describe('3. Client DailyCallManager (Android, iPhone & Laptop Calling)', () => {
    beforeEach(() => {
      mockDailyCallState.reset();
    });

    it('probes backend token securely and connects audio+video, degrading camera failure cleanly to voice', async () => {
      vi.stubGlobal(
        'fetch',
        vi.fn(async (url: any, init?: any) => {
          expect(String(url)).toBe('/api/daily/token');
          expect(init?.headers?.Authorization).toBe('Bearer mock_firebase_jwt');
          return new Response(
            JSON.stringify({
              configured: true,
              token: 'daily_meeting_jwt',
              roomUrl: 'https://nixtalk.daily.co/call_r1',
              roomName: 'call_r1',
              domain: 'nixtalk.daily.co',
            }),
            { status: 200 }
          );
        })
      );

      const onRemoteCamera = vi.fn();
      const onRemoteScreen = vi.fn();
      const onCameraStateChange = vi.fn();
      const onConnectionStateChange = vi.fn();

      const manager = new DailyCallManager(
        'call_1',
        'call_r1',
        'user_caller_daily',
        'Caller Daily',
        {
          onRemoteCameraStream: onRemoteCamera,
          onRemoteScreenStream: onRemoteScreen,
          onCameraStateChange,
          onConnectionStateChange,
        }
      );

      mockDailyCallState.failNextJoinWithVideo = true;
      const result = await manager.connectAndStart({
        withVideo: true,
        facingMode: 'user',
        isMuted: false,
      });

      expect(result.configured).toBe(true);
      expect(result.connected).toBe(true);
      expect(result.cameraActive).toBe(false);
      expect(onCameraStateChange).toHaveBeenCalledWith(false, expect.any(String));
      expect(onConnectionStateChange).toHaveBeenCalledWith('connected');
      expect(mockDailyCallState.joinCalls).toHaveLength(2);
      expect(mockDailyCallState.joinCalls[1].videoSource).toBe(false);

      manager.destroy();
    });

    it('handles remote audio, remote video, remote screen share, native share retry, and custom streams', async () => {
      const onRemoteCamera = vi.fn();
      const onRemoteScreen = vi.fn();
      const onRemoteAudioStateChange = vi.fn();
      const onRemoteScreenShareEnded = vi.fn();

      // Stub minimal document audio/video element handling when running in node environment
      const createdEls: any[] = [];
      if (typeof (globalThis as any).document === 'undefined') {
        vi.stubGlobal('document', {
          createElement: vi.fn((tag: string) => {
            const el = {
              tagName: tag.toUpperCase(),
              id: '',
              autoplay: false,
              playsInline: false,
              muted: false,
              paused: false,
              srcObject: null as any,
              style: {},
              parentNode: { removeChild: vi.fn() },
              play: vi.fn().mockResolvedValue(undefined),
              pause: vi.fn(),
            };
            createdEls.push(el);
            return el;
          }),
          body: {
            appendChild: vi.fn(),
          },
        });
      }

      const manager = new DailyCallManager(
        'call_2',
        'call_r2',
        'user_caller_daily',
        'Caller Daily',
        {
          onRemoteCameraStream: onRemoteCamera,
          onRemoteScreenStream: onRemoteScreen,
          onRemoteAudioStateChange,
          onRemoteScreenShareEnded,
        }
      );

      const result = await manager.connectAndStart({
        withVideo: true,
        preFetchedToken: {
          configured: true,
          token: 'daily_tok_2',
          url: 'https://nixtalk.daily.co/call_r2',
        },
      });
      expect(result.connected).toBe(true);
      expect(result.cameraActive).toBe(true);

      // Remote audio track started
      const remoteAudio = new MockMediaStreamTrack('audio', 'rem_aud_1');
      mockDailyCallState.emit('track-started', {
        action: 'track-started',
        participant: { session_id: 'peer_1', local: false },
        track: remoteAudio,
        type: 'audio',
      });
      expect(onRemoteAudioStateChange).toHaveBeenCalledWith(true);

      // Remote camera track started & attached
      const remoteCam = new MockMediaStreamTrack('video', 'rem_vid_1');
      mockDailyCallState.emit('track-started', {
        action: 'track-started',
        participant: { session_id: 'peer_1', local: false },
        track: remoteCam,
        type: 'video',
      });
      expect(onRemoteCamera).toHaveBeenCalled();

      // Remote screen track started and stopped
      const remoteScr = new MockMediaStreamTrack('video', 'rem_scr_1');
      mockDailyCallState.emit('track-started', {
        action: 'track-started',
        participant: { session_id: 'peer_1', local: false },
        track: remoteScr,
        type: 'screenVideo',
      });
      expect(onRemoteScreen).toHaveBeenLastCalledWith(expect.any(Object));

      mockDailyCallState.emit('track-stopped', {
        action: 'track-stopped',
        participant: { session_id: 'peer_1', local: false },
        track: remoteScr,
        type: 'screenVideo',
      });
      expect(onRemoteScreenShareEnded).toHaveBeenCalled();

      // Native screen share automatically retries without HD constraint on Android Chrome OverconstrainedError
      mockDailyCallState.failFirstScreenShareWithOverconstrained = true;
      const scrResult = await manager.setScreenShareEnabled(true, { captureSystemAudio: true });
      expect(scrResult.stream).not.toBeNull();
      expect(scrResult.hasSystemAudio).toBe(true);
      expect(mockDailyCallState.screenShareCalls).toHaveLength(2);

      // Custom canvas/rear-camera screen stream works on iOS Safari / mobile
      const customTrack = new MockMediaStreamTrack('video', 'wb_track_1');
      const customStream = new MockMediaStream([customTrack]) as unknown as MediaStream;
      const customRes = await manager.publishCustomScreenStream(customStream);
      expect(customRes.stream).toBe(customStream);
      expect(mockDailyCallState.screenShareCalls[2].mediaStream).toBe(customStream);

      // Camera flip, stats, and clean destroy
      await manager.flipCamera('environment');
      expect(mockDailyCallState.cycleCameraCalls).toHaveLength(1);

      const stats = await manager.getAudioStats();
      expect(stats.codec).toContain('Daily SFU');
      expect(stats.rttMs).toBe(34);

      manager.destroy();
      expect(mockDailyCallState.callObjMock.leave).toHaveBeenCalled();
    });
  });

  // =========================================================================
  // 4. Security & Fallback Integration Checks
  // =========================================================================
  describe('4. Security & Fallback Integration Guards', () => {
    it('never references DAILY_API_KEY or VITE_DAILY in frontend source code', () => {
      const srcDir = path.resolve(__dirname, '../..');
      const walk = (dir: string): string[] => {
        const entries = fs.readdirSync(dir, { withFileTypes: true });
        return entries.flatMap((entry) => {
          const full = path.join(dir, entry.name);
          if (entry.isDirectory()) {
            if (entry.name === '__tests__' || entry.name === 'node_modules') return [];
            return walk(full);
          }
          if (!/\.(ts|tsx|js|jsx)$/.test(entry.name)) return [];
          if (entry.name === 'dailyServer.ts') return [];
          return [full];
        });
      };

      const files = walk(srcDir);
      for (const file of files) {
        const content = fs.readFileSync(file, 'utf8');
        expect(content).not.toContain('VITE_DAILY_API_KEY');
        expect(content).not.toContain('DAILY_API_KEY');
      }
    });

    it('preserves Daily primary, LiveKit fallback, and WebRTC fallback ordering in WhatsAppCallModal', () => {
      const modalSrc = fs.readFileSync(
        path.resolve(__dirname, '../../components/calling/WhatsAppCallModal.tsx'),
        'utf8'
      );
      const dailyStartIdx = modalSrc.indexOf('new DailyCallManager(');
      const lkStartIdx = modalSrc.indexOf('new LiveKitCallManager(');
      const webrtcFallbackIdx = modalSrc.indexOf('startWebRtcFallback(');

      expect(dailyStartIdx).toBeGreaterThan(-1);
      expect(lkStartIdx).toBeGreaterThan(dailyStartIdx);
      expect(webrtcFallbackIdx).toBeGreaterThan(lkStartIdx);
      expect(modalSrc).toContain('dailyManagerRef.current.attachRemoteCamera');
      expect(modalSrc).toContain('dailyManagerRef.current.attachRemoteScreen');
      expect(modalSrc).toContain("'Daily.co SFU'");
    });
  });
});
