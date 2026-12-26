import { describe, it, expect } from 'vitest';
import {
  detectUserLanguageIntent,
  buildCoachSystemInstruction,
  buildCoachPrompt,
  CoachLanguageContext,
} from '../coachLanguagePolicy';

describe('AI Coach Language Policy & Intent Detection', () => {
  it('Scenario 1: Target language Spanish, user writes in English', () => {
    const intent = detectUserLanguageIntent(
      'Hi! Can you help me practice asking for directions?',
      'Spanish',
      'English'
    );
    expect(intent.userLanguage).toBe('native');
    expect(intent.isQuestionOrExplanationRequest).toBe(true);

    const ctx: CoachLanguageContext = {
      targetLanguage: 'Spanish',
      level: 'Intermediate (B1-B2)',
      topic: 'Travel',
      nativeLanguage: 'English',
      messages: [{ role: 'user', content: 'Hi! Can you help me practice asking for directions?' }],
    };

    const sysInst = buildCoachSystemInstruction(ctx);
    expect(sysInst).toContain('Explanation Language (support, grammar notes, corrections, and explanations): English');
    expect(sysInst).toContain('Learning Language (target practice language): Spanish');

    const prompt = buildCoachPrompt(ctx);
    expect(prompt).toContain("intent='quiz_assessment'");
    expect(prompt).toContain('PRACTISE WITH ME');
  });

  it('Scenario 2: Target language Spanish, user writes in Spanish', () => {
    const intent = detectUserLanguageIntent(
      'Hola, me llamo Juan y estoy buscando el restaurante.',
      'Spanish',
      'English'
    );
    expect(intent.userLanguage).toBe('target');

    const ctx: CoachLanguageContext = {
      targetLanguage: 'Spanish',
      level: 'Intermediate (B1-B2)',
      topic: 'Travel',
      nativeLanguage: 'English',
      messages: [{ role: 'user', content: 'Hola, me llamo Juan y estoy buscando el restaurante.' }],
    };

    const prompt = buildCoachPrompt(ctx);
    expect(prompt).toContain('learner wrote in Spanish. Continue in Spanish');
  });

  it('Scenario 3: User explicitly asks for an English explanation', () => {
    const intent = detectUserLanguageIntent(
      'Explain in English what "desafortunadamente" means please.',
      'Spanish',
      'English'
    );
    expect(intent.isExplicitLanguageRequest).toBe(true);
    expect(intent.requestedLanguage).toBe('English');

    const ctx: CoachLanguageContext = {
      targetLanguage: 'Spanish',
      level: 'Intermediate (B1-B2)',
      topic: 'General',
      nativeLanguage: 'English',
      messages: [{ role: 'user', content: 'Explain in English what "desafortunadamente" means please.' }],
    };

    const prompt = buildCoachPrompt(ctx);
    expect(prompt).toContain('explicitly requested output in English');
  });

  it('Scenario 4: User explicitly asks to switch to Spanish', () => {
    const intent = detectUserLanguageIntent(
      'Let us speak in Spanish now.',
      'Spanish',
      'English'
    );
    expect(intent.isExplicitLanguageRequest).toBe(true);
    expect(intent.requestedLanguage).toBe('Spanish');
  });

  it('Scenario 5: User changes target language during session to Japanese', () => {
    const intent = detectUserLanguageIntent(
      'こんにちは、調子はどうですか？',
      'Japanese',
      'English'
    );
    expect(intent.userLanguage).toBe('target');

    const ctx: CoachLanguageContext = {
      targetLanguage: 'Japanese',
      level: 'Beginner (A1-A2)',
      topic: 'Greetings',
      nativeLanguage: 'English',
      messages: [{ role: 'user', content: 'こんにちは、調子はどうですか？' }],
    };

    const sysInst = buildCoachSystemInstruction(ctx);
    expect(sysInst).toContain('Learning Language (target practice language): Japanese');
  });

  it('Scenario 6: Multi-turn conversation history maintains context', () => {
    const ctx: CoachLanguageContext = {
      targetLanguage: 'Spanish',
      level: 'Advanced (C1-C2)',
      topic: 'Job Interview',
      nativeLanguage: 'English',
      messages: [
        { role: 'user', content: 'Good morning, I am ready for the interview.' },
        { role: 'model', content: '¡Buenos días! Bienvenido a la entrevista.' },
        { role: 'user', content: '¿Cuáles son las responsabilidades principales del puesto?' },
      ],
    };

    const prompt = buildCoachPrompt(ctx);
    expect(prompt).toContain('¿Cuáles son las responsabilidades principales del puesto?');
    expect(prompt).toContain('learner wrote in Spanish');
  });

  it('Scenario 7: Handles different CEFR levels and topics', () => {
    const beginnerCtx: CoachLanguageContext = {
      targetLanguage: 'French',
      level: 'Beginner (A1-A2)',
      topic: 'Cafe',
      nativeLanguage: 'English',
      messages: [{ role: 'user', content: 'Bonjour!' }],
    };
    const beginnerSys = buildCoachSystemInstruction(beginnerCtx);
    expect(beginnerSys).toContain('Learning Language (target practice language): French');
    expect(beginnerSys).toContain('A1-A2');
  });

  it('Scenario 8: Roleplay Scenario Opening generates in-character initiation', () => {
    const scenarioCtx: CoachLanguageContext = {
      targetLanguage: 'Spanish',
      level: 'A1-A2',
      topic: 'Scenario: Ordering at a Café',
      nativeLanguage: 'English',
      messages: [{ role: 'user', content: '[START_SCENARIO]' }],
      scenario: {
        id: 'cafe',
        title: 'Ordering at a Café',
        description: 'Order your favorite drink and a snack in a local café.',
        role: 'Café Barista',
        objective: 'Order a beverage and pastry.',
      },
    };

    const sysInst = buildCoachSystemInstruction(scenarioCtx);
    expect(sysInst).toContain('SCENARIO ROLEPLAY DIRECTIVE');
    expect(sysInst).toContain('Café Barista');
    expect(sysInst).toContain('Ordering at a Café');

    const prompt = buildCoachPrompt(scenarioCtx);
    expect(prompt).toContain('SCENARIO OPENING');
    expect(prompt).toContain('Speak FIRST');
    expect(prompt).toContain('Café Barista');
    expect(prompt).not.toContain('Learner: [START_SCENARIO]');
  });

  it('Scenario 9: In-progress roleplay turn preserves scenario role and character', () => {
    const scenarioCtx: CoachLanguageContext = {
      targetLanguage: 'Spanish',
      level: 'A1-A2',
      topic: 'Scenario: Ordering at a Café',
      nativeLanguage: 'English',
      messages: [
        { role: 'model', content: '¡Hola! Bienvenido a nuestra cafetería. ¿Qué te gustaría tomar hoy?' },
        { role: 'user', content: 'Quisiera un café con leche y una medialuna, por favor.' },
      ],
      scenario: {
        id: 'cafe',
        title: 'Ordering at a Café',
        description: 'Order your favorite drink and a snack in a local café.',
        role: 'Café Barista',
      },
    };

    const prompt = buildCoachPrompt(scenarioCtx);
    expect(prompt).toContain('SCENARIO IN PROGRESS');
    expect(prompt).toContain('Café Barista');
    expect(prompt).toContain('Quisiera un café con leche');
  });
});
