import { AcademyLessonContentSchema } from '../../types/englishAcademy';
import { MODULE_11_PART_1_LESSONS } from './module11SentenceStructurePart1';
import { MODULE_11_PART_2_LESSONS } from './module11SentenceStructurePart2';

export const MODULE_11_LESSONS: AcademyLessonContentSchema[] = [
  ...MODULE_11_PART_1_LESSONS,
  ...MODULE_11_PART_2_LESSONS,
];
