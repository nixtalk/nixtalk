import { AcademyLessonContentSchema } from '../../types/englishAcademy';
import { MODULE_13_PART_1_LESSONS } from './module13ArticlesPart1';
import { MODULE_13_PART_2_LESSONS } from './module13ArticlesPart2';

export const MODULE_13_LESSONS: AcademyLessonContentSchema[] = [
  ...MODULE_13_PART_1_LESSONS,
  ...MODULE_13_PART_2_LESSONS,
];
