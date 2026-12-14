import { AcademyLessonContentSchema } from '../../types/englishAcademy';
import { buildGrammarLesson } from './lessonBuilder';

export const MODULE_14_PART_1_LESSONS: AcademyLessonContentSchema[] = [
  buildGrammarLesson({
    id: 'en_gram_m14_t01',
    title: 'Primary Auxiliaries (Be, Do, Have)',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Identify the three primary auxiliary verbs—be, do, and have—and the grammar job each performs.',
      'Tell when "be, do, have" are acting as helping auxiliaries versus standalone main verbs.',
      'Match the exact main-verb form required after each primary auxiliary (V-ing, V1, or V3).',
    ],
    introduction:
      'Before modal verbs like "can" and "should", English relies on three powerhouse helping verbs: Be, Do, and Have. Every continuous, passive, perfect, question, and negative sentence depends on them.',
    definition:
      'Primary auxiliaries (be, do, have) are helping verbs that combine with a main verb to show continuous aspect or passive voice (be), form questions/negatives/emphasis (do), or build perfect tenses (have)—and unlike modals, they also function as ordinary main verbs.',
    detailedEnglishExplanation:
      'Each primary auxiliary governs one strict main-verb shape: (1) BE (am/is/are/was/were) + V-ing builds Continuous tenses ("She is reading"), while BE + V3 builds Passive voice ("The gate was locked"). (2) DO (do/does/did) + base V1 forms simple questions ("Did you call?"), negatives ("He doesn’t drive"), and emphatic positives ("I DO appreciate your help!"). (3) HAVE (have/has/had) + V3 builds Perfect tenses ("They have finished"). Remember: all three can ALSO stand alone as regular main verbs ("She is happy", "We did our homework", "He has two bikes").',
    rulesAndStructures: [
      {
        ruleTitle: 'Auxiliary + Main Verb Form Match',
        pattern: 'BE + V-ing (active progressive) / V3 (passive)  |  DO + V1  |  HAVE + V3',
        explanation:
          'Never mix these pairings (never "did went", never "have eating" without "been").',
        examples: [
          'They are studying. (be + V-ing) | It was sent. (be + V3)',
          'Did she stay? (do + V1) | She has stayed. (have + V3)',
        ],
      },
      {
        ruleTitle: 'Dual Role: Auxiliary vs Main Verb',
        pattern: 'Main Verb: carries core meaning alone  |  Auxiliary: helps another main verb',
        explanation:
          'Check whether a second main verb follows; if "have" means "own" with no V3 after it, form negatives/questions with "do" ("Do you have time?", not usually "Have you time?").',
        examples: [
          'Do you have a spare pen? ("Do" = auxiliary; "have" = main verb)',
          'Have you seen my pen? ("Have" = auxiliary; "seen" = main verb)',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Matching am/is/are, do/does/did, and have/has with the right main verb form.',
        explanation:
          'Check two things: subject agreement (is vs are, does vs do, has vs have) and the verb ending right after it.',
        keyRules: [
          'Use base V1 after do/does/did.',
          'Use V3 after have/has/had.',
        ],
        examples: [
          'Does Liam have a backpack?',
          'We haven’t finished lunch yet.',
        ],
      },
      Intermediate: {
        focus: 'Emphatic "do/does/did", "do" as pro-verb substitute, and passive vs continuous "be".',
        explanation:
          'Adding stressed "do/does/did" before a positive verb refutes doubt or adds polite warmth ("Do come in!"; "She DID send the email yesterday!"). You can also use "do/be/have" at the end of clauses to avoid repeating full verbs ("She swims faster than I do").',
        keyRules: [
          'Always invert "be" and auxiliary "have" directly—never add "do" to "be" ("Don’t be late" in imperatives is the lone exception!).',
          'Use "do/does/did" to avoid repeating action verbs in short replies and comparisons.',
        ],
        examples: [
          'Why didn’t you tell me? — I DID tell you!',
          'Maya finished earlier than Sam did.',
        ],
      },
      Advanced: {
        focus: 'Complex stacked auxiliaries ("must have been being tested") and ellipsis.',
        explanation:
          'English stacks auxiliaries in a fixed order: Modal -> Perfect HAVE -> Continuous BE -> Passive BE -> Main Verb ("The bridge may have been being repaired"). In ellipsis, keep the first auxiliary ("Have they arrived?" — "They must have.").',
        keyRules: [
          'Follow strict auxiliary chain order: Modal + have + been + V-ing / V3.',
          'Never combine "do" with modal verbs or with stative auxiliary "have" in perfect tenses.',
        ],
        examples: [
          'The archives may have been moved before the renovation.',
          'Nobody expected him to win, yet win he did.',
        ],
      },
    },
    examples: ['is working', 'was built', 'does not know', 'has arrived', 'I do agree!'],
    exampleSentences: [
      {
        english: 'The interns are organizing the archive while the scanner is being repaired.',
        usageContext: 'Continuous active ("are organizing") + Continuous passive ("is being repaired")',
        highlightFocus: 'are organizing ... is being repaired',
        whyCorrect: 'Pairs "be + V-ing" cleanly with "be + being + V3".',
      },
      {
        english: 'She did not attend the lecture, though she did read all the slides.',
        usageContext: 'Negative "did not + V1" contrasted with emphatic positive "did + V1"',
        highlightFocus: 'did not attend ... did read',
        whyCorrect: 'Both instances use auxiliary "did" followed by base verbs.',
      },
      {
        english: 'Has anyone checked whether the printer has paper?',
        sentenceType: 'interrogative',
        usageContext: '"Has" as Perfect auxiliary vs "has" as main possession verb',
        highlightFocus: 'Has anyone checked ... has paper',
        whyCorrect: 'First "Has" helps V3 "checked"; second "has" acts alone as main verb.',
      },
    ],
    realLifeUsage: [
      'Using emphatic "I did send it!" politely when clarifying misunderstandings.',
      'Checking verb endings fast in proofreading (have + V3, do + V1, be + V-ing/V3).',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Main Verb "Do / Have" vs Auxiliary "Do / Have"',
        differenceSummary:
          'When "do" or "have" is the MAIN verb ("do homework", "have lunch"), it needs an extra auxiliary "do/does/did" in questions ("Did you do it?", "Did you have lunch?").',
        contrastExampleA: 'Have you seen Maya? (auxiliary "have" -> inverts directly)',
        contrastExampleB: 'Did you have time to call Maya? (main verb "have" -> needs "Did")',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'She didn’t finished the warm-up exercise.',
        correct: 'She didn’t finish the warm-up exercise.',
        why: 'Auxiliary "do/does/did" always takes plain base V1.',
      },
      {
        incorrect: 'Have you a pencil I could borrow?',
        correct: 'Do you have a pencil I could borrow? (or: Have you got...)',
        why: 'Main verb "have" (meaning possess) uses do-support in standard modern English.',
      },
    ],
    guidedPractice: [
      {
        id: 'm14_t01_gp1',
        instruction: 'Label "have" in each sentence as Auxiliary or Main Verb.',
        prompt: '1) We have visited Oslo twice.  2) We have two spare chairs.',
        modelAnswer: '1) Auxiliary (helps V3 "visited").  2) Main verb (possession).',
      },
      {
        id: 'm14_t01_gp2',
        instruction: 'Add emphatic "do/does/did" to emphasize the positive statement.',
        prompt: 'She genuinely wants to join the choir.',
        modelAnswer: 'She does genuinely want to join the choir.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm14_t01_ex1',
        type: 'multiple_choice',
        prompt: 'Which combination of primary auxiliary + main verb is UNGRAMMATICAL?',
        options: ['was broken', 'did understand', 'have waiting', 'is writing'],
        correctAnswer: 'have waiting',
        hint: 'Check what form must follow "have" in a perfect tense.',
        explanation: '"Have" takes V3 ("waited") or "been + V-ing" ("have been waiting"), never bare V-ing.',
      },
      {
        id: 'm14_t01_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the question with main verb "do": "Did she did her chemistry homework already?"',
        correctAnswer: 'Did she do her chemistry homework already?',
        hint: 'First "Did" is the auxiliary; second must be base V1.',
        explanation: '"Did + subject + base verb (do)" is required.',
      },
      {
        id: 'm14_t01_ex3',
        type: 'identify_form',
        prompt: 'In "Yes, I DO check my messages before work," what function does "DO" serve?',
        options: [
          'Continuous aspect',
          'Passive voice',
          'Emphatic positive confirmation',
          'Possession',
        ],
        correctAnswer: 'Emphatic positive confirmation',
        hint: 'Stressed "do/does/did" before a base verb highlights certainty or contrast.',
        explanation: 'Emphatic "do" stresses truth against doubt.',
      },
    ],
    quiz: [
      {
        id: 'm14_t01_q1',
        question: 'Which main-verb form ALWAYS follows auxiliary "do / does / did"?',
        options: ['Past participle (V3)', 'Base verb (V1)', '-ing participle', 'Infinitive with "to"'],
        correctIndex: 1,
        explanation: 'Do-support always pairs with the bare base verb V1.',
      },
      {
        id: 'm14_t01_q2',
        question: 'In which sentence is "is" acting as a primary AUXILIARY rather than a standalone linking main verb?',
        options: [
          'The classroom is quiet today.',
          'Her older brother is a pilot.',
          'The parcel is arriving before noon.',
          'Is this seat free?',
        ],
        correctIndex: 2,
        explanation: '"Is" helps the main verb "arriving" form Present Continuous.',
      },
    ],
    summary:
      'Primary auxiliaries be (V-ing / passive V3), do (V1 in questions/negatives/emphasis), and have (V3 in perfect tenses) drive English verb structure and also work independently as regular main verbs.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m14_t02',
    title: 'Can and Could',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Use "can" and "could" accurately for ability, polite requests, permission, and general/theoretical possibility.',
      'Observe core modal grammar rules: no "-s" ending, no "to" after the modal, and direct inversion without "do".',
      'Distinguish general past ability ("could") from a single difficult past achievement ("was/were able to / managed to").',
    ],
    introduction:
      '"Can" and "could" are two of the first—and most useful—modal verbs in English. They let you talk about abilities, ask polite favors, grant permission, and explore possibilities smoothly.',
    definition:
      '"Can" and "could" are modal auxiliary verbs used to express ability, possibility, permission, offers, and requests—always followed directly by a bare base verb (V1).',
    detailedEnglishExplanation:
      'Like all true modals, "can" and "could" never add "-s" ("She can swim"), never take "to" ("can to swim" is wrong), and invert directly in questions ("Could you help?"). Use CAN for present/future ability ("I can drive"), present possibility ("Winter nights can get cold"), and informal requests/permission ("Can I sit here?"). Use COULD for (1) polite requests ("Could you pass the salt?" — softer than "Can you?"), (2) general past ability ("When I was ten, I could run fast"), and (3) present/future possibility or suggestions ("We could take the early ferry"). CRITICAL NUANCE: For ONE specific challenging occasion in the past, use "was/were able to" or "managed to" instead of positive "could" ("The boat leaked, yet we managed to / were able to reach shore", NOT "we could reach shore")—though negative "couldn’t" works for BOTH general and single past events!',
    rulesAndStructures: [
      {
        ruleTitle: 'Modal Verb Frame (Invariant + Base Verb)',
        pattern: 'Subject + can / could / can’t / couldn’t + V1',
        explanation:
          'Never combine "can" with "will" ("will can" is wrong -> use "will be able to") or "to" ("can to go").',
        examples: [
          'He can speak three languages.',
          'Next year, I will be able to visit Kyoto.',
        ],
      },
      {
        ruleTitle: 'Past General Ability vs Single Past Success',
        pattern: 'General Past Skill: could + V1   |   Single Difficult Past Success: was/were able to / managed to + V1',
        explanation:
          'In negatives ("couldn’t"), both general and single past events are completely natural ("I couldn’t open the jar").',
        examples: [
          'My grandmother could play the piano by ear. (general past skill)',
          'After three tries, they were able to unlock the jammed drawer. (specific success)',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Present ability ("can/can’t"), polite requests ("Could you...?"), and past general ability ("could").',
        explanation:
          'Use "can + base verb" for what you know how to do now, and "Could you please...?" when asking someone politely.',
        keyRules: [
          'Say "She can cook", never "She cans cook" or "She can to cook".',
          'Use "couldn’t" for something you were unable to do in the past.',
        ],
        examples: [
          'Can you swim across the pool?',
          'Could you repeat that address slowly, please?',
        ],
      },
      Intermediate: {
        focus: '"Could" for suggestions/possibilities, "will be able to", and "managed to" for past achievements.',
        explanation:
          'Because "can" has no infinitive or future form, use "be able to" after modals and in Present Perfect ("I haven’t been able to sleep"; "We’ll be able to start Monday"). Save "was/were able to" for specific single past successes.',
        keyRules: [
          'Replace impossible "will can / to can" with "will be able to / to be able to".',
          'Remember that answering "Could I borrow your pen?" uses "Yes, you can / Yes, of course"—not "Yes, you could"!',
        ],
        examples: [
          'The trail was muddy, but we managed to reach the viewpoint before sunset.',
          'Wait—could that be Leo walking toward the gate?',
        ],
      },
      Advanced: {
        focus: '"Couldn’t possibly / can’t be" logical impossibility & "could have + V3" unfulfilled past possibility.',
        explanation:
          'To express logical certainty that something is NOT true right now, English uses "can’t be" (NOT "mustn’t be"!): "It’s noon—he can’t still be asleep." Use "could have + V3" for a missed past possibility ("We could have taken the train, but we drove") or unreal past luck ("You could have been hurt!").',
        keyRules: [
          'Use "can’t + V1 / can’t be + V-ing" as the negative opposite of logical deduction "must".',
          'Contrast "could + V1" (present/future possibility) with "could have + V3" (unrealized past possibility).',
        ],
        examples: [
          'That receipt can’t be right—ten coffees don’t cost eighty dollars!',
          'She could have finished earlier if the printer hadn’t jammed.',
        ],
      },
    },
    examples: ['I can help.', 'Could you wait?', 'She couldn’t find it.', 'We will be able to join.', 'He managed to finish.'],
    exampleSentences: [
      {
        english: 'Maya can read sheet music fluently, and she could play violin at age seven.',
        usageContext: 'Present skill ("can") + general past skill ("could")',
        highlightFocus: 'can read ... could play',
        whyCorrect: 'Shows timeless invariant modal + base verb across present and general past.',
      },
      {
        english: 'The traffic was terrible, yet we were able to catch the 6:15 train.',
        usageContext: 'Single specific past achievement using "were able to"',
        highlightFocus: 'were able to catch',
        whyCorrect: 'Single difficult past success prefers "were able to" / "managed to" over positive "could".',
      },
      {
        english: 'That can’t be the right bus—its route sign says Airport, not Downtown.',
        usageContext: 'Logical impossibility in the present ("can’t be")',
        highlightFocus: 'can’t be',
        whyCorrect: 'Expresses strong logical certainty that something is impossible.',
      },
      {
        english: 'Could I borrow your charger for ten minutes before my call?',
        sentenceType: 'interrogative',
        usageContext: 'Polite permission request using "Could I..."',
        highlightFocus: 'Could I borrow',
        whyCorrect: '"Could" softens permission requests politely in present time.',
      },
    ],
    realLifeUsage: [
      'Making polite everyday requests ("Could you turn down the volume slightly?").',
      'Troubleshooting impossible claims ("That can’t be true—let’s check the numbers").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Could + V1 (Single Past Success) vs Managed To / Was Able To',
        differenceSummary:
          'Use "could" for general past ability ("I could swim fast as a kid"), and "managed to / was able to" for succeeding once in a tough situation.',
        contrastExampleA: 'When we lived by the coast, we could see sailboats every day. (general)',
        contrastExampleB: 'Despite the thick fog, the captain managed to dock safely. (single tough success)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Next month I will can speak much more confidently.',
        correct: 'Next month I will be able to speak much more confidently.',
        why: 'Modals never follow "will"—use "will be able to".',
      },
      {
        incorrect: 'He can to repair bicycle brakes by himself.',
        correct: 'He can repair bicycle brakes by himself.',
        why: 'Never place "to" after modal "can" or "could".',
      },
    ],
    guidedPractice: [
      {
        id: 'm14_t02_gp1',
        instruction: 'Choose "could" or "managed to / was able to" for a single past struggle.',
        prompt: 'Our flight was canceled, but after two hours on the phone we ___ rebook seats for tonight.',
        modelAnswer: 'we managed to / were able to rebook seats for tonight.',
      },
      {
        id: 'm14_t02_gp2',
        instruction: 'Reply politely to grant permission.',
        prompt: 'A: Could I open this window a crack?  B: Yes, of course you ___.',
        modelAnswer: 'Yes, of course you can.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm14_t02_ex1',
        type: 'multiple_choice',
        prompt: 'Choose the only grammatical future sentence:',
        options: [
          'Soon we will can travel by high-speed rail.',
          'Soon we can will travel by high-speed rail.',
          'Soon we will be able to travel by high-speed rail.',
          'Soon we will could travel by high-speed rail.',
        ],
        correctAnswer: 'Soon we will be able to travel by high-speed rail.',
        hint: 'Modals cannot stack with "will".',
        explanation: '"Will be able to" supplies the future form of ability.',
      },
      {
        id: 'm14_t02_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the modal syntax error: "Does Elena can speak Portuguese?"',
        correctAnswer: 'Can Elena speak Portuguese?',
        hint: 'Modals invert directly—never use "do/does/did".',
        explanation: 'Invert "Can" before "Elena" with no "Does".',
      },
      {
        id: 'm14_t02_ex3',
        type: 'multiple_choice',
        prompt: 'Which sentence expresses present logical impossibility?',
        options: [
          'They mustn’t be home yet because the lights are off.',
          'They can’t be home yet—their car isn’t in the driveway.',
          'They couldn’t to be home yet.',
          'They don’t can be home yet.',
        ],
        correctAnswer: 'They can’t be home yet—their car isn’t in the driveway.',
        hint: 'Look for the negative partner of logical deduction.',
        explanation: '"Can’t be" means "I am certain it is impossible".',
      },
    ],
    quiz: [
      {
        id: 'm14_t02_q1',
        question: 'When someone politely asks "Could you share the link?", what does "could" refer to here?',
        options: [
          'An action in the distant past',
          'A polite present/future request',
          'A single failed attempt yesterday',
          'A forbidden rule',
        ],
        correctIndex: 1,
        explanation: 'In requests, "could" expresses present/future politeness rather than past time.',
      },
      {
        id: 'm14_t02_q2',
        question: 'Which sentence accurately describes ONE difficult achievement in the past?',
        options: [
          'The password was tricky, yet I could finally guess it on try five.',
          'The password was tricky, yet I managed to guess it on try five.',
          'The password was tricky, yet I can guessed it on try five.',
          'The password was tricky, yet I am able to guess it yesterday.',
        ],
        correctIndex: 1,
        explanation: 'Specific single past achievements use "managed to" or "was/were able to".',
      },
    ],
    summary:
      'Use "can/could + base V1" for ability, polite requests, permission, and possibilities—substituting "be able to" for future/perfect forms and "managed to / was able to" for positive single past achievements.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m14_t03',
    title: 'May and Might',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Use "may" and "might" accurately for present and future possibility ("It may/might rain later").',
      'Use "May I...?" for formal permission and grant/refuse permission politely with "may / may not".',
      'Spot the critical difference between "may be" (two words: modal + verb) and "maybe" (one word: adverb meaning perhaps).',
    ],
    introduction:
      'Whenever you are not 100% sure about something—maybe the bus is delayed, or perhaps you will join later—"may" and "might" let you express uncertainty smoothly and politely.',
    definition:
      '"May" and "might" are modal auxiliary verbs used to express uncertain possibility (present, future, or past with "have + V3"), formal permission ("May I...?"), and polite concession.',
    detailedEnglishExplanation:
      'In modern English, both "may" and "might" express possibility in the present and future ("It may snow tonight" / "It might snow tonight"), with "might" often sounding slightly more tentative or casual. For formal permission, use "May I...?" ("May I leave early?" — never "Might I..." unless ultra-tentative/formal!). Note two high-stakes differences: (1) Negatives differ from "can’t": "It may/might not rain" = perhaps it won’t rain (uncertainty), whereas "It can’t rain inside a dome" = impossible! (2) NEVER confuse "may be" (verb phrase: "She may be right") with "maybe" (sentence adverb: "Maybe she is right").',
    rulesAndStructures: [
      {
        ruleTitle: 'May / Might + Base Verb (No "to", No "do")',
        pattern: 'Subject + may / might + (not) + V1   |   Subject + may / might + have + V3 (past possibility)',
        explanation:
          'Never contract "mayn’t" in standard modern English; say "may not". Use "mightn’t" sparingly or stick to "might not".',
        examples: [
          'They might postpone the outdoor concert.',
          'She may have left her phone in the cab.',
        ],
      },
      {
        ruleTitle: '"May Be" (Modal + Verb) vs "Maybe" (Adverb)',
        pattern: 'Subject + may be + Complement   ≠   Maybe + , + Subject + Verb',
        explanation:
          'Swap in "might be" or "perhaps": if "might be" fits, write two words ("may be"); if "perhaps" fits, write one word ("maybe").',
        examples: [
          'The train may be ten minutes late. ("might be" works -> two words)',
          'Maybe the train is late. ("Perhaps" works -> one word)',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: '"May I...?" polite permission and "may/might" for "maybe" predictions.',
        explanation:
          'Use "May I...?" when asking a teacher, boss, or host politely, and "may/might + V1" when something is possible.',
        keyRules: [
          'Do not put "to" after "may" or "might" ("It might rain", not "It might to rain").',
          'Do not ask possibility questions with "May it rain?"—ask "Do you think it might rain?" or "Could it rain?".',
        ],
        examples: [
          'May I open a window?',
          'Take an umbrella—it might rain later.',
        ],
      },
      Intermediate: {
        focus: '"May be" vs "maybe", continuous possibility ("might be sleeping"), and "may not" vs "can’t".',
        explanation:
          'Compare "Don’t ring yet—he may be sleeping" (possible ongoing action now) with "It might not arrive today" (possible negative). Remember: you do NOT normally use "May..." at the start of a question to ask about possibility ("May they be late?" sounds unnatural—say "Might they be late?" or "Could they be late?").',
        keyRules: [
          'Use "be + V-ing" after "may/might" for possible actions happening right now.',
          'Test "may be" vs "maybe" with the "might be / perhaps" swap.',
        ],
        examples: [
          'Liam isn’t answering—he may be driving through the tunnel.',
          'Maybe we should double-check the gate number.',
        ],
      },
      Advanced: {
        focus: 'Concessive "may... but..." ("It may be costly, but...") and counterfactual "might have + V3".',
        explanation:
          'In persuasive essays, "may + V1 ... but..." concedes an opponent’s point gracefully before pivoting ("While remote work may reduce hallway chat, it measurably raises deep-focus output"). Also notice "might have + V3": for an unreal event that ALMOST happened in the past yet didn’t, use "might have" or "could have"—never "may have" ("Watch out—you might have slipped on that ice!").',
        keyRules: [
          'Use "may... but..." for balanced academic concession.',
          'Use "might have + V3" (not "may have") when the chance is already lost or avoided.',
        ],
        examples: [
          'That shortcut might have worked in dry weather, yet today it’s flooded.',
          'Although the plan may seem ambitious, early trials look promising.',
        ],
      },
    },
    examples: ['It may rain.', 'She might not come.', 'May I sit here?', 'She may be right.', 'Maybe it’s closed.'],
    exampleSentences: [
      {
        english: 'The museum may close early on holiday weekends, so let us call ahead.',
        usageContext: 'Present/future uncertainty ("may + base verb")',
        highlightFocus: 'may close',
        whyCorrect: 'Expresses open possibility without certainty.',
      },
      {
        english: 'He might not remember the exact street name after ten years.',
        usageContext: 'Negative uncertainty ("might not" = perhaps not)',
        highlightFocus: 'might not remember',
        whyCorrect: 'Shows tentative negative possibility cleanly.',
      },
      {
        english: 'That box may be heavier than it looks, so lift from your knees.',
        usageContext: 'Two-word "may be" verb phrase',
        highlightFocus: 'may be heavier',
        whyCorrect: '"Be" serves as main linking verb after modal "may".',
      },
      {
        english: 'May I ask a quick question before we move to slide five?',
        sentenceType: 'interrogative',
        usageContext: 'Formal polite permission request',
        highlightFocus: 'May I ask',
        whyCorrect: '"May I...?" is the classic polite permission frame.',
      },
    ],
    realLifeUsage: [
      'Asking formal permission in classrooms, meetings, and customer service ("May I confirm your email?").',
      'Hedging predictions thoughtfully without over-claiming ("Sales might dip slightly in January").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'May Not vs Can’t (Possibility)',
        differenceSummary:
          '"She may not know" means "Perhaps she does not know (50% unsure)"; "She can’t know" means "It is impossible for her to know (100% sure she doesn’t)".',
        contrastExampleA: 'The cafe may not be open yet; it’s only 6:45. (uncertain)',
        contrastExampleB: 'The cafe can’t be open yet—the sign still says Closed until 7:00. (certain impossibility)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Maybe the train will might arrive on time.',
        correct: 'Maybe the train will arrive on time. (or: The train might arrive on time.)',
        why: 'Never stack "maybe" with "might" or "will + might"—modals cannot stack, and "maybe" already expresses uncertainty.',
      },
      {
        incorrect: 'She maybe waiting outside the entrance.',
        correct: 'She may be waiting outside the entrance.',
        why: 'Inside the verb slot after a subject, use two words ("may be"), not one-word adverb "maybe".',
      },
    ],
    guidedPractice: [
      {
        id: 'm14_t03_gp1',
        instruction: 'Choose "maybe" (1 word) or "may be" (2 words).',
        prompt: '1) ___ we can meet after lunch.  2) The folder ___ inside the top drawer.',
        modelAnswer: '1) Maybe we can meet after lunch.  2) The folder may be inside the top drawer.',
      },
      {
        id: 'm14_t03_gp2',
        instruction: 'Replace "Perhaps + it will" with "might".',
        prompt: 'Perhaps it will clear up before noon.',
        modelAnswer: 'It might clear up before noon.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm14_t03_ex1',
        type: 'multiple_choice',
        prompt: 'Choose the right option: "Noah isn’t at his desk; he ___ having lunch in the courtyard."',
        options: ['maybe', 'may be', 'can’t be', 'may to be'],
        correctAnswer: 'may be',
        hint: 'You need a modal + linking verb between "he" and "having".',
        explanation: 'Two words ("may be") provide the modal verb phrase.',
      },
      {
        id: 'm14_t03_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the double-uncertainty error: "Maybe she might joins us for dinner tonight."',
        correctAnswer: 'She might join us for dinner tonight.',
        acceptableAnswers: ['Maybe she will join us for dinner tonight.'],
        hint: 'Drop redundant "Maybe" (and drop "-s" after modal "might").',
        explanation: 'Keep only one marker of uncertainty and use plain base verb "join".',
      },
      {
        id: 'm14_t03_ex3',
        type: 'multiple_choice',
        prompt: 'Which question asks politely for permission using standard English?',
        options: [
          'May it rain later tonight?',
          'May I borrow your stapler for a second?',
          'Mayn’t I sit here?',
          'Might you pass me water?',
        ],
        correctAnswer: 'May I borrow your stapler for a second?',
        hint: '"May I...?" is the natural polite permission question.',
        explanation: '"May I..." requests permission politely; "May it rain?" is unnatural for weather.',
      },
    ],
    quiz: [
      {
        id: 'm14_t03_q1',
        question: 'In "She may have missed the bus, or she may still be stuck in traffic," what does "may" express?',
        options: [
          'Formal permission',
          'Past and present uncertain possibility',
          'Strict obligation',
          'General past ability',
        ],
        correctIndex: 1,
        explanation: '"May have + V3" expresses uncertain past possibility; "may still be" expresses present possibility.',
      },
      {
        id: 'm14_t03_q2',
        question: 'Which sentence correctly uses "maybe" (one word)?',
        options: [
          'That answer maybe correct.',
          'The parcel maybe arrived yesterday.',
          'Maybe we should leave ten minutes early.',
          'He will maybe coming later.',
        ],
        correctIndex: 2,
        explanation: '"Maybe" is an adverb (= perhaps) placed outside the verb phrase, usually at the start.',
      },
    ],
    summary:
      'Use "may/might + base verb" for uncertain possibility, "May I...?" for polite permission, "may... but..." for formal concessions, and never confuse the verb phrase "may be" with the adverb "maybe".',
  }),

  buildGrammarLesson({
    id: 'en_gram_m14_t04',
    title: 'Shall and Should',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Use "should" and "shouldn’t" cleanly for practical advice, right/expected duty, and logical expectation ("It should arrive by noon").',
      'Use "Shall I...?" and "Shall we...?" appropriately for polite offers and collaborative suggestions.',
      'Recognize formal/legal "shall" and past-regret "should have + V3".',
    ],
    introduction:
      '"Should" is your everyday go-to word for friendly advice and realistic expectations ("You should back up your files"; "The package should arrive today"), while "Shall" appears mainly in polite offers like "Shall we begin?".',
    definition:
      '"Should" is a modal verb expressing advice, moral or practical obligation, and reasonable expectation; "shall" is a modal used chiefly in first-person ("I/we") offers and suggestions or formal/legal rules.',
    detailedEnglishExplanation:
      'Unlike strict "must", "should" gives wise advice ("You should rest"), expresses mild duty ("Staff should wear badges"), or predicts what is likely if things go normally ("Our train should reach York in twenty minutes"). For past regrets or missed duties, use "should have + V3" ("I should have called earlier"). Meanwhile, "shall" is almost completely replaced by "will" in modern everyday statements, EXCEPT in two high-value spots: (1) Polite offers ("Shall I carry that bag?"), and (2) Group suggestions ("Shall we grab coffee?" — matching "Let’s..., shall we?"), plus legal contracts ("The tenant shall pay rent on the first").',
    rulesAndStructures: [
      {
        ruleTitle: 'Core Uses of "Should / Shouldn’t"',
        pattern: 'Subject + should / shouldn’t + V1   |   Subject + should (not) have + V3',
        explanation:
          'Never insert "to" after "should" (save "to" for "ought to"). Use "should have + V3" for past mistakes/regrets.',
        examples: [
          'You shouldn’t skip breakfast before an exam.',
          'We should have brought warmer gloves.',
        ],
      },
      {
        ruleTitle: 'Modern "Shall" Offers & Suggestions',
        pattern: 'Shall I + V1? (offer)   |   Shall we + V1? (joint suggestion)',
        explanation:
          'Do not say "Shall you...?" or "Will we...?" for shared "Let’s..." suggestions—prefer "Shall we...?".',
        examples: [
          'Shall I turn on the fan?',
          'Shall we review section two next?',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Giving advice with "should / shouldn’t" and making polite offers with "Shall I/we...?".',
        explanation:
          'Use "You should..." to recommend something helpful and "You shouldn’t..." to warn gently.',
        keyRules: [
          'Use plain V1 after "should" ("She should rest", never "She should to rest").',
          'Use "Shall I...?" to offer help and "Shall we...?" to invite someone to do something together.',
        ],
        examples: [
          'You should drink plenty of water in warm weather.',
          'Shall we take a five-minute break?',
        ],
      },
      Intermediate: {
        focus: 'Expectation/probability ("should arrive soon") and past criticism ("should have + V3").',
        explanation:
          'Notice how "should" expresses confident expectation ("If he left at noon, he should be here soon"—never use "should" for bad expectations like "He should fail"!). Use "should have + V3" to say the right choice was NOT made in the past.',
        keyRules: [
          'Use "should be / should arrive" for expected positive/normal outcomes.',
          'Pair "should have + V3" / "shouldn’t have + V3" for hindsight advice or mild regret.',
        ],
        examples: [
          'The update should take only three minutes.',
          'I shouldn’t have stayed up so late before my flight.',
        ],
      },
      Advanced: {
        focus: 'Mandative subjunctive "should" ("suggested that we should...") & formal inverted "Should you...".',
        explanation:
          'After verbs/adjectives of recommendation or urgency ("insist", "recommend", "essential"), British English often keeps "should" ("They recommended that the route should remain open"), while American English prefers bare subjunctive ("remain"). Also use "Should you + V1..." as a polished conditional opener ("Should you have any questions, contact support").',
        keyRules: [
          'Use "Should you + V1..." to replace "If you should..." formally in business emails.',
          'Recognize "shall" in statutes/contracts signaling binding legal obligation.',
        ],
        examples: [
          'Should you require a revised invoice, please reply to this thread.',
          'The committee recommended that participants should submit abstracts early.',
        ],
      },
    },
    examples: ['You should check.', 'Should I wait?', 'Shall we start?', 'I should have called.', 'Should you need help...'],
    exampleSentences: [
      {
        english: 'You should double-check the attachment before clicking Send.',
        usageContext: 'Practical friendly advice',
        highlightFocus: 'should double-check',
        whyCorrect: 'Direct base verb "double-check" follows "should" without "to".',
      },
      {
        english: 'The parcel left the depot at eight, so it should arrive before dinner.',
        usageContext: 'Reasonable positive expectation',
        highlightFocus: 'should arrive',
        whyCorrect: 'Expresses logical expectation based on normal transit time.',
      },
      {
        english: 'We shouldn’t have parked so close to the loading zone.',
        sentenceType: 'negative',
        usageContext: 'Hindsight regret over a past mistake',
        highlightFocus: 'shouldn’t have parked',
        whyCorrect: '"Shouldn’t have + V3" critiques a past action that already happened.',
      },
      {
        english: 'Shall I pour everyone a cup of peppermint tea?',
        sentenceType: 'interrogative',
        usageContext: 'Polite first-person offer',
        highlightFocus: 'Shall I pour',
        whyCorrect: '"Shall I..." politely offers an action for the listener.',
      },
    ],
    realLifeUsage: [
      'Giving helpful tips cleanly ("You should try the bakery around the corner").',
      'Ending professional emails with "Should you need anything further, please let me know."',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Should vs Must / Have To',
        differenceSummary:
          '"Should" recommends what is wise or expected (you still have choice); "must / have to" expresses strict requirement or no real alternative.',
        contrastExampleA: 'You should back up your photos weekly. (good advice)',
        contrastExampleB: 'All passengers must show photo ID at boarding. (strict rule)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'You should to check the tires before the road trip.',
        correct: 'You should check the tires before the road trip.',
        why: 'Never insert "to" between "should" and the base verb.',
      },
      {
        incorrect: 'Will we start the presentation now?',
        correct: 'Shall we start the presentation now?',
        why: 'Use "Shall we...?" (not "Will we...?") for collaborative polite suggestions.',
      },
    ],
    guidedPractice: [
      {
        id: 'm14_t04_gp1',
        instruction: 'Give hindsight advice using "should have" or "shouldn’t have".',
        prompt: 'Maya forgot to bring a jacket, and now she is shivering.',
        modelAnswer: 'Maya should have brought a jacket.',
      },
      {
        id: 'm14_t04_gp2',
        instruction: 'Rewrite politely using "Shall".',
        prompt: 'Offer to open the blinds for your coworker.',
        modelAnswer: 'Shall I open the blinds?',
      },
    ],
    interactiveExercises: [
      {
        id: 'm14_t04_ex1',
        type: 'multiple_choice',
        prompt: 'Choose the natural suggestion: "It’s 5:00 PM—___ call it a day and head home?"',
        options: ['Shall we', 'Will we', 'Should to we', 'Shall you'],
        correctAnswer: 'Shall we',
        hint: 'First-person plural polite suggestion.',
        explanation: '"Shall we...?" is the standard English invitation/suggestion frame.',
      },
      {
        id: 'm14_t04_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the verb error: "He should to apologize for missing the deadline."',
        correctAnswer: 'He should apologize for missing the deadline.',
        hint: 'Drop "to" after modal "should".',
        explanation: 'Modals take bare base verbs without "to".',
      },
      {
        id: 'm14_t04_ex3',
        type: 'fill_in_blank',
        prompt: 'Complete the formal conditional opener: "___ you have any questions, email our desk."',
        correctAnswer: 'Should',
        hint: 'Replaces "If you should" cleanly at the start of a business sentence.',
        explanation: '"Should you + V1..." is a formal conditional inversion.',
      },
    ],
    quiz: [
      {
        id: 'm14_t04_q1',
        question: 'What does "You should have texted me when your bus changed" communicate?',
        options: [
          'Advice for tomorrow morning',
          'You did text me, and I’m thankful',
          'You didn’t text me in the past, and I wish you had',
          'A polite offer right now',
        ],
        correctIndex: 2,
        explanation: '"Should have + V3" points out a missed right action in the past.',
      },
      {
        id: 'm14_t04_q2',
        question: 'In modern everyday English, where is "shall" STILL widely natural?',
        options: [
          'In "He shall arrives tomorrow."',
          'In first-person offers and suggestions ("Shall I help?", "Shall we go?")',
          'In casual past-tense stories',
          'After "does" in questions',
        ],
        correctIndex: 1,
        explanation: '"Shall I/we...?" remains standard for offers and suggestions (alongside legal "shall").',
      },
    ],
    summary:
      'Use "should + V1" for advice, mild duty, and expected outcomes, "should (not) have + V3" for past hindsight, and "Shall I/we...?" for polite offers and suggestions.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m14_t05',
    title: 'Will and Would',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Use "will" for future decisions/promises, requests, and strong willingness or refusal ("won’t").',
      'Use "would" for polite requests ("Would you mind...?"), polite invitations ("Would you like...?"), hypothetical conditionals, reported "will", and recurring past habits.',
      'Avoid using "would" in standard real/unreal "if"-clauses except polite willingness ("If you would follow me...").',
    ],
    introduction:
      '"Will" and "would" do far more than mark future time and past reporting. From asking polite favors ("Would you mind closing the door?") to describing childhood routines ("Grandpa would bake bread every Sunday"), this modal pair shapes everyday tone.',
    definition:
      '"Will" expresses future intention, spontaneous decisions, willingness, and strong prediction; "would" acts as its past/distanced counterpart for polite requests, hypothetical results, reported future, and repeated past habits.',
    detailedEnglishExplanation:
      'Compare their core roles side by side: WILL handles present/future willingness ("I’ll carry that!"), refusal ("The window won’t open!"), and confident prediction ("She’ll love this gift"). WOULD handles (1) Ultra-polite requests & offers ("Would you like tea?", "Would you mind waiting a minute?" — note "Would you mind + V-ing!"), (2) Hypothetical second/third conditionals ("I would travel more if I had time"), (3) Past-tense backshift of "will" ("She promised she would call"), and (4) Repeated past ACTION habits ("When we lived by the sea, we would swim every morning"—NOT for static states like "would live"!).',
    rulesAndStructures: [
      {
        ruleTitle: 'Polite "Would" Frames',
        pattern: 'Would you like + Noun / to V1?   |   Would you mind + V-ing / if I + Past?',
        explanation:
          'Notice "Would you like..." takes "to + V1", whereas "Would you mind..." takes V-ing!',
        examples: [
          'Would you like to sit near the window?',
          'Would you mind speaking a bit more slowly?',
        ],
      },
      {
        ruleTitle: 'Conditional "If"-Clause Rule',
        pattern: 'If + Past Simple + , + Subject + would + V1   (NEVER: If + would... in standard unreal conditions)',
        explanation:
          'Put "would" in the RESULT clause, never inside the standard hypothetical "if"-clause.',
        examples: [
          'Wrong: If I would have time, I would visit. -> Right: If I had time, I would visit.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Polite "Would you like...?", "Would you please...?", and "I’d like...".',
        explanation:
          'Say "I would like a coffee" (never "I want a coffee" at a café if you want to sound warm and polite) and "Would you like to join us?".',
        keyRules: [
          'Use "to + V1" after "would like" ("I’d like to book a table").',
          'Use "would" instead of bare "want" for polite orders and invitations.',
        ],
        examples: [
          'I’d like a glass of sparkling water, please.',
          'Would you like to see the dessert menu?',
        ],
      },
      Intermediate: {
        focus: '"Would you mind + V-ing", reported "would", and inanimate refusal ("won’t / wouldn’t").',
        explanation:
          'English uses "won’t" (present) or "wouldn’t" (past) when machines or objects stubbornly refuse to work ("My car wouldn’t start this morning!"). Remember that answering "Would you mind closing the door?" with "No, not at all!" means YES, you will happily close it!',
        keyRules: [
          'Follow "Would you mind" with V-ing ("Would you mind turning down the music?").',
          'Use "would" for past repeated actions ("We would walk along the pier"), never past states ("used to live", not "would live").',
        ],
        examples: [
          'The printer wouldn’t connect to Wi-Fi all morning.',
          'Would you mind emailing me the slide deck?',
        ],
      },
      Advanced: {
        focus: 'Polite "If you would..." exceptions, "would rather", and present tentative opinions ("I would argue...").',
        explanation:
          'While hypothetical "if"-clauses avoid "would", POLITE REQUESTS legitimately use "If you would sign here..." (= If you are willing to sign) in service/business English. Also pair "would rather + V1" (same subject: "I’d rather stay") vs "would rather + Subject + Past Simple" (different subject: "I’d rather you didn’t share that yet").',
        keyRules: [
          'Distinguish "I’d rather + V1" (own preference) from "I’d rather + someone + Past" (preference for someone else).',
          'Use "I would imagine / I would argue" for calm academic hedging.',
        ],
        examples: [
          'If you would kindly take a seat, Dr. Patel will be with you shortly.',
          'I would rather we discussed the budget tomorrow morning.',
        ],
      },
    },
    examples: ['I’d like to order.', 'Would you mind waiting?', 'The lock wouldn’t turn.', 'She said she would help.'],
    exampleSentences: [
      {
        english: 'Would you like to review the draft together after lunch?',
        sentenceType: 'interrogative',
        usageContext: 'Polite invitation taking "to + infinitive"',
        highlightFocus: 'Would you like to review',
        whyCorrect: '"Would you like" pairs cleanly with "to + V1".',
      },
      {
        english: 'Would you mind holding the elevator for ten seconds?',
        sentenceType: 'interrogative',
        usageContext: 'Polite favor request taking "-ing" gerund',
        highlightFocus: 'Would you mind holding',
        whyCorrect: '"Mind" requires V-ing rather than "to hold".',
      },
      {
        english: 'Every July, my cousins would camp near the waterfall for a week.',
        usageContext: 'Repeated past action habit with "would"',
        highlightFocus: 'would camp',
        whyCorrect: '"Camp" is a repeated past action (not a static state).',
      },
      {
        english: 'I tried turning the key twice, but the old latch simply wouldn’t budge.',
        sentenceType: 'negative',
        usageContext: 'Past inanimate refusal ("wouldn’t")',
        highlightFocus: 'wouldn’t budge',
        whyCorrect: '"Wouldn’t" captures stubborn past non-cooperation naturally.',
      },
    ],
    realLifeUsage: [
      'Ordering food and hosting politely ("Would you care for more tea?").',
      'Troubleshooting tech or home issues naturally ("The app won’t load").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Would You Like (+ to V1) vs Would You Mind (+ V-ing)',
        differenceSummary:
          '"Would you like" invites/offers with "to + verb"; "Would you mind" requests a small favor with "-ing".',
        contrastExampleA: 'Would you like to open the window? (Are you interested?)',
        contrastExampleB: 'Would you mind opening the window? (Could you do me this favor?)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Would you mind to pass me the notebook?',
        correct: 'Would you mind passing me the notebook?',
        why: '"Mind" is followed by a gerund (-ing), never a to-infinitive.',
      },
      {
        incorrect: 'When I was young, I would live in Montreal.',
        correct: 'When I was young, I used to live in Montreal. (or: I lived in Montreal.)',
        why: '"Would" cannot describe static past states like "live" or "own"—only repeated past actions.',
      },
    ],
    guidedPractice: [
      {
        id: 'm14_t05_gp1',
        instruction: 'Choose "to wait" or "waiting".',
        prompt: '1) Would you like ___ in the lounge?  2) Would you mind ___ five minutes?',
        modelAnswer: '1) to wait  2) waiting.',
      },
      {
        id: 'm14_t05_gp2',
        instruction: 'Choose "would" or "used to" for a past state.',
        prompt: 'There (would / used to) be an old bookstore on this corner.',
        modelAnswer: 'There used to be an old bookstore on this corner. (stative "be")',
      },
    ],
    interactiveExercises: [
      {
        id: 'm14_t05_ex1',
        type: 'multiple_choice',
        prompt: 'Choose the grammatical polite request:',
        options: [
          'Would you mind to close the blinds?',
          'Would you mind closing the blinds?',
          'Would you like closing the blinds?',
          'Will you mind close the blinds?',
        ],
        correctAnswer: 'Would you mind closing the blinds?',
        hint: '"Would you mind" always pairs with V-ing.',
        explanation: 'Gerund "closing" correctly follows "Would you mind".',
      },
      {
        id: 'm14_t05_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the past-state error: "In the 1990s, my family would own a small bakery."',
        correctAnswer: 'In the 1990s, my family used to own a small bakery.',
        acceptableAnswers: ['In the 1990s, my family owned a small bakery.'],
        hint: '"Own" is a state verb, not a repeated action.',
        explanation: 'Use "used to" (or Past Simple) for past states.',
      },
      {
        id: 'm14_t05_ex3',
        type: 'fill_in_blank',
        prompt: 'Complete the polite preference with a different subject: "I’d rather you ___ (not / tell) anyone until Friday."',
        correctAnswer: 'didn’t tell',
        acceptableAnswers: ["didn't tell", 'did not tell'],
        hint: 'When "would rather" introduces a new subject ("you"), use Past Simple.',
        explanation: '"Would rather + Subject + Past Simple" expresses a present/future preference about someone else’s action.',
      },
    ],
    quiz: [
      {
        id: 'm14_t05_q1',
        question: 'If your coworker asks "Would you mind moving your bag?" and you are happy to move it, what should you reply?',
        options: [
          '"Yes, I mind."',
          '"No, not at all—here you go."',
          '"Yes, I would like."',
          '"Please don’t."',
        ],
        correctIndex: 1,
        explanation: '"Not at all" means "No, I do not mind", signaling friendly agreement.',
      },
      {
        id: 'm14_t05_q2',
        question: 'In which sentence is "would" inside an "if"-clause actually POLITE and GRAMMATICAL?',
        options: [
          'If I would be taller, I’d join basketball.',
          'If you would sign at the bottom, we can finalize your pass.',
          'If it would rain tomorrow, we’d stay indoors.',
          'If she would studied, she’d pass.',
        ],
        correctIndex: 1,
        explanation: '"If you would [do X]" politely invites the listener’s willingness in service or business English.',
      },
    ],
    summary:
      'Use "will/won’t" for future willingness, promises, and refusal; use "would" for polite requests ("Would you mind + V-ing"), polite offers ("Would you like + to V1"), hypothetical results, and repeated past actions (not states).',
  }),

  buildGrammarLesson({
    id: 'en_gram_m14_t06',
    title: 'Must and Have To',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Distinguish positive "must" (internal urgency/written rules) from "have to" (external obligation, past "had to", and future "will have to").',
      'Master the massive negative contrast: "mustn’t" (strictly forbidden!) vs "don’t have to" (no obligation / optional!).',
      'Use "must" confidently for strong present logical deduction ("She must be tired").',
    ],
    introduction:
      'In positive sentences, "must" and "have to" feel very close. The instant you make them negative, however, they split completely in opposite directions: "mustn’t" means STOP—IT IS FORBIDDEN, while "don’t have to" means IT IS YOUR CHOICE—OPTIONAL.',
    definition:
      '"Must" and "have to" both express strong necessity or obligation in the affirmative, yet diverge sharply in the negative ("mustn’t" = prohibition vs "don’t have to" = absence of necessity) and across past/future tenses (where "have to" supplies "had to" and "will have to").',
    detailedEnglishExplanation:
      'Keep three rules sharp: (1) POSITIVE OBLIGATION: "Must" often reflects the speaker’s personal urgency ("I must call Mom tonight") or official written signage ("Visitors must sign in"). "Have to" expresses external rules or practical reality ("I have to wear a helmet at work"). Crucially, "must" has NO past or future tense—use "had to" for past obligation and "will have to" for future obligation! (2) NEGATIVE CONTRAST: "You mustn’t touch that wire" = PROHIBITION (don’t do it!). "You don’t have to wear a tie" = NO NECESSITY (optional—you can if you want!). (3) DEDUCTION: Only "must" expresses 95%-sure logical deduction ("Lights are on—they must be home!"), whose negative is "can’t be" (NOT "mustn’t be"!).',
    rulesAndStructures: [
      {
        ruleTitle: 'Critical Negative Split',
        pattern: 'mustn’t + V1 (= Forbidden!)   ≠   don’t/doesn’t/didn’t have to + V1 (= Optional / Not Needed)',
        explanation:
          'Never use "mustn’t" to mean "it isn’t necessary"—that changes optional advice into a strict ban!',
        examples: [
          'You mustn’t enter without a lab pass. (prohibition)',
          'You don’t have to print the ticket; phone QR works fine. (optional)',
        ],
      },
      {
        ruleTitle: 'Past & Future Forms Use "Have To"',
        pattern: 'Past: had to / didn’t have to   |   Future: will have to / won’t have to',
        explanation:
          'Never write "Yesterday I must work late" or "Next week we will must leave early".',
        examples: [
          'Last night we had to take a detour.',
          'Did you have to wait long?',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Present rules with "must / have to", past "had to", and "mustn’t" vs "don’t have to".',
        explanation:
          'Remember: in questions with "have to", use "Do / Does / Did" ("Do we have to sign?"). For past obligation, always switch "must" to "had to".',
        keyRules: [
          'Say "had to" (never "musted") for yesterday’s rules.',
          '"Mustn’t" = prohibited; "don’t have to" = optional.',
        ],
        examples: [
          'You don’t have to bring food; snacks are free.',
          'We had to wake up at five yesterday.',
        ],
      },
      Intermediate: {
        focus: '"Must" logical deduction ("You must be tired") vs "have got to".',
        explanation:
          'In everyday speech, "have got to" ("I’ve gotta run!") shares present urgency with "have to", though it cannot be used in past/future. Remember that the opposite of deductive "She must be home" is "She can’t be home", never "She mustn’t be home".',
        keyRules: [
          'Keep "mustn’t" for prohibitions, and use "can’t be" for negative deductions.',
          'Use "didn’t have to + V1" when something was unnecessary in the past.',
        ],
        examples: [
          'You drove eight hours straight—you must be exhausted!',
          'That can’t be Leo; he’s in Kyoto this week.',
        ],
      },
      Advanced: {
        focus: 'Subtle "have to" deduction & "must have + V3" vs "had to + V1".',
        explanation:
          'Compare "She had to leave early" (real past obligation she carried out) with "She must have left early" (logical deduction now about the past: her coat is gone, so I deduce she left!). Also note informal American/modern deduction with "has to be" ("There has to be a simpler route").',
        keyRules: [
          'Separate "had to + V1" (past obligation) from "must have + V3" (present certainty about a past event).',
          'Avoid "must" in past narratives except in reported speech or deduction ("must have...").',
        ],
        examples: [
          'The streets are soaked—it must have rained overnight. (deduction)',
          'Because the subway closed, commuters had to walk. (past obligation)',
        ],
      },
    },
    examples: ['mustn’t = forbidden', 'don’t have to = optional', 'had to (past)', 'must be (deduction)'],
    exampleSentences: [
      {
        english: 'Passengers must keep seatbelts fastened whenever the sign glows.',
        usageContext: 'Official rule / regulation with "must"',
        highlightFocus: 'must keep',
        whyCorrect: 'Direct modal + base verb states a binding rule cleanly.',
      },
      {
        english: 'You don’t have to bring a laptop—every desk has a workstation.',
        usageContext: 'Absence of obligation (optional, not forbidden)',
        highlightFocus: 'don’t have to bring',
        whyCorrect: 'Signals it is unnecessary rather than prohibited.',
      },
      {
        english: 'Visitors must not feed the wild swans near the pond.',
        sentenceType: 'negative',
        usageContext: 'Strict prohibition ("must not")',
        highlightFocus: 'must not feed',
        whyCorrect: 'States clearly that feeding the swans is forbidden.',
      },
      {
        english: 'Did you have to pay extra for overnight shipping?',
        sentenceType: 'interrogative',
        usageContext: 'Past obligation question using "Did... have to"',
        highlightFocus: 'Did you have to pay',
        whyCorrect: 'Semi-modal "have to" uses standard "Did + Subject + have to + V1".',
      },
    ],
    realLifeUsage: [
      'Making guests comfortable without forcing unnecessary rules ("You don’t have to take off your shoes").',
      'Explaining past delays accurately ("Our flight was rerouted, so we had to connect in Zurich").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Mustn’t vs Don’t Have To',
        differenceSummary:
          '"Mustn’t" bans an action completely; "don’t have to" frees someone from obligation while leaving the action allowed.',
        contrastExampleA: 'You mustn’t share that passcode with anyone. (strictly forbidden)',
        contrastExampleB: 'You don’t have to answer every optional survey box. (your choice)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Tomorrow is Saturday, so we mustn’t go to work.',
        correct: 'Tomorrow is Saturday, so we don’t have to go to work.',
        why: '"Mustn’t" means forbidden; having no duty on the weekend is "don’t have to".',
      },
      {
        incorrect: 'Yesterday evening I must finish three lab reports.',
        correct: 'Yesterday evening I had to finish three lab reports.',
        why: '"Must" has no past tense for obligation—always use "had to".',
      },
    ],
    guidedPractice: [
      {
        id: 'm14_t06_gp1',
        instruction: 'Choose "mustn’t" or "don’t have to".',
        prompt: '1) Admission is free today, so you ___ pay.  2) Silence! You ___ whisper or talk during the solo.',
        modelAnswer: '1) don’t have to (optional/unnecessary)  2) mustn’t (prohibited).',
      },
      {
        id: 'm14_t06_gp2',
        instruction: 'Rewrite for past time.',
        prompt: 'She must catch the 5:30 AM bus yesterday.',
        modelAnswer: 'She had to catch the 5:30 AM bus yesterday.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm14_t06_ex1',
        type: 'multiple_choice',
        prompt: 'Choose the right form: "You ___ wear a tie at our casual Friday picnic, though you’re welcome to if you like."',
        options: ["mustn't", "don't have to", 'had to', 'must to'],
        correctAnswer: "don't have to",
        hint: 'Wearing a tie is optional, not banned.',
        explanation: '"Don’t have to" expresses lack of necessity while allowing choice.',
      },
      {
        id: 'm14_t06_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the past obligation error: "Last Monday we must wait forty minutes in the rain."',
        correctAnswer: 'Last Monday we had to wait forty minutes in the rain.',
        hint: 'Replace "must" with its past equivalent.',
        explanation: 'Past obligation always requires "had to".',
      },
      {
        id: 'm14_t06_ex3',
        type: 'multiple_choice',
        prompt: 'Which sentence expresses a logical deduction about the PAST?',
        options: [
          'They had to leave early because of snow.',
          'The porch is dry, so it must have stopped raining hours ago.',
          'You mustn’t leave early.',
          'We will have to leave early tomorrow.',
        ],
        correctAnswer: 'The porch is dry, so it must have stopped raining hours ago.',
        hint: 'Look for present evidence + "must have + V3".',
        explanation: '"Must have + V3" states high certainty about a past event.',
      },
    ],
    quiz: [
      {
        id: 'm14_t06_q1',
        question: 'Which sentence warns that something is STRICTLY FORBIDDEN?',
        options: [
          'You don’t have to park in the garage.',
          'You didn’t have to pay upfront.',
          'You must not block the emergency exit.',
          'You won’t have to bring a coat.',
        ],
        correctIndex: 2,
        explanation: '"Must not / mustn’t" expresses prohibition.',
      },
      {
        id: 'm14_t06_q2',
        question: 'How do you ask a past obligation question correctly?',
        options: [
          'Must you work late yesterday?',
          'Had you to work late yesterday?',
          'Did you have to work late yesterday?',
          'Did you must work late yesterday?',
        ],
        correctIndex: 2,
        explanation: '"Did + Subject + have to + V1?" is the standard past-obligation question.',
      },
    ],
    summary:
      'Use "must" for urgent/official obligation and strong logical deduction ("must be / must have V3"), "have to" for external rules and past/future ("had to / will have to"), and never confuse "mustn’t" (forbidden) with "don’t have to" (optional).',
  }),

  buildGrammarLesson({
    id: 'en_gram_m14_t07',
    title: 'Need To and Needn’t',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Use "need" accurately both as a regular semi-modal verb ("need to / don’t need to") and as a true modal in negatives/questions ("needn’t / Need I...?").',
      'Distinguish the crucial past contrast between "didn’t need to + V1" (unnecessary—usually not done) and "needn’t have + V3" (done anyway, though unnecessary!).',
      'Avoid mixing the two patterns ("needn’t to go" is always wrong).',
    ],
    introduction:
      '"Need" leads an interesting double life in English grammar. It can behave like a normal verb taking "to" and "don’t" ("You don’t need to hurry"), OR—mainly in negative "needn’t"—behave like a pure modal with no "to" ("You needn’t hurry").',
    definition:
      '"Need to" functions as a standard verb + infinitive expressing necessity, whereas "needn’t" functions as a modal auxiliary expressing lack of obligation directly before a bare base verb (V1).',
    detailedEnglishExplanation:
      'Keep the two patterns strictly separated! (1) REGULAR VERB "NEED TO": uses "to + V1" and "do/does/did" ("She needs to rest", "You don’t need to print it", "Did they need to pay?"). (2) MODAL "NEEDN’T" (mostly negative & formal questions): takes NO "-s", NO "do", and NO "to" ("You needn’t worry", "Need we bring anything?"). (3) HIGH-VALUE PAST DISTINCTION: "We didn’t need to buy tickets" usually means buying wasn’t required—so we saved our money and DIDN’T buy them. By contrast, "We needn’t have bought tickets" means we ALREADY bought them, and only afterward discovered entry was free (wasted effort!).',
    rulesAndStructures: [
      {
        ruleTitle: 'Two Clean Patterns (Never Mix Them)',
        pattern: 'Regular: don’t/doesn’t need + to + V1   |   Modal: needn’t + bare V1 (NO "to")',
        explanation:
          'Never write "needn’t to + V1" and never write positive modal "He need go" in statements.',
        examples: [
          'You don’t need to explain again. = You needn’t explain again.',
          'Wrong: You needn’t to wait.',
        ],
      },
      {
        ruleTitle: 'Past Necessity: Didn’t Need To vs Needn’t Have V3',
        pattern: 'didn’t need to + V1 (not required -> usually not done)   ≠   needn’t have + V3 (done anyway -> turned out unnecessary)',
        explanation:
          'Use "needn’t have + V3" whenever someone already performed an action that turned out to be pointless.',
        examples: [
          'Admission was free, so we didn’t need to pay. (saved our money)',
          'I bought milk, then saw two full cartons—I needn’t have bought any! (already bought)',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Everyday "need to / don’t need to / didn’t need to".',
        explanation:
          'In everyday speech, "don’t need to + V1" is always safe and natural. Just remember "need" adds "-s" for he/she/it ("He needs to call").',
        keyRules: [
          'Always use "to" after "need / needs / don’t need / needed".',
          'Use "Do / Does / Did" in questions with "need to".',
        ],
        examples: [
          'Do we need to bring notebooks?',
          'She doesn’t need to work this Saturday.',
        ],
      },
      Intermediate: {
        focus: 'Using "needn’t + bare V1" cleanly without "to".',
        explanation:
          'When you use "needn’t", treat it like "mustn’t" or "shouldn’t": drop "to" completely ("You needn’t apologize"). Remember "needn’t" has no "-s" ("He needn’t stay").',
        keyRules: [
          'Drop "to" right after "needn’t" ("She needn’t rush", not "needn’t to rush").',
          'Never use positive "need" without "to" ("He needs to go", not "He need go").',
        ],
        examples: [
          'You needn’t carry cash; the café takes cards.',
          'Need I sign every page, or just the last one?',
        ],
      },
      Advanced: {
        focus: '"Didn’t need to" vs "needn’t have + V3" and passive gerund "needs + V-ing".',
        explanation:
          'Master the past regret/waste distinction ("You needn’t have brought an umbrella—the forecast cleared" = you brought it needlessly). Also notice an idiomatic passive shortcut with inanimate subjects: "The windows need cleaning" (= need to be cleaned) or "This lock needs fixing".',
        keyRules: [
          'Use "needn’t have + V3" strictly when the unnecessary action WAS actually performed.',
          'Use "Noun (thing) + need(s) + V-ing" as a crisp equivalent of "needs to be + V3".',
        ],
        examples: [
          'You needn’t have stayed up waiting; I had a spare key!',
          'That kitchen faucet really needs fixing. (= needs to be fixed)',
        ],
      },
    },
    examples: ['don’t need to rush', 'needn’t rush', 'didn’t need to go', 'needn’t have bought', 'needs repairing'],
    exampleSentences: [
      {
        english: 'You don’t need to bring your own helmet; the tour provides one.',
        usageContext: 'Everyday regular verb form ("don’t need to + V1")',
        highlightFocus: 'don’t need to bring',
        whyCorrect: 'Takes "do-support" plus infinitive marker "to".',
      },
      {
        english: 'Tell Maya she needn’t wait after five if the courier hasn’t arrived.',
        usageContext: 'Modal "needn’t + bare V1" (no -s, no "to")',
        highlightFocus: 'needn’t wait',
        whyCorrect: 'Modal negative drops "to" completely.',
      },
      {
        english: 'You needn’t have baked a second cake—we still had plenty left!',
        usageContext: 'Action performed unnecessarily in the past',
        highlightFocus: 'needn’t have baked',
        whyCorrect: 'Shows the cake WAS baked even though it was not needed.',
      },
      {
        english: 'Do passengers need to validate paper tickets before boarding?',
        sentenceType: 'interrogative',
        usageContext: 'Standard question with "Do + Subject + need to + V1"',
        highlightFocus: 'Do passengers need to validate',
        whyCorrect: 'Follows regular semi-modal question grammar cleanly.',
      },
    ],
    realLifeUsage: [
      'Thanking thoughtful friends gently ("Oh, you needn’t have brought flowers!").',
      'Describing home repairs naturally ("The porch steps need painting").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Didn’t Need To + V1 vs Needn’t Have + V3',
        differenceSummary:
          '"Didn’t need to" means it wasn’t necessary (and usually wasn’t done); "needn’t have + V3" means someone went ahead and did it unnecessarily.',
        contrastExampleA: 'The store gave free bags, so I didn’t need to buy one. (didn’t buy)',
        contrastExampleB: 'I needn’t have carried my coat all day—it stayed 24°C! (carried unnecessarily)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'You needn’t to worry about the small typo.',
        correct: 'You needn’t worry about the small typo. (or: You don’t need to worry...)',
        why: 'Never use "to" after modal "needn’t".',
      },
      {
        incorrect: 'She don’t need to finish tonight.',
        correct: 'She doesn’t need to finish tonight.',
        why: 'When using regular "do-support", singular "She" requires "doesn’t".',
      },
    ],
    guidedPractice: [
      {
        id: 'm14_t07_gp1',
        instruction: 'Rewrite using "needn’t" without changing meaning.',
        prompt: 'You don’t need to print the boarding pass.',
        modelAnswer: 'You needn’t print the boarding pass.',
      },
      {
        id: 'm14_t07_gp2',
        instruction: 'Choose "didn’t need to" or "needn’t have".',
        prompt: 'I washed the car this morning, and an hour later it poured! I ___ (wash) it.',
        modelAnswer: 'I needn’t have washed it. (I did wash it, and it turned out pointless.)',
      },
    ],
    interactiveExercises: [
      {
        id: 'm14_t07_ex1',
        type: 'multiple_choice',
        prompt: 'Choose the grammatical sentence:',
        options: [
          'He needn’t to bring a suit.',
          'You needn’t apologize for an honest mistake.',
          'She need leave early today.',
          'Doesn’t he needn’t wait?',
        ],
        correctAnswer: 'You needn’t apologize for an honest mistake.',
        hint: 'Modal "needn’t" takes bare V1 with zero "to".',
        explanation: '"Needn’t apologize" drops "to" cleanly.',
      },
      {
        id: 'm14_t07_ex2',
        type: 'multiple_choice',
        prompt: 'Choose the accurate past form: "Leo bought three bags of ice, then saw the freezer was already packed. He ___ all that ice."',
        options: [
          "didn't need buy",
          "needn't have bought",
          "needn't to buy",
          "didn't needed to buy",
        ],
        correctAnswer: "needn't have bought",
        hint: 'Leo ALREADY bought the ice, and it turned out unnecessary.',
        explanation: '"Needn’t have + V3" captures past actions done unnecessarily.',
      },
      {
        id: 'm14_t07_ex3',
        type: 'sentence_correction',
        prompt: 'Fix the mixed construction: "We needn’t to call a taxi because Sam offered a ride."',
        correctAnswer: 'We didn’t need to call a taxi because Sam offered a ride.',
        acceptableAnswers: ['We needn’t call a taxi because Sam offered a ride.', 'We don’t need to call a taxi because Sam offered a ride.'],
        hint: 'Either drop "to" or use "didn’t need to" for a past event.',
        explanation: '"Needn’t" cannot take "to", and a past event takes "didn’t need to".',
      },
    ],
    quiz: [
      {
        id: 'm14_t07_q1',
        question: 'In "The roof needs repairing before winter," what does "needs repairing" mean?',
        options: [
          'The roof is repairing itself.',
          'The roof needs to be repaired (passive sense).',
          'Nobody needs to repair the roof.',
          'The roof was repaired last winter.',
        ],
        correctIndex: 1,
        explanation: '"Thing + needs + V-ing" carries passive meaning ("needs to be repaired").',
      },
      {
        id: 'm14_t07_q2',
        question: 'Which sentence implies the speaker DID NOT actually perform the action?',
        options: [
          'I needn’t have brought an extra coat—it was warm inside.',
          'The host lent us coats, so we didn’t need to pack heavy ones.',
          'You needn’t have printed fifty copies.',
          'She needn’t have hurried.',
        ],
        correctIndex: 1,
        explanation: '"Didn’t need to pack" indicates they knew ahead of time or didn’t pack them.',
      },
    ],
    summary:
      'Keep "don’t/doesn’t/didn’t need to + V1" separate from modal "needn’t + bare V1" (no "to"). In past time, contrast "didn’t need to" (not required) against "needn’t have + V3" (done needlessly).',
  }),
];
