import { AcademySkillLessonContent } from '../../types/englishAcademy';
import { SPEAKING_SKILL_LESSONS } from './speakingLessons';
import { WRITING_SKILL_LESSONS } from './writingLessons';
import { LISTENING_SKILL_LESSONS } from './listeningLessons';
import { READING_SKILL_LESSONS } from './readingLessons';
export {
  VOCABULARY_BUILDER_CATEGORIES,
  VOCABULARY_BUILDER_ENTRIES,
  getVocabularyEntriesForCategory,
} from './vocabularyCatalog';

export const ALL_SKILL_LESSONS: Record<string, AcademySkillLessonContent> = {
  ...SPEAKING_SKILL_LESSONS,
  ...WRITING_SKILL_LESSONS,
  ...LISTENING_SKILL_LESSONS,
  ...READING_SKILL_LESSONS,
};

export function getSkillLessonContent(topicId: string): AcademySkillLessonContent | null {
  return ALL_SKILL_LESSONS[topicId] ?? null;
}

export {
  SPEAKING_SKILL_LESSONS,
  WRITING_SKILL_LESSONS,
  LISTENING_SKILL_LESSONS,
  READING_SKILL_LESSONS,
};
