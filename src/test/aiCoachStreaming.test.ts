import { describe, it, expect, vi } from 'vitest';
import {
  extractPartialReplyFromJsonStream,
  extractPartialCoachRecovery,
  validateStructuredCoachPayload,
  formatSseEvent,
  consumeSseBuffer,
} from '../lib/aiCoachStreamUtils';
import { sendAICoachMessageStream } from '../lib/learningService';

describe('AI Coach JSON Stream Partial Reply Extractor', () => {
  it('extracts incremental reply text from partial JSON chunks before the object closes', () => {
    const chunk1 = '{"reply": "¡Hola! ';
    const chunk2 = '¿Cómo estás ';
    const chunk3 = 'hoy?", "correction": ""}';

    expect(extractPartialReplyFromJsonStream(chunk1)).toBe('¡Hola! ');
    expect(extractPartialReplyFromJsonStream(chunk1 + chunk2)).toBe('¡Hola! ¿Cómo estás ');
    expect(extractPartialReplyFromJsonStream(chunk1 + chunk2 + chunk3)).toBe(
      '¡Hola! ¿Cómo estás hoy?'
    );
  });

  it('decodes escaped quotes, newlines, slashes, and unicode escapes without exposing raw JSON syntax', () => {
    const raw =
      '{"reply": "Say \\"Buenas tardes\\"\\nSecond line\\t\\u00a1Listo!';
    expect(extractPartialReplyFromJsonStream(raw)).toBe(
      'Say "Buenas tardes"\nSecond line\t¡Listo!'
    );
  });

  it('safely pauses before incomplete escape sequences across chunk boundaries', () => {
    expect(extractPartialReplyFromJsonStream('{"reply": "Hello\\')).toBe('Hello');
    expect(extractPartialReplyFromJsonStream('{"reply": "Hello\\u00')).toBe('Hello');
    expect(extractPartialReplyFromJsonStream('{"reply": "Hello\\u00a1"}')).toBe('Hello¡');
  });

  it('ignores non-reply fields even if they precede reply in the JSON payload', () => {
    const raw = '{"correction": "a -> b", "grammarTip": "Use ser", "reply": "Bien hecho!';
    expect(extractPartialReplyFromJsonStream(raw)).toBe('Bien hecho!');
  });

  it('does not leak braces when reply key has not yet opened its string value', () => {
    expect(extractPartialReplyFromJsonStream('{"rep')).toBe('');
    expect(extractPartialReplyFromJsonStream('{"reply": ')).toBe('');
  });
});

describe('Structured Coach Payload Validation', () => {
  it('validates complete structured payloads and normalizes missing optional arrays', () => {
    const res = validateStructuredCoachPayload(
      JSON.stringify({
        reply: 'Great job!',
        correction: null,
        suggestedNextPhrases: ['Hola', '', 42],
        keyVocabulary: [{ word: 'Hola', meaning: 'Hello', example: 'Hola amigo' }, { meaning: 'skip' }],
      })
    );

    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.data.reply).toBe('Great job!');
      expect(res.data.correction).toBe('');
      expect(res.data.grammarTip).toBe('');
      expect(res.data.suggestedNextPhrases).toEqual(['Hola']);
      expect(res.data.keyVocabulary).toHaveLength(1);
      expect(res.data.keyVocabulary[0].word).toBe('Hola');
    }
  });

  it('rejects empty, malformed, or missing-reply payloads cleanly', () => {
    expect(validateStructuredCoachPayload('').ok).toBe(false);
    expect(validateStructuredCoachPayload('{invalid json').ok).toBe(false);
    expect(validateStructuredCoachPayload('{"correction": "only"}').ok).toBe(false);
    expect(validateStructuredCoachPayload('{"reply": "   "}').ok).toBe(false);
  });

  it('extractPartialCoachRecovery salvages closed reply streams truncated mid-metadata and rejects incomplete replies', () => {
    const truncatedAfterReply =
      '{"reply": "Hello! Glad you are here.", "correction": "I goed -> I went", "keyVocabulary": [{"word": "glad"';
    const recovered = extractPartialCoachRecovery(truncatedAfterReply);
    expect(recovered).not.toBeNull();
    expect(recovered?.reply).toBe('Hello! Glad you are here.');
    expect(recovered?.correction).toBe('I goed -> I went');

    const truncatedInsideReply = '{"reply": "Hello! Glad you are ';
    expect(extractPartialCoachRecovery(truncatedInsideReply)).toBeNull();
  });
});

describe('SSE Frame Formatter & Buffer Consumer', () => {
  it('parses chunked SSE frames split arbitrarily across network boundaries', () => {
    const stream =
      formatSseEvent('delta', { delta: '¡Hola', reply: '¡Hola' }) +
      formatSseEvent('delta', { delta: '!', reply: '¡Hola!' }) +
      formatSseEvent('done', {
        configured: true,
        data: {
          reply: '¡Hola!',
          correction: '',
          grammarTip: '',
          suggestedNextPhrases: [],
          keyVocabulary: [],
        },
      });

    const events: Array<{ event: string; data: any }> = [];
    let buffer = '';
    // Split every 7 characters to simulate worst-case chunking
    for (let i = 0; i < stream.length; i += 7) {
      buffer += stream.slice(i, i + 7);
      buffer = consumeSseBuffer(buffer, (event, data) => {
        events.push({ event, data });
      });
    }

    expect(buffer).toBe('');
    expect(events.map(e => e.event)).toEqual(['delta', 'delta', 'done']);
    expect(events[1].data.reply).toBe('¡Hola!');
    expect(events[2].data.data.reply).toBe('¡Hola!');
  });
});

describe('Client sendAICoachMessageStream Consumer', () => {
  it('streams progressive delta callbacks and resolves with final validated structured data', async () => {
    const sseBody =
      formatSseEvent('delta', { delta: 'Bonjour', reply: 'Bonjour' }) +
      formatSseEvent('delta', { delta: ' !', reply: 'Bonjour !' }) +
      formatSseEvent('done', {
        configured: true,
        data: {
          reply: 'Bonjour !',
          correction: '',
          grammarTip: 'Greeting tip',
          suggestedNextPhrases: ['Ça va ?'],
          keyVocabulary: [],
        },
      });

    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      start(controller) {
        controller.enqueue(encoder.encode(sseBody.slice(0, 35)));
        controller.enqueue(encoder.encode(sseBody.slice(35)));
        controller.close();
      },
    });

    const originalFetch = globalThis.fetch;
    globalThis.fetch = vi.fn().mockResolvedValue(
      new Response(readable, {
        status: 200,
        headers: { 'Content-Type': 'text/event-stream' },
      })
    ) as any;

    try {
      const deltas: string[] = [];
      const result = await sendAICoachMessageStream(
        {
          messages: [{ role: 'user', content: 'Salut' }],
          targetLanguage: 'French',
          level: 'Beginner (A1)',
          topic: 'Greetings',
          nativeLanguage: 'English',
        },
        {
          onDelta: (_delta, full) => deltas.push(full),
        }
      );

      expect(deltas).toEqual(['Bonjour', 'Bonjour !']);
      expect(result.configured).toBe(true);
      expect(result.data?.reply).toBe('Bonjour !');
      expect(result.data?.grammarTip).toBe('Greeting tip');
    } finally {
      globalThis.fetch = originalFetch;
    }
  });

  it('throws server error when SSE stream emits an error event instead of synthesizing a fake reply', async () => {
    const sseBody = formatSseEvent('error', {
      configured: true,
      error: 'AI Coach response could not be parsed. Please tap Retry.',
    });

    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      start(controller) {
        controller.enqueue(encoder.encode(sseBody));
        controller.close();
      },
    });

    const originalFetch = globalThis.fetch;
    globalThis.fetch = vi.fn().mockResolvedValue(
      new Response(readable, {
        status: 200,
        headers: { 'Content-Type': 'text/event-stream' },
      })
    ) as any;

    try {
      await expect(
        sendAICoachMessageStream({
          messages: [{ role: 'user', content: 'Hola' }],
          targetLanguage: 'Spanish',
          level: 'Beginner (A1)',
          topic: 'Everyday conversation',
          nativeLanguage: 'English',
        })
      ).rejects.toThrow('AI Coach response could not be parsed');
    } finally {
      globalThis.fetch = originalFetch;
    }
  });
});
