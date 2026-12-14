import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import http from 'http';
import { createApp } from '../../../server';
import {
  classifyGeminiError,
  computeBackoffDelayMs,
  retryWithBackoff,
  resolveConfiguredFallbackModel,
} from '../geminiRetry';
import {
  normalizeCompanionMemory,
  upsertCompanionMemoryItem,
  updateCompanionMemoryItem,
  deleteCompanionMemoryItem,
  detectCompanionEmotionAndIntent,
  buildConversationRecapSummary,
  selectRelevantCompanionContext,
} from '../companionMemory';
import { buildCoachSystemInstruction, buildCoachPrompt } from '../coachLanguagePolicy';
import { validateStructuredCoachPayload, consumeSseBuffer } from '../aiCoachStreamUtils';
import { sendAICoachMessageStream, AICoachRequestError } from '../learningService';

type DocMap = Map<string, Record<string, any>>;

function createCompanionFakeFirestore(store: DocMap) {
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
    async set(data: Record<string, any>, opts?: { merge?: boolean }) {
      const prev = opts?.merge ? store.get(docPath) || {} : {};
      store.set(docPath, { ...prev, ...data });
    },
    async update(patch: Record<string, any>) {
      const existing = store.get(docPath) || {};
      store.set(docPath, { ...existing, ...patch });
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
            return getAllDocs(n);
          },
        };
      },
      async get() {
        return getAllDocs();
      },
    };
  };

  return {
    doc: (docPath: string) => makeDocRef(docPath),
    collection: (colPath: string) => makeCollectionRef(colPath),
  } as any;
}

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
  const baseUrl = `http://127.0.0.1:${addr.port}`;
  return {
    baseUrl,
    close: () =>
      new Promise<void>((resolve, reject) => {
        server.close(err => (err ? reject(err) : resolve()));
      }),
  };
}

describe('Mocked Unit Tests — Gemini 503 Recovery, Backoff, Jitter & Abort', () => {
  it('classifies 503 UNAVAILABLE, 429, 504 timeout, AbortError, and 400 validation distinctly', () => {
    const err503 = classifyGeminiError(
      new Error('{"error":{"code":503,"message":"This model is currently experiencing high demand.","status":"UNAVAILABLE"}}')
    );
    expect(err503.category).toBe('unavailable');
    expect(err503.statusCode).toBe(503);
    expect(err503.retryable).toBe(true);
    expect(err503.userMessage).toContain('high demand');

    const err429 = classifyGeminiError({ status: 429, message: 'RESOURCE_EXHAUSTED' });
    expect(err429.category).toBe('rate_limit');
    expect(err429.statusCode).toBe(429);
    expect(err429.retryable).toBe(true);

    const errTimeout = classifyGeminiError(new Error('AI_TIMEOUT'));
    expect(errTimeout.category).toBe('timeout');
    expect(errTimeout.statusCode).toBe(504);
    expect(errTimeout.retryable).toBe(true);

    const abortErr = new Error('User stopped');
    abortErr.name = 'AbortError';
    const errAbort = classifyGeminiError(abortErr);
    expect(errAbort.category).toBe('aborted');
    expect(errAbort.retryable).toBe(false);

    const err400 = classifyGeminiError({ status: 400, message: 'INVALID_ARGUMENT' });
    expect(err400.category).toBe('validation');
    expect(err400.statusCode).toBe(400);
    expect(err400.retryable).toBe(false);
  });

  it('computes exponential backoff with bounded jitter deterministically', () => {
    const d0 = computeBackoffDelayMs(0, { baseDelayMs: 100, maxDelayMs: 1000, jitterMs: 50, random: () => 0 });
    const d1 = computeBackoffDelayMs(1, { baseDelayMs: 100, maxDelayMs: 1000, jitterMs: 50, random: () => 0.5 });
    const d2 = computeBackoffDelayMs(2, { baseDelayMs: 100, maxDelayMs: 1000, jitterMs: 50, random: () => 1 });

    expect(d0).toBe(100);
    expect(d1).toBe(225);
    expect(d2).toBe(450);
  });

  it('retries bounded 503 failures and succeeds on attempt 3 without exceeding maxRetries', async () => {
    let calls = 0;
    const sleeps: number[] = [];
    const retryEvents: number[] = [];

    const result = await retryWithBackoff(
      async () => {
        calls++;
        if (calls < 3) {
          const e: any = new Error('503 UNAVAILABLE');
          e.status = 503;
          throw e;
        }
        return 'ok';
      },
      {
        maxRetries: 2,
        baseDelayMs: 20,
        maxDelayMs: 100,
        jitterMs: 10,
        random: () => 0.5,
        sleep: async ms => {
          sleeps.push(ms);
        },
        onRetry: info => retryEvents.push(info.attempt),
      }
    );

    expect(result).toBe('ok');
    expect(calls).toBe(3);
    expect(retryEvents).toEqual([1, 2]);
    expect(sleeps).toEqual([25, 45]);
  });

  it('does NOT retry non-retryable 400 validation errors', async () => {
    let calls = 0;
    await expect(
      retryWithBackoff(
        async () => {
          calls++;
          const e: any = new Error('Bad argument');
          e.status = 400;
          throw e;
        },
        {
          maxRetries: 3,
          sleep: async () => {},
        }
      )
    ).rejects.toThrow('Bad argument');
    expect(calls).toBe(1);
  });

  it('cancels immediately on AbortSignal during retry backoff sleep', async () => {
    const controller = new AbortController();
    let calls = 0;

    const promise = retryWithBackoff(
      async () => {
        calls++;
        const e: any = new Error('503 UNAVAILABLE');
        e.status = 503;
        throw e;
      },
      {
        maxRetries: 3,
        baseDelayMs: 5000,
        signal: controller.signal,
      }
    );

    setTimeout(() => controller.abort(), 15);
    await expect(promise).rejects.toMatchObject({ name: 'AbortError' });
    expect(calls).toBe(1);
  });

  it('allows fallback model ONLY if explicitly configured and in the approved free-tier allowlist', () => {
    expect(resolveConfiguredFallbackModel('gemini-4-hydrogen', undefined)).toBeNull();
    expect(resolveConfiguredFallbackModel('gemini-4-hydrogen', 'gemini-4-hydrogen')).toBeNull();
    expect(resolveConfiguredFallbackModel('gemini-4-hydrogen', 'gemini-2.5-pro')).toBeNull();
    expect(resolveConfiguredFallbackModel('gemini-4-hydrogen', 'gemini-3-flash')).toBe('gemini-3-flash');
  });
});

describe('Mocked Unit Tests — Personal Companion Memory, Emotion & Context Awareness', () => {
  it('performs full Memory CRUD: upsert, edit, single delete, and normalization', () => {
    let mem = normalizeCompanionMemory({}, 'user_alpha');
    expect(mem.userId).toBe('user_alpha');
    expect(mem.learningGoals).toEqual([]);

    mem = upsertCompanionMemoryItem(mem, 'goal', 'Prepare for software developer interview', 'user');
    mem = upsertCompanionMemoryItem(mem, 'preference', 'Keep explanations concise', 'user');
    mem = upsertCompanionMemoryItem(mem, 'fact', 'Works in backend engineering', 'companion');
    mem = upsertCompanionMemoryItem(mem, 'mistake', 'Ser vs Estar usage', 'companion');
    mem = upsertCompanionMemoryItem(mem, 'topic', 'Technical Interviews', 'user');

    expect(mem.learningGoals).toHaveLength(1);
    expect(mem.approvedPreferences).toHaveLength(1);
    expect(mem.answeredFacts).toHaveLength(1);
    expect(mem.frequentMistakes).toEqual(['Ser vs Estar usage']);
    expect(mem.studiedTopics).toEqual(['Technical Interviews']);

    const goalId = mem.learningGoals![0].id;
    mem = updateCompanionMemoryItem(mem, 'goal', goalId, 'Prepare for senior frontend interview');
    expect(mem.learningGoals![0].text).toBe('Prepare for senior frontend interview');

    mem = deleteCompanionMemoryItem(mem, 'goal', goalId);
    expect(mem.learningGoals).toHaveLength(0);

    mem = deleteCompanionMemoryItem(mem, 'mistake', 'Ser vs Estar usage');
    expect(mem.frequentMistakes).toEqual([]);
  });

  it('detects emotional cues (frustrated, confused, excited) and skips follow-ups on closings', () => {
    const frustrated = detectCompanionEmotionAndIntent("I am stuck and frustrated, this doesn't make sense");
    expect(frustrated.emotion).toBe('frustrated');

    const confused = detectCompanionEmotionAndIntent("Wait I'm confused, what do you mean?");
    expect(confused.emotion).toBe('confused');

    const excited = detectCompanionEmotionAndIntent("I am so excited, can't wait to practice!");
    expect(excited.emotion).toBe('excited');

    const proud = detectCompanionEmotionAndIntent('Yay!! I finally got it!');
    expect(proud.emotion).toBe('proud');

    const briefAck = detectCompanionEmotionAndIntent('ok thanks!');
    expect(briefAck.isShortClosingOrAck).toBe(true);
  });

  it('compacts long multi-turn history (>10 turns) while keeping earlier decisions & answered facts', () => {
    const turns: Array<{ role: 'user' | 'model'; content: string }> = [
      { role: 'user', content: 'My goal is to pass my software engineer interview next month.' },
      { role: 'model', content: 'Great goal! What is your current comfort level?' },
      { role: 'user', content: 'My level is Intermediate B1 and please keep feedback concise.' },
    ];
    for (let i = 1; i <= 11; i++) {
      turns.push({ role: 'model', content: `Practice turn ${i} prompt.` });
      turns.push({ role: 'user', content: `Learner reply number ${i} about daily standup.` });
    }

    const mem = upsertCompanionMemoryItem(
      normalizeCompanionMemory({}, 'user_ctx'),
      'goal',
      'Pass software developer interview',
      'user'
    );

    const ctx = selectRelevantCompanionContext({
      messages: turns,
      memory: mem,
      topic: 'Technical Interview',
    });

    expect(ctx.recentMessages.length).toBeLessThanOrEqual(10);
    expect(ctx.earlierContextSummary).toContain('software engineer interview');
    expect(ctx.emotionAndIntent.answeredSignals.length).toBeGreaterThan(0);

    const sys = buildCoachSystemInstruction({
      targetLanguage: 'Spanish',
      level: 'Intermediate (B1)',
      topic: 'Job Interview',
      nativeLanguage: 'English',
      messages: turns,
      companionMemory: mem,
    });

    expect(sys).toContain('ALREADY ANSWERED / KNOWN FACTS');
    expect(sys).toContain('Pass software developer interview');
    expect(sys).toContain('AT MOST ONE short, helpful follow-up question');

    const prompt = buildCoachPrompt({
      targetLanguage: 'Spanish',
      level: 'Intermediate (B1)',
      topic: 'Job Interview',
      nativeLanguage: 'English',
      messages: turns,
      companionMemory: mem,
    });
    expect(prompt).toContain('Earlier conversation summary:');
    expect(prompt).toContain('software engineer interview');
  });

  it('validates memoryNote and detectedMood inside structured coach payloads', () => {
    const validated = validateStructuredCoachPayload(
      JSON.stringify({
        reply: 'Let us practice interview answers together.',
        correction: '',
        grammarTip: '',
        suggestedNextPhrases: ['Tengo cinco años de experiencia.'],
        keyVocabulary: [],
        memoryNote: { category: 'goal', text: 'Prepare for Spanish job interview' },
        detectedMood: 'anxious',
      })
    );
    expect(validated.ok).toBe(true);
    if (validated.ok) {
      expect(validated.data.memoryNote).toEqual({
        category: 'goal',
        text: 'Prepare for Spanish job interview',
      });
      expect(validated.data.detectedMood).toBe('anxious');
    }
  });
});

describe('Mocked HTTP Integration Tests — User Isolation, Security, SSE Streaming & 503 Retry', () => {
  let store: DocMap;

  beforeEach(() => {
    store = new Map();
  });

  afterEach(() => {
    // Cleanup handled per server instance inside tests
  });

  const mockVerifyToken = async (token: string) => {
    if (token === 'token_alice') return { uid: 'alice_uid', email: 'alice@example.com', email_verified: true };
    if (token === 'token_bob') return { uid: 'bob_uid', email: 'bob@example.com', email_verified: true };
    throw new Error('Invalid token');
  };

  it('isolates personal memory between two users and denies cross-user access with 403 / unauth with 401', async () => {
    const db = createCompanionFakeFirestore(store);
    const srv = await startTestServer({
      firestore: db,
      verifyIdToken: mockVerifyToken,
      aiClient: { models: {} } as any,
    });

    try {
      // Unauthenticated request rejected with 401
      const unauth = await fetch(`${srv.baseUrl}/api/ai/companion/memory`);
      expect(unauth.status).toBe(401);

      // Alice updates her own private memory
      const putAlice = await fetch(`${srv.baseUrl}/api/ai/companion/memory`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer token_alice',
        },
        body: JSON.stringify({
          learningGoals: [{ id: 'g1', category: 'goal', text: 'Alice medical Spanish goal', source: 'user', updatedAt: new Date().toISOString() }],
          preferredStyle: 'concise',
          frequentMistakes: ['Alice gender agreement note'],
        }),
      });
      expect(putAlice.status).toBe(200);

      // Bob reads his own memory -> completely empty of Alice's data
      const getBob = await fetch(`${srv.baseUrl}/api/ai/companion/memory`, {
        headers: { Authorization: 'Bearer token_bob' },
      });
      expect(getBob.status).toBe(200);
      const bobBody: any = await getBob.json();
      expect(bobBody.memory.userId).toBe('bob_uid');
      expect(bobBody.memory.learningGoals).toEqual([]);
      expect(JSON.stringify(bobBody)).not.toContain('Alice');

      // Bob attempts to read/overwrite/delete Alice's memory via query/body userId -> 403 Forbidden
      const bobSnoop = await fetch(`${srv.baseUrl}/api/ai/companion/memory?userId=alice_uid`, {
        headers: { Authorization: 'Bearer token_bob' },
      });
      expect(bobSnoop.status).toBe(403);

      const bobOverwrite = await fetch(`${srv.baseUrl}/api/ai/companion/memory`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer token_bob',
        },
        body: JSON.stringify({ userId: 'alice_uid', preferredStyle: 'detailed' }),
      });
      expect(bobOverwrite.status).toBe(403);

      const bobDeleteAlice = await fetch(`${srv.baseUrl}/api/ai/companion/memory?uid=alice_uid`, {
        method: 'DELETE',
        headers: { Authorization: 'Bearer token_bob' },
      });
      expect(bobDeleteAlice.status).toBe(403);

      // Alice deletes her own memory cleanly
      const delAlice = await fetch(`${srv.baseUrl}/api/ai/companion/memory`, {
        method: 'DELETE',
        headers: { Authorization: 'Bearer token_alice' },
      });
      expect(delAlice.status).toBe(200);

      const afterDel = await fetch(`${srv.baseUrl}/api/ai/companion/memory`, {
        headers: { Authorization: 'Bearer token_alice' },
      });
      const afterBody: any = await afterDel.json();
      expect(afterBody.memory.learningGoals).toEqual([]);
    } finally {
      await srv.close();
    }
  });

  it('retrieves per-user conversation history & messages while blocking cross-user access', async () => {
    store.set('users/alice_uid/coachConversations/conv_1', {
      userId: 'alice_uid',
      targetLanguage: 'Japanese',
      level: 'JLPT N5',
      topic: 'Tokyo Travel',
      updatedAt: 2000,
    });
    store.set('users/alice_uid/coachConversations/conv_1/messages/m1', {
      role: 'user',
      content: 'Konnichiwa!',
      timestamp: 1000,
    });
    store.set('users/alice_uid/coachConversations/conv_1/messages/m2', {
      role: 'model',
      content: 'こんにちは！',
      timestamp: 2000,
    });

    const db = createCompanionFakeFirestore(store);
    const srv = await startTestServer({
      firestore: db,
      verifyIdToken: mockVerifyToken,
      aiClient: { models: {} } as any,
    });

    try {
      const aliceConvs = await fetch(`${srv.baseUrl}/api/ai/companion/conversations`, {
        headers: { Authorization: 'Bearer token_alice' },
      });
      expect(aliceConvs.status).toBe(200);
      const convJson: any = await aliceConvs.json();
      expect(convJson.conversations).toHaveLength(1);
      expect(convJson.conversations[0].topic).toBe('Tokyo Travel');

      const aliceMsgs = await fetch(
        `${srv.baseUrl}/api/ai/companion/conversations/conv_1/messages`,
        { headers: { Authorization: 'Bearer token_alice' } }
      );
      expect(aliceMsgs.status).toBe(200);
      const msgsJson: any = await aliceMsgs.json();
      expect(msgsJson.messages.map((m: any) => m.content)).toEqual(['Konnichiwa!', 'こんにちは！']);

      // Bob cannot see Alice's conversations or snoop with ?userId=alice_uid
      const bobConvs = await fetch(`${srv.baseUrl}/api/ai/companion/conversations`, {
        headers: { Authorization: 'Bearer token_bob' },
      });
      expect(((await bobConvs.json()) as any).conversations).toEqual([]);

      const bobForbidden = await fetch(
        `${srv.baseUrl}/api/ai/companion/conversations/conv_1/messages?userId=alice_uid`,
        { headers: { Authorization: 'Bearer token_bob' } }
      );
      expect(bobForbidden.status).toBe(403);
    } finally {
      await srv.close();
    }
  });

  it('rejects empty and oversized (>2500 chars) messages with 400 Bad Request', async () => {
    const db = createCompanionFakeFirestore(store);
    const srv = await startTestServer({
      firestore: db,
      verifyIdToken: mockVerifyToken,
      aiClient: { models: {} } as any,
    });

    try {
      const emptyRes = await fetch(`${srv.baseUrl}/api/ai/coach/chat/stream`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer token_alice',
        },
        body: JSON.stringify({ messages: [{ role: 'user', content: '   ' }] }),
      });
      expect(emptyRes.status).toBe(400);

      const longRes = await fetch(`${srv.baseUrl}/api/ai/coach/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer token_alice',
        },
        body: JSON.stringify({ messages: [{ role: 'user', content: 'x'.repeat(2501) }] }),
      });
      expect(longRes.status).toBe(400);
    } finally {
      await srv.close();
    }
  });

  it('recovers from transient Gemini 503 via bounded retry, emits SSE status + delta + done, and enriches user memory', async () => {
    let attempts = 0;
    let capturedSystemInstruction = '';
    const db = createCompanionFakeFirestore(store);

    const mockAi = {
      models: {
        async generateContentStream(params: any) {
          attempts++;
          capturedSystemInstruction = params?.config?.systemInstruction || '';
          if (attempts === 1) {
            const err: any = new Error('{"error":{"code":503,"status":"UNAVAILABLE"}}');
            err.status = 503;
            throw err;
          }
          const jsonPayload = JSON.stringify({
            reply: 'Great question! Let us practice ordering espresso.',
            correction: '',
            grammarTip: 'Use "quisiera" for polite ordering.',
            suggestedNextPhrases: ['Quisiera un café, por favor.'],
            keyVocabulary: [],
            memoryNote: { category: 'topic', text: 'Polite café ordering' },
            detectedMood: 'neutral',
          });
          async function* chunks() {
            yield { text: jsonPayload.slice(0, 35) };
            yield { text: jsonPayload.slice(35) };
          }
          return chunks();
        },
      },
    } as any;

    // Seed Alice's private goal so we verify server injects it automatically
    store.set('users/alice_uid/coachMemory/profile', {
      userId: 'alice_uid',
      learningGoals: [{ id: 'g1', category: 'goal', text: 'Order coffee confidently in Madrid', source: 'user', updatedAt: '2026-01-01T00:00:00Z' }],
    });

    const srv = await startTestServer({
      firestore: db,
      verifyIdToken: mockVerifyToken,
      aiClient: mockAi,
      aiRetryOptions: { maxRetries: 2, baseDelayMs: 5, maxDelayMs: 10, jitterMs: 2 },
    });

    try {
      const res = await fetch(`${srv.baseUrl}/api/ai/coach/chat/stream`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer token_alice',
        },
        body: JSON.stringify({
          messages: [{ role: 'user', content: 'How do I order coffee politely?' }],
          targetLanguage: 'Spanish',
          nativeLanguage: 'English',
        }),
      });

      expect(res.status).toBe(200);
      const rawSse = await res.text();
      const events: Array<{ event: string; data: any }> = [];
      consumeSseBuffer(rawSse, (event, data) => events.push({ event, data }));

      expect(attempts).toBe(2);
      expect(capturedSystemInstruction).toContain('Order coffee confidently in Madrid');
      expect(events.some(e => e.event === 'status')).toBe(true);
      expect(events.some(e => e.event === 'delta')).toBe(true);
      const doneEvt = events.find(e => e.event === 'done');
      expect(doneEvt?.data?.data?.reply).toBe('Great question! Let us practice ordering espresso.');

      // Verify automatic non-fatal companion memory enrichment saved to Alice's profile
      const savedAliceMem = store.get('users/alice_uid/coachMemory/profile');
      expect(savedAliceMem?.studiedTopics).toContain('Polite café ordering');
    } finally {
      await srv.close();
    }
  });

  it('never fabricates fake AI text when 503 retries exhaust; returns retryable 503 JSON & SSE error', async () => {
    let attempts = 0;
    const db = createCompanionFakeFirestore(store);

    const always503Ai = {
      models: {
        async generateContent() {
          attempts++;
          const err: any = new Error('{"error":{"code":503,"status":"UNAVAILABLE"}}');
          err.status = 503;
          throw err;
        },
        async generateContentStream() {
          attempts++;
          const err: any = new Error('{"error":{"code":503,"status":"UNAVAILABLE"}}');
          err.status = 503;
          throw err;
        },
      },
    } as any;

    const srv = await startTestServer({
      firestore: db,
      verifyIdToken: mockVerifyToken,
      aiClient: always503Ai,
      aiRetryOptions: { maxRetries: 2, baseDelayMs: 5, maxDelayMs: 10, jitterMs: 1 },
    });

    try {
      // Non-streaming endpoint returns real HTTP 503 with retryable: true
      const jsonRes = await fetch(`${srv.baseUrl}/api/ai/coach/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer token_alice',
        },
        body: JSON.stringify({
          messages: [{ role: 'user', content: 'Hola!' }],
          targetLanguage: 'Spanish',
        }),
      });
      expect(jsonRes.status).toBe(503);
      const body: any = await jsonRes.json();
      expect(body.retryable).toBe(true);
      expect(body.data).toBeUndefined();
      expect(attempts).toBe(3); // 1 initial + 2 retries

      // Streaming endpoint emits SSE error frame with statusCode 503 & retryable: true (never fake `done`)
      attempts = 0;
      const streamRes = await fetch(`${srv.baseUrl}/api/ai/coach/chat/stream`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer token_bob',
        },
        body: JSON.stringify({
          messages: [{ role: 'user', content: 'Bonjour!' }],
          targetLanguage: 'French',
        }),
      });
      const sseText = await streamRes.text();
      const events: Array<{ event: string; data: any }> = [];
      consumeSseBuffer(sseText, (event, data) => events.push({ event, data }));

      expect(attempts).toBe(3);
      expect(events.some(e => e.event === 'done')).toBe(false);
      const errEvt = events.find(e => e.event === 'error');
      expect(errEvt?.data?.statusCode).toBe(503);
      expect(errEvt?.data?.retryable).toBe(true);
    } finally {
      await srv.close();
    }
  });

  it('prevents duplicate concurrent submissions for the same user with HTTP 409', async () => {
    let releaseFirst!: () => void;
    const gate = new Promise<void>(resolve => {
      releaseFirst = resolve;
    });

    const slowAi = {
      models: {
        async generateContent() {
          await gate;
          return {
            text: JSON.stringify({
              reply: 'First reply complete.',
              correction: '',
              grammarTip: '',
              suggestedNextPhrases: [],
              keyVocabulary: [],
            }),
          };
        },
      },
    } as any;

    const srv = await startTestServer({
      firestore: createCompanionFakeFirestore(store),
      verifyIdToken: mockVerifyToken,
      aiClient: slowAi,
    });

    try {
      const p1 = fetch(`${srv.baseUrl}/api/ai/coach/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer token_alice',
        },
        body: JSON.stringify({
          messages: [{ role: 'user', content: 'Same rapid message' }],
        }),
      });

      // Small delay so request 1 enters activeCoachRequests
      await new Promise(r => setTimeout(r, 25));

      const p2 = await fetch(`${srv.baseUrl}/api/ai/coach/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer token_alice',
        },
        body: JSON.stringify({
          messages: [{ role: 'user', content: 'Same rapid message' }],
        }),
      });

      expect(p2.status).toBe(409);
      releaseFirst();
      const r1 = await p1;
      expect(r1.status).toBe(200);
    } finally {
      releaseFirst();
      await srv.close();
    }
  });

  it('keeps /api/ai/status, /api/ai/explain, and /api/ai/evaluate-writing working with 503 recovery & validation', async () => {
    let writingAttempts = 0;
    const mockAi = {
      models: {
        async generateContent(params: any) {
          const prompt = String(params?.contents || '');
          if (prompt.includes('Evaluate this writing sample')) {
            writingAttempts++;
            if (writingAttempts === 1) {
              const e: any = new Error('503 UNAVAILABLE');
              e.status = 503;
              throw e;
            }
            return {
              text: JSON.stringify({
                correctedText: 'Ayer fui al mercado.',
                score: 92,
                feedback: 'Great sentence!',
                grammaticalErrors: [],
                vocabularySuggestions: ['mercado local'],
              }),
            };
          }
          return {
            text: JSON.stringify({
              explanation: 'Polite phrase',
              grammarBreakdown: 'Simple present',
              alternatives: [{ expression: 'Buenos días', register: 'Formal', nuance: 'Morning greeting' }],
              exercise: { question: 'Q', options: ['A', 'B'], correctIndex: 0, explanation: 'A is right' },
            }),
          };
        },
      },
    } as any;

    const srv = await startTestServer({
      firestore: createCompanionFakeFirestore(store),
      verifyIdToken: mockVerifyToken,
      aiClient: mockAi,
      aiRetryOptions: { maxRetries: 1, baseDelayMs: 5, maxDelayMs: 10, jitterMs: 1 },
    });

    try {
      const statusRes = await fetch(`${srv.baseUrl}/api/ai/status`);
      expect(statusRes.status).toBe(200);
      const statusJson: any = await statusRes.json();
      expect(statusJson.status).toBe('ready');
      expect(statusJson.model).toBe('gemini-4-hydrogen');

      const writingRes = await fetch(`${srv.baseUrl}/api/ai/evaluate-writing`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer token_alice',
        },
        body: JSON.stringify({ text: 'Ayer voy al mercado.', targetLanguage: 'Spanish' }),
      });
      expect(writingRes.status).toBe(200);
      const writingJson: any = await writingRes.json();
      expect(writingJson.data.correctedText).toBe('Ayer fui al mercado.');
      expect(writingAttempts).toBe(2);

      const explainRes = await fetch(`${srv.baseUrl}/api/ai/explain`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer token_alice',
        },
        body: JSON.stringify({ text: 'Buenos días', targetLanguage: 'Spanish' }),
      });
      expect(explainRes.status).toBe(200);
      const explainJson: any = await explainRes.json();
      expect(explainJson.data.explanation).toBe('Polite phrase');
    } finally {
      await srv.close();
    }
  });

  it('client sendAICoachMessageStream surfaces SSE status events and retryable AICoachRequestError', async () => {
    const originalFetch = globalThis.fetch;
    const statuses: string[] = [];

    globalThis.fetch = (async () => {
      const sse =
        'event: status\ndata: {"message":"Nix AI is busy — retrying automatically (1/2)..."}\n\n' +
        'event: error\ndata: {"statusCode":503,"retryable":true,"error":"Nix AI is temporarily busy due to high demand (503)."}\n\n';
      return new Response(sse, {
        status: 200,
        headers: { 'Content-Type': 'text/event-stream' },
      });
    }) as any;

    try {
      await expect(
        sendAICoachMessageStream(
          {
            messages: [{ role: 'user', content: 'Hola' }],
            targetLanguage: 'Spanish',
            nativeLanguage: 'English',
            level: 'A1',
            topic: 'Greetings',
          },
          {
            onStatus: msg => statuses.push(msg),
          }
        )
      ).rejects.toMatchObject({
        name: 'AICoachRequestError',
        statusCode: 503,
        retryable: true,
      });

      expect(statuses).toEqual(['Nix AI is busy — retrying automatically (1/2)...']);
      expect(new AICoachRequestError('test', 503, true).retryable).toBe(true);
    } finally {
      globalThis.fetch = originalFetch;
    }
  });

  it('switches to approved free-tier fallback model (gemini-3.1-flash-lite) when primary 503 retries exhaust', async () => {
    const modelsCalled: string[] = [];
    const fallbackAi = {
      models: {
        async generateContentStream(params: any) {
          modelsCalled.push(params.model);
          if (params.model === 'gemini-4-hydrogen') {
            const err: any = new Error('{"error":{"code":503,"status":"UNAVAILABLE"}}');
            err.status = 503;
            throw err;
          }
          const payload = JSON.stringify({
            reply: 'Fallback model answered cleanly.',
            correction: '',
            grammarTip: '',
            suggestedNextPhrases: [],
            keyVocabulary: [],
          });
          async function* chunks() {
            yield { text: payload };
          }
          return chunks();
        },
      },
    } as any;

    const srv = await startTestServer({
      firestore: createCompanionFakeFirestore(store),
      verifyIdToken: mockVerifyToken,
      aiClient: fallbackAi,
      fallbackGeminiModel: 'gemini-3.1-flash-lite',
      aiRetryOptions: { maxRetries: 1, baseDelayMs: 5, maxDelayMs: 10, jitterMs: 1 },
    });

    try {
      const res = await fetch(`${srv.baseUrl}/api/ai/coach/chat/stream`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer token_alice',
        },
        body: JSON.stringify({
          messages: [{ role: 'user', content: 'Hola!' }],
          targetLanguage: 'Spanish',
          nativeLanguage: 'English',
        }),
      });
      const rawSse = await res.text();
      const events: Array<{ event: string; data: any }> = [];
      consumeSseBuffer(rawSse, (event, data) => events.push({ event, data }));

      expect(modelsCalled).toEqual([
        'gemini-4-hydrogen',
        'gemini-4-hydrogen',
        'gemini-3.1-flash-lite',
      ]);
      expect(events.some(e => e.event === 'status' && String(e.data?.message).includes('backup AI capacity'))).toBe(true);
      const doneEvt = events.find(e => e.event === 'done');
      expect(doneEvt?.data?.data?.reply).toBe('Fallback model answered cleanly.');
    } finally {
      await srv.close();
    }
  });

  it('orders COACH_RESPONSE_SCHEMA with reply first for immediate streaming and switches to fallback on AI_TIMEOUT', async () => {
    let capturedOrdering: string[] | undefined;
    const timeoutThenFallbackAi = {
      models: {
        async generateContentStream(params: any) {
          capturedOrdering = params?.config?.responseSchema?.propertyOrdering;
          if (params.model === 'gemini-4-hydrogen') {
            throw new Error('AI_TIMEOUT');
          }
          const payload = JSON.stringify({
            reply: 'Recovered cleanly after timeout!',
            correction: '',
            grammarTip: '',
            suggestedNextPhrases: ['Hi!'],
            keyVocabulary: [],
          });
          async function* chunks() {
            yield { text: payload };
          }
          return chunks();
        },
      },
    } as any;

    const srv = await startTestServer({
      firestore: createCompanionFakeFirestore(store),
      verifyIdToken: mockVerifyToken,
      aiClient: timeoutThenFallbackAi,
      fallbackGeminiModel: 'gemini-3.1-flash-lite',
      aiRetryOptions: { maxRetries: 0, baseDelayMs: 5, maxDelayMs: 10, jitterMs: 1 },
    });

    try {
      const res = await fetch(`${srv.baseUrl}/api/ai/coach/chat/stream`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer token_alice',
        },
        body: JSON.stringify({
          messages: [{ role: 'user', content: 'hi' }],
          targetLanguage: 'English',
          nativeLanguage: 'English',
        }),
      });
      const rawSse = await res.text();
      const events: Array<{ event: string; data: any }> = [];
      consumeSseBuffer(rawSse, (event, data) => events.push({ event, data }));

      expect(capturedOrdering?.[0]).toBe('reply');
      const doneEvt = events.find(e => e.event === 'done');
      expect(doneEvt?.data?.data?.reply).toBe('Recovered cleanly after timeout!');
    } finally {
      await srv.close();
    }
  });

  it('recovers cleanly when upstream stream disconnects mid-JSON after closing reply (no Stream interrupted mid-response error)', async () => {
    const truncatedStreamAi = {
      models: {
        async generateContentStream() {
          async function* chunks() {
            yield { text: '{"reply": "Hi! Great job practicing today.", "correction": "", "keyVocabulary": [' };
            // Stream ends abruptly before closing keyVocabulary / root brace
          }
          return chunks();
        },
      },
    } as any;

    const srv = await startTestServer({
      firestore: createCompanionFakeFirestore(store),
      verifyIdToken: mockVerifyToken,
      aiClient: truncatedStreamAi,
      fallbackGeminiModel: 'gemini-3.1-flash-lite',
    });

    try {
      const res = await fetch(`${srv.baseUrl}/api/ai/coach/chat/stream`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer token_alice',
        },
        body: JSON.stringify({
          messages: [{ role: 'user', content: 'hi' }],
          targetLanguage: 'English',
          nativeLanguage: 'English',
        }),
      });
      const rawSse = await res.text();
      const events: Array<{ event: string; data: any }> = [];
      consumeSseBuffer(rawSse, (event, data) => events.push({ event, data }));

      expect(events.some(e => e.event === 'error')).toBe(false);
      const doneEvt = events.find(e => e.event === 'done');
      expect(doneEvt?.data?.data?.reply).toBe('Hi! Great job practicing today.');
    } finally {
      await srv.close();
    }
  });

  it('completes seamlessly via non-replay fallback when stream drops mid-sentence before reply finishes', async () => {
    const midSentenceDropAi = {
      models: {
        async generateContentStream() {
          async function* chunks() {
            yield { text: '{"reply": "Hi there! Let us ' };
            const err: any = new Error('AI_TIMEOUT');
            throw err;
          }
          return chunks();
        },
        async generateContent() {
          return {
            text: JSON.stringify({
              reply: 'Hi there! Let us practice English conversation together.',
              correction: '',
              grammarTip: '',
              suggestedNextPhrases: ['Tell me about your day'],
              keyVocabulary: [],
            }),
          };
        },
      },
    } as any;

    const srv = await startTestServer({
      firestore: createCompanionFakeFirestore(store),
      verifyIdToken: mockVerifyToken,
      aiClient: midSentenceDropAi,
      fallbackGeminiModel: 'gemini-3.1-flash-lite',
      aiRetryOptions: { maxRetries: 1, baseDelayMs: 5, maxDelayMs: 10, jitterMs: 1 },
    });

    try {
      const res = await fetch(`${srv.baseUrl}/api/ai/coach/chat/stream`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer token_alice',
        },
        body: JSON.stringify({
          messages: [{ role: 'user', content: 'hi' }],
          targetLanguage: 'English',
          nativeLanguage: 'English',
        }),
      });
      const rawSse = await res.text();
      const events: Array<{ event: string; data: any }> = [];
      consumeSseBuffer(rawSse, (event, data) => events.push({ event, data }));

      expect(events.some(e => e.event === 'error')).toBe(false);
      expect(events.some(e => e.event === 'status' && String(e.data?.message).includes('Reconnecting'))).toBe(true);
      const doneEvt = events.find(e => e.event === 'done');
      expect(doneEvt?.data?.data?.reply).toBe('Hi there! Let us practice English conversation together.');
    } finally {
      await srv.close();
    }
  });

  it('skips retrying timeouts when shouldRetry excludes timeout category and exposes /api/health', async () => {
    let calls = 0;
    await expect(
      retryWithBackoff(
        async () => {
          calls++;
          throw new Error('AI_TIMEOUT');
        },
        {
          maxRetries: 2,
          sleep: async () => {},
          shouldRetry: (_err, c) => c.category !== 'timeout',
        }
      )
    ).rejects.toThrow('AI_TIMEOUT');
    expect(calls).toBe(1);

    const srv = await startTestServer({
      firestore: createCompanionFakeFirestore(store),
      verifyIdToken: mockVerifyToken,
      aiClient: null,
    });
    try {
      const healthRes = await fetch(`${srv.baseUrl}/api/health`);
      expect(healthRes.status).toBe(200);
      const body: any = await healthRes.json();
      expect(body.ok).toBe(true);
      expect(body.status).toBe('ok');
    } finally {
      await srv.close();
    }
  });

  it('returns honest retryable error without fabricating fallbackGenerated canned replies when all models time out', async () => {
    const allTimeoutAi = {
      models: {
        async generateContent() {
          throw new Error('AI_TIMEOUT');
        },
        async generateContentStream() {
          throw new Error('AI_TIMEOUT');
        },
      },
    } as any;

    const srv = await startTestServer({
      firestore: createCompanionFakeFirestore(store),
      verifyIdToken: mockVerifyToken,
      aiClient: allTimeoutAi,
      fallbackGeminiModel: 'gemini-3.1-flash-lite',
      aiRetryOptions: { maxRetries: 0, baseDelayMs: 5, maxDelayMs: 10, jitterMs: 1 },
    });

    try {
      const chatRes = await fetch(`${srv.baseUrl}/api/ai/coach/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer token_alice',
        },
        body: JSON.stringify({
          messages: [{ role: 'user', content: 'Hello coach' }],
          targetLanguage: 'English',
          nativeLanguage: 'English',
        }),
      });
      expect(chatRes.status).toBe(504);
      const chatJson: any = await chatRes.json();
      expect(chatJson.retryable).toBe(true);
      expect(chatJson.fallbackGenerated).toBeUndefined();
      expect(chatJson.data).toBeUndefined();

      const streamRes = await fetch(`${srv.baseUrl}/api/ai/coach/chat/stream`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer token_alice',
        },
        body: JSON.stringify({
          messages: [{ role: 'user', content: 'Hello coach' }],
          targetLanguage: 'English',
          nativeLanguage: 'English',
        }),
      });
      const rawSse = await streamRes.text();
      const events: Array<{ event: string; data: any }> = [];
      consumeSseBuffer(rawSse, (event, data) => events.push({ event, data }));

      expect(events.some(e => e.event === 'error' && e.data?.retryable === true)).toBe(true);
      expect(events.some(e => e.event === 'done')).toBe(false);
    } finally {
      await srv.close();
    }
  });

  it('normalizes audio codec MIME types, retries transient 503s, and handles silent audio in /api/ai/evaluate-pronunciation', async () => {
    const capturedMimeTypes: string[] = [];
    let transcribeAttempt = 0;

    const pronAi = {
      models: {
        async generateContent(params: any) {
          if (params.model === 'gemini-3.5-transcribe') {
            transcribeAttempt++;
            const mime = params.contents?.parts?.[0]?.inlineData?.mimeType;
            if (mime) capturedMimeTypes.push(mime);

            if (transcribeAttempt === 1) {
              const err: any = new Error('503 Service Unavailable');
              err.status = 503;
              throw err;
            }
            if (transcribeAttempt === 2) {
              return { text: 'I commute by train every morning.' };
            }
            return { text: '' };
          }
          return {
            text: JSON.stringify({
              transcript: 'I commute by train every morning.',
              expectedText: 'I commute by train every morning.',
              pronunciationScore: 91,
              clarityScore: 90,
              fluencyScore: 92,
              accuracyScore: 91,
              identifiedIssues: [],
              improvementSuggestions: ['Keep steady vowel length on commute.'],
              localizedExplanation: 'Clear pronunciation!',
              confidence: 0.94,
              needsRetry: false,
            }),
          };
        },
        async generateContentStream() {
          throw new Error('Not used');
        },
      },
    } as any;

    const srv = await startTestServer({
      firestore: createCompanionFakeFirestore(store),
      verifyIdToken: mockVerifyToken,
      aiClient: pronAi,
      aiRetryOptions: { maxRetries: 1, baseDelayMs: 5, maxDelayMs: 10, jitterMs: 1 },
    });

    try {
      const form1 = new FormData();
      form1.append(
        'audio',
        new Blob([new Uint8Array(600)], { type: 'audio/webm;codecs=opus' }),
        'speech.webm'
      );
      form1.append('expectedText', 'I commute by train every morning.');
      form1.append('targetLanguage', 'English');
      form1.append('nativeLanguage', 'Urdu');

      const res1 = await fetch(`${srv.baseUrl}/api/ai/evaluate-pronunciation`, {
        method: 'POST',
        headers: { Authorization: 'Bearer token_alice' },
        body: form1,
      });
      expect(res1.status).toBe(200);
      const json1: any = await res1.json();
      expect(json1.configured).toBe(true);
      expect(json1.data.pronunciationScore).toBe(91);
      expect(json1.data.needsRetry).toBe(false);
      expect(capturedMimeTypes[0]).toBe('audio/webm');

      const formSilent = new FormData();
      formSilent.append(
        'audio',
        new Blob([new Uint8Array(600)], { type: 'audio/webm' }),
        'silent.webm'
      );
      formSilent.append('expectedText', 'clarify');

      const res2 = await fetch(`${srv.baseUrl}/api/ai/evaluate-pronunciation`, {
        method: 'POST',
        headers: { Authorization: 'Bearer token_alice' },
        body: formSilent,
      });
      expect(res2.status).toBe(200);
      const json2: any = await res2.json();
      expect(json2.data.needsRetry).toBe(true);
      expect(json2.data.transcript).toBe('');
    } finally {
      await srv.close();
    }
  });
});

