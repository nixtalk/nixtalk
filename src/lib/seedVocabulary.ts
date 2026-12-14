import { db } from './firebase';
import { collection, doc, writeBatch, serverTimestamp, setDoc } from 'firebase/firestore';

export async function seedVocabularyMaster() {
  const masterCollection = collection(db, 'vocabulary_master');
  const batch = writeBatch(db);
  const vocabData = [
    {
      wordOrPhrase: 'El pasaporte',
      pronunciation: '[el pa-sa-POR-te]',
      partOfSpeech: 'noun',
      meaning: 'Passport',
      language: 'Spanish',
      level: 'A1',
      exampleSentence: 'Por favor, presente su pasaporte.',
      exampleTranslation: 'Please present your passport.',
      source: 'demo_data',
    },
    {
      wordOrPhrase: 'La maleta',
      pronunciation: '[la ma-LE-ta]',
      partOfSpeech: 'noun',
      meaning: 'Suitcase',
      language: 'Spanish',
      level: 'A1',
      exampleSentence: 'Tengo dos maletas.',
      exampleTranslation: 'I have two suitcases.',
      source: 'demo_data',
    }
  ];

  let importedCount = 0;
  for (const item of vocabData) {
    const vocabId = `master_${item.wordOrPhrase.toLowerCase().replace(/\s+/g, '_')}`;
    const docRef = doc(masterCollection, vocabId);
    batch.set(docRef, {
      ...item,
      createdAt: serverTimestamp(),
    }, { merge: true });
    importedCount++;
  }

  await batch.commit();
  console.log(`[Seed Vocabulary]: Successfully imported ${importedCount} records.`);
  return importedCount;
}

export async function seedCoursesAndLessons() {
  const coursesCol = collection(db, 'courses');
  const batch = writeBatch(db);

  const courses = [
    {
      id: 'course_spanish_a1',
      title: 'Spanish Fundamentals (A1)',
      description: 'Master the basics of Spanish grammar and everyday conversation.',
      language: 'Spanish',
      level: 'Beginner (A1)',
      lessons: [
        {
          id: 'lesson_spanish_greetings',
          title: 'Greetings & Introductions',
          description: 'Learn how to say hello and introduce yourself.',
          type: 'vocabulary',
          items: [
            { id: 'sb_1', wordOrPhrase: 'Hola', meaning: 'Hello', pronunciation: '[O-la]', type: 'flashcard' },
            { id: 'sb_2', wordOrPhrase: '¿Cómo te llamas?', meaning: 'What is your name?', pronunciation: '[KO-mo te YA-mas]', type: 'multiple_choice', options: ['What is your name?', 'How are you?', 'Where do you live?'] },
            { id: 'sb_3', wordOrPhrase: 'Me llamo...', meaning: 'My name is...', pronunciation: '[me YA-mo]', type: 'flashcard' },
            { id: 'sb_4', meaning: 'Hello, what is your name?', correctSentence: 'Hola ¿cómo te llamas?', scrambledWords: ['Hola', '¿cómo', 'te', 'llamas?'], type: 'sentence_builder' }
          ]
        },
        {
          id: 'lesson_spanish_numbers',
          title: 'Numbers 1-10',
          description: 'Counting in Spanish.',
          type: 'vocabulary',
          items: [
            { id: 'sn_1', wordOrPhrase: 'Uno', meaning: 'One', pronunciation: '[OO-no]', type: 'flashcard' },
            { id: 'sn_2', wordOrPhrase: 'Dos', meaning: 'Two', pronunciation: '[dos]', type: 'flashcard' },
            { id: 'sn_3', wordOrPhrase: 'Tres', meaning: 'Three', pronunciation: '[tres]', type: 'multiple_choice', options: ['One', 'Two', 'Three', 'Four'] },
            { id: 'sn_4', wordOrPhrase: 'Yo tengo ____ maletas.', meaning: 'I have two suitcases.', correctAnswer: 'dos', type: 'fill_in_the_blank' }
          ]
        },
        {
          id: 'lesson_spanish_travel',
          title: 'Travel Essentials',
          description: 'Essential words for the airport and hotel.',
          type: 'vocabulary',
          items: [
            { id: 'st_1', wordOrPhrase: 'El pasaporte', meaning: 'Passport', type: 'flashcard' },
            { id: 'st_2', wordOrPhrase: 'La maleta', meaning: 'Suitcase', type: 'flashcard' },
            { id: 'st_3', wordOrPhrase: 'Necesito mi pasaporte', meaning: 'I need my passport', correctAnswer: 'Necesito mi pasaporte', acceptableAnswers: ['Yo necesito mi pasaporte'], type: 'translation' }
          ]
        }
      ]
    }
  ];

  for (const courseData of courses) {
    const { lessons, ...courseInfo } = courseData;
    const courseRef = doc(coursesCol, courseData.id);
    batch.set(courseRef, { ...courseInfo, createdAt: serverTimestamp() });

    const lessonsCol = collection(db, 'courses', courseData.id, 'lessons');
    for (const lesson of lessons) {
      const lessonRef = doc(lessonsCol, lesson.id);
      batch.set(lessonRef, { ...lesson, createdAt: serverTimestamp() });
    }
  }

  await batch.commit();
  console.log('[Seed Courses]: Successfully seeded courses and lessons.');
}
