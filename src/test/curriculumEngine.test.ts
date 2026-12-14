import { describe, it, expect, beforeEach, vi } from 'vitest';
import { getCoursesForTargetLanguage, getLocalizedText, CURATED_COURSES } from '../lib/courseCatalogData';
import { getLanguageCode } from '../lib/languageUtils';

describe('Curriculum Engine', () => {
  it('should strictly filter courses by target language', () => {
    // English
    const englishCourses = getCoursesForTargetLanguage('en');
    expect(englishCourses.length).toBeGreaterThan(0);
    englishCourses.forEach(c => {
      const langCode = c.languageCode || getLanguageCode(c.language || '');
      expect(langCode.toLowerCase()).toBe('en');
    });

    // Spanish
    const spanishCourses = getCoursesForTargetLanguage('es');
    expect(spanishCourses.length).toBeGreaterThan(0);
    spanishCourses.forEach(c => {
      const langCode = c.languageCode || getLanguageCode(c.language || '');
      expect(langCode.toLowerCase()).toBe('es');
    });

    // Ensure no overlap
    const enIds = englishCourses.map(c => c.id);
    const esIds = spanishCourses.map(c => c.id);
    enIds.forEach(id => expect(esIds).not.toContain(id));
  });

  it('should localize text correctly based on native language code', () => {
    const title = {
      en: 'Welcome',
      ur: 'خوش آمدید',
      es: 'Bienvenido'
    };

    expect(getLocalizedText('Welcome', title, 'ur')).toBe('خوش آمدید');
    expect(getLocalizedText('Welcome', title, 'es')).toBe('Bienvenido');
    expect(getLocalizedText('Welcome', title, 'fr')).toBe('Welcome'); // Fallback to default
  });

  it('should maintain JLPT levels for Japanese courses', () => {
    const japaneseCourses = getCoursesForTargetLanguage('ja');
    expect(japaneseCourses.length).toBeGreaterThan(0);
    const n5 = japaneseCourses.find(c => c.level === 'JLPT N5');
    expect(n5).toBeDefined();
    expect(n5?.title).toContain('Japanese');
  });

  it('should have complete English CEFR pathway from A1 to C2', () => {
    const englishCourses = getCoursesForTargetLanguage('en');
    const levels = englishCourses.map(c => c.level);
    expect(levels).toContain('Beginner (A1)');
    expect(levels).toContain('Elementary (A2)');
    expect(levels).toContain('Intermediate (B1)');
    expect(levels).toContain('Upper Intermediate (B2)');
    expect(levels).toContain('Advanced (C1)');
    expect(levels).toContain('Proficient (C2)');
  });

  it('should provide real lessons and modules for English A1', () => {
    const englishA1 = CURATED_COURSES.find(c => c.id === 'course_english_a1');
    expect(englishA1).toBeDefined();
    expect(englishA1?.modules?.length).toBeGreaterThan(0);
    expect(englishA1?.lessons?.length).toBeGreaterThan(0);

    const firstLesson = englishA1?.lessons?.[0];
    expect(firstLesson?.grammarRules?.length).toBeGreaterThan(0);
    expect(firstLesson?.vocabulary?.length).toBeGreaterThan(0);
    expect(firstLesson?.quizQuestions?.length).toBeGreaterThan(0);
  });
});
