/**
 * NixTalk Comprehensive Course Catalog & Adaptive Curriculum Engine
 * 
 * Supports:
 * - CEFR Pathway for English (A1, A2, B1, B2, C1, C2)
 * - CEFR Pathway for Spanish (A1, A2, B1)
 * - CEFR Pathway for French (A1, A2)
 * - CEFR Pathway for German (A1, A2)
 * - JLPT Pathway for Japanese (N5, N4, N3)
 * 
 * Dynamic localization for Urdu (ur), Spanish (es), French (fr), German (de), Japanese (ja), and English (en).
 */

export interface LessonExerciseItem {
  id: string;
  type: 'flashcard' | 'multiple_choice' | 'fill_in_the_blank' | 'sentence_builder' | 'translation' | 'listening' | 'pronunciation';
  wordOrPhrase?: string;
  meaning?: string;
  meaningByNative?: Record<string, string>;
  pronunciation?: string;
  phonetic?: string;
  exampleSentence?: string;
  exampleTranslation?: string;
  exampleTranslationByNative?: Record<string, string>;
  options?: string[];
  optionsByNative?: Record<string, string[]>;
  correctAnswer?: string;
  correctSentence?: string;
  scrambledWords?: string[];
  acceptableAnswers?: string[];
  explanation?: string;
  explanationByNative?: Record<string, string>;
}

export interface VocabularyWord {
  word: string;
  phonetic: string;
  partOfSpeech: string;
  meaning: string;
  meaningByNative?: Record<string, string>;
  example: string;
  exampleTranslation: string;
  exampleTranslationByNative?: Record<string, string>;
}

export interface GrammarRule {
  rule: string;
  explanation: string;
  explanationByNative?: Record<string, string>;
  examples: Array<{
    target: string;
    translation: string;
    translationByNative?: Record<string, string>;
  }>;
}

export interface CommonMistake {
  wrong: string;
  right: string;
  explanation: string;
  explanationByNative?: Record<string, string>;
}

export interface QuizQuestion {
  id: string;
  question: string;
  questionByNative?: Record<string, string>;
  options: string[];
  optionsByNative?: Record<string, string[]>;
  correctAnswer: string;
  explanation?: string;
  explanationByNative?: Record<string, string>;
}

export interface Lesson {
  id: string;
  courseId: string;
  moduleId: string;
  chapterNumber?: number;
  lessonNumber: number;
  title: string;
  titleByNative?: Record<string, string>;
  description: string;
  descriptionByNative?: Record<string, string>;
  estimatedMinutes: number;
  objectives: string[];
  objectivesByNative?: Record<string, string[]>;
  nativeExplanation: string;
  nativeExplanationByNative?: Record<string, string>;
  grammarRules: GrammarRule[];
  vocabulary: VocabularyWord[];
  commonMistakes: CommonMistake[];
  items: LessonExerciseItem[];
  quizQuestions: QuizQuestion[];
  summary: string;
  summaryByNative?: Record<string, string>;
}

export interface CourseModule {
  id: string;
  courseId: string;
  moduleNumber: number;
  title: string;
  titleByNative?: Record<string, string>;
  description: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: string;
  titleByNative?: Record<string, string>;
  description: string;
  descriptionByNative?: Record<string, string>;
  language: string;
  languageCode: string;
  level: string;
  standard: 'CEFR' | 'JLPT';
  flag: string;
  category: string;
  estimatedDuration: string;
  learningObjectives: string[];
  modules: CourseModule[];
  lessons: Lesson[];
}

// ----------------------------------------------------
// CURATED COURSES WITH MULTILINGUAL LOCALIZATION
// ----------------------------------------------------

export const CURATED_COURSES: Course[] = [
  // ==========================================
  // ENGLISH CEFR PATHWAY (A1 - C2)
  // ==========================================
  {
    id: 'course_english_a1',
    title: 'English Foundations (A1)',
    titleByNative: {
      ur: 'انگریزی کی بنیادی باتیں (A1)',
      es: 'Fundamentos de Inglés (A1)',
    },
    description: 'Begin your English journey. Master essential greetings, self-introductions, basic sentence structures, everyday vocabulary, and simple present tense.',
    descriptionByNative: {
      ur: 'اپنی انگریزی زبان کا سفر شروع کریں۔ بنیادی سلام، ذاتی تعارف، آسان جملوں کی بناوٹ اور روزمرہ الفاظ سیکھیں۔',
      es: 'Comienza tu viaje en inglés. Domina saludos esenciales, presentaciones personales y vocabulario diario.',
    },
    language: 'English',
    languageCode: 'en',
    level: 'Beginner (A1)',
    standard: 'CEFR',
    flag: '🇬🇧',
    category: 'General Communication',
    estimatedDuration: '6 hours',
    learningObjectives: [
      'Introduce yourself and provide personal details with confidence',
      'Ask and answer simple questions about origin, name, and wellbeing',
      'Use the verb "to be" correctly in positive, negative, and question forms',
      'Order food and beverages in a café or restaurant',
      'Ask for and follow simple directions on the street',
    ],
    modules: [
      {
        id: 'mod_en_a1_1',
        courseId: 'course_english_a1',
        moduleNumber: 1,
        title: 'Module 1: Everyday Greetings & Personal Introductions',
        titleByNative: {
          ur: 'ماڈیول 1: روزمرہ سلام اور ذاتی تعارف',
          es: 'Módulo 1: Saludos cotidianos y presentaciones personales',
        },
        description: 'Learn how to meet new people, introduce yourself, exchange polite pleasantries, and talk about your country and language.',
        lessons: [
          {
            id: 'lesson_en_a1_1_1',
            courseId: 'course_english_a1',
            moduleId: 'mod_en_a1_1',
            lessonNumber: 1,
            title: 'Meeting People & Saying Hello',
            titleByNative: {
              ur: 'لوگوں سے ملنا اور سلام دعا',
              es: 'Conocer gente y saludar',
            },
            description: 'Learn formal and casual greetings, exchanging names, and polite introductory phrases.',
            estimatedMinutes: 12,
            objectives: [
              'Use "Hello", "Good morning", and "How are you?" appropriately',
              'Introduce yourself using "My name is..." and "I am..."',
              'Understand the difference between formal and informal greetings',
            ],
            objectivesByNative: {
              ur: [
                'ہیلو، گڈ مارننگ اور آپ کیسے ہیں کا درست استعمال',
                'اپنا تعارف کروانا: My name is... اور I am...',
                'رسمی اور غیر رسمی سلام میں فرق سمجھنا',
              ],
            },
            nativeExplanation: 'In English, greetings change depending on the time of day and the social setting. "Good morning" is used before 12:00 PM, "Good afternoon" until evening, and "Good evening" after sunset. When introducing yourself, you can say "My name is [Name]" or "I am [Name]". In polite conversation, always follow with "Nice to meet you".',
            nativeExplanationByNative: {
              ur: 'انگریزی میں سلام دن کے وقت اور تعلق کی نوعیت کے لحاظ سے بدلا جاتا ہے۔ دوپہر 12 بجے سے پہلے "Good morning"، شام تک "Good afternoon"، اور شام کے بعد "Good evening" کہا جاتا ہے۔ تعارف کے لیے آپ "My name is [نام]" یا "I am [نام]" کہتے ہیں۔ ملاقات پر ہمیشہ "Nice to meet you" (آپ سے مل کر خوشی ہوئی) کہیں۔',
              es: 'En inglés, los saludos varían según la hora del día. Usa "Good morning" antes del mediodía y "Good afternoon" después. Para presentarte, di "My name is [Nombre]" o "I am [Nombre]", seguido de "Nice to meet you".',
            },
            grammarRules: [
              {
                rule: 'Verb "To Be" (Present Simple: am / is / are)',
                explanation: 'Use "am" with I; "is" with He, She, It, or singular nouns; and "are" with You, We, They, or plural nouns.',
                explanationByNative: {
                  ur: 'فعل "To Be" کا استعمال: I کے ساتھ "am" آتا ہے، He/She/It کے ساتھ "is"، اور You/We/They کے ساتھ "are" آتا ہے۔',
                },
                examples: [
                  { target: 'I am a student.', translation: 'I am a student.', translationByNative: { ur: 'میں ایک طالب علم ہوں۔', es: 'Soy estudiante.' } },
                  { target: 'She is friendly.', translation: 'She is friendly.', translationByNative: { ur: 'وہ ملنسار ہے۔', es: 'Ella es amable.' } },
                  { target: 'They are from Canada.', translation: 'They are from Canada.', translationByNative: { ur: 'وہ کینیڈا سے ہیں۔', es: 'Ellos son de Canadá.' } },
                ],
              },
            ],
            vocabulary: [
              {
                word: 'Hello',
                phonetic: '[həˈloʊ]',
                partOfSpeech: 'interjection',
                meaning: 'Standard friendly greeting used any time of day',
                meaningByNative: { ur: 'ہیلو / سلام', es: 'Hola' },
                example: 'Hello! How are you today?',
                exampleTranslation: 'Hello! How are you today?',
                exampleTranslationByNative: { ur: 'ہیلو! آج آپ کیسے ہیں؟', es: '¡Hola! ¿Cómo estás hoy?' },
              },
              {
                word: 'Pleasure',
                phonetic: '[ˈpleʒ.ər]',
                partOfSpeech: 'noun',
                meaning: 'A feeling of happy satisfaction or enjoyment',
                meaningByNative: { ur: 'خوشی / مسرت', es: 'Placer / Gusto' },
                example: 'It is a pleasure to meet you.',
                exampleTranslation: 'It is a pleasure to meet you.',
                exampleTranslationByNative: { ur: 'آپ سے مل کر بہت خوشی ہوئی۔', es: 'Es un placer conocerte.' },
              },
              {
                word: 'Welcome',
                phonetic: '[ˈwel.kəm]',
                partOfSpeech: 'interjection / adjective',
                meaning: 'Kindly greeting a newcomer or guest',
                meaningByNative: { ur: 'خوش آمدید', es: 'Bienvenido' },
                example: 'Welcome to our international group!',
                exampleTranslation: 'Welcome to our international group!',
                exampleTranslationByNative: { ur: 'ہمارے بین الاقوامی گروپ میں خوش آمدید!', es: '¡Bienvenido a nuestro grupo internacional!' },
              },
            ],
            commonMistakes: [
              {
                wrong: 'I from Pakistan.',
                right: 'I am from Pakistan.',
                explanation: 'In English, the verb "to be" (am/is/are) is strictly required in simple sentences.',
                explanationByNative: {
                  ur: 'اردو میں "میں پاکستان سے ہوں" کی جگہ اکثر بولتے ہوئے فعل چھوٹ جاتا ہے، مگر انگریزی میں "am" لگانا لازمی ہے۔',
                },
              },
              {
                wrong: 'How you are?',
                right: 'How are you?',
                explanation: 'In questions with "to be", the auxiliary verb comes before the subject.',
                explanationByNative: {
                  ur: 'سوالیہ جملے میں فعل "are" فاعل "you" سے پہلے آتا ہے۔',
                },
              },
            ],
            items: [
              {
                id: 'en_a1_1_1_it1',
                type: 'flashcard',
                wordOrPhrase: 'Nice to meet you',
                meaning: 'Polite phrase said when meeting someone for the first time',
                meaningByNative: { ur: 'آپ سے مل کر خوشی ہوئی', es: 'Encantado de conocerte' },
                pronunciation: '[naɪs tuː miːt juː]',
                exampleSentence: 'Hello, my name is Sarah. Nice to meet you!',
                exampleTranslation: 'Hello, my name is Sarah. Nice to meet you!',
                exampleTranslationByNative: { ur: 'ہیلو، میرا نام سارہ ہے۔ آپ سے مل کر خوشی ہوئی!', es: 'Hola, me llamo Sarah. ¡Encantada de conocerte!' },
              },
              {
                id: 'en_a1_1_1_it2',
                type: 'multiple_choice',
                wordOrPhrase: 'I ____ from Lahore, Pakistan.',
                meaning: 'Choose the correct form of the verb "to be"',
                meaningByNative: { ur: 'فعل کی صحیح شکل منتخب کریں', es: 'Elige la forma correcta del verbo to be' },
                options: ['am', 'is', 'are', 'be'],
                correctAnswer: 'am',
                explanation: 'The subject pronoun "I" always takes the present verb form "am".',
                explanationByNative: { ur: 'ضمیر "I" کے ساتھ ہمیشہ "am" کا استعمال ہوتا ہے۔' },
              },
              {
                id: 'en_a1_1_1_it3',
                type: 'fill_in_the_blank',
                wordOrPhrase: 'Good morning! How ____ you doing today?',
                meaning: 'Fill in the missing verb',
                meaningByNative: { ur: 'خالی جگہ میں صحیح لفظ لکھیں', es: 'Completa con la palabra correcta' },
                correctAnswer: 'are',
                explanation: 'With "you", we use "are".',
              },
              {
                id: 'en_a1_1_1_it4',
                type: 'sentence_builder',
                meaning: 'Introduce yourself: My name is Tariq and I am learning English.',
                meaningByNative: { ur: 'میرا نام طارق ہے اور میں انگریزی سیکھ رہا ہوں۔', es: 'Mi nombre es Tariq y estoy aprendiendo inglés.' },
                correctSentence: 'My name is Tariq and I am learning English',
                scrambledWords: ['learning', 'name', 'English', 'My', 'is', 'Tariq', 'and', 'am', 'I'],
              },
              {
                id: 'en_a1_1_1_it5',
                type: 'translation',
                wordOrPhrase: 'آپ سے مل کر خوشی ہوئی۔',
                meaning: 'Translate to English: Nice to meet you',
                meaningByNative: { ur: 'انگریزی میں ترجمہ کریں', es: 'Traduce al inglés: Nice to meet you' },
                correctAnswer: 'Nice to meet you',
                acceptableAnswers: ['Nice to meet you.', 'It is nice to meet you', 'Pleasure to meet you'],
              },
            ],
            quizQuestions: [
              {
                id: 'q_en_a1_1_1_1',
                question: 'Which greeting is most appropriate at 9:00 AM?',
                questionByNative: { ur: 'صبح 9 بجے کون سا سلام سب سے موزوں ہے؟' },
                options: ['Good morning', 'Good afternoon', 'Good night', 'See you yesterday'],
                correctAnswer: 'Good morning',
                explanation: 'Good morning is used from sunrise until midday (12:00 PM).',
                explanationByNative: { ur: 'صبح کے وقت دوپہر 12 بجے تک Good morning استعمال ہوتا ہے۔' },
              },
              {
                id: 'q_en_a1_1_1_2',
                question: 'Complete the sentence: "She ____ very kind."',
                questionByNative: { ur: 'جملہ مکمل کریں: "She ____ very kind."', es: 'Completa: "She ____ very kind."' },
                options: ['is', 'am', 'are', 'be'],
                correctAnswer: 'is',
                explanation: 'The third person singular subject "She" takes "is".',
                explanationByNative: { ur: '"She" کے ساتھ فعل "is" آتا ہے۔' },
              },
            ],
            summary: 'You learned essential morning, afternoon, and evening greetings, how to introduce yourself using "I am" and "My name is", and the present tense of the verb "to be".',
            summaryByNative: {
              ur: 'آپ نے سلام کے بنیادی طریقے، "My name is" اور "I am" کے ساتھ اپنا تعارف، اور فعل "to be" کا درست استعمال سیکھ لیا ہے۔',
            },
          },
          {
            id: 'lesson_en_a1_1_2',
            courseId: 'course_english_a1',
            moduleId: 'mod_en_a1_1',
            lessonNumber: 2,
            title: 'Asking Questions & Origin',
            titleByNative: {
              ur: 'سوالات پوچھنا اور اپنے وطن کا ذکر',
              es: 'Hacer preguntas y hablar de origen',
            },
            description: 'Ask where people are from, what languages they speak, and exchange contact information.',
            estimatedMinutes: 12,
            objectives: [
              'Ask "Where are you from?" and answer with your country or city',
              'Use question words: Where, What, Who, How',
              'Talk about the languages you speak',
            ],
            nativeExplanation: 'To ask about someone’s origin, use the question: "Where are you from?". The answer structure is "I am from [Country/City]". Notice that the preposition "from" indicates your place of origin.',
            nativeExplanationByNative: {
              ur: 'کسی کے وطن یا شہر کے بارے میں پوچھنے کے لیے سوال "Where are you from?" استعمال ہوتا ہے۔ جواب "I am from [شہر یا ملک]" ہوتا ہے۔ انگریزی میں سوالیہ لفظ "Where" سب سے پہلے آتا ہے۔',
            },
            grammarRules: [
              {
                rule: 'Wh- Questions with To Be',
                explanation: 'Wh- word + am/is/are + subject?',
                explanationByNative: { ur: 'سوال کا فارمولا: Wh- لفظ + am/is/are + فاعل؟' },
                examples: [
                  { target: 'Where is your hotel?', translation: 'Where is your hotel?', translationByNative: { ur: 'آپ کا ہوٹل کہاں ہے؟' } },
                  { target: 'What is your occupation?', translation: 'What is your occupation?', translationByNative: { ur: 'آپ کا پیشہ کیا ہے؟' } },
                ],
              },
            ],
            vocabulary: [
              {
                word: 'Country',
                phonetic: '[ˈkʌn.tri]',
                partOfSpeech: 'noun',
                meaning: 'A nation with its own government and territory',
                meaningByNative: { ur: 'ملک / وطن' },
                example: 'Pakistan is a beautiful country.',
                exampleTranslation: 'Pakistan is a beautiful country.',
                exampleTranslationByNative: { ur: 'پاکستان ایک خوبصورت ملک ہے۔' },
              },
              {
                word: 'Language',
                phonetic: '[ˈlæŋ.ɡwɪdʒ]',
                partOfSpeech: 'noun',
                meaning: 'A system of communication used by a country or community',
                meaningByNative: { ur: 'زبان / بولی' },
                example: 'I speak Urdu and English.',
                exampleTranslation: 'I speak Urdu and English.',
                exampleTranslationByNative: { ur: 'میں اردو اور انگریزی بولتا ہوں۔' },
              },
            ],
            commonMistakes: [
              {
                wrong: 'Where you come from?',
                right: 'Where are you from? OR Where do you come from?',
                explanation: 'English requires either "are" (with adjective/preposition) or "do" (with main verb come).',
                explanationByNative: { ur: 'انگریزی میں سوال بناتے وقت امدادی فعل (are یا do) لگانا لازمی ہے۔' },
              },
            ],
            items: [
              {
                id: 'en_a1_1_2_it1',
                type: 'multiple_choice',
                wordOrPhrase: 'Where ____ you from?',
                meaning: 'Select the missing verb',
                options: ['are', 'is', 'am', 'do'],
                correctAnswer: 'are',
              },
              {
                id: 'en_a1_1_2_it2',
                type: 'sentence_builder',
                meaning: 'I am from Islamabad and I speak two languages.',
                meaningByNative: { ur: 'میرا تعلق اسلام آباد سے ہے اور میں دو زبانیں بولتا ہوں۔' },
                correctSentence: 'I am from Islamabad and I speak two languages',
                scrambledWords: ['from', 'am', 'languages', 'Islamabad', 'I', 'and', 'speak', 'two'],
              },
            ],
            quizQuestions: [
              {
                id: 'q_en_a1_1_2_1',
                question: 'How do you reply to "Where are you from?"',
                options: ['I am from Canada.', 'I am fine, thank you.', 'Nice to meet you.', 'Yes, I am.'],
                correctAnswer: 'I am from Canada.',
                explanation: 'State your place of origin with "I am from...".',
              },
            ],
            summary: 'You can now ask where someone is from, answer questions about your hometown and native language, and form Wh- questions.',
            summaryByNative: { ur: 'اب آپ کسی کا وطن پوچھ سکتے ہیں، اپنے ملک کا ذکر کر سکتے ہیں اور بنیادی سوالات بنا سکتے ہیں۔' },
          },
        ],
      },
      {
        id: 'mod_en_a1_2',
        courseId: 'course_english_a1',
        moduleNumber: 2,
        title: 'Module 2: Daily Life & Navigation',
        description: 'Navigate city streets, ask for directions, tell the time, and talk about your daily routines.',
        lessons: [
          {
            id: 'lesson_en_a1_2_1',
            courseId: 'course_english_a1',
            moduleId: 'mod_en_a1_2',
            lessonNumber: 1,
            title: 'Directions & City Navigation',
            titleByNative: { ur: 'راستہ پوچھنا اور شہر میں رہنمائی' },
            description: 'Asking for locations, understanding left/right/straight, and finding key landmarks.',
            estimatedMinutes: 12,
            objectives: [
              'Ask "Excuse me, where is the station?"',
              'Understand direction commands: turn left, turn right, go straight',
              'Recognize essential places: hospital, pharmacy, station, hotel',
            ],
            nativeExplanation: 'When asking a stranger for help, always start with "Excuse me". To ask for a place, use "Where is the [place]?" or "How do I get to [place]?". Prepositions of place include "next to", "opposite", and "behind".',
            nativeExplanationByNative: {
              ur: 'راستہ پوچھتے وقت شائستگی سے "Excuse me" (معاف کیجیے گا) سے بات شروع کریں۔ اس کے بعد "Where is the [جگہ]؟" کہیں۔ سیدھا جانے کے لیے "Go straight" اور مڑنے کے لیے "Turn left / Turn right" کا استعمال ہوتا ہے۔',
            },
            grammarRules: [
              {
                rule: 'Imperative Mood for Directions',
                explanation: 'Use the base form of the verb without a subject to give directions.',
                explanationByNative: { ur: 'ہدایات دینے کے لیے فعل کی پہلی شکل بغیر کسی فاعل کے استعمال ہوتی ہے: جیسے "Turn right"۔' },
                examples: [
                  { target: 'Turn left at the traffic light.', translation: 'Turn left at the traffic light.', translationByNative: { ur: 'ٹریفک سگنل سے بائیں مڑیں۔' } },
                  { target: 'Go straight for two blocks.', translation: 'Go straight for two blocks.', translationByNative: { ur: 'دو بلاکس سیدھے جائیں۔' } },
                ],
              },
            ],
            vocabulary: [
              {
                word: 'Straight',
                phonetic: '[streɪt]',
                partOfSpeech: 'adverb',
                meaning: 'In a continuous line without turning',
                meaningByNative: { ur: 'سیدھا' },
                example: 'Walk straight ahead for five minutes.',
                exampleTranslation: 'Walk straight ahead for five minutes.',
                exampleTranslationByNative: { ur: 'پانچ منٹ تک سیدھے چلتے رہیں۔' },
              },
              {
                word: 'Station',
                phonetic: '[ˈsteɪ.ʃən]',
                partOfSpeech: 'noun',
                meaning: 'A stopping place for trains or buses',
                meaningByNative: { ur: 'اسٹیشن' },
                example: 'The train station is near the central park.',
                exampleTranslation: 'The train station is near the central park.',
                exampleTranslationByNative: { ur: 'ٹرین اسٹیشن سینٹرل پارک کے قریب ہے۔' },
              },
            ],
            commonMistakes: [
              {
                wrong: 'Where is station?',
                right: 'Where is the station?',
                explanation: 'In English, singular specific nouns require the definite article "the".',
                explanationByNative: { ur: 'مخصوص جگہ کا نام لیتے وقت آرٹیکل "the" لگانا ضروری ہے۔' },
              },
            ],
            items: [
              {
                id: 'en_a1_2_1_it1',
                type: 'flashcard',
                wordOrPhrase: 'Excuse me, where is the pharmacy?',
                meaning: 'Polite way to ask for the medicine shop',
                meaningByNative: { ur: 'معاف کیجیے گا، میڈیکل اسٹور کہاں ہے؟' },
                pronunciation: '[ɪkˈskjuːz miː weər ɪz ðə ˈfɑː.mə.si]',
                exampleSentence: 'Excuse me, where is the pharmacy? I need some medicine.',
                exampleTranslation: 'Excuse me, where is the pharmacy? I need some medicine.',
                exampleTranslationByNative: { ur: 'معاف کیجیے گا، فارمیسی کہاں ہے؟ مجھے دوا چاہیے۔' },
              },
              {
                id: 'en_a1_2_1_it2',
                type: 'fill_in_the_blank',
                wordOrPhrase: 'Go ____ and then turn right.',
                meaning: 'Fill in the direction word (straight)',
                meaningByNative: { ur: 'خالی جگہ پر "straight" لکھیں' },
                correctAnswer: 'straight',
              },
            ],
            quizQuestions: [
              {
                id: 'q_en_a1_2_1_1',
                question: 'What is the polite phrase to start asking for directions?',
                options: ['Excuse me', 'Look here', 'Give me map', 'Tell now'],
                correctAnswer: 'Excuse me',
              },
            ],
            summary: 'You learned how to politely ask for directions, navigate street corners, and find essential landmarks.',
            summaryByNative: { ur: 'آپ نے شائستگی سے راستہ پوچھنا اور اہم مقامات تلاش کرنا سیکھ لیا ہے۔' },
          },
        ],
      },
      {
        id: 'mod_en_a1_3',
        courseId: 'course_english_a1',
        moduleNumber: 3,
        title: 'Module 3: Food, Dining & Practical Shopping',
        description: 'Order food at restaurants, ask for bills, buy items in shops, and handle prices.',
        lessons: [
          {
            id: 'lesson_en_a1_3_1',
            courseId: 'course_english_a1',
            moduleId: 'mod_en_a1_3',
            lessonNumber: 1,
            title: 'Café & Restaurant Ordering',
            titleByNative: { ur: 'کیفے اور ریسٹورنٹ میں کھانا آرڈر کرنا' },
            description: 'Ordering drinks, meals, asking for recommendations, and requesting the bill.',
            estimatedMinutes: 12,
            objectives: [
              'Use "I would like..." and "Can I have...?" to order politely',
              'Ask for the bill or check',
              'Describe simple food preferences (tea, coffee, water, vegetarian)',
            ],
            nativeExplanation: 'In English-speaking culture, asking for food with "I want..." sounds too direct or blunt. Always use polite modal phrases: "I would like [item], please" or "Could I please have [item]?". When finished, say "Could we have the bill, please?".',
            nativeExplanationByNative: {
              ur: 'ریسٹورنٹ میں "I want" کہنا غیر شائستہ سمجھا جاتا ہے۔ ہمیشہ "I would like [چیز کا نام], please" یا "Can I have...?" کہیں۔ کھانا ختم ہونے پر بل مانگنے کے لیے کہیں: "Could we have the bill, please?"۔',
            },
            grammarRules: [
              {
                rule: 'Polite Requests with "Would like" / "Could"',
                explanation: 'Subject + would like + noun / to + verb',
                explanationByNative: { ur: 'شائستہ درخواست کا طریقہ: I would like a cup of tea, please.' },
                examples: [
                  { target: 'I would like a glass of water, please.', translation: 'I would like a glass of water, please.', translationByNative: { ur: 'مجھے ایک گلاس پانی چاہیے، شکریہ۔' } },
                ],
              },
            ],
            vocabulary: [
              {
                word: 'Bill',
                phonetic: '[bɪl]',
                partOfSpeech: 'noun',
                meaning: 'A statement of money owed for goods or services (in restaurants)',
                meaningByNative: { ur: 'بل / خرچ کا حساب' },
                example: 'Could we have the bill, please?',
                exampleTranslation: 'Could we have the bill, please?',
                exampleTranslationByNative: { ur: 'کیا ہمیں بل مل سکتا ہے، برائے مہربانی؟' },
              },
            ],
            commonMistakes: [
              {
                wrong: 'Give me a tea.',
                right: 'Could I have a cup of tea, please?',
                explanation: 'Use polite question forms with "please" when ordering.',
                explanationByNative: { ur: 'براہ راست حکم دینے کے بجائے شائستہ درخواست کریں۔' },
              },
            ],
            items: [
              {
                id: 'en_a1_3_1_it1',
                type: 'sentence_builder',
                meaning: 'I would like a cup of coffee, please.',
                meaningByNative: { ur: 'مجھے ایک کپ کافی چاہیے، برائے مہربانی۔' },
                correctSentence: 'I would like a cup of coffee please',
                scrambledWords: ['would', 'coffee', 'a', 'cup', 'of', 'I', 'like', 'please'],
              },
            ],
            quizQuestions: [
              {
                id: 'q_en_a1_3_1_1',
                question: 'Which is the most polite way to order coffee?',
                options: ['I would like a coffee, please.', 'Give me coffee.', 'I want coffee now.', 'Bring coffee.'],
                correctAnswer: 'I would like a coffee, please.',
              },
            ],
            summary: 'You learned to order meals and drinks politely and ask for the restaurant bill.',
            summaryByNative: { ur: 'آپ نے شائستگی سے کھانا اور پینا آرڈر کرنا اور بل مانگنا سیکھ لیا ہے۔' },
          },
        ],
      },
    ],
    lessons: [],
  },

  // ==========================================
  // ENGLISH A2 - ELEMENTARY
  // ==========================================
  {
    id: 'course_english_a2',
    title: 'English Elementary (A2)',
    titleByNative: { ur: 'ابتدائی انگریزی (A2)' },
    description: 'Build on your foundations. Master past simple tense, travel transit, airport boarding, hotel bookings, and everyday workplace routines.',
    language: 'English',
    languageCode: 'en',
    level: 'Elementary (A2)',
    standard: 'CEFR',
    flag: '🇬🇧',
    category: 'Travel & Routine',
    estimatedDuration: '7 hours',
    learningObjectives: [
      'Describe past events, holidays, and past weekend activities',
      'Handle hotel check-ins, room requests, and airport boarding procedures',
      'Use past simple regular (-ed) and irregular verbs with precision',
      'Explain your work role and daily schedule',
    ],
    modules: [
      {
        id: 'mod_en_a2_1',
        courseId: 'course_english_a2',
        moduleNumber: 1,
        title: 'Module 1: Travel, Transit & Accommodations',
        description: 'Navigate airports, train journeys, hotel check-ins, and resolving room issues.',
        lessons: [
          {
            id: 'lesson_en_a2_1_1',
            courseId: 'course_english_a2',
            moduleId: 'mod_en_a2_1',
            lessonNumber: 1,
            title: 'Hotel Check-In & Room Amenities',
            titleByNative: { ur: 'ہوٹل میں چیک ان اور سہولیات' },
            description: 'Checking into a hotel with a reservation, asking about WiFi, breakfast, and room keys.',
            estimatedMinutes: 14,
            objectives: [
              'Check in with a reservation name',
              'Ask for WiFi credentials and breakfast hours',
              'Request an extra towel or room change politely',
            ],
            nativeExplanation: 'At a hotel front desk, say: "Hello, I have a reservation under the name [Surname]". If you need help with your room, use: "Excuse me, could I get an extra towel?" or "The air conditioning isn’t working, could someone check it?".',
            nativeExplanationByNative: {
              ur: 'ہوٹل ریسیپشن پر اپنا کمرہ لینے کے لیے کہیں: "I have a reservation under the name [آپ کا نام]"۔ اگر کمرے میں کوئی مسئلہ ہو تو کہیں: "The air conditioning is not working, could someone check it?"۔',
            },
            grammarRules: [
              {
                rule: 'Past Simple: Regular vs Irregular Verbs',
                explanation: 'Regular verbs add -ed (booked, arrived). Irregular verbs change form (have -> had, go -> went).',
                explanationByNative: { ur: 'ماضی کا فعل: عام افعال کے آخر میں -ed لگتا ہے، جبکہ غیر منظم افعال اپنی شکل بدل لیتے ہیں (went, had)۔' },
                examples: [
                  { target: 'I booked the room online yesterday.', translation: 'I booked the room online yesterday.', translationByNative: { ur: 'میں نے کل انٹرنیٹ پر کمرہ بک کیا تھا۔' } },
                ],
              },
            ],
            vocabulary: [
              {
                word: 'Reservation',
                phonetic: '[ˌrez.əˈveɪ.ʃən]',
                partOfSpeech: 'noun',
                meaning: 'An arrangement to have something kept for a person',
                meaningByNative: { ur: 'بکنگ / ریزرویشن' },
                example: 'I have a reservation for two nights.',
                exampleTranslation: 'I have a reservation for two nights.',
                exampleTranslationByNative: { ur: 'میری دو راتوں کی بکنگ ہے۔' },
              },
            ],
            commonMistakes: [
              {
                wrong: 'I have book a room yesterday.',
                right: 'I booked a room yesterday.',
                explanation: 'Use the past tense form "booked" when referring to finished past time.',
                explanationByNative: { ur: 'ماضی کے وقت کے ساتھ فعل کی ماضی کی شکل (booked) استعمال کریں۔' },
              },
            ],
            items: [
              {
                id: 'en_a2_1_1_it1',
                type: 'multiple_choice',
                wordOrPhrase: 'We ____ at the hotel at 8:00 PM yesterday.',
                options: ['arrived', 'arrive', 'arriving', 'arrives'],
                correctAnswer: 'arrived',
              },
            ],
            quizQuestions: [
              {
                id: 'q_en_a2_1_1_1',
                question: 'What do you say when arriving at a hotel front desk?',
                options: ['I have a reservation under my name.', 'Give me room key.', 'Who are you?', 'Where is lunch?'],
                correctAnswer: 'I have a reservation under my name.',
              },
            ],
            summary: 'You mastered hotel check-in procedures, requesting amenities, and the past simple tense.',
            summaryByNative: { ur: 'آپ نے ہوٹل میں بکنگ کے ساتھ چیک ان کرنا اور ماضی کے جملے بنانا سیکھ لیے ہیں۔' },
          },
        ],
      },
    ],
    lessons: [],
  },

  // ==========================================
  // ENGLISH B1 - INTERMEDIATE
  // ==========================================
  {
    id: 'course_english_b1',
    title: 'English Intermediate (B1)',
    titleByNative: { ur: 'درمیانی انگریزی (B1)' },
    description: 'Express personal opinions, articulate agreement or disagreement, talk about hypothetical future plans, and resolve complex travel or customer service problems.',
    language: 'English',
    languageCode: 'en',
    level: 'Intermediate (B1)',
    standard: 'CEFR',
    flag: '🇬🇧',
    category: 'Opinions & Debates',
    estimatedDuration: '8 hours',
    learningObjectives: [
      'Express clear opinions using phrases like "In my view" and "From my perspective"',
      'Differentiate between "will", "going to", and present continuous for future events',
      'Resolve service disputes and complain diplomatically',
      'Describe experiences using the present perfect continuous',
    ],
    modules: [
      {
        id: 'mod_en_b1_1',
        courseId: 'course_english_b1',
        moduleNumber: 1,
        title: 'Module 1: Social Opinions & Future Plans',
        description: 'Discuss current events, share balanced viewpoints, and articulate future ambitions.',
        lessons: [
          {
            id: 'lesson_en_b1_1_1',
            courseId: 'course_english_b1',
            moduleId: 'mod_en_b1_1',
            lessonNumber: 1,
            title: 'Expressing Opinions & Constructive Disagreement',
            titleByNative: { ur: 'رائے کا اظہار اور شائستہ اختلاف' },
            description: 'Learn how to give balanced opinions, acknowledge other perspectives, and disagree diplomatically.',
            estimatedMinutes: 15,
            objectives: [
              'Use nuance: "I see your point, however..."',
              'Express degree of certainty: "I strongly believe", "It seems to me"',
              'Avoid blunt disagreements in professional and casual settings',
            ],
            nativeExplanation: 'At the B1 level, expressing disagreement requires diplomacy. Instead of saying "You are wrong", native speakers say "I see what you mean, but from my perspective..." or "I am not entirely sure I agree with that".',
            nativeExplanationByNative: {
              ur: 'انگریزی میں براہ راست "You are wrong" (آپ غلط ہیں) کہنا غیر مناسب سمجھا جاتا ہے۔ اس کے بجائے شائستہ الفاظ کہیں جیسے: "I see your point, however..." (میں آپ کی بات سمجھتا ہوں، البتہ...)۔',
            },
            grammarRules: [
              {
                rule: 'Present Perfect vs Past Simple',
                explanation: 'Use Past Simple for a specific finished time. Use Present Perfect for experiences connecting to now.',
                explanationByNative: { ur: 'ماضی کا مخصوص وقت ہو تو Past Simple، اور اگر تجربہ موجودہ وقت سے جڑا ہو تو Present Perfect۔' },
                examples: [
                  { target: 'I have worked in tech for five years.', translation: 'I have worked in tech for five years.', translationByNative: { ur: 'میں نے پانچ سال تک ٹیکنالوجی میں کام کیا ہے۔' } },
                ],
              },
            ],
            vocabulary: [
              {
                word: 'Perspective',
                phonetic: '[pəˈspek.tɪv]',
                partOfSpeech: 'noun',
                meaning: 'A particular attitude toward or way of regarding something; a point of view',
                meaningByNative: { ur: 'نقطہ نظر / زاویہ نگاہ' },
                example: 'From my perspective, remote work increases productivity.',
                exampleTranslation: 'From my perspective, remote work increases productivity.',
                exampleTranslationByNative: { ur: 'میرے نقطہ نظر سے گھر سے کام کرنا پیداوری میں اضافہ کرتا ہے۔' },
              },
            ],
            commonMistakes: [
              {
                wrong: 'I am agree with you.',
                right: 'I agree with you.',
                explanation: '"Agree" is a verb in English, not an adjective. Do not use the verb "to be" with it.',
                explanationByNative: { ur: 'انگریزی میں "agree" بذات خود فعل ہے۔ "I am agree" کہنا غلط ہے، "I agree" کہیں۔' },
              },
            ],
            items: [
              {
                id: 'en_b1_1_1_it1',
                type: 'multiple_choice',
                wordOrPhrase: 'I see your point, ____ I believe there is an alternative approach.',
                options: ['however', 'because', 'so', 'although'],
                correctAnswer: 'however',
              },
            ],
            quizQuestions: [
              {
                id: 'q_en_b1_1_1_1',
                question: 'Which sentence correctly expresses polite disagreement?',
                options: [
                  'I understand your view, but I see it somewhat differently.',
                  'You are totally mistaken.',
                  'No, that is completely false.',
                  'Stop talking because you are wrong.',
                ],
                correctAnswer: 'I understand your view, but I see it somewhat differently.',
              },
            ],
            summary: 'You learned diplomatic phrases for sharing opinions and disagreeing politely.',
            summaryByNative: { ur: 'آپ نے شائستگی اور حکمت کے ساتھ اپنی رائے کا اظہار کرنا اور اختلاف کرنا سیکھ لیا ہے۔' },
          },
        ],
      },
    ],
    lessons: [],
  },

  // ==========================================
  // ENGLISH B2 - UPPER INTERMEDIATE
  // ==========================================
  {
    id: 'course_english_b2',
    title: 'English Upper Intermediate (B2)',
    titleByNative: { ur: 'اعلیٰ درمیانی انگریزی (B2)' },
    description: 'Achieve conversational fluency and professional workplace communication. Master idioms, phrasal verbs, business negotiations, and complex conditional statements.',
    language: 'English',
    languageCode: 'en',
    level: 'Upper Intermediate (B2)',
    standard: 'CEFR',
    flag: '🇬🇧',
    category: 'Professional & Business',
    estimatedDuration: '9 hours',
    learningObjectives: [
      'Lead workplace discussions and negotiations with tact',
      'Use common business and colloquial phrasal verbs naturally',
      'Form second and third conditional sentences for hypothetical outcomes',
      'Write structured professional emails with formal register',
    ],
    modules: [
      {
        id: 'mod_en_b2_1',
        courseId: 'course_english_b2',
        moduleNumber: 1,
        title: 'Module 1: Professional Communication & Negotiations',
        description: 'Conduct negotiations, handle client feedback, pitch ideas, and draft executive summaries.',
        lessons: [
          {
            id: 'lesson_en_b2_1_1',
            courseId: 'course_english_b2',
            moduleId: 'mod_en_b2_1',
            lessonNumber: 1,
            title: 'Leading Meetings & Stakeholder Negotiations',
            titleByNative: { ur: 'میٹنگز کی قیادت اور کاروباری مذاکرات' },
            description: 'Opening agendas, inviting input, managing interjections, and reaching consensus.',
            estimatedMinutes: 16,
            objectives: [
              'Open a meeting and define the agenda',
              'Hand over the floor: "I would like to pass this over to..."',
              'Summarize action items and deliverables',
            ],
            nativeExplanation: 'Effective meetings in English rely on clear signposting language: "Let’s get down to business", "The purpose of today’s session is...", and "To wrap things up, our next steps are...".',
            nativeExplanationByNative: {
              ur: 'پیشہ ورانہ میٹنگ میں واضح اشاروں والی زبان بولی جاتی ہے جیسے: "Let us get down to business" (آئیے اصل کام پر بات کرتے ہیں) اور "To wrap things up" (بات سمیٹتے ہوئے)۔',
            },
            grammarRules: [
              {
                rule: 'Third Conditional (Unreal Past)',
                explanation: 'If + past perfect, would have + past participle.',
                explanationByNative: { ur: 'ماضی کا ایسا مفروضہ جو پورا نہ ہوا ہو: If we had known, we would have prepared.' },
                examples: [
                  { target: 'If we had launched earlier, we would have captured more market share.', translation: 'If we had launched earlier, we would have captured more market share.', translationByNative: { ur: 'اگر ہم نے پہلے آغاز کیا ہوتا، تو زیادہ مارکیٹ حاصل کر لیتے۔' } },
                ],
              },
            ],
            vocabulary: [
              {
                word: 'Consensus',
                phonetic: '[kənˈsen.səs]',
                partOfSpeech: 'noun',
                meaning: 'A general agreement reached by a group',
                meaningByNative: { ur: 'اتفاق رائے / ہم خیالی' },
                example: 'After much discussion, we reached a consensus.',
                exampleTranslation: 'After much discussion, we reached a consensus.',
                exampleTranslationByNative: { ur: 'طویل بحث کے بعد ہم اتفاق رائے پر پہنچ گئے۔' },
              },
            ],
            commonMistakes: [
              {
                wrong: 'If I would have known, I told you.',
                right: 'If I had known, I would have told you.',
                explanation: 'Never use "would" in the "if" clause of a conditional sentence.',
                explanationByNative: { ur: '"If" والے حصے میں "would" کبھی نہیں لگایا جاتا۔' },
              },
            ],
            items: [
              {
                id: 'en_b2_1_1_it1',
                type: 'multiple_choice',
                wordOrPhrase: 'If our team ____ the contract earlier, we would have avoided delays.',
                options: ['had finalized', 'would finalize', 'finalizes', 'has finalized'],
                correctAnswer: 'had finalized',
              },
            ],
            quizQuestions: [
              {
                id: 'q_en_b2_1_1_1',
                question: 'Which phrase is best suited to bring a business meeting to an end?',
                options: ['To wrap things up, let us review our action points.', 'Go away now.', 'I am tired of listening.', 'Meeting cancel.'],
                correctAnswer: 'To wrap things up, let us review our action points.',
              },
            ],
            summary: 'You learned to lead meetings, guide stakeholder discussions, and use the third conditional.',
            summaryByNative: { ur: 'آپ نے میٹنگ چلانا، اتفاق رائے حاصل کرنا اور تیسری شرطیہ ساخت استعمال کرنا سیکھ لیا ہے۔' },
          },
        ],
      },
    ],
    lessons: [],
  },

  // ==========================================
  // ENGLISH C1 - ADVANCED
  // ==========================================
  {
    id: 'course_english_c1',
    title: 'Advanced English (C1)',
    titleByNative: { ur: 'اعلیٰ انگریزی (C1)' },
    description: 'Master sophisticated English discourse. Understand subtle irony, complex academic papers, rhetoric, nuanced hedging, and inverted sentence structures.',
    language: 'English',
    languageCode: 'en',
    level: 'Advanced (C1)',
    standard: 'CEFR',
    flag: '🇬🇧',
    category: 'Academic & Rhetoric',
    estimatedDuration: '10 hours',
    learningObjectives: [
      'Employ stylistic grammatical inversion for emphasis (e.g. "Rarely have I seen...")',
      'Deploy nuanced hedging and diplomatic qualifiers in high-stakes discourse',
      'Critically analyze academic arguments, technical abstracts, and cultural texts',
      'Speak spontaneously with idiomatic flexibility without noticeable searching for words',
    ],
    modules: [
      {
        id: 'mod_en_c1_1',
        courseId: 'course_english_c1',
        moduleNumber: 1,
        title: 'Module 1: Rhetoric, Inversion & Persuasion',
        description: 'Command audience attention through rhetorical emphasis, stylized inversion, and hedging.',
        lessons: [
          {
            id: 'lesson_en_c1_1_1',
            courseId: 'course_english_c1',
            moduleId: 'mod_en_c1_1',
            lessonNumber: 1,
            title: 'Stylistic Inversion & Rhetorical Emphasis',
            titleByNative: { ur: 'بیانیہ زور اور نحوی الٹاؤ (Inversion)' },
            description: 'Master inverted syntax with negative adverbials for high-impact presentations and speeches.',
            estimatedMinutes: 18,
            objectives: [
              'Construct sentences starting with negative adverbs (Seldom, Rarely, Under no circumstances)',
              'Apply auxiliary inversion correctly',
              'Elevate speaking and formal writing to an executive register',
            ],
            nativeExplanation: 'In formal or rhetorical English, placing a negative or restrictive adverb at the beginning of a clause triggers inversion (auxiliary verb before the subject): "Rarely do we encounter..." instead of "We rarely encounter...".',
            nativeExplanationByNative: {
              ur: 'اعلیٰ درجے کی تحریر و تقریر میں زور پیدا کرنے کے لیے نفی والے الفاظ شروع میں لائے جاتے ہیں جس سے فعل فاعل سے پہلے آ جاتا ہے، جیسے: "Rarely have I seen..."۔',
            },
            grammarRules: [
              {
                rule: 'Negative Adverbial Inversion',
                explanation: 'Negative Adverb + Auxiliary Verb + Subject + Main Verb',
                explanationByNative: { ur: 'منفی لفظ + امدادی فعل + فاعل + اصل فعل۔' },
                examples: [
                  { target: 'Under no circumstances should you disclose this confidential information.', translation: 'Under no circumstances should you disclose this confidential information.', translationByNative: { ur: 'کسی بھی صورت میں آپ کو یہ خفیہ معلومات افشا نہیں کرنی چاہیے۔' } },
                ],
              },
            ],
            vocabulary: [
              {
                word: 'Eloquent',
                phonetic: '[ˈel.ə.kwənt]',
                partOfSpeech: 'adjective',
                meaning: 'Fluent or persuasive in speaking or writing',
                meaningByNative: { ur: 'فصیح و بلیغ / خوش بیان' },
                example: 'She delivered an eloquent defense of the proposal.',
                exampleTranslation: 'She delivered an eloquent defense of the proposal.',
                exampleTranslationByNative: { ur: 'اس نے تجویز کا انتہائی فصیح و بلیغ انداز میں دفاع کیا۔' },
              },
            ],
            commonMistakes: [
              {
                wrong: 'Seldom I have witnessed such commitment.',
                right: 'Seldom have I witnessed such commitment.',
                explanation: 'After "Seldom", the auxiliary verb "have" must invert with the subject "I".',
                explanationByNative: { ur: '"Seldom" کے بعد امدادی فعل "have" کا فاعل "I" سے پہلے آنا ضروری ہے۔' },
              },
            ],
            items: [
              {
                id: 'en_c1_1_1_it1',
                type: 'multiple_choice',
                wordOrPhrase: 'Not only ____ the project on schedule, but they also reduced costs.',
                options: ['did they finish', 'they finished', 'have finished they', 'they did finish'],
                correctAnswer: 'did they finish',
              },
            ],
            quizQuestions: [
              {
                id: 'q_en_c1_1_1_1',
                question: 'Which sentence correctly demonstrates negative inversion?',
                options: [
                  'Hardly had we begun when the alarm sounded.',
                  'Hardly we had begun when the alarm sounded.',
                  'We hardly had begun when the alarm sounded did.',
                  'Had hardly we begun when the alarm sounded.',
                ],
                correctAnswer: 'Hardly had we begun when the alarm sounded.',
              },
            ],
            summary: 'You mastered formal grammatical inversion for dramatic and rhetorical precision.',
            summaryByNative: { ur: 'آپ نے رسمی اور خطیبانہ انداز کے لیے نحوی الٹاؤ (Inversion) کا درست استعمال سیکھ لیا ہے۔' },
          },
        ],
      },
    ],
    lessons: [],
  },

  // ==========================================
  // ENGLISH C2 - PROFICIENT / MASTERY
  // ==========================================
  {
    id: 'course_english_c2',
    title: 'English Mastery (C2)',
    titleByNative: { ur: 'انگریزی میں مکمل مہارت (C2)' },
    description: 'Near-native mastery of global English. Command subtle humor, cultural references, figurative metaphors, subtext, and effortless spontaneity in high-stakes situations.',
    language: 'English',
    languageCode: 'en',
    level: 'Proficient (C2)',
    standard: 'CEFR',
    flag: '🇬🇧',
    category: 'Mastery & Nuance',
    estimatedDuration: '10 hours',
    learningObjectives: [
      'Appreciate and generate nuanced humor, irony, understatement, and double entendre',
      'Synthesize information from complex, disparate academic and professional sources effortlessly',
      'Distinguish subtle shades of meaning even in fast-paced colloquial speech',
      'Express yourself spontaneously, fluently, and precisely, differentiating finer shades of nuance',
    ],
    modules: [
      {
        id: 'mod_en_c2_1',
        courseId: 'course_english_c2',
        moduleNumber: 1,
        title: 'Module 1: Cultural Nuance, Subtlety & Literary Wit',
        description: 'Explore understated British humor, transatlantic idioms, and sophisticated rhetorical devices.',
        lessons: [
          {
            id: 'lesson_en_c2_1_1',
            courseId: 'course_english_c2',
            moduleId: 'mod_en_c2_1',
            lessonNumber: 1,
            title: 'Understatement, Irony & Nuance',
            titleByNative: { ur: 'طنز، کنایہ اور باریک بین نکتہ آفرینی' },
            description: 'Navigate litotes, British understatement ("not bad at all"), and reading between the lines.',
            estimatedMinutes: 20,
            objectives: [
              'Identify litotes and subtle understatements',
              'Decode cultural subtext in executive negotiations',
              'Employ irony without causing unintentional offence',
            ],
            nativeExplanation: 'At C2, mastery is measured not by vocabulary size, but by handling subtext. Saying "It was not entirely unhelpful" is a litote expressing modest praise. Similarly, saying "We have a slight hiccup" in an Anglo context often signifies a critical catastrophe.',
            nativeExplanationByNative: {
              ur: 'C2 کی سطح پر اصل کمال زبان کے نیچے چھپے مفہوم (subtext) کو سمجھنا ہے۔ انگریز اکثر بڑی مصیبت کو "a slight hiccup" (معمولی رکاوٹ) کہتے ہیں۔ اس لطیف کنائے کو سمجھنا ہی مکمل روانی کی پہچان ہے۔',
            },
            grammarRules: [
              {
                rule: 'Double Negatives for Understatement (Litotes)',
                explanation: 'Using two negative constructs to affirm a positive understated quality.',
                explanationByNative: { ur: 'دو منفی الفاظ مل کر شائستہ اور دبے انداز میں تعریف کا کام دیتے ہیں: جیسے "not uncommon" (کافی عام)۔' },
                examples: [
                  { target: 'His contribution was not insignificant.', translation: 'His contribution was not insignificant.', translationByNative: { ur: 'اس کی کاوش قطعاً غیر اہم نہیں تھی۔' } },
                ],
              },
            ],
            vocabulary: [
              {
                word: 'Inscrutable',
                phonetic: '[ɪnˈskruː.tə.bəl]',
                partOfSpeech: 'adjective',
                meaning: 'Impossible to understand or interpret; mysterious',
                meaningByNative: { ur: 'پراسرار / ناقابل فہم' },
                example: 'He listened with an inscrutable expression.',
                exampleTranslation: 'He listened with an inscrutable expression.',
                exampleTranslationByNative: { ur: 'اس نے چہرے پر ناقابل فہم تاثر سجائے بات سنی۔' },
              },
            ],
            commonMistakes: [
              {
                wrong: 'Interpreting "quite good" literally as "extremely amazing" in UK English.',
                right: 'Recognize that in British English "quite good" often means moderate or mediocre.',
                explanation: 'Intonation and context dictate degree in C2 idiom.',
                explanationByNative: { ur: 'برطانوی محاورے میں "quite good" کا مطلب ہمیشہ زبردست نہیں ہوتا بلکہ اکثر درمیانہ ہوتا ہے۔' },
              },
            ],
            items: [
              {
                id: 'en_c2_1_1_it1',
                type: 'multiple_choice',
                wordOrPhrase: 'In British diplomatic idiom, describing a proposal as "an interesting idea" often subtly implies:',
                options: [
                  'Skepticism or polite reservation',
                  'Unconditional excitement and approval',
                  'Total commitment of funds',
                  'Immediate signature',
                ],
                correctAnswer: 'Skepticism or polite reservation',
              },
            ],
            quizQuestions: [
              {
                id: 'q_en_c2_1_1_1',
                question: 'What rhetorical device does "not uncommon" exemplify?',
                options: ['Litotes', 'Hyperbole', 'Oxymoron', 'Synecdoche'],
                correctAnswer: 'Litotes',
              },
            ],
            summary: 'You mastered cultural subtext, literary litotes, and refined native-level pragmatic competence.',
            summaryByNative: { ur: 'آپ نے زبان کی گہری تہوں، کنائے اور اعلیٰ ترین درجے کی فہم حاصل کر لی ہے۔' },
          },
        ],
      },
    ],
    lessons: [],
  },

  // ==========================================
  // SPANISH CEFR PATHWAY (A1 - B1)
  // ==========================================
  {
    id: 'course_spanish_a1',
    title: 'Spanish Essentials (A1)',
    titleByNative: { ur: 'ہسپانوی بنیادی باتیں (A1)' },
    description: 'Master core Spanish vocabulary, greetings, Ser vs Estar, travel phrases, and essential dialogue.',
    language: 'Spanish',
    languageCode: 'es',
    level: 'Beginner (A1)',
    standard: 'CEFR',
    flag: '🇪🇸',
    category: 'General Communication',
    estimatedDuration: '5 hours',
    learningObjectives: [
      'Greet people and introduce yourself in Spanish',
      'Distinguish between verbs "Ser" and "Estar"',
      'Order food in restaurants and buy train tickets',
    ],
    modules: [
      {
        id: 'mod_es_a1_1',
        courseId: 'course_spanish_a1',
        moduleNumber: 1,
        title: 'Module 1: Saludos y Presentaciones',
        description: 'First conversations in Spanish.',
        lessons: [
          {
            id: 'lesson_spanish_greetings',
            courseId: 'course_spanish_a1',
            moduleId: 'mod_es_a1_1',
            lessonNumber: 1,
            title: 'Greetings & Everyday Pleasantries',
            titleByNative: { ur: 'ہسپانوی میں سلام اور تعارف' },
            description: 'Say hello, introduce yourself, and ask how someone is doing in Spanish.',
            estimatedMinutes: 10,
            objectives: ['Say hello and goodbye', 'Ask and give names: ¿Cómo te llamas? / Me llamo...'],
            nativeExplanation: 'In Spanish, "Hola" is universal. For time of day, use "Buenos días" (morning), "Buenas tardes" (afternoon), and "Buenas noches" (night). Notice the inverted question mark (¿) and exclamation mark (¡) at the start of sentences.',
            nativeExplanationByNative: {
              ur: 'ہسپانوی زبان میں "Hola" ہر وقت کہا جا سکتا ہے۔ جملے کے شروع میں الٹا سوالیہ نشان (¿) یا الٹا فجائیہ نشان (¡) لگانا لازمی ہے۔ تعارف کے لیے کہیں: "Me llamo [نام]"۔',
            },
            grammarRules: [
              {
                rule: 'Ser vs Estar (To Be in Spanish)',
                explanation: 'Ser is for permanent traits and origin; Estar is for temporary states and location.',
                examples: [
                  { target: 'Soy de Madrid.', translation: 'I am from Madrid.', translationByNative: { ur: 'میں میڈرڈ سے ہوں۔' } },
                  { target: 'Estoy feliz hoy.', translation: 'I am happy today.', translationByNative: { ur: 'میں آج خوش ہوں۔' } },
                ],
              },
            ],
            vocabulary: [
              {
                word: 'Hola',
                phonetic: '[O-la]',
                partOfSpeech: 'interjection',
                meaning: 'Hello',
                meaningByNative: { ur: 'ہیلو / سلام' },
                example: '¡Hola! ¿Cómo estás?',
                exampleTranslation: 'Hello! How are you?',
                exampleTranslationByNative: { ur: 'ہیلو! تم کیسے ہو؟' },
              },
              {
                word: 'Gracias',
                phonetic: '[GRA-syas]',
                partOfSpeech: 'noun',
                meaning: 'Thank you',
                meaningByNative: { ur: 'شکریہ' },
                example: 'Muchas gracias por su ayuda.',
                exampleTranslation: 'Thank you very much for your help.',
                exampleTranslationByNative: { ur: 'آپ کی مدد کا بہت شکریہ۔' },
              },
            ],
            commonMistakes: [
              {
                wrong: 'Yo soy bien.',
                right: 'Estoy bien.',
                explanation: 'Use Estar for condition and wellbeing, not Ser.',
                explanationByNative: { ur: 'خیریت بتانے کے لیے "Estoy bien" کہیں، "Soy bien" نہیں۔' },
              },
            ],
            items: [
              {
                id: 'sg_1',
                type: 'flashcard',
                wordOrPhrase: 'Hola',
                meaning: 'Hello',
                meaningByNative: { ur: 'ہیلو' },
                pronunciation: '[O-la]',
                exampleSentence: '¡Hola! ¿Cómo estás?',
                exampleTranslation: 'Hello! How are you?',
              },
              {
                id: 'sg_2',
                type: 'multiple_choice',
                wordOrPhrase: '¿Cómo te llamas?',
                meaning: 'What is your name?',
                options: ['What is your name?', 'Where are you from?', 'How old are you?'],
                correctAnswer: 'What is your name?',
              },
              {
                id: 'sg_3',
                type: 'fill_in_the_blank',
                wordOrPhrase: 'Mucho ____ en conocerte.',
                meaning: 'Nice to meet you (gusto)',
                correctAnswer: 'gusto',
              },
            ],
            quizQuestions: [
              {
                id: 'q_es_1',
                question: 'How do you say "Good morning" in Spanish?',
                options: ['Buenos días', 'Buenas noches', 'Hola amigo', 'Adiós'],
                correctAnswer: 'Buenos días',
              },
            ],
            summary: 'You learned standard Spanish greetings and the vital difference between Ser and Estar.',
          },
        ],
      },
    ],
    lessons: [],
  },

  {
    id: 'course_spanish_a2',
    title: 'Spanish Elementary (A2)',
    titleByNative: { ur: 'ہسپانوی ابتدائی (A2)' },
    description: 'Build on your foundations. Master past tenses, describe experiences, and handle more complex social situations.',
    language: 'Spanish',
    languageCode: 'es',
    level: 'Elementary (A2)',
    standard: 'CEFR',
    flag: '🇪🇸',
    category: 'General Communication',
    estimatedDuration: '6 hours',
    learningObjectives: [
      'Describe past events using the Pretérito Indefinido',
      'Talk about your childhood and habits using the Imperfecto',
      'Give and follow complex directions in a city',
      'Describe people, places, and things in detail',
    ],
    modules: [
      {
        id: 'mod_es_a2_1',
        courseId: 'course_spanish_a2',
        moduleNumber: 1,
        title: 'Module 1: El Pasado y Experiencias',
        description: 'Talking about the past and sharing experiences.',
        lessons: [
          {
            id: 'lesson_es_a2_1_1',
            courseId: 'course_spanish_a2',
            moduleId: 'mod_es_a2_1',
            lessonNumber: 1,
            title: 'Talking about Yesterday (Pretérito)',
            titleByNative: { ur: 'گزشتہ کل کا ذکر (فعل ماضی)' },
            description: 'Learn regular -ar, -er, and -ir verbs in the simple past tense.',
            estimatedMinutes: 15,
            objectives: [
              'Conjugate regular verbs in Pretérito Indefinido',
              'Use time markers like "ayer" (yesterday) and "anoche" (last night)',
            ],
            nativeExplanation: 'To talk about finished actions in the past, Spanish uses the "Pretérito Indefinido". Verbs have specific endings for each person: -é, -aste, -ó, -amos, -asteis, -aron for -ar verbs.',
            nativeExplanationByNative: {
              ur: 'ماضی کے مکمل کاموں کے ذکر کے لیے ہسپانوی میں "Pretérito Indefinido" استعمال ہوتا ہے۔ اس میں فعل کے آخر میں مخصوص اضافے کیے جاتے ہیں۔',
            },
            grammarRules: [
              {
                rule: 'Regular -AR Verbs in Pretérito',
                explanation: '-é, -aste, -ó, -amos, -asteis, -aron',
                examples: [
                  { target: 'Yo hablé con María ayer.', translation: 'I spoke with Maria yesterday.', translationByNative: { ur: 'میں نے کل ماریہ سے بات کی۔' } },
                ],
              },
            ],
            vocabulary: [
              {
                word: 'Ayer',
                phonetic: '[a-YER]',
                partOfSpeech: 'adverb',
                meaning: 'Yesterday',
                meaningByNative: { ur: 'کل (گزشتہ)' },
                example: 'Ayer comí en un restaurante.',
                exampleTranslation: 'Yesterday I ate at a restaurant.',
              },
            ],
            commonMistakes: [
              {
                wrong: 'Yo hablar ayer.',
                right: 'Yo hablé ayer.',
                explanation: 'Always conjugate the verb to match the past tense.',
              },
            ],
            items: [
              {
                id: 'es_a2_1_1_it1',
                type: 'multiple_choice',
                wordOrPhrase: 'Yo ____ (hablar) con mi madre anoche.',
                options: ['hablé', 'hablo', 'hablaré', 'hablaste'],
                correctAnswer: 'hablé',
              },
            ],
            quizQuestions: [
              {
                id: 'q_es_a2_1_1_1',
                question: 'What is the correct form of "comer" for "Yo" in the past?',
                options: ['comí', 'comió', 'comiste', 'comemos'],
                correctAnswer: 'comí',
              },
            ],
            summary: 'You learned how to talk about completed actions in the past using regular verbs.',
          },
        ],
      },
    ],
    lessons: [],
  },

  // ==========================================
  // JAPANESE JLPT PATHWAY (N5 - N3)
  // ==========================================
  {
    id: 'course_japanese_n5',
    title: 'Japanese Foundations (JLPT N5)',
    titleByNative: { ur: 'جاپانی زبان کی بنیادیں (JLPT N5)' },
    description: 'Begin Japanese mastery. Learn Hiragana, Katakana, basic Kanji, polite particles (wa, ga, o, ni), greetings, and daily Japanese sentence structures.',
    language: 'Japanese',
    languageCode: 'ja',
    level: 'JLPT N5',
    standard: 'JLPT',
    flag: '🇯🇵',
    category: 'Japanese Mastery',
    estimatedDuration: '8 hours',
    learningObjectives: [
      'Read and write Hiragana and Katakana fluently',
      'Master essential particles: は (wa), を (o), に (ni), で (de)',
      'Use the polite ~です (~desu) and ~ます (~masu) copula and verb endings',
      'Introduce yourself in natural Japanese (Jikoshoukai)',
    ],
    modules: [
      {
        id: 'mod_ja_n5_1',
        courseId: 'course_japanese_n5',
        moduleNumber: 1,
        title: 'Module 1: Greetings, Kana & Introductions',
        description: 'First steps in Japanese speaking and writing.',
        lessons: [
          {
            id: 'lesson_ja_n5_1_1',
            courseId: 'course_japanese_n5',
            moduleId: 'mod_ja_n5_1',
            lessonNumber: 1,
            title: 'Konnichiwa: Everyday Japanese Greetings',
            titleByNative: { ur: 'کونیچیوا: جاپانی سلام و اداب' },
            description: 'Greetings, polite bows, and self-introduction (Jikoshoukai).',
            estimatedMinutes: 15,
            objectives: [
              'Use Konnichiwa, Ohayou gozaimasu, and Konbanwa correctly',
              'Introduce yourself: はじめまして (Hajimemashite)',
              'Conclude introductions with よろしくおねがいします (Yoroshiku onegaishimasu)',
            ],
            nativeExplanation: 'Japanese communication incorporates respect and politeness. When meeting someone for the first time, start with "Hajimemashite" (Nice to meet you), say your name followed by "desu", and always conclude with "Yoroshiku onegaishimasu" (Please treat me favorably).',
            nativeExplanationByNative: {
              ur: 'جاپانی کلچر میں پہلی ملاقات پر "はじめまして (Hajimemashite)" کہا جاتا ہے، اس کے بعد اپنا نام بتا کر "desu" لگاتے ہیں، اور آخر میں "よろしくおねがいします (Yoroshiku onegaishimasu)" کہا جاتا ہے۔',
            },
            grammarRules: [
              {
                rule: 'Topic Marker Particle は (wa)',
                explanation: 'Written as the hiragana "ha", but pronounced "wa" when serving as the topic marker.',
                examples: [
                  { target: 'わたしは がくせいです。 (Watashi wa gakusei desu.)', translation: 'I am a student.', translationByNative: { ur: 'میں ایک طالب علم ہوں۔' } },
                ],
              },
            ],
            vocabulary: [
              {
                word: 'こんにちは (Konnichiwa)',
                phonetic: '[kon-nee-chee-wah]',
                partOfSpeech: 'interjection',
                meaning: 'Hello / Good afternoon',
                meaningByNative: { ur: 'ہیلو / السلام علیکم' },
                example: 'みなさん、こんにちは！',
                exampleTranslation: 'Hello everyone!',
              },
              {
                word: 'ありがとう (Arigatou)',
                phonetic: '[ah-ree-gah-toh]',
                partOfSpeech: 'phrase',
                meaning: 'Thank you',
                meaningByNative: { ur: 'شکریہ' },
                example: 'どうもありがとうございます。',
                exampleTranslation: 'Thank you very much.',
              },
            ],
            commonMistakes: [
              {
                wrong: 'Pronouncing topic particle は as "ha".',
                right: 'Pronounce it as "wa" when it marks the topic.',
                explanation: 'The particle は is an irregular pronunciation rule in Japanese grammar.',
              },
            ],
            items: [
              {
                id: 'ja_n5_it1',
                type: 'flashcard',
                wordOrPhrase: 'こんにちは (Konnichiwa)',
                meaning: 'Hello / Good afternoon',
                pronunciation: '[kon-nee-chee-wah]',
                exampleSentence: 'こんにちは、元気ですか？',
                exampleTranslation: 'Hello, how are you?',
              },
              {
                id: 'ja_n5_it2',
                type: 'multiple_choice',
                wordOrPhrase: 'わたし ____ たなかです。 (Fill in topic particle)',
                options: ['は (wa)', 'を (o)', 'に (ni)', 'で (de)'],
                correctAnswer: 'は (wa)',
              },
            ],
            quizQuestions: [
              {
                id: 'q_ja_1',
                question: 'Which phrase is said at the end of a self-introduction?',
                options: ['よろしくおねがいします', 'さようなら', 'おやすみなさい', 'いただきます'],
                correctAnswer: 'よろしくおねがいします',
              },
            ],
            summary: 'You mastered standard Japanese greetings, the topic particle は, and self-introductions.',
          },
        ],
      },
    ],
    lessons: [],
  },

  {
    id: 'course_japanese_n4',
    title: 'Japanese Lower Intermediate (JLPT N4)',
    titleByNative: { ur: 'جاپانی زیریں وسطی (JLPT N4)' },
    description: 'Master practical Japanese for daily life. Learn potential form, conditionals, and humble language basics.',
    language: 'Japanese',
    languageCode: 'ja',
    level: 'JLPT N4',
    standard: 'JLPT',
    flag: '🇯🇵',
    category: 'Japanese Mastery',
    estimatedDuration: '10 hours',
    learningObjectives: [
      'Express ability using the potential form (~eru/~rareru)',
      'Use various conditional forms: ~tara, ~ba, and ~nara',
      'Understand and use basic Keigo (polite language)',
      'Read and write common daily life Kanji',
    ],
    modules: [
      {
        id: 'mod_ja_n4_1',
        courseId: 'course_japanese_n4',
        moduleNumber: 1,
        title: 'Module 1: Potential & Ability',
        description: 'Expressing what you can and cannot do.',
        lessons: [
          {
            id: 'lesson_ja_n4_1_1',
            courseId: 'course_japanese_n4',
            moduleId: 'mod_ja_n4_1',
            lessonNumber: 1,
            title: 'Can you do it? The Potential Form',
            titleByNative: { ur: 'کیا آپ کر سکتے ہیں؟ (Potential Form)' },
            description: 'Learn how to conjugate verbs into the potential form to express ability.',
            estimatedMinutes: 18,
            objectives: [
              'Conjugate Group 1, 2, and 3 verbs into potential form',
              'Use the potential form in sentences with the particle が (ga)',
            ],
            nativeExplanation: 'The potential form is used to express ability or possibility. For Group 1 (u-verbs), change the last "u" sound to "e" and add "ru". For Group 2 (ru-verbs), replace "ru" with "rareru".',
            nativeExplanationByNative: {
              ur: 'کسی کام کو کرنے کی صلاحیت ظاہر کرنے کے لیے Potential Form استعمال ہوتی ہے۔',
            },
            grammarRules: [
              {
                rule: 'Potential Form Conjugation',
                explanation: 'Group 1: u -> e + ru. Group 2: ru -> rareru.',
                examples: [
                  { target: 'わたしは にほんごが はなせます。 (Watashi wa nihongo ga hanasemasu.)', translation: 'I can speak Japanese.', translationByNative: { ur: 'میں جاپانی بول سکتا ہوں۔' } },
                ],
              },
            ],
            vocabulary: [
              {
                word: 'はなせる (Hanaseru)',
                phonetic: '[ha-nah-seh-roo]',
                partOfSpeech: 'verb',
                meaning: 'To be able to speak',
                meaningByNative: { ur: 'بول سکنا' },
                example: 'えいごがはなせます۔',
                exampleTranslation: 'I can speak English.',
              },
            ],
            commonMistakes: [
              {
                wrong: 'にほんごをはなせます。',
                right: 'にほんごがはなせます。',
                explanation: 'Use particle が with potential form, not を.',
              },
            ],
            items: [
              {
                id: 'ja_n4_1_1_it1',
                type: 'multiple_choice',
                wordOrPhrase: 'くるまを ____ (unten suru - to drive) ことができますか？',
                options: ['うんてんできる', 'うんてんします', 'うんてんした', 'うんてんしなさい'],
                correctAnswer: 'うんてんできる',
              },
            ],
            quizQuestions: [
              {
                id: 'q_ja_n4_1',
                question: 'What is the potential form of "taberu"?',
                options: ['taberareru', 'taberu', 'taberu reru', 'tabenai'],
                correctAnswer: 'taberareru',
              },
            ],
            summary: 'You learned how to express ability using the potential form of verbs.',
          },
        ],
      },
    ],
    lessons: [],
  },

  {
    id: 'course_japanese_n3',
    title: 'Japanese Intermediate (JLPT N3)',
    titleByNative: { ur: 'جاپانی وسطی (JLPT N3)' },
    description: 'Bridge the gap between basic and advanced Japanese. Master passive and causative forms.',
    language: 'Japanese',
    languageCode: 'ja',
    level: 'JLPT N3',
    standard: 'JLPT',
    flag: '🇯🇵',
    category: 'Japanese Mastery',
    estimatedDuration: '12 hours',
    learningObjectives: [
      'Understand and use the passive (~reru/~rareru) and causative (~seru/~saseru) forms',
      'Express conjectures and rumors using ~sou, ~mitai, and ~rashii',
      'Read and write around 600 Kanji',
      'Follow natural speed conversations on daily topics',
    ],
    modules: [
      {
        id: 'mod_ja_n3_1',
        courseId: 'course_japanese_n3',
        moduleNumber: 1,
        title: 'Module 1: Passive & Causative',
        description: 'Advanced verb structures.',
        lessons: [
          {
            id: 'lesson_ja_n3_1_1',
            courseId: 'course_japanese_n3',
            moduleId: 'mod_ja_n3_1',
            lessonNumber: 1,
            title: 'The Passive Voice (~reru)',
            titleByNative: { ur: 'فعل مجہول (Passive Voice)' },
            description: 'Learn how to focus on the person affected by an action.',
            estimatedMinutes: 20,
            objectives: [
              'Conjugate verbs into passive form',
              'Use the passive voice to describe actions from the recipient’s perspective',
            ],
            nativeExplanation: 'The passive voice is used when something happens to a person. For Group 1, change "u" to "a" and add "reru". For Group 2, change "ru" to "rareru".',
            nativeExplanationByNative: {
              ur: 'جاپانی میں Passive Voice کا استعمال اس وقت ہوتا ہے جب کوئی کام کسی پر واقع ہوا ہو۔',
            },
            grammarRules: [
              {
                rule: 'Passive Form Conjugation',
                explanation: 'Group 1: u -> a + reru. Group 2: ru -> rareru.',
                examples: [
                  { target: 'あめにふられました。 (Ame ni furaremashita.)', translation: 'I was caught in the rain (it rained on me).', translationByNative: { ur: 'مجھ پر بارش ہوئی۔' } },
                ],
              },
            ],
            vocabulary: [
              {
                word: 'ほめる (Homeru)',
                phonetic: '[ho-meh-roo]',
                partOfSpeech: 'verb',
                meaning: 'To praise',
                meaningByNative: { ur: 'تعریف کرنا' },
                example: 'せんせいにほめられました۔',
                exampleTranslation: 'I was praised by the teacher.',
              },
            ],
            commonMistakes: [
              {
                wrong: 'あめをふられました۔',
                right: 'あめにふられました۔',
                explanation: 'Use particle に for the agent/cause in passive sentences.',
              },
            ],
            items: [
              {
                id: 'ja_n3_1_1_it1',
                type: 'multiple_choice',
                wordOrPhrase: 'しゅくだいを ____ (wasureru - to forget) まいました۔',
                options: ['わすれて', 'わすれた', 'わすレ', 'わすれられ'],
                correctAnswer: 'わすれて',
              },
            ],
            quizQuestions: [
              {
                id: 'q_ja_n3_1',
                question: 'What is the passive form of "shikaru" (to scold)?',
                options: ['shikarareru', 'shikareru', 'shikaseru', 'shikarenai'],
                correctAnswer: 'shikarareru',
              },
            ],
            summary: 'You learned how to conjugate and use verbs in the passive voice.',
          },
        ],
      },
    ],
    lessons: [],
  },

  // ==========================================
  // FRENCH CEFR PATHWAY (A1 - A2)
  // ==========================================
  {
    id: 'course_french_a1',
    title: 'French Essentials (A1)',
    titleByNative: { ur: 'فرانسیسی بنیادی باتیں (A1)' },
    description: 'Learn French from the ground up: pronunciation, nasal vowels, Être vs Avoir, café culture, and everyday greetings.',
    language: 'French',
    languageCode: 'fr',
    level: 'Beginner (A1)',
    standard: 'CEFR',
    flag: '🇫🇷',
    category: 'Daily Dialogue',
    estimatedDuration: '5 hours',
    learningObjectives: [
      'Pronounce French nasal sounds and accents with confidence',
      'Introduce yourself and ask polite questions',
      'Master the auxiliary verbs Être and Avoir in the present tense',
    ],
    modules: [
      {
        id: 'mod_fr_a1_1',
        courseId: 'course_french_a1',
        moduleNumber: 1,
        title: 'Module 1: Bonjour & Les Premiers Pas',
        description: 'First steps in conversational French.',
        lessons: [
          {
            id: 'lesson_french_greetings',
            courseId: 'course_french_a1',
            moduleId: 'mod_fr_a1_1',
            lessonNumber: 1,
            title: 'Salutations & Présentations',
            titleByNative: { ur: 'فرانسیسی میں سلام اور آداب' },
            description: 'Learn Bonjour, Bonsoir, introducing yourself, and polite cafe phrases.',
            estimatedMinutes: 10,
            objectives: ['Say Bonjour and Merci', 'Introduce yourself with Je m’appelle...'],
            nativeExplanation: 'French etiquette places great importance on saying "Bonjour" when entering any shop or greeting someone. Use "Je m’appelle [Name]" to state your name and "Enchanté" to say nice to meet you.',
            nativeExplanationByNative: {
              ur: 'فرانسیسی معاشرے میں دکان یا کسی محفل میں داخل ہوتے ہی "Bonjour" کہنا انتہائی ضروری آداب میں شمار ہوتا ہے۔ اپنا نام بتانے کے لیے کہیں: "Je m’appelle [نام]"۔',
            },
            grammarRules: [
              {
                rule: 'Verbs Être (to be) & Avoir (to have)',
                explanation: 'Je suis (I am), Tu es (You are), Il/Elle est (He/She is). J’ai (I have).',
                examples: [
                  { target: 'Je suis enchanté.', translation: 'I am pleased to meet you.' },
                ],
              },
            ],
            vocabulary: [
              {
                word: 'Bonjour',
                phonetic: '[bon-ZHOOR]',
                partOfSpeech: 'interjection',
                meaning: 'Hello / Good morning',
                meaningByNative: { ur: 'ہیلو / آداب' },
                example: 'Bonjour, comment allez-vous ?',
                exampleTranslation: 'Hello, how are you?',
              },
            ],
            commonMistakes: [
              {
                wrong: 'Saying "Je suis [name]" in formal introductions.',
                right: 'Use "Je m’appelle [name]".',
                explanation: 'In French, "Je m’appelle" is the natural, idiomatic way to introduce yourself.',
              },
            ],
            items: [
              {
                id: 'fr_1',
                type: 'flashcard',
                wordOrPhrase: 'Bonjour',
                meaning: 'Good day / Hello',
                pronunciation: '[bon-ZHOOR]',
                exampleSentence: 'Bonjour, je m’appelle Pierre.',
                exampleTranslation: 'Hello, my name is Pierre.',
              },
            ],
            quizQuestions: [
              {
                id: 'q_fr_1',
                question: 'How do you say "Thank you very much" in French?',
                options: ['Merci beaucoup', 'S’il vous plaît', 'De rien', 'Au revoir'],
                correctAnswer: 'Merci beaucoup',
              },
            ],
            summary: 'You learned fundamental French greetings and how to introduce yourself.',
          },
        ],
      },
    ],
    lessons: [],
  },

  {
    id: 'course_french_a2',
    title: 'French Elementary (A2)',
    titleByNative: { ur: 'فرانسیسی ابتدائی (A2)' },
    description: 'Advance your French. Master the Passé Composé, talk about your plans, and navigate complex daily interactions.',
    language: 'French',
    languageCode: 'fr',
    level: 'Elementary (A2)',
    standard: 'CEFR',
    flag: '🇫🇷',
    category: 'Daily Dialogue',
    estimatedDuration: '6 hours',
    learningObjectives: [
      'Talk about past events using the Passé Composé',
      'Ask for and give detailed directions',
      'Talk about future plans and intentions',
      'Describe your health and common ailments',
    ],
    modules: [
      {
        id: 'mod_fr_a2_1',
        courseId: 'course_french_a2',
        moduleNumber: 1,
        title: 'Module 1: Le Passé et les Projets',
        description: 'Talking about the past and future.',
        lessons: [
          {
            id: 'lesson_fr_a2_1_1',
            courseId: 'course_french_a2',
            moduleId: 'mod_fr_a2_1',
            lessonNumber: 1,
            title: 'Yesterday: The Passé Composé',
            titleByNative: { ur: 'گزشتہ کل: فعل ماضی (Passé Composé)' },
            description: 'Learn the most common past tense in French using Avoir and Être.',
            estimatedMinutes: 15,
            objectives: [
              'Form the Passé Composé with the auxiliary verb "avoir"',
              'Know which verbs use "être" in the past',
            ],
            nativeExplanation: 'The Passé Composé is used for specific actions in the past. It consists of an auxiliary verb (usually "avoir", sometimes "être") and the past participle.',
            nativeExplanationByNative: {
              ur: 'فرانسیسی میں ماضی کے مخصوص کاموں کے لیے Passé Composé استعمال ہوتا ہے۔',
            },
            grammarRules: [
              {
                rule: 'Passé Composé with Avoir',
                explanation: 'Avoir (present) + Past Participle.',
                examples: [
                  { target: 'J’ai mangé une pomme.', translation: 'I ate an apple.', translationByNative: { ur: 'میں نے ایک سیب کھایا۔' } },
                ],
              },
            ],
            vocabulary: [
              {
                word: 'Hier',
                phonetic: '[YER]',
                partOfSpeech: 'adverb',
                meaning: 'Yesterday',
                meaningByNative: { ur: 'کل (گزشتہ)' },
                example: 'Hier, j’ai fini mon travail.',
                exampleTranslation: 'Yesterday, I finished my work.',
              },
            ],
            commonMistakes: [
              {
                wrong: 'Je mangé hier.',
                right: 'J’ai mangé hier.',
                explanation: 'Do not forget the auxiliary verb (avoir/être) in Passé Composé.',
              },
            ],
            items: [
              {
                id: 'fr_a2_1_1_it1',
                type: 'multiple_choice',
                wordOrPhrase: 'Nous ____ (avoir) fini le projet.',
                options: ['avons', 'avez', 'ont', 'as'],
                correctAnswer: 'avons',
              },
            ],
            quizQuestions: [
              {
                id: 'q_fr_a2_1',
                question: 'What is the auxiliary verb for "aller" in the past?',
                options: ['être', 'avoir', 'faire', 'aller'],
                correctAnswer: 'être',
              },
            ],
            summary: 'You learned how to express actions in the past using the Passé Composé.',
          },
        ],
      },
    ],
    lessons: [],
  },

  // ==========================================
  // GERMAN CEFR PATHWAY (A1 - A2)
  // ==========================================
  {
    id: 'course_german_a1',
    title: 'German Essentials (A1)',
    titleByNative: { ur: 'جرمن بنیادی باتیں (A1)' },
    description: 'Learn German fundamentals: Begrüßung, the four cases, verb conjugations, and practical daily dialogue in Germany, Austria, and Switzerland.',
    language: 'German',
    languageCode: 'de',
    level: 'Beginner (A1)',
    standard: 'CEFR',
    flag: '🇩🇪',
    category: 'Daily Dialogue',
    estimatedDuration: '5 hours',
    learningObjectives: [
      'Introduce yourself using "Ich heiße..." and "Ich komme aus..."',
      'Understand the definite articles der, die, das',
      'Conjugate regular verbs in the present tense',
    ],
    modules: [
      {
        id: 'mod_de_a1_1',
        courseId: 'course_german_a1',
        moduleNumber: 1,
        title: 'Module 1: Begrüßung & Kennenlernen',
        description: 'First steps in German dialogue.',
        lessons: [
          {
            id: 'lesson_german_greetings',
            courseId: 'course_german_a1',
            moduleId: 'mod_de_a1_1',
            lessonNumber: 1,
            title: 'Begrüßung (Greetings & Introductions)',
            titleByNative: { ur: 'جرمن میں سلام اور تعارف' },
            description: 'Guten Tag, Wie geht’s, and introducing yourself in German.',
            estimatedMinutes: 10,
            objectives: ['Say Guten Tag and Auf Wiedersehen', 'State your name with Ich heiße...'],
            nativeExplanation: 'German has formal and informal registers. With friends, use "Hallo" and "Tschüss". In professional or polite settings, use "Guten Tag" and "Auf Wiedersehen". For introducing yourself, say "Ich heiße [Name]".',
            nativeExplanationByNative: {
              ur: 'جرمن زبان میں رسمی سلام "Guten Tag" (دن بخیر) اور رخصت کے وقت "Auf Wiedersehen" کہا جاتا ہے۔ اپنا نام بتانے کے لیے کہیں: "Ich heiße [نام]"۔',
            },
            grammarRules: [
              {
                rule: 'Verb Conjugation: sein (to be) & heißen (to be called)',
                explanation: 'Ich bin (I am), du bist (you are), er/sie ist (he/she is). Ich heiße (my name is).',
                examples: [
                  { target: 'Ich bin Student.', translation: 'I am a student.' },
                ],
              },
            ],
            vocabulary: [
              {
                word: 'Guten Tag',
                phonetic: '[GOO-ten TAHK]',
                partOfSpeech: 'phrase',
                meaning: 'Good day / Hello',
                meaningByNative: { ur: 'دن بخیر / آداب' },
                example: 'Guten Tag, wie geht es Ihnen?',
                exampleTranslation: 'Good day, how are you? (formal)',
              },
            ],
            commonMistakes: [
              {
                wrong: 'Mein Name ist... with lowercase nouns.',
                right: 'Capitalize ALL German nouns: "Mein Name ist...".',
                explanation: 'In German grammar, every noun must be capitalized.',
              },
            ],
            items: [
              {
                id: 'de_1',
                type: 'flashcard',
                wordOrPhrase: 'Guten Tag',
                meaning: 'Good day / Hello',
                pronunciation: '[GOO-ten TAHK]',
                exampleSentence: 'Guten Tag, ich heiße Thomas.',
                exampleTranslation: 'Good day, my name is Thomas.',
              },
            ],
            quizQuestions: [
              {
                id: 'q_de_1',
                question: 'How do you politely ask "How are you?" in formal German?',
                options: ['Wie geht es Ihnen?', 'Was machst du?', 'Wo bist du?', 'Alles gut?'],
                correctAnswer: 'Wie geht es Ihnen?',
              },
            ],
            summary: 'You mastered German polite greetings and the verb sein.',
          },
        ],
      },
    ],
    lessons: [],
  },

  {
    id: 'course_german_a2',
    title: 'German Elementary (A2)',
    titleByNative: { ur: 'جرمن ابتدائی (A2)' },
    description: 'Master the German Perfekt tense, discuss your career, and navigate professional environments.',
    language: 'German',
    languageCode: 'de',
    level: 'Elementary (A2)',
    standard: 'CEFR',
    flag: '🇩🇪',
    category: 'Daily Dialogue',
    estimatedDuration: '7 hours',
    learningObjectives: [
      'Describe past actions using the Perfekt tense',
      'Use reflexive verbs in daily routines',
      'Express wishes and polite requests using the Konjunktiv II',
      'Understand and use prepositional cases (Dativ and Akkusativ)',
    ],
    modules: [
      {
        id: 'mod_de_a2_1',
        courseId: 'course_german_a2',
        moduleNumber: 1,
        title: 'Module 1: Arbeit und Gesundheit',
        description: 'Work life and staying healthy.',
        lessons: [
          {
            id: 'lesson_de_a2_1_1',
            courseId: 'course_german_a2',
            moduleId: 'mod_de_a2_1',
            lessonNumber: 1,
            title: 'Talking about the Past (Perfekt)',
            titleByNative: { ur: 'ماضی کا ذکر (فعل ماضی Perfekt)' },
            description: 'Learn the primary past tense used in spoken German.',
            estimatedMinutes: 18,
            objectives: [
              'Form the Perfekt with the auxiliary verb "haben"',
              'Understand the position of the past participle',
            ],
            nativeExplanation: 'In spoken German, the "Perfekt" is common for the past. It uses "haben" or "sein", and the past participle usually starts with "ge-" and goes to the end.',
            nativeExplanationByNative: {
              ur: 'جرمن زبان بول چال میں ماضی کے لیے "Perfekt" سب سے زیادہ استعمال ہوتا ہے۔',
            },
            grammarRules: [
              {
                rule: 'Perfekt with "haben"',
                explanation: 'Haben (present) + ... + Partizip II.',
                examples: [
                  { target: 'Ich habe Pizza gegessen.', translation: 'I ate pizza.', translationByNative: { ur: 'میں نے پیزا کھایا۔' } },
                ],
              },
            ],
            vocabulary: [
              {
                word: 'Gestern',
                phonetic: '[GES-tern]',
                partOfSpeech: 'adverb',
                meaning: 'Yesterday',
                meaningByNative: { ur: 'کل (گزشتہ)' },
                example: 'Gestern habe ich gearbeitet.',
                exampleTranslation: 'Yesterday I worked.',
              },
            ],
            commonMistakes: [
              {
                wrong: 'Ich habe gegessen Pizza.',
                right: 'Ich habe Pizza gegessen.',
                explanation: 'The past participle MUST go to the end.',
              },
            ],
            items: [
              {
                id: 'de_a2_1_1_it1',
                type: 'multiple_choice',
                wordOrPhrase: 'Ich ____ (haben) gestern viel gelernt.',
                options: ['habe', 'hast', 'hat', 'haben'],
                correctAnswer: 'habe',
              },
            ],
            quizQuestions: [
              {
                id: 'q_de_a2_1',
                question: 'Where does the past participle go in a German Perfekt sentence?',
                options: ['At the end', 'After the auxiliary verb', 'At the beginning', 'Between the subject and verb'],
                correctAnswer: 'At the end',
              },
            ],
            summary: 'You learned how to talk about the past in German using the Perfekt tense.',
          },
        ],
      },
    ],
    lessons: [],
  },
];

// Ensure all courses have their `lessons` array populated from their modules
CURATED_COURSES.forEach(course => {
  if (course.modules && course.modules.length > 0) {
    const allModuleLessons: Lesson[] = [];
    course.modules.forEach(m => {
      if (m.lessons && m.lessons.length > 0) {
        allModuleLessons.push(...m.lessons);
      }
    });
    course.lessons = allModuleLessons;
  }
});

// Master vocabulary catalog fallback
export const MASTER_VOCABULARY_CATALOG = [
  {
    id: 'm_en_1',
    wordOrPhrase: 'Accomplishment',
    meaning: 'Something that has been achieved successfully',
    meaningByNative: { ur: 'کامیابی / کارنامہ', es: 'Logro' },
    pronunciation: '[əˈkʌm.plɪʃ.mənt]',
    language: 'English',
    level: 'B2',
    partOfSpeech: 'noun',
    exampleSentence: 'Finishing the project ahead of schedule was a major accomplishment.',
    exampleTranslation: 'Finishing the project ahead of schedule was a major accomplishment.',
    exampleTranslationByNative: { ur: 'منصوبہ وقت سے پہلے مکمل کرنا ایک بڑا کارنامہ تھا۔' },
  },
  {
    id: 'm_en_2',
    wordOrPhrase: 'Opportunity',
    meaning: 'A set of circumstances that makes it possible to do something',
    meaningByNative: { ur: 'موقع / امکان', es: 'Oportunidad' },
    pronunciation: '[ˌɒp.əˈtʃuː.nə.ti]',
    language: 'English',
    level: 'A2',
    partOfSpeech: 'noun',
    exampleSentence: 'Learning languages opens up global career opportunities.',
    exampleTranslation: 'Learning languages opens up global career opportunities.',
    exampleTranslationByNative: { ur: 'زبانیں سیکھنا عالمی کیریئر کے مواقع کھولتا ہے۔' },
  },
  {
    id: 'm_1',
    wordOrPhrase: 'El viaje',
    meaning: 'The trip / journey',
    meaningByNative: { ur: 'سفر' },
    pronunciation: '[el VYAH-khe]',
    language: 'Spanish',
    level: 'A1',
    partOfSpeech: 'noun',
    exampleSentence: 'Buen viaje a España.',
    exampleTranslation: 'Have a good trip to Spain.',
  },
  {
    id: 'm_3',
    wordOrPhrase: 'Le rendez-vous',
    meaning: 'Appointment / Meeting',
    meaningByNative: { ur: 'ملاقات / اپوائنٹمنٹ' },
    pronunciation: '[luh ron-day-voo]',
    language: 'French',
    level: 'A2',
    partOfSpeech: 'noun',
    exampleSentence: 'J’ai un rendez-vous à 14h.',
    exampleTranslation: 'I have an appointment at 2 PM.',
  },
  {
    id: 'm_4',
    wordOrPhrase: 'すばらしい (Subarashii)',
    meaning: 'Wonderful / Splendid',
    meaningByNative: { ur: 'شاندار / زبردست' },
    pronunciation: '[soo-bah-rah-shee]',
    language: 'Japanese',
    level: 'N5',
    partOfSpeech: 'adjective',
    exampleSentence: 'すばらしい天気ですね。',
    exampleTranslation: 'It’s wonderful weather, isn’t it?',
  },
  {
    id: 'm_5',
    wordOrPhrase: 'Ausgezeichnet',
    meaning: 'Excellent / Outstanding',
    meaningByNative: { ur: 'بہترین / ممتاز' },
    pronunciation: '[OWS-ge-tsykh-net]',
    language: 'German',
    level: 'A2',
    partOfSpeech: 'adjective',
    exampleSentence: 'Das Essen schmeckt ausgezeichnet.',
    exampleTranslation: 'The food tastes excellent.',
  },
];

// Helper functions for dynamic language-pair and localized retrieval

/**
 * Filter courses strictly by the target language code.
 * Ensures Urdu native speakers learning English see ONLY English courses.
 */
export function getCoursesForTargetLanguage(targetCode: string): Course[] {
  const norm = (targetCode || '').trim().toLowerCase();
  return CURATED_COURSES.filter(c => {
    return c.languageCode.toLowerCase() === norm ||
      c.language.toLowerCase() === norm ||
      (norm === 'en' && c.languageCode === 'en') ||
      (norm === 'english' && c.languageCode === 'en');
  });
}

/**
 * Retrieve a course by its unique ID
 */
export function getCourseById(courseId: string): Course | undefined {
  return CURATED_COURSES.find(c => c.id === courseId);
}

/**
 * Retrieve lessons for a specific course
 */
export function getLessonsForCourse(courseId: string): Lesson[] {
  const course = getCourseById(courseId);
  return course?.lessons || [];
}

/**
 * Get localized string based on the learner's native language code.
 * Falls back to default text if localization is missing.
 */
export function getLocalizedText(
  defaultText: string,
  localizations?: Record<string, string>,
  nativeCode?: string
): string {
  if (!nativeCode || !localizations) return defaultText;
  const norm = nativeCode.toLowerCase().substring(0, 2);
  return localizations[norm] || localizations[nativeCode] || defaultText;
}
