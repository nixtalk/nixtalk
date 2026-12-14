import { AcademyLessonContentSchema } from '../../types/englishAcademy';
import { buildGrammarLesson } from './lessonBuilder';

export const MODULE_07_LESSONS: AcademyLessonContentSchema[] = [
  // 1. Adverbs of Manner
  buildGrammarLesson({
    id: 'en_gram_m07_t01',
    title: 'Adverbs of Manner',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 12,
    learningObjectives: [
      'Form adverbs of manner cleanly from adjectives (-ly, -ily, -ly spelling rules, plus irregulars like "well", "fast", "hard").',
      'Place manner adverbs naturally after the main verb or object—never between a verb and its direct object.',
      'See how changing a manner adverb transforms the tone and meaning of an action.',
    ],
    introduction:
      'Saying "She answered the question" tells us what happened, while adding an adverb of manner—"politely", "nervously", or "confidently"—shows HOW it happened and transforms the whole scene.',
    definition:
      'An adverb of manner describes the way, style, or method in which an action is performed, usually answering the question "How?".',
    detailedEnglishExplanation:
      'Most adverbs of manner are formed by adding -ly to an adjective (clear -> clearly, patient -> patiently, easy -> easily). Irregular manner adverbs do not take -ly: "good -> well", and "fast, hard, straight" stay unchanged. Place manner adverbs AFTER the verb ("He spoke softly") or AFTER the direct object ("He answered the customer politely"—never "He answered politely the customer"). Moving a manner adverb before the verb ("She quietly closed the door") adds literary focus.',
    rulesAndStructures: [
      {
        ruleTitle: 'Standard Spelling & Irregular Forms',
        pattern: 'adj + -ly (careful -> carefully) | consonant + y -> -ily (happy -> happily) | -le -> -ly (simple -> simply) | good -> well',
        explanation:
          'Watch out for "-ic" adjectives, which usually add "-ally" (basic -> basically, dramatic -> dramatically; exception: public -> publicly).',
        examples: ['polite -> politely', 'angry -> angrily', 'gentle -> gently', 'good -> well'],
      },
      {
        ruleTitle: 'Never Split Verb + Direct Object',
        pattern: 'Subject + Verb + Object + Adverb of Manner (NOT Verb + Adverb + Short Object)',
        explanation:
          'Keep the verb and its object together, placing the manner adverb after the object (or before the verb for emphasis).',
        examples: ['She speaks English fluently. (NOT speaks fluently English)'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Everyday -ly adverbs plus "well", "fast", and "hard" in end position.',
        explanation:
          'Practice describing daily actions cleanly: "walk slowly", "speak clearly", "write neatly", "drive carefully", and "work hard".',
        keyRules: [
          'Use "well" for actions ("She sings well"), NOT "good".',
          'Put the manner adverb after the object ("Read the notes carefully").',
        ],
        examples: ['Please speak slowly on the phone.', 'He folded the letter neatly.'],
      },
      Intermediate: {
        focus: 'Spelling shifts (-ily, -ally), passive-voice mid-position, and meaning shifts.',
        explanation:
          'Compare "She replied calmly" vs "She replied angrily"—one adverb completely shifts the emotional meaning. In passive sentences, manner adverbs often sit neatly before the past participle ("The package was carefully wrapped").',
        keyRules: [
          'Place manner adverbs before the past participle in passive clauses ("The rules were clearly explained").',
          'Avoid placing manner adverbs between a verb and its direct object.',
        ],
        examples: [
          'The report was thoroughly checked before submission.',
          'Changing "carelessly" to "carefully" reverses the sentence’s meaning.',
        ],
      },
      Advanced: {
        focus: 'Adverbial scope: manner adverb vs sentence/attitude adverb.',
        explanation:
          'Watch how position changes meaning! Compare "He answered honestly" (manner: in an honest way) with "Honestly, he didn’t know" (sentence adverb: to be frank with you). Similarly, "She smiled happily" describes manner, while "Happily, she arrived safely" evaluates the whole event as fortunate.',
        keyRules: [
          'Front-positioned adverbs with a comma evaluate the speaker’s attitude toward the entire clause.',
          'For adjectives already ending in -ly ("friendly", "lively"), use a phrase like "in a friendly way".',
        ],
        examples: [
          'Clearly, the team needs more time. (obvious) vs She spoke clearly. (easy to hear)',
          'The receptionist greeted everyone in a warm, friendly manner.',
        ],
      },
    },
    examples: ['carefully', 'fluently', 'well', 'fast', 'happily', 'in a friendly way'],
    exampleSentences: [
      {
        english: 'She explained the safety rules clearly so new staff understood immediately.',
        sentenceType: 'affirmative',
        usageContext: 'Manner adverb placed cleanly after direct object',
        highlightFocus: 'clearly',
        whyCorrect: '"Clearly" follows the object "the safety rules" rather than splitting verb and object.',
      },
      {
        english: 'He did not drive fast because the mountain road was icy.',
        sentenceType: 'negative',
        usageContext: 'Irregular manner adverb in negative past sentence',
        highlightFocus: 'fast',
        whyCorrect: '"Fast" functions directly as an adverb without -ly.',
      },
      {
        english: 'Did they solve the billing issue politely and efficiently?',
        sentenceType: 'interrogative',
        usageContext: 'Paired manner adverbs in question',
        highlightFocus: 'politely and efficiently',
        whyCorrect: 'Shows how the action was handled after the object.',
      },
    ],
    realLifeUsage: [
      'Giving clear instructions ("Press the button gently", "Stir slowly").',
      'Describing communication and work style in interviews ("collaborate effectively").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'How Position Changes Meaning (Manner vs Sentence Adverb)',
        differenceSummary:
          'After a verb, an adverb tells HOW the action happened; at the front of a sentence with a comma, it expresses the speaker’s comment on the whole idea.',
        contrastExampleA: 'Manner: "He spoke naturally during the interview." (relaxed way of speaking)',
        contrastExampleB: 'Sentence comment: "Naturally, he felt proud of the award." (of course / as expected)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'She speaks fluently three languages.',
        correct: 'She speaks three languages fluently.',
        why: 'Do not place a manner adverb between a transitive verb and its direct object.',
      },
      {
        incorrect: 'Our neighbor welcomed us friendly.',
        correct: 'Our neighbor welcomed us in a friendly way.',
        why: '"Friendly" is an adjective, not an adverb; use a prepositional phrase like "in a friendly way".',
      },
    ],
    guidedPractice: [
      {
        id: 'm07_t01_gp1',
        instruction: 'Fix the word order and adverb form.',
        prompt: 'He checked quick his emails and answered good.',
        modelAnswer: 'He checked his emails quickly and answered well.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm07_t01_ex1',
        type: 'sentence_correction',
        prompt: 'Fix the word order: "She plays beautifully the violin."',
        correctAnswer: 'She plays the violin beautifully.',
        acceptableAnswers: ['She plays the violin beautifully'],
        hint: 'Move the manner adverb after the direct object "the violin".',
        explanation: 'Keep verb + object together ("plays the violin") before the manner adverb.',
      },
      {
        id: 'm07_t01_ex2',
        type: 'fill_in_blank',
        prompt: 'Form the adverb from "easy": "With regular practice, you can solve these puzzles ___."',
        correctAnswer: 'easily',
        hint: 'Drop -y and add -ily.',
        explanation: 'Adjectives ending in consonant + y change -y to -ily ("easily").',
      },
      {
        id: 'm07_t01_ex3',
        type: 'multiple_choice',
        prompt: 'In which sentence does "clearly" describe the MANNER of speaking rather than the speaker’s opinion?',
        options: [
          'Clearly, we need to reschedule tomorrow’s call.',
          'Clearly, the instructions were not updated.',
          'The announcer pronounced every station name clearly.',
          'Clearly, nobody expected the rain.',
        ],
        correctAnswer: 'The announcer pronounced every station name clearly.',
        hint: 'Look for "clearly" modifying how an action verb was performed.',
        explanation: 'After "pronounced every station name", "clearly" tells HOW the announcer spoke.',
      },
    ],
    quiz: [
      {
        id: 'm07_t01_q1',
        question: 'Choose the sentence with accurate manner adverb spelling and placement:',
        options: [
          'Basicly, we finished the report quick.',
          'The mechanic repaired carefully the engine.',
          'All passengers exited the bus calmly.',
          'She smiled happyly at her team.',
        ],
        correctIndex: 2,
        explanation: '"Exited the bus calmly" keeps verb + object together and spells "calmly" accurately.',
      },
      {
        id: 'm07_t01_q2',
        question: 'Which sentence correctly expresses manner for an -ly adjective ("lively")?',
        options: [
          'The presenter spoke livelily.',
          'The presenter spoke in a lively manner.',
          'The presenter spoke lively.',
          'The presenter livelyly spoke.',
        ],
        correctIndex: 1,
        explanation: 'Since "lively" is an adjective ending in -ly, express manner with "in a lively manner/way".',
      },
    ],
    summary:
      'Adverbs of manner explain how actions happen, sit after the verb or object (never splitting verb + object), and use irregular forms like "well" and "fast".',
  }),

  // 2. Adverbs of Time
  buildGrammarLesson({
    id: 'en_gram_m07_t02',
    title: 'Adverbs of Time',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 12,
    learningObjectives: [
      'Specify when, for how long, or in what sequence actions happen (now, yesterday, soon, recently, already, yet, still).',
      'Place definite time adverbs cleanly at the end or start of a clause, and mid-position time adverbs like "already" and "still" before main verbs.',
      'Use "still", "yet", and "already" accurately across affirmative, negative, and question forms.',
    ],
    introduction:
      'Time adverbs anchor every conversation—telling your listener whether a task happened "yesterday", is happening "still", or hasn’t finished "yet".',
    definition:
      'An adverb of time tells us WHEN an action happens, HOW LONG it lasts, or its relation to the present moment.',
    detailedEnglishExplanation:
      'Definite time adverbs ("today", "yesterday", "tomorrow", "last week", "at noon") normally sit at the END of a sentence ("We met yesterday") or at the BEGINNING for scene-setting ("Yesterday, we met the client")—almost NEVER between subject and verb ("We yesterday met" is unnatural). Meanwhile, relative time adverbs ("already", "just", "still", "yet") have specific positions: "already" and "just" sit in mid-position; "still" precedes main verbs ("He still works here") and precedes negative auxiliaries ("He still hasn’t replied"); "yet" goes at the END of negatives and questions ("Has she arrived yet?").',
    rulesAndStructures: [
      {
        ruleTitle: 'Definite Time Placement',
        pattern: 'Subject + Verb (+ Object) + Time Adverb | OR | Time Adverb, Subject + Verb',
        explanation:
          'Keep definite time words ("yesterday, soon, later, tonight") out of the middle between subject and verb.',
        examples: ['I will email the slides tomorrow.', 'Tomorrow, I will email the slides.'],
      },
      {
        ruleTitle: 'Still vs Yet vs Already',
        pattern: 'already / just (mid-position, affirmative/question) | still (ongoing, before main verb or before hasn’t/isn’t) | yet (end of negative/question)',
        explanation:
          'Remember: "still" shows continuation; "yet" asks/negates expected completion; "already" shows earlier-than-expected completion.',
        examples: ['She has already left.', 'Is the café still open?', 'They haven’t replied yet.'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Core past/present/future time markers: now, today, yesterday, tomorrow, soon, later.',
        explanation:
          'Put time words at the end of simple sentences first ("I called my sister yesterday") and check that the verb tense matches the time word.',
        keyRules: [
          'Match past time ("yesterday, ago") with past verbs, not present verbs.',
          'Place "yesterday / today / tomorrow" at the end or start, not between subject and verb.',
        ],
        examples: ['We watched a great documentary last night.', 'Our class starts soon.'],
      },
      Intermediate: {
        focus: 'Precision with "still, yet, already, just, recently, lately" and "ago" vs "for/since".',
        explanation:
          'Notice how "still" goes BEFORE negative verbs ("They still don’t know") while "already" usually avoids negatives unless expressing surprise, replaced by "yet" at the end ("They don’t know yet").',
        keyRules: [
          'Use "still" before negative auxiliaries: "She still hasn’t called" (NOT "hasn’t still called").',
          'Place "yet" at the end of negatives and neutral questions ("Have you eaten yet?").',
        ],
        examples: [
          'Have you submitted your application yet?',
          'He still lives near the university, though he recently changed jobs.',
        ],
      },
      Advanced: {
        focus: 'Multiple time expressions (specific -> general) and formal sequence adverbs (subsequently, hitherto, meanwhile).',
        explanation:
          'When stacking two time markers at the end, put the MORE SPECIFIC unit before the larger unit ("at 9:00 AM on Monday last week"). Formal writing uses concise connectors like "subsequently" (afterward) and "meanwhile" (at the same time).',
        keyRules: [
          'Order multiple time units from smallest to largest ("at 3 PM on Tuesday in May").',
          'Use "anymore / any longer" at the end of negatives to show a past habit has ended ("I don’t commute by bus anymore").',
        ],
        examples: [
          'The ceremony begins at 10:30 AM on Friday, June 12.',
          'We revised the schedule; subsequently, attendance improved significantly.',
        ],
      },
    },
    examples: ['yesterday', 'soon', 'already', 'yet', 'still', 'recently'],
    exampleSentences: [
      {
        english: 'Our team has already reviewed the updated guidelines.',
        sentenceType: 'affirmative',
        usageContext: 'Mid-position time adverb after auxiliary "has"',
        highlightFocus: 'already',
        whyCorrect: '"Already" sits cleanly between auxiliary "has" and main verb "reviewed".',
      },
      {
        english: 'The package still has not arrived, and the courier has not called yet.',
        sentenceType: 'negative',
        usageContext: '"Still" before negative auxiliary + "yet" at clause end',
        highlightFocus: 'still ... yet',
        whyCorrect: 'Demonstrates exact standard placement for both negative time adverbs.',
      },
      {
        english: 'Did you speak with the advisor earlier today?',
        sentenceType: 'interrogative',
        usageContext: 'End-position definite time phrase in question',
        highlightFocus: 'earlier today',
        whyCorrect: 'Time phrase goes naturally at the end of the question.',
      },
    ],
    comparisonTable: {
      columns: ['Time Adverb', 'Core Meaning', 'Standard Position & Sentence Type'],
      rows: [
        ['already', 'Sooner than expected', 'Mid-position (affirmative / surprised questions)'],
        ['still', 'Continuing up to now', 'Before main verb / after "be" / before negative auxiliary'],
        ['yet', 'Up until now (expected)', 'End of negative statements and questions'],
      ],
    },
    realLifeUsage: [
      'Confirming deadlines, deliveries, and meeting updates ("Has the report been sent yet?").',
      'Explaining schedules clearly with specific-to-general time order.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Adverbs of Time ("yet/already") vs Prepositions of Time ("since/for/by")',
        differenceSummary:
          'Time adverbs stand alone without a noun object ("arrived yesterday", "not finished yet"); time prepositions must take a noun/time object ("since 2022", "for three hours").',
        contrastExampleA: 'Adverb: "I met him three years ago." ("ago" follows time phrase)',
        contrastExampleB: 'Preposition: "I have lived here for three years." ("for" precedes time phrase)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'I yesterday finished all my reading.',
        correct: 'I finished all my reading yesterday.',
        why: 'Definite time adverbs go at the end (or front with a comma), not between subject and verb.',
      },
      {
        incorrect: 'He hasn’t still answered my email.',
        correct: 'He still hasn’t answered my email.',
        why: 'In negative sentences, "still" comes BEFORE the negative auxiliary ("still hasn’t").',
      },
    ],
    guidedPractice: [
      {
        id: 'm07_t02_gp1',
        instruction: 'Choose "still", "yet", or "already" and check position.',
        prompt: '1) Wait—is the library ___ open?  2) No, I haven’t packed my bag ___.',
        modelAnswer: '1) Wait—is the library still open?  2) No, I haven’t packed my bag yet.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm07_t02_ex1',
        type: 'fill_in_blank',
        prompt: 'Complete with "still", "yet", or "already": "Have you finished dinner ___?"',
        correctAnswer: 'yet',
        acceptableAnswers: ['already'],
        hint: 'For a neutral end-of-question check, use "yet".',
        explanation: '"Yet" goes at the end of neutral questions asking if an expected action has happened.',
      },
      {
        id: 'm07_t02_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the placement error: "We tomorrow will visit the science museum."',
        correctAnswer: 'We will visit the science museum tomorrow.',
        acceptableAnswers: ['Tomorrow, we will visit the science museum.', 'We will visit the science museum tomorrow'],
        hint: 'Move "tomorrow" to the end or the very front.',
        explanation: 'Definite time adverbs do not sit between the subject and auxiliary verb.',
      },
      {
        id: 'm07_t02_ex3',
        type: 'multiple_choice',
        prompt: 'Which negative sentence uses "still" in the natural English position?',
        options: [
          'They don’t still understand the rule.',
          'They still don’t understand the rule.',
          'Still they don’t understand not the rule.',
          'They don’t understand still the rule.',
        ],
        correctAnswer: 'They still don’t understand the rule.',
        hint: 'Put "still" right before "don’t".',
        explanation: '"Still" precedes negative auxiliaries ("still don’t", "still hasn’t").',
      },
    ],
    quiz: [
      {
        id: 'm07_t02_q1',
        question: 'Which ordering of multiple time expressions is most natural?',
        options: [
          'We will meet last week on Tuesday at 3 PM.',
          'We met at 3 PM on Tuesday last week.',
          'We met on Tuesday at 3 PM yesterday.',
          'We met last week at 3 PM on Tuesday.',
        ],
        correctIndex: 1,
        explanation: 'Order time expressions from smallest/most specific to largest: clock time -> day -> week.',
      },
      {
        id: 'm07_t02_q2',
        question: 'Select the correct completion: "She ___ doesn’t have a driving license, so she takes the train."',
        options: ['yet', 'already', 'still', 'ago'],
        correctIndex: 2,
        explanation: '"Still" before negative "doesn’t" expresses an ongoing unchanged situation.',
      },
    ],
    summary:
      'Adverbs of time place definite markers ("yesterday, tomorrow") at the end or start, while "still", "already", and "yet" follow strict polarity and position rules.',
  }),

  // 3. Adverbs of Place
  buildGrammarLesson({
    id: 'en_gram_m07_t03',
    title: 'Adverbs of Place',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 11,
    learningObjectives: [
      'Indicate location and direction clearly with adverbs of place (here, there, upstairs, outside, nearby, everywhere, abroad).',
      'Distinguish place adverbs (no object needed) from prepositions (followed by a noun object).',
      'Avoid common redundant prepositions like "go to home", "go to abroad", or "come to here".',
    ],
    introduction:
      'Words like "outside", "upstairs", "nearby", and "home" tell listeners where someone is or where they are heading—without needing "to" or "in" before them.',
    definition:
      'An adverb of place indicates location, distance, or direction of an action, answering the question "Where?".',
    detailedEnglishExplanation:
      'Place adverbs usually sit after the main verb ("Come here", "They waited outside") or after the direct object ("Leave the shoes downstairs"). Notice that words like "here", "there", "home", "abroad", "upstairs", and "downtown" already include direction/location when used as adverbs—so do NOT add "to" before them ("go home", NOT "go to home"; "study abroad", NOT "study in abroad"). Also note how words like "inside", "outside", "around", and "near" act as adverbs when alone ("Wait inside") and prepositions when followed by a noun ("Wait inside the lobby").',
    rulesAndStructures: [
      {
        ruleTitle: 'Standard End Position',
        pattern: 'Subject + Verb (+ Object) + Adverb of Place',
        explanation:
          'Place adverbs generally go after the verb or object (and BEFORE time adverbs: "Look here now").',
        examples: ['Please step outside.', 'Put the groceries there.'],
      },
      {
        ruleTitle: 'Zero "to/in" Before Direction Adverbs',
        pattern: 'go / come / travel + [home / abroad / upstairs / downtown / here / there] (NO "to")',
        explanation:
          'These words already function as directional place adverbs—adding "to" creates a grammar error.',
        examples: ['Let’s go home. (NOT go to home)', 'She moved abroad last year. (NOT to abroad)'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Everyday words: here, there, inside, outside, upstairs, downstairs, home, away.',
        explanation:
          'Drop "to" before "home", "here", and "there" after verbs of movement ("Come here", "Walk home", "Go upstairs").',
        keyRules: [
          'Say "I am going home" (NOT "going to home").',
          'Use "nearby" as an adverb ("A clinic is nearby") and "near + noun" as a preposition ("near the station").',
        ],
        examples: ['Please come inside; it is raining.', 'My cousin lives nearby.'],
      },
      Intermediate: {
        focus: 'Adverb vs preposition pairs (inside/outside/behind/around) and "-ward/-wards" direction words.',
        explanation:
          'Recognize whether a word stands alone (adverb: "Look around") or takes an object (preposition: "Look around the room"). Words ending in "-ward(s)" ("forward", "backward", "upward") show direction.',
        keyRules: [
          'If no noun object follows ("Wait downstairs"), it is an adverb of place.',
          'Place before time at the end of a clause ("We stayed indoors all afternoon").',
        ],
        examples: [
          'The cat ran indoors when the thunder started.',
          'Please move two steps forward so everyone fits in the photo.',
        ],
      },
      Advanced: {
        focus: 'Fronting place adverbs for dramatic emphasis and literary subject-verb inversion.',
        explanation:
          'When "here", "there", or a place adverb phrase opens a sentence for vivid description, English often inverts the verb and a NOUN subject ("Here comes the train", "Outside stood an old oak tree"). If the subject is a PRONOUN, keep normal order ("Here it comes", NOT "Here comes it").',
        keyRules: [
          'Noun subject -> invert: "There goes my bus!"',
          'Pronoun subject -> do NOT invert: "There it goes!"',
        ],
        examples: [
          'Upstairs lay a dusty stack of handwritten journals.',
          'Here comes the regional express train right on time.',
        ],
      },
    },
    examples: ['here', 'outside', 'upstairs', 'nearby', 'abroad', 'everywhere'],
    exampleSentences: [
      {
        english: 'She worked abroad for four years before returning home.',
        sentenceType: 'affirmative',
        usageContext: 'Directional/location adverbs without extra prepositions',
        highlightFocus: 'abroad ... home',
        whyCorrect: 'Neither "abroad" nor "home" takes "in/to" when functioning as an adverb.',
      },
      {
        english: 'We could not find a parking spot anywhere near the market.',
        sentenceType: 'negative',
        usageContext: 'Indefinite place adverb in negative sentence',
        highlightFocus: 'anywhere',
        whyCorrect: 'Uses "anywhere" (not "nowhere") after negative "could not".',
      },
      {
        english: 'Did you leave your umbrella downstairs by the coat rack?',
        sentenceType: 'interrogative',
        usageContext: 'Place adverb after object in question',
        highlightFocus: 'downstairs',
        whyCorrect: 'Follows direct object "your umbrella" smoothly.',
      },
    ],
    realLifeUsage: [
      'Giving quick everyday directions ("Step forward", "Wait outside", "Go upstairs").',
      'Describing travel, remote work, and neighborhood locations ("nearby", "abroad", "downtown").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Place Adverb vs Preposition (Module 08)',
        differenceSummary:
          'An adverb of place stands alone without a noun object; a preposition introduces a noun phrase object.',
        contrastExampleA: 'Adverb: "It’s chilly—let’s step inside."',
        contrastExampleB: 'Preposition: "Let’s step inside the café."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'I usually go to home right after class.',
        correct: 'I usually go home right after class.',
        why: '"Home" acts as an adverb of direction after "go/come/arrive"—do not add "to".',
      },
      {
        incorrect: 'She wants to study in abroad next autumn.',
        correct: 'She wants to study abroad next autumn.',
        why: '"Abroad" already means "in a foreign country", so omit "in" and "to".',
      },
    ],
    guidedPractice: [
      {
        id: 'm07_t03_gp1',
        instruction: 'Remove unnecessary prepositions and fix the adverb placement.',
        prompt: 'After dinner, we went to downtown and then came to home.',
        modelAnswer: 'After dinner, we went downtown and then came home.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm07_t03_ex1',
        type: 'sentence_correction',
        prompt: 'Remove the unnecessary word: "Let’s go to upstairs and open the balcony door."',
        correctAnswer: 'Let’s go upstairs and open the balcony door.',
        acceptableAnswers: ['Let’s go upstairs and open the balcony door', "Let's go upstairs and open the balcony door."],
        hint: '"Upstairs" does not need "to" after "go".',
        explanation: 'Directional adverbs like "upstairs", "home", and "downtown" omit "to".',
      },
      {
        id: 'm07_t03_ex2',
        type: 'identify_form',
        prompt: 'In which sentence is "outside" used as an ADVERB of place rather than a preposition?',
        options: [
          'They waited outside the main gate.',
          'Kids are playing outside in the sunshine.',
          'Outside the building, snow began to fall.',
          'We painted the outside wall blue.',
        ],
        correctAnswer: 'Kids are playing outside in the sunshine.',
        hint: 'Find where "outside" stands without a direct noun object attached to it.',
        explanation: 'In "playing outside in the sunshine", "outside" modifies "playing" without a noun object (whereas D uses it as an adjective).',
      },
      {
        id: 'm07_t03_ex3',
        type: 'multiple_choice',
        prompt: 'Which exclamation uses inverted word order correctly?',
        options: [
          'Here comes it!',
          'There goes she!',
          'Here comes the shuttle bus!',
          'There the shuttle bus goes!',
        ],
        correctAnswer: 'Here comes the shuttle bus!',
        hint: 'Invert verb + noun subject after front "Here/There", but do NOT invert pronouns.',
        explanation: 'Invert with noun subjects ("Here comes the shuttle bus!"), never with personal pronouns ("Here it comes").',
      },
    ],
    quiz: [
      {
        id: 'm07_t03_q1',
        question: 'Select the sentence with correct adverb of place usage:',
        options: [
          'He travels to abroad twice a year.',
          'There is a pharmacy near.',
          'We couldn’t find our keys nowhere.',
          'A reliable clinic is located nearby.',
        ],
        correctIndex: 3,
        explanation: 'Use "nearby" (adverb, no object) instead of bare "near", omit "to" before "abroad", and avoid double negatives.',
      },
      {
        id: 'm07_t03_q2',
        question: 'Which sentence correctly orders Place and Time adverbs?',
        options: [
          'She went yesterday home.',
          'She went home yesterday.',
          'Yesterday she went to home.',
          'She home went yesterday.',
        ],
        correctIndex: 1,
        explanation: 'Place ("home") precedes Time ("yesterday") at the end of a clause.',
      },
    ],
    summary:
      'Adverbs of place indicate where actions occur or move, stand without a noun object, and drop "to/in" before words like home, abroad, upstairs, and downtown.',
  }),

  // 4. Adverbs of Frequency
  buildGrammarLesson({
    id: 'en_gram_m07_t04',
    title: 'Adverbs of Frequency',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 12,
    learningObjectives: [
      'Express how often something happens from 100% to 0% (always, usually, often, sometimes, occasionally, rarely, seldom, never).',
      'Master the mid-position rule: BEFORE action verbs, AFTER the verb "be", and BETWEEN auxiliary + main verb.',
      'Use negative-meaning frequency adverbs ("never, rarely, seldom") without adding "not".',
    ],
    introduction:
      'Whether talking about morning coffee ("I usually drink tea"), gym habits, or deadlines ("She is never late"), adverbs of frequency keep your daily English natural.',
    definition:
      'An adverb of frequency tells how often an action occurs or a state is true, answering the question "How often?".',
    detailedEnglishExplanation:
      'Single-word indefinite frequency adverbs (always, usually, often, sometimes, rarely, seldom, never) follow a golden placement rule: (1) BEFORE ordinary main verbs ("We often study together"); (2) AFTER simple forms of "be" ("He is always punctual"); (3) BETWEEN an auxiliary/modal and the main verb ("I have never visited Japan", "You should always back up files"). Definite frequency phrases ("every day", "twice a week", "once a month") go at the END (or front with a comma).',
    rulesAndStructures: [
      {
        ruleTitle: 'The Three Mid-Position Slots',
        pattern: 'Subject + [Freq] + Main Verb | Subject + be + [Freq] | Subject + Aux/Modal + [Freq] + Main Verb',
        explanation:
          'Just remember: AFTER "be", BEFORE other main verbs, AFTER the first auxiliary.',
        examples: ['She usually walks.', 'She is usually early.', 'She has usually arrived by nine.'],
      },
      {
        ruleTitle: 'Never, Rarely, Seldom = Already Negative',
        pattern: 'Subject + never/rarely/seldom + Affirmative Verb (NO don’t/doesn’t)',
        explanation:
          'Never combine "never", "rarely", "seldom", or "hardly ever" with "not".',
        examples: ['He rarely misses class. (NOT doesn’t rarely miss)', 'We never skip breakfast.'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Core scale (always, usually, often, sometimes, never) + "be" vs action verb position.',
        explanation:
          'Check the verb first! If the verb is am/is/are, put the frequency adverb AFTER it ("I am never late"). For any other verb, put it BEFORE ("I never eat fast food").',
        keyRules: [
          '"I always drink water" (before verb) vs "I am always thirsty" (after "be").',
          'Put "every day / once a week" at the end ("We meet twice a week").',
        ],
        examples: ['They usually eat dinner at seven.', 'My bus is sometimes late in rain.'],
      },
      Intermediate: {
        focus: 'Auxiliary/modal placement, questions ("Do you ever...?"), and flexible position of "sometimes/usually/often".',
        explanation:
          'In questions, the frequency adverb stays right after the subject ("Do you usually study at night?"). Notice that "sometimes", "usually", and "occasionally" can also open a sentence for rhythm ("Sometimes, I work from a café"), while "always" and "never" stay in mid-position except imperatives ("Never give up!").',
        keyRules: [
          'In negatives, put "usually/often" BEFORE or AFTER "don’t" carefully; notice "not always / not often" softens meaning.',
          'Use "ever" in questions ("Have you ever tried sushi?"), reserving "never" for statements.',
        ],
        examples: [
          'Does your team usually meet on Monday mornings?',
          'Sometimes I listen to English podcasts during my commute.',
        ],
      },
      Advanced: {
        focus: 'Negative frequency inversion (Seldom / Rarely / Never + Auxiliary + Subject) and "always" with continuous for annoyance.',
        explanation:
          'Fronting "Never", "Rarely", or "Seldom" in formal English triggers auxiliary inversion ("Rarely have I seen such focus"). Also, pairing "always/constantly" with Present/Past Continuous expresses irritation at a repeated habit ("He is always interrupting me!").',
        keyRules: [
          'Formal inversion: "Seldom do we encounter such clarity."',
          'Express annoyance or surprising repetition with "be + always + V-ing".',
        ],
        examples: [
          'Rarely have our quarterly results exceeded projections so quickly.',
          'My roommate is constantly leaving wet towels on the sofa!',
        ],
      },
    },
    examples: ['always', 'usually', 'often', 'sometimes', 'rarely', 'never'],
    exampleSentences: [
      {
        english: 'Our instructor is always patient and usually starts with a quick review.',
        sentenceType: 'affirmative',
        usageContext: 'Both "after be" and "before main verb" in one sentence',
        highlightFocus: 'is always ... usually starts',
        whyCorrect: '"Always" follows "is"; "usually" precedes "starts".',
      },
      {
        english: 'She rarely drinks coffee in the evening because she wants good sleep.',
        sentenceType: 'negative',
        usageContext: 'Negative-meaning frequency adverb without "not"',
        highlightFocus: 'rarely drinks',
        whyCorrect: '"Rarely" conveys infrequency cleanly with an affirmative verb.',
      },
      {
        english: 'Have you ever attended an international conference online?',
        sentenceType: 'interrogative',
        usageContext: 'Frequency adverb after subject in a question',
        highlightFocus: 'ever attended',
        whyCorrect: 'Sits between subject "you" and participle "attended".',
      },
    ],
    realLifeUsage: [
      'Talking about daily routines, study habits, and punctuality.',
      'Answering "How often...?" questions in interviews and doctor visits.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Indefinite Frequency ("often, rarely") vs Definite Frequency ("twice a week, daily")',
        differenceSummary:
          'Indefinite frequency adverbs sit in mid-position; definite frequency phrases go at the end (or start) of the clause.',
        contrastExampleA: 'Indefinite (mid): "We often practice speaking together."',
        contrastExampleB: 'Definite (end): "We practice speaking three times a week."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'He goes always to work by train.',
        correct: 'He always goes to work by train.',
        why: 'Place frequency adverbs BEFORE ordinary main verbs like "goes".',
      },
      {
        incorrect: 'She doesn’t never eat spicy food.',
        correct: 'She never eats spicy food.',
        why: 'Combining "doesn’t" and "never" creates a double negative.',
      },
    ],
    guidedPractice: [
      {
        id: 'm07_t04_gp1',
        instruction: 'Insert the frequency adverb in the right slot.',
        prompt: '1) (always) My train is on time.  2) (never) I have forgotten my passport.',
        modelAnswer: '1) My train is always on time.  2) I have never forgotten my passport.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm07_t04_ex1',
        type: 'multiple_choice',
        prompt: 'Choose the sentence with standard frequency adverb placement:',
        options: [
          'They are late never for morning meetings.',
          'They never are late for morning meetings.',
          'They are never late for morning meetings.',
          'Never they are late for morning meetings.',
        ],
        correctAnswer: 'They are never late for morning meetings.',
        hint: 'Put the frequency adverb AFTER "are".',
        explanation: 'Frequency adverbs sit immediately after simple forms of "be".',
      },
      {
        id: 'm07_t04_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the word order: "Do you drink usually green tea after lunch?"',
        correctAnswer: 'Do you usually drink green tea after lunch?',
        acceptableAnswers: ['Do you usually drink green tea after lunch'],
        hint: 'Place "usually" before the main verb "drink".',
        explanation: 'In questions, put the frequency adverb between the subject ("you") and main verb ("drink").',
      },
      {
        id: 'm07_t04_ex3',
        type: 'fill_in_blank',
        prompt: 'Complete without creating a double negative: "We ___ argue about small details; we stay calm." (use a 5% frequency word)',
        correctAnswer: 'rarely',
        acceptableAnswers: ['seldom', 'hardly ever', 'never'],
        hint: 'Use a single negative-sense frequency adverb like "rarely" or "seldom".',
        explanation: '"Rarely" or "seldom" expresses very low frequency cleanly with an affirmative verb.',
      },
    ],
    quiz: [
      {
        id: 'm07_t04_q1',
        question: 'Where does "often" go when there are two verbs: "She has ___ helped new colleagues"?',
        options: [
          'Before "has"',
          'Between "has" and "helped"',
          'After "colleagues" only',
          'Only at the front of the sentence',
        ],
        correctIndex: 1,
        explanation: 'Place frequency adverbs right after the first auxiliary ("has often helped").',
      },
      {
        id: 'm07_t04_q2',
        question: 'Which sentence expresses mild annoyance at a repeated habit?',
        options: [
          'He always loses his keys.',
          'He is always losing his keys!',
          'He loses his keys every week.',
          'He rarely loses his keys.',
        ],
        correctIndex: 1,
        explanation: 'Present Continuous + "always" highlights frequent, often frustrating repetition.',
      },
    ],
    summary:
      'Put indefinite frequency adverbs before main verbs, after "be", and after the first auxiliary—and never double up "never/rarely" with "not".',
  }),

  // 5. Adverbs of Degree
  buildGrammarLesson({
    id: 'en_gram_m07_t05',
    title: 'Adverbs of Degree',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Adjust intensity accurately using adverbs of degree (very, quite, fairly, rather, extremely, too, enough, almost, completely).',
      'Distinguish "too" (excessive problem) from "very" (high neutral intensity), and place "enough" correctly.',
      'Pair gradable adjectives with "very/extremely" and extreme/non-gradable adjectives with "absolutely/completely".',
    ],
    introduction:
      'Saying "The soup is hot" is very different from "The soup is slightly warm", "very hot", or "too hot to eat". Adverbs of degree fine-tune your exact meaning.',
    definition:
      'An adverb of degree expresses the intensity, strength, or extent of an adjective, verb, or another adverb, answering "How much?" or "To what extent?".',
    detailedEnglishExplanation:
      'Adverbs of degree usually go immediately BEFORE the adjective or adverb they modify ("quite clear", "extremely carefully", "almost finished"). Two critical grammar rules govern them: (1) "Enough" ALWAYS follows the adjective/adverb ("fast enough", "quietly enough"), whereas other degree adverbs precede it; (2) Gradable adjectives ("cold, tired, good") pair with "very / fairly / extremely", while extreme non-gradable adjectives ("freezing, exhausted, brilliant, impossible") pair with "absolutely / completely / totally".',
    rulesAndStructures: [
      {
        ruleTitle: 'Standard Placement vs "Enough"',
        pattern: '[very / quite / too / extremely] + Adj/Adv | vs | Adj/Adv + enough (+ to + V1)',
        explanation:
          'Every common degree modifier comes before the adjective/adverb EXCEPT "enough".',
        examples: ['too heavy to lift', 'strong enough to lift', 'extremely quickly'],
      },
      {
        ruleTitle: 'Gradable vs Non-Gradable Pairing',
        pattern: 'Gradable (tired, big, good): very, fairly, extremely | Extreme (exhausted, huge, amazing): absolutely, completely, totally',
        explanation:
          '"Really" and "pretty" (informal) work flexibly with both groups.',
        examples: ['very tired -> absolutely exhausted', 'very good -> completely brilliant'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Everyday modifiers: very, really, quite, too, a little, almost, enough.',
        explanation:
          'Remember that "very" just makes a word stronger ("This tea is very hot—I like it"), whereas "too" means there is a problem ("This tea is too hot—I can’t drink it").',
        keyRules: [
          'Use "too" for an unwanted excess ("too noisy to sleep"), NOT as a synonym for "very".',
          'Put "enough" AFTER adjectives ("old enough", NOT "enough old").',
        ],
        examples: ['The exam was quite easy.', 'He didn’t walk fast enough to catch the bus.'],
      },
      Intermediate: {
        focus: 'Fairly vs quite vs rather, "so ... that" / "such ... that", and verb degree adverbs (almost, nearly, barely).',
        explanation:
          'Compare "fairly" (mildly positive), "quite" (moderately/completely depending on adjective), and "rather" (slightly surprising or often negative, e.g., "rather cold"). With verbs, "almost/nearly/hardly" sit in mid-position before the main verb ("I almost missed the train").',
        keyRules: [
          'Use "so + adjective/adverb + that" vs "such (+ a/an) + noun phrase + that".',
          'Put "almost/nearly/barely" before the main verb ("She nearly forgot").',
        ],
        examples: [
          'The instructions were so clear that everyone finished early.',
          'We were rather surprised by the sudden hailstorm.',
        ],
      },
      Advanced: {
        focus: 'Collocational precision with non-gradable adjectives and nuanced academic degree modifiers.',
        explanation:
          'In formal speaking and writing, matching degree adverbs to exact collocational strength sounds polished: "deeply concerned", "bitterly disappointed", "virtually impossible", "utterly ridiculous", "marginally better". Note that "quite" before an extreme adjective means "completely" ("You are quite right!").',
        keyRules: [
          'Before non-gradable adjectives ("right, impossible, identical"), "quite" means "completely/absolutely".',
          'Use "too + adj + for + noun + to + V1" cleanly without a duplicate object pronoun at the end ("too heavy to carry", NOT "too heavy to carry it").',
        ],
        examples: [
          'The two blueprints are virtually identical.',
          'The suitcase was too heavy for me to lift (NOT "to lift it").',
        ],
      },
    },
    examples: ['extremely', 'quite', 'rather', 'almost', 'too ... to', 'fast enough'],
    exampleSentences: [
      {
        english: 'She spoke clearly enough for everyone in the back row to hear.',
        sentenceType: 'affirmative',
        usageContext: 'Adverb + "enough" pattern',
        highlightFocus: 'clearly enough',
        whyCorrect: '"Enough" follows the adverb "clearly" and introduces "for ... to hear".',
      },
      {
        english: 'I did not feel completely sure about the final figure, so I double-checked.',
        sentenceType: 'negative',
        usageContext: 'Degree modifier on adjective in negative sentence',
        highlightFocus: 'completely sure',
        whyCorrect: 'Shows partial uncertainty smoothly without overstatement.',
      },
      {
        english: 'Was the seminar too technical for beginners, or quite accessible?',
        sentenceType: 'interrogative',
        usageContext: 'Comparing "too" (excess) vs "quite" (moderate)',
        highlightFocus: 'too technical ... quite accessible',
        whyCorrect: 'Contrasts unwanted excess ("too") against positive appropriateness ("quite").',
      },
    ],
    realLifeUsage: [
      'Giving balanced feedback ("fairly solid draft, though slightly rushed at the end").',
      'Explaining limits and suitability ("light enough to carry", "too dark to read").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Too vs Very vs So',
        differenceSummary:
          '"Very" raises intensity neutrally; "too" signals excessive/negative consequence; "so" emphasizes intensity often leading to a "that..." result.',
        contrastExampleA: '"The bag is very heavy, so let me help." (neutral high degree)',
        contrastExampleB: '"The bag is too heavy to carry alone." (impossible/problematic)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Thank you—you are too kind! (when meaning very kind)',
        correct: 'Thank you—you are very / so kind!',
        why: '"Too" normally implies an excessive problem; in compliments, use "very", "so", or "really".',
      },
      {
        incorrect: 'The coffee was very boiling.',
        correct: 'The coffee was absolutely boiling.',
        why: 'Extreme adjectives like "boiling", "freezing", and "exhausted" take "absolutely" or "completely", not "very".',
      },
    ],
    guidedPractice: [
      {
        id: 'm07_t05_gp1',
        instruction: 'Fix the degree adverb choice or placement.',
        prompt: 'The box was enough heavy to hurt my back, and I felt very exhausted.',
        modelAnswer: 'The box was heavy enough (or too heavy) to hurt my back, and I felt completely exhausted.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm07_t05_ex1',
        type: 'fill_in_blank',
        prompt: 'Choose "too" or "very": "The road is ___ narrow for two buses to pass each other."',
        correctAnswer: 'too',
        hint: 'Passing is impossible/problematic because of excess narrowness.',
        explanation: 'Use "too + adjective + for ... to V1" when excess prevents an action.',
      },
      {
        id: 'm07_t05_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the trailing pronoun error: "This soup is too spicy to eat it."',
        correctAnswer: 'This soup is too spicy to eat.',
        acceptableAnswers: ['This soup is too spicy to eat'],
        hint: 'When the subject ("This soup") is the object of "eat", drop "it" at the end.',
        explanation: 'Do not repeat "it" after "to eat" when "This soup" is already the subject.',
      },
      {
        id: 'm07_t05_ex3',
        type: 'multiple_choice',
        prompt: 'Which adverb of degree fits best before the extreme adjective "impossible"?',
        options: ['very', 'fairly', 'virtually', 'a little'],
        correctAnswer: 'virtually',
        hint: 'Non-gradable adjectives pair with extreme or near-total modifiers.',
        explanation: '"Virtually impossible" (almost completely impossible) collocates naturally.',
      },
    ],
    quiz: [
      {
        id: 'm07_t05_q1',
        question: 'Select the sentence with correct placement and grammar:',
        options: [
          'She ran enough quickly to win the race.',
          'We almost missed the morning ferry.',
          'The lesson was so interesting film.',
          'I am very delighted to meet you.',
        ],
        correctIndex: 1,
        explanation: '"Almost" sits cleanly before main verb "missed". ("Enough" must follow "quickly"; "so" cannot precede a noun phrase; "delighted" takes "really/absolutely", not "very".)',
      },
      {
        id: 'm07_t05_q2',
        question: 'What does "quite" mean in "Your calculations are quite impossible"?',
        options: ['slightly', 'moderately', 'completely', 'rarely'],
        correctIndex: 2,
        explanation: 'Before non-gradable/extreme adjectives like "impossible" or "right", "quite" means "completely".',
      },
    ],
    summary:
      'Adverbs of degree modify intensity before adjectives/adverbs (except "enough", which follows them) and match gradable vs extreme adjectives.',
  }),

  // 6. Adverbs of Purpose / Reason
  buildGrammarLesson({
    id: 'en_gram_m07_t06',
    title: 'Adverbs of Purpose / Reason',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Connect causes and logical outcomes smoothly using adverbs of reason/result (therefore, thus, consequently, hence, accordingly, so).',
      'Punctuate formal reason adverbs accurately with periods or semicolons + commas (avoiding comma splices).',
      'Distinguish adverbs of reason ("therefore") from subordinating conjunctions ("because, since").',
    ],
    introduction:
      'Good explanations show cause and effect clearly. Words like "therefore", "consequently", and "thus" link what happened first to the logical result that followed.',
    definition:
      'An adverb of purpose or reason (often functioning as a conjunctive/result adverb) explains why an action occurred or introduces a logical consequence of a prior statement.',
    detailedEnglishExplanation:
      'Common adverbs of reason and result include "therefore", "consequently", "thus", "hence", and "accordingly". Because these are ADVERBS (not conjunctions like "because" or "so"), you CANNOT join two full clauses with just a comma before "therefore"—use a period (". Therefore, ...") or a semicolon ("; therefore, ..."). Also remember that adverbs of reason point to the RESULT clause ("It rained; therefore, we stayed inside"), whereas "because" introduces the CAUSE clause ("We stayed inside because it rained").',
    rulesAndStructures: [
      {
        ruleTitle: 'Cause vs Result Clause Logic',
        pattern: '[Cause Clause]. Therefore / Consequently, [Result Clause].',
        explanation:
          '"Therefore" and "consequently" introduce the RESULT, not the cause.',
        examples: ['Traffic was blocked; therefore, we took the subway.', 'Sales rose; consequently, the store hired extra staff.'],
      },
      {
        ruleTitle: 'Semicolon + Comma Punctuation Rule',
        pattern: 'Clause 1; therefore, Clause 2. | OR | Clause 1. Therefore, Clause 2.',
        explanation:
          'Never join two complete sentences with ", therefore,"—that creates a comma splice.',
        examples: ['The printer broke; therefore, we emailed the handouts.'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Linking clear cause and result with "so" and simple "therefore" sentences.',
        explanation:
          'Start with two clear sentences separated by a period: "The bridge was closed. Therefore, drivers took another road."',
        keyRules: [
          'Put a period before "Therefore," when starting a second sentence.',
          'Check logic: "Therefore" always introduces what happened BECAUSE of the first sentence.',
        ],
        examples: ['I forgot my umbrella. Therefore, I waited inside.', 'The café was full, so we walked next door.'],
      },
      Intermediate: {
        focus: 'Using semicolons with "therefore / consequently / as a result" and avoiding "because... therefore".',
        explanation:
          'Never use BOTH "because" and "therefore/so" for the same relationship ("Because it rained, therefore we stayed" is wrong in English—choose one!).',
        keyRules: [
          'Say EITHER "Because it rained, we stayed home" OR "It rained; therefore, we stayed home."',
          'Use "; consequently," to sound slightly more formal than ", so".',
        ],
        examples: [
          'The battery drained rapidly; consequently, the phone shut down.',
          'Because the road was flooded, the bus took an alternate route.',
        ],
      },
      Advanced: {
        focus: 'Concise formal style with "thus + -ing", "hence + noun phrase", and mid-clause placement.',
        explanation:
          'In academic and executive writing, "therefore" and "thus" often sit gracefully inside the verb phrase ("We have, therefore, revised the budget") or introduce a participial result ("The firm automated billing, thus reducing errors by 40%"). "Hence" frequently precedes a noun phrase without a full verb ("hence the delay").',
        keyRules: [
          'Use ", thus + V-ing" cleanly to attach a concise result phrase.',
          'Use "hence + noun phrase" ("Heavy fog covered the runway—hence the two-hour delay").',
        ],
        examples: [
          'The train broke down at dawn, hence the crowded platform.',
          'They streamlined the form, thus saving applicants twenty minutes.',
        ],
      },
    },
    examples: ['therefore', 'consequently', 'thus', 'hence', 'accordingly', 'as a result'],
    exampleSentences: [
      {
        english: 'Demand doubled overnight; consequently, the warehouse added an extra shift.',
        sentenceType: 'affirmative',
        usageContext: 'Semicolon + reason/result adverb',
        highlightFocus: '; consequently,',
        whyCorrect: 'Joins two complete independent clauses cleanly with a semicolon and comma.',
      },
      {
        english: 'The applicant did not submit references on time; therefore, the file remained incomplete.',
        sentenceType: 'negative',
        usageContext: 'Negative cause leading to clear outcome',
        highlightFocus: '; therefore,',
        whyCorrect: 'Introduces the logical result without a comma splice or double connector.',
      },
      {
        english: 'Was the flight delayed by fog, and did you therefore miss the connection?',
        sentenceType: 'interrogative',
        usageContext: 'Mid-clause "therefore" inside a question',
        highlightFocus: 'therefore',
        whyCorrect: 'Sits smoothly after subject "you" in a compound question.',
      },
    ],
    realLifeUsage: [
      'Explaining project delays, policy updates, and logical conclusions in business emails.',
      'Writing clear cause-and-effect paragraphs in academic essays.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Adverb ("therefore") vs Subordinating Conjunction ("because")',
        differenceSummary:
          '"Because" introduces the CAUSE and joins clauses directly; "therefore" is an adverb introducing the RESULT and needs a period or semicolon.',
        contrastExampleA: 'Cause (Conjunction): "We postponed the match because the field flooded."',
        contrastExampleB: 'Result (Adverb): "The field flooded; therefore, we postponed the match."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Because the train was late, therefore I missed the meeting.',
        correct: 'Because the train was late, I missed the meeting.',
        why: 'Never use both "because" and "therefore/so" for the same cause-and-effect link.',
      },
      {
        incorrect: 'The road was icy, therefore, we drove slowly.',
        correct: 'The road was icy; therefore, we drove slowly.',
        why: 'Using a comma alone before "therefore" between two sentences creates a comma splice; use a semicolon or period.',
      },
    ],
    guidedPractice: [
      {
        id: 'm07_t06_gp1',
        instruction: 'Repair both the double connector and punctuation error.',
        prompt: 'Since the museum was closed, therefore we walked in the park.',
        modelAnswer: 'The museum was closed; therefore, we walked in the park. (or: Since the museum was closed, we walked in the park.)',
      },
    ],
    interactiveExercises: [
      {
        id: 'm07_t06_ex1',
        type: 'sentence_correction',
        prompt: 'Fix the comma splice: "Power went out at noon, consequently, we saved our work on battery."',
        correctAnswer: 'Power went out at noon; consequently, we saved our work on battery.',
        acceptableAnswers: ['Power went out at noon. Consequently, we saved our work on battery.', 'Power went out at noon; consequently, we saved our work on battery'],
        hint: 'Replace the comma before "consequently" with a semicolon or period.',
        explanation: 'Conjunctive adverbs like "consequently" require a semicolon or period when connecting independent clauses.',
      },
      {
        id: 'm07_t06_ex2',
        type: 'multiple_choice',
        prompt: 'Which sentence avoids the "double connector" error?',
        options: [
          'Because we left early, so we found good seats.',
          'Since the file was damaged, therefore we requested another copy.',
          'The file was damaged; therefore, we requested another copy.',
          'Although it rained, therefore we played.',
        ],
        correctAnswer: 'The file was damaged; therefore, we requested another copy.',
        hint: 'Choose the sentence with ONE logical connector and proper semicolon punctuation.',
        explanation: 'Uses "; therefore," cleanly without pairing it with "because" or "since".',
      },
      {
        id: 'm07_t06_ex3',
        type: 'fill_in_blank',
        prompt: 'Complete formally with "hence" or "because": "The bridge is under repair—___ the longer detour today."',
        correctAnswer: 'hence',
        hint: 'Followed directly by a noun phrase ("the longer detour") with no verb.',
        explanation: '"Hence + noun phrase" concisely means "which explains / for this reason".',
      },
    ],
    quiz: [
      {
        id: 'm07_t06_q1',
        question: 'Which option correctly uses a comma + participial result phrase?',
        options: [
          'They upgraded the servers, thus reducing load times.',
          'They upgraded the servers, therefore reducing load times.',
          'They upgraded the servers, because reducing load times.',
          'They upgraded the servers; thus, reducing load times.',
        ],
        correctIndex: 0,
        explanation: '", thus + -ing" is a standard concise structure to express an outcome.',
      },
      {
        id: 'm07_t06_q2',
        question: 'Identify the punctuation error in: "The software crashed, therefore, I restarted my laptop."',
        options: [
          '"Therefore" should introduce the cause, not the result.',
          'A semicolon or period is needed before "therefore".',
          '"Restarted" should be in present tense.',
          'No comma is allowed after "therefore".',
        ],
        correctIndex: 1,
        explanation: 'Joining two full clauses with ", therefore," is a comma splice; change the first comma to ";" or ".".',
      },
    ],
    summary:
      'Adverbs of reason/purpose (therefore, consequently, thus, hence) link cause to result using a period or semicolon and never pair with "because/since".',
  }),

  // 7. Interrogative Adverbs
  buildGrammarLesson({
    id: 'en_gram_m07_t07',
    title: 'Interrogative Adverbs',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 12,
    learningObjectives: [
      'Ask open questions accurately using the four interrogative adverbs: "when", "where", "why", and "how".',
      'Combine "how" with adjectives/adverbs ("how long", "how often", "how far", "how much/many").',
      'Invert subject and auxiliary in direct questions while keeping statement word order in indirect questions.',
    ],
    introduction:
      'Whenever you ask "When does the train leave?", "Where is the exit?", "Why was it delayed?", or "How long does it take?", you open with an interrogative adverb.',
    definition:
      'An interrogative adverb (when, where, why, or how) opens a direct or indirect question to ask about time, place, reason, manner, frequency, or degree.',
    detailedEnglishExplanation:
      'The four interrogative adverbs are "when" (time), "where" (place), "why" (reason), and "how" (manner, condition, or combined with other words for degree/frequency/duration: "how often", "how long", "how fast"). In direct questions, place an auxiliary verb ("do, does, did, is, are, can, will") right after the interrogative adverb and BEFORE the subject ("Where do you work?", NOT "Where you work?"). In polite indirect questions ("Could you tell me where..."), return to normal statement order ("Could you tell me where you work?").',
    rulesAndStructures: [
      {
        ruleTitle: 'Direct Question Formula',
        pattern: '[When / Where / Why / How (+ adj/adv)] + Auxiliary + Subject + Main Verb?',
        explanation:
          'Never skip the helping verb "do/does/did" when asking about an ordinary action verb.',
        examples: ['When does the library close?', 'How often do you practice?'],
      },
      {
        ruleTitle: 'Direct vs Polite Indirect Word Order',
        pattern: 'Direct: Where is the station? | Indirect: Could you tell me where the station is?',
        explanation:
          'Inside an indirect question, the subject comes BEFORE the verb ("where the station is", NOT "where is the station").',
        examples: ['Direct: Why did he leave?', 'Indirect: Do you know why he left?'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Core direct questions with when, where, why, and how + do/does/is/are.',
        explanation:
          'Remember to include "do/does" in Present Simple questions ("Where do you live?", "Why does she study at night?") and "is/are" for states ("How are you?").',
        keyRules: [
          'Put "do/does/did/is/can" right after When/Where/Why/How.',
          'Remember "How much" (uncountable/price) vs "How many" (countable plural).',
        ],
        examples: ['When does the movie start?', 'How many siblings do you have?'],
      },
      Intermediate: {
        focus: '"How + adjective/adverb" combinations and polite indirect question word order.',
        explanation:
          'Expand your precision with "How long" (duration), "How often" (frequency), "How far" (distance), and "How come" (informal "why", which uses statement order: "How come you didn’t call?").',
        keyRules: [
          'Keep statement word order after "Could you tell me..." or "I wonder..." ("I wonder when the bus arrives").',
          'Do not write "Why you didn’t come?"—invert to "Why didn’t you come?".',
        ],
        examples: [
          'How long does it take to walk from here to the station?',
          'Could you let me know when the technician will arrive?',
        ],
      },
      Advanced: {
        focus: 'Negative "why" questions, rhetorical "How...!" exclamations, and embedded clauses.',
        explanation:
          'Compare "Why don’t we start?" (friendly suggestion) vs "Why didn’t you tell me?" (surprise/frustration). In formal indirect speech, keep original statement syntax even inside complex sentences ("The committee asked how the team planned to reduce waste").',
        keyRules: [
          '"Why not + base verb?" makes concise informal suggestions ("Why not take a break?").',
          'Avoid preposition duplication like "Where are you going to?" when "Where are you going?" is complete (except "Where are you from?").',
        ],
        examples: [
          'Do you happen to know how long the server maintenance will take?',
          'Why not test the microphone before the webinar begins?',
        ],
      },
    },
    examples: ['when', 'where', 'why', 'how', 'how long', 'how often'],
    exampleSentences: [
      {
        english: 'How often do you review your vocabulary notebook each week?',
        sentenceType: 'interrogative',
        usageContext: '"How + frequency adverb" in direct question',
        highlightFocus: 'How often do you',
        whyCorrect: 'Places auxiliary "do" before subject "you" after "How often".',
      },
      {
        english: 'Why did the train not stop at the central platform today?',
        sentenceType: 'negative',
        usageContext: 'Negative direct "why" question',
        highlightFocus: 'Why did ... not stop',
        whyCorrect: 'Aux "did" precedes subject, and main verb returns to base "stop".',
      },
      {
        english: 'Could you tell me where the registration desk is located?',
        sentenceType: 'interrogative',
        usageContext: 'Polite indirect question keeping statement order',
        highlightFocus: 'where the registration desk is',
        whyCorrect: 'Uses statement order ("the registration desk is") after "Could you tell me".',
      },
    ],
    realLifeUsage: [
      'Asking schedules, directions, prices, travel times, and polite clarifications.',
      'Opening natural small talk and interviews smoothly.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Interrogative Adverb vs Relative Adverb (Topic 08)',
        differenceSummary:
          'Interrogative adverbs ask a question ("Where did you stay?"); relative adverbs link a noun to an adjective clause ("The hotel where we stayed was quiet").',
        contrastExampleA: 'Interrogative: "When does the café open?"',
        contrastExampleB: 'Relative: "Morning is the time when the café is quietest."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Where you are going right now?',
        correct: 'Where are you going right now?',
        why: 'Direct questions require inverting the auxiliary ("are") before the subject ("you").',
      },
      {
        incorrect: 'Can you tell me why did the meeting start late?',
        correct: 'Can you tell me why the meeting started late?',
        why: 'Inside polite indirect questions, drop "did" and use normal statement word order.',
      },
    ],
    guidedPractice: [
      {
        id: 'm07_t07_gp1',
        instruction: 'Convert the direct question into a polite indirect question.',
        prompt: 'Direct: "When does the museum close?" -> Could you tell me...?',
        modelAnswer: 'Could you tell me when the museum closes?',
      },
    ],
    interactiveExercises: [
      {
        id: 'm07_t07_ex1',
        type: 'sentence_correction',
        prompt: 'Fix the word order: "Why you didn’t reply to the message?"',
        correctAnswer: 'Why didn’t you reply to the message?',
        acceptableAnswers: ['Why did you not reply to the message?', "Why didn't you reply to the message?", 'Why didn’t you reply to the message'],
        hint: 'Move the auxiliary before "you".',
        explanation: 'Direct WH-questions invert auxiliary + subject ("Why didn’t you...").',
      },
      {
        id: 'm07_t07_ex2',
        type: 'fill_in_blank',
        prompt: 'Ask about duration: "___ ___ does the flight from Dubai to Cairo take?"',
        correctAnswer: 'How long',
        acceptableAnswers: ['how long'],
        hint: 'Pair "How" with an adjective for time duration.',
        explanation: '"How long" asks about the duration of an event or journey.',
      },
      {
        id: 'm07_t07_ex3',
        type: 'multiple_choice',
        prompt: 'Choose the polite indirect question with correct grammar:',
        options: [
          'Do you know where is the nearest pharmacy?',
          'Do you know where does the nearest pharmacy be?',
          'Do you know where the nearest pharmacy is?',
          'Do you know is where the nearest pharmacy?',
        ],
        correctAnswer: 'Do you know where the nearest pharmacy is?',
        hint: 'Use statement word order after "Do you know".',
        explanation: 'Indirect questions place subject before verb ("the nearest pharmacy is").',
      },
    ],
    quiz: [
      {
        id: 'm07_t07_q1',
        question: 'Which interrogative phrase asks about FREQUENCY?',
        options: ['How far', 'How long', 'How often', 'How tall'],
        correctIndex: 2,
        explanation: '"How often" asks about frequency ("twice a week", "every morning").',
      },
      {
        id: 'm07_t07_q2',
        question: 'Which direct question is grammatically correct?',
        options: [
          'Where lives your friend?',
          'When arrived the train?',
          'How did you fix the printer so fast?',
          'Why she looks so tired today?',
        ],
        correctIndex: 2,
        explanation: 'Uses auxiliary "did" + subject "you" + base verb "fix" accurately.',
      },
    ],
    summary:
      'Interrogative adverbs (when, where, why, how) invert auxiliary and subject in direct questions and use statement order in polite indirect questions.',
  }),

  // 8. Relative Adverbs
  buildGrammarLesson({
    id: 'en_gram_m07_t08',
    title: 'Relative Adverbs',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Connect noun antecedents smoothly to adjective clauses using "where" (place), "when" (time), and "why" (reason).',
      'Know when "where" must NOT be confused with "which" (when the verb inside the clause needs a subject or direct object!).',
      'Replace preposition + "which" ("in which", "on which", "for which") cleanly with relative adverbs.',
    ],
    introduction:
      'Instead of saying "That is the café. We met there," relative adverbs join the two thoughts smoothly: "That is the café where we met."',
    definition:
      'A relative adverb (where, when, or why) introduces a relative (adjective) clause that describes a place, time, or reason noun and replaces a prepositional phrase like "in which", "on which", or "for which".',
    detailedEnglishExplanation:
      'Use "where" after place nouns ("the city where I grew up"), "when" after time nouns ("the day when we arrived"), and "why" after "reason" ("the reason why he called"). Be careful with a famous trap: use "where" ONLY if something happens AT/IN that place ("the office where I work" = I work IN the office). If the verb needs a direct object or subject ("the office THAT/WHICH I visited yesterday" = I visited the office, NOT "in the office"), use "which/that" instead of "where"!',
    rulesAndStructures: [
      {
        ruleTitle: 'Three Relative Adverbs & Preposition Equivalents',
        pattern: 'Place + where (= in/at which) | Time + when (= on/in/at which) | Reason + why (= for which)',
        explanation:
          'Never repeat "there" or "then" inside a relative clause ("the park where we walked there" is redundant).',
        examples: ['the town where she lives', 'the year when they graduated', 'the reason why we waited'],
      },
      {
        ruleTitle: 'Where vs Which/That Diagnostic Test',
        pattern: 'Complete clause after gap (has Subject + Verb, needs "in/at it") -> where | Missing Subject/Object in clause -> which / that',
        explanation:
          'Test by reading the clause alone: "I visited ___" (missing object -> which/that) vs "I lived ___" (needs "in it" -> where).',
        examples: ['The hotel WHICH we booked (booked it)', 'The hotel WHERE we stayed (stayed AT it)'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Basic joining with "where" and "when" without repeating "there/then".',
        explanation:
          'Use "where" after places and "when" after times, and drop "there" or "then" at the end of the clause.',
        keyRules: [
          'Say "the school where I study" (NOT "where I study there").',
          'Use "when" after words like "day, time, month, summer".',
        ],
        examples: ['This is the street where my uncle lives.', 'Friday is the day when we have our quiz.'],
      },
      Intermediate: {
        focus: 'Mastering the "where vs which/that" distinction and optional omission of "when/why".',
        explanation:
          'Learners frequently write "the city where I visited"—wrong because "visit" takes a direct object ("visit the city"), so use "that/which" ("the city that I visited"). Notice also that "why" and "when" can often be dropped or replaced by "that" ("the reason (why/that) I called").',
        keyRules: [
          'Use "which/that" with verbs like "visit, see, buy, build, like" ("the house that we bought").',
          'Avoid writing "the reason why ... is because"—say "the reason ... is that".',
        ],
        examples: [
          'That is the museum which we visited, right across from the park where we ate lunch.',
          'Could you explain the reason why the shipment was delayed?',
        ],
      },
      Advanced: {
        focus: 'Formal "in which / on which / at which", non-defining "where/when" clauses, and abstract places.',
        explanation:
          'In academic or formal prose, "where" expands beyond physical geography to situations, stages, and systems ("a point where costs exceed revenue", "a scenario where both teams benefit"). Non-defining clauses with "where/when" take a comma ("In 2020, when remote work surged, ...").',
        keyRules: [
          'Use commas around extra non-defining clauses ("Lahore, where I grew up, has incredible food").',
          'Never use "that" as a replacement inside a comma-separated non-defining clause.',
        ],
        examples: [
          'We reached a stage in the project where weekly check-ins became essential.',
          'December, when many offices close for holidays, is our quietest month.',
        ],
      },
    },
    examples: ['the city where', 'the day when', 'the reason why', 'in which', 'a stage where', 'the house that (vs where)'],
    exampleSentences: [
      {
        english: 'That is the quiet library where I prepare for all my exams.',
        sentenceType: 'affirmative',
        usageContext: '"Where" replacing "in which" for a place',
        highlightFocus: 'library where I prepare',
        whyCorrect: 'You prepare IN the library, so "where" fits cleanly.',
      },
      {
        english: 'I do not know the reason why the registration link stopped working.',
        sentenceType: 'negative',
        usageContext: '"Why" after "reason" in negative sentence',
        highlightFocus: 'reason why',
        whyCorrect: 'Connects "the reason" to the full clause explaining it.',
      },
      {
        english: 'Do you remember the summer when we learned how to swim?',
        sentenceType: 'interrogative',
        usageContext: '"When" modifying a time noun in question',
        highlightFocus: 'summer when',
        whyCorrect: '"When" replaces "in which / during which" after "summer".',
      },
    ],
    realLifeUsage: [
      'Giving directions and recommending favorite cafés, cities, or neighborhoods.',
      'Explaining timelines, memories, and reasons clearly without choppy short sentences.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Relative Adverb ("where") vs Relative Pronoun ("which/that")',
        differenceSummary:
          'Use "where" when the place is the location ("at/in it"); use "which/that" when the place noun is the subject or direct object of the relative verb.',
        contrastExampleA: 'Location ("in it"): "The restaurant where we dined was cozy."',
        contrastExampleB: 'Object ("dined/recommended IT"): "The restaurant that she recommended was cozy."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'This is the office where I work in it.',
        correct: 'This is the office where I work.',
        why: '"Where" already includes "in it"; repeating "in it" or "there" is redundant.',
      },
      {
        incorrect: 'The city where I visited last spring was unforgettable.',
        correct: 'The city that (or which) I visited last spring was unforgettable.',
        why: '"Visit" takes a direct object ("visited the city"), so use "that/which" instead of "where".',
      },
    ],
    guidedPractice: [
      {
        id: 'm07_t08_gp1',
        instruction: 'Choose "where" or "which/that" to complete each sentence.',
        prompt: '1) The town ___ she was born is near the sea.  2) The town ___ she photographed is near the sea.',
        modelAnswer: '1) where (born in it)  2) that / which (photographed it)',
      },
    ],
    interactiveExercises: [
      {
        id: 'm07_t08_ex1',
        type: 'fill_in_blank',
        prompt: 'Complete with "where", "when", or "why": "Monday is the day ___ our weekly sprint begins."',
        correctAnswer: 'when',
        hint: 'Modifies a time noun ("the day").',
        explanation: 'Use relative adverb "when" after time nouns like "day".',
      },
      {
        id: 'm07_t08_ex2',
        type: 'multiple_choice',
        prompt: 'Choose the grammatically accurate sentence:',
        options: [
          'The hotel where we booked had a rooftop garden.',
          'The hotel where we stayed there was peaceful.',
          'The hotel where we stayed had a rooftop garden.',
          'The hotel which we stayed had a rooftop garden.',
        ],
        correctAnswer: 'The hotel where we stayed had a rooftop garden.',
        hint: 'We stay AT a hotel ("where") vs we book A hotel ("which/that").',
        explanation: '"Stay at" takes location relative adverb "where" without repeating "there".',
      },
      {
        id: 'm07_t08_ex3',
        type: 'sentence_correction',
        prompt: 'Fix the redundant word: "That is the park where children play there every evening."',
        correctAnswer: 'That is the park where children play every evening.',
        acceptableAnswers: ['That is the park where children play every evening'],
        hint: 'Remove the duplicate place adverb inside the clause.',
        explanation: 'Drop "there" because "where" already stands for "in that park".',
      },
    ],
    quiz: [
      {
        id: 'm07_t08_q1',
        question: 'Which sentence correctly needs "which/that" instead of "where"?',
        options: [
          'The studio ___ she paints is filled with light.',
          'The studio ___ she built last year won an award.',
          'The neighborhood ___ we grew up has changed.',
          'The bench ___ we sat overlooked the lake.',
        ],
        correctIndex: 1,
        explanation: '"Built" requires a direct object ("built the studio"), so use "that/which", not "where".',
      },
      {
        id: 'm07_t08_q2',
        question: 'Which relative adverb fits best: "We reached a point ___ clear rules became necessary."',
        options: ['why', 'where', 'whom', 'whose'],
        correctIndex: 1,
        explanation: 'Abstract points, stages, and situations in English take "where".',
      },
    ],
    summary:
      'Relative adverbs (where, when, why) join place, time, and reason clauses cleanly—use "which/that" instead of "where" whenever the verb takes a direct object.',
  }),

  // 9. Conjunctive Adverbs
  buildGrammarLesson({
    id: 'en_gram_m07_t09',
    title: 'Conjunctive Adverbs',
    difficultyLevel: 'Advanced',
    cefrReference: 'C1-C2',
    estimatedStudyTimeMinutes: 15,
    learningObjectives: [
      'Connect independent ideas precisely by relationship: contrast (however, nevertheless), addition (moreover, furthermore), time (meanwhile), and result (therefore, consequently).',
      'Apply strict semicolon + comma punctuation when linking two independent clauses.',
      'Move conjunctive adverbs flexibly to front, mid, or end position for rhythmic flow.',
    ],
    introduction:
      'To move from basic "and / but / so" sentences to crisp academic and professional writing, you need conjunctive adverbs like "however", "moreover", "meanwhile", and "nevertheless".',
    definition:
      'A conjunctive adverb is an adverb that shows the logical relationship between two independent clauses or sentences—expressing contrast, addition, sequence, emphasis, or result.',
    detailedEnglishExplanation:
      'Even though conjunctive adverbs act like transitions between two complete thoughts, grammatically they remain ADVERBS—not coordinating conjunctions (FANBOYS) and not subordinating conjunctions ("although"). Therefore, NEVER link two complete sentences with ", however," or ", moreover,"! Use either a period (". However, ...") or a semicolon ("; however, ..."). Unlike coordinating conjunctions, conjunctive adverbs can also shift inside the second clause with surrounding commas ("The plan, however, proved costly").',
    rulesAndStructures: [
      {
        ruleTitle: 'Three Valid Punctuation Patterns',
        pattern: '1) Clause 1; however, Clause 2. | 2) Clause 1. However, Clause 2. | 3) Clause 1. Subject, however, Verb.',
        explanation:
          'Two independent clauses joined with only a comma before a conjunctive adverb create a comma splice error.',
        examples: ['The budget was tight; nevertheless, quality stayed high.', 'We agreed; the timeline, however, needed adjustment.'],
      },
      {
        ruleTitle: 'Logical Categories',
        pattern: 'Contrast: however, nevertheless, nonetheless | Addition: moreover, furthermore | Time: meanwhile | Result: therefore, consequently',
        explanation:
          'Pick the exact transition that matches how Idea B relates to Idea A.',
        examples: ['Moreover, the service includes 24/7 support.', 'Meanwhile, the engineering team tested the patch.'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Basic sentence transitions with "However," and "Also," at the start of a new sentence.',
        explanation:
          'Keep things clear and error-free by finishing the first sentence with a period, then starting the next sentence with "However," + comma.',
        keyRules: [
          'Put a period before "However," and a comma right after it.',
          'Use "However," for contrast ("but") and "Therefore," for results ("so").',
        ],
        examples: ['The hotel was small. However, the rooms were spotless.', 'It rained all day. Therefore, we stayed indoors.'],
      },
      Intermediate: {
        focus: 'Semicolon linking ("; however,", "; moreover,", "; meanwhile,") and avoiding comma splices.',
        explanation:
          'Connect closely related sentences smoothly with a semicolon before the conjunctive adverb and a comma after it.',
        keyRules: [
          'Never write ", however," between two full sentences.',
          'Distinguish "moreover/furthermore" (adds another supporting argument) from "however/nevertheless" (signals contrast).',
        ],
        examples: [
          'Online classes save commute time; moreover, learners can replay lessons anytime.',
          'I prepared my notes early; meanwhile, my partner designed the slides.',
        ],
      },
      Advanced: {
        focus: 'Mid-clause placement for emphasis, register precision ("nevertheless vs nonetheless", "otherwise"), and avoiding transition overuse.',
        explanation:
          'Placing "however" right after the contrasted subject or topic emphasizes the contrast gracefully ("Our initial model failed; the revised design, however, passed every test"). Note also "otherwise" (negative condition: "Submit by noon; otherwise, the portal locks") and "instead" (replacement).',
        keyRules: [
          'Set off interrupting mid-clause conjunctive adverbs with paired commas (", however,").',
          'Note that one-syllable "thus", "then", and "hence" often skip the trailing comma when short ("She paused; then she spoke").',
        ],
        examples: [
          'Early tests looked promising; long-term trials, nevertheless, revealed minor wear.',
          'Back up your files tonight; otherwise, the system update may overwrite local drafts.',
        ],
      },
    },
    examples: ['however', 'moreover', 'nevertheless', 'meanwhile', 'consequently', 'otherwise'],
    exampleSentences: [
      {
        english: 'The course is intensive; however, every module builds logically on the previous one.',
        sentenceType: 'affirmative',
        usageContext: 'Contrast conjunctive adverb with semicolon + comma',
        highlightFocus: '; however,',
        whyCorrect: 'Properly separates two independent clauses without a comma splice.',
      },
      {
        english: 'She did not win the first prize; nevertheless, the judges praised her originality.',
        sentenceType: 'negative',
        usageContext: 'Concession / unexpected outcome',
        highlightFocus: '; nevertheless,',
        whyCorrect: 'Signals a surprising positive result after a negative fact.',
      },
      {
        english: 'Did the supplier confirm the shipment; otherwise, should we contact a backup vendor?',
        sentenceType: 'interrogative',
        usageContext: 'Conditional conjunctive adverb "otherwise" in compound question',
        highlightFocus: '; otherwise,',
        whyCorrect: 'Means "if not" cleanly between two independent clauses.',
      },
    ],
    comparisonTable: {
      columns: ['Relationship', 'Conjunctive Adverbs', 'Example Link'],
      rows: [
        ['Contrast / Concession', 'however, nevertheless, nonetheless, on the other hand', 'It was late; however, we finished the review.'],
        ['Addition', 'moreover, furthermore, in addition, besides', 'It’s affordable; moreover, it’s easy to use.'],
        ['Result / Condition', 'therefore, consequently, thus, otherwise', 'Save early; otherwise, progress may be lost.'],
      ],
    },
    realLifeUsage: [
      'Structuring persuasive business proposals, reports, and IELTS/academic essays.',
      'Polite disagreement or balanced evaluation in workplace emails ("The design looks clean; the contrast, however, could be stronger").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Conjunctive Adverb ("however") vs Coordinating/Subordinating Conjunctions ("but / although")',
        differenceSummary:
          '"But" takes a simple comma (", but"), "although" connects dependent + main clauses with no semicolon, while "however" requires a semicolon or period between two full clauses.',
        contrastExampleA: 'Conjunction: "It was expensive, but we bought it." / "Although it was expensive, we bought it."',
        contrastExampleB: 'Conjunctive Adverb: "It was expensive; however, we bought it."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'I studied all week, however, I still felt nervous.',
        correct: 'I studied all week; however, I still felt nervous.',
        why: 'A comma alone before "however" creates a comma splice; use a semicolon or period.',
      },
      {
        incorrect: 'Although the road was closed, however, we arrived on time.',
        correct: 'Although the road was closed, we arrived on time.',
        why: 'Do not combine subordinating "although" and conjunctive "however" for the same contrast.',
      },
    ],
    guidedPractice: [
      {
        id: 'm07_t09_gp1',
        instruction: 'Join these two sentences accurately using a semicolon and "moreover".',
        prompt: 'Walking saves money. It also boosts your daily energy.',
        modelAnswer: 'Walking saves money; moreover, it boosts your daily energy.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm07_t09_ex1',
        type: 'sentence_correction',
        prompt: 'Fix the punctuation error: "The café was crowded, however, the service remained fast."',
        correctAnswer: 'The café was crowded; however, the service remained fast.',
        acceptableAnswers: ['The café was crowded. However, the service remained fast.', 'The cafe was crowded; however, the service remained fast.'],
        hint: 'Use a semicolon or period before "however".',
        explanation: 'Conjunctive adverbs require a semicolon or period when connecting two full clauses.',
      },
      {
        id: 'm07_t09_ex2',
        type: 'fill_in_blank',
        prompt: 'Choose the best conjunctive adverb ("moreover", "meanwhile", or "otherwise"): "Check the departure gate now; ___, we might miss boarding."',
        correctAnswer: 'otherwise',
        hint: 'Expresses the negative consequence ("if we don’t").',
        explanation: '"Otherwise" introduces what will happen if the first action is not done.',
      },
      {
        id: 'm07_t09_ex3',
        type: 'multiple_choice',
        prompt: 'Which sentence punctuates a mid-clause conjunctive adverb accurately?',
        options: [
          'The plan was clear, the cost however was high.',
          'The plan was clear; the cost, however, was high.',
          'The plan was clear, the cost, however, was high.',
          'The plan was clear; the cost however was high.',
        ],
        correctAnswer: 'The plan was clear; the cost, however, was high.',
        hint: 'Use a semicolon between the two clauses and commas around interrupting "however".',
        explanation: 'Separates the clauses with ";" and sets off mid-clause "however" with commas.',
      },
    ],
    quiz: [
      {
        id: 'm07_t09_q1',
        question: 'Which conjunctive adverb shows two events happening at the SAME time?',
        options: ['Consequently', 'Nevertheless', 'Meanwhile', 'Furthermore'],
        correctIndex: 2,
        explanation: '"Meanwhile" indicates parallel events occurring simultaneously.',
      },
      {
        id: 'm07_t09_q2',
        question: 'Select the sentence WITHOUT a punctuation or double-connector error:',
        options: [
          'The task took longer than planned, therefore, we adjusted the deadline.',
          'Although the flight was delayed; however, everyone stayed calm.',
          'Solar panels cut monthly bills; furthermore, they lower emissions.',
          'We saved our notes, moreover, we shared them.',
        ],
        correctIndex: 2,
        explanation: 'Uses "; furthermore," cleanly between two independent clauses.',
      },
    ],
    summary:
      'Conjunctive adverbs link independent clauses by logic (contrast, addition, time, result) and always require a period or semicolon before them.',
  }),

  // 10. Comparative and Superlative Adverbs
  buildGrammarLesson({
    id: 'en_gram_m07_t10',
    title: 'Comparative and Superlative Adverbs',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Form comparative and superlative adverbs accurately using "more / most" for -ly adverbs and "-er / -est" for short flat adverbs.',
      'Master irregular adverb comparisons (well/better/best, badly/worse/worst, far/farther/farthest, little/less/least, much/more/most).',
      'Use "(not) as + adverb + as" and "the + comparative, the + comparative" naturally.',
    ],
    introduction:
      'Just like adjectives, adverbs let us compare HOW actions happen: "She speaks more clearly now," "He arrived earlier," or "Who ran the fastest?"',
    definition:
      'Comparative adverbs compare how two actions occur ("more carefully than", "faster than"), while superlative adverbs identify the highest or lowest degree among three or more actions ("most efficiently", "the fastest").',
    detailedEnglishExplanation:
      'Form adverb degrees by structure: (1) All adverbs ending in -ly ALWAYS use "more / less" and "most / least" (clearly -> more clearly -> most clearly; NEVER "clearlier"). (2) Short one-syllable flat adverbs without -ly ("fast, hard, soon, late, early" — exception: early -> earlier -> earliest) take "-er" and "-est" (faster, harder, sooner). (3) Learn the core irregulars: well -> better -> best; badly -> worse -> worst; little -> less -> least; much -> more -> most.',
    rulesAndStructures: [
      {
        ruleTitle: '-ly Adverbs vs Short Flat Adverbs',
        pattern: '-ly Adverbs: more/less + adv + than / (the) most/least + adv | Short Adverbs (fast, hard, late, soon, early): -er / -est',
        explanation:
          'Note that unlike superlative adjectives, superlative adverbs often appear without "the" in casual speech ("Who works hardest?"), though "the" is always acceptable ("the fastest").',
        examples: ['more fluently than before', 'arrived earlier than expected', 'works the hardest'],
      },
      {
        ruleTitle: 'Irregular Adverb Comparisons',
        pattern: 'well -> better -> best | badly -> worse -> worst | much -> more -> most | little -> less -> least',
        explanation:
          'Never say "more well", "gooder", or "badder".',
        examples: ['She writes better when she outlines first.', 'Traffic moves worst on Friday evenings.'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Comparing actions with "more + -ly adverb + than", "faster/harder than", and "better than".',
        explanation:
          'If the adverb ends in -ly ("slowly, clearly, quietly"), always put "more" in front—never add -er!',
        keyRules: [
          'Say "more slowly" (NOT "slowlier") and "better" (NOT "more well").',
          'Say "faster than" (NOT "more fastly").',
        ],
        examples: ['Could you speak more slowly, please?', 'My new laptop starts up faster than my old one.'],
      },
      Intermediate: {
        focus: 'Equal comparisons ("as + adverb + as") and intensifiers ("far / much + comparative adverb").',
        explanation:
          'Compare two actions as equal or unequal with "as + base adverb + as" ("She doesn’t drive as fast as she used to"), and strengthen comparatives with "much / far / significantly" ("He explained it much more clearly").',
        keyRules: [
          'Use base adverb inside "as ... as" ("as carefully as", NOT "as more carefully as").',
          'Never intensify comparative adverbs with "very"—use "much" or "far".',
        ],
        examples: [
          'With practice, you will understand native speakers far more easily.',
          'He didn’t perform as well as he had hoped.',
        ],
      },
      Advanced: {
        focus: 'Proportional comparisons ("the more ..., the more ...") and formal "most" meaning "very".',
        explanation:
          'Build balanced cause-effect statements using "the + comparative adverb..., the + comparative adverb..." ("The sooner we start, the more smoothly the event will run"). Also notice that "most + -ly adverb" without "the" can mean "very/extremely" ("She treated us most generously").',
        keyRules: [
          'Use "the + comparative" in both halves of proportional comparisons ("The harder you practice, the more naturally you speak").',
          'Avoid dangling comparisons—complete or imply the second standard clearly ("faster than yesterday", not vague "faster" when unanchored).',
        ],
        examples: [
          'The more consistently you review, the more effortlessly you recall words.',
          'The host welcomed every guest most warmly.',
        ],
      },
    },
    examples: ['more clearly', 'faster than', 'earlier', 'better than', 'most efficiently', 'as smoothly as'],
    exampleSentences: [
      {
        english: 'She spoke more confidently during her second presentation than her first.',
        sentenceType: 'affirmative',
        usageContext: '-ly comparative adverb + than',
        highlightFocus: 'more confidently ... than',
        whyCorrect: 'Uses "more" before -ly adverb "confidently" without adding -er.',
      },
      {
        english: 'Our old printer does not work as quietly as the new model.',
        sentenceType: 'negative',
        usageContext: 'Negative equality adverb comparison',
        highlightFocus: 'as quietly as',
        whyCorrect: 'Keeps base adverb "quietly" inside "as ... as".',
      },
      {
        english: 'Which route gets us downtown the fastest during rush hour?',
        sentenceType: 'interrogative',
        usageContext: 'Short flat superlative adverb in question',
        highlightFocus: 'the fastest',
        whyCorrect: 'One-syllable flat adverb "fast" takes "-est".',
      },
    ],
    realLifeUsage: [
      'Tracking personal progress ("I read much faster and speak more naturally than last year").',
      'Giving polite requests ("Could you speak a bit more slowly?").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Early (Adverb ending in -ly that still takes -er/-est)',
        differenceSummary:
          'Almost all -ly adverbs take "more/most" (slowly -> more slowly), EXCEPT "early", which is not formed from an adjective + -ly and becomes "earlier / earliest".',
        contrastExampleA: 'Standard -ly: "more clearly", "more carefully"',
        contrastExampleB: 'Exception ("early"): "He arrived earlier than expected." (NOT "more early")',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Please drive more slowlier on wet streets.',
        correct: 'Please drive more slowly on wet streets.',
        why: '-ly adverbs use "more" alone without "-er".',
      },
      {
        incorrect: 'He speaks English more well than he did a year ago.',
        correct: 'He speaks English better than he did a year ago.',
        why: 'The comparative of "well" is always "better".',
      },
    ],
    guidedPractice: [
      {
        id: 'm07_t10_gp1',
        instruction: 'Supply the correct comparative or superlative form of the adverb in parentheses.',
        prompt: '1) Could you type (carefully)?  2) Of all the runners, Maya finished (fast).',
        modelAnswer: '1) more carefully  2) (the) fastest',
      },
    ],
    interactiveExercises: [
      {
        id: 'm07_t10_ex1',
        type: 'fill_in_blank',
        prompt: 'Complete with the comparative of "early": "The technician arrived ___ than scheduled."',
        correctAnswer: 'earlier',
        hint: '"Early" changes -y to -ier (not "more early").',
        explanation: '"Early" takes -ier / -iest even though it ends in -ly.',
      },
      {
        id: 'm07_t10_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the error: "My sister cooks much more well than I do."',
        correctAnswer: 'My sister cooks much better than I do.',
        acceptableAnswers: ['My sister cooks much better than I do'],
        hint: 'Replace "more well" with the irregular comparative of "well".',
        explanation: '"Better" is the comparative form of "well".',
      },
      {
        id: 'm07_t10_ex3',
        type: 'multiple_choice',
        prompt: 'Which sentence uses a comparative adverb accurately?',
        options: [
          'He answered the questions quicklier than anyone else.',
          'He answered the questions as quickly than anyone else.',
          'He answered the questions more quickly than anyone else.',
          'He answered the questions very more quickly than anyone else.',
        ],
        correctAnswer: 'He answered the questions more quickly than anyone else.',
        hint: '-ly adverbs take "more ... than".',
        explanation: 'Combines "more" + "-ly adverb" + "than" cleanly.',
      },
    ],
    quiz: [
      {
        id: 'm07_t10_q1',
        question: 'Select the accurate superlative adverb sentence:',
        options: [
          'Our branch performed the most bad last quarter.',
          'She explained the rule clearliest.',
          'Out of the three trainees, Bilal progressed the most steadily.',
          'He works more hardest when there is a deadline.',
        ],
        correctIndex: 2,
        explanation: '"The most steadily" uses "the most" cleanly with an -ly adverb.',
      },
      {
        id: 'm07_t10_q2',
        question: 'Complete the proportional comparison: "The more carefully you proofread, ___ mistakes you leave behind."',
        options: ['the least', 'the fewer', 'fewer', 'the lesser'],
        correctIndex: 1,
        explanation: '"The + comparative ... , the + comparative ..." pairs with countable "fewer mistakes".',
      },
    ],
    summary:
      'Use "more/most" with -ly adverbs, "-er/-est" with short flat adverbs (fast, hard, early), and irregulars like better/best and worse/worst.',
  }),

  // 11. Position of Adverbs in Sentences
  buildGrammarLesson({
    id: 'en_gram_m07_t11',
    title: 'Position of Adverbs in Sentences',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 15,
    learningObjectives: [
      'Place adverbs accurately across the three sentence positions: Front, Mid, and End.',
      'Apply the royal MPT order (Manner -> Place -> Time) when multiple adverbs appear at the end of a clause.',
      'See how moving focusing adverbs like "only", "even", and "just" dramatically changes sentence meaning.',
    ],
    introduction:
      'Where you drop a single word like "only" changes the entire story! Compare "Only Ali saw Sara" vs "Ali saw only Sara" vs "Ali only saw Sara (didn’t speak to her)".',
    definition:
      'Adverb placement refers to the grammatical slots—Front (before subject), Mid (around main/auxiliary verb), and End (after verb/object)—and the standard order when multiple adverbs appear together.',
    detailedEnglishExplanation:
      'Three core rules organize English adverb placement: (1) NEVER place an adverb between a transitive verb and its direct object ("I like coffee very much", NOT "I like very much coffee"). (2) When Manner, Place, and Time stack at the END of a sentence, order them M -> P -> T ("She sang beautifully at the concert last night"). Exception: after movement verbs like "go, come, arrive", Place precedes Manner ("She arrived home safely"). (3) Focusing adverbs ("only, even, just, also") go right BEFORE the word or phrase they highlight for maximum clarity.',
    rulesAndStructures: [
      {
        ruleTitle: 'The Three Positions',
        pattern: 'Front: [Comment/Time], S + V | Mid: S + (be + Adv) OR (Adv + V) OR (Aux1 + Adv + V) | End: S + V + O + M + P + T',
        explanation:
          'Check auxiliary count in mid-position: if there are two auxiliaries ("will have been"), put the adverb after the FIRST auxiliary ("will probably have finished").',
        examples: ['Fortunately, nobody was hurt.', 'She has probably left.', 'He spoke calmly in the hall yesterday.'],
      },
      {
        ruleTitle: 'Focusing Adverbs Change Meaning',
        pattern: 'Place "only / even / just" directly BEFORE the word it restricts.',
        explanation:
          'Shifting "only" alters who, what, or when is restricted.',
        examples: ['Only I read the note. (no one else)', 'I read only the note. (nothing else)'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Avoiding the "Verb + Adverb + Object" split and ordering Place before Time at the end.',
        explanation:
          'Always keep the verb and its object next to each other ("She speaks English well", "I read books often"), and put Place before Time ("at school today", NOT "today at school").',
        keyRules: [
          'Say "I enjoyed the trip very much" (NOT "I enjoyed very much the trip").',
          'Put Place before Time at the end ("We met at the café yesterday").',
        ],
        examples: ['He speaks Urdu and English fluently.', 'They arrived at the airport early.'],
      },
      Intermediate: {
        focus: 'Full Manner -> Place -> Time (MPT) sequence and mid-position with compound verbs.',
        explanation:
          'Practice stacking three adverbials cleanly at the end: Manner ("quietly") -> Place ("in the library") -> Time ("all afternoon"). With movement verbs ("walk, travel, return"), put Place right after the verb ("We walked downtown slowly").',
        keyRules: [
          'Standard MPT: "The choir performed wonderfully at the hall last night."',
          'Movement verb exception: "He walked home quietly after work."',
        ],
        examples: [
          'They worked steadily in the lab until midnight.',
          'The train will probably arrive ten minutes early.',
        ],
      },
      Advanced: {
        focus: 'Precision with focusing adverbs ("only, merely, solely, even") and negative/emphatic mid-position.',
        explanation:
          'In casual speech, people routinely place "only" before the verb ("I only bought two books"), relying on voice stress. In formal or legal writing, place "only" directly before the exact phrase it limits ("I bought only two books") to eliminate ambiguity.',
        keyRules: [
          'Place "only" right before the restricted element in careful writing ("She attends meetings only on Tuesdays").',
          'In negative clauses with "probably/certainly", put the adverb BEFORE negative contractions ("She probably won’t agree"), though AFTER "will" ("She will probably agree").',
        ],
        examples: [
          'The pass grants access only to authorized staff. (exact focus)',
          'We certainly won’t miss the early session tomorrow.',
        ],
      },
    },
    examples: ['Manner -> Place -> Time', 'after first auxiliary', 'before negative contraction', 'only + focused phrase', 'Front comment adverb', 'go + Place + Manner'],
    exampleSentences: [
      {
        english: 'The students practiced patiently in the auditorium before the ceremony.',
        sentenceType: 'affirmative',
        usageContext: 'Full Manner -> Place -> Time sequence',
        highlightFocus: 'patiently (M) ... in the auditorium (P) ... before the ceremony (T)',
        whyCorrect: 'Follows exact MPT order smoothly at the end of the clause.',
      },
      {
        english: 'Our flight probably will not depart on time because of heavy fog.',
        sentenceType: 'negative',
        usageContext: 'Certainty adverb before negative auxiliary',
        highlightFocus: 'probably will not',
        whyCorrect: 'Sits before negative "will not / won’t" cleanly.',
      },
      {
        english: 'Did she read only the summary, or did she inspect the whole report?',
        sentenceType: 'interrogative',
        usageContext: 'Focusing adverb "only" directly before restricted noun phrase',
        highlightFocus: 'only the summary',
        whyCorrect: 'Clarifies unequivocally that "only" limits "the summary".',
      },
    ],
    comparisonTable: {
      columns: ['Placement of "only"', 'Exact Sentence', 'Resulting Meaning'],
      rows: [
        ['Before Subject', 'Only Tariq emailed the client.', 'Nobody else sent the email.'],
        ['Before Verb', 'Tariq only emailed the client.', 'He emailed (did not call or visit).'],
        ['Before Object', 'Tariq emailed only the client.', 'He emailed nobody else besides the client.'],
      ],
    },
    realLifeUsage: [
      'Avoiding misunderstandings in workplace emails by putting "only" and "just" in the exact spot.',
      'Describing events smoothly with natural Manner–Place–Time flow.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Standard MPT vs Movement Verbs',
        differenceSummary:
          'Most verbs take Manner -> Place -> Time; verbs of motion ("go, come, walk, arrive") usually put Place before Manner because destination completes the motion verb.',
        contrastExampleA: 'Standard: "She waited calmly (M) at the gate (P) for an hour (T)."',
        contrastExampleB: 'Motion: "She walked to the gate (P) calmly (M) at noon (T)."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'I like very much classical music.',
        correct: 'I like classical music very much.',
        why: 'Never insert an adverb of degree/manner between a verb and its direct object.',
      },
      {
        incorrect: 'They played yesterday at the stadium brilliantly.',
        correct: 'They played brilliantly at the stadium yesterday.',
        why: 'Follow Manner -> Place -> Time order at the end of a sentence.',
      },
    ],
    guidedPractice: [
      {
        id: 'm07_t11_gp1',
        instruction: 'Reorder the end adverbials into Manner -> Place -> Time.',
        prompt: 'She spoke (for ten minutes / clearly / on stage).',
        modelAnswer: 'She spoke clearly on stage for ten minutes.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm07_t11_ex1',
        type: 'reorder_words',
        prompt: 'Arrange naturally: "worked / in the garden / hard / all morning / they"',
        correctAnswer: 'They worked hard in the garden all morning.',
        acceptableAnswers: ['They worked hard in the garden all morning', 'they worked hard in the garden all morning'],
        hint: 'Subject + Verb + Manner + Place + Time.',
        explanation: 'Follows MPT: "hard" (Manner) -> "in the garden" (Place) -> "all morning" (Time).',
      },
      {
        id: 'm07_t11_ex2',
        type: 'multiple_choice',
        prompt: 'Which sentence clearly means "She lent money to Sam and to NOBODY else"?',
        options: [
          'Only she lent money to Sam.',
          'She only lent money to Sam.',
          'She lent only money to Sam.',
          'She lent money only to Sam.',
        ],
        correctAnswer: 'She lent money only to Sam.',
        hint: 'Place "only" right before "to Sam".',
        explanation: 'Putting "only" immediately before "to Sam" restricts the recipient precisely.',
      },
      {
        id: 'm07_t11_ex3',
        type: 'sentence_correction',
        prompt: 'Fix the word order: "He hasn’t probably checked his messages yet."',
        correctAnswer: 'He probably hasn’t checked his messages yet.',
        acceptableAnswers: ['He probably has not checked his messages yet.', 'He probably hasn’t checked his messages yet'],
        hint: 'Put "probably" BEFORE negative contractions like "hasn’t".',
        explanation: 'Adverbs of certainty like "probably" and "definitely" go before negative auxiliaries.',
      },
    ],
    quiz: [
      {
        id: 'm07_t11_q1',
        question: 'Choose the sentence with natural English word order:',
        options: [
          'We enjoyed very much the hospitality.',
          'The package will have probably arrived by noon.',
          'The package will probably have arrived by noon.',
          'She went yesterday to the market.',
        ],
        correctIndex: 2,
        explanation: 'With two or more auxiliaries ("will have"), place the adverb right after the FIRST auxiliary ("will probably have").',
      },
      {
        id: 'm07_t11_q2',
        question: 'In "Only two buses run after midnight", what does "only" modify?',
        options: ['run', 'after midnight', 'two buses', 'midnight'],
        correctIndex: 2,
        explanation: '"Only" directly precedes and limits the quantity "two buses".',
      },
    ],
    summary:
      'Keep verbs and objects unsplit, follow Manner -> Place -> Time at the end, put adverbs after the first auxiliary, and place focusing adverbs directly before their target.',
  }),

  // 12. Negative Adverbs and Inversion
  buildGrammarLesson({
    id: 'en_gram_m07_t12',
    title: 'Negative Adverbs and Inversion',
    difficultyLevel: 'Advanced',
    cefrReference: 'C1-C2',
    estimatedStudyTimeMinutes: 15,
    learningObjectives: [
      'Recognize negative and restrictive adverbs (never, rarely, seldom, hardly, scarcely, little, not only, no sooner, under no circumstances).',
      'Apply subject–auxiliary inversion accurately when a negative or restrictive adverb opens a clause.',
      'Keep "not until" and "only after/when/if" inversion in the MAIN clause rather than the first subordinate clause.',
    ],
    introduction:
      '"Never have I seen such teamwork!" Putting a negative adverb at the start of a sentence gives formal speeches, stories, and essays dramatic punch—if you remember to invert the verb.',
    definition:
      'Negative inversion occurs when a negative or restrictive adverbial moves to the front of a sentence for emphasis, forcing the auxiliary verb to move BEFORE the subject (question-style order without a question mark).',
    detailedEnglishExplanation:
      'Normal order places the subject first: "I have never seen such clarity." When you move "Never" to the front for emphasis, invert the auxiliary and subject: "Never have I seen such clarity." If there is no auxiliary ("She rarely complains"), insert "do / does / did" ("Rarely does she complain"). Watch out for multi-word openers like "Only after", "Only when", and "Not until": the inversion happens in the SECOND (main) clause, NOT inside the "after/when/until" clause itself!',
    rulesAndStructures: [
      {
        ruleTitle: 'Core Negative Inversion Formula',
        pattern: 'Negative/Restrictive Adverb + Auxiliary (do/does/did/have/had/can/will/be) + Subject + Main Verb',
        explanation:
          'Invert just like a question, even though the sentence ends with a period.',
        examples: ['Seldom do we see prices drop.', 'Under no circumstances should you share your password.'],
      },
      {
        ruleTitle: 'Time Pairings & Delayed Inversion Rule',
        pattern: 'No sooner + had + S + V3 ... than ... | Hardly/Scarcely + had + S + V3 ... when ... | Not until [clause] + Aux + S + V',
        explanation:
          'Match "No sooner" with "than" (not "when"), and "Hardly/Scarcely" with "when". With "Not until" and "Only after", invert the MAIN clause.',
        examples: ['No sooner had we left than it rained.', 'Not until I read the email did I understand.'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Understanding basic negative adverbs in normal position ("never, rarely, hardly") without double negatives.',
        explanation:
          'At Beginner level, focus on using "rarely, seldom, never, hardly" inside normal subject-first sentences ("I have never seen that movie").',
        keyRules: [
          'Use "never" and "hardly" with positive verbs ("She hardly ever misses class").',
          'Recognize formal openers like "Never have I..." when reading stories or listening.',
        ],
        examples: ['I have never visited Istanbul.', 'He rarely eats dessert.'],
      },
      Intermediate: {
        focus: 'Simple inversion with "Never", "Rarely", "Seldom", and "Not only ... but also".',
        explanation:
          'Practice turning normal sentences into emphatic ones by bringing "Never", "Rarely", or "Not only" to the front and inserting "do/does/did" or moving "have/can".',
        keyRules: [
          'Remember to drop the -s or past -ed from the main verb when inserting "does/did" ("Rarely did he arrive late", NOT "did he arrived").',
          'In "Not only...", invert the first clause: "Not only did she write the song, she also sang it."',
        ],
        examples: [
          'Never have I heard a clearer explanation.',
          'Not only does this app save time, but it also tracks mistakes.',
        ],
      },
      Advanced: {
        focus: 'Complex patterns: "No sooner... than", "Hardly... when", "Little did...", "Under no circumstances", and "Not until / Only after".',
        explanation:
          'Master the delayed inversion rule: in "Only when the alarm rang did everyone exit", "Only when the alarm rang" is a subordinate clause (no inversion!), so the main clause ("did everyone exit") takes the inversion. Similarly, "Not until Friday will the results be posted."',
        keyRules: [
          'Pair "No sooner... than" and "Hardly/Scarcely... when" accurately.',
          'Never invert inside the subordinate clause after "Not until" or "Only after/when/if".',
        ],
        examples: [
          'Not until the final paragraph did the author reveal the twist.',
          'Little did we realize how quickly the weather would turn.',
        ],
      },
    },
    examples: ['Never have I', 'Rarely does', 'Not only did', 'No sooner had ... than', 'Under no circumstances', 'Not until ... did'],
    exampleSentences: [
      {
        english: 'Rarely have I met someone who explains complex grammar so clearly.',
        sentenceType: 'affirmative',
        usageContext: 'Fronted restrictive adverb with "have" inversion',
        highlightFocus: 'Rarely have I met',
        whyCorrect: 'Places "have" before subject "I" after fronted "Rarely".',
      },
      {
        english: 'Under no circumstances should visitors open the emergency door.',
        sentenceType: 'negative',
        usageContext: 'Formal prohibition with modal inversion',
        highlightFocus: 'Under no circumstances should visitors',
        whyCorrect: 'Inverts modal "should" before "visitors" for strict formal emphasis.',
      },
      {
        english: 'Not only did they finish the audit early, but they also cut expenses—didn’t they?',
        sentenceType: 'interrogative',
        usageContext: 'Inverted "Not only" clause followed by confirmation tag',
        highlightFocus: 'Not only did they finish',
        whyCorrect: 'Inserts "did" before "they" and keeps base verb "finish".',
      },
    ],
    realLifeUsage: [
      'Writing strong persuasive introductions, formal policies ("At no time may data be shared..."), and speeches.',
      'Achieving top C1–C2 sentence variety in essays and executive summaries.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Normal Word Order vs Inverted Emphasis',
        differenceSummary:
          'Normal order is best for everyday neutral conversation; negative inversion adds formal authority, surprise, or dramatic contrast.',
        contrastExampleA: 'Neutral: "We had no sooner sat down than the phone rang."',
        contrastExampleB: 'Emphatic (C1): "No sooner had we sat down than the phone rang."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Never I have seen such an organized workspace.',
        correct: 'Never have I seen such an organized workspace.',
        why: 'Fronted negative adverbs require auxiliary-subject inversion ("have I").',
      },
      {
        incorrect: 'No sooner had he arrived when the meeting began.',
        correct: 'No sooner had he arrived than the meeting began.',
        why: '"No sooner" always pairs with "than", while "Hardly/Scarcely" pairs with "when".',
      },
    ],
    guidedPractice: [
      {
        id: 'm07_t12_gp1',
        instruction: 'Rewrite beginning with the negative adverbial in brackets.',
        prompt: 'She seldom takes a day off. [Seldom ...]',
        modelAnswer: 'Seldom does she take a day off.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm07_t12_ex1',
        type: 'fill_in_blank',
        prompt: 'Complete the pairing: "No sooner had we boarded the train ___ it began to snow."',
        correctAnswer: 'than',
        hint: '"No sooner" pairs with a comparison word, not "when".',
        explanation: 'Always pair "No sooner... than" (whereas "Hardly... when").',
      },
      {
        id: 'm07_t12_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the inversion error: "Not until the lights went out we noticed the candle."',
        correctAnswer: 'Not until the lights went out did we notice the candle.',
        acceptableAnswers: ['Not until the lights went out did we notice the candle'],
        hint: 'Invert the MAIN clause after "Not until...".',
        explanation: '"Not until + clause" triggers "did we notice" in the main clause.',
      },
      {
        id: 'm07_t12_ex3',
        type: 'multiple_choice',
        prompt: 'Choose the sentence with accurate negative inversion:',
        options: [
          'Little he knew what awaited him.',
          'Rarely she visits her hometown.',
          'At no time did the staff leave the desk unattended.',
          'Only after did the rain stop we walked outside.',
        ],
        correctAnswer: 'At no time did the staff leave the desk unattended.',
        hint: 'Look for proper "Aux + Subject + Base Verb" order.',
        explanation: '"At no time did the staff leave..." inverts "did" before "the staff" and keeps base verb "leave".',
      },
    ],
    quiz: [
      {
        id: 'm07_t12_q1',
        question: 'Select the accurate transformation of "We have rarely seen such high turnout":',
        options: [
          'Rarely we have seen such high turnout.',
          'Rarely did we have seen such high turnout.',
          'Rarely have we seen such high turnout.',
          'Rarely saw we such high turnout.',
        ],
        correctIndex: 2,
        explanation: 'Move existing auxiliary "have" directly before subject "we".',
      },
      {
        id: 'm07_t12_q2',
        question: 'Which sentence correctly handles "Only when..."?',
        options: [
          'Only when did the bell ring everyone stood up.',
          'Only when the bell rang did everyone stand up.',
          'Only when the bell rang everyone did stand up.',
          'Only when the bell did ring stood everyone up.',
        ],
        correctIndex: 1,
        explanation: 'Keep normal order inside "when the bell rang", and invert the main clause ("did everyone stand up").',
      },
    ],
    summary:
      'When negative or restrictive adverbials open a sentence, invert auxiliary and subject—and delay inversion to the main clause after "Not until / Only when".',
  }),

  // 13. Common Mistakes with Adverbs
  buildGrammarLesson({
    id: 'en_gram_m07_t13',
    title: 'Common Mistakes with Adverbs',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Fix the top learner errors with adverbs: splitting verb + object, double negatives, and confusing -ly pairs.',
      'Distinguish tricky pairs: hard vs hardly, late vs lately, near vs nearly, high vs highly, most vs mostly.',
      'Replace "very" + verb mistakes ("I very like it" -> "I like it very much") and avoid "too" for positive emphasis.',
    ],
    introduction:
      'Small slips like "I very like English", "She works hardly", or "He came lately" can accidentally say the opposite of what you mean. Let’s fix every high-frequency adverb trap.',
    definition:
      'Common adverb mistakes fall into four patterns: wrong word form (adjective vs adverb), unrelated -ly pairs (hard/hardly), wrong placement (splitting verb + object), and "very" modifying verbs directly.',
    detailedEnglishExplanation:
      'Check these five recurring errors: (1) NEVER use bare "very" directly before a verb ("I very enjoy it" -> "I enjoy it very much" or "I really enjoy it"). (2) Keep "-ly" lookalikes straight: "hard" = with effort, "hardly" = almost not; "late" = after expected time, "lately" = recently; "near" = close in space, "nearly" = almost. (3) Never add -s to "always, sometimes" or drop -s from "sometimes" when meaning occasionally ("sometime" = at an unspecified point). (4) Never combine negative adverbs ("hardly, barely, seldom, never") with "not". (5) Keep verb + object unsplit.',
    rulesAndStructures: [
      {
        ruleTitle: 'Verb Intensity Rule (Never Bare "Very + Verb")',
        pattern: 'Subject + really + Verb | OR | Subject + Verb + Object + very much (NEVER "very + Verb")',
        explanation:
          '"Very" modifies adjectives and adverbs—never ordinary verbs directly.',
        examples: ['I really appreciate your help.', 'We enjoyed the concert very much.'],
      },
      {
        ruleTitle: 'Unrelated -ly Meaning Pairs',
        pattern: 'hard (effort) vs hardly (almost none) | late (tardy) vs lately (recently) | near (close) vs nearly (almost)',
        explanation:
          'Adding -ly to these short words creates a completely new meaning.',
        examples: ['She studies hard.', 'I can hardly hear you.', 'Have you seen him lately?'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Fixing "very + verb", "good vs well", and "sometime vs sometimes".',
        explanation:
          'Remember: say "I like it very much" (never "I very like it"), and keep the final -s on "sometimes" when you mean "occasionally".',
        keyRules: [
          'Say "I really like tea" or "I like tea very much".',
          '"Sometimes" (with -s) = occasionally; "sometime" (no -s) = one unknown day in the future ("Let’s meet sometime").',
        ],
        examples: ['We really enjoyed the tour.', 'Sometimes I study at the café.'],
      },
      Intermediate: {
        focus: 'High-stakes pairs: hard/hardly, late/lately, near/nearly, most/mostly, high/highly.',
        explanation:
          'Saying "He works hardly" actually insults him—it means he does almost NO work! Always check whether you mean physical degree ("work hard, jump high, arrive late") or abstract meaning ("hardly any, highly respected, lately").',
        keyRules: [
          'Avoid double negatives with "hardly / barely / scarcely" ("I have hardly any money", NOT "haven’t hardly any").',
          '"Mostly" = mainly ("The guests were mostly students"); "most" = majority or superlative.',
        ],
        examples: [
          'She has been practicing a lot lately, and she works hard.',
          'The report is mostly complete; we nearly finished the charts.',
        ],
      },
      Advanced: {
        focus: 'Dangling sentence adverbs ("Hopefully"), "literally" misuse, and comma splices with transitions.',
        explanation:
          'Watch out for comma splices with "however/therefore/moreover", and distinguish "literally" (actually true word-for-word, not metaphorical) and "virtually" (almost completely). Also avoid redundant pairs like "revert back", "repeat again", or "seldom ever".',
        keyRules: [
          'Use "seldom" or "rarely" alone rather than redundant "seldom ever" in formal writing.',
          'Reserve "literally" for factual non-metaphorical statements in formal prose.',
        ],
        examples: [
          'Could you repeat that question? (NOT "repeat again")',
          'The attendees were mostly engineers; however, several designers joined too.',
        ],
      },
    },
    examples: ['very much', 'hard vs hardly', 'late vs lately', 'near vs nearly', 'sometimes vs sometime', 'mostly'],
    exampleSentences: [
      {
        english: 'We enjoyed the documentary very much and talked about it afterward.',
        sentenceType: 'affirmative',
        usageContext: 'Correct placement of "very much" after object',
        highlightFocus: 'very much',
        whyCorrect: 'Never puts bare "very" before "enjoyed".',
      },
      {
        english: 'He did not arrive late today, though he had been working late lately.',
        sentenceType: 'negative',
        usageContext: 'Contrasting "late" (after time) and "lately" (recently)',
        highlightFocus: 'late ... lately',
        whyCorrect: 'Uses both forms with their exact distinct meanings.',
      },
      {
        english: 'Can you hardly hear me, or is my microphone working well?',
        sentenceType: 'interrogative',
        usageContext: '"Hardly" without double negative + "well" after action verb',
        highlightFocus: 'hardly ... well',
        whyCorrect: 'No extra "not" before "hardly", and "well" modifies "working".',
      },
    ],
    comparisonTable: {
      columns: ['Short Form', 'Short Meaning', '-ly Partner & Completely Different Meaning'],
      rows: [
        ['hard', 'with great effort ("work hard")', 'hardly = almost not ("hardly slept")'],
        ['late', 'after expected time ("arrived late")', 'lately = recently ("busy lately")'],
        ['near', 'close in space ("live near here")', 'nearly = almost ("nearly done")'],
      ],
    },
    realLifeUsage: [
      'Self-checking spoken fluency and emails for meaning reversals ("hard vs hardly").',
      'Avoiding unnatural "I very like..." patterns in daily conversation.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Sometimes vs Sometime vs Some Time',
        differenceSummary:
          '"Sometimes" = occasionally (frequency); "sometime" = at an unspecified point (usually future); "some time" (two words) = a period/duration of time.',
        contrastExampleA: 'Frequency: "Sometimes we walk to class."',
        contrastExampleB: 'Point / Duration: "Call me sometime next week." / "It takes some time to master."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'I very like learning new idioms.',
        correct: 'I really like learning new idioms. (or: I like learning new idioms very much.)',
        why: '"Very" cannot modify a verb directly without "much".',
      },
      {
        incorrect: 'There wasn’t hardly any coffee left in the pot.',
        correct: 'There was hardly any coffee left in the pot.',
        why: '"Hardly" already carries negative force; pairing it with "wasn’t" creates a double negative.',
      },
    ],
    guidedPractice: [
      {
        id: 'm07_t13_gp1',
        instruction: 'Correct both adverb errors in the sentence.',
        prompt: 'I very enjoyed the movie, though I couldn’t hardly see the screen.',
        modelAnswer: 'I really enjoyed the movie (or enjoyed the movie very much), though I could hardly see the screen.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm07_t13_ex1',
        type: 'fill_in_blank',
        prompt: 'Choose "hard" or "hardly": "Because the room was noisy, I could ___ hear the speaker."',
        correctAnswer: 'hardly',
        hint: 'Means "almost not".',
        explanation: '"Hardly" expresses near-zero ability ("almost couldn’t hear").',
      },
      {
        id: 'm07_t13_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the sentence: "She very respects her mentors."',
        correctAnswer: 'She really respects her mentors.',
        acceptableAnswers: ['She respects her mentors very much.', 'She greatly respects her mentors.', 'She really respects her mentors'],
        hint: 'Replace bare "very" before a verb with "really", "greatly", or "... very much".',
        explanation: '"Very" alone modifies adjectives/adverbs, not action or mental verbs.',
      },
      {
        id: 'm07_t13_ex3',
        type: 'multiple_choice',
        prompt: 'Which sentence uses "lately" or "late" accurately?',
        options: [
          'The flight landed lately because of fog.',
          'Have you read any good books late?',
          'We have been practicing speaking a lot lately.',
          'Don’t stay up lately on weekdays.',
        ],
        correctAnswer: 'We have been practicing speaking a lot lately.',
        hint: '"Lately" means "recently" and pairs often with Present Perfect.',
        explanation: '"Lately" = in recent days/weeks; "late" = after the expected time.',
      },
    ],
    quiz: [
      {
        id: 'm07_t13_q1',
        question: 'Which sentence is completely error-free?',
        options: [
          'I haven’t hardly finished packing yet.',
          'He always works hardly before exams.',
          'Let’s catch up over coffee sometime next week.',
          'The visitors were most from Canada.',
        ],
        correctIndex: 2,
        explanation: '"Sometime next week" means an unspecified point in the future; A has a double negative, B uses "hardly" instead of "hard", and D needs "mostly".',
      },
      {
        id: 'm07_t13_q2',
        question: 'Select the correct word: "The author is ___ respected in the medical community."',
        options: ['high', 'highly', 'near', 'hardly'],
        correctIndex: 1,
        explanation: '"Highly" means "to a great degree/very favorably" ("highly respected").',
      },
    ],
    summary:
      'Avoid "very + verb", double negatives with "hardly", verb–object splits, and false friends like hard/hardly, late/lately, and near/nearly.',
  }),
];
