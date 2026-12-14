/**
 * Level-adaptive practice content & quiz builders for NixTalk Learn.
 * Aligns exercises to Beginner (A1-A2), Intermediate (B1-B2), and Advanced (C1-C2).
 */

import { normalizeLearnLevel } from './companionMemory';
import { UserVocabularyItem } from './learningService';
import { PracticeItem } from '../components/learning/PracticeMode';

export interface GrammarExerciseQuestion {
  id: string;
  topic: string;
  level: 'Beginner (A1-A2)' | 'Intermediate (B1-B2)' | 'Advanced (C1-C2)';
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface EverydayExpressionItem {
  id: string;
  situation: string;
  level: 'Beginner (A1-A2)' | 'Intermediate (B1-B2)' | 'Advanced (C1-C2)';
  phrase: string;
  meaning: string;
  responsePrompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface SentenceExerciseSpec {
  id: string;
  level: 'Beginner (A1-A2)' | 'Intermediate (B1-B2)' | 'Advanced (C1-C2)';
  meaning: string;
  correctSentence: string;
  scrambledWords: string[];
}

const GRAMMAR_EXERCISES: GrammarExerciseQuestion[] = [
  {
    id: 'gram_beg_1',
    topic: 'Present Simple (do / does)',
    level: 'Beginner (A1-A2)',
    prompt: '____ she live near the train station?',
    options: ['Does', 'Do', 'Is'],
    correctIndex: 0,
    explanation: 'Use "Does" with third-person singular subjects (he, she, it) in present simple questions.',
  },
  {
    id: 'gram_beg_2',
    topic: 'Prepositions of Time (in / on / at)',
    level: 'Beginner (A1-A2)',
    prompt: 'Our English class starts ____ 9:30 AM.',
    options: ['in', 'at', 'on'],
    correctIndex: 1,
    explanation: 'Use "at" for exact clock times (at 9:30 AM, at noon).',
  },
  {
    id: 'gram_beg_3',
    topic: 'Past Simple Irregular Verbs',
    level: 'Beginner (A1-A2)',
    prompt: 'Yesterday we ____ to the neighborhood market.',
    options: ['go', 'goed', 'went'],
    correctIndex: 2,
    explanation: '"Went" is the irregular past tense form of "go".',
  },
  {
    id: 'gram_beg_4',
    topic: 'Countable vs. Uncountable',
    level: 'Beginner (A1-A2)',
    prompt: 'How ____ water do you drink every day?',
    options: ['much', 'many', 'few'],
    correctIndex: 0,
    explanation: 'Use "much" with uncountable nouns like water, time, or advice.',
  },
  {
    id: 'gram_int_1',
    topic: 'Present Perfect vs. Past Simple',
    level: 'Intermediate (B1-B2)',
    prompt: 'I ____ in this city since 2022.',
    options: ['live', 'have lived', 'am living'],
    correctIndex: 1,
    explanation: 'Use the present perfect ("have lived") with "since" to describe an action that started in the past and continues now.',
  },
  {
    id: 'gram_int_2',
    topic: 'Second Conditional',
    level: 'Intermediate (B1-B2)',
    prompt: 'If I had more free time, I ____ practice speaking every morning.',
    options: ['will', 'would', 'would have'],
    correctIndex: 1,
    explanation: 'Second conditional pairs Past Simple in the if-clause with "would + base verb" for hypothetical present situations.',
  },
  {
    id: 'gram_int_3',
    topic: 'Verb + Gerund vs. Infinitive',
    level: 'Intermediate (B1-B2)',
    prompt: 'She suggested ____ the meeting until Thursday afternoon.',
    options: ['moving', 'to move', 'move'],
    correctIndex: 0,
    explanation: 'The verb "suggest" is followed by a gerund (-ing form), not "to + infinitive".',
  },
  {
    id: 'gram_int_4',
    topic: 'Modals of Deduction',
    level: 'Intermediate (B1-B2)',
    prompt: 'He left his umbrella on the desk — he ____ have been in a rush.',
    options: ['must', 'can', 'should'],
    correctIndex: 0,
    explanation: '"Must have + past participle" expresses strong logical certainty about a past event.',
  },
  {
    id: 'gram_adv_1',
    topic: 'Negative Inversion',
    level: 'Advanced (C1-C2)',
    prompt: 'Not only ____ the deadline, but she also reduced project costs.',
    options: ['she met', 'did she meet', 'she did meet'],
    correctIndex: 1,
    explanation: 'When a negative or restrictive adverbial like "Not only" starts a sentence, invert the auxiliary verb and subject ("did she meet").',
  },
  {
    id: 'gram_adv_2',
    topic: 'Mixed Conditionals',
    level: 'Advanced (C1-C2)',
    prompt: 'If they had prepared more thoroughly, they ____ more confident right now.',
    options: ['would feel', 'would have felt', 'felt'],
    correctIndex: 0,
    explanation: 'A past unreal condition affecting a present result uses "had + past participle" -> "would + base verb".',
  },
  {
    id: 'gram_adv_3',
    topic: 'Subjunctive & Formal Register',
    level: 'Advanced (C1-C2)',
    prompt: 'The committee recommended that every applicant ____ a short sample.',
    options: ['submits', 'submit', 'submitted'],
    correctIndex: 1,
    explanation: 'After verbs of recommendation ("recommend that..."), formal English uses the bare subjunctive ("submit").',
  },
  {
    id: 'gram_adv_4',
    topic: 'Cleft Sentences for Emphasis',
    level: 'Advanced (C1-C2)',
    prompt: '____ impressed the client was our team’s clear communication.',
    options: ['What', 'That', 'Which'],
    correctIndex: 0,
    explanation: 'Use a "What"-cleft ("What impressed the client was...") to spotlight the key idea.',
  },
];

const SENTENCE_EXERCISES: SentenceExerciseSpec[] = [
  {
    id: 'sent_beg_1',
    level: 'Beginner (A1-A2)',
    meaning: 'Ask politely for the nearest bus stop',
    correctSentence: 'Excuse me, where is the nearest bus stop?',
    scrambledWords: ['nearest', 'bus', 'Excuse', 'me,', 'the', 'where', 'stop?', 'is'],
  },
  {
    id: 'sent_beg_2',
    level: 'Beginner (A1-A2)',
    meaning: 'Say you are practicing English daily',
    correctSentence: 'I practice speaking English every morning.',
    scrambledWords: ['every', 'English', 'I', 'morning.', 'speaking', 'practice'],
  },
  {
    id: 'sent_beg_3',
    level: 'Beginner (A1-A2)',
    meaning: 'Ask someone to speak a bit slower',
    correctSentence: 'Could you speak a little slower, please?',
    scrambledWords: ['little', 'please?', 'speak', 'Could', 'slower,', 'a', 'you'],
  },
  {
    id: 'sent_int_1',
    level: 'Intermediate (B1-B2)',
    meaning: 'Explain why you are calling about a schedule',
    correctSentence: 'I am calling to confirm our appointment tomorrow.',
    scrambledWords: ['tomorrow.', 'appointment', 'to', 'calling', 'am', 'our', 'I', 'confirm'],
  },
  {
    id: 'sent_int_2',
    level: 'Intermediate (B1-B2)',
    meaning: 'Share your preference politely at work',
    correctSentence: 'Would it be possible to move our call to Friday?',
    scrambledWords: ['our', 'Friday?', 'it', 'move', 'to', 'possible', 'be', 'call', 'to', 'Would'],
  },
  {
    id: 'sent_int_3',
    level: 'Intermediate (B1-B2)',
    meaning: 'Express polite disagreement with a balanced point',
    correctSentence: 'I see your point, although I think we need more time.',
    scrambledWords: ['time.', 'more', 'point,', 'your', 'see', 'think', 'need', 'we', 'although', 'I', 'I'],
  },
  {
    id: 'sent_adv_1',
    level: 'Advanced (C1-C2)',
    meaning: 'Summarize a trade-off clearly in a discussion',
    correctSentence: 'While the timeline is tight, the long-term benefits outweigh the risks.',
    scrambledWords: ['the', 'tight,', 'timeline', 'benefits', 'long-term', 'is', 'While', 'risks.', 'outweigh', 'the', 'the'],
  },
  {
    id: 'sent_adv_2',
    level: 'Advanced (C1-C2)',
    meaning: 'Use inversion for clear emphasis',
    correctSentence: 'Rarely have we seen such steady progress in one month.',
    scrambledWords: ['seen', 'progress', 'Rarely', 'one', 'we', 'in', 'steady', 'have', 'such', 'month.'],
  },
  {
    id: 'sent_adv_3',
    level: 'Advanced (C1-C2)',
    meaning: 'Diplomatically propose a compromise',
    correctSentence: 'Perhaps we could pilot the new approach before rolling it out.',
    scrambledWords: ['out.', 'approach', 'it', 'before', 'new', 'could', 'the', 'rolling', 'pilot', 'we', 'Perhaps'],
  },
];

const EVERYDAY_EXERCISES: EverydayExpressionItem[] = [
  {
    id: 'day_beg_1',
    situation: 'Ordering at a Café',
    level: 'Beginner (A1-A2)',
    phrase: 'Can I get a medium iced coffee to go?',
    meaning: 'Polite everyday way to order a drink to take away.',
    responsePrompt: 'What is the most natural way to ask for the bill?',
    options: [
      'Could I have the check, please?',
      'Give me money paper.',
      'Where does the pay live?',
    ],
    correctIndex: 0,
    explanation: '"Could I have the check (or bill), please?" is polite and natural in any café or restaurant.',
  },
  {
    id: 'day_beg_2',
    situation: 'Asking for Repetition',
    level: 'Beginner (A1-A2)',
    phrase: 'Sorry, I missed that — could you say it again?',
    meaning: 'Friendly way to ask someone to repeat something.',
    responsePrompt: 'Which reply sounds natural when someone says "Nice to meet you"?',
    options: [
      'Nice to meet you too!',
      'Yes, I know it.',
      'See you yesterday!',
    ],
    correctIndex: 0,
    explanation: '"Nice to meet you too!" is the standard warm response for first introductions.',
  },
  {
    id: 'day_beg_3',
    situation: 'Asking for Help in a Store',
    level: 'Beginner (A1-A2)',
    phrase: 'Excuse me, where can I find the batteries?',
    meaning: 'Polite way to ask staff where an item is located.',
    responsePrompt: 'How do you politely thank someone who helped you?',
    options: [
      'Thank you so much for your help!',
      'Give me another one.',
      'I am leaving now.',
    ],
    correctIndex: 0,
    explanation: '"Thank you so much for your help!" sounds polite, warm, and natural in everyday situations.',
  },
  {
    id: 'day_int_1',
    situation: 'Small Talk & Follow-ups',
    level: 'Intermediate (B1-B2)',
    phrase: 'How has your week been treating you so far?',
    meaning: 'Natural conversational opener beyond "How are you?".',
    responsePrompt: 'Your teammate says "I am swamped today." What does that mean?',
    options: [
      'They are extremely busy right now.',
      'They are going swimming after work.',
      'They forgot their umbrella.',
    ],
    correctIndex: 0,
    explanation: '"Swamped" is a common everyday idiom meaning overwhelmed with work or tasks.',
  },
  {
    id: 'day_int_2',
    situation: 'Clarifying Plans',
    level: 'Intermediate (B1-B2)',
    phrase: 'Just to make sure we are on the same page...',
    meaning: 'Used to confirm shared understanding before proceeding.',
    responsePrompt: 'Which phrase politely declines an invitation without sounding rude?',
    options: [
      'I would love to, but I already have plans that evening.',
      'No, I refuse your invitation.',
      'Do not invite me then.',
    ],
    correctIndex: 0,
    explanation: 'Appreciating the invite ("I would love to") followed by "but..." softens a refusal naturally.',
  },
  {
    id: 'day_int_3',
    situation: 'Giving Constructive Updates',
    level: 'Intermediate (B1-B2)',
    phrase: 'Heads up — traffic is heavy, so I might be ten minutes late.',
    meaning: '"Heads up" politely alerts someone early about a change or delay.',
    responsePrompt: 'What does "play it by ear" mean when making weekend plans?',
    options: [
      'Decide flexibly as things happen rather than fixing a strict schedule.',
      'Listen to music with headphones all weekend.',
      'Cancel every plan immediately.',
    ],
    correctIndex: 0,
    explanation: '"Play it by ear" means keeping plans flexible and deciding in the moment.',
  },
  {
    id: 'day_adv_1',
    situation: 'Professional Nuance',
    level: 'Advanced (C1-C2)',
    phrase: 'Let us table this for now and revisit it once we have numbers.',
    meaning: 'Postpone discussion until better data is available (US usage).',
    responsePrompt: 'What is the most diplomatic way to push back on an unrealistic deadline?',
    options: [
      'To maintain quality, could we phase the delivery across two milestones?',
      'That deadline is completely impossible for anyone.',
      'We will just skip testing if you want it Friday.',
    ],
    correctIndex: 0,
    explanation: 'Framing pushback around shared quality and proposing an actionable alternative is persuasive and collaborative.',
  },
  {
    id: 'day_adv_2',
    situation: 'Expressing Subtle Agreement',
    level: 'Advanced (C1-C2)',
    phrase: 'That is a fair point, though it hinges on user adoption.',
    meaning: 'Acknowledges validity while introducing a key condition.',
    responsePrompt: 'Which expression smoothly bridges back to the main agenda?',
    options: [
      'Coming back to our main objective for today...',
      'Stop talking about that side topic now.',
      'Anyway, forget what you just said.',
    ],
    correctIndex: 0,
    explanation: '"Coming back to our main objective..." keeps discussions focused respectfully.',
  },
  {
    id: 'day_adv_3',
    situation: 'De-escalating Disagreement',
    level: 'Advanced (C1-C2)',
    phrase: 'I appreciate your concern here — let us look at the underlying constraint.',
    meaning: 'Validates the other person while steering toward root-cause problem solving.',
    responsePrompt: 'Which phrasing diplomatically asks for evidence without sounding accusatory?',
    options: [
      'Could you walk me through the data behind that assumption?',
      'That sounds made up — prove it.',
      'Why would anyone believe that claim?',
    ],
    correctIndex: 0,
    explanation: '"Could you walk me through the data behind that assumption?" invites clarity collaboratively.',
  },
];

const CURATED_VOCAB_BANK_BY_LEVEL: Record<
  'Beginner (A1-A2)' | 'Intermediate (B1-B2)' | 'Advanced (C1-C2)',
  Array<{ word: string; pronunciation: string; meaning: string; example: string }>
> = {
  'Beginner (A1-A2)': [
    { word: 'appointment', pronunciation: '/əˈpɔɪntmənt/', meaning: 'A planned meeting at a set time', example: 'I have a dentist appointment at 3 PM.' },
    { word: 'borrow', pronunciation: '/ˈbɒrəʊ/', meaning: 'To take and use something temporarily', example: 'Can I borrow your pen for a minute?' },
    { word: 'neighbor', pronunciation: '/ˈneɪbər/', meaning: 'A person living next door or nearby', example: 'My neighbor is always friendly.' },
    { word: 'receipt', pronunciation: '/rɪˈsiːt/', meaning: 'Paper or digital proof of payment', example: 'Could I have a receipt, please?' },
    { word: 'schedule', pronunciation: '/ˈskedʒuːl/', meaning: 'A plan of activities and times', example: 'My morning schedule is very busy.' },
    { word: 'recommend', pronunciation: '/ˌrekəˈmend/', meaning: 'To suggest something as good', example: 'Which dish do you recommend?' },
  ],
  'Intermediate (B1-B2)': [
    { word: 'collaborate', pronunciation: '/kəˈlæbəreɪt/', meaning: 'To work jointly with others on a task', example: 'Our teams collaborate closely every week.' },
    { word: 'Clarify', pronunciation: '/ˈklærəfaɪ/', meaning: 'To make a statement clearer and easier to understand', example: 'Could you clarify what you meant by the deadline?' },
    { word: 'reliable', pronunciation: '/rɪˈlaɪəbl/', meaning: 'Consistently trustworthy and dependable', example: 'She is a very reliable colleague.' },
    { word: 'compromise', pronunciation: '/ˈkɒmprəmaɪz/', meaning: 'An agreement reached by mutual adjustment', example: 'Both sides found a practical compromise.' },
    { word: 'perspective', pronunciation: '/pərˈspektɪv/', meaning: 'A particular attitude or point of view', example: 'Hearing another perspective helped me decide.' },
    { word: 'figure out', pronunciation: '/ˈfɪɡjər aʊt/', meaning: 'To solve or understand something after thinking', example: 'Let us figure out the quickest route.' },
  ],
  'Advanced (C1-C2)': [
    { word: 'nuance', pronunciation: '/ˈnjuːɑːns/', meaning: 'A subtle difference in meaning, tone, or expression', example: 'Pay attention to the nuance between those two verbs.' },
    { word: 'pragmatic', pronunciation: '/præɡˈmætɪk/', meaning: 'Dealing with things sensibly and realistically', example: 'We took a pragmatic approach to the budget.' },
    { word: 'articulate', pronunciation: '/ɑːrˈtɪkjələt/', meaning: 'Expressing ideas clearly and fluently', example: 'She gave an articulate overview of the strategy.' },
    { word: 'ramification', pronunciation: '/ˌræmɪfɪˈkeɪʃn/', meaning: 'A complex or unwelcome consequence of an action', example: 'Have you considered the long-term ramifications?' },
    { word: 'mitigate', pronunciation: '/ˈmɪtɪɡeɪt/', meaning: 'To make something less severe or painful', example: 'Clear documentation helps mitigate misunderstandings.' },
    { word: 'hinge on', pronunciation: '/hɪndʒ ɒn/', meaning: 'To depend completely on something', example: 'The launch date hinges on final security testing.' },
  ],
};

function getNormalizedTier(level?: string): 'Beginner (A1-A2)' | 'Intermediate (B1-B2)' | 'Advanced (C1-C2)' {
  const norm = normalizeLearnLevel(level, 'English');
  if (norm === 'Advanced (C1-C2)') return 'Advanced (C1-C2)';
  if (norm === 'Intermediate (B1-B2)') return 'Intermediate (B1-B2)';
  return 'Beginner (A1-A2)';
}

export function getGrammarPracticeForLevel(
  level?: string,
  knownWeaknesses: string[] = []
): GrammarExerciseQuestion[] {
  const tier = getNormalizedTier(level);
  const matching = GRAMMAR_EXERCISES.filter(q => q.level === tier);
  const weaknessLower = knownWeaknesses.map(w => w.toLowerCase());
  return [...matching].sort((a, b) => {
    const aMatch = weaknessLower.some(w => a.topic.toLowerCase().includes(w) || a.explanation.toLowerCase().includes(w));
    const bMatch = weaknessLower.some(w => b.topic.toLowerCase().includes(w) || b.explanation.toLowerCase().includes(w));
    return Number(bMatch) - Number(aMatch);
  });
}

export function getSentenceExercisesForLevel(level?: string): SentenceExerciseSpec[] {
  const tier = getNormalizedTier(level);
  return SENTENCE_EXERCISES.filter(s => s.level === tier);
}

export function getEverydayExercisesForLevel(level?: string): EverydayExpressionItem[] {
  const tier = getNormalizedTier(level);
  return EVERYDAY_EXERCISES.filter(e => e.level === tier);
}

export function buildVocabularyQuizItems(
  savedVocabulary: UserVocabularyItem[],
  level?: string,
  mode: 'flashcard' | 'multiple_choice' | 'mixed' = 'mixed',
  dueOnly = false
): { items: PracticeItem[]; usesSavedWords: boolean; dueCount: number } {
  const tier = getNormalizedTier(level);
  const fallbackPool = CURATED_VOCAB_BANK_BY_LEVEL[tier];
  const nowMs = Date.now();

  const isDue = (item: UserVocabularyItem) => {
    if (!item.nextReviewAt) return true;
    const ms = Date.parse(String(item.nextReviewAt));
    return Number.isNaN(ms) || ms <= nowMs;
  };

  const dueCount = (savedVocabulary || []).filter(isDue).length;

  const baseList = dueOnly
    ? (savedVocabulary || []).filter(isDue)
    : savedVocabulary || [];

  // Prioritize due-for-review items first, then learning -> reviewed -> mastered
  const sortedSaved = [...baseList].sort((a, b) => {
    const dueDiff = Number(isDue(b)) - Number(isDue(a));
    if (dueDiff !== 0) return dueDiff;
    const scoreStatus = (s?: string) => (s === 'learning' ? 0 : s === 'reviewed' ? 1 : 2);
    return scoreStatus(a.status) - scoreStatus(b.status);
  });

  const usesSavedWords = sortedSaved.length > 0;
  const sourceEntries = usesSavedWords
    ? sortedSaved.slice(0, 10).map(v => ({
        id: v.id,
        wordOrPhrase: v.wordOrPhrase,
        meaning: v.meaning,
        pronunciation: v.pronunciation,
        exampleSentence: v.exampleSentence,
        exampleTranslation: v.exampleTranslation,
      }))
    : fallbackPool.map((v, idx) => ({
        id: `curated_${tier}_${idx}`,
        wordOrPhrase: v.word,
        meaning: v.meaning,
        pronunciation: v.pronunciation,
        exampleSentence: v.example,
        exampleTranslation: undefined,
      }));

  const allDistractorMeanings = Array.from(
    new Set([
      ...sourceEntries.map(s => s.meaning),
      ...fallbackPool.map(f => f.meaning),
      ...CURATED_VOCAB_BANK_BY_LEVEL['Beginner (A1-A2)'].map(f => f.meaning),
      ...CURATED_VOCAB_BANK_BY_LEVEL['Intermediate (B1-B2)'].map(f => f.meaning),
    ])
  );

  const items: PracticeItem[] = sourceEntries.map((entry, idx) => {
    const type: PracticeItem['type'] =
      mode === 'flashcard'
        ? 'flashcard'
        : mode === 'multiple_choice'
        ? 'multiple_choice'
        : idx % 2 === 0
        ? 'multiple_choice'
        : 'flashcard';

    const distractors = allDistractorMeanings
      .filter(m => m.toLowerCase() !== entry.meaning.toLowerCase())
      .slice(0, 3);

    const options = [entry.meaning, ...distractors].sort((a, b) => a.localeCompare(b));

    return {
      id: entry.id,
      wordOrPhrase: entry.wordOrPhrase,
      meaning: entry.meaning,
      pronunciation: entry.pronunciation,
      exampleSentence: entry.exampleSentence,
      exampleTranslation: entry.exampleTranslation,
      type,
      options: type === 'multiple_choice' ? options : undefined,
      explanation: entry.exampleSentence
        ? `Example usage: "${entry.exampleSentence}"`
        : `Meaning of "${entry.wordOrPhrase}": ${entry.meaning}`,
    };
  });

  return { items, usesSavedWords, dueCount };
}

export type SentenceDrillCategory =
  | 'word_order'
  | 'identify_svo'
  | 'affirmative_negative'
  | 'statement_question'
  | 'error_correction'
  | 'tense_transform'
  | 'combine_sentences'
  | 'rewrite_structure';

export interface SentenceGrammarDrill {
  id: string;
  category: SentenceDrillCategory;
  categoryLabel: string;
  level: 'Beginner (A1-A2)' | 'Intermediate (B1-B2)' | 'Advanced (C1-C2)';
  instruction: string;
  prompt: string;
  options?: string[];
  scrambledWords?: string[];
  correctAnswer: string;
  acceptableAnswers?: string[];
  hint: string;
  ruleExplanation: string;
  relatedTopicId?: string;
}

const SENTENCE_GRAMMAR_DRILLS: SentenceGrammarDrill[] = [
  // Beginner (A1-A2)
  {
    id: 'drill_beg_svo_1',
    category: 'identify_svo',
    categoryLabel: 'Subject / Verb / Object',
    level: 'Beginner (A1-A2)',
    instruction: 'Identify the OBJECT in this sentence:',
    prompt: '"Sara reads a book every evening."',
    options: ['Sara', 'reads', 'a book', 'every evening'],
    correctAnswer: 'a book',
    hint: 'Ask "Sara reads WHAT?" to find the direct object receiving the action.',
    ruleExplanation: 'In English SVO word order, "Sara" is the subject, "reads" is the verb, and "a book" is the object.',
    relatedTopicId: 'en_gram_m01_t02',
  },
  {
    id: 'drill_beg_neg_1',
    category: 'affirmative_negative',
    categoryLabel: 'Affirmative → Negative',
    level: 'Beginner (A1-A2)',
    instruction: 'Convert this affirmative sentence into a NEGATIVE sentence:',
    prompt: 'She drinks coffee at night.',
    correctAnswer: 'She does not drink coffee at night.',
    acceptableAnswers: ["She doesn't drink coffee at night."],
    hint: 'Use "does not" (or "doesn\'t") before the base verb "drink" (drop the -s).',
    ruleExplanation: 'Present Simple negative for he/she/it uses "does not / doesn\'t + base verb".',
    relatedTopicId: 'en_gram_m12_t01',
  },
  {
    id: 'drill_beg_q_1',
    category: 'statement_question',
    categoryLabel: 'Statement → Question',
    level: 'Beginner (A1-A2)',
    instruction: 'Convert this statement into a Yes/No QUESTION:',
    prompt: 'They live in Toronto.',
    correctAnswer: 'Do they live in Toronto?',
    acceptableAnswers: ['do they live in toronto'],
    hint: 'Place the auxiliary verb "Do" before the subject "they".',
    ruleExplanation: 'Present Simple Yes/No questions with they/we/you/I begin with "Do + subject + base verb?".',
    relatedTopicId: 'en_gram_m12_t01',
  },
  {
    id: 'drill_beg_err_1',
    category: 'error_correction',
    categoryLabel: 'Error Correction',
    level: 'Beginner (A1-A2)',
    instruction: 'Rewrite this sentence to fix the grammar mistake:',
    prompt: 'He go to the library every Saturday.',
    correctAnswer: 'He goes to the library every Saturday.',
    hint: 'Third-person singular subjects (he, she, it) add -es to "go" in Present Simple.',
    ruleExplanation: 'After "he/she/it", Present Simple verbs ending in -o take -es ("goes").',
    relatedTopicId: 'en_gram_m05_t01',
  },
  {
    id: 'drill_beg_tense_1',
    category: 'tense_transform',
    categoryLabel: 'Tense Transformation',
    level: 'Beginner (A1-A2)',
    instruction: 'Rewrite this sentence in the PAST SIMPLE (using "yesterday"):',
    prompt: 'I visit my grandparents.',
    correctAnswer: 'I visited my grandparents yesterday.',
    acceptableAnswers: ['I visited my grandparents.'],
    hint: 'Add -ed to the regular verb "visit".',
    ruleExplanation: 'Regular verbs form Past Simple by adding -ed ("visited") for finished past actions.',
    relatedTopicId: 'en_gram_m12_t02',
  },
  {
    id: 'drill_beg_combine_1',
    category: 'combine_sentences',
    categoryLabel: 'Combine Sentences',
    level: 'Beginner (A1-A2)',
    instruction: 'Combine these two short sentences using "because":',
    prompt: 'I stayed home. It was raining.',
    correctAnswer: 'I stayed home because it was raining.',
    acceptableAnswers: ['Because it was raining, I stayed home.'],
    hint: 'Connect the result first ("I stayed home") followed by "because" + the reason.',
    ruleExplanation: 'Use "because" to join a main clause with a clause that explains the reason.',
    relatedTopicId: 'en_gram_m10_t01',
  },
  {
    id: 'drill_beg_ord_1',
    category: 'word_order',
    categoryLabel: 'Word Order',
    level: 'Beginner (A1-A2)',
    instruction: 'Arrange these words into a natural English sentence:',
    prompt: 'Always / morning / tea / drinks / she / in / the',
    scrambledWords: ['always', 'morning.', 'tea', 'drinks', 'She', 'in', 'the'],
    correctAnswer: 'She always drinks tea in the morning.',
    hint: 'Put frequency adverbs like "always" right before the main verb "drinks".',
    ruleExplanation: 'Frequency adverbs ("always", "often") go before main verbs: Subject + adverb + verb.',
    relatedTopicId: 'en_gram_m08_t02',
  },
  // Intermediate (B1-B2)
  {
    id: 'drill_int_svo_1',
    category: 'identify_svo',
    categoryLabel: 'Subject / Verb / Object',
    level: 'Intermediate (B1-B2)',
    instruction: 'Identify the COMPLETE VERB PHRASE in this sentence:',
    prompt: '"Our engineering team has completed the security audit."',
    options: ['Our engineering team', 'has completed', 'the security audit', 'security'],
    correctAnswer: 'has completed',
    hint: 'Look for both the auxiliary verb and the main past participle together.',
    ruleExplanation: 'In Present Perfect, the verb phrase combines the auxiliary ("has") + past participle ("completed").',
    relatedTopicId: 'en_gram_m12_t05',
  },
  {
    id: 'drill_int_neg_1',
    category: 'affirmative_negative',
    categoryLabel: 'Affirmative → Negative',
    level: 'Intermediate (B1-B2)',
    instruction: 'Convert this Present Perfect sentence to NEGATIVE:',
    prompt: 'She has submitted the report already.',
    correctAnswer: 'She has not submitted the report yet.',
    acceptableAnswers: [
      "She hasn't submitted the report yet.",
      'She has not submitted the report.',
      "She hasn't submitted the report.",
    ],
    hint: 'Add "not" after "has" and replace "already" with "yet" at the end.',
    ruleExplanation: 'Present Perfect negatives use "has/have + not + past participle", typically replacing "already" with "yet".',
    relatedTopicId: 'en_gram_m12_t05',
  },
  {
    id: 'drill_int_q_1',
    category: 'statement_question',
    categoryLabel: 'Statement → Question',
    level: 'Intermediate (B1-B2)',
    instruction: 'Convert this sentence into a WH-QUESTION asking about "for three years":',
    prompt: 'Maya has worked at the clinic for three years.',
    correctAnswer: 'How long has Maya worked at the clinic?',
    acceptableAnswers: ['How long has Maya been working at the clinic?'],
    hint: 'Start with "How long", then invert "has" and the subject "Maya".',
    ruleExplanation: 'Questions about duration in Present Perfect begin with "How long + have/has + subject + past participle?".',
    relatedTopicId: 'en_gram_m12_t05',
  },
  {
    id: 'drill_int_err_1',
    category: 'error_correction',
    categoryLabel: 'Error Correction',
    level: 'Intermediate (B1-B2)',
    instruction: 'Fix the tense mistake in this sentence:',
    prompt: 'I have seen that documentary last weekend.',
    correctAnswer: 'I saw that documentary last weekend.',
    acceptableAnswers: ['I watched that documentary last weekend.'],
    hint: '"Last weekend" is a finished past time — which tense pairs with finished time markers?',
    ruleExplanation: 'Use Past Simple ("saw"), not Present Perfect, when a specific finished time ("last weekend", "yesterday") is stated.',
    relatedTopicId: 'en_gram_m12_t02',
  },
  {
    id: 'drill_int_tense_1',
    category: 'tense_transform',
    categoryLabel: 'Tense Transformation',
    level: 'Intermediate (B1-B2)',
    instruction: 'Transform into PRESENT PERFECT CONTINUOUS (add "since 9 AM"):',
    prompt: 'They study for the presentation.',
    correctAnswer: 'They have been studying for the presentation since 9 AM.',
    acceptableAnswers: ["They've been studying for the presentation since 9 AM."],
    hint: 'Use "have been + -ing verb" for an ongoing action starting in the past.',
    ruleExplanation: 'Present Perfect Continuous ("have/has been + V-ing") highlights continuous activity up to now.',
    relatedTopicId: 'en_gram_m12_t06',
  },
  {
    id: 'drill_int_combine_1',
    category: 'combine_sentences',
    categoryLabel: 'Combine Sentences',
    level: 'Intermediate (B1-B2)',
    instruction: 'Combine these two sentences using "although":',
    prompt: 'The exam was challenging. Everyone finished on time.',
    correctAnswer: 'Although the exam was challenging, everyone finished on time.',
    acceptableAnswers: ['Everyone finished on time although the exam was challenging.'],
    hint: 'Place "Although" before the contrasting condition ("the exam was challenging").',
    ruleExplanation: '"Although" introduces a contrast clause; do not also add "but" in the second clause.',
    relatedTopicId: 'en_gram_m10_t03',
  },
  {
    id: 'drill_int_rewrite_1',
    category: 'rewrite_structure',
    categoryLabel: 'Rewrite Structure',
    level: 'Intermediate (B1-B2)',
    instruction: 'Rewrite this sentence in the PASSIVE VOICE:',
    prompt: 'The chef prepared the dinner.',
    correctAnswer: 'The dinner was prepared by the chef.',
    acceptableAnswers: ['The dinner was prepared.'],
    hint: 'Make "The dinner" the subject, followed by "was + past participle".',
    ruleExplanation: 'Past Simple passive follows: Object → Subject + was/were + past participle (+ by agent).',
    relatedTopicId: 'en_gram_m15_t01',
  },
  // Advanced (C1-C2)
  {
    id: 'drill_adv_svo_1',
    category: 'identify_svo',
    categoryLabel: 'Subject / Verb / Object',
    level: 'Advanced (C1-C2)',
    instruction: 'Identify the GRAMMATICAL SUBJECT of this complex sentence:',
    prompt: '"What delayed the product launch was an unexpected supply shortage."',
    options: [
      'What delayed the product launch',
      'the product launch',
      'was',
      'an unexpected supply shortage',
    ],
    correctAnswer: 'What delayed the product launch',
    hint: 'Look at the entire nominal cleft clause functioning as the subject before "was".',
    ruleExplanation: 'In a wh-cleft sentence, the entire "What..." nominal clause acts as a singular subject.',
    relatedTopicId: 'en_gram_m19_t03',
  },
  {
    id: 'drill_adv_neg_1',
    category: 'affirmative_negative',
    categoryLabel: 'Affirmative → Negative',
    level: 'Advanced (C1-C2)',
    instruction: 'Rewrite with a formal negative inversion using "Never have...":',
    prompt: 'We have rarely observed such consistent accuracy.',
    correctAnswer: 'Never have we observed such consistent accuracy.',
    acceptableAnswers: ['Rarely have we observed such consistent accuracy.'],
    hint: 'Move the negative/restrictive adverb to the front and invert "have" and "we".',
    ruleExplanation: 'Fronting negative adverbials ("Never", "Rarely", "Seldom") triggers subject–auxiliary inversion.',
    relatedTopicId: 'en_gram_m19_t01',
  },
  {
    id: 'drill_adv_q_1',
    category: 'statement_question',
    categoryLabel: 'Statement → Indirect Question',
    level: 'Advanced (C1-C2)',
    instruction: 'Transform into a polite INDIRECT question starting with "Could you let me know...":',
    prompt: 'When will the final policy be published?',
    correctAnswer: 'Could you let me know when the final policy will be published?',
    hint: 'After "when", return to normal statement word order ("the final policy will"), not question inversion.',
    ruleExplanation: 'Indirect embedded questions use statement word order (subject before auxiliary) after the question word.',
    relatedTopicId: 'en_gram_m14_t03',
  },
  {
    id: 'drill_adv_err_1',
    category: 'error_correction',
    categoryLabel: 'Error Correction',
    level: 'Advanced (C1-C2)',
    instruction: 'Fix the subject–verb agreement error in this formal sentence:',
    prompt: 'Neither the manager nor the analysts was informed about the change.',
    correctAnswer: 'Neither the manager nor the analysts were informed about the change.',
    hint: 'With "Neither A nor B", the verb agrees with the closer subject ("the analysts").',
    ruleExplanation: 'Proximity rule: with "neither...nor" / "either...or", match the verb to the nearest noun ("analysts" → "were").',
    relatedTopicId: 'en_gram_m05_t04',
  },
  {
    id: 'drill_adv_tense_1',
    category: 'tense_transform',
    categoryLabel: 'Mixed Conditional Transform',
    level: 'Advanced (C1-C2)',
    instruction: 'Combine as a THIRD CONDITIONAL expressing an unreal past result:',
    prompt: 'She missed the train because she left late.',
    correctAnswer: 'If she had not left late, she would not have missed the train.',
    acceptableAnswers: [
      "If she hadn't left late, she wouldn't have missed the train.",
      'If she had left earlier, she would not have missed the train.',
    ],
    hint: 'Use "If + had not + past participle, ... would not have + past participle".',
    ruleExplanation: 'Third Conditional contrasts an imaginary past condition ("had not left") with an imaginary past outcome ("would not have missed").',
    relatedTopicId: 'en_gram_m16_t04',
  },
  {
    id: 'drill_adv_combine_1',
    category: 'combine_sentences',
    categoryLabel: 'Combine with Participle Clause',
    level: 'Advanced (C1-C2)',
    instruction: 'Combine using a non-defining relative clause ("which"):',
    prompt: 'The team reduced response time by 40%. This impressed the stakeholders.',
    correctAnswer: 'The team reduced response time by 40%, which impressed the stakeholders.',
    hint: 'Use a comma and "which" to refer back to the whole previous clause.',
    ruleExplanation: 'Sentential relative clauses ("..., which + verb") comment on the entire preceding clause.',
    relatedTopicId: 'en_gram_m14_t02',
  },
  {
    id: 'drill_adv_rewrite_1',
    category: 'rewrite_structure',
    categoryLabel: 'Rewrite Structure',
    level: 'Advanced (C1-C2)',
    instruction: 'Rewrite using "Despite" (without changing the meaning):',
    prompt: 'Although the schedule was demanding, the cohort met every milestone.',
    correctAnswer: 'Despite the demanding schedule, the cohort met every milestone.',
    acceptableAnswers: [
      'Despite having a demanding schedule, the cohort met every milestone.',
      'Despite the schedule being demanding, the cohort met every milestone.',
    ],
    hint: '"Despite" must be followed by a noun phrase or -ing gerund, not a full clause.',
    ruleExplanation: 'Use "Although + clause" vs. "Despite + noun phrase / -ing form".',
    relatedTopicId: 'en_gram_m10_t03',
  },
];

export function getSentenceDrillsForLevel(
  level?: string,
  category?: SentenceDrillCategory | 'all'
): SentenceGrammarDrill[] {
  const tier = getNormalizedTier(level);
  return SENTENCE_GRAMMAR_DRILLS.filter(d => {
    if (d.level !== tier) return false;
    if (category && category !== 'all' && d.category !== category) return false;
    return true;
  });
}

export interface MatchPairRound {
  id: string;
  title: string;
  level: 'Beginner (A1-A2)' | 'Intermediate (B1-B2)' | 'Advanced (C1-C2)';
  instruction: string;
  pairs: Array<{
    id: string;
    left: string;
    right: string;
    explanation: string;
  }>;
}

const MATCH_PAIR_ROUNDS: MatchPairRound[] = [
  {
    id: 'match_beg_1',
    title: 'Subject Pronouns & Verb "To Be"',
    level: 'Beginner (A1-A2)',
    instruction: 'Match each subject or clue on the left with the grammatically correct form on the right.',
    pairs: [
      { id: 'mb1', left: 'I', right: 'am ready for class', explanation: '"I" always pairs with "am".' },
      { id: 'mb2', left: 'She', right: 'lives near the park', explanation: 'Third-person singular takes -s ("lives").' },
      { id: 'mb3', left: 'They', right: 'are practicing English', explanation: 'Plural "They" takes "are".' },
      { id: 'mb4', left: 'Yesterday we', right: 'visited our friends', explanation: '"Yesterday" signals Past Simple ("visited").' },
    ],
  },
  {
    id: 'match_int_1',
    title: 'Time Markers & Tenses',
    level: 'Intermediate (B1-B2)',
    instruction: 'Match each sentence opening with its accurate continuation.',
    pairs: [
      { id: 'mi1', left: 'I have lived here', right: 'since 2021', explanation: '"Since + starting point" pairs with Present Perfect.' },
      { id: 'mi2', left: 'If I had more time,', right: 'I would read daily', explanation: 'Second conditional pairs Past Simple with "would + verb".' },
      { id: 'mi3', left: 'She suggested', right: 'taking a short break', explanation: '"Suggest" takes a gerund (-ing).' },
      { id: 'mi4', left: 'The email was sent', right: 'two hours ago', explanation: 'Passive Past Simple pairs naturally with "...ago".' },
    ],
  },
  {
    id: 'match_adv_1',
    title: 'Formal Cohesion & Complex Clauses',
    level: 'Advanced (C1-C2)',
    instruction: 'Match each formal clause opener with its grammatically accurate completion.',
    pairs: [
      { id: 'ma1', left: 'Not only did she lead the project,', right: 'but she also mentored interns', explanation: 'Negative inversion uses "did + subject + base verb".' },
      { id: 'ma2', left: 'Despite the tight budget,', right: 'the launch proceeded smoothly', explanation: '"Despite" takes a noun phrase before the main clause.' },
      { id: 'ma3', left: 'Had they verified the figures,', right: 'the error would not have occurred', explanation: 'Inverted third conditional replaces "If they had verified".' },
      { id: 'ma4', left: 'The panel recommended that', right: 'each candidate submit a portfolio', explanation: 'Formal subjunctive uses the bare infinitive ("submit").' },
    ],
  },
];

export function getMatchPairRoundsForLevel(level?: string): MatchPairRound[] {
  const tier = getNormalizedTier(level);
  const exact = MATCH_PAIR_ROUNDS.filter(r => r.level === tier);
  return exact.length > 0 ? exact : MATCH_PAIR_ROUNDS;
}

export interface ListeningComprehensionItem {
  id: string;
  title: string;
  level: 'Beginner (A1-A2)' | 'Intermediate (B1-B2)' | 'Advanced (C1-C2)';
  spokenScript: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const LISTENING_COMPREHENSION_ITEMS: ListeningComprehensionItem[] = [
  {
    id: 'listen_beg_1',
    title: 'Library Opening Hours',
    level: 'Beginner (A1-A2)',
    spokenScript:
      'Hello! The neighborhood library opens at 9 o clock from Monday to Friday. On Saturdays, it opens at 10 o clock and closes early at 3 PM.',
    question: 'What time does the library close on Saturdays?',
    options: ['At 9:00 AM', 'At 3:00 PM', 'At 5:00 PM'],
    correctIndex: 1,
    explanation: 'The announcement states that on Saturdays the library closes early at 3 PM.',
  },
  {
    id: 'listen_beg_2',
    title: 'Train Platform Update',
    level: 'Beginner (A1-A2)',
    spokenScript:
      'Attention passengers. The 10:15 express train to Central Station is now boarding at Platform 4 instead of Platform 2.',
    question: 'Which platform should passengers go to now?',
    options: ['Platform 2', 'Platform 4', 'Platform 10'],
    correctIndex: 1,
    explanation: 'The update announces the train is "now boarding at Platform 4 instead of Platform 2".',
  },
  {
    id: 'listen_int_1',
    title: 'Rescheduling a Team Workshop',
    level: 'Intermediate (B1-B2)',
    spokenScript:
      'Hi everyone, quick update about Thursday’s design workshop. Because the main conference room is being painted, we have moved the session to Room 302 on Friday morning at 9:30.',
    question: 'Why was Thursday’s workshop moved to Friday?',
    options: [
      'The presenter is traveling on Thursday.',
      'The main conference room is being painted.',
      'Nobody registered for the morning slot.',
    ],
    correctIndex: 1,
    explanation: 'The speaker explains the move using "Because the main conference room is being painted".',
  },
  {
    id: 'listen_adv_1',
    title: 'Pilot Programme Assessment',
    level: 'Advanced (C1-C2)',
    spokenScript:
      'While early adoption metrics for the commuter bike scheme were promising, quarterly maintenance costs exceeded projections by 18 percent. Consequently, we recommend refining the docking hardware before expanding to outer districts.',
    question: 'What does the speaker recommend before expanding the bike scheme?',
    options: [
      'Cancelling the programme immediately due to low ridership',
      'Improving the docking hardware to control maintenance costs',
      'Doubling user fees in the outer districts',
    ],
    correctIndex: 1,
    explanation: 'Because maintenance costs exceeded projections, the speaker advises "refining the docking hardware before expanding".',
  },
];

export function getListeningDrillsForLevel(level?: string): ListeningComprehensionItem[] {
  const tier = getNormalizedTier(level);
  const exact = LISTENING_COMPREHENSION_ITEMS.filter(item => item.level === tier);
  return exact.length > 0 ? exact : LISTENING_COMPREHENSION_ITEMS;
}

