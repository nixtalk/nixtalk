import { auth } from './firebase';
import {
  CanonicalLanguageInfo,
  getLanguageCode,
  resolveSupportedLanguage,
} from './languageUtils';
import {
  buildTranslationCacheKey,
  computeContentHash,
  TRANSLATION_CACHE_VERSION,
} from './translationPolicy';
import {
  TranslationRequest,
  TranslationResult,
  UserProfile,
} from '../types';

export class TranslationRequestError extends Error {
  statusCode: number;
  retryable: boolean;

  constructor(message: string, statusCode = 500, retryable = true) {
    super(message);
    this.name = 'TranslationRequestError';
    this.statusCode = statusCode;
    this.retryable = retryable;
  }
}

export interface EffectiveTranslationLanguage {
  name: string;
  code: string;
  flag: string;
  dir: 'ltr' | 'rtl';
}

/**
 * Resolves the user's Personal Translation Language strictly separate from their
 * Learning Target Language (`targetLanguageCode` / `learningLanguages`).
 */
export function resolveEffectiveTranslationLanguage(
  userProfile?: Partial<UserProfile> | null
): EffectiveTranslationLanguage {
  const candidates = [
    userProfile?.preferredTranslationLanguage,
    userProfile?.preferredTranslationLanguageCode,
    userProfile?.explanationLanguage,
    userProfile?.explanationLanguageCode,
    Array.isArray(userProfile?.nativeLanguages) ? userProfile?.nativeLanguages[0] : undefined,
    userProfile?.nativeLanguageCode,
    'English',
  ];

  for (const raw of candidates) {
    if (typeof raw === 'string' && raw.trim()) {
      const resolved: CanonicalLanguageInfo | null = resolveSupportedLanguage(raw);
      if (resolved) {
        return {
          name: resolved.name,
          code: resolved.code,
          flag: resolved.flag,
          dir: resolved.dir,
        };
      }
    }
  }

  return {
    name: 'English',
    code: 'en',
    flag: '🇬🇧',
    dir: 'ltr',
  };
}

const MAX_CACHE_ENTRIES_PER_USER = 300;
const STORAGE_KEY_PREFIX = `nixtalk_translation_cache_v${TRANSLATION_CACHE_VERSION}_`;

const memoryCachesByUid = new Map<string, Map<string, TranslationResult>>();
const inFlightByCacheKey = new Map<string, Promise<TranslationResult>>();

function getSafeStorage(): Storage | null {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
  } catch {
    // Restricted storage environment
  }
  return null;
}

function hydrateUserCache(uid: string): Map<string, TranslationResult> {
  const existing = memoryCachesByUid.get(uid);
  if (existing) return existing;

  const map = new Map<string, TranslationResult>();
  const storage = getSafeStorage();
  if (storage && uid) {
    try {
      const raw = storage.getItem(`${STORAGE_KEY_PREFIX}${uid}`);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          for (const entry of parsed) {
            if (
              Array.isArray(entry) &&
              typeof entry[0] === 'string' &&
              entry[1] &&
              typeof entry[1].translatedText === 'string'
            ) {
              // Ensure cross-user safety: entry key must belong to this uid prefix
              if (entry[0].includes(`:${uid}:`)) {
                map.set(entry[0], entry[1]);
              }
            }
          }
        }
      }
    } catch {
      // Ignore corrupt cache
    }
  }

  memoryCachesByUid.set(uid, map);
  return map;
}

function persistUserCache(uid: string, map: Map<string, TranslationResult>): void {
  const storage = getSafeStorage();
  if (!storage || !uid) return;
  try {
    const entries = Array.from(map.entries()).slice(-MAX_CACHE_ENTRIES_PER_USER);
    storage.setItem(`${STORAGE_KEY_PREFIX}${uid}`, JSON.stringify(entries));
  } catch {
    // Ignore quota failures cleanly
  }
}

export function getTranslationLookupKey(
  uid: string,
  request: TranslationRequest
): string {
  const scopeType =
    request.scopeType ||
    (request.contentType === 'voice_room'
      ? 'voice_room'
      : request.contentType === 'chat'
      ? 'conversation'
      : 'general');
  const scopeId = request.conversationId || request.roomId || 'global';
  const contentHash = computeContentHash((request.text || '').trim());

  return buildTranslationCacheKey({
    uid,
    scopeType,
    scopeId,
    messageId: request.messageId || null,
    contentHash,
    sourceLanguage: request.sourceLanguage || 'auto',
    targetLanguage: request.targetLanguage,
    version: TRANSLATION_CACHE_VERSION,
  });
}

export function getCachedTranslation(
  uid: string,
  request: TranslationRequest
): TranslationResult | null {
  if (!uid || !request.text?.trim()) return null;
  const key = getTranslationLookupKey(uid, request);
  const map = hydrateUserCache(uid);
  const hit = map.get(key);
  if (!hit) return null;

  // Verify content still matches strictly (defense-in-depth against hash collisions)
  if (hit.originalText !== request.text.trim()) {
    map.delete(key);
    return null;
  }

  // LRU refresh
  map.delete(key);
  map.set(key, hit);
  return { ...hit, fromCache: true };
}

export function setCachedTranslation(
  uid: string,
  request: TranslationRequest,
  result: TranslationResult
): void {
  if (!uid || !result.translatedText) return;
  const key = getTranslationLookupKey(uid, request);
  const map = hydrateUserCache(uid);
  if (map.has(key)) {
    map.delete(key);
  }
  while (map.size >= MAX_CACHE_ENTRIES_PER_USER) {
    const oldestKey = map.keys().next().value;
    if (oldestKey === undefined) break;
    map.delete(oldestKey);
  }
  map.set(key, {
    ...result,
    originalText: request.text.trim(),
  });
  persistUserCache(uid, map);
}

export function clearUserTranslationCache(uid?: string | null): void {
  const storage = getSafeStorage();
  if (uid) {
    memoryCachesByUid.delete(uid);
    if (storage) {
      try {
        storage.removeItem(`${STORAGE_KEY_PREFIX}${uid}`);
      } catch {}
    }
    for (const k of Array.from(inFlightByCacheKey.keys())) {
      if (k.includes(`:${uid}:`)) {
        inFlightByCacheKey.delete(k);
      }
    }
    return;
  }

  memoryCachesByUid.clear();
  inFlightByCacheKey.clear();
  if (storage) {
    try {
      const toRemove: string[] = [];
      for (let i = 0; i < storage.length; i++) {
        const k = storage.key(i);
        if (k && k.startsWith(STORAGE_KEY_PREFIX)) {
          toRemove.push(k);
        }
      }
      toRemove.forEach(k => storage.removeItem(k));
    } catch {}
  }
}

export interface TranslateTextOptions {
  uid: string;
  request: TranslationRequest;
  idToken?: string | null;
  skipCache?: boolean;
  fetchFn?: typeof fetch;
  endpoint?: string;
}

export async function translateText(
  opts: TranslateTextOptions
): Promise<TranslationResult> {
  const { uid, request, skipCache = false } = opts;
  const cleanText = (request.text || '').trim();
  if (!uid) {
    throw new TranslationRequestError('Please sign in to translate messages.', 401, false);
  }
  if (!cleanText) {
    throw new TranslationRequestError('Cannot translate an empty message.', 400, false);
  }

  const normalizedTarget =
    resolveSupportedLanguage(request.targetLanguage)?.name || request.targetLanguage?.trim();
  if (!normalizedTarget) {
    throw new TranslationRequestError('Please choose a valid target language.', 400, false);
  }

  const normalizedRequest: TranslationRequest = {
    ...request,
    text: cleanText,
    targetLanguage: normalizedTarget,
  };

  if (!skipCache && !normalizedRequest.forceTranslate) {
    const cached = getCachedTranslation(uid, normalizedRequest);
    if (cached) {
      return cached;
    }
  }

  const dedupeKey = `${getTranslationLookupKey(uid, normalizedRequest)}:${normalizedRequest.forceTranslate ? 'force' : 'std'}`;
  const existingInFlight = inFlightByCacheKey.get(dedupeKey);
  if (existingInFlight) {
    return existingInFlight;
  }

  const fetchImpl = opts.fetchFn || fetch;
  const endpoint = opts.endpoint || '/api/ai/translate';

  const runPromise = (async (): Promise<TranslationResult> => {
    const token =
      opts.idToken ||
      (await auth?.currentUser?.getIdToken().catch(() => null)) ||
      null;

    if (!token) {
      throw new TranslationRequestError('Authentication session missing. Please sign in again.', 401, false);
    }

    let res: Response;
    try {
      res = await fetchImpl(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          text: normalizedRequest.text,
          targetLanguage: normalizedRequest.targetLanguage,
          sourceLanguage: normalizedRequest.sourceLanguage || undefined,
          contentType: normalizedRequest.contentType || 'general',
          scopeType: normalizedRequest.scopeType,
          conversationId: normalizedRequest.conversationId,
          roomId: normalizedRequest.roomId,
          messageId: normalizedRequest.messageId,
          forceTranslate: Boolean(normalizedRequest.forceTranslate),
          context: normalizedRequest.context,
          uid,
        }),
      });
    } catch {
      throw new TranslationRequestError(
        'Network error while translating. Please check your connection and tap Retry.',
        503,
        true
      );
    }

    let json: any = null;
    try {
      json = await res.json();
    } catch {
      json = null;
    }

    if (!res.ok) {
      const msg =
        json?.error ||
        (res.status === 429
          ? 'Too many translations right now. Please wait a moment and tap Retry.'
          : res.status === 401 || res.status === 403
          ? 'You do not have permission to translate this message.'
          : 'Translation temporarily unavailable. Please try again.');
      throw new TranslationRequestError(
        msg,
        res.status,
        typeof json?.retryable === 'boolean' ? json.retryable : res.status >= 500 || res.status === 429
      );
    }

    const payload = json?.translation as TranslationResult | undefined;
    if (!payload || typeof payload.translatedText !== 'string' || !payload.translatedText.trim()) {
      throw new TranslationRequestError(
        'Translation service returned an empty result. Please tap Retry.',
        502,
        true
      );
    }

    const finalized: TranslationResult = {
      ...payload,
      originalText: cleanText,
      translatedText: payload.translatedText.trim(),
      targetLanguage: payload.targetLanguage || normalizedTarget,
      targetLanguageCode: payload.targetLanguageCode || getLanguageCode(normalizedTarget),
      fromCache: false,
    };

    setCachedTranslation(uid, normalizedRequest, finalized);
    return finalized;
  })().finally(() => {
    inFlightByCacheKey.delete(dedupeKey);
  });

  inFlightByCacheKey.set(dedupeKey, runPromise);
  return runPromise;
}
