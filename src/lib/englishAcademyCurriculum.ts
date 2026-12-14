import {
  AcademyCourseLevelId,
  AcademyCourseLevelMeta,
  AcademyDestinationMeta,
  AcademyLessonContentSchema,
  AcademySkillArea,
  AcademySkillModule,
  AcademySkillTopic,
  AcademyVocabularyCategory,
  AcademyVocabularyEntrySchema,
  FutureExamTrackHook,
  GrammarModuleDefinition,
  GrammarTopicDefinition,
  PartsOfSpeechFieldSupport,
  TargetLanguageArchitectureHook,
  TenseStructureFieldSupport,
  ThirtyDayDayPlan,
  ThirtyDayPhaseId,
  ThirtyDayPhaseMeta,
} from '../types/englishAcademy';
import { AUTHORED_GRAMMAR_LESSONS_BY_ID } from './grammarLessons';

export const ACADEMY_CEFR_DISCLAIMER =
  'CEFR levels (A1–A2, B1–B2, C1–C2) are structured learning references for your study path and do not represent official language certification.';

export const ACADEMY_COURSE_IDS = {
  grammar: 'academy_en_grammar',
  vocabulary: 'academy_en_vocabulary',
  speaking: 'academy_en_speaking',
  writing: 'academy_en_writing',
  listening: 'academy_en_listening',
  reading: 'academy_en_reading',
  program30Day: 'academy_en_30day',
  examPrep: 'academy_en_exam_prep',
} as const;

export const ACADEMY_COURSE_LEVELS: AcademyCourseLevelMeta[] = [
  {
    id: 'Beginner',
    title: 'Beginner',
    cefrReference: 'A1-A2',
    cefrDisplay: 'A1–A2',
    legacyLearnLevel: 'Beginner (A1-A2)',
    shortDescription:
      'Build core sentence patterns, essential grammar foundations, everyday vocabulary, and clear pronunciation.',
    cefrDisclaimer: ACADEMY_CEFR_DISCLAIMER,
  },
  {
    id: 'Intermediate',
    title: 'Intermediate',
    cefrReference: 'B1-B2',
    cefrDisplay: 'B1–B2',
    legacyLearnLevel: 'Intermediate (B1-B2)',
    shortDescription:
      'Strengthen tense control, clauses, modals, passive voice, structured paragraphs, and confident conversation.',
    cefrDisclaimer: ACADEMY_CEFR_DISCLAIMER,
  },
  {
    id: 'Advanced',
    title: 'Advanced',
    cefrReference: 'C1-C2',
    cefrDisplay: 'C1–C2',
    legacyLearnLevel: 'Advanced (C1-C2)',
    shortDescription:
      'Refine conditionals, inversion, hedging, cohesive writing, register control, and professional fluency.',
    cefrDisclaimer: ACADEMY_CEFR_DISCLAIMER,
  },
];

export function mapLearnLevelToAcademyLevel(level?: string | null): AcademyCourseLevelId {
  const lower = (level || '').toLowerCase();
  if (lower.includes('advanced') || lower.includes('c1') || lower.includes('c2')) {
    return 'Advanced';
  }
  if (lower.includes('intermediate') || lower.includes('b1') || lower.includes('b2')) {
    return 'Intermediate';
  }
  return 'Beginner';
}

export function getAcademyLevelMeta(level: AcademyCourseLevelId): AcademyCourseLevelMeta {
  return ACADEMY_COURSE_LEVELS.find(l => l.id === level) || ACADEMY_COURSE_LEVELS[0];
}

export const ACADEMY_DESTINATIONS: AcademyDestinationMeta[] = [
  {
    id: 'grammar',
    title: 'English Grammar',
    subtitle: '20 structured modules from grammar foundations to advanced usage',
    badgeLabel: 'Modules 01–20',
    totalItemsLabel: '232 topics',
    courseId: ACADEMY_COURSE_IDS.grammar,
    skillArea: 'grammar',
  },
  {
    id: 'vocabulary',
    title: 'Vocabulary Builder',
    subtitle: '20 structured categories integrated with your personal notebook',
    badgeLabel: 'Word Bank',
    totalItemsLabel: '20 categories',
    courseId: ACADEMY_COURSE_IDS.vocabulary,
    skillArea: 'vocabulary',
  },
  {
    id: 'speaking',
    title: 'Speaking Skills',
    subtitle: 'Real-world conversations, workplace discussions & pronunciation',
    badgeLabel: 'Fluency',
    totalItemsLabel: '13 topics',
    courseId: ACADEMY_COURSE_IDS.speaking,
    skillArea: 'speaking',
  },
  {
    id: 'writing',
    title: 'Writing Skills',
    subtitle: 'Sentence craft, emails, essays & live AI Writing Evaluator',
    badgeLabel: 'Composition',
    totalItemsLabel: '12 topics',
    courseId: ACADEMY_COURSE_IDS.writing,
    skillArea: 'writing',
  },
  {
    id: 'listening',
    title: 'Listening Skills',
    subtitle: 'Everyday conversations, details, main ideas & connected speech',
    badgeLabel: 'Comprehension',
    totalItemsLabel: '8 topics',
    courseId: ACADEMY_COURSE_IDS.listening,
    skillArea: 'listening',
  },
  {
    id: 'reading',
    title: 'Reading Skills',
    subtitle: 'Skimming, scanning, context clues & informational reading',
    badgeLabel: 'Literacy',
    totalItemsLabel: '9 topics',
    courseId: ACADEMY_COURSE_IDS.reading,
    skillArea: 'reading',
  },
  {
    id: 'program_30_day',
    title: '30-Day English Programme',
    subtitle: 'Day-by-day guided roadmap — all 30 days open to explore anytime',
    badgeLabel: 'Open Roadmap',
    totalItemsLabel: '30 days',
    courseId: ACADEMY_COURSE_IDS.program30Day,
    skillArea: 'program_30_day',
  },
  {
    id: 'progress',
    title: 'My Learning Progress',
    subtitle: 'Unified completion tracking, study history & improvement focus',
    badgeLabel: 'Analytics',
    totalItemsLabel: 'Unified view',
    courseId: 'academy_overview',
    skillArea: 'overview',
  },
];

const PARTS_OF_SPEECH_FULL_SUPPORT: PartsOfSpeechFieldSupport = {
  definition: true,
  simpleExplanation: true,
  preferredLanguageExplanation: true,
  typesAndClassifications: true,
  examples: true,
  completeSentenceExamples: true,
  commonMistakes: true,
  practicalUsage: true,
  revisionExercises: true,
  quizIntegration: true,
};

const TENSE_STRUCTURE_FULL_SUPPORT: TenseStructureFieldSupport = {
  definition: true,
  usageSituations: true,
  sentenceFormula: true,
  affirmativeStructure: true,
  negativeStructure: true,
  interrogativeStructure: true,
  whQuestionStructure: true,
  clearExamples: true,
  preferredLanguageTranslation: true,
  timeExpressions: true,
  commonLearnerMistakes: true,
  tenseComparison: true,
  exercises: true,
};

const LEVEL_TO_CEFR: Record<AcademyCourseLevelId, 'A1-A2' | 'B1-B2' | 'C1-C2'> = {
  Beginner: 'A1-A2',
  Intermediate: 'B1-B2',
  Advanced: 'C1-C2',
};

function makeGrammarTopic(
  moduleId: string,
  moduleNumStr: string,
  order: number,
  title: string,
  level: AcademyCourseLevelId,
  objectiveSummary: string,
  options?: {
    estimatedMinutes?: number;
    isPartOfSpeech?: boolean;
    isTense?: boolean;
    workedSchema?: AcademyLessonContentSchema;
    relatedTopicIds?: string[];
  }
): GrammarTopicDefinition {
  const orderStr = String(order).padStart(2, '0');
  const id = `en_gram_m${moduleNumStr}_t${orderStr}`;
  const authoredSchema = AUTHORED_GRAMMAR_LESSONS_BY_ID[id];
  const resolvedSchema = authoredSchema ?? options?.workedSchema;
  const contentStatus = authoredSchema
    ? 'complete'
    : options?.workedSchema
    ? 'worked_blueprint'
    : 'schema_ready';

  return {
    id,
    moduleId,
    order,
    title,
    level,
    cefrReference: LEVEL_TO_CEFR[level],
    estimatedMinutes:
      authoredSchema?.estimatedStudyTimeMinutes ??
      options?.estimatedMinutes ??
      (level === 'Beginner' ? 12 : level === 'Intermediate' ? 15 : 18),
    objectiveSummary,
    contentStatus,
    relatedTopicIds: options?.relatedTopicIds,
    ...(options?.isPartOfSpeech ? { partsOfSpeechSupport: PARTS_OF_SPEECH_FULL_SUPPORT } : {}),
    ...(options?.isTense ? { tenseSupport: TENSE_STRUCTURE_FULL_SUPPORT } : {}),
    ...(resolvedSchema ? { workedSchema: resolvedSchema } : {}),
  };
}

/**
 * Worked Schema Demonstration #2: Module 12, Tense 01 — Present Simple
 * Demonstrates all 18 Lesson Content Schema sections + all 13 Tense fields.
 */
const WORKED_PRESENT_SIMPLE_SCHEMA: AcademyLessonContentSchema = {
  id: 'en_gram_m12_t01',
  title: 'Present Simple',
  learningObjectives: [
    'Use Present Simple for daily habits, facts, routines, and schedules.',
    'Form affirmative, negative, yes/no, and WH-question sentences accurately.',
    'Apply third-person singular -s/-es rules correctly.',
    'Compare Present Simple with Present Continuous.',
  ],
  difficultyLevel: 'Beginner',
  cefrReference: 'A1-A2',
  estimatedStudyTimeMinutes: 15,
  introduction:
    'Present Simple is the core tense for talking about daily life, permanent facts, regular habits, and timetables.',
  definition:
    'The Present Simple tense expresses repeated actions, general truths, permanent states, and scheduled future events.',
  detailedEnglishExplanation:
    'With I, you, we, and they, use the base form of the verb ("I work", "They study"). With he, she, and it, add -s or -es ("She works", "He watches"). Use do/does + base verb for negative sentences and questions—never keep the -s on the main verb after does.',
  preferredLanguageExplanationSupport: {
    translationMode: 'dynamic_inline_toggle',
    preservesOriginalEnglish: true,
    suggestedClarificationNotes:
      'Toggle translation below to see Present Simple formulas and examples explained in your selected explanation language.',
  },
  tenseFormula: {
    affirmative: 'Subject + V1 (add -s/-es for he/she/it) + Object',
    negative: 'Subject + do not (don’t) / does not (doesn’t) + V1 + Object',
    interrogative: 'Do / Does + Subject + V1 + Object?',
    whQuestion: 'WH-word + do / does + Subject + V1 + Object?',
    timeExpressions: ['every day', 'always', 'usually', 'often', 'sometimes', 'rarely', 'never', 'on Mondays'],
    comparisonNote:
      'Present Simple describes habits and facts ("She speaks English at work"), whereas Present Continuous describes actions happening right now ("She is speaking on the phone now").',
  },
  examples: [
    'I study English every morning.',
    'She works in a hospital.',
    'They do not live near the station.',
    'Does he practice speaking every day?',
    'Where do you usually study?',
  ],
  exampleSentences: [
    {
      english: 'Water boils at 100 degrees Celsius.',
      usageContext: 'General scientific fact',
      highlightFocus: 'boils',
    },
    {
      english: 'My brother does not drink coffee in the evening.',
      usageContext: 'Negative routine (3rd person singular)',
      highlightFocus: 'does not drink',
    },
    {
      english: 'What time does the train leave tomorrow?',
      usageContext: 'WH-question about a fixed timetable',
      highlightFocus: 'does ... leave',
    },
  ],
  realLifeUsage: [
    'Talking about your job or studies during introductions.',
    'Describing daily routines and hobbies.',
    'Checking flight, bus, or class schedules.',
  ],
  comparisonWithRelatedConcepts: [
    {
      relatedConcept: 'Present Continuous (Module 12 · Tense 02)',
      differenceSummary:
        'Present Simple = routine / permanent truth. Present Continuous = temporary or happening right now.',
      contrastExampleA: 'He reads books every night. (habit)',
      contrastExampleB: 'He is reading a book right now. (in progress)',
    },
  ],
  commonMistakes: [
    {
      incorrect: 'She does not likes spicy food.',
      correct: 'She does not like spicy food.',
      why: 'When using "does/doesn’t", the main verb returns to its base form without -s.',
    },
    {
      incorrect: 'He go to office at 9 AM.',
      correct: 'He goes to the office at 9 AM.',
      why: 'Third-person singular subjects (he/she/it) require -s/-es in affirmative Present Simple.',
    },
  ],
  guidedPractice: [
    {
      id: 'ps_gp_1',
      instruction: 'Rewrite in the negative form.',
      prompt: 'Zara teaches mathematics at a college.',
      modelAnswer: 'Zara does not teach mathematics at a college.',
    },
  ],
  interactiveExercises: [
    {
      id: 'ps_ex_1',
      type: 'multiple_choice',
      prompt: 'Choose the correct question:',
      options: [
        'Does she lives in London?',
        'Do she live in London?',
        'Does she live in London?',
        'Is she live in London?',
      ],
      correctAnswer: 'Does she live in London?',
      hint: 'Use Does + subject + base verb.',
    },
  ],
  quiz: [
    {
      id: 'ps_q_1',
      question: 'Which sentence expresses a regular habit?',
      options: [
        'They are walking to school right now.',
        'They walk to school every weekday.',
        'They walked to school yesterday.',
        'They have walked to school already.',
      ],
      correctIndex: 1,
      explanation: 'Regular habits paired with time expressions like "every weekday" take Present Simple.',
    },
  ],
  summary:
    'Present Simple uses V1 (or V1 + -s/-es for he/she/it) for routines and facts, and do/does + V1 for negatives and questions.',
  completionStatusSupported: ['not_started', 'in_progress', 'completed'],
};

/**
 * Complete Part 4 Grammar Curriculum (Modules 01–20, 232 Topics)
 */
export const ENGLISH_GRAMMAR_MODULES: GrammarModuleDefinition[] = [
  {
    id: 'en_gram_m01',
    moduleNumber: 1,
    title: 'Module 01: Introduction to English Grammar',
    shortTitle: 'Introduction to Grammar',
    description:
      'Foundational concepts showing how words, phrases, clauses, capitalization, punctuation, and sentence order work together.',
    recommendedLevels: ['Beginner'],
    cefrSpan: 'A1–A2',
    recommendedAdditions: ['Sentence Stress & Spoken Intonation Basics (covered in Speaking Topic 13)'],
    topics: [
      makeGrammarTopic('en_gram_m01', '01', 1, 'What is Grammar?', 'Beginner', 'Understand grammar as the practical system that connects words into clear meaning.'),
      makeGrammarTopic('en_gram_m01', '01', 2, 'Why Grammar Matters in Speaking and Writing', 'Beginner', 'See how reliable structure prevents misunderstandings in conversation and emails.'),
      makeGrammarTopic('en_gram_m01', '01', 3, 'Letters, Words, Phrases, Clauses and Sentences', 'Beginner', 'Distinguish the building blocks of English from single letters to full sentences.'),
      makeGrammarTopic('en_gram_m01', '01', 4, 'Subject and Predicate', 'Beginner', 'Identify who performs an action and what is stated about the subject.'),
      makeGrammarTopic('en_gram_m01', '01', 5, 'Capitalization Rules', 'Beginner', 'Apply capital letters accurately for sentence starts, pronoun "I", and proper names.'),
      makeGrammarTopic('en_gram_m01', '01', 6, 'Basic Punctuation Marks', 'Beginner', 'Use periods, question marks, exclamation marks, and basic commas correctly.'),
      makeGrammarTopic('en_gram_m01', '01', 7, 'Word Order in Basic English Sentences', 'Beginner', 'Master the standard Subject + Verb + Object word order.'),
      makeGrammarTopic('en_gram_m01', '01', 8, 'Formal vs Informal English', 'Intermediate', 'Recognize tone shifts between casual daily talk and polite or workplace English.'),
      makeGrammarTopic('en_gram_m01', '01', 9, 'British vs American English Differences (Basic Overview)', 'Intermediate', 'Spot key spelling, vocabulary, and grammar conventions across US and UK English.'),
      makeGrammarTopic('en_gram_m01', '01', 10, 'Common Beginner Grammar Mistakes', 'Beginner', 'Eliminate frequent early-stage slips with "be", plurals, and word order.'),
    ],
  },
  {
    id: 'en_gram_m02',
    moduleNumber: 2,
    title: 'Module 02: Parts of Speech',
    shortTitle: 'Parts of Speech',
    description:
      'All eight English parts of speech with definition, simple explanation, explanation-language translation support, types, sentence examples, common mistakes, and quiz hooks.',
    recommendedLevels: ['Beginner'],
    cefrSpan: 'A1–A2',
    topics: [
      makeGrammarTopic('en_gram_m02', '02', 1, 'Noun', 'Beginner', 'Naming words for people, places, things, and abstract ideas.', { isPartOfSpeech: true, relatedTopicIds: ['en_gram_m03_t01', 'en_gram_m04_t01'] }),
      makeGrammarTopic('en_gram_m02', '02', 2, 'Pronoun', 'Beginner', 'Words that replace nouns to keep sentences smooth and natural.', { isPartOfSpeech: true, relatedTopicIds: ['en_gram_m04_t01'] }),
      makeGrammarTopic('en_gram_m02', '02', 3, 'Verb', 'Beginner', 'Words expressing actions, states, or links between subject and complement.', { isPartOfSpeech: true, relatedTopicIds: ['en_gram_m05_t01'] }),
      makeGrammarTopic('en_gram_m02', '02', 4, 'Adjective', 'Beginner', 'Words that describe, quantify, or specify nouns and pronouns.', { isPartOfSpeech: true, relatedTopicIds: ['en_gram_m06_t01'] }),
      makeGrammarTopic('en_gram_m02', '02', 5, 'Adverb', 'Beginner', 'Words modifying verbs, adjectives, other adverbs, or whole clauses.', { isPartOfSpeech: true, relatedTopicIds: ['en_gram_m07_t01'] }),
      makeGrammarTopic('en_gram_m02', '02', 6, 'Preposition', 'Beginner', 'Words connecting nouns/pronouns to time, place, direction, or logical relationships.', { isPartOfSpeech: true, relatedTopicIds: ['en_gram_m08_t01'] }),
      makeGrammarTopic('en_gram_m02', '02', 7, 'Conjunction', 'Beginner', 'Connecting words that join words, phrases, or clauses.', { isPartOfSpeech: true, relatedTopicIds: ['en_gram_m09_t01'] }),
      makeGrammarTopic('en_gram_m02', '02', 8, 'Interjection', 'Beginner', 'Short expressions conveying emotion, surprise, agreement, or hesitation.', { isPartOfSpeech: true, relatedTopicIds: ['en_gram_m10_t01'] }),
    ],
  },
  {
    id: 'en_gram_m03',
    moduleNumber: 3,
    title: 'Module 03: Nouns',
    shortTitle: 'Nouns',
    description: 'Deep dive into noun classifications, countability, number, possession, gender, and gerund nouns.',
    recommendedLevels: ['Beginner', 'Intermediate'],
    cefrSpan: 'A1–B2',
    topics: [
      makeGrammarTopic('en_gram_m03', '03', 1, 'Common Nouns', 'Beginner', 'General naming words for everyday categories.'),
      makeGrammarTopic('en_gram_m03', '03', 2, 'Proper Nouns', 'Beginner', 'Specific capitalized names of people, places, organizations, and days.'),
      makeGrammarTopic('en_gram_m03', '03', 3, 'Concrete Nouns', 'Beginner', 'Nouns perceived through physical senses.'),
      makeGrammarTopic('en_gram_m03', '03', 4, 'Abstract Nouns', 'Intermediate', 'Ideas, emotions, qualities, and states you cannot physically touch.'),
      makeGrammarTopic('en_gram_m03', '03', 5, 'Countable Nouns', 'Beginner', 'Nouns with singular and plural forms that combine with numbers and a/an.'),
      makeGrammarTopic('en_gram_m03', '03', 6, 'Uncountable Nouns', 'Beginner', 'Mass, liquid, and concept nouns treated as grammatically singular.'),
      makeGrammarTopic('en_gram_m03', '03', 7, 'Collective Nouns', 'Intermediate', 'Words naming groups such as team, family, audience, and staff.'),
      makeGrammarTopic('en_gram_m03', '03', 8, 'Compound Nouns', 'Intermediate', 'Multi-word or joined nouns like toothbrush, bus stop, and brother-in-law.'),
      makeGrammarTopic('en_gram_m03', '03', 9, 'Singular and Plural Nouns (Regular & Irregular)', 'Beginner', 'Standard -s/-es rules and irregular forms like children, mice, and data.'),
      makeGrammarTopic('en_gram_m03', '03', 10, 'Possessive Nouns', 'Beginner', 'Apostrophe placement for singular, plural, and joint possession.'),
      makeGrammarTopic('en_gram_m03', '03', 11, 'Gender of Nouns', 'Beginner', 'Masculine, feminine, common, and neuter noun conventions in modern English.'),
      makeGrammarTopic('en_gram_m03', '03', 12, 'Material Nouns', 'Intermediate', 'Raw substances and materials such as gold, cotton, and wood.'),
      makeGrammarTopic('en_gram_m03', '03', 13, 'Gerunds Used as Nouns', 'Intermediate', 'Verb + -ing forms functioning as subjects and objects.'),
      makeGrammarTopic('en_gram_m03', '03', 14, 'Common Mistakes with Nouns', 'Intermediate', 'Fix false plurals ("informations", "furnitures") and possessive apostrophe errors.'),
    ],
  },
  {
    id: 'en_gram_m04',
    moduleNumber: 4,
    title: 'Module 04: Pronouns',
    shortTitle: 'Pronouns',
    description: 'Complete pronoun system covering personal, reflexive, relative, indefinite, agreement, and dummy subjects.',
    recommendedLevels: ['Beginner', 'Intermediate'],
    cefrSpan: 'A1–B2',
    topics: [
      makeGrammarTopic('en_gram_m04', '04', 1, 'Personal Pronouns (Subject & Object)', 'Beginner', 'Choose between I/me, he/him, she/her, we/us, they/them accurately.'),
      makeGrammarTopic('en_gram_m04', '04', 2, 'Possessive Pronouns vs Possessive Adjectives', 'Beginner', 'Distinguish mine/yours/theirs from my/your/their before nouns.'),
      makeGrammarTopic('en_gram_m04', '04', 3, 'Reflexive Pronouns', 'Beginner', 'Use myself, yourself, themselves when subject and object match.'),
      makeGrammarTopic('en_gram_m04', '04', 4, 'Emphatic / Intensive Pronouns', 'Intermediate', 'Add emphasis ("I completed it myself") without altering core grammar.'),
      makeGrammarTopic('en_gram_m04', '04', 5, 'Demonstrative Pronouns', 'Beginner', 'Point clearly with this, that, these, and those.'),
      makeGrammarTopic('en_gram_m04', '04', 6, 'Interrogative Pronouns', 'Beginner', 'Form direct and indirect questions with who, whom, whose, what, which.'),
      makeGrammarTopic('en_gram_m04', '04', 7, 'Relative Pronouns', 'Intermediate', 'Link clauses using who, whom, whose, which, and that.'),
      makeGrammarTopic('en_gram_m04', '04', 8, 'Indefinite Pronouns', 'Intermediate', 'Use everyone, somebody, anything, neither, and singular/plural agreement.'),
      makeGrammarTopic('en_gram_m04', '04', 9, 'Distributive Pronouns', 'Intermediate', 'Refer to individuals within a group using each, either, and neither.'),
      makeGrammarTopic('en_gram_m04', '04', 10, 'Reciprocal Pronouns', 'Intermediate', 'Express mutual actions using each other and one another.'),
      makeGrammarTopic('en_gram_m04', '04', 11, 'Pronoun–Antecedent Agreement', 'Intermediate', 'Match pronouns cleanly in number and person to their referent noun.'),
      makeGrammarTopic('en_gram_m04', '04', 12, 'Gender-Neutral Pronouns (Singular "They")', 'Intermediate', 'Use natural singular they/their when gender is unknown or general.'),
      makeGrammarTopic('en_gram_m04', '04', 13, 'Dummy Subjects ("It" and "There")', 'Beginner', 'Express existence, weather, distance, and delayed subjects naturally.'),
      makeGrammarTopic('en_gram_m04', '04', 14, 'Common Mistakes with Pronouns', 'Intermediate', 'Avoid "Me and my friend went", "everyone forgot their/his", and who/whom slips.'),
    ],
  },
  {
    id: 'en_gram_m05',
    moduleNumber: 5,
    title: 'Module 05: Verbs',
    shortTitle: 'Verbs',
    description: 'Action, stative, linking, transitive/intransitive, verbals, phrasal verbs, causatives, and agreement.',
    recommendedLevels: ['Beginner', 'Intermediate', 'Advanced'],
    cefrSpan: 'A1–C1',
    topics: [
      makeGrammarTopic('en_gram_m05', '05', 1, 'Action Verbs', 'Beginner', 'Verbs describing physical or mental actions.'),
      makeGrammarTopic('en_gram_m05', '05', 2, 'Stative Verbs', 'Intermediate', 'State verbs (know, own, believe, seem) rarely used in continuous forms.'),
      makeGrammarTopic('en_gram_m05', '05', 3, 'Linking Verbs', 'Beginner', 'Connect subjects to descriptions using be, seem, feel, become, appear.'),
      makeGrammarTopic('en_gram_m05', '05', 4, 'Helping / Auxiliary Verbs', 'Beginner', 'Support tense, voice, and questions with be, do, and have.'),
      makeGrammarTopic('en_gram_m05', '05', 5, 'Modal Verbs', 'Intermediate', 'Express ability, obligation, advice, and possibility cleanly.'),
      makeGrammarTopic('en_gram_m05', '05', 6, 'Transitive Verbs', 'Intermediate', 'Verbs that require a direct object to complete meaning.'),
      makeGrammarTopic('en_gram_m05', '05', 7, 'Intransitive Verbs', 'Intermediate', 'Verbs that express complete meaning without a direct object.'),
      makeGrammarTopic('en_gram_m05', '05', 8, 'Regular Verbs', 'Beginner', 'Standard -ed past and past participle spelling and pronunciation patterns.'),
      makeGrammarTopic('en_gram_m05', '05', 9, 'Irregular Verbs (Base, Past, Past Participle)', 'Beginner', 'Master high-frequency V1/V2/V3 forms accurately.'),
      makeGrammarTopic('en_gram_m05', '05', 10, 'Finite Verbs', 'Intermediate', 'Verbs marked for tense, person, and number inside a clause.'),
      makeGrammarTopic('en_gram_m05', '05', 11, 'Non-Finite Verbs', 'Intermediate', 'Verb forms unrestricted by subject number or tense.'),
      makeGrammarTopic('en_gram_m05', '05', 12, 'Infinitives', 'Intermediate', 'To-infinitive and bare infinitive patterns after verbs and adjectives.'),
      makeGrammarTopic('en_gram_m05', '05', 13, 'Gerunds', 'Intermediate', 'Verbs in -ing form used as nouns after specific verbs and prepositions.'),
      makeGrammarTopic('en_gram_m05', '05', 14, 'Participles', 'Intermediate', 'Present (-ing) and past (-ed/-en) participles in tenses and descriptions.'),
      makeGrammarTopic('en_gram_m05', '05', 15, 'Phrasal Verbs', 'Intermediate', 'Separable and inseparable verb + particle idioms for everyday fluency.'),
      makeGrammarTopic('en_gram_m05', '05', 16, 'Causative Verbs (Make, Have, Get, Let)', 'Advanced', 'Express causing or arranging someone else to perform an action.'),
      makeGrammarTopic('en_gram_m05', '05', 17, 'Subject–Verb Agreement', 'Intermediate', 'Match singular/plural verbs accurately across complex noun phrases.'),
      makeGrammarTopic('en_gram_m05', '05', 18, 'Common Mistakes with Verbs', 'Intermediate', 'Avoid double past tense ("did went"), stative -ing errors, and missing agreement.'),
    ],
  },
  {
    id: 'en_gram_m06',
    moduleNumber: 6,
    title: 'Module 06: Adjectives',
    shortTitle: 'Adjectives',
    description: 'Types of adjectives, comparatives/superlatives, OSASCOMP word order, participle adjectives, and traps.',
    recommendedLevels: ['Beginner', 'Intermediate'],
    cefrSpan: 'A1–B2',
    topics: [
      makeGrammarTopic('en_gram_m06', '06', 1, 'Descriptive Adjectives', 'Beginner', 'Describe size, color, quality, shape, and condition.'),
      makeGrammarTopic('en_gram_m06', '06', 2, 'Quantitative Adjectives', 'Beginner', 'Indicate amount or quantity before nouns (some, much, enough, several).'),
      makeGrammarTopic('en_gram_m06', '06', 3, 'Demonstrative Adjectives', 'Beginner', 'Specify nouns directly (this book, those shoes).'),
      makeGrammarTopic('en_gram_m06', '06', 4, 'Possessive Adjectives', 'Beginner', 'Show ownership before a noun (my, your, his, her, its, our, their).'),
      makeGrammarTopic('en_gram_m06', '06', 5, 'Interrogative Adjectives', 'Beginner', 'Ask specifying questions with which, what, and whose before nouns.'),
      makeGrammarTopic('en_gram_m06', '06', 6, 'Distributive Adjectives', 'Intermediate', 'Modify individual members (each, every, either, neither).'),
      makeGrammarTopic('en_gram_m06', '06', 7, 'Proper Adjectives', 'Beginner', 'Capitalized adjectives formed from proper nouns (Pakistani, Japanese, Victorian).'),
      makeGrammarTopic('en_gram_m06', '06', 8, 'Compound Adjectives', 'Intermediate', 'Hyphenated multi-word modifiers before nouns (well-known, part-time).'),
      makeGrammarTopic('en_gram_m06', '06', 9, 'Degrees of Comparison (Positive, Comparative, Superlative)', 'Beginner', 'Form -er/-est, more/most, and irregular comparisons cleanly.'),
      makeGrammarTopic('en_gram_m06', '06', 10, 'Order of Adjectives (OSASCOMP)', 'Intermediate', 'Order Opinion, Size, Age, Shape, Color, Origin, Material, Purpose naturally.'),
      makeGrammarTopic('en_gram_m06', '06', 11, 'Participle Adjectives (-ing vs -ed)', 'Intermediate', 'Distinguish cause (boring, exciting) from feeling (bored, excited).'),
      makeGrammarTopic('en_gram_m06', '06', 12, 'Adjectives vs Adverbs', 'Beginner', 'Know when to describe nouns ("quick decision") vs actions ("decide quickly").'),
      makeGrammarTopic('en_gram_m06', '06', 13, 'Common Mistakes with Adjectives', 'Intermediate', 'Fix double comparatives ("more better") and pluralized adjectives.'),
    ],
  },
  {
    id: 'en_gram_m07',
    moduleNumber: 7,
    title: 'Module 07: Adverbs',
    shortTitle: 'Adverbs',
    description: 'Adverb categories, sentence positioning, comparative forms, conjunctive adverbs, and negative inversion.',
    recommendedLevels: ['Beginner', 'Intermediate', 'Advanced'],
    cefrSpan: 'A1–C1',
    topics: [
      makeGrammarTopic('en_gram_m07', '07', 1, 'Adverbs of Manner', 'Beginner', 'Describe how an action happens (carefully, fluently, fast, well).'),
      makeGrammarTopic('en_gram_m07', '07', 2, 'Adverbs of Time', 'Beginner', 'Place actions in time (yesterday, soon, already, recently).'),
      makeGrammarTopic('en_gram_m07', '07', 3, 'Adverbs of Place', 'Beginner', 'Indicate location or direction (here, outside, upstairs, everywhere).'),
      makeGrammarTopic('en_gram_m07', '07', 4, 'Adverbs of Frequency', 'Beginner', 'Express how often actions occur (always, usually, seldom, never).'),
      makeGrammarTopic('en_gram_m07', '07', 5, 'Adverbs of Degree', 'Intermediate', 'Modify intensity (very, quite, fairly, extremely, enough, too).'),
      makeGrammarTopic('en_gram_m07', '07', 6, 'Adverbs of Purpose / Reason', 'Intermediate', 'Explain why an outcome occurs (therefore, thus, consequently).'),
      makeGrammarTopic('en_gram_m07', '07', 7, 'Interrogative Adverbs', 'Beginner', 'Open questions with when, where, why, and how.'),
      makeGrammarTopic('en_gram_m07', '07', 8, 'Relative Adverbs', 'Intermediate', 'Connect adjective clauses with where, when, and why.'),
      makeGrammarTopic('en_gram_m07', '07', 9, 'Conjunctive Adverbs', 'Advanced', 'Link independent ideas formally (however, moreover, nevertheless, meanwhile).'),
      makeGrammarTopic('en_gram_m07', '07', 10, 'Comparative and Superlative Adverbs', 'Intermediate', 'Compare manner or frequency (more carefully, fastest, better).'),
      makeGrammarTopic('en_gram_m07', '07', 11, 'Position of Adverbs in Sentences', 'Intermediate', 'Front, mid, and end positions without disrupting natural rhythm.'),
      makeGrammarTopic('en_gram_m07', '07', 12, 'Negative Adverbs and Inversion', 'Advanced', 'Formal inversion after never, rarely, seldom, and not only.'),
      makeGrammarTopic('en_gram_m07', '07', 13, 'Common Mistakes with Adverbs', 'Intermediate', 'Avoid misplacing "only" or confusing good/well and hard/hardly.'),
    ],
  },
  {
    id: 'en_gram_m08',
    moduleNumber: 8,
    title: 'Module 08: Prepositions',
    shortTitle: 'Prepositions',
    description: 'High-accuracy usage of time, place, movement, dependent prepositions, and confusing pairs.',
    recommendedLevels: ['Beginner', 'Intermediate', 'Advanced'],
    cefrSpan: 'A1–C1',
    topics: [
      makeGrammarTopic('en_gram_m08', '08', 1, 'Prepositions of Time (at, on, in, since, for, during, until, by)', 'Beginner', 'Use exact time prepositions for clock times, days, months, and durations.'),
      makeGrammarTopic('en_gram_m08', '08', 2, 'Prepositions of Place (at, on, in, under, over, between, among)', 'Beginner', 'Locate objects and people accurately in 3D space and addresses.'),
      makeGrammarTopic('en_gram_m08', '08', 3, 'Prepositions of Direction / Movement (to, into, onto, towards, across, through)', 'Beginner', 'Express motion and destination paths clearly.'),
      makeGrammarTopic('en_gram_m08', '08', 4, 'Prepositions of Manner, Cause and Instrument (by, with, because of, due to)', 'Intermediate', 'Show means, tools, agency, and reasons accurately.'),
      makeGrammarTopic('en_gram_m08', '08', 5, 'Prepositional Phrases', 'Intermediate', 'Use preposition + noun phrase units to expand meaning.'),
      makeGrammarTopic('en_gram_m08', '08', 6, 'Verb + Preposition Combinations', 'Intermediate', 'Master dependent combinations (depend on, listen to, apologize for).'),
      makeGrammarTopic('en_gram_m08', '08', 7, 'Adjective + Preposition Combinations', 'Intermediate', 'Master natural pairings (interested in, good at, afraid of, proud of).'),
      makeGrammarTopic('en_gram_m08', '08', 8, 'Noun + Preposition Combinations', 'Intermediate', 'Combine nouns and prepositions cleanly (reason for, solution to, impact on).'),
      makeGrammarTopic('en_gram_m08', '08', 9, 'Prepositions vs Conjunctions', 'Intermediate', 'Distinguish despite/in spite of vs although, and during vs while.'),
      makeGrammarTopic('en_gram_m08', '08', 10, 'Ending Sentences with Prepositions', 'Advanced', 'Understand natural stranded prepositions in speech vs formal prose.'),
      makeGrammarTopic('en_gram_m08', '08', 11, 'Confusing Prepositions (in/into, on/onto, between/among, since/for, beside/besides)', 'Intermediate', 'Resolve frequently confused preposition pairs with contrast examples.'),
      makeGrammarTopic('en_gram_m08', '08', 12, 'Prepositions in Formal vs Informal English', 'Advanced', 'Select formal ("with whom") vs conversational ("who ... with") register.'),
      makeGrammarTopic('en_gram_m08', '08', 13, 'Common Mistakes with Prepositions', 'Beginner', 'Eliminate unnecessary prepositions ("discuss about", "enter into the room").'),
    ],
  },
  {
    id: 'en_gram_m09',
    moduleNumber: 9,
    title: 'Module 09: Conjunctions',
    shortTitle: 'Conjunctions',
    description: 'Join ideas logically with coordinating, subordinating, and correlative conjunctions plus parallel structure.',
    recommendedLevels: ['Beginner', 'Intermediate'],
    cefrSpan: 'A1–B2',
    topics: [
      makeGrammarTopic('en_gram_m09', '09', 1, 'Coordinating Conjunctions (FANBOYS)', 'Beginner', 'Connect balanced ideas with for, and, nor, but, or, yet, so.'),
      makeGrammarTopic('en_gram_m09', '09', 2, 'Subordinating Conjunctions', 'Intermediate', 'Express cause, contrast, time, and condition (because, although, if, when).'),
      makeGrammarTopic('en_gram_m09', '09', 3, 'Correlative Conjunctions', 'Intermediate', 'Use paired connectors: both...and, either...or, neither...nor, not only...but also.'),
      makeGrammarTopic('en_gram_m09', '09', 4, 'Compound Conjunctions', 'Intermediate', 'Connect clauses with as soon as, in order that, provided that, as long as.'),
      makeGrammarTopic('en_gram_m09', '09', 5, 'Conjunctions vs Transition Words', 'Intermediate', 'Understand why "although" and "however" follow different punctuation rules.'),
      makeGrammarTopic('en_gram_m09', '09', 6, 'Parallel Structure with Conjunctions', 'Intermediate', 'Keep grammatical forms balanced on both sides of a conjunction.'),
      makeGrammarTopic('en_gram_m09', '09', 7, 'Punctuation with Conjunctions', 'Intermediate', 'Place commas properly in compound and complex sentences.'),
      makeGrammarTopic('en_gram_m09', '09', 8, 'Common Mistakes with Conjunctions', 'Beginner', 'Avoid double connectors like "Although it rained, but we went out."'),
    ],
  },
  {
    id: 'en_gram_m10',
    moduleNumber: 10,
    title: 'Module 10: Interjections',
    shortTitle: 'Interjections',
    description: 'Express natural spoken reactions, emotion, punctuation, and register awareness.',
    recommendedLevels: ['Beginner'],
    cefrSpan: 'A1–A2',
    topics: [
      makeGrammarTopic('en_gram_m10', '10', 1, 'What are Interjections?', 'Beginner', 'Understand spontaneous words and phrases expressing emotion or reaction.'),
      makeGrammarTopic('en_gram_m10', '10', 2, 'Primary Interjections', 'Beginner', 'Dedicated emotion words such as Oh!, Wow!, Ouch!, Hey!, Oops!.'),
      makeGrammarTopic('en_gram_m10', '10', 3, 'Secondary Interjections', 'Beginner', 'Existing words used as exclamations (Great!, Really?, Well!, Nonsense!).'),
      makeGrammarTopic('en_gram_m10', '10', 4, 'Interjections of Joy, Surprise, Pain, Approval and Hesitation', 'Beginner', 'Choose polite hesitation and reaction fillers in conversation (Um, Well, Bravo).'),
      makeGrammarTopic('en_gram_m10', '10', 5, 'Punctuation with Interjections', 'Beginner', 'Choose between exclamation marks for strong emotion and commas for mild tone.'),
      makeGrammarTopic('en_gram_m10', '10', 6, 'Interjections in Conversation vs Formal Writing', 'Intermediate', 'Know where spoken interjections belong and why formal essays avoid them.'),
      makeGrammarTopic('en_gram_m10', '10', 7, 'Common Mistakes with Interjections', 'Beginner', 'Avoid overusing slang exclamations in professional or academic emails.'),
    ],
  },
  {
    id: 'en_gram_m11',
    moduleNumber: 11,
    title: 'Module 11: Sentence Structure',
    shortTitle: 'Sentence Structure',
    description: 'Master sentence elements, sentence types, synthesis, transformation, cleft emphasis, and comma splice repair.',
    recommendedLevels: ['Beginner', 'Intermediate', 'Advanced'],
    cefrSpan: 'A1–C2',
    topics: [
      makeGrammarTopic('en_gram_m11', '11', 1, 'Sentence vs Fragment', 'Beginner', 'Spot incomplete fragments and turn them into full grammatical sentences.'),
      makeGrammarTopic('en_gram_m11', '11', 2, 'Parts of a Sentence (Subject, Verb, Object, Complement, Adjunct)', 'Beginner', 'Analyze core functional slots in English clauses.'),
      makeGrammarTopic('en_gram_m11', '11', 3, 'Direct and Indirect Objects', 'Intermediate', 'Structure double-object verbs cleanly ("Send me the file" / "to me").'),
      makeGrammarTopic('en_gram_m11', '11', 4, 'Subject and Object Complements', 'Intermediate', 'Recognize words that rename or describe subjects and objects.'),
      makeGrammarTopic('en_gram_m11', '11', 5, 'Declarative Sentences', 'Beginner', 'State facts, opinions, and descriptions clearly.'),
      makeGrammarTopic('en_gram_m11', '11', 6, 'Interrogative Sentences', 'Beginner', 'Structure direct and polite questions reliably.'),
      makeGrammarTopic('en_gram_m11', '11', 7, 'Imperative Sentences', 'Beginner', 'Give clear instructions, polite requests, and warnings.'),
      makeGrammarTopic('en_gram_m11', '11', 8, 'Exclamatory Sentences', 'Beginner', 'Express strong feeling using "What a..." and "How..." structures.'),
      makeGrammarTopic('en_gram_m11', '11', 9, 'Simple Sentences', 'Beginner', 'Write clear single-clause sentences with compound subjects or verbs.'),
      makeGrammarTopic('en_gram_m11', '11', 10, 'Compound Sentences', 'Intermediate', 'Join independent clauses with coordinators or semicolons.'),
      makeGrammarTopic('en_gram_m11', '11', 11, 'Complex Sentences', 'Intermediate', 'Combine main and subordinate clauses for nuanced meaning.'),
      makeGrammarTopic('en_gram_m11', '11', 12, 'Compound-Complex Sentences', 'Advanced', 'Balance multiple main and dependent clauses with clarity.'),
      makeGrammarTopic('en_gram_m11', '11', 13, 'Run-On Sentences and Comma Splices', 'Intermediate', 'Repair fused sentences and improper comma joins cleanly.'),
      makeGrammarTopic('en_gram_m11', '11', 14, 'Sentence Transformation', 'Intermediate', 'Convert between affirmative, negative, question, and degree forms.'),
      makeGrammarTopic('en_gram_m11', '11', 15, 'Synthesis of Sentences', 'Advanced', 'Combine short choppy sentences into smooth cohesive prose.'),
      makeGrammarTopic('en_gram_m11', '11', 16, 'Cleft Sentences and Emphasis', 'Advanced', 'Focus key information with "It was... who..." and "What I need is...".'),
      makeGrammarTopic('en_gram_m11', '11', 17, 'Inversion for Emphasis', 'Advanced', 'Use subject-auxiliary inversion for formal or dramatic emphasis.'),
      makeGrammarTopic('en_gram_m11', '11', 18, 'Common Sentence Structure Mistakes', 'Intermediate', 'Eliminate missing subjects, dangling modifiers, and tangled word order.'),
    ],
  },
  {
    id: 'en_gram_m12',
    moduleNumber: 12,
    title: 'Module 12: English Tenses',
    shortTitle: 'English Tenses',
    description:
      'All 12 English tenses covering definition, usage, affirmative/negative/interrogative/WH formulas, preferred-language meaning, time expressions, mistakes, and tense comparisons.',
    recommendedLevels: ['Beginner', 'Intermediate', 'Advanced'],
    cefrSpan: 'A1–C1',
    topics: [
      makeGrammarTopic('en_gram_m12', '12', 1, 'Present Simple', 'Beginner', 'Habits, general facts, permanent states, and fixed schedules.', { isTense: true, workedSchema: WORKED_PRESENT_SIMPLE_SCHEMA, relatedTopicIds: ['en_gram_m12_t02'] }),
      makeGrammarTopic('en_gram_m12', '12', 2, 'Present Continuous', 'Beginner', 'Actions in progress now, temporary situations, and arranged plans.', { isTense: true, relatedTopicIds: ['en_gram_m12_t01'] }),
      makeGrammarTopic('en_gram_m12', '12', 3, 'Present Perfect', 'Intermediate', 'Life experience, recent past actions with present result, and unfinished time.', { isTense: true, relatedTopicIds: ['en_gram_m12_t05'] }),
      makeGrammarTopic('en_gram_m12', '12', 4, 'Present Perfect Continuous', 'Intermediate', 'Duration of ongoing actions started in the past and continuing now.', { isTense: true, relatedTopicIds: ['en_gram_m12_t03'] }),
      makeGrammarTopic('en_gram_m12', '12', 5, 'Past Simple', 'Beginner', 'Completed actions at a definite past time and past habits.', { isTense: true, relatedTopicIds: ['en_gram_m12_t03'] }),
      makeGrammarTopic('en_gram_m12', '12', 6, 'Past Continuous', 'Intermediate', 'Ongoing past background actions and interrupted past events.', { isTense: true, relatedTopicIds: ['en_gram_m12_t05'] }),
      makeGrammarTopic('en_gram_m12', '12', 7, 'Past Perfect', 'Intermediate', 'Showing which past action happened earlier than another past event.', { isTense: true, relatedTopicIds: ['en_gram_m12_t05'] }),
      makeGrammarTopic('en_gram_m12', '12', 8, 'Past Perfect Continuous', 'Advanced', 'Duration of an action continuing up to a specific point in the past.', { isTense: true, relatedTopicIds: ['en_gram_m12_t07'] }),
      makeGrammarTopic('en_gram_m12', '12', 9, 'Future Simple', 'Beginner', 'Spontaneous decisions, promises, offers, and predictions with will.', { isTense: true, relatedTopicIds: ['en_gram_m12_t10'] }),
      makeGrammarTopic('en_gram_m12', '12', 10, 'Future Continuous', 'Intermediate', 'Actions that will be in progress at a stated future time.', { isTense: true, relatedTopicIds: ['en_gram_m12_t09'] }),
      makeGrammarTopic('en_gram_m12', '12', 11, 'Future Perfect', 'Advanced', 'Actions completed before a specific deadline or point in the future.', { isTense: true, relatedTopicIds: ['en_gram_m12_t12'] }),
      makeGrammarTopic('en_gram_m12', '12', 12, 'Future Perfect Continuous', 'Advanced', 'Emphasize total duration leading up to a future milestone.', { isTense: true, relatedTopicIds: ['en_gram_m12_t11'] }),
    ],
  },
  {
    id: 'en_gram_m13',
    moduleNumber: 13,
    title: 'Module 13: Articles and Determiners',
    shortTitle: 'Articles & Determiners',
    description: 'Definite, indefinite, zero article, quantifiers, distributives, and geographical/abstract article rules.',
    recommendedLevels: ['Beginner', 'Intermediate'],
    cefrSpan: 'A1–B2',
    topics: [
      makeGrammarTopic('en_gram_m13', '13', 1, 'Indefinite Articles (a, an)', 'Beginner', 'Use a/an before singular countable nouns on first or general mention.'),
      makeGrammarTopic('en_gram_m13', '13', 2, 'Definite Article (the)', 'Beginner', 'Refer to specific, unique, or previously introduced nouns with "the".'),
      makeGrammarTopic('en_gram_m13', '13', 3, 'Zero Article (When Not to Use Articles)', 'Intermediate', 'Speak generally using plurals, meals, languages, and uncountable nouns.'),
      makeGrammarTopic('en_gram_m13', '13', 4, 'Pronunciation Rules for "a", "an" and "the"', 'Beginner', 'Choose a/an by vowel/consonant sound (an hour, a university) and /ðiː/ vs /ðə/.'),
      makeGrammarTopic('en_gram_m13', '13', 5, 'Demonstrative Determiners (this, that, these, those)', 'Beginner', 'Distinguish near/far and singular/plural noun pointers.'),
      makeGrammarTopic('en_gram_m13', '13', 6, 'Possessive Determiners (my, your, his, her, its, our, their)', 'Beginner', 'Indicate ownership before nouns cleanly without apostrophes on "its".'),
      makeGrammarTopic('en_gram_m13', '13', 7, 'Quantifiers (some, any, much, many, a lot of, few, a few, little, a little)', 'Intermediate', 'Match quantifiers accurately to countable vs uncountable nouns and positive/negative meaning.'),
      makeGrammarTopic('en_gram_m13', '13', 8, 'Distributives (each, every, either, neither, both, all)', 'Intermediate', 'Express distribution across two or multiple items accurately.'),
      makeGrammarTopic('en_gram_m13', '13', 9, 'Interrogative Determiners (what, which, whose)', 'Beginner', 'Choose open vs limited-choice determiners in questions.'),
      makeGrammarTopic('en_gram_m13', '13', 10, 'Numbers and Ordinals as Determiners', 'Beginner', 'Order cardinal and ordinal numbers cleanly in noun phrases.'),
      makeGrammarTopic('en_gram_m13', '13', 11, 'Articles with Geographical Names and Institutions', 'Intermediate', 'Know when countries, rivers, oceans, schools, and hospitals take "the".'),
      makeGrammarTopic('en_gram_m13', '13', 12, 'Articles with Abstract and Uncountable Nouns', 'Advanced', 'Spot exceptions when specific context allows "the" with abstract nouns.'),
      makeGrammarTopic('en_gram_m13', '13', 13, 'Common Mistakes with Articles and Determiners', 'Intermediate', 'Avoid omitting a/the before singular professions or adding "the" to general plurals.'),
    ],
  },
  {
    id: 'en_gram_m14',
    moduleNumber: 14,
    title: 'Module 14: Modals and Auxiliary Verbs',
    shortTitle: 'Modals & Auxiliaries',
    description: 'Ability, permission, obligation, deduction, past habits, and past modals for nuanced communication.',
    recommendedLevels: ['Beginner', 'Intermediate', 'Advanced'],
    cefrSpan: 'A1–C1',
    topics: [
      makeGrammarTopic('en_gram_m14', '14', 1, 'Primary Auxiliaries (Be, Do, Have)', 'Beginner', 'Understand dual roles as main verbs and tense/question/passive helpers.'),
      makeGrammarTopic('en_gram_m14', '14', 2, 'Can and Could', 'Beginner', 'Express present/past ability, polite requests, and general possibility.'),
      makeGrammarTopic('en_gram_m14', '14', 3, 'May and Might', 'Intermediate', 'Express formal permission and degrees of present or future possibility.'),
      makeGrammarTopic('en_gram_m14', '14', 4, 'Shall and Should', 'Intermediate', 'Give advice, express mild obligation, and make polite offers.'),
      makeGrammarTopic('en_gram_m14', '14', 5, 'Will and Would', 'Intermediate', 'Express willingness, polite offers, habits, and hypothetical results.'),
      makeGrammarTopic('en_gram_m14', '14', 6, 'Must and Have To', 'Intermediate', 'Compare internal necessity, external rules, and mustn’t vs don’t have to.'),
      makeGrammarTopic('en_gram_m14', '14', 7, 'Need To and Needn’t', 'Intermediate', 'Express necessity and polite absence of necessity.'),
      makeGrammarTopic('en_gram_m14', '14', 8, 'Dare', 'Advanced', 'Use modal and main-verb patterns of "dare" in formal and idiomatic English.'),
      makeGrammarTopic('en_gram_m14', '14', 9, 'Used To and Would (Past Habits)', 'Intermediate', 'Describe discontinued past states and repeated past routines.'),
      makeGrammarTopic('en_gram_m14', '14', 10, 'Be Used To vs Get Used To', 'Intermediate', 'Contrast being accustomed vs becoming accustomed (+ noun / -ing).'),
      makeGrammarTopic('en_gram_m14', '14', 11, 'Had Better and Ought To', 'Intermediate', 'Give urgent warnings and moral or practical recommendations.'),
      makeGrammarTopic('en_gram_m14', '14', 12, 'Modals of Possibility, Probability and Deduction', 'Advanced', 'Express certainty and logical deduction (must be, can’t be, might be).'),
      makeGrammarTopic('en_gram_m14', '14', 13, 'Past Modals (could have, should have, must have, might have, would have)', 'Advanced', 'Evaluate past possibilities, regrets, and deductions accurately.'),
      makeGrammarTopic('en_gram_m14', '14', 14, 'Common Mistakes with Modals', 'Intermediate', 'Avoid "can to go", double modals ("will can"), and mustn’t/don’t have to confusion.'),
    ],
  },
  {
    id: 'en_gram_m15',
    moduleNumber: 15,
    title: 'Module 15: Questions and Negation',
    shortTitle: 'Questions & Negation',
    description: 'Accurate question formation, subject vs object questions, polite indirect questions, tags, and short replies.',
    recommendedLevels: ['Beginner', 'Intermediate'],
    cefrSpan: 'A1–B2',
    topics: [
      makeGrammarTopic('en_gram_m15', '15', 1, 'Yes/No Questions', 'Beginner', 'Invert be/modals or add do/does/did for clear closed questions.'),
      makeGrammarTopic('en_gram_m15', '15', 2, 'WH-Questions (Who, Whom, Whose, What, Which, When, Where, Why, How)', 'Beginner', 'Ask open questions targeting specific information.'),
      makeGrammarTopic('en_gram_m15', '15', 3, 'Subject Questions vs Object Questions', 'Intermediate', 'Know when "who/what" needs no do/did auxiliary ("Who called you?").'),
      makeGrammarTopic('en_gram_m15', '15', 4, 'Question Tags', 'Intermediate', 'Confirm information naturally with positive/negative balanced tags.'),
      makeGrammarTopic('en_gram_m15', '15', 5, 'Indirect / Polite Questions', 'Intermediate', 'Use "Could you tell me where..." with statement word order.'),
      makeGrammarTopic('en_gram_m15', '15', 6, 'Negative Statements', 'Beginner', 'Negate verbs cleanly with not, never, no, and neither.'),
      makeGrammarTopic('en_gram_m15', '15', 7, 'Negative Questions', 'Intermediate', 'Use negative questions to show surprise or confirm expectations.'),
      makeGrammarTopic('en_gram_m15', '15', 8, 'Short Answers', 'Beginner', 'Respond naturally ("Yes, I do" / "No, she hasn’t") instead of bare yes/no.'),
      makeGrammarTopic('en_gram_m15', '15', 9, 'Common Mistakes in Questions and Negation', 'Beginner', 'Avoid double negatives and inverted word order inside indirect questions.'),
    ],
  },
  {
    id: 'en_gram_m16',
    moduleNumber: 16,
    title: 'Module 16: Voice',
    shortTitle: 'Active & Passive Voice',
    description: 'Transform active sentences into passive across tenses and modals, and choose voice intentionally.',
    recommendedLevels: ['Intermediate', 'Advanced'],
    cefrSpan: 'B1–C1',
    topics: [
      makeGrammarTopic('en_gram_m16', '16', 1, 'Introduction to Active and Passive Voice', 'Intermediate', 'Shift focus from the doer to the action or receiver.'),
      makeGrammarTopic('en_gram_m16', '16', 2, 'Passive Voice Across Tenses', 'Intermediate', 'Form be + V3 accurately across simple, continuous, perfect, and future tenses.'),
      makeGrammarTopic('en_gram_m16', '16', 3, 'Passive Voice with Modals', 'Intermediate', 'Use modal + be + V3 and modal + have been + V3.'),
      makeGrammarTopic('en_gram_m16', '16', 4, 'Passive Voice in Questions and Imperatives', 'Intermediate', 'Form passive questions and "Let it be done" / formal passive instructions.'),
      makeGrammarTopic('en_gram_m16', '16', 5, 'Passive Voice with Two Objects', 'Intermediate', 'Choose person-first or thing-first passives with verbs like give and send.'),
      makeGrammarTopic('en_gram_m16', '16', 6, 'When to Use Passive vs Active Voice', 'Advanced', 'Use passive in science/reports and active for clarity and directness.'),
      makeGrammarTopic('en_gram_m16', '16', 7, 'Common Mistakes in Active and Passive Voice', 'Intermediate', 'Avoid passivizing intransitive verbs ("It was happened") or dropping V3.'),
    ],
  },
  {
    id: 'en_gram_m17',
    moduleNumber: 17,
    title: 'Module 17: Direct and Indirect Speech',
    shortTitle: 'Direct & Indirect Speech',
    description: 'Report statements, questions, commands, wishes, backshift rules, and reporting verb patterns.',
    recommendedLevels: ['Intermediate', 'Advanced'],
    cefrSpan: 'B1–C1',
    topics: [
      makeGrammarTopic('en_gram_m17', '17', 1, 'Introduction to Direct and Indirect Speech', 'Intermediate', 'Compare exact quotation marks with paraphrased reported speech.'),
      makeGrammarTopic('en_gram_m17', '17', 2, 'Reporting Statements', 'Intermediate', 'Report declarations cleanly using that-clauses.'),
      makeGrammarTopic('en_gram_m17', '17', 3, 'Tense Backshift Rules', 'Intermediate', 'Shift present/past/will tenses accurately after past reporting verbs.'),
      makeGrammarTopic('en_gram_m17', '17', 4, 'Changes in Pronouns and Time/Place Words', 'Intermediate', 'Adjust I/we, today/tomorrow, and here/this to match reporting perspective.'),
      makeGrammarTopic('en_gram_m17', '17', 5, 'Reporting Questions (Yes/No and WH)', 'Intermediate', 'Use if/whether or WH-words with statement word order.'),
      makeGrammarTopic('en_gram_m17', '17', 6, 'Reporting Commands, Requests and Advice', 'Intermediate', 'Use tell/ask/advise + object + (not) to + infinitive.'),
      makeGrammarTopic('en_gram_m17', '17', 7, 'Reporting Exclamations and Wishes', 'Advanced', 'Paraphrase strong emotions and wishes into clear reported clauses.'),
      makeGrammarTopic('en_gram_m17', '17', 8, 'Reporting Verbs (say, tell, ask, advise, suggest, warn, promise)', 'Advanced', 'Choose accurate reporting verb structures (-ing vs to-infinitive vs that).'),
      makeGrammarTopic('en_gram_m17', '17', 9, 'When Backshift Does Not Apply', 'Advanced', 'Keep original tenses for timeless facts and still-true situations.'),
      makeGrammarTopic('en_gram_m17', '17', 10, 'Common Mistakes in Reported Speech', 'Intermediate', 'Fix say/tell object errors and question inversion inside reported questions.'),
    ],
  },
  {
    id: 'en_gram_m18',
    moduleNumber: 18,
    title: 'Module 18: Clauses and Phrases',
    shortTitle: 'Clauses & Phrases',
    description: 'Master phrases, dependent clauses, relative clauses (including reduced), adverbial clauses, and participles.',
    recommendedLevels: ['Intermediate', 'Advanced'],
    cefrSpan: 'B1–C2',
    topics: [
      makeGrammarTopic('en_gram_m18', '18', 1, 'Phrases vs Clauses', 'Intermediate', 'Distinguish word groups without subject-verb pairs from full clauses.'),
      makeGrammarTopic('en_gram_m18', '18', 2, 'Noun Phrases, Verb Phrases, Adjective Phrases, Adverb Phrases, Prepositional Phrases', 'Intermediate', 'Identify and build rich multi-word phrase units.'),
      makeGrammarTopic('en_gram_m18', '18', 3, 'Independent vs Dependent Clauses', 'Intermediate', 'Separate standalone thoughts from subordinate clauses.'),
      makeGrammarTopic('en_gram_m18', '18', 4, 'Noun Clauses', 'Intermediate', 'Use what/that/whether clauses as subjects or objects.'),
      makeGrammarTopic('en_gram_m18', '18', 5, 'Adjective / Relative Clauses (Defining and Non-Defining)', 'Intermediate', 'Add essential vs extra noun details with correct comma rules.'),
      makeGrammarTopic('en_gram_m18', '18', 6, 'Reduced Relative Clauses', 'Advanced', 'Streamline writing by reducing who/which + be to participle or adjective phrases.'),
      makeGrammarTopic('en_gram_m18', '18', 7, 'Adverbial Clauses (Time, Reason, Condition, Contrast, Purpose, Result)', 'Intermediate', 'Express complex relationships clearly across subordinate clauses.'),
      makeGrammarTopic('en_gram_m18', '18', 8, 'Participle Clauses', 'Advanced', 'Condense sentences concisely while avoiding dangling participles.'),
      makeGrammarTopic('en_gram_m18', '18', 9, 'Clause Combining and Sentence Variety', 'Advanced', 'Vary sentence rhythm for essays, presentations, and reports.'),
      makeGrammarTopic('en_gram_m18', '18', 10, 'Common Mistakes with Clauses and Phrases', 'Intermediate', 'Eliminate relative pronoun repetition ("the man who I met him") and fragments.'),
    ],
  },
  {
    id: 'en_gram_m19',
    moduleNumber: 19,
    title: 'Module 19: Conditional Sentences',
    shortTitle: 'Conditionals',
    description: 'Zero, First, Second, Third, and Mixed conditionals plus alternatives to "if" and formal inversion.',
    recommendedLevels: ['Intermediate', 'Advanced'],
    cefrSpan: 'B1–C2',
    topics: [
      makeGrammarTopic('en_gram_m19', '19', 1, 'Introduction to Conditionals', 'Intermediate', 'Understand condition clauses vs result clauses across real and unreal time.'),
      makeGrammarTopic('en_gram_m19', '19', 2, 'Zero Conditional', 'Beginner', 'Express universal truths and automatic rules (If + Present, Present).'),
      makeGrammarTopic('en_gram_m19', '19', 3, 'First Conditional', 'Beginner', 'Describe real future possibilities and plans (If + Present, will + V1).'),
      makeGrammarTopic('en_gram_m19', '19', 4, 'Second Conditional', 'Intermediate', 'Imagine unreal or unlikely present/future scenarios (If + Past, would + V1).'),
      makeGrammarTopic('en_gram_m19', '19', 5, 'Third Conditional', 'Intermediate', 'Reflect on unreal past outcomes and regrets (If + Past Perfect, would have + V3).'),
      makeGrammarTopic('en_gram_m19', '19', 6, 'Mixed Conditionals', 'Advanced', 'Connect past conditions to present results and present states to past events.'),
      makeGrammarTopic('en_gram_m19', '19', 7, 'Alternatives to "If" (unless, provided that, as long as, in case, even if)', 'Intermediate', 'Express precise conditions with varied connectors.'),
      makeGrammarTopic('en_gram_m19', '19', 8, 'Conditional Inversion (Had I known, Were I you, Should you need)', 'Advanced', 'Drop "if" using formal auxiliary inversion in professional writing.'),
      makeGrammarTopic('en_gram_m19', '19', 9, 'Common Mistakes with Conditionals', 'Intermediate', 'Avoid putting "would" inside standard if-clauses ("If I would have known").'),
    ],
  },
  {
    id: 'en_gram_m20',
    moduleNumber: 20,
    title: 'Module 20: Advanced Grammar and Practical English',
    shortTitle: 'Advanced & Practical English',
    description: 'Subjunctive mood, ellipsis, hedging, collocations, idioms, punctuation mastery, proofreading, and professional grammar.',
    recommendedLevels: ['Advanced'],
    cefrSpan: 'C1–C2',
    topics: [
      makeGrammarTopic('en_gram_m20', '20', 1, 'Subjunctive Mood', 'Advanced', 'Use formal mandative and hypothetical subjunctive ("I suggest that he be present").'),
      makeGrammarTopic('en_gram_m20', '20', 2, 'Ellipsis and Substitution', 'Advanced', 'Avoid awkward repetition using so, neither, one/ones, and omitted verbs.'),
      makeGrammarTopic('en_gram_m20', '20', 3, 'Discourse Markers and Connectors', 'Advanced', 'Guide listeners and readers smoothly across arguments and topics.'),
      makeGrammarTopic('en_gram_m20', '20', 4, 'Hedging and Cautious Language', 'Advanced', 'Express claims diplomatically and academically (tend to, appear to, arguably).'),
      makeGrammarTopic('en_gram_m20', '20', 5, 'Collocations', 'Intermediate', 'Pair words naturally (make a decision, heavy rain, strong coffee).'),
      makeGrammarTopic('en_gram_m20', '20', 6, 'Fixed Expressions and Idioms', 'Intermediate', 'Understand and apply common natural idioms appropriately.'),
      makeGrammarTopic('en_gram_m20', '20', 7, 'Confusing Word Pairs (affect/effect, say/tell, speak/talk, make/do, lend/borrow)', 'Intermediate', 'Resolve persistent high-frequency English word confusions.'),
      makeGrammarTopic('en_gram_m20', '20', 8, 'Punctuation Mastery (Comma, Semicolon, Colon, Dash, Apostrophe)', 'Advanced', 'Punctuate complex formal and business writing with precision.'),
      makeGrammarTopic('en_gram_m20', '20', 9, 'Parallelism and Conciseness', 'Advanced', 'Tighten wordy sentences and align parallel elements cleanly.'),
      makeGrammarTopic('en_gram_m20', '20', 10, 'Tone, Register and Clarity', 'Advanced', 'Calibrate word choice for emails, academic essays, and casual chats.'),
      makeGrammarTopic('en_gram_m20', '20', 11, 'Proofreading and Self-Correction Strategies', 'Intermediate', 'Apply a systematic checklist to catch grammar and punctuation slips.'),
      makeGrammarTopic('en_gram_m20', '20', 12, 'Grammar for Professional and Exam Writing', 'Advanced', 'Combine tense accuracy, complex clauses, and cohesion for high-stakes tasks.'),
    ],
  },
];

/**
 * Part 5.1 — Vocabulary Builder Categories (13 Categories)
 */
export const ACADEMY_VOCABULARY_CATEGORIES: AcademyVocabularyCategory[] = [
  { id: 'cat_daily_life', order: 1, title: 'Daily life', description: 'Routines, household chores, errands, and everyday schedules.', levelFocus: ['Beginner'], sampleKeywords: ['commute', 'chore', 'errand', 'schedule'] },
  { id: 'cat_family', order: 2, title: 'Family', description: 'Relatives, relationships, milestones, and home life.', levelFocus: ['Beginner'], sampleKeywords: ['sibling', 'relative', 'gathering', 'supportive'] },
  { id: 'cat_education', order: 3, title: 'Education', description: 'Classes, study habits, assignments, exams, and university life.', levelFocus: ['Beginner', 'Intermediate'], sampleKeywords: ['curriculum', 'assignment', 'revise', 'scholarship'] },
  { id: 'cat_work_business', order: 4, title: 'Work and business', description: 'Jobs, meetings, deadlines, teamwork, and client communication.', levelFocus: ['Intermediate', 'Advanced'], sampleKeywords: ['deadline', 'agenda', 'collaborate', 'negotiate'] },
  { id: 'cat_food', order: 5, title: 'Food', description: 'Ingredients, cooking verbs, dining out, and dietary preferences.', levelFocus: ['Beginner'], sampleKeywords: ['appetizer', 'flavorful', 'ingredient', 'reservation'] },
  { id: 'cat_travel', order: 6, title: 'Travel', description: 'Airports, directions, hotels, itineraries, and cultural visits.', levelFocus: ['Beginner', 'Intermediate'], sampleKeywords: ['boarding pass', 'itinerary', 'landmark', 'departure'] },
  { id: 'cat_shopping', order: 7, title: 'Shopping', description: 'Prices, sizes, returns, quality checks, and polite requests.', levelFocus: ['Beginner'], sampleKeywords: ['receipt', 'discount', 'exchange', 'affordable'] },
  { id: 'cat_technology', order: 8, title: 'Technology', description: 'Devices, software, online safety, and digital collaboration.', levelFocus: ['Intermediate'], sampleKeywords: ['update', 'connectivity', 'privacy', 'automate'] },
  { id: 'cat_health_wellbeing', order: 9, title: 'Health and general wellbeing', description: 'Fitness, rest, symptoms, appointments, and healthy habits.', levelFocus: ['Beginner', 'Intermediate'], sampleKeywords: ['symptom', 'hydrated', 'recovery', 'checkup'] },
  { id: 'cat_communication', order: 10, title: 'Communication', description: 'Clarifying, summarizing, listening cues, and polite responses.', levelFocus: ['Intermediate'], sampleKeywords: ['clarify', 'paraphrase', 'persuasive', 'tone'] },
  { id: 'cat_feelings_emotions', order: 11, title: 'Feelings and emotions', description: 'Expressing mood, empathy, encouragement, and frustration.', levelFocus: ['Beginner', 'Intermediate'], sampleKeywords: ['relieved', 'anxious', 'motivated', 'empathetic'] },
  { id: 'cat_academic', order: 12, title: 'Academic vocabulary', description: 'Analytical verbs, evidence, argument structure, and formal terms.', levelFocus: ['Advanced'], sampleKeywords: ['analyze', 'hypothesis', 'significant', 'evaluate'] },
  { id: 'cat_professional', order: 13, title: 'Professional vocabulary', description: 'Executive clarity, proposals, leadership, and workplace strategy.', levelFocus: ['Advanced'], sampleKeywords: ['stakeholder', 'deliverable', 'implement', 'streamline'] },
];

export const SAMPLE_ACADEMY_VOCABULARY_ENTRIES: AcademyVocabularyEntrySchema[] = [
  {
    id: 'vocab_ex_clarify',
    word: 'clarify',
    categoryId: 'cat_communication',
    partOfSpeech: 'verb',
    simpleDefinition: 'To make an idea or statement easier to understand by explaining it clearly.',
    explanationLanguageMeaningHint: 'Clear explanation / make something plain in your selected explanation language.',
    pronunciationGuide: '/ˈklær.ɪ.faɪ/',
    exampleSentences: [
      'Could you clarify what time the meeting begins?',
      'Let me clarify my earlier message so there is no confusion.',
    ],
    commonCollocations: ['clarify a point', 'clarify the instructions', 'seek clarification'],
    synonyms: ['explain', 'clear up', 'specify'],
    antonyms: ['confuse', 'obscure'],
    commonMistakeNote: 'Avoid "clarify about the point"—"clarify" takes a direct object ("clarify the point").',
    level: 'Intermediate',
    cefrReference: 'B1-B2',
  },
  {
    id: 'vocab_ex_deadline',
    word: 'deadline',
    categoryId: 'cat_work_business',
    partOfSpeech: 'noun (countable)',
    simpleDefinition: 'The latest date or time by which a task or project must be finished.',
    explanationLanguageMeaningHint: 'Final submission time or due date in your chosen explanation language.',
    pronunciationGuide: '/ˈded.laɪn/',
    exampleSentences: [
      'We have a strict deadline on Friday at 5 PM.',
      'Starting early helps you meet deadlines calmly.',
    ],
    commonCollocations: ['meet a deadline', 'miss a deadline', 'tight deadline', 'extend a deadline'],
    synonyms: ['due date', 'time limit'],
    antonyms: ['open-ended schedule'],
    commonMistakeNote: 'Say "meet a deadline" (not "touch/catch a deadline").',
    level: 'Intermediate',
    cefrReference: 'B1-B2',
  },
];

function makeSkillTopic(
  skillArea: 'speaking' | 'writing' | 'listening' | 'reading',
  order: number,
  title: string,
  level: AcademyCourseLevelId,
  objectiveSummary: string,
  practicalFocus: string,
  extra?: Partial<AcademySkillTopic>
): AcademySkillTopic {
  const numStr = String(order).padStart(2, '0');
  return {
    id: `en_${skillArea}_t${numStr}`,
    skillArea,
    order,
    title,
    level,
    cefrReference: LEVEL_TO_CEFR[level],
    estimatedMinutes: level === 'Beginner' ? 12 : level === 'Intermediate' ? 15 : 18,
    objectiveSummary,
    practicalFocus,
    contentStatus: 'complete',
    ...extra,
  };
}

/**
 * Part 5.2 – 5.5 — Speaking, Writing, Listening, Reading Skill Curricula
 */
export const ACADEMY_SKILL_MODULES: Record<'speaking' | 'writing' | 'listening' | 'reading', AcademySkillModule> = {
  speaking: {
    id: 'speaking',
    courseId: ACADEMY_COURSE_IDS.speaking,
    title: 'Speaking Skills',
    subtitle: 'Confidence, real-life dialogues & clear pronunciation',
    description:
      '13 practical speaking topics guiding learners from first greetings and daily routines to workplace meetings and word stress.',
    topics: [
      makeSkillTopic('speaking', 1, 'Introductions and greetings', 'Beginner', 'Greet people warmly and introduce your name, background, and interests.', 'First impressions & small talk openers', { supportsSpeechPractice: true }),
      makeSkillTopic('speaking', 2, 'Talking about daily routines', 'Beginner', 'Describe your weekday habits, work or study schedule, and free time.', 'Present Simple fluency & time markers', { supportsSpeechPractice: true }),
      makeSkillTopic('speaking', 3, 'Asking and answering questions', 'Beginner', 'Keep conversations flowing by asking natural follow-up questions.', 'Yes/No & WH question rhythm', { supportsSpeechPractice: true }),
      makeSkillTopic('speaking', 4, 'Shopping and polite requests', 'Beginner', 'Ask for sizes, prices, alternatives, and assistance politely.', 'Polite modals ("Could I...", "Would you...")', { supportsSpeechPractice: true }),
      makeSkillTopic('speaking', 5, 'Ordering food and café conversations', 'Beginner', 'Order meals, customize preferences, and ask for the bill naturally.', 'Restaurant & hospitality exchanges', { supportsSpeechPractice: true }),
      makeSkillTopic('speaking', 6, 'Travel, directions and transport', 'Beginner', 'Ask for directions, clarify stops, and resolve travel check-in needs.', 'Prepositions of direction & landmarks', { supportsSpeechPractice: true }),
      makeSkillTopic('speaking', 7, 'Talking on the phone', 'Intermediate', 'Open calls, ask someone to repeat clearly, and leave brief messages.', 'Listening & confirming without visual cues', { supportsSpeechPractice: true }),
      makeSkillTopic('speaking', 8, 'Expressing opinions politely', 'Intermediate', 'Share your perspective clearly with balanced supporting reasons.', 'Opinion phrases & softening language', { supportsSpeechPractice: true }),
      makeSkillTopic('speaking', 9, 'Agreeing and disagreeing professionally', 'Intermediate', 'Disagree respectfully without sounding blunt in meetings or discussions.', 'Diplomatic agreement & partial concession', { supportsSpeechPractice: true }),
      makeSkillTopic('speaking', 10, 'Job interviews and self-introduction', 'Intermediate', 'Summarize strengths, past experience, and goals concisely.', 'Structured STAR & career storytelling', { supportsSpeechPractice: true }),
      makeSkillTopic('speaking', 11, 'Workplace meetings and discussions', 'Advanced', 'Contribute ideas, ask for clarification, and summarize action items.', 'Turn-taking & meeting phrases', { supportsSpeechPractice: true }),
      makeSkillTopic('speaking', 12, 'Fluency and hesitation reduction', 'Intermediate', 'Use natural thinking phrases to speak smoothly without freezing.', 'Connected phrasing & pausing naturally', { supportsSpeechPractice: true }),
      makeSkillTopic('speaking', 13, 'Pronunciation clarity, word stress and intonation', 'Intermediate', 'Improve intelligibility with clear syllable stress and sentence melody.', 'Stress patterns & rising/falling intonation', { supportsSpeechPractice: true }),
    ],
  },
  writing: {
    id: 'writing',
    courseId: ACADEMY_COURSE_IDS.writing,
    title: 'Writing Skills',
    subtitle: 'Clear sentences, structured paragraphs, emails & AI evaluation',
    description:
      '12 writing modules designed to connect directly with NixTalk’s existing AI Writing Evaluator for personalized feedback.',
    topics: [
      makeSkillTopic('writing', 1, 'Writing clear basic sentences', 'Beginner', 'Combine subjects, verbs, capitalization, and punctuation cleanly.', 'Core sentence accuracy', { supportsWritingEvaluator: true }),
      makeSkillTopic('writing', 2, 'Paragraph structure (topic sentence, supporting details, concluding sentence)', 'Beginner', 'Organize one clear central idea per paragraph.', 'Unified paragraph blueprint', { supportsWritingEvaluator: true }),
      makeSkillTopic('writing', 3, 'Writing about daily life and personal experiences', 'Beginner', 'Describe everyday routines and memorable past events clearly.', 'Present/Past narrative clarity', { supportsWritingEvaluator: true }),
      makeSkillTopic('writing', 4, 'Formal vs informal emails', 'Intermediate', 'Choose appropriate greetings, closings, and tone for audience.', 'Email register & formatting', { supportsWritingEvaluator: true }),
      makeSkillTopic('writing', 5, 'Requests, apologies and follow-up messages', 'Intermediate', 'Write polite, actionable workplace and everyday messages.', 'Action-oriented polite phrasing', { supportsWritingEvaluator: true }),
      makeSkillTopic('writing', 6, 'Describing places, people and events', 'Intermediate', 'Use vivid adjectives, sensory details, and spatial order.', 'Descriptive vocabulary & flow', { supportsWritingEvaluator: true }),
      makeSkillTopic('writing', 7, 'Opinion paragraphs', 'Intermediate', 'State a clear stance backed by reasons and real examples.', 'Claim + reason + example pattern', { supportsWritingEvaluator: true }),
      makeSkillTopic('writing', 8, 'Problem–solution writing', 'Intermediate', 'Analyze practical problems and propose structured solutions.', 'Cause, effect & recommendation links', { supportsWritingEvaluator: true }),
      makeSkillTopic('writing', 9, 'Essay structure basics', 'Advanced', 'Draft an introduction, cohesive body paragraphs, and concise conclusion.', 'Thesis & paragraph transitions', { supportsWritingEvaluator: true }),
      makeSkillTopic('writing', 10, 'Professional business writing', 'Advanced', 'Produce concise summaries, proposals, and status updates.', 'Executive brevity & clarity', { supportsWritingEvaluator: true }),
      makeSkillTopic('writing', 11, 'Summarizing information clearly', 'Advanced', 'Condense key facts accurately in your own words without copying.', 'Paraphrasing & main-point selection', { supportsWritingEvaluator: true }),
      makeSkillTopic('writing', 12, 'Editing and correcting common writing errors', 'Intermediate', 'Review drafts systematically for tense, agreement, and punctuation.', 'Self-editing checklist', { supportsWritingEvaluator: true }),
    ],
  },
  listening: {
    id: 'listening',
    courseId: ACADEMY_COURSE_IDS.listening,
    title: 'Listening Skills',
    subtitle: 'Focused comprehension from numbers and greetings to natural speech',
    description:
      '8 structured listening topics preparing you to follow everyday conversations, details, and connected speech.',
    topics: [
      makeSkillTopic('listening', 1, 'Understanding everyday greetings and introductions', 'Beginner', 'Catch names, origins, and polite conversational cues at normal speed.', 'Active greeting recognition'),
      makeSkillTopic('listening', 2, 'Numbers, dates, prices and times', 'Beginner', 'Distinguish confusing pairs (15 vs 50), schedules, and amounts accurately.', 'Precision detail listening'),
      makeSkillTopic('listening', 3, 'Short daily conversations', 'Beginner', 'Follow everyday requests, plans, and quick errands between speakers.', 'Turn-by-turn comprehension'),
      makeSkillTopic('listening', 4, 'Instructions and announcements', 'Intermediate', 'Extract sequence steps, warnings, and boarding/schedule changes.', 'Imperatives & sequence markers'),
      makeSkillTopic('listening', 5, 'Workplace conversations', 'Intermediate', 'Track responsibilities, deadlines, and polite feedback in team chats.', 'Professional context cues'),
      makeSkillTopic('listening', 6, 'Listening for main ideas', 'Intermediate', 'Identify the speaker’s primary goal without getting stuck on every word.', 'Gist & topic tracking'),
      makeSkillTopic('listening', 7, 'Listening for specific details', 'Intermediate', 'Spot facts, exceptions, and numbers accurately during longer audio.', 'Targeted scanning in audio'),
      makeSkillTopic('listening', 8, 'Recognizing connected speech and natural speed', 'Advanced', 'Understand linking, weak forms, and contractions in natural spoken English.', 'Linking & reduced sounds'),
    ],
  },
  reading: {
    id: 'reading',
    courseId: ACADEMY_COURSE_IDS.reading,
    title: 'Reading Skills',
    subtitle: 'Comprehension strategies for messages, articles & informational texts',
    description:
      '9 reading topics building speed, inference, context vocabulary skills, and concise summarization.',
    topics: [
      makeSkillTopic('reading', 1, 'Reading short everyday messages', 'Beginner', 'Understand chats, invitations, and quick reminders accurately.', 'Everyday written comprehension'),
      makeSkillTopic('reading', 2, 'Reading notices, forms and emails', 'Beginner', 'Locate key dates, rules, and required actions in practical documents.', 'Practical document literacy'),
      makeSkillTopic('reading', 3, 'Reading short stories and articles', 'Beginner', 'Follow characters, events, and sequence in accessible narratives.', 'Narrative comprehension'),
      makeSkillTopic('reading', 4, 'Skimming for general meaning', 'Intermediate', 'Read headings and opening lines quickly to grasp overall topic.', 'Rapid overview strategy'),
      makeSkillTopic('reading', 5, 'Scanning for specific details', 'Intermediate', 'Locate names, statistics, and keywords quickly without reading word-by-word.', 'Focused keyword lookup'),
      makeSkillTopic('reading', 6, 'Understanding vocabulary from context', 'Intermediate', 'Deduce unfamiliar word meanings using surrounding clues and structure.', 'Context clue inference'),
      makeSkillTopic('reading', 7, 'Identifying main idea and supporting details', 'Intermediate', 'Separate central claims from examples and background evidence.', 'Paragraph hierarchy analysis'),
      makeSkillTopic('reading', 8, 'Reading opinion and informational texts', 'Advanced', 'Distinguish facts, opinions, tone, and writer bias.', 'Critical reading awareness'),
      makeSkillTopic('reading', 9, 'Summarizing what you read', 'Advanced', 'Express core takeaways concisely in clear original English.', 'Synthesis & concise recap'),
    ],
  },
};

/**
 * Part 8 — 30-Day English Programme Architecture (Complete Content & Open Access)
 * All 30 days are immediately accessible (unlockMode: 'open', isLocked: false).
 */
export const THIRTY_DAY_PHASES: ThirtyDayPhaseMeta[] = [
  { id: 'days_1_7', label: 'Week 1 · Days 01–07', title: 'Foundations', description: 'Introductions, core everyday vocabulary, Present Simple, questions & negation, describing people/places, and Present Continuous.', dayStart: 1, dayEnd: 7 },
  { id: 'days_8_14', label: 'Week 2 · Days 08–14', title: 'Building Communication Skills', description: 'Past Simple experiences, future plans, articles & determiners, prepositions, polite modal requests, and comparisons.', dayStart: 8, dayEnd: 14 },
  { id: 'days_15_21', label: 'Week 3 · Days 15–21', title: 'Practical English in Real Life', description: 'Shopping & money, food & ordering, travel & directions, health & feelings, phone/messaging, and workplace English.', dayStart: 15, dayEnd: 21 },
  { id: 'days_22_28', label: 'Week 4 · Days 22–28', title: 'Fluency & Confidence', description: 'Present Perfect experiences, conditionals, complex sentence linking, emails, listening details, reading context, and discussions.', dayStart: 22, dayEnd: 28 },
  { id: 'days_29_30', label: 'Final Milestones · Days 29–30', title: 'Integrated Review & Final Assessment', description: 'Consolidate grammar, vocabulary, comprehension, and complete the final General English communication assessment.', dayStart: 29, dayEnd: 30 },
];

const THIRTY_DAY_DEFINITIONS: Array<{
  day: number;
  phaseId: ThirtyDayPhaseId;
  title: string;
  levelFocus: AcademyCourseLevelId;
  estimatedMinutes: number;
  skillTags: AcademySkillArea[];
  grammarTopicIds: string[];
  learningObjective: string;
}> = [
  // Week 1 — Foundations (Days 01–07)
  { day: 1, phaseId: 'days_1_7', title: 'Day 01 · Introducing Yourself & Basic Sentences', levelFocus: 'Beginner', estimatedMinutes: 20, skillTags: ['grammar', 'speaking', 'writing'], grammarTopicIds: ['en_gram_m01_t07', 'en_gram_m04_t01', 'en_gram_m01_t05'], learningObjective: 'Build clear Subject + Verb + Object sentences and introduce yourself naturally.' },
  { day: 2, phaseId: 'days_1_7', title: 'Day 02 · Everyday Vocabulary & Common Expressions', levelFocus: 'Beginner', estimatedMinutes: 20, skillTags: ['vocabulary', 'speaking', 'listening'], grammarTopicIds: ['en_gram_m02_t01', 'en_gram_m02_t08', 'en_gram_m03_t05'], learningObjective: 'Use essential daily nouns, polite expressions, and everyday greetings smoothly.' },
  { day: 3, phaseId: 'days_1_7', title: 'Day 03 · Present Simple & Daily Routines', levelFocus: 'Beginner', estimatedMinutes: 20, skillTags: ['grammar', 'speaking', 'reading'], grammarTopicIds: ['en_gram_m12_t01', 'en_gram_m05_t01', 'en_gram_m07_t04'], learningObjective: 'Describe regular habits, schedules, and truths accurately with Present Simple and frequency adverbs.' },
  { day: 4, phaseId: 'days_1_7', title: 'Day 04 · Questions, Answers & Negation', levelFocus: 'Beginner', estimatedMinutes: 20, skillTags: ['grammar', 'speaking', 'listening'], grammarTopicIds: ['en_gram_m15_t01', 'en_gram_m15_t02', 'en_gram_m15_t06'], learningObjective: 'Ask natural Yes/No and WH-questions and form clear negative statements and short answers.' },
  { day: 5, phaseId: 'days_1_7', title: 'Day 05 · Describing People, Objects & Places', levelFocus: 'Beginner', estimatedMinutes: 20, skillTags: ['vocabulary', 'grammar', 'writing'], grammarTopicIds: ['en_gram_m02_t04', 'en_gram_m06_t10', 'en_gram_m08_t02'], learningObjective: 'Use descriptive adjectives, natural word order, and place phrases to paint clear pictures.' },
  { day: 6, phaseId: 'days_1_7', title: 'Day 06 · Present Continuous & Actions Now', levelFocus: 'Beginner', estimatedMinutes: 20, skillTags: ['grammar', 'listening', 'speaking'], grammarTopicIds: ['en_gram_m12_t02', 'en_gram_m05_t02'], learningObjective: 'Express actions happening right now and distinguish them from regular habits and stative verbs.' },
  { day: 7, phaseId: 'days_1_7', title: 'Day 07 · Week 1 Revision & Assessment', levelFocus: 'Beginner', estimatedMinutes: 25, skillTags: ['grammar', 'reading', 'writing'], grammarTopicIds: ['en_gram_m01_t10', 'en_gram_m05_t17', 'en_gram_m12_t01'], learningObjective: 'Review Week 1 sentence basics, Present Simple/Continuous, questions, and core vocabulary.' },

  // Week 2 — Building Communication Skills (Days 08–14)
  { day: 8, phaseId: 'days_8_14', title: 'Day 08 · Past Simple & Experiences', levelFocus: 'Beginner', estimatedMinutes: 20, skillTags: ['grammar', 'speaking', 'writing'], grammarTopicIds: ['en_gram_m12_t05', 'en_gram_m05_t08', 'en_gram_m05_t09'], learningObjective: 'Narrate completed past events and personal memories using regular and irregular Past Simple verbs.' },
  { day: 9, phaseId: 'days_8_14', title: 'Day 09 · Future Forms & Plans', levelFocus: 'Intermediate', estimatedMinutes: 20, skillTags: ['grammar', 'speaking', 'listening'], grammarTopicIds: ['en_gram_m12_t09', 'en_gram_m12_t10'], learningObjective: 'Talk about intentions, scheduled arrangements, promises, and predictions clearly.' },
  { day: 10, phaseId: 'days_8_14', title: 'Day 10 · Articles, Pronouns & Determiners', levelFocus: 'Intermediate', estimatedMinutes: 20, skillTags: ['grammar', 'reading', 'writing'], grammarTopicIds: ['en_gram_m13_t01', 'en_gram_m13_t02', 'en_gram_m04_t02', 'en_gram_m13_t07'], learningObjective: 'Choose accurately among a/an/the/zero article, pronouns, and common quantifiers.' },
  { day: 11, phaseId: 'days_8_14', title: 'Day 11 · Prepositions & Location Expressions', levelFocus: 'Beginner', estimatedMinutes: 20, skillTags: ['grammar', 'speaking', 'listening'], grammarTopicIds: ['en_gram_m08_t01', 'en_gram_m08_t02', 'en_gram_m08_t03'], learningObjective: 'Express exact times, locations, landmarks, and movement using accurate prepositions.' },
  { day: 12, phaseId: 'days_8_14', title: 'Day 12 · Modal Verbs & Polite Requests', levelFocus: 'Intermediate', estimatedMinutes: 20, skillTags: ['grammar', 'speaking', 'writing'], grammarTopicIds: ['en_gram_m14_t02', 'en_gram_m14_t04', 'en_gram_m15_t05'], learningObjective: 'Make polite requests, offer help, and give clear advice with modal verbs and indirect phrasing.' },
  { day: 13, phaseId: 'days_8_14', title: 'Day 13 · Comparisons & Describing Differences', levelFocus: 'Intermediate', estimatedMinutes: 20, skillTags: ['grammar', 'vocabulary', 'speaking'], grammarTopicIds: ['en_gram_m06_t09', 'en_gram_m07_t10'], learningObjective: 'Compare people, choices, products, and habits clearly using comparatives, superlatives, and as...as.' },
  { day: 14, phaseId: 'days_8_14', title: 'Day 14 · Week 2 Revision & Assessment', levelFocus: 'Intermediate', estimatedMinutes: 25, skillTags: ['grammar', 'reading', 'writing'], grammarTopicIds: ['en_gram_m12_t05', 'en_gram_m13_t13', 'en_gram_m14_t14'], learningObjective: 'Consolidate Past Simple, future plans, articles, prepositions, modals, and comparisons.' },

  // Week 3 — Practical English in Real Life (Days 15–21)
  { day: 15, phaseId: 'days_15_21', title: 'Day 15 · Shopping, Money & Transactions', levelFocus: 'Beginner', estimatedMinutes: 20, skillTags: ['speaking', 'listening', 'vocabulary'], grammarTopicIds: ['en_gram_m13_t07', 'en_gram_m14_t02', 'en_gram_m03_t05'], learningObjective: 'Ask about prices, sizes, payment methods, receipts, and exchanges politely in shops.' },
  { day: 16, phaseId: 'days_15_21', title: 'Day 16 · Food, Restaurants & Ordering', levelFocus: 'Beginner', estimatedMinutes: 20, skillTags: ['speaking', 'vocabulary', 'listening'], grammarTopicIds: ['en_gram_m03_t06', 'en_gram_m14_t05', 'en_gram_m15_t05'], learningObjective: 'Order meals, customize dietary requests, handle misunderstandings, and ask for the bill naturally.' },
  { day: 17, phaseId: 'days_15_21', title: 'Day 17 · Travel, Directions & Transportation', levelFocus: 'Intermediate', estimatedMinutes: 20, skillTags: ['listening', 'speaking', 'reading'], grammarTopicIds: ['en_gram_m08_t03', 'en_gram_m11_t07', 'en_gram_m15_t02'], learningObjective: 'Understand travel announcements, ask for routes, buy tickets, and navigate airports or transit.' },
  { day: 18, phaseId: 'days_15_21', title: 'Day 18 · Health, Feelings & Everyday Problems', levelFocus: 'Intermediate', estimatedMinutes: 20, skillTags: ['vocabulary', 'speaking', 'reading'], grammarTopicIds: ['en_gram_m06_t11', 'en_gram_m14_t04', 'en_gram_m12_t03'], learningObjective: 'Describe symptoms, emotions, and daily problems clearly and ask for practical assistance.' },
  { day: 19, phaseId: 'days_15_21', title: 'Day 19 · Telephone, Messaging & Social Conversations', levelFocus: 'Intermediate', estimatedMinutes: 20, skillTags: ['speaking', 'listening', 'writing'], grammarTopicIds: ['en_gram_m01_t08', 'en_gram_m15_t04', 'en_gram_m17_t06'], learningObjective: 'Open and close calls, confirm details, take short messages, and text naturally across registers.' },
  { day: 20, phaseId: 'days_15_21', title: 'Day 20 · Workplace & Professional English', levelFocus: 'Intermediate', estimatedMinutes: 20, skillTags: ['speaking', 'writing', 'vocabulary'], grammarTopicIds: ['en_gram_m14_t06', 'en_gram_m16_t01', 'en_gram_m20_t10'], learningObjective: 'Communicate clearly in workplace updates, team discussions, deadlines, and polite collaboration.' },
  { day: 21, phaseId: 'days_15_21', title: 'Day 21 · Week 3 Revision & Assessment', levelFocus: 'Intermediate', estimatedMinutes: 25, skillTags: ['speaking', 'reading', 'grammar'], grammarTopicIds: ['en_gram_m08_t13', 'en_gram_m14_t14', 'en_gram_m15_t09'], learningObjective: 'Integrate practical real-life dialogues, functional vocabulary, and polite tone control.' },

  // Week 4 — Fluency & Confidence (Days 22–30)
  { day: 22, phaseId: 'days_22_28', title: 'Day 22 · Present Perfect & Life Experiences', levelFocus: 'Intermediate', estimatedMinutes: 22, skillTags: ['grammar', 'speaking', 'writing'], grammarTopicIds: ['en_gram_m12_t03', 'en_gram_m12_t04', 'en_gram_m08_t11'], learningObjective: 'Connect past experiences and ongoing timelines to the present using for, since, yet, and already.' },
  { day: 23, phaseId: 'days_22_28', title: 'Day 23 · Conditionals & Hypothetical Situations', levelFocus: 'Advanced', estimatedMinutes: 22, skillTags: ['grammar', 'speaking', 'writing'], grammarTopicIds: ['en_gram_m19_t02', 'en_gram_m19_t03', 'en_gram_m19_t04'], learningObjective: 'Express facts, likely plans, and imaginary scenarios smoothly with conditional structures.' },
  { day: 24, phaseId: 'days_22_28', title: 'Day 24 · Connecting Ideas & Complex Sentences', levelFocus: 'Intermediate', estimatedMinutes: 22, skillTags: ['grammar', 'writing', 'reading'], grammarTopicIds: ['en_gram_m09_t01', 'en_gram_m09_t02', 'en_gram_m11_t11', 'en_gram_m18_t05'], learningObjective: 'Join clauses logically using contrast, cause, time, and relative clauses for smoother fluency.' },
  { day: 25, phaseId: 'days_22_28', title: 'Day 25 · Paragraph & Email Writing', levelFocus: 'Intermediate', estimatedMinutes: 22, skillTags: ['writing', 'grammar', 'vocabulary'], grammarTopicIds: ['en_gram_m11_t10', 'en_gram_m11_t13', 'en_gram_m20_t08'], learningObjective: 'Plan and write well-structured paragraphs and polite emails with clear topic sentences and closings.' },
  { day: 26, phaseId: 'days_22_28', title: 'Day 26 · Listening for Meaning & Details', levelFocus: 'Intermediate', estimatedMinutes: 22, skillTags: ['listening', 'vocabulary', 'speaking'], grammarTopicIds: ['en_gram_m17_t01', 'en_gram_m15_t08', 'en_gram_m20_t03'], learningObjective: 'Capture main purpose, speaker attitude, and exact factual details in natural English speech.' },
  { day: 27, phaseId: 'days_22_28', title: 'Day 27 · Reading Comprehension & Vocabulary in Context', levelFocus: 'Intermediate', estimatedMinutes: 22, skillTags: ['reading', 'vocabulary', 'grammar'], grammarTopicIds: ['en_gram_m18_t03', 'en_gram_m20_t05', 'en_gram_m20_t07'], learningObjective: 'Identify main ideas, infer unfamiliar word meanings from context, and distinguish fact from opinion.' },
  { day: 28, phaseId: 'days_22_28', title: 'Day 28 · Speaking, Opinions & Discussion', levelFocus: 'Advanced', estimatedMinutes: 22, skillTags: ['speaking', 'listening', 'vocabulary'], grammarTopicIds: ['en_gram_m20_t04', 'en_gram_m20_t03', 'en_gram_m14_t12'], learningObjective: 'Express reasoned opinions, disagree diplomatically, and sustain natural back-and-forth discussions.' },
  { day: 29, phaseId: 'days_29_30', title: 'Day 29 · Integrated English Practice & Revision', levelFocus: 'Intermediate', estimatedMinutes: 25, skillTags: ['grammar', 'vocabulary', 'reading', 'writing'], grammarTopicIds: ['en_gram_m12_t01', 'en_gram_m16_t06', 'en_gram_m19_t07', 'en_gram_m20_t11'], learningObjective: 'Review and combine tenses, connectors, active/passive voice, and editing checks in one integrated session.' },
  { day: 30, phaseId: 'days_29_30', title: 'Day 30 · Final Course Assessment & Learning Review', levelFocus: 'Advanced', estimatedMinutes: 30, skillTags: ['grammar', 'reading', 'writing', 'speaking'], grammarTopicIds: ['en_gram_m20_t09', 'en_gram_m20_t10', 'en_gram_m20_t12'], learningObjective: 'Demonstrate all-round General English fluency across skills and set your ongoing practice plan.' },
];

export const THIRTY_DAY_PROGRAM_PLAN: ThirtyDayDayPlan[] = THIRTY_DAY_DEFINITIONS.map(def => ({
  id: `day_${String(def.day).padStart(2, '0')}`,
  dayNumber: def.day,
  phaseId: def.phaseId,
  title: def.title,
  levelFocus: def.levelFocus,
  estimatedMinutes: def.estimatedMinutes,
  skillTags: def.skillTags,
  grammarTopicIds: def.grammarTopicIds,
  learningObjective: def.learningObjective,
  unlockMode: 'open',
  isLocked: false,
  contentStatus: 'complete',
}));

/**
 * Part 11 — Future Compatibility Hooks (Architecture Prepared, NOT Active Exams)
 */
export const FUTURE_EXAM_TRACK_HOOKS: FutureExamTrackHook[] = [
  {
    id: 'ielts_academic',
    title: 'IELTS Academic Preparation Track',
    description: 'Architecture slot reserved for future Academic Writing Tasks 1–2, Reading passages, Listening sections, and Speaking Parts 1–3.',
    status: 'planned_future_phase',
    skillMapping: ['reading', 'writing', 'listening', 'speaking'],
    requiresAudioAssessment: true,
    requiresTimedMockEngine: true,
  },
  {
    id: 'ielts_general',
    title: 'IELTS General Training Preparation Track',
    description: 'Architecture slot reserved for future practical workplace reading, formal/informal letters, and essay practice.',
    status: 'planned_future_phase',
    skillMapping: ['reading', 'writing', 'listening', 'speaking'],
    requiresAudioAssessment: true,
    requiresTimedMockEngine: true,
  },
  {
    id: 'pte_academic',
    title: 'PTE Academic Preparation Track',
    description: 'Architecture slot reserved for future integrated Speaking & Writing, Read Aloud, Repeat Sentence, and Summarize Spoken Text tasks.',
    status: 'planned_future_phase',
    skillMapping: ['speaking', 'writing', 'reading', 'listening'],
    requiresAudioAssessment: true,
    requiresTimedMockEngine: true,
  },
];

export const TARGET_LANGUAGE_EXTENSIBILITY_HOOKS: TargetLanguageArchitectureHook[] = [
  { languageName: 'English', languageCode: 'en', status: 'active_primary', supportsCefrMapping: true },
  { languageName: 'Arabic', languageCode: 'ar', status: 'architecture_ready', supportsCefrMapping: true },
  { languageName: 'Spanish', languageCode: 'es', status: 'architecture_ready', supportsCefrMapping: true },
  { languageName: 'French', languageCode: 'fr', status: 'architecture_ready', supportsCefrMapping: true },
  { languageName: 'Japanese', languageCode: 'ja', status: 'architecture_ready', supportsCefrMapping: false },
];

export function getAllGrammarTopics(): GrammarTopicDefinition[] {
  return ENGLISH_GRAMMAR_MODULES.flatMap(mod => mod.topics);
}

export function findGrammarTopicById(topicId: string): {
  module: GrammarModuleDefinition;
  topic: GrammarTopicDefinition;
} | null {
  for (const mod of ENGLISH_GRAMMAR_MODULES) {
    const found = mod.topics.find(t => t.id === topicId);
    if (found) return { module: mod, topic: found };
  }
  return null;
}

export function findSkillTopicById(topicId: string): {
  module: AcademySkillModule;
  topic: AcademySkillTopic;
} | null {
  for (const mod of Object.values(ACADEMY_SKILL_MODULES)) {
    const found = mod.topics.find(t => t.id === topicId);
    if (found) return { module: mod, topic: found };
  }
  return null;
}

export function findThirtyDayPlanById(dayId: string): ThirtyDayDayPlan | null {
  return THIRTY_DAY_PROGRAM_PLAN.find(d => d.id === dayId) || null;
}
