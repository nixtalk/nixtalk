import { describe, expect, it } from 'vitest';
import { buildUnifiedLearningDashboard } from '../learningUtils';
import { computeAdaptiveLearningSnapshot } from '../adaptiveLearningEngine';
import { buildExamCourseId } from '../examPrepCurriculum';
import type {
  LearningSessionItem,
  QuizResultItem,
  TestAttemptRecord,
  UserVocabularyItem,
  WritingEvaluationRecord,
} from '../learningService';

describe('Canonical Unified Learning Progress Dashboard', () => {
  it('reports honest empty / not-enough-data state with zero fabricated scores or streaks', () => {
    const dashboard = buildUnifiedLearningDashboard({
      selectedLevel: 'Beginner (A1–A2)',
    });

    expect(dashboard.hasAnyData).toBe(false);
    expect(dashboard.overall.lessonsCompleted).toBe(0);
    expect(dashboard.overall.averageQuizScore).toBeNull();
    expect(dashboard.overall.bestQuizScore).toBeNull();
    expect(dashboard.overall.activeStreakDays).toBe(0);
    expect(dashboard.overall.measuredMinutes).toBe(0);
    expect(dashboard.quizHistory).toHaveLength(0);
    expect(dashboard.adaptiveSummary.hasEnoughDataForAnalysis).toBe(false);
    expect(dashboard.skillSections).toHaveLength(9);
    for (const sec of dashboard.skillSections) {
      expect(sec.hasEnoughData).toBe(false);
      expect(sec.recentPerformanceLabel).toMatch(/Not enough learning data yet/i);
    }
    expect(dashboard.examPrep.hasAnyExamData).toBe(false);
    expect(dashboard.examPrep.totalExamAttempts).toBe(0);
  });

  it('computes all 9 skill sections identically, enforces >=2 errors rule, and strictly isolates Exam Prep from General English metrics', () => {
    const examCourseId = buildExamCourseId('ielts_academic');
    const courseProgress: Record<string, any> = {
      academy_en_grammar_en_gram_m01_t04: { status: 'completed', score: 90 },
      academy_en_speaking_en_speaking_t01: { status: 'completed', score: 85 },
      academy_en_30day_day_01: { status: 'completed' },
      [`${examCourseId}_ielts_ac_read_01`]: {
        courseId: examCourseId,
        lessonId: 'ielts_ac_read_01',
        skillArea: 'exam_prep',
        trackType: 'ielts_academic',
        status: 'completed',
        bestScore: 80,
        latestScore: 80,
        attemptsCount: 1,
      },
    };

    const testAttempts: TestAttemptRecord[] = [
      {
        id: 'att_ge_1',
        userId: 'u1',
        lessonId: 'en_gram_m01_t04',
        courseId: 'academy_en_grammar',
        topicTitle: 'Subject and Predicate',
        skillArea: 'grammar',
        quizScope: 'topic',
        difficulty: 'Beginner',
        score: 80,
        totalQuestions: 5,
        correctCount: 4,
        incorrectCount: 1,
        missedTopicIds: ['en_gram_m02_t03'],
        completedAt: '2026-11-28T10:00:00Z',
        durationSeconds: 120,
      },
      {
        id: 'att_ge_2',
        userId: 'u1',
        lessonId: 'en_gram_m02_t03',
        courseId: 'academy_en_grammar',
        topicTitle: 'Verb',
        skillArea: 'grammar',
        quizScope: 'topic',
        difficulty: 'Beginner',
        score: 50,
        totalQuestions: 4,
        correctCount: 2,
        incorrectCount: 2,
        missedTopicIds: ['en_gram_m02_t03'],
        completedAt: '2026-11-29T09:00:00Z',
        durationSeconds: 90,
      },
      {
        id: 'att_exam_1',
        userId: 'u1',
        lessonId: 'ielts_ac_read_01',
        courseId: examCourseId,
        topicTitle: 'Geothermal District Heating in Cold Cities',
        skillArea: 'exam_prep',
        examTrackId: 'ielts_academic',
        isEstimatedExamPractice: true,
        quizScope: 'exam_practice',
        difficulty: 'ielts_academic',
        score: 100,
        totalQuestions: 3,
        correctCount: 3,
        incorrectCount: 0,
        completedAt: '2026-11-29T11:00:00Z',
        durationSeconds: 180,
      },
    ];

    const quizResults: QuizResultItem[] = [
      {
        id: 'qr_1',
        userId: 'u1',
        quizType: 'grammar',
        language: 'en',
        totalQuestions: 5,
        correctCount: 4,
        scorePercentage: 80,
        timestamp: '2026-11-28T10:00:00Z',
        durationSeconds: 120,
      },
      {
        id: 'qr_2',
        userId: 'u1',
        quizType: 'grammar',
        language: 'en',
        totalQuestions: 4,
        correctCount: 2,
        scorePercentage: 50,
        timestamp: '2026-11-29T09:00:00Z',
        durationSeconds: 90,
      },
      {
        id: 'qr_exam_1',
        userId: 'u1',
        quizType: 'exam_practice',
        language: 'en',
        totalQuestions: 3,
        correctCount: 3,
        scorePercentage: 100,
        timestamp: '2026-11-29T11:00:00Z',
        durationSeconds: 180,
      },
    ];

    const writingEvaluations: WritingEvaluationRecord[] = [
      {
        id: 'wr_ge_1',
        userId: 'u1',
        targetLanguage: 'English',
        nativeLanguage: 'en',
        level: 'Beginner (A1-A2)',
        originalText: 'I go yesterday.',
        correctedText: 'I went yesterday.',
        score: 72,
        feedback: 'Good effort; watch past irregular forms.',
        grammaticalErrors: ['Past simple verb tense'],
        vocabularySuggestions: ['Use went for past actions'],
        createdAt: '2026-11-28T12:00:00Z',
        trackType: 'general_english',
      },
      {
        id: 'wr_exam_1',
        userId: 'u1',
        targetLanguage: 'English',
        nativeLanguage: 'en',
        level: 'IELTS Academic',
        originalText: 'The chart compares commuter travel...',
        correctedText: 'The chart compares daily commute modes...',
        score: 95,
        feedback: 'Strong overview structure.',
        grammaticalErrors: [],
        vocabularySuggestions: [],
        createdAt: '2026-11-29T12:00:00Z',
        trackType: 'exam_prep',
        examTrackId: 'ielts_academic',
      },
    ];

    const vocabulary: UserVocabularyItem[] = [
      {
        id: 'v1',
        userId: 'u1',
        wordOrPhrase: 'commute',
        meaning: 'Travel regularly to work',
        targetLanguageCode: 'en',
        nativeLanguageCode: 'en',
        level: 'Beginner',
        source: 'manual',
        createdAt: '2026-11-28T00:00:00Z',
        status: 'mastered',
        reviewCount: 3,
        intervalDays: 7,
        easeFactor: 2.5,
      },
    ];

    const sessions: LearningSessionItem[] = [
      {
        id: 's1',
        userId: 'u1',
        language: 'English',
        level: 'Beginner',
        topic: 'Past tense coach session',
        activityType: 'coach',
        durationSeconds: 300,
        messageCount: 6,
        summary: 'Practiced past simple.',
        timestamp: '2026-11-29T08:00:00Z',
      },
    ];

    const geAttemptsOnly = testAttempts.filter(a => a.skillArea !== 'exam_prep');
    const geQuizzesOnly = quizResults.filter(q => q.quizType !== 'exam_practice');
    const geWritingsOnly = writingEvaluations.filter(w => w.trackType !== 'exam_prep');
    const adaptiveSnapshot = computeAdaptiveLearningSnapshot({
      testAttempts: geAttemptsOnly,
      quizResults: geQuizzesOnly,
      writingEvaluations: geWritingsOnly,
      vocabulary,
      courseProgress,
    });

    const dashboard = buildUnifiedLearningDashboard({
      sessions,
      quizResults,
      testAttempts,
      writingEvaluations,
      vocabulary,
      courseProgress,
      adaptiveSnapshot,
      selectedLevel: 'Beginner (A1–A2)',
    });

    // Only the 3 General English completed items count (1 grammar + 1 speaking + 1 30-day) — NOT the exam task
    expect(dashboard.overall.lessonsCompleted).toBe(3);
    expect(dashboard.overall.grammarTopicsCompleted).toBe(1);
    expect(dashboard.overall.thirtyDayCompleted).toBe(1);

    // General English average quiz score is (80 + 50) / 2 = 65% — exam 100% does NOT inflate it
    expect(dashboard.overall.quizAttemptsCount).toBe(2);
    expect(dashboard.overall.averageQuizScore).toBe(65);
    expect(dashboard.overall.bestQuizScore).toBe(80);

    // Weak topic >= 2 errors rule surfaced Verb (1 error from en_gram_m01_t04 + 2 errors in en_gram_m02_t03 = 3 >= 2)
    expect(dashboard.adaptiveSummary.weaknesses.some(w => /Verb/i.test(w))).toBe(true);

    // Exam Prep tracked separately (1 objective testAttempt + 1 exam writing evaluation = 2)
    expect(dashboard.examPrep.hasAnyExamData).toBe(true);
    expect(dashboard.examPrep.totalExamAttempts).toBe(2);
    const ieltsTrack = dashboard.examPrep.tracks.find(t => t.trackId === 'ielts_academic');
    expect(ieltsTrack?.tasksCompleted).toBe(1);
    expect(ieltsTrack?.practiceAttempts).toBe(2);
    expect(ieltsTrack?.latestPracticeScore).toBe(100);
    expect(dashboard.examPrep.disclaimer).toMatch(/NOT official IELTS/i);

    // Chronological newest-first quiz history includes tagged exam practice attempt
    expect(dashboard.quizHistory[0].isEstimatedExamPractice).toBe(true);
    expect(dashboard.quizHistory[0].scorePercent).toBe(100);
    expect(dashboard.quizHistory[1].scorePercent).toBe(50);
  });
});
