import { describe, it, expect, vi, beforeEach } from 'vitest';
import { evaluateWriting } from '../lib/learningService';

describe('AI Writing Evaluator Integration & Resilience Suite', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('1. Successfully processes a Spanish paragraph with grammatical corrections', async () => {
    const mockData = {
      correctedText: "Ayer fui al mercado y compré unas frutas. Después regresé a mi casa porque estaba cansado.",
      score: 78,
      feedback: "Buen intento. Recuerda usar el pretérito indefinido (fui, compré, regresé) para acciones pasadas completadas.",
      grammaticalErrors: [
        "Tiempo verbal: 'voy' debe ser 'fui' debido al marcador temporal 'Ayer'.",
        "Ortografía/Acentos: 'Despues' debe llevar tilde en la 'e' ('Después')."
      ],
      vocabularySuggestions: [
        "En lugar de 'al mercado', puedes usar 'al mercado local' o 'al supermercado'.",
        "En lugar de 'unas frutas', puedes decir 'fruta fresca'."
      ]
    };

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ configured: true, data: mockData }),
    } as any);

    const result = await evaluateWriting({
      text: "Ayer yo voy al mercado y compro unas frutas. Despues regreso a mi casa porque estoy cansado.",
      targetLanguage: "Spanish",
      nativeLanguage: "English",
      level: "Intermediate (B1-B2)",
    });

    expect(result.data).toBeDefined();
    expect(result.data?.score).toBe(78);
    expect(result.data?.correctedText).toContain('fui');
    expect(result.data?.grammaticalErrors.length).toBeGreaterThan(0);
    expect(result.data?.vocabularySuggestions.length).toBeGreaterThan(0);
  });

  it('2. Handles client fetch timeout gracefully without hanging indefinitely', async () => {
    vi.useFakeTimers();

    global.fetch = vi.fn().mockImplementation((_url, options) => {
      return new Promise((_resolve, reject) => {
        options.signal.addEventListener('abort', () => {
          const err = new Error('The operation was aborted');
          err.name = 'AbortError';
          reject(err);
        });
      });
    });

    const evalPromise = evaluateWriting({
      text: "Ayer fui al parque.",
      targetLanguage: "Spanish",
      nativeLanguage: "English",
      level: "Beginner (A1)",
    });

    vi.advanceTimersByTime(31000);

    await expect(evalPromise).rejects.toThrow('Writing evaluation timed out after 30 seconds');
    vi.useRealTimers();
  });

  it('3. Throws explicit error on HTTP 500 server error', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
      json: async () => ({ error: 'AI service temporary failure' }),
    } as any);

    await expect(
      evaluateWriting({
        text: "Test sentence",
        targetLanguage: "Spanish",
        nativeLanguage: "English",
        level: "A1",
      })
    ).rejects.toThrow('AI service temporary failure');
  });

  it('4. Attaches Authorization Bearer token when ID token is provided', async () => {
    let capturedHeaders: any = {};
    global.fetch = vi.fn().mockImplementation((_url, options) => {
      capturedHeaders = options.headers;
      return Promise.resolve({
        ok: true,
        json: async () => ({ configured: true, data: { score: 90, correctedText: 'Test', feedback: 'Great', grammaticalErrors: [], vocabularySuggestions: [] } }),
      });
    });

    await evaluateWriting(
      {
        text: "Me gusta aprender idiomas.",
        targetLanguage: "Spanish",
        nativeLanguage: "English",
        level: "B1",
      },
      "mock_firebase_id_token_123"
    );

    expect(capturedHeaders['Authorization']).toBe('Bearer mock_firebase_id_token_123');
  });
});
