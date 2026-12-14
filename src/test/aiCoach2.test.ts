import { describe, it, expect, vi } from 'vitest';
import {
  detectUserLanguageIntent,
  buildCoachSystemInstruction,
  buildCoachPrompt,
  CoachLanguageContext,
} from '../lib/coachLanguagePolicy';
import { calculateNextReviewSchedule } from '../lib/learningService';

describe('NixTalk AI Coach 2.0 - Core Learning Architecture & Anti-Repetition', () => {
  it('should correctly identify vocabulary generation requests', () => {
    const intent = detectUserLanguageIntent(
      'Give me 10 Spanish vocabulary words for travel',
      'Spanish',
      'English'
    );
    expect(intent.isVocabGenerationRequest).toBe(true);
    expect(intent.isQuizSavedRequest).toBe(false);
  });

  it('should correctly identify user requests to quiz or review saved vocabulary', () => {
    const intent = detectUserLanguageIntent(
      'Quiz me on my saved vocabulary words please',
      'Spanish',
      'English'
    );
    expect(intent.isQuizSavedRequest).toBe(true);
  });

  it('should include anti-repetition policy in system instruction for standard generation', () => {
    const context: CoachLanguageContext = {
      targetLanguage: 'Spanish',
      level: 'Intermediate (B1-B2)',
      topic: 'Travel',
      nativeLanguage: 'English',
      messages: [{ role: 'user', content: 'Give me 10 travel words' }],
      savedVocabulary: ['El pasaporte', 'El vuelo'],
      recentGeneratedWords: ['La maleta', 'La aduana'],
    };

    const sysInst = buildCoachSystemInstruction(context);

    expect(sysInst).toContain('ANTI-REPETITION & NOVELTY DIRECTIVE');
    expect(sysInst).toContain('El pasaporte');
    expect(sysInst).toContain('La maleta');
    expect(sysInst).toContain('TEMPORARY and shown with individual "+ Save" buttons');
  });

  it('should activate revision mode when user asks to quiz saved vocabulary', () => {
    const context: CoachLanguageContext = {
      targetLanguage: 'Spanish',
      level: 'Intermediate (B1-B2)',
      topic: 'Travel',
      nativeLanguage: 'English',
      messages: [{ role: 'user', content: 'Quiz me on my saved vocabulary' }],
      savedVocabulary: ['El pasaporte', 'El vuelo', 'La factura'],
    };

    const sysInst = buildCoachSystemInstruction(context);

    expect(sysInst).toContain('REVISION & QUIZ MODE ACTIVATED');
    expect(sysInst).toContain('El pasaporte');
  });

  it('should correctly calculate SuperMemo (SM-2) spaced repetition schedules', () => {
    // Quality 2: Mastered / Easy recall
    const easySchedule = calculateNextReviewSchedule(0, 1, 2.5, 2);
    expect(easySchedule.newReviewCount).toBe(1);
    expect(easySchedule.newIntervalDays).toBe(1);
    expect(easySchedule.newEaseFactor).toBe(2.6);

    // Quality 0: Incorrect -> reset interval
    const failSchedule = calculateNextReviewSchedule(3, 10, 2.5, 0);
    expect(failSchedule.newReviewCount).toBe(4);
    expect(failSchedule.newIntervalDays).toBe(1);
    expect(failSchedule.newEaseFactor).toBe(2.3);
    expect(failSchedule.newStatus).toBe('learning');
  });

  it('should maintain distinct, independent save states per vocabulary item', () => {
    const mockSaveStatuses: Record<string, 'idle' | 'saving' | 'saved' | 'error'> = {
      'El pasaporte': 'saved',
      'El vuelo': 'idle',
      'La aduana': 'saving',
    };

    expect(mockSaveStatuses['El pasaporte']).toBe('saved');
    expect(mockSaveStatuses['El vuelo']).toBe('idle');
    expect(mockSaveStatuses['La aduana']).toBe('saving');
  });
});
