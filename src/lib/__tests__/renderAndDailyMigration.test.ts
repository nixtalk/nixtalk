import { describe, it, expect, vi, beforeEach } from 'vitest';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import {
  parseServiceAccountJson,
  resolveFirebaseAdminConfig,
} from '../../../server/firebaseAdminConfig';
import {
  parseAllowedOrigins,
  isOriginAllowed,
  createCorsMiddleware,
} from '../../../server/corsConfig';
import {
  getApiBaseUrl,
  apiUrl,
  apiFetch,
  readApiErrorMessage,
} from '../apiClient';
import { APP_CONFIG, getAppBaseUrl } from '../appConfig';
import {
  DailyRoomAudioClient,
  resolvePreferredVoiceProvider,
  VOICE_PROVIDER_DEFAULT,
} from '../dailyRoomAudioService';
import { DEFAULT_CREATOR_POLICY } from '../economyConfig';

function createEphemeralServiceAccountJson() {
  const { privateKey } = crypto.generateKeyPairSync('rsa', {
    modulusLength: 2048,
    privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
    publicKeyEncoding: { type: 'spki', format: 'pem' },
  });
  return JSON.stringify({
    project_id: 'nixtalk-test-project',
    client_email: 'render-test@nixtalk-test-project.iam.gserviceaccount.com',
    private_key: privateKey.replace(/\n/g, '\\n'),
  });
}

describe('Render & Daily.co Migration Safeguards', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  describe('server/firebaseAdminConfig', () => {
    it('falls back to ADC defaults when FIREBASE_SERVICE_ACCOUNT_JSON is unset', () => {
      const resolved = resolveFirebaseAdminConfig(
        {
          projectId: 'default-proj',
          storageBucket: 'default.appspot.com',
          firestoreDatabaseId: 'custom-db',
        },
        {}
      );
      expect(resolved.mode).toBe('adc_default');
      expect(resolved.credential).toBeUndefined();
      expect(resolved.projectId).toBe('default-proj');
      expect(resolved.storageBucket).toBe('default.appspot.com');
      expect(resolved.firestoreDatabaseId).toBe('custom-db');
    });

    it('parses service account JSON and normalizes escaped newlines in private_key', () => {
      const rawJson = createEphemeralServiceAccountJson();
      const parsed = parseServiceAccountJson(rawJson);
      expect(parsed.project_id).toBe('nixtalk-test-project');
      expect(parsed.private_key).toContain('\n');
      expect(parsed.private_key).not.toContain('\\n');

      const resolved = resolveFirebaseAdminConfig(
        { firestoreDatabaseId: 'fallback-db' },
        {
          FIREBASE_SERVICE_ACCOUNT_JSON: rawJson,
          FIREBASE_FIRESTORE_DATABASE_ID: 'prod-db',
        }
      );
      expect(resolved.mode).toBe('service_account_json');
      expect(resolved.credential).toBeDefined();
      expect(resolved.projectId).toBe('nixtalk-test-project');
      expect(resolved.firestoreDatabaseId).toBe('prod-db');
    });

    it('rejects invalid JSON or missing fields without leaking secret contents', () => {
      const secretMarker = 'SUPER_SECRET_MARKER_DO_NOT_LEAK';
      expect(() => parseServiceAccountJson(`{not-json-${secretMarker}`)).toThrow(
        'FIREBASE_SERVICE_ACCOUNT_JSON is not valid JSON.'
      );
      try {
        parseServiceAccountJson(`{not-json-${secretMarker}`);
      } catch (err: any) {
        expect(String(err.message)).not.toContain(secretMarker);
      }

      expect(() =>
        parseServiceAccountJson(JSON.stringify({ project_id: 'only-id' }))
      ).toThrow('missing required fields');
    });
  });

  describe('server/corsConfig', () => {
    it('parses valid origins and ignores wildcards and unsafe schemes', () => {
      const origins = parseAllowedOrigins({
        ALLOWED_ORIGINS: 'https://nixtalk.app/, *, javascript:alert(1), http://localhost:3000 ',
        APP_URL: 'https://api.nixtalk.app',
      });
      expect(origins).toEqual([
        'https://nixtalk.app',
        'http://localhost:3000',
        'https://api.nixtalk.app',
      ]);
      expect(origins).not.toContain('*');
    });

    it('allows no-origin, allowlisted, and same-origin requests while denying unknown origins', () => {
      const allowed = ['https://nixtalk.app'];
      expect(isOriginAllowed({ allowedOrigins: allowed })).toBe(true);
      expect(
        isOriginAllowed({ origin: 'https://nixtalk.app', allowedOrigins: allowed })
      ).toBe(true);
      expect(
        isOriginAllowed({
          origin: 'https://my-service.onrender.com',
          allowedOrigins: allowed,
          host: 'my-service.onrender.com',
          forwardedProto: 'https',
        })
      ).toBe(true);
      expect(
        isOriginAllowed({
          origin: 'https://evil.example.org',
          allowedOrigins: allowed,
          host: 'my-service.onrender.com',
          forwardedProto: 'https',
        })
      ).toBe(false);
    });

    it('returns 403 for disallowed cross-origin /api requests and 204 for allowed preflight', () => {
      const middleware = createCorsMiddleware(['https://nixtalk.app']);

      // Disallowed /api request
      const reqDenied: any = {
        method: 'GET',
        path: '/api/economy/summary',
        headers: { origin: 'https://evil.example.org', host: 'nixtalk.onrender.com' },
      };
      const resDenied: any = {
        statusCode: 200,
        headers: {} as Record<string, string>,
        setHeader(k: string, v: string) {
          this.headers[k] = v;
        },
        status(code: number) {
          this.statusCode = code;
          return this;
        },
        json(body: any) {
          this.body = body;
          return this;
        },
      };
      const nextDenied = vi.fn();
      middleware(reqDenied, resDenied, nextDenied);
      expect(resDenied.statusCode).toBe(403);
      expect(nextDenied).not.toHaveBeenCalled();

      // Allowed OPTIONS preflight
      const reqOptions: any = {
        method: 'OPTIONS',
        path: '/api/daily/token',
        headers: { origin: 'https://nixtalk.app', host: 'nixtalk.onrender.com' },
      };
      const resOptions: any = {
        statusCode: 200,
        headers: {} as Record<string, string>,
        setHeader(k: string, v: string) {
          this.headers[k] = v;
        },
        status(code: number) {
          this.statusCode = code;
          return this;
        },
        end() {
          return this;
        },
      };
      const nextOptions = vi.fn();
      middleware(reqOptions, resOptions, nextOptions);
      expect(resOptions.statusCode).toBe(204);
      expect(resOptions.headers['Access-Control-Allow-Origin']).toBe('https://nixtalk.app');
      expect(resOptions.headers['Access-Control-Allow-Origin']).not.toBe('*');
      expect(nextOptions).not.toHaveBeenCalled();
    });
  });

  describe('src/lib/apiClient & appConfig', () => {
    it('normalizes valid API base URLs and rejects unsafe schemes', () => {
      expect(getApiBaseUrl({})).toBe('');
      expect(getApiBaseUrl({ VITE_API_BASE_URL: 'https://nixtalk.onrender.com/' })).toBe(
        'https://nixtalk.onrender.com'
      );
      expect(getApiBaseUrl({ VITE_API_BASE_URL: 'javascript:alert(1)' })).toBe('');
      expect(apiUrl('api/health', { VITE_API_BASE_URL: 'https://nixtalk.onrender.com/' })).toBe(
        'https://nixtalk.onrender.com/api/health'
      );
      expect(apiUrl('/api/health', {})).toBe('/api/health');
    });

    it('attaches Bearer token and retries idempotent GET on transient 503', async () => {
      const fetchSpy = vi
        .spyOn(globalThis, 'fetch')
        .mockResolvedValueOnce(new Response(JSON.stringify({ error: 'busy' }), { status: 503 }))
        .mockResolvedValueOnce(new Response(JSON.stringify({ ok: true }), { status: 200 }));

      const res = await apiFetch('/api/health', {
        method: 'GET',
        getAuthToken: async () => 'test-id-token',
      });
      expect(res.ok).toBe(true);
      expect(fetchSpy).toHaveBeenCalledTimes(2);
      const sentHeaders = fetchSpy.mock.calls[0][1]?.headers as Headers;
      expect(sentHeaders.get('Authorization')).toBe('Bearer test-id-token');
    });

    it('extracts structured API error messages safely', async () => {
      const resp = new Response(JSON.stringify({ error: 'Forbidden: access denied' }), {
        status: 403,
      });
      expect(await readApiErrorMessage(resp, 'Fallback')).toBe('Forbidden: access denied');
    });

    it('does not hardcode AI Studio preview origins in APP_CONFIG defaults', () => {
      expect(APP_CONFIG.STABLE_ORIGIN).not.toContain('ais-dev-');
      expect(APP_CONFIG.STABLE_ORIGIN).not.toContain('ais-pre-');
      expect(getAppBaseUrl()).not.toContain('ais-pre-');
    });
  });

  describe('src/lib/dailyRoomAudioService', () => {
    it('defaults voice provider to daily while preserving safe fallback selection', () => {
      expect(VOICE_PROVIDER_DEFAULT).toBe('daily');
      expect(
        resolvePreferredVoiceProvider({ dailyConfigured: true, livekitConfigured: true })
      ).toBe('daily');
      expect(
        resolvePreferredVoiceProvider({ dailyConfigured: false, livekitConfigured: true })
      ).toBe('livekit');
      expect(
        resolvePreferredVoiceProvider({ dailyConfigured: false, livekitConfigured: false })
      ).toBe('webrtc-mesh');
      expect(
        resolvePreferredVoiceProvider({
          dailyConfigured: true,
          livekitConfigured: true,
          preferred: 'livekit',
        })
      ).toBe('livekit');
    });

    it('handles unconfigured Daily.co backend cleanly without throwing', async () => {
      const client = new DailyRoomAudioClient(undefined, {
        fetchFn: async () =>
          new Response(
            JSON.stringify({
              configured: false,
              token: null,
              roomUrl: null,
              message: 'DAILY_API_KEY missing',
            }),
            { status: 200 }
          ),
        getAuthToken: async () => 'tok',
      });

      const result = await client.connectToRoom({
        roomId: 'room_123',
        userId: 'user_1',
        userName: 'Alice',
        role: 'host',
      });

      expect(result).toEqual({
        configured: false,
        connected: false,
        provider: 'daily',
        reason: 'DAILY_API_KEY missing',
      });
      expect(client.getStatus().isConnected).toBe(false);
      expect(client.getStatus().error).toBeNull();
    });

    it('supports Daily room connect, speaker mic gating, mute/unmute, and clean teardown', async () => {
      const listeners = new Map<string, (...args: any[]) => void>();
      const fakeCall: any = {
        on: vi.fn((event: string, cb: (...args: any[]) => void) => listeners.set(event, cb)),
        join: vi.fn(async () => {}),
        setLocalAudio: vi.fn(async () => {}),
        leave: vi.fn(async () => {}),
        destroy: vi.fn(async () => {}),
      };

      const client = new DailyRoomAudioClient(undefined, {
        createCallObject: () => fakeCall,
        fetchFn: async () =>
          new Response(
            JSON.stringify({
              configured: true,
              token: 'daily-tok-123',
              roomUrl: 'https://nixtalk.daily.co/room_abc',
              canPublish: false,
            }),
            { status: 200 }
          ),
        getAuthToken: async () => 'fb-tok',
      });

      const connected = await client.connectToRoom({
        roomId: 'room_abc',
        userId: 'u_listener',
        userName: 'Bob',
        role: 'listener',
      });
      expect(connected).toEqual({ configured: true, connected: true, provider: 'daily' });
      expect(fakeCall.join).toHaveBeenCalledWith(
        expect.objectContaining({
          url: 'https://nixtalk.daily.co/room_abc',
          token: 'daily-tok-123',
          startAudioOff: true,
          startVideoOff: true,
        })
      );

      // Listener cannot unmute without permission
      const unmuteDenied = await client.setMicrophoneEnabled(true, 'u_listener', false);
      expect(unmuteDenied).toBe(false);
      expect(fakeCall.setLocalAudio).not.toHaveBeenCalled();

      // Host promotes listener to speaker
      await client.upgradeRoleToSpeaker();
      const unmuteOk = await client.setMicrophoneEnabled(true, 'u_listener', true);
      expect(unmuteOk).toBe(true);
      expect(fakeCall.setLocalAudio).toHaveBeenCalledWith(true);

      // Active speaker event maps cleanly
      listeners.get('active-speaker-change')?.({ activeSpeaker: { peerId: 'local' } });
      expect(client.getStatus().activeSpeakers).toEqual(['u_listener']);

      await client.disconnect();
      expect(fakeCall.leave).toHaveBeenCalled();
      expect(fakeCall.destroy).toHaveBeenCalled();
      expect(client.getStatus().isConnected).toBe(false);
      expect(client.getStatus().activeSpeakers).toEqual([]);
    });
  });

  describe('Render blueprint, env safety & Diamond Economy invariants', () => {
    it('defines safe Render blueprint without auto-deploy or hardcoded secrets', () => {
      const renderYaml = fs.readFileSync(path.resolve('render.yaml'), 'utf8');
      expect(renderYaml).toContain('buildCommand: npm ci && npm run build');
      expect(renderYaml).toContain('startCommand: npm start');
      expect(renderYaml).toContain('healthCheckPath: /api/health');
      expect(renderYaml).toContain('autoDeploy: false');
      expect(renderYaml).not.toContain('VITE_DAILY_API_KEY');
      expect(renderYaml).not.toContain('VITE_CLOUDINARY_API_SECRET');
      expect(renderYaml).not.toContain('VITE_FIREBASE_SERVICE_ACCOUNT');
      expect(renderYaml).not.toContain('VITE_ATTACHMENT_SECRET');
    });

    it('keeps .env.example free of VITE_-prefixed backend secrets', () => {
      const envExample = fs.readFileSync(path.resolve('.env.example'), 'utf8');
      expect(envExample).toContain('ALLOWED_ORIGINS=');
      expect(envExample).toContain('VITE_API_BASE_URL=');
      expect(envExample).toContain('FIREBASE_SERVICE_ACCOUNT_JSON=');
      expect(envExample).toContain('VOICE_PROVIDER_DEFAULT="daily"');
      expect(envExample).not.toContain('VITE_DAILY_API_KEY');
      expect(envExample).not.toContain('VITE_FIREBASE_SERVICE_ACCOUNT_JSON');
      expect(envExample).not.toContain('VITE_CLOUDINARY_API_SECRET');
    });

    it('preserves existing Diamond Economy valuation and 50/50 Creator share', () => {
      expect(DEFAULT_CREATOR_POLICY.diamondNetValueUsdCents).toBe(0.5);
      expect(DEFAULT_CREATOR_POLICY.creatorSharePct).toBe(50);
      expect(DEFAULT_CREATOR_POLICY.platformSharePct).toBe(50);
    });
  });
});
