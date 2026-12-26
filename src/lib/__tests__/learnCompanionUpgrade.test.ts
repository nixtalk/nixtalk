import { describe, it, expect } from 'vitest';
import http from 'http';
import { createApp } from '../../../server';
import {
  detectCompanionEmotionAndIntent,
  normalizeCompanionMemory,
  normalizeLearnLevel,
} from '../companionMemory';
import { buildCoachSystemInstruction } from '../coachLanguagePolicy';
import {
  buildVocabularyQuizItems,
  getEverydayExercisesForLevel,
  getGrammarPracticeForLevel,
  getSentenceExercisesForLevel,
} from '../learnPracticeBank';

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

describe('NixTalk Learn Companion Upgrade — Levels, Emotion, Practice Bank & Strict Non-Fabrication', () => {
  it('normalizes legacy CEFR levels into standardized 3-tier English levels and preserves JLPT tracks', () => {
    expect(normalizeLearnLevel(undefined, 'English')).toBe('Beginner (A1-A2)');
    expect(normalizeLearnLevel('Beginner (A1)', 'English')).toBe('Beginner (A1-A2)');
    expect(normalizeLearnLevel('Elementary (A2)', 'English')).toBe('Beginner (A1-A2)');
    expect(normalizeLearnLevel('Intermediate (B1)', 'English')).toBe('Intermediate (B1-B2)');
    expect(normalizeLearnLevel('Upper Intermediate (B2)', 'English')).toBe('Intermediate (B1-B2)');
    expect(normalizeLearnLevel('Advanced (C1)', 'English')).toBe('Advanced (C1-C2)');
    expect(normalizeLearnLevel('Proficient (C2)', 'English')).toBe('Advanced (C1-C2)');
    expect(normalizeLearnLevel('JLPT N4', 'Japanese')).toBe('JLPT N4');
  });

  it('detects sad/discouraged emotion and embeds enriched savedVocabulary + learnGoals in coach system instruction', () => {
    const sadCue = detectCompanionEmotionAndIntent('I feel discouraged and sad about my English');
    expect(sadCue.emotion).toBe('sad');

    const mem = normalizeCompanionMemory(
      {
        learnOnboardingCompleted: true,
        learnGoals: ['Speaking Confidence', 'Everyday Conversation'],
      },
      'user_en_1'
    );

    const sys = buildCoachSystemInstruction({
      targetLanguage: 'English',
      level: 'Intermediate (B1-B2)',
      topic: 'Everyday conversation',
      nativeLanguage: 'English',
      learnGoals: mem.learnGoals,
      savedVocabulary: [
        { word: 'nevertheless', meaning: 'however', status: 'learning' },
        { word: 'commute', meaning: 'travel daily to work', status: 'mastered' },
      ],
      messages: [{ role: 'user', content: 'I feel discouraged today' }],
      companionMemory: mem,
    });

    expect(sys).toContain('Speaking Confidence');
    expect(sys).toContain('nevertheless (however, learning)');
    expect(sys).toContain('discouraged or low in confidence');
  });

  it('provides level-adapted grammar, sentence building, everyday English, and vocabulary quiz sets (both saved & empty decks)', () => {
    const beginnerGrammar = getGrammarPracticeForLevel('Beginner (A1-A2)', ['Prepositions']);
    expect(beginnerGrammar.length).toBeGreaterThanOrEqual(3);
    expect(beginnerGrammar[0].topic.toLowerCase()).toContain('preposition');

    const advGrammar = getGrammarPracticeForLevel('Advanced (C1-C2)');
    expect(advGrammar.length).toBeGreaterThanOrEqual(3);

    expect(getSentenceExercisesForLevel('Beginner (A1-A2)').length).toBeGreaterThanOrEqual(3);
    expect(getSentenceExercisesForLevel('Intermediate (B1-B2)').length).toBeGreaterThanOrEqual(3);
    expect(getEverydayExercisesForLevel('Intermediate (B1-B2)').length).toBeGreaterThanOrEqual(3);

    // Empty saved deck gracefully uses curated level pack
    const emptyDeckQuiz = buildVocabularyQuizItems([], 'Beginner (A1-A2)', 'mixed');
    expect(emptyDeckQuiz.usesSavedWords).toBe(false);
    expect(emptyDeckQuiz.items.length).toBeGreaterThanOrEqual(4);

    // Saved deck prioritizes learning words first
    const savedQuiz = buildVocabularyQuizItems(
      [
        {
          id: 'v_mastered',
          userId: 'u1',
          wordOrPhrase: 'hello',
          meaning: 'greeting',
          targetLanguageCode: 'en',
          nativeLanguageCode: 'en',
          source: 'manual',
          status: 'mastered',
          reviewCount: 5,
          intervalDays: 30,
          easeFactor: 2.6,
          createdAt: new Date(),
        },
        {
          id: 'v_learning',
          userId: 'u1',
          wordOrPhrase: 'elaborate',
          meaning: 'explain in more detail',
          targetLanguageCode: 'en',
          nativeLanguageCode: 'en',
          source: 'ai_coach',
          status: 'learning',
          reviewCount: 0,
          intervalDays: 1,
          easeFactor: 2.5,
          createdAt: new Date(),
        },
      ],
      'Intermediate (B1-B2)',
      'multiple_choice'
    );
    expect(savedQuiz.usesSavedWords).toBe(true);
    expect(savedQuiz.items[0].wordOrPhrase).toBe('elaborate');
    expect(savedQuiz.items[0].options?.length).toBeGreaterThanOrEqual(2);
  });

  it('returns honest 503 errors on /api/ai/explain and /api/ai/evaluate-writing when AI client is unconfigured (never fabricated)', async () => {
    const srv = await startTestServer({
      verifyIdToken: async token => {
        if (token === 'token_u1') return { uid: 'u1', email: 'u1@example.com', email_verified: true };
        throw new Error('Unauthorized');
      },
      aiClient: null,
      firestore: null,
    });

    try {
      const explainRes = await fetch(`${srv.baseUrl}/api/ai/explain`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer token_u1',
        },
        body: JSON.stringify({ text: 'nevertheless', targetLanguage: 'English' }),
      });
      expect(explainRes.status).toBe(503);
      const explainJson: any = await explainRes.json();
      expect(explainJson.configured).toBe(false);
      expect(explainJson.data).toBeUndefined();

      const writingRes = await fetch(`${srv.baseUrl}/api/ai/evaluate-writing`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer token_u1',
        },
        body: JSON.stringify({ text: 'Today I practiced English writing.', targetLanguage: 'English' }),
      });
      expect(writingRes.status).toBe(503);
      const writingJson: any = await writingRes.json();
      expect(writingJson.configured).toBe(false);
      expect(writingJson.data).toBeUndefined();
    } finally {
      await srv.close();
    }
  });
});
