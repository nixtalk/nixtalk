import { describe, it, expect } from 'vitest';
import http from 'http';
import { createApp } from '../../../server';
import { detectCoachIntent } from '../personalTeacherEngine';
import { detectTextDirection, getLanguageDirection } from '../languageUtils';
import { getVoiceRecognitionErrorFeedback } from '../voiceErrors';
import {
  MAX_RAW_COACH_JSON_CHARS,
  extractPartialCoachRecovery,
  validateStructuredCoachPayload,
} from '../aiCoachStreamUtils';

function createMinimalFakeFirestore() {
  const docStub = (): any => ({
    id: 'stub',
    collection: () => colStub(),
    async get() {
      return { exists: false, data: () => undefined };
    },
    async set() {},
    async update() {},
    async delete() {},
  });
  const colStub = (): any => ({
    doc: () => docStub(),
    where() { return this; },
    orderBy() { return this; },
    limit() { return this; },
    async get() { return { docs: [], empty: true }; },
    async add() { return docStub(); },
  });
  return { collection: () => colStub(), doc: () => docStub() };
}

async function startServer(options: Parameters<typeof createApp>[0]) {
  const app = await createApp({
    skipVite: true,
    disableBackgroundWorkers: true,
    ...options,
  });
  const server = http.createServer(app);
  await new Promise<void>(resolve => server.listen(0, '127.0.0.1', resolve));
  const addr: any = server.address();
  return {
    baseUrl: `http://127.0.0.1:${addr.port}`,
    close: () => new Promise<void>(resolve => server.close(() => resolve())),
  };
}

describe('NixCoach QA Fixes — Intent Priority & Regex Regressions', () => {
  it('routes "Help me practice English" and variations to practice intent (never explain)', () => {
    for (const msg of [
      'Help me practice English.',
      'Help me practice English',
      'Help me practise Spanish',
      'I want to practice my Japanese',
      "Let's practice German",
      'Practice with me',
      'مجھے انگریزی کی مشق کریں',
    ]) {
      const res = detectCoachIntent({ message: msg });
      expect(res.mappedMode, `message="${msg}"`).toBe('practice');
      expect(res.intent, `message="${msg}"`).toBe('quiz_assessment');
    }
  });

  it('routes "Test my understanding of past tense" and variations to quiz_assessment (not grammar_correction)', () => {
    for (const msg of [
      'Test my understanding of past tense.',
      'Test my understanding of past tense',
      'Check my understanding of present perfect',
      'Test my knowledge of prepositions',
      'Test my grammar',
      'Quiz me on irregular verbs',
    ]) {
      const res = detectCoachIntent({ message: msg });
      expect(res.intent, `message="${msg}"`).toBe('quiz_assessment');
      expect(res.mappedMode, `message="${msg}"`).toBe('practice');
    }
  });

  it('routes "Give me five vocabulary questions" and variations to quiz_assessment (not vocabulary_learning)', () => {
    for (const msg of [
      'Give me five vocabulary questions.',
      'Give me 5 vocab questions',
      'Give me three grammar questions',
      'Can I have vocabulary questions please?',
      'Give me some practice questions',
      'الفاظ کے سوالات دیں',
    ]) {
      const res = detectCoachIntent({ message: msg });
      expect(res.intent, `message="${msg}"`).toBe('quiz_assessment');
      expect(res.mappedMode, `message="${msg}"`).toBe('practice');
    }
  });
});

describe('NixCoach QA Fixes — Text Direction (English LTR, Urdu RTL, Arabic RTL)', () => {
  it('detects LTR for English and RTL for Urdu/Arabic including mixed replies', () => {
    expect(getLanguageDirection('English')).toBe('ltr');
    expect(getLanguageDirection('Urdu')).toBe('rtl');
    expect(getLanguageDirection('Arabic')).toBe('rtl');

    expect(detectTextDirection('Hello! How are you today?')).toBe('ltr');
    expect(detectTextDirection('He went to the office yesterday.')).toBe('ltr');
    expect(detectTextDirection("انگریزی گرامر میں 'since' اور 'for' دونوں وقت کو ظاہر کرتے ہیں۔")).toBe('rtl');
    expect(detectTextDirection('مرحباً! كيف يمكنني مساعدتك اليوم؟')).toBe('rtl');
    expect(detectTextDirection('123. السلام عليكم')).toBe('rtl');
    expect(detectTextDirection('2. Use past tense here.')).toBe('ltr');
    expect(detectTextDirection('')).toBe('ltr');
    expect(detectTextDirection('   ...   ')).toBe('ltr');
  });
});

describe('NixCoach QA Fixes — Microphone Error Handling', () => {
  it('maps permission-denied, audio-capture, no-speech, network, aborted, and unknown codes cleanly', () => {
    const denied = getVoiceRecognitionErrorFeedback('not-allowed');
    expect(denied.shouldNotify).toBe(true);
    expect(denied.severity).toBe('error');
    expect(denied.message.toLowerCase()).toContain('permission');

    const serviceDenied = getVoiceRecognitionErrorFeedback('service-not-allowed');
    expect(serviceDenied.shouldNotify).toBe(true);
    expect(serviceDenied.severity).toBe('error');

    const audioCapture = getVoiceRecognitionErrorFeedback('audio-capture');
    expect(audioCapture.shouldNotify).toBe(true);
    expect(audioCapture.severity).toBe('error');
    expect(audioCapture.message.toLowerCase()).toContain('microphone');

    const noSpeech = getVoiceRecognitionErrorFeedback('no-speech');
    expect(noSpeech.shouldNotify).toBe(true);
    expect(noSpeech.severity).toBe('info');

    const network = getVoiceRecognitionErrorFeedback('network');
    expect(network.shouldNotify).toBe(true);
    expect(network.severity).toBe('error');

    const aborted = getVoiceRecognitionErrorFeedback('aborted');
    expect(aborted.shouldNotify).toBe(false);

    const unknown = getVoiceRecognitionErrorFeedback('something-else');
    expect(unknown.shouldNotify).toBe(true);
    expect(unknown.severity).toBe('error');
  });
});

describe('NixCoach QA Fixes — Malformed JSON Guard & Transient 503 / Backup Recovery', () => {
  it('flags malformed JSON and oversized runaway payloads safely without corrupting fields', () => {
    const truncated = validateStructuredCoachPayload('{"reply":"Hello","correction":"Ori');
    expect(truncated.ok).toBe(false);
    if (!truncated.ok) {
      expect(truncated.malformed).toBe(true);
    }

    const oversized = validateStructuredCoachPayload('{"reply":"' + 'a'.repeat(MAX_RAW_COACH_JSON_CHARS + 50));
    expect(oversized.ok).toBe(false);
    if (!oversized.ok) {
      expect(oversized.malformed).toBe(true);
    }

    // Safe recovery only salvages cleanly closed top-level reply/correction/grammarTip
    const salvaged = extractPartialCoachRecovery(
      '{"reply":"Use went for yesterday.","correction":"Original: He go | Correct: He went","grammarTip":"broken'
    );
    expect(salvaged).not.toBeNull();
    expect(salvaged?.reply).toBe('Use went for yesterday.');
    expect(salvaged?.correction).toBe('Original: He go | Correct: He went');
    expect(salvaged?.grammarTip).toBe('');
    expect(salvaged?.keyVocabulary).toEqual([]);

    // Unclosed reply must NEVER be fabricated or salvaged
    expect(extractPartialCoachRecovery('{"reply":"Incomplete reply without closing')).toBeNull();
  });

  it('recovers from malformed primary JSON via a single backup-model call without retry storms', async () => {
    const calls: string[] = [];
    const srv = await startServer({
      firestore: createMinimalFakeFirestore() as any,
      verifyIdToken: async (tok: string) => {
        if (tok === 'tok_qa') return { uid: 'qa_uid', email: 'qa@example.com', email_verified: true };
        throw new Error('Unauthorized');
      },
      fallbackGeminiModel: 'gemini-3.1-flash-lite',
      aiRetryOptions: { maxRetries: 1, baseDelayMs: 5, maxDelayMs: 10, jitterMs: 0 },
      aiClient: {
        models: {
          async generateContent(args: any) {
            calls.push(args.model);
            if (calls.length === 1) {
              return { text: '{"reply":"runaway truncated json' };
            }
            return {
              text: JSON.stringify({
                reply: 'Use "went" because yesterday is in the past.',
                correction: 'Original: He go | Correct: He went',
                grammarTip: '',
                suggestedNextPhrases: ['He went yesterday.'],
                keyVocabulary: [],
              }),
            };
          },
        },
      } as any,
    });

    try {
      const resp = await fetch(`${srv.baseUrl}/api/ai/coach/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer tok_qa',
        },
        body: JSON.stringify({
          messages: [{ role: 'user', content: 'Correct my grammar: He go yesterday.' }],
          targetLanguage: 'English',
          explanationLanguage: 'English',
        }),
      });
      expect(resp.status).toBe(200);
      const body: any = await resp.json();
      expect(body.data.reply).toContain('went');
      expect(calls.length).toBe(2); // Exactly 1 primary + 1 backup call
    } finally {
      await srv.close();
    }
  });

  it('returns honest 502 retryable when both primary and backup return malformed JSON', async () => {
    let calls = 0;
    const srv = await startServer({
      firestore: createMinimalFakeFirestore() as any,
      verifyIdToken: async (tok: string) => {
        if (tok === 'tok_qa') return { uid: 'qa_uid', email: 'qa@example.com', email_verified: true };
        throw new Error('Unauthorized');
      },
      fallbackGeminiModel: 'gemini-3.1-flash-lite',
      aiRetryOptions: { maxRetries: 0, baseDelayMs: 5, maxDelayMs: 10, jitterMs: 0 },
      aiClient: {
        models: {
          async generateContent() {
            calls++;
            return { text: '{"reply":"broken' };
          },
        },
      } as any,
    });

    try {
      const resp = await fetch(`${srv.baseUrl}/api/ai/coach/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer tok_qa',
        },
        body: JSON.stringify({
          messages: [{ role: 'user', content: 'Hello' }],
          targetLanguage: 'English',
          explanationLanguage: 'English',
        }),
      });
      expect(resp.status).toBe(502);
      const body: any = await resp.json();
      expect(body.retryable).toBe(true);
      expect(calls).toBe(2);
    } finally {
      await srv.close();
    }
  });

  it('falls back cleanly to backup model on transient 503 UNAVAILABLE in /api/ai/coach/chat', async () => {
    const modelsCalled: string[] = [];
    const srv = await startServer({
      firestore: createMinimalFakeFirestore() as any,
      verifyIdToken: async (tok: string) => {
        if (tok === 'tok_qa') return { uid: 'qa_uid', email: 'qa@example.com', email_verified: true };
        throw new Error('Unauthorized');
      },
      fallbackGeminiModel: 'gemini-3.1-flash-lite',
      aiRetryOptions: { maxRetries: 1, baseDelayMs: 5, maxDelayMs: 10, jitterMs: 0 },
      aiClient: {
        models: {
          async generateContent(args: any) {
            modelsCalled.push(args.model);
            if (args.model !== 'gemini-3.1-flash-lite') {
              const err: any = new Error('503 Service Unavailable');
              err.status = 503;
              throw err;
            }
            return {
              text: JSON.stringify({
                reply: 'Let us practice past tense together!',
                correction: '',
                grammarTip: '',
                suggestedNextPhrases: [],
                keyVocabulary: [],
              }),
            };
          },
        },
      } as any,
    });

    try {
      const resp = await fetch(`${srv.baseUrl}/api/ai/coach/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer tok_qa',
        },
        body: JSON.stringify({
          messages: [{ role: 'user', content: 'Test my understanding of past tense.' }],
          targetLanguage: 'English',
          explanationLanguage: 'English',
        }),
      });
      expect(resp.status).toBe(200);
      const body: any = await resp.json();
      expect(body.data.detectedIntent).toBe('quiz_assessment');
      expect(modelsCalled.includes('gemini-3.1-flash-lite')).toBe(true);
    } finally {
      await srv.close();
    }
  });
});
