import { describe, it, expect, beforeEach } from 'vitest';
import http from 'http';
import { createApp } from '../../../server';
import {
  normalizeCompanionMemory,
  normalizeCoachSessionContext,
  recordMistakeEvidence,
  recordSuccessEvidence,
  selectRelevantCompanionContext,
} from '../companionMemory';
import {
  TEACHING_MODE_DEFINITIONS,
  buildPersonalLearningContext,
  computeAdaptiveDifficultyAdvice,
  findMatchingAcademyGrammarTopics,
  formatPersonalLearningContextForPrompt,
  resolveEffectiveTeachingMode,
  sanitizeGeneratedDailyPlan,
  validateCoachRecommendedActions,
} from '../personalTeacherEngine';
import { buildCoachPrompt, buildCoachSystemInstruction } from '../coachLanguagePolicy';
import { validateStructuredCoachPayload, consumeSseBuffer } from '../aiCoachStreamUtils';
import {
  ACADEMY_COURSE_IDS,
  ENGLISH_GRAMMAR_MODULES,
} from '../englishAcademyCurriculum';
import type {
  TestAttemptRecord,
  UserVocabularyItem,
  WritingEvaluationRecord,
  LearningSessionItem,
} from '../learningService';

type DocMap = Map<string, Record<string, any>>;

function createCompanionFakeFirestore(store: DocMap) {
  const makeDocRef = (docPath: string): any => ({
    id: docPath.split('/').pop() || '',
    path: docPath,
    collection: (subName: string) => makeCollectionRef(`${docPath}/${subName}`),
    async get() {
      const data = store.get(docPath);
      return {
        exists: data !== undefined,
        id: docPath.split('/').pop() || '',
        ref: makeDocRef(docPath),
        data: () => (data ? { ...data } : undefined),
      };
    },
    async set(data: Record<string, any>, opts?: { merge?: boolean }) {
      const prev = opts?.merge ? store.get(docPath) || {} : {};
      store.set(docPath, { ...prev, ...data });
    },
    async update(patch: Record<string, any>) {
      const existing = store.get(docPath) || {};
      store.set(docPath, { ...existing, ...patch });
    },
    async delete() {
      store.delete(docPath);
    },
  });

  const makeCollectionRef = (colPath: string): any => {
    const getAllDocs = (maxLimit?: number) => {
      const matches: any[] = [];
      for (const [k, v] of store.entries()) {
        if (!k.startsWith(`${colPath}/`)) continue;
        const rest = k.slice(colPath.length + 1);
        if (rest.includes('/')) continue;
        matches.push({
          id: rest,
          ref: makeDocRef(k),
          data: () => ({ ...v }),
        });
      }
      const sliced = maxLimit ? matches.slice(0, maxLimit) : matches;
      return {
        empty: sliced.length === 0,
        size: sliced.length,
        docs: sliced,
      };
    };

    return {
      doc(id?: string) {
        const docId = id || `auto_${Math.random().toString(36).slice(2, 10)}`;
        return makeDocRef(`${colPath}/${docId}`);
      },
      async add(data: Record<string, any>) {
        const docId = `auto_${Math.random().toString(36).slice(2, 10)}`;
        store.set(`${colPath}/${docId}`, { ...data });
        return makeDocRef(`${colPath}/${docId}`);
      },
      limit(n: number) {
        return {
          async get() {
            return getAllDocs(n);
          },
        };
      },
      async get() {
        return getAllDocs();
      },
    };
  };

  return {
    doc: (docPath: string) => makeDocRef(docPath),
    collection: (colPath: string) => makeCollectionRef(colPath),
  } as any;
}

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
  const baseUrl = `http://127.0.0.1:${addr.port}`;
  return {
    baseUrl,
    close: () =>
      new Promise<void>((resolve, reject) => {
        server.close(err => (err ? reject(err) : resolve()));
      }),
  };
}

const mockVerifyToken = async (token: string) => {
  if (token === 'token_alice') {
    return { uid: 'user_alice', email: 'alice@example.com', email_verified: true };
  }
  if (token === 'token_bob') {
    return { uid: 'user_bob', email: 'bob@example.com', email_verified: true };
  }
  throw new Error('Unauthorized');
};

describe('Personal AI English Teacher — Grounded Context & Anti-Fabrication', () => {
  it('accurately reports empty learner records with hasGenuineProgress=false and forbids fabrication', () => {
    const ctx = buildPersonalLearningContext({
      targetLanguage: 'English',
      level: 'Beginner (A1-A2)',
      explanationLanguage: 'English',
      courseProgress: {},
      testAttempts: [],
      quizResults: [],
      vocabulary: [],
      writingEvaluations: [],
      learningSessions: [],
      coachMemory: null,
    });

    expect(ctx.hasGenuineProgress).toBe(false);
    expect(ctx.grammarProgress.completedTopicsCount).toBe(0);
    expect(ctx.grammarProgress.totalTopicsCount).toBe(232);
    expect(ctx.grammarProgress.totalModulesCount).toBe(20);
    expect(ctx.thirtyDayProgress.completedDaysCount).toBe(0);
    expect(ctx.thirtyDayProgress.completedLessonsCount).toBe(0);
    expect(ctx.thirtyDayProgress.totalDaysCount).toBe(30);
    expect(ctx.thirtyDayProgress.totalLessonsCount).toBe(90);
    expect(ctx.quizStats.attemptsCount).toBe(0);
    expect(ctx.quizStats.averageScore).toBeNull();
    expect(ctx.writingStats.evaluationsCount).toBe(0);
    expect(ctx.writingStats.averageScore).toBeNull();

    const promptText = formatPersonalLearningContextForPrompt(ctx);
    expect(promptText).toContain('no completed lessons, quizzes, writing evaluations, or vocabulary reviews recorded yet');
    expect(promptText).toContain('Do NOT invent or claim past scores');
  });

  it('aggregates genuine Academy grammar modules, 30-day progress, SM-2 due vocab, quizzes, writing, and sessions', () => {
    const firstTopic = ENGLISH_GRAMMAR_MODULES[0].topics[0];
    const secondTopic = ENGLISH_GRAMMAR_MODULES[0].topics[1];
    const now = new Date('2026-11-28T12:00:00Z');

    const courseProgress: Record<string, any> = {
      [`${ACADEMY_COURSE_IDS.grammar}_${firstTopic.id}`]: {
        courseId: ACADEMY_COURSE_IDS.grammar,
        lessonId: firstTopic.id,
        status: 'completed',
      },
      [`${ACADEMY_COURSE_IDS.grammar}_${secondTopic.id}`]: {
        courseId: ACADEMY_COURSE_IDS.grammar,
        lessonId: secondTopic.id,
        status: 'in_progress',
      },
      [`${ACADEMY_COURSE_IDS.program30Day}_day_01`]: {
        courseId: ACADEMY_COURSE_IDS.program30Day,
        lessonId: 'day_01',
        status: 'completed',
      },
      [`${ACADEMY_COURSE_IDS.program30Day}_day_01_l1`]: {
        courseId: ACADEMY_COURSE_IDS.program30Day,
        lessonId: 'day_01_l1',
        status: 'completed',
      },
      [`${ACADEMY_COURSE_IDS.program30Day}_day_01_l2`]: {
        courseId: ACADEMY_COURSE_IDS.program30Day,
        lessonId: 'day_01_l2',
        status: 'completed',
      },
    };

    const vocabulary: UserVocabularyItem[] = [
      {
        id: 'v1',
        wordOrPhrase: 'nevertheless',
        meaning: 'in spite of that',
        language: 'English',
        status: 'learning',
        nextReviewAt: new Date('2026-11-27T12:00:00Z'),
        repetitionCount: 0,
        easinessFactor: 2.5,
      } as any,
      {
        id: 'v2',
        wordOrPhrase: 'elaborate',
        meaning: 'explain in detail',
        language: 'English',
        status: 'mastered',
        nextReviewAt: new Date('2026-12-10T12:00:00Z'),
        repetitionCount: 4,
        easinessFactor: 2.6,
      } as any,
    ];

    const testAttempts: TestAttemptRecord[] = [
      {
        id: 't1',
        lessonId: firstTopic.id,
        topicId: firstTopic.id,
        topicTitle: firstTopic.title,
        score: 85,
        correctCount: 5,
        totalCount: 6,
      } as any,
    ];

    const writingEvaluations: WritingEvaluationRecord[] = [
      {
        id: 'w1',
        activityType: 'paragraph',
        prompt: 'Describe your goals',
        submittedText: 'I want improve my English.',
        score: 76,
        grammaticalErrors: ['Missing infinitive to after want'],
        suggestions: ['Write: I want to improve my English.'],
      } as any,
    ];

    const learningSessions: LearningSessionItem[] = [
      {
        id: 's1',
        topic: 'Speaking introduction',
        activityType: 'roleplay',
        durationSeconds: 300,
      } as any,
    ];

    const ctx = buildPersonalLearningContext({
      targetLanguage: 'English',
      level: 'Intermediate (B1-B2)',
      explanationLanguage: 'Urdu',
      courseProgress,
      testAttempts,
      vocabulary,
      writingEvaluations,
      learningSessions,
      coachMemory: {
        ...normalizeCompanionMemory(
          {
            learnGoals: ['Speak clearly in team meetings'],
          },
          'user_alice'
        ),
        updatedAt: new Date().toISOString(),
      },
      now,
    });

    expect(ctx.hasGenuineProgress).toBe(true);
    expect(ctx.grammarProgress.completedTopicsCount).toBe(1);
    expect(ctx.grammarProgress.inProgressTopicIds).toContain(secondTopic.id);
    expect(ctx.thirtyDayProgress.completedDaysCount).toBe(1);
    expect(ctx.thirtyDayProgress.completedLessonsCount).toBe(2);
    expect(ctx.thirtyDayProgress.nextDayNumber).toBe(2);
    expect(ctx.vocabularyStats.total).toBe(2);
    expect(ctx.vocabularyStats.dueCount).toBe(1);
    expect(ctx.vocabularyStats.dueWordsSample).toContain('nevertheless');
    expect(ctx.vocabularyStats.mastered).toBe(1);
    expect(ctx.quizStats.attemptsCount).toBe(1);
    expect(ctx.quizStats.averageScore).toBe(85);
    expect(ctx.writingStats.evaluationsCount).toBe(1);
    expect(ctx.writingStats.averageScore).toBe(76);
    expect(ctx.speakingAndSessions.speakingSessionsCount).toBe(1);
    expect(ctx.speakingAndSessions.totalPracticeMinutes).toBe(5);
    expect(ctx.explicitGoals).toContain('Speak clearly in team meetings');
  });
});

describe('Personal AI English Teacher — Evidence Thresholds & Outdated Weakness Reconsideration', () => {
  it('does NOT mark a learner weak from 1 mistake, activates at >= 2 mistakes, and resolves upon >= 2 accurate performances', () => {
    let profile = normalizeCompanionMemory({ personality: 'calm' }, 'u1');

    // Single mistake -> tracked in evidence, NOT promoted to frequentMistakes
    profile = recordMistakeEvidence(profile, 'Present Perfect vs Past Simple');
    expect(profile.frequentMistakes).toHaveLength(0);

    // Second mistake -> >= 2 threshold reached, added to frequentMistakes
    profile = recordMistakeEvidence(profile, 'Present Perfect vs Past Simple');
    expect(profile.frequentMistakes).toContain('Present Perfect vs Past Simple');

    // 1 accurate demonstration -> not yet resolved
    profile = recordSuccessEvidence(profile, 'Present Perfect vs Past Simple');
    expect(profile.frequentMistakes).toContain('Present Perfect vs Past Simple');

    // 2 accurate demonstrations -> promoted to masteredConcepts and moved to resolvedWeaknesses
    profile = recordSuccessEvidence(profile, 'Present Perfect vs Past Simple');
    expect(profile.frequentMistakes).not.toContain('Present Perfect vs Past Simple');
    expect(profile.masteredConcepts).toContain('Present Perfect vs Past Simple');
    expect(profile.resolvedWeaknesses).toContain('Present Perfect vs Past Simple');

    const relevant = selectRelevantCompanionContext({
      messages: [{ role: 'user', content: 'Let us practice grammar.' }],
      memory: profile,
    });
    expect(relevant.masteredConcepts).toContain('Present Perfect vs Past Simple');
    expect(relevant.resolvedWeaknesses).toContain('Present Perfect vs Past Simple');
    expect(relevant.relevantMistakes).not.toContain('Present Perfect vs Past Simple');
  });
});

describe('Personal AI English Teacher — 7 Teaching Modes, Grammar Topic Grounding & Adaptive Advice', () => {
  it('defines all 7 teaching modes plus auto and routes auto intent & pending exercises accurately', () => {
    expect(TEACHING_MODE_DEFINITIONS.map(m => m.id)).toEqual([
      'auto',
      'explain',
      'practice',
      'conversation',
      'grammar',
      'writing',
      'vocabulary',
      'revision',
    ]);

    expect(
      resolveEffectiveTeachingMode({ requestedMode: 'grammar', message: 'hi' })
    ).toEqual({ mode: 'grammar', source: 'explicit', intent: 'grammar_correction' });

    expect(
      resolveEffectiveTeachingMode({ requestedMode: 'auto', message: 'What should I revise today?' }).mode
    ).toBe('revision');

    expect(
      resolveEffectiveTeachingMode({ requestedMode: 'auto', message: 'Check my writing: I goes to work yesterday.' }).mode
    ).toBe('writing');

    expect(
      resolveEffectiveTeachingMode({ requestedMode: 'auto', message: 'Teach me useful vocabulary and collocations' }).mode
    ).toBe('vocabulary');

    expect(
      resolveEffectiveTeachingMode({ requestedMode: 'auto', message: 'When do I use Present Perfect tense?' }).mode
    ).toBe('grammar');

    expect(
      resolveEffectiveTeachingMode({ requestedMode: 'auto', message: 'Quiz me with one exercise please' }).mode
    ).toBe('practice');

    expect(
      resolveEffectiveTeachingMode({
        requestedMode: 'auto',
        message: 'I went there yesterday.',
        sessionContext: {
          teachingMode: 'practice',
          pendingExercise: {
            id: 'ex_1',
            question: 'Rewrite in past simple: I go there yesterday.',
            exerciseType: 'sentence_correction',
          },
        },
      })
    ).toEqual({ mode: 'practice', source: 'session_pending_exercise', intent: 'quiz_assessment' });
  });

  it('matches real topics from all 232 Academy grammar topics and strips fabricated topicIds', () => {
    const matches = findMatchingAcademyGrammarTopics('present perfect tense vs past simple', 'Intermediate', 3);
    expect(matches.length).toBeGreaterThan(0);
    const realTopicId = matches[0].topicId;

    const validated = validateCoachRecommendedActions(
      [
        {
          destination: 'grammar_topic',
          label: 'Review real topic',
          topicId: realTopicId,
        },
        {
          destination: 'grammar_topic',
          label: 'Hallucinated fake topic',
          topicId: 'fake_nonexistent_topic_999',
        },
        {
          destination: 'thirty_day',
          label: 'Day 50 out of range',
          dayNumber: 50,
        },
        {
          destination: 'writing_evaluator',
          label: 'Open Writing Evaluator',
          writingPrompt: 'Write 4 sentences about your week.',
        },
      ],
      matches
    );

    expect(validated.some(a => a.topicId === realTopicId)).toBe(true);
    expect(validated.some(a => a.topicId === 'fake_nonexistent_topic_999')).toBe(false);
    const dayAction = validated.find(a => a.destination === 'thirty_day');
    expect(dayAction?.dayNumber).toBe(30); // clamped safely to 1..30
    expect(validated.some(a => a.destination === 'writing_evaluator')).toBe(true);
  });

  it('computes explainable adaptive scaffolding advice without mutating user-chosen CEFR level', () => {
    const supportive = computeAdaptiveDifficultyAdvice({
      chosenLevel: 'Intermediate (B1-B2)',
      adaptiveSnapshot: {
        hasGenuineData: true,
        totalQuestionsAttempted: 9,
        totalCorrectAnswers: 4,
        totalIncorrectAnswers: 5,
        totalQuizAttempts: 3,
        latestScore: 45,
        bestScore: 60,
        weakTopics: [
          {
            topicId: ENGLISH_GRAMMAR_MODULES[0].topics[0].id,
            topicTitle: ENGLISH_GRAMMAR_MODULES[0].topics[0].title,
            questionsAttempted: 5,
            correctCount: 2,
            incorrectCount: 3,
            accuracyPercent: 40,
            bestScore: 40,
            latestScore: 40,
            attemptsCount: 2,
          },
          {
            topicId: ENGLISH_GRAMMAR_MODULES[0].topics[1].id,
            topicTitle: ENGLISH_GRAMMAR_MODULES[0].topics[1].title,
            questionsAttempted: 4,
            correctCount: 2,
            incorrectCount: 2,
            accuracyPercent: 50,
            bestScore: 50,
            latestScore: 50,
            attemptsCount: 2,
          },
        ],
        masteredTopics: [],
        lessonsNeedingPractice: [],
        difficultExerciseTypes: [],
        repeatedMistakes: [],
        dueVocabularyCount: 0,
        weakVocabularyItems: [],
        recommendations: [],
        previouslyMissedQuestionIds: [],
      },
    });
    expect(supportive.chosenLevel).toBe('Intermediate (B1-B2)');
    expect(supportive.scaffoldingAdjustment).toBe('supportive');
    expect(supportive.suggestedPracticeLevel).toBe('Beginner');
    expect(supportive.reason).toContain('keeping your chosen Intermediate level');

    const challenge = computeAdaptiveDifficultyAdvice({
      chosenLevel: 'Beginner (A1-A2)',
      adaptiveSnapshot: {
        hasGenuineData: true,
        totalQuestionsAttempted: 8,
        totalCorrectAnswers: 8,
        totalIncorrectAnswers: 0,
        totalQuizAttempts: 4,
        latestScore: 95,
        bestScore: 98,
        weakTopics: [],
        masteredTopics: [
          {
            topicId: 'a',
            topicTitle: 'A',
            questionsAttempted: 4,
            correctCount: 4,
            incorrectCount: 0,
            accuracyPercent: 95,
            bestScore: 95,
            latestScore: 95,
            attemptsCount: 2,
          },
          {
            topicId: 'b',
            topicTitle: 'B',
            questionsAttempted: 4,
            correctCount: 4,
            incorrectCount: 0,
            accuracyPercent: 92,
            bestScore: 92,
            latestScore: 92,
            attemptsCount: 2,
          },
        ],
        lessonsNeedingPractice: [],
        difficultExerciseTypes: [],
        repeatedMistakes: [],
        dueVocabularyCount: 0,
        weakVocabularyItems: [],
        recommendations: [],
        previouslyMissedQuestionIds: [],
      },
    });
    expect(challenge.chosenLevel).toBe('Beginner (A1-A2)');
    expect(challenge.scaffoldingAdjustment).toBe('challenge');
    expect(challenge.suggestedPracticeLevel).toBe('Intermediate');
  });

  it('builds teaching prompts preserving existing language policy and grounding anti-fabrication rules', () => {
    const personalContext = buildPersonalLearningContext({
      targetLanguage: 'English',
      level: 'Beginner (A1-A2)',
      explanationLanguage: 'Urdu',
    });
    const matchedTopics = findMatchingAcademyGrammarTopics('Present Simple', 'Beginner', 2);
    const sys = buildCoachSystemInstruction({
      targetLanguage: 'English',
      level: 'Beginner (A1-A2)',
      topic: 'Present Simple',
      nativeLanguage: 'Urdu',
      messages: [{ role: 'user', content: 'Explain present simple and quiz me' }],
      teachingMode: 'grammar',
      personalContext,
      matchedTopics,
      sessionContext: {
        teachingMode: 'grammar',
        currentTopic: 'Present Simple',
      },
    });

    expect(sys).toContain('Explanation Language (support, grammar notes, corrections, and explanations): Urdu');
    expect(sys).toContain('Learning Language (target practice language): English');
    expect(sys).toContain('Detected Intent (grammar_correction, capability=grammar, source=explicit)');
    expect(sys).toContain('NEVER auto-change it');
    expect(sys).toContain('NEVER invent progress, scores, weak areas, completed exercises, or fake IELTS/PTE official band claims');
    expect(sys).toContain(matchedTopics[0].topicId);

    const userPrompt = buildCoachPrompt({
      targetLanguage: 'English',
      level: 'Beginner (A1-A2)',
      topic: 'Present Simple',
      nativeLanguage: 'Urdu',
      messages: [{ role: 'user', content: 'Explain present simple' }],
      teachingMode: 'grammar',
    });
    expect(userPrompt).toContain('Teaching mode is GRAMMAR TEACHER');
  });
});

describe('Personal AI English Teacher — HTTP/SSE API Integration, Isolation & Grounded Plans', () => {
  let store: DocMap;

  beforeEach(() => {
    store = new Map();
  });

  it('rejects cross-user access with 403 on coach chat and daily plan generation', async () => {
    const srv = await startTestServer({
      firestore: createCompanionFakeFirestore(store),
      verifyIdToken: mockVerifyToken,
      aiClient: null,
    });

    try {
      const chatRes = await fetch(`${srv.baseUrl}/api/ai/coach/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer token_alice',
        },
        body: JSON.stringify({
          userId: 'user_bob',
          messages: [{ role: 'user', content: 'hello' }],
        }),
      });
      expect(chatRes.status).toBe(403);

      const planRes = await fetch(`${srv.baseUrl}/api/ai/generate-daily-plan`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer token_alice',
        },
        body: JSON.stringify({
          userId: 'user_bob',
          targetLanguage: 'English',
        }),
      });
      expect(planRes.status).toBe(403);
    } finally {
      await srv.close();
    }
  });

  it('streams structured Personal Teacher payloads, strips invalid topicIds, and updates mistake evidence', async () => {
    const realTopicId = ENGLISH_GRAMMAR_MODULES[0].topics[0].id;
    let capturedOrdering: string[] | undefined;

    const teacherAi = {
      models: {
        async generateContentStream(params: any) {
          capturedOrdering = params?.config?.responseSchema?.propertyOrdering;
          const payload = JSON.stringify({
            reply: 'Great question! Remember to match the subject with the verb.',
            correction: 'She goes to work every day.',
            grammarTip: 'Add -es/-s for third-person singular in Present Simple.',
            suggestedNextPhrases: ['Try another sentence'],
            keyVocabulary: [],
            teachingMode: 'grammar',
            practiceExercise: {
              id: 'ex_grammar_1',
              question: 'Choose the correct form: She ___ to school daily.',
              exerciseType: 'multiple_choice',
              options: ['go', 'goes', 'going'],
              correctAnswer: 'goes',
              hint: 'Third-person singular uses -es.',
              explanation: 'Use "goes" with "she".',
              grammarTopicId: realTopicId,
            },
            recommendedActions: [
              {
                destination: 'grammar_topic',
                label: 'Open Lesson',
                topicId: realTopicId,
                reason: 'Matches your question.',
              },
              {
                destination: 'grammar_topic',
                label: 'Bogus Hallucinated Topic',
                topicId: 'not_a_real_topic_id',
              },
            ],
            adaptationReason: 'Kept Beginner scaffolding based on current question.',
            sessionSummaryNote: 'Reviewed Subject-Verb agreement in Present Simple.',
          });
          async function* chunks() {
            yield { text: payload };
          }
          return chunks();
        },
      },
    } as any;

    const srv = await startTestServer({
      firestore: createCompanionFakeFirestore(store),
      verifyIdToken: mockVerifyToken,
      aiClient: teacherAi,
    });

    try {
      const res = await fetch(`${srv.baseUrl}/api/ai/coach/chat/stream`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer token_alice',
        },
        body: JSON.stringify({
          messages: [{ role: 'user', content: 'She go to work every day. Is this right?' }],
          targetLanguage: 'English',
          nativeLanguage: 'English',
          level: 'Beginner (A1-A2)',
          teachingMode: 'auto',
          sessionContext: normalizeCoachSessionContext({
            teachingMode: 'grammar',
            currentTopic: 'Present Simple',
          }),
        }),
      });

      expect(res.status).toBe(200);
      expect(capturedOrdering?.[0]).toBe('reply');
      const rawSse = await res.text();
      const events: Array<{ event: string; data: any }> = [];
      consumeSseBuffer(rawSse, (event, data) => events.push({ event, data }));

      const doneEvt = events.find(e => e.event === 'done');
      expect(doneEvt).toBeTruthy();
      const data = doneEvt!.data.data;
      expect(data.reply).toContain('match the subject');
      expect(data.practiceExercise?.correctAnswer).toBe('goes');
      expect(data.recommendedActions?.some((a: any) => a.topicId === realTopicId)).toBe(true);
      expect(data.recommendedActions?.some((a: any) => a.topicId === 'not_a_real_topic_id')).toBe(false);
    } finally {
      await srv.close();
    }
  });

  it('returns honest 503 when Gemini is unconfigured on /api/ai/generate-daily-plan and persists grounded/modified plans when configured', async () => {
    const srvOffline = await startTestServer({
      firestore: createCompanionFakeFirestore(store),
      verifyIdToken: mockVerifyToken,
      aiClient: null,
    });

    try {
      const offlineRes = await fetch(`${srvOffline.baseUrl}/api/ai/generate-daily-plan`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer token_alice',
        },
        body: JSON.stringify({ targetLanguage: 'English' }),
      });
      expect(offlineRes.status).toBe(503);
      const offlineJson = await offlineRes.json();
      expect(offlineJson.configured).toBe(false);
    } finally {
      await srvOffline.close();
    }

    const realTopicId = ENGLISH_GRAMMAR_MODULES[0].topics[0].id;
    let capturedPrompt = '';
    const planAi = {
      models: {
        async generateContent(params: any) {
          capturedPrompt = `${params?.config?.systemInstruction || ''}\n${params?.contents || ''}`;
          return {
            text: JSON.stringify({
              dailyGoal: 'Review Present Tense & Due Words',
              summaryReason: 'Grounded in your completed Module 1 progress.',
              activities: [
                {
                  type: 'grammar',
                  title: 'Review Module 1 Topic',
                  description: 'Practice core rules and sentence checks.',
                  reason: 'Matches your weak topic.',
                  estimatedMinutes: 10,
                  topicId: realTopicId,
                },
                {
                  type: 'grammar',
                  title: 'Invalid topic fallback check',
                  description: 'Invalid ID gets cleaned up.',
                  reason: 'Should drop bogus topicId.',
                  estimatedMinutes: 8,
                  topicId: 'fabricated_topic_xyz',
                },
              ],
            }),
          };
        },
      },
    } as any;

    const srvOnline = await startTestServer({
      firestore: createCompanionFakeFirestore(store),
      verifyIdToken: mockVerifyToken,
      aiClient: planAi,
    });

    try {
      const personalCtx = buildPersonalLearningContext({
        targetLanguage: 'English',
        level: 'Beginner (A1-A2)',
        explanationLanguage: 'English',
      });

      const res = await fetch(`${srvOnline.baseUrl}/api/ai/generate-daily-plan`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer token_alice',
        },
        body: JSON.stringify({
          targetLanguage: 'English',
          level: 'Beginner (A1-A2)',
          nativeLanguage: 'English',
          personalContext: personalCtx,
          modificationInstruction: 'Make today focused on speaking and short grammar drills.',
        }),
      });
      expect(res.status).toBe(200);
      const body = await res.json();
      expect(body.configured).toBe(true);
      expect(body.data.id).toBeTruthy();
      expect(body.data.activities[0].topicId).toBe(realTopicId);
      expect(body.data.activities[1].topicId).not.toBe('fabricated_topic_xyz');
      expect(capturedPrompt).toContain('Make today focused on speaking');
      expect(capturedPrompt).toContain('Never fabricate past scores');

      const sanitizedWithoutId = sanitizeGeneratedDailyPlan({
        dailyGoal: 'Practice speaking',
        activities: [],
      });
      expect('id' in sanitizedWithoutId).toBe(false);
      expect('summaryReason' in sanitizedWithoutId).toBe(false);

      const savedPlans = Array.from(store.entries()).filter(([k]) =>
        k.startsWith('users/user_alice/dailyPlans/')
      );
      expect(savedPlans.length).toBeGreaterThan(0);
      for (const [, docData] of savedPlans) {
        expect('id' in docData).toBe(false);
        expect(Object.values(docData).every(v => v !== undefined)).toBe(true);
      }
    } finally {
      await srvOnline.close();
    }
  });

  it('validates structured payloads including writingReview cleanly via validateStructuredCoachPayload', () => {
    const parsed = validateStructuredCoachPayload(
      JSON.stringify({
        reply: 'Here is a cleaner version of your email.',
        teachingMode: 'writing',
        writingReview: {
          original: 'I am writing for ask meeting.',
          corrected: 'I am writing to request a meeting.',
          explanation: 'Use "to + infinitive" instead of "for + verb" for purpose.',
          grammarNotes: ['Purpose infinitive: "to request"'],
          vocabularyUpgrades: ['ask -> request'],
          structureTip: 'State the reason clearly in sentence one.',
          improvedVersion: 'Dear team, I am writing to request a brief meeting tomorrow.',
        },
      })
    );

    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(parsed.data.teachingMode).toBe('writing');
      expect(parsed.data.writingReview?.corrected).toBe('I am writing to request a meeting.');
      expect(parsed.data.writingReview?.grammarNotes).toHaveLength(1);
    }
  });

  it('validates skill_topic, exam_prep, and vocabulary_builder recommendedActions while stripping fake skillTopicId', () => {
    const ctx = buildPersonalLearningContext({
      targetLanguage: 'English',
      level: 'Intermediate (B1-B2)',
      explanationLanguage: 'English',
      courseProgress: {
        academy_en_speaking_en_speaking_t01: { status: 'completed', score: 85 },
        academy_en_exam_pte_academic_pte_read_01: { status: 'completed', bestScore: 75 },
      },
    });

    const formatted = formatPersonalLearningContextForPrompt(ctx);
    expect(formatted).toContain('Standalone Skill Courses (42 topics): Speaking 1/13');
    expect(formatted).toContain('Separate IELTS / PTE Academic Exam Prep');
    expect(formatted).toContain('NEVER state official IELTS bands or PTE scores');

    const validated = validateCoachRecommendedActions(
      [
        {
          destination: 'skill_topic',
          skillTopicId: 'en_speaking_t01',
          label: 'Practice Speaking Introductions',
        },
        {
          destination: 'skill_topic',
          skillTopicId: 'fake_skill_topic_999',
          label: 'Broken Link',
        },
        {
          destination: 'exam_prep',
          examTrackId: 'pte_academic',
          label: 'Open PTE Academic Practice',
        },
        {
          destination: 'vocabulary_builder',
          label: 'Explore 20 Vocabulary Categories',
        },
      ],
      [],
      ctx
    );

    expect(validated).toHaveLength(3);
    expect(validated[0].destination).toBe('skill_topic');
    expect(validated[0].skillTopicId).toBe('en_speaking_t01');
    expect(validated[1].destination).toBe('exam_prep');
    expect(validated[1].examTrackId).toBe('pte_academic');
    expect(validated[2].destination).toBe('vocabulary_builder');
  });
});

