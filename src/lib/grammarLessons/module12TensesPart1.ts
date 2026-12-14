import { AcademyLessonContentSchema } from '../../types/englishAcademy';
import { buildGrammarLesson } from './lessonBuilder';

export const MODULE_12_PART_1_LESSONS: AcademyLessonContentSchema[] = [
  buildGrammarLesson({
    id: 'en_gram_m12_t01',
    title: 'Present Simple',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 15,
    learningObjectives: [
      'Use Present Simple for daily habits, universal facts, permanent states, and fixed timetables.',
      'Form affirmative, negative, Yes/No, and WH-question sentences accurately with do/does.',
      'Apply third-person singular -s, -es, and -ies spelling rules cleanly.',
      'Contrast Present Simple routines against Present Continuous actions happening right now.',
    ],
    introduction:
      'Present Simple is the anchor tense of English. Whenever you talk about your daily routine, scientific facts, permanent jobs, or bus schedules, Present Simple carries the sentence.',
    definition:
      'The Present Simple tense expresses repeated habits, general truths, permanent situations, stative feelings, and scheduled future timetables.',
    detailedEnglishExplanation:
      'Use the base verb (V1) with I, you, we, and they ("We work here"). With he, she, and it, add -s ("She works"), -es after -ch/-sh/-s/-x/-z/-o ("He watches", "She goes"), or change consonant + y to -ies ("It flies"). For negatives and questions with action verbs, bring in auxiliary do/does and return the main verb to plain V1—never keep -s on the verb after does or doesn’t! For verb "to be" (am/is/are), invert "be" directly without do/does.',
    tenseFormula: {
      affirmative: 'Subject + V1 (add -s/-es/-ies for he/she/it) + Object/Complement',
      negative: 'Subject + do not (don’t) / does not (doesn’t) + V1 + Object',
      interrogative: 'Do / Does + Subject + V1 + Object?',
      whQuestion: 'WH-Word + do / does + Subject + V1 + Object?',
      timeExpressions: ['every day', 'always', 'usually', 'often', 'sometimes', 'rarely', 'never', 'on Mondays'],
      comparisonNote:
        'Present Simple describes habits, facts, and timetables ("I drink coffee daily"); Present Continuous describes actions in progress right now ("I am drinking coffee now").',
    },
    rulesAndStructures: [
      {
        ruleTitle: 'Third-Person Singular Spelling Rules (He / She / It)',
        pattern: 'V1 + -s  |  (-ch/-sh/-s/-x/-z/-o) + -es  |  (consonant + y -> -ies)',
        explanation:
          'Only third-person singular subjects add -s/-es in affirmative Present Simple statements.',
        examples: [
          'works, plays, stays (vowel + y keeps y)',
          'watches, washes, fixes, goes, studies, carries',
        ],
      },
      {
        ruleTitle: 'Do / Does Support in Negatives & Questions',
        pattern: 'doesn’t + V1   |   Does + Subject + V1?',
        explanation:
          'Once "does" or "doesn’t" enters the clause, drop "-s/-es" from the main verb completely.',
        examples: [
          'He doesn’t drive to work.',
          'Does the museum open at nine?',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Daily habits, "he/she/it + -s", and basic "don’t / doesn’t" forms.',
        explanation:
          'Remember: I/you/we/they take plain V1 and "don’t"; he/she/it take V1+s and "doesn’t".',
        keyRules: [
          'Add "-s/-es" for he/she/it only in positive sentences.',
          'Put frequency adverbs ("always", "often") before main verbs ("She always smiles"), but after "be" ("She is always kind").',
        ],
        examples: [
          'I wake up at 6:30 every weekday.',
          'Water freezes at zero degrees Celsius.',
        ],
      },
      Intermediate: {
        focus: 'Timetable future, stative verbs, and zero-conditional facts.',
        explanation:
          'Present Simple expresses fixed public schedules even in the future ("The flight departs at 7:15 tomorrow"). Stative verbs like know, believe, own, and seem normally stay in Present Simple rather than Continuous.',
        keyRules: [
          'Use Present Simple for official schedules (trains, classes, flights).',
          'Keep mental/possession stative verbs ("understand", "belong") in Present Simple.',
        ],
        examples: [
          'Our spring semester begins on March 4.',
          'This notebook belongs to Maya, not me.',
        ],
      },
      Advanced: {
        focus: 'Historic present in headlines/summaries and time/condition future substitution.',
        explanation:
          'In book reviews, film plots, sports commentary, and news headlines, Present Simple creates immediacy ("The hero enters the hall..."). In "when / as soon as / if / unless" clauses referring to the future, English mandates Present Simple instead of "will".',
        keyRules: [
          'Use Present Simple in subordinate time/condition clauses for future reference ("When he arrives, call me").',
          'Use emphatic "do/does + V1" in positive statements to contradict doubt ("She DOES appreciate your help").',
        ],
        examples: [
          'In chapter three, the author challenges two traditional assumptions.',
          'Although she rarely complains, she does expect clear communication.',
        ],
      },
    },
    examples: ['I read daily.', 'She teaches math.', 'They don’t live here.', 'Does he work nearby?', 'The bus leaves at 8:00.'],
    exampleSentences: [
      {
        english: 'Maya checks her study notes every evening after dinner.',
        sentenceType: 'affirmative',
        usageContext: 'Regular daily habit with third-person singular -s',
        highlightFocus: 'Maya checks',
        whyCorrect: 'Singular subject "Maya" takes "-s" on the verb in an affirmative routine.',
      },
      {
        english: 'The ferry does not operate on Sunday mornings.',
        sentenceType: 'negative',
        usageContext: 'Negative schedule statement using base verb after "does not"',
        highlightFocus: 'does not operate',
        whyCorrect: '"Does not" carries third-person marking, so "operate" stays in base V1.',
      },
      {
        english: 'What time does the central library close on Fridays?',
        sentenceType: 'interrogative',
        usageContext: 'WH-question about a fixed schedule',
        highlightFocus: 'does the central library close',
        whyCorrect: 'Inverted auxiliary "does" + subject + base verb "close".',
      },
      {
        english: 'Every summer, thousands of birds fly south before frost arrives.',
        sentenceType: 'affirmative',
        usageContext: 'General truth with plural subject and -y -> -ies note',
        highlightFocus: 'birds fly',
        whyCorrect: 'Plural subject "birds" uses base "fly" for recurring natural facts.',
      },
    ],
    realLifeUsage: [
      'Introducing your job, habits, and hobbies naturally.',
      'Checking train, flight, store, and appointment schedules.',
      'Explaining how tools or processes generally work.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Present Simple vs Present Continuous',
        differenceSummary:
          'Present Simple states permanent facts, habits, or schedules; Present Continuous captures temporary actions unfolding right now.',
        contrastExampleA: 'He lives in Lisbon and teaches design. (permanent)',
        contrastExampleB: 'He is staying in Madrid this week for a conference. (temporary)',
      },
    ],
    comparisonTable: {
      columns: ['Subject Group', 'Affirmative', 'Negative / Question'],
      rows: [
        ['I / You / We / They', 'work / watch / study', 'don’t work / Do they work?'],
        ['He / She / It', 'works / watches / studies', 'doesn’t work / Does she work?'],
        ['Verb "be"', 'am / is / are', 'am not / isn’t / aren’t'],
      ],
    },
    commonMistakes: [
      {
        incorrect: 'She doesn’t likes spicy food.',
        correct: 'She doesn’t like spicy food.',
        why: 'Drop the "-s" from the main verb whenever "does" or "doesn’t" is used.',
      },
      {
        incorrect: 'Does your brother lives in Osaka?',
        correct: 'Does your brother live in Osaka?',
        why: 'Use plain base verb "live" after auxiliary "Does".',
      },
    ],
    guidedPractice: [
      {
        id: 'm12_t01_gp1',
        instruction: 'Rewrite negatively using "doesn’t".',
        prompt: 'The corner bakery opens before 6:00 AM.',
        modelAnswer: 'The corner bakery doesn’t open before 6:00 AM.',
      },
      {
        id: 'm12_t01_gp2',
        instruction: 'Form a WH-question starting with "Where".',
        prompt: 'Priya teaches chemistry at Westside College.',
        modelAnswer: 'Where does Priya teach chemistry?',
      },
    ],
    interactiveExercises: [
      {
        id: 'm12_t01_ex1',
        type: 'fill_in_blank',
        prompt: 'Complete with the correct form of "watch": "My grandfather ___ the evening news at seven."',
        correctAnswer: 'watches',
        hint: 'Third-person singular ending in "-ch" adds "-es".',
        explanation: 'Verbs ending in -ch add "-es" for he/she/it.',
      },
      {
        id: 'm12_t01_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the verb error: "Does Elena knows the room number?"',
        correctAnswer: 'Does Elena know the room number?',
        hint: 'Check the ending of "knows" after "Does".',
        explanation: 'After "Does", always use the base verb "know".',
      },
      {
        id: 'm12_t01_ex3',
        type: 'multiple_choice',
        prompt: 'Choose the right sentence for a scheduled train timetable:',
        options: [
          'The express train is leaving at 8:40 every morning.',
          'The express train leaves at 8:40 tomorrow morning.',
          'The express train leave at 8:40 tomorrow.',
          'Does the express train leaves at 8:40?',
        ],
        correctAnswer: 'The express train leaves at 8:40 tomorrow morning.',
        hint: 'Fixed public schedules use Present Simple with third-person singular "-s".',
        explanation: 'Present Simple expresses scheduled future timetables accurately.',
      },
    ],
    quiz: [
      {
        id: 'm12_t01_q1',
        question: 'Which sentence uses Present Simple accurately?',
        options: [
          'He don’t commute by train.',
          'She doesn’t drinks coffee after lunch.',
          'Why does the alarm beep every hour?',
          'They studies together on Tuesdays.',
        ],
        correctIndex: 2,
        explanation: '"Why does the alarm beep..." puts "-s" logic onto "does" and leaves "beep" in base form.',
      },
      {
        id: 'm12_t01_q2',
        question: 'Which spelling change applies to "study" with "he/she/it" in Present Simple?',
        options: ['studys', 'studies', 'studes', 'studyies'],
        correctIndex: 1,
        explanation: 'Consonant + y changes to -ies ("studies").',
      },
    ],
    summary:
      'Present Simple expresses habits, facts, states, and schedules. Use V1 (-s/-es/-ies for he/she/it) in affirmatives and do/does + plain V1 in negatives and questions.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m12_t02',
    title: 'Present Continuous',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Form affirmative, negative, and question sentences using am/is/are + V-ing.',
      'Use Present Continuous for actions happening right now, temporary ongoing projects, changing trends, and confirmed personal future plans.',
      'Identify stative verbs that resist continuous "-ing" forms.',
    ],
    introduction:
      'Whenever an action is mid-flight—happening at this very moment, unfolding this week, or already booked on your calendar—Present Continuous captures the live motion.',
    definition:
      'The Present Continuous (Present Progressive) tense expresses actions in progress at the moment of speaking, temporary current situations, gradual changes, and definite personal arrangements.',
    detailedEnglishExplanation:
      'Build Present Continuous with present "be" (am / is / are) + present participle (V-ing). Watch three -ing spelling rules: drop silent -e ("make -> making"), double a final single consonant after one stressed short vowel ("sit -> sitting", "begin -> beginning"), and change -ie to -y ("lie -> lying"). Remember two important boundaries: (1) Always keep "am/is/are" in the verb ("She working" is incomplete). (2) Do not use continuous forms for pure states of mind or possession ("I know him", NOT "I am knowing him").',
    tenseFormula: {
      affirmative: 'Subject + am / is / are + V-ing + Object',
      negative: 'Subject + am / is / are + not + V-ing + Object',
      interrogative: 'Am / Is / Are + Subject + V-ing + Object?',
      whQuestion: 'WH-Word + am / is / are + Subject + V-ing + Object?',
      timeExpressions: ['right now', 'at the moment', 'currently', 'this week', 'today', 'these days', 'tonight (future plan)'],
      comparisonNote:
        'Present Continuous shows temporary or in-progress action ("She is living in Seoul this year"); Present Simple shows permanent fact or routine ("She lives in Seoul").',
    },
    rulesAndStructures: [
      {
        ruleTitle: 'Core Progressive Auxiliary + Participle',
        pattern: 'am / is / are + (not) + V-ing',
        explanation:
          'Invert "am/is/are" directly ahead of the subject to ask questions—never use "do/does" in Present Continuous.',
        examples: [
          'Are you waiting for the courier?',
          'He isn’t wearing a coat today.',
        ],
      },
      {
        ruleTitle: '-ing Spelling Rules',
        pattern: 'silent -e -> drop e + ing  |  CVC stressed -> double final C + ing  |  -ie -> -ying',
        explanation:
          'Keep "-y" before "-ing" ("studying", "playing") so you never create double-i.',
        examples: [
          'write -> writing, run -> running, die -> dying, study -> studying',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Actions happening right now with am/is/are + V-ing.',
        explanation:
          'Pair I + am, he/she/it + is, and you/we/they + are before the "-ing" verb.',
        keyRules: [
          'Never drop "am/is/are" before V-ing.',
          'Use "isn’t" or "aren’t" for negatives; I uses "I’m not".',
        ],
        examples: [
          'Listen—someone is knocking at the door.',
          'We are cooking vegetable soup right now.',
        ],
      },
      Intermediate: {
        focus: 'Temporary situations, personal arrangements, and stative verb exceptions.',
        explanation:
          'Even if you are sitting in a café right now, you can say "I’m reading a great history book these days" (temporary ongoing activity) or "We’re flying to Berlin on Friday" (confirmed arrangement).',
        keyRules: [
          'Keep stative verbs (know, believe, own, prefer, belong, understand) in Present Simple.',
          'Use Present Continuous for arranged personal plans with a fixed time/place.',
        ],
        examples: [
          'Maya is staying with her aunt while her kitchen is painted.',
          'Are you meeting Dr. Patel tomorrow afternoon?',
        ],
      },
      Advanced: {
        focus: 'Trends/changes, "always + V-ing" annoyance, and dynamic vs stative meaning shifts.',
        explanation:
          'Some verbs change meaning when used in Present Continuous: "think" (opinion -> Simple: "I think so"; mental process -> Continuous: "I’m thinking of switching jobs"), "have" (possession -> Simple; experience -> Continuous: "We’re having dinner"). Pair "always / constantly + Present Continuous" to express mild irritation at repeated habits.',
        keyRules: [
          'Distinguish stative vs active senses of think, have, see, taste, look, weigh.',
          'Use Present Continuous for unfolding trends ("Housing costs are rising steadily").',
        ],
        examples: [
          'He is always leaving cabinet doors wide open!',
          'The chef is tasting the sauce to check the seasoning. (active test)',
        ],
      },
    },
    examples: ['I am reading.', 'She isn’t coming.', 'Are they working?', 'What are you cooking?', 'Prices are rising.'],
    exampleSentences: [
      {
        english: 'The technicians are installing the new speakers in the auditorium right now.',
        sentenceType: 'affirmative',
        usageContext: 'Action happening at the moment of speaking',
        highlightFocus: 'are installing',
        whyCorrect: 'Plural "technicians" pairs with "are + V-ing".',
      },
      {
        english: 'I am not taking any extra shifts this month because of exams.',
        sentenceType: 'negative',
        usageContext: 'Temporary negative arrangement around now',
        highlightFocus: 'am not taking',
        whyCorrect: 'Silent "-e" drops in "taking"; describes a temporary period ("this month").',
      },
      {
        english: 'Who is leading the morning workshop today?',
        sentenceType: 'interrogative',
        usageContext: 'Subject WH-question in Present Continuous',
        highlightFocus: 'is leading',
        whyCorrect: '"Who" acts as singular subject followed by "is + V-ing".',
      },
      {
        english: 'We are having lunch with the design team at noon.',
        sentenceType: 'affirmative',
        usageContext: 'Confirmed future personal arrangement + active "have"',
        highlightFocus: 'are having',
        whyCorrect: '"Have lunch" is an active experience and arranged future plan.',
      },
    ],
    realLifeUsage: [
      'Describing what is going on around you during phone or video calls.',
      'Confirming upcoming personal appointments ("I’m seeing the dentist at three").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Present Continuous vs Be Going To',
        differenceSummary:
          'Present Continuous usually describes a confirmed arrangement with other people or bookings; "be going to" highlights an intention or visible prediction.',
        contrastExampleA: 'We are meeting the architect at 10 AM tomorrow. (booked appointment)',
        contrastExampleB: 'Look at those dark clouds—it is going to rain. (prediction, not an appointment)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'I am knowing the answer to question four.',
        correct: 'I know the answer to question four.',
        why: '"Know" is a stative mental verb and rarely takes "-ing".',
      },
      {
        incorrect: 'Why you sitting in the dark?',
        correct: 'Why are you sitting in the dark?',
        why: 'Never omit the auxiliary "are" in Present Continuous questions.',
      },
    ],
    guidedPractice: [
      {
        id: 'm12_t02_gp1',
        instruction: 'Spell the "-ing" form and complete the sentence.',
        prompt: 'She ___ (plan) a weekend hike with friends.',
        modelAnswer: 'She is planning a weekend hike with friends.',
      },
      {
        id: 'm12_t02_gp2',
        instruction: 'Choose Present Simple or Present Continuous.',
        prompt: 'Excuse me, (does this seat belong / is this seat belonging) to anyone?',
        modelAnswer: 'Excuse me, does this seat belong to anyone? ("belong" is stative)',
      },
    ],
    interactiveExercises: [
      {
        id: 'm12_t02_ex1',
        type: 'fill_in_blank',
        prompt: 'Write the Present Continuous form of "lie": "The cat ___ in the sunny spot by the window."',
        correctAnswer: 'is lying',
        hint: 'Remember: -ie changes to -y before -ing.',
        explanation: '"Lie" -> "lying", paired with singular "is".',
      },
      {
        id: 'm12_t02_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the stative verb error: "They are owning two cafés downtown."',
        correctAnswer: 'They own two cafés downtown.',
        hint: '"Own" describes possession (a permanent state, not an active event).',
        explanation: 'Use Present Simple "own" for possession.',
      },
      {
        id: 'm12_t02_ex3',
        type: 'multiple_choice',
        prompt: 'Which question is grammatically correct?',
        options: [
          'What do you writing right now?',
          'Where are she staying this week?',
          'Why is the printer making that buzzing sound?',
          'Are you understanding this paragraph now?',
        ],
        correctAnswer: 'Why is the printer making that buzzing sound?',
        hint: 'Avoid "do" with -ing, match "she -> is", and keep "understand" non-continuous.',
        explanation: '"Why is the printer making..." properly matches singular "is" + active "-ing".',
      },
    ],
    quiz: [
      {
        id: 'm12_t02_q1',
        question: 'In which sentence is "thinking" used accurately in Present Continuous?',
        options: [
          'I am thinking that Paris is in France.',
          'We are thinking of moving closer to the train station.',
          'She is thinking he is honest.',
          'Do you thinking the movie is good?',
        ],
        correctIndex: 1,
        explanation: 'Active consideration ("considering / weighing a plan") takes "am/are thinking of"; static opinions use "I think".',
      },
      {
        id: 'm12_t02_q2',
        question: 'Which "-ing" spelling is correct?',
        options: ['begining', 'writeing', 'studing', 'stopping'],
        correctIndex: 3,
        explanation: '"Stop" ends in stressed consonant-vowel-consonant, so it doubles "p" -> "stopping".',
      },
    ],
    summary:
      'Present Continuous uses am/is/are + V-ing for actions happening right now, temporary ongoing situations, trends, and fixed personal plans—excluding stative verbs.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m12_t03',
    title: 'Present Perfect',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 16,
    learningObjectives: [
      'Form affirmative, negative, and question sentences with have/has + past participle (V3).',
      'Use Present Perfect for life experiences, unfinished time periods, recent news, and states continuing from the past to the present (since/for).',
      'Distinguish Present Perfect cleanly from Past Simple when finished past time markers ("yesterday", "in 2021") appear.',
    ],
    introduction:
      'Present Perfect is the bridge between past and present. It connects what happened earlier—or started earlier—directly to your situation right now.',
    definition:
      'The Present Perfect tense expresses past actions with present relevance or result, life experiences up to now, and states/actions continuing from a past starting point into the present.',
    detailedEnglishExplanation:
      'Form Present Perfect with have/has + past participle (V3: worked, seen, written, been). Use it in three main situations: (1) Life experience without naming a finished past time ("Have you ever visited Kyoto?"), (2) Recent news or completed action with an immediate present result ("I have lost my keys"—so I cannot open the door now), and (3) Duration up to now using "for + period" or "since + starting point" ("She has lived here since 2020"). Golden rule: NEVER pair Present Perfect with finished past time words like "yesterday", "last year", or "two hours ago"—those demand Past Simple!',
    tenseFormula: {
      affirmative: 'Subject + have / has + V3 (past participle) + Object',
      negative: 'Subject + have not (haven’t) / has not (hasn’t) + V3 + Object',
      interrogative: 'Have / Has + Subject + V3 + Object?',
      whQuestion: 'WH-Word + have / has + Subject + V3 + Object?',
      timeExpressions: ['already', 'yet', 'just', 'ever', 'never', 'recently', 'so far', 'for + duration', 'since + start point'],
      comparisonNote:
        'Present Perfect connects past to now without a finished timestamp ("I have finished the report"); Past Simple places the event at a closed past time ("I finished it yesterday").',
    },
    rulesAndStructures: [
      {
        ruleTitle: 'For vs Since',
        pattern: 'for + Length of Time   |   since + Specific Starting Point',
        explanation:
          'Use "for" with totals ("for six years", "for ten minutes"); use "since" with a point on the calendar/clock or past clause ("since 2019", "since Monday", "since we met").',
        examples: [
          'They have known each other for twelve years.',
          'I haven’t seen Leo since last autumn.',
        ],
      },
      {
        ruleTitle: 'Yet, Already, and Just',
        pattern: 'have/has + just/already + V3   |   haven’t/hasn’t + V3 + ... + yet',
        explanation:
          '"Just" and "already" sit between have/has and V3 (or at the end for "already"); "yet" usually closes negatives and questions.',
        examples: [
          'She has already replied to your email.',
          'Have you printed the boarding pass yet?',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Forming have/has + V3 and using "ever / never / already / yet".',
        explanation:
          'Use "have" with I/you/we/they and "has" with he/she/it, followed by the 3rd column verb (eaten, gone, seen, finished).',
        keyRules: [
          'Use "Have you ever...?" for life experiences.',
          'Use "yet" at the end of questions and negative sentences.',
        ],
        examples: [
          'Have you ever tried Thai mango sticky rice?',
          'We haven’t watched that film yet.',
        ],
      },
      Intermediate: {
        focus: 'Present Perfect vs Past Simple and "been to" vs "gone to".',
        explanation:
          '"Maya has been to Rome" means she visited and returned; "Maya has gone to Rome" means she is there now or on her way. Switch to Past Simple the moment a conversation moves from experience ("Have you been to Tokyo?") to details ("When did you go? I went in 2023.").',
        keyRules: [
          'Never pair Present Perfect with "yesterday", "last week", or "ago".',
          'Use "since + Past Simple clause": "It has rained since we arrived."',
        ],
        examples: [
          'Has she gone to the bank, or is she back at her desk?',
          'I have lost my badge! Wait—I dropped it near the elevator two minutes ago.',
        ],
      },
      Advanced: {
        focus: 'Unfinished periods ("today", "this year") vs closed periods, and "This is the first time...".',
        explanation:
          'With time expressions like "this morning" or "this month", use Present Perfect if that period is STILL open ("I’ve drunk three coffees today") and Past Simple once it has ended ("I didn’t eat breakfast this morning" spoken at evening). After "This is the first/second time..." or "It is the best...", English normally selects Present Perfect ("This is the first time I have driven in snow").',
        keyRules: [
          'Use Present Perfect after "This is the first time...".',
          'Use Past Simple for dead/historical figures ("Shakespeare wrote 37 plays", not "has written").',
        ],
        examples: [
          'This is the third time the server has restarted this week.',
          'Beethoven composed nine symphonies. (completed historical life)',
        ],
      },
    },
    examples: ['I have finished.', 'She has gone out.', 'Have you ever seen it?', 'We have lived here since 2018.'],
    exampleSentences: [
      {
        english: 'Our team has completed four client prototypes this quarter.',
        sentenceType: 'affirmative',
        usageContext: 'Unfinished current period ("this quarter") with present achievement',
        highlightFocus: 'has completed',
        whyCorrect: 'The quarter is still open, linking accomplishments directly to the present.',
      },
      {
        english: 'They haven’t announced the final exam schedule yet.',
        sentenceType: 'negative',
        usageContext: 'Expected action not completed up to now',
        highlightFocus: 'haven’t announced ... yet',
        whyCorrect: '"Yet" sits naturally at the end of a negative Present Perfect clause.',
      },
      {
        english: 'How long have you known your neighbors across the hall?',
        sentenceType: 'interrogative',
        usageContext: 'Stative verb duration continuing up to now',
        highlightFocus: 'have you known',
        whyCorrect: 'Stative "know" uses Present Perfect (not Continuous) for duration up to now.',
      },
      {
        english: 'Since she switched to a standing desk, her back pain has improved.',
        sentenceType: 'affirmative',
        usageContext: '"Since + Past Simple" triggering Present Perfect in main clause',
        highlightFocus: 'Since she switched ... has improved',
        whyCorrect: 'Starting point uses Past Simple; ongoing result up to now uses Present Perfect.',
      },
    ],
    realLifeUsage: [
      'Sharing updates in stand-up meetings ("I’ve pushed the fix, and Maya has reviewed it").',
      'Discussing travel, skills, and work experience in interviews ("I’ve managed teams for five years").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Present Perfect vs Past Simple',
        differenceSummary:
          'Present Perfect leaves time open or focuses on present relevance; Past Simple anchors an action to a finished past time.',
        contrastExampleA: 'I have read this report twice. (experience / ready now)',
        contrastExampleB: 'I read this report last night. (closed past time)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'I have seen that movie yesterday.',
        correct: 'I saw that movie yesterday.',
        why: '"Yesterday" is a finished past time word, which requires Past Simple instead of Present Perfect.',
      },
      {
        incorrect: 'She lives in Toronto since 2021.',
        correct: 'She has lived in Toronto since 2021.',
        why: 'Use Present Perfect (not Present Simple) for situations continuing from a past point ("since 2021") up to now.',
      },
    ],
    guidedPractice: [
      {
        id: 'm12_t03_gp1',
        instruction: 'Choose "for" or "since".',
        prompt: 'We have waited at the clinic (for / since) forty-five minutes.',
        modelAnswer: 'We have waited at the clinic for forty-five minutes.',
      },
      {
        id: 'm12_t03_gp2',
        instruction: 'Fix the tense error.',
        prompt: 'Have you finished the book last night?',
        modelAnswer: 'Did you finish the book last night?',
      },
    ],
    interactiveExercises: [
      {
        id: 'm12_t03_ex1',
        type: 'multiple_choice',
        prompt: 'Choose the correct verb: "This is the first time I ___ sushi."',
        options: ['eat', 'ate', 'have eaten', 'am eating'],
        correctAnswer: 'have eaten',
        hint: '"This is the first time..." connects life experience up to now.',
        explanation: 'Present Perfect follows "This is the first/second time...".',
      },
      {
        id: 'm12_t03_ex2',
        type: 'fill_in_blank',
        prompt: 'Choose "for" or "since": "He has worked at this hospital ___ 2018."',
        correctAnswer: 'since',
        hint: '2018 is a specific starting year on the calendar.',
        explanation: 'Use "since" before a starting point.',
      },
      {
        id: 'm12_t03_ex3',
        type: 'sentence_correction',
        prompt: 'Correct the tense mismatch: "My parents have arrived in Vancouver two days ago."',
        correctAnswer: 'My parents arrived in Vancouver two days ago.',
        hint: '"Two days ago" marks a closed past time.',
        explanation: 'Closed past markers like "ago" require Past Simple ("arrived").',
      },
    ],
    quiz: [
      {
        id: 'm12_t03_q1',
        question: 'What is the difference between "Lena has been to Lisbon" and "Lena has gone to Lisbon"?',
        options: [
          'They mean the exact same thing.',
          '"Has been" means she visited and returned; "has gone" means she is still there or on the way.',
          '"Has gone" means she returned yesterday.',
          '"Has been" is only for future plans.',
        ],
        correctIndex: 1,
        explanation: '"Been to" = completed visit + returned; "gone to" = currently away there.',
      },
      {
        id: 'm12_t03_q2',
        question: 'Which sentence is completely grammatical?',
        options: [
          'We haven’t heard back from them yesterday.',
          'She works at that bank since March.',
          'Has the package arrived yet?',
          'They have went home early.',
        ],
        correctIndex: 2,
        explanation: 'Correct auxiliary "Has", subject, V3 ("arrived"), and "yet" in a question.',
      },
    ],
    summary:
      'Present Perfect (have/has + V3) links past events and ongoing durations (with for/since) directly to the present—never pair it with finished past timestamps like yesterday or ago.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m12_t04',
    title: 'Present Perfect Continuous',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 15,
    learningObjectives: [
      'Form Present Perfect Continuous accurately with have/has + been + V-ing.',
      'Use it to emphasize continuous duration up to now and visible present evidence of recent activity.',
      'Contrast Present Perfect Simple (completed quantity/result) against Present Perfect Continuous (ongoing activity/duration).',
    ],
    introduction:
      'When your hands are covered in flour and someone asks what kept you busy, you do not just count finished loaves—you focus on the ongoing activity: "I have been baking all morning!"',
    definition:
      'The Present Perfect Continuous tense describes an ongoing activity that started in the past and continues into the present, or a recently stopped continuous activity whose visible effect remains right now.',
    detailedEnglishExplanation:
      'Build the form using have/has + been + V-ing ("She has been studying for two hours"). Two core uses separate it from Present Perfect Simple: (1) Emphasizing how LONG an ongoing action has been unfolding—especially with "for", "since", and "all day / lately" ("How long have you been waiting?"). (2) Explaining visible present clues of a just-finished activity ("Your boots are muddy—have you been gardening?"). Remember: stative verbs ("know", "own", "love", "believe") do NOT use Present Perfect Continuous—always drop back to Present Perfect Simple ("I have known him for years", NOT "have been knowing").',
    tenseFormula: {
      affirmative: 'Subject + have / has + been + V-ing + Object',
      negative: 'Subject + have not (haven’t) / has not (hasn’t) + been + V-ing + Object',
      interrogative: 'Have / Has + Subject + been + V-ing + Object?',
      whQuestion: 'WH-Word + have / has + Subject + been + V-ing + Object?',
      timeExpressions: ['for two hours', 'since 9 AM', 'all morning', 'all week', 'lately', 'recently', 'how long'],
      comparisonNote:
        'Present Perfect Continuous highlights ongoing activity or duration ("She has been painting the fence all afternoon"); Present Perfect Simple highlights completion or measurable count ("She has painted three panels").',
    },
    rulesAndStructures: [
      {
        ruleTitle: 'Standard Form',
        pattern: 'have / has + (not) + been + V-ing',
        explanation:
          'Invert only the first auxiliary (have/has) before the subject in questions—keep "been + V-ing" after the subject.',
        examples: [
          'Has it been raining all night?',
          'They haven’t been sleeping well lately.',
        ],
      },
      {
        ruleTitle: 'Count/Completion vs Activity/Duration Rule',
        pattern: 'How many / finished -> Present Perfect Simple  |  How long / process -> Present Perfect Continuous',
        explanation:
          'Whenever you state a specific completed quantity ("three emails", "five miles"), use Present Perfect Simple.',
        examples: [
          'I have been writing emails since noon. (ongoing process)',
          'I have written six emails since noon. (completed count)',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Talking about how long an activity has been going on.',
        explanation:
          'Combine "have/has + been + -ing" with "for..." or "since..." to answer "How long...?".',
        keyRules: [
          'Keep "been" between have/has and the "-ing" verb.',
          'Do not use "is/are" ("I am studying for two hours" should be "I have been studying for two hours").',
        ],
        examples: [
          'I have been waiting for twenty minutes.',
          'He has been practicing guitar since 4 PM.',
        ],
      },
      Intermediate: {
        focus: 'Result-in-progress clues and stative verb limits.',
        explanation:
          'Notice clues like red eyes, wet streets, or paint on hands ("The pavement is wet—it has been raining"). Keep stative verbs in Present Perfect Simple.',
        keyRules: [
          'Never say "I have been knowing / owning / liking" -> use "have known / owned / liked".',
          'Switch to Simple as soon as you mention "how many" items are finished.',
        ],
        examples: [
          'Why are you out of breath? Have you been running?',
          'We have owned this car since 2019. (stative)',
        ],
      },
      Advanced: {
        focus: 'Temporary vs permanent duration nuance with "work / live" and repeated recent habits.',
        explanation:
          'With "live" and "work", Present Perfect Simple and Continuous often overlap ("I’ve lived/been living here for five years"), yet Continuous subtly hints at a temporary stretch ("I’ve been living with friends until my lease starts"). Repeated recent actions ("Someone has been calling and hanging up") also sound natural in Continuous.',
        keyRules: [
          'Avoid Continuous with single-instantaneous verbs ("break", "drop", "arrive") unless showing repeated events.',
          'Use Continuous for temporary work/study streaks and recent annoyance.',
        ],
        examples: [
          'Who has been leaving the freezer door slightly ajar?',
          'She has been working in Zurich on a six-month fellowship.',
        ],
      },
    },
    examples: ['I have been reading.', 'She hasn’t been feeling well.', 'How long have you been waiting?'],
    exampleSentences: [
      {
        english: 'Elena has been learning Italian since January for her summer trip.',
        sentenceType: 'affirmative',
        usageContext: 'Ongoing study from a past start point into the present',
        highlightFocus: 'has been learning',
        whyCorrect: 'Focuses on continuous effort from January until now.',
      },
      {
        english: 'We haven’t been getting much rain lately, so the garden looks dry.',
        sentenceType: 'negative',
        usageContext: 'Negative repeated/ongoing trend recently',
        highlightFocus: 'haven’t been getting',
        whyCorrect: 'Describes a recent ongoing pattern leading into the present state.',
      },
      {
        english: 'How long has the kettle been boiling?',
        sentenceType: 'interrogative',
        usageContext: '"How long" question asking about ongoing duration',
        highlightFocus: 'has the kettle been boiling',
        whyCorrect: 'Inverts "has" before subject and keeps "been + V-ing" after.',
      },
      {
        english: 'I have been reading this novel all evening, and I have already finished five chapters.',
        sentenceType: 'affirmative',
        usageContext: 'Direct contrast between process (Continuous) and completed count (Simple)',
        highlightFocus: 'have been reading ... have already finished five chapters',
        whyCorrect: 'Activity duration takes Continuous; numbered completion takes Simple.',
      },
    ],
    realLifeUsage: [
      'Explaining why you look tired, dusty, or excited right now ("I’ve been moving boxes all morning").',
      'Answering "How long have you been...?" questions in interviews and small talk.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Present Perfect Simple vs Present Perfect Continuous',
        differenceSummary:
          'Present Perfect Simple answers "How many / Is it done?"; Present Perfect Continuous answers "How long / What activity has kept you busy?".',
        contrastExampleA: 'He has repaired two bicycles today. (completed result/count)',
        contrastExampleB: 'He has been repairing bicycles since noon. (ongoing process/duration)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'I am learning English since two years.',
        correct: 'I have been learning English for two years.',
        why: 'Use Present Perfect Continuous (not Present Continuous) for duration up to now, and pair "two years" with "for".',
      },
      {
        incorrect: 'How long have you been knowing Maya?',
        correct: 'How long have you known Maya?',
        why: '"Know" is stative and must stay in Present Perfect Simple.',
      },
    ],
    guidedPractice: [
      {
        id: 'm12_t04_gp1',
        instruction: 'Choose Simple or Continuous based on the clue.',
        prompt: 'Look at the flour on the counter! Someone (has baked / has been baking) bread.',
        modelAnswer: 'Someone has been baking bread. (visible evidence of ongoing/recent activity)',
      },
      {
        id: 'm12_t04_gp2',
        instruction: 'Choose Simple or Continuous because of the number.',
        prompt: 'She (has sent / has been sending) twelve invitations so far today.',
        modelAnswer: 'She has sent twelve invitations so far today. (completed count)',
      },
    ],
    interactiveExercises: [
      {
        id: 'm12_t04_ex1',
        type: 'multiple_choice',
        prompt: 'Choose the best completion: "Sorry I’m late! ___ long?"',
        options: [
          'Are you waiting',
          'Did you been waiting',
          'Have you been waiting',
          'Were you wait',
        ],
        correctAnswer: 'Have you been waiting',
        hint: 'Ask about duration continuing right up to the present moment.',
        explanation: 'Present Perfect Continuous questions ask about ongoing wait time up to now.',
      },
      {
        id: 'm12_t04_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the stative verb error: "We have been having this old piano since 2010."',
        correctAnswer: 'We have had this old piano since 2010.',
        hint: '"Have" meaning "possess" is stative.',
        explanation: 'Use Present Perfect Simple "have had" for possession over time.',
      },
      {
        id: 'm12_t04_ex3',
        type: 'fill_in_blank',
        prompt: 'Complete with Present Perfect Continuous of "snow": "Look out the window—it ___ all morning!"',
        correctAnswer: 'has been snowing',
        hint: 'Singular "it" + has + been + V-ing.',
        explanation: '"Has been snowing" highlights continuous snowfall up to now.',
      },
    ],
    quiz: [
      {
        id: 'm12_t04_q1',
        question: 'Which sentence MUST use Present Perfect Simple rather than Present Perfect Continuous?',
        options: [
          'I have been cleaning the garage since nine.',
          'They have been arguing for an hour.',
          'She has written four essays this semester.',
          'He has been jogging in the park lately.',
        ],
        correctIndex: 2,
        explanation: 'Stating a specific completed count ("four essays") requires Present Perfect Simple.',
      },
      {
        id: 'm12_t04_q2',
        question: 'Why does "My eyes sting because I have been chopping onions" use Present Perfect Continuous?',
        options: [
          'It happened in 1995.',
          'It gives visible/physical present evidence from an activity just stopped.',
          '"Chopping" is a stative verb.',
          'It describes a future schedule.',
        ],
        correctIndex: 1,
        explanation: 'Present sensory evidence caused by a recent continuous activity naturally takes Present Perfect Continuous.',
      },
    ],
    summary:
      'Present Perfect Continuous (have/has + been + V-ing) emphasizes ongoing duration ("for/since/all day") and visible recent activity clues—while completed counts and stative verbs stay in Present Perfect Simple.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m12_t05',
    title: 'Past Simple',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Form affirmative, negative, and question sentences in Past Simple for regular (-ed), irregular (V2), and "was/were" verbs.',
      'Use Past Simple for finished actions at specific past times, past habits, and sequences of completed events.',
      'Avoid keeping "-ed" or irregular V2 forms after "did" or "didn’t".',
    ],
    introduction:
      'Whenever an event belongs completely to yesterday, last week, or a finished chapter of history, Past Simple tells the story clearly from start to finish.',
    definition:
      'The Past Simple tense expresses completed actions, states, or habits located in a finished past time period.',
    detailedEnglishExplanation:
      'In affirmative Past Simple statements, regular verbs add "-ed/-d/-ied" ("walked", "decided", "tried") and irregular verbs take their V2 past form ("went", "saw", "wrote", "bought"). The moment you form a NEGATIVE or QUESTION with an action verb, bring in "did / didn’t" and return the main verb to plain V1 ("Did you go?", NOT "Did you went?"). Verb "to be" is special: use "was" (I/he/she/it) and "were" (you/we/they) directly without "did" ("Were you tired?", "She wasn’t home").',
    tenseFormula: {
      affirmative: 'Subject + V2 (regular -ed or irregular past) + Object  |  Subject + was/were',
      negative: 'Subject + did not (didn’t) + V1 + Object  |  Subject + was/were + not',
      interrogative: 'Did + Subject + V1 + Object?  |  Was/Were + Subject + ...?',
      whQuestion: 'WH-Word + did + Subject + V1 + Object?',
      timeExpressions: ['yesterday', 'last night', 'two days ago', 'in 2022', 'earlier today', 'when I was a child'],
      comparisonNote:
        'Past Simple marks completed past events at a closed time ("She finished at five"); Present Perfect connects past events to now without a closed timestamp ("She has already finished").',
    },
    rulesAndStructures: [
      {
        ruleTitle: 'Did + Base Verb Rule',
        pattern: 'didn’t + V1   |   Did + Subject + V1?',
        explanation:
          'Never combine "did" or "didn’t" with a past V2 form—use plain dictionary V1.',
        examples: [
          'They didn’t buy the tickets online.',
          'Where did you find my scarf?',
        ],
      },
      {
        ruleTitle: 'Past "-ed" Spelling Rules',
        pattern: 'vowel+y -> -yed  |  consonant+y -> -ied  |  stressed CVC -> double C + -ed',
        explanation:
          'Check silent -e ("loved"), -y changes ("studied" vs "played"), and CVC doubling ("stopped" vs "opened").',
        examples: [
          'carry -> carried, play -> played, plan -> planned, visit -> visited',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Regular -ed endings, core irregular verbs (went, saw, had, made), and didn’t/did + V1.',
        explanation:
          'Memorize high-frequency irregular V2 verbs and practice switching them back to V1 after "did/didn’t".',
        keyRules: [
          'Use "was/were" (never "did be") for past states.',
          'Say "Did he see it?"—never "Did he saw it?".',
        ],
        examples: [
          'We visited the science museum last Saturday.',
          'I didn’t hear my alarm this morning.',
        ],
      },
      Intermediate: {
        focus: 'Narrative event sequences, past habits, and Past Simple vs Present Perfect.',
        explanation:
          'In storytelling, Past Simple advances the main action step by step ("She unlocked the door, stepped inside, and turned on the lamp"). Use Past Simple whenever a finished time phrase ("ago", "last year", "in 2018") is stated or clearly implied.',
        keyRules: [
          'Use Past Simple for sequential completed actions in stories.',
          'Use Past Simple with "When did...?" questions.',
        ],
        examples: [
          'He checked the lock, grabbed his umbrella, and hurried to the station.',
          'When did the company open its first branch?',
        ],
      },
      Advanced: {
        focus: 'Polite Past Simple hedging ("Did you want...?") and counterfactual second-conditional / "wish" uses.',
        explanation:
          'English uses Past Simple forms not only for past time, but also for social distance/politeness ("I wondered if you had a minute") and unreal present hypotheses ("If I knew the code, I would unlock it"; "I wish I lived closer").',
        keyRules: [
          'Recognize polite distancing past forms ("I wanted to ask...", "Did you need help?").',
          'Distinguish historical past tense from modal/hypothetical past tense in conditionals.',
        ],
        examples: [
          'I just wanted to check whether you received my attachment.',
          'If she spoke Spanish, she could apply for the Madrid role.',
        ],
      },
    },
    examples: ['She arrived early.', 'We went home.', 'I didn’t call.', 'Did you see Maya?', 'They were tired.'],
    exampleSentences: [
      {
        english: 'Leo dropped his notebook, picked up the pages, and hurried into class.',
        sentenceType: 'affirmative',
        usageContext: 'Sequence of three completed past actions (CVC doubling in "dropped")',
        highlightFocus: 'dropped ... picked up ... hurried',
        whyCorrect: 'Sequential Past Simple verbs move the narrative forward cleanly.',
      },
      {
        english: 'We did not notice the small street sign behind the trees.',
        sentenceType: 'negative',
        usageContext: 'Negative Past Simple with base verb "notice"',
        highlightFocus: 'did not notice',
        whyCorrect: '"Did not" takes plain base V1 "notice".',
      },
      {
        english: 'Were all the conference seats reserved before Friday?',
        sentenceType: 'interrogative',
        usageContext: 'Past Simple question with plural "were"',
        highlightFocus: 'Were all the conference seats',
        whyCorrect: 'Plural subject "seats" takes "Were" directly without "did".',
      },
      {
        english: 'Where did you buy that compact travel umbrella?',
        sentenceType: 'interrogative',
        usageContext: 'WH-question with irregular verb returning to base "buy"',
        highlightFocus: 'did you buy',
        whyCorrect: 'Irregular V2 "bought" reverts to V1 "buy" after "did".',
      },
    ],
    realLifeUsage: [
      'Recounting your weekend, a trip, or a work incident in chronological steps.',
      'Writing polite check-ins ("I just wanted to follow up on yesterday’s note").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Past Simple vs Past Continuous',
        differenceSummary:
          'Past Simple reports the finished action or sudden interruption; Past Continuous paints the longer background scene already underway.',
        contrastExampleA: 'The power went out while we were watching a film.',
        contrastExampleB: 'We lit two candles after the power went out.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Did you went to the pharmacy after work?',
        correct: 'Did you go to the pharmacy after work?',
        why: 'After "Did", return irregular "went" to base verb "go".',
      },
      {
        incorrect: 'I didn’t knew the road was closed.',
        correct: 'I didn’t know the road was closed.',
        why: 'After "didn’t", always use base verb "know".',
      },
    ],
    guidedPractice: [
      {
        id: 'm12_t05_gp1',
        instruction: 'Rewrite in negative Past Simple.',
        prompt: 'She brought her laptop to the workshop.',
        modelAnswer: 'She did not bring her laptop to the workshop. (or: She didn’t bring...)',
      },
      {
        id: 'm12_t05_gp2',
        instruction: 'Choose "was" or "did".',
        prompt: 'Why (was / did) the main door locked so early?',
        modelAnswer: 'Why was the main door locked so early?',
      },
    ],
    interactiveExercises: [
      {
        id: 'm12_t05_ex1',
        type: 'sentence_correction',
        prompt: 'Fix the question error: "When did they arrived at the hotel?"',
        correctAnswer: 'When did they arrive at the hotel?',
        hint: 'Drop "-ed" after "did".',
        explanation: 'Past tense is carried by "did", leaving "arrive" in base form.',
      },
      {
        id: 'm12_t05_ex2',
        type: 'fill_in_blank',
        prompt: 'Write the Past Simple form of "plan": "Our team ___ the launch two months ago."',
        correctAnswer: 'planned',
        hint: 'Check CVC doubling rule on single-syllable "plan".',
        explanation: '"Plan" doubles final "n" before "-ed" -> "planned".',
      },
      {
        id: 'm12_t05_ex3',
        type: 'multiple_choice',
        prompt: 'Which Past Simple question is grammatical?',
        options: [
          'Did she be late yesterday?',
          'Was you at the station at noon?',
          'Did they catch the morning train?',
          'Didn’t he told you the passcode?',
        ],
        correctAnswer: 'Did they catch the morning train?',
        hint: 'Check "catch" (base form after Did) vs "was/were" and "told".',
        explanation: '"Did + subject + base V1 (catch)" is completely correct.',
      },
    ],
    quiz: [
      {
        id: 'm12_t05_q1',
        question: 'Which sentence uses Past Simple accurately?',
        options: [
          'He didn’t saw the red traffic light.',
          'We didn’t be ready on time.',
          'She wrote three letters and mailed them before noon.',
          'Did the guests liked the soup?',
        ],
        correctIndex: 2,
        explanation: 'Irregular V2 "wrote" + regular V2 "mailed" accurately narrates completed past events.',
      },
      {
        id: 'm12_t05_q2',
        question: 'Which question word almost ALWAYS triggers Past Simple (never Present Perfect)?',
        options: ['Have you ever...', 'When did...', 'How long have...', 'Has anyone yet...'],
        correctIndex: 1,
        explanation: 'Asking "When..." points to a specific closed moment in the past, requiring Past Simple.',
      },
    ],
    summary:
      'Past Simple narrates completed past events using V2 (regular -ed or irregular past) or was/were in affirmatives, and did/didn’t + plain V1 in negatives and questions.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m12_t06',
    title: 'Past Continuous',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Form Past Continuous with was/were + V-ing across affirmative, negative, and question sentences.',
      'Use Past Continuous for actions in progress at a specific past moment, interrupted background actions, and parallel past activities.',
      'Pair "while / as" (ongoing background) with "when" (shorter interrupting Past Simple event) accurately.',
    ],
    introduction:
      'To freeze a moment in the past and describe what was already happening around you—when the phone rang or at 8 PM last night—English uses the Past Continuous.',
    definition:
      'The Past Continuous (Past Progressive) tense describes an action that was in progress at a particular moment in the past or served as an ongoing background to another past event.',
    detailedEnglishExplanation:
      'Form Past Continuous with was (I/he/she/it) or were (you/we/they) + V-ing. Think of storytelling like theater: Past Continuous paints the background scenery ("Snow was falling quietly and commuters were hurrying home"), while Past Simple steps onto the stage as the interrupting action ("when the streetlights flickered off"). Use "while" before a longer continuous action ("While I was cooking,...") and "when" before either clause, commonly introducing the sudden Past Simple event ("...when the doorbell rang"). Just like Present Continuous, stative verbs ("know", "want", "own") stay out of Past Continuous.',
    tenseFormula: {
      affirmative: 'Subject + was / were + V-ing + Object',
      negative: 'Subject + was not (wasn’t) / were not (weren’t) + V-ing + Object',
      interrogative: 'Was / Were + Subject + V-ing + Object?',
      whQuestion: 'WH-Word + was / were + Subject + V-ing + Object?',
      timeExpressions: ['at 8 PM last night', 'at that moment', 'while', 'as', 'when', 'all evening yesterday'],
      comparisonNote:
        'Past Continuous shows an action still unfinished at a past point ("I was reading at 9 PM"); Past Simple shows a finished whole event ("I read a chapter last night").',
    },
    rulesAndStructures: [
      {
        ruleTitle: 'Interrupted Background Pattern',
        pattern: 'While/As + Past Continuous + , + Past Simple   |   Past Continuous + when + Past Simple',
        explanation:
          'Longer ongoing activity takes was/were + V-ing; the shorter interrupting event takes Past Simple.',
        examples: [
          'While Maya was walking to the bus stop, she found a silver ring.',
          'They were discussing the budget when the projector shut off.',
        ],
      },
      {
        ruleTitle: 'Parallel Simultaneous Actions',
        pattern: 'Past Continuous + while + Past Continuous',
        explanation:
          'When two ongoing activities unfolded side by side without interrupting each other, use Past Continuous in both clauses.',
        examples: ['While I was chopping vegetables, Leo was preheating the oven.'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Forming was/were + V-ing and answering "What were you doing at...?".',
        explanation:
          'Match I/he/she/it with "was" and you/we/they with "were" before "-ing".',
        keyRules: [
          'Say "We were waiting", never "We was waiting".',
          'Use "was/were + V-ing" for a specific clock time in the past ("At 7:00, I was eating").',
        ],
        examples: [
          'At midnight, everyone was sleeping.',
          'Was it raining when you left work?',
        ],
      },
      Intermediate: {
        focus: '"When" vs "While" interruptions and avoiding stative verbs in Past Continuous.',
        explanation:
          'Check whether one action interrupts another or two happened together. Keep stative verbs ("need", "believe", "realize") in Past Simple even during a continuous scene.',
        keyRules: [
          'Use Past Simple for interrupting actions ("when the alarm went off").',
          'Keep stative verbs in Past Simple ("I wanted to leave", not "I was wanting").',
        ],
        examples: [
          'I didn’t know where you were going when I saw you on the tram.',
          'While the guide was speaking, two eagles flew overhead.',
        ],
      },
      Advanced: {
        focus: 'Tentative polite requests ("I was wondering...") and unfulfilled past plans.',
        explanation:
          'Past Continuous creates ultra-polite indirect requests in emails and speech ("I was hoping you might spare five minutes"; "We were wondering if the room is free"). It can also describe an intended plan that changed ("We were leaving at six, but snow delayed us") or temporary past irritation ("He was constantly misplacing his glasses").',
        keyRules: [
          'Use "I was wondering if..." / "I was hoping to..." for diplomatic requests.',
          'Distinguish "When she arrived, we cooked" (sequence: after) vs "When she arrived, we were cooking" (in progress already).',
        ],
        examples: [
          'I was wondering whether you had a chance to review my proposal.',
          'When the inspector walked in, technicians were already testing the backup valve.',
        ],
      },
    },
    examples: ['I was studying at nine.', 'While she was driving...', 'They weren’t listening.', 'I was wondering if...'],
    exampleSentences: [
      {
        english: 'At 8:30 last night, we were reviewing slides for the morning briefing.',
        sentenceType: 'affirmative',
        usageContext: 'Action in progress at an exact past time',
        highlightFocus: 'were reviewing',
        whyCorrect: 'Plural "we" takes "were + V-ing" for an unfinished moment at 8:30.',
      },
      {
        english: 'He wasn’t paying attention when the announcer called his flight.',
        sentenceType: 'negative',
        usageContext: 'Negative ongoing background interrupted by Past Simple',
        highlightFocus: 'wasn’t paying ... called',
        whyCorrect: 'Background state in Past Continuous contrasts with sudden "called".',
      },
      {
        english: 'What were the engineers testing when the sensor blinked red?',
        sentenceType: 'interrogative',
        usageContext: 'WH-question in Past Continuous + interrupting clause',
        highlightFocus: 'were the engineers testing',
        whyCorrect: 'Inverts "were" before plural subject "the engineers".',
      },
      {
        english: 'I was hoping we could reschedule Friday’s check-in to Thursday afternoon.',
        sentenceType: 'affirmative',
        usageContext: 'Polite, softened workplace request',
        highlightFocus: 'was hoping',
        whyCorrect: 'Past Continuous softens requests diplomatically in modern English.',
      },
    ],
    realLifeUsage: [
      'Describing accidents, surprises, or eyewitness moments ("I was crossing the street when...").',
      'Opening polite emails or phone requests ("I was wondering if you could send...").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'When + Past Simple vs When + Past Continuous',
        differenceSummary:
          '"When she arrived, we had dinner" = first she arrived, then dinner started; "When she arrived, we were having dinner" = dinner was already mid-meal.',
        contrastExampleA: 'When the bell rang, students opened their books. (after the bell)',
        contrastExampleB: 'When the bell rang, students were still writing. (already in progress)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'While I walked home yesterday, I met my old neighbor.',
        correct: 'While I was walking home yesterday, I met my old neighbor.',
        why: '"While" introduces the longer ongoing background action in Past Continuous.',
      },
      {
        incorrect: 'They was watching the match together.',
        correct: 'They were watching the match together.',
        why: 'Plural subjects ("they", "we", "you") always require "were", never "was".',
      },
    ],
    guidedPractice: [
      {
        id: 'm12_t06_gp1',
        instruction: 'Complete with Past Continuous and Past Simple.',
        prompt: 'While she ___ (jog) in the park, it suddenly ___ (start) to hail.',
        modelAnswer: 'While she was jogging in the park, it suddenly started to hail.',
      },
      {
        id: 'm12_t06_gp2',
        instruction: 'Explain the time difference between these two sentences.',
        prompt: 'A) When he called, I made tea.  B) When he called, I was making tea.',
        modelAnswer: 'In A, I started making tea after he called; in B, I was already in the middle of making tea.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm12_t06_ex1',
        type: 'multiple_choice',
        prompt: 'Choose the best pair: "The lights ___ out while we ___ the final chapter."',
        options: [
          'were going / read',
          'went / were reading',
          'went / read',
          'were going / were reading',
        ],
        correctAnswer: 'went / were reading',
        hint: 'Which action happened suddenly and which was the longer background activity?',
        explanation: 'Sudden "went out" (Past Simple) interrupted ongoing "were reading" (Past Continuous).',
      },
      {
        id: 'm12_t06_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the subject-verb agreement: "Why was you talking during the safety video?"',
        correctAnswer: 'Why were you talking during the safety video?',
        hint: '"You" never pairs with "was" in standard English.',
        explanation: '"You" always takes "were".',
      },
      {
        id: 'm12_t06_ex3',
        type: 'fill_in_blank',
        prompt: 'Complete the polite opener: "I ___ wondering if you received my updated CV."',
        correctAnswer: 'was',
        hint: 'First-person singular Past Continuous auxiliary.',
        explanation: '"I was wondering if..." is a polite indirect opening.',
      },
    ],
    quiz: [
      {
        id: 'm12_t06_q1',
        question: 'Which sentence correctly shows two simultaneous ongoing actions?',
        options: [
          'While Sam cooked dinner, Maya was setting the table.',
          'While Sam was cooking dinner, Maya was setting the table.',
          'When Sam cooked dinner, Maya sets the table.',
          'Sam was cook while Maya set the table.',
        ],
        correctIndex: 1,
        explanation: 'Two parallel ongoing past activities both use Past Continuous cleanly.',
      },
      {
        id: 'm12_t06_q2',
        question: 'In "When I looked out the window, kids were building a snowman," what was happening first?',
        options: [
          'Looking out the window happened before they started.',
          'The kids were already building the snowman when I looked.',
          'They built it after I closed the window.',
          'Neither action happened in the past.',
        ],
        correctIndex: 1,
        explanation: 'Past Continuous indicates the activity had already begun and was underway.',
      },
    ],
    summary:
      'Past Continuous (was/were + V-ing) describes actions unfolding at a specific past time, parallel background activities, and ongoing scenes interrupted by Past Simple events.',
  }),
];
