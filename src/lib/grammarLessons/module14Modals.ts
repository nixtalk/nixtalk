import { AcademyLessonContentSchema } from '../../types/englishAcademy';
import { MODULE_14_PART_1_LESSONS } from './module14ModalsPart1';
import { MODULE_14_PART_2_LESSONS } from './module14ModalsPart2';

export const MODULE_14_LESSONS: AcademyLessonContentSchema[] = [
  ...MODULE_14_PART_1_LESSONS,
  ...MODULE_14_PART_2_LESSONS,
];
