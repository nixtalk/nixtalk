import { AcademyLessonContentSchema } from '../../types/englishAcademy';
import { buildGrammarLesson } from './lessonBuilder';

export const MODULE_19_LESSONS: AcademyLessonContentSchema[] = [
  buildGrammarLesson({
    id: 'en_gram_m19_t01',
    title: 'Introduction to Conditionals',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Identify the two parts of every conditional sentence: the condition clause ("if"-clause) and the result clause (main clause).',
      'Distinguish real/factual conditionals (Zero & First) from unreal/hypothetical conditionals (Second & Third).',
      'Punctuate conditional sentences cleanly depending on whether the "if"-clause comes first or second.',
    ],
    introduction:
      'Every time you explain rules, make plans, imagine possibilities, or reflect on `"what might have been,"` you use conditionals. Before zooming into Zero, First, Second, Third, and Mixed patterns, this big-picture map shows how English encodes reality vs imagination directly inside verb tenses.',
    definition:
      'A conditional sentence links a condition clause (the *if*-clause stating a premise) with a result clause (the main clause stating the consequence), using verb tense to signal whether the situation is always true, likely in the future, unlikely/imaginary now, or impossible in the past.',
    detailedEnglishExplanation:
      'Every conditional pairs TWO clauses: `If [Condition], [Result]` OR `[Result] if [Condition]`. Notice two universal rules first: (1) COMMA RULE: Put a comma after the `if`-clause when it comes FIRST (`"If it rains, we’ll wait"`), and omit the comma when the result comes FIRST (`"We’ll wait if it rains"`). (2) REAL vs UNREAL VERB TENSE SYSTEM: English splits conditionals along TWO dimensions—**Time** (General/Future vs Present vs Past) and **Reality** (Real/Possible vs Unreal/Imaginary): Zero = General truth (`Present + Present`); First = Likely future (`Present + will`); Second = Imaginary present/future (`Past + would`); Third = Imaginary past (`Past Perfect + would have V3`). Crucially, NEVER place `"will"` or `"would"` inside an ordinary `if`-clause!',
    rulesAndStructures: [
      {
        ruleTitle: 'Two-Clause Structure & Punctuation',
        pattern: 'If + Condition, + Result.  |  Result + if + Condition. (no comma)',
        explanation:
          'Clause order is reversible without changing meaning; only the comma changes.',
        examples: [
          'If you freeze water, it expands.',
          'Water expands if you freeze it.',
        ],
      },
      {
        ruleTitle: 'The Four-Conditional Reality Map',
        pattern: '0 (Always True): V1/V1  |  1st (Likely Future): V1/will  |  2nd (Unreal Now/Next): V2/would  |  3rd (Unreal Past): had V3/would have V3',
        explanation:
          'Stepping verb tenses backward ("backshifting") signals greater unreality/distance—not literally earlier time in Type 2.',
        examples: [
          'Real future (1st): If Maya calls, I’ll ask her.',
          'Unreal now (2nd): If I knew her number, I’d call her now.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Understanding condition vs result clauses and placing commas only when "If" starts the sentence.',
        explanation:
          'Every "if" sentence has a **Condition** (the trigger) and a **Result** (what happens because of it). You can start with either half—just put a comma in the middle whenever `"If"` comes first!',
        keyRules: [
          '"If..." first -> use a comma ("If I see Sam, I will wave.").',
          '"If..." second -> no comma ("I will wave if I see Sam.").',
        ],
        examples: [
          'If the light turns green, cars move.',
          'We will stay indoors if it snows.',
        ],
      },
      Intermediate: {
        focus: 'Choosing cleanly between Real (Zero/First) and Unreal (Second/Third) conditionals by context.',
        explanation:
          'Ask two questions before picking tense: (1) Is this about the PAST or PRESENT/FUTURE? (2) Is it genuinely possible, or purely imaginary/impossible? Compare a candidate saying `"If I win the race..."` (realistic -> First) vs a spectator joking `"If I won the Olympic gold..."` (imaginary -> Second).',
        keyRules: [
          'Possible future plans -> First Conditional (`If + V1, will V1`).',
          'Imaginary/contrary-to-fact now -> Second Conditional (`If + V2, would V1`).',
        ],
        examples: [
          'Real: If the ferry arrives before noon, we can hike the ridge.',
          'Unreal: If I lived closer to the ocean, I would swim every morning.',
        ],
      },
      Advanced: {
        focus: 'Pragmatic politeness (`If you would wait...`), factual "will" exceptions, and choosing degree of remoteness.',
        explanation:
          'Notice one subtle exception to the `"no will in if-clauses"` rule: `"will/would"` CAN enter an `if`-clause when it expresses **willingness / polite request** (`"If you will/would kindly sign here..."`) or **inevitable insistence** (`"If you will keep skipping breakfast, of course you’ll feel faint"`), NOT pure future prediction! Also compare `"If she calls"` (open possibility) with `"If she should call"` / `"Should she call"` (slightly less likely).',
        keyRules: [
          'Standard future predictions NEVER use "will" after "if" ("If it rains", not *"If it will rain"*).',
          'Polite willingness permits `"If you would wait a moment, Dr. Lee will see you."`',
        ],
        examples: [
          'If you would follow me, the conference suite is just down this hall.',
          'Had the sensors been calibrated earlier, the shutdown would never have occurred.',
        ],
      },
    },
    examples: [
      'If you heat ice, it melts. (0)',
      'If it rains, we’ll stay in. (1st)',
      'If I knew, I’d tell you. (2nd)',
      'If we’d left earlier, we’d have made it. (3rd)',
    ],
    exampleSentences: [
      {
        english: 'If the forecast predicts frost tonight, gardeners cover tender seedlings.',
        usageContext: 'Zero Conditional with opening "if"-clause + comma',
        highlightFocus: 'If the forecast predicts ... , gardeners cover',
        whyCorrect: 'Uses comma after initial "if"-clause and pairs Present + Present for habitual rule.',
      },
      {
        english: 'We would reach the summit before sunset if the wind dropped by noon.',
        usageContext: 'Second Conditional with trailing "if"-clause (no comma)',
        highlightFocus: 'would reach ... if the wind dropped',
        whyCorrect: 'Result clause first omits the comma; past tense "dropped" + "would reach" marks hypothetical situation.',
      },
      {
        english: 'If you would kindly forward the signed invoice, our finance team can process payment today.',
        usageContext: 'Polite willingness "would" inside an "if"-clause (formal business English)',
        highlightFocus: 'If you would kindly forward',
        whyCorrect: 'Here "would" signals polite willingness, not hypothetical tense error.',
      },
    ],
    realLifeUsage: [
      'Stating policies and cause-and-effect rules cleanly ("If a badge is lost, report it immediately").',
      'Weighing options, advising friends, and analyzing missed opportunities.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Real Future (`If + V1, will`) vs Hypothetical Present/Future (`If + V2, would`)',
        differenceSummary:
          'Both look forward or at today, yet `If + V1` treats the condition as realistically possible while `If + V2` treats it as unlikely, imaginary, or untrue right now.',
        contrastExampleA: 'Real (1st): If I find a quiet café, I will call you. (plausible)',
        contrastExampleB: 'Unreal (2nd): If I owned a quiet café, I would serve fresh figs daily. (daydream)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'If it will snow tomorrow, the school will close.',
        correct: 'If it snows tomorrow, the school will close.',
        why: 'Never put future "will" inside an ordinary conditional prediction clause—use Present Simple ("snows").',
      },
      {
        incorrect: 'We will miss the ferry, if we don’t leave right now.',
        correct: 'We will miss the ferry if we don’t leave right now.',
        why: 'Omit the comma when the main result clause comes before the "if"-clause.',
      },
      {
        incorrect: 'If I would have more spare time, I would learn cello.',
        correct: 'If I had more spare time, I would learn cello.',
        why: 'Do not put hypothetical "would" inside the "if"-clause—use Past Simple ("had").',
      },
    ],
    guidedPractice: [
      {
        id: 'm19_t01_gp1',
        instruction: 'Pattern: Second Conditional (unreal present) — Hint: Notice V2 ("spoke") + "would + V1".',
        prompt: 'Identify the conditional type (0, 1st, 2nd, or 3rd): `"If I spoke fluent Portuguese, I’d apply for the Lisbon fellowship."`',
        modelAnswer: 'Second Conditional (unreal present ability: "spoke ... would apply")',
      },
      {
        id: 'm19_t01_gp2',
        instruction: 'Pattern: Ask the desk clerk if you need help. — Hint: Drop the comma when moving "if..." to the end.',
        prompt: 'Flip the clause order and fix punctuation: `"If you need help, ask the desk clerk."`',
        modelAnswer: 'Ask the desk clerk if you need help.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm19_t01_ex01',
        type: 'multiple_choice',
        prompt: 'Which conditional sentence is punctuated and formed accurately?',
        options: [
          'If he will arrive before noon, we can start lunch early.',
          'If I would live near the coast, I would go kayaking.',
          'You will save twenty percent if you renew before Friday.',
          'They stayed home yesterday, if the storm worsened.',
        ],
        correctAnswer: 'You will save twenty percent if you renew before Friday.',
        hint: 'Check `"will/would"` inside ordinary `if`-clauses and comma rule.',
        explanation: 'Trailing `if`-clause uses Present Simple `"renew"` with no preceding comma.',
      },
      {
        id: 'm19_t01_ex02',
        type: 'identify_form',
        prompt: 'Which reality level does `"If we had booked the cabin in March, we would have paid half as much"` express?',
        options: ['Always true (Zero)', 'Likely future (First)', 'Imaginary now (Second)', 'Imaginary past (Third)'],
        correctAnswer: 'Imaginary past (Third)',
        hint: 'Look at `"had booked ... would have paid"`.',
        explanation: 'Past Perfect + `would have V3` describes an unchangeable imaginary past (Third Conditional).',
      },
      {
        id: 'm19_t01_ex03',
        type: 'fill_in_blank',
        prompt: 'Complete cleanly: "If the traffic lights ___ (fail), police officers direct vehicles manually." (general truth)',
        correctAnswer: 'fail',
        acceptableAnswers: ['fail'],
        hint: 'Plural subject `"the traffic lights"` in a Zero Conditional rule.',
        explanation: 'General truth rules use Present Simple (`fail`) in both clauses.',
      },
    ],
    quiz: [
      {
        id: 'm19_t01_q01',
        question: 'Why does `"If I knew the answer, I’d help"` use past verb `"knew"` when talking about RIGHT NOW?',
        options: [
          'Because it happened yesterday',
          'Because English uses Past form to signal an unreal/imaginary situation now',
          'Because "know" has no present tense',
          'Because it is a passive verb',
        ],
        correctIndex: 1,
        explanation: 'In Second Conditionals, Past tense indicates unreality/distance from fact, not past time.',
      },
      {
        id: 'm19_t01_q02',
        question: 'When MUST you place a comma between the two halves of a conditional sentence?',
        options: [
          'Always, regardless of clause order',
          'Only when the result clause comes first',
          'When the "if"-clause comes BEFORE the main result clause',
          'Only in Third Conditionals',
        ],
        correctIndex: 2,
        explanation: 'An opening dependent "if"-clause takes a comma before the main clause.',
      },
    ],
    summary:
      'Conditionals pair an "if"-condition with a result clause (comma when "if" leads), shifting verb forms across Zero (general truth), First (likely future), Second (imaginary present), and Third (imaginary past).',
  }),

  buildGrammarLesson({
    id: 'en_gram_m19_t02',
    title: 'Zero Conditional',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 11,
    learningObjectives: [
      'Form Zero Conditional sentences (`If + Present Simple, Present Simple`) accurately for general truths, science, and habits.',
      'Use imperatives cleanly in Zero Conditional results (`"If the red light blinks, unplug the cable"`).',
      'Test whether `"when / whenever"` can replace `"if"` with the same timeless meaning.',
    ],
    introduction:
      'Some outcomes happen 100% of the time—no guesswork, no future "maybe". Whenever you explain scientific laws (`"If you mix blue and yellow, you get green"`), daily habits, or step-by-step instructions, the Zero Conditional keeps your English crisp and factual.',
    definition:
      'The Zero Conditional expresses universal truths, natural laws, automatic habits, and standing instructions using Present Simple (or an imperative) in both the condition clause (`If/When + Present Simple`) and the result clause.',
    detailedEnglishExplanation:
      'Structure the Zero Conditional with `If / When + Subject + Present Simple, Subject + Present Simple` (or `Imperative` for instructions). Notice why it differs from the First Conditional: First Conditional talks about ONE specific future event (`"If you touch that hot pan, you’ll burn your hand"` — warning right now), whereas Zero Conditional states an ALWAYS-TRUE rule (`"If you touch boiling water, it burns your skin"`). In Zero Conditionals, `if` and `when / whenever` are nearly interchangeable (`"When water reaches 100°C, it boils"`). You can also use Present Continuous or Present Perfect in the `if`-clause when describing an ongoing condition (`"If the fan is making noise, turn it off"`).',
    rulesAndStructures: [
      {
        ruleTitle: 'Standard Zero Conditional Formula',
        pattern: 'If / When + Subject + V1/V1-s, + Subject + V1/V1-s',
        explanation:
          'Keep BOTH verbs in Present Simple (no "will" in either half) whenever expressing laws of nature, routines, or software behavior.',
        examples: [
          'If plants don’t get sunlight, their leaves turn yellow.',
          'My dog barks whenever the mail carrier approaches the gate.',
        ],
      },
      {
        ruleTitle: 'Instructional Zero Conditional (with Imperative)',
        pattern: 'If + Subject + Present Simple, + Base Imperative Verb (V1)',
        explanation:
          'User guides, recipes, and safety rules pair a present condition directly with an imperative command.',
        examples: [
          'If the smoke alarm beeps, replace the nine-volt battery.',
          'Press the blue button if the screen freezes.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Building everyday rules and science facts with Present Simple on both sides.',
        explanation:
          'Think of `"Every time X happens, Y always happens."` Use simple present in BOTH halves—for example: `"If I drink coffee late at night, I can’t sleep!"` Remember third-person `-s` (`"If ice melts, it turns into water"`).',
        keyRules: [
          'Present Simple in the `if`-part AND Present Simple in the result part.',
          'Never add "will" when stating an always-true habit or rule.',
        ],
        examples: [
          'If you press this switch, the hallway light turns on.',
          'If babies are hungry, they cry.',
        ],
      },
      Intermediate: {
        focus: 'Zero Conditional vs First Conditional nuance, and Past Zero Conditional for old habits.',
        explanation:
          'Distinguish timeless fact (`"If you eat too fast, you get hiccups"` = true in general) from specific future warning (`"If you eat that whole chili pepper, you’ll regret it!"` = right now/soon). English also has a past habitual equivalent (`"If/Whenever it rained back then, our basement flooded"`).',
        keyRules: [
          'Test with `"whenever"`: if `"whenever"` fits naturally, Zero Conditional (`Present + Present`) is usually best.',
          'Combine `If + Present Continuous` + `Imperative` for live troubleshooting ("If the LED is flashing red, restart...").',
        ],
        examples: [
          'If someone calls after nine, I usually let voicemail answer.',
          'If the printer is showing Error 4, check the rear paper tray.',
        ],
      },
      Advanced: {
        focus: 'Technical/scientific documentation style, modal hedging (`can/may`) in generalizations, and passive Zero Conditionals.',
        explanation:
          'Scientific and technical prose blends passive voice into Zero Conditionals cleanly (`"If an alloy is heated above 600°C, its crystal lattice expands"`) and pairs `can/may` for tendencies rather than absolutes (`"If soil drains poorly, root rot can develop"`). Note how formal style also supports `When` + `Present` without implying uncertainty.',
        keyRules: [
          'Use passive Present Simple (`is/are + V3`) inside Zero Conditionals for lab/process rules.',
          'Replace absolute result with `"can + V1"` for frequent tendencies rather than 100% rules.',
        ],
        examples: [
          'If glass is cooled too rapidly, internal stress cracks form.',
          'When sensitive data is transmitted unencrypted, credentials can be intercepted.',
        ],
      },
    },
    examples: [
      'If you heat ice, it melts.',
      'If I stay up late, I feel tired.',
      'When it rains, the roof leaks.',
      'If it beeps, press Reset.',
    ],
    exampleSentences: [
      {
        english: 'If you mix baking soda with vinegar, the solution fizzes immediately.',
        usageContext: 'Scientific Zero Conditional using Present Simple in both clauses',
        highlightFocus: 'If you mix ... fizzes',
        whyCorrect: 'Both clauses use Present Simple for an invariable chemical reaction.',
      },
      {
        english: 'If the green indicator light is blinking, wait thirty seconds before opening the lid.',
        usageContext: 'Instructional Zero Conditional combining Present Continuous + Imperative',
        highlightFocus: 'is blinking, wait',
        whyCorrect: 'Pairs ongoing condition with a direct instruction cleanly.',
      },
      {
        english: 'Whenever my sister visits our parents, she bakes rosemary focaccia.',
        usageContext: 'Habitual Zero Conditional using "Whenever"',
        highlightFocus: 'Whenever ... visits ... bakes',
        whyCorrect: '"Whenever" highlights recurring habit in Present Simple + Present Simple.',
      },
    ],
    realLifeUsage: [
      'Writing clear troubleshooting steps, recipes, and app instructions ("If the password fails, click Reset").',
      'Explaining science concepts, policies, and personal habits ("If I skip lunch, I get a headache").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Zero Conditional (`If + V1, V1`) vs First Conditional (`If + V1, will V1`)',
        differenceSummary:
          'Zero states what is ALWAYS true in general; First predicts what will happen in ONE specific future scenario.',
        contrastExampleA: 'Zero: If you leave milk out of the fridge, it spoils. (general law)',
        contrastExampleB: 'First: If you leave that milk out tonight, it will spoil by morning. (specific event)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'If you drop a glass bottle on tile, it broke.',
        correct: 'If you drop a glass bottle on tile, it breaks.',
        why: 'General rules match Present Simple ("drop") with Present Simple ("breaks"), not past "broke".',
      },
      {
        incorrect: 'If water will reach 0°C, it freezes.',
        correct: 'If water reaches 0°C, it freezes.',
        why: 'Never put "will" inside a Zero Conditional "if"-clause.',
      },
      {
        incorrect: 'If the bell ring, students leave the classroom.',
        correct: 'If the bell rings, students leave the classroom.',
        why: 'Remember third-person singular "-s" ("rings") in Present Simple.',
      },
    ],
    guidedPractice: [
      {
        id: 'm19_t02_gp1',
        instruction: 'Pattern: If + Subject + Present Simple, + Subject + Present Simple — Hint: Use singular `-s` on both verbs (`freezes ... expands`).',
        prompt: 'Write a Zero Conditional science fact using `"freeze"` and `"expand"`:',
        modelAnswer: 'If water freezes, it expands.',
      },
      {
        id: 'm19_t02_gp2',
        instruction: 'Pattern: If you see ..., refresh... — Hint: Use Present Simple + bare Imperative.',
        prompt: 'Write an instructional Zero Conditional for an error message: `"see Error 404"` -> `"refresh the page"`',
        modelAnswer: 'If you see Error 404, refresh the page.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm19_t02_ex01',
        type: 'multiple_choice',
        prompt: 'Which sentence is a correct Zero Conditional general truth?',
        options: [
          'If you press Ctrl+Z, the app undid your last edit.',
          'If you will skip watering herbs, their leaves droop.',
          'If iron stays wet in open air, it rusts.',
          'If the battery dies, you would recharge it.',
        ],
        correctAnswer: 'If iron stays wet in open air, it rusts.',
        hint: 'Look for Present Simple in BOTH clauses for a timeless physical law.',
        explanation: '"Stays ... rusts" correctly states a scientific truth using Present Simple in both clauses.',
      },
      {
        id: 'm19_t02_ex02',
        type: 'fill_in_blank',
        prompt: 'Complete the troubleshooting rule: "If the scanner paper ___ (jam), lift the top cover gently."',
        correctAnswer: 'jams',
        acceptableAnswers: ['jams'],
        hint: 'Singular subject `"the scanner paper"` in Present Simple.',
        explanation: 'Uncountable singular `"paper"` requires third-person singular `"jams"`.',
      },
      {
        id: 'm19_t02_ex03',
        type: 'identify_form',
        prompt: 'Does `"If I drink espresso after 4 p.m., I lie awake all night"` express a general habit (Zero) or a one-time prediction (First)?',
        options: ['General habit (Zero)', 'One-time prediction (First)'],
        correctAnswer: 'General habit (Zero)',
        hint: 'Notice Present Simple `"drink"` + Present Simple `"lie"` without `"will"`.',
        explanation: 'Both clauses use Present Simple to report a recurring personal pattern.',
      },
    ],
    quiz: [
      {
        id: 'm19_t02_q01',
        question: 'Which connector easily replaces `"If"` in almost every Zero Conditional without changing basic truth?',
        options: ['Unless', 'When / Whenever', 'Had', 'Were'],
        correctIndex: 1,
        explanation: 'Because Zero Conditionals describe invariable rules or habits, "when / whenever" shares the same timeless sense.',
      },
      {
        id: 'm19_t02_q02',
        question: 'Which result structure fits naturally inside a Zero Conditional instruction?',
        options: [
          'would have pressed the button',
          'press the red reset button',
          'will had pressed the button',
          'might have pressed',
        ],
        correctIndex: 1,
        explanation: 'Imperatives ("press the red reset button") pair cleanly with present-simple conditions in instructions.',
      },
    ],
    summary:
      'Use the Zero Conditional (`If/When + Present Simple, Present Simple / Imperative`) for laws of nature, routines, and instructions that hold true whenever the condition happens.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m19_t03',
    title: 'First Conditional',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Build First Conditional sentences (`If + Present Simple, will + V1`) for realistic future situations.',
      'Replace "will" in the result clause with modals ("can, may, might, should, must") or "going to" to show exact certainty or advice.',
      'Avoid the number-one learner error: placing "will" inside the "if"-clause.',
    ],
    introduction:
      'Planning your weekend (`"If it stays sunny, we’ll cycle to the lake"`), making promises (`"If you help me pack, I’ll buy pizza"`), or issuing realistic warnings all run on the First Conditional. One simple tense rule makes every future conditional sound effortlessly natural.',
    definition:
      'The First Conditional describes realistic future conditions and their likely outcomes using a present tense (`Present Simple`, `Present Continuous`, or `Present Perfect`) in the `if`-clause and `will` (or a modal / `be going to` / imperative) in the result clause.',
    detailedEnglishExplanation:
      'The classic First Conditional formula is `If + Subject + Present Simple, Subject + will (not) + Base Verb (V1)`. Even though BOTH events happen in the FUTURE, English strictly blocks `"will"` inside the `if`-clause—the Present verb in the `if`-clause already points toward the future (`"If she calls tonight [future!], I’ll tell her"`). You can fine-tune the result clause effortlessly: use `will` for strong certainty, `may / might / could` for possibility (`"If traffic worsens, we might arrive late"`), `can` for permission/ability, `should / ought to` for advice, or an imperative for action (`"If the parcel arrives, sign for it"`). You can also use `Present Perfect` inside `if` to emphasize completing step A before step B (`"If you have finished eating, we’ll clear the table"`).',
    rulesAndStructures: [
      {
        ruleTitle: 'Standard First Conditional Formula',
        pattern: 'If + Subject + Present Simple (no "will"), + Subject + will / won’t + V1',
        explanation:
          'Contract `"will"` naturally in speech (`I’ll, we’ll, she’ll`) and always keep the `if`-clause verb in Present Simple.',
        examples: [
          'If we leave at seven, we’ll catch the express ferry.',
          'Maya won’t renew the lease if the rent rises again.',
        ],
      },
      {
        ruleTitle: 'Modal & Present-Perfect Variations',
        pattern: 'If + Present Simple/Continuous/Perfect, + may/might/can/should/going to + V1',
        explanation:
          'Swap `will` for `might/may` to soften certainty, or use `Present Perfect` inside `if` to stress completion first.',
        examples: [
          'If it keeps drizzling, the match might move indoors.',
          'If you’ve saved your draft, you can close the laptop now.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Present Simple in the `if`-part + `will / won’t` in the result part.',
        explanation:
          'Say NO to `"will"` right after `"if"`! Put `will` ONLY in the OTHER half of the sentence: `"If I see Tom tomorrow, I WILL give him the book"` (never *"If I will see Tom"*).',
        keyRules: [
          'Remember: `If` + Present (`is, goes, rains`), Result + `will` (`will stay, won’t go`).',
          'Add third-person `-s` inside `if` ("If Maya arrives...", not *"arrive"*).',
        ],
        examples: [
          'If the train is late, I’ll text you.',
          'If it rains this afternoon, we won’t play tennis.',
        ],
      },
      Intermediate: {
        focus: 'Swapping `will` for `might / could / should / be going to` and using `if + Present Continuous / Present Perfect`.',
        explanation:
          'Adjust certainty smoothly: `will` = confident prediction (`90%+`), `may/might` = real chance (`40%`), `should` = advice (`"If your knee hurts, you should skip tonight’s run"`). Use `if + have V3` when one task must finish before the next starts (`"If they haven’t replied by noon, we’ll call"`).',
        keyRules: [
          'Use `might/may` instead of `will` when the outcome is uncertain.',
          'Use `if + Present Continuous` for something already happening (`"If you’re leaving now, take an umbrella"`).',
        ],
        examples: [
          'If you’re driving past the post office, could you drop off this letter?',
          'If the fog hasn’t lifted by nine, flights may be delayed.',
        ],
      },
      Advanced: {
        focus: '"If` + `should` (`"If you should need..."`), `"happen to"`, and `if` vs `when` certainty in future plans.',
        explanation:
          'Add `should` or `happen to` inside a First Conditional `if`-clause to make a condition sound tentative or polite (`"If you happen to see Elena, tell her I called"`; `"If you should need any revisions, let us know"` — which also inverts formally into `"Should you need..."`). Also separate `if` (uncertain whether it will happen) from `when` (expected to happen: `"When it gets dark, turn on the porch light"`).',
        keyRules: [
          '`If + Subject + should / happen to + V1` lowers probability politely without turning Second Conditional.',
          'Choose `when` for inevitable future events ("When the sun sets...") and `if` for genuine uncertainty ("If the package arrives today...").',
        ],
        examples: [
          'If you should experience any connectivity issues, contact our 24-hour desk.',
          'If the courier happens to arrive early, reception will sign for the crate.',
        ],
      },
    },
    examples: [
      'If it rains, we’ll cancel.',
      'If she studies, she’ll pass.',
      'If we hurry, we might catch it.',
      'If you’ve finished, we can go.',
    ],
    exampleSentences: [
      {
        english: 'If the contractor finishes the wiring before Friday, we will open on Monday.',
        usageContext: 'Classic First Conditional realistic future plan',
        highlightFocus: 'If the contractor finishes ... we will open',
        whyCorrect: 'Present Simple "finishes" accurately carries future condition before "will open".',
      },
      {
        english: 'If the coastal wind picks up, the afternoon ferry might be canceled.',
        usageContext: 'First Conditional softened with modal "might" for uncertainty',
        highlightFocus: 'picks up ... might be canceled',
        whyCorrect: 'Replaces automatic "will" with "might" to show realistic possibility rather than certainty.',
      },
      {
        english: 'If you have completed step three, you can connect the power adapter.',
        usageContext: 'Present Perfect inside the "if"-clause stressing prior completion',
        highlightFocus: 'have completed ... can connect',
        whyCorrect: '"Have completed" ensures step three finishes before proceeding.',
      },
    ],
    realLifeUsage: [
      'Negotiating, making promises, and setting deadlines ("If you deliver by Tuesday, we’ll cover shipping").',
      'Giving travel/weather backup plans ("If the trail is muddy, we’ll take the lower loop").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: '`If` vs `When` for Future Events',
        differenceSummary:
          '`If` marks a condition that MAY or MAY NOT happen; `When` marks an event you expect to happen for sure.',
        contrastExampleA: 'If I visit Prague next summer, I’ll send you a postcard. (not yet certain)',
        contrastExampleB: 'When I arrive in Prague tomorrow, I’ll message you. (booked and expected)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'If the train will be late, we will miss the connection.',
        correct: 'If the train is late, we will miss the connection.',
        why: 'Use Present Simple ("is") in the "if"-clause even when referring to tomorrow’s train.',
      },
      {
        incorrect: 'If Maya work hard this term, she will earn a scholarship.',
        correct: 'If Maya works hard this term, she will earn a scholarship.',
        why: 'Keep third-person singular "-s" ("works") on Present Simple verbs inside the "if"-clause.',
      },
      {
        incorrect: 'I will call you, if the package arrives early.',
        correct: 'I will call you if the package arrives early.',
        why: 'Drop the comma when the "if"-clause follows the main result clause.',
      },
    ],
    guidedPractice: [
      {
        id: 'm19_t03_gp1',
        instruction: 'Pattern: stays ... will reach — Hint: Present Simple ("stays") inside "if"; "will reach" in result.',
        prompt: 'Complete as a realistic First Conditional: `"If traffic ___ (stay) light, we ___ (reach) the airport by three."`',
        modelAnswer: 'If traffic stays light, we will reach the airport by three.',
      },
      {
        id: 'm19_t03_gp2',
        instruction: 'Pattern: ... we might save time. — Hint: Swap "will" for "might".',
        prompt: 'Soften the certainty using `"might"`: `"If we leave after rush hour, we will save time."`',
        modelAnswer: 'If we leave after rush hour, we might save time.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm19_t03_ex01',
        type: 'multiple_choice',
        prompt: 'Choose the grammatically correct First Conditional sentence:',
        options: [
          'If you will water the ferns twice a week, they stay healthy.',
          'If she passes the final interview, they will offer her the role.',
          'If we won’t book tonight, prices will rise tomorrow.',
          'If the alarm will sound, exit via the east stairs.',
        ],
        correctAnswer: 'If she passes the final interview, they will offer her the role.',
        hint: 'Reject any `"will / won’t"` inside the `if`-clause.',
        explanation: 'Present Simple `"passes"` pairs properly with future `"will offer"`.',
      },
      {
        id: 'm19_t03_ex02',
        type: 'fill_in_blank',
        prompt: 'Complete with the right verb form: "If Leo ___ (not / hurry), he’ll miss the 8:15 shuttle."',
        correctAnswer: 'doesn’t hurry',
        acceptableAnswers: ['doesn’t hurry', "doesn't hurry", 'does not hurry'],
        hint: 'Negative Present Simple for singular `"Leo"` (never `"won’t hurry"`).',
        explanation: 'Present simple negative inside an `if`-clause uses `"doesn’t hurry"`.',
      },
      {
        id: 'm19_t03_ex03',
        type: 'identify_form',
        prompt: 'Which sentence expresses LESS certainty in the outcome?',
        options: [
          'If the sky clears, we will see the comet.',
          'If the sky clears, we might see the comet.',
        ],
        correctAnswer: 'If the sky clears, we might see the comet.',
        hint: 'Compare modals `"will"` vs `"might"`.',
        explanation: '"Might" expresses possibility rather than near-certainty.',
      },
    ],
    quiz: [
      {
        id: 'm19_t03_q01',
        question: 'Which verb form NEVER belongs in an ordinary First Conditional `if`-clause?',
        options: [
          'Present Simple ("arrives")',
          'Present Continuous ("is raining")',
          'Present Perfect ("has finished")',
          'Future Simple ("will arrive")',
        ],
        correctIndex: 3,
        explanation: 'Future "will" is excluded from ordinary predictive `if`-clauses; use Present tenses instead.',
      },
      {
        id: 'm19_t03_q02',
        question: 'Which modal can replace `"will"` in `"If you finish early, you ___ join us"` to give permission?',
        options: ['can', 'had', 'were', 'did'],
        correctIndex: 0,
        explanation: '"Can" cleanly grants ability/permission in a First Conditional result clause.',
      },
    ],
    summary:
      'Use First Conditional (`If + Present Simple/Continuous/Perfect, will / might / can / should / going to + V1`) for plausible future plans and warnings—keeping "will" out of the `if`-clause.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m19_t04',
    title: 'Second Conditional',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Form Second Conditional sentences (`If + Past Simple, would/could/might + V1`) for unreal or unlikely present/future situations.',
      'Use `"If I were..."` cleanly for advice and hypothetical states across formal and informal speech.',
      'Explain why Past Simple inside a Second Conditional signals imagination rather than past time.',
    ],
    introduction:
      'What would you do if you won a year off work? How would you give polite advice starting with `"If I were you..."`? The Second Conditional lets you step out of reality into imagination, daydreams, and tactful suggestions about the present or future.',
    definition:
      'The Second Conditional expresses hypothetical, unlikely, or contrary-to-fact situations in the present or future by pairing Past Simple (or subjunctive `were`) in the `if`-clause with `would`, `could`, or `might` + base verb in the result clause.',
    detailedEnglishExplanation:
      'Build Second Conditionals with `If + Subject + Past Simple (V2) / were, Subject + would / could / might + Base Verb (V1)`. Remember the golden paradox: even though you use a **PAST** verb (`had, knew, lived, were`), the **MEANING is PRESENT or FUTURE** (`"If I had a car right now, I’d drive you home"` — meaning: I don’t have one now!). Special `"be"` rule: in formal writing, interviews, and universally in the fixed advice phrase `"If I were you..."`, use `were` for ALL subjects (`If I were, If she were, If it were`). In casual spoken English, `If he/it was` also occurs, though `were` always stays safest on exams. Swap `would` for `could` (= would be able to) or `might` (= would possibly) to vary meaning cleanly—and NEVER put `"would"` inside the `if`-clause (*"If I would have..."* is non-standard!).',
    rulesAndStructures: [
      {
        ruleTitle: 'Standard Second Conditional Formula',
        pattern: 'If + Subject + Past Simple (V2) / were, + Subject + would / could / might + V1',
        explanation:
          'Never place "would" inside the `if`-clause; keep Past Simple/subjunctive in `if` and `would/could/might` in the result.',
        examples: [
          'If I knew her email address, I would send the photos right away.',
          'If tickets were cheaper, more students could attend.',
        ],
      },
      {
        ruleTitle: 'Subjunctive "Were" & Polite Advice Frame',
        pattern: 'If I were you, I would (not) + V1  |  If [singular] were..., ... would...',
        explanation:
          'Always prefer "were" in "If I were you" and in formal/exam writing for singular hypothetical subjects.',
        examples: [
          'If I were you, I’d back up the drive before formatting.',
          'If the bridge were wider, cyclists would have a dedicated lane.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: '`"If I were you, I’d..."` advice and everyday imaginary daydreams (`"If I had a million dollars..."`).',
        explanation:
          'To imagine something NOT true right now, put a Past verb after `"If"` and `"would"` in the other half! Remember: `"If I had wings, I would fly"` is about NOW—not yesterday.',
        keyRules: [
          'Use `"If I were you, I’d..."` to give friendly advice.',
          'Keep `"would"` OUT of the `if`-part (`"If I lived in Spain"`, NOT *"If I would live"*).',
        ],
        examples: [
          'If I were you, I would take a jacket.',
          'If we had a bigger garden, we’d plant apple trees.',
        ],
      },
      Intermediate: {
        focus: 'First vs Second Conditional choice, `could` / `might` nuances, and continuous `If + were V-ing`.',
        explanation:
          'Compare two speakers: a commuter running late says `"If I catch the 8:05 bus, I’ll be fine"` (still realistic -> 1st). Someone stuck 10 miles away says `"If I had a helicopter, I’d be fine"` (impossible -> 2nd). Note `"could"` inside `if` works nicely too because `could` IS the past of `can` (`"If I could play violin, I’d join"`).',
        keyRules: [
          '`could` inside `if` means `"were able to"`; `would` inside `if` is generally wrong.',
          'Use `were + V-ing` inside `if` for imaginary ongoing actions (`"If I were driving right now..."`).',
        ],
        examples: [
          'If you could speak any three languages fluently, which would you pick?',
          'If it weren’t raining so hard, we might walk to the pier.',
        ],
      },
      Advanced: {
        focus: '"If it weren’t for..." (`Without...`), `"were to + V1"` for remote future hypotheses, and hypothetical questions.',
        explanation:
          'Elevate C1/C2 expression with two hallmark structures: (1) `If it weren’t for + Noun` (= Without): `"If it weren’t for Maya’s quick thinking, the lab would be flooded now."` (2) `If + Subject + were to + V1`: frames an unlikely future scenario neutrally or diplomatically (`"If the council were to reject the proposal, costs would double"` — which also inverts formally into `"Were the council to reject..."`).',
        keyRules: [
          'Use `If it weren’t for [Noun]` to credit or blame a crucial factor right now.',
          'Use `were to + V1` for tentative policy discussions or unlikely future events.',
        ],
        examples: [
          'If it weren’t for solar storage, the island would still rely on diesel generators.',
          'What would happen if the central server were to go offline mid-exam?',
        ],
      },
    },
    examples: [
      'If I were you, I’d accept.',
      'If she knew, she’d tell us.',
      'If we lived closer, we could walk.',
      'If it weren’t raining, we’d go.',
    ],
    exampleSentences: [
      {
        english: 'If I were in charge of onboarding, I would pair every new hire with a mentor.',
        usageContext: 'Hypothetical present role using formal subjunctive "were" + "would"',
        highlightFocus: 'If I were ... would pair',
        whyCorrect: '"Were" signals an unreal present situation; "would pair" states the imagined action.',
      },
      {
        english: 'If Maya lived closer to the studio, she could cycle to rehearsal every morning.',
        usageContext: 'Using "could" in the result clause to mean "would be able to"',
        highlightFocus: 'lived ... could cycle',
        whyCorrect: 'Past tense "lived" marks unreal present residence, paired naturally with ability modal "could".',
      },
      {
        english: 'If the committee were to approve the grant today, construction could begin in June.',
        usageContext: 'Formal remote future hypothesis using "were to + V1"',
        highlightFocus: 'were to approve ... could begin',
        whyCorrect: '"Were to + V1" expresses a tentative, hypothetical future action cleanly.',
      },
    ],
    realLifeUsage: [
      'Giving tactful workplace or personal advice ("If I were you, I’d send a brief follow-up").',
      'Brainstorming hypothetical designs, budgets, or interview scenarios ("What would you change if...").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Second Conditional (`were / V2`) vs Third Conditional (`had V3`)',
        differenceSummary:
          'Second Conditional imagines a DIFFERENT NOW or FUTURE (`If I knew now, I’d help`); Third Conditional imagines a DIFFERENT PAST (`If I had known yesterday, I would have helped`).',
        contrastExampleA: '2nd (Now): If Omar spoke Spanish, he would take the Madrid role.',
        contrastExampleB: '3rd (Past): If Omar had spoken Spanish last year, he would have taken the Madrid role.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'If I would have more patience, I would teach kindergarten.',
        correct: 'If I had more patience, I would teach kindergarten.',
        why: 'Use Past Simple ("had")—not "would have"—inside the Second Conditional "if"-clause.',
      },
      {
        incorrect: 'If I was you, I will ask for a written receipt.',
        correct: 'If I were you, I would ask for a written receipt.',
        why: 'Keep "were" in the advice idiom "If I were you" and match with "would", never "will".',
      },
      {
        incorrect: 'If we didn’t have electricity now, life will be chaotic.',
        correct: 'If we didn’t have electricity now, life would be chaotic.',
        why: 'Pair unreal Past Simple ("didn’t have") with "would", not future "will".',
      },
    ],
    guidedPractice: [
      {
        id: 'm19_t04_gp1',
        instruction: 'Pattern: If I were you, I would + V1... — Hint: Use "If I were you, I’d...".',
        prompt: 'Give tactful advice starting with `"If I were you"`: `"Your friend is unsure whether to back up his laptop before updating."`',
        modelAnswer: 'If I were you, I would back up the laptop before updating.',
      },
      {
        id: 'm19_t04_gp2',
        instruction: 'Pattern: had ... would/could grow — Hint: Past Simple ("had") + "would/could grow".',
        prompt: 'Complete as an unreal present scenario: `"If this apartment ___ (have) a balcony, we ___ (grow) tomatoes."`',
        modelAnswer: 'If this apartment had a balcony, we could grow tomatoes.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm19_t04_ex01',
        type: 'multiple_choice',
        prompt: 'Which sentence is a grammatically accurate Second Conditional?',
        options: [
          'If I would win a fellowship, I will study marine acoustics.',
          'If she knew the shortcut, we would save twenty minutes.',
          'If he were taller, he will join the rowing team.',
          'If they have a bigger van, they could carry all the amps.',
        ],
        correctAnswer: 'If she knew the shortcut, we would save twenty minutes.',
        hint: 'Match Past Simple in `if` with `would/could/might + V1` in the result.',
        explanation: '`"knew ... would save"` follows the exact Second Conditional formula.',
      },
      {
        id: 'm19_t04_ex02',
        type: 'fill_in_blank',
        prompt: 'Complete the standard advice frame: "If I ___ you, I’d confirm the flight gate before leaving."',
        correctAnswer: 'were',
        acceptableAnswers: ['were'],
        hint: 'Subjunctive form of "be" used in advice.',
        explanation: 'Standard English always uses "were" in the advice idiom "If I were you".',
      },
      {
        id: 'm19_t04_ex03',
        type: 'sentence_correction',
        prompt: 'Fix the verb tense error: `"If Priya would live in Tokyo, she would visit Kyoto every autumn."`',
        correctAnswer: 'If Priya lived in Tokyo, she would visit Kyoto every autumn.',
        acceptableAnswers: ['If Priya lived in Tokyo, she would visit Kyoto every autumn.'],
        hint: 'Replace `"would live"` in the `if`-clause with Past Simple.',
        explanation: 'Remove `"would"` from the `if`-clause and use Past Simple `"lived"`.',
      },
    ],
    quiz: [
      {
        id: 'm19_t04_q01',
        question: 'What time period does `"If I owned a sailboat, I’d cross the bay this weekend"` describe?',
        options: [
          'Completed past last year',
          'Unreal/imaginary present and upcoming weekend',
          'Timeless scientific law',
          'A likely booked trip',
        ],
        correctIndex: 1,
        explanation: 'Second Conditionals use past forms (`owned`) to express unreal/imaginary present or future situations.',
      },
      {
        id: 'm19_t04_q02',
        question: 'Which modal in a Second Conditional result clause specifically adds the meaning `"would possibly"`?',
        options: ['will', 'must', 'might', 'shall'],
        correctIndex: 2,
        explanation: '"Might" softens `would` to `"would possibly"`, while `could` expresses `"would be able to"`.',
      },
    ],
    summary:
      'Use Second Conditional (`If + Past Simple / were, would/could/might + V1`) for imaginary present or future situations and advice (`If I were you...`), keeping "would" out of the `if`-clause.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m19_t05',
    title: 'Third Conditional',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Form Third Conditional sentences (`If + Past Perfect, would/could/might have + V3`) accurately.',
      'Express past regrets, relief, hindsight analysis, and alternative past outcomes cleanly.',
      'Avoid the top error: substituting `"would have"` inside the `if`-clause.',
    ],
    introduction:
      'We cannot rewind history, yet we constantly reflect on turning points: `"If I had left five minutes earlier, I would have caught that train"` or `"If we hadn’t backed up the drive, we would have lost everything."` The Third Conditional is English’s exact grammar tool for imaginary past outcomes.',
    definition:
      'The Third Conditional describes impossible, contrary-to-fact situations entirely in the past by combining Past Perfect (`had + V3`) in the `if`-clause with `would / could / might + have + V3` in the result clause.',
    detailedEnglishExplanation:
      'Lock in the symmetrical formula: `If + Subject + had (not) + V3, Subject + would / could / might + (not) + have + V3`. Because the past event ALREADY happened (or didn’t happen), Third Conditionals carry strong emotional or analytical tone—expressing **regret** (`"If I’d studied harder, I would have passed"`), **relief** (`"If she hadn’t spotted the hairline crack, the beam would have failed"`), or **critique** (`"They could have arrived on time if they had checked the detour"`). Watch contractions closely in rapid English: `"I’d"` in the `if`-clause ALWAYS equals `"I HAD"` (`If I’d known`), whereas `"I’d"` in the result clause ALWAYS equals `"I WOULD"` (`I’d have called`)—NEVER put `"would have"` inside the `if`-clause (*"If I would have known"* is non-standard!).',
    rulesAndStructures: [
      {
        ruleTitle: 'Standard Third Conditional Formula',
        pattern: 'If + Subject + had (not) + V3, + Subject + would / could / might + (not) + have + V3',
        explanation:
          'Never write *"would have"* inside the `if`-clause, and never write *"would of"* in place of *"would have"*!',
        examples: [
          'If Maya had saved the file, she wouldn’t have lost two hours of edits.',
          'We might have seen the meteor shower if the sky had stayed clear.',
        ],
      },
      {
        ruleTitle: 'Decoding "’d" Contractions in Conditionals',
        pattern: 'Inside "If": Subject + ’d + V3 = HAD  |  In Result: Subject + ’d + have + V3 = WOULD',
        explanation:
          'Check whether `have` follows `’d`: `If we’d left` (`had`), `we’d have arrived` (`would have`).',
        examples: [
          'If they’d (= they had) listened, they’d (= they would) have avoided the traffic jam.',
          'Had it not been for (= If it hadn’t been for) the spare tire, we’d have been stranded.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Building `"If + had + V3, would have + V3"` cleanly and matching irregular V3 forms.',
        explanation:
          'When imagining a DIFFERENT YESTERDAY, both halves need `"V3"` (Past Participle)! Put `"had + V3"` after `If`, and `"would have + V3"` in the other half.',
        keyRules: [
          '`If` side: `had + V3` ("If I had woken up...").',
          'Result side: `would have + V3` ("...I would have caught the bus").',
        ],
        examples: [
          'If he had brought a coat, he wouldn’t have been cold.',
          'If we had left earlier, we would have seen the opening song.',
        ],
      },
      Intermediate: {
        focus: 'Negative Third Conditionals, `"could have / might have"` variants, and avoiding *"If I would have"*.',
        explanation:
          'Use `could have + V3` for missed past ability (`"We could have finished yesterday if the server hadn’t crashed"`), and `might have + V3` for uncertain past outcomes (`"If he’d applied, he might have gotten the grant"`). Always replace spoken *"If I would have seen"* with `"If I had seen"`.',
        keyRules: [
          'NEVER write `If + Subject + would have` in formal/standard English.',
          'NEVER spell `"would’ve"` as *"would of"*—always `"would have"` or `"would’ve"`.',
        ],
        examples: [
          'If the crew hadn’t checked the valve, pressure might have spiked.',
          'She could have caught the earlier flight if traffic hadn’t stalled.',
        ],
      },
      Advanced: {
        focus: 'Past Continuous Perfect (`had been + V-ing`) in `if`-clauses, `"If it hadn’t been for..."`, and formal `Had I...` preview.',
        explanation:
          'To imagine an ongoing past action interrupted or changed, use Past Perfect Continuous in either half (`"If she hadn’t been wearing a helmet, she could have been hurt"`; `"We would still have been waiting if Leo hadn’t called"`). And credit decisive past causes crisply with `"If it hadn’t been for + Noun"` (= But for): `"If it hadn’t been for that spare battery, we’d have missed the sunset photos."`',
        keyRules: [
          'Use `had been + V-ing` inside `if` when emphasizing an ongoing past background activity.',
          'Use `If it hadn’t been for [Noun]` to isolate one decisive past factor.',
        ],
        examples: [
          'If the driver hadn’t been watching the mirror, he wouldn’t have seen the cyclist.',
          'If it hadn’t been for the neighbor’s ladder, the cat would have stayed on the roof all night.',
        ],
      },
    },
    examples: [
      'If I had known, I would have helped.',
      'If we’d left earlier, we wouldn’t have missed it.',
      'If she hadn’t practiced, she couldn’t have won.',
    ],
    exampleSentences: [
      {
        english: 'If the hikers had checked the tide chart, they wouldn’t have been stranded on the sandbar.',
        usageContext: 'Third Conditional analyzing a past mistake and its passive past result',
        highlightFocus: 'had checked ... wouldn’t have been stranded',
        whyCorrect: 'Pairs Past Perfect `"had checked"` with passive `"wouldn’t have been stranded"`.',
      },
      {
        english: 'Our team could have shipped the release on Friday if two critical bugs hadn’t appeared late Thursday.',
        usageContext: 'Using "could have + V3" for unrealized past capability',
        highlightFocus: 'could have shipped ... hadn’t appeared',
        whyCorrect: '"Could have + V3" conveys missed ability rather than automatic outcome.',
      },
      {
        english: 'If it hadn’t been for Dr. Lin’s fast diagnosis, the recovery would have taken twice as long.',
        usageContext: 'Expressing gratitude/causation for a past rescue using "If it hadn’t been for"',
        highlightFocus: 'If it hadn’t been for ... would have taken',
        whyCorrect: 'Idiomatic Third Conditional opener isolates Dr. Lin’s decisive past action.',
      },
    ],
    realLifeUsage: [
      'Conducting blameless post-mortems and project retrospectives ("If alerts had fired earlier, we’d have responded faster").',
      'Expressing sympathy, regret, or relief when talking about past events.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: '`If + had V3` vs spoken error *`If + would have V3`*',
        differenceSummary:
          'Standard English puts ONLY `had + V3` in the `if`-clause and saves `would have + V3` exclusively for the result clause.',
        contrastExampleA: 'Standard: If you had asked me, I would have driven you.',
        contrastExampleB: 'Non-standard: *If you would have asked me, I would have driven you.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'If you would have told me sooner, I would have saved you a seat.',
        correct: 'If you had told me sooner, I would have saved you a seat.',
        why: 'Never put `"would have"` inside the `if`-clause—use Past Perfect `"had told"`.',
      },
      {
        incorrect: 'They would of finished earlier if the printer hadn’t jammed.',
        correct: 'They would have finished earlier if the printer hadn’t jammed.',
        why: 'Always write `"would have"` (or `"would’ve"`), never *"would of"*.',
      },
      {
        incorrect: 'If he had drove slower, he wouldn’t have skidded.',
        correct: 'If he had driven slower, he wouldn’t have skidded.',
        why: 'Both halves require Past Participle V3 (`driven`, never V2 `drove`).',
      },
    ],
    guidedPractice: [
      {
        id: 'm19_t05_gp1',
        instruction: 'Pattern: If Maya had set ..., she wouldn’t have missed... — Hint: Flip negative reality into positive `had + V3`, and positive miss into negative `wouldn’t have + V3`.',
        prompt: 'Write a Third Conditional about this real past fact: `"Maya didn’t set an alarm, so she missed the 6 a.m. ferry."`',
        modelAnswer: 'If Maya had set an alarm, she wouldn’t have missed the 6 a.m. ferry.',
      },
      {
        id: 'm19_t05_gp2',
        instruction: 'Pattern: If we had packed... — Hint: Replace `"would have"` inside `if` with `"had"`.',
        prompt: 'Fix the common mistake: `"If we would have packed flashlights, we wouldn’t have tripped."`',
        modelAnswer: 'If we had packed flashlights, we wouldn’t have tripped.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm19_t05_ex01',
        type: 'multiple_choice',
        prompt: 'Which Third Conditional sentence is completely grammatical?',
        options: [
          'If she would have left earlier, she wouldn’t have missed the keynote.',
          'If they had double-checked the address, the parcel would have arrived on time.',
          'If he had wrote down the code, he could have unlocked the safe.',
          'We would of caught the bus if we had run faster.',
        ],
        correctAnswer: 'If they had double-checked the address, the parcel would have arrived on time.',
        hint: 'Watch for *"would have"* in `if`, V2 *"wrote"*, and *"would of"*.',
        explanation: 'Uses Past Perfect `"had double-checked"` + `"would have arrived"` with clean V3 forms.',
      },
      {
        id: 'm19_t05_ex02',
        type: 'fill_in_blank',
        prompt: 'Complete the negative past regret: "If I hadn’t forgotten my charger, my phone ___ died during the hike." (two words)',
        correctAnswer: 'wouldn’t have',
        acceptableAnswers: ['wouldn’t have', "wouldn't have", 'would not have'],
        hint: 'Negative result modal + "have" before V3 "died".',
        explanation: 'Negative Third Conditional result uses `"wouldn’t have"` + V3 (`died`).',
      },
      {
        id: 'm19_t05_ex03',
        type: 'sentence_correction',
        prompt: 'Convert this real past situation into a Third Conditional: `"Noah didn’t bring gloves, so his hands froze."`',
        correctAnswer: 'If Noah had brought gloves, his hands wouldn’t have frozen.',
        acceptableAnswers: [
          'If Noah had brought gloves, his hands wouldn’t have frozen.',
          "If Noah had brought gloves, his hands wouldn't have frozen.",
          'If Noah had brought gloves, his hands would not have frozen.',
        ],
        hint: 'Flip `"didn’t bring"` -> `"had brought"` and `"froze"` -> `"wouldn’t have frozen"`.',
        explanation: 'Reverses both real past facts into an imaginary past cause (`had brought`) and result (`wouldn’t have frozen`).',
      },
    ],
    quiz: [
      {
        id: 'm19_t05_q01',
        question: 'In `"If she’d seen the detour sign, she’d have turned left"`, what do the two `"’d"` contractions stand for?',
        options: [
          'would / would',
          'had / had',
          'had / would',
          'did / would',
        ],
        correctIndex: 2,
        explanation: 'Inside the `if`-clause, `she’d seen` = `she had seen`; in the result, `she’d have turned` = `she would have turned`.',
      },
      {
        id: 'm19_t05_q02',
        question: 'Which sentence expresses past relief using `"If it hadn’t been for..."`?',
        options: [
          'If it weren’t for the lifeguard, we would be in danger now.',
          'If it hadn’t been for the smoke detector, nobody would have woken up in time.',
          'If it hadn’t been for tomorrow’s test, we’d rest.',
          'If it wasn’t for the umbrella, I get wet.',
        ],
        correctIndex: 1,
        explanation: '`"If it hadn’t been for + noun"` pairs cleanly with `"would have + V3"` for an unreal past rescue.',
      },
    ],
    summary:
      'Use Third Conditional (`If + had + V3, would/could/might have + V3`) for imaginary past outcomes and regrets—never putting "would have" inside the `if`-clause or writing *"would of"*.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m19_t06',
    title: 'Mixed Conditionals',
    difficultyLevel: 'Advanced',
    cefrReference: 'C1-C2',
    estimatedStudyTimeMinutes: 15,
    learningObjectives: [
      'Combine Second and Third Conditionals accurately to connect a past cause with a present result—or a present state with a past result.',
      'Check time markers ("last year" vs "today / right now") to verify when a mixed pattern is genuinely required.',
      'Avoid accidentally creating mismatched tenses when both halves actually belong to the same time.',
    ],
    introduction:
      'Real human cause and effect often crosses time boundaries! A decision you made FIVE YEARS AGO still shapes your life RIGHT NOW (`"If I had studied medicine, I would be a doctor today"`), and an ongoing trait you have NOW shaped how you acted YESTERDAY (`"If I weren’t afraid of heights, I would have climbed that tower"`). Mixed conditionals connect those timelines with pinpoint logic.',
    definition:
      'Mixed conditionals are unreal conditional sentences whose `if`-clause and result clause refer to different time frames—most commonly uniting an unreal **past** condition (Third: `had + V3`) with an unreal **present** result (Second: `would + V1`), or an unreal **present/general** state (Second: `V2 / were`) with an unreal **past** result (Third: `would have + V3`).',
    detailedEnglishExplanation:
      'There are TWO core mixed-conditional bridges—always check the **time marker** in each half: (1) **PAST CONDITION -> PRESENT RESULT** (Most Common): `If + had (not) + V3` [earlier past], `would/could/might + (not) + V1` [RIGHT NOW]. Example: `"If we had bought tickets last week, we would be sitting in the front row right now!"` Why not `"would have sat"`? Because the concert is happening NOW! (2) **PERMANENT/PRESENT STATE -> PAST RESULT**: `If + Past Simple / were` [ongoing trait/truth], `would/could/might + have + V3` [YESTERDAY/LAST YEAR]. Example: `"If Elena spoke fluent Korean [ongoing skill she lacks], she would have handled yesterday’s interview easily."` Both halves stay strictly unreal—you just select the right time frame for each half independently!',
    rulesAndStructures: [
      {
        ruleTitle: 'Mixed Pattern A: Unreal Past Action -> Unreal Present Result',
        pattern: 'If + Subject + had (not) + V3 (Past), + Subject + would / could / might + V1 / be V-ing (Now)',
        explanation:
          'Use whenever an imagined change in the past would create a different situation right now (often paired with "now" or "today").',
        examples: [
          'If Liam had caught the earlier ferry, he would be at the conference right now.',
          'If she hadn’t spent all her savings in July, she could afford the trip today.',
        ],
      },
      {
        ruleTitle: 'Mixed Pattern B: Unreal Ongoing State -> Unreal Past Result',
        pattern: 'If + Subject + V2 / were (Ongoing/Now), + Subject + would / could / might + have + V3 (Past)',
        explanation:
          'Use whenever a permanent character trait, skill, or general fact would have changed a specific past event.',
        examples: [
          'If I weren’t allergic to shellfish, I would have tried the paella last night.',
          'If the museum were closer to our hotel, we would have visited it yesterday.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Understanding how `"yesterday’s if"` can change `"today’s result"`.',
        explanation:
          'Look for `"now / today"` at the end! `"If I had gone to bed early last night, I wouldn’t feel so sleepy NOW."` Yesterday gets `had + V3`; NOW gets `would/wouldn’t + V1`.',
        keyRules: [
          'Past `if` (`had + V3`) + Present result (`would + V1 + now/today`).',
          'Check time words ("yesterday" vs "now") in each half.',
        ],
        examples: [
          'If we had brought a map, we wouldn’t be lost now.',
          'If she had saved the receipt, she could return the shoes today.',
        ],
      },
      Intermediate: {
        focus: 'Building BOTH mixed patterns cleanly (`Past -> Now` AND `Ongoing Trait -> Past`).',
        explanation:
          'Pattern A (`If + had V3, would V1`) is intuitive; Pattern B (`If + were/V2, would have V3`) takes practice! When describing a lasting truth (`"If Tom were more patient"`, `"If I had a car"`), pair that ongoing `were / had` directly with `would have + V3` for a past incident (`"he wouldn’t have shouted at the waiter last night"`).',
        keyRules: [
          'Past event -> `had V3` or `would have V3`.',
          'Present/ongoing state -> `V2/were` or `would V1`.',
        ],
        examples: [
          'If Tom had set an alarm, he wouldn’t be rushing right now.',
          'If I lived near the airport, I would have picked you up at midnight.',
        ],
      },
      Advanced: {
        focus: 'Continuous result (`would be V-ing`), formal mixed inversion (`Had I... / Were he...`), and unreal future -> past reasoning.',
        explanation:
          'Mixed conditionals pair smoothly with continuous verbs (`"If they hadn’t canceled the flight, we’d be flying over the Alps right now"`) and formal inversion (`"Had I accepted that grant in 2020, I would now be working in Zurich"`; `"Were she less meticulous, the defect would have gone unnoticed last week"`). You can even bridge an unreal future plan back to a past action (`"If we weren’t hosting twenty guests tomorrow, I would have taken Friday off"`).',
        keyRules: [
          'Use `would be + V-ing` for an imagined present action in progress.',
          'Pair inverted `Had + S + V3` or `Were + S` effortlessly with opposite-time result clauses.',
        ],
        examples: [
          'If we weren’t flying to Madrid tomorrow morning, I would have stayed at the party last night.',
          'Had the bridge been reinforced ten years ago, commuters wouldn’t face detours today.',
        ],
      },
    },
    examples: [
      'If I had studied, I would know it now.',
      'If we’d left earlier, we’d be there now.',
      'If I were braver, I would have applied.',
    ],
    exampleSentences: [
      {
        english: 'If Maya had renewed her passport in January, she would be boarding the flight to Lisbon right now.',
        usageContext: 'Mixed Pattern A: Unreal Past ("had renewed") -> Unreal Present Continuous ("would be boarding right now")',
        highlightFocus: 'had renewed ... would be boarding right now',
        whyCorrect: 'Pairs a past omission with an imagined action unfolding at the present moment.',
      },
      {
        english: 'If my uncle didn’t hate flying so much, he would have joined us in Kyoto last autumn.',
        usageContext: 'Mixed Pattern B: Ongoing Present Trait ("didn’t hate") -> Unreal Past Event ("would have joined last autumn")',
        highlightFocus: 'didn’t hate ... would have joined ... last autumn',
        whyCorrect: 'Ongoing fear of flying uses Past Simple ("didn’t hate"); the missed trip last autumn uses "would have joined".',
      },
      {
        english: 'If the team weren’t presenting to the board tomorrow, they would have taken yesterday afternoon off.',
        usageContext: 'Upcoming Scheduled Constraint ("weren’t presenting tomorrow") -> Unreal Past Decision ("would have taken yesterday off")',
        highlightFocus: 'weren’t presenting tomorrow ... would have taken yesterday',
        whyCorrect: 'Uses `were + V-ing` for planned near-future obligation affecting a past choice.',
      },
    ],
    realLifeUsage: [
      'Explaining how past preparation shapes present readiness ("If we’d documented that API, onboarding would be easy now").',
      'Analyzing how ongoing strengths or constraints shaped past choices.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Pure Third (`would have V3`) vs Mixed Past->Present (`would V1 now`)',
        differenceSummary:
          'Pure Third keeps BOTH cause and effect finished in the past; Mixed Pattern A connects a past cause to an effect STILL visible right now.',
        contrastExampleA: 'Pure 3rd: If I’d slept earlier, I would have felt better this morning. (both past)',
        contrastExampleB: 'Mixed: If I’d slept earlier, I wouldn’t feel exhausted right now. (past -> now)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'If I had taken the earlier train, I would have been in London right now.',
        correct: 'If I had taken the earlier train, I would be in London right now.',
        why: '"Right now" signals present reality, so use `would be` rather than `would have been`.',
      },
      {
        incorrect: 'If she hadn’t been allergic to cats, she would adopt that kitten yesterday.',
        correct: 'If she weren’t allergic to cats, she would have adopted that kitten yesterday.',
        why: 'Ongoing allergy = Second Conditional (`weren’t`); missed adoption `"yesterday"` = Third Conditional (`would have adopted`).',
      },
      {
        incorrect: 'If he didn’t break his ankle last week, he would play tonight.',
        correct: 'If he hadn’t broken his ankle last week, he would be playing tonight.',
        why: 'Specific past event ("last week") requires Past Perfect (`hadn’t broken`), paired with present/tonight `would be playing`.',
      },
    ],
    guidedPractice: [
      {
        id: 'm19_t06_gp1',
        instruction: 'Pattern: If Leo hadn’t forgotten ..., the ferns wouldn’t be dry now. — Hint: Use `hadn’t forgotten` (past) + `wouldn’t be` (now).',
        prompt: 'Combine into Mixed Conditional (Past -> Now): `"Leo forgot to water the ferns last month. Now they are dry."`',
        modelAnswer: 'If Leo hadn’t forgotten to water the ferns last month, they wouldn’t be dry now.',
      },
      {
        id: 'm19_t06_gp2',
        instruction: 'Pattern: If I spoke French, I would have translated... — Hint: Use `spoke` (ongoing) + `would have translated` (last night).',
        prompt: 'Combine into Mixed Conditional (Ongoing State -> Past): `"I don’t speak French. That’s why I didn’t translate the menu last night."`',
        modelAnswer: 'If I spoke French, I would have translated the menu last night.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm19_t06_ex01',
        type: 'multiple_choice',
        prompt: 'Choose the accurate Mixed Conditional for `"Past action -> Present result"`:',
        options: [
          'If Ana hadn’t missed the flight yesterday, she would be relaxing on the beach now.',
          'If Ana didn’t miss the flight yesterday, she would have relaxed on the beach now.',
          'If Ana had missed the flight yesterday, she would have been relaxing now.',
          'If Ana wouldn’t miss the flight yesterday, she would relax now.',
        ],
        correctAnswer: 'If Ana hadn’t missed the flight yesterday, she would be relaxing on the beach now.',
        hint: 'Past condition = `hadn’t missed`; Present ongoing result = `would be relaxing now`.',
        explanation: 'Cleanly bridges yesterday’s missed flight (`hadn’t missed`) to today’s imagined state (`would be relaxing now`).',
      },
      {
        id: 'm19_t06_ex02',
        type: 'fill_in_blank',
        prompt: 'Complete Mixed Pattern B: "If Omar ___ (not / be) scared of deep water, he would have gone snorkeling with us last week." (two words)',
        correctAnswer: 'weren’t',
        acceptableAnswers: ['weren’t', "weren't", 'were not', 'wasn’t', "wasn't"],
        hint: 'Ongoing permanent trait uses Second Conditional `were not / weren’t` (1–2 words).',
        explanation: 'A lasting personality trait takes Second Conditional `weren’t` (or `were not`) paired with past `would have gone`.',
      },
      {
        id: 'm19_t06_ex03',
        type: 'sentence_correction',
        prompt: 'Fix the mismatched result tense: `"If we had planted oak trees twenty years ago, we would have enjoyed their shade today."`',
        correctAnswer: 'If we had planted oak trees twenty years ago, we would enjoy their shade today.',
        acceptableAnswers: [
          'If we had planted oak trees twenty years ago, we would enjoy their shade today.',
          'If we had planted oak trees twenty years ago, we would be enjoying their shade today.',
        ],
        hint: 'Notice `"today"` in the result clause.',
        explanation: '"Today" calls for present result `would enjoy` (or `would be enjoying`), not `would have enjoyed`.',
      },
    ],
    quiz: [
      {
        id: 'm19_t06_q01',
        question: 'Which sentence expresses `"ongoing trait now -> missed opportunity in the past"`?',
        options: [
          'If I knew her name, I would introduce her now.',
          'If I had known her name, I would have introduced her then.',
          'If I were more confident, I would have volunteered at last week’s town hall.',
          'If I had volunteered last week, I’d be nervous now.',
        ],
        correctIndex: 2,
        explanation: '`If I were more confident` (present trait) + `would have volunteered` (past action) forms Pattern B cleanly.',
      },
      {
        id: 'm19_t06_q02',
        question: 'Why is *"If he hadn’t lost his key yesterday, he would have gotten inside now"* incorrect?',
        options: [
          'Because "hadn’t lost" is missing "would"',
          'Because "now" calls for present result (`would be inside` / `could get inside`), not `would have gotten`',
          'Because "yesterday" takes Present Simple',
          'Because "gotten" is not a verb',
        ],
        correctIndex: 1,
        explanation: 'A present time marker ("now") requires `would + V1 / be` rather than past `would have + V3`.',
      },
    ],
    summary:
      'Mixed conditionals connect unreal timelines across time frames: Past condition -> Present result (`If + had V3, would + V1 now`) and Ongoing trait -> Past result (`If + were/V2, would have + V3 then`).',
  }),

  buildGrammarLesson({
    id: 'en_gram_m19_t07',
    title: 'Alternatives to "If" (unless, provided that, as long as, in case, even if)',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Use `unless`, `provided (that)`, `as long as`, `in case`, and `even if` accurately with the right tenses.',
      'Separate `in case` (precaution before trouble happens) from `if` (reaction when trouble happens).',
      'Avoid the double negative trap inside `unless`-clauses (*"unless you don’t"*).',
    ],
    introduction:
      'Always opening with `"If..."` makes rules sound monotonous—and blurs crucial logic! Is something a strict boundary (`unless`), a binding condition (`provided that`), a precaution (`in case`), or true no matter what (`even if`)? These five connectors give your English razor-sharp precision.',
    definition:
      'Conditional alternatives replace or refine `if` to specify negative exceptions (`unless`), strict prerequisites (`provided that`, `as long as`, `on condition that`), advance precautions (`in case`), or unbreakable outcomes regardless of the condition (`even if`).',
    detailedEnglishExplanation:
      'Master each connector’s exact meaning and tense behavior (and remember: NEVER put `"will"` inside any of these future condition clauses!): (1) `UNLESS` = `"if ... not"` / `"except if"`. Keep the verb POSITIVE (`"Unless we leave now, we’ll miss the bus"` = If we don’t leave now...). Do NOT use `unless` in unreal past/present regret questions where `if ... not` works (`"If he hadn’t helped..."`, not *"Unless he had helped..."* when expressing hypothetical regret). (2) `PROVIDED (THAT) / AS LONG AS / SO LONG AS / ON CONDITION THAT` = `"only if"` (strong prerequisite): `"You can borrow the camera as long as you return it by Monday."` (3) `IN CASE` vs `IF`: `IN CASE` means **precaution beforehand** (`"Take an umbrella in case it rains"` = you carry it NOW whether it rains or not!), whereas `IF` means **action only when triggered** (`"Open your umbrella if it rains"`). (4) `EVEN IF` = `"whether or not"` (emphatic concession: `"Even if it rains, the concert goes ahead"`).',
    rulesAndStructures: [
      {
        ruleTitle: 'Key "If"-Alternative Logic Map',
        pattern: 'unless (= if not) | provided that / as long as (= only if) | in case (= precaution) | even if (= no matter whether)',
        explanation:
          'All of these conditional subordinators follow the no-"will" rule when pointing to the future (use Present Simple).',
        examples: [
          'Unless the fog lifts soon, ferries will pause.',
          'Take a spare battery in case the outlet doesn’t work.',
        ],
      },
      {
        ruleTitle: '"In Case" vs "In Case Of" vs "If"',
        pattern: 'in case + Subject + Verb (precaution)  |  in case of + Noun (emergency rule)  |  if + S + V (reactive action)',
        explanation:
          'Never confuse `"in case"` (conjunction + clause) with `"in case of"` (preposition + noun: "In case of fire, use stairs").',
        examples: [
          'Carry cash in case the card reader is offline. (precaution before leaving)',
          'Use cash if the card reader is offline. (action when paying)',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: '`unless` (= if not), `in case` (pack before!), and `as long as` (fair agreement).',
        explanation:
          'Remember TWO golden rules: (1) `Unless` already carries `"not"` inside it—so keep the verb positive (`"Unless you study"`, NOT *"Unless you don’t study"*!). (2) Pack things `"in case"` before a problem happens (`"Pack a sweater in case it gets cold"`).',
        keyRules: [
          '`unless` + positive verb ("Unless it rains, we’ll walk").',
          'Never put "will" after `unless`, `in case`, or `as long as`.',
        ],
        examples: [
          'You won’t enter unless you show a ticket.',
          'Bring water in case you get thirsty.',
        ],
      },
      Intermediate: {
        focus: 'Separating `in case` from `if`, `provided (that)` in rules/contracts, and `even if` vs `even though`.',
        explanation:
          'Test the difference: `"Save your work in case the power goes out"` (save NOW as protection!) vs `"Turn on the flashlight if the power goes out"` (wait until it happens!). Also separate `even though` (fact right now: `"Even though it’s raining, he’s jogging"`) from `even if` (hypothetical: `"Even if it rains tomorrow, he’ll jog"`).',
        keyRules: [
          'Use `provided (that) / on condition that` for firm agreements.',
          'Keep `even though` for real known facts; `even if` for hypothetical or future possibilities.',
        ],
        examples: [
          'We will refund the deposit provided that you cancel 48 hours ahead.',
          'Even if prices drop slightly, demand should hold steady.',
        ],
      },
      Advanced: {
        focus: 'Limits on `unless` (when only `if ... not` works), `supposing / assuming (that)`, and `but for` / `otherwise`.',
        explanation:
          '`Unless` cannot replace EVERY `if ... not`! Avoid `unless` in: (1) unreal emotions/results about something NOT happening (`"I’ll be furious if you don’t come"` — NEVER *"I’ll be furious unless you come"*, which misstates an exception rule!); (2) Past unreal counterfactuals (`"If you hadn’t called..."` — never *"Unless you had called..."*). Also master `Supposing (that)` for hypothetical scenarios (`"Supposing the ferry were canceled, what would we do?"`) and `or else / otherwise` for implied negative conditions (`"Leave now; otherwise, we’ll miss it"`).',
        keyRules: [
          'Use `if ... not` (not `unless`) when the main clause expresses a reaction/emotion CAUSED by the non-event.',
          'Use `otherwise` after a statement/imperative to mean `"if not"`.',
        ],
        examples: [
          'I’ll be shocked if the package doesn’t arrive today. (NOT *unless*)',
          'Supposing we moved the launch to October, would both teams be ready?',
        ],
      },
    },
    examples: [
      'unless it rains',
      'provided that you sign',
      'as long as it fits',
      'in case we’re late',
      'even if it snows',
    ],
    exampleSentences: [
      {
        english: 'You may borrow the lab spectrometer provided that you return it before five.',
        usageContext: 'Firm prerequisite condition using "provided that" + Present Simple',
        highlightFocus: 'provided that you return',
        whyCorrect: 'Sets a strict binding condition cleanly without repeating "if".',
      },
      {
        english: 'Write down the confirmation number in case the app logs you out.',
        usageContext: 'Advance precaution using "in case" + Present Simple',
        highlightFocus: 'in case the app logs',
        whyCorrect: '"In case" motivates acting NOW to prepare for a potential problem.',
      },
      {
        english: 'Unless the weather clears before noon, the outdoor ceremony will move inside.',
        usageContext: 'Negative exception ("If the weather does not clear...") with positive verb "clears"',
        highlightFocus: 'Unless the weather clears',
        whyCorrect: '"Unless" carries negative meaning, keeping "clears" positive and in Present Simple.',
      },
    ],
    realLifeUsage: [
      'Drafting clear terms, refunds, and permission rules ("Refunds apply provided that tags remain attached").',
      'Giving practical travel and packing advice ("Pack a light raincoat in case the afternoon turns misty").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: '`in case` (Precaution Before) vs `if` (Reaction After)',
        differenceSummary:
          '`In case` explains why you take action NOW regardless of whether the event happens; `if` triggers action ONLY when the condition occurs.',
        contrastExampleA: 'Precaution: I’ll buy extra pasta in case guests stay for dinner. (buying now)',
        contrastExampleB: 'Reaction: I’ll cook extra pasta if guests stay for dinner. (cooking only when they stay)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Unless you don’t wear safety glasses, you cannot enter the workshop.',
        correct: 'Unless you wear safety glasses, you cannot enter the workshop.',
        why: '"Unless" already means "if not", so adding "don’t" reverses the logic into *"If you DO wear glasses, you can’t enter"*!',
      },
      {
        incorrect: 'Bring a warm scarf if it will get windy on the ferry.',
        correct: 'Bring a warm scarf in case it gets windy on the ferry.',
        why: 'Packing beforehand as a precaution uses `in case` + Present Simple (`gets`), not `if + will`.',
      },
      {
        incorrect: 'In case the road will be icy, take the lower highway.',
        correct: 'If the road is icy, take the lower highway.',
        why: 'Never put "will" after `in case` or `if`—and use `if` for reacting to a condition when driving.',
      },
    ],
    guidedPractice: [
      {
        id: 'm19_t07_gp1',
        instruction: 'Pattern: Unless we leave..., we’ll hit... — Hint: Drop `"don’t"` and keep `"leave"` positive after `"Unless"`.',
        prompt: 'Rewrite using `"unless"`: `"If we don’t leave within ten minutes, we’ll hit rush-hour traffic."`',
        modelAnswer: 'Unless we leave within ten minutes, we’ll hit rush-hour traffic.',
      },
      {
        id: 'm19_t07_gp2',
        instruction: 'Pattern: ...in case your headlights fail... — Hint: Storing the flashlight ahead of time is a precaution.',
        prompt: 'Choose `"if"` or `"in case"`: `"Keep a flashlight in the glovebox ___ your headlights fail on a dark road."`',
        modelAnswer: 'Keep a flashlight in the glovebox in case your headlights fail on a dark road.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm19_t07_ex01',
        type: 'multiple_choice',
        prompt: 'Choose the sentence that uses `in case` vs `if` accurately:',
        options: [
          'Call the mechanic in case your engine will overheat.',
          'I packed an extra power bank in case the train outlets don’t work.',
          'Unless you won’t reply by Friday, we’ll assign the slot to someone else.',
          'Even though it rains tomorrow, the market stays open.',
        ],
        correctAnswer: 'I packed an extra power bank in case the train outlets don’t work.',
        hint: 'Look for advance precaution (`in case`) + Present Simple (`don’t work`).',
        explanation: 'Packing beforehand is a textbook `in case` precaution, paired properly with Present Simple `don’t work`.',
      },
      {
        id: 'm19_t07_ex02',
        type: 'fill_in_blank',
        prompt: 'Complete with one word meaning `"no matter whether"`: "___ it snows heavily tomorrow, our flight crew is ready." (two words)',
        correctAnswer: 'Even if',
        acceptableAnswers: ['Even if', 'even if'],
        hint: 'Unbreakable conditional contrast before a future possibility.',
        explanation: '"Even if" introduces a condition that will not change the main outcome.',
      },
      {
        id: 'm19_t07_ex03',
        type: 'sentence_correction',
        prompt: 'Rewrite using `"provided that"` instead of `"only if"`: `"You can borrow my tripod only if you clean the legs afterward."`',
        correctAnswer: 'You can borrow my tripod provided that you clean the legs afterward.',
        acceptableAnswers: [
          'You can borrow my tripod provided that you clean the legs afterward.',
          'You can borrow my tripod, provided that you clean the legs afterward.',
        ],
        hint: 'Swap `"only if"` for `"provided that"`.',
        explanation: '"Provided that" conveys the exact `"only if"` prerequisite cleanly.',
      },
    ],
    quiz: [
      {
        id: 'm19_t07_q01',
        question: 'What does `"Unless you confirm by noon, your booking expires"` mean?',
        options: [
          'Your booking expires even if you confirm by noon',
          'If you do NOT confirm by noon, your booking expires',
          'You must confirm after noon',
          'Your booking expired yesterday',
        ],
        correctIndex: 1,
        explanation: '"Unless + positive verb" means `"If ... not"` ("If you don’t confirm...").',
      },
      {
        id: 'm19_t07_q02',
        question: 'Which option correctly uses a precaution structure with a NOUN rather than a clause?',
        options: [
          'In case fire, use the staircase.',
          'In case of fire, use the staircase.',
          'Provided of fire, use the staircase.',
          'Unless of fire, use the staircase.',
        ],
        correctIndex: 1,
        explanation: 'Prepositional phrase `"In case of + noun"` works before nouns like `fire` or `emergency`.',
      },
    ],
    summary:
      'Replace `if` strategically with `unless` (+ positive verb), `provided that / as long as` (strict prerequisite), `in case` (advance precaution), and `even if` (unchanged outcome)—keeping future `"will"` out of all of them.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m19_t08',
    title: 'Conditional Inversion (Had I known, Were I you, Should you need)',
    difficultyLevel: 'Advanced',
    cefrReference: 'C1-C2',
    estimatedStudyTimeMinutes: 15,
    learningObjectives: [
      'Invert First (`Should...`), Second (`Were...`), and Third (`Had...`) conditionals cleanly in formal writing by omitting `if`.',
      'Negate inverted conditionals properly (`"Had I not..."`, NEVER *"Hadn’t I..."*).',
      'Avoid inventing invalid inversions with ordinary past verbs (*"Knew I..."*) or present `"do"` (*"Did you need..."*).',
    ],
    introduction:
      'Compare `"If I had known earlier, I would have stayed"` with `"Had I known earlier, I would have stayed."` Dropping `"if"` and fronting `Had`, `Were`, or `Should` is one of the crispest marks of formal academic, legal, and executive English—provided you obey three strict rules.',
    definition:
      'Conditional inversion replaces `if` in formal conditionals by moving ONLY the auxiliary `Should` (Type 1), `Were` (Type 2), or `Had` (Type 3) directly before the subject, with uncontracted `not` remaining after the subject in negative clauses.',
    detailedEnglishExplanation:
      'ONLY THREE words can open an inverted conditional in standard English: **SHOULD**, **WERE**, and **HAD**—never `"Did"`, `"Would"`, `"Could"`, or main verbs like `"Knew"`: (1) FIRST CONDITIONAL (`Should + Subject + V1`): Replaces `"If you should need..."` -> `"Should you require further details, please contact our desk."` (2) SECOND CONDITIONAL (`Were + Subject + ...` or `Were + Subject + to + V1`): Replaces `"If I were..."` or `"If the board were to approve..."` -> `"Were I in your position, I would accept"` / `"Were the deadline to shift, we’d adapt quickly."` NOTE: With action verbs like `"If he lived here"`, you CANNOT write *"Lived he here"*—you MUST insert `were ... to` (`"Were he to live here..."`)! (3) THIRD CONDITIONAL (`Had + Subject + V3`): Replaces `"If we had known..."` -> `"Had we left earlier, we’d have made the train."` **CRITICAL NEGATION RULE**: In ALL inverted conditionals, NEVER contract `not` onto the fronted word! Always place uncontracted `not` AFTER the subject: `"Had it not been for Maya..."` (NEVER *"Hadn’t it been for..."*); `"Were she not so busy..."` (NEVER *"Weren’t she..."*).',
    rulesAndStructures: [
      {
        ruleTitle: 'The Three Valid Conditional Inversions',
        pattern: 'Type 1: Should + S + V1  |  Type 2: Were + S + (to V1 / Adj / Noun)  |  Type 3: Had + S + V3',
        explanation:
          'Drop `"if"` completely when inverting—never write *"If had I known"* or *"Should you will need"*.',
        examples: [
          'Type 1: Should any questions arise, email our coordinator.',
          'Type 2: Were the bridge to close, traffic would double.',
          'Type 3: Had they tested the battery earlier, it wouldn’t have failed.',
        ],
      },
      {
        ruleTitle: 'Mandatory Uncontracted Negation Rule',
        pattern: 'Should / Were / Had + Subject + NOT + ...',
        explanation:
          'Keep `not` separated AFTER the subject in inverted conditionals—contracted *"Hadn’t I known"* or *"Weren’t I you"* is ungrammatical.',
        examples: [
          'Right: Had you not warned us, we would have taken the flooded road.',
          'Wrong: *Hadn’t you warned us, we would have taken the flooded road.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Recognizing formal inverted conditionals when reading letters, instructions, and contracts.',
        explanation:
          'When you read `"Should you need help..."` or `"Had I known..."` without the word `"if"`, quietly put `"If"` back in your head (`"If you should need help..."`, `"If I had known..."`) to understand it right away!',
        keyRules: [
          '`Should you...` = `If you...` (Type 1 polite offer/rule).',
          '`Had I known...` = `If I had known...` (Type 3 past).',
        ],
        examples: [
          'Should you wish to cancel, let us know.',
          'Had we waited longer, we’d have missed the ferry.',
        ],
      },
      Intermediate: {
        focus: 'Writing `"Should you..."`, `"Were I..."`, and `"Had I..."` accurately without keeping `"if"` or contracting `"not"`.',
        explanation:
          'Remember two pitfalls when first writing inverted conditionals: (1) Drop `"if"` (`"Had I seen"`, NEVER *"If had I seen"*). (2) Keep `"not"` AFTER the subject (`"Were it not for..."`, NEVER *"Weren’t it for..."*).',
        keyRules: [
          'Delete `"if"` completely before `Should / Were / Had`.',
          'Put full `"not"` right after the subject (`"Had she not called..."`).',
        ],
        examples: [
          'Were I given a second chance, I’d choose the acoustic guitar.',
          'Had he not checked his email, he would have missed the schedule change.',
        ],
      },
      Advanced: {
        focus: 'Converting Type 2 action verbs via `Were + S + to + V1`, mixed inverted conditionals, and register control.',
        explanation:
          'Suppose you want to invert `"If the company lowered prices tomorrow, sales would surge."` Because `"lowered"` is a main verb, NOT `"were"`, insert `"to"`: `"Were the company to lower prices tomorrow, sales would surge."` You can also combine inverted `Had` / `Were` seamlessly with Mixed Conditionals (`"Had we invested in solar ten years ago, our energy bills would be minimal today"`). Use inversion selectively in formal speeches, memos, and IELTS/PTE academic essays—avoid it in casual text messages!',
        keyRules: [
          'Action verbs in Type 2 invert ONLY through `Were + Subject + to + V1` (`"Were we to move..."`).',
          'Combine inverted `Had + S + V3` smoothly with present result `would + V1` for mixed conditionals.',
        ],
        examples: [
          'Were our lab to secure additional funding, we could expand clinical trials immediately.',
          'Had she accepted the Zurich fellowship in 2019, she would now lead the institute.',
        ],
      },
    },
    examples: [
      'Should you need assistance,',
      'Were I in your shoes,',
      'Were the plan to fail,',
      'Had I known earlier,',
      'Had it not been for...',
    ],
    exampleSentences: [
      {
        english: 'Should your itinerary change before departure, please notify the concierge desk.',
        usageContext: 'Formal Type 1 conditional inversion replacing "If your itinerary should change..."',
        highlightFocus: 'Should your itinerary change',
        whyCorrect: 'Drops "if" and fronts "Should" cleanly before subject + bare verb "change".',
      },
      {
        english: 'Were the coastal highway to flood again, emergency ferries would operate hourly.',
        usageContext: 'Type 2 inversion using "Were + Subject + to + V1" for an action verb',
        highlightFocus: 'Were the coastal highway to flood',
        whyCorrect: 'Uses `Were ... to flood` instead of impossible *"Flooded the coastal highway"*.',
      },
      {
        english: 'Had the engineers not spotted the pressure drop in time, the turbine would have stalled.',
        usageContext: 'Negative Type 3 inversion placing uncontracted "not" after the subject',
        highlightFocus: 'Had the engineers not spotted',
        whyCorrect: 'Separates "Had" and "not" properly around "the engineers" (avoiding *"Hadn’t the engineers"*).',
      },
    ],
    realLifeUsage: [
      'Drafting formal customer-service notes, warranties, and executive emails ("Should you encounter any issue...").',
      'Raising formal register in persuasive essays and policy debates ("Were municipalities to invest...").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Standard `"If I hadn’t known"` vs Inverted `"Had I not known"`',
        differenceSummary:
          'Standard form uses `if` and welcomes contractions (`hadn’t`); inverted form deletes `if`, fronts `Had`, and forbids contractions (`Had I not...`).',
        contrastExampleA: 'Neutral: If I hadn’t checked twice, I would have missed it.',
        contrastExampleB: 'Formal Inverted: Had I not checked twice, I would have missed it.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Hadn’t you reminded me, I would have left my badge behind.',
        correct: 'Had you not reminded me, I would have left my badge behind.',
        why: 'Never contract "not" on an inverted conditional opener—keep full "not" after the subject.',
      },
      {
        incorrect: 'If should you arrive early, ask reception for Maya.',
        correct: 'Should you arrive early, ask reception for Maya.',
        why: 'Conditional inversion replaces "if"—never keep both "If" and inverted "Should".',
      },
      {
        incorrect: 'Knew I her number, I would call her right now.',
        correct: 'Were I to know her number, I would call her right now.',
        why: 'Main verbs ("knew, lived, had") cannot invert directly—keep `"If I knew"` or use `Were + Subject + to + V1`.',
      },
    ],
    guidedPractice: [
      {
        id: 'm19_t08_gp1',
        instruction: 'Pattern: Should + you + experience... — Hint: Drop `"If"` and move `"Should"` in front of `"you"`.',
        prompt: 'Invert formally without `"if"`: `"If you should experience any delay, call our support line."`',
        modelAnswer: 'Should you experience any delay, call our support line.',
      },
      {
        id: 'm19_t08_gp2',
        instruction: 'Pattern: Had + it + not + been for... — Hint: Place `"not"` AFTER `"it"`.',
        prompt: 'Invert formally without contractions: `"If it hadn’t been for the spare tire, we would have walked miles."`',
        modelAnswer: 'Had it not been for the spare tire, we would have walked miles.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm19_t08_ex01',
        type: 'multiple_choice',
        prompt: 'Which inverted conditional is completely grammatical?',
        options: [
          'Hadn’t the crew spotted the reef, the ship would have grounded.',
          'Were I to accept the post in Oslo, I would start in September.',
          'If had we checked the seal, no oil would have leaked.',
          'Did she need help tomorrow, she would call us.',
        ],
        correctAnswer: 'Were I to accept the post in Oslo, I would start in September.',
        hint: 'Check uncontracted `"not"`, no `"if"`, and valid openers (`Should / Were / Had`).',
        explanation: '`"Were I to accept..."` properly applies Type 2 `Were + Subject + to V1` inversion.',
      },
      {
        id: 'm19_t08_ex02',
        type: 'fill_in_blank',
        prompt: 'Complete the negative formal Type 3 inversion: "___ she not revised the draft twice, the error would have printed."',
        correctAnswer: 'Had',
        acceptableAnswers: ['Had', 'had'],
        hint: 'Type 3 inversion opener before `"she not revised"`.',
        explanation: '`"Had she not revised"` inverts Past Perfect cleanly with uncontracted `"not"` after `"she"`.',
      },
      {
        id: 'm19_t08_ex03',
        type: 'sentence_correction',
        prompt: 'Convert to formal inversion: `"If any passenger should miss the connection, vouchers will be issued."`',
        correctAnswer: 'Should any passenger miss the connection, vouchers will be issued.',
        acceptableAnswers: ['Should any passenger miss the connection, vouchers will be issued.'],
        hint: 'Delete `"If"` and move `"Should"` to the front.',
        explanation: 'Replacing `"If ... should"` with fronted `"Should any passenger miss..."` creates clean formal Type 1 inversion.',
      },
    ],
    quiz: [
      {
        id: 'm19_t08_q01',
        question: 'Which trio lists the ONLY auxiliaries that can begin a standard inverted conditional?',
        options: [
          'Do, Did, Will',
          'Would, Could, Might',
          'Should, Were, Had',
          'Is, Are, Was',
        ],
        correctIndex: 2,
        explanation: 'Standard conditional inversion only uses `Should` (Type 1), `Were` (Type 2), and `Had` (Type 3).',
      },
      {
        id: 'm19_t08_q02',
        question: 'Why is *"Weren’t it for the rain, we’d eat outside"* incorrect?',
        options: [
          'Because `"it"` needs `"was"`',
          'Because negative inverted conditionals forbid contractions (*Weren’t it* -> *Were it not*)',
          'Because `"outside"` is wrong',
          'Because Type 2 cannot invert negatives',
        ],
        correctIndex: 1,
        explanation: 'Always separate `"not"` after the subject in inverted conditionals (`"Were it not for..."`).',
      },
    ],
    summary:
      'Invert formal conditionals by dropping `if` and fronting ONLY `Should` (Type 1), `Were` / `Were ... to` (Type 2), or `Had` (Type 3), always keeping uncontracted `not` after the subject.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m19_t09',
    title: 'Common Mistakes with Conditionals',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Identify and fix the top errors across Zero, First, Second, Third, Mixed, and Inverted conditionals.',
      'Eliminate `"will/would"` inside ordinary `if`-clauses, `"unless + don’t"`, and *"would of"*.',
      'Verify time-reality consistency between condition clauses and result clauses quickly.',
    ],
    introduction:
      'Conditionals cause more exam deductions and awkward workplace typos than almost any other grammar area—not because the rules are obscure, but because `"will"`, `"would"`, `"unless"`, and `"were"` tempt writers into false symmetry. This diagnostic lab trains your eye to spot every slip instantly.',
    definition:
      'Conditional error analysis targets structural and semantic mismatches between the condition and result clauses, including future `will` or hypothetical `would` inside ordinary `if`-clauses, double negatives with `unless`, malformed `would of`, tense-reality clashes, and contracted inverted negatives.',
    detailedEnglishExplanation:
      'Audit every conditional sentence with five rapid checks: (1) NO `"WILL"` OR `"WOULD"` IN ORDINARY `IF`-CLAUSES: *"If it will rain"* -> `"If it rains"`; *"If I would have known"* -> `"If I had known"`. (Only polite willingness `"If you would wait..."` allows `"would"`.) (2) REALITY-REALITY / UNREAL-UNREAL MATCHING: Never cross a Real `if` with an Unreal `would` (*"If he arrives, we would leave"* -> `"will leave"`), or an Unreal `if` with a Real `will` (*"If I knew, I will tell you"* -> `"would tell you"`). (3) `UNLESS` & `IN CASE` LOGIC CHECK: Never double-negate `unless` (*"Unless he doesn’t pay"* -> `"Unless he pays"`), and use `in case` (not `if + will`) for precautions. (4) PARTICIPLE & SPELLING CHECK: Third Conditionals need V3 in BOTH halves (`had seen ... would have told`, NEVER *"would of"* or V2 *"had saw"*). (5) INVERSION CHECK: No `If` + `Had` together, and no contracted negative (*"Hadn’t I"* -> `"Had I not"`).',
    rulesAndStructures: [
      {
        ruleTitle: 'Symmetry Check: Real vs Unreal Halves',
        pattern: 'Real Half (V1) <-> Real Result (V1 / will / modal)  |  Unreal Half (V2 / had V3) <-> Unreal Result (would / could / might)',
        explanation:
          'Mixed conditionals may mix **times** (Past <-> Present), yet they NEVER mix Real with Unreal!',
        examples: [
          'Wrong mix: If I had a bike, I will ride to work. -> Right: If I had a bike, I would ride to work.',
          'Wrong mix: If the bus arrives soon, we would catch the film. -> Right: ...we will catch the film.',
        ],
      },
      {
        ruleTitle: 'Top Five Instant Fixes',
        pattern: '*If it will* -> If it V1  |  *If I would have* -> If I had  |  *would of* -> would have  |  *unless + not* -> unless + pos  |  *Hadn’t I* -> Had I not',
        explanation:
          'Scanning specifically for these five patterns catches over 90% of conditional mistakes.',
        examples: [
          'Wrong: If she would have called -> Right: If she had called',
          'Wrong: Unless you don’t study -> Right: Unless you study',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Catching `"If + will"`, `"If + would"`, and `"If I was you, I will..."`.',
        explanation:
          'Never let `"will"` or `"would"` jump right after `"If"` in normal sentences! Check both sides: `"present + will"` OR `"past + would"`.',
        keyRules: [
          'Delete `"will"` after `"If"` ("If it rains tomorrow", NOT *"If it will rain"*).',
          'Keep `"If I were you"` paired with `"I would..."`, never `"I will..."`.',
        ],
        examples: [
          'Wrong: If I will see him, I tell him. -> Right: If I see him, I’ll tell him.',
          'Wrong: If I would have money, I’d buy it. -> Right: If I had money, I’d buy it.',
        ],
      },
      Intermediate: {
        focus: 'Fixing *"If I would have V3"*, *"would of"*, *"unless + don’t"*, and Mixed Conditional tense slips.',
        explanation:
          'Remember that `"If I’d known"` is `"If I HAD known"`, NEVER `"would have known"`. Likewise check time clues like `"right now"` vs `"yesterday"`: `"If I’d eaten breakfast, I wouldn’t be hungry now"` (not *"wouldn’t have been"*).',
        keyRules: [
          'Third conditional `if`-clause uses `had + V3` (never `would have`).',
          'Spell out `would have / would’ve`—never *"would of"*.',
        ],
        examples: [
          'Wrong: If they would have asked, we’d have helped. -> Right: If they had asked, we’d have helped.',
          'Wrong: Unless you don’t click Save, edits vanish. -> Right: Unless you click Save, edits vanish.',
        ],
      },
      Advanced: {
        focus: 'Resolving subtle `unless` vs `if ... not` failures, inverted negative contractions, and mixed `were to` errors.',
        explanation:
          'Even strong writers accidentally write *"I’ll be disappointed unless you come"* (wrong—`unless` expresses an exception to a rule, NOT a reaction to something not happening; write `"I’ll be disappointed if you don’t come"`). Also check formal inversions (`"Had the team not..."`, never *"Hadn’t the team..."* or *"Did the team need..."*).',
        keyRules: [
          'Use `if ... not` (not `unless`) when expressing emotion/surprise caused by something failing to happen.',
          'Verify inverted conditionals use ONLY `Should / Were / Had` with uncontracted `not`.',
        ],
        examples: [
          'Wrong: I’ll be amazed unless she wins. -> Right: I’ll be amazed if she doesn’t win.',
          'Wrong: Hadn’t we brought maps, we’d be lost. -> Right: Had we not brought maps, we’d be lost.',
        ],
      },
    },
    examples: [
      'If it rains (not *will rain)',
      'If I had known (not *would have known)',
      'would have gone (not *would of gone)',
      'Unless you pay (not *unless you don’t pay)',
    ],
    exampleSentences: [
      {
        english: 'If the software updates tonight, you will need to restart the laptop tomorrow morning.',
        usageContext: 'First Conditional avoiding *"will update"* inside the "if"-clause',
        highlightFocus: 'If the software updates ... will need',
        whyCorrect: 'Uses Present Simple "updates" for the condition and "will need" for the future result.',
      },
      {
        english: 'If Leo had read the fine print yesterday, he wouldn’t be arguing about fees right now.',
        usageContext: 'Mixed Conditional avoiding both *"would have read"* and *"wouldn’t have been arguing right now"*',
        highlightFocus: 'had read yesterday ... wouldn’t be arguing ... right now',
        whyCorrect: 'Matches past condition (`had read`) cleanly to present ongoing result (`wouldn’t be arguing`).',
      },
      {
        english: 'Had the safety inspector not arrived early, the leak might have gone unnoticed.',
        usageContext: 'Formal negative inversion avoiding contracted *"Hadn’t"*',
        highlightFocus: 'Had the safety inspector not arrived',
        whyCorrect: 'Places uncontracted `"not"` after the subject `"the safety inspector"`.',
      },
    ],
    realLifeUsage: [
      'Editing PTE/IELTS essays and workplace contracts where conditional accuracy directly carries precision.',
      'Troubleshooting logical contradictions in terms and conditions (`unless` vs `if`).',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Broken Cross-Reality Mix vs Valid Mixed Time Conditional',
        differenceSummary:
          'Mixing Real + Unreal (*If + V1, would V1*) is ALWAYS an error; mixing Unreal Past + Unreal Present (*If + had V3, would V1 now*) is valid and precise.',
        contrastExampleA: 'Error (Real + Unreal): *If he wins tonight, we would celebrate.',
        contrastExampleB: 'Valid Mixed (Unreal Past + Unreal Now): If he had won last night, we would be celebrating now.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'If you will press Save now, you won’t lose your essay.',
        correct: 'If you press Save now, you won’t lose your essay.',
        why: 'Remove `"will"` from the `if`-clause and keep Present Simple `"press"`.',
      },
      {
        incorrect: 'If Maria would have checked the schedule, she wouldn’t have missed the bus.',
        correct: 'If Maria had checked the schedule, she wouldn’t have missed the bus.',
        why: 'Never put `"would have"` inside the `if`-clause—use Past Perfect `"had checked"`.',
      },
      {
        incorrect: 'She would of finished the marathon if her knee hadn’t hurt.',
        correct: 'She would have finished the marathon if her knee hadn’t hurt.',
        why: 'Replace *"would of"* with `"would have"`.',
      },
    ],
    guidedPractice: [
      {
        id: 'm19_t09_gp1',
        instruction: 'Pattern: If I had known ..., I would have opened... — Hint: Fix `"would have"` in `if` AND `"would of"` in the result.',
        prompt: 'Fix both errors: `"If I would have known the gate code, I would of opened it myself."`',
        modelAnswer: 'If I had known the gate code, I would have opened it myself.',
      },
      {
        id: 'm19_t09_gp2',
        instruction: 'Pattern: Unless the courier arrives ... (OR If the courier doesn’t arrive...) — Hint: Match the intended meaning: locking happens when the courier FAILS to arrive.',
        prompt: 'Fix the logic error: `"Unless the courier doesn’t arrive by five, lock the loading dock."`',
        modelAnswer: 'If the courier doesn’t arrive by five, lock the loading dock.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm19_t09_ex01',
        type: 'multiple_choice',
        prompt: 'Which conditional sentence is 100% error-free?',
        options: [
          'If he will pass the medical check, he starts training next week.',
          'If I were you, I will ask for two extra days.',
          'If they had backed up the drive, they wouldn’t be panicking now.',
          'Hadn’t she spotted the typo, it would have gone to print.',
        ],
        correctAnswer: 'If they had backed up the drive, they wouldn’t be panicking now.',
        hint: 'Reject `If + will`, `were + will`, and contracted `Hadn’t` inversion.',
        explanation: 'Clean Mixed Conditional pairing past `had backed up` with present ongoing `wouldn’t be panicking now`.',
      },
      {
        id: 'm19_t09_ex02',
        type: 'sentence_correction',
        prompt: 'Fix this sentence: `"If Maya would have told us earlier, we would have saved her a ticket."`',
        correctAnswer: 'If Maya had told us earlier, we would have saved her a ticket.',
        acceptableAnswers: ['If Maya had told us earlier, we would have saved her a ticket.'],
        hint: 'Replace `"would have"` inside the `if`-clause with Past Perfect.',
        explanation: 'Third Conditionals require `"had + V3"` inside the `if`-clause.',
      },
      {
        id: 'm19_t09_ex03',
        type: 'identify_form',
        prompt: 'Which correction fixes `"I’ll be really surprised unless Leo shows up on time"` (meaning: I expect him to be late)?',
        options: [
          'I’ll be really surprised unless Leo doesn’t show up on time.',
          'I’ll be really surprised if Leo shows up on time.',
          'I’d be really surprised if Leo will show up on time.',
        ],
        correctAnswer: 'I’ll be really surprised if Leo shows up on time.',
        hint: 'Think: what triggers the surprise—him arriving on time, or him NOT arriving on time?',
        explanation: 'Wait—check carefully: if you expect him to be LATE, him showing up on time surprises you (`if Leo shows up on time`); if you expected him ON TIME, `if Leo doesn’t show up` triggers surprise—in NEITHER emotional reaction does `unless` work naturally!',
      },
    ],
    quiz: [
      {
        id: 'm19_t09_q01',
        question: 'Which error occurs in *"If I live in a warmer climate, I wouldn’t need a heavy coat"*?',
        options: [
          'Missing comma after `"climate"`',
          'Mixing Real Present `"live"` with Unreal `"wouldn’t need"` (`live` should be `lived`)',
          'Wrong preposition `"in"`',
          'Using `"heavy"` instead of `"heavily"`',
        ],
        correctIndex: 1,
        explanation: 'Keep both halves hypothetical in a Second Conditional: `"If I lived ... wouldn’t need"`.',
      },
      {
        id: 'm19_t09_q02',
        question: 'Which rewrite correctly repairs *"Hadn’t I saved a copy, the report would have disappeared"*?',
        options: [
          'If hadn’t I saved a copy, the report would have disappeared.',
          'Had I not saved a copy, the report would have disappeared.',
          'Did I not save a copy, the report would have disappeared.',
          'Weren’t I saving a copy, the report would have disappeared.',
        ],
        correctIndex: 1,
        explanation: 'Uncontracted `"not"` goes after the subject (`"Had I not saved..."`) in negative inverted conditionals.',
      },
    ],
    summary:
      'Keep conditionals error-free by banning predictive "will/would" from `if`-clauses, matching Real-Real or Unreal-Unreal halves, writing "would have" (never *"would of"*), keeping `unless` positive, and placing uncontracted `not` after subjects in inversions.',
  }),
];
