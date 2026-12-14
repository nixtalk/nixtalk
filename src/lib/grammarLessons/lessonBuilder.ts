import {
  AcademyCefrReference,
  AcademyCourseLevelId,
  AcademyLessonContentSchema,
  LessonComparisonItem,
  LessonComparisonTable,
  LessonExampleSentenceItem,
  LessonGuidedPracticePrompt,
  LessonInteractiveExerciseSpec,
  LessonLevelAdaptation,
  LessonMistakeItem,
  LessonQuizQuestionSpec,
  LessonRuleItem,
  LessonSameWordMultiFunctionItem,
  TenseFormulaBlueprint,
} from '../../types/englishAcademy';

export interface AuthoredGrammarLessonInput {
  id: string;
  title: string;
  difficultyLevel: AcademyCourseLevelId;
  cefrReference: AcademyCefrReference;
  estimatedStudyTimeMinutes: number;
  learningObjectives: string[];
  introduction: string;
  definition: string;
  detailedEnglishExplanation: string;
  rulesAndStructures: LessonRuleItem[];
  levelAdaptations: Record<AcademyCourseLevelId, LessonLevelAdaptation>;
  examples: string[];
  exampleSentences: LessonExampleSentenceItem[];
  realLifeUsage: string[];
  comparisonWithRelatedConcepts: LessonComparisonItem[];
  comparisonTable?: LessonComparisonTable;
  commonMistakes: LessonMistakeItem[];
  guidedPractice: LessonGuidedPracticePrompt[];
  interactiveExercises: LessonInteractiveExerciseSpec[];
  quiz: LessonQuizQuestionSpec[];
  summary: string;
  partsOfSpeechClassifications?: string[];
  sameWordMultiFunctionExamples?: LessonSameWordMultiFunctionItem[];
  tenseFormula?: TenseFormulaBlueprint;
  clarificationNote?: string;
}

export function buildGrammarLesson(input: AuthoredGrammarLessonInput): AcademyLessonContentSchema {
  return {
    id: input.id,
    title: input.title,
    learningObjectives: input.learningObjectives,
    difficultyLevel: input.difficultyLevel,
    cefrReference: input.cefrReference,
    estimatedStudyTimeMinutes: input.estimatedStudyTimeMinutes,
    introduction: input.introduction,
    definition: input.definition,
    detailedEnglishExplanation: input.detailedEnglishExplanation,
    rulesAndStructures: input.rulesAndStructures,
    levelAdaptations: input.levelAdaptations,
    ...(input.sameWordMultiFunctionExamples
      ? { sameWordMultiFunctionExamples: input.sameWordMultiFunctionExamples }
      : {}),
    ...(input.comparisonTable ? { comparisonTable: input.comparisonTable } : {}),
    ...(input.partsOfSpeechClassifications
      ? { partsOfSpeechClassifications: input.partsOfSpeechClassifications }
      : {}),
    ...(input.tenseFormula ? { tenseFormula: input.tenseFormula } : {}),
    preferredLanguageExplanationSupport: {
      translationMode: 'dynamic_inline_toggle',
      preservesOriginalEnglish: true,
      suggestedClarificationNotes:
        input.clarificationNote ||
        'Use "Show Translation" below any English explanation, rule, or example to read it in your selected explanation language while preserving the original English grammar terms.',
    },
    examples: input.examples,
    exampleSentences: input.exampleSentences,
    realLifeUsage: input.realLifeUsage,
    comparisonWithRelatedConcepts: input.comparisonWithRelatedConcepts,
    commonMistakes: input.commonMistakes,
    guidedPractice: input.guidedPractice,
    interactiveExercises: input.interactiveExercises,
    quiz: input.quiz,
    summary: input.summary,
    completionStatusSupported: ['not_started', 'in_progress', 'completed'],
  };
}
