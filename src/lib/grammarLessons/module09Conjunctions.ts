import { AcademyLessonContentSchema } from '../../types/englishAcademy';
import { buildGrammarLesson } from './lessonBuilder';

export const MODULE_09_LESSONS: AcademyLessonContentSchema[] = [
  buildGrammarLesson({
    id: 'en_gram_m09_t01',
    title: 'Coordinating Conjunctions (FANBOYS)',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 12,
    learningObjectives: [
      'Identify all seven FANBOYS coordinating conjunctions (for, and, nor, but, or, yet, so) and their meanings.',
      'Join equal words, phrases, or independent clauses smoothly with accurate comma placement.',
      'Avoid comma splices when linking two complete sentences.',
    ],
    introduction:
      'Coordinating conjunctions are the seven short linking words memorized by the acronym FANBOYS: For, And, Nor, But, Or, Yet, So. They join words, phrases, or complete clauses that carry equal grammatical weight.',
    definition:
      'A coordinating conjunction connects two or more grammatically equal elements—such as two nouns, two verbs, two phrases, or two independent clauses—showing how their ideas relate.',
    detailedEnglishExplanation:
      'Each FANBOYS conjunction signals a specific logical relationship: "for" gives a reason (formal), "and" adds information, "nor" adds a negative alternative, "but" shows contrast, "or" offers a choice, "yet" shows surprising contrast, and "so" shows a result. When a coordinating conjunction joins two independent clauses (each with its own subject and verb), place a comma right before the conjunction. When it joins only two nouns, verbs, or short phrases, do not use a comma.',
    rulesAndStructures: [
      {
        ruleTitle: 'Joining Two Independent Clauses (Use a Comma)',
        pattern: 'Independent Clause + , + FANBOYS + Independent Clause',
        explanation:
          'When both sides can stand alone as full sentences, place a comma before the coordinating conjunction.',
        examples: [
          'The train was delayed, so we took a taxi.',
          'I wanted to call you, but my battery died.',
        ],
      },
      {
        ruleTitle: 'Joining Equal Words or Phrases (No Comma)',
        pattern: 'Word/Phrase + FANBOYS + Word/Phrase',
        explanation:
          'Do not put a comma when joining just two words, two predicates, or two short phrases.',
        examples: [
          'She speaks Spanish and Portuguese.',
          'He checked the lock and turned off the lights.',
        ],
      },
      {
        ruleTitle: 'Using "Nor" with Auxiliary Inversion',
        pattern: 'Negative Clause + , nor + Auxiliary + Subject + Verb',
        explanation:
          'After "nor" joining two full clauses, invert the auxiliary verb and subject just like a question.',
        examples: ['He did not apologize, nor did he explain the delay.'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Core everyday FANBOYS: and, but, or, so.',
        explanation:
          'Start with "and" (addition), "but" (contrast), "or" (choice), and "so" (result). Check if both sides have a subject and verb before adding a comma.',
        keyRules: [
          'Use "and" to add, "but" to contrast, "or" for choices, and "so" for results.',
          'Put a comma before the conjunction when joining two complete sentences.',
        ],
        examples: [
          'I bought apples and bananas.',
          'It rained, so we stayed indoors.',
          'Do you want tea or coffee?',
        ],
      },
      Intermediate: {
        focus: 'Distinguishing "yet" vs "but" and using "for" and "nor".',
        explanation:
          '"Yet" highlights an unexpected contrast stronger than "but". "For" introduces a reason in formal writing (unlike "because", it cannot start a sentence). "Nor" links a second negative idea.',
        keyRules: [
          'Use "yet" when the second idea feels surprising after the first.',
          'Invert subject and auxiliary after "nor" when joining two clauses.',
        ],
        examples: [
          'She practiced little, yet she played brilliantly.',
          'We hurried indoors, for a storm was approaching.',
        ],
      },
      Advanced: {
        focus: 'Rhetorical pacing, omission of commas in short clauses, and sentence-initial FANBOYS.',
        explanation:
          'Modern style guides permit starting a sentence with "But", "And", or "Yet" for rhetorical punch, though "so" and "for" rarely open formal academic sentences. Very short parallel independent clauses may omit the comma in informal prose, while long clauses with internal commas benefit from semicolons or clear punctuation.',
        keyRules: [
          'Sentence-initial "But" or "Yet" creates deliberate emphasis in essays and journalism.',
          'Never pair "because" with "so" or "although" with "but" in the same two-clause sentence.',
        ],
        examples: [
          'The plan looked flawless on paper. Yet it collapsed within a week.',
          'Neither the manager knew the code, nor did the security team have a backup.',
        ],
      },
    },
    examples: ['for (reason)', 'and (addition)', 'nor (negative choice)', 'but / yet (contrast)', 'or (option)', 'so (result)'],
    exampleSentences: [
      {
        english: 'Maya packed her laptop, and her brother carried the luggage.',
        usageContext: 'Two independent clauses joined with a comma',
        highlightFocus: ', and',
        whyCorrect: 'Both sides are complete sentences with their own subjects, so the comma before "and" is required.',
      },
      {
        english: 'The restaurant is small yet surprisingly comfortable.',
        usageContext: 'Surprising contrast between adjectives',
        highlightFocus: 'yet',
        whyCorrect: '"Yet" joins two adjective phrases (no comma needed) and highlights an unexpected positive contrast.',
      },
      {
        english: 'She neither called me nor answered my text.',
        usageContext: 'Negative pair of verb phrases',
        highlightFocus: 'nor',
        whyCorrect: '"Nor" joins two verb phrases cleanly; no subject follows "nor", so no inversion occurs.',
      },
      {
        english: 'Did you finish the report, or do you need another hour?',
        sentenceType: 'interrogative',
        usageContext: 'Joining two full questions',
        highlightFocus: ', or',
        whyCorrect: 'Each question is an independent clause, separated cleanly by ", or".',
      },
    ],
    realLifeUsage: [
      'Connecting quick everyday actions in messages: "I got stuck in traffic, so I will be ten minutes late."',
      'Weighing options in meetings: "We can launch on Friday, or we can test one more build."',
      'Adding balanced contrast in essays and product reviews.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Coordinating vs Subordinating Conjunctions',
        differenceSummary:
          'Coordinating conjunctions join equal clauses; subordinating conjunctions (because, although) make one clause dependent.',
        contrastExampleA: 'It was late, so we left. (coordinating — equal clauses)',
        contrastExampleB: 'Because it was late, we left. (subordinating — dependent + main clause)',
      },
    ],
    comparisonTable: {
      columns: ['FANBOYS', 'Meaning', 'Example'],
      rows: [
        ['For', 'Reason (formal)', 'She smiled, for the news was good.'],
        ['And', 'Addition', 'We cooked dinner and washed the dishes.'],
        ['Nor', 'Negative addition', 'He cannot swim, nor can he dive.'],
        ['But / Yet', 'Contrast / Surprise', 'It is pricey, yet worth it.'],
        ['Or / So', 'Choice / Result', 'Hurry up, or we will miss the bus.'],
      ],
    },
    commonMistakes: [
      {
        incorrect: 'Because it rained, so we canceled the match.',
        correct: 'Because it rained, we canceled the match. / It rained, so we canceled the match.',
        why: 'Do not use both "because" and "so" to express the same cause-and-effect link.',
      },
      {
        incorrect: 'I opened the door, and greeted the guests.',
        correct: 'I opened the door and greeted the guests.',
        why: 'Do not insert a comma before "and" when the second half has no separate subject.',
      },
    ],
    guidedPractice: [
      {
        id: 'm09_t01_gp1',
        instruction: 'Combine the two sentences using the best FANBOYS conjunction and proper comma.',
        prompt: 'He studied all week. He passed the driving test easily.',
        modelAnswer: 'He studied all week, so he passed the driving test easily.',
      },
      {
        id: 'm09_t01_gp2',
        instruction: 'Fix the double-conjunction error.',
        prompt: 'Although she was tired, but she finished the chapter.',
        modelAnswer: 'Although she was tired, she finished the chapter. (or: She was tired, but she finished the chapter.)',
      },
    ],
    interactiveExercises: [
      {
        id: 'm09_t01_ex1',
        type: 'multiple_choice',
        prompt: 'Choose the best coordinating conjunction: "The café was noisy, ___ I managed to finish my essay."',
        options: ['for', 'yet', 'nor', 'so'],
        correctAnswer: 'yet',
        hint: 'Look for an unexpected contrast between noise and finishing an essay.',
        explanation: '"Yet" signals surprising contrast.',
      },
      {
        id: 'm09_t01_ex2',
        type: 'fill_in_blank',
        prompt: 'Complete with the inverted auxiliary: "She does not eat meat, nor ___ she drink milk."',
        correctAnswer: 'does',
        hint: 'Mirror the present-simple auxiliary used in the first clause.',
        explanation: 'After "nor" joining a full clause, invert auxiliary + subject: "nor does she...".',
      },
      {
        id: 'm09_t01_ex3',
        type: 'sentence_correction',
        prompt: 'Remove the unnecessary comma or fix the sentence: "He bought a notebook, and a pen."',
        correctAnswer: 'He bought a notebook and a pen.',
        hint: 'Are "a notebook" and "a pen" full independent clauses?',
        explanation: 'Joining two nouns requires no comma before "and".',
      },
    ],
    quiz: [
      {
        id: 'm09_t01_q1',
        question: 'Which sentence punctuates a coordinating conjunction correctly?',
        options: [
          'We arrived early, and got front-row seats.',
          'We arrived early, and we got front-row seats.',
          'We arrived early and, we got front-row seats.',
          'We, arrived early and got front-row seats.',
        ],
        correctIndex: 1,
        explanation: 'Both sides are independent clauses, so a comma goes immediately before "and".',
      },
      {
        id: 'm09_t01_q2',
        question: 'In FANBOYS, which conjunction formally introduces a reason similar to "because"?',
        options: ['Yet', 'Nor', 'For', 'Or'],
        correctIndex: 2,
        explanation: 'As a coordinating conjunction, "for" means "because" (e.g., "They cheered, for victory was theirs").',
      },
    ],
    summary:
      'FANBOYS conjunctions (for, and, nor, but, or, yet, so) connect equal grammatical units. Put a comma before them only when they link two complete independent clauses.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m09_t02',
    title: 'Subordinating Conjunctions',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Recognize common subordinating conjunctions of time, cause, condition, contrast, and purpose.',
      'Build complex sentences correctly whether the dependent clause comes first or second.',
      'Eliminate dependent-clause sentence fragments.',
    ],
    introduction:
      'Subordinating conjunctions link an unequal pair of ideas: they turn one clause into a dependent (subordinate) clause and attach it to an independent main clause.',
    definition:
      'A subordinating conjunction introduces a dependent clause and specifies its logical relationship—such as time, cause, condition, contrast, or purpose—to the main clause.',
    detailedEnglishExplanation:
      'Unlike FANBOYS, a subordinating conjunction stays glued to the clause it introduces. Words like "because", "although", "since", "while", "if", "unless", "when", "until", and "so that" make their clause incomplete on its own. When the dependent clause comes BEFORE the main clause, separate them with a comma. When the dependent clause comes AFTER the main clause, you normally omit the comma (except for strong contrast clauses with "although" or "even though" where a comma is optional or common).',
    rulesAndStructures: [
      {
        ruleTitle: 'Dependent Clause First (Use a Comma)',
        pattern: 'Subordinator + Dependent Clause + , + Main Clause',
        explanation:
          'Opening a sentence with a subordinate clause signals readers with a comma right before the main subject.',
        examples: [
          'Although the hike was steep, everyone reached the summit.',
          'When the bell rings, step away from the counter.',
        ],
      },
      {
        ruleTitle: 'Main Clause First (Usually No Comma)',
        pattern: 'Main Clause + Subordinator + Dependent Clause',
        explanation:
          'When the main clause leads, the subordinating conjunction itself marks the boundary—no comma is needed for essential time, reason, or condition clauses.',
        examples: [
          'We canceled the picnic because the wind picked up.',
          'Call me as soon as you land.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'High-frequency subordinators: because, when, before, after, if.',
        explanation:
          'Use "because" for reasons, "if" for conditions, and "when / before / after" for time order. Never leave a "because..." clause standing alone as a formal sentence.',
        keyRules: [
          'Always attach a "because" or "when" clause to a full main clause.',
          'Use a comma after the first clause if it starts with the conjunction.',
        ],
        examples: [
          'Because it was snowing, schools closed early.',
          'I brush my teeth before I go to bed.',
        ],
      },
      Intermediate: {
        focus: 'Contrast and time nuances: although, even though, whereas, while, since, unless.',
        explanation:
          'Distinguish "while" (simultaneous time OR contrast) from "whereas" (pure contrast). Remember that "unless" means "if not", so do not add another negative verb after it.',
        keyRules: [
          '"Since" can express either starting time or cause ("because").',
          '"Although" is followed by a subject + verb, never a bare noun phrase (that is "despite").',
        ],
        examples: [
          'Whereas solar costs fell, battery demand soared.',
          'You will miss the discount unless you register today.',
        ],
      },
      Advanced: {
        focus: 'Subordinating conjunctions vs prepositions & concessive precision.',
        explanation:
          'Pair "although / even though" (+ clause) cleanly against "despite / in spite of" (+ noun/gerund), and "because" (+ clause) against "because of / due to" (+ noun). Subtle subordinators like "inasmuch as", "provided that", and "lest" carry formal register constraints.',
        keyRules: [
          'Use "even though" for stronger, factual concession and "even if" for hypothetical concession.',
          'Keep register consistent when choosing "in order that" or "provided that" in academic prose.',
        ],
        examples: [
          'Even if the budget doubles, the timeline remains tight.',
          'Even though the budget doubled, the team missed the deadline.',
        ],
      },
    },
    examples: ['because / since / as (cause)', 'although / even though / whereas (contrast)', 'when / while / until / before (time)', 'if / unless / provided that (condition)'],
    exampleSentences: [
      {
        english: 'Even though the flight arrived late, we made our connection.',
        usageContext: 'Initial concessive dependent clause with comma',
        highlightFocus: 'Even though ... ,',
        whyCorrect: 'The dependent clause comes first and ends cleanly with a comma before the main clause.',
      },
      {
        english: 'She kept silent until the presenter finished speaking.',
        usageContext: 'Time clause following the main clause',
        highlightFocus: 'until',
        whyCorrect: 'No comma is needed because the essential time clause comes after the main clause.',
      },
      {
        english: 'Unless you back up the folder, those edits could disappear.',
        usageContext: 'Negative condition without double negative',
        highlightFocus: 'Unless you back up',
        whyCorrect: '"Unless" already carries negative force ("if you do not").',
      },
      {
        english: 'Why did you leave before the session ended?',
        sentenceType: 'interrogative',
        usageContext: 'Subordinate time clause inside a question',
        highlightFocus: 'before the session ended',
        whyCorrect: 'Only the main clause uses question word order; the subordinate clause stays subject + verb.',
      },
    ],
    realLifeUsage: [
      'Explaining delays politely at work: "Since the client moved the deadline, we rescheduled our review."',
      'Setting clear rules: "Do not unplug the drive while the light is blinking."',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Although (Conjunction) vs Despite (Preposition)',
        differenceSummary:
          '"Although" introduces a full clause (subject + verb); "despite" takes only a noun phrase or -ing form.',
        contrastExampleA: 'Although it rained heavily, we went out.',
        contrastExampleB: 'Despite the heavy rain, we went out.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Although the traffic was terrible, but we arrived on time.',
        correct: 'Although the traffic was terrible, we arrived on time.',
        why: 'Never use "but" after an "although" clause—one conjunction is enough.',
      },
      {
        incorrect: 'Unless you don’t hurry, we will be late.',
        correct: 'Unless you hurry, we will be late.',
        why: '"Unless" means "if... not", so adding "don’t" reverses the intended meaning.',
      },
    ],
    guidedPractice: [
      {
        id: 'm09_t02_gp1',
        instruction: 'Rewrite starting with "Because" and check comma placement.',
        prompt: 'The bridge was closed, so drivers took a detour.',
        modelAnswer: 'Because the bridge was closed, drivers took a detour.',
      },
      {
        id: 'm09_t02_gp2',
        instruction: 'Fix the fragment by attaching it to a main idea.',
        prompt: 'Whenever my phone updates overnight.',
        modelAnswer: 'Whenever my phone updates overnight, my alarms reset quietly.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm09_t02_ex1',
        type: 'multiple_choice',
        prompt: 'Choose the right word: "___ the heavy snow, all trains ran on schedule."',
        options: ['Although', 'Despite', 'Because', 'Even though'],
        correctAnswer: 'Despite',
        hint: '"The heavy snow" is a noun phrase with no verb.',
        explanation: 'Use the preposition "Despite" before a noun phrase; "Although" requires a verb clause.',
      },
      {
        id: 'm09_t02_ex2',
        type: 'sentence_correction',
        prompt: 'Correct the sentence: "Even though he studied hard, yet he felt nervous."',
        correctAnswer: 'Even though he studied hard, he felt nervous.',
        hint: 'Drop the redundant coordinating conjunction.',
        explanation: 'Do not pair "even though" with "yet" or "but".',
      },
      {
        id: 'm09_t02_ex3',
        type: 'fill_in_blank',
        prompt: 'Complete with one subordinating conjunction meaning "if not": "We cannot board ___ we show our passports."',
        correctAnswer: 'unless',
        hint: 'Think of the one-word equivalent of "if we do not".',
        explanation: '"Unless" + affirmative verb expresses "if... not".',
      },
    ],
    quiz: [
      {
        id: 'm09_t02_q1',
        question: 'Which sentence needs a comma because of clause order?',
        options: [
          'Call me before you leave.',
          'Before you leave call me.',
          'We left because it got dark.',
          'I stayed until the movie ended.',
        ],
        correctIndex: 1,
        explanation: 'When the dependent clause leads ("Before you leave,"), a comma must separate it from the main clause.',
      },
      {
        id: 'm09_t02_q2',
        question: 'Which pair expresses a purely hypothetical condition rather than a known fact?',
        options: ['Even though', 'Even if', 'Because', 'Whereas'],
        correctIndex: 1,
        explanation: '"Even if" introduces an imagined or conditional situation; "even though" introduces a real fact.',
      },
    ],
    summary:
      'Subordinating conjunctions create complex sentences by linking dependent clauses of time, cause, contrast, or condition to a main clause—always with a comma when the dependent clause comes first.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m09_t03',
    title: 'Correlative Conjunctions',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Use common correlative pairs accurately: both...and, either...or, neither...nor, not only...but also, whether...or.',
      'Maintain strict grammatical parallelism after each half of the pair.',
      'Apply correct subject-verb agreement with paired subjects.',
    ],
    introduction:
      'Correlative conjunctions work in balanced teams—two-part pairs such as "either... or" and "not only... but also" that emphasize the connection between two equal ideas.',
    definition:
      'Correlative conjunctions are paired conjunctions used in different parts of a sentence to join balanced grammatical units of equal importance.',
    detailedEnglishExplanation:
      'Because correlative conjunctions come in pairs, two rules govern almost every test question about them. First, keep parallel structure: whatever grammatical form follows the first conjunction (noun, prepositional phrase, infinitive, or clause) must match the form following the second conjunction. Second, for subject-verb agreement: "both A and B" always takes a plural verb, whereas with "either A or B", "neither A nor B", and "not only A but also B", the verb agrees with the CLOSER subject (B).',
    rulesAndStructures: [
      {
        ruleTitle: 'Strict Parallelism Rule',
        pattern: 'Part 1 + [Form X] + Part 2 + [Form X]',
        explanation:
          'Place the first conjunction right before the elements being compared so both sides share the exact same structure.',
        examples: [
          'She wants either to study medicine or to study law.',
          'Not only the timing but also the tone felt wrong.',
        ],
      },
      {
        ruleTitle: 'Proximity Rule for Subject-Verb Agreement',
        pattern: 'Either [S1] or [S2] + Verb (agrees with S2)',
        explanation:
          'With either/or, neither/nor, and not only/but also, match the verb to the noun nearest the verb.',
        examples: [
          'Neither the manager nor the clerks know the password.',
          'Either the players or the coach is speaking first.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Core pairs: both... and, either... or, neither... nor.',
        explanation:
          'Use "both... and" for two true things, "either... or" for two choices, and "neither... nor" to reject both choices without using "not".',
        keyRules: [
          '"Both A and B" always uses a plural verb.',
          'Do not say "neither... or"; always pair "neither" with "nor".',
        ],
        examples: [
          'Both Mia and Leo are ready.',
          'We can eat either pasta or rice.',
        ],
      },
      Intermediate: {
        focus: 'Verb agreement by proximity & "not only... but also".',
        explanation:
          'Put the plural noun second in "either/neither" sentences whenever possible because it sounds smoother ("Either the teacher or the students are..."). Watch placement of "not only" before verbs vs nouns.',
        keyRules: [
          'Match the verb to the closer noun in either/or and neither/nor.',
          'Keep both halves parallel: "not only fast but also accurate".',
        ],
        examples: [
          'Neither the keys nor my wallet was on the desk.',
          'The update is not only faster but also safer.',
        ],
      },
      Advanced: {
        focus: 'Fronted "Not only..." inversion and "whether... or" vs "if".',
        explanation:
          'When "Not only" opens a sentence before an independent clause, invert the auxiliary and subject: "Not only did she finish early, but she also checked every figure." Use "whether... or" rather than "if" when presenting alternatives or following prepositions.',
        keyRules: [
          'Invert auxiliary + subject after sentence-initial "Not only...".',
          'Use "neither... nor" rather than "neither... or" in all formal prose.',
        ],
        examples: [
          'Not only did the team meet the target, but it also cut costs by 12%.',
          'Success depends on whether we adapt quickly or resist change.',
        ],
      },
    },
    examples: ['both ... and', 'either ... or', 'neither ... nor', 'not only ... but also', 'whether ... or'],
    exampleSentences: [
      {
        english: 'Both clarity and brevity improve workplace emails.',
        usageContext: 'Plural verb with both...and',
        highlightFocus: 'Both clarity and brevity improve',
        whyCorrect: '"Both X and Y" forms a compound plural subject, taking plural "improve".',
      },
      {
        english: 'Neither the captain nor the sailors have seen that island.',
        usageContext: 'Proximity agreement with plural closer subject',
        highlightFocus: 'nor the sailors have',
        whyCorrect: 'The closer noun "sailors" is plural, so the verb is "have".',
      },
      {
        english: 'She not only designed the poster but also printed fifty copies.',
        usageContext: 'Parallel past-tense verbs',
        highlightFocus: 'not only designed ... but also printed',
        whyCorrect: 'Both parts introduce past-tense verbs cleanly.',
      },
      {
        english: 'Will we meet either on Tuesday or on Wednesday?',
        sentenceType: 'interrogative',
        usageContext: 'Parallel prepositional phrases in a question',
        highlightFocus: 'either on Tuesday or on Wednesday',
        whyCorrect: '"Either" and "or" both sit right before "on + day".',
      },
    ],
    realLifeUsage: [
      'Giving clear choices: "You can either reset your password or sign in with a code."',
      'Highlighting double benefits in reviews: "The tool is not only affordable but also reliable."',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Both...and vs Neither...nor Agreement',
        differenceSummary:
          '"Both A and B" is always plural, even when A and B are singular; "Neither A nor B" follows the closer noun B.',
        contrastExampleA: 'Both Ali and Sam are attending.',
        contrastExampleB: 'Neither Ali nor Sam is attending.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Neither the bus or the train runs after midnight.',
        correct: 'Neither the bus nor the train runs after midnight.',
        why: 'Always pair "neither" with "nor", never "or".',
      },
      {
        incorrect: 'He not only likes swimming but also to cycle.',
        correct: 'He likes not only swimming but also cycling.',
        why: 'Match the grammatical forms (-ing + -ing) and place "not only" right before the first item.',
      },
    ],
    guidedPractice: [
      {
        id: 'm09_t03_gp1',
        instruction: 'Choose the right verb form using the proximity rule.',
        prompt: 'Either my cousins or my sister (is / are) bringing dessert.',
        modelAnswer: 'Either my cousins or my sister is bringing dessert.',
      },
      {
        id: 'm09_t03_gp2',
        instruction: 'Fix the parallelism.',
        prompt: 'The course is both useful for beginners and helps advanced learners.',
        modelAnswer: 'The course is useful both for beginners and for advanced learners. (or: ...both teaches beginners and challenges advanced learners.)',
      },
    ],
    interactiveExercises: [
      {
        id: 'm09_t03_ex1',
        type: 'multiple_choice',
        prompt: 'Choose the correct verb: "Neither the director nor the actors ___ satisfied with the sound."',
        options: ['was', 'were', 'is', 'has been'],
        correctAnswer: 'were',
        hint: 'Check the noun closest to the blank: "actors".',
        explanation: 'With "neither... nor", the verb agrees with the nearer plural subject "actors".',
      },
      {
        id: 'm09_t03_ex2',
        type: 'fill_in_blank',
        prompt: 'Complete the pair: "We must decide ___ to postpone the event or move it indoors."',
        correctAnswer: 'whether',
        hint: 'Which word pairs naturally with "or" to express two possibilities?',
        explanation: '"Whether... or" introduces two alternatives cleanly.',
      },
      {
        id: 'm09_t03_ex3',
        type: 'sentence_correction',
        prompt: 'Fix the conjunction pair: "She wants neither coffee or tea."',
        correctAnswer: 'She wants neither coffee nor tea.',
        hint: 'Check the second half of "neither...".',
        explanation: '"Neither" always pairs with "nor".',
      },
    ],
    quiz: [
      {
        id: 'm09_t03_q1',
        question: 'Which sentence has correct parallel structure?',
        options: [
          'They will both visit Rome and staying in Florence.',
          'They will visit both Rome and Florence.',
          'Both they will visit Rome and Florence.',
          'They will both visit Rome and to Florence.',
        ],
        correctIndex: 1,
        explanation: 'Placing "both" right before "Rome" pairs two proper nouns cleanly.',
      },
      {
        id: 'm09_t03_q2',
        question: 'Choose the right sentence with sentence-initial "Not only":',
        options: [
          'Not only he arrived late, but he also forgot his notes.',
          'Not only did he arrive late, but he also forgot his notes.',
          'Not only arrived he late, but he also forgot his notes.',
          'Not only he did arrive late, and he also forgot his notes.',
        ],
        correctIndex: 1,
        explanation: 'Fronting "Not only" before a clause triggers subject-auxiliary inversion ("did he arrive").',
      },
    ],
    summary:
      'Correlative conjunctions work in matched pairs (both...and, either...or, neither...nor, not only...but also, whether...or). Keep both halves strictly parallel and match verbs to the nearer subject with or/nor.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m09_t04',
    title: 'Compound Conjunctions',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 12,
    learningObjectives: [
      'Recognize multi-word compound conjunctions such as as long as, as soon as, in order that, even if, provided that, and as if.',
      'Use multi-word conjunctions smoothly to express precise conditions, time, manner, and purpose.',
      'Avoid breaking or misspelling fixed multi-word conjunction phrases.',
    ],
    introduction:
      'Not every conjunction is a single word. English relies heavily on multi-word "compound conjunctions" like "as soon as", "as long as", "even though", and "provided that" to express exact logical links.',
    definition:
      'A compound conjunction is a fixed multi-word expression that functions as a single conjunction joining clauses.',
    detailedEnglishExplanation:
      'Compound conjunctions function just like single-word subordinating conjunctions: they introduce a dependent clause and show time ("as soon as"), condition ("as long as", "provided that", "in case"), purpose ("so that", "in order that"), concession ("even though", "even if"), or manner ("as if", "as though"). Treat the entire multi-word unit as inseparable, and remember that present-tense verbs normally follow time and condition conjunctions even when referring to the future.',
    rulesAndStructures: [
      {
        ruleTitle: 'Present Verb After Future Time/Condition Conjunctions',
        pattern: 'as soon as / as long as / provided that + Present Simple + , + Future Main Clause',
        explanation:
          'Do not put "will" inside an "as soon as" or "provided that" clause when talking about the future.',
        examples: [
          'Text me as soon as you reach the gate.',
          'You may borrow my camera provided that you return it tomorrow.',
        ],
      },
      {
        ruleTitle: 'Unreal Manner with "As if / As though"',
        pattern: 'Verb + as if / as though + Past / Past Perfect (for unreal situations)',
        explanation:
          'When describing something imaginary or untrue, shift the verb back into the past tense (or "were").',
        examples: ['He talks as if he owned the entire building.'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Everyday phrases: as soon as, as long as, so that.',
        explanation:
          'Use "as soon as" for immediate time, "as long as" for a condition, and "so that" for purpose.',
        keyRules: [
          'Use present tense after "as soon as": "as soon as she arrives" (not "will arrive").',
          'Keep every word in the phrase together.',
        ],
        examples: [
          'We will eat as soon as Dad gets home.',
          'I left early so that I could catch the train.',
        ],
      },
      Intermediate: {
        focus: 'Conditionals & precautions: provided that, in case, even if, as though.',
        explanation:
          '"In case" prepares ahead of time for a possibility ("Take a jacket in case it gets cold"), unlike "if", which waits for the condition to happen.',
        keyRules: [
          'Use "in case" for precautions; avoid "will" after it.',
          '"As long as" can mean duration OR condition ("only if").',
        ],
        examples: [
          'Save a spare copy in case the power goes out.',
          'As long as everyone agrees, we can start today.',
        ],
      },
      Advanced: {
        focus: 'Formal register & subjunctive shifts: in order that, inasmuch as, as if + were/had.',
        explanation:
          'In academic and legal English, "provided (that)", "on condition that", and "inasmuch as" tighten precision. With "as if / as though", real impressions can use present tense ("It looks as if it’s going to rain"), while contrary-to-fact comparisons take "were" or past perfect.',
        keyRules: [
          'Separate factual appearances from counterfactual "as if / as though" clauses by verb tense.',
          'Prefer concise "so that" or "to" over wordy "in order that" unless formality requires it.',
        ],
        examples: [
          'She smiled as though nothing had happened.',
          'Funding continues provided that milestones are audited quarterly.',
        ],
      },
    },
    examples: ['as soon as', 'as long as', 'so that', 'in case', 'provided that', 'as if / as though'],
    exampleSentences: [
      {
        english: 'I wrote down the address in case my phone loses signal.',
        usageContext: 'Precaution for a future possibility',
        highlightFocus: 'in case ... loses',
        whyCorrect: 'Present simple "loses" follows "in case" to describe preparing ahead of time.',
      },
      {
        english: 'As soon as the projector warms up, we will begin the briefing.',
        usageContext: 'Immediate sequence with comma after initial clause',
        highlightFocus: 'As soon as ... ,',
        whyCorrect: 'Present verb "warms" expresses future time inside the compound time clause.',
      },
      {
        english: 'They spoke quietly so that the baby would not wake up.',
        usageContext: 'Purpose clause',
        highlightFocus: 'so that',
        whyCorrect: '"So that + modal (would/could/can)" states clear purpose.',
      },
      {
        english: 'Will you join us provided that the meeting ends before five?',
        sentenceType: 'interrogative',
        usageContext: 'Formal conditional in a question',
        highlightFocus: 'provided that',
        whyCorrect: '"Provided that" introduces the strict condition "only if".',
      },
    ],
    realLifeUsage: [
      'Making practical promises: "You can go out as long as your homework is done."',
      'Planning backups: "Bring cash in case the card reader is offline."',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'In Case vs If',
        differenceSummary:
          '"In case" means doing Action A now to be ready for B; "if" means doing Action A only when B happens.',
        contrastExampleA: 'Take an umbrella in case it rains. (bring it now either way)',
        contrastExampleB: 'Open your umbrella if it rains. (open it only when rain starts)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Call me as soon as you will arrive.',
        correct: 'Call me as soon as you arrive.',
        why: 'Use present simple—not "will"—inside future time clauses after "as soon as".',
      },
      {
        incorrect: 'As far as I remember, provided you study, you pass.',
        correct: 'Provided that you study regularly, you will make steady progress.',
        why: 'Use future "will" or a modal in the main clause when stating a future result.',
      },
    ],
    guidedPractice: [
      {
        id: 'm09_t04_gp1',
        instruction: 'Choose between "if" and "in case".',
        prompt: 'Keep my number handy (if / in case) you get lost.',
        modelAnswer: 'Keep my number handy in case you get lost.',
      },
      {
        id: 'm09_t04_gp2',
        instruction: 'Fix the future verb error.',
        prompt: 'We can leave as soon as the rain will stop.',
        modelAnswer: 'We can leave as soon as the rain stops.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm09_t04_ex1',
        type: 'multiple_choice',
        prompt: 'Select the best compound conjunction: "Take an extra charger ___ the battery drains quickly."',
        options: ['as if', 'in case', 'so that', 'even though'],
        correctAnswer: 'in case',
        hint: 'You are preparing beforehand for a possible problem.',
        explanation: '"In case" introduces a precaution.',
      },
      {
        id: 'm09_t04_ex2',
        type: 'sentence_correction',
        prompt: 'Correct the tense: "Let me know as soon as he will send the file."',
        correctAnswer: 'Let me know as soon as he sends the file.',
        hint: 'Replace future "will send" with present simple.',
        explanation: 'Time clauses with "as soon as" take present simple for future events.',
      },
      {
        id: 'm09_t04_ex3',
        type: 'fill_in_blank',
        prompt: 'Complete the manner phrase: "He looked ___ he had seen a ghost."',
        correctAnswer: 'as if',
        acceptableAnswers: ['as though'],
        hint: 'Two-word expression showing an unreal comparison.',
        explanation: '"As if" (or "as though") + past perfect expresses an unreal impression.',
      },
    ],
    quiz: [
      {
        id: 'm09_t04_q1',
        question: 'Which sentence uses "as long as" to state a condition?',
        options: [
          'The bridge is as long as a mile.',
          'You can stay here as long as you keep quiet.',
          'Wait as long as you want in the lobby.',
          'The ribbon was as long as the table.',
        ],
        correctIndex: 1,
        explanation: 'Here "as long as" means "only if / provided that".',
      },
      {
        id: 'm09_t04_q2',
        question: 'Which sentence correctly expresses precaution rather than waiting for an event?',
        options: [
          'Pack a flashlight if the power goes out.',
          'Pack a flashlight in case the power goes out.',
          'Pack a flashlight as soon as the power goes out.',
          'Pack a flashlight as if the power goes out.',
        ],
        correctIndex: 1,
        explanation: '"In case" means preparing in advance for a possibility.',
      },
    ],
    summary:
      'Compound conjunctions (as soon as, as long as, in case, so that, provided that, as if) work as single multi-word links. Remember to use present tenses after future time/condition links.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m09_t05',
    title: 'Conjunctions vs Transition Words',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Distinguish true conjunctions (but, although) from conjunctive adverbs / transition words (however, therefore, meanwhile, moreover).',
      'Punctuate transition words properly with periods or semicolons instead of comma splices.',
      'Choose the right connector for sentence structure and essay flow.',
    ],
    introduction:
      'Many learners treat "however" and "therefore" like "but" and "so", creating comma splices. Knowing the grammatical difference between a conjunction and a transition word fixes one of the most common writing errors in English.',
    definition:
      'Conjunctions grammatically join two clauses inside one sentence; transition words (conjunctive adverbs) link ideas logically across separate sentences or semicolon-separated clauses without grammatically joining them.',
    detailedEnglishExplanation:
      'Words like "however", "therefore", "moreover", "nevertheless", "consequently", and "meanwhile" are adverbs, NOT conjunctions. Because they do not have the grammatical power to weld two independent clauses together with only a comma, writing "It rained, however we stayed" is a comma splice. To use a transition word between two complete clauses, either end the first sentence with a period ("It rained. However, we stayed.") or join them with a semicolon before the transition and a comma after it ("It rained; however, we stayed."). True conjunctions can only sit at the clause boundary; transition words can even move inside the second clause ("We stayed, however, until dark.").',
    rulesAndStructures: [
      {
        ruleTitle: 'Period + Transition Word + Comma',
        pattern: 'Clause 1. + Transition + , + Clause 2.',
        explanation:
          'Start a fresh sentence with the transition word followed by a comma.',
        examples: ['Sales dropped in March. However, they recovered in April.'],
      },
      {
        ruleTitle: 'Semicolon + Transition Word + Comma',
        pattern: 'Clause 1; + transition + , + Clause 2.',
        explanation:
          'Use a semicolon—never a comma alone—before a transition word that sits between two complete clauses.',
        examples: ['The roads iced over; therefore, buses ran slowly.'],
      },
      {
        ruleTitle: 'Mid-Clause Mobility Test',
        pattern: 'Subject + , transition, + Verb',
        explanation:
          'Unlike conjunctions, transition words can move mid-sentence between commas.',
        examples: ['The plan, however, needed more testing.'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Recognizing "however" vs "but" and "therefore" vs "so".',
        explanation:
          'Remember: use a comma before "but" and "so", but use a period (or semicolon) before "however" and "therefore".',
        keyRules: [
          'Do not write ", however," between two complete sentences.',
          'Start a new sentence: ". However," or ". Therefore,".',
        ],
        examples: [
          'I was tired, but I finished.',
          'I was tired. However, I finished.',
        ],
      },
      Intermediate: {
        focus: 'Punctuating common transitions: however, therefore, moreover, instead, meanwhile.',
        explanation:
          'Use the semicolon + transition + comma pattern to link closely connected clauses smoothly in reports and essays.',
        keyRules: [
          'Never join two independent clauses with ", therefore," or ", moreover,".',
          'Transition words take a comma after them when opening a sentence.',
        ],
        examples: [
          'She missed the flight; consequently, she joined by video.',
          'Meanwhile, the rest of the team set up the stage.',
        ],
      },
      Advanced: {
        focus: 'Rhetorical movement and concise transitions in academic prose.',
        explanation:
          'Moving a transition mid-clause ("This assumption, nevertheless, ignores seasonality") lets you put key subject nouns in the powerful opening slot of the sentence. Avoid stacking heavy transitions at the start of every sentence.',
        keyRules: [
          'Test connectors with movement: if it can sit after the subject, it is a transition adverb, not a conjunction.',
          'Pair contrasting structures deliberately: "although" (subordination), "yet" (coordination), "nevertheless" (transition).',
        ],
        examples: [
          'The data looked promising; the sample size, however, remained too small.',
          'Although the sample was small, the trend was consistent.',
        ],
      },
    },
    examples: ['but (conjunction) vs however (transition)', 'so (conjunction) vs therefore (transition)', 'although (subordinator) vs nevertheless (transition)'],
    exampleSentences: [
      {
        english: 'The lab lost power; therefore, the experiment restarted at noon.',
        usageContext: 'Semicolon before transition word + comma after',
        highlightFocus: '; therefore,',
        whyCorrect: 'Semicolon safely joins the two independent clauses while "therefore" shows result.',
      },
      {
        english: 'We expected delays. Instead, the train arrived two minutes early.',
        usageContext: 'Separate sentence with transition opener',
        highlightFocus: '. Instead,',
        whyCorrect: 'A period closes the first clause; "Instead," opens the next cleanly.',
      },
      {
        english: 'The software is free; it does, however, require an account.',
        usageContext: 'Mid-clause transition offset by commas',
        highlightFocus: ', however,',
        whyCorrect: 'Transition words can move inside the second clause, unlike conjunctions.',
      },
      {
        english: 'Did the budget shrink, or did priorities shift instead?',
        sentenceType: 'interrogative',
        usageContext: 'True conjunction joining questions with end-position transition adverb',
        highlightFocus: ', or ... instead',
        whyCorrect: '"Or" joins the two clauses; "instead" acts as an adverb.',
      },
    ],
    realLifeUsage: [
      'Writing clean business emails without run-on ", however," errors.',
      'Scoring higher on IELTS/PTE writing criteria for accurate punctuation and cohesion.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Although vs However',
        differenceSummary:
          '"Although" subordinates a clause inside one sentence without a semicolon; "however" needs a period or semicolon between two full clauses.',
        contrastExampleA: 'Although the price rose, demand stayed strong.',
        contrastExampleB: 'The price rose; however, demand stayed strong.',
      },
    ],
    comparisonTable: {
      columns: ['Function', 'Conjunction (joins clauses)', 'Transition Word (needs . or ;)'],
      rows: [
        ['Contrast', 'but, yet, although', 'however, nevertheless, instead'],
        ['Result', 'so', 'therefore, consequently, thus'],
        ['Addition', 'and', 'moreover, furthermore, in addition'],
      ],
    },
    commonMistakes: [
      {
        incorrect: 'He trained every day, however he did not win.',
        correct: 'He trained every day; however, he did not win. (or: He trained every day, but he did not win.)',
        why: 'Using a comma alone before "however" between two full clauses creates a comma splice.',
      },
      {
        incorrect: 'Although he was exhausted, however he kept driving.',
        correct: 'Although he was exhausted, he kept driving.',
        why: 'Do not mix "although" and "however" on the same contrast.',
      },
    ],
    guidedPractice: [
      {
        id: 'm09_t05_gp1',
        instruction: 'Fix the comma splice using a semicolon and comma.',
        prompt: 'The museum was closed, therefore we walked through the park.',
        modelAnswer: 'The museum was closed; therefore, we walked through the park.',
      },
      {
        id: 'm09_t05_gp2',
        instruction: 'Move "however" after the subject of the second sentence.',
        prompt: 'I dislike long flights. However, I love visiting new cities.',
        modelAnswer: 'I dislike long flights. I love visiting new cities, however. (or: I do, however, love visiting new cities.)',
      },
    ],
    interactiveExercises: [
      {
        id: 'm09_t05_ex1',
        type: 'multiple_choice',
        prompt: 'Which option avoids a comma splice?',
        options: [
          'The battery died, therefore my notes disappeared.',
          'The battery died; therefore, my notes disappeared.',
          'The battery died, therefore, my notes disappeared.',
          'The battery died; so, my notes disappeared.',
        ],
        correctAnswer: 'The battery died; therefore, my notes disappeared.',
        hint: 'Look for semicolon + transition word + comma.',
        explanation: '"Therefore" is a transition adverb and requires a semicolon or period before it when linking full clauses.',
      },
      {
        id: 'm09_t05_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the punctuation error: "She speaks three languages, moreover she reads Latin."',
        correctAnswer: 'She speaks three languages; moreover, she reads Latin.',
        acceptableAnswers: ['She speaks three languages. Moreover, she reads Latin.'],
        hint: '"Moreover" is a transition word, not a coordinating conjunction.',
        explanation: 'Replace the comma before "moreover" with a semicolon or period and put a comma after "moreover".',
      },
      {
        id: 'm09_t05_ex3',
        type: 'identify_form',
        prompt: 'Which word in this list is a true subordinating conjunction rather than a transition word?',
        options: ['However', 'Therefore', 'Although', 'Meanwhile'],
        correctAnswer: 'Although',
        hint: 'Which word cannot move freely to the middle of the second sentence?',
        explanation: '"Although" is a subordinating conjunction; the others are transition adverbs.',
      },
    ],
    quiz: [
      {
        id: 'm09_t05_q1',
        question: 'Why is "It is cold, however, the sun is shining" punctuated incorrectly?',
        options: [
          '"However" cannot be used with weather.',
          'A transition word cannot join two independent clauses with only a comma.',
          'You cannot put a comma after "however".',
          '"Is shining" must be past tense.',
        ],
        correctIndex: 1,
        explanation: 'Two independent clauses linked by a transition adverb require a semicolon or a period before it.',
      },
      {
        id: 'm09_t05_q2',
        question: 'Which rewrite correctly uses a mid-clause transition?',
        options: [
          'The results, but, were surprising.',
          'The results, although, were surprising.',
          'The results, however, were surprising.',
          'The results, so, were surprising.',
        ],
        correctIndex: 2,
        explanation: 'Only transition adverbs like "however" can sit inside a single clause between commas.',
      },
    ],
    summary:
      'True conjunctions (and, but, although) join clauses inside one sentence; transition words (however, therefore, moreover) bridge complete clauses using a period or semicolon plus a comma.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m09_t06',
    title: 'Parallel Structure with Conjunctions',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Keep grammatical forms matched across coordinating and correlative conjunctions.',
      'Spot and repair faulty parallelism in lists, comparisons, and verb phrases.',
      'Write crisp, rhythmic sentences for essays, résumés, and presentations.',
    ],
    introduction:
      'Conjunctions act like balance scales: when you link two or more items with "and", "or", "but", or "both...and", readers expect the items to share the same grammatical shape.',
    definition:
      'Parallel structure (parallelism) means using the same grammatical form—such as all nouns, all -ing gerunds, all infinitives, or all finite clauses—for ideas joined by conjunctions.',
    detailedEnglishExplanation:
      'If you start a list with "-ing" gerunds ("hiking, swimming, and cycling"), finishing with "to camp" breaks the rhythm and feels clumsy. Parallelism applies equally to words, phrases, infinitives (keep "to" before each or only before the first, consistently), prepositional phrases, and full clauses. In comparisons with "than" or "as", compare like with like (actions with actions, things with things).',
    rulesAndStructures: [
      {
        ruleTitle: 'Parallel Series with Coordinating Conjunctions',
        pattern: 'Form A, Form A, and Form A',
        explanation:
          'Every item in a list joined by "and" or "or" must share the same grammatical part of speech or phrase pattern.',
        examples: [
          'The workshop teaches planning, drafting, and editing.',
          'We need someone who arrives on time and works calmly.',
        ],
      },
      {
        ruleTitle: 'Infinitive Consistency Rule',
        pattern: 'to V1, to V2, and to V3  OR  to V1, V2, and V3',
        explanation:
          'Either repeat "to" before every verb in the list or use "to" once before the first verb—never drop it on only the middle or final item unevenly.',
        examples: [
          'She likes to read, write, and paint.',
          'She likes to read, to write, and to paint.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Matching simple nouns, adjectives, and verbs in lists.',
        explanation:
          'Keep lists consistent: all "-ing" words or all base verbs or all adjectives.',
        keyRules: [
          'Match "-ing" with "-ing": "running and jumping", not "running and to jump".',
          'Match adjectives with adjectives: "kind, patient, and helpful".',
        ],
        examples: [
          'I enjoy cooking, baking, and gardening.',
          'The room is bright, clean, and quiet.',
        ],
      },
      Intermediate: {
        focus: 'Matching phrases, prepositions, and clause types.',
        explanation:
          'Watch out for mixing a noun phrase with a full clause ("We discussed the cost and how long it takes" vs "We discussed the cost and the timeline").',
        keyRules: [
          'Check each side of "and", "but", and "or" as if they were side-by-side bullets.',
          'Repeat shared prepositions or articles cleanly when needed for clarity.',
        ],
        examples: [
          'Success depends on clear goals and steady effort.',
          'Check the cables, test the mic, and start the recording.',
        ],
      },
      Advanced: {
        focus: 'Parallelism in comparisons, correlatives, and executive/academic prose.',
        explanation:
          'Maintain strict parallelism across "rather than", "as well as", "both...and", and "not only...but also". Compare equivalent structures ("Writing clearly matters more than using long words", not "...more than long words").',
        keyRules: [
          'Keep infinitive/gerund symmetry around "than" and "rather than".',
          'Place prepositions and articles deliberately so parallel scopes cannot be misread.',
        ],
        examples: [
          'She chose to revise the draft herself rather than hire an editor.',
          'Investors look for both strong margins and disciplined governance.',
        ],
      },
    },
    examples: ['reading, writing, and speaking (parallel gerunds)', 'fast, accurate, and affordable (parallel adjectives)', 'on land, at sea, or in the air (parallel phrases)'],
    exampleSentences: [
      {
        english: 'The job requires clear communication, careful research, and quick problem-solving.',
        usageContext: 'Three parallel noun phrases in a list',
        highlightFocus: 'clear communication, careful research, and quick problem-solving',
        whyCorrect: 'Each list item follows the pattern [adjective + noun].',
      },
      {
        english: 'You can pay either by card at the desk or through the app before arrival.',
        usageContext: 'Parallel prepositional phrases with either...or',
        highlightFocus: 'either by card ... or through the app',
        whyCorrect: 'Both halves start with a preposition of method.',
      },
      {
        english: 'She prefers cooking at home to eating out.',
        usageContext: 'Parallel gerunds in preference comparison',
        highlightFocus: 'cooking ... to eating',
        whyCorrect: 'Both compared activities use "-ing" gerund phrases.',
      },
      {
        english: 'Did they ask us to wait outside or to sign in first?',
        sentenceType: 'interrogative',
        usageContext: 'Parallel infinitives in a question',
        highlightFocus: 'to wait ... or to sign in',
        whyCorrect: 'Repeating "to" keeps both choices symmetric.',
      },
    ],
    realLifeUsage: [
      'Writing strong résumé bullets: "Managed budgets, trained staff, and launched three campaigns."',
      'Making spoken presentations memorable through balanced rhythm.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Faulty vs Balanced Parallelism',
        differenceSummary:
          'Faulty parallelism switches grammatical form mid-list; balanced parallelism holds one consistent pattern.',
        contrastExampleA: 'Faulty: He is honest, works hard, and reliability.',
        contrastExampleB: 'Balanced: He is honest, hardworking, and reliable.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'She likes swimming, jogging, and to ride bikes.',
        correct: 'She likes swimming, jogging, and riding bikes.',
        why: 'All three hobbies should be gerunds (-ing) or all infinitives.',
      },
      {
        incorrect: 'The new model is quieter, faster, and costs less money.',
        correct: 'The new model is quieter, faster, and cheaper.',
        why: 'Match comparative adjectives across the list instead of switching to a verb phrase at the end.',
      },
    ],
    guidedPractice: [
      {
        id: 'm09_t06_gp1',
        instruction: 'Make all three items parallel.',
        prompt: 'Good leaders listen carefully, encourage feedback, and are fair when deciding.',
        modelAnswer: 'Good leaders listen carefully, encourage feedback, and decide fairly.',
      },
      {
        id: 'm09_t06_gp2',
        instruction: 'Balance the "than" comparison.',
        prompt: 'Walking to work is healthier than to drive every day.',
        modelAnswer: 'Walking to work is healthier than driving every day.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm09_t06_ex1',
        type: 'multiple_choice',
        prompt: 'Which option completes the list in parallel structure? "The app helps users track expenses, set budgets, and ___."',
        options: ['saving money', 'to save money', 'save money', 'money saved'],
        correctAnswer: 'save money',
        hint: 'Match the base verb forms "track" and "set".',
        explanation: '"Track..., set..., and save..." keeps all three verb phrases parallel.',
      },
      {
        id: 'm09_t06_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the faulty parallelism: "He was praised for his speed, accuracy, and being polite."',
        correctAnswer: 'He was praised for his speed, accuracy, and politeness.',
        acceptableAnswers: ['He was praised for his speed, his accuracy, and his politeness.'],
        hint: 'Convert "being polite" into a single noun matching "speed" and "accuracy".',
        explanation: 'All three items become parallel abstract nouns.',
      },
      {
        id: 'm09_t06_ex3',
        type: 'fill_in_blank',
        prompt: 'Complete symmetrically: "She came not to argue but ___."',
        correctAnswer: 'to listen',
        acceptableAnswers: ['to help', 'to learn'],
        hint: 'Match the "to + base verb" structure of "to argue".',
        explanation: 'Pairing "to + verb" after "but" preserves infinitive symmetry.',
      },
    ],
    quiz: [
      {
        id: 'm09_t06_q1',
        question: 'Which sentence demonstrates correct parallel structure?',
        options: [
          'The course covers grammar, reading, and how to write emails.',
          'The course covers grammar, reading, and email writing.',
          'The course covers how to do grammar, reading, and writing emails.',
          'The course covers grammar, to read, and writing.',
        ],
        correctIndex: 1,
        explanation: '"Grammar, reading, and email writing" are three parallel noun/gerund phrases.',
      },
      {
        id: 'm09_t06_q2',
        question: 'Choose the parallel completion: "It is easier to prevent an error than ___."',
        options: ['fixing it later', 'a later fix', 'to fix it later', 'you fix it later'],
        correctIndex: 2,
        explanation: '"To prevent..." pairs cleanly with "to fix..." across "than".',
      },
    ],
    summary:
      'Parallel structure keeps items linked by conjunctions in matching grammatical forms—making lists, comparisons, and paired expressions clearer, smoother, and grammatically accurate.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m09_t07',
    title: 'Punctuation with Conjunctions',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Apply accurate comma rules with FANBOYS, subordinating clauses, and lists (including the Oxford comma).',
      'Know when NOT to put a comma next to a conjunction.',
      'Use semicolons and commas cleanly when clauses already contain internal commas.',
    ],
    introduction:
      'Even when learners pick the exact right conjunction, missing or misplaced commas around it can blur meaning. Mastering four simple comma rules eliminates almost all conjunction punctuation errors.',
    definition:
      'Conjunction punctuation governs where commas and semicolons appear around coordinating, subordinating, and correlative conjunctions to mark clause and list boundaries clearly.',
    detailedEnglishExplanation:
      'Follow four core rules: (1) Place a comma BEFORE a FANBOYS conjunction only when it joins two complete independent clauses—never put the comma AFTER the conjunction. (2) Place a comma AFTER an introductory dependent clause ("When you arrive, call me"), and usually omit it when the dependent clause follows the main clause ("Call me when you arrive"). (3) In a list of three or more items, use commas between items; using the serial/Oxford comma before "and/or" prevents ambiguity. (4) If two independent clauses joined by a FANBOYS conjunction already contain several internal commas, you may upgrade the comma before FANBOYS to a semicolon for clarity.',
    rulesAndStructures: [
      {
        ruleTitle: 'Comma Before (Not After) FANBOYS Between Full Clauses',
        pattern: 'Clause 1, + FANBOYS + Clause 2',
        explanation:
          'Never write "Clause 1 and, Clause 2". The pause belongs before the conjunction.',
        examples: ['I checked the schedule, and the flight is on time.'],
      },
      {
        ruleTitle: 'Zero Comma for Compound Predicates',
        pattern: 'Subject + Verb 1 + and/but/or + Verb 2',
        explanation:
          'When one subject performs two verbs, there is only one clause—so no comma is used before "and" or "but".',
        examples: ['She locked the office and walked to the station.'],
      },
      {
        ruleTitle: 'Serial (Oxford) Comma in Lists of Three or More',
        pattern: 'Item 1, Item 2, and Item 3',
        explanation:
          'A comma before the final "and" keeps grouped items distinct and prevents funny misreadings.',
        examples: ['I invited my parents, Maya, and Liam.'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Two essential comma rules: lists (3+ items) and two joined sentences.',
        explanation:
          'Put a comma before "and/but/so" when joining two complete sentences, and use commas between three or more items in a list.',
        keyRules: [
          'No comma before "and" with just two items ("bread and milk").',
          'Put a comma after an opening "When / If / Because" clause.',
        ],
        examples: [
          'We bought eggs, cheese, and tomatoes.',
          'If it rains, bring the chairs inside.',
        ],
      },
      Intermediate: {
        focus: 'Compound predicates vs compound sentences & trailing concessive commas.',
        explanation:
          'Test whether the words after "but" or "and" could be a full sentence on their own. Also note that strong trailing contrast clauses ("... , although I stayed late") often take a comma even at the end.',
        keyRules: [
          'Test the second half: if it lacks its own subject, delete the comma.',
          'Use a comma before trailing "although / whereas" for contrast.',
        ],
        examples: [
          'He wanted the jacket but left it on the rack. (no comma)',
          'He wanted the jacket, but it was sold out. (comma)',
        ],
      },
      Advanced: {
        focus: 'Semicolons with complex FANBOYS sentences and preventing serial ambiguity.',
        explanation:
          'When either independent clause contains internal commas, replace the comma before the coordinating conjunction with a semicolon so the main split stands out immediately. Use the Oxford comma when list items themselves contain "and" or appositives.',
        keyRules: [
          'Upgrade ", and" to "; and" when clauses carry heavy internal punctuation.',
          'Never separate a verb from a "that" or "because" clause unnecessarily when meaning changes.',
        ],
        examples: [
          'We toured Oslo, Bergen, and Tromsø; and our guide, an experienced mountaineer, planned every transfer.',
        ],
      },
    },
    examples: ['Clause 1, but Clause 2', 'Subject Verb 1 and Verb 2', 'Because Clause 1, Clause 2', 'A, B, and C'],
    exampleSentences: [
      {
        english: 'I tried calling twice, yet nobody answered.',
        usageContext: 'Comma before "yet" separating two independent clauses',
        highlightFocus: ', yet',
        whyCorrect: '"I tried calling twice" and "nobody answered" are both complete clauses.',
      },
      {
        english: 'She drafted the memo and sent it before lunch.',
        usageContext: 'Compound predicate with no comma',
        highlightFocus: 'drafted ... and sent',
        whyCorrect: 'One subject ("She") governs both verbs; splitting them with a comma is an error.',
      },
      {
        english: 'Since you already paid the deposit, your seat is reserved.',
        usageContext: 'Comma after opening subordinate clause',
        highlightFocus: 'deposit,',
        whyCorrect: 'The dependent clause opens the sentence and closes with a comma.',
      },
      {
        english: 'Should we invite Sam, Priya, and Carlos?',
        sentenceType: 'interrogative',
        usageContext: 'Three-item list with Oxford comma',
        highlightFocus: 'Sam, Priya, and Carlos',
        whyCorrect: 'Three distinct names take commas cleanly.',
      },
    ],
    realLifeUsage: [
      'Avoiding embarrassing misreadings in bios and dedication pages with the Oxford comma.',
      'Polishing cover letters by trimming stray commas in compound verbs.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Comma With vs Without Second Subject',
        differenceSummary:
          'Add a comma before "but/and" when a new subject starts the second clause; omit it when the subject is not repeated.',
        contrastExampleA: 'Noah cooked dinner, and Mia washed up.',
        contrastExampleB: 'Noah cooked dinner and washed up.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'The team practiced daily and, won the regional cup.',
        correct: 'The team practiced daily and won the regional cup.',
        why: 'Never place a comma after "and", and do not use one before "and" in a single-subject compound verb.',
      },
      {
        incorrect: 'When the lights dimmed the crowd cheered.',
        correct: 'When the lights dimmed, the crowd cheered.',
        why: 'Insert a comma after an introductory dependent clause.',
      },
    ],
    guidedPractice: [
      {
        id: 'm09_t07_gp1',
        instruction: 'Decide whether a comma is needed before "but".',
        prompt: 'She applied for the grant ( ) but forgot to attach her CV.',
        modelAnswer: 'She applied for the grant but forgot to attach her CV. (No comma — one subject.)',
      },
      {
        id: 'm09_t07_gp2',
        instruction: 'Punctuate the opening clause correctly.',
        prompt: 'Although the road looked icy drivers kept their speed steady.',
        modelAnswer: 'Although the road looked icy, drivers kept their speed steady.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm09_t07_ex1',
        type: 'multiple_choice',
        prompt: 'Which sentence is punctuated accurately?',
        options: [
          'The waiter took our order, and brought water.',
          'The waiter took our order and, brought water.',
          'The waiter took our order and brought water.',
          'The waiter, took our order and brought water.',
        ],
        correctAnswer: 'The waiter took our order and brought water.',
        hint: 'Check if "brought water" has its own subject.',
        explanation: 'A single subject with two verbs needs no comma.',
      },
      {
        id: 'm09_t07_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the punctuation: "If you see Ravi please give him this folder."',
        correctAnswer: 'If you see Ravi, please give him this folder.',
        hint: 'Add a comma at the end of the introductory "If" clause.',
        explanation: 'A comma separates a leading dependent clause from the main clause.',
      },
      {
        id: 'm09_t07_ex3',
        type: 'multiple_choice',
        prompt: 'Which sentence correctly uses a comma before a FANBOYS conjunction?',
        options: [
          'I opened the window, and let fresh air in.',
          'I opened the window, and a cool breeze filled the room.',
          'I opened the window and, a cool breeze filled the room.',
          'I opened the window, because the room felt warm.',
        ],
        correctAnswer: 'I opened the window, and a cool breeze filled the room.',
        hint: 'Look for two full independent clauses with the comma before "and".',
        explanation: '"A cool breeze filled the room" has its own subject, so ", and" is correct.',
      },
    ],
    quiz: [
      {
        id: 'm09_t07_q1',
        question: 'Where should a comma NEVER go in standard English?',
        options: [
          'Before "but" joining two independent clauses',
          'After an opening "Because..." clause',
          'Immediately after "and" or "but" in a compound sentence',
          'Between items in a three-item list',
        ],
        correctIndex: 2,
        explanation: 'The comma goes before the coordinating conjunction, not after it.',
      },
      {
        id: 'm09_t07_q2',
        question: 'Why does the sentence "She ran home, grabbed her coat, and left" use commas while "She grabbed her coat and left" does not?',
        options: [
          'The first sentence has a series of three predicates; the second has only two.',
          'The second sentence is past tense.',
          'You cannot use a comma with "grabbed".',
          'The first sentence has two subjects.',
        ],
        correctIndex: 0,
        explanation: 'Three or more items require commas; two verbs sharing one subject take no comma.',
      },
    ],
    summary:
      'Use a comma before FANBOYS only between two independent clauses, after opening subordinate clauses, and across lists of three or more—never right after a coordinating conjunction.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m09_t08',
    title: 'Common Mistakes with Conjunctions',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 12,
    learningObjectives: [
      'Eliminate double conjunctions such as "although... but" and "because... so".',
      'Stop using prepositions (like "despite" or "because of") where conjunctions are needed and vice versa.',
      'Fix comma splices involving "however" and fragment sentences starting with "because".',
    ],
    introduction:
      'Many conjunction mistakes happen because learners carry patterns from another language—such as putting both "although" and "but" in the same sentence, or confusing conjunctions with prepositions.',
    definition:
      'Common conjunction errors include redundant double linking ("although... but", "because... so"), preposition-conjunction confusion ("despite" vs "although"), comma splices with transitions, and hanging dependent fragments.',
    detailedEnglishExplanation:
      'In English, ONE conjunction establishes the relationship between two clauses. Writing "Although he tried, but he failed" or "Because it rained, so we stayed" signals the same link twice and is incorrect. Second, check what follows the word: conjunctions ("although", "because", "while") need a subject + verb, whereas prepositions ("despite", "because of", "during") take a noun or "-ing" phrase. Third, avoid writing "Because I missed the bus." as an isolated formal sentence without a main clause.',
    rulesAndStructures: [
      {
        ruleTitle: 'One Conjunction Per Two-Clause Link',
        pattern: 'Although A, B   OR   A, but B   (NEVER: Although A, but B)',
        explanation:
          'English uses either a subordinating conjunction OR a coordinating conjunction for one two-clause sentence, never both.',
        examples: [
          'Although the exam was tough, she scored 90%.',
          'The exam was tough, but she scored 90%.',
        ],
      },
      {
        ruleTitle: 'Clause vs Noun Check',
        pattern: 'Conjunction + [Subject + Verb]  vs  Preposition + [Noun / -ing]',
        explanation:
          'Always check whether the words after the connector form a complete subject-verb clause.',
        examples: [
          'We stayed inside because it rained. (clause)',
          'We stayed inside because of the rain. (noun phrase)',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Fixing "although... but", "because... so", and "because" vs "because of".',
        explanation:
          'Pick either "because" or "so"—not both. Pick either "although" or "but"—not both.',
        keyRules: [
          'Never write "Because..., so...".',
          'Never write "Although..., but...".',
        ],
        examples: [
          'Because I was hungry, I made a sandwich.',
          'We stayed home because of the storm.',
        ],
      },
      Intermediate: {
        focus: 'Fixing "despite of", "while vs during", and ", however," comma splices.',
        explanation:
          'Never write "despite of"—say "despite" or "in spite of". Remember "during" takes a noun ("during the flight"), whereas "while" takes a clause ("while we were flying").',
        keyRules: [
          'Say "despite", not "despite of".',
          'Use "while + clause" and "during + noun".',
        ],
        examples: [
          'Despite the delay, everyone stayed patient.',
          'Nobody spoke during the ceremony.',
        ],
      },
      Advanced: {
        focus: 'Fixing "reason is because", "as...as" omissions, and faulty "not only... but" scopes.',
        explanation:
          'In formal writing, avoid "The reason is because..."—prefer "The reason is that..." or simply "because". Also avoid "unless... not" double negatives and mismatched "neither... or" pairs.',
        keyRules: [
          'Replace "the reason why... is because" with "the reason... is that".',
          'Verify every multi-part conjunction pair ("neither... nor", "scarcely... when").',
        ],
        examples: [
          'The reason we postponed the launch is that testing took longer.',
          'Scarcely had we left the station when the downpour began.',
        ],
      },
    },
    examples: ['Although... (no but)', 'Because... (no so)', 'Despite (no of)', 'During + noun vs While + clause'],
    exampleSentences: [
      {
        english: 'Although the suitcase looked small, it held enough clothes for a week.',
        usageContext: 'Single concessive conjunction without "but"',
        highlightFocus: 'Although ... , it held',
        whyCorrect: 'One subordinating conjunction links both clauses cleanly.',
      },
      {
        english: 'In spite of the noise outside, she slept soundly.',
        usageContext: 'Correct three-word preposition vs "despite of"',
        highlightFocus: 'In spite of',
        whyCorrect: 'Use either "Despite + noun" or "In spite of + noun"—never "despite of".',
      },
      {
        english: 'We lost electricity during the storm.',
        usageContext: '"During" before a noun phrase',
        highlightFocus: 'during the storm',
        whyCorrect: '"The storm" has no verb, so "during" is right instead of "while".',
      },
      {
        english: 'Why did the alarm sound while you were cooking?',
        sentenceType: 'interrogative',
        usageContext: '"While" before a subject + verb clause',
        highlightFocus: 'while you were cooking',
        whyCorrect: '"You were cooking" is a clause, requiring the conjunction "while".',
      },
    ],
    realLifeUsage: [
      'Proofreading IELTS/academic essays for "although... but" and "because... so" transfer errors.',
      'Editing emails quickly with the "noun vs clause" test.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'During (Preposition) vs While (Conjunction)',
        differenceSummary:
          '"During" takes a noun ("during the movie"); "while" takes a clause ("while we watched the movie").',
        contrastExampleA: 'He fell asleep during the lecture.',
        contrastExampleB: 'He fell asleep while the professor was speaking.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Despite of the rain, they kept playing.',
        correct: 'Despite the rain, they kept playing. (or: In spite of the rain, they kept playing.)',
        why: '"Despite" never takes "of".',
      },
      {
        incorrect: 'Because I woke up late, so I skipped breakfast.',
        correct: 'Because I woke up late, I skipped breakfast.',
        why: 'Use either "because" or "so", not both.',
      },
    ],
    guidedPractice: [
      {
        id: 'm09_t08_gp1',
        instruction: 'Correct the double conjunction.',
        prompt: 'Though he had little experience, yet he solved the bug fast.',
        modelAnswer: 'Though he had little experience, he solved the bug fast.',
      },
      {
        id: 'm09_t08_gp2',
        instruction: 'Choose "during" or "while".',
        prompt: 'Please turn off your phone (during / while) the exam.',
        modelAnswer: 'Please turn off your phone during the exam.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm09_t08_ex1',
        type: 'sentence_correction',
        prompt: 'Fix the sentence: "Although I set two alarms, but I still overslept."',
        correctAnswer: 'Although I set two alarms, I still overslept.',
        acceptableAnswers: ['I set two alarms, but I still overslept.'],
        hint: 'Remove one of the two contrast words.',
        explanation: 'Never pair "although" with "but" in the same sentence.',
      },
      {
        id: 'm09_t08_ex2',
        type: 'multiple_choice',
        prompt: 'Choose the correct option: "The match was delayed ___ the heavy fog."',
        options: ['because', 'because of', 'since', 'although'],
        correctAnswer: 'because of',
        hint: '"The heavy fog" is a noun phrase, not a verb clause.',
        explanation: '"Because of" is a preposition used before a noun phrase.',
      },
      {
        id: 'm09_t08_ex3',
        type: 'multiple_choice',
        prompt: 'Identify the grammatical sentence:',
        options: [
          'Despite of his injury, he ran.',
          'While the movie, my phone buzzed.',
          'During the movie, my phone buzzed.',
          'Because it was cold, so we wore coats.',
        ],
        correctAnswer: 'During the movie, my phone buzzed.',
        hint: 'Check "during + noun", "despite (no of)", and no double conjunction.',
        explanation: '"During" pairs correctly with the noun phrase "the movie".',
      },
    ],
    quiz: [
      {
        id: 'm09_t08_q1',
        question: 'Which sentence is completely free of conjunction errors?',
        options: [
          'Because of it rained, we canceled.',
          'Because it rained, so we canceled.',
          'Because it rained, we canceled.',
          'Despite it rained, we canceled.',
        ],
        correctIndex: 2,
        explanation: '"Because" takes a clause and requires no "so" in the main clause.',
      },
      {
        id: 'm09_t08_q2',
        question: 'In formal writing, which phrasing is preferred over "The reason is because I missed the train"?',
        options: [
          'The reason is although I missed the train.',
          'The reason is that I missed the train.',
          'The reason is so I missed the train.',
          'The reason is despite I missed the train.',
        ],
        correctIndex: 1,
        explanation: '"The reason is that..." is the standard formal construction.',
      },
    ],
    summary:
      'Avoid double conjunctions (although...but, because...so), never write "despite of", match clauses to conjunctions (while, because) and nouns to prepositions (during, because of).',
  }),
];
