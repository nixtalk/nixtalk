import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { LearningHomeView } from '../../components/learning/LearningHomeView';
import { computeAcademyProgressSummary } from '../englishAcademyService';
import { ACADEMY_COURSE_IDS } from '../englishAcademyCurriculum';
import { buildUnifiedLearningDashboard } from '../learningUtils';
import { computeAdaptiveLearningSnapshot } from '../adaptiveLearningEngine';

function createEmptyProps() {
  const progressSummary = computeAcademyProgressSummary({});
  const adaptiveSnapshot = computeAdaptiveLearningSnapshot({
    testAttempts: [],
    quizResults: [],
    writingEvaluations: [],
    vocabulary: [],
    courseProgress: {},
    coachMemory: null,
    learnerAnalytics: null,
  });
  const unifiedDashboard = buildUnifiedLearningDashboard({
    sessions: [],
    quizResults: [],
    testAttempts: [],
    writingEvaluations: [],
    vocabulary: [],
    courseProgress: {},
    companionMemory: null,
    learnerAnalytics: null,
    adaptiveSnapshot,
    selectedLevel: 'Beginner (A1–A2)',
  });

  return {
    displayName: 'Zaid Khan',
    coachLanguage: 'English',
    coachLevelLabel: 'Beginner (A1–A2)',
    academyLevel: 'Beginner' as const,
    explanationLanguage: 'Urdu',
    progressSummary,
    unifiedDashboard,
    adaptiveSnapshot,
    latestDailyPlan: null,
    savedVocabCount: 0,
    onOpenLanguageSettings: vi.fn(),
    onAskAITeacher: vi.fn(),
    onOpenTodayPlan: vi.fn(),
    onResumeLastAccessed: vi.fn(),
    onOpenAcademyDestination: vi.fn(),
    onOpenExamTrack: vi.fn(),
    onOpenWritingPractice: vi.fn(),
    onOpenVocabularyNotebook: vi.fn(),
    onOpenSentenceDrills: vi.fn(),
    onOpenVocabRevision: vi.fn(),
    onOpenProgressDashboard: vi.fn(),
    onOpenWeakTopic: vi.fn(),
  };
}

describe('LearningHomeView UI & Data Honesty Contracts', () => {
  it('renders atmospheric Welcome Hero, compact Continue Learning strip, 4 Programmes, Quick Practice (no duplicate 6-skill grid), and honest empty state', () => {
    const html = renderToStaticMarkup(React.createElement(LearningHomeView, createEmptyProps()));

    // Section A: Atmospheric Welcome Hero with clear hierarchy & unmixed language preferences
    expect(html).toContain('Welcome back, Zaid!');
    expect(html).toContain('Ready to improve your English today?');
    expect(html).toContain('Learning English · Beginner (A1–A2)');
    expect(html).toContain('Explanation language: Urdu');
    expect(html).toContain('Start Learning');
    expect(html).toContain('Language &amp; Level');

    // Section B: Compact empty Continue Learning focal card
    expect(html).toContain('Your English learning journey starts here.');
    expect(html).toContain('Choose a programme below or begin with a quick level check.');
    expect(html).toContain('Level Check');
    expect(html).not.toContain('Resume Lesson');

    // Section C: All 4 programmes + separate IELTS tracks
    expect(html).toContain('General English Academy');
    expect(html).toContain('20 Grammar Modules · 232 Grammar Topics');
    expect(html).toContain('Explore Academy');
    expect(html).toContain('30-Day English Programme');
    expect(html).toContain('30 Days · 90 Integrated Lessons');
    expect(html).toContain('Explore Programme');
    expect(html).toContain('IELTS Preparation');
    expect(html).toContain('IELTS Academic');
    expect(html).toContain('IELTS General Training');
    expect(html).toContain('PTE Academic');
    expect(html).toContain('Explore PTE');

    // Section D: Focused Quick Practice (replacing redundant 6-skill grid)
    expect(html).toContain('Quick Practice');
    expect(html).toContain('Vocabulary Review');
    expect(html).toContain('Sentence Drills');
    expect(html).toContain('Writing Feedback');
    expect(html).toContain('Ask AI Teacher');
    expect(html).toContain('Explore All English Skills');
    expect(html).not.toContain('Core English Skills');

    // Section E: Single honest empty state (no repetitive empty cards)
    expect(html).toContain(
      'Your learning activity will appear here as you complete lessons and practice.'
    );
    expect(html).toContain('Start First Lesson');
    expect(html).not.toContain('Lessons Completed');

    // Visual restraint checks
    expect(html).not.toContain('animate-pulse');
    expect(html).not.toContain('border-l-4');
  });

  it('renders genuine Continue Learning metadata and honest Recent Learning Activity when records exist', () => {
    const base = createEmptyProps();
    const courseProgress = {
      academy_en_grammar_en_gram_m01_t01: {
        courseId: ACADEMY_COURSE_IDS?.grammar || 'academy_en_grammar',
        lessonId: 'en_gram_m01_t01',
        status: 'in_progress',
        lastAccessedAt: '2026-12-04T07:00:00.000Z',
      },
    };
    const progressSummary = computeAcademyProgressSummary(courseProgress);
    const adaptiveSnapshot = computeAdaptiveLearningSnapshot({
      testAttempts: [],
      quizResults: [],
      writingEvaluations: [],
      vocabulary: [],
      courseProgress,
      coachMemory: null,
      learnerAnalytics: null,
    });
    const unifiedDashboard = buildUnifiedLearningDashboard({
      sessions: [],
      quizResults: [],
      testAttempts: [],
      writingEvaluations: [],
      vocabulary: [],
      courseProgress,
      companionMemory: null,
      learnerAnalytics: null,
      adaptiveSnapshot,
      selectedLevel: 'Beginner (A1–A2)',
    });

    const html = renderToStaticMarkup(
      React.createElement(LearningHomeView, {
        ...base,
        progressSummary,
        unifiedDashboard,
        adaptiveSnapshot,
      })
    );

    expect(html).toContain('Continue Learning');
    expect(html).toContain('Continue your learning');
    expect(html).toContain('Resume Lesson');
    expect(html).toContain('General English Academy');
    expect(html).toContain('In progress');
    expect(html).toContain('min');

    // Activity cards appear and honestly distinguish unavailable values as "Not recorded yet"
    expect(html).toContain('Lessons Completed');
    expect(html).toContain('1 in progress');
    expect(html).toContain('Quiz Performance');
    expect(html).toContain('Not recorded yet');
    expect(html).toContain('Words to Review');
    expect(html).toContain('Suggested Next Practice');
  });

  it('shows honest empty state rather than 4 "Not recorded yet" cards when only conversation hours exist with zero learning records', () => {
    const base = createEmptyProps();
    const unifiedDashboard = buildUnifiedLearningDashboard({
      sessions: [],
      quizResults: [],
      testAttempts: [],
      writingEvaluations: [],
      vocabulary: [],
      courseProgress: {},
      companionMemory: null,
      learnerAnalytics: null,
      adaptiveSnapshot: base.adaptiveSnapshot,
      profileHoursSpoken: 28.5,
      selectedLevel: 'Beginner (A1–A2)',
    });

    const html = renderToStaticMarkup(
      React.createElement(LearningHomeView, {
        ...base,
        unifiedDashboard,
      })
    );

    expect(html).toContain('No activity recorded yet');
    expect(html).not.toContain('Lessons Completed');
    expect(html).not.toContain('Not recorded yet');
  });
});
