/**
 * NixTalk English Learning Academy — Architecture & Curriculum Type Definitions
 * Phase 1: Foundational Course Architecture, Grammar Curriculum (Modules 01-20),
 * Skill Curricula, 30-Day Programme Architecture, and Future Exam/Language Hooks.
 */

export type AcademyCourseLevelId = 'Beginner' | 'Intermediate' | 'Advanced';

export type AcademyCefrReference = 'A1-A2' | 'B1-B2' | 'C1-C2';

export type AcademyDestinationId =
  | 'grammar'
  | 'vocabulary'
  | 'speaking'
  | 'writing'
  | 'listening'
  | 'reading'
  | 'program_30_day'
  | 'progress';

export type AcademySkillArea =
  | 'grammar'
  | 'vocabulary'
  | 'speaking'
  | 'writing'
  | 'listening'
  | 'reading'
  | 'program_30_day'
  | 'interactive_practice'
  | 'exam_prep';

export type AcademyCurriculumTrackType =
  | 'general_english'
  | 'grammar'
  | 'vocabulary'
  | 'speaking'
  | 'writing'
  | 'listening'
  | 'reading'
  | 'program_30_day'
  | 'interactive_practice'
  | 'exam_prep'
  | 'ielts_academic'
  | 'ielts_general'
  | 'pte_academic';

export type LessonContentReadinessStatus =
  | 'complete'
  | 'worked_blueprint'
  | 'schema_ready';

export interface AcademyCourseLevelMeta {
  id: AcademyCourseLevelId;
  title: string;
  cefrReference: AcademyCefrReference;
  cefrDisplay: string;
  legacyLearnLevel: 'Beginner (A1-A2)' | 'Intermediate (B1-B2)' | 'Advanced (C1-C2)';
  shortDescription: string;
  cefrDisclaimer: string;
}

export interface AcademyDestinationMeta {
  id: AcademyDestinationId;
  title: string;
  subtitle: string;
  badgeLabel: string;
  totalItemsLabel: string;
  courseId: string;
  skillArea: AcademySkillArea | 'overview';
}

/**
 * Part 4.2 — Module 02 (Parts of Speech) Required Structural Capabilities
 */
export interface PartsOfSpeechFieldSupport {
  definition: boolean;
  simpleExplanation: boolean;
  preferredLanguageExplanation: boolean;
  typesAndClassifications: boolean;
  examples: boolean;
  completeSentenceExamples: boolean;
  commonMistakes: boolean;
  practicalUsage: boolean;
  revisionExercises: boolean;
  quizIntegration: boolean;
}

/**
 * Part 4.12 — Module 12 (English Tenses) Required Structural Capabilities
 */
export interface TenseStructureFieldSupport {
  definition: boolean;
  usageSituations: boolean;
  sentenceFormula: boolean;
  affirmativeStructure: boolean;
  negativeStructure: boolean;
  interrogativeStructure: boolean;
  whQuestionStructure: boolean;
  clearExamples: boolean;
  preferredLanguageTranslation: boolean;
  timeExpressions: boolean;
  commonLearnerMistakes: boolean;
  tenseComparison: boolean;
  exercises: boolean;
}

export interface TenseFormulaBlueprint {
  affirmative: string;
  negative: string;
  interrogative: string;
  whQuestion: string;
  timeExpressions: string[];
  comparisonNote: string;
}

/**
 * Part 7 — Reusable 18-Section Lesson Content Schema
 */
export interface LessonRuleItem {
  ruleTitle: string;
  pattern?: string;
  explanation: string;
  examples?: string[];
}

export interface LessonLevelAdaptation {
  focus: string;
  explanation: string;
  keyRules: string[];
  examples: string[];
}

export interface LessonSameWordMultiFunctionItem {
  word: string;
  role: string;
  sentence: string;
  explanation: string;
}

export interface LessonComparisonTable {
  columns: [string, string, string];
  rows: Array<[string, string, string]>;
}

export interface LessonComparisonItem {
  relatedConcept: string;
  differenceSummary: string;
  contrastExampleA: string;
  contrastExampleB: string;
}

export interface LessonMistakeItem {
  incorrect: string;
  correct: string;
  why: string;
}

export interface LessonExampleSentenceItem {
  english: string;
  usageContext?: string;
  highlightFocus?: string;
  sentenceType?:
    | 'affirmative'
    | 'negative'
    | 'interrogative'
    | 'exclamatory'
    | 'imperative'
    | 'general';
  whyCorrect?: string;
}

export interface LessonGuidedPracticePrompt {
  id: string;
  instruction: string;
  prompt: string;
  modelAnswer: string;
}

export interface LessonInteractiveExerciseSpec {
  id: string;
  type:
    | 'multiple_choice'
    | 'fill_in_blank'
    | 'sentence_correction'
    | 'identify_form'
    | 'reorder_words'
    | 'speaking_prompt'
    | 'writing_prompt';
  prompt: string;
  options?: string[];
  correctAnswer?: string;
  acceptableAnswers?: string[];
  hint?: string;
  explanation?: string;
}

export interface LessonQuizQuestionSpec {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface AcademyLessonContentSchema {
  id: string;
  title: string;
  learningObjectives: string[];
  difficultyLevel: AcademyCourseLevelId;
  cefrReference: AcademyCefrReference;
  estimatedStudyTimeMinutes: number;
  introduction: string;
  definition: string;
  detailedEnglishExplanation: string;
  rulesAndStructures?: LessonRuleItem[];
  levelAdaptations?: Record<AcademyCourseLevelId, LessonLevelAdaptation>;
  sameWordMultiFunctionExamples?: LessonSameWordMultiFunctionItem[];
  comparisonTable?: LessonComparisonTable;
  preferredLanguageExplanationSupport: {
    translationMode: 'dynamic_inline_toggle';
    preservesOriginalEnglish: true;
    suggestedClarificationNotes: string;
  };
  examples: string[];
  exampleSentences: LessonExampleSentenceItem[];
  realLifeUsage: string[];
  comparisonWithRelatedConcepts: LessonComparisonItem[];
  commonMistakes: LessonMistakeItem[];
  guidedPractice: LessonGuidedPracticePrompt[];
  interactiveExercises: LessonInteractiveExerciseSpec[];
  quiz: LessonQuizQuestionSpec[];
  summary: string;
  completionStatusSupported: ('not_started' | 'in_progress' | 'completed')[];
  tenseFormula?: TenseFormulaBlueprint;
  partsOfSpeechClassifications?: string[];
}

export interface GrammarTopicDefinition {
  id: string;
  moduleId: string;
  order: number;
  title: string;
  level: AcademyCourseLevelId;
  cefrReference: AcademyCefrReference;
  estimatedMinutes: number;
  objectiveSummary: string;
  contentStatus: LessonContentReadinessStatus;
  relatedTopicIds?: string[];
  partsOfSpeechSupport?: PartsOfSpeechFieldSupport;
  tenseSupport?: TenseStructureFieldSupport;
  workedSchema?: AcademyLessonContentSchema;
}

export interface GrammarModuleDefinition {
  id: string;
  moduleNumber: number;
  title: string;
  shortTitle: string;
  description: string;
  recommendedLevels: AcademyCourseLevelId[];
  cefrSpan: string;
  topics: GrammarTopicDefinition[];
  recommendedAdditions?: string[];
}

/**
 * Part 5.1 — Vocabulary Builder (13 Categories + Rich Entry Schema)
 */
export interface AcademyVocabularyCategory {
  id: string;
  order: number;
  title: string;
  description: string;
  levelFocus: AcademyCourseLevelId[];
  sampleKeywords: string[];
}

export interface AcademyVocabularyEntrySchema {
  id: string;
  word: string;
  categoryId: string;
  partOfSpeech: string;
  simpleDefinition: string;
  explanationLanguageMeaningHint: string;
  pronunciationGuide: string;
  exampleSentences: string[];
  commonCollocations: string[];
  synonyms: string[];
  antonyms: string[];
  commonMistakeNote: string;
  usageNote?: string;
  dialogue?: Array<{ speaker: string; text: string }>;
  level: AcademyCourseLevelId;
  cefrReference: AcademyCefrReference;
}

/**
 * Part 5.2 – 5.5 — Speaking, Writing, Listening, Reading Skill Topics
 */
export interface SkillDialogueLine {
  speaker: string;
  text: string;
  note?: string;
}

export interface SkillVocabularyHighlight {
  word: string;
  partOfSpeech: string;
  pronunciationGuide?: string;
  meaning: string;
  example: string;
}

export interface SkillCourseLevelContent {
  level: AcademyCourseLevelId;
  cefrReference: AcademyCefrReference;
  focus: string;
  explanation: string;
  keyStrategies: string[];
  usefulExpressions: Array<{
    expression: string;
    meaning: string;
    example: string;
  }>;
  examples: LessonExampleSentenceItem[];
  dialogue?: {
    title: string;
    setting: string;
    lines: SkillDialogueLine[];
  };
  audioScript?: {
    title: string;
    speakerContext: string;
    scriptLines: SkillDialogueLine[];
  };
  readingPassage?: {
    title: string;
    textType: string;
    paragraphs: string[];
  };
  writingTask?: {
    title: string;
    activityType: ThirtyDayWritingActivityType;
    instruction: string;
    structureGuide: string[];
    checklist: string[];
    modelAnswer: string;
    improvementNotes: string[];
  };
  speakingChallenge?: {
    prompt: string;
    followUpPrompt: string;
    targetPhrase: string;
    sampleResponse: string;
    pronunciationFocus: string;
  };
  guidedPractice: LessonGuidedPracticePrompt[];
  commonMistakes: LessonMistakeItem[];
}

export interface AcademySkillLessonContent {
  topicId: string;
  skillArea: 'speaking' | 'writing' | 'listening' | 'reading';
  title: string;
  objectives: string[];
  introduction: string;
  keyVocabulary: SkillVocabularyHighlight[];
  levelVariants: Record<AcademyCourseLevelId, SkillCourseLevelContent>;
  interactiveExercises: LessonInteractiveExerciseSpec[];
  quiz: LessonQuizQuestionSpec[];
  relatedGrammarTopicIds: string[];
  summary: string;
}

export interface AcademySkillTopic {
  id: string;
  skillArea: 'speaking' | 'writing' | 'listening' | 'reading';
  order: number;
  title: string;
  level: AcademyCourseLevelId;
  cefrReference: AcademyCefrReference;
  estimatedMinutes: number;
  objectiveSummary: string;
  practicalFocus: string;
  contentStatus: LessonContentReadinessStatus;
  supportsWritingEvaluator?: boolean;
  supportsSpeechPractice?: boolean;
}

export interface AcademySkillModule {
  id: 'speaking' | 'writing' | 'listening' | 'reading';
  courseId: string;
  title: string;
  subtitle: string;
  description: string;
  topics: AcademySkillTopic[];
}

/**
 * IELTS & PTE Academic Separate Exam Preparation Types
 */
export type ExamTrackId = 'ielts_academic' | 'ielts_general' | 'pte_academic';

export type ExamSkillSectionId =
  | 'listening'
  | 'reading'
  | 'writing'
  | 'speaking'
  | 'speaking_writing';

export type ExamObjectiveQuestionType =
  | 'multiple_choice'
  | 'true_false_not_given'
  | 'fill_in_blank'
  | 'matching_headings'
  | 'dropdown_fill_blanks'
  | 'multiple_choice_multi'
  | 'reorder_paragraphs'
  | 'highlight_incorrect_words'
  | 'write_from_dictation'
  | 'short_answer';

export interface ExamObjectiveQuestion {
  id: string;
  questionType: ExamObjectiveQuestionType;
  prompt: string;
  options?: string[];
  /** Used for dropdown fill-in-the-blanks or drag/type blanks */
  blanks?: Array<{
    blankId: string;
    label: string;
    options?: string[];
    correctAnswer: string;
    acceptableAnswers?: string[];
  }>;
  /** Used for reorder_paragraphs (shuffled items) and highlight_incorrect_words (word tokens) */
  items?: string[];
  correctAnswer?: string;
  acceptableAnswers?: string[];
  correctAnswers?: string[];
  negativeMarking?: boolean;
  explanation: string;
}

export type ExamStageId =
  | 'orientation'
  | 'foundations'
  | 'techniques'
  | 'intensive'
  | 'mock_exam';

export type ExamPrepTimelineId = 'intensive_2w' | 'standard_4w' | 'extended_8w';

export interface ExamStageDefinition {
  id: ExamStageId;
  stageNumber: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  recommendedFocus: string[];
}

export interface ExamTeacherContext {
  trackId: ExamTrackId;
  trackTitle: string;
  stageId?: ExamStageId;
  stageTitle?: string;
  section?: ExamSkillSectionId;
  taskId?: string;
  taskTitle?: string;
  taskTypeLabel?: string;
  rubricCriteria?: string[];
}

export interface ExamPrepBridgeRecommendation {
  id: string;
  title: string;
  reason: string;
  sourceSignal: string;
  actionLabel: string;
  destination: 'grammar' | 'vocabulary' | 'drill_studio' | 'writing_evaluator' | 'skill';
  topicId?: string;
  skillArea?: AcademySkillArea;
}

export interface ExamPracticeTask {
  id: string;
  trackId: ExamTrackId;
  stageId?: ExamStageId;
  section: ExamSkillSectionId;
  taskTypeLabel: string;
  title: string;
  officialTimingNote: string;
  timedSeconds: number;
  prepSeconds?: number;
  difficultyNote: string;
  instructions: string;
  isDiagnostic?: boolean;
  isMockExam?: boolean;
  foundationGrammarTopicIds?: string[];
  foundationSkillArea?: AcademySkillArea;
  strategyChecklist?: string[];
  /** Reading passage, writing visual/data table, or situational prompt */
  passageTitle?: string;
  passageParagraphs?: string[];
  visualDataSummary?: {
    caption: string;
    headers: string[];
    rows: string[][];
    chartBars?: Array<{ label: string; value: number; unit?: string }>;
  };
  /** Browser TTS preview script for listening / retell lecture / repeat sentence / group discussion */
  audioScript?: {
    contextLabel: string;
    speakers: Array<{ speaker: string; text: string }>;
  };
  questions?: ExamObjectiveQuestion[];
  productivePrompt?: {
    mode: 'writing' | 'speaking';
    promptText: string;
    minWords?: number;
    maxWords?: number;
    targetPhraseToSpeak?: string;
    cueCardBullets?: string[];
    rubricCriteria: string[];
    modelAnswer: string;
    examinerNotes: string[];
  };
}

export interface ExamTrackDefinition {
  id: ExamTrackId;
  title: string;
  shortTitle: string;
  badgeLabel: string;
  scaleLabel: string;
  totalExamTime: string;
  officialSourceSummary: string;
  scoringDisclaimer: string;
  differenceHighlight: string;
  commonPitfalls: string[];
  stages: ExamStageDefinition[];
  sections: Array<{
    id: ExamSkillSectionId;
    title: string;
    timingSummary: string;
    taskTypesSummary: string[];
  }>;
  tasks: ExamPracticeTask[];
}

/**
 * Part 8 — 30-Day English Programme Architecture
 */
export type ThirtyDayPhaseId =
  | 'days_1_7'
  | 'days_8_14'
  | 'days_15_21'
  | 'days_22_28'
  | 'days_29_30';

export interface ThirtyDayPhaseMeta {
  id: ThirtyDayPhaseId;
  label: string;
  title: string;
  description: string;
  dayStart: number;
  dayEnd: number;
}

export interface ThirtyDayDayPlan {
  id: string;
  dayNumber: number;
  phaseId: ThirtyDayPhaseId;
  title: string;
  levelFocus: AcademyCourseLevelId;
  estimatedMinutes: number;
  skillTags: AcademySkillArea[];
  grammarTopicIds: string[];
  learningObjective: string;
  unlockMode: 'open' | 'sequential';
  isLocked: false; // Strictly open access per Part 8 spec
  contentStatus: LessonContentReadinessStatus;
}

export type ThirtyDayWritingActivityType =
  | 'sentence'
  | 'paragraph'
  | 'journal'
  | 'descriptive'
  | 'email'
  | 'essay'
  | 'grammar_correction';

export interface ThirtyDayVocabularyItem {
  id: string;
  word: string;
  partOfSpeech: string;
  pronunciationGuide?: string;
  meaning: string;
  example: string;
  collocation?: string;
}

export interface ThirtyDayPhraseItem {
  id: string;
  phrase: string;
  meaning: string;
  whenToUse: string;
  example: string;
}

export interface ThirtyDayDialogueLine {
  speaker: string;
  text: string;
  note?: string;
}

export interface ThirtyDayAudioQuestion {
  id: string;
  focus: 'main_idea' | 'detail' | 'vocabulary';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ThirtyDayReadingQuestion {
  id: string;
  focus: 'vocabulary_in_context' | 'main_idea' | 'detail' | 'inference';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ThirtyDayInteractiveExercise {
  id: string;
  type:
    | 'multiple_choice'
    | 'fill_in_blank'
    | 'sentence_correction'
    | 'reorder_words'
    | 'identify_form'
    | 'matching'
    | 'dialogue_completion'
    | 'short_writing';
  prompt: string;
  options?: string[];
  matchingPairs?: Array<{ left: string; right: string }>;
  correctAnswer?: string;
  acceptableAnswers?: string[];
  hint: string;
  explanation: string;
}

export interface ThirtyDayLevelLessonContent {
  level: AcademyCourseLevelId;
  cefrReference: AcademyCefrReference;
  title: string;
  subtitle: string;
  introduction: string;
  learningObjectives: string[];
  estimatedMinutes: number;
  mainExplanation: {
    whatItMeans: string;
    whenUsed: string;
    howItWorks: string;
    correctVsIncorrect: LessonMistakeItem[];
    whyMistakesHappen: string;
    comparisons: LessonComparisonItem[];
    everydayUsageNotes: string[];
  };
  grammarFocusSummary: string;
  grammarRules: LessonRuleItem[];
  vocabularyList: ThirtyDayVocabularyItem[];
  usefulPhrases: ThirtyDayPhraseItem[];
  dialogue: {
    title: string;
    setting: string;
    lines: ThirtyDayDialogueLine[];
  };
  speakingActivity: {
    title: string;
    instruction: string;
    targetPhrase: string;
    followUpPrompt: string;
    sampleResponse: string;
    pronunciationTip: string;
  };
  listeningActivity: {
    title: string;
    speakerContext: string;
    scriptLines: Array<{ speaker: string; text: string }>;
    questions: ThirtyDayAudioQuestion[];
  };
  readingPassage: {
    title: string;
    textType: string;
    paragraphs: string[];
  };
  readingQuestions: ThirtyDayReadingQuestion[];
  writingActivity: {
    title: string;
    activityType: ThirtyDayWritingActivityType;
    instruction: string;
    starterTemplate: string;
    targetWordCount: string;
    checklist: string[];
    sampleResponse: string;
  };
  guidedPractice: LessonGuidedPracticePrompt[];
  interactiveExercises: ThirtyDayInteractiveExercise[];
  dailyQuiz: LessonQuizQuestionSpec[];
  commonMistakes: LessonMistakeItem[];
  revisionSummary: string;
  dailyChallenge: {
    title: string;
    task: string;
    successTip: string;
  };
  completionCriteria: string[];
}

export interface ThirtyDayFullDayContent {
  dayNumber: number;
  dayId: string;
  weekLabel: string;
  weekTheme: string;
  levels: Record<AcademyCourseLevelId, ThirtyDayLevelLessonContent>;
}


/**
 * Part 11 — Future Compatibility Hooks (NOT full implementations yet)
 */
export interface FutureExamTrackHook {
  id: 'ielts_academic' | 'ielts_general' | 'pte_academic';
  title: string;
  description: string;
  status: 'planned_future_phase';
  skillMapping: AcademySkillArea[];
  requiresAudioAssessment: boolean;
  requiresTimedMockEngine: boolean;
}

export interface TargetLanguageArchitectureHook {
  languageName: string;
  languageCode: string;
  status: 'active_primary' | 'architecture_ready';
  supportsCefrMapping: boolean;
}

/**
 * Part 9 — Unified User Progress Model (maps cleanly to users/{userId}/courseProgress)
 */
export interface AcademyProgressRecord {
  courseId: string;
  lessonId: string;
  moduleId?: string;
  skillArea?: AcademySkillArea;
  level?: AcademyCourseLevelId;
  trackType?: AcademyCurriculumTrackType;
  status: 'not_started' | 'in_progress' | 'completed';
  score?: number;
  targetLanguageCode?: string;
  nativeLanguageCode?: string;
  lastAccessedAt?: string;
  completedAt?: any;
  updatedAt?: any;
}

export interface AcademyModuleProgressStat {
  moduleId: string;
  moduleNumber: number;
  title: string;
  completedCount: number;
  inProgressCount: number;
  totalCount: number;
  completionPercent: number;
}

export interface AcademyProgressSummary {
  grammarCompleted: number;
  grammarTotal: number;
  grammarPercent: number;
  grammarModules: AcademyModuleProgressStat[];
  speakingCompleted: number;
  speakingTotal: number;
  writingCompleted: number;
  writingTotal: number;
  listeningCompleted: number;
  listeningTotal: number;
  readingCompleted: number;
  readingTotal: number;
  thirtyDayCompleted: number;
  thirtyDayTotal: number;
  thirtyDayPercent: number;
  totalAcademyCompleted: number;
  totalAcademyItems: number;
  lastAccessedItem: {
    courseId: string;
    lessonId: string;
    title: string;
    destination: AcademyDestinationId;
    moduleId?: string;
    lastAccessedAt?: string;
    programmeLabel?: string;
    level?: AcademyCourseLevelId;
    cefrReference?: AcademyCefrReference;
    estimatedMinutes?: number;
    status?: 'not_started' | 'in_progress' | 'completed';
    lessonIndexLabel?: string;
    moduleProgressCompleted?: number;
    moduleProgressTotal?: number;
  } | null;
}

export type UnifiedSkillSectionId =
  | 'grammar'
  | 'vocabulary'
  | 'speaking'
  | 'listening'
  | 'reading'
  | 'writing'
  | 'interactive_practice'
  | 'program_30_day'
  | 'ai_teacher';

export interface UnifiedDashboardSkillSection {
  id: UnifiedSkillSectionId;
  title: string;
  completedCount: number;
  inProgressCount: number;
  totalCount: number | null;
  completionPercent: number | null;
  recentPerformanceLabel: string;
  hasEnoughData: boolean;
  revisionFocus: string;
  recommendedActionLabel: string;
  recommendedDestination: 'grammar' | 'vocabulary' | 'speaking' | 'listening' | 'reading' | 'writing' | 'interactive_practice' | 'program_30_day' | 'ai_teacher';
  recommendedTopicId?: string;
}

export interface UnifiedQuizHistoryItem {
  id: string;
  quizName: string;
  dateIso: string;
  dateLabel: string;
  topicOrModule: string;
  skillArea: string;
  scorePercent: number;
  correctCount: number;
  incorrectCount: number;
  totalQuestions: number;
  bestScorePercent: number;
  attemptsCount: number;
  isEstimatedExamPractice?: boolean;
  action?: {
    destination: 'grammar' | 'speaking' | 'writing' | 'listening' | 'reading' | 'program_30_day' | 'interactive_practice' | 'exam_prep';
    topicId?: string;
    dayNumber?: number;
    examTrackId?: ExamTrackId;
  };
}

export interface UnifiedRecentActivityItem {
  id: string;
  timestampMs: number;
  dateLabel: string;
  category: 'lesson' | 'quiz' | 'writing' | 'speaking' | 'coach' | 'exam';
  title: string;
  detail: string;
  isEstimatedExamPractice?: boolean;
}

export interface UnifiedExamTrackSummary {
  trackId: ExamTrackId;
  title: string;
  tasksCompleted: number;
  totalTasks: number;
  stagesCompleted: number;
  totalStages: number;
  practiceAttempts: number;
  mockAttemptsCount: number;
  latestPracticeScore: number | null;
  bestPracticeScore: number | null;
  latestWritingFeedbackSummary: string | null;
  sectionStats: Array<{
    sectionId: ExamSkillSectionId;
    completed: number;
    total: number;
    bestScore: number | null;
  }>;
  recommendedFoundationTopicIds: string[];
}

export interface UnifiedLearningDashboard {
  hasAnyData: boolean;
  overall: {
    lessonsCompleted: number;
    lessonsInProgress: number;
    totalLessonsAvailable: number;
    grammarTopicsCompleted: number;
    grammarTopicsTotal: number;
    grammarModulesCompleted: number;
    grammarModulesTotal: number;
    thirtyDayCompleted: number;
    thirtyDayTotal: number;
    vocabTotal: number;
    vocabMastered: number;
    vocabReviewed: number;
    vocabDueCount: number;
    quizAttemptsCount: number;
    averageQuizScore: number | null;
    bestQuizScore: number | null;
    activeStreakDays: number;
    measuredMinutes: number;
    selectedLevel: string;
  };
  skillSections: UnifiedDashboardSkillSection[];
  quizHistory: UnifiedQuizHistoryItem[];
  adaptiveSummary: {
    strengths: string[];
    weaknesses: string[];
    improvements: string[];
    hasEnoughDataForAnalysis: boolean;
  };
  recentActivity: UnifiedRecentActivityItem[];
  examPrep: {
    hasAnyExamData: boolean;
    totalExamAttempts: number;
    tracks: UnifiedExamTrackSummary[];
    disclaimer: string;
  };
}
