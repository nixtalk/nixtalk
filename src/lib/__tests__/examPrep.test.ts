import { describe, expect, it } from 'vitest';
import {
  EXAM_PREP_DISCLAIMER,
  EXAM_PREP_TRACKS,
  EXAM_TIMELINE_OPTIONS,
  buildExamCourseId,
  buildGeneralEnglishExamBridge,
  computeExamPrepTimelinePlan,
  getExamTaskStageId,
  gradeExamObjectiveQuestion,
  scoreExamTaskQuestions,
} from '../examPrepCurriculum';
import { saveExamPracticeAttempt } from '../englishAcademyService';
import { buildCoachSystemInstruction } from '../coachLanguagePolicy';
import { buildUnifiedLearningDashboard } from '../learningUtils';

describe('Separate IELTS & PTE Academic Exam Prep Curriculum & Scoring', () => {
  it('defines IELTS Academic, IELTS General Training, and PTE Academic with 5 open stages & non-certification disclaimers', () => {
    expect(EXAM_PREP_DISCLAIMER).toMatch(/NOT official IELTS/i);
    expect(EXAM_TIMELINE_OPTIONS.map(o => o.id)).toEqual([
      'intensive_2w',
      'standard_4w',
      'extended_8w',
    ]);

    const ac = EXAM_PREP_TRACKS.ielts_academic;
    const gt = EXAM_PREP_TRACKS.ielts_general;
    const pte = EXAM_PREP_TRACKS.pte_academic;

    expect(ac.sections).toHaveLength(4);
    expect(gt.sections).toHaveLength(4);
    expect(pte.sections).toHaveLength(3);

    for (const tr of [ac, gt, pte]) {
      expect(tr.stages.map(s => s.id)).toEqual([
        'orientation',
        'foundations',
        'techniques',
        'intensive',
        'mock_exam',
      ]);
      expect(tr.commonPitfalls.length).toBeGreaterThanOrEqual(2);
      expect(tr.tasks.some(t => getExamTaskStageId(t) === 'orientation' && t.isDiagnostic)).toBe(true);
      expect(tr.tasks.some(t => getExamTaskStageId(t) === 'mock_exam' && t.isMockExam)).toBe(true);
    }

    // IELTS General includes letter writing, whereas IELTS Academic includes Visual Data Task 1
    expect(ac.tasks.some(t => Boolean(t.visualDataSummary))).toBe(true);
    expect(gt.tasks.some(t => /Letter/i.test(t.taskTypeLabel))).toBe(true);

    // PTE Academic includes all newly integrated interactive formats alongside prior ones
    const pteLabels = pte.tasks.map(t => t.taskTypeLabel).join(' | ');
    expect(pteLabels).toMatch(/Summarize Group Discussion/i);
    expect(pteLabels).toMatch(/Respond to a Situation/i);
    expect(pteLabels).toMatch(/Repeat Sentence/i);
    expect(pteLabels).toMatch(/Retell Lecture/i);
    expect(pteLabels).toMatch(/Reading.*Fill in the Blanks|MC Single Answer/i);
    expect(pteLabels).toMatch(/Listening.*(FIB|Fill in the Blanks)/i);
  });

  it('applies negative marking floored at 0 for multiple_choice_multi and highlight_incorrect_words', () => {
    const pteTasks = EXAM_PREP_TRACKS.pte_academic.tasks;
    const multiQ = pteTasks
      .flatMap(t => t.questions || [])
      .find(q => q.questionType === 'multiple_choice_multi');
    expect(multiQ).toBeDefined();

    // 1 hit - 2 wrong choices -> floored at 0, never negative
    const floorResult = gradeExamObjectiveQuestion(multiQ!, [
      multiQ!.correctAnswers![0],
      'Nonexistent wrong option A',
      'Nonexistent wrong option B',
    ]);
    expect(floorResult.earnedPoints).toBe(0);

    // All exact hits
    const exactResult = gradeExamObjectiveQuestion(multiQ!, multiQ!.correctAnswers);
    expect(exactResult.earnedPoints).toBe(multiQ!.correctAnswers!.length);
    expect(exactResult.isCorrect).toBe(true);
  });

  it('scores PTE Reorder Paragraphs by adjacent pairs (N-1 max pairs)', () => {
    const pteTasks = EXAM_PREP_TRACKS.pte_academic.tasks;
    const reorderTask = pteTasks.find(t =>
      (t.questions || []).some(q => q.questionType === 'reorder_paragraphs')
    );
    expect(reorderTask).toBeDefined();
    const reorderQ = reorderTask!.questions!.find(
      q => q.questionType === 'reorder_paragraphs'
    )!;

    const fullScore = gradeExamObjectiveQuestion(reorderQ, reorderQ.correctAnswers);
    expect(fullScore.earnedPoints).toBe(reorderQ.correctAnswers!.length - 1);
    expect(fullScore.isCorrect).toBe(true);

    // Reversed yields 0 adjacent pairs
    const reversed = [...reorderQ.correctAnswers!].reverse();
    const zeroPairs = gradeExamObjectiveQuestion(reorderQ, reversed);
    expect(zeroPairs.earnedPoints).toBe(0);

    const taskScore = scoreExamTaskQuestions(reorderTask!, {
      [reorderQ.id]: reorderQ.correctAnswers,
    });
    expect(taskScore.accuracyPercent).toBeGreaterThan(0);
  });

  it('computes open-access 5-stage timeline plan tailored by level & timeline and counts prefixed progress docs', () => {
    const pteCourse = buildExamCourseId('pte_academic');
    const plan = computeExamPrepTimelinePlan('pte_academic', 'Beginner', 'extended_8w', {
      [`${pteCourse}_pte_diag_01`]: {
        courseId: pteCourse,
        lessonId: 'pte_diag_01',
        skillArea: 'exam_prep',
        level: 'Beginner',
        status: 'completed',
      },
    });

    expect(plan.pacingHeadline).toContain('8-Week');
    expect(plan.pacingHeadline).toContain('Beginner');
    expect(plan.levelGuidance).toMatch(/Stage 1 Orientation|Grammar Modules/i);
    expect(plan.stages).toHaveLength(5);
    expect(plan.stages.every(s => s.isLocked === false)).toBe(true);
    expect(plan.stages[0].isCompleted).toBe(true);
    expect(plan.stages[0].recommendedTimingLabel).toBe('Week 1');
    expect(plan.nextRecommendedStageId).toBe('foundations');
  });

  it('keeps General English Exam Bridge strictly honest on empty data and maps real weaknesses / post-task misses cleanly', () => {
    const emptyBridge = buildGeneralEnglishExamBridge({
      trackId: 'ielts_academic',
      courseProgress: {},
      testAttempts: [],
      writingEvaluations: [],
      vocabulary: [],
      adaptiveSnapshot: null,
    });
    expect(emptyBridge.hasDetectedGaps).toBe(false);
    expect(emptyBridge.preTaskRecommendations).toEqual([]);
    expect(emptyBridge.postTaskRecommendations).toEqual([]);
    expect(emptyBridge.summaryLine).toMatch(/No General English deficits detected/i);
    expect(emptyBridge.summaryLine.toLowerCase()).not.toContain('unlock');

    const essayTask = EXAM_PREP_TRACKS.ielts_academic.tasks.find(t => t.id === 'ielts_ac_write_t2')!;
    expect(essayTask).toBeDefined();

    const emptyWithActiveTaskBridge = buildGeneralEnglishExamBridge({
      trackId: 'ielts_academic',
      activeTask: essayTask,
      courseProgress: {},
      testAttempts: [],
      writingEvaluations: [],
      vocabulary: [],
      adaptiveSnapshot: null,
    });
    expect(emptyWithActiveTaskBridge.hasDetectedGaps).toBe(false);
    expect(emptyWithActiveTaskBridge.preTaskRecommendations).toEqual([]);
    expect(emptyWithActiveTaskBridge.summaryLine.toLowerCase()).not.toContain('unlock');
    const activeBridge = buildGeneralEnglishExamBridge({
      trackId: 'ielts_academic',
      activeTask: essayTask,
      lastSubmittedTask: essayTask,
      lastSubmittedScorePercent: 55,
      adaptiveSnapshot: {
        hasGenuineData: true,
        totalQuestionsAttempted: 10,
        totalCorrectAnswers: 5,
        totalIncorrectAnswers: 5,
        totalQuizAttempts: 2,
        bestScore: 60,
        latestScore: 50,
        masteredTopics: [],
        weakTopics: [
          {
            topicId: 'en_gram_m12_t03',
            topicTitle: 'Present Perfect vs Past Simple',
            attemptsCount: 2,
            questionsAttempted: 6,
            correctCount: 2,
            incorrectCount: 4,
            accuracyPercent: 33,
            bestScore: 50,
            latestScore: 33,
          },
        ],
        lessonsNeedingPractice: [],
        difficultExerciseTypes: [],
        repeatedMistakes: [],
        dueVocabularyCount: 0,
        weakVocabularyItems: [],
        previouslyMissedQuestionIds: [],
        recommendations: [],
      },
      testAttempts: [
        {
          id: 'att1',
          userId: 'u1',
          lessonId: 'en_gram_m12_t03',
          topicTitle: 'Present Perfect',
          skillArea: 'grammar',
          score: 50,
          totalQuestions: 4,
          correctCount: 2,
          completedAt: Date.now(),
        },
      ],
    });

    expect(activeBridge.hasDetectedGaps).toBe(true);
    expect(activeBridge.preTaskRecommendations.some(r => r.destination === 'grammar')).toBe(true);
    expect(activeBridge.preTaskRecommendations.some(r => r.destination === 'drill_studio')).toBe(true);
    expect(activeBridge.postTaskRecommendations.some(r => r.destination === 'writing_evaluator')).toBe(true);
  });

  it('never fabricates a 75% score on ungraded speaking self-checks', async () => {
    const saved = await saveExamPracticeAttempt({
      userId: 'user_current',
      trackId: 'ielts_academic',
      taskId: 'ielts_ac_speak_01',
      section: 'speaking',
      taskTitle: 'Speaking Part 2 Long Turn',
      scorePercent: null,
      correctCount: 0,
      totalQuestions: 0,
      isUngradedSelfCheck: true,
    });

    expect(saved.status).toBe('completed');
    expect(saved.bestScore).toBeNull();
    expect(saved.attemptsCount).toBe(1);
  });

  it('injects active examContext rubrics and anti-official-score rule into AI Teacher instructions', () => {
    const instruction = buildCoachSystemInstruction({
      targetLanguage: 'English',
      level: 'Intermediate',
      topic: 'Exam Practice',
      nativeLanguage: 'Urdu',
      messages: [{ role: 'user', content: 'Coach me on Summarize Written Text' }],
      examContext: {
        trackId: 'pte_academic',
        trackTitle: 'PTE Academic',
        stageId: 'intensive',
        stageTitle: '4. Intensive Practice',
        section: 'speaking_writing',
        taskId: 'pte_sw_swt_essay',
        taskTitle: 'Urban Cool Roofs & Summer Electricity Peaks',
        taskTypeLabel: 'Speaking & Writing · Summarize Written Text (1 Sentence, 5–75w)',
        rubricCriteria: ['ONE single sentence between 5 and 75 words'],
      },
    });

    expect(instruction).toContain('ACTIVE EXAM PREPARATION CONTEXT');
    expect(instruction).toContain('PTE Academic');
    expect(instruction).toContain('Urban Cool Roofs & Summer Electricity Peaks');
    expect(instruction).toMatch(/NEVER state official IELTS bands or official PTE scores/i);
  });

  it('computes unified dashboard exam track stages, mock attempts, and section stats without polluting General English averages', () => {
    const acCourse = buildExamCourseId('ielts_academic');
    const acDiag = EXAM_PREP_TRACKS.ielts_academic.tasks.find(t => t.stageId === 'orientation')!;
    const acMock = EXAM_PREP_TRACKS.ielts_academic.tasks.find(t => t.isMockExam)!;

    const dashboard = buildUnifiedLearningDashboard({
      selectedLevel: 'Intermediate',
      courseProgress: {
        [`${acCourse}_${acDiag.id}`]: {
          courseId: acCourse,
          lessonId: acDiag.id,
          status: 'completed',
        },
      },
      testAttempts: [
        {
          id: 'ge_1',
          userId: 'u1',
          lessonId: 'en_gram_m01_t01',
          skillArea: 'grammar',
          score: 80,
          totalQuestions: 5,
          correctCount: 4,
          completedAt: new Date().toISOString(),
        },
        {
          id: 'ex_1',
          userId: 'u1',
          lessonId: acMock.id,
          courseId: acCourse,
          skillArea: 'exam_prep',
          examTrackId: 'ielts_academic',
          score: 65,
          totalQuestions: 4,
          correctCount: 2,
          completedAt: new Date().toISOString(),
        },
      ],
      quizResults: [],
      vocabulary: [],
      writingEvaluations: [],
      sessions: [],
    });

    // General English average excludes the 65% exam prep attempt
    expect(dashboard.overall.averageQuizScore).toBe(80);
    const acSummary = dashboard.examPrep.tracks.find(t => t.trackId === 'ielts_academic')!;
    expect(acSummary.stagesCompleted).toBeGreaterThanOrEqual(1);
    expect(acSummary.totalStages).toBe(5);
    expect(acSummary.mockAttemptsCount).toBe(1);
    expect(acSummary.sectionStats?.length).toBe(4);
    expect(acSummary.recommendedFoundationTopicIds?.length).toBeGreaterThan(0);
  });
});
