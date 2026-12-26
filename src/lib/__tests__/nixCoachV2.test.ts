import { describe, expect, it } from 'vitest';
import {
  detectCoachIntent,
  detectPreferenceChangeRequest,
  resolveEffectiveTeachingMode,
} from '../personalTeacherEngine';
import {
  COACH_PERSONALITY_OPTIONS,
  DEFAULT_TEACHING_PREFERENCE_OPTIONS,
  normalizeCoachPersonality,
  normalizeDefaultTeachingPreference,
  toRobotVisualPersonality,
} from '../companionMemory';
import {
  buildCoachPrompt,
  buildCoachSystemInstruction,
} from '../coachLanguagePolicy';
import { resolveEffectiveTranslationLanguage } from '../translationService';

describe('NixCoach 2.0 — Intent Detection & Multilingual Understanding', () => {
  it('classifies all 11 core intents from natural language without manual mode selection', () => {
    const cases: Array<{ message: string; expectedIntent: string; expectedMode: string }> = [
      { message: 'Correct my grammar please', expectedIntent: 'grammar_correction', expectedMode: 'grammar' },
      { message: 'Improve my writing for this email', expectedIntent: 'writing_improvement', expectedMode: 'writing' },
      { message: 'Check this SMS before I send it', expectedIntent: 'writing_improvement', expectedMode: 'writing' },
      { message: 'I want to improve my speaking fluency', expectedIntent: 'speaking_practice', expectedMode: 'conversation' },
      { message: "Let's have a casual conversation about travel", expectedIntent: 'conversation_practice', expectedMode: 'conversation' },
      { message: 'Teach me useful vocabulary and collocations for work', expectedIntent: 'vocabulary_learning', expectedMode: 'vocabulary' },
      { message: 'How do you say good morning in Spanish?', expectedIntent: 'translation', expectedMode: 'explain' },
      { message: 'Explain why my answer is incorrect', expectedIntent: 'explanation', expectedMode: 'explain' },
      { message: 'What should I revise today based on my progress?', expectedIntent: 'revision', expectedMode: 'revision' },
      { message: 'Give me a vocabulary test right now', expectedIntent: 'quiz_assessment', expectedMode: 'practice' },
      { message: 'Help me prepare for IELTS speaking', expectedIntent: 'exam_preparation', expectedMode: 'practice' },
      { message: 'Can I say that in a meeting?', expectedIntent: 'general_language_question', expectedMode: 'explain' },
    ];

    for (const c of cases) {
      const result = detectCoachIntent({ message: c.message });
      expect(result.intent, `message="${c.message}"`).toBe(c.expectedIntent);
      expect(result.mappedMode, `message="${c.message}"`).toBe(c.expectedMode);
    }
  });

  it('detects multilingual requests (Urdu, Roman Urdu, Hindi, Arabic, Spanish, Russian)', () => {
    expect(detectCoachIntent({ message: 'میری گرامر درست کریں' }).intent).toBe('grammar_correction');
    expect(detectCoachIntent({ message: 'translate karo yeh sentence' }).intent).toBe('translation');
    expect(detectCoachIntent({ message: 'ये वाक्य सही करें - मेरी व्याकरण' }).intent).toBe('grammar_correction');
    expect(detectCoachIntent({ message: 'صحح هذه الرسالة من فضلك' }).intent).toBe('writing_improvement');
    expect(detectCoachIntent({ message: 'corrige este texto por favor' }).intent).toBe('writing_improvement');
    expect(detectCoachIntent({ message: 'переведи это предложение' }).intent).toBe('translation');
    expect(detectCoachIntent({ message: 'объясни почему здесь прошедшее время' }).intent).toBe('explanation');
  });

  it('maintains pending exercise continuity and still allows explicit task switching', () => {
    const pendingSession = {
      teachingMode: 'practice' as const,
      pendingExercise: {
        id: 'ex_1',
        question: 'She ___ to school yesterday.',
        exerciseType: 'fill_in_blank' as const,
      },
    };

    const followUp = detectCoachIntent({
      message: 'went',
      sessionContext: pendingSession,
    });
    expect(followUp.intent).toBe('quiz_assessment');
    expect(followUp.source).toBe('session_pending_exercise');

    const switchTask = detectCoachIntent({
      message: 'Switch topic and start conversation about coffee',
      sessionContext: pendingSession,
    });
    expect(switchTask.intent).toBe('conversation_practice');
    expect(switchTask.source).toBe('auto_intent');
  });

  it('applies defaultTeachingPreference only on open-ended requests; explicit intent always wins', () => {
    expect(
      detectCoachIntent({
        message: 'Okay let us continue',
        defaultTeachingPreference: 'explanation_first',
      }).intent
    ).toBe('explanation');

    expect(
      detectCoachIntent({
        message: 'Okay let us continue',
        defaultTeachingPreference: 'practice_focused',
      }).intent
    ).toBe('quiz_assessment');

    // Explicit request overrides explanation_first
    expect(
      detectCoachIntent({
        message: 'Give me a quiz right now',
        defaultTeachingPreference: 'explanation_first',
      }).intent
    ).toBe('quiz_assessment');

    // Explicit request overrides practice_focused
    expect(
      detectCoachIntent({
        message: 'Explain this sentence step by step',
        defaultTeachingPreference: 'practice_focused',
      }).intent
    ).toBe('explanation');

    // Smart Auto defaults gracefully
    const smart = detectCoachIntent({
      message: 'Hello there',
      defaultTeachingPreference: 'smart_auto',
    });
    expect(smart.intent).toBe('conversation_practice');
    expect(smart.source).toBe('auto_intent');
  });

  it('resolveEffectiveTeachingMode preserves backward compatibility and returns intent', () => {
    const autoResult = resolveEffectiveTeachingMode({
      requestedMode: 'auto',
      message: 'Check this SMS before I send it',
    });
    expect(autoResult.mode).toBe('writing');
    expect(autoResult.intent).toBe('writing_improvement');

    const explicitLegacy = resolveEffectiveTeachingMode({
      requestedMode: 'vocabulary',
      message: 'Hi',
    });
    expect(explicitLegacy.mode).toBe('vocabulary');
    expect(explicitLegacy.source).toBe('explicit');
    expect(explicitLegacy.intent).toBe('vocabulary_learning');
  });
});

describe('NixCoach 2.0 — Personalities & Backward Compatibility', () => {
  it('exposes exactly 5 AI personalities with Teacher as recommended default', () => {
    expect(COACH_PERSONALITY_OPTIONS.map((p) => p.id)).toEqual([
      'teacher',
      'friendly',
      'motivational',
      'direct',
      'playful',
    ]);
    expect(COACH_PERSONALITY_OPTIONS.find((p) => p.id === 'teacher')?.recommended).toBe(true);
  });

  it('exposes 3 default teaching preferences with Smart Auto as recommended default', () => {
    expect(DEFAULT_TEACHING_PREFERENCE_OPTIONS.map((p) => p.id)).toEqual([
      'smart_auto',
      'explanation_first',
      'practice_focused',
    ]);
    expect(
      DEFAULT_TEACHING_PREFERENCE_OPTIONS.find((p) => p.id === 'smart_auto')?.recommended
    ).toBe(true);
  });

  it('normalizes legacy and unknown personality values safely', () => {
    expect(normalizeCoachPersonality('enthusiastic')).toBe('friendly');
    expect(normalizeCoachPersonality('calm')).toBe('teacher');
    expect(normalizeCoachPersonality('playful')).toBe('playful');
    expect(normalizeCoachPersonality('direct')).toBe('direct');
    expect(normalizeCoachPersonality('motivational')).toBe('motivational');
    expect(normalizeCoachPersonality('friendly')).toBe('friendly');
    expect(normalizeCoachPersonality('teacher')).toBe('teacher');
    expect(normalizeCoachPersonality(undefined)).toBe('teacher');
    expect(normalizeCoachPersonality('unknown_value')).toBe('teacher');
  });

  it('maps personalities to valid robot mascot visual states', () => {
    expect(toRobotVisualPersonality('teacher')).toBe('calm');
    expect(toRobotVisualPersonality('direct')).toBe('calm');
    expect(toRobotVisualPersonality('friendly')).toBe('enthusiastic');
    expect(toRobotVisualPersonality('motivational')).toBe('enthusiastic');
    expect(toRobotVisualPersonality('playful')).toBe('playful');
  });

  it('normalizes defaultTeachingPreference safely', () => {
    expect(normalizeDefaultTeachingPreference('explanation_first')).toBe('explanation_first');
    expect(normalizeDefaultTeachingPreference('practice_focused')).toBe('practice_focused');
    expect(normalizeDefaultTeachingPreference('smart_auto')).toBe('smart_auto');
    expect(normalizeDefaultTeachingPreference('invalid')).toBe('smart_auto');
  });
});

describe('NixCoach 2.0 — Separate Learning & Explanation Languages + Prompt Policy', () => {
  it('propagates separate English learning + Urdu explanations cleanly in system instruction and prompt', () => {
    const context = {
      targetLanguage: 'English',
      level: 'Beginner (A1-A2)',
      topic: 'Daily English',
      nativeLanguage: 'Urdu',
      explanationLanguage: 'Urdu',
      coachPersonality: 'direct' as const,
      defaultTeachingPreference: 'explanation_first' as const,
      detectedIntent: 'grammar_correction' as const,
      messages: [{ role: 'user' as const, content: 'Correct my grammar: He go to office yesterday.' }],
    };

    const sys = buildCoachSystemInstruction(context);
    const prompt = buildCoachPrompt(context);

    expect(sys).toContain('English');
    expect(sys).toContain('Urdu');
    expect(sys.toLowerCase()).toContain('concise'); // direct personality directive
    expect(sys).not.toMatch(/select a learning mode|choose a mode/i);
    expect(prompt).toContain('He go to office yesterday.');
  });

  it('supports Russian learning + English explanations cleanly', () => {
    const sys = buildCoachSystemInstruction({
      targetLanguage: 'Russian',
      level: 'Intermediate (B1-B2)',
      topic: 'Travel',
      nativeLanguage: 'English',
      explanationLanguage: 'English',
      coachPersonality: 'motivational',
      detectedIntent: 'speaking_practice',
      messages: [{ role: 'user', content: 'Help me improve my speaking in Russian.' }],
    });

    expect(sys).toContain('Russian');
    expect(sys).toContain('English');
    expect(sys.toLowerCase()).toContain('goal-oriented'); // motivational personality
  });
});

describe('NixCoach 2.0 — Non-Mutating Preference Change Detection', () => {
  it('suggests updating learning and explanation languages without mutating anything', () => {
    const suggestion = detectPreferenceChangeRequest(
      'I want to learn English, but explain everything in Urdu.',
      'Spanish',
      'English'
    );
    expect(suggestion).not.toBeNull();
    expect(suggestion?.learningLanguage).toBe('English');
    expect(suggestion?.explanationLanguage).toBe('Urdu');
    expect(suggestion?.reason).toContain('English');
    expect(suggestion?.reason).toContain('Urdu');
  });

  it('detects direct Urdu script explanation requests', () => {
    const suggestion = detectPreferenceChangeRequest(
      'براہ کرم اردو میں سمجھائیں',
      'English',
      'English'
    );
    expect(suggestion?.explanationLanguage).toBe('Urdu');
    expect(suggestion?.learningLanguage).toBeUndefined();
  });

  it('returns null when requested languages already match saved preferences', () => {
    const result = detectPreferenceChangeRequest(
      'I want to learn English and explain everything in Urdu',
      'English',
      'Urdu'
    );
    expect(result).toBeNull();
  });
});

describe('NixCoach 2.0 — Unified Translation Language Resolution', () => {
  it('uses explanationLanguage when preferredTranslationLanguage is unset', () => {
    const target = resolveEffectiveTranslationLanguage({
      explanationLanguage: 'Urdu',
      learningLanguages: ['Spanish'],
      targetLanguageCode: 'es',
    });
    expect(target.name).toBe('Urdu');
    expect(target.code).toBe('ur');
  });

  it('prefers explicit preferredTranslationLanguage over explanationLanguage', () => {
    const target = resolveEffectiveTranslationLanguage({
      preferredTranslationLanguage: 'Hindi',
      explanationLanguage: 'Urdu',
      nativeLanguages: ['English'],
    });
    expect(target.name).toBe('Hindi');
    expect(target.code).toBe('hi');
  });

  it('never leaks learning targetLanguageCode into personal translation target', () => {
    const target = resolveEffectiveTranslationLanguage({
      targetLanguageCode: 'ja',
      learningLanguages: ['Japanese'],
    });
    expect(target.name).toBe('English');
    expect(target.code).toBe('en');
  });
});
