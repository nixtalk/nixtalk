import { AcademyLessonContentSchema } from '../../types/englishAcademy';
import { buildGrammarLesson } from './lessonBuilder';

export const MODULE_05_PART_2_LESSONS: AcademyLessonContentSchema[] = [
  // 10. Finite Verbs
  buildGrammarLesson({
    id: 'en_gram_m05_t10',
    title: 'Finite Verbs',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Identify finite verbs as tensed verbs that agree with a subject in person and number.',
      'Understand why every complete independent clause MUST contain at least one finite verb.',
      'Spot sentence fragments caused by using only non-finite forms ("Walking home in the rain.") without a finite verb.',
    ],
    introduction:
      'Have you ever wondered why "The students studying hard" is NOT a complete sentence, while "The students study hard" IS? The secret is the finite verb!',
    definition:
      'A finite verb is a main or auxiliary verb that is anchored to a subject and marked for tense (present/past), person, and number—forming the grammatical core of a clause.',
    detailedEnglishExplanation:
      'A finite verb changes when you change the SUBJECT ("I walk" -> "She walks") or change the TIME ("She walks" -> "She walked"). In multi-word verb phrases ("has been working", "will arrive", "did not attend"), the FIRST auxiliary carries the finite marking ("has/have", "did", "is/are"), while the remaining words stay non-finite. Every complete sentence needs at least one finite verb; leaving only a to-infinitive or -ing/-ed participle creates a fragment.',
    rulesAndStructures: [
      {
        ruleTitle: 'Two Tests for a Finite Verb',
        pattern: 'Changes with He/They (Number/Person)  AND  Changes with Today/Yesterday (Tense)',
        explanation:
          'Only finite verbs shift for subject agreement and tense.',
        examples: ['"She reads" -> "They read" -> "She read yesterday" ("reads" is finite).'],
      },
      {
        ruleTitle: 'One Clause = At Least One Finite Verb',
        pattern: 'Subject + Finite Verb (+ Non-finite verbals / complements)',
        explanation:
          'To turn a fragment like "To finish on time" or "Waiting at the gate" into a sentence, add a finite verb.',
        examples: ['Fragment: "Waiting at the gate."', 'Sentence: "We ARE waiting at the gate."'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Making sure every sentence has a real tensed verb ("is/are", "works/worked").',
        explanation:
          'Do not write "She reading a book" or "He happy today"—include the finite helper "is" ("She is reading", "He is happy").',
        keyRules: [
          'Never leave -ing alone as the main verb without "am/is/are/was/were".',
          'Check subject agreement (-s on present finite verbs for he/she/it).',
        ],
        examples: ['The bus is arriving now.', 'My sister works in Lahore.'],
      },
      Intermediate: {
        focus: 'Spotting the finite verb inside complex verb phrases and fixing participle fragments.',
        explanation:
          'In "The package having arrived late, we rescheduled", "having arrived" has no finite verb; keep finite verbs clear in main clauses ("Because the package arrived late, we rescheduled").',
        keyRules: [
          'In "is working" or "has finished", ONLY the first auxiliary ("is", "has") is finite.',
          'Modal auxiliaries ("can, should, must") count as finite clause anchors even though they do not add -s.',
        ],
        examples: [
          'Having checked the schedule, we booked our seats.',
          'Does your team meet every Tuesday?',
        ],
      },
      Advanced: {
        focus: 'Clause counting by finite verbs and avoiding fused/run-on finite clauses.',
        explanation:
          'Counting finite verbs reveals how many clauses sit inside a sentence: two finite clauses ("She checked the file, she approved it") cannot join with just a comma—add a conjunction, semicolon, or convert one clause to a non-finite phrase ("Checking the file, she approved it").',
        keyRules: [
          'Each independent finite clause needs proper punctuation or a conjunction to connect.',
          'Use non-finite subordinate phrases ("Built in 1920, the hall...") to tighten wordy double-finite sentences.',
        ],
        examples: [
          'Built in 1920, the stone library still welcomes readers daily. (1 finite verb: welcomes)',
          'After reviewing the data, the panel issued its final recommendation.',
        ],
      },
    },
    examples: ['walks / walked', 'is studying ("is" is finite)', 'have finished ("have" is finite)'],
    exampleSentences: [
      {
        english: 'The train arrives at seven, and passengers board immediately.',
        sentenceType: 'affirmative',
        usageContext: 'Two coordinated clauses, each anchored by a finite verb',
        highlightFocus: 'arrives, board',
        whyCorrect: '"Arrives" agrees with singular "train"; "board" agrees with plural "passengers".',
      },
      {
        english: 'They were not expecting visitors before noon.',
        sentenceType: 'negative',
        usageContext: 'Finite auxiliary "were" + non-finite "expecting"',
        highlightFocus: 'were (finite)',
        whyCorrect: 'Only "were" agrees with "They" and marks past tense.',
      },
      {
        english: 'Did she finish writing the summary before leaving?',
        sentenceType: 'interrogative',
        usageContext: 'Finite "Did" paired with non-finite "finish", "writing", "leaving"',
        highlightFocus: 'Did (finite)',
        whyCorrect: '"Did" anchors past tense and subject question order.',
      },
    ],
    realLifeUsage: [
      'Fixing incomplete bullet-point style sentences in emails and cover letters.',
      'Checking complex sentences so every main clause has one clear tensed verb.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Finite Verb vs Non-Finite Verb (Topic 11)',
        differenceSummary:
          'Finite verbs change for tense and subject ("works / worked"); non-finite verbs (to work, working, worked-participle) stay unchanged across all subjects and times.',
        contrastExampleA: 'Finite: "He wants to rest." ("wants" changes with "They want / He wanted")',
        contrastExampleB: 'Non-finite: "to rest" (never changes to "to rests" or "to rested")',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'The students waiting outside the hall for the exam.',
        correct: 'The students are waiting / waited outside the hall for the exam.',
        why: '"Waiting" alone is non-finite; add finite auxiliary "are" or finite past verb "waited".',
      },
      {
        incorrect: 'She wants to goes home early today.',
        correct: 'She wants to go home early today.',
        why: 'Only the first finite verb ("wants") carries -s; the non-finite infinitive ("to go") never adds -s.',
      },
    ],
    guidedPractice: [
      {
        id: 'm05_t10_gp1',
        instruction: 'Identify the FINITE verb in each sentence.',
        prompt: '1) Omar enjoys learning new languages. | 2) To pass the interview, she practiced every evening.',
        modelAnswer: '1) enjoys (finite; "learning" is non-finite) | 2) practiced (finite; "To pass" is non-finite).',
      },
    ],
    interactiveExercises: [
      {
        id: 'm05_t10_ex1',
        type: 'identify_form',
        prompt: 'Which word is the FINITE verb in "They hoped to visit Lahore soon"?',
        options: ['They', 'hoped', 'to visit', 'soon'],
        correctAnswer: 'hoped',
        hint: 'Ask which verb word changes if you switch to present tense or "she".',
        explanation: '"Hoped" marks past tense and agrees with the subject, while "to visit" is a non-finite infinitive.',
      },
      {
        id: 'm05_t10_ex2',
        type: 'sentence_correction',
        prompt: 'Turn this fragment into a complete sentence by adding a finite verb: "My cousin living in Karachi since 2022."',
        correctAnswer: 'My cousin has been living in Karachi since 2022.',
        acceptableAnswers: [
          'My cousin has lived in Karachi since 2022.',
          'My cousin is living in Karachi.',
          'My cousin has been living in Karachi since 2022',
        ],
        hint: 'Insert finite helper "has been" before "living".',
        explanation: 'Adding finite "has been" anchors the clause in time and agreement.',
      },
      {
        id: 'm05_t10_ex3',
        type: 'multiple_choice',
        prompt: 'In "She has been trying to call you", which word is FINITE?',
        options: ['has', 'been', 'trying', 'to call'],
        correctAnswer: 'has',
        hint: 'Look at the very first auxiliary in the verb chain.',
        explanation: 'Only the first auxiliary ("has") shows person/number ("she has" vs "they have") and present time.',
      },
    ],
    quiz: [
      {
        id: 'm05_t10_q1',
        question: 'Which option is a sentence FRAGMENT lacking a finite verb?',
        options: [
          'Coffee tastes bitter without sugar.',
          'Wait here.',
          'Opening the window to let fresh air inside.',
          'She smiled warmly.',
        ],
        correctIndex: 2,
        explanation: '"Opening... to let..." contains only non-finite forms (participle + infinitive) and zero finite verb.',
      },
      {
        id: 'm05_t10_q2',
        question: 'What happens if you change "I like to read" to "He..."?',
        options: [
          'He likes to reads.',
          'He likes to read.',
          'He like to reads.',
          'He liked to reading.',
        ],
        correctIndex: 1,
        explanation: 'Only the finite verb ("like -> likes") agrees with "He"; non-finite "to read" stays untouched.',
      },
    ],
    summary:
      'Finite verbs mark tense and subject agreement and are required to make any independent English clause complete.',
  }),

  // 11. Non-Finite Verbs
  buildGrammarLesson({
    id: 'en_gram_m05_t11',
    title: 'Non-Finite Verbs',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Recognize the three families of non-finite verbs (verbals): Infinitives, Gerunds, and Participles.',
      'Understand why non-finite verbs NEVER change form for singular/plural subjects or tense.',
      'Use non-finite forms as nouns, adjectives, or adverbs inside clauses anchored by a finite verb.',
    ],
    introduction:
      'In "I want to learn", "She wants to learn", and "They wanted to learn", notice that "to learn" NEVER changes! Those flexible, timeless verb forms are non-finite verbs.',
    definition:
      'A non-finite verb (verbal) is a verb form—infinitive (to + V1 / bare V1), gerund (V-ing as noun), or participle (V-ing / V3)—that does not show tense or agree with a subject, acting instead as a noun, adjective, or modifier.',
    detailedEnglishExplanation:
      'English uses three types of non-finite verbals (explored individually in Topics 12–14): (1) Infinitives ("to write", "write") express purpose, goals, or follow verbs like "want/decide"; (2) Gerunds ("writing") act like nouns ("Writing takes practice"); (3) Participles ("smiling", "written") describe nouns as adjectives ("a written apology") or help build compound tenses/clauses ("Walking home, I met Ali"). Because non-finite forms carry no tense on their own, they rely on a finite verb nearby.',
    rulesAndStructures: [
      {
        ruleTitle: 'The Three Non-Finite Forms',
        pattern: 'Infinitive (to V1 / V1) · Gerund (V-ing noun) · Participle (V-ing / V3)',
        explanation:
          'All three look verb-related yet work as nouns, adjectives, or adverbs without agreeing with subjects.',
        examples: ['Infinitive: "She hopes to travel."', 'Gerund: "Traveling broadens horizons."', 'Participle: "Tired from travel, we slept."'],
      },
      {
        ruleTitle: 'Never Inflect Infinitives for Past or 3rd Person',
        pattern: 'to + BASE V1 (never "to went" or "to goes")',
        explanation:
          'Even in past tense sentences, keep the non-finite infinitive in base form.',
        examples: ['Right: "He tried to explain."', 'Wrong: "He tried to explained."'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Keeping "to + V1" plain in past/3rd-person sentences and using -ing after prepositions.',
        explanation:
          'Only change the FIRST main verb for "yesterday" or "she"—leave "to + verb" completely plain ("She decided to stay", NOT "to stayed").',
        keyRules: [
          'Always use base V1 after "to" in infinitives ("wanted to buy", not "wanted to bought").',
          'Use -ing after prepositions ("without looking").',
        ],
        examples: ['Did you forget to lock the gate?', 'Swimming is fun.'],
      },
      Intermediate: {
        focus: 'Choosing between the three non-finite types by function (noun vs modifier vs purpose).',
        explanation:
          'Ask what job the verbal does: naming an activity -> Gerund ("Cooking relaxes me"); expressing goal/purpose -> Infinitive ("I stayed to help"); describing a noun -> Participle ("the broken mug", "a barking dog").',
        keyRules: [
          'For purpose, say "to learn" (NOT "for learn" or "for to learn").',
          'Keep dangling participles attached to the real doer ("Walking down the street, I saw a cafe"—NOT "the cafe appeared").',
        ],
        examples: [
          'She joined the club to improve her confidence.',
          'The repaired bicycle rides smoothly now.',
        ],
      },
      Advanced: {
        focus: 'Perfect and passive non-finite forms ("to have finished", "having been told") and concise clause reduction.',
        explanation:
          'Non-finite forms can show relative time ("Having completed the course, he applied for jobs" = after he completed it) or passive meaning ("to be reviewed by Monday") without adding extra finite clauses.',
        keyRules: [
          'Ensure opening participial clauses share the EXACT same subject as the main clause to prevent dangling modifiers.',
          'Use "not" BEFORE non-finite forms for negation ("decided not to go", "not knowing what to say").',
        ],
        examples: [
          'Having checked the forecast, we packed umbrellas.',
          'Not wanting to interrupt, she waited quietly by the door.',
        ],
      },
    },
    examples: ['to learn', 'reading (gerund)', 'broken (past participle)', 'smiling (present participle)'],
    exampleSentences: [
      {
        english: 'Smiling warmly, the host invited everyone to sit down.',
        sentenceType: 'affirmative',
        usageContext: 'Present participle ("Smiling") + finite verb ("invited") + infinitive ("to sit")',
        highlightFocus: 'Smiling ... to sit',
        whyCorrect: '"Smiling" describes "the host" and "to sit" completes "invited everyone", both anchored by finite "invited".',
      },
      {
        english: 'She decided not to waste time worrying about minor slips.',
        sentenceType: 'negative',
        usageContext: 'Negative infinitive ("not to waste") + participle/gerund ("worrying")',
        highlightFocus: 'not to waste ... worrying',
        whyCorrect: 'Places "not" cleanly before "to waste" without splitting or tensing the infinitive.',
      },
      {
        english: 'Did you remember to bring the signed permission slip?',
        sentenceType: 'interrogative',
        usageContext: 'Infinitive ("to bring") + past participle adjective ("signed")',
        highlightFocus: 'to bring ... signed',
        whyCorrect: 'Shows two non-finite forms inside one finite question.',
      },
    ],
    realLifeUsage: [
      'Explaining goals clearly ("I’m studying English to advance my career").',
      'Describing objects concisely ("a cracked screen", "a handwritten note").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Infinitive vs Gerund vs Participle',
        differenceSummary:
          'Infinitives (to V1) show intention/goal or noun/modifier roles; gerunds (V-ing) act strictly as nouns; participles (V-ing/V3) act as adjectives or tense builders.',
        contrastExampleA: 'Noun role: "Reading helps." (gerund) / "To read daily helps." (infinitive)',
        contrastExampleB: 'Adjective role: "an exciting story" / "a torn page" (participles)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Yesterday she wanted to bought a train ticket for visit her aunt.',
        correct: 'Yesterday she wanted to buy a train ticket to visit her aunt.',
        why: 'Infinitives always keep base V1 ("to buy"), and purpose uses "to visit" rather than "for visit".',
      },
      {
        incorrect: 'Walking into the room, the lamp caught my eye.',
        correct: 'Walking into the room, I noticed the lamp.',
        why: 'The lamp wasn’t walking! Match the main clause subject ("I") to the opening participle.',
      },
    ],
    guidedPractice: [
      {
        id: 'm05_t11_gp1',
        instruction: 'Label each underlined non-finite form as Infinitive, Gerund, or Participle.',
        prompt: '1) [Speaking] slowly helps listeners. | 2) Fix the [broken] handle. | 3) We left early [to catch] the bus.',
        modelAnswer: '1) Gerund (subject noun) | 2) Past Participle (adjective describing handle) | 3) Infinitive (purpose).',
      },
    ],
    interactiveExercises: [
      {
        id: 'm05_t11_ex1',
        type: 'sentence_correction',
        prompt: 'Fix the non-finite verb errors: "He forgot to locked the door before leave."',
        correctAnswer: 'He forgot to lock the door before leaving.',
        acceptableAnswers: ['He forgot to lock the door before leaving'],
        hint: 'Use base V1 after "to" and gerund -ing after preposition "before".',
        explanation: 'Infinitives stay in base form ("to lock"), and prepositions take -ing gerunds ("before leaving").',
      },
      {
        id: 'm05_t11_ex2',
        type: 'identify_form',
        prompt: 'What kind of non-finite verbal is "written" in "Please follow the written instructions"?',
        options: ['Finite verb', 'Gerund', 'Past Participle', 'Bare Infinitive'],
        correctAnswer: 'Past Participle',
        hint: 'It sits before the noun "instructions" acting as an adjective.',
        explanation: '"Written" is a V3 past participle functioning as an adjective modifying "instructions".',
      },
      {
        id: 'm05_t11_ex3',
        type: 'multiple_choice',
        prompt: 'Which sentence avoids a dangling participle?',
        options: [
          'Finishing dinner, the dishes were washed.',
          'Running late, the bus drove right past me.',
          'Checking her notes one last time, Nadia stepped onto the stage.',
          'Having studied all night, the exam felt easy (with "the exam" as subject).',
        ],
        correctAnswer: 'Checking her notes one last time, Nadia stepped onto the stage.',
        hint: 'Make sure the subject right after the comma is the person actually doing the opening -ing action.',
        explanation: '"Nadia" is the one checking her notes AND stepping onto the stage.',
      },
    ],
    quiz: [
      {
        id: 'm05_t11_q1',
        question: 'Which statement is TRUE about ALL non-finite verbs?',
        options: [
          'They always end in -ed.',
          'They never change form to show singular/plural agreement with a subject.',
          'They can stand alone as complete sentences.',
          'They only appear in questions.',
        ],
        correctIndex: 1,
        explanation: 'Non-finite verbals (infinitives, gerunds, participles) never inflect for person, number, or standalone tense.',
      },
      {
        id: 'm05_t11_q2',
        question: 'Which option correctly expresses purpose?',
        options: [
          'I opened the app for practice pronunciation.',
          'I opened the app to practice pronunciation.',
          'I opened the app to practiced pronunciation.',
          'I opened the app practice pronunciation.',
        ],
        correctIndex: 1,
        explanation: 'English expresses purpose with a to-infinitive ("to practice") or "for + -ing" ("for practicing"), never "for + V1".',
      },
    ],
    summary:
      'Non-finite verbs (infinitives, gerunds, participles) never inflect for subject or tense and work smoothly as nouns, adjectives, or purpose phrases.',
  }),

  // 12. Infinitives
  buildGrammarLesson({
    id: 'en_gram_m05_t12',
    title: 'Infinitives',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Use full to-infinitives (to + V1) accurately after decision/plan verbs (want, decide, hope, plan, promise, learn, refuse).',
      'Use bare infinitives (V1 without "to") after modals, "let/make", and "had better / would rather".',
      'Express purpose with "to + V1 / in order to + V1" and use "too + adj + to V1" / "adj + enough + to V1".',
    ],
    introduction:
      '"I decided TO STUDY", "Please let me GO", "It is easy TO LEARN"—understanding when to keep "to" and when to drop "to" makes verb combinations flow effortlessly.',
    definition:
      'An infinitive is the base form of a verb (V1), used either with "to" (to-infinitive: to study, to help) or without "to" (bare infinitive: study, help) after modals and specific verbs.',
    detailedEnglishExplanation:
      'Use the FULL TO-INFINITIVE ("to + V1") after verbs of wanting, deciding, hoping, or planning ("want, need, hope, plan, decide, agree, promise, refuse, learn, manage"), after adjectives ("happy to help", "important to check"), and to express purpose ("I called to confirm"). Use the BARE INFINITIVE (V1 WITHOUT "to") after modal verbs ("can speak", "should wait"), after "let / make" ("Let her speak", "The joke made us laugh"), and after "had better / would rather" ("You’d better hurry"). Notice "help" works both ways ("help me carry" OR "help me to carry").',
    rulesAndStructures: [
      {
        ruleTitle: 'To-Infinitive Verbs & Purpose',
        pattern: 'want / decide / hope / plan / promise / learn + to + V1  |  Adjective + to + V1',
        explanation:
          'Forward-looking verbs (plans, goals, promises) naturally pair with to-infinitives.',
        examples: ['She promised to call.', 'This rule is easy to remember.'],
      },
      {
        ruleTitle: 'When to Drop "to" (Bare Infinitive)',
        pattern: 'Modals (can/must/should) · let · make · would rather · had better + V1 (NO "to")',
        explanation:
          'Never insert "to" after "let" or active "make" ("Let me check", NOT "Let me to check").',
        examples: ['They made us wait.', 'I would rather stay home tonight.'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Common verbs + to V1 ("want to", "need to", "like to") and dropping "to" after "can/should/let".',
        explanation:
          'Remember two everyday traps: say "Let me help" (NO "to") and "I came here to study" (NOT "for study").',
        keyRules: [
          'Say "I want to learn", never "I want learn".',
          'Say "Let him try", never "Let him to try".',
        ],
        examples: ['We plan to visit Lahore next month.', 'Please let me explain.'],
      },
      Intermediate: {
        focus: '"Too... to" vs "enough... to", negative infinitives ("not to"), and question-word infinitives ("how to").',
        explanation:
          'Use "know how to" (NOT "know to") for skills ("She knows how to drive"). Put "enough" AFTER adjectives ("warm enough to swim") and BEFORE nouns ("enough time to finish"). Negate with "not to + V1" ("told us not to worry").',
        keyRules: [
          'Say "know how to / learn how to" when talking about a skill.',
          'Adjective + enough + to V1 ("old enough to vote"); too + Adjective + to V1 ("too tired to drive").',
        ],
        examples: [
          'Could you show me how to use this app?',
          'The tea is cool enough to drink now.',
        ],
      },
      Advanced: {
        focus: 'Split infinitives, passive/perfect infinitives ("to be reviewed", "to have forgotten"), and active vs passive "make".',
        explanation:
          'Watch a surprising shift: active "make" drops "to" ("They made him apologize"), whereas PASSIVE "be made" puts "to" BACK ("He was made to apologize")! Also use perfect infinitives ("seems to have missed") when the infinitive happened BEFORE the main verb.',
        keyRules: [
          'Active: make + object + V1 | Passive: be made + to + V1.',
          'Modern style permits clear split infinitives ("to clearly explain") when avoiding awkward placement.',
        ],
        examples: [
          'Every applicant was made to verify their ID before entering.',
          'She seems to have misplaced her keys earlier.',
        ],
      },
    },
    examples: ['decided to stay', 'let me check', 'made us laugh', 'how to speak', 'not to worry'],
    exampleSentences: [
      {
        english: 'We agreed to meet early in order to review every slide.',
        sentenceType: 'affirmative',
        usageContext: 'Verb + to-infinitive + infinitive of purpose',
        highlightFocus: 'to meet ... to review',
        whyCorrect: '"Agree" takes a to-infinitive, and "in order to review" expresses clear purpose.',
      },
      {
        english: 'The coach told us not to rush through the warm-up exercises.',
        sentenceType: 'negative',
        usageContext: 'Object + negative to-infinitive ("not to + V1")',
        highlightFocus: 'not to rush',
        whyCorrect: 'Places "not" right before "to rush" after "told us".',
      },
      {
        english: 'Did the teacher let everyone leave five minutes early?',
        sentenceType: 'interrogative',
        usageContext: 'Bare infinitive ("leave") after "let"',
        highlightFocus: 'let everyone leave',
        whyCorrect: '"Let" requires a bare infinitive without "to".',
      },
    ],
    realLifeUsage: [
      'Asking for practical help ("Do you know how to get to the train station?").',
      'Explaining why you called or visited ("I’m calling to reschedule my appointment").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'To-Infinitive vs Bare Infinitive',
        differenceSummary:
          'Most decision/plan verbs require "to + V1"; modals, "let", active "make", and "had better" require bare V1 without "to".',
        contrastExampleA: 'With "to": "I want to stay." / "She asked me to wait."',
        contrastExampleB: 'Bare (no "to"): "I must stay." / "She let me wait."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Please let me to check the schedule, and I will tell you how do it.',
        correct: 'Please let me check the schedule, and I will tell you how to do it.',
        why: 'Drop "to" after "let", and include "to" after question word "how" ("how to do it").',
      },
      {
        incorrect: 'This suitcase is enough light to carry upstairs.',
        correct: 'This suitcase is light enough to carry upstairs.',
        why: '"Enough" always comes AFTER adjectives ("light enough") and BEFORE nouns ("enough money").',
      },
    ],
    guidedPractice: [
      {
        id: 'm05_t12_gp1',
        instruction: 'Decide whether to insert "to" or leave it blank (bare infinitive).',
        prompt: '1) She promised ______ help us. | 2) The funny story made everyone ______ smile. | 3) You’d better ______ bring a coat.',
        modelAnswer: '1) to help | 2) smile (bare after active "made") | 3) bring (bare after "had better").',
      },
    ],
    interactiveExercises: [
      {
        id: 'm05_t12_ex1',
        type: 'fill_in_blank',
        prompt: 'Choose the right form: "My parents didn’t let me ______ (go / to go) out in the storm."',
        correctAnswer: 'go',
        acceptableAnswers: ['go'],
        hint: '"Let" is followed by a bare infinitive.',
        explanation: 'Never put "to" after "let + object" ("let me go").',
      },
      {
        id: 'm05_t12_ex2',
        type: 'multiple_choice',
        prompt: 'Which sentence uses infinitives accurately?',
        options: [
          'He promised helping me tomorrow.',
          'I went to the library for borrow a dictionary.',
          'She asked me not to share the draft yet.',
          'They made the interns to stay late.',
        ],
        correctAnswer: 'She asked me not to share the draft yet.',
        hint: 'Check "promise + to V1", purpose ("to borrow"), and bare V1 after active "made".',
        explanation: '"Asked me not to share" accurately places "not" before the to-infinitive.',
      },
      {
        id: 'm05_t12_ex3',
        type: 'sentence_correction',
        prompt: 'Fix the word-order error: "Is your tea enough cool to drink now?"',
        correctAnswer: 'Is your tea cool enough to drink now?',
        acceptableAnswers: ['Is your tea cool enough to drink now'],
        hint: 'Place "enough" AFTER the adjective.',
        explanation: '"Enough" follows adjectives ("cool enough to drink").',
      },
    ],
    quiz: [
      {
        id: 'm05_t12_q1',
        question: 'Which verb below requires a BARE infinitive (NO "to") in an active sentence?',
        options: ['decide', 'hope', 'make', 'promise'],
        correctIndex: 2,
        explanation: 'Active "make" takes a bare infinitive ("make someone laugh"), whereas decide, hope, and promise take "to + V1".',
      },
      {
        id: 'm05_t12_q2',
        question: 'What happens when "make + bare infinitive" is turned into PASSIVE voice?',
        options: [
          '"To" stays omitted ("was made wait").',
          '"To" returns before the infinitive ("was made to wait").',
          'It changes to -ing ("was made waiting").',
          'Passive is impossible with "make".',
        ],
        correctIndex: 1,
        explanation: 'Passive "be made" restores "to": "We were made to wait twenty minutes."',
      },
    ],
    summary:
      'Use to-infinitives after planning/decision verbs, adjectives, and for purpose—and bare infinitives after modals, "let", active "make", and "had better".',
  }),

  // 13. Gerunds
  buildGrammarLesson({
    id: 'en_gram_m05_t13',
    title: 'Gerunds',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 15,
    learningObjectives: [
      'Choose gerunds (V-ing) accurately after verbs that require -ing (enjoy, avoid, finish, mind, suggest, keep, practice, consider).',
      'Always use gerunds after prepositions and "to"-preposition idioms ("look forward to", "be used to").',
      'Contrast verbs whose MEANING changes between gerund and infinitive ("stop smoking" vs "stop to smoke", "remember locking" vs "remember to lock").',
    ],
    introduction:
      'Why do we say "I enjoy READING", "I want TO READ", yet "I stopped READING" vs "I stopped TO READ"? Knowing which verbs pair with -ing gerunds unlocks smooth, natural English.',
    definition:
      'A gerund is a Verb + -ing form acting as a noun, required as the object after specific verbs (enjoy, avoid, suggest, finish, mind) and after all prepositions.',
    detailedEnglishExplanation:
      'Certain high-frequency verbs take ONLY a gerund—NEVER a to-infinitive: enjoy, avoid, finish, mind, suggest, recommend, consider, keep (on), practice, miss, quit, postpone. Prepositions ("for, about, without, instead of, by, in, at") ALWAYS take a gerund too—including phrases where "to" is a preposition ("look forward to seeing you", "get used to waking up early"). Finally, master four famous meaning-changers: (1) STOP: "stopped talking" (quit the activity) vs "stopped to talk" (paused in order to talk); (2) REMEMBER/FORGET: "remember locking" (recall a past memory) vs "remember to lock" (don’t forget a future task)!',
    rulesAndStructures: [
      {
        ruleTitle: 'Gerund-Only Verb List',
        pattern: 'enjoy · avoid · finish · mind · suggest · consider · practice · keep + Verb-ing',
        explanation:
          'Never place "to + V1" after these verbs.',
        examples: ['I enjoy practicing aloud.', 'Would you mind opening the window?', 'She suggested taking the train.'],
      },
      {
        ruleTitle: '"To" as Preposition + Gerund',
        pattern: 'look forward to · be/get used to · object to · committed to + Verb-ing',
        explanation:
          'Test whether a noun works after "to" ("look forward to Friday")—if a noun fits, a verb there MUST be -ing!',
        examples: ['I am used to driving in city traffic.', 'We look forward to meeting you.'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Enjoy / finish / mind + -ing, and prepositions + -ing.',
        explanation:
          'Remember: "I enjoy cooking", "Have you finished studying?", "Thank you for helping me."',
        keyRules: [
          'Always use -ing after "enjoy", "finish", and "mind".',
          'Always use -ing after prepositions like "for", "about", "before", "after".',
        ],
        examples: ['We finished cleaning the kitchen.', 'He is good at drawing.'],
      },
      Intermediate: {
        focus: 'Avoid / suggest / consider / postpone + -ing, plus "look forward to / used to + -ing".',
        explanation:
          'Watch two big traps: (1) "used to + V1" = past habit ("I used to live in Quetta") vs "be/get used to + V-ing" = accustomed now ("I am used to living here"); (2) "suggest + -ing" ("She suggested going early"), NEVER "suggested me to go".',
        keyRules: [
          'Separate "used to work" (past) from "am used to working" (accustomed).',
          'Say "suggest trying" or "suggest that we try"—never "suggest someone to do".',
        ],
        examples: [
          'She suggested reviewing flashcards for ten minutes.',
          'It took a month to get used to waking up at six.',
        ],
      },
      Advanced: {
        focus: 'Meaning-switching verbs (stop, remember, forget, regret, try) + Gerund vs Infinitive.',
        explanation:
          'Choose with precision: "try + -ing" = experiment to see if it solves a problem ("Try restarting the app"), while "try + to V1" = attempt something difficult ("Try to lift this heavy box"). "Regret + -ing" = feel sorry about a past action ("I regret saying that"), while "regret + to V1" = polite formal bad news ("We regret to inform you...").',
        keyRules: [
          'Gerund after remember/forget/regret looks BACKWARD in time; to-infinitive looks FORWARD to an obligation or formal announcement.',
          'Use "stop + -ing" to mean quit, and "stop + to V1" to mean pause one action in order to start another.',
        ],
        examples: [
          'I distinctly remember locking the back door before leaving.',
          'Please remember to lock the back door before you leave tonight.',
        ],
      },
    },
    examples: ['enjoy reading', 'avoid rushing', 'look forward to seeing', 'stop smoking vs stop to rest'],
    exampleSentences: [
      {
        english: 'She avoids drinking coffee late at night so she can sleep well.',
        sentenceType: 'affirmative',
        usageContext: 'Verb "avoid" requiring -ing gerund',
        highlightFocus: 'avoids drinking',
        whyCorrect: '"Avoid" never takes an infinitive—only a gerund.',
      },
      {
        english: 'I do not mind waiting another ten minutes for the late bus.',
        sentenceType: 'negative',
        usageContext: 'Negative "do not mind" + gerund',
        highlightFocus: 'mind waiting',
        whyCorrect: '"Mind" always pairs with -ing.',
      },
      {
        english: 'Did you remember to turn off the stove, or do you remember turning it off?',
        sentenceType: 'interrogative',
        usageContext: 'Contrasting task obligation (to turn) vs memory recall (turning)',
        highlightFocus: 'to turn off vs turning it off',
        whyCorrect: 'Demonstrates future-task vs past-memory contrast cleanly.',
      },
    ],
    realLifeUsage: [
      'Making polite suggestions ("Have you considered taking the morning train?").',
      'Closing emails naturally ("Looking forward to hearing from you").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Remember / Stop + Gerund vs + To-Infinitive',
        differenceSummary:
          'With remember/forget, gerund = past memory, infinitive = task to do; with stop, gerund = quit forever/now, infinitive = pause to do something else.',
        contrastExampleA: '"He stopped checking his phone during dinner." (quit)',
        contrastExampleB: '"He stopped to check the map." (paused walking in order to check)',
      },
    ],
    comparisonTable: {
      columns: ['Verb', '+ Gerund (-ing)', '+ To-Infinitive (to V1)'],
      rows: [
        ['remember', 'Recall past event: "I remember meeting her."', 'Do a task: "Remember to call her."'],
        ['stop', 'Quit activity: "He stopped smoking."', 'Pause for purpose: "He stopped to buy water."'],
        ['try', 'Experiment: "Try adding a little lemon."', 'Make effort: "Try to carry both bags."'],
      ],
    },
    commonMistakes: [
      {
        incorrect: 'I enjoy to listen to English podcasts and look forward to meet you.',
        correct: 'I enjoy listening to English podcasts and look forward to meeting you.',
        why: 'Both "enjoy" and preposition "look forward to" require -ing gerunds.',
      },
      {
        incorrect: 'My friend suggested me to visit the museum.',
        correct: 'My friend suggested visiting the museum. / suggested that I visit the museum.',
        why: '"Suggest" never takes "person + to V1"; use a gerund or a "that"-clause.',
      },
    ],
    guidedPractice: [
      {
        id: 'm05_t13_gp1',
        instruction: 'Choose Gerund (-ing) or To-Infinitive (to V1) to fit the exact meaning.',
        prompt: '1) Please avoid ______ (make) noise. | 2) On our walk, we stopped ______ (take) a photo. | 3) I’m not used to ______ (wake) up so early.',
        modelAnswer: '1) making | 2) to take (paused in order to take) | 3) waking.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm05_t13_ex1',
        type: 'fill_in_blank',
        prompt: 'Complete cleanly: "Would you consider ______ (join) our weekend speaking group?"',
        correctAnswer: 'joining',
        acceptableAnswers: ['joining'],
        hint: '"Consider" takes a gerund, not an infinitive.',
        explanation: 'Verbs like "consider", "avoid", and "recommend" require -ing.',
      },
      {
        id: 'm05_t13_ex2',
        type: 'multiple_choice',
        prompt: 'What does "She remembered emailing the client" mean?',
        options: [
          'She reminded herself not to forget to email the client later.',
          'She had a clear memory in her mind of emailing the client earlier.',
          'She forgot to email the client.',
          'She stopped emailing.',
        ],
        correctAnswer: 'She had a clear memory in her mind of emailing the client earlier.',
        hint: '"Remember + -ing" looks backward at something already done.',
        explanation: 'Gerund after "remember" indicates recalling a past action.',
      },
      {
        id: 'm05_t13_ex3',
        type: 'sentence_correction',
        prompt: 'Fix both gerund mistakes: "She recommended to arrive early and is used to work under pressure."',
        correctAnswer: 'She recommended arriving early and is used to working under pressure.',
        acceptableAnswers: ['She recommended arriving early and is used to working under pressure'],
        hint: 'Use gerunds after "recommend" and "be used to".',
        explanation: '"Recommend" takes -ing, and "be used to" (= accustomed to) takes -ing.',
      },
    ],
    quiz: [
      {
        id: 'm05_t13_q1',
        question: 'Which verb below MUST be followed by a gerund (-ing), NOT a to-infinitive?',
        options: ['decide', 'hope', 'avoid', 'promise'],
        correctIndex: 2,
        explanation: '"Avoid" requires a gerund ("avoid making mistakes"), whereas decide, hope, and promise take to-infinitives.',
      },
      {
        id: 'm05_t13_q2',
        question: 'In which sentence does "try" mean "experiment with a method to see if it helps"?',
        options: [
          'Try to lift this heavy suitcase!',
          'Try speaking aloud for five minutes every morning.',
          'She tried to pass the locked gate.',
          'We will try to arrive before nine.',
        ],
        correctIndex: 1,
        explanation: '"Try + -ing" suggests experimenting with an idea ("Try speaking aloud...").',
      },
    ],
    summary:
      'Use -ing gerunds after enjoy/avoid/suggest/mind/finish and after prepositions ("look forward to meeting")—and watch meaning shifts with stop/remember/try.',
  }),

  // 14. Participles
  buildGrammarLesson({
    id: 'en_gram_m05_t14',
    title: 'Participles',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Recognize present participles (V-ing) and past participles (V3: -ed/-en/irregular) in tenses, passives, and descriptions.',
      'Use participle adjectives accurately (-ing = active/causing a feeling vs -ed = passive/experiencing a feeling).',
      'Keep opening participial phrases anchored to the right subject to avoid dangling modifiers.',
    ],
    introduction:
      'Participles are shapeshifting verb forms that do double duty: they help build verb tenses AND work like crisp adjectives ("a smiling face", "a broken chair").',
    definition:
      'A participle is a verbal form—present participle (V-ing) or past participle (V3)—used to form continuous/perfect/passive verb phrases or to act as an adjective or descriptive clause modifier.',
    detailedEnglishExplanation:
      'Participles come in two main forms: (1) Present Participle (V-ing: running, exciting, smiling) carries an ACTIVE or ongoing sense—used in continuous tenses ("is running") and as adjectives describing what CAUSES an effect ("an exciting match", "boiling water"); (2) Past Participle (V3: broken, excited, written, tired) carries a PASSIVE or completed sense—used in perfect tenses ("has written"), passive voice ("was broken"), and adjectives describing how someone FEELS or a finished state ("an excited crowd", "boiled water"). Always attach participial phrases to the right noun ("Exhausted after work, Bilal rested"—NOT "Exhausted after work, the sofa felt soft"!).',
    rulesAndStructures: [
      {
        ruleTitle: '-ing (Active / Cause) vs -ed/-en (Passive / Feeling)',
        pattern: 'V-ing = does/causes it ("boring movie")  |  V3 = receives/feels it ("bored viewer")',
        explanation:
          'Check whether the noun causes the action/feeling or receives it.',
        examples: ['a confusing rule -> a confused student', 'a falling leaf -> fallen leaves'],
      },
      {
        ruleTitle: 'Same-Subject Rule for Participial Clauses',
        pattern: '[Participle Phrase], + [Matching Subject + Main Verb]',
        explanation:
          'Whichever noun appears right after the comma MUST be the one doing or experiencing the opening participle.',
        examples: ['Right: "Locked out of his car, Omar called a locksmith."', 'Wrong: "Locked out of his car, a locksmith helped Omar."'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Everyday participle adjectives (-ing vs -ed: tired/tiring, bored/boring, interested/interesting).',
        explanation:
          'Remember: people FEEL -ed ("I am interested in music"); things ARE -ing ("Music is interesting").',
        keyRules: [
          'Say "I am bored", NEVER "I am boring" (unless you want to say you bore other people!).',
          'Say "a broken cup", "a written test", "a smiling baby".',
        ],
        examples: ['The film was exciting, so we felt excited.', 'She swept up the fallen leaves.'],
      },
      Intermediate: {
        focus: 'Present/past participle phrases after nouns ("the girl sitting near...") and avoiding dangling modifiers.',
        explanation:
          'Participle phrases tighten wordy relative clauses smoothly: "The report [that was] written by Nadia" -> "The report written by Nadia"; "The man [who is] standing by the door" -> "The man standing by the door".',
        keyRules: [
          'Use V-ing after a noun for active ongoing meaning ("passengers waiting at Gate 4").',
          'Use V3 after a noun for passive meaning ("packages delivered this morning").',
        ],
        examples: [
          'Every email sent after five will be answered tomorrow.',
          'Who is the person standing beside the reception desk?',
        ],
      },
      Advanced: {
        focus: 'Perfect participles ("Having finished...") and absolute constructions for concise formal style.',
        explanation:
          'Use "Having + V3" when one action finishes BEFORE the main clause ("Having completed the audit, the team released the report"), and "Having been + V3" for passive priority ("Having been warned earlier, they avoided the detour").',
        keyRules: [
          'Keep the subject right after the comma aligned with "Having + V3".',
          'Use participle reduction sparingly in formal essays to create varied rhythm without clutter.',
        ],
        examples: [
          'Having read the instructions carefully, she assembled the desk in twenty minutes.',
          'Written in plain language, the handbook welcomes beginners.',
        ],
      },
    },
    examples: ['interesting / interested', 'broken window', 'standing by the gate', 'Having finished...'],
    exampleSentences: [
      {
        english: 'The students sitting in the front row asked encouraging questions.',
        sentenceType: 'affirmative',
        usageContext: 'Present participle modifier ("sitting") + -ing adjective ("encouraging")',
        highlightFocus: 'sitting ... encouraging',
        whyCorrect: '"Sitting" actively describes what the students are doing; "encouraging" describes the questions.',
      },
      {
        english: 'Not having received a reply, Tariq did not book the hotel yet.',
        sentenceType: 'negative',
        usageContext: 'Negative perfect participle anchored to subject "Tariq"',
        highlightFocus: 'Not having received ... Tariq',
        whyCorrect: '"Tariq" is the exact person who did not receive a reply.',
      },
      {
        english: 'Were you surprised by the updates shared at yesterday’s meeting?',
        sentenceType: 'interrogative',
        usageContext: '-ed feeling adjective + passive V3 modifier ("shared")',
        highlightFocus: 'surprised ... shared',
        whyCorrect: '"Surprised" expresses feeling; "shared" passively modifies "the updates".',
      },
    ],
    realLifeUsage: [
      'Describing feelings vs situations accurately ("I felt exhausted after that exhausting climb").',
      'Identifying people or items quickly in real life ("the package delivered today", "the friend waiting outside").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Present Participle (-ing) vs Gerund (-ing)',
        differenceSummary:
          'Both end in -ing, yet a gerund works as a NOUN ("Swimming is great"), whereas a participle works as a VERB tense piece or ADJECTIVE ("swimming ducks", "is swimming").',
        contrastExampleA: 'Gerund (noun): "Reading helps vocabulary."',
        contrastExampleB: 'Participle (modifier): "Look at the boy reading under the tree."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'I am very interesting in learning English, and the lesson was amazed.',
        correct: 'I am very interested in learning English, and the lesson was amazing.',
        why: 'Use -ed for a person’s feeling ("interested") and -ing for what causes the feeling ("amazing").',
      },
      {
        incorrect: 'Written in clear English, everyone understood the guide easily.',
        correct: 'Written in clear English, the guide was easy for everyone to understand.',
        why: '"Everyone" wasn’t written in English—"the guide" was! Place "the guide" right after the comma.',
      },
    ],
    guidedPractice: [
      {
        id: 'm05_t14_gp1',
        instruction: 'Choose the right participle (-ing or -ed/V3) for each blank.',
        prompt: '1) Wait until the ______ (freezing / frozen) peas thaw. | 2) That long hike left us completely ______ (exhausting / exhausted).',
        modelAnswer: '1) frozen (already in passive finished state) | 2) exhausted (how "us" felt).',
      },
    ],
    interactiveExercises: [
      {
        id: 'm05_t14_ex1',
        type: 'fill_in_blank',
        prompt: 'Choose the right form: "The instructions were ______ (confusing / confused), so two trainees looked ______ (confusing / confused)."',
        correctAnswer: 'confusing, confused',
        acceptableAnswers: ['confusing / confused', 'confusing confused'],
        hint: 'Instructions CAUSE the feeling; trainees EXPERIENCE the feeling.',
        explanation: 'Cause = -ing ("confusing"); personal feeling = -ed ("confused").',
      },
      {
        id: 'm05_t14_ex2',
        type: 'multiple_choice',
        prompt: 'Which sentence correctly attaches its opening participle phrase?',
        options: [
          'Walking through the market, the fresh mangoes smelled sweet.',
          'Barking loudly at the gate, Sara quickly calmed the puppy.',
          'Shocked by the sudden rain, we hurried under an awning.',
          'Baked fresh this morning, the customers loved the bread.',
        ],
        correctAnswer: 'Shocked by the sudden rain, we hurried under an awning.',
        hint: 'Ask who was actually doing or feeling the opening phrase—it MUST be the subject right after the comma.',
        explanation: '"We" were shocked by the rain AND "we" hurried under an awning.',
      },
      {
        id: 'm05_t14_ex3',
        type: 'sentence_correction',
        prompt: 'Fix the dangling participle: "Waiting for the late bus, a taxi pulled up beside me."',
        correctAnswer: 'Waiting for the late bus, I saw a taxi pull up beside me.',
        acceptableAnswers: [
          'While I was waiting for the late bus, a taxi pulled up beside me.',
          'Waiting for the late bus, I noticed a taxi pull up beside me.',
        ],
        hint: 'Was the taxi waiting for the bus, or were YOU waiting?',
        explanation: 'Put "I" right after the comma (or expand into a "While I was..." clause).',
      },
    ],
    quiz: [
      {
        id: 'm05_t14_q1',
        question: 'In "The letters mailed on Monday arrived today", how is "mailed" functioning?',
        options: [
          'As the finite main verb of the sentence',
          'As a past participle modifying "The letters" (passive meaning: that were mailed)',
          'As a gerund noun',
          'As an adverb',
        ],
        correctIndex: 1,
        explanation: 'The finite main verb is "arrived"; "mailed on Monday" is a reduced passive participle modifier.',
      },
      {
        id: 'm05_t14_q2',
        question: 'What is the difference between "a boring speaker" and "a bored speaker"?',
        options: [
          'No difference',
          'A boring speaker causes listeners to feel bored; a bored speaker feels bored himself/herself',
          '"Boring" is past tense',
          '"Bored" is a noun',
        ],
        correctIndex: 1,
        explanation: '-ing describes the source/cause; -ed describes the receiver’s own feeling.',
      },
    ],
    summary:
      'Participles (-ing active/cause and V3/-ed passive/feeling) build verb phrases and concise noun modifiers—always align participial clauses with the main subject.',
  }),

  // 15. Phrasal Verbs
  buildGrammarLesson({
    id: 'en_gram_m05_t15',
    title: 'Phrasal Verbs',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 15,
    learningObjectives: [
      'Understand phrasal verbs as Verb + Particle (adverb/preposition) teams with new idiomatic meanings ("give up", "look after", "figure out").',
      'Distinguish separable phrasal verbs ("turn off the light / turn it off") from inseparable ones ("look after the child").',
      'Apply the mandatory pronoun-in-the-middle rule for separable phrasal verbs ("pick it up", NEVER "pick up it").',
    ],
    introduction:
      'Take a simple verb like "look", add "up", "after", or "forward to", and you get three completely different everyday meanings! Phrasal verbs are the heartbeat of natural spoken English.',
    definition:
      'A phrasal verb combines a basic verb with one or two particles (up, out, on, off, in, after, away) to create a single unit of meaning often different from the literal verb alone.',
    detailedEnglishExplanation:
      'Phrasal verbs work in three key grammar patterns: (1) Intransitive (no object): "wake up", "break down", "sit down" ("Our car broke down"); (2) Inseparable transitive (object ALWAYS follows the particle): "look after", "run into", "depend on" ("She looks after her little brother", NEVER "looks him after"); (3) Separable transitive ("turn off, pick up, put on, fill out, give up"): a noun object can go AFTER or IN THE MIDDLE ("turn off the light" OR "turn the light off"), EXCEPT when the object is a PRONOUN (it, them, him, her, me)—pronouns MUST go in the middle ("turn it off", NEVER "turn off it")!',
    rulesAndStructures: [
      {
        ruleTitle: 'The Golden Pronoun Rule (Separable Phrasal Verbs)',
        pattern: 'Noun: Verb + Particle + Noun  OR  Verb + Noun + Particle | Pronoun: Verb + PRONOUN + Particle ONLY',
        explanation:
          'With separable phrasal verbs like "turn on, pick up, look up, put off", pronouns ALWAYS sit between verb and particle.',
        examples: ['turn off the TV / turn the TV off', 'turn it off (NEVER "turn off it")'],
      },
      {
        ruleTitle: 'Three-Word Phrasal Verbs Stay Together',
        pattern: 'Verb + Adverb + Preposition + Object (never split)',
        explanation:
          'Three-word teams like "look forward to", "get along with", "run out of", and "catch up on" keep all words together before the object.',
        examples: ['We ran out of milk.', 'Do you get along with your neighbors?'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Essential daily phrasal verbs (wake up, get up, turn on/off, put on, take off, sit down, look for).',
        explanation:
          'Practice the pronoun rule on daily items: "Put your shoes on -> Put them on!", "Turn off the fan -> Turn it off!"',
        keyRules: [
          'Say "turn it on / turn it off", NEVER "turn on it / turn off it".',
          'Say "look for my keys" (keep "for"—do not say "look my keys").',
        ],
        examples: ['Wake up at seven!', 'Please put on your coat / put it on.'],
      },
      Intermediate: {
        focus: 'Idiomatic workplace/study phrasal verbs (figure out, fill out, look up, put off, bring up, run out of).',
        explanation:
          'Notice how phrasal verbs make spoken English warm and idiomatic, whereas single-word Latin verbs ("postpone", "investigate", "tolerate") suit formal reports.',
        keyRules: [
          'Know separable ("fill out a form -> fill it out") vs inseparable ("look after -> look after her", "run into -> ran into him").',
          'Remember: "look up a word" (search in dictionary) vs "look up to someone" (respect/admire).',
        ],
        examples: [
          'Please fill out this form and hand it in at Desk 2.',
          'We ran into our old teacher at the bookshop.',
        ],
      },
      Advanced: {
        focus: 'Register switching (phrasal vs formal single-word verb) and subtle multiple meanings.',
        explanation:
          'One phrasal verb often carries several meanings by context: "pick up" = lift a box, collect someone from the airport, learn a language naturally, OR answer the phone! In formal academic essays, swap informal phrasal verbs ("find out", "come up with", "put up with") for formal equivalents ("ascertain/discover", "devise", "tolerate").',
        keyRules: [
          'Match register: keep phrasal verbs in speech/emails; prefer single-word verbs in academic papers.',
          'Keep noun/verb compounds distinct ("set up" verb vs "setup" noun).',
        ],
        examples: [
          'Spoken: "We put off the launch until we ironed out the bug."',
          'Formal: "We postponed the launch until we resolved the technical issue."',
        ],
      },
    },
    examples: ['turn it off', 'figure out', 'look after', 'fill out a form', 'run out of'],
    exampleSentences: [
      {
        english: 'When you finish using the projector, please turn it off.',
        sentenceType: 'imperative',
        usageContext: 'Separable phrasal verb with pronoun in the middle',
        highlightFocus: 'turn it off',
        whyCorrect: 'Pronoun "it" sits obligatorily between "turn" and "off".',
      },
      {
        english: 'We cannot put off this decision any longer; let’s figure it out today.',
        sentenceType: 'negative',
        usageContext: 'Separable phrasal verbs ("put off", "figure out")',
        highlightFocus: 'put off this decision ... figure it out',
        whyCorrect: 'Demonstrates noun after "put off" and pronoun inside "figure it out".',
      },
      {
        english: 'Who is looking after your cat while you are out of town?',
        sentenceType: 'interrogative',
        usageContext: 'Inseparable phrasal verb in a question',
        highlightFocus: 'looking after your cat',
        whyCorrect: 'Inseparable "look after" keeps its object after "after" ("looking after it").',
      },
    ],
    realLifeUsage: [
      'Everyday home and tech requests ("Pick up the phone", "Turn down the volume", "Plug it in").',
      'Completing forms and troubleshooting ("Fill it out", "Log in", "Check it out").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Separable vs Inseparable Phrasal Verbs',
        differenceSummary:
          'Separable verbs put pronoun objects in the middle ("pick it up"); inseparable verbs keep all objects after the particle ("look after it").',
        contrastExampleA: 'Separable: "I looked up the word -> I looked it up."',
        contrastExampleB: 'Inseparable: "I looked after my niece -> I looked after her."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Here is the form—please fill out it and give back it to me.',
        correct: 'Here is the form—please fill it out and give it back to me.',
        why: 'With separable phrasal verbs, object pronouns ("it, them, me") MUST sit between the verb and particle.',
      },
      {
        incorrect: 'We ran out coffee this morning.',
        correct: 'We ran out of coffee this morning.',
        why: '"Run out of" is a three-word phrasal verb requiring "of" before the missing item.',
      },
    ],
    guidedPractice: [
      {
        id: 'm05_t15_gp1',
        instruction: 'Replace the underlined noun with "it" or "them" in the right position.',
        prompt: '1) Put on [your jacket]. | 2) Look after [the plants]. | 3) Turn down [the radio].',
        modelAnswer: '1) Put it on. | 2) Look after them. (inseparable!) | 3) Turn it down.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm05_t15_ex1',
        type: 'sentence_correction',
        prompt: 'Fix the pronoun placement: "If the TV is too loud, please turn down it."',
        correctAnswer: 'If the TV is too loud, please turn it down.',
        acceptableAnswers: ['If the TV is too loud, please turn it down'],
        hint: 'Move "it" between "turn" and "down".',
        explanation: 'Separable phrasal verbs require pronouns between verb and particle ("turn it down").',
      },
      {
        id: 'm05_t15_ex2',
        type: 'multiple_choice',
        prompt: 'Which sentence uses an inseparable phrasal verb accurately?',
        options: [
          'My sister is looking the baby after tonight.',
          'We ran our old teacher into at the mall.',
          'Don’t worry—you can count on us.',
          'Please pick up it before stepping.',
        ],
        correctAnswer: 'Don’t worry—you can count on us.',
        hint: '"Count on", "look after", and "run into" cannot be split—and "pick up" needs "pick it up".',
        explanation: '"Count on" is inseparable, placing "us" cleanly after "on".',
      },
      {
        id: 'm05_t15_ex3',
        type: 'fill_in_blank',
        prompt: 'Choose the right phrasal verb meaning "postpone": "Because of the storm, we had to ______ (put off / put on) the match."',
        correctAnswer: 'put off',
        acceptableAnswers: ['put off'],
        hint: '"Put on" means wear; which one means delay?',
        explanation: '"Put off" means postpone or delay until later.',
      },
    ],
    quiz: [
      {
        id: 'm05_t15_q1',
        question: 'Which option is NEVER grammatically correct with separable phrasal verbs?',
        options: [
          'Take off your shoes.',
          'Take your shoes off.',
          'Take them off.',
          'Take off them.',
        ],
        correctIndex: 3,
        explanation: 'Pronouns ("them") can never go after the particle of a separable phrasal verb ("Take them off" is required).',
      },
      {
        id: 'm05_t15_q2',
        question: 'Which formal single-word verb matches "figure out" in a business report?',
        options: ['ignore', 'determine / solve', 'postpone', 'admire'],
        correctIndex: 1,
        explanation: '"Figure out" means solve or determine through thought.',
      },
    ],
    summary:
      'Phrasal verbs combine verb + particle into new idiomatic meanings—always place pronoun objects inside separable verbs ("turn it off") and keep inseparable verbs together ("look after it").',
  }),

  // 16. Causative Verbs (Make, Have, Get, Let)
  buildGrammarLesson({
    id: 'en_gram_m05_t16',
    title: 'Causative Verbs (Make, Have, Get, Let)',
    difficultyLevel: 'Advanced',
    cefrReference: 'C1-C2',
    estimatedStudyTimeMinutes: 16,
    learningObjectives: [
      'Use active causatives (make, have, get, let) with exact infinitive vs to-infinitive patterns.',
      'Use passive causatives ("have/get something DONE") accurately for hired services and repairs.',
      'Distinguish nuance differences: force (make), assign/arrange (have), persuade/manage (get), and allow (let).',
    ],
    introduction:
      'When your car breaks down, you do not fix the engine yourself—you "have it repaired" or "get a mechanic to check it." Causative verbs let you talk clearly about causing, arranging, or allowing someone else to act.',
    definition:
      'Causative verbs (make, have, get, let) show that the subject causes, arranges, persuades, or permits another person or service to perform an action.',
    detailedEnglishExplanation:
      'Master two patterns: (A) ACTIVE CAUSATIVE (focus on WHO performs the action): MAKE + person + bare V1 (force/strong cause: "The rain made us stay indoors"); HAVE + person + bare V1 (arrange/instruct professionally: "I’ll have my assistant email you"); LET + person + bare V1 (allow: "They let me try"); GET + person + TO + V1 (persuade/convince—notice "GET" requires "TO"! "I finally got my brother to clean his desk"). (B) PASSIVE CAUSATIVE (focus on the SERVICE/OBJECT, not who did it): HAVE / GET + object + V3 Past Participle ("She had her hair cut", "We got the roof repaired"—never "got the roof repair" or "to repair"!).',
    rulesAndStructures: [
      {
        ruleTitle: 'Active Causative Formula Table',
        pattern: 'make / have / let + Person + V1 (bare)   |   get + Person + TO + V1',
        explanation:
          'Remember the odd one out: only "GET" puts "to" before V1 in active causatives!',
        examples: ['He had the plumber check the pipe.', 'He got the plumber to check the pipe.'],
      },
      {
        ruleTitle: 'Passive Causative (Service Pattern)',
        pattern: 'Subject + have / get + Thing + V3 (Past Participle)',
        explanation:
          'Use this everyday pattern whenever a professional or someone else performs a service on your object.',
        examples: ['I need to get my eyes tested.', 'We had the living room painted last month.'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Core "let + person + V1" (permission) and "make + person + V1" (cause/feeling).',
        explanation:
          'Start with two super-common structures: "Let me help" and "That story made me smile" (never add "to"!).',
        keyRules: [
          'Say "let me go", NOT "let me to go".',
          'Say "made me laugh", NOT "made me to laugh".',
        ],
        examples: ['Please let him speak.', 'Sad movies make me cry.'],
      },
      Intermediate: {
        focus: 'Everyday service passive "have/get something done (V3)" + "get someone to do".',
        explanation:
          'Compare "I cut my hair" (you held the scissors yourself!) vs "I had my hair cut" (a barber/stylist cut it for you!).',
        keyRules: [
          'Say "get my phone fixed / have my car washed" (V3 participle at the end!).',
          'Use "to + V1" after active "get + person" ("She got her team to test the app").',
        ],
        examples: [
          'Where did you get your laptop repaired?',
          'I finally got my cousin to join our English club.',
        ],
      },
      Advanced: {
        focus: 'Subtle register/nuance shifts, passive "be made to", and "have + object + -ing" (ongoing experience).',
        explanation:
          'Notice three advanced distinctions: (1) "I had the technician check it" (routine instruction) sounds softer than "I made the technician check it" (forced) or "I got the technician to check it" (persuaded/arranged with effort); (2) Passive "make" restores "to" ("Passengers were made to wait"); (3) "Have + someone + -ing" expresses causing an ongoing result ("His jokes had everyone laughing"). Also note "have/get something stolen/broken" can express unfortunate passive events ("She had her bike stolen").',
        keyRules: [
          'Never use "let" in passive ("They were let go" only as idiom; normally use "be allowed to").',
          'Use "have + someone + -ing" for continuous effects ("She’ll have you speaking fluently soon!").',
        ],
        examples: [
          'Her engaging story had the entire audience listening intently.',
          'After the misunderstanding, we had our passports reissued within two days.',
        ],
      },
    },
    examples: ['had my hair cut', 'got him to help', 'made us wait', 'let me explain', 'had everyone laughing'],
    exampleSentences: [
      {
        english: 'We had our air conditioner serviced before the summer heat arrived.',
        sentenceType: 'affirmative',
        usageContext: 'Passive service causative ("had + object + V3")',
        highlightFocus: 'had our air conditioner serviced',
        whyCorrect: 'Uses V3 "serviced" after object "our air conditioner" because a technician performed the service.',
      },
      {
        english: 'The guard did not let visitors enter without checking their badges.',
        sentenceType: 'negative',
        usageContext: 'Active permission causative ("let + person + bare V1")',
        highlightFocus: 'let visitors enter',
        whyCorrect: 'Uses bare V1 "enter" without "to" after "let".',
      },
      {
        english: 'How did you get the reluctant committee to approve the budget so fast?',
        sentenceType: 'interrogative',
        usageContext: 'Active persuasion causative ("get + person + to V1")',
        highlightFocus: 'get the reluctant committee to approve',
        whyCorrect: 'Correctly inserts "to" before "approve" after active "get + person".',
      },
    ],
    realLifeUsage: [
      'Booking everyday services: haircut, car repair, laundry, tailoring, eye exams ("Where do you get your suit tailored?").',
      'Delegating or persuading smoothly at work ("I’ll have IT reset your password").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Active Causative (who does it) vs Passive Causative (what gets done)',
        differenceSummary:
          'Active names the doer ("I got a tailor to hem my coat"); passive focuses on the object with V3 ("I got my coat hemmed").',
        contrastExampleA: 'Active: "She had the mechanic inspect the brakes."',
        contrastExampleB: 'Passive: "She had the brakes inspected."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'I need to have my phone repair and get my brother fix the Wi-Fi.',
        correct: 'I need to have my phone repaired and get my brother to fix the Wi-Fi.',
        why: 'Passive service needs V3 ("repaired"); active "get + person" requires "to" ("to fix").',
      },
      {
        incorrect: 'The coach made us to run three extra laps.',
        correct: 'The coach made us run three extra laps.',
        why: 'Active "make" takes a bare infinitive without "to".',
      },
    ],
    guidedPractice: [
      {
        id: 'm05_t16_gp1',
        instruction: 'Complete each causative sentence with the exact verb form.',
        prompt: '1) I’m going to get my teeth ______ (clean) tomorrow. | 2) Let’s have Nadia ______ (review) the slides. | 3) How did you get him ______ (agree)?',
        modelAnswer: '1) cleaned (V3 passive) | 2) review (bare V1 after active "have") | 3) to agree (to V1 after active "get").',
      },
    ],
    interactiveExercises: [
      {
        id: 'm05_t16_ex1',
        type: 'fill_in_blank',
        prompt: 'Choose the right form: "She finally got her cousin ______ (help / to help / helped) her move."',
        correctAnswer: 'to help',
        acceptableAnswers: ['to help'],
        hint: 'Active "get + person" is the causative that requires "to".',
        explanation: 'Use "to + V1" after "get + person" ("got her cousin to help").',
      },
      {
        id: 'm05_t16_ex2',
        type: 'multiple_choice',
        prompt: 'Which sentence means you paid/arranged for a photographer to take your photo?',
        options: [
          'I took my photo yesterday.',
          'I had my photo taken yesterday.',
          'I had my photo take yesterday.',
          'I got my photo to take yesterday.',
        ],
        correctAnswer: 'I had my photo taken yesterday.',
        hint: 'Passive service causative uses "have + object + V3".',
        explanation: '"Had my photo taken" uses V3 "taken" to show someone else took the photo for you.',
      },
      {
        id: 'm05_t16_ex3',
        type: 'sentence_correction',
        prompt: 'Fix both causative errors: "My parents let me to stay up late, and I got my bike fix."',
        correctAnswer: 'My parents let me stay up late, and I got my bike fixed.',
        acceptableAnswers: ['My parents let me stay up late, and I got my bike fixed'],
        hint: 'Drop "to" after "let", and use V3 after "got my bike".',
        explanation: 'Active "let" uses bare V1 ("stay"), and passive "get + object" uses V3 ("fixed").',
      },
    ],
    quiz: [
      {
        id: 'm05_t16_q1',
        question: 'In active causatives, which verb REQUIRES "to" before the second verb?',
        options: ['make', 'have', 'let', 'get'],
        correctIndex: 3,
        explanation: 'Active "make/have/let" take bare V1, whereas active "get + person" requires "to + V1".',
      },
      {
        id: 'm05_t16_q2',
        question: 'What does "She had her wallet stolen on the train" express?',
        options: [
          'She paid someone to steal her wallet.',
          'She experienced an unfortunate passive event happening to her wallet.',
          'She stole a wallet.',
          'It is grammatically incorrect.',
        ],
        correctIndex: 1,
        explanation: '"Have + object + V3" can describe both arranged services AND unwanted passive experiences.',
      },
    ],
    summary:
      'Use bare V1 after active make/have/let, "to + V1" after active get + person, and V3 past participle in passive "have/get something done".',
  }),

  // 17. Subject–Verb Agreement
  buildGrammarLesson({
    id: 'en_gram_m05_t17',
    title: 'Subject–Verb Agreement',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 16,
    learningObjectives: [
      'Match singular subjects with singular verbs (-s in present simple, is/was/has) and plural subjects with plural verbs.',
      'Ignore distracting prepositional phrases ("The box of old photos IS...", NOT "are") to find the true head subject.',
      'Apply agreement rules cleanly for "and", "or/nor", "There is/are", "each/every", collective nouns, and relative clauses.',
    ],
    introduction:
      'Did you notice something funny about English? Plural NOUNS usually end in -s ("books"), while singular PRESENT VERBS end in -s ("she reads")! Mastering subject–verb agreement clears up one of the biggest hurdles in English.',
    definition:
      'Subject–verb agreement means the finite verb must match its grammatical subject in number (singular vs plural) and person.',
    detailedEnglishExplanation:
      'Follow the 6 Core Agreement Rules: (1) PREPOSITIONAL PHRASE TRAP: Cross out "of / in / with / along with..." phrases before choosing the verb ("A list of names IS ready"—head noun = list); (2) COMPOUND SUBJECTS: "A and B" = plural ("Tea and cake are served"—unless naming one single unit like "Bread and butter is my breakfast"), while "Neither A nor B" matches the CLOSER noun; (3) INDEFINITE & DISTRIBUTIVE WORDS: "everyone, someone, nobody, each, every" = ALWAYS singular ("Everyone works hard"); (4) THERE IS/ARE: matches the noun AFTER the verb; (5) TRICKY PLURAL/SINGULAR NOUNS: "news, mathematics, time/money amounts (Ten dollars IS enough)" = singular, while "scissors, glasses, police" = plural; (6) A NUMBER OF vs THE NUMBER OF: "A number of students ARE..." (= several) vs "The number of students IS..." (= one total count)!',
    rulesAndStructures: [
      {
        ruleTitle: 'Ignore Phrases Between Subject and Verb',
        pattern: '[True Head Subject] + (of / with / as well as + extra nouns) + [Verb matching Head]',
        explanation:
          'Parenthetical additions like "along with his friends" or "as well as the manager" do NOT make a singular subject plural!',
        examples: ['The captain, along with two players, IS speaking.', 'The colors of that painting ARE vivid.'],
      },
      {
        ruleTitle: 'A Number Of vs The Number Of',
        pattern: 'A number of + plural noun = PLURAL verb | The number of + plural noun = SINGULAR verb',
        explanation:
          '"A number of" means "many/several"; "The number of" refers to one single statistical count.',
        examples: ['A number of learners are practicing today.', 'The number of participants has doubled.'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: '3rd-person singular -s, is/are/was/were, and "There is / There are".',
        explanation:
          'Remember: ONLY add -s to present verbs for ONE person/thing (he, she, it, Ali, the dog)—never for "I", "you", "we", or "they".',
        keyRules: [
          'He/She/It -> walks, has, is, was.',
          'I/You/We/They -> walk, have, are (except "I am/was").',
        ],
        examples: ['My sister works at a clinic.', 'There are three books on the shelf.'],
      },
      Intermediate: {
        focus: 'Prepositional traps, "each/every/everyone", "neither... nor...", and time/distance/money amounts.',
        explanation:
          'Treat single totals of time, money, and distance as singular units ("Two hours IS enough", "Fifty dollars SEEMS fair"), and match "neither... nor" to the closer noun.',
        keyRules: [
          'Cross out "of + plural noun" phrases when checking "The price of these shoes IS...".',
          'Match "or/nor" to whichever noun sits closest to the verb.',
        ],
        examples: [
          'The quality of these mangoes is amazing.',
          'Three kilometers is an easy morning walk.',
        ],
      },
      Advanced: {
        focus: 'Relative-clause agreement ("one of the students who..."), "a/the number of", and percentages/fractions.',
        explanation:
          'Watch two C1 favorites: (1) With fractions/percentages ("50% of the water IS...", "50% of the voters ARE..."), look INSIDE the "of" phrase to match countability; (2) In "She is one of the writers who HAVE won awards", "who" refers to plural "writers" (plural "have"), whereas "She is the ONLY one of the writers who HAS won" focuses on singular "only one" (singular "has")!',
        keyRules: [
          'Percentage/majority/half + of + singular/uncountable -> singular verb; + of + plural -> plural verb.',
          '"One of the + plural noun + who" takes a plural verb unless preceded by "the only".',
        ],
        examples: [
          'Forty percent of the budget goes toward training.',
          'Tariq is one of those mentors who genuinely care about progress.',
        ],
      },
    },
    examples: ['A box of tools IS', 'Everyone HAS', 'Neither A nor plural B ARE', 'The number IS vs A number ARE'],
    exampleSentences: [
      {
        english: 'The schedule of weekly speaking sessions is posted on the notice board.',
        sentenceType: 'affirmative',
        usageContext: 'Head singular noun ("schedule") separated from verb by plural "sessions"',
        highlightFocus: 'The schedule ... is',
        whyCorrect: 'Ignores "of weekly speaking sessions" and matches "is" to singular "schedule".',
      },
      {
        english: 'Neither the manager nor the technicians were informed about the early delivery.',
        sentenceType: 'negative',
        usageContext: '"Neither... nor" proximity agreement with plural closer noun',
        highlightFocus: 'nor the technicians were',
        whyCorrect: 'Verb "were" agrees with closer plural noun "technicians".',
      },
      {
        english: 'Does everyone in both morning classes have a copy of the handout?',
        sentenceType: 'interrogative',
        usageContext: 'Singular "everyone" across intervening prepositional phrase',
        highlightFocus: 'Does everyone ... have',
        whyCorrect: 'Uses singular auxiliary "Does" for "everyone" despite plural "classes" nearby.',
      },
    ],
    realLifeUsage: [
      'Writing error-free reports with statistics ("The number of users has grown by 20%").',
      'Speaking smoothly about prices, distances, and group plans.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Noun -s vs Verb -s',
        differenceSummary:
          'Adding -s to a NOUN makes it PLURAL ("two books"); adding -s to a PRESENT VERB makes it SINGULAR ("one book costs...").',
        contrastExampleA: 'Singular subject -> verb + s: "The ticket costs $5."',
        contrastExampleB: 'Plural subject -> base verb: "The tickets cost $10."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'The main cause of these shipping delays are bad weather.',
        correct: 'The main cause of these shipping delays is bad weather.',
        why: 'The head subject is singular "cause", not "delays".',
      },
      {
        incorrect: 'The number of applicants are increasing every year.',
        correct: 'The number of applicants is increasing every year.',
        why: '"The number of..." refers to ONE single numerical total, so it takes singular "is".',
      },
    ],
    guidedPractice: [
      {
        id: 'm05_t17_gp1',
        instruction: 'Find the true subject and pick the matching verb.',
        prompt: '1) Each of those chapters (explain / explains) one rule. | 2) The teacher, along with three helpers, (was / were) ready. | 3) A number of books (is / are) missing.',
        modelAnswer: '1) explains ("Each") | 2) was ("The teacher") | 3) are ("A number of" = several).',
      },
    ],
    interactiveExercises: [
      {
        id: 'm05_t17_ex1',
        type: 'fill_in_blank',
        prompt: 'Choose the right verb: "A large pile of unmarked folders ______ (sit / sits) on the shelf."',
        correctAnswer: 'sits',
        acceptableAnswers: ['sits'],
        hint: 'What is the head noun before "of unmarked folders"?',
        explanation: 'Singular head noun "pile" takes singular verb "sits".',
      },
      {
        id: 'm05_t17_ex2',
        type: 'multiple_choice',
        prompt: 'Which sentence follows subject–verb agreement accurately?',
        options: [
          'Two hours of waiting feel like forever.',
          'Two hours of waiting feels like forever.',
          'Neither Maya nor her cousins is coming.',
          'The number of errors have dropped.',
        ],
        correctAnswer: 'Two hours of waiting feels like forever.',
        hint: 'Single spans of time/money/distance take singular verbs; "cousins" needs "are"; "The number" needs "has".',
        explanation: '"Two hours" acts as one unified block of time, taking singular "feels".',
      },
      {
        id: 'm05_t17_ex3',
        type: 'sentence_correction',
        prompt: 'Fix the agreement error: "Every single detail in these three reports matter to the client."',
        correctAnswer: 'Every single detail in these three reports matters to the client.',
        acceptableAnswers: ['Every single detail in these three reports matters to the client'],
        hint: 'Match the verb to "Every single detail", not "reports".',
        explanation: 'Singular subject "Every single detail" requires singular verb "matters".',
      },
    ],
    quiz: [
      {
        id: 'm05_t17_q1',
        question: 'Which sentence pairs "The number of" vs "A number of" correctly?',
        options: [
          'A number of guests is waiting in the lobby.',
          'The number of guests are fifty.',
          'The number of online learners has grown steadily.',
          'A number of questions has been answered.',
        ],
        correctIndex: 2,
        explanation: '"The number of..." takes a singular verb ("has grown"); "A number of..." takes a plural verb.',
      },
      {
        id: 'm05_t17_q2',
        question: 'In "Sixty percent of the milk ______ spoiled", which verb is right?',
        options: ['are', 'were', 'has', 'have'],
        correctIndex: 2,
        explanation: 'With percentages/fractions, match the noun after "of"—uncountable "milk" takes singular "has".',
      },
    ],
    summary:
      'Find the true head noun behind "of/with" phrases, match "or/nor" to the closer noun, treat amounts/each/the-number as singular, and match percentages to their noun.',
  }),

  // 18. Common Mistakes with Verbs
  buildGrammarLesson({
    id: 'en_gram_m05_t18',
    title: 'Common Mistakes with Verbs',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 15,
    learningObjectives: [
      'Identify and fix the top verb traps across English learning: double past/tense, missing "be", stative -ing, "suggest/explain" patterns, gerund vs infinitive, and verb agreement.',
      'Spot subtle "been vs gone", "borrow vs lend", and "say vs tell" verb mix-ups.',
      'Proofread your own speaking and writing systematically using a fast 6-point verb audit.',
    ],
    introduction:
      'Most verb errors do not come from obscure grammar—they come from a short list of high-frequency traps like "Did you went?", "Explain me", "I am agree", and "She suggested me to go." Let’s wipe them out!',
    definition:
      'Common verb mistakes occur when learners double tense/negation markers, misapply continuous forms to stative verbs, misuse verb complement patterns, or confuse confusable verb pairs.',
    detailedEnglishExplanation:
      'Use this 6-Point Verb Self-Audit: (1) NO DOUBLE MARKING: Keep V1 after "do/does/did" and modals ("Didn’t go", NOT "Didn’t went"; "Can swim", NOT "Can swims"); (2) NO EXTRA "BE" BEFORE SIMPLE ACTION/STATE VERBS: Say "I agree / I work", NOT "I am agree / I am work"; (3) STATIVE VERBS STAY SIMPLE: Say "I know / I own / I want", NOT "am knowing"; (4) VERB COMPLEMENT ACCURACY: "Explain it TO me", "Suggest going / that we go", "Enjoy doing", "Let me go"; (5) CONFUSABLE VERB PAIRS: "SAY something (to someone)" vs "TELL someone something"; "BORROW from" (take temporarily) vs "LEND to" (give temporarily); "BEEN to" (visited and returned) vs "GONE to" (still there); (6) SUBJECT–VERB AGREEMENT: Watch "Everyone IS", "The box of books IS", and "There ARE".',
    rulesAndStructures: [
      {
        ruleTitle: 'Confusable Everyday Verb Pairs',
        pattern: 'say [words] vs tell [person] | borrow [from] vs lend [to] | listen [to] vs hear',
        explanation:
          'Check who is speaking or receiving to avoid flipping "borrow/lend" or "say/tell".',
        examples: [
          'She told me the truth. / She said that she was ready.',
          'Can I borrow your pen? / Can you lend me your pen?',
        ],
      },
      {
        ruleTitle: 'One Tense Marker Per Auxiliary Chain',
        pattern: 'Did / Does / Modal + Base V1 (NEVER V2 or V-s)',
        explanation:
          'Let the first helper carry the tense or -s; keep the main verb clean.',
        examples: ['Wrong: "Did he wrote?"', 'Right: "Did he write?"'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Fixing "I am agree", "Did you went", "say me", and "borrow me".',
        explanation:
          'Memorize four instant upgrades: "I agree" (drop "am"), "Did you go?" (keep "go"), "Tell me" (not "Say me"), and "Lend me / Can I borrow?"',
        keyRules: [
          'Say "Tell me" (person right after verb), never "Say me".',
          'Say "Lend me your pen" or "Can I borrow your pen?", never "Borrow me".',
        ],
        examples: ['Did you see him yesterday?', 'Please tell me your name.'],
      },
      Intermediate: {
        focus: '"Explain me", "discuss about", "suggest someone to", stative -ing, and causatives.',
        explanation:
          'Remember: "discuss" takes NO "about"; "explain" needs "to me"; "suggest" takes "-ing" or "that"; and "be used to" (= accustomed) takes "-ing".',
        keyRules: [
          'Say "explain this to me" and "discuss this issue".',
          'Keep "been" for completed round trips ("I’ve been to Murree twice") vs "gone" for still away ("She’s gone to the store").',
        ],
        examples: [
          'Let’s discuss the schedule and explain it to the new intern.',
          'I am used to speaking English at work now.',
        ],
      },
      Advanced: {
        focus: 'Transitive/intransitive traps ("was happened", "rise/raise", "lie/lay"), passive modals ("should have"), and subtle agreement.',
        explanation:
          'At advanced levels, watch subtle fossilized slips under speed: "The event was took place" -> "took place"; "comprises of" -> "comprises" (or "is composed of"); and keeping V3 after "have/had" ("should have written", NOT "should have wrote").',
        keyRules: [
          '"Take place" and "happen" are never passive.',
          '"Comprise" means "consist of" without "of" ("The team comprises five analysts").',
        ],
        examples: [
          'The workshop took place in the main auditorium.',
          'You should have spoken up if the audio sounded unclear.',
        ],
      },
    },
    examples: ['tell me / say that', 'borrow from / lend to', 'did not go', 'explain to me', 'took place'],
    exampleSentences: [
      {
        english: 'She told me that she had borrowed a dictionary from the library.',
        sentenceType: 'affirmative',
        usageContext: 'Accurate "tell + person" + "borrow from"',
        highlightFocus: 'told me ... borrowed ... from',
        whyCorrect: 'Pairs "told" with listener "me" and "borrow" with source "from".',
      },
      {
        english: 'They did not discuss the budget during yesterday’s brief call.',
        sentenceType: 'negative',
        usageContext: 'Base V1 after "did not" + direct object without "about"',
        highlightFocus: 'did not discuss the budget',
        whyCorrect: 'Avoids both double past ("discussed") and redundant "about".',
      },
      {
        english: 'Could you lend me your charger, or did you leave it at home?',
        sentenceType: 'interrogative',
        usageContext: 'Accurate "lend me" + "did... leave" base V1',
        highlightFocus: 'lend me ... did you leave',
        whyCorrect: 'Uses "lend" for giving temporarily and keeps "leave" in base form after "did".',
      },
    ],
    realLifeUsage: [
      'Asking to borrow items politely ("Could I borrow your pen?" / "Could you lend me...?").',
      'Reporting conversations clearly with "say" and "tell".',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Borrow vs Lend & Say vs Tell',
        differenceSummary:
          'Borrow = take temporarily (from someone); Lend = give temporarily (to someone). Say = focus on words; Tell = focus on person + message.',
        contrastExampleA: '"Can I borrow your notes?" / "Please lend me your notes."',
        contrastExampleB: '"He said hello." / "He told me a funny story."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Please say me why you didn’t went, and borrow me your pen.',
        correct: 'Please tell me why you didn’t go, and lend me your pen.',
        why: 'Use "tell me" (not "say me"), base "go" after "didn’t", and "lend me" (not "borrow me").',
      },
      {
        incorrect: 'The graduation ceremony was took place last Friday.',
        correct: 'The graduation ceremony took place last Friday.',
        why: '"Take place" is intransitive and never takes passive "was".',
      },
    ],
    guidedPractice: [
      {
        id: 'm05_t18_gp1',
        instruction: 'Spot and fix EVERY verb mistake in this mini-dialogue.',
        prompt: 'A: Did you saw Ali? | B: No, I am agree he left early. He say me to lend his notebook from Sara.',
        modelAnswer: 'A: Did you see Ali? | B: No, I agree he left early. He told me to borrow his notebook from Sara.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm05_t18_ex1',
        type: 'multiple_choice',
        prompt: 'Which sentence has ZERO verb mistakes?',
        options: [
          'Could you borrow me your umbrella for an hour?',
          'She said me that the train was delayed.',
          'We discussed the travel plan and agreed to leave early.',
          'What was happened to your phone screen?',
        ],
        correctAnswer: 'We discussed the travel plan and agreed to leave early.',
        hint: 'Check "borrow vs lend", "say vs tell", and intransitive "happen".',
        explanation: '"Discussed [object]" (no about) and "agreed to leave" are both 100% accurate.',
      },
      {
        id: 'm05_t18_ex2',
        type: 'fill_in_blank',
        prompt: 'Choose the right verb: "I’ve never ______ (been / gone) to Istanbul, though I’d love to visit!"',
        correctAnswer: 'been',
        acceptableAnswers: ['been'],
        hint: 'Are you talking about life travel experience (went and came back / visited)?',
        explanation: 'Use "been to" for life experience / visited and returned; "gone to" means still away there.',
      },
      {
        id: 'm05_t18_ex3',
        type: 'sentence_correction',
        prompt: 'Fix all verb errors: "My friend suggested me to join, and I am looking forward to meet everyone."',
        correctAnswer: 'My friend suggested joining, and I am looking forward to meeting everyone.',
        acceptableAnswers: [
          'My friend suggested that I join, and I am looking forward to meeting everyone.',
          'My friend suggested joining, and I am looking forward to meeting everyone',
        ],
        hint: '"Suggest" never takes "person + to V1", and "look forward to" needs -ing.',
        explanation: 'Use "suggested joining" (or "suggested that I join") and "looking forward to meeting".',
      },
    ],
    quiz: [
      {
        id: 'm05_t18_q1',
        question: 'Which sentence uses "say" or "tell" accurately?',
        options: [
          'She said me the meeting moved to Tuesday.',
          'He told that he would arrive at noon.',
          'They told us to wait near Gate 3.',
          'Please say your brother to call me.',
        ],
        correctIndex: 2,
        explanation: '"Tell" takes a listener directly ("told us to wait"); "say" does not take a direct personal object without "to".',
      },
      {
        id: 'm05_t18_q2',
        question: 'Choose the right fix for "Yesterday the meeting was happened online and everyone enjoyed."',
        options: [
          'Yesterday the meeting happened online and everyone enjoyed it.',
          'Yesterday the meeting was happen online and everyone enjoyed.',
          'Yesterday the meeting happened online and everyone was enjoy.',
          'Yesterday the meeting did happened online and everyone enjoyed it.',
        ],
        correctIndex: 0,
        explanation: 'Intransitive "happen" cannot be passive ("happened"), and transitive "enjoy" requires an object ("enjoyed it").',
      },
    ],
    summary:
      'Keep verbs clean by avoiding double past/modal markers, separating say/tell and borrow/lend, respecting stative and transitive patterns, and checking agreement.',
  }),
];
