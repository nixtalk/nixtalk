import { AcademyLessonContentSchema } from '../../types/englishAcademy';
import { MODULE_01_LESSONS } from './module01IntroGrammar';
import { MODULE_02_LESSONS } from './module02PartsOfSpeech';
import { MODULE_03_LESSONS } from './module03Nouns';
import { MODULE_04_LESSONS } from './module04Pronouns';
import { MODULE_05_LESSONS } from './module05Verbs';
import { MODULE_06_LESSONS } from './module06Adjectives';
import { MODULE_07_LESSONS } from './module07Adverbs';
import { MODULE_08_LESSONS } from './module08Prepositions';
import { MODULE_09_LESSONS } from './module09Conjunctions';
import { MODULE_10_LESSONS } from './module10Interjections';
import { MODULE_11_LESSONS } from './module11SentenceStructure';
import { MODULE_12_LESSONS } from './module12Tenses';
import { MODULE_13_LESSONS } from './module13ArticlesDeterminers';
import { MODULE_14_LESSONS } from './module14Modals';
import { MODULE_15_LESSONS } from './module15QuestionsNegation';
import { MODULE_16_LESSONS } from './module16Voice';
import { MODULE_17_LESSONS } from './module17ReportedSpeech';
import { MODULE_18_LESSONS } from './module18ClausesPhrases';
import { MODULE_19_LESSONS } from './module19Conditionals';
import { MODULE_20_LESSONS } from './module20AdvancedEnglish';

export { MODULE_01_LESSONS } from './module01IntroGrammar';
export { MODULE_02_LESSONS } from './module02PartsOfSpeech';
export { MODULE_03_LESSONS } from './module03Nouns';
export { MODULE_04_LESSONS } from './module04Pronouns';
export { MODULE_05_LESSONS } from './module05Verbs';
export { MODULE_06_LESSONS } from './module06Adjectives';
export { MODULE_07_LESSONS } from './module07Adverbs';
export { MODULE_08_LESSONS } from './module08Prepositions';
export { MODULE_09_LESSONS } from './module09Conjunctions';
export { MODULE_10_LESSONS } from './module10Interjections';
export { MODULE_11_LESSONS } from './module11SentenceStructure';
export { MODULE_12_LESSONS } from './module12Tenses';
export { MODULE_13_LESSONS } from './module13ArticlesDeterminers';
export { MODULE_14_LESSONS } from './module14Modals';
export { MODULE_15_LESSONS } from './module15QuestionsNegation';
export { MODULE_16_LESSONS } from './module16Voice';
export { MODULE_17_LESSONS } from './module17ReportedSpeech';
export { MODULE_18_LESSONS } from './module18ClausesPhrases';
export { MODULE_19_LESSONS } from './module19Conditionals';
export { MODULE_20_LESSONS } from './module20AdvancedEnglish';

export const ALL_MODULES_01_TO_05_LESSONS: AcademyLessonContentSchema[] = [
  ...MODULE_01_LESSONS,
  ...MODULE_02_LESSONS,
  ...MODULE_03_LESSONS,
  ...MODULE_04_LESSONS,
  ...MODULE_05_LESSONS,
];

export const ALL_AUTHORED_GRAMMAR_LESSONS: AcademyLessonContentSchema[] = [
  ...ALL_MODULES_01_TO_05_LESSONS,
  ...MODULE_06_LESSONS,
  ...MODULE_07_LESSONS,
  ...MODULE_08_LESSONS,
  ...MODULE_09_LESSONS,
  ...MODULE_10_LESSONS,
  ...MODULE_11_LESSONS,
  ...MODULE_12_LESSONS,
  ...MODULE_13_LESSONS,
  ...MODULE_14_LESSONS,
  ...MODULE_15_LESSONS,
  ...MODULE_16_LESSONS,
  ...MODULE_17_LESSONS,
  ...MODULE_18_LESSONS,
  ...MODULE_19_LESSONS,
  ...MODULE_20_LESSONS,
];

export const AUTHORED_GRAMMAR_LESSONS_BY_ID: Record<string, AcademyLessonContentSchema> =
  Object.fromEntries(ALL_AUTHORED_GRAMMAR_LESSONS.map(lesson => [lesson.id, lesson]));

export function getAuthoredGrammarLessonById(
  topicId: string
): AcademyLessonContentSchema | undefined {
  return AUTHORED_GRAMMAR_LESSONS_BY_ID[topicId];
}
