import { AcademyLessonContentSchema } from '../../types/englishAcademy';
import { buildGrammarLesson } from './lessonBuilder';

export const MODULE_17_LESSONS: AcademyLessonContentSchema[] = [
  buildGrammarLesson({
    id: 'en_gram_m17_t01',
    title: 'Introduction to Direct and Indirect Speech',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Contrast direct speech (exact quoted words) with indirect/reported speech (paraphrased clause).',
      'Apply quotation marks, commas, and end punctuation accurately in direct speech.',
      'Understand the four core shifts required when moving from direct speech into indirect speech.',
    ],
    introduction:
      'Every time you tell a friend what your boss said, summarize an interview, or quote a line in an essay, you choose between repeating exact words inside quotation marks or reporting the meaning in your own grammar frame.',
    definition:
      'Direct speech reproduces a speaker’s exact words enclosed in quotation marks ("I am ready," Maya said), whereas indirect (reported) speech integrates the message as a dependent clause without quotation marks (Maya said that she was ready).',
    detailedEnglishExplanation:
      'Direct speech preserves the speaker’s exact voice, tense, pronouns, and punctuation inside `"..."` ("Don’t forget your badge," Leo reminded me). Indirect speech strips away quotation marks and integrates the words from the REPORTER’S perspective in time, person, and place. Four adjustments commonly happen together: (1) Reporting verb + connector ("said that", "asked if", "told me to"), (2) Pronoun shift ("I" -> "she/he"), (3) Tense backshift when the reporting verb is past ("am" -> "was"), and (4) Time/place adjustment ("today" -> "that day"). Choose direct speech for dialogue, legal evidence, and dramatic color; choose indirect speech for concise summaries and academic citations.',
    rulesAndStructures: [
      {
        ruleTitle: 'Direct Speech Punctuation Frame',
        pattern: 'Speaker + Reporting Verb, "Exact words."  |  "Exact words," + Speaker + Reporting Verb.',
        explanation:
          'Put a comma before opening quotes (or after a quoted statement before "she said") and keep end punctuation inside quotation marks in American style.',
        examples: [
          'Priya announced, "The lab opens at eight sharp."',
          '"We’ve already checked the gauges," said the engineer.',
        ],
      },
      {
        ruleTitle: 'Indirect Speech Clause Frame',
        pattern: 'Speaker + Reporting Verb (+ Object) + (that / if / WH / to-inf) + Adjusted Clause',
        explanation:
          'Remove all quotation marks and exclamation/question marks from the inner clause, adjusting pronouns, tense, and time words to fit the reporter’s point of view.',
        examples: [
          'Priya announced that the lab opened at eight sharp.',
          'The engineer said that they had already checked the gauges.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Quotation marks for exact words vs no quotation marks for reported meaning.',
        explanation:
          'Direct speech copies exact words inside `"..."`. Indirect speech removes `"..."` and changes "I / my / we" so the sentence makes sense from YOUR viewpoint.',
        keyRules: [
          'Keep quotation marks ONLY around exact spoken words.',
          'Never keep question marks inside reported statements ("He asked where I lived.").',
        ],
        examples: [
          'Direct: Sam said, "I am tired."',
          'Indirect: Sam said that he was tired.',
        ],
      },
      Intermediate: {
        focus: 'Punctuating split quotes and aligning reporting-verb tense with clause adjustments.',
        explanation:
          'When splitting a direct quote with "she said", use a lowercase letter to resume a single sentence: `"If we hurry," Nina said, "we’ll catch the ferry."` When reporting that same sentence indirectly, drop commas around "that" and shift "we/will" cleanly: "Nina said that if they hurried, they would catch the ferry."',
        keyRules: [
          'Lowercase the second half of a split single sentence after "... said,".',
          'Never write both quotation marks AND "that" around an indirect paraphrase.',
        ],
        examples: [
          '"Once the storm clears," the captain noted, "we can sail."',
          'The captain noted that once the storm cleared, they could sail.',
        ],
      },
      Advanced: {
        focus: 'Free indirect discourse in narratives, mixed quotes in journalism, and register shifts.',
        explanation:
          'In journalism and academic prose, partial direct quotation highlights key phrases inside indirect grammar: `The spokesperson stated that the delay was "entirely preventable."` Note that switching from direct to indirect also requires converting expressive interjections ("Oh no!" -> "exclaimed in dismay that...").',
        keyRules: [
          'Partial quotes preserve exact phrasing inside an indirect grammatical frame—no extra "that" clash.',
          'Never combine direct question inversion with indirect framing ("He asked that where was I" is doubly wrong).',
        ],
        examples: [
          'The auditor reported that the surplus was "well above seasonal projections."',
          'He insisted that the proposal had been submitted on schedule.',
        ],
      },
    },
    examples: [
      'Direct: "I’m ready."',
      'Indirect: She said she was ready.',
      'Direct: "Call me."',
      'Indirect: He told me to call him.',
    ],
    exampleSentences: [
      {
        english: 'Dr. Nair explained, "Every sample must stay refrigerated until Tuesday."',
        usageContext: 'Direct speech quoting exact words inside quotation marks',
        highlightFocus: 'explained, "Every sample must stay refrigerated until Tuesday."',
        whyCorrect: 'Uses comma before opening quotes, capitalizes the first quoted word, and keeps period inside quotes.',
      },
      {
        english: 'Dr. Nair explained that every sample had to stay refrigerated until Tuesday.',
        usageContext: 'Indirect speech removing quotation marks and adjusting "must" -> "had to"',
        highlightFocus: 'explained that every sample had to stay',
        whyCorrect: 'Drops quotes and integrates the message smoothly using "that" + past obligation "had to".',
      },
      {
        english: '"Wait near the north gate," Liam whispered, "and bring the flashlights."',
        usageContext: 'Split direct quotation continuing the same sentence in lowercase',
        highlightFocus: 'Liam whispered, "and bring',
        whyCorrect: '"and" stays lowercase because the speaker’s single sentence merely pauses for "Liam whispered".',
      },
    ],
    realLifeUsage: [
      'Summarizing meetings, client calls, and doctor instructions accurately in follow-up messages.',
      'Writing news summaries or essays using partial quotes and reported paraphrases.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Direct Speech vs Indirect Speech',
        differenceSummary:
          'Direct speech keeps the original speaker’s exact grammar and `"..."`; indirect speech drops `"..."` and adapts pronouns, verbs, and time words to the reporter.',
        contrastExampleA: 'Direct: Ana asked, "Will you join us here tomorrow?"',
        contrastExampleB: 'Indirect: Ana asked if I would join them there the next day.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'He said that, "I am leaving early today."',
        correct: 'He said, "I am leaving early today."',
        why: 'Do not place "that" directly before a full direct quotation.',
      },
      {
        incorrect: 'Maya told me she is very busy yesterday.',
        correct: 'Maya told me she was very busy yesterday.',
        why: 'Past reporting ("told") reporting a past condition needs past "was", not present "is".',
      },
      {
        incorrect: '"Let’s hurry," Tom said. "Because the bus is here."',
        correct: '"Let’s hurry," Tom said, "because the bus is here."',
        why: 'Keep a dependent clause connected with a comma and lowercase "because".',
      },
    ],
    guidedPractice: [
      {
        id: 'm17_t01_gp1',
        instruction: 'Pattern: Elena said (that) she + needed... — Hint: Drop quotes, change "I" to "she", and backshift "need" to "needed".',
        prompt: 'Convert to indirect speech: `Elena said, "I need a quiet desk."`',
        modelAnswer: 'Elena said that she needed a quiet desk.',
      },
      {
        id: 'm17_t01_gp2',
        instruction: 'Pattern: "Please sign here," the clerk asked. — Hint: Enclose exact spoken words in quotes and end with a comma inside before "the clerk asked".',
        prompt: 'Punctuate this direct speech properly: `please sign here the clerk asked`',
        modelAnswer: '"Please sign here," the clerk asked.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm17_t01_ex01',
        type: 'multiple_choice',
        prompt: 'Which sentence punctuates a split direct quote correctly?',
        options: [
          '"Once we finish packing," Omar said, "We can lock up."',
          '"Once we finish packing," Omar said, "we can lock up."',
          '"Once we finish packing" Omar said "we can lock up."',
          '"Once we finish packing," Omar said. "we can lock up."',
        ],
        correctAnswer: '"Once we finish packing," Omar said, "we can lock up."',
        hint: 'A single split sentence uses commas around "Omar said" and a lowercase resumption.',
        explanation: 'Both commas and lowercase "we" correctly resume the single split sentence.',
      },
      {
        id: 'm17_t01_ex02',
        type: 'fill_in_blank',
        prompt: 'Complete the indirect report of `Leo said, "I lost my badge."`: "Leo said that he ___ his badge."',
        correctAnswer: 'had lost',
        acceptableAnswers: ['had lost', 'lost'],
        hint: 'Backshift past simple "lost" after past reporting verb "said".',
        explanation: 'Past simple ("lost") normally shifts to Past Perfect ("had lost") or remains "lost" in informal speech.',
      },
      {
        id: 'm17_t01_ex03',
        type: 'identify_form',
        prompt: 'Which label describes: `The director confirmed that tickets were already sold out.`?',
        options: ['Direct Speech', 'Indirect Speech'],
        correctAnswer: 'Indirect Speech',
        hint: 'Check for quotation marks vs a "that"-clause.',
        explanation: 'No quotation marks and a "that"-clause with backshifted "were" make it Indirect Speech.',
      },
    ],
    quiz: [
      {
        id: 'm17_t01_q01',
        question: 'Which rule applies when changing direct speech into indirect speech?',
        options: [
          'Always keep quotation marks around the reported clause',
          'Insert "that" directly before quotation marks',
          'Remove quotation marks and adjust perspective (pronouns, tense, time/place)',
          'Never change "I" or "my"',
        ],
        correctIndex: 2,
        explanation: 'Indirect speech removes quotes and adapts pronouns, verb tense, and time/place markers.',
      },
      {
        id: 'm17_t01_q02',
        question: 'Which indirect sentence is punctuated and structured properly?',
        options: [
          'She said that, "The train was delayed."',
          'She said that the train had been delayed.',
          'She said, that the train had been delayed.',
          'She told that the train had been delayed.',
        ],
        correctIndex: 1,
        explanation: 'Do not place a comma before "that", do not add quotes, and never use "told" without a listener object.',
      },
    ],
    summary:
      'Direct speech preserves exact words in quotation marks; indirect speech drops quotes and integrates the message using reporting verbs plus shifted pronouns, tenses, and time/place references.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m17_t02',
    title: 'Reporting Statements',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Report declarative statements accurately using "say (that)" and "tell + person + (that)".',
      'Omit or keep "that" appropriately depending on clarity and formality.',
      'Select precise statement-reporting verbs ("explain, mention, claim, admit, remind") cleanly.',
    ],
    introduction:
      'Statements are the backbone of reported speech—from casual updates ("He said he’d be late") to workplace minutes ("She explained that the budget was final"). Getting "say" vs "tell" and clause connectors right makes every report effortless.',
    definition:
      'Reporting statements converts a declarative sentence into an embedded "that"-clause governed by a statement reporting verb such as "say", "tell + indirect object", "explain", or "confirm", with optional omission of "that" in informal contexts.',
    detailedEnglishExplanation:
      'Keep two core rules straight: (1) `SAY` vs `TELL`: "Say" NEVER takes a direct personal object (*"He said me..."* is always wrong—say "He said that..." or "He said TO me that..."). "Tell" ALWAYS requires a personal object (*"He told that..."* is always wrong—always write "He told ME / US / MAYA (that)..."). (2) OPTIONAL "THAT": In everyday speech after "say" or "tell", "that" is freely dropped ("She said she was busy"). In formal writing, after longer verbs ("acknowledge, argue, point out"), or whenever two clauses might clash, KEEP "that" for crystal clarity ("He explained to the board THAT the figures were preliminary"). Notice also verbs like "explain, mention, admit, reply, complain": none of them take a bare person object—always insert "to" ("He explained TO us that...", never *"He explained us that...").',
    rulesAndStructures: [
      {
        ruleTitle: '"Say" vs "Tell" Object Grammar',
        pattern: 'say (to + Person) + (that) + Clause  |  tell + Person + (that) + Clause',
        explanation:
          'Never write *"say me"* or *"tell that"* without a listener (except fixed expressions like "tell the truth / tell a story").',
        examples: [
          'Liam said (that) the ferry was boarding.',
          'Liam told the passengers (that) the ferry was boarding.',
        ],
      },
      {
        ruleTitle: 'Verbs Requiring "to + Person" ("explain, mention, suggest")',
        pattern: 'explain / mention / admit / complain (+ to + Person) + that + Clause',
        explanation:
          'Put "that" directly after the verb, or insert "to + person" before "that"—never place a bare pronoun right after "explain" or "mention".',
        examples: [
          'The technician explained to us that the router needed a reset.',
          'She mentioned to her supervisor that the shipment arrived early.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Mastering "said (that)" vs "told me/him/her (that)" in everyday statements.',
        explanation:
          'Simple rule: if you name the listener right after the verb ("told ME", "told ANNA"), use TOLD. If there is no listener right after the verb ("said he was tired"), use SAID!',
        keyRules: [
          'SAID + Clause ("She said she liked tea").',
          'TOLD + Person + Clause ("She told me she liked tea").',
        ],
        examples: [
          'Noah said he was staying home.',
          'Noah told me he was staying home.',
        ],
      },
      Intermediate: {
        focus: 'Handling "explain / mention / point out / remind" and retaining "that" for clarity.',
        explanation:
          'Be careful: "remind" and "assure" work like "tell" and MUST take a person ("He reminded US that..."), whereas "explain, reply, admit, announce" must NOT take a bare person (*"She replied me"* -> "She replied to me / told me").',
        keyRules: [
          'Person required: tell, remind, inform, assure, warn + PERSON + that...',
          'No bare person: say, explain, mention, reply, complain + (to person) + that...',
        ],
        examples: [
          'The receptionist reminded us that parking passes expire at six.',
          'The clerk explained to the callers that lines were busy.',
        ],
      },
      Advanced: {
        focus: 'Keeping "that" across double-clause statements ("claimed that..., and that...") and academic hedging.',
        explanation:
          'When a speaker makes two linked claims in one reported sentence, repeat "that" before the second clause so the reader knows the second point STILL belongs to the speaker rather than the narrator ("The report noted that revenues rose by 4%, and THAT costs remained flat"). Dropping the second "that" blurs attribution.',
        keyRules: [
          'Repeat "that" before a second coordinated reported clause to prevent ambiguity.',
          'Retain "that" after long parenthetical insertions ("She admitted, after checking her notes, THAT she had misread the label").',
        ],
        examples: [
          'The spokesperson stated that the recall affected only two batches and that replacements were already shipping.',
          'Witnesses confirmed, despite the heavy fog, that the warning beacons were lit.',
        ],
      },
    },
    examples: [
      'He said he’d call.',
      'He told me he’d call.',
      'She explained to us that...',
      'They reminded us that...',
    ],
    exampleSentences: [
      {
        english: 'Maya told her teammates that the client had approved the new layout.',
        usageContext: 'Using "told + listener + that + backshifted clause"',
        highlightFocus: 'told her teammates that',
        whyCorrect: '"Told" takes the direct listener ("her teammates") before the "that"-clause.',
      },
      {
        english: 'The instructor explained to the class that calculators were permitted for Part B.',
        usageContext: 'Using "explained + to + listener + that..." cleanly',
        highlightFocus: 'explained to the class that',
        whyCorrect: 'Inserts "to" before "the class" because "explain" never takes a bare personal object.',
      },
      {
        english: 'The engineer confirmed that the bridge was safe and that lanes would reopen at noon.',
        usageContext: 'Repeating "that" before a second reported clause for clear attribution',
        highlightFocus: 'confirmed that ... and that',
        whyCorrect: 'Repeating "that" keeps the second claim clearly attributed to the engineer.',
      },
    ],
    realLifeUsage: [
      'Writing accurate meeting notes ("Priya pointed out that... / Sam reminded everyone that...").',
      'Passing along everyday updates clearly ("Mom told me dinner was at seven").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: '"tell / remind / inform" vs "say / explain / mention"',
        differenceSummary:
          '"Tell, remind, inform" take a direct listener (`told me that...`); "say, explain, mention" take NO bare listener—use `to me` or go straight to `that...`.',
        contrastExampleA: 'He reminded me that the gate locked at ten.',
        contrastExampleB: 'He mentioned to me that the gate locked at ten.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'She said me that the meeting was canceled.',
        correct: 'She told me that the meeting was canceled.',
        why: 'Never put a bare object pronoun directly after "said"—use "told me" or "said to me".',
      },
      {
        incorrect: 'They told that the train would arrive soon.',
        correct: 'They said that the train would arrive soon.',
        why: '"Told" requires a listener ("told us"); without one, use "said".',
      },
      {
        incorrect: 'The guide explained us why the tower tilted.',
        correct: 'The guide explained to us why the tower tilted.',
        why: 'Always add "to" before the listener after "explain" ("explained to us").',
      },
    ],
    guidedPractice: [
      {
        id: 'm17_t02_gp1',
        instruction: 'Pattern: Leo told me that... — Hint: Replace "said to me" with "told me".',
        prompt: 'Report using "tell": `Leo said to me, "The café closes early on Sundays."`',
        modelAnswer: 'Leo told me that the café closed early on Sundays. (or "closes" since it’s a general schedule)',
      },
      {
        id: 'm17_t02_gp2',
        instruction: 'Pattern: Nina mentioned (to me) that... — Hint: Insert "to" before "me".',
        prompt: 'Fix the reporting verb grammar: "Nina mentioned me that she was moving to Seoul."',
        modelAnswer: 'Nina mentioned to me that she was moving to Seoul.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm17_t02_ex01',
        type: 'multiple_choice',
        prompt: 'Choose the ONLY grammatically accurate reported statement:',
        options: [
          'He said me that his flight was delayed.',
          'He told that his flight was delayed.',
          'He explained us that his flight was delayed.',
          'He told us that his flight had been delayed.',
        ],
        correctAnswer: 'He told us that his flight had been delayed.',
        hint: 'Check which verb properly takes a direct listener ("us").',
        explanation: '"Told us that..." correctly pairs "tell" with a direct personal object and backshifted verb.',
      },
      {
        id: 'm17_t02_ex02',
        type: 'fill_in_blank',
        prompt: 'Complete with one word: "The nurse ___ the patients that the waiting room had moved upstairs."',
        correctAnswer: 'informed',
        acceptableAnswers: ['informed', 'told', 'reminded', 'assured', 'notified'],
        hint: 'A reporting verb that takes a direct listener ("the patients") before "that".',
        explanation: 'Verbs like "told, informed, reminded, notified" take a direct listener before "that".',
      },
      {
        id: 'm17_t02_ex03',
        type: 'sentence_correction',
        prompt: 'Fix the error: "Our manager explained us that overtime was optional."',
        correctAnswer: 'Our manager explained to us that overtime was optional.',
        acceptableAnswers: [
          'Our manager explained to us that overtime was optional.',
          'Our manager told us that overtime was optional.',
        ],
        hint: 'Add "to" before "us" after "explained".',
        explanation: '"Explain" requires "to" before the listener ("explained to us that...").',
      },
    ],
    quiz: [
      {
        id: 'm17_t02_q01',
        question: 'Which verb pattern is ALWAYS wrong in standard English?',
        options: [
          'He said that he would help.',
          'He told me that he would help.',
          'He reminded me that he would help.',
          'He explained me that he would help.',
        ],
        correctIndex: 3,
        explanation: '"Explain" cannot take a bare listener ("me"); it must be "explained to me".',
      },
      {
        id: 'm17_t02_q02',
        question: 'Why is repeating "that" helpful in "She noted that sales rose, and that hiring would resume"?',
        options: [
          'Because "and" can never connect two clauses without "that"',
          'To make clear that the second clause is also part of her reported statement, not the writer’s comment',
          'Because "hiring" is an uncountable noun',
          'To force future tense backshift',
        ],
        correctIndex: 1,
        explanation: 'Repeating "that" clearly binds the second claim to the original speaker.',
      },
    ],
    summary:
      'Use "say (+ to person)" or "explain (+ to person)" vs "tell/remind/inform + person" directly, and repeat "that" before long or coordinated reported clauses for clarity.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m17_t03',
    title: 'Tense Backshift Rules',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 15,
    learningObjectives: [
      'Apply the complete tense-backshift ladder accurately when the reporting verb is in the past ("said, told, asked").',
      'Shift modal verbs accurately ("will -> would", "can -> could", "may -> might", "must -> had to").',
      'Recognize which past modals ("would, could, should, might") and Past Perfect verbs stay unchanged during backshift.',
    ],
    introduction:
      'When someone spoke in the past ("She SAID, ‘I am working’"), reporting their words later steps the tense one notch backward into the past ("She said she WAS working"). Learning the exact backshift ladder—including modals—makes reported timelines crystal clear.',
    definition:
      'Tense backshift is the systematic movement of verb tenses one step further into the past inside an indirect clause whenever the reporting verb is in a past tense ("said, told, asked").',
    detailedEnglishExplanation:
      'When the reporting verb is PAST ("said, told, explained"), move direct tenses one step backward on the timeline: (1) Present Simple -> Past Simple ("work" -> "worked"). (2) Present Continuous -> Past Continuous ("is reading" -> "was reading"). (3) Present Perfect -> Past Perfect ("have finished" -> "had finished"). (4) Past Simple -> Past Perfect ("wrote" -> "had written", though clear chronological Past Simple often stays Past Simple in speech). (5) Past Continuous -> Past Perfect Continuous ("was sleeping" -> "had been sleeping"). (6) Future "will / am going to" -> "would / was going to". (7) Modals: "can -> could", "may -> might", obligation "must -> had to". (8) NO FURTHER SHIFT: Past Perfect ("had seen") and past modals ("would, could, should, might, ought to") already sit at the back limit—never change them!',
    rulesAndStructures: [
      {
        ruleTitle: 'Tense Backshift Ladder (Past Reporting Verb)',
        pattern: 'Present -> Past  |  Present Perf / Past Simple -> Past Perfect  |  will/can/may -> would/could/might',
        explanation:
          'Backshift applies only when the reporting verb is past ("said, asked"); present reporting ("says") keeps original tenses.',
        examples: [
          '"I have packed the tools." -> He said he had packed the tools.',
          '"We will arrive early." -> They promised they would arrive early.',
        ],
      },
      {
        ruleTitle: 'Modals & Past Perfect Ceiling',
        pattern: 'must (obligation) -> had to  |  would / could / should / might / had + V3 -> NO CHANGE',
        explanation:
          'Never invent impossible double pasts like *"woulded"* or *"had had worked"*—leave Past Perfect and past-form modals untouched.',
        examples: [
          '"You must wear a helmet." -> He told us we had to wear a helmet.',
          '"I should call Maya." -> She said she should call Maya.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Core shifts: am/is -> was, are -> were, do/does -> did, can -> could, will -> would.',
        explanation:
          'When reporting after "He said...", push every present verb one step back to past: "am/is" becomes "was", "have" becomes "had", "can" becomes "could", "will" becomes "would".',
        keyRules: [
          'Present verb -> Past verb ("I like jazz" -> "He said he liked jazz").',
          '"Will" -> "would" and "can" -> "could".',
        ],
        examples: [
          '"I can drive." -> She said she could drive.',
          '"It is raining." -> He told me it was raining.',
        ],
      },
      Intermediate: {
        focus: 'Present Perfect & Past Simple -> Past Perfect ("had + V3"), plus "must -> had to".',
        explanation:
          'Pay extra attention to "have/has + V3" and past simple verbs: "I bought the tickets" shifts back to "He said he HAD BOUGHT the tickets." Obligation "must" normally shifts to "had to" ("We must leave" -> "They said they had to leave").',
        keyRules: [
          'Both "have done" and "did" backshift to "had done" ("had + V3").',
          'Obligation "must" -> "had to"; logical deduction "must" often stays "must" ("He said she must be exhausted").',
        ],
        examples: [
          '"We’ve never seen that film." -> They told us they had never seen that film.',
          '"I must finish by five." -> She said she had to finish by five.',
        ],
      },
      Advanced: {
        focus: 'Conditional & subjunctive stability during backshift, plus "shall -> should/would".',
        explanation:
          'When reporting First Conditionals, backshift normally ("If it rains, we’ll cancel" -> "She said that if it rained, they would cancel"). Second and Third Conditionals ("If I knew / If I had known") already use backshifted hypothetical verbs and stay completely UNCHANGED in reported speech! Also distinguish "shall" in offers ("Shall I carry that?" -> "He asked if he should carry it") vs pure future ("I shall return" -> "He said he would return").',
        keyRules: [
          'Type 1 conditional shifts to Type 2 patterns; Types 2 & 3 stay unchanged.',
          'Offers with "Shall I...?" shift to "if I/he/she should..."; future "shall" shifts to "would".',
        ],
        examples: [
          '"If I had more time, I would paint." -> She remarked that if she had more time, she would paint.',
          '"Shall I open the window?" -> Omar asked if he should open the window.',
        ],
      },
    },
    examples: [
      'is -> was',
      'are waiting -> were waiting',
      'have seen -> had seen',
      'will -> would',
      'must -> had to',
    ],
    exampleSentences: [
      {
        english: 'Maya said that she had already emailed the signed agreement.',
        usageContext: 'Present perfect ("have emailed") or Past simple ("emailed") shifted to Past Perfect',
        highlightFocus: 'had already emailed',
        whyCorrect: 'After past "said", "already emailed" steps back cleanly to "had already emailed".',
      },
      {
        english: 'The supervisor warned us that every badge had to stay visible inside the plant.',
        usageContext: 'Obligation modal "must" backshifted to "had to"',
        highlightFocus: 'had to stay',
        whyCorrect: 'Past reporting shifts obligation "must" to "had to" to preserve past obligation.',
      },
      {
        english: 'Noah explained that he could meet us after four if the traffic cleared.',
        usageContext: '"Can" -> "could" + "clears" -> "cleared"',
        highlightFocus: 'could meet ... cleared',
        whyCorrect: 'Both modal ("could") and conditional present ("clears" -> "cleared") backshift evenly.',
      },
    ],
    realLifeUsage: [
      'Reporting project timelines accurately ("They promised the patch would ship Tuesday").',
      'Explaining past rules or deadlines ("The guard told us we had to exit through Gate 2").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Backshifted "had + V3" vs Unchanged "could/would/should"',
        differenceSummary:
          'Primary tenses step backward (`have -> had`, `did -> had done`, `can -> could`), whereas `would/could/should/might` and Past Perfect stay untouched.',
        contrastExampleA: '"I might arrive late." -> He said he might arrive late. (unchanged)',
        contrastExampleB: '"I may arrive late." -> He said he might arrive late. (shifted)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'She said that she will bring her portfolio tomorrow.',
        correct: 'She said that she would bring her portfolio the next day.',
        why: 'After past "said", backshift "will" to "would" (unless the event is still upcoming and treated as current—covered in Lesson 9).',
      },
      {
        incorrect: 'He told me he must leave early yesterday.',
        correct: 'He told me he had to leave early yesterday.',
        why: 'Past obligation cannot use bare "must"—backshift "must" to "had to".',
      },
      {
        incorrect: 'They admitted they had went to the wrong terminal.',
        correct: 'They admitted they had gone to the wrong terminal.',
        why: 'Past Perfect backshift always requires V3 ("had gone"), never V2 ("went").',
      },
    ],
    guidedPractice: [
      {
        id: 'm17_t03_gp1',
        instruction: 'Pattern: Leo said that he was ... and couldn’t... — Hint: Shift "am" -> "was" and "can’t" -> "couldn’t".',
        prompt: 'Backshift this quote: `Leo said, "I am waiting outside and I can’t find my key."`',
        modelAnswer: 'Leo said that he was waiting outside and couldn’t find his key.',
      },
      {
        id: 'm17_t03_gp2',
        instruction: 'Pattern: Dr. Lin said that they had tested ... and would publish... — Hint: Shift "have tested" -> "had tested" and "will" -> "would".',
        prompt: 'Backshift this quote: `Dr. Lin said, "We have tested the vaccine and will publish the data."`',
        modelAnswer: 'Dr. Lin said that they had tested the vaccine and would publish the data.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm17_t03_ex01',
        type: 'multiple_choice',
        prompt: 'Report this direct speech with standard backshift: `Aria said, "I may move to Zurich next year."`',
        options: [
          'Aria said she can move to Zurich the following year.',
          'Aria said she might move to Zurich the following year.',
          'Aria said she must move to Zurich the following year.',
          'Aria said she has moved to Zurich the following year.',
        ],
        correctAnswer: 'Aria said she might move to Zurich the following year.',
        hint: '"May" backshifts to "might".',
        explanation: 'In reported speech after a past reporting verb, "may" becomes "might".',
      },
      {
        id: 'm17_t03_ex02',
        type: 'fill_in_blank',
        prompt: 'Backshift `Tom said, "I have forgotten my umbrella."`: "Tom said he ___ his umbrella." (two words)',
        correctAnswer: 'had forgotten',
        acceptableAnswers: ['had forgotten'],
        hint: 'Present Perfect ("have forgotten") -> Past Perfect.',
        explanation: 'Present Perfect backshifts directly to Past Perfect ("had forgotten").',
      },
      {
        id: 'm17_t03_ex03',
        type: 'sentence_correction',
        prompt: 'Convert with full backshift: `The clerk said, "You must show a photo ID."` (Start with "The clerk told me...")',
        correctAnswer: 'The clerk told me I had to show a photo ID.',
        acceptableAnswers: [
          'The clerk told me I had to show a photo ID.',
          'The clerk told me that I had to show a photo ID.',
        ],
        hint: 'Obligation "must" backshifts to "had to".',
        explanation: '"You" becomes "I" and obligation "must" backshifts to "had to".',
      },
    ],
    quiz: [
      {
        id: 'm17_t03_q01',
        question: 'Which direct tense backshifts to Past Continuous ("was/were + V-ing")?',
        options: [
          'Present Simple',
          'Present Continuous',
          'Present Perfect',
          'Past Perfect',
        ],
        correctIndex: 1,
        explanation: 'Present Continuous ("is working") steps back one notch to Past Continuous ("was working").',
      },
      {
        id: 'm17_t03_q02',
        question: 'Which modal verb does NOT change form during tense backshift?',
        options: ['will', 'can', 'may', 'should'],
        correctIndex: 3,
        explanation: '"Should" (along with "would, could, might") already sits at the past-modal form and stays unchanged.',
      },
    ],
    summary:
      'After a past reporting verb, step Present verbs back to Past, Present Perfect/Past Simple back to Past Perfect, and "will/can/may/must" to "would/could/might/had to"—leaving "would/could/should/might" and Past Perfect unchanged.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m17_t04',
    title: 'Changes in Pronouns and Time/Place Words',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Shift personal and possessive pronouns ("I/we/you/my/our") logically according to who spoke and who listens.',
      'Convert deictic time expressions ("today, yesterday, tomorrow, ago, next week") accurately when reporting later.',
      'Convert place and demonstrative words ("here, this, these") to fit the reporter’s current location.',
    ],
    introduction:
      'If your friend texts you on Monday: "I’ll meet you HERE TOMORROW," and you repeat it on Friday from another city, saying "here" and "tomorrow" would point to the wrong place and day! Shifting perspective words keeps reported speech accurate across space and time.',
    definition:
      'Perspective shifting (deictic adjustment) adapts pronouns, demonstratives ("this -> that", "these -> those"), place adverbs ("here -> there"), and time expressions ("today -> that day", "tomorrow -> the next day") from the original speaker’s frame to the reporter’s frame.',
    detailedEnglishExplanation:
      'Always evaluate changes by asking: WHO is talking to WHOM, WHERE, and WHEN? (1) PRONOUNS & POSSESSIVES: Adjust strictly by reference—never memorize blind rules! If Maya tells Leo, "I like your sketches," and Leo reports it later: "Maya told me she liked MY sketches." If Sam reports it: "Maya told Leo she liked HIS sketches." (2) TIME EXPRESSIONS (when reporting on a different day): `now -> then / at that moment`; `today -> that day`; `tonight -> that night`; `yesterday -> the day before / the previous day`; `tomorrow -> the next day / the following day`; `last week -> the week before / the previous week`; `next month -> the following month`; `two days ago -> two days earlier / before`. (3) PLACE & DEMONSTRATIVES (when elsewhere): `here -> there`; `this -> that`; `these -> those`; `come -> go / bring -> take` when moving away from the listener.',
    rulesAndStructures: [
      {
        ruleTitle: 'Standard Time & Place Shift Table',
        pattern: 'today -> that day | yesterday -> the day before | tomorrow -> the following day | here -> there | this -> that',
        explanation:
          'Apply time/place shifts whenever you report the message on a later day or from a different location.',
        examples: [
          '"We arrived here yesterday." -> They said they had arrived there the day before.',
          '"This report is due tomorrow." -> She noted that that report was due the following day.',
        ],
      },
      {
        ruleTitle: 'Logical Pronoun Perspective Rule',
        pattern: 'First person ("I/we") -> Speaker  |  Second person ("you") -> Listener  |  Third person -> Unchanged',
        explanation:
          'Map "I/my/we/our" to the original SPEAKER and "you/your" to the original LISTENER.',
        examples: [
          'Ava to Noah: "I found your keys." -> Ava told Noah she had found his keys.',
          'Ava to ME: "I found your keys." -> Ava told me she had found my keys.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Core pronoun shifts ("I -> he/she", "my -> his/her", "we -> they") and "here/today/tomorrow".',
        explanation:
          'Imagine pointing at the real people: replace "I" with the speaker ("he/she") and "you" with whoever was listening ("me/him/her/them"). Change "here" to "there" and "tomorrow" to "the next day".',
        keyRules: [
          'Check who "I" is (the speaker) and who "you" is (the listener).',
          'Basic pairs: today -> that day, tomorrow -> the next day, yesterday -> the day before.',
        ],
        examples: [
          '"I lost my ticket today." -> Ben said he had lost his ticket that day.',
          '"I’ll wait here." -> She said she would wait there.',
        ],
      },
      Intermediate: {
        focus: 'Multi-person pronoun shifts ("told ME" vs "told HIM") and "ago / last / next" phrases.',
        explanation:
          'Tricky pronoun traps happen when YOU are part of the conversation! In `Leo said to me, "You forgot your pass,"` "You" refers to ME, so it becomes: `Leo told me that I had forgotten my pass.` Watch "ago" -> "before/earlier" ("three years ago" -> "three years earlier").',
        keyRules: [
          'Track BOTH speaker and listener before picking "I / me / him / her / us / them".',
          'Convert "ago" -> "before/earlier"; "last X" -> "the previous X"; "next X" -> "the following X".',
        ],
        examples: [
          'Omar told me I needed to renew my pass the following week.',
          'She mentioned that the café had opened two months earlier.',
        ],
      },
      Advanced: {
        focus: 'When NOT to shift time/place words (same day / same location reporting) and avoiding double "that that".',
        explanation:
          'Do NOT shift mechanically if you are standing in the SAME place or speaking on the SAME day! If Maya says at 9 a.m., "I’ll stay here today," and you report it at 11 a.m. in the SAME office, keep: "Maya said she’d stay here today." Also note that "this" before a noun often shifts to "the" instead of awkward "that that": `"This room is cold"` -> `He said that the room was cold` (smoother than `"that that room"`).',
        keyRules: [
          'Keep "here / today / this" if the reporter is still in the exact same time/place context.',
          'Substitute "the" for "this" after connector "that" to avoid awkward *"that that"* collisions.',
        ],
        examples: [
          '(Same room, same morning): Nora said she’s leaving her umbrella here today.',
          '"This draft needs editing." -> She remarked that the draft needed editing.',
        ],
      },
    },
    examples: [
      'today -> that day',
      'yesterday -> the day before',
      'tomorrow -> the next day',
      'ago -> earlier / before',
      'here -> there',
    ],
    exampleSentences: [
      {
        english: 'Sofia told me that she had seen my cousin at the station two days earlier.',
        usageContext: 'Full pronoun ("I -> she", "your -> my") and "two days ago -> two days earlier" shift',
        highlightFocus: 'she ... my ... two days earlier',
        whyCorrect: 'Accurately maps speaker Sofia ("she"), listener me ("my"), and shifted relative time ("earlier").',
      },
      {
        english: 'The guide explained that the ruins had been discovered there the previous summer.',
        usageContext: 'Place ("here -> there") and time ("last summer -> the previous summer") adjusted',
        highlightFocus: 'there the previous summer',
        whyCorrect: 'Both spatial and past-time reference shift cleanly for a later remote report.',
      },
      {
        english: 'Ben texted just now that he is still waiting here for our bus.',
        usageContext: 'Same-time, same-place report preserving "here" and present time',
        highlightFocus: 'is still waiting here',
        whyCorrect: 'Because the situation is immediate and at the same bus stop, no shift is forced.',
      },
    ],
    realLifeUsage: [
      'Relaying rescheduled appointments cleanly across days ("They said Monday -> the following Monday").',
      'Reporting multi-person conversations accurately without mixing up "his/her/my".',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: '"last week / next week" vs "the previous week / the following week"',
        differenceSummary:
          '"Last week" and "next week" measure relative to RIGHT NOW; "the previous week" and "the following week" measure relative to the PAST speech date.',
        contrastExampleA: 'Direct (May 10): "I visited Lisbon last week and fly home next week."',
        contrastExampleB: 'Reported (June 20): She said she had visited Lisbon the previous week and would fly home the following week.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Last month, Leo told me he would finish the project tomorrow.',
        correct: 'Last month, Leo told me he would finish the project the next day.',
        why: '"Tomorrow" refers to today’s future; when reporting a month-old conversation, shift it to "the next day / the following day".',
      },
      {
        incorrect: 'Priya said to me, "Your bag is open." -> Priya told me that his bag was open.',
        correct: 'Priya told me that my bag was open.',
        why: 'Because Priya was speaking to ME, "Your" becomes "my", not "his".',
      },
      {
        incorrect: 'He said that the concert had taken place three weeks ago.',
        correct: 'He said that the concert had taken place three weeks earlier.',
        why: 'Shift "ago" to "earlier / before" when reporting an older conversation with Past Perfect.',
      },
    ],
    guidedPractice: [
      {
        id: 'm17_t04_gp1',
        instruction: 'Pattern: Nina told Sam that she ... his ... there the day before. — Hint: Shift "I", "your", "saw", "here", and "yesterday".',
        prompt: 'Report three weeks later: `Nina told Sam, "I saw your brother here yesterday."`',
        modelAnswer: 'Nina told Sam that she had seen his brother there the day before.',
      },
      {
        id: 'm17_t04_gp2',
        instruction: 'Pattern: They said they were ... their ... the following Tuesday. — Hint: Shift "we/our", "are opening", and "next Tuesday".',
        prompt: 'Report one month later: `They said, "We are opening our new studio next Tuesday."`',
        modelAnswer: 'They said they were opening their new studio the following Tuesday.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm17_t04_ex01',
        type: 'multiple_choice',
        prompt: 'Report a conversation from last year: `Maria told me, "My cousin arrived here three days ago."`',
        options: [
          'Maria told me her cousin arrived here three days ago.',
          'Maria told me her cousin had arrived there three days earlier.',
          'Maria told me my cousin had arrived there three days before.',
          'Maria told me her cousin arrives there three days earlier.',
        ],
        correctAnswer: 'Maria told me her cousin had arrived there three days earlier.',
        hint: 'Shift "My" (Maria’s), "arrived", "here", and "ago".',
        explanation: 'Properly updates "her cousin", "had arrived", "there", and "three days earlier".',
      },
      {
        id: 'm17_t04_ex02',
        type: 'fill_in_blank',
        prompt: 'Convert `yesterday` for a report written weeks later: `He said he had mailed the parcel ___ .` (three words)',
        correctAnswer: 'the day before',
        acceptableAnswers: ['the day before', 'the previous day'],
        hint: 'Standard indirect equivalent of "yesterday".',
        explanation: '"Yesterday" becomes "the day before" or "the previous day" when reporting later.',
      },
      {
        id: 'm17_t04_ex03',
        type: 'sentence_correction',
        prompt: 'Report to someone else: `Alex said to me, "You left your jacket in my car."` (Start with "Alex told me...")',
        correctAnswer: 'Alex told me that I had left my jacket in his car.',
        acceptableAnswers: [
          'Alex told me that I had left my jacket in his car.',
          'Alex told me I had left my jacket in his car.',
          'Alex told me I left my jacket in his car.',
          'Alex told me that I had left my jacket in her car.',
        ],
        hint: 'Map "you/your" to "I/my" and "my car" to "his/her car".',
        explanation: 'Because Alex spoke to "me", "you/your" shifts to "I/my" and Alex’s "my" shifts to "his/her".',
      },
    ],
    quiz: [
      {
        id: 'm17_t04_q01',
        question: 'Which reported pair correctly shifts "tomorrow" and "next week" in a past conversation?',
        options: [
          'today / last week',
          'the following day / the following week',
          'the day before / the previous week',
          'now / then',
        ],
        correctIndex: 1,
        explanation: 'Future relative markers shift to "the following / the next day" and "the following week".',
      },
      {
        id: 'm17_t04_q02',
        question: 'When should you keep "today" and "here" UNCHANGED in reported speech?',
        options: [
          'Never—they always change mechanically',
          'Only in Past Perfect sentences',
          'When you are reporting on the exact same day in the exact same location',
          'Only inside direct questions',
        ],
        correctIndex: 2,
        explanation: 'Deictic shifts follow real context; if "today" and "here" still match your moment/place, keep them.',
      },
    ],
    summary:
      'Shift pronouns according to speaker/listener perspective, convert time/place words ("yesterday -> the day before", "tomorrow -> the following day", "here -> there") when reporting from a later time or different place, and keep them when context hasn’t changed.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m17_t05',
    title: 'Reporting Questions (Yes/No and WH)',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Convert Yes/No questions into reported clauses using "if" or "whether".',
      'Convert WH-questions into reported clauses while restoring Subject + Verb statement word order.',
      'Remove "do/does/did" (positive), quotation marks, and question marks cleanly inside reported questions.',
    ],
    introduction:
      'Turning `"Where do you live?"` into `"She asked me where did I live?"` is one of the single most common English traps. In reality, a reported question is grammatically a STATEMENT inside a reporting clause—so question inversion disappears completely!',
    definition:
      'Reported questions express an inquiry indirectly after verbs like "ask, wonder, inquire, want to know", introducing Yes/No content with "if/whether" and WH-content with the WH-word, always in Subject + Verb statement order without question marks.',
    detailedEnglishExplanation:
      'Apply four rock-solid steps to EVERY reported question: (1) USE AN INQUIRY VERB: Replace "said" with "asked (+ listener), wanted to know, wondered, inquired" (NEVER write *"He said if I was ready"* or *"He asked THAT where..."*). (2) PICK THE CONNECTOR: For Yes/No questions, insert `if` or `whether` ("Are you free?" -> "He asked IF I was free"). For WH-questions, keep the exact WH-word ("When does it start?" -> "She asked WHEN it started"). (3) RESTORE STATEMENT WORD ORDER (Subject BEFORE Verb): Drop positive `do/does/did` and undo auxiliary inversion ("Where is the bank?" -> "He asked where the bank WAS", NOT *"where was the bank"*). (4) BACKSHIFT & PUNCTUATE WITH A PERIOD: Apply normal tense/pronoun backshift and finish with a period (unless the outer sentence itself is a question like `"Did he ask where it was?"`).',
    rulesAndStructures: [
      {
        ruleTitle: 'Reporting Yes/No Questions',
        pattern: 'Subject + asked (+ Listener) + if / whether + Subject + Backshifted Statement Verb.',
        explanation:
          'Never insert "that" before "if/whether", and prefer "whether" before "or not" or in formal prose.',
        examples: [
          '"Have you met Leo?" -> She asked me if I had met Leo.',
          '"Will the ferry run or not?" -> We asked whether the ferry would run or not.',
        ],
      },
      {
        ruleTitle: 'Reporting WH-Questions',
        pattern: 'Subject + asked (+ Listener) + WH-Word + Subject + Backshifted Statement Verb.',
        explanation:
          'Put the subject right after the WH-word, drop positive "do/does/did", and end with a period.',
        examples: [
          '"What time did the show end?" -> They asked what time the show had ended.',
          '"Why isn’t the gate locked?" -> The guard asked why the gate wasn’t locked.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Adding "if" for Yes/No questions and flipping "is/are/do/did" back to statement order.',
        explanation:
          'As soon as you write "He asked...", treat the rest of the sentence like a normal flat sentence! Put the person/thing BEFORE the verb ("asked where the bus WAS"), never before the subject.',
        keyRules: [
          'Yes/No -> add "if" ("She asked if I liked coffee").',
          'Drop "do/does/did" in positive WH-questions ("asked where he lived", NOT *"asked where did he live"*).',
        ],
        examples: [
          '"Are you hungry?" -> Sam asked if I was hungry.',
          '"Where do you work?" -> She asked where I worked.',
        ],
      },
      Intermediate: {
        focus: 'Handling negative reported questions (keeping "didn’t/wasn’t"), "whether" vs "if", and subject questions ("Who called?").',
        explanation:
          'Unlike positive "do/does/did", NEGATIVE auxiliaries stay in reported questions—just move them after the subject ("Why didn’t you reply?" -> "He asked why I hadn’t replied" / "didn’t reply"). Meanwhile, in Subject Questions ("Who won?"), the WH-word IS already the subject, so word order barely changes ("She asked who had won").',
        keyRules: [
          'Keep negative meaning after the subject ("asked why she hadn’t called").',
          'Use "whether" (not "if") immediately before "or not" ("whether or not we’d stay").',
        ],
        examples: [
          'The manager asked why the backup hadn’t run overnight.',
          'They wondered whether or not the gallery stayed open late.',
        ],
      },
      Advanced: {
        focus: 'Reporting WH + infinitive questions ("asked where to park"), polite offers ("Would you like...?"), and embedded multi-questions.',
        explanation:
          'Questions asking for advice or permission ("Where should I put these boxes?" / "How do I reset this?") compress elegantly with `to-infinitive`: "He asked where to put the boxes" / "She asked how to reset it." Notice also functional conversion: `"Would you mind closing the door?"` is grammatically a question, yet pragmatically a request—report it with `"She asked me to close the door,"` not `"if I would mind..."`!',
        keyRules: [
          'Compress "should/can" WH-questions cleanly: "asked what to bring / where to sign".',
          'Report question-shaped requests/offers by function ("asked me to help", "offered to carry").',
        ],
        examples: [
          'The new intern asked whom to contact about lab clearance.',
          'Instead of "asked if I could pass the salt", naturally report: "He asked me to pass the salt."',
        ],
      },
    },
    examples: [
      'asked if I was ready.',
      'asked where she lived.',
      'wondered whether it would rain.',
      'asked what to do.',
    ],
    exampleSentences: [
      {
        english: 'The receptionist asked if I had brought a photo ID.',
        usageContext: 'Reported Yes/No question using "if" + Subject + backshifted verb',
        highlightFocus: 'if I had brought',
        whyCorrect: 'Replaces "Did you bring..." with "if I had brought" in flat statement order ending with a period.',
      },
      {
        english: 'My neighbor asked how long the water outage would last.',
        usageContext: 'Reported WH-question moving "would" after "the water outage"',
        highlightFocus: 'how long the water outage would last',
        whyCorrect: 'Drops question inversion and ends cleanly with a period.',
      },
      {
        english: 'We weren’t sure whether to take the early train or wait for the express.',
        usageContext: 'Compact "whether + to-infinitive" reported choice question',
        highlightFocus: 'whether to take ... or wait',
        whyCorrect: '"Whether" works smoothly directly before an infinitive ("whether to take", never *"if to take"*).',
      },
    ],
    realLifeUsage: [
      'Summarizing client or interview questions accurately ("The interviewer asked why I left my previous role").',
      'Explaining instructions ("The sign tells visitors where to check in").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: '"if" vs "whether" in Reported Questions',
        differenceSummary:
          'Both introduce Yes/No reported clauses, but ONLY "whether" works directly before "or not", directly after prepositions ("about whether..."), or directly before a "to-infinitive" ("whether to go").',
        contrastExampleA: 'Valid: She asked whether or not the bus stopped there.',
        contrastExampleB: 'Invalid: *She asked if or not... / *asked if to go.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'He asked me where did I buy my running shoes.',
        correct: 'He asked me where I had bought my running shoes.',
        why: 'Never keep "did" or question inversion in reported questions—put Subject before Verb and drop "did".',
      },
      {
        incorrect: 'She asked that if the library was open.',
        correct: 'She asked if the library was open.',
        why: 'Never stack "that" together with "if", "whether", or a WH-word.',
      },
      {
        incorrect: 'Maya asked how much did the repair cost?',
        correct: 'Maya asked how much the repair cost.',
        why: 'Drop "did", place "the repair" before "cost", and replace "?" with a period.',
      },
    ],
    guidedPractice: [
      {
        id: 'm17_t05_gp1',
        instruction: 'Pattern: Liam asked me if I had locked... — Hint: Add "if", drop "Did", put "I" first, and backshift to "had locked".',
        prompt: 'Report this question: `Liam asked me, "Did you lock the studio door?"`',
        modelAnswer: 'Liam asked me if I had locked the studio door.',
      },
      {
        id: 'm17_t05_gp2',
        instruction: 'Pattern: Priya asked when the next shuttle... — Hint: Drop "does" and put "the next shuttle" directly after "when".',
        prompt: 'Report this question: `Priya asked, "When does the next shuttle arrive?"`',
        modelAnswer: 'Priya asked when the next shuttle arrived. (or "arrives" for fixed schedule)',
      },
    ],
    interactiveExercises: [
      {
        id: 'm17_t05_ex01',
        type: 'multiple_choice',
        prompt: 'Choose the accurate reported form of `He asked, "Where is the conference room?"`',
        options: [
          'He asked where was the conference room.',
          'He asked where is the conference room?',
          'He asked where the conference room was.',
          'He asked that where the conference room was.',
        ],
        correctAnswer: 'He asked where the conference room was.',
        hint: 'Statement order ("the conference room" BEFORE "was"), no "that", period at the end.',
        explanation: 'Places Subject before backshifted Verb ("the conference room was") with a period.',
      },
      {
        id: 'm17_t05_ex02',
        type: 'fill_in_blank',
        prompt: 'Complete with the ONLY connector valid before "to + verb": "She asked ___ to wait inside or outside."',
        correctAnswer: 'whether',
        acceptableAnswers: ['whether'],
        hint: 'Never use "if" directly before "to wait".',
        explanation: '"Whether" (never "if") combines directly with a to-infinitive ("whether to wait").',
      },
      {
        id: 'm17_t05_ex03',
        type: 'sentence_correction',
        prompt: 'Fix this sentence: `The officer asked why did we park near the hydrant?`',
        correctAnswer: 'The officer asked why we had parked near the hydrant.',
        acceptableAnswers: [
          'The officer asked why we had parked near the hydrant.',
          'The officer asked why we parked near the hydrant.',
        ],
        hint: 'Drop "did", keep "we" before the verb, and replace "?" with ".".',
        explanation: 'Removes "did", restores statement order ("we had parked" / "we parked"), and ends with a period.',
      },
    ],
    quiz: [
      {
        id: 'm17_t05_q01',
        question: 'Which reported question is grammatically CORRECT?',
        options: [
          'They asked me if I had seen the updated map.',
          'They asked me that if I had seen the updated map.',
          'They asked me had I seen the updated map.',
          'They said me if I had seen the updated map.',
        ],
        correctIndex: 0,
        explanation: '"Asked me if + Subject + had seen" has proper verb, connector, word order, and backshift.',
      },
      {
        id: 'm17_t05_q02',
        question: 'Which option reports `She asked, "Who broke the coffee mug?"` properly?',
        options: [
          'She asked who did break the coffee mug.',
          'She asked who had broken the coffee mug.',
          'She asked that who broke the coffee mug.',
          'She asked who had broken the coffee mug?',
        ],
        correctIndex: 1,
        explanation: 'Subject questions stay in Subject + Verb order ("who had broken") and end with a period.',
      },
    ],
    summary:
      'Report questions using "ask/wonder + if/whether" (for Yes/No) or the WH-word, ALWAYS restoring Subject + Verb statement order without "that", positive "do/does/did", or a final question mark.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m17_t06',
    title: 'Reporting Commands, Requests and Advice',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Report positive and negative commands, requests, and advice using `Verb + Object + (not) to + V1`.',
      'Distinguish "tell" + "that"-clause (statement) from "tell" + "to"-infinitive (command/instruction).',
      'Choose precise directive verbs ("ask, tell, order, remind, advise, warn, urge, beg") cleanly.',
    ],
    introduction:
      'Not everything people say is a statement or question—often they tell us what to do ("Lock the gate!", "Please wait a moment," "Don’t touch that wire!"). In indirect speech, commands, requests, and advice transform into sleek infinitive structures instead of "that"-clauses.',
    definition:
      'Reported directives convert direct imperatives, polite requests, and advice into an object-infinitive pattern (`reporting verb + listener + (not) to + base verb`), choosing verbs such as "tell, ask, advise, warn, remind, instruct, beg" to convey tone.',
    detailedEnglishExplanation:
      'Notice the big structural switch: while statements take `that + clause` (`He told me that the gate was locked`), commands/requests take `Object + (not) to + V1` (`He told me TO lock the gate`). Follow three key rules: (1) ALWAYS INCLUDE THE LISTENER OBJECT: `tell / ask / order / remind / advise / warn / encourage + PERSON + (not) to + V1`. You CANNOT write *"She told to wait"* or *"He ordered to leave"* without naming who was told! (2) NEGATIVE COMMANDS PUT "NOT" BEFORE "TO": `"Don’t forget your badge"` -> `She reminded us NOT TO forget our badges` (never *"to don’t forget"* or *"to not forget"* in formal style). (3) MATCH TONE WITH THE RIGHT VERB: Use `asked` for polite requests (`"Could you pass..."`), `told / instructed` for neutral orders, `advised / recommended` for guidance, `warned` for danger (`"warned us not to swim"`), and `begged / urged` for urgent appeals.',
    rulesAndStructures: [
      {
        ruleTitle: 'Positive & Negative Directive Pattern',
        pattern: 'Speaker + Directive Verb + Listener Object + (not) + to + Base Verb (V1)',
        explanation:
          'Remove "please" and "don’t"—the choice of reporting verb ("asked" vs "ordered") already carries the politeness, and "not to" carries negative commands.',
        examples: [
          '"Please close the blinds." -> She asked me to close the blinds.',
          '"Don’t lean on the rail!" -> The guard warned them not to lean on the rail.',
        ],
      },
      {
        ruleTitle: '"Tell" Statement vs "Tell" Command Contrast',
        pattern: 'Fact: tell + Person + that + S + V  |  Command: tell + Person + (not) to + V1',
        explanation:
          '"Tell" appears in both grammar frames—check whether the original sentence gave information or gave an instruction.',
        examples: [
          'Fact: "The train leaves at nine." -> She told me that the train left at nine.',
          'Command: "Take the nine o’clock train." -> She told me to take the nine o’clock train.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Converting `"Open..." / "Don’t open..." / "Please help..."` into `told/asked + me/him/us + (not) to + V1`.',
        explanation:
          'Put who was listening right after `told` or `asked`, then add `to + verb` (or `not to + verb` for "Don’t...!"). Drop the word "please".',
        keyRules: [
          'Positive: `asked/told + person + to + V1` ("She told me to wait").',
          'Negative: `asked/told + person + not to + V1` ("She told me not to run").',
        ],
        examples: [
          '"Wait outside." -> He told us to wait outside.',
          '"Please don’t tell anyone." -> Mia asked me not to tell anyone.',
        ],
      },
      Intermediate: {
        focus: 'Distinguishing "say" vs "tell/ask" in commands, and choosing accurate directive verbs ("warn, remind, advise, invite").',
        explanation:
          'CRITICAL RULE: You can NEVER use `said` with an infinitive (*"He said me to go"* is always wrong!). Switch to `told me to go`. Similarly, drop `please` because `asked` already signals a polite request ("Please turn down the music" -> "He asked us to turn down the music").',
        keyRules: [
          'NEVER write *"said + person + to + verb"* or *"said to + verb"*—always use "told/asked + person + to".',
          'Use "warned ... not to" for hazards; "reminded ... to" for memory prompts.',
        ],
        examples: [
          'Dr. Patel advised me to rest my ankle for a week.',
          'The coach reminded the players not to skip warm-ups.',
        ],
      },
      Advanced: {
        focus: 'Passive commands ("We were instructed to..."), "advise/recommend" with "-ing" vs "that + subjunctive", and polite modal requests.',
        explanation:
          'When the speaker is unknown or backgrounded, passive directives shine: `"Visitors are requested not to use flash photography."` Note that `recommend` and `suggest` NEVER take `Object + to-infinitive` (*"She suggested me to rest"* is ungrammatical!); use `advise + person + to` OR `suggest/recommend + (that) + S + (should) + V1` ("She suggested that I rest"). Also note `tell` cannot take `to-infinitive` without an object even in active—only in passive (`"We were told to wait"`).',
        keyRules: [
          'NEVER write *"suggest/recommend + someone + to + V1"*—use `advise someone to V1` or `suggest that someone V1`.',
          'Passive directive is ideal for rules ("Applicants are advised to arrive early").',
        ],
        examples: [
          'The mechanic recommended that we replace all four brake pads.',
          'Passengers were instructed to remain seated until the belt sign turned off.',
        ],
      },
    },
    examples: [
      'told me to wait',
      'asked us not to leave',
      'warned them not to touch',
      'advised her to apply',
    ],
    exampleSentences: [
      {
        english: 'The flight attendant asked passengers to stow small bags under the seat ahead.',
        usageContext: 'Polite request reported cleanly with "asked + listener + to + V1"',
        highlightFocus: 'asked passengers to stow',
        whyCorrect: 'Drops "please", names the listeners ("passengers"), and uses "to stow".',
      },
      {
        english: 'Our landlord warned us not to leave bicycles in the shared stairwell.',
        usageContext: 'Negative warning reported with "warned + listener + not to + V1"',
        highlightFocus: 'warned us not to leave',
        whyCorrect: 'Places "not" cleanly right before "to leave" after "warned us".',
      },
      {
        english: 'Dr. Reed advised Elena to drink plenty of fluids and stay indoors for two days.',
        usageContext: 'Advice reported with "advised + listener + to + V1"',
        highlightFocus: 'advised Elena to drink ... and stay',
        whyCorrect: 'Single "to" governs parallel base verbs "drink" and "stay" cleanly.',
      },
    ],
    realLifeUsage: [
      'Reporting medical, safety, or travel instructions clearly ("The pilot told us to stay seated").',
      'Summarizing client or manager action items ("She asked the design team to revise slide four").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: '"advise + Person + to V1" vs "suggest + that + Person + V1"',
        differenceSummary:
          '"Advise, tell, ask, warn, remind" take `Person + to + V1`; "suggest" and "recommend" CANNOT take `Person + to + V1`—they take `that + Subject + V1` or `-ing`.',
        contrastExampleA: 'Valid: He advised me to take the express bus.',
        contrastExampleB: 'Valid: He suggested that I take the express bus. (NEVER *"suggested me to take"*)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'The guard said us to show our tickets.',
        correct: 'The guard told us to show our tickets.',
        why: 'Never use "said" before `person + to-infinitive`; use "told" or "asked".',
      },
      {
        incorrect: 'She told me to don’t unplug the backup drive.',
        correct: 'She told me not to unplug the backup drive.',
        why: 'Convert negative "Don’t..." commands into `not to + V1`, never *"to don’t"*.',
      },
      {
        incorrect: 'My mentor suggested me to update my portfolio.',
        correct: 'My mentor suggested that I update my portfolio.',
        why: '"Suggest" cannot take `person + to-infinitive`—use `suggested that I...` (or `advised me to...`).',
      },
    ],
    guidedPractice: [
      {
        id: 'm17_t06_gp1',
        instruction: 'Pattern: Nadia asked me to + V1... — Hint: Use "asked me to...", shift "my" to "her", and drop "please".',
        prompt: 'Report this polite request: `Nadia said to me, "Could you proofread my cover letter, please?"`',
        modelAnswer: 'Nadia asked me to proofread her cover letter.',
      },
      {
        id: 'm17_t06_gp2',
        instruction: 'Pattern: warned visitors not to + V1 — Hint: Place "not" right before "to feed".',
        prompt: 'Report this negative warning: `The sign said, "Do not feed the wild swans!"` (Start with "The sign warned visitors...")',
        modelAnswer: 'The sign warned visitors not to feed the wild swans.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm17_t06_ex01',
        type: 'multiple_choice',
        prompt: 'Which reported command is grammatically accurate?',
        options: [
          'He said me to lock the side entrance.',
          'She asked me to not forget my charger.',
          'The coach told the runners not to skip stretching.',
          'They suggested us to book seats early.',
        ],
        correctAnswer: 'The coach told the runners not to skip stretching.',
        hint: 'Look for `told/asked + person + not to + V1`, avoiding *"said me"* and *"suggested us to"*.',
        explanation: '"Told the runners not to skip" uses the exact standard `verb + object + not to + V1` structure.',
      },
      {
        id: 'm17_t06_ex02',
        type: 'fill_in_blank',
        prompt: 'Report `Mom said, "Don’t forget your umbrella!"`: "Mom reminded me ___ forget my umbrella." (two words)',
        correctAnswer: 'not to',
        acceptableAnswers: ['not to'],
        hint: 'Negative directive connector after "reminded me".',
        explanation: 'Negative imperatives become `not to + base verb` after the object.',
      },
      {
        id: 'm17_t06_ex03',
        type: 'sentence_correction',
        prompt: 'Fix this sentence: `My dentist said me to floss every night.`',
        correctAnswer: 'My dentist told me to floss every night.',
        acceptableAnswers: [
          'My dentist told me to floss every night.',
          'My dentist advised me to floss every night.',
          'My dentist instructed me to floss every night.',
        ],
        hint: 'Replace "said" with a verb that supports `person + to-infinitive`.',
        explanation: '"Tell / advise / ask / instruct" govern `person + to-infinitive`, whereas "say" does not.',
      },
    ],
    quiz: [
      {
        id: 'm17_t06_q01',
        question: 'Which verb CANNOT follow the pattern `[Verb] + me + to + V1`?',
        options: ['advise', 'remind', 'suggest', 'warn'],
        correctIndex: 2,
        explanation: '"Suggest" never takes `person + to-infinitive`; use `suggest + that + clause` or `suggest + V-ing`.',
      },
      {
        id: 'm17_t06_q02',
        question: 'How should you report `"Please bring a pen," the examiner said`?',
        options: [
          'The examiner asked us please to bring a pen.',
          'The examiner asked us to bring a pen.',
          'The examiner said us to bring a pen.',
          'The examiner told to bring a pen.',
        ],
        correctIndex: 1,
        explanation: '"Asked us to bring" removes "please" naturally because "ask" already conveys polite request.',
      },
    ],
    summary:
      'Report commands, requests, and advice using `tell/ask/advise/warn/remind + listener + (not) to + V1`—never use "said" or "suggest" in an `object + to-infinitive` frame.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m17_t07',
    title: 'Reporting Exclamations and Wishes',
    difficultyLevel: 'Advanced',
    cefrReference: 'C1-C2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Transform expressive exclamations ("What a view!", "How fast it flies!") into smooth indirect statements.',
      'Convert interjections and greetings ("Congratulations!", "Good luck!", "Alas!") into expressive reporting verbs.',
      'Report wishes, prayers, and formal farewells accurately without leaving broken exclamatory word order.',
    ],
    introduction:
      'People don’t speak in neat textbook statements—they burst out with `"What a breathtaking view!"`, `"Happy anniversary!"`, or `"If only I hadn’t missed that train!"` Reporting exclamations and wishes cleanly requires turning emotion into descriptive reporting verbs plus normal statement grammar.',
    definition:
      'Reporting exclamations and wishes replaces exclamatory fragments, interjections, and inverted "What/How" structures with expressive reporting verbs ("exclaim, admire, regret, wish, congratulate, greet") followed by normal declarative clauses, prepositional phrases, or infinitives.',
    detailedEnglishExplanation:
      'Because indirect speech strips away exclamation marks and fragments, follow two practical strategies: (1) CONVERT "WHAT A..." / "HOW..." EXCLAMATIONS: Replace `What (a/an) + Noun` or `How + Adjective/Adverb` with an ordinary degree word (`very, remarkably, extraordinarily`) inside a declarative `that`-clause after `exclaimed, remarked, marveled`! Example: `"What a calm harbor!"` -> `She exclaimed that it was a remarkably calm harbor.` `"How quickly they solved it!"` -> `He marveled at how quickly they had solved it` OR `He exclaimed that they had solved it amazingly quickly.` (2) CONVERT GREETINGS, WISHES & REGRETS BY FUNCTION: `"Congratulations!"` -> `He congratulated me (on passing).` `"Happy Birthday!"` -> `They wished him a happy birthday.` `"I wish I were taller"` -> `He wished he were taller / wished he had been...` `"Good luck!"` -> `She wished us luck.`',
    rulesAndStructures: [
      {
        ruleTitle: 'Converting "What / How" Exclamations',
        pattern: 'Exclaimed / Remarked (with delight/surprise) + that + Subject + Verb + very/such/extremely...',
        explanation:
          'Never leave exclamatory fronting (*"She exclaimed that what a nice day it was"*)—either restore flat statement order with "very/such" or drop "that" ("exclaimed what a nice day it was").',
        examples: [
          '"How steep this trail is!" -> Hikers remarked that the trail was extraordinarily steep.',
          '"What an inspiring speech!" -> The audience agreed that it had been a truly inspiring speech.',
        ],
      },
      {
        ruleTitle: 'Converting Social Formulas, Wishes & Interjections',
        pattern: 'congratulate + Obj (+ on V-ing)  |  wish + Obj + Noun  |  exclaim in surprise/dismay  |  thank + Obj (+ for)',
        explanation:
          'Capture the speech act and emotion directly in the reporting verb rather than quoting bare sounds like "Oh!" or "Hurrah!".',
        examples: [
          '"Congratulations on your promotion!" -> My colleagues congratulated me on my promotion.',
          '"Alas, the archive burned down!" -> The historian lamented that the archive had burned down.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Everyday greetings/wishes ("wished me luck", "thanked us", "congratulated her") and simple "What a..." conversion.',
        explanation:
          'Turn `"Good morning!"` into `"He wished me a good morning"` (or `"greeted me"`), and turn `"What a cute puppy!"` into `"She said it was a very cute puppy!"`',
        keyRules: [
          'Use "wished + person + something" for blessings/greetings ("wished us a safe trip").',
          'Turn "What a + adj + noun!" into "that it was a very + adj + noun."',
        ],
        examples: [
          '"Happy New Year!" -> They wished everyone a happy New Year.',
          '"How delicious!" -> He exclaimed that the soup was delicious.',
        ],
      },
      Intermediate: {
        focus: 'Reporting regrets ("wished + past perfect") and adding emotional adverbs/phrases ("exclaimed with joy/relief").',
        explanation:
          'When someone shouts `"Oh no! I missed the ferry!"`, replace `"Oh no!"` with an emotion phrase (`exclaimed in dismay`, `groaned in frustration`, `cried out with relief`) and then report the fact cleanly: `"He exclaimed in dismay that he had missed the ferry."`',
        keyRules: [
          'Replace interjections ("Oh!", "Phew!", "Bravo!") with emotion phrases ("with relief", "in alarm", "applauded").',
          'Keep unreal past inside "wish"-clauses unchanged ("She wished she lived closer").',
        ],
        examples: [
          '"Phew! The backup worked!" -> The engineer exclaimed with relief that the backup had worked.',
          '"If only I had brought boots!" -> Maya wished she had brought boots.',
        ],
      },
      Advanced: {
        focus: 'Distinguishing `that + flat intensifier` from embedded `exclamative how/what` clauses, and literary tone preservation.',
        explanation:
          'Advanced writers distinguish two clean options without ever mixing them: Option A converts to declarative `that + very/so`: `"She remarked that the acoustics were surprisingly clear."` Option B keeps an embedded exclamative WITHOUT `that`: `"She remarked how clear the acoustics were"` (notice statement order `the acoustics were`, NOT *"how clear were the acoustics"* and NEVER *"that how clear"*!).',
        keyRules: [
          'Embedded exclamative ("remarked how tall / what a mess") NEVER takes "that" and NEVER inverts.',
          'Capture formal prayers/toasts/curses accurately ("They toasted the couple’s future", "She lamented that...").',
        ],
        examples: [
          'Critics marveled at how effortlessly the violinist handled the cadenza.',
          'The captain wished the departing crew fair winds and safe passage.',
        ],
      },
    },
    examples: [
      'exclaimed that it was very steep',
      'marveled at how clear it was',
      'congratulated her on winning',
      'wished them safe travels',
    ],
    exampleSentences: [
      {
        english: 'The visitors exclaimed in amazement that the cavern was far larger than they had expected.',
        usageContext: 'Converting an exclamation into "exclaimed + emotion + that + flat intensifier"',
        highlightFocus: 'exclaimed in amazement that ... far larger',
        whyCorrect: 'Replaces interjection/exclamation structure cleanly with emotion + declarative "that"-clause.',
      },
      {
        english: 'Everyone congratulated Leo on winning the regional photography prize.',
        usageContext: 'Reporting `"Congratulations!"` via speech-act verb + "on + V-ing"',
        highlightFocus: 'congratulated Leo on winning',
        whyCorrect: '"Congratulate + person + on + gerund/noun" avoids clumsy direct-quote repetition.',
      },
      {
        english: 'Nora admitted she wished she had learned Python before starting the internship.',
        usageContext: 'Reporting an unreal past regret ("I wish I had learned...") without invalid double-backshift',
        highlightFocus: 'wished she had learned',
        whyCorrect: 'Past Perfect inside a wish already sits at the past ceiling and stays unchanged.',
      },
    ],
    realLifeUsage: [
      'Writing vivid narrative summaries, travel logs, and journalism without awkward `"Hurrah!"` quotes.',
      'Reporting polite wishes, apologies, and congratulations smoothly in professional notes.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Embedded Exclamative (`remarked how fast...`) vs Declarative (`remarked that... very fast`)',
        differenceSummary:
          'Use EITHER `that + statement + very/remarkably` OR `how/what...` WITHOUT `that`; never combine both (*"remarked that how fast..."*).',
        contrastExampleA: 'Valid: He exclaimed that the train was remarkably fast.',
        contrastExampleB: 'Valid: He exclaimed how remarkably fast the train was.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'She exclaimed that what a loud thunderstorm it was!',
        correct: 'She exclaimed that it was a remarkably loud thunderstorm.',
        why: 'Never put "that" before "what a..."; either replace "what a" with "it was a very..." or drop "that" and the "!".',
      },
      {
        incorrect: 'He said me "Happy Birthday" and wished me to succeed.',
        correct: 'He wished me a happy birthday and success.',
        why: 'Use "wished + person + noun phrase" for birthday/greeting wishes ("wished me a happy birthday").',
      },
      {
        incorrect: 'They congratulated him for pass the bar exam.',
        correct: 'They congratulated him on passing the bar exam.',
        why: '"Congratulate" pairs with preposition "on" + "-ing" ("congratulated him on passing").',
      },
    ],
    guidedPractice: [
      {
        id: 'm17_t07_gp1',
        instruction: 'Pattern: Mia exclaimed that it was a very/remarkably... — Hint: Drop "What a" and use flat statement order with "that".',
        prompt: 'Report `"What a peaceful garden this is!" Mia exclaimed.` cleanly without quotes.',
        modelAnswer: 'Mia exclaimed that it was a remarkably peaceful garden.',
      },
      {
        id: 'm17_t07_gp2',
        instruction: 'Pattern: Maya applauded / congratulated Sam on... — Hint: Use "congratulated Sam on + V-ing".',
        prompt: 'Report `"Bravo! You solved the riddle!" Maya told Sam.` using an action verb.',
        modelAnswer: 'Maya congratulated Sam on solving the riddle.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm17_t07_ex01',
        type: 'multiple_choice',
        prompt: 'Which sentence accurately reports `"How generously you helped us!" they cried`?',
        options: [
          'They exclaimed that how generously we had helped them.',
          'They exclaimed that we had helped them remarkably generously.',
          'They said how generously had we helped them!',
          'They told that we helped them very generously!',
        ],
        correctAnswer: 'They exclaimed that we had helped them remarkably generously.',
        hint: 'Avoid *"that how"*, avoid inversion, and drop the exclamation mark.',
        explanation: 'Uses "exclaimed that" + declarative Subject-Verb order + flat intensifier ("remarkably generously").',
      },
      {
        id: 'm17_t07_ex02',
        type: 'fill_in_blank',
        prompt: 'Complete the reported toast/greeting: "The whole table ___ Ava a safe and memorable journey."',
        correctAnswer: 'wished',
        acceptableAnswers: ['wished'],
        hint: 'Standard verb for reporting "Safe travels!" or "Good luck!" (`Verb + Person + Noun`).',
        explanation: '"Wish + person + noun phrase" naturally reports farewells, luck, and holiday greetings.',
      },
      {
        id: 'm17_t07_ex03',
        type: 'sentence_correction',
        prompt: 'Convert `"Alas! I lost the vintage watch," he sighed.` into smooth indirect speech.',
        correctAnswer: 'He sighed in dismay that he had lost the vintage watch.',
        acceptableAnswers: [
          'He sighed in dismay that he had lost the vintage watch.',
          'He lamented that he had lost the vintage watch.',
          'He sighed sorrowfully that he had lost the vintage watch.',
        ],
        hint: 'Replace "Alas!" with a verb/phrase showing sadness ("lamented" or "sighed in dismay") + "that he had lost...".',
        explanation: 'Replaces interjection "Alas!" with emotional framing and backshifts "lost" to "had lost".',
      },
    ],
    quiz: [
      {
        id: 'm17_t07_q01',
        question: 'Which reported exclamation is grammatically INCORRECT?',
        options: [
          'She marveled at how quietly the electric bus ran.',
          'She exclaimed that the electric bus ran remarkably quietly.',
          'She exclaimed that how quietly the electric bus ran.',
          'She remarked with delight on the bus’s quiet ride.',
        ],
        correctIndex: 2,
        explanation: 'Never combine "that" directly with an exclamative "how"-clause (*"exclaimed that how..."*).',
      },
      {
        id: 'm17_t07_q02',
        question: 'How should `"Have a wonderful weekend!"` best be reported?',
        options: [
          'He told us to had a wonderful weekend.',
          'He wished us a wonderful weekend.',
          'He exclaimed us a wonderful weekend.',
          'He said us a wonderful weekend.',
        ],
        correctIndex: 1,
        explanation: '"Wish + person + noun phrase" is the standard idiomatic form for reporting greetings and well-wishes.',
      },
    ],
    summary:
      'Report exclamations by replacing "What/How" fragments with expressive reporting verbs + flat declarative clauses (or `how`-clauses without `that`), and convert greetings/congratulations into speech-act verbs like `wish` and `congratulate`.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m17_t08',
    title: 'Reporting Verbs (say, tell, ask, advise, suggest, warn, promise)',
    difficultyLevel: 'Advanced',
    cefrReference: 'C1-C2',
    estimatedStudyTimeMinutes: 15,
    learningObjectives: [
      'Match major reporting verbs accurately to their exact grammatical verb patterns (`to-inf`, `object + to-inf`, `V-ing`, `preposition + V-ing`, `that-clause`).',
      'Capture speaker attitude, certainty, and intent precisely instead of overusing "said".',
      'Avoid pattern mismatches such as *"suggest someone to do"*, *"promise me to go"*, or *"accuse someone for"*.',
    ],
    introduction:
      'Repeating `"He said... she said... they said..."` makes writing flat and vague. Choosing rich reporting verbs like *promised, refused, suggested, accused, insisted,* or *warned* communicates the speaker’s exact intention in one word—provided you match each verb to its strict grammar pattern.',
    definition:
      'Reporting verbs express the speaker’s pragmatic act (promising, advising, denying, suggesting, accusing) and fall into strict structural families governing whether they take a `that`-clause, a bare `to`-infinitive, an `object + to`-infinitive, a gerund (`-ing`), or a specific `preposition + -ing`.',
    detailedEnglishExplanation:
      'Memorize reporting verbs by their FIVE structural families rather than individually: (1) `VERB + TO + V1` (speaker performs the action): `agree, offer, promise, refuse, threaten` ("She offered to drive us"; note `promise` can also take `promise + person + that...`). (2) `VERB + OBJECT + (NOT) TO + V1`: `advise, allow, ask, beg, encourage, forbid, invite, order, remind, tell, urge, warn` ("He warned us not to swim"). (3) `VERB + V-ING`: `admit, deny, recommend, regret, suggest` ("She denied leaking the memo"; "He suggested taking the ferry"—NEVER `suggest + person + to`!). (4) `VERB + PREPOSITION + V-ING`: `apologize for, boast about, complain about, insist on` AND with object: `accuse someone OF, blame someone FOR, congratulate someone ON, thank someone FOR` ("She apologized for arriving late"; "They accused him of forging the slip"). (5) `VERB + THAT-CLAUSE`: `admit, claim, confirm, deny, explain, insist, mention, promise, recommend, suggest`.',
    rulesAndStructures: [
      {
        ruleTitle: 'Infinitive Reporting Families (No Object vs Object Required)',
        pattern: 'No Object: agree/offer/promise/refuse + to V1  |  Object Required: advise/remind/tell/warn + Obj + (not) to V1',
        explanation:
          'Never insert an object after "refuse/offer" (*"He offered me to drive"* is wrong -> "He offered to drive me").',
        examples: [
          'They refused to sign the waiver. (speaker refuses)',
          'They urged us to read the fine print. (listener urged)',
        ],
      },
      {
        ruleTitle: 'Gerund & Preposition Families',
        pattern: 'admit/deny/suggest + V-ing  |  apologize for / insist on / accuse [Obj] of / blame [Obj] for + V-ing',
        explanation:
          'Every preposition in a reporting frame must be followed by a noun or gerund ("-ing"), never a bare V1 or "to"-infinitive.',
        examples: [
          'Ben insisted on paying for everyone’s coffee.',
          'The auditor blamed the vendor for mislabeling the crates.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Core contrast: `say` vs `tell`, `offer/promise + to`, and `ask/advise + person + to`.',
        explanation:
          'Think WHO does the action after the verb! If the SPEAKER does it (`"I’ll carry that"`), use `offered to carry` or `promised to call`. If the LISTENER does it (`"Please wait"`), put the listener first: `asked ME to wait`!',
        keyRules: [
          'Speaker acts: `promise/offer/agree + to + V1` ("She promised to help").',
          'Listener acts: `ask/tell/advise/warn + person + to + V1` ("She advised me to wait").',
        ],
        examples: [
          'Leo offered to carry the heavy boxes.',
          'Mom reminded me to lock the bike.',
        ],
      },
      Intermediate: {
        focus: 'Gerund verbs (`admit, deny, suggest, recommend`) and preposition verbs (`apologize for, insist on`).',
        explanation:
          'Watch out for `suggest` and `recommend`: they NEVER take `someone + to-infinitive`! Use EITHER `-ing` ("She suggested leaving early") OR `that + S + (should) + V1` ("She suggested that we leave early"). Also lock in `apologize FOR + -ing` ("apologized for being late").',
        keyRules: [
          'Use `V-ing` after `admit, deny, suggest, recommend, regret`.',
          'Pair `apologize` + `for + V-ing`; `insist` + `on + V-ing`.',
        ],
        examples: [
          'He denied breaking the laboratory flask.',
          'Elena apologized for missing the morning standup.',
        ],
      },
      Advanced: {
        focus: 'Perfect gerunds (`denied having seen`), object-preposition pairs (`accuse of / reproach for`), and `that + bare subjunctive` (`insisted that she attend`).',
        explanation:
          'For earlier past acts, pair `admit/deny/regret` with a perfect gerund (`"He denied having accessed the archive"`). With formal mandative verbs (`recommend, suggest, insist, demand, propose`), use `that + subject + bare V1` ("The committee recommended that the clinic remain open" — note `remain`, no `-s`!). Note also `warn`: `"warn someone against V-ing"` ("warned tourists against swimming there") or `"warn someone that..."` (fact warning).',
        keyRules: [
          'Use `accuse [Obj] of V-ing`, `blame [Obj] for V-ing`, `warn [Obj] against V-ing`.',
          'Mandative `suggest/insist/recommend + that + S + base V1` (no "-s" on singular 3rd person).',
        ],
        examples: [
          'The director insisted that every applicant submit an original portfolio.',
          'Park rangers warned hikers against crossing the swollen creek.',
        ],
      },
    },
    examples: [
      'offered to drive',
      'refused to sign',
      'suggested taking',
      'apologized for arriving',
      'accused him of lying',
    ],
    exampleSentences: [
      {
        english: 'Maya offered to proofread my application essay before Friday’s deadline.',
        usageContext: 'Speaker-action infinitive verb ("offer + to + V1")',
        highlightFocus: 'offered to proofread',
        whyCorrect: '"Offer" places the action on the speaker without putting "me" between "offered" and "to".',
      },
      {
        english: 'The team leader suggested reviewing the safety checklist before powering on the rig.',
        usageContext: 'Gerund reporting verb ("suggest + V-ing")',
        highlightFocus: 'suggested reviewing',
        whyCorrect: '"Suggest" takes "-ing" (or a "that"-clause), never an infinitive.',
      },
      {
        english: 'Tom apologized for interrupting the speaker during the Q&A session.',
        usageContext: 'Preposition reporting verb ("apologize for + V-ing")',
        highlightFocus: 'apologized for interrupting',
        whyCorrect: 'Pairs "apologize" with "for" + gerund "interrupting".',
      },
    ],
    realLifeUsage: [
      'Writing crisp executive summaries and meeting minutes ("Marketing proposed launching in Q3; Legal warned against rushing").',
      'Replacing repetitive "he said / she said" in essays, journalism, and storytelling.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: '"advise" vs "suggest" vs "promise"',
        differenceSummary:
          '"Advise" takes `Object + to V1`; "suggest" takes `V-ing` or `that`-clause; "promise" takes `to V1` (no object) or `Object + that`-clause.',
        contrastExampleA: 'She advised us to leave early. / She promised to leave early.',
        contrastExampleB: 'She suggested leaving early. / She suggested that we leave early.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'They offered me to stay at their guest cottage.',
        correct: 'They invited me to stay at their guest cottage.',
        why: '"Offer" cannot take `person + to-infinitive`—use "invited me to stay" (or "offered to let me stay").',
      },
      {
        incorrect: 'He suggested us to take the coastal road.',
        correct: 'He suggested taking the coastal road.',
        why: 'Never follow "suggest" with `person + to V1`; use "-ing" or `suggested that we take...`.',
      },
      {
        incorrect: 'She accused her coworker for hiding the files.',
        correct: 'She accused her coworker of hiding the files.',
        why: '"Accuse" always pairs with preposition "of", whereas "blame" pairs with "for".',
      },
    ],
    guidedPractice: [
      {
        id: 'm17_t08_gp1',
        instruction: 'Pattern: Sam apologized for + V-ing... — Hint: Use "apologized for + gerund".',
        prompt: 'Report using ONE accurate verb: `Sam said, "I’m really sorry I broke your mug!"`',
        modelAnswer: 'Sam apologized for breaking my mug.',
      },
      {
        id: 'm17_t08_gp2',
        instruction: 'Pattern: Nora promised to + V1... — Hint: Use "promised to + V1".',
        prompt: 'Report using ONE accurate verb: `Nora said, "I will definitely send the slides by five."`',
        modelAnswer: 'Nora promised to send the slides by five.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm17_t08_ex01',
        type: 'multiple_choice',
        prompt: 'Which sentence uses the reporting verb pattern ACCURATELY?',
        options: [
          'The doctor suggested me to drink warm water.',
          'The witness denied to see anyone near the gate.',
          'Liam insisted on carrying both suitcases upstairs.',
          'She apologized me for the delayed reply.',
        ],
        correctAnswer: 'Liam insisted on carrying both suitcases upstairs.',
        hint: 'Check `suggest + -ing/that`, `deny + -ing`, `apologize to + person for`, and `insist on + -ing`.',
        explanation: '"Insisted on carrying" uses the exact preposition + gerund pattern cleanly.',
      },
      {
        id: 'm17_t08_ex02',
        type: 'fill_in_blank',
        prompt: 'Complete with the exact preposition: "The inspector accused the contractor ___ using expired sealant."',
        correctAnswer: 'of',
        acceptableAnswers: ['of'],
        hint: 'Fixed preposition for "accuse someone ___ V-ing".',
        explanation: '"Accuse + object + of + V-ing" is fixed in English.',
      },
      {
        id: 'm17_t08_ex03',
        type: 'sentence_correction',
        prompt: 'Rewrite using "refused": `He said, "No, I will not sign an incomplete form!"`',
        correctAnswer: 'He refused to sign an incomplete form.',
        acceptableAnswers: ['He refused to sign an incomplete form.', 'He refused to sign an incomplete form'],
        hint: '"Refuse" takes `to + base verb`.',
        explanation: '"Refuse + to + V1" captures the firm negative decision concisely.',
      },
    ],
    quiz: [
      {
        id: 'm17_t08_q01',
        question: 'Which reporting verb correctly takes the `-ing` gerund pattern (`Verb + V-ing`)?',
        options: ['promise', 'refuse', 'deny', 'warn'],
        correctIndex: 2,
        explanation: '"Deny" (like "admit, suggest, regret") takes a gerund ("denied taking the folder"), whereas "promise/refuse" take "to-infinitive".',
      },
      {
        id: 'm17_t08_q02',
        question: 'Which preposition pairs correctly with "blame" vs "congratulate"?',
        options: [
          'blame ... of  |  congratulate ... for',
          'blame ... for  |  congratulate ... on',
          'blame ... on  |  congratulate ... with',
          'blame ... at  |  congratulate ... for',
        ],
        correctIndex: 1,
        explanation: 'Use "blame [someone] FOR [mistake]" and "congratulate [someone] ON [success]".',
      },
    ],
    summary:
      'Match each reporting verb to its grammatical family: `agree/offer/promise/refuse + to V1`, `advise/warn/tell + Obj + to V1`, `admit/deny/suggest + V-ing`, and `apologize for / insist on / accuse of + V-ing`.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m17_t09',
    title: 'When Backshift Does Not Apply',
    difficultyLevel: 'Advanced',
    cefrReference: 'C1-C2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Identify the five clear situations where tense backshift is omitted or optional.',
      'Explain the nuance difference between keeping Present Simple vs shifting to Past Simple for current truths.',
      'Maintain accurate verb choices for general facts, immediate reports, future events still ahead, and unreal conditionals.',
    ],
    introduction:
      'If a teacher says `"Water boils at 100°C,"` writing `"The teacher said water boiled at 100°C"` can sound as if water stopped boiling! Smart English writers know exactly when NOT to backshift—and what keeping the original tense signals.',
    definition:
      'Non-backshift occurs in indirect speech when the reporting verb is in a non-past tense ("says, has told, will ask") or when the reported statement expresses a timeless universal truth, a still-valid present situation, an upcoming future event, or already backshifted modal/hypothetical forms.',
    detailedEnglishExplanation:
      'Do NOT backshift mechanically—pause and check FIVE rules: (1) PRESENT / PRESENT PERFECT / FUTURE REPORTING VERB: Whenever the intro verb is `says, asks, has explained, will tell`, NEVER backshift (`"He says he IS busy today"`, `"She has promised she WILL help"`). (2) UNIVERSAL & SCIENTIFIC TRUTHS: Timeless facts stay in Present Simple (`"Galileo proved that the Earth orbits the Sun"`). (3) STILL-TRUE SITUATIONS & HABITS: If the speaker’s fact is STILL true right now and you want to endorse or highlight that it remains true, keep Present (`"Maya told me her office IS on the fourth floor"` vs `"WAS"` if neutral or unknown). (4) UNREAL CONDITIONALS & SUBJUNCTIVES: `"If I had known, I would have stayed"` and `"I’d rather you didn’t smoke"` are already counterfactual—NEVER shift them further. (5) PAST MODALS & HISTORICAL DATES: `"would, could, should, might, ought to"` never backshift, and fixed historical dates (`"World War II ended in 1945"`) usually stay Simple Past.',
    rulesAndStructures: [
      {
        ruleTitle: 'Rule 1 — Non-Past Reporting Verb = Zero Backshift',
        pattern: 'says / tells me / has said / will ask + (that / if) + ORIGINAL TENSE',
        explanation:
          'Only a PAST reporting verb triggers backshift; present reporting ("She says...") preserves every original verb tense.',
        examples: [
          'The weather forecast says it will rain tonight. (NOT "would rain")',
          'He has told everyone that he is moving to Montreal next month.',
        ],
      },
      {
        ruleTitle: 'Rule 2 — Timeless Truths & Current States (Past Reporting)',
        pattern: 'Past Reporting Verb + Universal Fact / Still-Valid Present State -> Present Simple Optional/Preferred',
        explanation:
          'Keeping Present Simple signals that the statement remains true at the moment of reporting; shifting to Past stays neutral or suggests things may have changed.',
        examples: [
          'Our physics professor explained that light travels faster than sound.',
          'Sam mentioned that his sister teaches biology at Leeds. (she still teaches there)',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Never backshifting after `says` / `tells me`, and keeping general facts in Present Simple.',
        explanation:
          'Look at the reporting verb first! If it is `says` or `asks` (present tense), leave the rest of the tense completely alone. Also keep timeless facts ("The sun rises in the east") in present tense!',
        keyRules: [
          'After "She says...", keep "is / will / can / have" just as spoken.',
          'Keep scientific and geographic facts in Present Simple.',
        ],
        examples: [
          'Maya says she needs five more minutes.',
          'Our teacher told us that penguins live in the Southern Hemisphere.',
        ],
      },
      Intermediate: {
        focus: 'Distinguishing still-true present situations ("said he IS single") vs past/uncertain reporting ("said he WAS single").',
        explanation:
          'Compare: `"Tom told me he lives in Zurich"` (you know he STILL lives there today) vs `"Tom told me he lived in Zurich"` (maybe he moved since, or you’re simply quoting what was true then). Note: if you believe the speaker was WRONG or lying, ALWAYS backshift (`"The caller claimed he WAS the owner, though he wasn’t"`).',
        keyRules: [
          'If a past claim turned out false or doubtful, backshift to distance yourself ("He claimed he knew the password").',
          'If a scheduled future event has NOT happened yet, keeping "will / is" is natural ("She said the train leaves at six").',
        ],
        examples: [
          'The clerk said the museum closes at eight tonight. (still before eight)',
          'He claimed he had a VIP pass, though security didn’t recognize him.',
        ],
      },
      Advanced: {
        focus: 'Unreal conditionals (Type 2/3), `had better / would rather / wish`, and fixed historical past.',
        explanation:
          'In academic and nuanced prose, keep three categories unshifted even under a past reporting verb: (1) Hypothetical/counterfactual structures (`"It’s time we left"`, `"If I had seen him, I would have waved"`); (2) Specific historical dates (`"The treaty was signed in 1998"`—shifting to *"had been signed in 1998"* is unnecessary unless clarifying earlier sequence); (3) Immediate conversational echoes (`"What did you just say?" — "I said I’M hungry!"`).',
        keyRules: [
          'Never over-shift counterfactuals ("wish / if only / would rather / Type 2–3 conditionals").',
          'Keep fixed calendar-year historical facts in Simple Past unless ordering two past events.',
        ],
        examples: [
          'Elena noted that if funding had arrived earlier, the clinic would have opened in May.',
          'The lecturer reminded us that the printing press reached Mainz around 1450.',
        ],
      },
    },
    examples: [
      'says she is ready',
      'explained that water freezes at 0°C',
      'said the ferry leaves at six',
      'wished he could stay',
    ],
    exampleSentences: [
      {
        english: 'The weather bulletin says that coastal winds will ease by midnight.',
        usageContext: 'Present reporting verb ("says") preserving future "will ease"',
        highlightFocus: 'says ... will ease',
        whyCorrect: 'No backshift happens because the reporting verb itself is in Present Simple.',
      },
      {
        english: 'Our geography teacher explained that the Nile flows northward into the Mediterranean.',
        usageContext: 'Universal geographic fact kept in Present Simple after past "explained"',
        highlightFocus: 'explained ... flows',
        whyCorrect: 'Timeless natural facts stay in Present Simple even inside a past report.',
      },
      {
        english: 'Priya told me earlier that if she had more free time, she would join the choir.',
        usageContext: 'Type 2 hypothetical conditional remaining unshifted after past "told"',
        highlightFocus: 'if she had ... would join',
        whyCorrect: 'Second Conditional clauses already mark unreality and do not shift further.',
      },
    ],
    realLifeUsage: [
      'Summarizing live news, weather alerts, and daily schedules without sounding outdated.',
      'Citing established scientific laws or ongoing research accurately in essays.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Keeping Present vs Backshifting on Still-True Facts',
        differenceSummary:
          'Keeping Present affirms that the fact STILL holds true now; backshifting focuses neutrally on what the speaker believed or said at that past moment.',
        contrastExampleA: 'Leo told me his sister works at a robotics lab. (she still works there)',
        contrastExampleB: 'Leo claimed he worked for a billionaire, which proved untrue. (false/distanced claim)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'The notice on the wall says that helmets had to be worn.',
        correct: 'The notice on the wall says that helmets must be worn.',
        why: 'Present reporting ("says") should NOT trigger past backshift (*"had to"*).',
      },
      {
        incorrect: 'He told us that if he had had seen the sign, he would have stopped.',
        correct: 'He told us that if he had seen the sign, he would have stopped.',
        why: 'Third Conditional ("had seen ... would have stopped") never double-shifts to *"had had seen"*.',
      },
      {
        incorrect: 'The witness falsely claimed that the painting belongs to him.',
        correct: 'The witness falsely claimed that the painting belonged to him.',
        why: 'Never keep Present Simple for a claim you know is FALSE—always backshift false or disputed claims.',
      },
    ],
    guidedPractice: [
      {
        id: 'm17_t09_gp1',
        instruction: 'Pattern: The textbook states that sound travels... — Hint: Both "states" (present reporting) and the scientific fact stay Present Simple.',
        prompt: 'Report without invalid backshift: `The textbook states, "Sound travels faster in water than in air."`',
        modelAnswer: 'The textbook states that sound travels faster in water than in air.',
      },
      {
        id: 'm17_t09_gp2',
        instruction: 'Pattern: He lied / falsely claimed that he WAS... — Hint: False claims must backshift so you don’t validate them as true now.',
        prompt: 'Decide whether backshift is needed for a false claim: `He lied, "I am the building inspector."`',
        modelAnswer: 'He falsely claimed that he was the building inspector.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm17_t09_ex01',
        type: 'multiple_choice',
        prompt: 'In which sentence should you AVOID backshifting?',
        options: [
          'The suspect falsely claimed he owns the stolen car.',
          'My friend says she will join us after dinner.',
          'Yesterday he promised he arrives on time.',
          'Two weeks ago she told me she loses her passport.',
        ],
        correctAnswer: 'My friend says she will join us after dinner.',
        hint: 'Check the tense of the reporting verb ("says" vs "told/promised/claimed").',
        explanation: 'Because "says" is Present Simple, "will join" remains unshifted.',
      },
      {
        id: 'm17_t09_ex02',
        type: 'fill_in_blank',
        prompt: 'Complete the scientific report accurately: "Ancient astronomers discovered that the moon ___ light from the sun."',
        correctAnswer: 'reflects',
        acceptableAnswers: ['reflects', 'reflected'],
        hint: 'Universal astronomical fact best kept timeless.',
        explanation: 'Timeless scientific truths naturally stay in Present Simple ("reflects").',
      },
      {
        id: 'm17_t09_ex03',
        type: 'identify_form',
        prompt: 'Which sentence reports a Type 3 Conditional correctly after "Maya said"?',
        options: [
          'Maya said that if she would have left earlier, she caught the ferry.',
          'Maya said that if she had left earlier, she would have caught the ferry.',
          'Maya said that if she had had left earlier, she would catch the ferry.',
        ],
        correctAnswer: 'Maya said that if she had left earlier, she would have caught the ferry.',
        hint: 'Type 3 Conditional ("had + V3 ... would have + V3") remains unchanged.',
        explanation: 'Unreal past conditionals already sit at the backshift limit and do not change.',
      },
    ],
    quiz: [
      {
        id: 'm17_t09_q01',
        question: 'Why does keeping Present Simple make sense in "Dr. Lee mentioned that clinics stay open until seven"?',
        options: [
          'Because "mentioned" is a future tense verb',
          'Because the schedule is still currently true at the time of reporting',
          'Because indirect speech never allows past verbs',
          'Because "clinics" is plural',
        ],
        correctIndex: 1,
        explanation: 'When a reported condition or schedule remains true now, keeping Present Simple is both valid and natural.',
      },
      {
        id: 'm17_t09_q02',
        question: 'Which sentence contains an unnecessary/incorrect backshift?',
        options: [
          'The guide has always said that safety came first.',
          'Yesterday, Omar admitted he had misplaced the key.',
          'The detective realized the suspect was lying.',
          'She promised she would send the invoice.',
        ],
        correctIndex: 0,
        explanation: 'After present perfect "has always said" (and for a standing principle), keep Present Simple: "safety comes first".',
      },
    ],
    summary:
      'Skip backshift after present/future reporting verbs (`says`), for universal scientific/geographic truths, for conditions still true right now (unless false/disputed), and on unreal conditionals or past modals (`would/could/should/might`).',
  }),

  buildGrammarLesson({
    id: 'en_gram_m17_t10',
    title: 'Common Mistakes in Reported Speech',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Detect and correct the six classic errors in reported statements, questions, commands, and reporting verbs.',
      'Eliminate "say me", "explain us", inverted indirect questions, and invalid *"suggest someone to"* patterns.',
      'Audit reported speech edits for consistent pronouns, tenses, and punctuation.',
    ],
    introduction:
      'Because reported speech combines verb patterns, word order, tense shifts, pronouns, and punctuation all at once, tiny slips sneak in easily. This troubleshooting workshop brings together every frequent error so you can spot and repair them on sight.',
    definition:
      'Reported speech error correction systematically catches invalid verb-object pairings ("say me", "explain me", "suggest me to"), retained question inversion in indirect questions, unshifted time words, missing backshifts on false claims, and misplaced "not" in negative commands.',
    detailedEnglishExplanation:
      'Run every reported sentence past six rapid checkpoints: (1) SAY / TELL / EXPLAIN OBJECT CHECK: Never write *"He said me"* -> `told me`; never write *"He told that"* -> `said that / told me that`; never write *"He explained me"* -> `explained to me`. (2) WORD ORDER IN QUESTIONS: Never invert after `asked` (*"asked where was I"* -> `asked where I was`), never leave positive `do/does/did` (*"asked what did I buy"* -> `asked what I had bought`), and never finish a reported statement/question with `"?"`. (3) COMMANDS & SUGGESTIONS: Never write *"said me to"* or *"suggest someone to"* -> `told me to` / `advised me to` / `suggested that I...`. Put `not` BEFORE `to` (`not to touch`, never *"to don’t"*). (4) TIME & PRONOUN CONSISTENCY: Update `"tomorrow/yesterday/ago"` when reporting later (`tomorrow -> the next day`). (5) QUOTE BOUNDARY: Never mix `that` directly before quotation marks. (6) PREPOSITION MATCH: `apologize FOR`, `accuse OF`, `congratulate ON`, `insist ON`.',
    rulesAndStructures: [
      {
        ruleTitle: 'Top Verb-Frame Traps to Fix Immediately',
        pattern: 'say me -> told me  |  explain me -> explain to me  |  suggest me to -> suggest that I / advise me to',
        explanation:
          'Checking the verb frame right after the subject solves half of all reported-speech mistakes in seconds.',
        examples: [
          'Wrong: She said me to hurry. -> Right: She told me to hurry.',
          'Wrong: He suggested us to wait. -> Right: He suggested waiting / that we wait.',
        ],
      },
      {
        ruleTitle: 'Question & Punctuation Integrity Check',
        pattern: 'asked + (Obj) + WH / if + Subject + Statement Verb.',
        explanation:
          'Drop positive `do/does/did`, place Subject before Verb, and end with a period.',
        examples: [
          'Wrong: She asked when did the train leave? -> Right: She asked when the train had left.',
          'Wrong: He asked that if I was tired. -> Right: He asked if I was tired.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Fixing `"say me"`, `"told that"`, `"asked where is"`, and `"told me to don’t"`.',
        explanation:
          'Catch these four beginner habits right away: (1) `told me`, NOT `said me`; (2) `asked where it was`, NOT `asked where was it`; (3) `not to go`, NOT `to don’t go`; (4) no `"?"` at the end of `He asked...`!',
        keyRules: [
          'Never write *"said me"* or *"told that"* without a person.',
          'Put Subject before Verb in reported questions ("asked if she WAS ready").',
        ],
        examples: [
          'Wrong: Ben said me he was tired. -> Right: Ben told me he was tired.',
          'Wrong: She asked what time is it? -> Right: She asked what time it was.',
        ],
      },
      Intermediate: {
        focus: 'Fixing `"explain us"`, `"suggest me to"`, `"yesterday"` in later reports, and `"apologize"` prepositions.',
        explanation:
          'Even strong intermediate learners slip on `explain` and `suggest`: always write `"explained TO us"` and `"suggested THAT we leave"` (never *"suggested us to leave"*). Also check `"yesterday"` -> `"the day before"` when summarizing old dialogue.',
        keyRules: [
          'Always insert `to` before the listener after `explain, mention, describe, reply`.',
          'Never pair `suggest` or `recommend` with `object + to-infinitive`.',
        ],
        examples: [
          'Wrong: Priya explained me the chart. -> Right: Priya explained the chart to me.',
          'Wrong: They recommended us to stay. -> Right: They advised us to stay / recommended staying.',
        ],
      },
      Advanced: {
        focus: 'Eliminating mixed direct-indirect syntax (`"asked that whether..."`), false-claim present verbs, and dangling quote punctuation.',
        explanation:
          'Watch subtle C1 errors: doubling connectors (`"asked that where"` or `"said that ‘I am ready’"`), keeping Present Simple for statements the reporter knows are false, and mis-pairing prepositions (`accused FOR` instead of `accused OF`, `congratulated FOR` instead of `congratulated ON`).',
        keyRules: [
          'One connector only: use `that`, OR `if/whether`, OR a WH-word—never combine them.',
          'Audit prepositions: `accuse OF`, `blame FOR`, `congratulate ON`, `insist ON`, `apologize FOR`.',
        ],
        examples: [
          'Wrong: Critics accused the studio for rushing edits. -> Right: Critics accused the studio of rushing edits.',
          'Wrong: The caller asked that whether we offered refunds. -> Right: The caller asked whether we offered refunds.',
        ],
      },
    },
    examples: [
      'told me (not *said me)',
      'explained to us (not *explained us)',
      'asked where she lived (not *where did she live)',
      'not to run (not *to don’t run)',
    ],
    exampleSentences: [
      {
        english: 'The coordinator told us not to upload draft slides before final approval.',
        usageContext: 'Correct negative command avoiding *"said us to don’t"*',
        highlightFocus: 'told us not to upload',
        whyCorrect: 'Pairs "told + object" with "not to + V1" in standard order.',
      },
      {
        english: 'Elena asked whether the morning ferry was still running on schedule.',
        usageContext: 'Correct reported Yes/No question avoiding *"that if"* and inversion',
        highlightFocus: 'asked whether the morning ferry was',
        whyCorrect: 'Uses single connector "whether", places Subject before Verb, and ends with a period.',
      },
      {
        english: 'My advisor suggested taking an extra week to verify the survey data.',
        usageContext: 'Correct "suggest + V-ing" avoiding *"suggested me to take"*',
        highlightFocus: 'suggested taking',
        whyCorrect: 'Uses gerund "taking" cleanly after "suggested".',
      },
    ],
    realLifeUsage: [
      'Self-checking essays, business summaries, and exam grammar transformations before submission.',
      'Polishing dialogue-heavy stories and interview recaps so reporting flows smoothly.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Six-Error Rapid Audit Pairings',
        differenceSummary:
          'Compare broken hybrid forms against clean standard equivalents across verbs, word order, negation, and prepositions.',
        contrastExampleA: 'Broken: He asked me why did I left and suggested me to apologize.',
        contrastExampleB: 'Fixed: He asked me why I had left and suggested that I apologize.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'The guide asked us where did we leave our backpacks?',
        correct: 'The guide asked us where we had left our backpacks.',
        why: 'Remove "did", put "we" before "had left", and replace "?" with a period.',
      },
      {
        incorrect: 'Our coach suggested us to practice penalties after lunch.',
        correct: 'Our coach suggested that we practice penalties after lunch.',
        why: '"Suggest" cannot take `us + to-infinitive`; use `suggested that we...` (or `suggested practicing`).',
      },
      {
        incorrect: 'Mia said me that she couldn’t come yesterday.',
        correct: 'Mia told me that she couldn’t come the day before.',
        why: 'Fix `"said me"` -> `"told me"`, and shift `"yesterday"` -> `"the day before"` if reporting later.',
      },
    ],
    guidedPractice: [
      {
        id: 'm17_t10_gp1',
        instruction: 'Pattern: He asked me how much the repair... — Hint: Drop "that", drop "did", put "the repair" before the verb, and end with ".".',
        prompt: 'Find and fix TWO errors: "He asked me that how much did the repair cost?"',
        modelAnswer: 'He asked me how much the repair had cost. (or "cost")',
      },
      {
        id: 'm17_t10_gp2',
        instruction: 'Pattern: She told us not to touch... — Hint: Fix `"said us"` and `"to don’t"`.',
        prompt: 'Find and fix TWO errors: "She said us to don’t touch the wet varnish."',
        modelAnswer: 'She told us not to touch the wet varnish.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm17_t10_ex01',
        type: 'multiple_choice',
        prompt: 'Which reported sentence contains ZERO errors?',
        options: [
          'Liam explained me why the train was late.',
          'The clerk asked if I needed a printed receipt.',
          'She told that the library would close early.',
          'Tom suggested his sister to apply before Friday.',
        ],
        correctAnswer: 'The clerk asked if I needed a printed receipt.',
        hint: 'Reject *"explained me"*, *"told that"*, and *"suggested someone to"*.',
        explanation: '"Asked if + Subject + backshifted verb." follows every reported-question rule cleanly.',
      },
      {
        id: 'm17_t10_ex02',
        type: 'sentence_correction',
        prompt: 'Correct both errors in: `Ana said me to wait where was the exit.`',
        correctAnswer: 'Ana told me to wait where the exit was.',
        acceptableAnswers: [
          'Ana told me to wait where the exit was.',
          'Ana asked me to wait where the exit was.',
        ],
        hint: 'Replace "said me" with "told/asked me" and un-invert "where was the exit".',
        explanation: 'Fixes invalid `"said me to"` and restores Subject-Verb order `"where the exit was"`.',
      },
      {
        id: 'm17_t10_ex03',
        type: 'identify_form',
        prompt: 'Which option accurately fixes `He accused me for deleting the spreadsheet`?',
        options: [
          'He accused me to delete the spreadsheet.',
          'He accused me of deleting the spreadsheet.',
          'He accused to me for deleting the spreadsheet.',
        ],
        correctAnswer: 'He accused me of deleting the spreadsheet.',
        hint: 'Pair "accuse" with its exact preposition.',
        explanation: '"Accuse" requires "of + V-ing" ("accused me of deleting").',
      },
    ],
    quiz: [
      {
        id: 'm17_t10_q01',
        question: 'Which error appears in `"She asked me what did I think of the prototype?"`?',
        options: [
          'Wrong reporting verb ("asked")',
          'Missing pronoun shift ("me")',
          'Retained "did" inversion and trailing question mark inside an indirect question',
          'Missing "that" before "what"',
        ],
        correctIndex: 2,
        explanation: 'Indirect questions drop positive "did", use Subject + Verb order ("what I thought"), and end with a period.',
      },
      {
        id: 'm17_t10_q02',
        question: 'Which correction fixes `"The manager suggested us to review the contract"`?',
        options: [
          'The manager suggested us reviewing the contract.',
          'The manager suggested that we review the contract.',
          'The manager said us to review the contract.',
          'The manager suggested to us to review the contract.',
        ],
        correctIndex: 1,
        explanation: '"Suggest + that + subject + base verb" (or "suggested reviewing") is the standard grammatical repair.',
      },
    ],
    summary:
      'Fix reported-speech errors by auditing verb frames ("told me", "explained to me", "suggested V-ing/that"), keeping indirect questions un-inverted without "did" or "?", putting "not" before "to" in commands, and pairing prepositions cleanly.',
  }),
];
