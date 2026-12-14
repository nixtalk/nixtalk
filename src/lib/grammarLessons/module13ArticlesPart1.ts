import { AcademyLessonContentSchema } from '../../types/englishAcademy';
import { buildGrammarLesson } from './lessonBuilder';

export const MODULE_13_PART_1_LESSONS: AcademyLessonContentSchema[] = [
  buildGrammarLesson({
    id: 'en_gram_m13_t01',
    title: 'Indefinite Articles (a, an)',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 12,
    learningObjectives: [
      'Choose accurately between "a" (before consonant sounds) and "an" (before vowel sounds), including silent-h and y-sound "u" words.',
      'Use "a/an" with singular countable nouns for first mentions, jobs, general examples, and rate expressions ("once a week").',
      'Avoid placing "a/an" before plural nouns or uncountable nouns.',
    ],
    introduction:
      'Small words like "a" and "an" carry a big signal in English: they introduce one non-specific countable item for the very first time, and their choice depends entirely on the SOUND right after them.',
    definition:
      'The indefinite articles "a" and "an" introduce a non-specific singular countable noun; "a" precedes words starting with a consonant sound, while "an" precedes words starting with a vowel sound.',
    detailedEnglishExplanation:
      'Never judge "a" vs "an" by spelling alone—listen to the VERY FIRST SOUND of the word immediately following the article! Write "an hour" (silent h -> /aʊər/), "an honest mistake", and "an MBA" (/ɛm-/). Conversely, write "a university" (/juː-/ starts with consonant /j/), "a European city", and "a one-way ticket" (/wʌn-/ starts with /w/). When an adjective sits before the noun, match "a/an" to the adjective’s opening sound ("an old bridge", "a big umbrella"). Never use "a/an" with plural nouns ("a books") or uncountable nouns ("an advice").',
    rulesAndStructures: [
      {
        ruleTitle: 'First-Sound Rule (Not First-Letter Rule)',
        pattern: 'a + Consonant Sound (/b/, /k/, /j/, /w/)   |   an + Vowel Sound (/æ/, /ɛ/, /ɪ/, /ɒ/, /ʌ/, /aʊ/)',
        explanation:
          'Acronyms follow pronunciation too: "an FBI agent" (/ɛf/), "a UFO" (/juː/).',
        examples: [
          'a university, a unique idea, a one-hour wait',
          'an hour, an honest answer, an umbrella, an SMS',
        ],
      },
      {
        ruleTitle: 'Core Uses of "a / an"',
        pattern: 'First Mention  |  Professions  |  Per/Rate ("three times a day")',
        explanation:
          'English always requires "a/an" before singular jobs ("She is a dentist"—never "She is dentist").',
        examples: [
          'He works as an electrician.',
          'Take this tablet twice a day.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Singular countable nouns, jobs, and basic vowel vs consonant sounds.',
        explanation:
          'Use "a" or "an" whenever you name one single countable thing for the first time or tell someone’s occupation.',
        keyRules: [
          'Always say "a teacher / an engineer" with "a/an".',
          'Never put "a/an" in front of plural "-s" nouns.',
        ],
        examples: [
          'I bought a notebook and an eraser.',
          'My uncle is an architect.',
        ],
      },
      Intermediate: {
        focus: 'Tricky sound words (hour, honor, university, European, acronyms) and adjectives before nouns.',
        explanation:
          'Check the word right after the blank—if an adverb or adjective comes before the noun, match the sound of that first word ("an unusually quiet street", "a half-hour drive").',
        keyRules: [
          'Match sound of the IMMEDIATELY following word ("an easy test" vs "a very easy test").',
          'Use "a/an" in "What a..." exclamations before singular countable nouns.',
        ],
        examples: [
          'Wait half an hour before opening the oven.',
          'She received an unexpected invitation.',
        ],
      },
      Advanced: {
        focus: 'Nuanced "a/an" with "few/little", proper names ("a Mr. Khan"), and countified uncountables.',
        explanation:
          '"A few / a little" carry positive "some" meaning compared with negative "few / little". You can also use "a/an" before a proper surname ("A Ms. Patel called for you" = someone named Ms. Patel you don’t know) or when an uncountable quality is narrowed to one specific kind ("a sharp silence", "a deep appreciation").',
        keyRules: [
          'Use "a + adjective + uncountable quality" only when specifying a particular type/instance ("a sudden warmth").',
          'Notice "such a / quite a / rather a + singular countable noun".',
        ],
        examples: [
          'She spoke with a quiet confidence that calmed the room.',
          'That was quite an unusual coincidence.',
        ],
      },
    },
    examples: ['a university', 'an hour', 'an honest mistake', 'a one-time fee', 'an SMS'],
    exampleSentences: [
      {
        english: 'Wait an hour before testing the freshly painted bench.',
        usageContext: 'Silent "h" vowel sound taking "an"',
        highlightFocus: 'an hour',
        whyCorrect: '"Hour" begins with vowel sound /aʊ/, so "an" is required.',
      },
      {
        english: 'She applied for a scholarship at a European university.',
        usageContext: 'Consonant /j/ sound taking "a" despite vowel spelling',
        highlightFocus: 'a European university',
        whyCorrect: '"European" and "university" both start with the /j/ ("y") consonant sound.',
      },
      {
        english: 'Leo works as an aerospace engineer in Montreal.',
        usageContext: 'Mandatory indefinite article before singular profession',
        highlightFocus: 'an aerospace engineer',
        whyCorrect: 'Professions in singular form require "a/an".',
      },
      {
        english: 'Do you carry a spare umbrella in your backpack?',
        sentenceType: 'interrogative',
        usageContext: 'Non-specific singular item in a question',
        highlightFocus: 'a spare umbrella',
        whyCorrect: '"Spare" begins with consonant /s/, switching the article before "umbrella" to "a".',
      },
    ],
    realLifeUsage: [
      'Introducing your job ("I’m a software tester") and ordering items ("an espresso, please").',
      'Stating rates and frequencies ("eighty kilometers an hour", "twice a week").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Spelling vs Sound ("a" vs "an")',
        differenceSummary:
          'English chooses "a" vs "an" strictly by spoken opening sound, never by alphabet letter.',
        contrastExampleA: 'a useful tip (/j/ sound) | a one-way street (/w/ sound)',
        contrastExampleB: 'an umbrella (/ʌ/ sound) | an honest error (silent h -> /ɒ/)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'My sister is software developer in Berlin.',
        correct: 'My sister is a software developer in Berlin.',
        why: 'Singular countable professions always require "a" or "an".',
      },
      {
        incorrect: 'She gave me an useful advice.',
        correct: 'She gave me useful advice. (or: a useful piece of advice.)',
        why: 'Two errors: "advice" is uncountable (never takes a/an), and "useful" starts with consonant /j/ sound.',
      },
    ],
    guidedPractice: [
      {
        id: 'm13_t01_gp1',
        instruction: 'Choose "a" or "an" carefully by sound.',
        prompt: '___ honest colleague; ___ uniform; ___ X-ray; ___ one-day pass',
        modelAnswer: 'an honest colleague; a uniform; an X-ray (/ɛks/); a one-day pass (/wʌn/).',
      },
      {
        id: 'm13_t01_gp2',
        instruction: 'Add missing articles for professions.',
        prompt: 'Elena wants to become architect, and her brother is chef.',
        modelAnswer: 'Elena wants to become an architect, and her brother is a chef.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm13_t01_ex1',
        type: 'multiple_choice',
        prompt: 'Choose the right article pair: "It takes ___ hour to walk to ___ university campus."',
        options: ['a / an', 'an / a', 'an / an', 'a / a'],
        correctAnswer: 'an / a',
        hint: '"Hour" has silent h; "university" starts with a "y" (/j/) sound.',
        explanation: '"An hour" (vowel sound) + "a university" (/j/ consonant sound).',
      },
      {
        id: 'm13_t01_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the missing article error: "My cousin is accountant at hospital downtown."',
        correctAnswer: 'My cousin is an accountant at a hospital downtown.',
        acceptableAnswers: ['My cousin is an accountant at the hospital downtown.'],
        hint: 'Add indefinite articles before both singular countable nouns.',
        explanation: 'Singular jobs and singular countable places need articles.',
      },
      {
        id: 'm13_t01_ex3',
        type: 'fill_in_blank',
        prompt: 'Write "a" or "an": "We stayed in ___ European village near the coast."',
        correctAnswer: 'a',
        hint: 'Say "European" out loud—does it start with /j/ ("you")?',
        explanation: '"European" begins with consonant /j/ sound, so use "a".',
      },
    ],
    quiz: [
      {
        id: 'm13_t01_q1',
        question: 'Which phrase uses "an" accurately?',
        options: [
          'an university library',
          'an one-hour meeting',
          'an MP3 player',
          'an useful checklist',
        ],
        correctIndex: 2,
        explanation: '"MP3" starts with the vowel sound /ɛm-/, taking "an".',
      },
      {
        id: 'm13_t01_q2',
        question: 'Why is "She gave me a great information" ungrammatical?',
        options: [
          '"Great" starts with a consonant.',
          '"Information" is uncountable and cannot take "a/an".',
          'You cannot use "me" with "gave".',
          '"Information" is always plural.',
        ],
        correctIndex: 1,
        explanation: 'Uncountable nouns never take "a/an"; say "some great information" or "a great piece of information".',
      },
    ],
    summary:
      'Use "a" before consonant sounds (including university, one-way) and "an" before vowel sounds (including hour, honest, MBA) with singular countable nouns—never with plurals or uncountables.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m13_t02',
    title: 'Definite Article (the)',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Use "the" with singular, plural, and uncountable nouns when both speaker and listener know WHICH exact thing is meant.',
      'Apply core rules for "the": second mentions, unique objects, superlatives, ordinals, musical instruments, and specified post-modified nouns.',
      'Avoid inserting "the" before general plural or abstract concepts.',
    ],
    introduction:
      'If "a/an" points to "any one", "the" turns on a spotlight saying: "We both know exactly WHICH one I mean!" Unlike "a/an", "the" works smoothly with singular, plural, and uncountable nouns alike.',
    definition:
      'The definite article "the" identifies a specific noun—singular, plural, or uncountable—already known to the listener from prior mention, shared context, uniqueness, or defining description.',
    detailedEnglishExplanation:
      'Use "the" whenever the noun is specific and identifiable in context: (1) Mentioned earlier ("I bought a jacket and a scarf. The jacket fits well."). (2) Clear from shared surroundings ("Close the door, please" — the door in this room!). (3) Unique in context ("the sun", "the internet", "the capital of Peru"). (4) Superlatives & ordinals ("the tallest building", "the first page"). (5) Specified by a phrase or clause ("the coffee that you brewed", "the history of jazz"). Unlike "a/an", you can use "the" before uncountable nouns ONLY when made specific ("Water is vital" [general] vs "The water in this bottle is cold" [specific]).',
    rulesAndStructures: [
      {
        ruleTitle: 'First Mention ("a/an") -> Second Mention ("the")',
        pattern: 'a/an + Singular Noun (new)   ->   the + Noun (now known)',
        explanation:
          'Introduce something new with "a/an", then switch to "the" once your listener knows which item you mean.',
        examples: ['A courier left a parcel at reception. The parcel looks fragile.'],
      },
      {
        ruleTitle: 'Superlatives, Ordinals & "Only / Same"',
        pattern: 'the + best / most... / first / second / only / same + Noun',
        explanation:
          'Words that single out one unique rank or identity almost always require "the".',
        examples: [
          'She won the highest score on the final exam.',
          'We took the same bus yesterday.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Specific items in the room, unique world items, and "the + superlative".',
        explanation:
          'Use "the" when there is only one around you ("the kitchen", "the moon") or with "-est / most" superlatives.',
        keyRules: [
          '"The" works with singular ("the key"), plural ("the keys"), and uncountable ("the milk in the fridge").',
          'Always use "the" before "first, second, last, same, only".',
        ],
        examples: [
          'Please turn off the light before leaving.',
          'Today is the warmest day of May.',
        ],
      },
      Intermediate: {
        focus: 'Specific post-modification ("the... of...", "the... that...") and "the + adjective" groups.',
        explanation:
          'Notice how adding a clarifying phrase turns general nouns specific: "Music relaxes me" (general, no "the") vs "The music from that café relaxes me" (specific, uses "the"). Also use "the + adjective" (plural verb!) for social groups ("the elderly", "the unemployed").',
        keyRules: [
          '"The + adjective" ("the rich", "the elderly") refers to the whole plural group and takes a plural verb.',
          'Use "the" before musical instruments when talking about playing skill ("She plays the violin").',
        ],
        examples: [
          'The information in this manual is outdated.',
          'The elderly deserve accessible sidewalks.',
        ],
      },
      Advanced: {
        focus: 'Double comparatives ("The more..., the better"), generic singular species, and subtle "most" contrast.',
        explanation:
          'Compare "most + noun" (= the majority, no "the": "Most learners enjoy audio") with "the most + adj" (superlative: "the most useful guide") and "the + singular animal/invention" for formal generic statements ("The telescope transformed astronomy"). Double comparatives ALWAYS require "the" on both halves ("The sooner we start, the better").',
        keyRules: [
          'Omit "the" before "most" when it means "the majority of..." ("Most people agree").',
          'Keep "the" on both clauses of proportional comparisons ("The harder he tried, the faster he improved").',
        ],
        examples: [
          'The earlier we leave tomorrow, the less traffic we will hit.',
          'Most commuters prefer direct trains, though the fastest route transfers once.',
        ],
      },
    },
    examples: ['the sun / the moon', 'the first step', 'the keys on the table', 'the best option', 'the violin'],
    exampleSentences: [
      {
        english: 'A cyclist stopped near the corner; the cyclist asked for directions to the harbor.',
        usageContext: 'First mention with "a" shifting to second mention with "the"',
        highlightFocus: 'A cyclist ... the cyclist',
        whyCorrect: 'Once introduced, the cyclist becomes definite to the listener.',
      },
      {
        english: 'The silence inside the old library felt peaceful.',
        usageContext: 'Uncountable noun made specific by "inside the old library"',
        highlightFocus: 'The silence inside the old library',
        whyCorrect: 'Specifies a particular place’s silence rather than silence in general.',
      },
      {
        english: 'The more carefully you proofread, the fewer typos slip through.',
        usageContext: 'Advanced double comparative with "the ... the"',
        highlightFocus: 'The more carefully ... the fewer',
        whyCorrect: 'Proportional comparative structure requires "the" on both halves.',
      },
      {
        english: 'Did you return the books that you borrowed last week?',
        sentenceType: 'interrogative',
        usageContext: 'Noun made definite by a "that" relative clause',
        highlightFocus: 'the books that you borrowed',
        whyCorrect: 'Relative clause identifies the exact books meant.',
      },
    ],
    realLifeUsage: [
      'Referring cleanly to shared items at home or work ("Pass the stapler", "Check the inbox").',
      'Explaining cause-and-effect smoothly ("The sooner, the better").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'General (Zero Article) vs Specific ("the")',
        differenceSummary:
          'Speak about categories in general without "the"; add "the" the moment you narrow down to specific items or places.',
        contrastExampleA: 'Coffee keeps many writers awake. (coffee in general)',
        contrastExampleB: 'The coffee in that blue thermos is still hot. (specific coffee)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'The life is full of surprises.',
        correct: 'Life is full of surprises.',
        why: 'General abstract concepts take NO article ("the life" only works when specified, like "the life of an artist").',
      },
      {
        incorrect: 'She is best swimmer on our school team.',
        correct: 'She is the best swimmer on our school team.',
        why: 'Superlative adjectives ("best", "tallest", "most reliable") require "the" before the noun.',
      },
    ],
    guidedPractice: [
      {
        id: 'm13_t02_gp1',
        instruction: 'Decide whether "the" is needed.',
        prompt: '1) ( ) Elephants have excellent memories.  2) ( ) Elephants at this sanctuary walk freely.',
        modelAnswer: '1) Elephants (general — no article). 2) The elephants at this sanctuary (specific group).',
      },
      {
        id: 'm13_t02_gp2',
        instruction: 'Complete the double comparative.',
        prompt: '___ longer you wait, ___ harder it gets to apologize.',
        modelAnswer: 'The longer you wait, the harder it gets to apologize.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm13_t02_ex1',
        type: 'multiple_choice',
        prompt: 'Choose the right option: "___ apples in that wooden basket came from my aunt’s orchard."',
        options: ['A', 'An', 'The', 'No article needed'],
        correctAnswer: 'The',
        hint: '"In that wooden basket" specifies WHICH apples you mean.',
        explanation: 'Plural nouns defined by a specific phrase take "the".',
      },
      {
        id: 'm13_t02_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the missing article: "She was first student to solve bonus puzzle."',
        correctAnswer: 'She was the first student to solve the bonus puzzle.',
        hint: 'Ordinals ("first") and the shared specific puzzle both need "the".',
        explanation: 'Add "the" before ordinal "first" and specific "bonus puzzle".',
      },
      {
        id: 'm13_t02_ex3',
        type: 'multiple_choice',
        prompt: 'Which sentence correctly omits "the" before "most"?',
        options: [
          'This is most helpful guide I have read.',
          'Most of the people in town walk to market.',
          'Most commuters prefer reliable buses over driving.',
          'Who scored most points in game?',
        ],
        correctAnswer: 'Most commuters prefer reliable buses over driving.',
        hint: 'When "most" means "the majority of [general plural]", omit "the".',
        explanation: '"Most commuters" expresses a general majority without "the".',
      },
    ],
    quiz: [
      {
        id: 'm13_t02_q1',
        question: 'In "The injured were taken to a nearby clinic," what verb agreement rule applies to "The injured"?',
        options: [
          'Always takes a singular verb',
          'Takes a plural verb ("were") because "the + adjective" refers to a group of people',
          'Never takes any verb',
          'Must add "-s" ("The injureds")',
        ],
        correctIndex: 1,
        explanation: '"The + adjective" referring to a category of people (the injured, the elderly) is always plural.',
      },
      {
        id: 'm13_t02_q2',
        question: 'Why does "I love music" omit "the", while "I loved the music at the wedding" includes "the"?',
        options: [
          '"Music" is countable in the second sentence.',
          'The first talks about music generally; the second specifies particular music at an event.',
          'Past tense always adds "the".',
          'You never use "the" with "love".',
        ],
        correctIndex: 1,
        explanation: 'General uncountable concepts take zero article; specific instances take "the".',
      },
    ],
    summary:
      'Use "the" for specific nouns already known in context, unique entities, superlatives, ordinals, proportional "the... the..." comparisons, and nouns narrowed by defining phrases.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m13_t03',
    title: 'Zero Article (When Not to Use Articles)',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Recognize when NO article (zero article) is required in English: general plural/uncountable nouns, meals, sports, languages, academic subjects, and "by + transport".',
      'Distinguish general statements (zero article) from specific references ("the") with abstract and plural nouns.',
      'Handle zero-article idioms such as "at work", "at home", "at night", "in bed", and "go to school" accurately.',
    ],
    introduction:
      'Knowing when to LEAVE OUT "a", "an", and "the" is just as important as knowing when to put them in. Overusing "the" before general concepts like "the nature" or "the happiness" is one of the top habits that separates intermediate English from natural fluency.',
    definition:
      'The zero article (Ø) is the deliberate absence of any article ("a", "an", or "the") before plural countable nouns, uncountable nouns, and specific idiomatic categories used in a general or routine sense.',
    detailedEnglishExplanation:
      'Leave articles OUT in seven high-frequency categories: (1) General plural & uncountable nouns ("Dogs are loyal"; "Honesty matters"). (2) Meals in routine statements ("We had breakfast at eight"—unless modified or specific: "a quick breakfast", "the breakfast at that hotel"). (3) Languages & school subjects ("She speaks Arabic and studies biology"—but "the English language"). (4) Sports & games ("They play chess and tennis"). (5) Modes of travel after "by" ("by bus", "by train", "on foot"). (6) Days, months, holidays ("on Tuesday", "in May", "at Diwali"). (7) Routine locations without articles ("at home", "at work", "in bed", "go to school/university/hospital" for their core purpose).',
    rulesAndStructures: [
      {
        ruleTitle: 'General Plural & Uncountable Rule',
        pattern: 'Zero Article + Plural Noun / Uncountable Noun (when speaking about ALL/in general)',
        explanation:
          'Never use "the" when making a broad statement about an entire category or abstract concept.',
        examples: [
          'Bicycles reduce urban traffic. (all bicycles in general)',
          'Patience takes practice. (abstract concept in general)',
        ],
      },
      {
        ruleTitle: 'Meals, Transport & Routine Places',
        pattern: 'have breakfast/lunch/dinner  |  by train/car/air  |  at home/work/night',
        explanation:
          'Keep zero article in routine expressions—add an article only when describing a specific instance ("the dinner Maya cooked").',
        examples: [
          'I commute by subway and arrive at work before nine.',
          'What time do you usually have dinner?',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Meals, sports, languages, days/months, and "by bus/train".',
        explanation:
          'Do not translate "the" from languages that say "the French" or "the breakfast" or "the Mondays". In English: "I speak French", "I eat breakfast", "on Monday".',
        keyRules: [
          'Say "play soccer / play chess" (no "the" for sports/games).',
          'Say "by bus / by bike / on foot" (no "the" after "by").',
        ],
        examples: [
          'We play basketball after school on Thursdays.',
          'She speaks Japanese and studies economics.',
        ],
      },
      Intermediate: {
        focus: 'General vs specific abstract/plural nouns & meal modifiers.',
        explanation:
          'Add "a/an" to a meal when you put a descriptive adjective in front ("We had a wonderful lunch"), and add "the" when referring to a particular event ("The dinner after the ceremony lasted three hours"). Notice "in the morning / afternoon / evening" takes "the", whereas "at night / at noon / at midnight" takes ZERO article!',
        keyRules: [
          'Contrast "in the morning/evening" vs "at night / at midnight".',
          'Contrast "by car" (zero article) vs "in the car / on the bus" (uses article/determiner).',
        ],
        examples: [
          'He works in the morning and studies at night.',
          'Breakfast is included, and we had a hearty breakfast on the terrace.',
        ],
      },
      Advanced: {
        focus: 'Parallel pairs ("hand in hand", "face to face"), seasons, and media/illness conventions.',
        explanation:
          'Paired noun phrases linked by prepositions drop articles ("arm in arm", "day by day", "from top to bottom"). "Television" drops "the" when talking about programming ("What’s on TV?"), whereas "the radio" keeps "the" ("I heard it on the radio"). Notice "society", "nature", and "space" (outer space) take zero article when used broadly.',
        keyRules: [
          'Keep zero article for "nature", "society", and "outer space" in broad academic claims.',
          'Drop articles in paired idiomatic phrases ("side by side", "word for word").',
        ],
        examples: [
          'Modern society relies heavily on clean energy.',
          'We checked the manuscript page by page.',
        ],
      },
    },
    examples: ['have lunch', 'speak Spanish', 'play tennis', 'by train', 'at night', 'Nature is resilient.'],
    exampleSentences: [
      {
        english: 'Electric buses produce less street noise than diesel engines.',
        usageContext: 'General plural nouns with zero article',
        highlightFocus: 'Electric buses ... diesel engines',
        whyCorrect: 'Makes a general comparison across categories, so no "the" is used.',
      },
      {
        english: 'She usually travels by train, though on Mondays she drives to work.',
        usageContext: '"By + transport", weekday, and routine "to work" without articles',
        highlightFocus: 'by train ... on Mondays ... to work',
        whyCorrect: 'All three routine expressions reject articles in English.',
      },
      {
        english: 'He listens to podcasts in the morning and reads history at night.',
        usageContext: 'Contrast: "in the morning" vs zero-article "at night" & academic subject',
        highlightFocus: 'in the morning ... history at night',
        whyCorrect: 'Matches idiomatic time-of-day rules and zero-article subject names.',
      },
      {
        english: 'When did your sister start learning Japanese?',
        sentenceType: 'interrogative',
        usageContext: 'Language name with zero article',
        highlightFocus: 'learning Japanese',
        whyCorrect: 'Language names alone never take "the" (only "the Japanese language").',
      },
    ],
    realLifeUsage: [
      'Avoiding "the society", "the nature", and "the life" in IELTS/academic writing.',
      'Talking naturally about meals, commuting, and school subjects.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Watch TV vs Listen to the Radio',
        differenceSummary:
          '"Watch TV / on television" normally omits "the" (unless naming the physical box: "Dust the TV"); "listen to the radio / on the radio" keeps "the".',
        contrastExampleA: 'We watched a nature documentary on television.',
        contrastExampleB: 'We heard the traffic report on the radio.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'The nature provides clean air and fresh water.',
        correct: 'Nature provides clean air and fresh water.',
        why: '"Nature" meaning the natural world in general takes zero article.',
      },
      {
        incorrect: 'I go to the school by the bus every morning.',
        correct: 'I go to school by bus every morning.',
        why: 'Routine attendance ("go to school") and "by + vehicle" ("by bus") use zero article.',
      },
    ],
    guidedPractice: [
      {
        id: 'm13_t03_gp1',
        instruction: 'Remove any unnecessary "the" or "a".',
        prompt: 'After the dinner, we played the chess at the home.',
        modelAnswer: 'After dinner, we played chess at home.',
      },
      {
        id: 'm13_t03_gp2',
        instruction: 'Decide: article or zero article?',
        prompt: 'We stayed in ( ) bed late on ( ) Sunday morning.',
        modelAnswer: 'We stayed in bed late on Sunday morning. (both zero article)',
      },
    ],
    interactiveExercises: [
      {
        id: 'm13_t03_ex1',
        type: 'multiple_choice',
        prompt: 'Which sentence uses articles (and zero articles) accurately?',
        options: [
          'The honesty is essential in the friendship.',
          'She goes to work by the subway at the night.',
          'Students study physics in the morning and play badminton after lunch.',
          'He speaks the Mandarin and loves the football.',
        ],
        correctAnswer: 'Students study physics in the morning and play badminton after lunch.',
        hint: 'Check academic subjects, "in the morning", sports, and meals.',
        explanation: '"Physics", "badminton", and "lunch" take zero article; "in the morning" keeps "the".',
      },
      {
        id: 'm13_t03_ex2',
        type: 'sentence_correction',
        prompt: 'Remove unnecessary articles: "The technology has changed the society around the world."',
        correctAnswer: 'Technology has changed society around the world.',
        hint: 'Check "Technology" and "society" used in general.',
        explanation: 'Both general uncountable nouns take zero article ("around the world" keeps "the").',
      },
      {
        id: 'm13_t03_ex3',
        type: 'multiple_choice',
        prompt: 'When SHOULD a meal name take "a" or "the"?',
        options: [
          'In "Let’s have a breakfast tomorrow"',
          'When modified by an adjective ("a delicious lunch") or specified ("the dinner we had in Rome")',
          'Before every meal in past tense',
          'Never under any circumstances',
        ],
        correctAnswer: 'When modified by an adjective ("a delicious lunch") or specified ("the dinner we had in Rome")',
        hint: 'Routine meal phrases omit articles, unless you describe or specify one particular meal.',
        explanation: 'Adjectives or defining phrases make that specific meal take an article.',
      },
    ],
    quiz: [
      {
        id: 'm13_t03_q1',
        question: 'Which phrase correctly drops "the" in standard English?',
        options: ['in the evening', 'on the radio', 'at night', 'in the afternoon'],
        correctIndex: 2,
        explanation: '"At night" (and "at noon / at midnight") takes zero article, unlike "in the morning/afternoon/evening".',
      },
      {
        id: 'm13_t03_q2',
        question: 'Which sentence uses zero article accurately for commuting?',
        options: [
          'They traveled by the ferry to island.',
          'They traveled by ferry to the island.',
          'They traveled by a ferry to island.',
          'They traveled on ferry to the island.',
        ],
        correctIndex: 1,
        explanation: '"By ferry" (transport method after "by") uses zero article; specific destination "the island" uses "the".',
      },
    ],
    summary:
      'Use zero article for general plurals/uncountables, abstract concepts (nature, society), routine meals, sports, languages, academic subjects, "by + transport", and "at home / work / night".',
  }),

  buildGrammarLesson({
    id: 'en_gram_m13_t04',
    title: 'Pronunciation Rules for "a", "an" and "the"',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 10,
    learningObjectives: [
      'Pronounce weak/unstressed "a" (/ə/) and "an" (/ən/) smoothly inside natural phrases instead of stressing /eɪ/ or /æn/ every time.',
      'Switch accurately between /ðə/ (before consonant sounds) and /ðiː/ (before vowel sounds) for "the".',
      'Use stressed pronunciations (/eɪ/, /æn/, /ðiː/) deliberately for emphasis or clarity.',
    ],
    introduction:
      'Even learners who write "a", "an", and "the" perfectly often stress them too heavily when speaking. Learning the natural weak sounds—and the two ways to say "the"—instantly makes spoken English smoother.',
    definition:
      'Article pronunciation rules govern the unstressed weak forms (/ə/, /ən/, /ðə/) used in everyday speech and the vowel-linked or emphatic forms (/ðiː/, /eɪ/, /æn/) triggered by following sounds or stress.',
    detailedEnglishExplanation:
      'In natural connected speech, articles are rarely stressed: "a" sounds like a soft "uh" (/ə/ as in "a book" -> "uh-BOOK"), and "an" blends cleanly onto the following vowel ("an apple" -> "uh-NAPPLE"). Meanwhile, "the" has TWO normal pronunciations triggered by the next SOUND (just like a vs an): say "thuh" (/ðə/) before consonant sounds ("the book", "the university" /juː/), and say "thee" (/ðiː/) before vowel sounds ("the apple", "the hour", "the umbrella"). When you want strong emphasis ("Wait—you met THE Taylor Swift?"), stress "the" as /ðiː/ even before a consonant!',
    rulesAndStructures: [
      {
        ruleTitle: 'Two Pronunciations of "The"',
        pattern: '/ðə/ ("thuh") + Consonant Sound   |   /ðiː/ ("thee") + Vowel Sound',
        explanation:
          'Listen to the opening sound of the next word, not the letter ("the university" = /ðə/; "the honest truth" = /ðiː/).',
        examples: [
          '/ðə/: the car, the student, the European tour, the one-way sign',
          '/ðiː/: the elephant, the ocean, the honor, the end',
        ],
      },
      {
        ruleTitle: 'Natural Unstressed Weak Forms vs Emphatic Stress',
        pattern: 'Normal: a (/ə/), an (/ən/)   |   Emphatic Contrast: A (/eɪ/), THE (/ðiː/)',
        explanation:
          'Stress an article only to contrast "one" vs "many" or "the single most famous".',
        examples: [
          'Normal: Pass me a (/ə/) pen, please.',
          'Emphatic: I asked for A (/eɪ/) spoon, not a whole drawer of spoons!',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Saying /ðə/ before consonants, /ðiː/ before vowels, and soft "uh" for "a".',
        explanation:
          'Practice linking "an + vowel" smoothly ("an orange" sounds like "uh-norange") and shifting "the" to "thee" before vowel sounds ("thee end").',
        keyRules: [
          'Say "thee apple / thee hour / thee answer".',
          'Keep "a" short and soft ("uh cat"), not a long "AY cat".',
        ],
        examples: [
          'the end (/ðiː ɛnd/) vs the beginning (/ðə bɪˈɡɪnɪŋ/)',
          'a cup (/ə kʌp/) vs an egg (/ən ɛɡ/)',
        ],
      },
      Intermediate: {
        focus: 'Linking glides (/j/ after "thee") and tricky u/h words ("the unit" vs "the uncle").',
        explanation:
          'Notice how /ðiː/ smoothly inserts a tiny "y" glide into the next vowel ("thee-(y)-end", "thee-(y)-airport") so words do not chop awkwardly. Meanwhile, words starting with /j/ ("university", "unit", "eulogy") still take consonant-style /ðə/!',
        keyRules: [
          'Say /ðə/ before "university, union, European, one".',
          'Say /ðiː/ before "hour, honest, heir, MP3, umbrella".',
        ],
        examples: [
          'the university (/ðə/) vs the umbrella (/ðiː/)',
          'the one-day pass (/ðə wʌn/) vs the only pass (/ðiː oʊnli/)',
        ],
      },
      Advanced: {
        focus: 'Pragmatic stress for fame, uniqueness, or correction ("THE best", "AN error").',
        explanation:
          'Stressed /ðiː/ before a consonant ("Wait—is that THE Dr. Evans?" or "That is THE worst café in town") signals iconic prominence or superlative emphasis. Similarly, stressing /eɪ/ or /æn/ signals hesitation while searching for a word ("I need... a... receipt") or sharp correction.',
        keyRules: [
          'Use stressed /ðiː/ before consonants strictly for emphatic prominence.',
          'Keep normal function-word reduction (/ə/, /ən/, /ðə/) in fluent phrasing.',
        ],
        examples: [
          'It wasn’t just a mistake—it was THE (/ðiː/) mistake that cost the match.',
        ],
      },
    },
    examples: ['the book (/ðə/)', 'the apple (/ðiː/)', 'the hour (/ðiː/)', 'the university (/ðə/)', 'a cup (/ə/)'],
    exampleSentences: [
      {
        english: 'Meet me at the exit at the end of the corridor.',
        usageContext: 'Vowel-sound /ðiː/ ("exit", "end") + consonant-sound /ðə/ ("corridor")',
        highlightFocus: 'the exit ... the end ... the corridor',
        whyCorrect: 'Contrasts /ðiː/ before vowel sounds with /ðə/ before /k/.',
      },
      {
        english: 'She waited an hour outside the university gates.',
        usageContext: 'Silent-h linking /ən/ vs /ðə/ before /j/ sound',
        highlightFocus: 'an hour ... the university',
        whyCorrect: '"Hour" opens with a vowel sound; "university" opens with consonant /j/.',
      },
      {
        english: 'He asked for a receipt, not an excuse.',
        usageContext: 'Unstressed weak /ə/ and /ən/ in natural rhythm',
        highlightFocus: 'a receipt ... an excuse',
        whyCorrect: 'Short unstressed articles keep sentence rhythm centered on nouns.',
      },
      {
        english: 'Was that THE marathon runner from the Olympics?',
        sentenceType: 'interrogative',
        usageContext: 'Emphatic /ðiː/ before a consonant sound for famous prominence',
        highlightFocus: 'THE marathon runner',
        whyCorrect: 'Intentional vocal stress uses /ðiː/ to mean "the famous one".',
      },
    ],
    realLifeUsage: [
      'Sounding natural and unchoppy when reading presentations or announcements aloud.',
      'Listening accurately in fast speech when "an aim" sounds just like "a name"!',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Normal /ðə/ vs Vowel /ðiː/ vs Emphatic /ðiː/',
        differenceSummary:
          'Before consonant sounds, say /ðə/ normally and /ðiː/ only for strong emphasis; before vowel sounds, ALWAYS say /ðiː/.',
        contrastExampleA: 'the table (/ðə/) | the only table (/ðiː/)',
        contrastExampleB: 'This is THE (/ðiː/) table from 1890! (emphasis before consonant)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Pronouncing "the" as /ðə/ with a hard stop before "apple" or "hour".',
        correct: 'Pronounce "the" as /ðiː/ ("thee-apple", "thee-hour") to glide smoothly into vowels.',
        why: 'Saying /ðə/ before a vowel forces an awkward glottal stop.',
      },
      {
        incorrect: 'Stressing "a" as loud /eɪ/ before every noun ("AY dog, AY cat, AY house").',
        correct: 'Use light unstressed /ə/ ("uh dog, uh cat") unless emphasizing "only one".',
        why: 'Over-stressing weak function words breaks natural English rhythm.',
      },
    ],
    guidedPractice: [
      {
        id: 'm13_t04_gp1',
        instruction: 'Mark whether "the" is spoken as /ðə/ (thuh) or /ðiː/ (thee).',
        prompt: '1) the ocean  2) the European map  3) the honest truth  4) the yellow house',
        modelAnswer: '1) /ðiː/ ocean  2) /ðə/ European (/j/)  3) /ðiː/ honest (silent h)  4) /ðə/ yellow.',
      },
      {
        id: 'm13_t04_gp2',
        instruction: 'Explain why "THE" is capitalized for emphasis in this question.',
        prompt: 'Is Paris really THE fashion capital?',
        modelAnswer: 'It signals emphatic /ðiː/ stress before a consonant to highlight "the single foremost".',
      },
    ],
    interactiveExercises: [
      {
        id: 'm13_t04_ex1',
        type: 'multiple_choice',
        prompt: 'In normal conversation, in which phrase is "the" pronounced /ðiː/ ("thee")?',
        options: ['the university', 'the one-way street', 'the airport', 'the European Union'],
        correctAnswer: 'the airport',
        hint: 'Check which phrase begins with an actual vowel SOUND.',
        explanation: '"Airport" opens with vowel /ɛə/, triggering /ðiː/; the others begin with /j/ or /w/.',
      },
      {
        id: 'm13_t04_ex2',
        type: 'multiple_choice',
        prompt: 'How is "a" normally pronounced in "I bought a coat"?',
        options: [
          'Always stressed /eɪ/ rhyming with "day"',
          'Weak unstressed schwa /ə/ ("uh")',
          'Silent—never pronounced',
          'Rhyming with "cat"',
        ],
        correctAnswer: 'Weak unstressed schwa /ə/ ("uh")',
        hint: 'Think of natural connected speech rhythm.',
        explanation: 'Unstressed "a" takes the light schwa sound /ə/.',
      },
      {
        id: 'm13_t04_ex3',
        type: 'identify_form',
        prompt: 'Which pair BOTH trigger /ðiː/ ("thee") in standard pronunciation?',
        options: [
          'the hour / the honest mistake',
          'the hotel / the house',
          'the unit / the umbrella',
          'the year / the ear',
        ],
        correctAnswer: 'the hour / the honest mistake',
        hint: 'Look for two silent-"h" words starting with vowel sounds.',
        explanation: 'Both "hour" and "honest" begin with vowel sounds because "h" is silent.',
      },
    ],
    quiz: [
      {
        id: 'm13_t04_q1',
        question: 'What determines whether unstressed "the" is spoken as /ðə/ or /ðiː/?',
        options: [
          'Whether the noun is singular or plural',
          'Whether the immediately following word begins with a consonant sound or a vowel sound',
          'Whether the sentence is past or future tense',
          'Whether the speaker is asking a question',
        ],
        correctIndex: 1,
        explanation: 'Initial sound of the next word controls /ðə/ (consonant sound) vs /ðiː/ (vowel sound).',
      },
      {
        id: 'm13_t04_q2',
        question: 'When would a fluent speaker intentionally pronounce "the" as /ðiː/ before a consonant ("That is THE book to read")?',
        options: [
          'Never—it is always an error before consonants.',
          'To add strong emphasis meaning "the best / most important / famous one".',
          'Only when reading plural nouns.',
          'Only in British spelling.',
        ],
        correctIndex: 1,
        explanation: 'Stressed /ðiː/ highlights unique status or superlative importance.',
      },
    ],
    summary:
      'In fluent speech, keep "a" (/ə/) and "an" (/ən/) light and unstressed; say /ðə/ before consonant sounds (including university, one) and /ðiː/ before vowel sounds (including hour, exit) or for strong emphasis.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m13_t05',
    title: 'Demonstrative Determiners (this, that, these, those)',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 11,
    learningObjectives: [
      'Match this/these/that/those accurately by number (singular/uncountable vs plural) and distance (near vs far in space or time).',
      'Distinguish demonstrative determiners (followed by a noun) from demonstrative pronouns (standing alone).',
      'Use demonstratives naturally on phone calls, in time references, and to link ideas across paragraphs.',
    ],
    introduction:
      'Demonstrative determiners work like pointing fingers in language: they tell your listener both HOW MANY things you are pointing at and whether they are NEAR you or FAR away in space, time, or conversation.',
    definition:
      'Demonstrative determiners (this, that, these, those) sit directly before a noun to point out specific items based on number (singular/uncountable vs plural) and proximity (near vs distant).',
    detailedEnglishExplanation:
      'Four words cover a tidy 2×2 grid: THIS (near + singular or uncountable: "this cup", "this milk"), THESE (near + plural: "these shoes"), THAT (far + singular or uncountable: "that mountain", "that noise"), and THOSE (far + plural: "those clouds"). Distance isn’t only physical! It also tracks TIME ("this morning" = right now/today vs "that night" = back in the past; "these days" = nowadays vs "those days" = long ago) and CONVERSATION FLOW (echoing an idea just mentioned: "That decision saved time"). Remember: when followed by a noun, they are demonstrative DETERMINERS; without a noun ("This tastes fresh"), they are demonstrative PRONOUNS.',
    rulesAndStructures: [
      {
        ruleTitle: 'Number + Distance 2x2 Matrix',
        pattern: 'Near: this (sg/uncount) / these (pl)   |   Far: that (sg/uncount) / those (pl)',
        explanation:
          'Never pair "this/that" with a plural noun ("this books") or "these/those" with a singular noun ("those chair").',
        examples: [
          'This folder (here) needs signing, and those boxes (over there) are ready.',
        ],
      },
      {
        ruleTitle: 'No Extra "the" or "my" Alongside a Demonstrative',
        pattern: 'this/that/these/those + (Adjectives) + Noun',
        explanation:
          'Demonstratives are central determiners—never combine them with "the" or possessives ("this my friend" is wrong -> "this friend of mine").',
        examples: ['Wrong: that the red car -> Right: that red car'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Matching singular/plural and near/far objects accurately.',
        explanation:
          'Check two things before choosing: (1) Is the noun one thing or many things? (2) Is it close to me ("here") or farther away ("there")?',
        keyRules: [
          'Say "these shoes" (plural) and "this pair of shoes" (singular "pair").',
          'Use "this" and "that" for uncountable nouns ("this water", "that music").',
        ],
        examples: [
          'This apple is crisp, but those apples look bruised.',
          'Who owns that red bicycle across the street?',
        ],
      },
      Intermediate: {
        focus: 'Time/emotional distance, telephone English, and "this kind of / these kinds of".',
        explanation:
          'Notice two key idiomatic uses: (1) Telephone introductions use "This is Maya speaking" (who am I) and "Is that Leo?" (who are you). (2) Match number cleanly with "kind/type/sort": "this type of book" (singular) vs "these types of books" (plural).',
        keyRules: [
          'Use "this/these" for present trends ("these days") and upcoming times ("this Friday").',
          'Keep "kind/type/sort" singular after "this/that" ("that kind of movie").',
        ],
        examples: [
          'Hello, this is Liam from reception.',
          'In those days, nobody carried smartphones.',
        ],
      },
      Advanced: {
        focus: 'Discourse cohesion ("This + summary noun") and avoiding vague "This shows...".',
        explanation:
          'In academic essays, starting a sentence with bare "This shows..." often feels vague ("This" what?). Upgrading the pronoun to a demonstrative determiner + summary noun ("This pattern reveals...", "These findings suggest...") creates instant C1–C2 clarity.',
        keyRules: [
          'Pair "this/these" with an encapsulating noun ("this challenge", "these measures") after complex claims.',
          'Never write "those kind of things"—align plural "those kinds of things" or singular "that kind of thing".',
        ],
        examples: [
          'Tuition rose while part-time wages stayed flat; this gap widened enrollment disparities.',
        ],
      },
    },
    examples: ['this pen', 'these pens', 'that bridge', 'those bridges', 'these days', 'those kinds of'],
    exampleSentences: [
      {
        english: 'Please take these signed forms to the office, and bring back that blue binder.',
        usageContext: 'Near plural ("these") vs far singular ("that")',
        highlightFocus: 'these signed forms ... that blue binder',
        whyCorrect: 'Accurately aligns number and spatial distance.',
      },
      {
        english: 'This traffic noise makes it hard to focus on the call.',
        usageContext: 'Uncountable noun ("noise") paired with singular "This"',
        highlightFocus: 'This traffic noise',
        whyCorrect: 'Uncountable nouns always take singular "this/that", never "these/those".',
      },
      {
        english: 'Traffic slowed dramatically after six; that delay made half the guests late.',
        usageContext: 'Demonstrative determiner + summary noun for essay cohesion',
        highlightFocus: 'that delay',
        whyCorrect: 'Names the earlier clause cleanly instead of leaving bare "That" ambiguous.',
      },
      {
        english: 'Do those hiking boots feel comfortable on steep trails?',
        sentenceType: 'interrogative',
        usageContext: 'Plural demonstrative determiner with plural noun',
        highlightFocus: 'those hiking boots',
        whyCorrect: '"Boots" is plural, matching "those".',
      },
    ],
    realLifeUsage: [
      'Shopping or pointing out items clearly ("Do you have these sneakers in size 40?").',
      'Connecting paragraphs sharply in reports ("This shift reduced shipping costs by 12%").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Demonstrative Determiner vs Demonstrative Pronoun',
        differenceSummary:
          'A determiner stands BEFORE a noun ("These grapes are sweet"); a pronoun replaces the noun completely ("These are sweet").',
        contrastExampleA: 'This umbrella is broken. (determiner before "umbrella")',
        contrastExampleB: 'This is broken. (pronoun replacing the noun)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'These kind of mistakes are easy to fix.',
        correct: 'This kind of mistake is easy to fix. (or: These kinds of mistakes are easy to fix.)',
        why: 'Match singular "This kind" or plural "These kinds"—never mix "These" with singular "kind".',
      },
      {
        incorrect: 'Can you pass me those sugar on the shelf?',
        correct: 'Can you pass me that sugar on the shelf?',
        why: '"Sugar" is uncountable, so it must take singular "that" (or "this"), never "those".',
      },
    ],
    guidedPractice: [
      {
        id: 'm13_t05_gp1',
        instruction: 'Choose the right demonstrative determiner.',
        prompt: '(This / These) pair of scissors is sharper than (that / those) old shears over there.',
        modelAnswer: 'This pair of scissors is sharper than those old shears over there.',
      },
      {
        id: 'm13_t05_gp2',
        instruction: 'Fix the agreement error.',
        prompt: 'I really enjoy those type of documentaries.',
        modelAnswer: 'I really enjoy that type of documentary. (or: those types of documentaries.)',
      },
    ],
    interactiveExercises: [
      {
        id: 'm13_t05_ex1',
        type: 'multiple_choice',
        prompt: 'Choose the correct phrase: "Remember ___ peaceful summer evenings at the lake five years ago?"',
        options: ['this', 'these', 'that', 'those'],
        correctAnswer: 'those',
        hint: '"Evenings" is plural, and "five years ago" is distant in time.',
        explanation: 'Distant past plural takes "those".',
      },
      {
        id: 'm13_t05_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the number mismatch: "This luggage bags belong to the tour group."',
        correctAnswer: 'These luggage bags belong to the tour group.',
        acceptableAnswers: ['This luggage belongs to the tour group.'],
        hint: 'Notice "bags" is plural (and verb "belong" is plural).',
        explanation: 'Plural "bags" requires plural "These".',
      },
      {
        id: 'm13_t05_ex3',
        type: 'identify_form',
        prompt: 'In which sentence is "That" a demonstrative DETERMINER (not a pronoun)?',
        options: [
          'That looks like an exciting movie.',
          'Who told you that?',
          'That bridge spans two miles across the bay.',
          'Is that your final answer?',
        ],
        correctAnswer: 'That bridge spans two miles across the bay.',
        hint: 'A determiner sits directly before a noun.',
        explanation: '"That" precedes and specifies the noun "bridge".',
      },
    ],
    quiz: [
      {
        id: 'm13_t05_q1',
        question: 'Which sentence mixes number or determiners incorrectly?',
        options: [
          'This pair of glasses is new.',
          'Those trousers fit well.',
          'This furniture needs polishing.',
          'These news surprised everyone.',
        ],
        correctIndex: 3,
        explanation: '"News" is uncountable and singular in grammar, so it takes "This news" + singular verb "surprised", never "These".',
      },
      {
        id: 'm13_t05_q2',
        question: 'How do you politely introduce yourself on a phone call in English?',
        options: [
          'Hello, I am that Maya.',
          'Hello, this is Maya speaking.',
          'Hello, those is Maya.',
          'Hello, these are Maya.',
        ],
        correctIndex: 1,
        explanation: 'Standard telephone English uses "This is [name] speaking."',
      },
    ],
    summary:
      'Demonstrative determiners sit before nouns to show number and distance: this/these (near, sg/pl) and that/those (far, sg/pl). Match them cleanly to countable vs uncountable nouns.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m13_t06',
    title: 'Possessive Determiners (my, your, his, her, its, our, their)',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 11,
    learningObjectives: [
      'Use all seven possessive determiners (my, your, his, her, its, our, their) before nouns accurately.',
      'Agree his/her/its/their with the OWNER—never with the owned noun’s count or gender.',
      'Eliminate classic spelling/apostrophe confusions: its vs it’s, their vs there/they’re, your vs you’re.',
    ],
    introduction:
      'Whenever you say "my jacket", "her bike", or "its battery", you are using a possessive determiner. Mastering two simple rules—matching the owner and keeping apostrophes off possessive determiners—eliminates huge everyday errors.',
    definition:
      'Possessive determiners (my, your, his, her, its, our, their) stand directly before a noun to indicate ownership, relationship, or association with a specific possessor.',
    detailedEnglishExplanation:
      'Possessive determiners NEVER stand alone without a noun ("That is my" is wrong—use possessive pronoun "mine"). Three vital rules govern them: (1) Owner Agreement: choose "his" for a male owner, "her" for a female owner, and "its" for a thing/organization/animal, regardless of how many items are owned ("Maya brought her books", NOT "hers books"). (2) No Articles Together: never write "the my bag" or "a her friend"—say "my bag" or "a friend of hers". (3) ZERO Apostrophes: possessive determiners NEVER take an apostrophe! "Its" = belonging to it; "It’s" = it is / it has. "Their" = belonging to them; "They’re" = they are.',
    rulesAndStructures: [
      {
        ruleTitle: 'Possessive Determiner + (Adjective) + Noun',
        pattern: 'my / your / his / her / its / our / their + Noun',
        explanation:
          'Possessive determiners replace "a/an/the"—never stack "the my" or "his a".',
        examples: [
          'The hotel lowered its winter rates.',
          'Both sisters parked their bikes outside.',
        ],
      },
      {
        ruleTitle: 'Apostrophe-Free Homophone Check',
        pattern: 'its ≠ it’s   |   your ≠ you’re   |   their ≠ they’re ≠ there',
        explanation:
          'Expand every apostrophe contraction in your head ("it is", "you are", "they are"): if the expansion makes no sense, remove the apostrophe!',
        examples: [
          'The dog wagged its tail. ("it is tail" fails -> its)',
          'You’re going to forget your umbrella. ("you are going... your")',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Matching owner to my/your/his/her/its/our/their before nouns.',
        explanation:
          'Always ask "WHO owns this?"—if a boy owns it, use "his"; if a girl owns it, use "her"; if an object/company owns it, use "its". Never add "-s" like "hers bag" or "yours car".',
        keyRules: [
          'Use "her" (not "hers") before a noun; "our" (not "ours"); "their" (not "theirs").',
          'Use "its" (no apostrophe) for things, cities, companies, and animals.',
        ],
        examples: [
          'Liam lost his backpack, and Maya lost her keys.',
          'The museum changed its opening hours.',
        ],
      },
      Intermediate: {
        focus: 'Body parts/clothes with possessives & "their" vs "his or her".',
        explanation:
          'Unlike some languages that say "I washed the hands", English normally uses possessive determiners for body parts and personal clothes ("She broke her wrist", "Put on your coat"). Singular "they/their" is standard when referring to an unspecified person ("Someone left their scarf").',
        keyRules: [
          'Use possessive determiners for personal body parts and clothing ("Brush your teeth").',
          'Watch spelling of "its" vs "it’s" and "their" vs "there".',
        ],
        examples: [
          'Did someone forget their umbrella near the exit?',
          'He hurt his ankle while jogging yesterday.',
        ],
      },
      Advanced: {
        focus: 'Possessive determiners before gerunds ("their arriving early") & double-genitive ("a friend of mine").',
        explanation:
          'In formal academic English, nouns/pronouns modifying a gerund take possessive form ("We appreciated her arriving early" or "Maya’s helping us made a difference", rather than "her" in casual speech vs object pronoun). Because English forbids "a my colleague", express an indefinite possessed noun via the double genitive: "a colleague of mine" / "that car of theirs".',
        keyRules: [
          'Use "a [noun] of mine/yours/hers/theirs" instead of "a my [noun]".',
          'Prefer possessive determiner before formal gerund subjects ("I objected to his delaying the vote").',
        ],
        examples: [
          'She introduced me to an old classmate of hers.',
          'Their submitting the audit early prevented penalties.',
        ],
      },
    },
    examples: ['my notes', 'her laptop', 'its battery', 'our schedule', 'their passports', 'a friend of mine'],
    exampleSentences: [
      {
        english: 'The city upgraded its electric bus fleet ahead of schedule.',
        usageContext: 'Singular organization/city taking "its" (no apostrophe)',
        highlightFocus: 'its electric bus fleet',
        whyCorrect: '"City" is singular and non-human, matching "its" without an apostrophe.',
      },
      {
        english: 'Please wash your hands before touching the dough.',
        usageContext: 'Mandatory possessive determiner for personal body parts',
        highlightFocus: 'your hands',
        whyCorrect: 'English uses "your" rather than "the" for someone’s own body parts.',
      },
      {
        english: 'They parked their car near the north entrance.',
        usageContext: 'Plural owner taking "their"',
        highlightFocus: 'their car',
        whyCorrect: '"They" takes "their" regardless of whether "car" is singular.',
      },
      {
        english: 'Did everyone remember to bring their student ID card?',
        sentenceType: 'interrogative',
        usageContext: 'Gender-neutral singular "their" referring to "everyone"',
        highlightFocus: 'their student ID card',
        whyCorrect: 'Widely accepted standard English for indefinite pronouns like "everyone".',
      },
    ],
    realLifeUsage: [
      'Avoiding "it’s" typos in professional emails and reports ("The software lost its connection").',
      'Saying "a coworker of mine" naturally instead of "a my coworker".',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Possessive Determiner vs Possessive Pronoun',
        differenceSummary:
          'Possessive determiners come BEFORE a noun (my, your, her, our, their); possessive pronouns replace the noun (mine, yours, hers, ours, theirs). Notice "his" and "its" look identical in determiner slots!',
        contrastExampleA: 'This is her notebook. (determiner + noun)',
        contrastExampleB: 'This notebook is hers. (pronoun standing alone)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'The smartphone lost it’s signal inside the tunnel.',
        correct: 'The smartphone lost its signal inside the tunnel.',
        why: '"It’s" means "it is" or "it has"; possession always uses "its" with NO apostrophe.',
      },
      {
        incorrect: 'I met a my friend near the station.',
        correct: 'I met a friend of mine near the station. (or: I met my friend...)',
        why: 'Never combine "a/the" directly with a possessive determiner before a noun.',
      },
    ],
    guidedPractice: [
      {
        id: 'm13_t06_gp1',
        instruction: 'Pick "its" or "it’s", and "their" or "they’re".',
        prompt: 'The bakery closed (its / it’s) doors early because (their / they’re) ovens needed cleaning.',
        modelAnswer: 'The bakery closed its doors early because their ovens needed cleaning.',
      },
      {
        id: 'm13_t06_gp2',
        instruction: 'Fix the stacked determiners.',
        prompt: 'He borrowed a my dictionary during class.',
        modelAnswer: 'He borrowed my dictionary during class. (or: ...a dictionary of mine...)',
      },
    ],
    interactiveExercises: [
      {
        id: 'm13_t06_ex1',
        type: 'multiple_choice',
        prompt: 'Choose the right option: "Look at that oak tree—___ leaves are turning bright gold!"',
        options: ["it's", 'its', 'his', 'their'],
        correctAnswer: 'its',
        hint: 'One singular tree -> possessive determiner with zero apostrophe.',
        explanation: '"Its" shows possession for a singular thing/plant without an apostrophe.',
      },
      {
        id: 'm13_t06_ex2',
        type: 'sentence_correction',
        prompt: 'Fix two errors: "They’re team finished there report before noon."',
        correctAnswer: 'Their team finished their report before noon.',
        hint: 'Check both possessive slots before "team" and "report".',
        explanation: 'Both slots require possessive determiner "Their / their".',
      },
      {
        id: 'm13_t06_ex3',
        type: 'fill_in_blank',
        prompt: 'Complete the double genitive: "Elena introduced me to a neighbor of ___."',
        correctAnswer: 'hers',
        hint: 'After "of", use the standalone possessive pronoun form (not "her").',
        explanation: '"A [noun] of hers" replaces the ungrammatical "a her [noun]".',
      },
    ],
    quiz: [
      {
        id: 'm13_t06_q1',
        question: 'Which sentence uses apostrophes and possessives 100% correctly?',
        options: [
          'The company celebrated it’s tenth anniversary with its staff.',
          'The company celebrated its tenth anniversary; it’s expanding next year.',
          'Your welcome to borrow you’re brother’s laptop.',
          'There car broke down near their.',
        ],
        correctIndex: 1,
        explanation: '"Its" (possessive, no apostrophe) + "it’s" ("it is" expanding) are both exact.',
      },
      {
        id: 'm13_t06_q2',
        question: 'In "She grabbed her keys," why do we use "her" even though "keys" is plural?',
        options: [
          'Because "her" agrees with the singular female owner ("She"), not the plural object.',
          'Because "her" is always plural.',
          'Because "keys" is uncountable.',
          'Because "grabbed" is past tense.',
        ],
        correctIndex: 0,
        explanation: 'English possessive determiners agree strictly with the possessor, not the possessed noun.',
      },
    ],
    summary:
      'Possessive determiners (my, your, his, her, its, our, their) match the owner, replace articles directly before nouns, and NEVER take apostrophes.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m13_t07',
    title: 'Quantifiers (some, any, much, many, a lot of, few, a few, little, a little)',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 16,
    learningObjectives: [
      'Match quantifiers accurately to plural countable nouns (many, few, a few) vs uncountable nouns (much, little, a little) vs both (some, any, a lot of, plenty of).',
      'Distinguish positive "a few / a little" (= some, enough) from negative/scarce "few / little" (= hardly any, not enough).',
      'Use "some" vs "any" correctly across statements, offers/requests, negatives, and open questions.',
    ],
    introduction:
      'Choosing the right quantity word in English depends on two instant questions: Can you count the noun (chairs vs furniture)? And is your tone positive ("a few left!") or disappointed ("few left...")?',
    definition:
      'Quantifiers are determiners placed before nouns to specify amount or number—divided by countability (countable plural, uncountable, or both) and polarity/tone (affirmative, negative, question, or scarcity).',
    detailedEnglishExplanation:
      'Keep countability sharp: (1) PLURAL COUNTABLE ONLY: many, (a) few, several ("many emails", "a few chairs"). (2) UNCOUNTABLE ONLY: much, (a) little, a great deal of ("much time", "a little sugar"). (3) BOTH: some, any, a lot of, lots of, plenty of, enough, most. Second rule—Tone Contrast: "a few" / "a little" mean "some, a small positive amount" ("We still have a little milk, so we can make tea"); dropping "a" turns "few" / "little" into a near-negative warning meaning "almost none, not enough" ("We have little milk left—we’ll need to buy more"). Third rule—"Some" vs "Any": use "some" in positives AND polite offers/requests ("Would you like some tea?"); use "any" in negatives/open questions ("Do you have any questions?") AND in positives meaning "no matter which" ("Pick any seat").',
    rulesAndStructures: [
      {
        ruleTitle: 'Countability Pairing Matrix',
        pattern: 'Countable Plural: many / (a) few   |   Uncountable: much / (a) little   |   Both: some / any / a lot of',
        explanation:
          'Never write "much people" or "many information"—check countability first!',
        examples: [
          'How many suitcases? / How much luggage?',
          'a few minutes / a little patience',
        ],
      },
      {
        ruleTitle: 'Positive "a few / a little" vs Negative "few / little"',
        pattern: 'a few / a little (= some, positive)   vs   few / little (= almost none, negative)',
        explanation:
          'One tiny word "a" reverses the speaker’s attitude from hopeful ("some") to disappointed ("scarcely any").',
        examples: [
          'I have a few reliable friends nearby. (happy—some friends)',
          'She has few friends in the new city yet. (lonely—almost none)',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Some vs any, much vs many, and "a lot of" in everyday statements.',
        explanation:
          'In positive sentences, "a lot of" works easily for BOTH countable and uncountable nouns, whereas "much" is rare in casual positive sentences ("I have a lot of time", not "I have much time"). Use "How many...?" and "How much...?" cleanly.',
        keyRules: [
          'Use "some" in polite offers ("Want some coffee?") and "any" in negatives ("I don’t have any cash").',
          'Use "a lot of" instead of "much" in affirmative conversational sentences.',
        ],
        examples: [
          'There aren’t any seats near the window.',
          'Would you like some lemon in your water?',
        ],
      },
      Intermediate: {
        focus: '"Few vs a few", "little vs a little", and "too much / too many / enough".',
        explanation:
          'Practice hearing the difference between "a little progress" (encouraging!) and "little progress" (worrying!). Also remember "enough" sits BEFORE nouns ("enough time") but AFTER adjectives ("warm enough").',
        keyRules: [
          '"Only a few / quite a few" follow fixed patterns ("quite a few" actually means MANY!).',
          'Avoid "much" in positive formal statements unless modified ("so much", "too much", "as much").',
        ],
        examples: [
          'Quite a few students signed up for the chess club! (many)',
          'There is little hope of catching the ferry now. (almost none)',
        ],
      },
      Advanced: {
        focus: '"Any" in affirmative free-choice ("any day"), "fewer vs less", and formal "little/few" fronting.',
        explanation:
          'In formal style, use "fewer" with plural countable nouns ("fewer errors") and "less" with uncountable nouns ("less noise"). Note "any" in positive clauses means "whichever you choose" ("Call me any time"). Also recognize "plenty of", "a great deal of" (+ uncountable), and "a large number of" (+ plural countable + plural verb).',
        keyRules: [
          'Say "a number of students ARE..." (plural) vs "the number of students IS..." (singular).',
          'Use "fewer + plural" and "less + uncountable" in formal prose.',
        ],
        examples: [
          'Fewer delays and less congestion improved commuter morale.',
          'A large number of volunteers have already arrived.',
        ],
      },
    },
    examples: ['many options', 'much patience', 'a few tips', 'few complaints', 'a little help', 'any questions'],
    exampleSentences: [
      {
        english: 'We still have a few tomatoes left, so I can make fresh pasta sauce.',
        usageContext: 'Positive "a few" with plural countable noun',
        highlightFocus: 'a few tomatoes',
        whyCorrect: '"Tomatoes" are countable, and "a few" means enough to cook with.',
      },
      {
        english: 'There was little traffic on the highway, so we reached the airport early.',
        usageContext: 'Near-zero "little" with uncountable noun',
        highlightFocus: 'little traffic',
        whyCorrect: '"Traffic" is uncountable; "little" means almost none.',
      },
      {
        english: 'Would you like some extra napkins with your sandwich?',
        sentenceType: 'interrogative',
        usageContext: 'Polite offer taking "some" inside a question',
        highlightFocus: 'some extra napkins',
        whyCorrect: 'Offers and requests expecting "yes" naturally use "some".',
      },
      {
        english: 'How much luggage are we allowed to carry on board?',
        sentenceType: 'interrogative',
        usageContext: 'Uncountable noun with "How much"',
        highlightFocus: 'How much luggage',
        whyCorrect: '"Luggage" is uncountable in English, requiring "much" and singular "is/are allowed" matching "we".',
      },
    ],
    realLifeUsage: [
      'Shopping, cooking, and discussing time or budgets naturally ("Just a little salt", "Fewer meetings").',
      'Offering guests food politely with "some" instead of sounding cold with "any".',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Fewer vs Less (Formal Usage)',
        differenceSummary:
          '"Fewer" pairs with plural countable items; "less" pairs with uncountable amounts (though "less than 10 minutes / dollars" treats measurements as single sums).',
        contrastExampleA: 'This draft contains fewer spelling mistakes.',
        contrastExampleB: 'This route takes less energy and less fuel.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'How many informations did the guide share?',
        correct: 'How much information did the guide share?',
        why: '"Information" is uncountable—never add "-s" or pair with "many".',
      },
      {
        incorrect: 'I have a little friends in Montreal.',
        correct: 'I have a few friends in Montreal.',
        why: '"Friends" is countable plural, so use "(a) few" instead of "(a) little".',
      },
    ],
    guidedPractice: [
      {
        id: 'm13_t07_gp1',
        instruction: 'Choose "a little" or "little" to fit the meaning.',
        prompt: 'Hurry! We have ___ time before the gate locks!',
        modelAnswer: 'We have little time before the gate locks! (scarcely any — urgent!)',
      },
      {
        id: 'm13_t07_gp2',
        instruction: 'Choose "much" or "many".',
        prompt: 'Did you pack (much / many) suitcases or not (much / many) luggage?',
        modelAnswer: 'Did you pack many suitcases or not much luggage?',
      },
    ],
    interactiveExercises: [
      {
        id: 'm13_t07_ex1',
        type: 'multiple_choice',
        prompt: 'Choose the right quantifier: "There are very ___ parking spaces left, so arrive early."',
        options: ['little', 'few', 'a little', 'much'],
        correctAnswer: 'few',
        hint: '"Spaces" is countable plural, and the tone warns of scarcity ("very...").',
        explanation: '"Very few" pairs with plural countable nouns to mean almost none.',
      },
      {
        id: 'm13_t07_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the quantifier error: "How much chairs do we need for the workshop?"',
        correctAnswer: 'How many chairs do we need for the workshop?',
        hint: '"Chairs" is countable plural.',
        explanation: 'Countable plural nouns take "many", not "much".',
      },
      {
        id: 'm13_t07_ex3',
        type: 'multiple_choice',
        prompt: 'Which question naturally uses "some" rather than "any"?',
        options: [
          'Do you have some siblings?',
          'Could I borrow some paper from your notebook?',
          'Are there some clouds in the sky?',
          'Did you see some birds today?',
        ],
        correctAnswer: 'Could I borrow some paper from your notebook?',
        hint: 'Look for a polite request expecting "yes".',
        explanation: 'Polite requests and offers take "some".',
      },
    ],
    quiz: [
      {
        id: 'm13_t07_q1',
        question: 'Compare "We had a few complaints" vs "We had few complaints." Which is MORE positive for a business?',
        options: [
          '"A few complaints" (means zero)',
          '"Few complaints" (means hardly any complaints — good news!)',
          'They mean the exact same amount.',
          '"Few complaints" means hundreds.',
        ],
        correctIndex: 1,
        explanation: '"Few" emphasizes how small/scarce the negative thing was ("almost none").',
      },
      {
        id: 'm13_t07_q2',
        question: 'Which phrase is grammatically accurate?',
        options: [
          'much accommodations',
          'a few furniture',
          'plenty of patience',
          'several advice',
        ],
        correctIndex: 2,
        explanation: '"Plenty of" works smoothly with uncountable "patience"; the others mismatch countability.',
      },
    ],
    summary:
      'Pair many/(a) few/fewer with plural countable nouns, much/(a) little/less with uncountables, and some/any/a lot of with both—keeping "a few/a little" positive (= some) and "few/little" scarce (= almost none).',
  }),
];
