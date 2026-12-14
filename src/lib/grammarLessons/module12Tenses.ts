import { AcademyLessonContentSchema } from '../../types/englishAcademy';
import { MODULE_12_PART_1_LESSONS } from './module12TensesPart1';
import { MODULE_12_PART_2_LESSONS } from './module12TensesPart2';

export const MODULE_12_LESSONS: AcademyLessonContentSchema[] = [
  ...MODULE_12_PART_1_LESSONS,
  ...MODULE_12_PART_2_LESSONS,
];
