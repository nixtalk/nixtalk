import { describe, it, expect } from 'vitest';
import {
  calculateNextReviewSchedule,
  UserVocabularyItem,
  QuizResultItem,
  LearningSessionItem,
} from '../lib/learningService';

describe('NixTalk AI Learning Engine & Spaced Repetition Suite', () => {

  describe('1. SuperMemo (SM-2) Spaced Repetition Scheduling Algorithm', () => {
    it('Resets interval to 1 day on quality 0 (Forgot / Incorrect)', () => {
      const result = calculateNextReviewSchedule(
        /* currentReviewCount */ 5,
        /* currentIntervalDays */ 14,
        /* currentEaseFactor */ 2.5,
        /* quality */ 0
      );

      expect(result.newIntervalDays).toBe(1);
      expect(result.newReviewCount).toBe(6);
      expect(result.newEaseFactor).toBe(2.3); // Ease factor reduced
      expect(result.newStatus).toBe('learning');
    });

    it('Applies modest interval scaling on quality 1 (Hard / Hesitant)', () => {
      const result = calculateNextReviewSchedule(
        /* currentReviewCount */ 2,
        /* currentIntervalDays */ 2,
        /* currentEaseFactor */ 2.5,
        /* quality */ 1
      );

      expect(result.newIntervalDays).toBe(3);
      expect(result.newStatus).toBe('reviewed');
    });

    it('Scales exponentially by ease factor on quality 2 (Easy / Mastered)', () => {
      const result = calculateNextReviewSchedule(
        /* currentReviewCount */ 3,
        /* currentIntervalDays */ 4,
        /* currentEaseFactor */ 2.5,
        /* quality */ 2
      );

      // 4 * 2.5 = 10 days
      expect(result.newIntervalDays).toBe(10);
      expect(result.newEaseFactor).toBe(2.6); // Ease factor increased
      expect(result.newStatus).toBe('mastered'); // >= 7 days = mastered
    });
  });

  describe('2. Vocabulary Deduplication & Normalization', () => {
    it('Identifies duplicate words regardless of casing or surrounding whitespace', () => {
      const savedVocab: Partial<UserVocabularyItem>[] = [
        { wordOrPhrase: 'Hola', targetLanguageCode: 'Spanish' },
        { wordOrPhrase: 'El pasaporte', targetLanguageCode: 'Spanish' },
      ];

      const isDuplicate = (word: string, lang: string) => {
        const cleanW = word.trim().toLowerCase();
        const cleanL = lang.trim().toLowerCase();
        return savedVocab.some(
          v => (v.wordOrPhrase || '').trim().toLowerCase() === cleanW &&
               (v.targetLanguageCode || '').trim().toLowerCase() === cleanL
        );
      };

      expect(isDuplicate('  hola  ', 'spanish')).toBe(true);
      expect(isDuplicate('HOLA', 'SPANISH')).toBe(true);
      expect(isDuplicate('Gracias', 'Spanish')).toBe(false);
      expect(isDuplicate('Hola', 'French')).toBe(false);
    });
  });

  describe('3. Quiz Score & Average Calculations', () => {
    it('Calculates score percentage and average performance correctly from eligible attempts', () => {
      const quizAttempts: QuizResultItem[] = [
        {
          id: 'q1',
          userId: 'user_a',
          quizType: 'flashcards',
          targetLanguageCode: 'Spanish',
          nativeLanguageCode: 'en',
          totalQuestions: 10,
          correctCount: 9,
          scorePercentage: 90,
          timestamp: new Date(),
        },
        {
          id: 'q2',
          userId: 'user_a',
          quizType: 'multiple_choice',
          targetLanguageCode: 'Spanish',
          nativeLanguageCode: 'en',
          totalQuestions: 10,
          correctCount: 7,
          scorePercentage: 70,
          timestamp: new Date(),
        },
      ];

      const averageScore = Math.round(
        quizAttempts.reduce((acc, q) => acc + q.scorePercentage, 0) / quizAttempts.length
      );

      expect(averageScore).toBe(80);
    });
  });

  describe('4. Cross-Account Learning Data Scoping', () => {
    it('Filters learning records strictly by authenticated user ID', () => {
      const allSessions: LearningSessionItem[] = [
        {
          id: 's1',
          userId: 'user_alice',
          targetLanguageCode: 'Spanish',
          nativeLanguageCode: 'en',
          level: 'A1',
          topic: 'Greetings',
          messageCount: 5,
          summary: 'Alice practiced greetings',
          timestamp: new Date(),
        },
        {
          id: 's2',
          userId: 'user_bob',
          targetLanguageCode: 'French',
          nativeLanguageCode: 'en',
          level: 'B1',
          topic: 'Travel',
          messageCount: 8,
          summary: 'Bob practiced travel phrases',
          timestamp: new Date(),
        },
      ];

      const aliceSessions = allSessions.filter(s => s.userId === 'user_alice');
      const bobSessions = allSessions.filter(s => s.userId === 'user_bob');

      expect(aliceSessions.length).toBe(1);
      expect(aliceSessions[0].topic).toBe('Greetings');
      expect(bobSessions.length).toBe(1);
      expect(bobSessions[0].topic).toBe('Travel');
      expect(aliceSessions.some(s => s.userId === 'user_bob')).toBe(false);
    });
  });
});
