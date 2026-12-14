import { AcademyLessonContentSchema } from '../../types/englishAcademy';
import { buildGrammarLesson } from './lessonBuilder';

export const MODULE_14_PART_2_LESSONS: AcademyLessonContentSchema[] = [
  buildGrammarLesson({
    id: 'en_gram_m14_t08',
    title: 'Dare',
    difficultyLevel: 'Advanced',
    cefrReference: 'C1-C2',
    estimatedStudyTimeMinutes: 12,
    learningObjectives: [
      'Use "dare" cleanly as both a regular verb ("dare to / doesn’t dare to") and a formal/idiomatic semi-modal ("dare not / How dare you").',
      'Master fixed idiomatic expressions such as "How dare you!", "Don’t you dare!", and "I dare say".',
      'Avoid mixing the regular-verb "to" with modal "daren’t" or "How dare...".',
    ],
    introduction:
      'Like "need", "dare" is a rare semi-modal verb that swings between two grammatical personalities: regular verb ("She didn’t dare to speak") and pure modal ("She daren’t speak" / "How dare he!").',
    definition:
      '"Dare" means having the courage or boldness to do something—functioning either as a regular lexical verb with "to"-infinitives and "do"-support, or as a semi-modal verb with bare infinitives in negatives, questions, and fixed idioms.',
    detailedEnglishExplanation:
      'Three rules keep "dare" effortless at advanced level: (1) AS A REGULAR VERB (most common in positive & everyday English): use "-s", "did", and "to" (optional "to" in modern speech after "don’t dare"): "He dares to challenge convention"; "They didn’t dare (to) open the letter." (2) AS A SEMI-MODAL (negatives & rhetorical questions): drop "-s", drop "do", and drop "to": "He dare not disobey"; "Nobody daren’t move" -> wait: "daren’t" uses NO "to" ("She daren’t ask again"). (3) FIXED IDIOMS: "How dare + subject + bare V1!" ("How dare you read my diary!"), "Don’t you dare + bare V1!" ("Don’t you dare touch that switch!"), and British/formal "I dare say" (= I suppose/probably). Also note transitive "dare someone to do something" ("My friends dared me to jump").',
    rulesAndStructures: [
      {
        ruleTitle: 'Regular Verb vs Semi-Modal Patterns',
        pattern: 'Regular: Subject + dare(s)/didn’t dare + (to) V1   |   Modal: Subject + dare not / daren’t + bare V1',
        explanation:
          'Never combine modal "daren’t" with "to", and never add "-s" to "dare" inside "How dare she...!".',
        examples: [
          'Regular: He didn’t dare to argue with the referee.',
          'Modal: He dare not argue with the referee.',
        ],
      },
      {
        ruleTitle: 'Challenge Construction: "Dare Someone To..."',
        pattern: 'Subject + dare + Object + to + V1',
        explanation:
          'When "dare" means challenging another person, it is always a regular transitive verb requiring an object + "to"-infinitive.',
        examples: ['I dare you to try the extra-hot salsa!'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Recognizing "How dare you!" and "dare someone to..." in stories and conversation.',
        explanation:
          'Notice "dare" as a normal verb ("I dare you to jump") and the strong emotional exclamation "How dare you!".',
        keyRules: [
          'Use base verb without "to" after "How dare you..." and "Don’t you dare...".',
          'Use "to + V1" when challenging someone ("He dared me to sing").',
        ],
        examples: [
          'Don’t you dare eat the last slice!',
          'Maya dared her brother to climb the oak tree.',
        ],
      },
      Intermediate: {
        focus: 'Everyday negative "didn’t dare (to)" vs formal "dare not".',
        explanation:
          'In modern conversational English, "didn’t dare (to)" or "doesn’t dare (to)" is far more common than "daren’t". Both with and without "to" are accepted after "don’t/didn’t dare" ("I didn’t dare look" / "I didn’t dare to look").',
        keyRules: [
          'Do not add "-s" inside "How dare he speak like that?" (even for he/she).',
          'Keep "to" out after "dare not / daren’t".',
        ],
        examples: [
          'Nobody dared to interrupt while the conductor raised his baton.',
          'She daren’t breathe a word about the surprise party.',
        ],
      },
      Advanced: {
        focus: '"I dare say" epistemic hedging & past modal "dared not" vs "didn’t dare".',
        explanation:
          'In formal literary prose, "dare not" and "dared not" appear without "to" ("They dared not cross the frozen river"). Meanwhile, "I dare say" (or "I daresay") is a polished conversational/essay idiom meaning "I suppose / quite likely" ("I dare say the committee will approve it tomorrow").',
        keyRules: [
          'Keep bare infinitive after "How dare + [any subject]" and "daren’t / dare not".',
          'Avoid blending "didn’t daren’t" or "does daren’t".',
        ],
        examples: [
          'How dare they cancel the bus route without public notice?',
          'I dare say we will hear the final decision before Friday.',
        ],
      },
    },
    examples: ['How dare you!', 'Don’t you dare!', 'I dare you to try.', 'She daren’t ask.', 'I dare say.'],
    exampleSentences: [
      {
        english: 'How dare he blame the interns for a schedule he approved himself?',
        sentenceType: 'interrogative',
        usageContext: 'Indignant rhetorical exclamation with invariant "dare"',
        highlightFocus: 'How dare he blame',
        whyCorrect: 'No "-s" on "dare" and no "to" before "blame".',
      },
      {
        english: 'She didn’t dare to move until the fox trotted back into the woods.',
        usageContext: 'Regular past negative with "didn’t dare to"',
        highlightFocus: 'didn’t dare to move',
        whyCorrect: 'Regular verb syntax uses "didn’t" + "dare (to) move".',
      },
      {
        english: 'I dare you to taste that sour green lemon without blinking.',
        usageContext: 'Transitive challenge construction ("dare + person + to + V1")',
        highlightFocus: 'dare you to taste',
        whyCorrect: 'Requires object + "to"-infinitive when challenging someone.',
      },
      {
        english: 'Don’t you dare open that window during the dust storm!',
        usageContext: 'Strong negative warning idiom',
        highlightFocus: 'Don’t you dare open',
        whyCorrect: 'Uses bare infinitive "open" directly after "dare".',
      },
    ],
    realLifeUsage: [
      'Setting firm boundaries or expressing shock in dialogue ("Don’t you dare!", "How dare they!").',
      'Expressing cautious agreement in British/formal speech ("I dare say you’re right").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Dare (Regular Verb) vs Dare (Semi-Modal)',
        differenceSummary:
          'Regular "dare" uses "do/did" and allows "to" ("He doesn’t dare to look"); modal "dare" drops "do", "-s", and "to" ("He dare not look").',
        contrastExampleA: 'Does anyone dare to speak first? (regular verb)',
        contrastExampleB: 'Dare anyone speak first? (formal semi-modal)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'How dares she say something so unfair?',
        correct: 'How dare she say something so unfair?',
        why: 'In the fixed exclamation "How dare + subject...", "dare" acts as an invariant modal and never takes "-s".',
      },
      {
        incorrect: 'They daren’t to question the supervisor.',
        correct: 'They daren’t question the supervisor. (or: They didn’t dare to question...)',
        why: 'Modal "daren’t" is always followed by a bare verb without "to".',
      },
    ],
    guidedPractice: [
      {
        id: 'm14_t08_gp1',
        instruction: 'Fix the "-s" error in the exclamation.',
        prompt: 'How dares he leave the gate unlocked!',
        modelAnswer: 'How dare he leave the gate unlocked!',
      },
      {
        id: 'm14_t08_gp2',
        instruction: 'Complete the transitive challenge sentence.',
        prompt: 'Liam dared his friend ___ (jump) across the narrow stream.',
        modelAnswer: 'Liam dared his friend to jump across the narrow stream.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm14_t08_ex1',
        type: 'multiple_choice',
        prompt: 'Which sentence is grammatically accurate?',
        options: [
          'How dares they ignore the safety warning?',
          'She daren’t to walk through the dark alley alone.',
          'How dare you read my private messages!',
          'I dare you jumping over that puddle.',
        ],
        correctAnswer: 'How dare you read my private messages!',
        hint: 'Check invariant "How dare + subject + bare V1".',
        explanation: '"How dare you read..." keeps "dare" invariant and "read" bare.',
      },
      {
        id: 'm14_t08_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the modal/to clash: "We dare not to disturb the sleeping owl."',
        correctAnswer: 'We dare not disturb the sleeping owl.',
        acceptableAnswers: ['We do not dare to disturb the sleeping owl.', 'We did not dare to disturb the sleeping owl.'],
        hint: 'Drop "to" after modal "dare not".',
        explanation: 'Modal "dare not" takes a bare base verb.',
      },
      {
        id: 'm14_t08_ex3',
        type: 'fill_in_blank',
        prompt: 'Complete the transitive challenge: "Nobody dared Maya ___ sing on stage, so she volunteered!"',
        correctAnswer: 'to',
        hint: 'Challenge usage ("dare + object + ___ + V1") always requires the infinitive marker.',
        explanation: 'Transitive "dare someone to do something" uses "to".',
      },
    ],
    quiz: [
      {
        id: 'm14_t08_q1',
        question: 'What does the polite expression "I dare say" mean?',
        options: [
          'I strongly forbid you',
          'I suppose / very likely / probably',
          'I challenge someone to a contest',
          'I am terrified to speak',
        ],
        correctIndex: 1,
        explanation: '"I dare say" means "I think it is quite likely / I suppose".',
      },
      {
        id: 'm14_t08_q2',
        question: 'Why is "She dare not tell him" grammatical without "-s" on "dare"?',
        options: [
          'Because "tell" is plural.',
          'Because in "dare not", "dare" functions as an invariant semi-modal verb.',
          'Because it is past continuous.',
          'Because "not" replaces "-s".',
        ],
        correctIndex: 1,
        explanation: 'Semi-modal "dare not" behaves like "must not", adding no "-s" and no "to".',
      },
    ],
    summary:
      'Use "dare" either as a regular verb ("didn’t dare to ask", "dared me to try") or as an invariant semi-modal without "to" ("dare not ask", "How dare you!", "Don’t you dare!").',
  }),

  buildGrammarLesson({
    id: 'en_gram_m14_t09',
    title: 'Used To and Would (Past Habits)',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Use "used to + V1" for discontinued past habits AND discontinued past states ("I used to live in Leeds").',
      'Use "would + V1" ONLY for repeated past actions inside a clear past time frame—never for past states.',
      'Spell negative and question forms correctly: "didn’t use to" and "Did you use to...?" (dropping the "-d").',
    ],
    introduction:
      'To reminisce about childhood routines or places you once lived—things that were true back then but are NO LONGER true today—English relies on "used to" and nostalgic "would".',
    definition:
      '"Used to + V1" expresses past repeated habits or past states that no longer exist now; "would + V1" expresses repeated past actions within an already established past context.',
    detailedEnglishExplanation:
      'Two key rules separate "used to" and "would": (1) STATES vs ACTIONS: "Used to" works for BOTH repeated actions ("We used to ride bikes after school") AND continuous past states ("There used to be a cinema here", "She used to hate broccoli"). "Would" works ONLY for repeated past ACTIONS ("Grandpa would tell us stories by the fireplace")—NEVER say "I would live in Tokyo" or "I would have long hair"! (2) SPELLING NEGATIVES & QUESTIONS: Because "did" carries past tense, standard written negatives and questions drop the "-d" on "use": "Did you use to play chess?" and "He didn’t use to drink coffee." Note also there is NO present equivalent "I use to go now"—say "I usually go".',
    rulesAndStructures: [
      {
        ruleTitle: 'Used To Across Statements, Negatives & Questions',
        pattern: 'Subject + used to + V1   |   didn’t use to + V1   |   Did + Subject + use to + V1?',
        explanation:
          'Drop the final "-d" whenever "did" or "didn’t" appears before "use to".',
        examples: [
          'They used to commute by ferry.',
          'Didn’t she use to live on Maple Street?',
        ],
      },
      {
        ruleTitle: 'Past Action Only Rule for "Would"',
        pattern: 'Past Context + Subject + would + Action V1',
        explanation:
          'Establish the past frame first ("Every summer when I was a kid, we would...") and reserve "would" strictly for repeatable actions, not states like be, live, have, know, love.',
        examples: [
          'During winter breaks, we would skate on the frozen pond until dusk.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Positive "used to + V1" for past habits/states and never saying "use to" for present routines.',
        explanation:
          'Use "used to" for "before, not now", and "usually" for present habits ("I usually wake up early", never "I use to wake up early").',
        keyRules: [
          'Always use "used to" for the past and "usually" for the present.',
          'Spell positive past with "-d": "I used to live...".',
        ],
        examples: [
          'She used to wear glasses before laser surgery.',
          'We usually walk to school now. (NOT "use to")',
        ],
      },
      Intermediate: {
        focus: '"Didn’t use to / Did you use to?" spelling and "used to" vs "would".',
        explanation:
          'Test every "would" past habit sentence: ask whether the verb is a static condition (live, have, be, believe). If it is a state, "would" is impossible—use "used to"!',
        keyRules: [
          'Use "used to" (not "would") for past states like "used to be shy" or "used to own".',
          'Never use "would" or "used to" when stating how many times or exactly how long something lasted ("We visited Paris three times", not "used to visit three times").',
        ],
        examples: [
          'Did your parents use to own a bakery?',
          'Every Friday, Dad would bring home warm sesame bagels.',
        ],
      },
      Advanced: {
        focus: 'Blending "used to" opener + "would" narrative rhythm, and formal "used not to".',
        explanation:
          'Skilled writers often open a nostalgic memory with "used to" to anchor the past state or habit, then weave in "would" to avoid repeating "used to" clumsily ("We used to spend August at my aunt’s farmhouse; every morning we’d gather eggs and then we’d swim in the creek"). In formal British prose, "used not to" ("usedn’t to") occasionally replaces "didn’t use to".',
        keyRules: [
          'Pair an opening "used to" frame with subsequent "would" action beats for natural narrative style.',
          'Keep specific counts/dates in Past Simple ("She lived there from 2015 to 2018").',
        ],
        examples: [
          'I used to dread public speaking; before any talk, my hands would shake and I would rush every slide.',
        ],
      },
    },
    examples: ['used to live', 'didn’t use to like', 'Did you use to play?', 'Every Sunday we would walk.'],
    exampleSentences: [
      {
        english: 'There used to be a quiet orchard where that apartment block now stands.',
        usageContext: 'Discontinued past state requiring "used to" (not "would")',
        highlightFocus: 'used to be',
        whyCorrect: '"Be" is a stative verb, so only "used to" (or Past Simple) works.',
      },
      {
        english: 'On rainy afternoons, my grandfather would teach us card tricks at the kitchen table.',
        usageContext: 'Repeated past action inside an established nostalgic frame',
        highlightFocus: 'would teach',
        whyCorrect: '"Teach" is a repeatable past action, ideal for "would".',
      },
      {
        english: 'I didn’t use to enjoy green tea, though now I drink it daily.',
        sentenceType: 'negative',
        usageContext: 'Standard negative spelling "didn’t use to"',
        highlightFocus: 'didn’t use to enjoy',
        whyCorrect: '"Didn’t" carries past tense, leaving "use" without "-d".',
      },
      {
        english: 'Did you use to walk to elementary school with your cousins?',
        sentenceType: 'interrogative',
        usageContext: 'Standard interrogative spelling "Did... use to"',
        highlightFocus: 'Did you use to walk',
        whyCorrect: 'No "-d" on "use" after "Did".',
      },
    ],
    realLifeUsage: [
      'Comparing how your hometown, habits, or tastes changed over the years.',
      'Sharing childhood stories naturally without repeating "used to" five times in one paragraph.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Used To vs Past Simple for Counts',
        differenceSummary:
          '"Used to" describes repeated habits or long past states without counting occurrences; exact counts ("visited twice", "for three months in 2019") require Past Simple.',
        contrastExampleA: 'We used to visit our cousins every summer. (habit)',
        contrastExampleB: 'We visited our cousins twice last summer. (specific count -> Past Simple)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'When I was a student, I would live in a small dorm room.',
        correct: 'When I was a student, I used to live in a small dorm room.',
        why: '"Live" describes a continuous past state rather than a repeated action, so "would" cannot be used.',
      },
      {
        incorrect: 'Nowadays I use to go jogging before breakfast.',
        correct: 'Nowadays I usually go jogging before breakfast.',
        why: '"Used to" exists ONLY for the past—never use "use to" for present routines.',
      },
    ],
    guidedPractice: [
      {
        id: 'm14_t09_gp1',
        instruction: 'Decide if BOTH "used to" and "would" work, or ONLY "used to".',
        prompt: '1) She ___ have very long curly hair.  2) Every winter, we ___ build a snow fort.',
        modelAnswer: '1) ONLY "used to" ("have" is a state).  2) BOTH "used to" and "would" ("build" is a repeated action).',
      },
      {
        id: 'm14_t09_gp2',
        instruction: 'Spell the negative correctly.',
        prompt: 'He (didn’t used to / didn’t use to) eat olives.',
        modelAnswer: 'He didn’t use to eat olives.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm14_t09_ex1',
        type: 'multiple_choice',
        prompt: 'In which sentence is "would" INCORRECT because the verb describes a past state?',
        options: [
          'Every summer, we would pick blackberries along the fence.',
          'Whenever it snowed, Dad would light the fireplace.',
          'Ten years ago, there would be three bookstores on this street.',
          'Before exams, Maya would make colorful flashcards.',
        ],
        correctAnswer: 'Ten years ago, there would be three bookstores on this street.',
        hint: 'Check which sentence uses stative "be" to describe existence.',
        explanation: 'Existence/states ("there used to be") require "used to", never "would".',
      },
      {
        id: 'm14_t09_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the present-habit error: "I use to check my email at 8 AM every day now."',
        correctAnswer: 'I usually check my email at 8 AM every day now.',
        hint: 'Replace "use to" with a present-habit adverb.',
        explanation: '"Used to" applies strictly to the past; present routines take "usually".',
      },
      {
        id: 'm14_t09_ex3',
        type: 'fill_in_blank',
        prompt: 'Complete the question with standard spelling: "Did your sister ___ to play the flute in middle school?"',
        correctAnswer: 'use',
        hint: 'Drop "-d" after "Did".',
        explanation: '"Did... use to" drops the past "-d".',
      },
    ],
    quiz: [
      {
        id: 'm14_t09_q1',
        question: 'Which sentence is 100% grammatical for both tense and spelling?',
        options: [
          'Didn’t they used to work at the harbor?',
          'She would believe in ghosts when she was six.',
          'We didn’t use to own a dishwasher.',
          'Last month I used to visit London twice.',
        ],
        correctIndex: 2,
        explanation: '"Didn’t use to own" spells "use" correctly after "didn’t" and handles a past state cleanly.',
      },
      {
        id: 'm14_t09_q2',
        question: 'Why is "I used to go to Paris three times" awkward or incorrect?',
        options: [
          '"Go" cannot follow "used to".',
          'Exact numbered occasions ("three times") describe discrete events, requiring Past Simple ("I went").',
          '"Paris" needs "the".',
          'You must use "would go three times".',
        ],
        correctIndex: 1,
        explanation: 'Counted single events take Past Simple rather than habitual "used to".',
      },
    ],
    summary:
      'Use "used to + V1" (neg. "didn’t use to", q. "Did... use to?") for past habits and states now ended; use "would + V1" only for repeated past actions inside a clear past frame.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m14_t10',
    title: 'Be Used To vs Get Used To',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Distinguish "be used to + noun/-ing" (already familiar/comfortable with) and "get used to + noun/-ing" (gradually adapting to) from past-habit "used to + V1".',
      'Always use a NOUN, PRONOUN, or "-ING" GERUND after the preposition "to" in "be/get used to".',
      'Conjugate "be" and "get" freely across present, past, and future tenses ("am getting used to", "will get used to").',
    ],
    introduction:
      'One tiny word changes everything: "I used to wake up at 5 AM" means a past habit you stopped, whereas "I am used to waking up at 5 AM" means waking up early feels completely normal to you right now!',
    definition:
      '"Be used to" describes an existing state of familiarity or comfort with something, while "get used to" describes the ongoing process of adapting to something new—both treating "to" as a preposition followed by a noun, pronoun, or "-ing" gerund.',
    detailedEnglishExplanation:
      'Remember this golden split: in past-habit "used to + V1", "to" belongs to an INFINITIVE verb ("I used to drive on the right"). In "be used to" and "get used to", "used" is an adjective meaning "accustomed", and "to" is a PREPOSITION—so you MUST follow it with a noun ("the cold weather"), pronoun ("it"), or "-ing" gerund ("driving on the left")—NEVER a bare V1 verb! Furthermore, because "be" and "get" are real verbs, they work in ANY tense: "She is getting used to the new software", "You’ll soon get used to it", "Were they used to long winters?".',
    rulesAndStructures: [
      {
        ruleTitle: 'Three-Way Structure Contrast',
        pattern: 'Past Habit: used to + V1   |   State of Comfort: be used to + Noun/-ing   |   Adapting Process: get used to + Noun/-ing',
        explanation:
          'If "be" or "get" (or "become/grow") sits before "used to", put "-ing" or a noun after "to"!',
        examples: [
          'Past habit: I used to live in a noisy street.',
          'Comfort: I am used to living in a noisy street.',
          'Adapting: I am slowly getting used to the street noise.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Putting "-ing" or a noun after "am/is/are used to" and "getting used to".',
        explanation:
          'Swap "accustomed to" mentally into the sentence: "I am used to cold coffee" / "I am used to drinking cold coffee". Never write "I am used to drink".',
        keyRules: [
          'Check for "am/is/are/was" or "get/getting/got": if present, use V-ing after "to".',
          'Use "getting used to" for something new that feels strange at first.',
        ],
        examples: [
          'She is used to spicy food.',
          'We are getting used to our new schedule.',
        ],
      },
      Intermediate: {
        focus: 'Negative/question forms across tenses ("haven’t gotten used to", "will get used to").',
        explanation:
          'Contrast "used to + V1" (fixed past only) with flexible "be/get used to + Noun/-ing" across Present Perfect, Future, and Modals ("You’ll soon get used to working remotely"; "I still haven’t got/gotten used to the time difference").',
        keyRules: [
          'Use any tense on "be" or "get" before "used to + -ing".',
          'Spot trick exam traps: "He used to work nights" (past, stopped) vs "He is used to working nights" (normal for him now).',
        ],
        examples: [
          'It took two weeks, but I finally got used to driving in snow.',
          'Are you used to wearing safety goggles all shift?',
        ],
      },
      Advanced: {
        focus: 'Subtle passive/impersonal nuances and "accustomed to" formal register.',
        explanation:
          'In formal academic or executive prose, replace conversational "get used to" with "grow accustomed to" or "adapt to", and remember "be used to + passive -ing" ("She isn’t used to being interrupted"). Keep the sharp distinction from passive "be used to + V1" meaning "is utilized to perform X" ("This laser is used to measure depth"—here "used" is passive of "use" = utilized!).',
        keyRules: [
          'Distinguish passive instrument "A thermometer is used to measure fever" (+ V1) from personal comfort "A nurse is used to measuring fever" (+ V-ing)!',
          'Use "grow/become accustomed to + Noun/-ing" in formal essays.',
        ],
        examples: [
          'This wrench is used to tighten bike pedals. (tool/purpose -> V1)',
          'Mechanics are used to tightening pedals quickly. (familiarity -> V-ing)',
        ],
      },
    },
    examples: ['used to walk (past)', 'am used to walking (familiar)', 'getting used to it (adapting)', 'got used to the noise'],
    exampleSentences: [
      {
        english: 'After moving from Cairo to Oslo, Tariq quickly got used to early winter sunsets.',
        usageContext: '"Get used to + noun phrase" showing adaptation process',
        highlightFocus: 'got used to early winter sunsets',
        whyCorrect: 'Past tense "got" shows adaptation completed; followed by noun phrase.',
      },
      {
        english: 'Nurses are used to working overnight shifts without losing focus.',
        usageContext: '"Be used to + -ing" showing established familiarity',
        highlightFocus: 'are used to working',
        whyCorrect: '"Are" + "used to" requires gerund "working", not base "work".',
      },
      {
        english: 'I am still not used to speaking into a studio microphone.',
        sentenceType: 'negative',
        usageContext: 'Negative present state of unfamiliarity',
        highlightFocus: 'not used to speaking',
        whyCorrect: 'Gerund "speaking" follows preposition "to".',
      },
      {
        english: 'How long did it take you to get used to driving on the left side of the road?',
        sentenceType: 'interrogative',
        usageContext: 'Question about adaptation duration',
        highlightFocus: 'get used to driving',
        whyCorrect: '"Get used to" works flexibly inside "did it take you to..." + "-ing".',
      },
    ],
    realLifeUsage: [
      'Talking about adjusting to a new job, city, climate, or software tool.',
      'Reassuring someone starting something tough ("Give it a week—you’ll get used to it!").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Tool Passive "be used to V1" vs Comfort "be used to V-ing"',
        differenceSummary:
          'When "be used" means "is utilized for a purpose", use V1 ("Solar panels are used to heat water"); when it means "is familiar/comfortable with", use V-ing ("Hikers are used to carrying water").',
        contrastExampleA: 'A compass is used to find north. (instrument purpose -> V1)',
        contrastExampleB: 'Sailors are used to reading compasses. (experience/comfort -> V-ing)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'She is used to wake up at five every weekday.',
        correct: 'She is used to waking up at five every weekday.',
        why: 'After "be used to", "to" is a preposition and requires "-ing" ("waking"), not base "wake".',
      },
      {
        incorrect: 'Don’t worry—you will soon get use to the spicy food.',
        correct: 'Don’t worry—you will soon get used to the spicy food.',
        why: 'Always keep the "-d" on adjective "used" in "be used to" and "get used to".',
      },
    ],
    guidedPractice: [
      {
        id: 'm14_t10_gp1',
        instruction: 'Choose "work" or "working".',
        prompt: '1) Elena used to ___ in retail.  2) Elena is used to ___ with tight deadlines.',
        modelAnswer: '1) work (past habit)  2) working (familiarity after "is used to").',
      },
      {
        id: 'm14_t10_gp2',
        instruction: 'Choose "be used to" or "get used to".',
        prompt: 'It is my first week in Tokyo, so I am still ___ the crowded subway.',
        modelAnswer: 'getting used to (process of adapting to something new).',
      },
    ],
    interactiveExercises: [
      {
        id: 'm14_t10_ex1',
        type: 'multiple_choice',
        prompt: 'Complete accurately: "I wasn’t ___ so much snow when I moved to Alberta."',
        options: ['used to see', 'used to seeing', 'use to seeing', 'used seeing'],
        correctAnswer: 'used to seeing',
        hint: 'Notice "wasn’t" + "used to" requires a gerund.',
        explanation: '"Be used to + V-ing" expresses past familiarity.',
      },
      {
        id: 'm14_t10_ex2',
        type: 'sentence_correction',
        prompt: 'Fix two errors: "He is getting use to drive in city traffic."',
        correctAnswer: 'He is getting used to driving in city traffic.',
        hint: 'Check the "-d" on "used" and the verb ending after "to".',
        explanation: 'Keep "-d" on "used" and use gerund "driving".',
      },
      {
        id: 'm14_t10_ex3',
        type: 'multiple_choice',
        prompt: 'Which sentence correctly uses base verb V1 after "be used to" because it describes a TOOL/PURPOSE rather than personal familiarity?',
        options: [
          'The chef is used to chop onions quickly.',
          'This sharp knife is used to chop herbs finely.',
          'Visitors are getting used to walk up three flights.',
          'Maya is used to speak three languages.',
        ],
        correctAnswer: 'This sharp knife is used to chop herbs finely.',
        hint: 'Can a knife feel comfortable, or is it an instrument used for a job?',
        explanation: 'Passive instrument purpose ("is utilized in order to chop") takes "to + V1".',
      },
    ],
    quiz: [
      {
        id: 'm14_t10_q1',
        question: 'What does "She is used to speaking in public" mean?',
        options: [
          'She spoke in public long ago and stopped.',
          'Public speaking feels familiar and normal to her now.',
          'She was forced to speak once.',
          'She plans to start next year.',
        ],
        correctIndex: 1,
        explanation: '"Be used to + V-ing" means accustomed/comfortable now.',
      },
      {
        id: 'm14_t10_q2',
        question: 'Which sentence accurately captures the PROCESS of adapting over time?',
        options: [
          'It takes a few days to get used to high altitude.',
          'It takes a few days to used to high altitude.',
          'It takes a few days to getting use to high altitude.',
          'It takes a few days to be use to high altitude.',
        ],
        correctIndex: 0,
        explanation: '"Get used to + noun" expresses adapting gradually.',
      },
    ],
    summary:
      'Keep "used to + V1" (finished past habit) separate from "be used to + noun/-ing" (already comfortable) and "get used to + noun/-ing" (adapting)—always keeping "-d" on "used".',
  }),

  buildGrammarLesson({
    id: 'en_gram_m14_t11',
    title: 'Had Better and Ought To',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 12,
    learningObjectives: [
      'Use "had better (not) + bare V1" for urgent specific advice or warning of a negative consequence.',
      'Use "ought to / ought not to + V1" accurately for moral duty, right action, and reasonable expectation.',
      'Avoid the two biggest grammar slips: adding "to" after "had better" ("had better to go") and forgetting "to" after "ought" ("ought go").',
    ],
    introduction:
      '"Should" has two close partners in English advice: "ought to", which sounds slightly more formal or duty-focused, and "had better", which warns someone urgently about a specific consequence if they don’t act right now.',
    definition:
      '"Had better" is an idiomatic modal expression giving urgent advice or warning for a specific situation (using bare V1), while "ought to" is a semi-modal expressing moral/social obligation or expected probability (using "to + V1").',
    detailedEnglishExplanation:
      'Memorize their opposite infinitive rules: (1) HAD BETTER takes a BARE infinitive (NO "to"!): "You’d better leave now, or you’ll miss the bus." Crucially, even though "had" looks past, "had better" ALWAYS refers to PRESENT or FUTURE urgency! Its negative is "had better not + V1" ("You’d better not forget your ID"—never "didn’t have better"). (2) OUGHT TO keeps "to": "We ought to apologize" (negative: "ought not to / oughtn’t to + V1"). Unlike "had better" (which warns about a specific situation right now), "ought to" works smoothly for general moral duty ("People ought to recycle") and logical expectation ("The bus ought to arrive any minute").',
    rulesAndStructures: [
      {
        ruleTitle: 'Had Better Pattern (NO "to", Present/Future Urgent Meaning)',
        pattern: 'Subject + ’d better / had better + (not) + bare V1',
        explanation:
          'Never write "had better to go" and never use "had better" for general past events.',
        examples: [
          'We’d better check the tide table before walking out.',
          'He’d better not miss the morning train.',
        ],
      },
      {
        ruleTitle: 'Ought To Pattern (KEEPS "to")',
        pattern: 'Subject + ought to + V1   |   Subject + ought not to + V1',
        explanation:
          'Keep "to" before the base verb; for past missed duties, use "ought to have + V3".',
        examples: [
          'Everyone ought to read the safety briefing carefully.',
          'They ought to have arrived by now.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Dropping "to" after "’d better" and keeping "to" after "ought".',
        explanation:
          'Think "had better + V1" (like "should + V1") vs "ought to + V1" (like "have to + V1").',
        keyRules: [
          'Say "You’d better hurry" (NO "to").',
          'Say "You ought to hurry" (WITH "to").',
        ],
        examples: [
          'You’d better take an umbrella—it looks dark outside.',
          'We ought to thank our host before leaving.',
        ],
      },
      Intermediate: {
        focus: 'Negative "had better not", "Hadn’t we better...?", and specific vs general advice.',
        explanation:
          'Never use "had better" for polite harmless recommendations like "You’d better try the chocolate cake!"—because "had better" carries an implied threat or warning ("or else something bad will happen!"). For friendly restaurant tips, use "should"!',
        keyRules: [
          'Reserve "had better" for urgent warnings where skipping the advice brings trouble.',
          'Put "not" AFTER "better" ("You’d better not speed"), never "hadn’t better".',
        ],
        examples: [
          'Warning: We’d better leave now or we’ll miss check-in.',
          'Friendly tip: You should try their mango sorbet! (not "had better")',
        ],
      },
      Advanced: {
        focus: 'Past missed obligation ("ought to have + V3") vs "had better" register.',
        explanation:
          'Because "had better" can sound bossy or threatening from a peer, soften workplace suggestions with "We should probably..." or "It might be wise to...", keeping "We’d better..." for shared practical urgency ("We’d better double-check the cables"). Use "ought to have + V3" as a slightly more formal match for "should have + V3" ("That package ought to have arrived yesterday").',
        keyRules: [
          'Notice "had better" has NO past-tense form; use "should have / ought to have + V3" for past criticism.',
          'Questions with "ought to" are rare—prefer "Should we...?" or "Do we ought to..." (avoid; use "Should we...?").',
        ],
        examples: [
          'They ought to have notified residents before shutting off water.',
          'Hadn’t we better back up the database before running the migration?',
        ],
      },
    },
    examples: ['You’d better hurry.', 'We’d better not be late.', 'She ought to call.', 'They ought to have arrived.'],
    exampleSentences: [
      {
        english: 'You’d better charge your phone now, or it will die halfway through the trip.',
        usageContext: 'Urgent specific warning with implied bad consequence',
        highlightFocus: '’d better charge',
        whyCorrect: 'Uses bare V1 "charge" and pairs naturally with "or it will die".',
      },
      {
        english: 'We had better not touch that freshly varnished railing.',
        sentenceType: 'negative',
        usageContext: 'Correct negative order "had better not + bare V1"',
        highlightFocus: 'had better not touch',
        whyCorrect: '"Not" follows "better" directly before base verb "touch".',
      },
      {
        english: 'Every team member ought to receive a clear summary before Monday’s meeting.',
        usageContext: 'Duty/fairness obligation with "ought to"',
        highlightFocus: 'ought to receive',
        whyCorrect: 'Keeps "to" between "ought" and base verb "receive".',
      },
      {
        english: 'Hadn’t we better confirm the train platform before buying coffee?',
        sentenceType: 'interrogative',
        usageContext: 'Urgent practical question with "Hadn’t... better"',
        highlightFocus: 'Hadn’t we better confirm',
        whyCorrect: 'Inverts "Hadn’t" before subject while keeping "better + bare V1".',
      },
    ],
    realLifeUsage: [
      'Giving urgent practical reminders ("We’d better wear boots—the trail is muddy").',
      'Expressing social responsibility or expected outcomes ("Prices ought to stabilize soon").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Had Better vs Should',
        differenceSummary:
          '"Should" fits any general advice or harmless suggestion; "had better" signals urgent specific trouble if the advice is ignored.',
        contrastExampleA: 'You should read this novel—it’s heartwarming! (friendly recommendation)',
        contrastExampleB: 'You’d better renew your passport this week, or you’ll miss the visa deadline! (urgent warning)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'You had better to leave before rush hour starts.',
        correct: 'You had better leave before rush hour starts.',
        why: 'Never put "to" after "had better".',
      },
      {
        incorrect: 'She ought apologize for losing her temper.',
        correct: 'She ought to apologize for losing her temper.',
        why: '"Ought" requires "to" before the base verb.',
      },
    ],
    guidedPractice: [
      {
        id: 'm14_t11_gp1',
        instruction: 'Choose "had better" or "should" (friendly harmless tip).',
        prompt: 'Oh, this cafe is lovely—you (should / had better) try the almond croissant sometime!',
        modelAnswer: 'You should try the almond croissant sometime! (friendly tip, no negative consequence)',
      },
      {
        id: 'm14_t11_gp2',
        instruction: 'Make "You’d better tell him" negative.',
        prompt: 'Warn someone NOT to tell Leo about his surprise gift.',
        modelAnswer: 'You’d better not tell Leo about his surprise gift.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm14_t11_ex1',
        type: 'multiple_choice',
        prompt: 'Which sentence is 100% grammatical?',
        options: [
          'You’d better to save your work right now.',
          'We ought check the tire pressure.',
          'They had better not ignore that warning light.',
          'She didn’t have better stay out late.',
        ],
        correctAnswer: 'They had better not ignore that warning light.',
        hint: 'Look for "had better not + bare V1".',
        explanation: '"Had better not ignore" places "not" after "better" and keeps "ignore" bare.',
      },
      {
        id: 'm14_t11_ex2',
        type: 'sentence_correction',
        prompt: 'Fix both modal-marker mistakes: "We’d better to hurry, and we ought call ahead."',
        correctAnswer: 'We’d better hurry, and we ought to call ahead.',
        hint: '"Had better" drops "to"; "ought" keeps "to".',
        explanation: 'Remove "to" after "better" and add "to" after "ought".',
      },
      {
        id: 'm14_t11_ex3',
        type: 'fill_in_blank',
        prompt: 'Complete the past missed expectation: "Our flight ___ to have landed twenty minutes ago."',
        correctAnswer: 'ought',
        hint: 'Semi-modal taking "to have + V3".',
        explanation: '"Ought to have landed" expresses expected completion that hasn’t occurred.',
      },
    ],
    quiz: [
      {
        id: 'm14_t11_q1',
        question: 'In "You’d better wear gloves outside," what time does "’d better" refer to?',
        options: [
          'Past habit only',
          'Present or immediate future urgency',
          'Completed past regret',
          'Conditionals only',
        ],
        correctIndex: 1,
        explanation: 'Despite the word "had", "had better" always expresses present or near-future advice/warning.',
      },
      {
        id: 'm14_t11_q2',
        question: 'How do you negate "We ought to wait until midnight" accurately?',
        options: [
          'We don’t ought to wait until midnight.',
          'We ought to not wait until midnight.',
          'We ought not to wait until midnight.',
          'We didn’t ought wait until midnight.',
        ],
        correctIndex: 2,
        explanation: 'Standard negative placement is "ought not to + V1".',
      },
    ],
    summary:
      'Use "had better (not) + bare V1" for urgent present/future warnings, and "ought (not) to + V1" for duty or reasonable expectations—never placing "to" after "had better" or omitting it after "ought".',
  }),

  buildGrammarLesson({
    id: 'en_gram_m14_t12',
    title: 'Modals of Possibility, Probability and Deduction',
    difficultyLevel: 'Advanced',
    cefrReference: 'C1-C2',
    estimatedStudyTimeMinutes: 15,
    learningObjectives: [
      'Rank English epistemic modals accurately on a certainty scale from 95%+ ("must / can’t") through 70–85% ("should / ought to") down to 30–50% ("may / might / could").',
      'Apply modal + simple V1 (for states/habits), modal + be + V-ing (for actions in progress right now), and modal + have + V3 (for past deductions).',
      'Avoid the top deduction error: using "mustn’t" instead of "can’t / couldn’t" for negative certainty.',
    ],
    introduction:
      'Think like a detective: you see muddy footprints on the porch, notice the kettle is still warm, and hear music upstairs. English modals let you express the EXACT strength of your logical conclusion.',
    definition:
      'Modals of possibility, probability, and deduction (epistemic modals) express the speaker’s degree of certainty—from near-certain logical inference (must / can’t), through expected likelihood (should / ought to), to open possibility (may / might / could).',
    detailedEnglishExplanation:
      'Build a three-step certainty ladder: (1) NEAR-CERTAIN DEDUCTION (~95%): Positive = "must" ("The lights are on—she must be home"); Negative = "can’t / couldn’t" ("She’s in Oslo—that can’t be her at the gate!" — NEVER "mustn’t be"!). (2) HIGH PROBABILITY (~75–85%): "should / ought to" for positive expected outcomes ("Our parcel should arrive by noon"). (3) OPEN POSSIBILITY (~30–50%): "may / might / could" ("He could be stuck in traffic" — note "could not" expresses impossibility, NOT uncertainty, unlike "might not"!). Next, match ASPECT to time: Modal + V1 = present state ("must know"); Modal + be + V-ing = ongoing right now ("must be sleeping"); Modal + have + V3 = past event ("must have left").',
    rulesAndStructures: [
      {
        ruleTitle: 'Epistemic Certainty Scale',
        pattern: '95% Positive: must  |  95% Negative: can’t / couldn’t  |  80% Expected: should  |  40% Possible: may/might/could',
        explanation:
          'Never pair positive deduction "must" with negative "mustn’t" for logical impossibility—flip to "can’t / couldn’t"!',
        examples: [
          'They must know the password. / They can’t know the password.',
          'The train may not stop here—let’s check the board.',
        ],
      },
      {
        ruleTitle: 'Time & Aspect Inside Deduction',
        pattern: 'Present State: Modal + V1   |   Happening Now: Modal + be + V-ing   |   Past: Modal + have + V3',
        explanation:
          'Choose the aspect after the modal according to whether you are deducing a state, a live ongoing action, or a past event.',
        examples: [
          'State now: She must love jazz.',
          'Ongoing now: She must be practicing in the studio.',
          'Past: She must have practiced all morning.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: '"Must be" (sure yes), "can’t be" (sure no), and "might be" (maybe).',
        explanation:
          'Use "must be" when clues point strongly to yes, "can’t be" when clues prove no, and "might/may be" when you are guessing.',
        keyRules: [
          'Use "can’t be" (not "mustn’t be") when saying "I’m sure it isn’t".',
          'Use "might" or "may" for 50/50 guesses.',
        ],
        examples: [
          'You worked twelve hours—you must be exhausted!',
          'It’s midnight—that store can’t still be open.',
        ],
      },
      Intermediate: {
        focus: '"Modal + be + V-ing" (live actions) and "could" vs "couldn’t" polarity trap.',
        explanation:
          'Watch out: positive "It could rain" = maybe it will rain (40%), whereas negative "It couldn’t be true" = impossible (95% sure no!), NOT "maybe not" (which is "might not")!',
        keyRules: [
          'Contrast "might not" (maybe not) vs "couldn’t" (impossible!).',
          'Use "must be + V-ing" when deducing what someone is doing right this second.',
        ],
        examples: [
          'No answer on the line—they might be driving, or he might not have his phone.',
          'She couldn’t have written that—the handwriting is completely different.',
        ],
      },
      Advanced: {
        focus: 'Epistemic "will / will have V3", hedged academic phrasing, and "can" in theoretical general possibility.',
        explanation:
          'Notice "will" and "will have + V3" as high-confidence deductions ("That’ll be the postman at the door"; "You’ll have noticed the schedule changed"). Also use "can" for general theoretical possibility ("Mountain weather can change within minutes") while reserving "may/might/could" for specific single events ("It might rain at three").',
        keyRules: [
          'Use "can" for recurring general truths/possibilities, and "may/might/could" for specific uncertain events.',
          'Pair "can’t have + V3" cleanly against "must have + V3".',
        ],
        examples: [
          'Even calm coastal winds can turn gusty around the headland.',
          'He won’t have seen your message yet—his flight just took off.',
        ],
      },
    },
    examples: ['must be home', 'can’t be true', 'might be raining', 'should arrive soon', 'must have left'],
    exampleSentences: [
      {
        english: 'Everyone’s umbrellas are dripping wet—it must be pouring outside right now.',
        usageContext: '95% deduction about a live ongoing action ("must be + V-ing")',
        highlightFocus: 'must be pouring',
        whyCorrect: 'Strong physical clue ("dripping umbrellas") + live action takes "must be + V-ing".',
      },
      {
        english: 'That can’t be Maya’s coat; hers is navy blue with silver buttons.',
        usageContext: '95% negative impossibility ("can’t be")',
        highlightFocus: 'can’t be',
        whyCorrect: 'Uses "can’t" (never "mustn’t") for logical impossibility.',
      },
      {
        english: 'The road crew may not finish repaving before Friday if showers continue.',
        usageContext: 'Uncertain negative possibility ("may not")',
        highlightFocus: 'may not finish',
        whyCorrect: 'Accurately leaves future outcome open (~40–50% uncertain).',
      },
      {
        english: 'Could the courier have left the parcel beside the back porch?',
        sentenceType: 'interrogative',
        usageContext: 'Interrogative past deduction ("Could... have + V3")',
        highlightFocus: 'Could the courier have left',
        whyCorrect: 'Questions open past possibility smoothly (avoiding "Must the courier...").',
      },
    ],
    realLifeUsage: [
      'Making smart guesses politely in meetings ("Sales might dip slightly before summer").',
      'Explaining missing items or delays logically ("He must have taken the earlier shuttle").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Could Not (Impossible) vs Might Not (Maybe Not)',
        differenceSummary:
          'Even though "could" and "might" overlap in positives ("It could/might rain"), in negatives "couldn’t" means IMPOSSIBLE while "might not" means PERHAPS NOT.',
        contrastExampleA: 'He might not come tonight. (perhaps he won’t come)',
        contrastExampleB: 'He couldn’t be here tonight—he’s in Tokyo! (impossible!)',
      },
    ],
    comparisonTable: {
      columns: ['Certainty Level', 'Modal Choice', 'Example'],
      rows: [
        ['~95% Sure Yes', 'must (+ V1 / be V-ing / have V3)', 'She must know the code.'],
        ['~95% Sure No', 'can’t / couldn’t (NOT mustn’t)', 'He can’t be serious!'],
        ['~80% Expected', 'should / ought to', 'The update should finish soon.'],
        ['~40% Possible', 'may / might / could (neg: may not / might not)', 'We might take a cab.'],
      ],
    },
    commonMistakes: [
      {
        incorrect: 'The lights are off and the blinds are shut—they mustn’t be home.',
        correct: 'The lights are off and the blinds are shut—they can’t be home.',
        why: 'The negative of deductive "must" is "can’t / couldn’t", never "mustn’t" (which means forbidden).',
      },
      {
        incorrect: 'Look at the dark clouds—it can rain soon!',
        correct: 'Look at the dark clouds—it might/may/could rain soon!',
        why: 'Use "may/might/could" (not "can") for specific single future possibilities.',
      },
    ],
    guidedPractice: [
      {
        id: 'm14_t12_gp1',
        instruction: 'Choose "must be" or "can’t be" or "might be".',
        prompt: '1) Wait—no way did a toddler lift that oak table! That ___ true!  2) She lived in Lima for six years, so she ___ fluent in Spanish.',
        modelAnswer: '1) can’t be (impossible)  2) must be (strong logical deduction).',
      },
      {
        id: 'm14_t12_gp2',
        instruction: 'Complete with live-action deduction ("must be + V-ing").',
        prompt: 'Listen to the applause inside—the orchestra ___ (play) an encore right now.',
        modelAnswer: 'must be playing',
      },
    ],
    interactiveExercises: [
      {
        id: 'm14_t12_ex1',
        type: 'multiple_choice',
        prompt: 'Choose the right negative deduction: "They left Madrid only twenty minutes ago—they ___ in Lisbon already!"',
        options: ["mustn't be", "can't be", "mightn't to be", "shouldn't have"],
        correctAnswer: "can't be",
        hint: 'Express 95%+ certainty that something is impossible.',
        explanation: '"Can’t be" is the exact negative partner of deductive "must be".',
      },
      {
        id: 'm14_t12_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the specific-future possibility modal: "Be careful—the glass can break if you drop it tomorrow."',
        correctAnswer: 'Be careful—the glass might break if you drop it tomorrow.',
        acceptableAnswers: ['Be careful—the glass could break if you drop it tomorrow.', 'Be careful—the glass may break if you drop it tomorrow.'],
        hint: 'Specific future events use may/might/could rather than "can".',
        explanation: 'Use "might/could/may" for specific uncertain events.',
      },
      {
        id: 'm14_t12_ex3',
        type: 'multiple_choice',
        prompt: 'Which sentence expresses "perhaps not" rather than "impossible"?',
        options: [
          'She couldn’t have driven without keys.',
          'The parcel can’t weigh fifty kilos.',
          'The café might not stay open past eight on Sundays.',
          'They can’t be upstairs.',
        ],
        correctAnswer: 'The café might not stay open past eight on Sundays.',
        hint: 'Look for "might not" / "may not".',
        explanation: '"Might not" expresses open uncertain possibility.',
      },
    ],
    quiz: [
      {
        id: 'm14_t12_q1',
        question: 'How do you deduce that someone is CURRENTLY in the middle of an action right now ("I hear hammering")?',
        options: [
          'They must repair the roof right now.',
          'They must be repairing the roof right now.',
          'They mustn’t be repairing the roof.',
          'They must have repair the roof.',
        ],
        correctIndex: 1,
        explanation: 'Ongoing deduced action right now uses "must + be + V-ing".',
      },
      {
        id: 'm14_t12_q2',
        question: 'Which modal fits theoretical general possibility ("Driving in fog ___ be hazardous")?',
        options: ['mustn’t', 'can', 'shall', 'ought'],
        correctIndex: 1,
        explanation: '"Can" expresses general/typical theoretical possibility.',
      },
    ],
    summary:
      'Use "must" (yes) and "can’t/couldn’t" (no—never "mustn’t") for strong deductions, "should" for likelihood, and "may/might/could" (neg. "may not/might not") for open possibility—matching V1, be+V-ing, or have+V3 to time.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m14_t13',
    title: 'Past Modals (could have, should have, must have, might have, would have)',
    difficultyLevel: 'Advanced',
    cefrReference: 'C1-C2',
    estimatedStudyTimeMinutes: 16,
    learningObjectives: [
      'Distinguish all five core past modals (Modal + have + V3) accurately by meaning: deduction vs regret vs unfulfilled ability/possibility vs hypothetical outcome.',
      'Spot the difference between "could have + V3" (unused past ability/possibility) and "was/were able to" (actually succeeded).',
      'Never write "of" in place of "have" ("should of" -> "should have").',
    ],
    introduction:
      'Looking back at yesterday’s surprises, missed opportunities, or regrets requires Modal + have + V3. Knowing whether to say "must have forgotten", "should have checked", or "would have come" gives you crystal-clear precision about the past.',
    definition:
      'Past modals combine a modal auxiliary with "have + past participle (V3)" to express past logical deductions (must/can’t/may/might have), hindsight advice or regret (should/ought to have), unused past opportunity (could have), or unreal third-conditional results (would have).',
    detailedEnglishExplanation:
      'Every past modal follows ONE clean formula: Subject + Modal + have + V3. Compare their exact meanings on the same event ("missed the flight"): (1) MUST HAVE + V3 = 95% logical deduction ("Traffic was gridlocked—she must have missed her flight"). Negative = CAN’T / COULDN’T HAVE + V3 ("She can’t have missed it; I saw her text from the plane!"). (2) MAY / MIGHT / COULD HAVE + V3 = uncertain past possibility (~40%: "He might have left early"). (3) COULD HAVE + V3 (unrealized potential) = had the chance, yet DIDN’T do it ("I could have studied medicine, but I chose music"). (4) SHOULD / OUGHT TO HAVE + V3 = hindsight criticism or regret ("We should have left ten minutes earlier!"). (5) WOULD HAVE + V3 = imagined result in a third conditional ("I would have helped if you had told me!"). Note: Spoken "should’ve / would’ve / could’ve" sounds like "of", yet in writing it is ALWAYS "have"!',
    rulesAndStructures: [
      {
        ruleTitle: 'Universal Past Modal Frame',
        pattern: 'Subject + Modal (must/can’t/might/could/should/would) + (not) + have + V3',
        explanation:
          'Never change "have" to "has" or "had", and never spell reduced "’ve" as "of"!',
        examples: [
          'She must have forgotten the umbrella at work.',
          'They should have checked the forecast first.',
        ],
      },
      {
        ruleTitle: 'Could Have + V3 vs Was Able To + V1',
        pattern: 'could have + V3 (= had ability/chance, didn’t do it)   ≠   was able to + V1 (= actually did it)',
        explanation:
          'This distinction is essential in B2–C2 storytelling and exams.',
        examples: [
          'I could have bought the last ticket, but it looked overpriced. (didn’t buy)',
          'I was able to buy the last ticket just before closing! (actually bought)',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: '"Should have + V3" for easy hindsight regrets and writing "have" (not "of").',
        explanation:
          'Practice spelling "should have / would have / could have" clearly with the 3rd-form verb (seen, gone, brought, told).',
        keyRules: [
          'Always use "have" (or "’ve"), never "of".',
          'Use V3 ("gone", "written", "brought"), not V2 ("went", "wrote").',
        ],
        examples: [
          'I should have brought my gloves!',
          'You would have loved that concert.',
        ],
      },
      Intermediate: {
        focus: 'Separating "must have" (deduction) from "should have" (regret/advice) and "could have" (missed chance).',
        explanation:
          'Ask: Am I acting like a DETECTIVE guessing what happened ("must have / might have") or like a COACH critiquing what someone failed to do ("should have")?',
        keyRules: [
          'Detective clue -> must have / can’t have / might have.',
          'Regret/criticism -> should (not) have + V3.',
        ],
        examples: [
          'The grass is wet—it must have rained overnight. (detective)',
          'We should have closed the car windows before bed! (regret)',
        ],
      },
      Advanced: {
        focus: 'Past modal continuous ("must have been sleeping") and past passive modals ("could have been prevented").',
        explanation:
          'Combine past modals seamlessly with Continuous ("must have been + V-ing") and Passive ("should have been + V3") aspects ("The error could have been caught during review"; "She must have been waiting an hour when we finally arrived"). Distinguish "shouldn’t have + V3" (you did it—wrong!) from "needn’t have + V3" (you did it kindly—unnecessary!).',
        keyRules: [
          'Use "Modal + have been + V-ing" for deduced ongoing past actions.',
          'Use "Modal + have been + V3" for passive past regrets, deductions, or unrealized outcomes.',
        ],
        examples: [
          'He wasn’t answering because he must have been driving through the mountains.',
          'Many delays could have been avoided with clearer signage.',
        ],
      },
    },
    examples: ['must have left', 'can’t have seen', 'should have checked', 'could have won', 'would have helped'],
    exampleSentences: [
      {
        english: 'Maya looks surprised to see us—nobody must have told her about the visit.',
        usageContext: 'Strong past logical deduction ("must have + V3")',
        highlightFocus: 'must have told',
        whyCorrect: 'Present evidence ("looks surprised") supports a logical inference about the past.',
      },
      {
        english: 'We should have booked seats on Tuesday when prices were half as high.',
        usageContext: 'Hindsight regret about a missed smart choice',
        highlightFocus: 'should have booked',
        whyCorrect: 'Critiques an unmade past choice cleanly.',
      },
      {
        english: 'He could have taken the earlier shuttle, yet he stayed to finish chatting.',
        usageContext: 'Unrealized past opportunity ("could have + V3")',
        highlightFocus: 'could have taken',
        whyCorrect: 'Shows he had the option and chose not to take it.',
      },
      {
        english: 'Would you have accepted the internship if it had been in Dublin?',
        sentenceType: 'interrogative',
        usageContext: 'Hypothetical past result in a third-conditional question',
        highlightFocus: 'Would you have accepted',
        whyCorrect: '"Would + Subject + have + V3" queries an imagined past outcome.',
      },
    ],
    realLifeUsage: [
      'Solving everyday mysteries politely ("Someone must have moved the ladder").',
      'Reflecting honestly on lessons learned ("I could have prepared better, and I would have felt calmer").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Must Have V3 (Deduction) vs Had To V1 (Obligation)',
        differenceSummary:
          '"Must" has no past obligation form: "She had to work late" states a fact of duty; "She must have worked late" states a present GUESS/DEDUCTION based on clues.',
        contrastExampleA: 'The deadline moved, so she had to stay until nine. (fact of obligation)',
        contrastExampleB: 'Her mug is still warm—she must have stayed late! (present deduction)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'I should of written down the confirmation code.',
        correct: 'I should have written down the confirmation code.',
        why: '"Should’ve" contracts "should have"—never write "should of".',
      },
      {
        incorrect: 'They mustn’t have heard the announcement because the speaker was broken.',
        correct: 'They can’t have heard the announcement because the speaker was broken.',
        why: 'Negative past deduction uses "can’t have" or "couldn’t have", never "mustn’t have".',
      },
    ],
    guidedPractice: [
      {
        id: 'm14_t13_gp1',
        instruction: 'Pick the past modal that fits: must have, should have, or would have.',
        prompt: '1) I left my wallet at home—otherwise I ___ paid for lunch.  2) My coat is soaked; I ___ checked the sky before walking!',
        modelAnswer: '1) would have  2) should have.',
      },
      {
        id: 'm14_t13_gp2',
        instruction: 'Rewrite using passive past modal ("could have been + V3").',
        prompt: 'Someone could have fixed that leak last week.',
        modelAnswer: 'That leak could have been fixed last week.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm14_t13_ex1',
        type: 'multiple_choice',
        prompt: 'Choose the right past modal: "Elena is crying—wait, no, she’s laughing! You ___ misheard her!"',
        options: ['should have', 'must have', 'would have', 'needn’t have'],
        correctAnswer: 'must have',
        hint: 'Strong logical deduction based on immediate proof.',
        explanation: '"Must have misheard" expresses 95% logical inference about the past.',
      },
      {
        id: 'm14_t13_ex2',
        type: 'sentence_correction',
        prompt: 'Fix two errors: "She should of went straight to reception."',
        correctAnswer: 'She should have gone straight to reception.',
        hint: 'Replace "of" with "have", and use V3 of "go".',
        explanation: 'Past modals always use "have + V3" ("gone").',
      },
      {
        id: 'm14_t13_ex3',
        type: 'multiple_choice',
        prompt: 'Which sentence means "He had the opportunity in the past, but he chose NOT to do it"?',
        options: [
          'He must have applied for the grant.',
          'He could have applied for the grant, yet he skipped the deadline.',
          'He can’t have applied for the grant.',
          'He had to apply for the grant.',
        ],
        correctAnswer: 'He could have applied for the grant, yet he skipped the deadline.',
        hint: 'Look for unrealized past potential.',
        explanation: '"Could have + V3" highlights an unused past option.',
      },
    ],
    quiz: [
      {
        id: 'm14_t13_q1',
        question: 'Which past modal matches the negative opposite of "They must have arrived early"?',
        options: [
          'They mustn’t have arrived early.',
          'They can’t have arrived early.',
          'They shouldn’t have arrived early.',
          'They wouldn’t have arrived early.',
        ],
        correctIndex: 1,
        explanation: 'Negative past certainty/impossibility uses "can’t have" or "couldn’t have".',
      },
      {
        id: 'm14_t13_q2',
        question: 'In "The warning siren could have been tested before the storm," what passive structure follows "could"?',
        options: [
          'have been + V3',
          'had been + V3',
          'be + V-ing',
          'of been + V3',
        ],
        correctIndex: 0,
        explanation: 'Passive past modals always use "Modal + have been + V3".',
      },
    ],
    summary:
      'Past modals follow "Modal + have + V3": must/can’t/might have (past deduction), should have (regret/hindsight), could have (unused past chance), and would have (imagined past outcome)—always spelling "have", never "of".',
  }),

  buildGrammarLesson({
    id: 'en_gram_m14_t14',
    title: 'Common Mistakes with Modals',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Eliminate core modal syntax errors: stacking modals ("will can", "might must"), adding "-s" ("he cans"), adding "to" ("must to go"), and using "do" with pure modals.',
      'Repair high-frequency meaning errors ("mustn’t" vs "don’t have to", "mustn’t be" vs "can’t be", "should of").',
      'Substitute proper multi-word equivalents ("be able to", "have to") whenever tense or infinitive grammar requires them.',
    ],
    introduction:
      'English modal verbs follow remarkably clean, strict rules—yet learners routinely stumble on the same six traps: double modals, unwanted "to", unwanted "-s", past-obligation "must", wrong negatives, and "should of".',
    definition:
      'Common modal mistakes occur when learners apply regular-verb inflection, "to"-infinitives, do-support, or stacked modals to defective modal auxiliaries, or confuse prohibition ("mustn’t") with lack of obligation ("don’t have to") or impossibility ("can’t").',
    detailedEnglishExplanation:
      'Use a 6-point modal checklist whenever editing: (1) NO STACKING: Never put two true modals together ("You might can go" / "I will must work" -> use "You might be able to go" / "I will have to work"). (2) NO "-S" / "-ED" / "-ING": Never write "He musts" or "canning". (3) NO "TO" AFTER PURE MODALS: Drop "to" after can, could, may, might, shall, should, will, would, must, had better, needn’t (keep "to" ONLY on semi-modals: have to, ought to, need to, be able to, used to). (4) NO "DO" WITH MODALS: Invert directly ("Can he swim?", NOT "Does he can swim?"). (5) RIGHT PAST FORMS: Use "had to" (not "must") for past duty and "was/were able to / managed to" for tough single past wins. (6) MEANING & SPELLING: Separate "mustn’t" (banned) vs "don’t have to" (optional), "can’t be" (impossible) vs "mustn’t be", and write "have" (not "of") in past modals.',
    rulesAndStructures: [
      {
        ruleTitle: 'Never Stack Two True Modals',
        pattern: 'Modal + (be able to / have to / be allowed to) + V1',
        explanation:
          'Swap the second modal for its clean semi-modal substitute.',
        examples: [
          'Wrong: She will can drive next year. -> Right: She will be able to drive next year.',
          'Wrong: We might must cancel. -> Right: We might have to cancel.',
        ],
      },
      {
        ruleTitle: 'Pure Modal (No "to") vs Semi-Modal (Keeps "to")',
        pattern: 'Pure (No "to"): can, could, may, might, must, should, will, would, had better, needn’t  |  Semi ("to"): have to, ought to, need to, used to',
        explanation:
          'Check this boundary whenever "to" tempts you after "must", "should", or "had better".',
        examples: [
          'You must sign here. / You ought to sign here.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Dropping "to", "-s", and "do/does" from core modals.',
        explanation:
          'Memorize the golden motto: "Pure modals never change and never take ’to’."',
        keyRules: [
          'Say "Can she drive?" (not "Does she can...").',
          'Say "He must go" (not "He musts to go").',
        ],
        examples: [
          'She can play the piano well.',
          'We should leave before five.',
        ],
      },
      Intermediate: {
        focus: 'Fixing double modals ("will can", "might have to"), past "had to", and "mustn’t" vs "don’t have to".',
        explanation:
          'Whenever you want future + can/must, replace the second word with "be able to" or "have to".',
        keyRules: [
          'Say "may have to / will have to / will be able to".',
          'Check whether "not necessary" ("don’t have to") or "forbidden" ("mustn’t") is meant.',
        ],
        examples: [
          'I might have to stay late tomorrow.',
          'You don’t have to bring a gift!',
        ],
      },
      Advanced: {
        focus: 'Fixing "mustn’t be" deduction errors, "should of", "could have" vs "could" past wins, and "needn’t have".',
        explanation:
          'Audit C1–C2 prose for subtle modal semantics: replace "mustn’t be" with "can’t be" in logical deductions, write "have" instead of "of", keep V3 after "Modal + have", and ensure "wouldn’t" doesn’t sneak into hypothetical "if"-clauses.',
        keyRules: [
          'Never write "mustn’t" for logical impossibility.',
          'Never place hypothetical "would" inside standard "if"-clauses.',
        ],
        examples: [
          'If I had known (not "would have known"), I would have helped.',
          'She can’t have left (not "mustn’t have left") without her suitcase.',
        ],
      },
    },
    examples: ['will be able to (not will can)', 'might have to (not might must)', 'should have (not should of)', 'can’t be (not mustn’t be)'],
    exampleSentences: [
      {
        english: 'Next semester, students will be able to download audio lessons directly.',
        usageContext: 'Avoiding illegal double modal "will can"',
        highlightFocus: 'will be able to download',
        whyCorrect: 'Replaces "can" cleanly with "be able to" after "will".',
      },
      {
        english: 'If storms worsen, commuters may have to switch to trains.',
        usageContext: 'Avoiding illegal double modal "may must"',
        highlightFocus: 'may have to switch',
        whyCorrect: 'Uses semi-modal "have to" after "may".',
      },
      {
        english: 'You don’t have to memorize every rule tonight—review one module at a time.',
        usageContext: 'No obligation ("don’t have to") instead of prohibition ("mustn’t")',
        highlightFocus: 'don’t have to memorize',
        whyCorrect: 'Clearly means "not required", not "forbidden".',
      },
      {
        english: 'Could Maya have left her umbrella on the bus this morning?',
        sentenceType: 'interrogative',
        usageContext: 'Direct modal inversion without "Did"',
        highlightFocus: 'Could Maya have left',
        whyCorrect: 'Inverts "Could" directly and uses V3 "left".',
      },
    ],
    realLifeUsage: [
      'Fixing natural-sounding speech habits like "might could" or "will can" for international standard English.',
      'Editing written exams and emails cleanly with a quick modal scan.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Modals Without "to" vs Semi-Modals With "to"',
        differenceSummary:
          'Pure modals never take "to" ("must go"); semi-modals embed "to" directly in their structure ("have to go", "ought to go", "need to go").',
        contrastExampleA: 'We mustn’t rush. / We should check.',
        contrastExampleB: 'We ought to check. / We don’t have to rush.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Tomorrow we will must wake up at five.',
        correct: 'Tomorrow we will have to wake up at five.',
        why: 'Never stack "will + must"; use "will have to".',
      },
      {
        incorrect: 'They must to finish the wiring before sunset.',
        correct: 'They must finish the wiring before sunset.',
        why: 'Drop "to" directly after "must".',
      },
    ],
    guidedPractice: [
      {
        id: 'm14_t14_gp1',
        instruction: 'Eliminate the double modals.',
        prompt: '1) I might can join later.  2) She will must renew her badge.',
        modelAnswer: '1) I might be able to join later.  2) She will have to renew her badge.',
      },
      {
        id: 'm14_t14_gp2',
        instruction: 'Fix the deduction error.',
        prompt: 'The museum doors are locked and dark—it mustn’t be open.',
        modelAnswer: 'The museum doors are locked and dark—it can’t be open.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm14_t14_ex1',
        type: 'sentence_correction',
        prompt: 'Fix both modal errors: "He cans to swim across the whole lake."',
        correctAnswer: 'He can swim across the whole lake.',
        hint: 'Modals never take "-s" and never take "to".',
        explanation: 'Use invariant "can" + bare base verb "swim".',
      },
      {
        id: 'm14_t14_ex2',
        type: 'multiple_choice',
        prompt: 'Which option correctly replaces "She might must travel next week"?',
        options: [
          'She might to have travel next week.',
          'She might have to travel next week.',
          'She may must travel next week.',
          'She might had to travel next week.',
        ],
        correctAnswer: 'She might have to travel next week.',
        hint: 'Replace the second modal "must" with semi-modal "have to".',
        explanation: '"Might have to + V1" avoids stacking two true modals.',
      },
      {
        id: 'm14_t14_ex3',
        type: 'sentence_correction',
        prompt: 'Fix the past modal spelling/verb mistake: "We should of brought spare batteries."',
        correctAnswer: 'We should have brought spare batteries.',
        hint: 'Replace "of" with the auxiliary verb "have".',
        explanation: '"Should have + V3" is the only standard spelling.',
      },
    ],
    quiz: [
      {
        id: 'm14_t14_q1',
        question: 'Which sentence is 100% free of modal mistakes?',
        options: [
          'Does your brother can drive a manual car?',
          'We needn’t to wait if the line is too long.',
          'You’d better leave early so you don’t miss the ferry.',
          'Yesterday she must stay late at the lab.',
        ],
        correctIndex: 2,
        explanation: '"You’d better leave..." correctly uses bare V1 without "to" or "do".',
      },
      {
        id: 'm14_t14_q2',
        question: 'Which pair correctly shows substitutes used after "will"?',
        options: [
          'will can / will must',
          'will be able to / will have to',
          'will could / will should',
          'will may / will ought to',
        ],
        correctIndex: 1,
        explanation: '"Be able to" substitutes for "can" and "have to" substitutes for "must".',
      },
    ],
    summary:
      'Keep modals crisp by never stacking them (use "be able to" / "have to"), dropping "-s", "to", and "do" on pure modals, spelling past modals with "have" (not "of"), and keeping "mustn’t" (banned), "don’t have to" (optional), and "can’t" (impossible) distinct.',
  }),
];
