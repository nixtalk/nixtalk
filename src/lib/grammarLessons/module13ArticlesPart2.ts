import { AcademyLessonContentSchema } from '../../types/englishAcademy';
import { buildGrammarLesson } from './lessonBuilder';

export const MODULE_13_PART_2_LESSONS: AcademyLessonContentSchema[] = [
  buildGrammarLesson({
    id: 'en_gram_m13_t08',
    title: 'Distributives (each, every, either, neither, both, all)',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Choose accurately between singular distributives (each, every, either, neither) and plural/uncountable distributives (both, all).',
      'Apply exact verb agreement with "each / every / neither + singular noun" and "each of / neither of + plural noun".',
      'Distinguish "each" (individual focus, 2+) from "every" (collective group, 3+), and "both" (2 together) from "all" (3+).',
    ],
    introduction:
      'When you talk about members of a pair or group—whether focusing on one person at a time ("each"), the whole group ("every", "all"), or two choices ("both", "either", "neither")—distributive determiners control both meaning and verb agreement.',
    definition:
      'Distributive determiners (each, every, either, neither, both, all) indicate how items or members of a pair or group are considered—individually, collectively, or as alternatives.',
    detailedEnglishExplanation:
      'Group distributives by NUMBER: (1) FOR EXACTLY TWO: both (plural verb: "Both doors are open"), either (one or the other + singular noun/verb: "Either seat works"), neither (not one and not the other + singular noun/verb: "Neither train stops here"). (2) FOR TWO OR MORE: each (focuses one by one on individuals in a group of 2+ + singular noun/verb: "Each student has a tablet"). (3) FOR THREE OR MORE: every (sees all members together as a whole + singular noun/verb: "Every seat was taken"), all (takes plural countable OR uncountable nouns: "All guests are here", "All water was tested"). Crucial trap: "Each / Every / Neither" + singular noun ALWAYS takes a singular verb, and even "Each of / Neither of + plural noun" takes a singular verb in formal English ("Each of the laptops IS charged").',
    rulesAndStructures: [
      {
        ruleTitle: 'Singular Distributive Pattern',
        pattern: 'Each / Every / Either / Neither + Singular Countable Noun + Singular Verb',
        explanation:
          'Never attach a plural noun directly after "each", "every", "either", or "neither" without "of the".',
        examples: [
          'Every apartment has a balcony. (NOT: Every apartments)',
          'Neither option looks practical.',
        ],
      },
      {
        ruleTitle: '"Of the" + Plural Noun Pattern',
        pattern: 'Each / Either / Neither + of the + Plural Noun + Singular Verb (formal)  |  Both / All + (of) the + Plural Noun + Plural Verb',
        explanation:
          'Note that "every" CANNOT come directly before "of"—use "every one of the..." instead.',
        examples: [
          'Each of the reports was reviewed. (singular "was")',
          'Both of the reports were approved. (plural "were")',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Core contrasts: each/every + singular, both/all + plural, neither = negative.',
        explanation:
          'Always use a singular noun after "every" and "each" ("every day", "each student"), and plural nouns after "both" ("both hands", "both shoes").',
        keyRules: [
          'Say "both" for 2 things and "all" for 3 or more things.',
          'Remember "neither" already means "not either"—never write "not neither".',
        ],
        examples: [
          'He carried groceries in both hands.',
          'Every ticket includes a museum map.',
        ],
      },
      Intermediate: {
        focus: '"Each" vs "every" nuance, "every of" avoidance, and "each/neither of" verbs.',
        explanation:
          'Use "each" when looking at individuals separately (and when there are only TWO: "each side of the coin"—never "every side of a coin"); use "every" for general frequency ("every morning") or 3+ items together. Never write "every of them"—say "every one of them" or "each of them".',
        keyRules: [
          'For 2 items, use "each" / "both" / "either" / "neither" — never "every".',
          'Say "every one of the..." (two words), never "every of...".',
        ],
        examples: [
          'She wore a silver ring on each hand. (2 hands -> each)',
          'Nearly every one of the buses arrived on time.',
        ],
      },
      Advanced: {
        focus: '"Every" with plural time intervals ("every two weeks") & "not all / not every" partial negation.',
        explanation:
          'Even though "every" normally requires singular nouns, it pairs with numbers + plural nouns for recurring intervals ("every four years", "every ten minutes"). Notice partial negation: "Not every solution is costly" (= some are, some aren’t) vs total negation "None of the solutions are costly".',
        keyRules: [
          'Use "every + number + plural noun" for regular time/distance intervals.',
          'Place "each" after plural subjects when emphasizing individual share ("They each paid ten dollars" -> plural verb "paid").',
        ],
        examples: [
          'The shuttle departs every fifteen minutes.',
          'Not all participants agreed with the first proposal.',
        ],
      },
    },
    examples: ['each person (2+)', 'every day (3+)', 'both twins (2)', 'either road (1 of 2)', 'neither answer (0 of 2)', 'all guests'],
    exampleSentences: [
      {
        english: 'Each volunteer receives a printed badge and a trail map at check-in.',
        usageContext: 'Individual focus with singular noun and singular verb',
        highlightFocus: 'Each volunteer receives',
        whyCorrect: '"Each" takes a singular countable noun and singular verb "-s".',
      },
      {
        english: 'Neither route avoids construction delays during afternoon rush hour.',
        usageContext: 'Negative choice between two routes taking singular verb',
        highlightFocus: 'Neither route avoids',
        whyCorrect: '"Neither" compares two options and requires singular agreement.',
      },
      {
        english: 'Both of the bridges reopen at six, and all lanes will stay clear overnight.',
        usageContext: '"Both" (2 items) + "all" (3+ lanes) with plural verbs',
        highlightFocus: 'Both of the bridges reopen ... all lanes will stay',
        whyCorrect: 'Both plural distributives match plural noun heads cleanly.',
      },
      {
        english: 'Does every member of the choir have a copy of the sheet music?',
        sentenceType: 'interrogative',
        usageContext: '"Every + singular noun" inside a question with singular "Does"',
        highlightFocus: 'Does every member ... have',
        whyCorrect: '"Every member" is grammatically singular, matching "Does".',
      },
    ],
    realLifeUsage: [
      'Giving clear event logistics ("Every seat has an outlet, and both exits remain unlocked").',
      'Describing schedules with "every two hours / every other day".',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Each vs Every',
        differenceSummary:
          '"Each" spotlights items one by one (works for 2 or more, can stand alone as a pronoun); "every" covers a whole group of 3+ together (never stands alone without "one").',
        contrastExampleA: 'The coach spoke to each player individually. (one by one)',
        contrastExampleB: 'Every player on the roster attended the banquet. (whole group of 3+)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Every students in the lab wore safety goggles.',
        correct: 'Every student in the lab wore safety goggles. (or: All students...)',
        why: '"Every" always takes a singular countable noun, never plural "students".',
      },
      {
        incorrect: 'I checked every of the files on the drive.',
        correct: 'I checked every one of the files on the drive. (or: each of the files)',
        why: 'Never use "every" directly before "of".',
      },
    ],
    guidedPractice: [
      {
        id: 'm13_t08_gp1',
        instruction: 'Choose "each" or "every".',
        prompt: 'Hold the steering wheel firmly with (each / every) hand.  |  Check the oil (each / every) 5,000 kilometers.',
        modelAnswer: '1) Wait: "both hands" or "each hand" (only 2 hands -> never "every"); 2) "every 5,000 kilometers" (interval).',
      },
      {
        id: 'm13_t08_gp2',
        instruction: 'Pick the formal singular or plural verb.',
        prompt: 'Neither of the printers (has / have) black ink left.',
        modelAnswer: 'Neither of the printers has black ink left. (formal singular)',
      },
    ],
    interactiveExercises: [
      {
        id: 'm13_t08_ex1',
        type: 'multiple_choice',
        prompt: 'Choose the grammatical sentence:',
        options: [
          'Every of my cousins live nearby.',
          'Each of the guests were given a keycard.',
          'Every room in the inn overlooks the harbor.',
          'Neither keys open the back gate.',
        ],
        correctAnswer: 'Every room in the inn overlooks the harbor.',
        hint: 'Check "every + singular noun + singular verb".',
        explanation: '"Every room... overlooks" obeys singular distributive grammar.',
      },
      {
        id: 'm13_t08_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the distributive error: "She held a shopping bag in every hand."',
        correctAnswer: 'She held a shopping bag in each hand.',
        hint: 'A person has two hands, not three or more.',
        explanation: 'For pairs of two, use "each" (never "every").',
      },
      {
        id: 'm13_t08_ex3',
        type: 'fill_in_blank',
        prompt: 'Complete with one distributive meaning "not one and not the other of two": "I tested two passwords, and ___ password worked."',
        correctAnswer: 'neither',
        hint: 'Takes a singular noun ("password") and negative meaning without "not".',
        explanation: '"Neither" rejects both of two singular choices.',
      },
    ],
    quiz: [
      {
        id: 'm13_t08_q1',
        question: 'Which sentence is grammatically INCORRECT in standard English?',
        options: [
          'The bus runs every twenty minutes.',
          'Both sisters studied engineering.',
          'Every passengers must keep their ticket.',
          'All the advice she gave was helpful.',
        ],
        correctIndex: 2,
        explanation: '"Every" requires singular "passenger", not plural "passengers".',
      },
      {
        id: 'm13_t08_q2',
        question: 'In formal standard English, which verb completes "Each of the essays ___ graded by two instructors"?',
        options: ['were', 'are', 'is', 'have been'],
        correctIndex: 2,
        explanation: '"Each" is the singular head of "Each of the essays", taking singular "is".',
      },
    ],
    summary:
      'Use each/every/either/neither with singular countable nouns (and "each" rather than "every" for pairs of 2), and pair both/all with plural countables (plus uncountables for "all").',
  }),

  buildGrammarLesson({
    id: 'en_gram_m13_t09',
    title: 'Interrogative Determiners (what, which, whose)',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 10,
    learningObjectives: [
      'Use "what", "which", and "whose" directly before nouns to ask targeted questions about identity, limited choices, and ownership.',
      'Distinguish open-ended "what + noun" from limited-choice "which + noun".',
      'Eliminate the high-frequency "whose" vs "who’s" spelling error.',
    ],
    introduction:
      'When you ask "Which platform does our train leave from?" or "Whose jacket is on the chair?", "which" and "whose" sit right before a noun as interrogative determiners.',
    definition:
      'Interrogative determiners (what, which, whose) precede a noun directly inside direct or indirect questions to ask about type/identity ("what"), selection from a known set ("which"), or possession ("whose").',
    detailedEnglishExplanation:
      'Remember that "what", "which", and "whose" are determiners ONLY when followed directly by a noun ("Which train?", "Whose keys?"). When they stand alone ("Which do you prefer?"), they act as interrogative pronouns. Use WHAT + noun when the possibilities are broad or unknown ("What languages do you speak?"). Use WHICH + noun when selecting from a clear, limited set ("Which seat do you want—the aisle or the window?"). Use WHOSE + noun to ask who owns or is associated with something—and NEVER spell possessive "whose" as "who’s" (= who is / who has)!',
    rulesAndStructures: [
      {
        ruleTitle: 'What vs Which Before Nouns',
        pattern: 'What + Noun (open/unlimited options)   |   Which + Noun (specific limited options)',
        explanation:
          'Check whether the listener is picking from a short visible/known menu ("which") or answering openly ("what").',
        examples: [
          'What time does the clinic open? (open range)',
          'Which flavor did you pick—mint or vanilla? (limited pair)',
        ],
      },
      {
        ruleTitle: 'Whose (Possession) vs Who’s (Who is / Who has)',
        pattern: 'Whose + Noun + ...?   ≠   Who’s + Adjective/Verb/...?',
        explanation:
          'Expand "who’s" to "who is" or "who has"; if a noun follows directly, you almost certainly need "Whose".',
        examples: [
          'Whose umbrella is leaning by the door?',
          'Who’s bringing the extra chairs? (= Who is)',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Asking clear questions with What + noun, Which + noun, and Whose + noun.',
        explanation:
          'Put the noun right after what/which/whose at the very start of the question, then add auxiliary + subject + verb.',
        keyRules: [
          'Say "Whose pen is this?" (not "Who pen" or "Who’s pen").',
          'Keep the noun right next to "what/which/whose" ("What size do you wear?").',
        ],
        examples: [
          'What color is your new bike?',
          'Whose backpack is on my chair?',
        ],
      },
      Intermediate: {
        focus: 'Indirect questions ("Do you know whose car...") and "which of" limited choices.',
        explanation:
          'Inside indirect questions ("Tell me which bus goes downtown"), keep Subject + Verb order after the interrogative phrase. Remember "which of the..." works with plural pronouns or definite plural nouns ("Which of these jackets fits best?").',
        keyRules: [
          'Use "which" before "of the / of these / of you" (never "what of these").',
          'Keep normal statement order in indirect questions ("I wonder whose turn it is").',
        ],
        examples: [
          'Could you tell me which gate leads to Terminal B?',
          'Let me know whose signature is missing.',
        ],
      },
      Advanced: {
        focus: 'Subtle "what" vs "which" overlaps and formal prepositions before "which/whose".',
        explanation:
          'In formal style, a governing preposition may precede the interrogative determiner ("In which year was the treaty signed?", "At whose expense was the survey conducted?") or sit naturally at the end in conversation ("Which year was it signed in?"). Notice also that "what" can mean "which" idiomatically in set phrases like "what part of town" or "what page".',
        keyRules: [
          'Front prepositions ("In which...", "By whose...") only in formal academic/legal register.',
          'Never split "whose" from the possessed noun.',
        ],
        examples: [
          'Under whose authority was the schedule altered?',
          'On which floor did they place the reference archive?',
        ],
      },
    },
    examples: ['What size?', 'Which door?', 'Whose notebook?', 'Which of these?', 'I wonder whose coat this is.'],
    exampleSentences: [
      {
        english: 'Which route is faster during rush hour—the tunnel or the bridge?',
        sentenceType: 'interrogative',
        usageContext: 'Limited set of two choices ("which + noun")',
        highlightFocus: 'Which route',
        whyCorrect: 'Selects between two known alternatives, making "which" exact.',
      },
      {
        english: 'What qualifications do applicants need for this internship?',
        sentenceType: 'interrogative',
        usageContext: 'Open-ended question ("what + plural noun")',
        highlightFocus: 'What qualifications',
        whyCorrect: 'Possibilities are open rather than picked from a short menu.',
      },
      {
        english: 'Whose coffee mug is sitting next to the shared printer?',
        sentenceType: 'interrogative',
        usageContext: 'Possessive question ("whose + noun")',
        highlightFocus: 'Whose coffee mug',
        whyCorrect: 'Spelled "Whose" (no apostrophe) directly before "coffee mug".',
      },
      {
        english: 'Could you check which locker key opens cabinet twelve?',
        sentenceType: 'interrogative',
        usageContext: 'Embedded indirect question using "which + noun"',
        highlightFocus: 'which locker key opens',
        whyCorrect: 'Indirect subject-question phrase flows naturally after "Could you check".',
      },
    ],
    realLifeUsage: [
      'Asking shoe/shirt sizes, bus numbers, and office directions clearly ("What size?", "Which exit?").',
      'Checking lost-and-found items politely ("Whose scarf is this?").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Interrogative Determiner vs Interrogative Pronoun',
        differenceSummary:
          'An interrogative determiner always comes right before a noun ("Which dessert do you want?"); an interrogative pronoun replaces the noun completely ("Which do you want?").',
        contrastExampleA: 'Whose suitcase did you carry? (determiner before "suitcase")',
        contrastExampleB: 'Whose did you carry? (pronoun standing alone)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Who’s notebook did you borrow yesterday?',
        correct: 'Whose notebook did you borrow yesterday?',
        why: '"Who’s" means "who is" or "who has"; ownership before a noun is always spelled "Whose".',
      },
      {
        incorrect: 'What of these three chairs is most comfortable?',
        correct: 'Which of these three chairs is most comfortable?',
        why: 'Selecting from a defined set ("of these three...") requires "which", not "what".',
      },
    ],
    guidedPractice: [
      {
        id: 'm13_t09_gp1',
        instruction: 'Pick "Whose" or "Who’s".',
        prompt: '1) ___ leading today’s tour?  2) ___ bicycle is parked by the mailbox?',
        modelAnswer: '1) Who’s leading (= Who is leading)  2) Whose bicycle',
      },
      {
        id: 'm13_t09_gp2',
        instruction: 'Choose "What" or "Which".',
        prompt: 'We have green tea and jasmine tea—___ tea would you prefer?',
        modelAnswer: 'Which tea would you prefer? (two specific options)',
      },
    ],
    interactiveExercises: [
      {
        id: 'm13_t09_ex1',
        type: 'multiple_choice',
        prompt: 'Choose the right word: "___ keys did you find under the sofa cushion?"',
        options: ["Who's", 'Whose', 'Who', 'Whom'],
        correctAnswer: 'Whose',
        hint: 'Ask about possession right before the noun "keys".',
        explanation: '"Whose" is the possessive interrogative determiner.',
      },
      {
        id: 'm13_t09_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the determiner error: "What of those two buses stops near the library?"',
        correctAnswer: 'Which of those two buses stops near the library?',
        hint: 'You are selecting from two specific choices.',
        explanation: 'Use "Which" before "of those/these..." when choosing from a known group.',
      },
      {
        id: 'm13_t09_ex3',
        type: 'fill_in_blank',
        prompt: 'Complete the open question: "___ languages are taught at your high school?"',
        correctAnswer: 'What',
        hint: 'Open-ended choice rather than a tiny closed menu.',
        explanation: '"What languages..." asks broadly across all possibilities.',
      },
    ],
    quiz: [
      {
        id: 'm13_t09_q1',
        question: 'In which sentence does "whose" act as an interrogative DETERMINER?',
        options: [
          'The neighbor whose dog barked apologized.',
          'Whose umbrella did you grab by mistake?',
          'Who’s knocking at the side door?',
          'Tell me who arrived first.',
        ],
        correctIndex: 1,
        explanation: 'In a question directly modifying "umbrella", "Whose" functions as an interrogative determiner.',
      },
      {
        id: 'm13_t09_q2',
        question: 'Why does "Which drawer holds the batteries?" fit better than "What drawer..." when looking at a desk?',
        options: [
          '"Drawer" is uncountable.',
          'A desk has a visible, limited set of drawers to pick among.',
          '"Which" is only for singular nouns.',
          '"What" cannot stand before a noun.',
        ],
        correctIndex: 1,
        explanation: '"Which" targets a known, limited group of options.',
      },
    ],
    summary:
      'Use "what + noun" for open-ended questions, "which + noun" for limited choices, and "whose + noun" (never "who’s") to ask about ownership.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m13_t10',
    title: 'Numbers and Ordinals as Determiners',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 11,
    learningObjectives: [
      'Use cardinal numbers (one, two, five) and ordinal numbers (first, second, third, tenth) accurately as determiners before nouns.',
      'Order stacked determiners properly: "the first three chapters" (NOT "the three first chapters").',
      'Apply singular/plural noun agreement after numbers and ordinals ("one day", "three days", "the third day").',
    ],
    introduction:
      'Numbers do two different jobs before nouns: cardinal numbers count quantity ("three tickets"), while ordinal numbers show rank or sequence ("the third ticket"). Knowing their exact order—like "the first two pages"—prevents a common word-order slip.',
    definition:
      'Cardinal numbers (one, two, three...) function as quantifying determiners stating exact count, while ordinal numbers (first, second, third...) indicate order or position in a sequence.',
    detailedEnglishExplanation:
      'Cardinal numbers match count directly: "one" + singular countable noun ("one minute"); "two" or higher + plural noun ("two minutes", "zero errors"). Note that large counting words stay singular when acting as exact determiners before nouns ("two hundred guests", NOT "two hundreds guests"). Ordinals almost always pair with "the" or a possessive determiner ("the first train", "her second marathon"). Crucially, when you combine an ordinal (or "next/last") with a cardinal number, ALWAYS put the ordinal BEFORE the cardinal: "the first three chapters", "the last two seats" (never "the three first chapters").',
    rulesAndStructures: [
      {
        ruleTitle: 'Ordinal + Cardinal Word Order',
        pattern: 'the / possessive + Ordinal (first, next, last) + Cardinal (two, three) + Plural Noun',
        explanation:
          'Ordinals and "last/next" sit ahead of exact counting numbers.',
        examples: [
          'Read the first two paragraphs carefully.',
          'We missed the last three stops.',
        ],
      },
      {
        ruleTitle: 'Exact Number Modifiers Stay Singular ("two hundred", "five-year")',
        pattern: 'Number + hundred/thousand/million + Plural Noun   |   Number-Singular-Noun (hyphenated adjective)',
        explanation:
          'Do not add "-s" to "hundred/thousand" after an exact number, and keep hyphenated compound modifiers singular ("a three-hour flight").',
        examples: [
          'Four thousand spectators filled the arena. (NOT: thousands)',
          'We stayed at a five-star hotel. (NOT: five-stars)',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Spelling ordinals (first, second, third, fifth, twelfth) and plural nouns after 2+.',
        explanation:
          'Watch irregular ordinal spellings: 1st = first, 2nd = second, 3rd = third, 5th = fifth (not fiveth), 9th = ninth (drops e), 12th = twelfth (ve -> f).',
        keyRules: [
          'Always put "the" or "my/his/her" before singular ordinals ("the second floor", "my first day").',
          'Keep "-s" off singular hyphenated durations: "a ten-minute break".',
        ],
        examples: [
          'Take the third exit on the left.',
          'Our class takes a fifteen-minute break at noon.',
        ],
      },
      Intermediate: {
        focus: '"The first two..." order, dates, floors, and "second/another" contrast.',
        explanation:
          'Notice how "a + ordinal" changes meaning: "the second chance" means item #2 in a sequence, whereas "a second chance" means "one more / another chance" ("Everyone deserves a second chance"). Also check British vs American date spoken order ("May the fourth" / "the fourth of May").',
        keyRules: [
          'Put "first/last/next" BEFORE numbers ("the next four days", not "the four next days").',
          'Use "a second / a third..." to mean "one additional".',
        ],
        examples: [
          'The next three weeks will be busy.',
          'Could you pour me a second cup of tea?',
        ],
      },
      Advanced: {
        focus: 'Ordinals without articles in post-position ("Chapter Three", "Gate 4") and fractions.',
        explanation:
          'When a cardinal number follows a noun as a label ("Room 204", "Platform 9", "Chapter Two", "Line 5"), drop "the" completely ("Go to Gate 12", never "the Gate 12"). With ordinal labels before the noun, keep "the" ("the second chapter"). Fractions combine cardinals + ordinals ("two-thirds of the budget").',
        keyRules: [
          'Drop "the" when cardinal numbers follow nouns as labels ("Page 14", "Track 3").',
          'Write out small numbers (one to nine or one to ten) in formal prose unless measuring data.',
        ],
        examples: [
          'Turn to Section Four, or read the fourth section on your handout.',
          'Nearly three-quarters of respondents favored evening hours.',
        ],
      },
    },
    examples: ['the first two pages', 'two hundred books', 'a ten-minute walk', 'Platform 4', 'a second try'],
    exampleSentences: [
      {
        english: 'The first three chapters introduce every character cleanly.',
        usageContext: 'Correct Ordinal + Cardinal order before a plural noun',
        highlightFocus: 'The first three chapters',
        whyCorrect: '"First" precedes "three" ahead of plural "chapters".',
      },
      {
        english: 'Our express train departs from Platform Seven after a five-minute stop.',
        usageContext: 'Zero-article post-noun label ("Platform Seven") + singular hyphenated modifier',
        highlightFocus: 'Platform Seven ... a five-minute stop',
        whyCorrect: 'Post-noun labels drop "the", and hyphenated compound numbers stay singular.',
      },
      {
        english: 'Over two thousand hikers visited the trail last weekend.',
        usageContext: 'Invariant "thousand" after exact number',
        highlightFocus: 'two thousand hikers',
        whyCorrect: 'No "-s" on "thousand" when preceded by an exact number.',
      },
      {
        english: 'Could we check the next two items on the agenda?',
        sentenceType: 'interrogative',
        usageContext: '"Next + cardinal" determiner sequence',
        highlightFocus: 'the next two items',
        whyCorrect: '"Next" stays before "two" ahead of plural "items".',
      },
    ],
    realLifeUsage: [
      'Giving clear directions ("Take the second left, walk past Platform 4").',
      'Writing accurate travel/work durations ("a two-week trip", "the last five minutes").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'The First Chapter vs Chapter One',
        differenceSummary:
          'Ordinals BEFORE a noun require "the" ("the first chapter"); cardinal labels AFTER a noun take ZERO article ("Chapter One").',
        contrastExampleA: 'Let us review the fifth lesson.',
        contrastExampleB: 'Let us review Lesson Five.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Review the two first pages before the quiz.',
        correct: 'Review the first two pages before the quiz.',
        why: 'Ordinals ("first", "last", "next") always come BEFORE cardinal numbers ("two", "three").',
      },
      {
        incorrect: 'We took a three-hours flight to Lisbon.',
        correct: 'We took a three-hour flight to Lisbon.',
        why: 'Hyphenated number modifiers before a noun stay singular ("three-hour").',
      },
    ],
    guidedPractice: [
      {
        id: 'm13_t10_gp1',
        instruction: 'Reorder these words into a natural determiner + noun phrase.',
        prompt: 'the / days / four / next',
        modelAnswer: 'the next four days',
      },
      {
        id: 'm13_t10_gp2',
        instruction: 'Choose "the Page 12" or "Page 12".',
        prompt: 'Please open your workbook to (the Page 12 / Page 12).',
        modelAnswer: 'Page 12 (zero article for cardinal number labels after nouns).',
      },
    ],
    interactiveExercises: [
      {
        id: 'm13_t10_ex1',
        type: 'multiple_choice',
        prompt: 'Choose the right determiner order: "We watched ___ episodes last night."',
        options: [
          'three first the',
          'the three first',
          'the first three',
          'first the three',
        ],
        correctAnswer: 'the first three',
        hint: 'Determiner -> Ordinal -> Cardinal.',
        explanation: '"The first three" follows standard English determiner sequence.',
      },
      {
        id: 'm13_t10_ex2',
        type: 'sentence_correction',
        prompt: 'Fix both number errors: "Three hundreds runners joined the ten-kilometers race."',
        correctAnswer: 'Three hundred runners joined the ten-kilometer race.',
        hint: 'Drop "-s" on "hundred" and on hyphenated "ten-kilometer".',
        explanation: 'Exact number multipliers and pre-noun hyphenated measurements stay singular.',
      },
      {
        id: 'm13_t10_ex3',
        type: 'fill_in_blank',
        prompt: 'Spell the ordinal for 12: "December is the ___ month of the year."',
        correctAnswer: 'twelfth',
        hint: 'Change "-ve" to "-f" before "-th".',
        explanation: 'Twelve -> twelfth.',
      },
    ],
    quiz: [
      {
        id: 'm13_t10_q1',
        question: 'Which sentence uses numbers and articles cleanly?',
        options: [
          'Board at the Gate 8 before noon.',
          'Read the two last sentences aloud.',
          'They moved into a four-bedroom house.',
          'Five thousands copies sold out.',
        ],
        correctIndex: 2,
        explanation: '"A four-bedroom house" keeps hyphenated "bedroom" singular cleanly.',
      },
      {
        id: 'm13_t10_q2',
        question: 'What does "She deserves a second chance" mean compared with "the second chance"?',
        options: [
          'Another / one more opportunity (not necessarily counting #1, #2)',
          'Zero opportunities',
          'Strictly the final item on a test',
          'Plural chances',
        ],
        correctIndex: 0,
        explanation: '"A second / a third" expresses "one more / an additional".',
      },
    ],
    summary:
      'Cardinals count exact quantities while ordinals show rank/order. Place ordinals before cardinals ("the first two"), keep exact multipliers/hyphenated units singular ("two hundred", "a five-minute walk"), and drop "the" in post-noun labels ("Room 5").',
  }),

  buildGrammarLesson({
    id: 'en_gram_m13_t11',
    title: 'Articles with Geographical Names and Institutions',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 15,
    learningObjectives: [
      'Apply "the" vs zero article accurately across countries, cities, continents, seas, rivers, mountain ranges vs single peaks, and island groups vs single islands.',
      'Use "the" vs zero article correctly with institutions (school, hospital, prison, church, university) based on primary purpose vs physical visit.',
      'Handle street names, parks, bridges, museums, and hotels confidently.',
    ],
    introduction:
      'Why do we visit "France" (no "the") yet visit "the United States", climb "Mount Fuji" (no "the") yet cross "the Alps", and say "in hospital" (as a patient) vs "at the hospital" (visiting)? Geographical names and institutions follow clear, learnable patterns.',
    definition:
      'Geographical and institutional article rules govern when proper place names and public institutions take the definite article ("the") versus zero article based on plurality, topography, political titles, and functional purpose.',
    detailedEnglishExplanation:
      'GEOGRAPHY RULES: Take ZERO ARTICLE for continents ("Asia"), most countries ("Brazil", "Japan"), cities ("Cairo"), single lakes ("Lake Victoria"), single mountains ("Mount Everest"), and single islands ("Bali", "Madagascar"). Take "THE" for plural countries/island chains/ranges ("the Netherlands", "the Philippines", "the Maldives", "the Himalayas"), countries containing political words like "Republic, Kingdom, States, Union, Emirates" ("the United Kingdom", "the UAE"), and bodies of flowing/connected water—oceans, seas, rivers, canals, deserts ("the Pacific", "the Nile", "the Sahara"). INSTITUTION RULE: Say "go to school / university / prison / hospital / church" (no "the") when using the institution for its PRIMARY purpose (student, patient, prisoner, worshiper), and use "the" when referring to the building or visiting someone ("I went to the school for a parent meeting").',
    rulesAndStructures: [
      {
        ruleTitle: 'Geography Quick Split ("Zero" vs "The")',
        pattern: 'Zero: Cities, Continents, Most Countries, Single Peaks/Islands/Lakes   |   The: Rivers, Seas, Oceans, Deserts, Plurals & Republic/Kingdom Names',
        explanation:
          'Check if the place name is plural, contains "of/Kingdom/States/Republic", or is a river/sea/ocean/desert.',
        examples: [
          'Zero: Japan, Europe, Lake Tahoe, Mount Rainier, Sicily',
          'The: the United States, the Czech Republic, the Amazon, the Alps, the Red Sea',
        ],
      },
      {
        ruleTitle: 'Institutional Purpose vs Physical Building',
        pattern: 'in/to + school / hospital / prison (core purpose)   vs   at/to + the + school / hospital (visiting the building)',
        explanation:
          'Note: American English normally keeps "the" in "in the hospital" even for patients, whereas British/international English uses "in hospital" for patients.',
        examples: [
          'Kids go to school at eight. (primary purpose: learning)',
          'Parents visited the school for the science fair. (visiting the building)',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Countries (the UK / the USA vs Canada / India), oceans, and rivers.',
        explanation:
          'Drop "the" before cities and ordinary countries ("in London", "from Mexico"), and keep "the" before "the UK, the USA", oceans, and rivers.',
        keyRules: [
          'Say "the Pacific Ocean" and "the Amazon River" (keep "the").',
          'Say "in Paris / in Thailand" (no "the").',
        ],
        examples: [
          'We flew from Spain to the United Kingdom.',
          'The Nile flows north through Egypt.',
        ],
      },
      Intermediate: {
        focus: 'Mountain ranges vs peaks, island groups vs single islands, and institution contrasts.',
        explanation:
          'One mountain or one island -> no "the" ("Mount Kilimanjaro", "Crete"); a plural group -> "the" ("the Andes", "the Canary Islands"). Also drop "the" for streets, parks, airports, and stations ("Oxford Street", "Central Park", "Heathrow Airport").',
        keyRules: [
          'Streets, squares, and stations usually drop "the" ("Baker Street", "Times Square").',
          'Hotels, theaters, museums, and newspapers usually keep "the" ("the Louvre", "the Ritz").',
        ],
        examples: [
          'They climbed Mount Fuji, then hiked in the Japanese Alps.',
          'We met outside the British Museum on Great Russell Street.',
        ],
      },
      Advanced: {
        focus: 'Names with "University of..." vs "[Name] University", compass regions, and exceptions ("the Hague", "the Gambia").',
        explanation:
          'Compare university patterns: when the name comes FIRST, omit "the" ("Oxford University", "Harvard University"); when "of" follows, add "the" ("the University of Oxford", "the University of Toronto"). Use "the" with compass regions ("the Middle East", "the north of France") but zero article with single country modifiers ("Northern Ireland", "South Korea").',
        keyRules: [
          '"[City/Person] University" -> zero article; "the University of [Place]" -> "the".',
          'Keep "the" before compass nouns ("in the west") and omit before "Northern/Southern + Country" ("Southern Spain").',
        ],
        examples: [
          'She transferred from McGill University to the University of Edinburgh.',
          'Flights over the Mediterranean slowed due to storms in southern Europe.',
        ],
      },
    },
    examples: ['the Netherlands', 'the Himalayas', 'Mount Everest', 'the Nile', 'go to school', 'the University of Oxford'],
    exampleSentences: [
      {
        english: 'The cruise sailed across the Atlantic Ocean toward the Bahamas.',
        usageContext: 'Ocean and plural island group both taking "the"',
        highlightFocus: 'the Atlantic Ocean ... the Bahamas',
        whyCorrect: 'Oceans and plural island chains require "the".',
      },
      {
        english: 'Unlike Mount Whitney, the Rocky Mountains stretch across several states.',
        usageContext: 'Contrast: zero article for single peak vs "the" for plural mountain range',
        highlightFocus: 'Mount Whitney ... the Rocky Mountains',
        whyCorrect: 'Single peaks omit "the"; mountain ranges keep "the".',
      },
      {
        english: 'Maya dropped her younger brother at the school, then walked to university.',
        usageContext: 'Visiting building ("the school") vs attending as a student ("university")',
        highlightFocus: 'at the school ... to university',
        whyCorrect: 'Contrasts building visit with primary academic attendance.',
      },
      {
        english: 'Does this bus stop near Central Park or the Metropolitan Museum?',
        sentenceType: 'interrogative',
        usageContext: 'Park (zero article) vs Museum (uses "the")',
        highlightFocus: 'Central Park ... the Metropolitan Museum',
        whyCorrect: 'Most parks/streets drop "the"; most museums/galleries take "the".',
      },
    ],
    realLifeUsage: [
      'Giving accurate travel stories and directions without adding "the" before every city or park.',
      'Writing academic bios cleanly ("graduated from the University of Tokyo / Stanford University").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Lake vs Sea / River',
        differenceSummary:
          'Single named lakes ("Lake Superior", "Lake Como") drop "the", whereas rivers, canals, seas, and oceans always take "the" ("the Thames", "the Black Sea").',
        contrastExampleA: 'We rented kayaks on Lake Geneva.',
        contrastExampleB: 'Boats cruised down the Seine and out toward the English Channel.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'My cousin lives in the Canada near the Lake Ontario.',
        correct: 'My cousin lives in Canada near Lake Ontario.',
        why: 'Singular country names and individual lakes take zero article.',
      },
      {
        incorrect: 'They spent last summer exploring Andes and Philippines.',
        correct: 'They spent last summer exploring the Andes and the Philippines.',
        why: 'Plural mountain ranges and plural island countries require "the".',
      },
    ],
    guidedPractice: [
      {
        id: 'm13_t11_gp1',
        instruction: 'Add "the" ONLY where required.',
        prompt: '___ Alps, ___ Mount Blanc, ___ Mediterranean Sea, ___ Italy, ___ Republic of Ireland',
        modelAnswer: 'the Alps, Mount Blanc, the Mediterranean Sea, Italy, the Republic of Ireland.',
      },
      {
        id: 'm13_t11_gp2',
        instruction: 'Choose "University of Toronto" or "Toronto University" with "the".',
        prompt: 'She teaches at ___ University of Toronto.',
        modelAnswer: 'She teaches at the University of Toronto.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm13_t11_ex1',
        type: 'multiple_choice',
        prompt: 'Which geographical phrase requires "THE"?',
        options: ['Lake Baikal', 'Mount Kilimanjaro', 'Netherlands', 'Madagascar'],
        correctAnswer: 'Netherlands',
        hint: 'Look for the plural-form country name.',
        explanation: 'Plural country names take "the" ("the Netherlands").',
      },
      {
        id: 'm13_t11_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the article errors: "We sailed down Nile after visiting the Cairo."',
        correctAnswer: 'We sailed down the Nile after visiting Cairo.',
        hint: 'Rivers take "the"; cities drop "the".',
        explanation: 'Add "the" before "Nile" and remove "the" before "Cairo".',
      },
      {
        id: 'm13_t11_ex3',
        type: 'multiple_choice',
        prompt: 'Choose the sentence where "the" is correctly OMITTED before the institution:',
        options: [
          'The plumber went to prison to fix a broken pipe.',
          'All students are still in classroom 4.',
          'Her daughter starts school in September.',
          'We met outside hospital to catch a cab.',
        ],
        correctAnswer: 'Her daughter starts school in September.',
        hint: 'Primary purpose attendance ("being a student") takes zero article.',
        explanation: '"Starts school" refers to attending education as a student.',
      },
    ],
    quiz: [
      {
        id: 'm13_t11_q1',
        question: 'Which pair follows English geographical article rules correctly?',
        options: [
          'the Mount Everest / the Asia',
          'the Pacific Ocean / the Philippines',
          'the Lake Michigan / the France',
          'United Kingdom / the London',
        ],
        correctIndex: 1,
        explanation: 'Oceans and plural island nations take "the".',
      },
      {
        id: 'm13_t11_q2',
        question: 'Why do we say "Yale University" (zero article) vs "the University of Cambridge" ("the")?',
        options: [
          'British universities never use "the".',
          'When "University of..." leads with an "of"-phrase specification, "the" is required.',
          '"Yale" is plural.',
          '"Cambridge" is a river.',
        ],
        correctIndex: 1,
        explanation: '"The [Noun] of [Place]" patterns use "the" because "of [Place]" specifies the institution.',
      },
    ],
    summary:
      'Drop "the" before cities, continents, most countries, single peaks/islands/lakes, streets, and institutions attended for their core purpose; keep "the" for rivers, seas, oceans, deserts, mountain ranges, plural/political countries, and "the University of...".',
  }),

  buildGrammarLesson({
    id: 'en_gram_m13_t12',
    title: 'Articles with Abstract and Uncountable Nouns',
    difficultyLevel: 'Advanced',
    cefrReference: 'C1-C2',
    estimatedStudyTimeMinutes: 15,
    learningObjectives: [
      'Maintain zero article when abstract and uncountable nouns express broad, universal concepts ("Knowledge empowers learners").',
      'Use "the" accurately when an abstract or uncountable noun is narrowed by an "of"-phrase, relative clause, or specific situation ("the knowledge we gained").',
      'Understand when certain abstract/uncountable nouns shift to accept "a/an" + adjective ("a deep understanding") or change meaning completely as countables ("experience" vs "an experience").',
    ],
    introduction:
      'Advanced academic and professional writing constantly revolves around abstract and uncountable nouns—research, evidence, patience, freedom, experience, progress. Knowing precisely when "freedom" becomes "the freedom to choose" or "a quiet freedom" marks true C1–C2 control.',
    definition:
      'Article rules for abstract and uncountable nouns govern the shift from zero article (universal concepts), to "the" (contextually defined instances), to "a/an" (distinct varieties, qualified states, or countable meaning shifts).',
    detailedEnglishExplanation:
      'Apply a three-layer rule: (1) GENERAL CONCEPT = ZERO ARTICLE: "Education builds confidence." "Information travels fast." Never write "the education" or "an information" when speaking generally. (2) SPECIFIED / NARROWED INSTANCE = "THE": As soon as an "of"-phrase, prepositional phrase, or relative clause pins it down, add "the" ("the education my parents provided", "the patience required for surgery"). (3) QUALIFIED OR COUNTIFIED SHIFT = "A/AN": Certain uncountable abstract nouns take "a/an" when an adjective describes a specific type or instance ("a deep knowledge of history", "a strange silence"), NEVER bare "a knowledge" or "an advice"! Also watch dual nouns whose meaning changes: "paper" (material) vs "a paper" (newspaper/essay); "experience" (accumulated skill) vs "an experience" (one memorable event).',
    rulesAndStructures: [
      {
        ruleTitle: 'Three-Way Shift: Zero vs "The" vs "A/An + Adjective"',
        pattern: 'Broad: Ø + Abstract   |   Defined: the + Abstract + of/that   |   Qualified Type: a/an + Adj + (selected Abstracts)',
        explanation:
          'WARNING: Nouns like advice, information, furniture, luggage, equipment, and progress NEVER take "a/an"—not even with an adjective ("useful advice", NOT "a useful advice")!',
        examples: [
          'Knowledge is power. (broad)',
          'The knowledge you shared helped everyone. (specified)',
          'She has a thorough knowledge of tax law. (qualified singular instance)',
        ],
      },
      {
        ruleTitle: 'Countable vs Uncountable Meaning Shifts',
        pattern: 'Uncountable = Substance / Quality / General   |   Countable ("a/an") = Unit / Event / Kind',
        explanation:
          'Recognize classic dual nouns: work / a work of art; time / a great time; glass / a glass; hair / a hair; light / a light.',
        examples: [
          'He has ten years of experience. (accumulated skill — uncountable)',
          'Hiking across Iceland was an unforgettable experience. (single event — countable)',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Keeping "advice, information, weather, music, water" free of "a/an" and "-s".',
        explanation:
          'Use "some" or "a piece of" instead of "a/an" before uncountable nouns like advice, news, and furniture.',
        keyRules: [
          'Never say "an advice", "a news", or "two luggages".',
          'Say "What lovely weather!" without "a".',
        ],
        examples: [
          'He offered me a helpful piece of advice.',
          'We heard good news this morning.',
        ],
      },
      Intermediate: {
        focus: 'General zero article vs "the + uncountable + of/that..." specification.',
        explanation:
          'Compare "Patience is vital" (broad truth) with "The patience of the nurses amazed us" (specific patience belonging to those nurses).',
        keyRules: [
          'Check whether a phrase after the noun specifies WHICH water, music, history, or freedom you mean.',
          'Use "a/an" with "glass, coffee, paper, experience" only when counting a unit or single event.',
        ],
        examples: [
          'History teaches valuable lessons, yet the history of this town remains little known.',
          'Would you like a glass of cold water?',
        ],
      },
      Advanced: {
        focus: 'C1–C2 qualified abstracts ("a growing awareness") vs strict non-count nouns ("research, evidence, feedback").',
        explanation:
          'Certain abstract nouns—such as "understanding, awareness, sense, fear, desire, silence, warmth"—frequently take "a/an" when modified by an evaluative adjective or complement ("a strong sense of duty", "a growing awareness that..."). By contrast, academic nouns like "research, evidence, feedback, guidance, training, unemployment" remain strictly uncountable even with adjectives ("extensive research", never "an extensive research"!).',
        keyRules: [
          'Never write "a research", "an evidence", "a feedback", or "a progress"—use "a study / a piece of evidence / helpful feedback".',
          'Permit "a/an + Adj" for experiential abstracts ("a quiet confidence", "a sudden realization").',
        ],
        examples: [
          'Extensive research confirmed the hypothesis. (NO "an")',
          'She spoke with a calm authority that reassured every listener.',
        ],
      },
    },
    examples: ['History vs the history of...', 'experience vs an experience', 'useful feedback (no "a")', 'a deep sense of'],
    exampleSentences: [
      {
        english: 'Clear feedback accelerates improvement much faster than vague praise.',
        usageContext: 'Broad abstract/uncountable nouns using zero article',
        highlightFocus: 'Clear feedback ... improvement ... vague praise',
        whyCorrect: 'None of these uncountable abstracts takes "a" or "the" when generalized.',
      },
      {
        english: 'The feedback that our mentor gave yesterday transformed the final chapter.',
        usageContext: 'Uncountable "feedback" taking "the" due to defining relative clause',
        highlightFocus: 'The feedback that our mentor gave',
        whyCorrect: '"That our mentor gave" specifies exact feedback, requiring "the".',
      },
      {
        english: 'She carries a deep understanding of renewable grids from twenty years of fieldwork.',
        usageContext: 'Qualified abstract noun taking "a + adj + understanding of"',
        highlightFocus: 'a deep understanding',
        whyCorrect: '"Understanding" accepts "a" when modified to mean a specific level/type of grasp.',
      },
      {
        english: 'Did the team gather enough evidence before publishing the report?',
        sentenceType: 'interrogative',
        usageContext: 'Strict uncountable academic noun with quantifier "enough"',
        highlightFocus: 'enough evidence',
        whyCorrect: '"Evidence" stays singular without "an" or "-s".',
      },
    ],
    realLifeUsage: [
      'Writing academic IELTS/TOEFL essays without "an important research" or "the pollution is bad".',
      'Choosing crisp unit expressions ("a piece of evidence", "a study") in professional reports.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Research / Evidence / Feedback vs Study / Fact / Comment',
        differenceSummary:
          '"Research", "evidence", and "feedback" remain strictly uncountable (never "a research"); swap to countable synonyms ("a study", "a piece of evidence", "a comment") when you need "a/an" or plural "-s".',
        contrastExampleA: 'The lab conducted groundbreaking research / three studies.',
        contrastExampleB: 'They cited strong evidence / two pieces of evidence.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'The university funded an important research on clean water.',
        correct: 'The university funded important research on clean water. (or: an important study...)',
        why: '"Research" is uncountable in English and cannot take "an".',
      },
      {
        incorrect: 'The courage is admired in every culture.',
        correct: 'Courage is admired in every culture.',
        why: 'General abstract qualities take zero article.',
      },
    ],
    guidedPractice: [
      {
        id: 'm13_t12_gp1',
        instruction: 'Decide: zero article, "a", or "the".',
        prompt: '1) ( ) Freedom matters to all citizens.  2) ( ) Freedom to travel safely is prized here.',
        modelAnswer: '1) Freedom (broad zero article).  2) The freedom to travel safely (specified by "to travel safely").',
      },
      {
        id: 'm13_t12_gp2',
        instruction: 'Fix the uncountable noun error.',
        prompt: 'Could you give me a quick feedback on my slides?',
        modelAnswer: 'Could you give me quick feedback on my slides? (or: a piece of quick feedback)',
      },
    ],
    interactiveExercises: [
      {
        id: 'm13_t12_ex1',
        type: 'multiple_choice',
        prompt: 'Which sentence is 100% grammatical in formal academic English?',
        options: [
          'Recent researches prove that sleep helps memory.',
          'The team presented a compelling evidence at the hearing.',
          'The evidence presented by the team convinced the panel.',
          'He offered me a very practical advice.',
        ],
        correctAnswer: 'The evidence presented by the team convinced the panel.',
        hint: 'Check uncountable nouns ("research", "evidence", "advice") and defining modifiers ("presented by...").',
        explanation: 'Specified uncountable "The evidence presented by..." accurately takes "The" and singular form.',
      },
      {
        id: 'm13_t12_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the article error: "Climbing Mount Rainier was unforgettable experience for everyone."',
        correctAnswer: 'Climbing Mount Rainier was an unforgettable experience for everyone.',
        hint: 'Here "experience" refers to ONE single memorable event.',
        explanation: 'In the sense of an individual event, "experience" is countable and needs "an".',
      },
      {
        id: 'm13_t12_ex3',
        type: 'multiple_choice',
        prompt: 'In which sentence does "paper" take "a" because it means an academic article or newspaper?',
        options: [
          'We need more paper for the printer.',
          'Origami uses folded paper.',
          'Dr. Patel published a paper on urban cooling.',
          'Write your answers on clean paper.',
        ],
        correctAnswer: 'Dr. Patel published a paper on urban cooling.',
        hint: 'Distinguish material (uncountable) from an individual written document (countable).',
        explanation: '"A paper" refers to a single academic article.',
      },
    ],
    quiz: [
      {
        id: 'm13_t12_q1',
        question: 'Which noun CANNOT take "a/an" even when preceded by a descriptive adjective?',
        options: ['experience (meaning an event)', 'understanding', 'information', 'silence'],
        correctIndex: 2,
        explanation: '"Information" (along with advice, research, equipment, feedback) stays strictly uncountable.',
      },
      {
        id: 'm13_t12_q2',
        question: 'Why does "The music of Mozart still delights listeners" take "The", while "Music delights listeners" does not?',
        options: [
          '"Mozart" makes "music" plural.',
          '"Of Mozart" narrows music to one specific composer’s music.',
          'Present simple requires "the".',
          'You only drop "the" at the end of a sentence.',
        ],
        correctIndex: 1,
        explanation: 'Post-modification ("of Mozart") specifies the uncountable noun, triggering "the".',
      },
    ],
    summary:
      'Keep broad abstract and uncountable nouns article-free, add "the" when specified by a defining phrase/clause, never attach "a/an" to strict uncountables (research, advice, feedback, evidence), and spot countable shifts ("an experience", "a paper").',
  }),

  buildGrammarLesson({
    id: 'en_gram_m13_t13',
    title: 'Common Mistakes with Articles and Determiners',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Spot and fix the most frequent article/determiner mistakes: missing "a/an" before singular countable nouns, unnecessary "the" before general abstracts, and stacked determiners ("the my").',
      'Correct classic quantifier/distributive traps ("every students", "much peoples", "a few water", "another books").',
      'Apply a fast 4-step noun check when proofreading any paragraph.',
    ],
    introduction:
      'Articles and determiners are tiny words, yet they cause more persistent mistakes than almost any other part of English grammar—especially when transferring rules from languages with no articles or different "the" rules.',
    definition:
      'Common article and determiner mistakes include omitting required singular countable determiners, overusing "the" on generalizations, stacking incompatible central determiners, and mismatching countability or number.',
    detailedEnglishExplanation:
      'Use this fast 4-step proofread whenever editing a noun phrase: (1) Singular Countable Check: can you count it, and is there just ONE? Then it CANNOT stand naked ("I bought car" -> "a car"; "She is doctor" -> "a doctor"). (2) General vs Specific Check: if talking about all life/society/music/dogs in general, drop "the". (3) No Stacking Check: never put two central determiners together ("the my phone", "a this book", "some the students" -> "some of the students"). (4) Countability & Number Check: verify "another + singular" vs "other + plural/uncountable", "every/each + singular", "much/little + uncountable", and "many/few + plural".',
    rulesAndStructures: [
      {
        ruleTitle: 'No Naked Singular Countable Nouns',
        pattern: 'Determiner (a/an/the/my/this/one) + Singular Countable Noun',
        explanation:
          'A singular countable noun almost never stands completely bare in a normal sentence (unless in fixed idioms like "at school / by bus").',
        examples: [
          'Wrong: He sent email yesterday. -> Right: He sent an email yesterday.',
        ],
      },
      {
        ruleTitle: 'Another vs Other',
        pattern: 'another + Singular Countable Noun   |   other + Plural / Uncountable Noun   |   the other + Singular/Plural',
        explanation:
          'Think of "another" as "an + other" (so it inherently means ONE more singular item!).',
        examples: [
          'Let us pick another date. (singular)',
          'Do you have other questions? (plural)',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Fixing naked singular nouns, "a/an" with plurals/uncountables, and "every + singular".',
        explanation:
          'Never leave one countable object ("book", "apple", "idea", "problem") without a/an/the/my/this in front of it, and remember "another" = one more.',
        keyRules: [
          'Say "another day" (singular), never "another days".',
          'Put "a/an" before singular jobs ("He is a nurse").',
        ],
        examples: [
          'We need another chair for the guest.',
          'Every child received a certificate.',
        ],
      },
      Intermediate: {
        focus: 'Fixing "most of the" vs "most", stacked determiners, and "the + general noun".',
        explanation:
          'Watch "most of + plural" (requires a determiner after "of": "most of the students", NOT "most of students"; or drop "of": "most students"). Likewise say "some of my friends", never "some my friends".',
        keyRules: [
          'Say "Most people" OR "Most of the people in this room"—never "Most of people".',
          'Never combine "the" + possessive ("the her coat" -> "her coat").',
        ],
        examples: [
          'Most employees appreciate clear deadlines.',
          'Some of the volunteers arrived early.',
        ],
      },
      Advanced: {
        focus: 'Fixing subtle "a/an" vs "the" discourse tracking, "number of", and idiomatic determiner errors.',
        explanation:
          'At C1–C2 level, ensure articles track whether the reader has ALREADY seen the referent ("We analyzed a survey; the survey revealed..."), avoid "the both" ("both the plans" or "both plans", never "the both plans"), and remember "hundreds of" (approximate plural, no exact number) vs "two hundred" (exact singular multiplier).',
        keyRules: [
          'Say "both (of) the plans" — NEVER "the both plans".',
          'Contrast "most of the" (specific set) against "most" (general majority).',
        ],
        examples: [
          'Both the proposals require modest revisions before Friday.',
          'Most of the essays submitted today showed strong cohesion.',
        ],
      },
    },
    examples: ['sent an email (not "sent email")', 'another day vs other days', 'most people vs most of the people', 'both the plans'],
    exampleSentences: [
      {
        english: 'She had a busy morning, so she forgot to send the report.',
        usageContext: 'Both singular countable nouns carry required determiners',
        highlightFocus: 'a busy morning ... the report',
        whyCorrect: 'Neither "morning" nor "report" is left naked.',
      },
      {
        english: 'Most students enjoy interactive lessons, and most of the students in Group B finished early.',
        usageContext: 'Contrasting "most + noun" vs "most of the + noun"',
        highlightFocus: 'Most students ... most of the students',
        whyCorrect: 'Omits "of" when generalizing; includes "of the" when specifying Group B.',
      },
      {
        english: 'Could we try another café tomorrow or visit other neighborhoods nearby?',
        sentenceType: 'interrogative',
        usageContext: '"Another + singular" vs "other + plural"',
        highlightFocus: 'another café ... other neighborhoods',
        whyCorrect: '"Another" pairs with singular "café"; "other" pairs with plural "neighborhoods".',
      },
      {
        english: 'Both of the new laptops arrived in sealed boxes.',
        usageContext: 'Correct "both of the" instead of "the both"',
        highlightFocus: 'Both of the new laptops',
        whyCorrect: '"Both" sits ahead of "the", never after it.',
      },
    ],
    realLifeUsage: [
      'Running a quick final proofread on cover letters, academic essays, and client messages.',
      'Fixing "Most of people..." and "another things..." in natural speech.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Most + Noun vs Most Of The + Noun',
        differenceSummary:
          'Without "of", "most" refers generally; with "of", you MUST insert "the / these / my" before the noun.',
        contrastExampleA: 'Most rivers flow toward the sea. (general)',
        contrastExampleB: 'Most of the rivers in this region freeze in winter. (specific set)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Most of people enjoy listening to the music.',
        correct: 'Most people enjoy listening to music.',
        why: 'Drop "of" before a general plural noun, and drop "the" before general "music".',
      },
      {
        incorrect: 'Let us discuss this at another times with the both teams.',
        correct: 'Let us discuss this another time with both teams.',
        why: '"Another" takes singular "time", and "both" never follows "the".',
      },
    ],
    guidedPractice: [
      {
        id: 'm13_t13_gp1',
        instruction: 'Correct the errors in this short sentence.',
        prompt: 'He is good engineer and always gives useful advices.',
        modelAnswer: 'He is a good engineer and always gives useful advice.',
      },
      {
        id: 'm13_t13_gp2',
        instruction: 'Fix "most of" and "another".',
        prompt: 'Most of tourists visit the museum, then buy another souvenirs.',
        modelAnswer: 'Most tourists visit the museum, then buy other souvenirs.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm13_t13_ex1',
        type: 'sentence_correction',
        prompt: 'Fix the two determiner mistakes: "Most of learners ask for an extra time on exams."',
        correctAnswer: 'Most learners ask for extra time on exams.',
        hint: 'Check "Most of + bare noun" and "an" before uncountable "time".',
        explanation: 'Use "Most learners" (drop "of") and drop "an" before uncountable "time".',
      },
      {
        id: 'm13_t13_ex2',
        type: 'multiple_choice',
        prompt: 'Which sentence is 100% grammatical?',
        options: [
          'The both brothers work at the same bank.',
          'Please hand me another envelopes from that drawer.',
          'She bought an useful jacket yesterday.',
          'Some of the applicants already submitted their portfolios.',
        ],
        correctAnswer: 'Some of the applicants already submitted their portfolios.',
        hint: 'Reject "the both", "another + plural", and "an + /j/".',
        explanation: '"Some of the + plural noun" with matching "their" is completely accurate.',
      },
      {
        id: 'm13_t13_ex3',
        type: 'fill_in_blank',
        prompt: 'Choose "another" or "other": "Do you have any ___ suggestions for Friday?"',
        correctAnswer: 'other',
        hint: '"Suggestions" is plural.',
        explanation: 'Plural nouns take "other", never "another".',
      },
    ],
    quiz: [
      {
        id: 'm13_t13_q1',
        question: 'Which sentence leaves a singular countable noun improperly naked?',
        options: [
          'Water is essential for crops.',
          'She adopted puppy from the local shelter.',
          'They travel to London by train.',
          'We had dinner at eight.',
        ],
        correctIndex: 1,
        explanation: '"Puppy" is a singular countable noun and requires "a puppy".',
      },
      {
        id: 'm13_t13_q2',
        question: 'Why is "the my notebook" ungrammatical in English?',
        options: [
          '"Notebook" is uncountable.',
          'Articles ("the") and possessive determiners ("my") are both central determiners and cannot be stacked together.',
          '"My" can only modify plural nouns.',
          'Possessives always go after the noun.',
        ],
        correctIndex: 1,
        explanation: 'English allows only one central determiner (article, demonstrative, or possessive) per noun phrase.',
      },
    ],
    summary:
      'Always protect singular countable nouns with a determiner, omit "the" on broad generalizations, never stack central determiners ("the my", "the both"), match "another" to singular and "other" to plural, and drop "of" in "Most + general noun".',
  }),
];
