import { describe, it, expect, beforeEach, vi } from 'vitest';
import http from 'http';
import { createApp } from '../../../server';
import {
  getLanguageCode,
  getLanguageDirection,
  isRtlLanguage,
  normalizeLanguageDisplayName,
  resolveSupportedLanguage,
  getSupportedLanguageOptions,
} from '../languageUtils';
import {
  TRANSLATION_MAX_TEXT_LENGTH,
  buildTranslationCacheKey,
  buildTranslationSystemInstruction,
  computeContentHash,
  validateStructuredTranslationPayload,
  validateTranslationRequestPayload,
} from '../translationPolicy';
import {
  TranslationRequestError,
  clearUserTranslationCache,
  getCachedTranslation,
  resolveEffectiveTranslationLanguage,
  setCachedTranslation,
  translateText,
} from '../translationService';

async function startTestServer(options: Parameters<typeof createApp>[0]) {
  const app = await createApp({
    skipVite: true,
    disableBackgroundWorkers: true,
    ...options,
  });

  const server = http.createServer(app);
  await new Promise<void>(resolve => {
    server.listen(0, '127.0.0.1', () => resolve());
  });
  const addr = server.address();
  if (!addr || typeof addr === 'string') {
    throw new Error('Failed to bind test HTTP server');
  }
  return {
    baseUrl: `http://127.0.0.1:${addr.port}`,
    close: () =>
      new Promise<void>((resolve, reject) => {
        server.close(err => (err ? reject(err) : resolve()));
      }),
  };
}

function createFakeFirestore(seedDocs: Record<string, Record<string, any>>) {
  return {
    doc(docPath: string) {
      return {
        async get() {
          const data = seedDocs[docPath];
          return {
            exists: Boolean(data),
            data: () => (data ? { ...data } : undefined),
          };
        },
        async set(payload: Record<string, any>) {
          seedDocs[docPath] = { ...(seedDocs[docPath] || {}), ...payload };
        },
        async delete() {
          delete seedDocs[docPath];
        },
      };
    },
    collection() {
      return {
        limit() {
          return {
            async get() {
              return { docs: [] };
            },
          };
        },
        async get() {
          return { docs: [] };
        },
      };
    },
  } as any;
}

describe('NixTalk AI Translation System (Prompt 01)', () => {
  beforeEach(() => {
    clearUserTranslationCache();
  });

  describe('Language Catalog, ISO Codes, Aliases & RTL Direction', () => {
    it('fixes ISO-639-1 codes and resolves aliases cleanly', () => {
      expect(getLanguageCode('Persian (Farsi)')).toBe('fa');
      expect(getLanguageCode('Pashto')).toBe('ps');
      expect(getLanguageCode('Punjabi')).toBe('pa');
      expect(getLanguageCode('Indonesian')).toBe('id');
      expect(getLanguageCode('Ukrainian')).toBe('uk');
      expect(getLanguageCode('Tagalog (Filipino)')).toBe('tl');
      expect(getLanguageCode('Mandarin Chinese')).toBe('zh');
      expect(getLanguageCode('Urdu')).toBe('ur');

      expect(resolveSupportedLanguage('Farsi')?.code).toBe('fa');
      expect(resolveSupportedLanguage('Filipino')?.code).toBe('tl');
      expect(resolveSupportedLanguage('Chinese')?.code).toBe('zh');
      expect(resolveSupportedLanguage('ur-PK')?.name).toBe('Urdu');
      expect(resolveSupportedLanguage('Klingon')).toBeNull();
      expect(normalizeLanguageDisplayName('es-MX')).toBe('Spanish');
      expect(getSupportedLanguageOptions().length).toBeGreaterThanOrEqual(25);
    });

    it('detects RTL vs LTR scripts properly for Urdu, Arabic, Persian, Pashto, English, Spanish', () => {
      expect(isRtlLanguage('ur')).toBe(true);
      expect(isRtlLanguage('Urdu')).toBe(true);
      expect(isRtlLanguage('ar')).toBe(true);
      expect(isRtlLanguage('Persian (Farsi)')).toBe(true);
      expect(isRtlLanguage('ps')).toBe(true);
      expect(getLanguageDirection('ur')).toBe('rtl');
      expect(getLanguageDirection('ar')).toBe('rtl');

      expect(isRtlLanguage('en')).toBe(false);
      expect(isRtlLanguage('Spanish')).toBe(false);
      expect(getLanguageDirection('en')).toBe('ltr');
    });
  });

  describe('Personal Translation Language Preference Separation & Migration Safety', () => {
    it('keeps preferredTranslationLanguage strictly separate from learningLanguages / targetLanguageCode', () => {
      const resolved = resolveEffectiveTranslationLanguage({
        preferredTranslationLanguage: 'Urdu',
        preferredTranslationLanguageCode: 'ur',
        learningLanguages: ['Spanish'],
        targetLanguageCode: 'es',
        nativeLanguages: ['English'],
        nativeLanguageCode: 'en',
      });
      expect(resolved).toEqual({
        name: 'Urdu',
        code: 'ur',
        flag: '🇵🇰',
        dir: 'rtl',
      });
    });

    it('falls back safely to nativeLanguages[0] or English for legacy accounts lacking preferredTranslationLanguage', () => {
      const legacyUser = resolveEffectiveTranslationLanguage({
        learningLanguages: ['Japanese'],
        targetLanguageCode: 'ja',
        nativeLanguages: ['Arabic'],
      });
      expect(legacyUser.name).toBe('Arabic');
      expect(legacyUser.code).toBe('ar');
      expect(legacyUser.dir).toBe('rtl');

      const emptyProfile = resolveEffectiveTranslationLanguage(null);
      expect(emptyProfile.name).toBe('English');
      expect(emptyProfile.code).toBe('en');
      expect(emptyProfile.dir).toBe('ltr');
    });
  });

  describe('Validation Policy, Prompts & Structured Output Validation', () => {
    it('validates translation requests and rejects invalid text, oversized payloads, unsupported languages, and unsafe IDs', () => {
      expect(validateTranslationRequestPayload({ text: '   ', targetLanguage: 'Urdu' })).toEqual({
        ok: false,
        status: 400,
        error: 'Message text cannot be empty.',
      });

      const tooLong = 'a'.repeat(TRANSLATION_MAX_TEXT_LENGTH + 1);
      const longRes = validateTranslationRequestPayload({ text: tooLong, targetLanguage: 'Urdu' });
      expect(longRes.ok).toBe(false);
      if (!longRes.ok) expect(longRes.status).toBe(400);

      const badLang = validateTranslationRequestPayload({ text: 'Hello', targetLanguage: 'Valyrian' });
      expect(badLang.ok).toBe(false);
      if (!badLang.ok) expect(badLang.status).toBe(400);

      const missingConv = validateTranslationRequestPayload({
        text: 'Hello',
        targetLanguage: 'Urdu',
        scopeType: 'conversation',
      });
      expect(missingConv.ok).toBe(false);

      const validChat = validateTranslationRequestPayload({
        text: '  Hello brother, meeting at 5 PM!  ',
        targetLanguage: 'ur',
        contentType: 'chat',
        conversationId: 'conv_123',
        messageId: 'msg_1',
      });
      expect(validChat.ok).toBe(true);
      if (validChat.ok) {
        expect(validChat.data.targetLang.name).toBe('Urdu');
        expect(validChat.data.scopeType).toBe('conversation');
        expect(validChat.data.text).toBe('Hello brother, meeting at 5 PM!');
      }
    });

    it('builds content-aware instructions preserving names, emojis, formatting and handles structured payload validation', () => {
      const validatedInput = validateTranslationRequestPayload({
        text: 'Lesson 1: Let us practice daily verbs!',
        targetLanguage: 'Spanish',
        contentType: 'lesson',
        scopeType: 'learn',
      });
      expect(validatedInput.ok).toBe(true);
      if (!validatedInput.ok) return;

      const sys = buildTranslationSystemInstruction(validatedInput.data);
      expect(sys).toContain('educational lesson copy');
      expect(sys).toContain('Preserve proper names');

      const badOutput = validateStructuredTranslationPayload({ translatedText: '' }, validatedInput.data);
      expect(badOutput).toBeNull();

      const goodOutput = validateStructuredTranslationPayload(
        {
          translatedText: 'Lección 1: ¡Practiquemos verbos diarios!',
          detectedSourceLanguage: 'English',
          detectedSourceLanguageCode: 'en',
          alreadyInTargetLanguage: false,
        },
        validatedInput.data
      );
      expect(goodOutput).not.toBeNull();
      expect(goodOutput?.translatedText).toContain('Lección 1');
      expect(goodOutput?.targetLanguageCode).toBe('es');
    });
  });

  describe('Client Translation Cache, Edit Invalidation, UID Isolation & Deduplication', () => {
    it('caches per UID, invalidates cleanly on message edit, isolates across users, and deduplicates concurrent requests', async () => {
      const reqOriginal = {
        text: 'Good morning my friend!',
        targetLanguage: 'Urdu',
        contentType: 'chat' as const,
        scopeType: 'conversation' as const,
        conversationId: 'conv_abc',
        messageId: 'msg_10',
      };

      const fetchSpy = vi.fn(async () => {
        await new Promise(r => setTimeout(r, 15));
        return new Response(
          JSON.stringify({
            configured: true,
            translation: {
              originalText: reqOriginal.text,
              translatedText: 'صبح بخیر میرے دوست!',
              detectedSourceLanguage: 'English',
              detectedSourceLanguageCode: 'en',
              targetLanguage: 'Urdu',
              targetLanguageCode: 'ur',
              alreadyInTargetLanguage: false,
              contentType: 'chat',
            },
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      });

      // Concurrent duplicate calls should share one network fetch
      const [r1, r2] = await Promise.all([
        translateText({ uid: 'user_a', request: reqOriginal, idToken: 'tok_a', fetchFn: fetchSpy as any }),
        translateText({ uid: 'user_a', request: reqOriginal, idToken: 'tok_a', fetchFn: fetchSpy as any }),
      ]);
      expect(fetchSpy).toHaveBeenCalledTimes(1);
      expect(r1.translatedText).toBe('صبح بخیر میرے دوست!');
      expect(r2.translatedText).toBe('صبح بخیر میرے دوست!');

      // Subsequent lookup hits cache without extra fetch
      const cached = await translateText({
        uid: 'user_a',
        request: reqOriginal,
        idToken: 'tok_a',
        fetchFn: fetchSpy as any,
      });
      expect(cached.fromCache).toBe(true);
      expect(fetchSpy).toHaveBeenCalledTimes(1);

      // Strict per-UID cache isolation: user_b must NOT read user_a's cached entry
      expect(getCachedTranslation('user_b', reqOriginal)).toBeNull();

      // Edited message content produces a new content hash and bypasses stale cache
      const editedHash = computeContentHash('Good evening my friend!');
      const origHash = computeContentHash(reqOriginal.text);
      expect(editedHash).not.toBe(origHash);
      expect(
        getCachedTranslation('user_a', { ...reqOriginal, text: 'Good evening my friend!' })
      ).toBeNull();

      // Cache key format enforces version & scope partitioning
      const key = buildTranslationCacheKey({
        uid: 'user_a',
        scopeType: 'conversation',
        scopeId: 'conv_abc',
        messageId: 'msg_10',
        contentHash: origHash,
        targetLanguage: 'Urdu',
      });
      expect(key).toContain(':user_a:conversation:conv_abc:msg_10:');

      // Explicit setCachedTranslation sanity
      setCachedTranslation('user_b', reqOriginal, { ...r1, fromCache: false });
      expect(getCachedTranslation('user_b', reqOriginal)?.translatedText).toBe('صبح بخیر میرے دوست!');
      clearUserTranslationCache('user_b');
      expect(getCachedTranslation('user_b', reqOriginal)).toBeNull();
      expect(getCachedTranslation('user_a', reqOriginal)).not.toBeNull();
    });

    it('throws honest TranslationRequestError on API failure and never fabricates fallback text', async () => {
      const failingFetch = vi.fn(async () =>
        new Response(
          JSON.stringify({
            error: 'AI Translation is temporarily busy. Please try again.',
            retryable: true,
          }),
          { status: 503, headers: { 'Content-Type': 'application/json' } }
        )
      );

      await expect(
        translateText({
          uid: 'user_a',
          idToken: 'tok_a',
          fetchFn: failingFetch as any,
          request: { text: 'How are you?', targetLanguage: 'Arabic', contentType: 'general' },
        })
      ).rejects.toMatchObject({
        name: 'TranslationRequestError',
        statusCode: 503,
        retryable: true,
      });
    });
  });

  describe('Express API Integration — POST /api/ai/translate (Auth, Ownership, Rate Limit, Pairs, Failures)', () => {
    const seedTokenVerifier = async (token: string) => {
      if (token === 'tok_alice') return { uid: 'alice', email: 'alice@example.com', email_verified: true };
      if (token === 'tok_bob') return { uid: 'bob', email: 'bob@example.com', email_verified: true };
      if (token === 'tok_eve') return { uid: 'eve', email: 'eve@example.com', email_verified: true };
      throw new Error('Invalid token');
    };

    it('rejects unauthenticated requests (401), cross-user impersonation (403), and invalid inputs (400)', async () => {
      const srv = await startTestServer({
        verifyIdToken: seedTokenVerifier,
        firestore: createFakeFirestore({}),
        aiClient: null,
      });

      try {
        const unauthRes = await fetch(`${srv.baseUrl}/api/ai/translate`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: 'Hello', targetLanguage: 'Urdu' }),
        });
        expect(unauthRes.status).toBe(401);

        const spoofRes = await fetch(`${srv.baseUrl}/api/ai/translate`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer tok_alice',
          },
          body: JSON.stringify({
            text: 'Hello',
            targetLanguage: 'Urdu',
            uid: 'bob',
          }),
        });
        expect(spoofRes.status).toBe(403);

        const badLangRes = await fetch(`${srv.baseUrl}/api/ai/translate`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer tok_alice',
          },
          body: JSON.stringify({
            text: 'Hello',
            targetLanguage: 'Elvish',
          }),
        });
        expect(badLangRes.status).toBe(400);
      } finally {
        await srv.close();
      }
    });

    it('enforces conversation membership, 1:1 block checks, and active voice room membership on the server', async () => {
      const firestore = createFakeFirestore({
        'conversations/conv_ab': { participantUids: ['alice', 'bob'] },
        'conversations/conv_blocked': { participantUids: ['alice', 'eve'] },
        'users/eve/blocks/alice': { blockedUid: 'alice' },
        'rooms/room_live': {
          status: 'live',
          hostUserId: 'bob',
          speakerUids: ['alice'],
          listenerUids: [],
          coHostUids: [],
          moderatorUids: [],
        },
        'rooms/room_ended': {
          status: 'ended',
          hostUserId: 'alice',
          speakerUids: ['alice'],
          listenerUids: [],
          coHostUids: [],
          moderatorUids: [],
        },
      });

      const mockAi = {
        models: {
          generateContent: vi.fn(async ({ contents }: any) => {
            if (String(contents).includes('Spanish') && String(contents).includes('already')) {
              return { text: '{}' };
            }
            return {
              text: JSON.stringify({
                translatedText: 'ہیلو باب، آج کیا حال ہے؟ 😊',
                detectedSourceLanguage: 'English',
                detectedSourceLanguageCode: 'en',
                alreadyInTargetLanguage: false,
              }),
            };
          }),
        },
      };

      const srv = await startTestServer({
        verifyIdToken: seedTokenVerifier,
        firestore,
        aiClient: mockAi as any,
        aiRetryOptions: { maxRetries: 0, baseDelayMs: 1, jitterMs: 1 },
      });

      try {
        // Non-member eve cannot translate inside conv_ab
        const outsiderConvRes = await fetch(`${srv.baseUrl}/api/ai/translate`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer tok_eve',
          },
          body: JSON.stringify({
            text: 'Private secret',
            targetLanguage: 'Urdu',
            contentType: 'chat',
            scopeType: 'conversation',
            conversationId: 'conv_ab',
          }),
        });
        expect(outsiderConvRes.status).toBe(403);

        // Blocked pair is denied
        const blockedConvRes = await fetch(`${srv.baseUrl}/api/ai/translate`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer tok_alice',
          },
          body: JSON.stringify({
            text: 'Hey',
            targetLanguage: 'Urdu',
            contentType: 'chat',
            scopeType: 'conversation',
            conversationId: 'conv_blocked',
          }),
        });
        expect(blockedConvRes.status).toBe(403);

        // Authorized conversation member succeeds
        const validConvRes = await fetch(`${srv.baseUrl}/api/ai/translate`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer tok_alice',
          },
          body: JSON.stringify({
            text: 'Hello Bob, how are you today? 😊',
            targetLanguage: 'Urdu',
            contentType: 'chat',
            scopeType: 'conversation',
            conversationId: 'conv_ab',
            messageId: 'm_1',
          }),
        });
        expect(validConvRes.status).toBe(200);
        const convJson: any = await validConvRes.json();
        expect(convJson.translation.translatedText).toBe('ہیلو باب، آج کیا حال ہے؟ 😊');
        expect(convJson.translation.targetLanguageCode).toBe('ur');
        expect(convJson.translation.detectedSourceLanguageCode).toBe('en');

        // Non-member eve cannot translate voice room messages in room_live
        const outsiderRoomRes = await fetch(`${srv.baseUrl}/api/ai/translate`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer tok_eve',
          },
          body: JSON.stringify({
            text: 'Welcome to voice room',
            targetLanguage: 'Urdu',
            contentType: 'voice_room',
            scopeType: 'voice_room',
            roomId: 'room_live',
          }),
        });
        expect(outsiderRoomRes.status).toBe(403);

        // Closed/ended voice room rejects room translation
        const endedRoomRes = await fetch(`${srv.baseUrl}/api/ai/translate`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer tok_alice',
          },
          body: JSON.stringify({
            text: 'Old message',
            targetLanguage: 'Urdu',
            contentType: 'voice_room',
            scopeType: 'voice_room',
            roomId: 'room_ended',
          }),
        });
        expect(endedRoomRes.status).toBe(403);

        // Active voice room speaker succeeds
        const activeRoomRes = await fetch(`${srv.baseUrl}/api/ai/translate`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer tok_alice',
          },
          body: JSON.stringify({
            text: 'Hello everyone!',
            targetLanguage: 'Urdu',
            contentType: 'voice_room',
            scopeType: 'voice_room',
            roomId: 'room_live',
          }),
        });
        expect(activeRoomRes.status).toBe(200);
      } finally {
        await srv.close();
      }
    });

    it('handles multi-language pairs (Urdu->English, English->Arabic, Spanish auto-detect), same-language skip & forceTranslate, fallback recovery, rate limits, and honest errors', async () => {
      let mode: 'urdu_en' | 'en_ar' | 'es_en' | 'primary_503' | 'bad_json' = 'urdu_en';

      const mockAi = {
        models: {
          generateContent: vi.fn(async ({ model }: any) => {
            if (mode === 'primary_503') {
              if (model !== 'gemini-3.1-flash-lite') {
                const err: any = new Error('503 Service Unavailable');
                err.status = 503;
                throw err;
              }
              return {
                text: JSON.stringify({
                  translatedText: 'Recovered translation via fallback',
                  detectedSourceLanguage: 'English',
                  detectedSourceLanguageCode: 'en',
                  alreadyInTargetLanguage: false,
                }),
              };
            }
            if (mode === 'bad_json') {
              return { text: 'NOT_VALID_JSON' };
            }
            if (mode === 'urdu_en') {
              return {
                text: JSON.stringify({
                  translatedText: 'How are you doing today?',
                  detectedSourceLanguage: 'Urdu',
                  detectedSourceLanguageCode: 'ur',
                  alreadyInTargetLanguage: false,
                }),
              };
            }
            if (mode === 'en_ar') {
              return {
                text: JSON.stringify({
                  translatedText: 'أهلاً بك في نيكس توك',
                  detectedSourceLanguage: 'English',
                  detectedSourceLanguageCode: 'en',
                  alreadyInTargetLanguage: false,
                }),
              };
            }
            return {
              text: JSON.stringify({
                translatedText: 'Good morning everyone!',
                detectedSourceLanguage: 'Spanish',
                detectedSourceLanguageCode: 'es',
                alreadyInTargetLanguage: false,
              }),
            };
          }),
        },
      };

      const srv = await startTestServer({
        verifyIdToken: seedTokenVerifier,
        firestore: createFakeFirestore({}),
        aiClient: mockAi as any,
        fallbackGeminiModel: 'gemini-3.1-flash-lite',
        aiRetryOptions: { maxRetries: 0, baseDelayMs: 1, jitterMs: 1 },
      });

      try {
        // 1. Same explicit source == target skips AI cleanly when forceTranslate is false
        const sameLangRes = await fetch(`${srv.baseUrl}/api/ai/translate`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer tok_alice' },
          body: JSON.stringify({
            text: 'Hello there',
            sourceLanguage: 'English',
            targetLanguage: 'en',
            contentType: 'general',
          }),
        });
        expect(sameLangRes.status).toBe(200);
        const sameJson: any = await sameLangRes.json();
        expect(sameJson.translation.alreadyInTargetLanguage).toBe(true);
        expect(sameJson.translation.model).toBe('source-match');
        expect(mockAi.models.generateContent).toHaveBeenCalledTimes(0);

        // 2. Urdu -> English
        mode = 'urdu_en';
        const urEnRes = await fetch(`${srv.baseUrl}/api/ai/translate`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer tok_alice' },
          body: JSON.stringify({ text: 'آپ کیسے ہیں؟', targetLanguage: 'English' }),
        });
        expect(urEnRes.status).toBe(200);
        const urEnJson: any = await urEnRes.json();
        expect(urEnJson.translation.detectedSourceLanguageCode).toBe('ur');
        expect(urEnJson.translation.targetLanguageCode).toBe('en');

        // 3. English -> Arabic
        mode = 'en_ar';
        const enArRes = await fetch(`${srv.baseUrl}/api/ai/translate`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer tok_alice' },
          body: JSON.stringify({ text: 'Welcome to NixTalk', targetLanguage: 'Arabic' }),
        });
        expect(enArRes.status).toBe(200);
        expect((await enArRes.json()).translation.targetLanguageCode).toBe('ar');

        // 4. Spanish -> English (auto-detect)
        mode = 'es_en';
        const esEnRes = await fetch(`${srv.baseUrl}/api/ai/translate`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer tok_alice' },
          body: JSON.stringify({ text: '¡Buenos días a todos!', targetLanguage: 'English' }),
        });
        expect(esEnRes.status).toBe(200);
        const esEnJson: any = await esEnRes.json();
        expect(esEnJson.translation.detectedSourceLanguageCode).toBe('es');
        expect(esEnJson.translation.translatedText).toBe('Good morning everyone!');

        // 5. Primary 503 -> fallback model succeeds cleanly
        mode = 'primary_503';
        const fallbackRes = await fetch(`${srv.baseUrl}/api/ai/translate`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer tok_alice' },
          body: JSON.stringify({ text: 'Fallback test', targetLanguage: 'French' }),
        });
        expect(fallbackRes.status).toBe(200);
        const fallbackJson: any = await fallbackRes.json();
        expect(fallbackJson.translation.model).toBe('gemini-3.1-flash-lite');

        // 6. Bad JSON -> honest 502 (never fabricated)
        mode = 'bad_json';
        const badJsonRes = await fetch(`${srv.baseUrl}/api/ai/translate`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer tok_alice' },
          body: JSON.stringify({ text: 'Bad json test', targetLanguage: 'German' }),
        });
        expect(badJsonRes.status).toBe(502);

        // 7. Rate limit enforcement (61st request for same user within 60s -> 429)
        let got429 = false;
        for (let i = 0; i < 65; i++) {
          const r = await fetch(`${srv.baseUrl}/api/ai/translate`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: 'Bearer tok_bob' },
            body: JSON.stringify({
              text: 'Hi',
              sourceLanguage: 'English',
              targetLanguage: 'English',
            }),
          });
          if (r.status === 429) {
            got429 = true;
            break;
          }
        }
        expect(got429).toBe(true);
      } finally {
        await srv.close();
      }
    });

    it('returns honest 503 when AI service is unconfigured on server', async () => {
      const srv = await startTestServer({
        verifyIdToken: seedTokenVerifier,
        firestore: createFakeFirestore({}),
        aiClient: null,
      });

      try {
        const res = await fetch(`${srv.baseUrl}/api/ai/translate`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer tok_alice' },
          body: JSON.stringify({ text: 'Hello world', targetLanguage: 'Spanish' }),
        });
        expect(res.status).toBe(503);
        const data: any = await res.json();
        expect(data.configured).toBe(false);
        expect(data.translation).toBeUndefined();
      } finally {
        await srv.close();
      }
    });
  });
});
