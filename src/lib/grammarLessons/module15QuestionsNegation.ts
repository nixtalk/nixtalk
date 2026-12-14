import { AcademyLessonContentSchema } from '../../types/englishAcademy';
import { buildGrammarLesson } from './lessonBuilder';

export const MODULE_15_LESSONS: AcademyLessonContentSchema[] = [
  buildGrammarLesson({
    id: 'en_gram_m15_t01',
    title: 'Yes/No Questions',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 12,
    learningObjectives: [
      'Form grammatically accurate Yes/No questions across "be", modals, perfect tenses, and simple tenses.',
      'Apply subject–auxiliary inversion or insert "do/does/did" when no auxiliary is present.',
      'Return the verb to its base form (V1) immediately after "do/does/did".',
    ],
    introduction:
      'In everyday conversation, Yes/No questions check facts, confirm plans, and make polite offers ("Are you ready?", "Did you eat?", "Can I help?"). Mastering one golden word-order rule unlocks almost every Yes/No question in English.',
    definition:
      'Yes/No questions are closed questions designed to be answered with "yes" or "no", formed by placing the first auxiliary verb (or main verb "be") before the subject, or by inserting "do/does/did" before the subject when a simple verb stands alone.',
    detailedEnglishExplanation:
      'English uses two simple mechanisms to build Yes/No questions. (1) INVERSION: Whenever a sentence already contains "be" (am/is/are/was/were), a modal ("can, should, will, must"), or perfect "have/has/had" + V3, simply move that first auxiliary in front of the subject ("She is working" -> "Is she working?"; "They have arrived" -> "Have they arrived?"). (2) DO-SUPPORT: Whenever a present simple or past simple sentence has an ordinary main verb with no auxiliary ("You like tea", "He went home"), insert "Do / Does / Did" before the subject and reset the main verb to base V1 ("Do you like tea?", "Did he go home?").',
    rulesAndStructures: [
      {
        ruleTitle: 'Rule 1 — Invert Existing Auxiliary or "Be"',
        pattern: 'Auxiliary / Be + Subject + Remaining Verb(s) + ...?',
        explanation:
          'Only the FIRST helping verb moves before the subject; all other verb parts stay after the subject.',
        examples: [
          'Will you be attending the workshop tomorrow?',
          'Has everyone received the updated schedule?',
        ],
      },
      {
        ruleTitle: 'Rule 2 — Add "Do / Does / Did" for Simple Verbs',
        pattern: 'Do / Does / Did + Subject + Base Verb (V1) + ...?',
        explanation:
          'Because "do/does/did" carries the tense and subject agreement, the main verb never keeps "-s" or "-ed".',
        examples: [
          'Does your brother work near the station? (not "Does your brother works")',
          'Did they finish the project on time? (not "Did they finished")',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Choosing between "Are/Is...", "Do/Does...", and "Did..." without double-marking tense.',
        explanation:
          'First look at the verb: is it "am/is/are/was/were" or "can"? Move it to the front! Otherwise, start with "Do", "Does" (he/she/it), or "Did" (past) and keep the main verb completely plain.',
        keyRules: [
          'Never combine "Do" with "am/is/are" ("Are you tired?", NOT "Do you be tired?").',
          'After "Does" or "Did", always use plain V1 ("Did she call?").',
        ],
        examples: [
          'Is the library open on Sunday?',
          'Did Liam bring his umbrella?',
        ],
      },
      Intermediate: {
        focus: 'Yes/No questions with multi-word verb phrases, main-verb "have", and "used to".',
        explanation:
          'In modern English, possession/habit "have" ("You have a meeting") usually takes "Do/Does/Did" ("Do you have a meeting?"), whereas perfect "have + V3" inverts directly ("Have you met Ana?"). Past habit "used to" asks "Did you use to...?" (note the dropped "-d" on "use").',
        keyRules: [
          'Possession/action "have": "Do you have time?" / "Did you have lunch?"',
          'Multi-word tense: move ONLY the first auxiliary ("Have you been waiting long?").',
        ],
        examples: [
          'Did you use to live in Toronto before moving here?',
          'Have the parcels been delivered yet?',
        ],
      },
      Advanced: {
        focus: 'Declarative-order confirmation questions, omitted auxiliaries in casual speech, and formal "Should/Were" questions.',
        explanation:
          'Speakers sometimes keep statement word order with rising intonation ("You’re leaving already?") to express surprise or verify assumptions. Conversely, rapid speech occasionally omits initial auxiliaries ("Got a minute?" = "Have you got a minute?"). Keep full inversion in all formal writing and interviews.',
        keyRules: [
          'Statement-order questions express surprise or confirmation—avoid them in formal written prose.',
          'Keep exact first-auxiliary inversion across stacked modals ("Could the report have been misfiled?").',
        ],
        examples: [
          'Should anyone wish to object, may I ask them to raise a hand?',
          'Wait—you’ve never tried Thai green curry?',
        ],
      },
    },
    examples: [
      'Are you coming?',
      'Does she speak French?',
      'Did they win?',
      'Have you finished?',
      'Can we start?',
    ],
    exampleSentences: [
      {
        english: 'Does the shuttle bus stop outside the north entrance?',
        sentenceType: 'interrogative',
        usageContext: 'Present simple Yes/No question with singular third-person subject',
        highlightFocus: 'Does ... stop',
        whyCorrect: '"Does" handles third-person singular agreement, leaving "stop" in base form V1.',
      },
      {
        english: 'Have you been waiting for the results all morning?',
        sentenceType: 'interrogative',
        usageContext: 'Present perfect continuous question inverting only the first auxiliary',
        highlightFocus: 'Have you been waiting',
        whyCorrect: 'Only "Have" moves before "you"; "been waiting" stays together after the subject.',
      },
      {
        english: 'Were all the laboratory samples labeled before five o’clock?',
        sentenceType: 'interrogative',
        usageContext: 'Past passive Yes/No question using "Were" inversion',
        highlightFocus: 'Were ... labeled',
        whyCorrect: 'Plural passive auxiliary "Were" moves directly before the subject.',
      },
    ],
    realLifeUsage: [
      'Checking schedules, availability, and confirmation at work ("Did you receive the invoice?").',
      'Making polite everyday requests and offers ("Could you pass the salt?").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Inversion ("Be/Modal/Have + V3") vs Do-Support ("Do/Does/Did + V1")',
        differenceSummary:
          'Sentences with an auxiliary or "be" invert directly; simple active verbs (eat, go, want, have=own) require "do/does/did".',
        contrastExampleA: 'Has Maya seen the film? (perfect auxiliary "has" inverts)',
        contrastExampleB: 'Did Maya like the film? (past simple main verb "liked" needs "Did")',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Did he went to the dentist this morning?',
        correct: 'Did he go to the dentist this morning?',
        why: '"Did" already shows past tense; the main verb must return to base form "go".',
      },
      {
        incorrect: 'Do you are ready for the presentation?',
        correct: 'Are you ready for the presentation?',
        why: 'Never add "do" before the verb "be"; invert "are" directly before "you".',
      },
      {
        incorrect: 'Does your sister lives in Berlin?',
        correct: 'Does your sister live in Berlin?',
        why: 'Drop "-s" from "lives" whenever "Does" carries the singular agreement.',
      },
    ],
    guidedPractice: [
      {
        id: 'm15_t01_gp1',
        instruction: 'Pattern: Did + Subject + V1 — Hint: Insert "Did" at the start and change "finished" back to "finish".',
        prompt: 'Turn this statement into a Yes/No question: "Priya finished the draft last night."',
        modelAnswer: 'Did Priya finish the draft last night?',
      },
      {
        id: 'm15_t01_gp2',
        instruction: 'Pattern: Have + Subject + already + V3 — Hint: Move the auxiliary "Have" before "the guests".',
        prompt: 'Turn this statement into a Yes/No question: "The guests have already checked in."',
        modelAnswer: 'Have the guests already checked in?',
      },
    ],
    interactiveExercises: [
      {
        id: 'm15_t01_ex01',
        type: 'multiple_choice',
        prompt: 'Choose the grammatically correct Yes/No question:',
        options: [
          'Did she forgot her locker code?',
          'Did she forget her locker code?',
          'Forgot she her locker code?',
          'Does she forgot her locker code?',
        ],
        correctAnswer: 'Did she forget her locker code?',
        hint: 'Use base V1 right after "Did".',
        explanation: '"Did" carries past tense, so the main verb stays in base form "forget".',
      },
      {
        id: 'm15_t01_ex02',
        type: 'fill_in_blank',
        prompt: 'Complete the question: "___ your parents live near the coast?"',
        correctAnswer: 'Do',
        acceptableAnswers: ['Do', 'do'],
        hint: 'Plural subject ("your parents") in present simple.',
        explanation: '"Your parents" is plural, so present simple do-support uses "Do".',
      },
      {
        id: 'm15_t01_ex03',
        type: 'sentence_correction',
        prompt: 'Rewrite as a Yes/No question: "The software has been updated."',
        correctAnswer: 'Has the software been updated?',
        acceptableAnswers: ['Has the software been updated?', 'Has the software been updated'],
        hint: 'Invert ONLY the first auxiliary verb before "the software".',
        explanation: 'Only "Has" moves before the subject; "been updated" stays after it.',
      },
    ],
    quiz: [
      {
        id: 'm15_t01_q01',
        question: 'Which question uses the right auxiliary rule?',
        options: [
          'Do you can swim across the pool?',
          'Have you time to talk right now?',
          'Will they have completed the audit by Friday?',
          'Are you work on weekends?',
        ],
        correctIndex: 2,
        explanation: '"Will" inverts cleanly in front of "they", keeping "have completed" after the subject.',
      },
      {
        id: 'm15_t01_q02',
        question: 'What happens to "used to" in a past Yes/No question?',
        options: [
          'Used you to play piano?',
          'Did you used to play piano?',
          'Did you use to play piano?',
          'Do you used to play piano?',
        ],
        correctIndex: 2,
        explanation: '"Did" carries the past marker, so "used to" becomes base "use to".',
      },
    ],
    summary:
      'Build Yes/No questions by inverting the first auxiliary (or "be") before the subject, or inserting "do/does/did" + base V1 when no auxiliary is present.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m15_t02',
    title: 'WH-Questions (Who, Whom, Whose, What, Which, When, Where, Why, How)',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Select the precise WH-word for people, possessions, choices, time, place, reason, and manner.',
      'Combine WH-words cleanly with auxiliary inversion or do-support.',
      'Distinguish "What" vs "Which", "Who" vs "Whom" vs "Whose", and "How" combinations.',
    ],
    introduction:
      'When "yes" or "no" is not enough, WH-questions ask for exact facts: names, times, places, reasons, prices, and methods. Choosing the right question word—and placing it before the inverted verb—keeps your questions crisp and natural.',
    definition:
      'WH-questions (information questions) open with an interrogative word or phrase (who, whom, whose, what, which, when, where, why, how + modifiers) followed by standard question inversion or do-support when asking about an object or adverbial.',
    detailedEnglishExplanation:
      'Each WH-word targets one specific kind of information: WHO (person as subject or everyday object), WHOM (person as formal object or directly after a preposition like "to whom"), WHOSE (ownership: "Whose laptop is this?"), WHAT (open/unlimited set: "What books do you enjoy?"), WHICH (limited/known set: "Which seat would you prefer—window or aisle?"), WHEN (time), WHERE (place), WHY (reason), and HOW (method/condition, plus pairs like "how much, how many, how long, how often, how far"). Unless the WH-word itself IS the subject (covered in Lesson 3), always put the auxiliary or "do/does/did" right after the WH-phrase.',
    rulesAndStructures: [
      {
        ruleTitle: 'Standard Object / Adverbial WH-Order',
        pattern: 'WH-Word (+ Noun/Mod) + Auxiliary / Do-Does-Did + Subject + Verb (+ Preposition)?',
        explanation:
          'When asking for an object, place, time, or reason, invert the auxiliary just like a Yes/No question after the WH-phrase.',
        examples: [
          'Where did you park the rental car?',
          'How often do the trains run after midnight?',
        ],
      },
      {
        ruleTitle: 'Preposition Placement & "What vs Which"',
        pattern: 'Informal/Neutral: What/Who ... + preposition?  |  Formal: Preposition + whom/which?',
        explanation:
          'Natural speech puts prepositions at the end ("Who are you waiting for?"); formal writing fronts them before "whom/which" ("For whom are you waiting?"). Use "which" when options are limited.',
        examples: [
          'Which of these three routes is fastest? (limited set)',
          'Who did you send the parcel to? / To whom did you send the parcel?',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Core meanings of Who, What, Where, When, Why, How, and basic "How many / How much".',
        explanation:
          'Remember the order: WH-word FIRST, then helper verb ("is/are/do/does/did/can"), then subject ("Where DOES she live?", not "Where she lives?").',
        keyRules: [
          'Use "How many" + plural countable nouns; "How much" + uncountable nouns.',
          'Use "Whose" for owners ("Whose coat is this?")—never confuse with "Who’s" ("Who is").',
        ],
        examples: [
          'When does the concert start?',
          'How many seats do we need?',
        ],
      },
      Intermediate: {
        focus: '"What" vs "Which", stranded prepositions ("What are you looking at?"), and "How + adj/adv" phrases.',
        explanation:
          'Use "What" for broad possibilities ("What languages are spoken in Belgium?") and "Which" when choosing from a clear list ("Which language did you choose—Spanish or German?"). In conversational English, keep short prepositions at the end of the question ("What is this button for?").',
        keyRules: [
          'Choose "which" for narrow visible choices; "what" for open categories.',
          'Keep multi-word WH phrases together at the front ("What kind of music...?", "How long ago...?").',
        ],
        examples: [
          'What kind of charger does this camera use?',
          'Who are you sharing the booth with?',
        ],
      },
      Advanced: {
        focus: '"Whom" vs "Who", "What ... like?" vs "How ...?", and formal prepositional fronting.',
        explanation:
          'Compare "How was the workshop?" (quality/experience/health) with "What was the workshop like?" (description/characteristics) and "What does she look like?" (physical appearance). Use "whom" strictly in object position—especially immediately after a preposition ("On whose authority and to whom was the memo issued?").',
        keyRules: [
          'Test "whom" by substituting "him/her/them"; if "he/she/they" fits, you MUST use "who".',
          'Do not say "How does it look like?"—say "What does it look like?" or "How does it look?".',
        ],
        examples: [
          'With whom did the committee consult before drafting the policy?',
          'What is the winter climate like in Hokkaido?',
        ],
      },
    },
    examples: [
      'Who called?',
      'Whose keys are these?',
      'Which flavor do you want?',
      'How long will it take?',
      'Where did they go?',
    ],
    exampleSentences: [
      {
        english: 'Which of these two folders contains the signed contracts?',
        sentenceType: 'interrogative',
        usageContext: 'Using "Which" for a limited, visible choice of two options',
        highlightFocus: 'Which of these two folders',
        whyCorrect: 'A finite choice ("these two folders") calls for "Which" rather than "What".',
      },
      {
        english: 'Whose notebook was left on the front desk after the seminar?',
        sentenceType: 'interrogative',
        usageContext: 'Asking about ownership with possessive "Whose + noun"',
        highlightFocus: 'Whose notebook',
        whyCorrect: '"Whose" precedes the possessed noun "notebook" to ask who owns it.',
      },
      {
        english: 'What were you thinking about when the alarm went off?',
        sentenceType: 'interrogative',
        usageContext: 'Natural WH-question with a stranded preposition ("about") at the end',
        highlightFocus: 'What ... thinking about',
        whyCorrect: 'Standard conversational English places "about" after the verb instead of "About what...".',
      },
    ],
    realLifeUsage: [
      'Clarifying directions, schedules, and costs while traveling ("How far is the terminal?").',
      'Troubleshooting and customer support ("Which error code appeared on screen?").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: '"Whose" vs "Who’s"',
        differenceSummary:
          '"Whose" asks about possession before a noun ("Whose bag?"); "Who’s" is always a contraction for "Who is" or "Who has".',
        contrastExampleA: 'Whose umbrella is blocking the doorway?',
        contrastExampleB: 'Who’s bringing the projector today?',
      },
      {
        relatedConcept: '"What ... like?" vs "How ...?"',
        differenceSummary:
          '"How is..." asks about health, mood, or general evaluation; "What is ... like?" asks for descriptive qualities or features.',
        contrastExampleA: 'How was your flight? — Smooth and right on time.',
        contrastExampleB: 'What is Reykjavik like in winter? — Crisp, windy, and unforgettable.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Where you are going after work?',
        correct: 'Where are you going after work?',
        why: 'Direct WH-questions invert the auxiliary ("are") before the subject ("you").',
      },
      {
        incorrect: 'How does your new apartment look like?',
        correct: 'What does your new apartment look like?',
        why: 'Use "What ... look like?" (or "How does ... look?"), never "How ... look like?".',
      },
      {
        incorrect: 'Who’s charger did you borrow?',
        correct: 'Whose charger did you borrow?',
        why: 'Possession requires "Whose", not the contraction "Who’s" ("Who is/has").',
      },
    ],
    guidedPractice: [
      {
        id: 'm15_t02_gp1',
        instruction: 'Pattern: Whose + Noun + be + Subject — Hint: Use possessive "Whose".',
        prompt: 'Write a question asking about the owner of a blue jacket on the chair.',
        modelAnswer: 'Whose blue jacket is on the chair?',
      },
      {
        id: 'm15_t02_gp2',
        instruction: 'Pattern: Which + Option + would you prefer — Hint: There are only two clear choices.',
        prompt: 'Ask a friend to choose between coffee and green tea using the right WH-word.',
        modelAnswer: 'Which would you prefer—coffee or green tea?',
      },
    ],
    interactiveExercises: [
      {
        id: 'm15_t02_ex01',
        type: 'multiple_choice',
        prompt: 'Which question is grammatically accurate and natural?',
        options: [
          'How does the new train station look like?',
          'Whose car is parked across the driveway?',
          'Why did she left so early?',
          'Who’s backpack did we find in the gym?',
        ],
        correctAnswer: 'Whose car is parked across the driveway?',
        hint: 'Check possessive spelling ("Whose") and correct "What...look like?" / "Did + V1".',
        explanation: '"Whose car..." correctly asks about ownership; the other options mix "who’s", "how...like", or "did + past".',
      },
      {
        id: 'm15_t02_ex02',
        type: 'fill_in_blank',
        prompt: 'Complete the formal prepositional question: "To ___ should I address this application?"',
        correctAnswer: 'whom',
        acceptableAnswers: ['whom'],
        hint: 'Directly follows the preposition "To".',
        explanation: 'Immediately after a preposition ("To", "For", "With"), formal grammar requires object pronoun "whom".',
      },
      {
        id: 'm15_t02_ex03',
        type: 'identify_form',
        prompt: 'Should you use "What" or "Which" in: "___ of these four passwords did you save?"',
        options: ['What', 'Which'],
        correctAnswer: 'Which',
        hint: 'The speaker is selecting from a limited group of four specific items.',
        explanation: 'Use "Which" whenever choosing from a defined, limited set.',
      },
    ],
    quiz: [
      {
        id: 'm15_t02_q01',
        question: 'Which WH-question asks for a physical description correctly?',
        options: [
          'How does the prototype look like?',
          'What does the prototype look like?',
          'Which is the prototype look like?',
          'Who does the prototype look like?',
        ],
        correctIndex: 1,
        explanation: 'Descriptions of appearance use "What + auxiliary + subject + look like?".',
      },
      {
        id: 'm15_t02_q02',
        question: 'Which sentence correctly places the auxiliary in a direct WH-question?',
        options: [
          'When the museum closes on Fridays?',
          'When does the museum closes on Fridays?',
          'When does the museum close on Fridays?',
          'When is the museum close on Fridays?',
        ],
        correctIndex: 2,
        explanation: 'Direct WH-questions invert "does" before the subject and keep "close" in base V1.',
      },
    ],
    summary:
      'Choose the exact WH-word (who/whom/whose/what/which/when/where/why/how) and invert the auxiliary or insert do-support right after the WH-phrase.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m15_t03',
    title: 'Subject Questions vs Object Questions',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Tell immediately whether a WH-word asks for the Subject (doer) or the Object (receiver) of an action.',
      'Build Subject Questions without inserting "do/does/did".',
      'Build Object Questions accurately with "do/does/did" or auxiliary inversion.',
    ],
    introduction:
      'Compare "Who called Maya?" and "Who did Maya call?"—they use almost identical words, yet flip who made the phone call! Understanding subject vs object questions eliminates one of the sharpest grammar traps in English.',
    definition:
      'In a subject question, the WH-word itself stands for the subject performing the verb and keeps normal statement word order without "do/does/did"; in an object question, the WH-word stands for the object and requires auxiliary inversion or "do/does/did".',
    detailedEnglishExplanation:
      'To decide the structure, picture the answer sentence. (1) SUBJECT QUESTION: Answer = "[SOMEONE] called Maya." Because the unknown piece sits BEFORE the verb, replace it directly with "Who / What / Which + noun" and keep normal positive verb order ("Who called Maya?"). NEVER add "do/does/did" in an ordinary positive subject question! Subject questions normally take singular verb agreement unless a plural noun follows "Which" ("Which students passed?"). (2) OBJECT QUESTION: Answer = "Maya called [SOMEONE]." Because the unknown piece sits AFTER the verb, move "Who" to the front and invert with "did" ("Who did Maya call?").',
    rulesAndStructures: [
      {
        ruleTitle: 'Subject Question Pattern (No "do/does/did")',
        pattern: 'Who / What / Which (+ Noun) + Verb (+ Object)?',
        explanation:
          'When the WH-word is the subject, do NOT insert "do, does, or did" (except in emphatic contrast or negative subject questions like "Who didn’t sign?").',
        examples: [
          'Who organized the charity run? (Answer: Elena organized it.)',
          'What caused the delay on Line 4? (Answer: Heavy rain caused it.)',
        ],
      },
      {
        ruleTitle: 'Object Question Pattern (Requires Inversion / Do-Support)',
        pattern: 'Who(m) / What / Which (+ Noun) + Auxiliary/Do + Subject + Verb?',
        explanation:
          'Because a separate subject already appears after the WH-word, you MUST invert an auxiliary or add "do/does/did".',
        examples: [
          'Who did Elena invite to the charity run? (Answer: Elena invited [her team].)',
          'What did the engineers find inside the turbine? (Answer: They found [a loose valve].)',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'The quick "replace with somebody/something" test.',
        explanation:
          'Turn the question into a statement with "someone": if "someone" goes at the START ("Someone broke the vase"), just swap "Someone" for "Who" ("Who broke the vase?"). Do NOT add "did"!',
        keyRules: [
          'No subject after "Who/What" -> NO "do/does/did" ("Who lives here?").',
          'A subject appears after "Who/What" -> USE "do/does/did" ("Who do YOU know here?").',
        ],
        examples: [
          'Who won the match? (Subject question)',
          'Who did your team beat? (Object question)',
        ],
      },
      Intermediate: {
        focus: 'Distinguishing Subject vs Object meaning with "Who", "What", and "Which + noun".',
        explanation:
          'Notice how changing one word changes meaning completely: "Which bus goes to the airport?" (the bus = subject, no "does") vs "Which bus do you take to the airport?" ("you" = subject, "Which bus" = object, needs "do").',
        keyRules: [
          'Check whether a separate subject follows the WH-phrase; if none follows, use statement verb order.',
          'Default to singular verb after bare "Who" or "What" ("Who knows the password?").',
        ],
        examples: [
          'What helps you focus during long study sessions?',
          'What do you use to stay focused during long sessions?',
        ],
      },
      Advanced: {
        focus: 'Negative subject questions ("Who didn’t finish?"), emphatic "do" in subject questions, and embedded subject questions.',
        explanation:
          'While positive simple subject questions never use "do/does/did", NEGATIVE subject questions still require "don’t/doesn’t/didn’t" ("Who didn’t receive the invite?") and existing auxiliaries/modals stay in place ("Who will present first?"). Inside indirect questions, subject order stays identical ("Do you know who wrote this?").',
        keyRules: [
          'Positive simple subject question: no "do" ("Who brought snacks?").',
          'Negative simple subject question: keep "didn’t/doesn’t" ("Who didn’t bring a pen?").',
        ],
        examples: [
          'Which applicants haven’t submitted their transcripts yet?',
          'Who among the panelists actually read the appendix?',
        ],
      },
    },
    examples: [
      'Who sent this message?',
      'Who did you send this message to?',
      'What happened next?',
      'What did she say?',
      'Which team won?',
    ],
    exampleSentences: [
      {
        english: 'Who left the conference room projector turned on?',
        sentenceType: 'interrogative',
        usageContext: 'Subject question where "Who" is the doer ("Someone left...")',
        highlightFocus: 'Who left',
        whyCorrect: 'Because "Who" replaces the subject, no "did" is added and "left" stays in past tense.',
      },
      {
        english: 'Who did the manager choose for the Lisbon assignment?',
        sentenceType: 'interrogative',
        usageContext: 'Object question where "the manager" is the subject and "Who" is the person chosen',
        highlightFocus: 'Who did the manager choose',
        whyCorrect: 'A separate subject ("the manager") follows "Who", requiring "did + choose".',
      },
      {
        english: 'What triggered the smoke detector in Lab B?',
        sentenceType: 'interrogative',
        usageContext: 'Subject question with "What" as the cause',
        highlightFocus: 'What triggered',
        whyCorrect: 'Statement order "What + past verb" works directly without "did".',
      },
    ],
    realLifeUsage: [
      'Clarifying responsibility in teams ("Who approved the design?" vs "Who did you ask to approve it?").',
      'Investigating causes and outcomes ("What caused the crash?").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Who saw you? vs Who did you see?',
        differenceSummary:
          'Same words—opposite roles: in "Who saw you?", "Who" is the person looking; in "Who did you see?", "you" is looking and "Who" is the person seen.',
        contrastExampleA: 'Who saw you at the station? (Answer: Nadia saw me.)',
        contrastExampleB: 'Who did you see at the station? (Answer: I saw Nadia.)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Who did write this helpful guide?',
        correct: 'Who wrote this helpful guide?',
        why: 'Do not insert "did" in a positive simple past subject question.',
      },
      {
        incorrect: 'What you bought at the market?',
        correct: 'What did you buy at the market?',
        why: '"You" is the subject after "What", so this is an object question that requires "did".',
      },
      {
        incorrect: 'Which keys opens the storage shed?',
        correct: 'Which key opens the storage shed?',
        why: 'Match verb number to the noun after "Which" ("Which key opens" / "Which keys open").',
      },
    ],
    guidedPractice: [
      {
        id: 'm15_t03_gp1',
        instruction: 'Pattern: Who + Verb + Object — Hint: Replace "An engineer" directly with "Who"—do not add "did".',
        prompt: 'Ask for the subject of: "An engineer fixed the leak."',
        modelAnswer: 'Who fixed the leak?',
      },
      {
        id: 'm15_t03_gp2',
        instruction: 'Pattern: What + did + Subject + V1 — Hint: "The courier" stays as the subject, so invert with "did".',
        prompt: 'Ask for the object of: "The courier delivered three crates."',
        modelAnswer: 'What did the courier deliver?',
      },
    ],
    interactiveExercises: [
      {
        id: 'm15_t03_ex01',
        type: 'multiple_choice',
        prompt: 'Choose the correct SUBJECT question for "Heavy snow blocked the mountain pass."',
        options: [
          'What did block the mountain pass?',
          'What blocked the mountain pass?',
          'What did heavy snow block?',
          'What was block the mountain pass?',
        ],
        correctAnswer: 'What blocked the mountain pass?',
        hint: '"Heavy snow" is the subject before the verb.',
        explanation: 'Replace the subject "Heavy snow" directly with "What" and keep past tense "blocked".',
      },
      {
        id: 'm15_t03_ex02',
        type: 'fill_in_blank',
        prompt: 'Complete the OBJECT question: "Which chapter ___ the professor recommend for tonight?"',
        correctAnswer: 'did',
        acceptableAnswers: ['did', 'does', 'will', 'would'],
        hint: '"the professor" is the subject after "Which chapter".',
        explanation: 'Because "the professor" is the subject performing "recommend", insert an auxiliary such as "did".',
      },
      {
        id: 'm15_t03_ex03',
        type: 'identify_form',
        prompt: 'Is "Who plays bass in this band?" a Subject Question or an Object Question?',
        options: ['Subject Question', 'Object Question'],
        correctAnswer: 'Subject Question',
        hint: 'Ask yourself: is "Who" doing the action of playing?',
        explanation: '"Who" performs the verb "plays" (Answer: "Marco plays bass"), making it a Subject Question.',
      },
    ],
    quiz: [
      {
        id: 'm15_t03_q01',
        question: 'Which question asks who RECEIVED the award?',
        options: [
          'Who presented the award?',
          'Who won the award?',
          'Who did the committee give the award to?',
          'What went to the winner?',
        ],
        correctIndex: 2,
        explanation: '"The committee" is the giver (subject); "Who" is the recipient (object of "to").',
      },
      {
        id: 'm15_t03_q02',
        question: 'Which sentence is grammatically INCORRECT?',
        options: [
          'Who hasn’t paid the registration fee yet?',
          'Who did paint the mural in the hallway?',
          'Who did the students vote for?',
          'Which printer jammed twice this morning?',
        ],
        correctIndex: 1,
        explanation: 'Positive simple past subject questions never add "did" ("Who painted the mural...").',
      },
    ],
    summary:
      'Use statement order without "do/does/did" when the WH-word is the subject ("Who called?"); invert with an auxiliary or "do/does/did" when another subject performs the verb ("Who did you call?").',
  }),

  buildGrammarLesson({
    id: 'en_gram_m15_t04',
    title: 'Question Tags',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Form matching positive and negative question tags using the right auxiliary verb and pronoun.',
      'Handle irregular and special tag cases ("I am -> aren’t I?", imperatives, "Let’s -> shall we?").',
      'Use rising vs falling intonation meaning correctly when checking facts vs inviting agreement.',
    ],
    introduction:
      'Question tags turn ordinary statements into warm, conversational checks: "The train leaves at nine, doesn’t it?" or "You’ve never been to Kyoto, have you?" Knowing the exact matching verb and exceptions keeps your spoken English smooth and natural.',
    definition:
      'A question tag is a short two-word interrogative phrase attached to the end of a statement, consisting of an inverted auxiliary verb (usually opposite in polarity to the main clause) and a matching subject pronoun.',
    detailedEnglishExplanation:
      'Follow a three-step formula for standard tags: (1) POLARITY FLIP: Positive statement -> negative tag ("It’s warm, isn’t it?"); Negative statement -> positive tag ("She didn’t call, did she?"). Note that semi-negative words ("never, seldom, rarely, hardly, nobody, nothing") count as negative, so they take a POSITIVE tag ("He rarely complains, does he?"). (2) VERB MATCH: Reuse the exact auxiliary/modal/be from the main verb, or supply "do/does/did" for simple present/past verbs. Always contract negative tags ("isn’t, don’t, haven’t, won’t"). (3) PRONOUN: Never repeat nouns ("Your car" -> "it"; "nobody/everyone" -> "they"; "there" stays "there"). Special tags: "I’m right, aren’t I?", "Let’s go, shall we?", "Open the window, will you?", "Nothing broke, did it?".',
    rulesAndStructures: [
      {
        ruleTitle: 'Standard Polarity-Flip Rule',
        pattern: 'Positive Clause, Negative Contracted Aux + Pronoun?  |  Negative Clause, Positive Aux + Pronoun?',
        explanation:
          'Copy the tense and auxiliary from the main clause, flip positive <-> negative, and convert the subject noun to a pronoun.',
        examples: [
          'The tickets were expensive, weren’t they?',
          'Your brother doesn’t drink coffee, does he?',
        ],
      },
      {
        ruleTitle: 'Key Special & Irregular Tag Rules',
        pattern: 'I am -> aren’t I?  |  Let’s -> shall we?  |  Everyone/Nobody -> they  |  Imperative -> will/won’t you?',
        explanation:
          'English uses specific fixed tags for first-person "I am", "Let’s" suggestions, indefinite pronouns, and commands.',
        examples: [
          'I’m next in line, aren’t I?',
          'Nobody brought a spare key, did they?',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Matching "is/are/can/do/does/did" and flipping positive to negative.',
        explanation:
          'Look at the first verb: if you see "is", write "isn’t"; if you see "isn’t", write "is". If there is no helper verb ("You like jazz"), use "don’t/doesn’t/didn’t". Always end with a pronoun ("he, she, it, they, we, you").',
        keyRules: [
          'Always use a pronoun at the very end—never "doesn’t Maya?".',
          'Always contract negative tags ("won’t you?", NOT "will not you?").',
        ],
        examples: [
          'You live nearby, don’t you?',
          'She can’t swim, can she?',
        ],
      },
      Intermediate: {
        focus: 'Semi-negatives ("hardly, never, nobody"), "used to -> didn’t", and "There is/are".',
        explanation:
          'Sentences containing "never, rarely, seldom, barely, hardly, nobody, nothing" already carry negative meaning, so pair them with a POSITIVE tag ("They hardly ever argue, do they?"). Keep "there" as the pronoun in "There’s enough room, isn’t there?".',
        keyRules: [
          'Semi-negative words take POSITIVE tags ("She never forgets, does she?").',
          '"Everyone / Someone / Nobody" takes plural pronoun "they" in the tag ("Everyone arrived, didn’t they?").',
        ],
        examples: [
          'There weren’t any errors in the file, were there?',
          'Someone left the back door unlocked, didn’t they?',
        ],
      },
      Advanced: {
        focus: 'Intonation meaning, "have" (possession vs perfect), "used to / had better", and same-polarity tags.',
        explanation:
          'Falling intonation on a tag invites agreement on something you already believe ("Lovely view, isn’t it?"); rising intonation expresses genuine uncertainty ("You locked the safe, didn’t you?"). Possession "have" ("She has a pass, doesn’t she?") prefers "do"-tags in North American English, while "had better" uses "hadn’t" ("We’d better hurry, hadn’t we?"). Same-polarity positive tags ("So you moved here last spring, did you?") express surprise or realization.',
        keyRules: [
          'Distinguish ’d = "would" ("wouldn’t you?") vs ’d = "had" ("hadn’t you?").',
          'In complex sentences with "I think / I suppose", build the tag for the main proposition ("I think she’s right, isn’t she?"—NOT "don’t I?").',
        ],
        examples: [
          'You’d rather take the express train, wouldn’t you?',
          'I don’t think the package has arrived yet, has it?',
        ],
      },
    },
    examples: [
      'isn’t it?',
      'don’t they?',
      'aren’t I?',
      'shall we?',
      'did he?',
    ],
    exampleSentences: [
      {
        english: 'I’m scheduled to speak right after the coffee break, aren’t I?',
        sentenceType: 'interrogative',
        usageContext: 'Special tag "aren’t I?" paired with positive "I am"',
        highlightFocus: 'I’m ... aren’t I',
        whyCorrect: 'Standard English uses "aren’t I?" instead of *"amn’t I?" for negative tags with "I am".',
      },
      {
        english: 'Everyone understood the updated safety rules, didn’t they?',
        sentenceType: 'interrogative',
        usageContext: 'Indefinite pronoun "Everyone" taking plural pronoun "they" in the tag',
        highlightFocus: 'Everyone ... didn’t they',
        whyCorrect: 'Although "everyone" takes a singular verb, its question tag pronoun is "they".',
      },
      {
        english: 'She hardly ever misses a morning run, does she?',
        sentenceType: 'interrogative',
        usageContext: 'Positive tag following a clause made negative by "hardly ever"',
        highlightFocus: 'hardly ever ... does she',
        whyCorrect: '"Hardly ever" makes the statement negative in meaning, so the tag must be positive.',
      },
    ],
    realLifeUsage: [
      'Confirming shared facts politely in meetings ("The budget includes travel, doesn’t it?").',
      'Softening invitations and suggestions ("Let’s review the checklist first, shall we?").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Tag for "Let’s..." vs Tag for Imperatives',
        differenceSummary:
          '"Let’s..." suggestions always take "shall we?"; direct imperatives ("Pass the salt") use "will you? / won’t you? / could you?".',
        contrastExampleA: 'Let’s take a short walk after lunch, shall we?',
        contrastExampleB: 'Wait here for five minutes, will you?',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'I’m on the guest list, amn’t I?',
        correct: 'I’m on the guest list, aren’t I?',
        why: 'Positive "I am" always takes the irregular tag "aren’t I?".',
      },
      {
        incorrect: 'He never comes late, doesn’t he?',
        correct: 'He never comes late, does he?',
        why: 'Because "never" already makes the statement negative, use a positive tag ("does he?").',
      },
      {
        incorrect: 'Your laptop costs a lot, doesn’t your laptop?',
        correct: 'Your laptop costs a lot, doesn’t it?',
        why: 'Always convert noun subjects ("your laptop") into pronouns ("it") in the tag.',
      },
    ],
    guidedPractice: [
      {
        id: 'm15_t04_gp1',
        instruction: 'Pattern: Let’s ..., shall we? — Hint: Suggestions starting with "Let’s" use a fixed modal tag.',
        prompt: 'Add the correct question tag: "Let’s book the morning flight, ___?"',
        modelAnswer: 'Let’s book the morning flight, shall we?',
      },
      {
        id: 'm15_t04_gp2',
        instruction: 'Pattern: Nobody + Past Verb, did they? — Hint: "Nobody" is negative AND takes pronoun "they".',
        prompt: 'Add the correct question tag: "Nobody called while I was out, ___?"',
        modelAnswer: 'Nobody called while I was out, did they?',
      },
    ],
    interactiveExercises: [
      {
        id: 'm15_t04_ex01',
        type: 'multiple_choice',
        prompt: 'Choose the right question tag: "Nothing was damaged during the storm, ___?"',
        options: ['wasn’t it', 'was it', 'were they', 'did it'],
        correctAnswer: 'was it',
        hint: '"Nothing" is negative and singular ("it").',
        explanation: '"Nothing" counts as negative and maps to "it", so pair "was" positively: "was it?".',
      },
      {
        id: 'm15_t04_ex02',
        type: 'fill_in_blank',
        prompt: 'Complete the tag: "I’m speaking clearly enough for the back row, ___?"',
        correctAnswer: 'aren’t I',
        acceptableAnswers: ['aren’t I', "aren't I"],
        hint: 'Special negative tag for "I am".',
        explanation: 'Standard English always pairs positive "I am" with "aren’t I?".',
      },
      {
        id: 'm15_t04_ex03',
        type: 'multiple_choice',
        prompt: 'Complete: "She’d already left when you arrived, ___?"',
        options: ['wouldn’t she', 'didn’t she', 'hadn’t she', 'wasn’t she'],
        correctAnswer: 'hadn’t she',
        hint: '"’d already left" (’d + V3) is short for "had", not "would".',
        explanation: 'Because "left" is a past participle (V3), "’d" stands for "had", so the tag is "hadn’t she?".',
      },
    ],
    quiz: [
      {
        id: 'm15_t04_q01',
        question: 'Which sentence has an INCORRECT question tag?',
        options: [
          'There aren’t any seats left, are there?',
          'She seldom watches television, doesn’t she?',
          'Everyone brought their ID cards, didn’t they?',
          'Let’s double-check the figures, shall we?',
        ],
        correctIndex: 1,
        explanation: '"Seldom" gives negative meaning, so the tag must be positive: "does she?".',
      },
      {
        id: 'm15_t04_q02',
        question: 'How do you identify "’d" when choosing a tag for "You’d prefer tea, ___?"?',
        options: [
          'Always use "hadn’t you?" for every "’d"',
          'Check the next word: V1 ("prefer") means "would", so use "wouldn’t you?"',
          'Use "didn’t you?" for all contractions',
          'Use "aren’t you?"',
        ],
        correctIndex: 1,
        explanation: '"’d" + base V1 ("prefer") = "would", requiring "wouldn’t you?"; "’d" + V3 = "had", requiring "hadn’t you?".',
      },
    ],
    summary:
      'Flip statement polarity into a short contracted auxiliary + pronoun tag ("isn’t it?"), remembering positive tags for negative adverbs/pronouns, "aren’t I?" for "I am", and "shall we?" for "Let’s".',
  }),

  buildGrammarLesson({
    id: 'en_gram_m15_t05',
    title: 'Indirect / Polite Questions',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Transform direct WH-questions and Yes/No questions into polite indirect questions.',
      'Restore normal statement word order (Subject + Verb) inside the embedded clause.',
      'Drop unnecessary "do/does/did" inside indirect questions and choose the right end punctuation.',
    ],
    introduction:
      'Direct questions like "Where is the exit?" can sound abrupt with strangers, supervisors, or clients. Wrapping a question inside a polite opening like "Could you tell me..." or "Do you happen to know..." instantly sounds respectful—as long as you remember one crucial word-order switch!',
    definition:
      'An indirect (embedded) question places a question inside a polite introductory clause ("Could you tell me...", "I’d like to know..."), causing the embedded clause to drop question inversion and return to normal Subject + Verb statement order.',
    detailedEnglishExplanation:
      'Think of an indirect question as having TWO parts: only the OUTER opener looks like a question ("Could you tell me...?" or "Do you know...?"). The INNER clause is NOT inverted! Follow three rules: (1) YES/NO INNER QUESTIONS add "if" or "whether" ("Is the shop open?" -> "Do you know if the shop is open?"). (2) WH-INNER QUESTIONS keep the WH-word ("Where does he work?" -> "Could you tell me where he works?"). (3) WORD ORDER & NO "DO": Put Subject BEFORE Verb, remove standalone positive "do/does/did", and move any tense/agreement ("-s" or "-ed") back onto the main verb ("When did the bus leave?" -> "Do you know when the bus left?"). Punctuation depends strictly on the outer opener: question mark for "Could you tell me...?", period for "I wonder / I’d like to know...".',
    rulesAndStructures: [
      {
        ruleTitle: 'Indirect WH-Question Pattern',
        pattern: 'Polite Opener + WH-Word + Subject + Statement Verb',
        explanation:
          'Remove positive "do/does/did" and keep Subject before Verb in the embedded clause.',
        examples: [
          'Could you tell me what time the museum closes? (NOT "...what time does the museum close?")',
          'Do you remember where you left the folder? (NOT "...where did you leave")',
        ],
      },
      {
        ruleTitle: 'Indirect Yes/No Pattern',
        pattern: 'Polite Opener + if / whether + Subject + Statement Verb',
        explanation:
          'Use "if" or "whether" ("whether" is preferred in formal writing or before "or not") followed by Subject + Verb.',
        examples: [
          'Do you know if Mr. Patel is in his office today?',
          'I’d like to ask whether breakfast is included in the rate or not.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Keeping Subject + Verb order after "Could you tell me..." and "Do you know...".',
        explanation:
          'Do NOT make two questions in one sentence! Ask with "Could you tell me..." first, then finish like a normal flat statement: "where the station IS" (not "where is the station").',
        keyRules: [
          'Say "Do you know where the restroom IS?"—never put "is" before "the restroom".',
          'Start Yes/No indirect questions with "if" ("Could you tell me if the train is late?").',
        ],
        examples: [
          'Excuse me, could you tell me where the ticket office is?',
          'Do you know if this seat is taken?',
        ],
      },
      Intermediate: {
        focus: 'Removing "do/does/did" and choosing between "?" and "." at the end.',
        explanation:
          'When turning "How much does this cost?" into an indirect question, drop "does" and restore "-s" to "cost": "Could you tell me how much this costs?" End with "?" after question openers ("Would you mind telling me...?") and with "." after statement openers ("I’d like to know...", "I wonder...").',
        keyRules: [
          'Drop "do/does/did" and restore verb ending ("costs", "started").',
          'Remember: "I wonder where he went." ends with a period, not a question mark.',
        ],
        examples: [
          'Would you mind telling me why the meeting was moved?',
          'I wonder whether they have received our parcel yet.',
        ],
      },
      Advanced: {
        focus: 'Formal openers ("Might I ask...", "I was wondering if..."), "whether" vs "if", and infinitive compression.',
        explanation:
          'After "Mind if / I wonder / Would you happen to know", use "whether" when offering alternatives ("whether ... or not") or after prepositions ("depending on whether..."). Notice also how indirect questions with "should/can" often compress neatly into WH + to-infinitive ("Could you show me how to export this file?").',
        keyRules: [
          'Use "whether" (not "if") directly before "or not" ("whether or not it rains").',
          'Subject questions keep identical order inside embedded clauses ("Do you know who called?").',
        ],
        examples: [
          'Could you let us know whether or not you’ll be attending the gala?',
          'May I ask what led the board to revise the forecast?',
        ],
      },
    },
    examples: [
      'Could you tell me where the gate is?',
      'Do you know if she arrived?',
      'I wonder what time it starts.',
      'Would you mind telling me how this works?',
    ],
    exampleSentences: [
      {
        english: 'Could you tell me what time the last ferry departs?',
        sentenceType: 'interrogative',
        usageContext: 'Polite indirect WH-question dropping "does" and keeping "-s" on "departs"',
        highlightFocus: 'what time the last ferry departs',
        whyCorrect: 'Outer "Could you tell me" provides the question frame, so the inner clause uses statement order.',
      },
      {
        english: 'Do you happen to know whether the pharmacy is open on public holidays?',
        sentenceType: 'interrogative',
        usageContext: 'Indirect Yes/No question introduced by "whether"',
        highlightFocus: 'whether the pharmacy is open',
        whyCorrect: '"Whether" links the inner Yes/No clause with Subject ("the pharmacy") before Verb ("is").',
      },
      {
        english: 'I’d like to know how long the repair is going to take.',
        sentenceType: 'affirmative',
        usageContext: 'Statement-framed indirect question ending in a period',
        highlightFocus: 'how long the repair is going to take',
        whyCorrect: 'Both word order ("the repair is") and punctuation (period after "I’d like to know") are accurate.',
      },
    ],
    realLifeUsage: [
      'Asking strangers for directions or help politely ("Excuse me, do you know if this bus goes downtown?").',
      'Writing courteous customer-service and workplace emails ("Could you let me know when the invoice will be processed?").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Direct Question vs Indirect Question',
        differenceSummary:
          'Direct questions invert the auxiliary ("Where did she go?"); indirect questions embed the clause in statement order ("Do you know where she went?").',
        contrastExampleA: 'Direct: Why did the server restart? (Auxiliary before subject)',
        contrastExampleB: 'Indirect: Could you explain why the server restarted? (Subject before verb)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Could you tell me where is the nearest subway station?',
        correct: 'Could you tell me where the nearest subway station is?',
        why: 'Never invert Subject and Verb after "Could you tell me"—keep "station" before "is".',
      },
      {
        incorrect: 'Do you know what time did the guests arrive?',
        correct: 'Do you know what time the guests arrived?',
        why: 'Drop "did" and restore past tense "-ed" on "arrived" inside the indirect clause.',
      },
      {
        incorrect: 'I wonder where does Maria live?',
        correct: 'I wonder where Maria lives.',
        why: 'Drop "does", add "-s" to "lives", and finish "I wonder..." with a period.',
      },
    ],
    guidedPractice: [
      {
        id: 'm15_t05_gp1',
        instruction: 'Pattern: Could you tell me why + Subject + was + V3? — Hint: Move "was" back after "the flight".',
        prompt: 'Make this question polite using "Could you tell me...": "Why was the flight delayed?"',
        modelAnswer: 'Could you tell me why the flight was delayed?',
      },
      {
        id: 'm15_t05_gp2',
        instruction: 'Pattern: Do you know if/whether + Subject + Past Verb? — Hint: Add "if", drop "did", and change "send" to "sent".',
        prompt: 'Make this question polite using "Do you know...": "Did Sam send the contract?"',
        modelAnswer: 'Do you know if Sam sent the contract?',
      },
    ],
    interactiveExercises: [
      {
        id: 'm15_t05_ex01',
        type: 'multiple_choice',
        prompt: 'Choose the grammatically correct polite indirect question:',
        options: [
          'Could you tell me how much does this jacket cost?',
          'Could you tell me how much costs this jacket?',
          'Could you tell me how much this jacket costs?',
          'Could you tell me how much is this jacket cost?',
        ],
        correctAnswer: 'Could you tell me how much this jacket costs?',
        hint: 'Drop "does" and put Subject ("this jacket") before Verb ("costs").',
        explanation: 'Inside an indirect question, drop positive "does" and place "costs" after "this jacket".',
      },
      {
        id: 'm15_t05_ex02',
        type: 'fill_in_blank',
        prompt: 'Complete the indirect Yes/No question: "Would you mind checking ___ the projector cable is in that drawer?"',
        correctAnswer: 'if',
        acceptableAnswers: ['if', 'whether'],
        hint: 'Use the connector for embedded Yes/No questions.',
        explanation: 'Embedded Yes/No clauses require "if" or "whether".',
      },
      {
        id: 'm15_t05_ex03',
        type: 'sentence_correction',
        prompt: 'Finish the indirect question for "When did the workshop begin?": "Do you remember ___?"',
        correctAnswer: 'when the workshop began',
        acceptableAnswers: ['when the workshop began', 'Do you remember when the workshop began?', 'when the workshop began?'],
        hint: 'Drop "did" and use the past tense form of "begin".',
        explanation: '"Do you remember when the workshop began?" removes "did" and puts "began" into statement order.',
      },
    ],
    quiz: [
      {
        id: 'm15_t05_q01',
        question: 'Which sentence correctly converts "Is the café open on Mondays?" into an indirect question?',
        options: [
          'Do you know is the café open on Mondays?',
          'Do you know if is the café open on Mondays?',
          'Do you know if the café is open on Mondays?',
          'Do you know does the café open on Mondays?',
        ],
        correctIndex: 2,
        explanation: 'Add "if" (or "whether") and place "the café" before "is".',
      },
      {
        id: 'm15_t05_q02',
        question: 'Which indirect structure should end with a period rather than a question mark?',
        options: [
          'Could you tell me where the gate is',
          'Do you know when the train arrives',
          'I wonder why the hallway light isn’t working',
          'Would you mind telling me who called',
        ],
        correctIndex: 2,
        explanation: '"I wonder..." is a declarative opener, so the whole sentence is a statement ending in a period.',
      },
    ],
    summary:
      'Indirect questions soften requests by putting a polite opener first and using normal Subject + Verb statement order (plus "if/whether" for Yes/No) inside the embedded clause.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m15_t06',
    title: 'Negative Statements',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Form accurate negative statements across "be", modals, perfect tenses, and simple tenses.',
      'Avoid the double-negative trap when using "nobody, nothing, never, nowhere".',
      'Use "not + any" vs "no" cleanly without changing intended meaning.',
    ],
    introduction:
      'Saying what is NOT true, what didn’t happen, or what isn’t allowed takes more than dropping "no" in front of a verb. English places "not" carefully after the first auxiliary—and counts double negatives carefully.',
    definition:
      'A negative statement denies or contradicts an action, state, or quantity, formed by placing "not" (or "-n’t") directly after the first auxiliary verb or "be", by inserting "do/does/did + not + V1" for simple verbs, or by using a single negative pronoun/adverb such as "no, never, nobody, nothing".',
    detailedEnglishExplanation:
      'Like questions, negatives follow two tracks: (1) EXISTING AUXILIARY OR "BE": Insert "not" right after the FIRST auxiliary verb ("She is not listening", "They wouldn’t have known", "He has not replied"). (2) NO AUXILIARY (Simple Present / Simple Past): Insert "do not (don’t) / does not (doesn’t) / did not (didn’t)" before the base verb V1 ("She doesn’t live here", "We didn’t see them"). (3) SINGLE NEGATIVE RULE: Standard English allows only ONE negative marker per clause. Choose EITHER a negative verb + "any/anyone/anything/ever" ("I don’t have ANY cash") OR a positive verb + "no/nobody/nothing/never" ("I have NO cash")—never both together!',
    rulesAndStructures: [
      {
        ruleTitle: 'Standard Verb Negation',
        pattern: 'Aux/Be + not + ...  |  Do/Does/Did + not + Base Verb (V1)',
        explanation:
          'Never place "not" directly before a main verb without an auxiliary ("I not like" is invalid—say "I do not like").',
        examples: [
          'The parcel has not arrived yet.',
          'Liam didn’t attend yesterday’s briefing.',
        ],
      },
      {
        ruleTitle: 'Single-Negative Rule ("not ... any" = "no")',
        pattern: 'Negative Verb + any/anyone/anything/anywhere  =  Positive Verb + no/nobody/nothing/nowhere',
        explanation:
          'Never combine a negative verb ("didn’t, wasn’t, never") with another negative pronoun ("nothing, nobody, nowhere").',
        examples: [
          'We didn’t find any mistakes. = We found no mistakes.',
          'Nobody answered the phone. (NOT "Nobody didn’t answer.")',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Placing "don’t / doesn’t / didn’t" before V1 and "isn’t / aren’t / can’t" correctly.',
        explanation:
          'Never just write "no" or "not" alone before an action verb! Use "don’t / doesn’t / didn’t" + plain verb ("I don’t know", NOT "I no know"). After "doesn’t" and "didn’t", keep the main verb plain!',
        keyRules: [
          'Use "doesn’t + V1" for he/she/it ("She doesn’t drive").',
          'Use "didn’t + V1" for past ("He didn’t call", NOT "didn’t called").',
        ],
        examples: [
          'My phone isn’t charging.',
          'They didn’t hear the doorbell.',
        ],
      },
      Intermediate: {
        focus: 'Eliminating double negatives, negating "have to", and negating infinitives/gerunds ("not to go", "not knowing").',
        explanation:
          'Notice how negation changes meaning in modals: "don’t have to" means NO obligation (optional), whereas "mustn’t" means PROHIBITED! To negate an infinitive or "-ing" verb phrase, put "not" directly BEFORE "to" or "-ing" ("She decided not to apply"; "Not knowing the code, we waited outside").',
        keyRules: [
          'Standard English rejects double negatives ("I didn’t see anyone", NOT "I didn’t see nobody").',
          'Place "not" BEFORE "to + V1" and "V-ing" ("We promised not to tell").',
        ],
        examples: [
          'You don’t have to bring a laptop—computers are provided.',
          'They chose not to renew the lease.',
        ],
      },
      Advanced: {
        focus: 'Scope of negation ("all ... not" vs "not all"), transferred negation ("I don’t think..."), and negative inversion ("Never have I...").',
        explanation:
          'In English, "I don’t think she’s ready" transfers "not" to the reporting verb ("think") rather than saying "I think she isn’t ready". Also distinguish partial negation ("Not every attendee agreed") from total negation ("None of the attendees agreed"). Literary/formal style sometimes places negative adverbs first with inversion ("Rarely have we seen such accuracy").',
        keyRules: [
          'Prefer transferred negation with "think, believe, suppose, expect" ("I don’t suppose you’ve seen my glasses?").',
          'Check scope carefully: "Both candidates didn’t pass" is ambiguous—write "Neither candidate passed" or "Only one candidate passed".',
        ],
        examples: [
          'Neither option met the safety threshold.',
          'Seldom has a first-year design team delivered results so quickly.',
        ],
      },
    },
    examples: [
      'She isn’t ready.',
      'We don’t agree.',
      'He didn’t call.',
      'I have no time.',
      'Try not to rush.',
    ],
    exampleSentences: [
      {
        english: 'The courier didn’t leave any instructions at the reception desk.',
        usageContext: 'Past simple negative paired cleanly with "any"',
        highlightFocus: 'didn’t leave any',
        whyCorrect: '"Didn’t" takes base V1 "leave" and standard negative-polarity determiner "any".',
      },
      {
        english: 'Having no spare battery, the photographer decided not to risk another hike.',
        usageContext: 'Negating an infinitive with "not to + V1" plus single negative "no"',
        highlightFocus: 'no spare battery ... not to risk',
        whyCorrect: '"No" negates the first phrase and "not" stands cleanly right before "to risk".',
      },
      {
        english: 'None of the backup drives were affected by the power surge.',
        usageContext: 'Total negation with "None of..." and positive verb "were"',
        highlightFocus: 'None of ... were affected',
        whyCorrect: '"None" already carries the negative meaning, so the verb stays positive.',
      },
    ],
    realLifeUsage: [
      'Correcting double negatives in emails and school essays ("didn’t find anything", not "didn’t find nothing").',
      'Explaining optional vs forbidden steps clearly ("You don’t have to wear a tie").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: '"No" vs "Not"',
        differenceSummary:
          '"No" acts as a determiner directly before a noun ("no water, no excuses"); "not" negates verbs, adjectives, adverbs, or quantifiers ("not cold, not enough, did not go").',
        contrastExampleA: 'We have no printer paper left. (before noun "printer paper")',
        contrastExampleB: 'We do not have any printer paper left. (negates verb "do have")',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'I didn’t say nothing about the surprise party.',
        correct: 'I didn’t say anything about the surprise party.',
        why: 'Avoid double negatives ("didn’t" + "nothing"); pair "didn’t" with "anything" (or write "I said nothing").',
      },
      {
        incorrect: 'She told us to not touch the wet paint.',
        correct: 'She told us not to touch the wet paint.',
        why: 'Place "not" before "to + verb" in standard formal and academic English.',
      },
      {
        incorrect: 'My brother doesn’t likes spicy food.',
        correct: 'My brother doesn’t like spicy food.',
        why: 'Always drop "-s" from the main verb after "doesn’t".',
      },
    ],
    guidedPractice: [
      {
        id: 'm15_t06_gp1',
        instruction: 'Pattern: didn’t + V1 + anybody/anyone — Hint: Pair "didn’t see" with "anyone" or "anybody".',
        prompt: 'Make this sentence negative without a double negative: "They saw nobody in the lobby." (Start with "They didn’t...")',
        modelAnswer: 'They didn’t see anyone in the lobby.',
      },
      {
        id: 'm15_t06_gp2',
        instruction: 'Pattern: Remember + not to + V1 — Hint: Put "not" directly before "to unplug".',
        prompt: 'Rewrite using "not to": "Remember that you shouldn’t unplug the router." (Start with "Remember...")',
        modelAnswer: 'Remember not to unplug the router.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm15_t06_ex01',
        type: 'multiple_choice',
        prompt: 'Which negative sentence is grammatically standard?',
        options: [
          'Hardly nobody noticed the tiny typo.',
          'We couldn’t find nowhere to park.',
          'She hasn’t received any reply yet.',
          'He no wants to join the trip.',
        ],
        correctAnswer: 'She hasn’t received any reply yet.',
        hint: 'Look for a single clear negative marker paired with "any".',
        explanation: '"Hasn’t received any..." avoids double negatives and uses proper auxiliary negation.',
      },
      {
        id: 'm15_t06_ex02',
        type: 'fill_in_blank',
        prompt: 'Complete cleanly: "Dr. Kim advised the patients ___ skip their morning medication." (two words)',
        correctAnswer: 'not to',
        acceptableAnswers: ['not to'],
        hint: 'Negate an infinitive verb phrase.',
        explanation: 'Negating an infinitive places "not" before "to": "advised the patients not to skip...".',
      },
      {
        id: 'm15_t06_ex03',
        type: 'sentence_correction',
        prompt: 'Fix the double negative: "Tom didn’t bring nothing to the picnic."',
        correctAnswer: 'Tom didn’t bring anything to the picnic.',
        acceptableAnswers: [
          'Tom didn’t bring anything to the picnic.',
          "Tom didn't bring anything to the picnic.",
          'Tom brought nothing to the picnic.',
        ],
        hint: 'Change "nothing" to "anything" (or use positive "brought nothing").',
        explanation: 'Standard English pairs "didn’t" with "anything", or removes "didn’t" and keeps "brought nothing".',
      },
    ],
    quiz: [
      {
        id: 'm15_t06_q01',
        question: 'Which sentence correctly avoids a double negative?',
        options: [
          'I never go nowhere without my notebook.',
          'We don’t need no extra chairs.',
          'Nobody didn’t remember the lock code.',
          'I couldn’t see anything through the fog.',
        ],
        correctIndex: 3,
        explanation: '"Couldn’t ... anything" uses exactly one negative marker.',
      },
      {
        id: 'm15_t06_q02',
        question: 'Which sentence expresses "not" cleanly with a simple present third-person verb?',
        options: [
          'The copier doesn’t prints double-sided pages.',
          'The copier not prints double-sided pages.',
          'The copier doesn’t print double-sided pages.',
          'The copier isn’t print double-sided pages.',
        ],
        correctIndex: 2,
        explanation: '"Doesn’t" carries singular present negation, leaving "print" in base form V1.',
      },
    ],
    summary:
      'Negate verbs by putting "not" after the first auxiliary (or adding "don’t/doesn’t/didn’t + V1"), keep only one negative word per clause, and place "not" before "to" in infinitives.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m15_t07',
    title: 'Negative Questions',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Form contracted and uncontracted negative Yes/No and WH-questions in the exact right word order.',
      'Understand the pragmatic uses of negative questions: surprise, checking expectations, and polite persuasion.',
      'Answer negative questions accurately using "Yes" (positive fact) or "No" (negative fact) without confusion.',
    ],
    introduction:
      '"Didn’t you hear the announcement?" or "Why isn’t the heater working?"—negative questions express surprise, check something you expected to be true, or make warm suggestions ("Why don’t we take a break?"). Answering them also follows a strict English logic rule!',
    definition:
      'A negative question is an interrogative containing "not" or "-n’t", used to express surprise, confirm an expected positive fact, voice polite criticism, or make a suggestion, with contracted "-n’t" moving before the subject and full "not" staying after the subject.',
    detailedEnglishExplanation:
      'Pay close attention to the TWO different word orders for negative questions: (1) CONTRACTED (everyday spoken/standard): Attach "-n’t" directly to the fronted auxiliary ("Didn’t you get my email?"; "Why doesn’t he answer?"). Remember "Aren’t I...?" for first-person "I am" ("Aren’t I invited?"). (2) UNCONTRACTED (formal or emphatic): Invert ONLY the auxiliary before the subject and keep "not" AFTER the subject ("Did you NOT get my email?"; "Are they NOT ready yet?"). Crucially, English answers depend strictly on the REALITY of the fact—not whether you agree with the negative wording! For "Didn’t you lock the door?": if you DID lock it, answer "Yes, I did." If you did NOT lock it, answer "No, I didn’t."',
    rulesAndStructures: [
      {
        ruleTitle: 'Contracted vs Formal Uncontracted Order',
        pattern: 'Contracted: Aux-n’t + Subject + Verb?  |  Formal/Emphatic: Aux + Subject + not + Verb?',
        explanation:
          'Never place uncontracted "not" directly before the subject (*"Did not you go?" is always wrong).',
        examples: [
          'Haven’t you seen the updated timetable yet? (natural contracted)',
          'Have you not seen the updated timetable yet? (formal / emphatic)',
        ],
      },
      {
        ruleTitle: 'Answering Negative Questions by Fact',
        pattern: 'Positive truth -> Yes, I did / Yes, it is.  |  Negative truth -> No, I didn’t / No, it isn’t.',
        explanation:
          'Ignore the "n’t" in the question when choosing "Yes" vs "No"—focus purely on whether the underlying fact happened or not.',
        examples: [
          'Q: Aren’t you coming tonight? — A: Yes, I am! (coming) / No, I’m not. (staying home)',
          'Q: Didn’t she finish the report? — A: Yes, she finished an hour ago.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Everyday contracted negative questions ("Don’t you...?", "Isn’t it...?") and "Why don’t we...?" suggestions.',
        explanation:
          'Start directly with "Isn’t, Aren’t, Don’t, Doesn’t, Didn’t, Can’t". Saying "Why don’t we...?" is a friendly suggestion, NOT a complaint!',
        keyRules: [
          'Put "-n’t" together with the first helper word before the subject ("Didn’t you call?").',
          'Answer "Yes" if the fact is positive, "No" if the fact is negative.',
        ],
        examples: [
          'Isn’t that your umbrella by the door?',
          'Why don’t we grab lunch together?',
        ],
      },
      Intermediate: {
        focus: 'Contrast between contracted order ("Wasn’t he there?") and uncontracted formal order ("Was he not there?").',
        explanation:
          'Many learners mistakenly write *"Did not you see it?" when trying to sound formal. Remember: as soon as you separate "not", the subject MUST sit between the auxiliary and "not" ("Did you not see it?").',
        keyRules: [
          'Formal uncontracted order: Auxiliary + Subject + NOT + Verb.',
          'Contracted negative "I am" question: "Aren’t I...?" ("Am I not...?" when formal).',
        ],
        examples: [
          'Why did the team not report the bug earlier?',
          'Aren’t I supposed to sign page two as well?',
        ],
      },
      Advanced: {
        focus: 'Pragmatic nuances: surprise, polite invitations ("Won’t you come in?"), and rhetorical emphasis.',
        explanation:
          'Negative questions serve powerful social roles: polite invitations ("Won’t you have a seat?"), persuasive sales/host offers ("Wouldn’t you prefer a quieter table?"), and rhetorical agreement ("Isn’t that just typical?"). Note how "Why not + V1?" shortens negative suggestions cleanly ("Why not test both versions?").',
        keyRules: [
          'Use "Why didn’t + Subject" for past regret/inquiry; "Why not + V1" for open suggestions.',
          'Always verify Yes/No answers against factual polarity when answering international colleagues.',
        ],
        examples: [
          'Wouldn’t it be safer to back up the database before running the script?',
          'Why not schedule a brief check-in before Friday’s deadline?',
        ],
      },
    },
    examples: [
      'Didn’t you hear?',
      'Isn’t she coming?',
      'Why don’t we start?',
      'Aren’t I early?',
      'Have they not arrived?',
    ],
    exampleSentences: [
      {
        english: 'Didn’t you tell me earlier that the museum stays open until eight?',
        sentenceType: 'interrogative',
        usageContext: 'Checking an expected positive fact with mild surprise',
        highlightFocus: 'Didn’t you tell',
        whyCorrect: 'Contracted "Didn’t" moves before "you" while "tell" stays in base form V1.',
      },
      {
        english: 'Did the committee not consider the environmental impact report?',
        sentenceType: 'interrogative',
        usageContext: 'Formal uncontracted negative question in an interview or report',
        highlightFocus: 'Did the committee not consider',
        whyCorrect: 'When uncontracted, "not" stands cleanly AFTER the subject ("the committee").',
      },
      {
        english: 'Wait—you haven’t paid yet? No, I haven’t; the card terminal is offline.',
        sentenceType: 'interrogative',
        usageContext: 'Answering a negative question accurately according to the negative reality',
        highlightFocus: 'haven’t paid ... No, I haven’t',
        whyCorrect: 'Because the payment has NOT occurred, the correct English reply starts with "No, I haven’t".',
      },
    ],
    realLifeUsage: [
      'Making gentle suggestions in teams ("Why don’t we split the slides evenly?").',
      'Double-checking assumptions politely ("Hasn’t the invoice been approved already?").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Contracted ("Isn’t she...?") vs Uncontracted ("Is she not...?")',
        differenceSummary:
          'Contracted "-n’t" travels before the subject; uncontracted "not" stays after the subject ("Is she not...?").',
        contrastExampleA: 'Contracted: Why didn’t you mention the outage? (natural speech)',
        contrastExampleB: 'Uncontracted: Why did you not mention the outage? (formal / emphatic)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Did not you receive the confirmation code?',
        correct: 'Didn’t you receive the confirmation code?',
        why: 'Never put uncontracted "not" before the subject—contract to "Didn’t you" or write "Did you not".',
      },
      {
        incorrect: 'Q: Haven’t you eaten lunch yet? — A: Yes, I haven’t.',
        correct: 'Q: Haven’t you eaten lunch yet? — A: No, I haven’t.',
        why: 'In English, a negative fact always pairs with "No" ("No, I haven’t"), never "Yes, I haven’t".',
      },
      {
        incorrect: 'Amn’t I supposed to sit in Row B?',
        correct: 'Aren’t I supposed to sit in Row B?',
        why: 'Use "Aren’t I...?" in contracted questions (or formal "Am I not...?").',
      },
    ],
    guidedPractice: [
      {
        id: 'm15_t07_gp1',
        instruction: 'Pattern: Does + Subject + not + V1 — Hint: Separate "Does" and "not" around "your office".',
        prompt: 'Rewrite formally without contractions: "Doesn’t your office accept digital signatures?"',
        modelAnswer: 'Does your office not accept digital signatures?',
      },
      {
        id: 'm15_t07_gp2',
        instruction: 'Pattern: No, I didn’t. — Hint: Match the negative reality ("did not bring") with "No".',
        prompt: 'Answer truthfully if you DID NOT bring a pen to: "Didn’t you bring a pen?"',
        modelAnswer: 'No, I didn’t.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm15_t07_ex01',
        type: 'multiple_choice',
        prompt: 'Which uncontracted negative question has accurate formal word order?',
        options: [
          'Were not the passengers informed?',
          'Did not she lock the gate?',
          'Why did you not submit the form before noon?',
          'Has not the printer stopped working?',
        ],
        correctAnswer: 'Why did you not submit the form before noon?',
        hint: 'When uncontracted, "not" stands AFTER the subject.',
        explanation: 'Separating "not" requires "Auxiliary + Subject + not + Verb": "did you not submit".',
      },
      {
        id: 'm15_t07_ex02',
        type: 'multiple_choice',
        prompt: 'Your friend asks: "Aren’t you tired after that 10-hour flight?" You actually feel wide awake and NOT tired. What is the accurate English reply?',
        options: [
          'Yes, I’m not tired.',
          'No, I’m actually wide awake!',
          'Yes, I didn’t.',
          'No, I am tired.',
        ],
        correctAnswer: 'No, I’m actually wide awake!',
        hint: 'Reply according to whether you ARE tired ("Yes") or NOT tired ("No").',
        explanation: 'Because the fact is "I am NOT tired", English starts with "No".',
      },
      {
        id: 'm15_t07_ex03',
        type: 'fill_in_blank',
        prompt: 'Complete the contracted negative question: "___ I next on the dentist’s list?"',
        correctAnswer: 'Aren’t',
        acceptableAnswers: ['Aren’t', "Aren't"],
        hint: 'Irregular contracted negative for "I am".',
        explanation: 'Contracted negative questions with "I am" always use "Aren’t I...?".',
      },
    ],
    quiz: [
      {
        id: 'm15_t07_q01',
        question: 'Which sentence correctly expresses a friendly suggestion?',
        options: [
          'Why don’t we test the new microphone before the guests arrive?',
          'Why not we test the new microphone before the guests arrive?',
          'Don’t why we test the new microphone?',
          'Why we don’t test the new microphone?',
        ],
        correctIndex: 0,
        explanation: '"Why don’t we + V1?" is the standard polite suggestion structure.',
      },
      {
        id: 'm15_t07_q02',
        question: 'Someone asks: "Didn’t Maya finish the slides?" Maya DID finish them. How do you answer?',
        options: [
          'No, she finished them an hour ago.',
          'Yes, she didn’t finish them.',
          'Yes, she did—she finished an hour ago.',
          'No, she did.',
        ],
        correctIndex: 2,
        explanation: 'Because the underlying fact is positive ("she finished"), answer "Yes, she did".',
      },
    ],
    summary:
      'Put "-n’t" before the subject in everyday negative questions (or put "not" AFTER the subject in formal style), and answer "Yes" or "No" strictly according to the real facts.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m15_t08',
    title: 'Short Answers',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 11,
    learningObjectives: [
      'Respond naturally to Yes/No questions using "Yes/No + Pronoun + Auxiliary" instead of bare one-word replies.',
      'Avoid contracting positive short answers ("Yes, I am", never *"Yes, I’m").',
      'Use modal and auxiliary ellipsis ("Yes, I think so", "No, I don’t think so") politely in conversation.',
    ],
    introduction:
      'In English, saying just "Yes." or "No." can feel slightly blunt, while repeating the whole sentence ("Yes, I went to the library yesterday") sounds robotic. Short answers hit the sweet spot—polite, natural, and crisp.',
    definition:
      'A short answer is a concise response to a Yes/No question (or statement) formed with "Yes" or "No", a subject pronoun, and the matching auxiliary verb (or "be"), without repeating the main verb phrase.',
    detailedEnglishExplanation:
      'Follow three simple rules: (1) MIRROR THE FIRST AUXILIARY + PRONOUN: Match the tense and helper verb from the question, and change nouns to pronouns ("Did the train arrive?" -> "Yes, it did." / "No, it didn’t."). Remember "you -> I/we" ("Are you ready?" -> "Yes, I am."). (2) NEVER CONTRACT POSITIVE SHORT ANSWERS: You can contract negative short answers ("No, I’m not", "No, she hasn’t"), but NEVER contract a positive short answer at the end of a reply (*"Yes, he’s" or *"Yes, they’ve" is ungrammatical—always write "Yes, he is" / "Yes, they have"). (3) USE "SO / NOT" WITH OPINION VERBS: When uncertain, say "Yes, I think so / I hope so / I believe so" or "No, I don’t think so / I hope not / I’m afraid not".',
    rulesAndStructures: [
      {
        ruleTitle: 'Standard Short-Answer Formula',
        pattern: 'Yes, + Pronoun + Full Auxiliary.  |  No, + Pronoun + Contracted Aux-n’t.',
        explanation:
          'Never end a positive short answer with a contraction ("Yes, I am", NOT "Yes, I’m").',
        examples: [
          'Have they sent the confirmation? — Yes, they have. / No, they haven’t.',
          'Does Liam work on Saturdays? — Yes, he does. / No, he doesn’t.',
        ],
      },
      {
        ruleTitle: 'Polite Uncertain Replies ("so" / "not")',
        pattern: 'I think so / I hope so / I suppose so  |  I don’t think so / I hope not / I’m afraid not',
        explanation:
          'Use "so" for positive guesses and "not" (or "don’t think so") for negative guesses instead of repeating the whole clause.',
        examples: [
          'Will it rain during the picnic? — I hope not!',
          'Is Dr. Reed in her office today? — I believe so.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Matching "Do/Does/Did/Is/Are/Can" questions with the right pronoun and helper.',
        explanation:
          'Listen to the VERY FIRST word of the question! If it starts with "Did...", answer with "did/didn’t". If it starts with "Are you...", answer with "I am / I’m not" (or "we are / we aren’t").',
        keyRules: [
          'Never say *"Yes, I’m" or *"Yes, she’s"—always write full "Yes, I am" / "Yes, she is".',
          'Never repeat the main verb after "do/did" in a short answer ("Yes, I do", NOT "Yes, I do like").',
        ],
        examples: [
          'Can you drive? — Yes, I can.',
          'Did Sarah call? — No, she didn’t.',
        ],
      },
      Intermediate: {
        focus: 'Short answers with compound tenses ("have been", "would have") and "so / neither" agreement replies.',
        explanation:
          'In multi-word verb questions ("Have you been studying?"), keep just the first auxiliary ("Yes, I have"), or keep "have been" / "would have" when avoiding ambiguity ("Could he have forgotten? — Yes, he could have"). To agree with statements, use "So + Aux + I" ("I’m tired. — So am I") or "Neither + Aux + I" ("I didn’t hear it. — Neither did I").',
        keyRules: [
          'Positive agreement: "So + Auxiliary + Subject" ("She speaks Italian. — So does Leo").',
          'Negative agreement: "Neither + Auxiliary + Subject" ("I haven’t eaten. — Neither have I").',
        ],
        examples: [
          'Were you waiting long? — No, I wasn’t.',
          'I can’t find my badge. — Neither can I!',
        ],
      },
      Advanced: {
        focus: '"I’m afraid so/not", hedging replies, and pro-form "to" ellipsis ("I’d love to").',
        explanation:
          'When replying to invitations or wishes involving infinitives ("Would you like to join us?"), end cleanly on "to" ("Yes, I’d love to!", "No, I meant not to"). Notice also how "think/expect/suppose" permit "I don’t think so", whereas "hope/be afraid" ONLY take "I hope not" and "I’m afraid not" (never *"I don’t hope so").',
        keyRules: [
          'Never say *"I don’t hope so" or *"I’m not afraid so"—always use "I hope not" and "I’m afraid not".',
          'Keep trailing "to" for infinitive invitations ("Are you going to apply? — I plan to.").',
        ],
        examples: [
          'Did the shipment miss the ferry? — I’m afraid so.',
          'Will the repairs delay the opening? — We certainly hope not.',
        ],
      },
    },
    examples: [
      'Yes, I am.',
      'No, she didn’t.',
      'Yes, they have.',
      'I think so.',
      'I’m afraid not.',
    ],
    exampleSentences: [
      {
        english: 'Are you attending the afternoon workshop? — Yes, I am.',
        usageContext: 'Full uncontracted positive short answer ("Yes, I am")',
        highlightFocus: 'Yes, I am',
        whyCorrect: 'Switches "you" to "I", matches "be", and avoids illegal trailing contraction *"Yes, I’m".',
      },
      {
        english: 'Will the ferry still run if the fog thickens? — I’m afraid not.',
        usageContext: 'Polite negative short reply using "I’m afraid not"',
        highlightFocus: 'I’m afraid not',
        whyCorrect: '"I’m afraid not" delivers unwelcome negative news softly and naturally.',
      },
      {
        english: 'Have the interns finished cataloging the books? — Yes, they have.',
        usageContext: 'Noun subject ("the interns") replaced by pronoun ("they") + matching auxiliary',
        highlightFocus: 'Yes, they have',
        whyCorrect: 'Converts plural noun to "they" and mirrors "Have".',
      },
    ],
    realLifeUsage: [
      'Sounding courteous and natural in quick customer or team check-ins ("Did it go through? — Yes, it did!").',
      'Agreeing cleanly in small talk ("I love autumn weather. — So do I!").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Positive Short Answer vs Negative Short Answer',
        differenceSummary:
          'Negative short answers naturally contract ("No, he isn’t"); positive short answers MUST stay uncontracted ("Yes, he is").',
        contrastExampleA: 'No, she isn’t. / No, she’s not. (valid negative contractions)',
        contrastExampleB: 'Yes, she is. (valid positive; NEVER *"Yes, she’s.")',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Is the conference room free? — Yes, it’s.',
        correct: 'Is the conference room free? — Yes, it is.',
        why: 'Never end a positive short answer with a contraction like "it’s" or "I’m".',
      },
      {
        incorrect: 'Do you enjoy hiking? — Yes, I enjoy.',
        correct: 'Do you enjoy hiking? — Yes, I do.',
        why: 'Short answers drop the main verb and end on the auxiliary ("do"), not the main verb.',
      },
      {
        incorrect: 'Will the test be postponed? — I don’t hope so.',
        correct: 'Will the test be postponed? — I hope not.',
        why: '"Hope" always negates with "I hope not", never *"I don’t hope so".',
      },
    ],
    guidedPractice: [
      {
        id: 'm15_t08_gp1',
        instruction: 'Pattern: Yes, + Pronoun + did. — Hint: Replace "your sister" with "she" and match "Did".',
        prompt: 'Write a natural positive short answer to: "Did your sister pass her driving test?"',
        modelAnswer: 'Yes, she did.',
      },
      {
        id: 'm15_t08_gp2',
        instruction: 'Pattern: I hope not. — Hint: Remember that "hope" does not use "don’t ... so".',
        prompt: 'Give a polite negative reply using "hope": "Do you think the flight will be canceled?"',
        modelAnswer: 'I hope not.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm15_t08_ex01',
        type: 'multiple_choice',
        prompt: 'Choose the ONLY grammatically correct positive short answer to "Has the courier arrived?"',
        options: ['Yes, he’s.', 'Yes, he did.', 'Yes, he has.', 'Yes, arrived.'],
        correctAnswer: 'Yes, he has.',
        hint: 'Match auxiliary "Has" and avoid ending with a contraction.',
        explanation: 'Positive short answers keep the full auxiliary ("Yes, he has") without contracting.',
      },
      {
        id: 'm15_t08_ex02',
        type: 'fill_in_blank',
        prompt: 'Complete the polite negative agreement: "I haven’t seen the new schedule yet." — "___ have I."',
        correctAnswer: 'Neither',
        acceptableAnswers: ['Neither', 'Nor'],
        hint: 'Used to agree with a negative statement before inverted "have I".',
        explanation: '"Neither + auxiliary + subject" agrees politely with a negative statement.',
      },
      {
        id: 'm15_t08_ex03',
        type: 'multiple_choice',
        prompt: 'Reply politely if you doubt the printer is fixed: "Is the printer working again?"',
        options: ['I don’t hope so.', 'I think not so.', 'I don’t think so.', 'Yes, it’s.'],
        correctAnswer: 'I don’t think so.',
        hint: '"Think" normally uses "I don’t think so".',
        explanation: '"I don’t think so" is the natural polite negative reply with "think".',
      },
    ],
    quiz: [
      {
        id: 'm15_t08_q01',
        question: 'Which short answer is grammatically INCORRECT?',
        options: [
          'Are you ready? — Yes, I am.',
          'Were they late? — No, they weren’t.',
          'Is your laptop charged? — Yes, it’s.',
          'Can you help? — Yes, I can.',
        ],
        correctIndex: 2,
        explanation: 'Never end a positive short answer with a contraction (*"Yes, it’s" -> "Yes, it is").',
      },
      {
        id: 'm15_t08_q02',
        question: 'Which response correctly agrees with "I’m looking forward to Friday"?',
        options: ['So do I!', 'Neither am I!', 'So am I!', 'So I am!'],
        correctIndex: 2,
        explanation: 'Mirror the verb "am" in the positive agreement pattern "So + am + I!".',
      },
    ],
    summary:
      'Build natural short answers with "Yes/No + pronoun + matching auxiliary", never contract the end of positive short answers ("Yes, I am"), and use "so/not" with opinion verbs.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m15_t09',
    title: 'Common Mistakes in Questions and Negation',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Spot and repair the six highest-frequency errors in English questions and negatives.',
      'Audit verb forms after "do/does/did", inversion inside direct vs indirect questions, and negative polarity.',
      'Proofread emails, forms, and spoken prompts rapidly using a 4-point diagnostic checklist.',
    ],
    introduction:
      'Even advanced speakers occasionally slip on questions and negatives when speaking fast—keeping "-ed" after "did", inverting inside "Could you tell me...", or stacking two negatives. This diagnostic clinic trains your eye to catch and fix every single one.',
    definition:
      'Error analysis in questions and negation targets systematic breakdowns involving auxiliary omission, double tense/agreement marking, improper subject–verb inversion in indirect or subject questions, double negatives, and malformed question tags.',
    detailedEnglishExplanation:
      'Run every question or negative sentence through four fast checks: (1) DOUBLE MARKING CHECK: After "do/does/did" or a modal, the main verb MUST be base V1 (*"Did she went?"* -> "Did she go?"; *"He doesn’t likes"* -> "He doesn’t like"). (2) AUXILIARY CHECK: Simple action verbs need "do/does/did" (*"Where you live?"* -> "Where do you live?"; *"I not know"* -> "I don’t know"); conversely, never add "do" to "be" (*"Do you be ready?"* -> "Are you ready?"). (3) WORD-ORDER BOUNDARY CHECK: Direct object questions INVERT ("Where IS he?"); Subject questions ("Who CALLED?") and Indirect questions ("Do you know where he IS?") NEVER invert and NEVER take positive "do/does/did". (4) SINGLE NEGATIVE & TAG CHECK: One negative per clause (*"didn’t see nobody"* -> "didn’t see anyone") and opposite polarity in standard tags.',
    rulesAndStructures: [
      {
        ruleTitle: 'Diagnostic Rule 1 — One Tense Marker Only',
        pattern: 'Do/Does/Did (+ not) + Base Verb (V1)',
        explanation:
          'Never keep past "-ed" or third-person "-s" on the main verb when "does" or "did" is already present.',
        examples: [
          'Incorrect: Did they arrived safely? -> Correct: Did they arrive safely?',
          'Incorrect: She doesn’t wants tea. -> Correct: She doesn’t want tea.',
        ],
      },
      {
        ruleTitle: 'Diagnostic Rule 2 — Direct vs Indirect / Subject Boundary',
        pattern: 'Direct Object Q: Aux + S + V  |  Subject Q: WH + V  |  Indirect Q: Opener + WH/if + S + V',
        explanation:
          'Never add "did" to a positive simple subject question, and never keep question inversion inside an indirect question.',
        examples: [
          'Incorrect: Who did break the mug? -> Correct: Who broke the mug?',
          'Incorrect: Tell me where is the exit. -> Correct: Tell me where the exit is.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Fixing missing "do/does/did", double past ("didn’t went"), and "I no + verb".',
        explanation:
          'Every time you write "didn’t", "doesn’t", "Did", or "Does", point at the next main verb and strip off "-s" or "-ed"!',
        keyRules: [
          'Always use "don’t / doesn’t / didn’t" instead of "no" or bare "not" before action verbs.',
          'Keep "be" separate from "do" ("Is he busy?", not "Does he is busy?").',
        ],
        examples: [
          'Incorrect: I no understand. -> Correct: I don’t understand.',
          'Incorrect: Did she saw you? -> Correct: Did she see you?',
        ],
      },
      Intermediate: {
        focus: 'Eliminating indirect-question inversion, subject-question "did", and double negatives.',
        explanation:
          'When joining two clauses ("Can you tell me..." + "where does he work?"), flatten the second part immediately ("where he works"). Likewise, drop double negatives ("nobody didn’t" -> "nobody did" / "nobody saw").',
        keyRules: [
          'Flatten indirect questions to Subject + Verb order and drop positive "do/does/did".',
          'Semi-negative words ("hardly, never, nobody") take positive tags and "any/anyone".',
        ],
        examples: [
          'Incorrect: Do you know how much did it cost? -> Correct: Do you know how much it cost?',
          'Incorrect: He hardly slept, didn’t he? -> Correct: He hardly slept, did he?',
        ],
      },
      Advanced: {
        focus: 'Resolving uncontracted "not" placement, ambiguous negative scope, and elliptical short-answer traps.',
        explanation:
          'In formal uncontracted negative questions, keep "not" AFTER the subject ("Did the panel not review the data?"). Avoid ambiguous "All X are not Y"—choose "Not all X are Y" (partial) or "None of X are Y" (total). Finally, never end a positive short answer with a contraction (*"Yes, I’ve"* -> "Yes, I have").',
        keyRules: [
          'Uncontracted negative questions: Aux + Subject + not + V ("Why was she not notified?").',
          'Never contract positive final short answers ("Yes, they are", never *"Yes, they’re").',
        ],
        examples: [
          'Incorrect: Did not the team check the backups? -> Correct: Did the team not check the backups?',
          'Incorrect: All guests didn’t arrive on time. -> Clearer: Not all guests arrived on time.',
        ],
      },
    },
    examples: [
      'Did he go? (not *Did he went?)',
      'Where is she? / Tell me where she is.',
      'Who called? (not *Who did call?)',
      'I saw nobody. / I didn’t see anybody.',
    ],
    exampleSentences: [
      {
        english: 'Could you let me know when the new branch opens?',
        sentenceType: 'interrogative',
        usageContext: 'Indirect question avoiding both "does" and inverted verb order',
        highlightFocus: 'when the new branch opens',
        whyCorrect: 'Places Subject ("the new branch") before Verb ("opens") without "does".',
      },
      {
        english: 'Who organized the orientation session for the new hires?',
        sentenceType: 'interrogative',
        usageContext: 'Subject question avoiding unnecessary "did"',
        highlightFocus: 'Who organized',
        whyCorrect: 'Direct statement order after "Who" accurately asks for the subject.',
      },
      {
        english: 'She doesn’t have any meetings scheduled before noon.',
        usageContext: 'Correct negative statement pairing "doesn’t + V1" with "any"',
        highlightFocus: 'doesn’t have any',
        whyCorrect: 'Drops "-s" from "has" after "doesn’t" and avoids double negative "no".',
      },
    ],
    realLifeUsage: [
      'Self-editing workplace messages and exam essays under time pressure.',
      'Conducting polite interviews and customer-support conversations cleanly.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Direct Question vs Embedded Clause in One Glance',
        differenceSummary:
          'Standalone questions invert ("Where did they park?"); embedded clauses after "Tell me / Do you know / I wonder" flatten back to statement order ("Tell me where they parked.").',
        contrastExampleA: 'Why didn’t the alarm ring? (direct negative question)',
        contrastExampleB: 'I don’t know why the alarm didn’t ring. (embedded negative clause)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Why you didn’t reply to my message?',
        correct: 'Why didn’t you reply to my message?',
        why: 'Direct WH-questions must invert "didn’t" directly before the subject ("you").',
      },
      {
        incorrect: 'We didn’t find nowhere to sit in the auditorium.',
        correct: 'We didn’t find anywhere to sit in the auditorium.',
        why: 'Pair "didn’t" with "anywhere" (or write "We found nowhere to sit").',
      },
      {
        incorrect: 'Do you know what time does the train leave?',
        correct: 'Do you know what time the train leaves?',
        why: 'Drop "does" and move "-s" onto "leaves" inside an indirect question.',
      },
    ],
    guidedPractice: [
      {
        id: 'm15_t09_gp1',
        instruction: 'Pattern: Tell me + who + Past Verb — Hint: "Who" is the subject here—no "did" is needed.',
        prompt: 'Spot and fix the mistake: "Tell me who did send this parcel."',
        modelAnswer: 'Tell me who sent this parcel.',
      },
      {
        id: 'm15_t09_gp2',
        instruction: 'Pattern: Does + Subject + V1 — Hint: Drop "-s" from "lives" after "Does".',
        prompt: 'Spot and fix the mistake: "Does your cousin lives in Vancouver?"',
        modelAnswer: 'Does your cousin live in Vancouver?',
      },
    ],
    interactiveExercises: [
      {
        id: 'm15_t09_ex01',
        type: 'multiple_choice',
        prompt: 'Which sentence contains ZERO grammar errors?',
        options: [
          'Why you aren’t wearing a coat today?',
          'Could you explain why didn’t the alert trigger?',
          'Nobody heard anything outside, did they?',
          'Did he forgot to lock the storage room?',
        ],
        correctAnswer: 'Nobody heard anything outside, did they?',
        hint: 'Check inversion, embedded word order, single negatives, and "Did + V1".',
        explanation: '"Nobody" + "anything" avoids double negatives, and its tag is positive plural "did they?".',
      },
      {
        id: 'm15_t09_ex02',
        type: 'sentence_correction',
        prompt: 'Fix this sentence: "Do you know where did she put the keys?"',
        correctAnswer: 'Do you know where she put the keys?',
        acceptableAnswers: ['Do you know where she put the keys?', 'Do you know where she put the keys'],
        hint: 'Drop "did" and keep Subject + Verb order inside the indirect question.',
        explanation: 'Indirect questions keep Subject ("she") directly before Verb ("put") without "did".',
      },
      {
        id: 'm15_t09_ex03',
        type: 'identify_form',
        prompt: 'Which correction fixes "I didn’t meet nobody at the gate"?',
        options: [
          'I didn’t met nobody at the gate.',
          'I didn’t meet anybody at the gate.',
          'I no met anybody at the gate.',
          'I didn’t met anybody at the gate.',
        ],
        correctAnswer: 'I didn’t meet anybody at the gate.',
        hint: 'Use base V1 "meet" + "anybody" after "didn’t".',
        explanation: 'Replacing "nobody" with "anybody" eliminates the double negative cleanly.',
      },
    ],
    quiz: [
      {
        id: 'm15_t09_q01',
        question: 'Which sentence fixes *"Did not the guard check your badge?"* accurately?',
        options: [
          'Did the guard not check your badge?',
          'Didn’t the guard checked your badge?',
          'Does the guard not checked your badge?',
          'The guard did not check your badge?',
        ],
        correctIndex: 0,
        explanation: 'In formal uncontracted negative questions, place "not" directly after the subject ("the guard").',
      },
      {
        id: 'm15_t09_q02',
        question: 'Which pair matches a common mistake with its exact fix?',
        options: [
          '"Yes, I’m." -> "Yes, I am."',
          '"Where you went?" -> "Where did you went?"',
          '"Who did call?" -> "Who does called?"',
          '"He rarely comes, doesn’t he?" -> "He rarely comes, isn’t he?"',
        ],
        correctIndex: 0,
        explanation: 'Positive short answers never contract at the end, so *"Yes, I’m" must be "Yes, I am.".',
      },
    ],
    summary:
      'Audit questions and negatives by checking four rules: only one tense marker ("Did + V1"), inversion only in direct questions (never indirect or subject questions), one negative per clause, and full auxiliaries in positive short answers.',
  }),
];
