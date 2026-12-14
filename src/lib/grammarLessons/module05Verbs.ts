import { AcademyLessonContentSchema } from '../../types/englishAcademy';
import { MODULE_05_PART_1_LESSONS } from './module05VerbsPart1';
import { MODULE_05_PART_2_LESSONS } from './module05VerbsPart2';

export const MODULE_05_LESSONS: AcademyLessonContentSchema[] = [
  ...MODULE_05_PART_1_LESSONS,
  ...MODULE_05_PART_2_LESSONS,
];
