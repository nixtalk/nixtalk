import { describe, it, expect, vi } from 'vitest';
import { 
  calculateActiveStreak, 
  calculatePracticeTime, 
  calculateVocabularyStats, 
  calculateLanguageCompletion,
  calculateGenuineProgressMetrics,
  formatMeasuredPracticeDuration,
} from '../learningUtils';

describe('Learning Metrics Utilities', () => {
  describe('calculateActiveStreak', () => {
    it('returns 0 for empty sessions', () => {
      expect(calculateActiveStreak([])).toBe(0);
    });

    it('calculates a 3-day streak correctly', () => {
      const today = new Date();
      const yesterday = new Date(); yesterday.setDate(today.getDate() - 1);
      const dayBefore = new Date(); dayBefore.setDate(today.getDate() - 2);

      const sessions: any[] = [
        { timestamp: today },
        { timestamp: yesterday },
        { timestamp: dayBefore }
      ];

      expect(calculateActiveStreak(sessions)).toBe(3);
    });

    it('returns 0 if streak is broken (last session was 2 days ago)', () => {
      const now = new Date();
      const dayBeforeYesterday = new Date();
      dayBeforeYesterday.setDate(now.getDate() - 2);
      
      const sessions: any[] = [
        { timestamp: dayBeforeYesterday }
      ];

      expect(calculateActiveStreak(sessions)).toBe(0);
    });

    it('handles multiple sessions on the same day', () => {
      const today = new Date();
      const sessions: any[] = [
        { timestamp: today },
        { timestamp: today }
      ];
      expect(calculateActiveStreak(sessions)).toBe(1);
    });
  });

  describe('calculatePracticeTime', () => {
    it('adds measured session seconds on top of active time without fabricated estimates', () => {
      const profileHours = 5;
      const activeMillis = 3600000 * 2; // 2 hours
      const sessions: any[] = [{ id: '1', durationSeconds: 1800 }]; // 30 mins measured

      const result = calculatePracticeTime(profileHours, activeMillis, sessions);
      expect(result.totalHours).toBe('2.5');
      expect(result.totalMinutes).toBe(150);
      expect(result.source).toBe('measured');
    });

    it('returns 0 hours and 0 minutes when sessions have no recorded durationSeconds and profile hours are 0', () => {
      const sessions: any[] = [{ id: '1' }, { id: '2' }];
      const result = calculatePracticeTime(0, 0, sessions);
      expect(result.totalHours).toBe('0.0');
      expect(result.totalMinutes).toBe(0);
      expect(result.source).toBe('measured');
    });
  });

  describe('calculateVocabularyStats', () => {
    it('deduplicates items by word and language', () => {
      const vocab: any[] = [
        { wordOrPhrase: 'Hola', targetLanguageCode: 'es', status: 'learning' },
        { wordOrPhrase: 'hola', targetLanguageCode: 'es', status: 'mastered' }, // Duplicate
        { wordOrPhrase: 'Bonjour', targetLanguageCode: 'fr', status: 'learning' }
      ];

      const stats = calculateVocabularyStats(vocab);
      expect(stats.total).toBe(2);
      expect(stats.learning).toBe(1);
      expect(stats.mastered).toBe(1);
    });
  });

  describe('calculateLanguageCompletion', () => {
    it('calculates percentage for a specific language', () => {
      const courses = [
        { id: 'c1', language: 'Spanish' },
        { id: 'c2', language: 'French' }
      ];
      const lessons = {
        'c1': [{ id: 'l1' }, { id: 'l2' }],
        'c2': [{ id: 'l3' }]
      };
      const progress = {
        'c1_l1': { status: 'completed' },
        'c1_l2': { status: 'in_progress' }
      };

      const result = calculateLanguageCompletion(courses, lessons, progress, 'Spanish');
      expect(result.percent).toBe(50);
      expect(result.total).toBe(2);
      expect(result.completed).toBe(1);
    });
  });

  describe('calculateGenuineProgressMetrics', () => {
    it('returns empty-state false hasAnyActivity and zero/null metrics when user has no recorded activity', () => {
      const metrics = calculateGenuineProgressMetrics({
        sessions: [],
        quizResults: [],
        writingEvaluations: [],
        vocabulary: [],
      });

      expect(metrics.hasAnyActivity).toBe(false);
      expect(metrics.activeStreakDays).toBe(0);
      expect(metrics.measuredMinutes).toBe(0);
      expect(metrics.averageQuizScore).toBeNull();
      expect(metrics.averageWritingScore).toBeNull();
      expect(metrics.scoreTrendDelta).toBeNull();
      expect(metrics.dailyActivity7d).toHaveLength(7);
      expect(metrics.dailyActivity7d.every(d => d.activitiesCount === 0)).toBe(true);
    });

    it('aggregates real sessions, quizzes, writing scores, trends, mistakes, and improvement areas', () => {
      const now = new Date();
      const earlier = new Date(now.getTime() - 86_400_000);

      const metrics = calculateGenuineProgressMetrics({
        sessions: [
          {
            id: 's1',
            userId: 'u1',
            level: 'Intermediate (B1-B2)',
            topic: 'Travel',
            activityType: 'coach',
            durationSeconds: 300,
            messageCount: 6,
            summary: 'Talked about travel',
            timestamp: now,
          },
          {
            id: 's2',
            userId: 'u1',
            level: 'Intermediate (B1-B2)',
            topic: 'Grammar',
            activityType: 'grammar',
            durationSeconds: 180,
            messageCount: 5,
            summary: 'Practiced past tense',
            timestamp: earlier,
          },
        ],
        quizResults: [
          { id: 'q1', userId: 'u1', quizType: 'grammar', totalQuestions: 5, correctCount: 3, scorePercentage: 60, timestamp: new Date(earlier.getTime() - 2000) },
          { id: 'q2', userId: 'u1', quizType: 'grammar', totalQuestions: 5, correctCount: 3, scorePercentage: 60, timestamp: new Date(earlier.getTime() - 1000) },
          { id: 'q3', userId: 'u1', quizType: 'grammar', totalQuestions: 5, correctCount: 4, scorePercentage: 80, timestamp: new Date(now.getTime() - 1000) },
          { id: 'q4', userId: 'u1', quizType: 'grammar', totalQuestions: 5, correctCount: 5, scorePercentage: 100, timestamp: now },
        ],
        writingEvaluations: [
          {
            id: 'w1',
            userId: 'u1',
            originalText: 'I go yesterday.',
            correctedText: 'I went yesterday.',
            score: 84,
            feedback: 'Good effort',
            grammaticalErrors: ['Past simple verb tense'],
            vocabularySuggestions: ['commuted'],
            targetLanguage: 'English',
            nativeLanguage: 'English',
            level: 'Beginner (A1-A2)',
            durationSeconds: 120,
            createdAt: now,
          },
        ],
        vocabulary: [
          {
            id: 'v1',
            userId: 'u1',
            wordOrPhrase: 'nevertheless',
            meaning: 'however',
            targetLanguageCode: 'en',
            nativeLanguageCode: 'en',
            source: 'ai_coach',
            status: 'mastered',
            reviewCount: 4,
            intervalDays: 14,
            easeFactor: 2.6,
            createdAt: now,
          },
        ],
        companionMemory: {
          userId: 'u1',
          personality: 'enthusiastic',
          frequentMistakes: ['Subject-verb agreement'],
          masteredWordsCount: 1,
          recentPracticeWeaknesses: ['Prepositions of time'],
          updatedAt: now,
        },
        learnerAnalytics: {
          userId: 'u1',
          targetLanguage: 'English',
          weakGrammarTopics: ['Conditionals'],
          weakVocabulary: ['acquire'],
          masteryScore: 78,
          totalPracticeTime: 600,
          lastUpdated: now,
        },
      });

      expect(metrics.hasAnyActivity).toBe(true);
      expect(metrics.activeStreakDays).toBe(2);
      expect(metrics.measuredMinutes).toBe(10); // (300 + 180 + 120) / 60 = 10
      expect(metrics.averageQuizScore).toBe(75);
      expect(metrics.averageWritingScore).toBe(84);
      expect(metrics.scoreTrendDelta).toBe(30); // avg(80,100) - avg(60,60) = 90 - 60 = 30
      expect(metrics.commonMistakes).toContain('Subject-verb agreement');
      expect(metrics.commonMistakes).toContain('Past simple verb tense');
      expect(metrics.improvementAreas).toContain('Conditionals');
      expect(metrics.improvementAreas).toContain('Prepositions of time');
    });
  });

  describe('formatMeasuredPracticeDuration', () => {
    it('displays measured minutes below 60m cleanly without rounding down to 0h', () => {
      expect(formatMeasuredPracticeDuration(0, { suffix: 'practiced' })).toBe('0 min practiced');
      expect(formatMeasuredPracticeDuration(16, { suffix: 'spoken' })).toBe('16 min spoken');
      expect(formatMeasuredPracticeDuration(45)).toBe('45 min');
      expect(formatMeasuredPracticeDuration(90, { suffix: 'practiced' })).toBe('1.5h practiced');
      expect(formatMeasuredPracticeDuration(120)).toBe('2h');
    });
  });
});
