import { AcademyLessonContentSchema } from '../../types/englishAcademy';
import { buildGrammarLesson } from './lessonBuilder';

export const MODULE_12_PART_2_LESSONS: AcademyLessonContentSchema[] = [
  buildGrammarLesson({
    id: 'en_gram_m12_t07',
    title: 'Past Perfect',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 15,
    learningObjectives: [
      'Form Past Perfect accurately using had + past participle (V3) for all subjects.',
      'Establish clear chronological order ("past before past") when looking back from a past reference point.',
      'Avoid overusing Past Perfect when sequence is already obvious with "before/after".',
    ],
    introduction:
      'Imagine arriving at the train platform at 9:05, only to discover the 9:00 express isn’t there: "When I arrived, the train had already left." Past Perfect gives you a crisp rewind button inside past storytelling.',
    definition:
      'The Past Perfect tense expresses an action or state completed BEFORE another past time or past event.',
    detailedEnglishExplanation:
      'Use had + V3 (same form for I, you, he, she, it, we, they). Past Perfect requires a past anchor point: Event 1 (earlier -> Past Perfect) happened before Event 2 (later past anchor -> Past Simple). Notice the crucial contrast: "When we arrived, the movie started" (we arrived, then it started) vs "When we arrived, the movie had already started" (it started BEFORE we arrived!). If events are listed in strict chronological order ("She unlocked the door and stepped inside") or already made obvious by "before/after", Past Simple alone is natural and cleaner.',
    tenseFormula: {
      affirmative: 'Subject + had + V3 (past participle) + Object',
      negative: 'Subject + had not (hadn’t) + V3 + Object',
      interrogative: 'Had + Subject + V3 + Object?',
      whQuestion: 'WH-Word + had + Subject + V3 + Object?',
      timeExpressions: ['by the time', 'before', 'after', 'already', 'never', 'until then', 'by 2020'],
      comparisonNote:
        'Past Perfect marks the earlier of two past events ("By the time we called, she had left"); Past Simple marks a single past event or step-by-step chronological order.',
    },
    rulesAndStructures: [
      {
        ruleTitle: 'Earlier Past vs Later Past Timeline',
        pattern: 'By the time / When + [Later Event: Past Simple] + , + [Earlier Event: had + V3]',
        explanation:
          'Put the action that happened FIRST in Past Perfect and the later past reference event in Past Simple.',
        examples: [
          'By the time the firefighters arrived, neighbors had already put out the small fire.',
          'She realized she had left her passport on the kitchen counter.',
        ],
      },
      {
        ruleTitle: 'Negatives & Inverted Time Forms',
        pattern: 'hadn’t + V3   |   Hardly / No sooner + had + Subject + V3',
        explanation:
          'Every subject uses "had / hadn’t", never "has/have" in Past Perfect.',
        examples: [
          'He hadn’t tasted mango before visiting Cebu.',
          'Had they met before the conference?',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Understanding "had + V3" as the earlier past event.',
        explanation:
          'Whenever two past actions happen out of order (you tell the later one first), use "had + V3" for the one that happened earlier.',
        keyRules: [
          '"Had" stays the same for I, he, she, it, we, they.',
          'Always use V3 ("gone", "seen", "written"), not V2 ("went", "saw", "wrote").',
        ],
        examples: [
          'I couldn’t enter because I had lost my key.',
          'She had never seen snow before last winter.',
        ],
      },
      Intermediate: {
        focus: '"By the time...", reported speech backshift, and avoiding unnecessary "had".',
        explanation:
          'Past Perfect shines with "by the time", "never... before", and mental verbs like "realized / remembered / noticed that...". Do not force "had" into every sentence of a simple chronological story.',
        keyRules: [
          'Use Past Perfect after "By the time + Past Simple" to show prior completion.',
          'In reported speech after "said/told", Present Perfect and Past Simple shift to Past Perfect.',
        ],
        examples: [
          'By the time dinner was ready, the guests had already arrived.',
          'Maya told me she had submitted the essay two days earlier.',
        ],
      },
      Advanced: {
        focus: 'Third conditionals, unfulfilled hopes ("had hoped to"), and negative-inversion openers.',
        explanation:
          'Past Perfect powers unreal past conditionals ("If we had checked the gauge, the leak would not have spread") and regrets ("I wish I had backed up those photos"). With "hope / intend / expect", Past Perfect ("We had hoped to finish by noon") signals an intention that did not happen.',
        keyRules: [
          'Pair "Had + S + V3" formally as a zero-"if" third conditional.',
          'Use "No sooner had... than" and "Hardly had... when" to capture immediate succession in narrative.',
        ],
        examples: [
          'Had the team tested the battery in cold weather, they would have caught the issue.',
          'We had intended to visit the castle, but heavy fog closed the road.',
        ],
      },
    },
    examples: ['had already left', 'hadn’t seen it before', 'Had you finished?', 'By the time he called, I had slept.'],
    exampleSentences: [
      {
        english: 'By the time our ferry docked, the storm had already cleared.',
        sentenceType: 'affirmative',
        usageContext: 'Event completed before a second past reference point',
        highlightFocus: 'had already cleared',
        whyCorrect: 'Clearing finished earlier than docking.',
      },
      {
        english: 'She hadn’t checked the weather forecast before leaving without a coat.',
        sentenceType: 'negative',
        usageContext: 'Missed earlier step explaining a past situation',
        highlightFocus: 'hadn’t checked',
        whyCorrect: 'Failure to check occurred prior to leaving.',
      },
      {
        english: 'Had anyone noticed the typo before the brochure went to print?',
        sentenceType: 'interrogative',
        usageContext: 'Past Perfect Yes/No question',
        highlightFocus: 'Had anyone noticed',
        whyCorrect: 'Inverts "Had" before "anyone" + V3.',
      },
      {
        english: 'Why had they moved the meeting room without emailing the speakers?',
        sentenceType: 'interrogative',
        usageContext: 'WH-question asking about a prior past decision',
        highlightFocus: 'had they moved',
        whyCorrect: 'Moving happened earlier than discovering it.',
      },
    ],
    realLifeUsage: [
      'Explaining why something went wrong ("I couldn’t log in because I had forgotten to verify my email").',
      'Describing life firsts up to a past milestone ("Until last summer, I had never flown").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Past Perfect vs Present Perfect',
        differenceSummary:
          'Present Perfect connects an earlier action to NOW ("have + V3"); Past Perfect connects an earlier action to a PAST moment ("had + V3").',
        contrastExampleA: 'The hall is quiet because everyone has gone home. (now)',
        contrastExampleB: 'The hall was quiet because everyone had gone home. (earlier in the past)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'When we reached the theater, the film already started.',
        correct: 'When we reached the theater, the film had already started.',
        why: 'Use Past Perfect to show the film began BEFORE you reached the theater.',
      },
      {
        incorrect: 'I had went to bed early last night.',
        correct: 'I went to bed early last night.',
        why: 'First, use V3 "gone" (never "went") after "had"; second, a single finished past event needs only Past Simple.',
      },
    ],
    guidedPractice: [
      {
        id: 'm12_t07_gp1',
        instruction: 'Put the earlier action in Past Perfect and the later one in Past Simple.',
        prompt: 'When the waiter (bring) the menu, we already (decide) what to order.',
        modelAnswer: 'When the waiter brought the menu, we had already decided what to order.',
      },
      {
        id: 'm12_t07_gp2',
        instruction: 'Explain why Past Perfect is NOT needed in this sentence.',
        prompt: 'He opened the window and took a deep breath.',
        modelAnswer: 'The actions occurred in simple chronological order one right after the other, so Past Simple is clearer.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm12_t07_ex1',
        type: 'multiple_choice',
        prompt: 'Choose the right form: "Before moving to Dublin in 2022, Liam ___ outside his hometown."',
        options: ['never lives', 'has never lived', 'had never lived', 'was never living'],
        correctAnswer: 'had never lived',
        hint: 'Look at the past anchor "in 2022" and experience BEFORE that point.',
        explanation: 'Prior experience before a past milestone takes Past Perfect ("had never lived").',
      },
      {
        id: 'm12_t07_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the V2/V3 verb error: "She realized she had wrote the wrong date on the check."',
        correctAnswer: 'She realized she had written the wrong date on the check.',
        hint: 'Check the past participle (V3) of "write".',
        explanation: '"Had" must be followed by V3 ("written"), not V2 ("wrote").',
      },
      {
        id: 'm12_t07_ex3',
        type: 'fill_in_blank',
        prompt: 'Complete the timeline: "By the time we found the parking lot, the gates ___ already closed."',
        correctAnswer: 'had',
        hint: 'One auxiliary needed before "already closed".',
        explanation: '"Had already closed" marks completion prior to finding the lot.',
      },
    ],
    quiz: [
      {
        id: 'm12_t07_q1',
        question: 'In "After she had locked the gate, she walked to the bus stop," which happened first?',
        options: [
          'She walked to the bus stop.',
          'She locked the gate.',
          'Both happened simultaneously.',
          'Neither happened.',
        ],
        correctIndex: 1,
        explanation: 'Past Perfect ("had locked") explicitly marks the earlier completed event.',
      },
      {
        id: 'm12_t07_q2',
        question: 'Which sentence uses Past Perfect CORRECTLY?',
        options: [
          'I had seen my cousin yesterday.',
          'Has he already eaten before the bus came?',
          'They hadn’t finished packing when the taxi arrived.',
          'She had forgot her umbrella.',
        ],
        correctIndex: 2,
        explanation: '"Hadn’t finished... when the taxi arrived" accurately contrasts incomplete prior action against a past anchor.',
      },
    ],
    summary:
      'Past Perfect (had + V3) marks the earlier of two past events or experiences leading up to a past anchor point—always pairing "had" with the true V3 past participle.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m12_t08',
    title: 'Past Perfect Continuous',
    difficultyLevel: 'Advanced',
    cefrReference: 'C1-C2',
    estimatedStudyTimeMinutes: 15,
    learningObjectives: [
      'Form Past Perfect Continuous using had + been + V-ing.',
      'Express how long an activity had been underway prior to another past event, or explain visible past clues.',
      'Contrast Past Perfect Simple (completed quantity before a past point) vs Past Perfect Continuous (ongoing duration before a past point).',
    ],
    introduction:
      'Just as Present Perfect Continuous measures duration up to NOW, Past Perfect Continuous measures how long an ongoing activity had already been running BEFORE a specific moment in the past.',
    definition:
      'The Past Perfect Continuous tense describes an ongoing activity that began earlier in the past and continued up to—or just before—a later past point or interrupting event.',
    detailedEnglishExplanation:
      'Build it cleanly with had + been + V-ing for every subject. Use Past Perfect Continuous for two core situations: (1) Showing duration before a past turning point ("We had been driving for four hours when the mountain pass finally opened"). (2) Showing visible past evidence of a just-ended past activity ("Her boots were soaked because she had been walking through wet grass"). Watch the same two constraints as Present Perfect Continuous: drop back to Past Perfect Simple whenever you state a finished count ("She had read four chapters" vs "She had been reading for an hour") or use a stative verb ("They had known each other for years").',
    tenseFormula: {
      affirmative: 'Subject + had + been + V-ing + Object',
      negative: 'Subject + had not (hadn’t) + been + V-ing + Object',
      interrogative: 'Had + Subject + been + V-ing + Object?',
      whQuestion: 'WH-Word + had + Subject + been + V-ing + Object?',
      timeExpressions: ['for two hours (before...)', 'since dawn', 'all day until...', 'how long (before...)', 'by the time'],
      comparisonNote:
        'Past Continuous shows an action merely in progress at a past moment ("It was raining at noon"); Past Perfect Continuous shows how long it had ALREADY been going on before that moment ("By noon, it had been raining for three hours").',
    },
    rulesAndStructures: [
      {
        ruleTitle: 'Duration Up To a Past Event',
        pattern: 'Subject + had been + V-ing + for/since... + when/before + [Past Simple]',
        explanation:
          'Never use Past Continuous ("was waiting for two hours when...") when you explicitly state duration up to a past event—use "had been waiting".',
        examples: [
          'The audience had been waiting for forty minutes when the curtains finally rose.',
        ],
      },
      {
        ruleTitle: 'Past Cause / Physical Clue',
        pattern: '[Past State/Clue] + because + Subject + had been + V-ing',
        explanation:
          'Explains why someone or something looked tired, messy, or breathless at a past time.',
        examples: [
          'The kitchen smelled amazing because Dad had been baking cinnamon bread.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Recognizing "had been + -ing" in stories when duration meets a past event.',
        explanation:
          'Look for "had been + -ing + for..." paired with a past sentence like "when he arrived".',
        keyRules: [
          'Keep "had been" before V-ing for all subjects.',
          'Look for "for" + time before a past event.',
        ],
        examples: [
          'She had been practicing for an hour when her friend called.',
        ],
      },
      Intermediate: {
        focus: 'Past Continuous vs Past Perfect Continuous and stative limits.',
        explanation:
          'If you omit duration ("She was practicing when I called"), Past Continuous is natural. As soon as you measure duration leading up to that call ("for two hours"), switch to Past Perfect Continuous ("She had been practicing for two hours"). Keep stative verbs in Past Perfect Simple.',
        keyRules: [
          'Duration ("for / since") + past anchor -> Past Perfect Continuous (for active verbs).',
          'No continuous form for stative verbs ("had owned", not "had been owning").',
        ],
        examples: [
          'They had been renovating the café since March before opening in July.',
          'How long had you lived there before moving? (or: had you been living)',
        ],
      },
      Advanced: {
        focus: 'Reported speech backshift of Present Perfect Continuous and completed-quantity contrasts.',
        explanation:
          'When reporting "I have been looking for you", shift into Past Perfect Continuous ("She said she had been looking for me"). Remember that mentioning an exact completed count forces Past Perfect Simple even when "for" or "before" appears ("He had drafted ten pages before lunch" vs "He had been drafting the proposal all morning").',
        keyRules: [
          'Use Past Perfect Simple for numbered completions before a past anchor.',
          'Backshift both Past Continuous and Present Perfect Continuous to Past Perfect Continuous in reported speech.',
        ],
        examples: [
          'By the end of the shift, the team had been troubleshooting the server for nearly six hours.',
          'She told the reporter that researchers had been tracking the glacier since 2014.',
        ],
      },
    },
    examples: ['had been waiting', 'hadn’t been feeling well', 'How long had they been driving?'],
    exampleSentences: [
      {
        english: 'We had been hiking for three hours before we spotted the mountain hut.',
        sentenceType: 'affirmative',
        usageContext: 'Duration up to a past milestone',
        highlightFocus: 'had been hiking for three hours',
        whyCorrect: 'Emphasizes continuous exertion prior to spotting the hut.',
      },
      {
        english: 'His knees were covered in sawdust because he had been building bookshelves all morning.',
        sentenceType: 'affirmative',
        usageContext: 'Past physical evidence explained by prior continuous activity',
        highlightFocus: 'had been building',
        whyCorrect: 'Explains the past visible state ("were covered in sawdust").',
      },
      {
        english: 'They hadn’t been communicating well before the new coordinator stepped in.',
        sentenceType: 'negative',
        usageContext: 'Negative ongoing pattern preceding a past change',
        highlightFocus: 'hadn’t been communicating',
        whyCorrect: 'Smoothly captures an ongoing past issue resolved later.',
      },
      {
        english: 'How long had the printer been jamming before anyone reported it?',
        sentenceType: 'interrogative',
        usageContext: 'WH-question measuring prior duration',
        highlightFocus: 'had the printer been jamming',
        whyCorrect: 'Inverts "had" before subject while keeping "been + V-ing" after.',
      },
    ],
    realLifeUsage: [
      'Giving vivid background in essays, reports, and storytelling ("She had been training for months when...").',
      'Explaining past delays or mistakes clearly ("We hadn’t been tracking that metric until Q3").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Past Continuous vs Past Perfect Continuous',
        differenceSummary:
          'Past Continuous captures a snapshot in progress ("At 5 PM, he was running"); Past Perfect Continuous measures the elapsed time BEFORE that snapshot ("At 5 PM, he had been running for 40 minutes").',
        contrastExampleA: 'When the referee blew the whistle, players were catching their breath.',
        contrastExampleB: 'When the whistle blew, the teams had been playing in heat for ninety minutes.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'They were waiting at the gate for two hours when the flight finally boarded.',
        correct: 'They had been waiting at the gate for two hours when the flight finally boarded.',
        why: 'Measured duration ("for two hours") leading up to a past event requires Past Perfect Continuous.',
      },
      {
        incorrect: 'She had been having that bicycle for five years before selling it.',
        correct: 'She had had that bicycle for five years before selling it.',
        why: '"Have" meaning ownership is stative and must use Past Perfect Simple.',
      },
    ],
    guidedPractice: [
      {
        id: 'm12_t08_gp1',
        instruction: 'Complete with Past Perfect Continuous.',
        prompt: 'The streets were flooded yesterday because it ___ (rain) nonstop for twelve hours.',
        modelAnswer: 'The streets were flooded yesterday because it had been raining nonstop for twelve hours.',
      },
      {
        id: 'm12_t08_gp2',
        instruction: 'Choose Simple or Continuous before a numbered result.',
        prompt: 'By 5 PM, the volunteers (had packed / had been packing) eighty food boxes.',
        modelAnswer: 'By 5 PM, the volunteers had packed eighty food boxes. (completed count)',
      },
    ],
    interactiveExercises: [
      {
        id: 'm12_t08_ex1',
        type: 'multiple_choice',
        prompt: 'Choose the best tense: "Maya was exhausted at dinner because she ___ since seven in the morning."',
        options: [
          'was working',
          'has been working',
          'had been working',
          'is working',
        ],
        correctAnswer: 'had been working',
        hint: 'Look at the past state ("was exhausted") + duration up to that moment ("since seven").',
        explanation: 'Prior continuous exertion before a past moment uses Past Perfect Continuous.',
      },
      {
        id: 'm12_t08_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the stative verb error: "He had been knowing the truth long before the meeting."',
        correctAnswer: 'He had known the truth long before the meeting.',
        hint: '"Know" cannot take continuous "-ing".',
        explanation: 'Stative verbs drop back to Past Perfect Simple ("had known").',
      },
      {
        id: 'm12_t08_ex3',
        type: 'fill_in_blank',
        prompt: 'Complete the question: "How long ___ you ___ studying English before you moved to London?"',
        correctAnswer: 'had / been',
        acceptableAnswers: ['had, been'],
        hint: 'Fill the two auxiliary words splitting around "you".',
        explanation: '"How long had you been studying..." is the exact WH-question frame.',
      },
    ],
    quiz: [
      {
        id: 'm12_t08_q1',
        question: 'Which sentence correctly uses Past Perfect Continuous?',
        options: [
          'I had been reading three chapters before bed last night.',
          'I had been reading for an hour when the power went out.',
          'She was driving for five hours before she stopped for gas.',
          'They had been owning the bookstore for twenty years.',
        ],
        correctIndex: 1,
        explanation: 'Active duration ("for an hour") up to a past interruption ("when the power went out") fits Past Perfect Continuous.',
      },
      {
        id: 'm12_t08_q2',
        question: 'When backshifting "I have been waiting here for ages" after "He told me...", which verb form is accurate?',
        options: [
          'He told me he is waiting there for ages.',
          'He told me he had been waiting there for ages.',
          'He told me he was wait there for ages.',
          'He told me he has been waiting there for ages.',
        ],
        correctIndex: 1,
        explanation: 'Present Perfect Continuous shifts cleanly to Past Perfect Continuous in reported speech.',
      },
    ],
    summary:
      'Past Perfect Continuous (had + been + V-ing) shows how long an active process had been unfolding—or explains visible evidence—up to a past point, while numbered totals and stative verbs use Past Perfect Simple.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m12_t09',
    title: 'Future Simple',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Form affirmative, negative, and question sentences in Future Simple using will / won’t + V1 and compare with "be going to + V1".',
      'Distinguish spontaneous decisions, promises, offers, and neutral predictions ("will") from prior intentions and visual-evidence predictions ("be going to").',
      'Avoid using "will" inside future time and if-condition clauses ("When she arrives...", not "When she will arrive").',
    ],
    introduction:
      'Talking about tomorrow in English means choosing cleanly between "will" for instant decisions, promises, and forecasts, and "be going to" for plans already in your pocket.',
    definition:
      'The Future Simple tense expresses predictions, spontaneous decisions, promises, offers, and future intentions, primarily formed with "will + base verb (V1)" alongside "be going to + V1".',
    detailedEnglishExplanation:
      'With "will", use the same base verb V1 for every subject ("I will call", "She will help", negative "won’t + V1", question "Will + Subject + V1?"). Use "will" for (1) on-the-spot decisions made right while speaking ("The phone’s ringing—I’ll get it"), (2) promises, offers, and polite requests ("I won’t tell anyone", "Will you open the window?"), and (3) general beliefs or opinions about the future ("I think they will win"). Use "am/is/are going to + V1" for plans already decided BEFORE speaking ("We’re going to paint the study next weekend") and predictions backed by present physical evidence ("Look at those dark clouds—it’s going to rain!").',
    tenseFormula: {
      affirmative: 'Subject + will (’ll) + V1 + Object   |   Subject + am/is/are going to + V1',
      negative: 'Subject + will not (won’t) + V1 + Object   |   Subject + am/is/are + not going to + V1',
      interrogative: 'Will + Subject + V1 + Object?   |   Am/Is/Are + Subject + going to + V1?',
      whQuestion: 'WH-Word + will + Subject + V1 + Object?',
      timeExpressions: ['tomorrow', 'next week', 'soon', 'tonight', 'in two days', 'later', 'someday'],
      comparisonNote:
        '"Will" expresses spontaneous decisions, promises, and opinion predictions ("I’ll help you!"); "be going to" expresses prior plans and visible-evidence predictions ("I’m going to study medicine").',
    },
    rulesAndStructures: [
      {
        ruleTitle: 'Never "to" or "-s" After Will',
        pattern: 'Subject + will / won’t + plain V1',
        explanation:
          'Modal "will" is invariant for all persons and always takes a bare infinitive without "to" or "-s".',
        examples: [
          'She will arrive at noon. (NOT: wills / will to arrive)',
          'They won’t forget your message.',
        ],
      },
      {
        ruleTitle: 'Present Tense Inside Future Time Clauses',
        pattern: 'When / Before / After / If + Present Simple + , + Subject + will + V1',
        explanation:
          'Use Present Simple—not "will"—inside subordinate time and first-conditional clauses.',
        examples: [
          'When you reach the lobby, I will meet you by the desk.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Forming will / won’t + V1 cleanly without adding "to".',
        explanation:
          'Contract "I’ll", "she’ll", "won’t" naturally in speech, and invert "Will..." ahead of the subject for questions.',
        keyRules: [
          'Pronounce and spell negative "won’t" (= will not), not "willn’t".',
          'Always use plain base verb after "will" and "going to".',
        ],
        examples: [
          'I’ll carry that heavy box for you.',
          'Will you join us for lunch tomorrow?',
        ],
      },
      Intermediate: {
        focus: 'Choosing accurately among "will", "be going to", and Present Continuous for the future.',
        explanation:
          'Compare all three natural future options: spontaneous offer -> "will" ("I’ll drive you!"); prior personal intention -> "going to" ("I’m going to clean the garage Saturday"); booked appointment with someone -> Present Continuous ("I’m seeing Dr. Chen at 2 PM tomorrow").',
        keyRules: [
          'Use "going to" when present visual clues predict an outcome ("That stack is going to fall!").',
          'Never put "will" right after "when", "until", "as soon as", or "if" in standard time/condition clauses.',
        ],
        examples: [
          'I’m going to take a photography class next month. (prior decision)',
          'Watch out—that cup is going to tip over! (present evidence)',
        ],
      },
      Advanced: {
        focus: '"Shall" offers, epistemic "will" for current certainty, and "will" in noun clauses.',
        explanation:
          'Notice one subtle exception to the "no will after if/when" rule: when "if" or "when" introduces a NOUN clause (not a condition or time adverb), "will" IS valid ("I don’t know when the shipment will arrive"; "Ask if Maya will join us"). Also use "Shall I / Shall we...?" for polite British/formal suggestions and "will" for characteristic present behavior ("Oil will float on water").',
        keyRules: [
          'Allow "will" inside indirect WH/if noun clauses ("I wonder when it will start").',
          'Use "Shall I/we...?" exclusively for polite offers and joint suggestions, not ordinary predictions.',
        ],
        examples: [
          'Shall we review the agenda before calling the client?',
          'Nobody knows when the new bridge will open to traffic.',
        ],
      },
    },
    examples: ['I’ll help you.', 'She won’t be late.', 'Will it rain tomorrow?', 'I’m going to learn Korean.'],
    exampleSentences: [
      {
        english: 'Wait a second—I will grab my coat and walk with you.',
        sentenceType: 'affirmative',
        usageContext: 'Spontaneous decision made at the moment of speaking',
        highlightFocus: 'will grab',
        whyCorrect: 'Decided right now in response to the situation, so "will" fits naturally.',
      },
      {
        english: 'We are going to repaint the kitchen this weekend; we already bought the paint.',
        sentenceType: 'affirmative',
        usageContext: 'Prior intention with preparation already made',
        highlightFocus: 'are going to repaint',
        whyCorrect: 'Buying the paint proves the plan existed before speaking.',
      },
      {
        english: 'The courier won’t leave the parcel unless someone signs at the door.',
        sentenceType: 'negative',
        usageContext: 'Negative future rule paired with Present Simple after "unless"',
        highlightFocus: 'won’t leave ... unless someone signs',
        whyCorrect: 'Main clause uses "won’t", while condition clause stays Present Simple ("signs").',
      },
      {
        english: 'When will the museum announce next season’s exhibition dates?',
        sentenceType: 'interrogative',
        usageContext: 'WH-question in Future Simple',
        highlightFocus: 'will the museum announce',
        whyCorrect: 'Inverts "will" ahead of subject with base verb "announce".',
      },
    ],
    realLifeUsage: [
      'Making instant offers and promises in chat ("I’ll send the link in five minutes!").',
      'Sharing weekend plans ("We’re going to visit the botanical garden") vs predictions.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Will vs Be Going To',
        differenceSummary:
          'Use "will" for instant decisions, promises, and opinions; use "be going to" for already-made intentions and predictions with visible clues.',
        contrastExampleA: 'Oh, we’re out of milk—I’ll walk to the corner store. (instant decision)',
        contrastExampleB: 'I’m going to pick up groceries after work; it’s on my list. (prior plan)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Call me when you will reach the airport.',
        correct: 'Call me when you reach the airport.',
        why: 'Use Present Simple ("reach"), not "will", inside future time clauses starting with "when".',
      },
      {
        incorrect: 'She will to join the team next Monday.',
        correct: 'She will join the team next Monday.',
        why: 'Modal "will" is followed directly by the base verb without "to".',
      },
    ],
    guidedPractice: [
      {
        id: 'm12_t09_gp1',
        instruction: 'Choose "will" or "am going to".',
        prompt: 'A: My suitcase zipper just broke!  B: Don’t worry—I (will / am going to) lend you my duffel bag.',
        modelAnswer: 'I will lend you my duffel bag. (spontaneous offer made on the spot)',
      },
      {
        id: 'm12_t09_gp2',
        instruction: 'Fix the time clause.',
        prompt: 'We will celebrate as soon as the results will come out.',
        modelAnswer: 'We will celebrate as soon as the results come out.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm12_t09_ex1',
        type: 'multiple_choice',
        prompt: 'Look at that cyclist wobbling near the puddle! "Watch out—he ___ fall!"',
        options: ['will to', 'is going to', 'falls', 'shall'],
        correctAnswer: 'is going to',
        hint: 'There is immediate visible evidence right in front of you.',
        explanation: 'Predictions backed by clear present evidence use "be going to".',
      },
      {
        id: 'm12_t09_ex2',
        type: 'sentence_correction',
        prompt: 'Correct the future time clause: "I will lock the office before I will leave tonight."',
        correctAnswer: 'I will lock the office before I leave tonight.',
        hint: 'Drop "will" inside the "before" time clause.',
        explanation: 'Use Present Simple "leave" inside future time clauses.',
      },
      {
        id: 'm12_t09_ex3',
        type: 'fill_in_blank',
        prompt: 'Complete with the negative contraction of "will": "Don’t worry, I ___ forget your birthday."',
        correctAnswer: 'won’t',
        acceptableAnswers: ["won't", 'will not'],
        hint: 'Standard contraction of "will not".',
        explanation: '"Won’t" expresses a sincere future promise.',
      },
    ],
    quiz: [
      {
        id: 'm12_t09_q1',
        question: 'In which sentence is "will" after "when" actually GRAMMATICAL?',
        options: [
          'Text me when the bus will arrive.',
          'We will eat when dinner will be ready.',
          'I am not sure when the parcel will arrive.',
          'When she will call, pass the phone to me.',
        ],
        correctIndex: 2,
        explanation: 'After "I am not sure...", "when the parcel will arrive" is an indirect WH-noun clause, not a time adverbial.',
      },
      {
        id: 'm12_t09_q2',
        question: 'Which sentence expresses a spontaneous decision made right while speaking?',
        options: [
          'I am going to start swimming next week; I bought goggles yesterday.',
          'Look—the coffee pot is overflowing! I’ll turn off the burner.',
          'We are flying to Montreal on June 10.',
          'The museum opens at ten tomorrow.',
        ],
        correctIndex: 1,
        explanation: 'Instant reaction to a live situation takes "will" ("I’ll turn off...").',
      },
    ],
    summary:
      'Future Simple uses will/won’t + V1 for spontaneous decisions, promises, and forecasts, while "be going to + V1" expresses prior plans and visible-evidence predictions—keeping Present Simple inside future time/if clauses.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m12_t10',
    title: 'Future Continuous',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Form Future Continuous accurately with will + be + V-ing across statements, negatives, and questions.',
      'Describe actions that will be in progress at a specific moment in the future.',
      'Use Future Continuous politely to ask about someone’s existing plans without pressuring them.',
    ],
    introduction:
      'Think about what you will be in the middle of doing at this time tomorrow—maybe sitting on a flight or presenting in a meeting. Future Continuous puts you right inside that future moment.',
    definition:
      'The Future Continuous (Future Progressive) tense expresses an action that will be in progress at a particular time in the future, or politely inquires about someone’s routine future plans.',
    detailedEnglishExplanation:
      'Build Future Continuous with will + be + V-ing ("This time next week, we will be hiking in the Alps"). In questions, invert only "will" before the subject ("Will you be using the projector at three?"). Beyond timing snapshots, Future Continuous is a secret weapon for politeness: asking "Will you be driving past the post office?" sounds far gentler than "Will you drive me?" because it simply asks about their existing route rather than demanding a favor. As with all continuous tenses, keep stative verbs ("know", "own") in Future Simple.',
    tenseFormula: {
      affirmative: 'Subject + will (’ll) + be + V-ing + Object',
      negative: 'Subject + will not (won’t) + be + V-ing + Object',
      interrogative: 'Will + Subject + be + V-ing + Object?',
      whQuestion: 'WH-Word + will + Subject + be + V-ing + Object?',
      timeExpressions: ['this time tomorrow', 'at 3 PM next Friday', 'in an hour', 'all morning tomorrow', 'when you arrive'],
      comparisonNote:
        'Future Simple marks a whole future action ("I will write the summary tomorrow"); Future Continuous shows the action still mid-way at a future point ("At 10 AM tomorrow, I will be writing the summary").',
    },
    rulesAndStructures: [
      {
        ruleTitle: 'Standard Future Progressive Pattern',
        pattern: 'will / won’t + be + V-ing',
        explanation:
          'Never insert "to" or drop "be" between "will" and the "-ing" verb.',
        examples: [
          'She will be flying over Greenland at midnight.',
          'They won’t be working from the office on Friday.',
        ],
      },
      {
        ruleTitle: 'Polite Non-Intrusive Inquiries',
        pattern: 'Will you be + V-ing + ...?',
        explanation:
          'Sounds neutral and considerate because it asks about plans already expected to happen.',
        examples: ['Will you be stopping by the pharmacy on your way home?'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Talking about what you will be doing at a set time tomorrow.',
        explanation:
          'Put "will be + -ing" together with "this time tomorrow" or "at 8 PM tonight".',
        keyRules: [
          'Always include "be" after "will" before V-ing.',
          'Invert only "Will" in questions ("Will they be staying?").',
        ],
        examples: [
          'Tomorrow at noon, I’ll be eating lunch with my cousin.',
          'He will be sleeping when you call after eleven.',
        ],
      },
      Intermediate: {
        focus: 'Interrupted future background and polite plan questions.',
        explanation:
          'Combine Future Continuous with "when + Present Simple" for an action already underway when something else occurs ("When your flight lands, I’ll be waiting near Gate B"). Use Future Continuous questions to sound naturally polite.',
        keyRules: [
          'Keep "when + Present Simple" inside the time clause.',
          'Use "Will you be + V-ing?" for tactful inquiries about schedules.',
        ],
        examples: [
          'When you wake up tomorrow, we will already be landing in Rome.',
          'Will you be needing the conference room after three?',
        ],
      },
      Advanced: {
        focus: 'Expected natural course of events and present-moment supposition ("will be wondering").',
        explanation:
          'Speakers often use Future Continuous to predict what someone is probably doing right now ("Don’t call Maya—she’ll be putting the kids to bed") or to state routine developments gently without sounding demanding ("We will be reviewing applications throughout April").',
        keyRules: [
          'Recognize epistemic "will be + V-ing" for confident guesses about the present moment.',
          'Use Future Continuous in business updates to convey smooth, scheduled continuity.',
        ],
        examples: [
          'I imagine you’ll be wondering why the meeting moved rooms.',
          'Our support team will be monitoring the launch throughout the weekend.',
        ],
      },
    },
    examples: ['will be waiting', 'won’t be attending', 'Will you be joining us?', 'This time tomorrow, I’ll be resting.'],
    exampleSentences: [
      {
        english: 'This time next Saturday, we will be sailing across the bay.',
        sentenceType: 'affirmative',
        usageContext: 'Action in progress at a specific future moment',
        highlightFocus: 'will be sailing',
        whyCorrect: 'Captures mid-activity state at a future reference point.',
      },
      {
        english: 'The main gallery won’t be hosting tours while the lighting crew works.',
        sentenceType: 'negative',
        usageContext: 'Negative ongoing arrangement in the future',
        highlightFocus: 'won’t be hosting',
        whyCorrect: 'Combines "won’t + be + V-ing" cleanly with a Present Simple "while" clause.',
      },
      {
        english: 'Will you be passing the post office on your walk back?',
        sentenceType: 'interrogative',
        usageContext: 'Polite indirect inquiry about someone’s plans',
        highlightFocus: 'Will you be passing',
        whyCorrect: 'Avoids sounding pushy by asking about an existing route.',
      },
      {
        english: 'Where will your team be staying during the Madrid summit?',
        sentenceType: 'interrogative',
        usageContext: 'WH-question about future ongoing arrangements',
        highlightFocus: 'will your team be staying',
        whyCorrect: 'Splits "will" and "be staying" smoothly around "your team".',
      },
    ],
    realLifeUsage: [
      'Asking colleagues politely before borrowing equipment ("Will you be using the scanner this afternoon?").',
      'Coordinating airport pickups ("I’ll be standing outside Arrivals with a blue sign").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Future Simple Question vs Future Continuous Polite Question',
        differenceSummary:
          '"Will you lend me your car?" sounds like a direct request/demand; "Will you be using your car tonight?" gently checks availability first.',
        contrastExampleA: 'Will you take notes at the meeting? (request/assignment)',
        contrastExampleB: 'Will you be attending the meeting tomorrow? (polite inquiry about plans)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'At 9 PM tonight, I will watching the documentary.',
        correct: 'At 9 PM tonight, I will be watching the documentary.',
        why: 'Never drop "be" between "will" and "-ing".',
      },
      {
        incorrect: 'Tomorrow evening, we will be having two suitcases.',
        correct: 'Tomorrow evening, we will have two suitcases.',
        why: 'Ownership "have" is stative and stays in Future Simple (unlike active "having dinner").',
      },
    ],
    guidedPractice: [
      {
        id: 'm12_t10_gp1',
        instruction: 'Complete with Future Continuous.',
        prompt: 'Don’t phone at 7:00—I ___ (cook) dinner then.',
        modelAnswer: 'I will be cooking dinner then.',
      },
      {
        id: 'm12_t10_gp2',
        instruction: 'Turn into a polite Future Continuous question.',
        prompt: 'Check if your neighbor plans to go to the supermarket today.',
        modelAnswer: 'Will you be going to the supermarket today?',
      },
    ],
    interactiveExercises: [
      {
        id: 'm12_t10_ex1',
        type: 'fill_in_blank',
        prompt: 'Complete: "This time next month, Elena ___ (live) in Copenhagen."',
        correctAnswer: 'will be living',
        hint: 'Use Future Continuous: will + be + V-ing.',
        explanation: 'Describes an ongoing state at a set future time.',
      },
      {
        id: 'm12_t10_ex2',
        type: 'multiple_choice',
        prompt: 'Which question is the most polite, non-demanding way to check if a coworker needs the printer?',
        options: [
          'Do you using the printer later?',
          'Will you be using the printer this afternoon?',
          'Will you using the printer later?',
          'Are you going use the printer?',
        ],
        correctAnswer: 'Will you be using the printer this afternoon?',
        hint: 'Look for accurate "Will + Subject + be + V-ing?" syntax.',
        explanation: 'Future Continuous questions gently check existing plans.',
      },
      {
        id: 'm12_t10_ex3',
        type: 'sentence_correction',
        prompt: 'Fix the verb error: "When your train arrives, I will waiting by the clock tower."',
        correctAnswer: 'When your train arrives, I will be waiting by the clock tower.',
        hint: 'One essential auxiliary word is missing between "will" and "waiting".',
        explanation: 'Future Continuous requires "be" before V-ing.',
      },
    ],
    quiz: [
      {
        id: 'm12_t10_q1',
        question: 'Which sentence correctly combines Future Continuous with a time clause?',
        options: [
          'When you will get home, the kids will be sleeping.',
          'When you get home, the kids will sleeping.',
          'When you get home, the kids will be sleeping.',
          'When you got home, the kids will be sleeping.',
        ],
        correctIndex: 2,
        explanation: 'Use Present Simple ("get") in the "when" clause and "will be sleeping" in the main clause.',
      },
      {
        id: 'm12_t10_q2',
        question: 'Why might a speaker say "She’ll be boarding her flight right now"?',
        options: [
          'To describe a past habit',
          'To make a confident guess about what is happening at the current moment',
          'To issue an urgent command',
          'To complain about a mistake',
        ],
        correctIndex: 1,
        explanation: 'Future Continuous also expresses likely current ongoing actions.',
      },
    ],
    summary:
      'Future Continuous (will + be + V-ing) describes actions unfolding at a future moment and creates polite, low-pressure questions about others’ upcoming plans.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m12_t11',
    title: 'Future Perfect',
    difficultyLevel: 'Advanced',
    cefrReference: 'C1-C2',
    estimatedStudyTimeMinutes: 15,
    learningObjectives: [
      'Form Future Perfect accurately with will + have + past participle (V3).',
      'Describe actions that will already be finished BEFORE a future deadline or milestone ("by Friday", "by the time...").',
      'Contrast Future Perfect Simple (completed by a deadline) against Future Continuous (still in progress at that time).',
    ],
    introduction:
      'Deadlines look forward and backward at the same time: you stand in the future—say, Friday at 5 PM—and look back at everything already finished by that hour: "By Friday, I will have submitted the manuscript."',
    definition:
      'The Future Perfect tense expresses an action or milestone that will be completed BEFORE a stated future time or before another future event occurs.',
    detailedEnglishExplanation:
      'Build Future Perfect with will + have + V3 for every subject—even he, she, and it ("She will have finished", NEVER "She will has finished"!). Pair it naturally with "by" phrases ("by noon", "by next June", "by the end of the decade") or "by the time / before + Present Simple" ("By the time you arrive, we will have cleaned the kitchen"). Remember the contrast with Future Continuous: at 5:00 PM, "I will be writing the report" means still mid-draft; "I will have written the report" means it is already completed before 5:00 PM.',
    tenseFormula: {
      affirmative: 'Subject + will (’ll) + have + V3 + Object',
      negative: 'Subject + will not (won’t) + have + V3 + Object',
      interrogative: 'Will + Subject + have + V3 + Object?',
      whQuestion: 'WH-Word + will + Subject + have + V3 + Object?',
      timeExpressions: ['by tomorrow', 'by 5 PM', 'by next year', 'by the time (+ Present Simple)', 'before Friday', 'within ten years'],
      comparisonNote:
        'Future Perfect looks backward from a future deadline at a COMPLETED result ("By Friday, we will have painted all three rooms"); Future Continuous views an action STILL IN PROGRESS at that point ("On Friday afternoon, we will be painting").',
    },
    rulesAndStructures: [
      {
        ruleTitle: 'Always "will have + V3" (Never "will has")',
        pattern: 'Subject + will / won’t + have + V3',
        explanation:
          'Because "have" follows modal "will", it never changes to "has"—even for he, she, or it.',
        examples: [
          'Elena will have graduated by next June.',
          'The parcel won’t have arrived before noon.',
        ],
      },
      {
        ruleTitle: '"By the time" Clause Rule',
        pattern: 'By the time + [Present Simple] + , + Subject + will have + V3',
        explanation:
          'Never put "will" inside the "by the time" clause—use Present Simple there and Future Perfect in the main clause.',
        examples: [
          'By the time the guests step inside, the candles will have melted halfway.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Deadline statements starting with "By..." ("By tomorrow, I will have finished").',
        explanation:
          'Use "will have + V3" whenever "by + future time" means "on or before that deadline".',
        keyRules: [
          'Use "will have" (not "will has") for all subjects.',
          'Always follow "have" with V3 ("written", "finished", "arrived").',
        ],
        examples: [
          'By six o’clock, everyone will have left the building.',
          'We will have finished dinner before the movie starts.',
        ],
      },
      Intermediate: {
        focus: 'Distinguishing "by" (before or at) vs "until" (continuing up to) and "by the time".',
        explanation:
          'Use "by Friday" with single-completion Future Perfect actions ("We will have booked the hall by Friday"); use "until Friday" for ongoing states ("We won’t know until Friday").',
        keyRules: [
          'Pair "by + deadline" with Future Perfect.',
          'Keep Present Simple inside "by the time / before" subordinate clauses.',
        ],
        examples: [
          'Will you have reviewed the contract by Monday morning?',
          'By the time the train reaches York, the sun will have set.',
        ],
      },
      Advanced: {
        focus: 'Milestone projections in academic/business writing and present-deduction "will have + V3".',
        explanation:
          'Beyond deadlines, "will have + V3" expresses confident logical deduction about something that has ALREADY happened before now ("You’ll have noticed the stairs are freshly painted"; "They will have landed in Oslo an hour ago").',
        keyRules: [
          'Use Future Perfect in executive forecasts ("By Q4, solar output will have doubled").',
          'Recognize epistemic "will have + V3" meaning "I am certain this already happened".',
        ],
        examples: [
          'As you will have seen from the memo, enrollment rose 14% this term.',
          'By 2030, the city will have replaced every diesel bus with electric coaches.',
        ],
      },
    },
    examples: ['will have finished', 'won’t have arrived', 'Will she have left?', 'By May, I will have saved enough.'],
    exampleSentences: [
      {
        english: 'By the end of this course, you will have mastered all twelve English tenses.',
        sentenceType: 'affirmative',
        usageContext: 'Completion achieved before a future milestone',
        highlightFocus: 'will have mastered',
        whyCorrect: '"By the end of this course" sets the future deadline looking back at completion.',
      },
      {
        english: 'The courier won’t have delivered the parcel before our office closes at five.',
        sentenceType: 'negative',
        usageContext: 'Action expected NOT to complete before a future time',
        highlightFocus: 'won’t have delivered',
        whyCorrect: 'Pairs "won’t have + V3" cleanly with Present Simple "closes".',
      },
      {
        english: 'Will the repair crew have restored power by eight tonight?',
        sentenceType: 'interrogative',
        usageContext: 'Yes/No question about deadline completion',
        highlightFocus: 'Will the repair crew have restored',
        whyCorrect: 'Inverts only "Will" ahead of the subject.',
      },
      {
        english: 'As you will have noticed, the main staircase is closed for painting today.',
        sentenceType: 'affirmative',
        usageContext: 'Confident deduction about what the listener already saw',
        highlightFocus: 'will have noticed',
        whyCorrect: 'Epistemic Future Perfect politely assumes prior awareness.',
      },
    ],
    realLifeUsage: [
      'Setting clear project commitments ("We will have tested all modules by Thursday").',
      'Writing IELTS Task 1 future projection graphs ("By 2040, consumption will have reached...").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Future Perfect vs Future Continuous',
        differenceSummary:
          'Future Perfect means COMPLETED before the deadline; Future Continuous means IN PROGRESS at that moment.',
        contrastExampleA: 'At 6 PM, I will have cooked dinner. (dinner is ready on the table)',
        contrastExampleB: 'At 6 PM, I will be cooking dinner. (still chopping/stirring at 6 PM)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'She will has finished her thesis by September.',
        correct: 'She will have finished her thesis by September.',
        why: 'Always use base "have" (never "has") after "will".',
      },
      {
        incorrect: 'By the time we will arrive, the concert will have started.',
        correct: 'By the time we arrive, the concert will have started.',
        why: 'Use Present Simple ("arrive") inside the "by the time" clause.',
      },
    ],
    guidedPractice: [
      {
        id: 'm12_t11_gp1',
        instruction: 'Complete with Future Perfect.',
        prompt: 'By next Friday, Liam ___ (read) all three novels on the reading list.',
        modelAnswer: 'By next Friday, Liam will have read all three novels on the reading list.',
      },
      {
        id: 'm12_t11_gp2',
        instruction: 'Pick "Future Continuous" or "Future Perfect".',
        prompt: 'Don’t come at 2 PM—we (will be painting / will have painted) the hallway then, so the paint will still be wet!',
        modelAnswer: 'We will be painting the hallway then (in progress at 2 PM).',
      },
    ],
    interactiveExercises: [
      {
        id: 'm12_t11_ex1',
        type: 'multiple_choice',
        prompt: 'Choose the grammatical sentence:',
        options: [
          'By midnight, Maya will has landed in Toronto.',
          'By midnight, Maya will have landed in Toronto.',
          'By midnight, Maya will landed in Toronto.',
          'By midnight, Maya will be land in Toronto.',
        ],
        correctAnswer: 'By midnight, Maya will have landed in Toronto.',
        hint: 'Check "will + have + V3".',
        explanation: '"Will have landed" stays invariant for singular subjects.',
      },
      {
        id: 'm12_t11_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the time clause: "By the time you will finish this chapter, lunch will have arrived."',
        correctAnswer: 'By the time you finish this chapter, lunch will have arrived.',
        hint: 'Drop "will" inside the "By the time" clause.',
        explanation: 'Subordinate future time clauses use Present Simple ("finish").',
      },
      {
        id: 'm12_t11_ex3',
        type: 'fill_in_blank',
        prompt: 'Complete with Future Perfect of "spend": "By December, we ___ half our travel budget."',
        correctAnswer: 'will have spent',
        hint: 'Watch the irregular V3 of "spend".',
        explanation: '"Will have spent" marks expected completion by December.',
      },
    ],
    quiz: [
      {
        id: 'm12_t11_q1',
        question: 'Which marker strongly signals Future Perfect rather than Future Continuous?',
        options: [
          'at this exact moment tomorrow',
          'by the time the store opens',
          'right now',
          'all afternoon yesterday',
        ],
        correctIndex: 1,
        explanation: '"By the time..." establishes a deadline looking back at an already finished action.',
      },
      {
        id: 'm12_t11_q2',
        question: 'If a team says "By 4 PM, we will have upgraded twenty laptops," what is true at 4 PM?',
        options: [
          'They will start upgrading at 4 PM.',
          'All twenty upgrades will be finished by or before 4 PM.',
          'They will still be half-done at 4 PM.',
          'They upgraded them yesterday.',
        ],
        correctIndex: 1,
        explanation: 'Future Perfect guarantees completion prior to the stated future point.',
      },
    ],
    summary:
      'Future Perfect (will + have + V3) looks back from a future deadline ("by Friday", "by the time...") at an action already completed—always using invariant "have" after "will".',
  }),

  buildGrammarLesson({
    id: 'en_gram_m12_t12',
    title: 'Future Perfect Continuous',
    difficultyLevel: 'Advanced',
    cefrReference: 'C1-C2',
    estimatedStudyTimeMinutes: 15,
    learningObjectives: [
      'Form Future Perfect Continuous accurately using will + have + been + V-ing.',
      'Measure how long an ongoing activity will have been running up to a future milestone ("By May, I will have been living here for five years").',
      'Distinguish Future Perfect Continuous (ongoing duration) from Future Perfect Simple (completed quantity/stative states).',
    ],
    introduction:
      'Every time you look ahead to an anniversary or milestone and calculate how long something will have been going on ("By next June, she will have been teaching here for twenty years"), you are using English’s longest—yet cleanly structured—tense.',
    definition:
      'The Future Perfect Continuous tense expresses the accumulated duration of an ongoing activity continuing up to a specific point in the future.',
    detailedEnglishExplanation:
      'Build it step by step: Subject + will + have + been + V-ing. Like Future Perfect Simple, it anchors to a future milestone introduced by "by..." or "by the time..." ("By 6 PM, they will have been driving for eight hours"), AND it adds a duration phrase ("for ten years", "for three hours"). Remember two strict boundaries: (1) Always keep stative verbs ("know", "be", "own", "have") in Future Perfect Simple ("By May, we will have known each other for ten years", NOT "will have been knowing"). (2) Whenever you highlight a finished count ("written four chapters"), switch to Future Perfect Simple.',
    tenseFormula: {
      affirmative: 'Subject + will (’ll) + have + been + V-ing + Object',
      negative: 'Subject + will not (won’t) + have + been + V-ing + Object',
      interrogative: 'Will + Subject + have + been + V-ing + Object?',
      whQuestion: 'WH-Word + will + Subject + have + been + V-ing + Object?',
      timeExpressions: ['by next month... for two years', 'by 5 PM... for six hours', 'by the time (+ Present Simple)... for'],
      comparisonNote:
        'Future Perfect Continuous focuses on continuous elapsed duration up to a future point ("By midnight, I will have been studying for four hours"); Future Perfect Simple focuses on completed count or stative states ("By midnight, I will have reviewed four chapters").',
    },
    rulesAndStructures: [
      {
        ruleTitle: 'Two-Anchor Structure (Future Milestone + Elapsed Duration)',
        pattern: 'By [Future Point] + , + Subject + will have been + V-ing + for [Duration]',
        explanation:
          'Future Perfect Continuous almost always combines a future reference anchor ("by + time") with a duration length ("for...").',
        examples: [
          'By the end of August, Dr. Nair will have been researching marine reefs for fifteen years.',
        ],
      },
      {
        ruleTitle: 'Stative & Completed-Count Boundary',
        pattern: 'Stative / Exact Count -> will have + V3   |   Active Ongoing Duration -> will have been + V-ing',
        explanation:
          'Never attach "-ing" to stative verbs or when counting finished items.',
        examples: [
          'By 2028, I will have owned this shop for a decade. (stative)',
          'By 2028, I will have been running this shop for a decade. (active)',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Recognizing the four-part verb chain ("will have been + -ing") at anniversaries.',
        explanation:
          'Look for "By [future date], ... will have been -ing for [length of time]" when someone celebrates an upcoming work or study milestone.',
        keyRules: [
          'Keep all four parts: will + have + been + V-ing.',
          'Never change "have" to "has".',
        ],
        examples: [
          'By next Friday, we will have been practicing for two weeks.',
        ],
      },
      Intermediate: {
        focus: 'Pairing "by the time + Present Simple" and avoiding stative "-ing".',
        explanation:
          'Remember that "be", "know", "own", and "have" (possession) cannot use "will have been + -ing"—use "will have been / will have known / will have owned" instead.',
        keyRules: [
          'Check whether the verb is active ("working", "waiting") or stative ("knowing", "owning").',
          'Invert only "Will" at the front in questions ("Will she have been waiting long?").',
        ],
        examples: [
          'When you reach the cabin, we will have been waiting for an hour.',
          'By July, he will have known Leo for six years. (stative)',
        ],
      },
      Advanced: {
        focus: 'Future cause-and-effect fatigue/consequence and exact C1–C2 tense precision.',
        explanation:
          'Future Perfect Continuous often predicts exhaustion or immediate consequences at a future time ("You will be tired tomorrow evening because you will have been grading papers all afternoon"). Notice how switching cleanly between "will have been + V-ing" (process duration) and "will have + V3" (completed deliverable) showcases mastery in formal projections.',
        keyRules: [
          'Use Future Perfect Continuous to project accumulated effort explaining a future state.',
          'Avoid overusing this heavy tense outside genuine milestone-duration statements.',
        ],
        examples: [
          'By the time the satellite completes its orbit, engineers will have been monitoring telemetry nonstop for seventy-two hours.',
          'By retirement, she will have taught over three thousand students. (completed count -> Simple)',
        ],
      },
    },
    examples: ['will have been working', 'won’t have been waiting long', 'How long will you have been living here?'],
    exampleSentences: [
      {
        english: 'By next September, Priya will have been teaching biology at this college for ten years.',
        sentenceType: 'affirmative',
        usageContext: 'Work anniversary projecting ongoing duration',
        highlightFocus: 'will have been teaching ... for ten years',
        whyCorrect: 'Combines future anchor ("By next September") + elapsed duration ("for ten years").',
      },
      {
        english: 'When the ferry docks at seven, they won’t have been traveling for more than two hours.',
        sentenceType: 'negative',
        usageContext: 'Negative projected duration at arrival time',
        highlightFocus: 'won’t have been traveling',
        whyCorrect: 'Uses "won’t have been + V-ing" cleanly with Present Simple "docks".',
      },
      {
        english: 'How long will the orchestra have been rehearsing by the time opening night arrives?',
        sentenceType: 'interrogative',
        usageContext: '"How long" question targeting future elapsed duration',
        highlightFocus: 'will the orchestra have been rehearsing',
        whyCorrect: 'Inverts only "will" before the subject.',
      },
      {
        english: 'By Friday, we will have been testing the engine for six days, and we will have logged forty trials.',
        sentenceType: 'affirmative',
        usageContext: 'Paired contrast: continuous duration vs finished trial count',
        highlightFocus: 'will have been testing ... will have logged forty trials',
        whyCorrect: 'Duration takes Continuous; countable result takes Simple.',
      },
    ],
    realLifeUsage: [
      'Highlighting milestones in biographies, speeches, and anniversary notes.',
      'Projecting continuous operational strain or preparation in project plans.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Future Perfect Simple vs Future Perfect Continuous',
        differenceSummary:
          'Future Perfect Simple highlights completion/totals or stative duration ("will have finished ten pages"); Future Perfect Continuous highlights uninterrupted active duration ("will have been writing for three hours").',
        contrastExampleA: 'By 5 PM, he will have painted two bedrooms. (finished count)',
        contrastExampleB: 'By 5 PM, he will have been painting since eight in the morning. (elapsed effort)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'By next month, I will have been knowing Maya for five years.',
        correct: 'By next month, I will have known Maya for five years.',
        why: '"Know" is stative and must stay in Future Perfect Simple.',
      },
      {
        incorrect: 'Next year, she will has been working here a decade.',
        correct: 'By next year, she will have been working here for a decade.',
        why: 'Keep "have" (never "has") after "will", and include "By" + "for".',
      },
    ],
    guidedPractice: [
      {
        id: 'm12_t12_gp1',
        instruction: 'Complete with Future Perfect Continuous.',
        prompt: 'By 9 PM tonight, we ___ (watch) documentaries for three hours straight.',
        modelAnswer: 'By 9 PM tonight, we will have been watching documentaries for three hours straight.',
      },
      {
        id: 'm12_t12_gp2',
        instruction: 'Decide: Future Perfect Simple or Future Perfect Continuous?',
        prompt: 'By December, our company (will have had / will have been having) this warehouse for eight years.',
        modelAnswer: 'will have had (possession "have" is stative)',
      },
    ],
    interactiveExercises: [
      {
        id: 'm12_t12_ex1',
        type: 'multiple_choice',
        prompt: 'Choose the accurate completion: "By the time the train reaches Vienna, we ___ for eleven hours."',
        options: [
          'will be ride',
          'will have been riding',
          'will has been riding',
          'are riding',
        ],
        correctAnswer: 'will have been riding',
        hint: 'Match future point + duration ("for eleven hours") with Future Perfect Continuous.',
        explanation: '"Will have been riding" accurately measures elapsed activity up to arrival.',
      },
      {
        id: 'm12_t12_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the stative-verb mistake: "By 2030, they will have been owning the bookstore for forty years."',
        correctAnswer: 'By 2030, they will have owned the bookstore for forty years.',
        hint: '"Own" is a stative verb.',
        explanation: 'Use Future Perfect Simple "will have owned" for possession.',
      },
      {
        id: 'm12_t12_ex3',
        type: 'fill_in_blank',
        prompt: 'Complete the milestone projection: "By June, Leo ___ (study) architecture for four years."',
        correctAnswer: 'will have been studying',
        hint: 'Use all four parts: will + have + been + V-ing.',
        explanation: 'Active study over elapsed years up to June fits Future Perfect Continuous.',
      },
    ],
    quiz: [
      {
        id: 'm12_t12_q1',
        question: 'Which sentence MUST use Future Perfect Simple rather than Future Perfect Continuous?',
        options: [
          'By noon, she will have been gardening for three hours.',
          'By next week, I will have been training for two months.',
          'By 6 PM, the bakery will have sold two hundred loaves.',
          'By midnight, they will have been driving all evening.',
        ],
        correctIndex: 2,
        explanation: 'A countable finished result ("two hundred loaves") requires Future Perfect Simple.',
      },
      {
        id: 'm12_t12_q2',
        question: 'Which question accurately asks about future elapsed duration?',
        options: [
          'How long will you have been working here by October?',
          'How long have you been working here by October?',
          'How long will you had been working here by October?',
          'How long will you be worked here by October?',
        ],
        correctIndex: 0,
        explanation: '"Will you have been working..." correctly inverts "will" before the subject.',
      },
    ],
    summary:
      'Future Perfect Continuous (will + have + been + V-ing) measures how long an active ongoing process will have continued up to a future milestone, while stative verbs and completed counts remain in Future Perfect Simple.',
  }),
];
