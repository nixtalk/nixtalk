/**
 * Server-side Daily.co REST API client & domain/room validation helpers.
 * Strictly backend-only: never import this module in browser/client code.
 */

export const DAILY_API_BASE_URL = 'https://api.daily.co/v1';

export class DailyApiError extends Error {
  public readonly statusCode: number;
  public readonly code: string;

  constructor(message: string, statusCode = 502, code = 'daily_api_error') {
    super(message);
    this.name = 'DailyApiError';
    this.statusCode = statusCode;
    this.code = code;
  }
}

export interface DailyRoomInfo {
  id?: string;
  name: string;
  url: string;
  privacy: 'private' | 'public';
  createdAt?: string;
  exp?: number;
}

export interface DailyMeetingTokenParams {
  roomName: string;
  userId: string;
  userName: string;
  expSec?: number;
  isOwner?: boolean;
  enableScreenshare?: boolean;
  startAudioOff?: boolean;
  startVideoOff?: boolean;
}

export function sanitizeDailyDomain(raw?: string | null): string | null {
  if (!raw || typeof raw !== 'string') return null;
  let cleaned = raw.trim().toLowerCase();
  if (!cleaned) return null;

  cleaned = cleaned.replace(/^https?:\/\//i, '');
  cleaned = cleaned.split('/')[0] || '';
  cleaned = cleaned.split('?')[0] || '';
  cleaned = cleaned.split('#')[0] || '';
  cleaned = cleaned.replace(/:\d+$/, '');
  cleaned = cleaned.replace(/\.+$/, '');

  if (!cleaned || cleaned.length > 253) return null;
  // Disallow localhost, private IPs, or arbitrary hosts without valid domain structure
  if (
    cleaned === 'localhost' ||
    /^\d{1,3}(\.\d{1,3}){3}$/.test(cleaned) ||
    cleaned.includes('..') ||
    !/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/.test(cleaned)
  ) {
    return null;
  }

  return cleaned;
}

export function sanitizeDailyRoomName(raw?: string | null): string | null {
  if (!raw || typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!/^[a-zA-Z0-9_-]{3,128}$/.test(trimmed)) return null;
  return trimmed;
}

export function buildDailyRoomUrl(domain: string, roomName: string): string {
  const cleanDomain = sanitizeDailyDomain(domain);
  const cleanRoom = sanitizeDailyRoomName(roomName);
  if (!cleanDomain || !cleanRoom) {
    throw new DailyApiError('Invalid Daily domain or room name.', 400, 'invalid_daily_room');
  }
  return `https://${cleanDomain}/${cleanRoom}`;
}

export function createDailyApiClient(config: {
  apiKey: string;
  domain: string;
  fetchFn?: typeof fetch;
  nowSec?: () => number;
  timeoutMs?: number;
}) {
  const apiKey = config.apiKey?.trim();
  const cleanDomain = sanitizeDailyDomain(config.domain);
  const fetchFn = config.fetchFn || fetch;
  const nowSec = config.nowSec || (() => Math.floor(Date.now() / 1000));
  const timeoutMs = config.timeoutMs ?? 10_000;

  if (!apiKey) {
    throw new DailyApiError('DAILY_API_KEY is not configured.', 503, 'daily_unconfigured');
  }
  if (!cleanDomain) {
    throw new DailyApiError('DAILY_DOMAIN is missing or invalid.', 503, 'invalid_daily_domain');
  }

  async function dailyRequest<T = any>(
    endpointPath: string,
    init: { method?: 'GET' | 'POST' | 'DELETE'; body?: Record<string, any> } = {}
  ): Promise<T> {
    const url = `${DAILY_API_BASE_URL}${endpointPath}`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const res = await fetchFn(url, {
        method: init.method || 'GET',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        ...(init.body !== undefined ? { body: JSON.stringify(init.body) } : {}),
        signal: controller.signal,
      });

      const rawText = await res.text().catch(() => '');
      let parsed: any = {};
      if (rawText) {
        try {
          parsed = JSON.parse(rawText);
        } catch {
          parsed = { info: rawText };
        }
      }

      if (!res.ok) {
        const upstreamMsg = String(parsed?.info || parsed?.error || res.statusText || 'Daily API request failed');
        const lowerMsg = upstreamMsg.toLowerCase();
        if (lowerMsg.includes('account-missing-payment-method') || lowerMsg.includes('payment') || lowerMsg.includes('billing')) {
          throw new DailyApiError(
            'Daily.co account requires a payment method or active plan (account-missing-payment-method).',
            402,
            'account_missing_payment_method'
          );
        }
        if (res.status === 401 || res.status === 403) {
          throw new DailyApiError(
            'Daily.co rejected DAILY_API_KEY (unauthorized). Verify your Daily API key in Secrets.',
            401,
            'daily_unauthorized'
          );
        }
        if (res.status === 429) {
          throw new DailyApiError(
            'Daily.co API rate limit reached. Please retry in a moment.',
            429,
            'daily_rate_limited'
          );
        }
        if (res.status === 404) {
          throw new DailyApiError(upstreamMsg || 'Daily room not found.', 404, 'daily_not_found');
        }
        if (res.status === 400) {
          throw new DailyApiError(upstreamMsg || 'Invalid Daily API request.', 400, 'daily_bad_request');
        }
        throw new DailyApiError(
          `Daily.co upstream service error (${res.status}).`,
          502,
          'daily_upstream_error'
        );
      }

      return parsed as T;
    } catch (err: any) {
      if (err instanceof DailyApiError) throw err;
      if (err?.name === 'AbortError') {
        throw new DailyApiError('Daily.co API request timed out.', 504, 'daily_timeout');
      }
      throw new DailyApiError(
        err?.message || 'Unable to reach Daily.co API service.',
        503,
        'daily_network_error'
      );
    } finally {
      clearTimeout(timer);
    }
  }

  return {
    domain: cleanDomain,

    async verifyCredentials(): Promise<{ valid: boolean; message: string }> {
      await dailyRequest('/rooms?limit=1', { method: 'GET' });
      return {
        valid: true,
        message: `Daily.co API credentials verified for domain ${cleanDomain}.`,
      };
    },

    async getRoom(roomName: string): Promise<DailyRoomInfo | null> {
      const safeName = sanitizeDailyRoomName(roomName);
      if (!safeName) {
        throw new DailyApiError('Invalid room name format.', 400, 'invalid_room_name');
      }
      try {
        const data = await dailyRequest<any>(`/rooms/${encodeURIComponent(safeName)}`, {
          method: 'GET',
        });
        return {
          id: data?.id,
          name: data?.name || safeName,
          url: data?.url || buildDailyRoomUrl(cleanDomain, safeName),
          privacy: data?.privacy === 'public' ? 'public' : 'private',
          createdAt: data?.created_at,
          exp: typeof data?.config?.exp === 'number' ? data.config.exp : undefined,
        };
      } catch (err: any) {
        if (err instanceof DailyApiError && err.statusCode === 404) {
          return null;
        }
        throw err;
      }
    },

    async ensurePrivateRoom(params: {
      roomName: string;
      expSec?: number;
      startVideoOff?: boolean;
    }): Promise<DailyRoomInfo> {
      const safeName = sanitizeDailyRoomName(params.roomName);
      if (!safeName) {
        throw new DailyApiError('Invalid room name format.', 400, 'invalid_room_name');
      }
      const exp = params.expSec ?? nowSec() + 4 * 60 * 60;

      try {
        const created = await dailyRequest<any>('/rooms', {
          method: 'POST',
          body: {
            name: safeName,
            privacy: 'private',
            properties: {
              exp,
              eject_at_room_exp: true,
              enable_screenshare: true,
              enable_chat: false,
              enable_knocking: false,
              start_audio_off: false,
              start_video_off: Boolean(params.startVideoOff),
            },
          },
        });
        return {
          id: created?.id,
          name: created?.name || safeName,
          url: created?.url || buildDailyRoomUrl(cleanDomain, safeName),
          privacy: created?.privacy === 'public' ? 'public' : 'private',
          createdAt: created?.created_at,
          exp: typeof created?.config?.exp === 'number' ? created.config.exp : exp,
        };
      } catch (err: any) {
        const msg = String(err?.message || '').toLowerCase();
        if (
          err instanceof DailyApiError &&
          err.statusCode === 400 &&
          (msg.includes('already exists') || msg.includes('duplicate'))
        ) {
          const existing = await this.getRoom(safeName);
          if (existing) {
            // If an expired room still lingers briefly before Daily GC, fail closed or delete & recreate
            if (typeof existing.exp === 'number' && existing.exp <= nowSec()) {
              await dailyRequest(`/rooms/${encodeURIComponent(safeName)}`, { method: 'DELETE' }).catch(() => {});
              const recreated = await dailyRequest<any>('/rooms', {
                method: 'POST',
                body: {
                  name: safeName,
                  privacy: 'private',
                  properties: {
                    exp,
                    eject_at_room_exp: true,
                    enable_screenshare: true,
                    enable_chat: false,
                    enable_knocking: false,
                    start_audio_off: false,
                    start_video_off: Boolean(params.startVideoOff),
                  },
                },
              });
              return {
                id: recreated?.id,
                name: recreated?.name || safeName,
                url: recreated?.url || buildDailyRoomUrl(cleanDomain, safeName),
                privacy: 'private',
                createdAt: recreated?.created_at,
                exp,
              };
            }
            return existing;
          }
        }
        throw err;
      }
    },

    async createMeetingToken(params: DailyMeetingTokenParams): Promise<string> {
      const safeName = sanitizeDailyRoomName(params.roomName);
      if (!safeName) {
        throw new DailyApiError('Invalid room name for token generation.', 400, 'invalid_room_name');
      }
      const exp = params.expSec ?? nowSec() + 4 * 60 * 60;
      const cleanUserName = (params.userName || 'NixTalk User').trim().slice(0, 80) || 'NixTalk User';

      const data = await dailyRequest<{ token?: string }>('/meeting-tokens', {
        method: 'POST',
        body: {
          properties: {
            room_name: safeName,
            user_id: params.userId,
            user_name: cleanUserName,
            exp,
            is_owner: Boolean(params.isOwner),
            enable_screenshare: params.enableScreenshare !== false,
            start_audio_off: Boolean(params.startAudioOff),
            start_video_off: Boolean(params.startVideoOff),
          },
        },
      });

      if (!data?.token || typeof data.token !== 'string') {
        throw new DailyApiError('Daily.co did not return a valid meeting token.', 502, 'daily_token_missing');
      }
      return data.token;
    },

    async getRoomPresence(roomName: string): Promise<{
      totalCount: number;
      participants: Array<{ id: string; userId?: string; userName?: string; joinedAt?: string }>;
    }> {
      const safeName = sanitizeDailyRoomName(roomName);
      if (!safeName) {
        throw new DailyApiError('Invalid room name.', 400, 'invalid_room_name');
      }
      const data = await dailyRequest<any>(`/rooms/${encodeURIComponent(safeName)}/presence`, {
        method: 'GET',
      });
      const rawList = Array.isArray(data?.data) ? data.data : [];
      return {
        totalCount: typeof data?.total_count === 'number' ? data.total_count : rawList.length,
        participants: rawList.map((p: any) => ({
          id: String(p.id || p.userId || ''),
          userId: typeof p.userId === 'string' ? p.userId : undefined,
          userName: typeof p.userName === 'string' ? p.userName : undefined,
          joinedAt: typeof p.joinTime === 'string' ? p.joinTime : undefined,
        })),
      };
    },
  };
}
