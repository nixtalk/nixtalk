import { AcademyLessonContentSchema } from '../../types/englishAcademy';
import { MODULE_20_PART_1_LESSONS } from './module20AdvancedPart1';
import { MODULE_20_PART_2_LESSONS } from './module20AdvancedPart2';

export const MODULE_20_LESSONS: AcademyLessonContentSchema[] = [
  ...MODULE_20_PART_1_LESSONS,
  ...MODULE_20_PART_2_LESSONS,
];
