import { AcademyLessonContentSchema } from '../../types/englishAcademy';
import { buildGrammarLesson } from './lessonBuilder';

export const MODULE_20_PART_1_LESSONS: AcademyLessonContentSchema[] = [
  buildGrammarLesson({
    id: 'en_gram_m20_t01',
    title: 'Subjunctive Mood',
    difficultyLevel: 'Advanced',
    cefrReference: 'C1-C2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Form the mandative (present) subjunctive cleanly using bare base V1 (`be`, no `-s`, `not + V1`) after verbs/adjectives of urgency and recommendation.',
      'Use the past subjunctive (`were`) accurately after `wish`, `if only`, `as if/as though`, and hypothetical `if`.',
      'Recognize fixed formulaic subjunctive expressions (`"Suffice it to say"`, `"Be that as it may"`, `"Far be it from me"`).',
    ],
    introduction:
      'Why do formal policies say `"The board insists that every vendor BE certified"` instead of `"IS certified"`, and why do careful speakers say `"I wish she WERE here"`? That special verb behavior is the Subjunctive Mood—signaling necessity, recommendation, or unreality rather than plain fact.',
    definition:
      'The subjunctive mood expresses demands, proposals, wishes, or counterfactual hypotheses rather than actual facts, appearing in English mainly as the mandative subjunctive (bare base verb `V1` / `be` after `that`) and the past subjunctive (`were` across all persons).',
    detailedEnglishExplanation:
      'English uses the subjunctive in three clear areas: (1) **MANDATIVE SUBJUNCTIVE (Bare V1 after `that`)**: Triggered by verbs/adjectives/nouns of **demand, suggestion, or necessity** (`demand, insist, propose, recommend, request, suggest, urge` + `essential, imperative, important, vital, crucial`). Drop `-s` and use bare `be` or `not + V1` (no `don’t/doesn’t`!) regardless of singular subject or past tense (`"The doctor recommended that he TAKE the dose daily"`; `"It is vital that the seal NOT BE broken"`). In British style, `"should + V1"` is a common alternative (`"insisted that he should take"`). (2) **PAST SUBJUNCTIVE (`were`)**: Used for unreal present wishes and comparisons after `if`, `wish`, `if only`, `as if / as though`, and `would rather` (`"He speaks as though he WERE the director"`). (3) **FIXED FORMULAIC SUBJUNCTIVES**: Set phrases preserved from older English (`"Be that as it may"`, `"Come what may"`, `"Suffice it to say"`, `"Heaven forbid"`).',
    rulesAndStructures: [
      {
        ruleTitle: 'Mandative Subjunctive Formula',
        pattern: 'Demand/Advice Trigger + that + Subject + (not) + Base Verb (V1 / be)',
        explanation:
          'Never add `-s`, past `-ed`, or `do/does` inside a mandative subjunctive clause ("suggested that she *be*", NEVER *"is"* or *"was"*).',
        examples: [
          'The auditor insisted that the report be submitted before noon.',
          'It is imperative that no data leave the secure server.',
        ],
      },
      {
        ruleTitle: 'Unreal Past Subjunctive ("were" & "wish / would rather")',
        pattern: 'wish / if only / as if + S + were / V2 (now) | had V3 (past regret)  |  would rather + S + V2',
        explanation:
          'Note that `insist / suggest` carry two meanings: reporting a FACT takes normal tense (`"He insisted that he WAS innocent"`), whereas demanding an ACTION takes bare subjunctive (`"He insisted that the gate BE locked"`).',
        examples: [
          'I wish the train station were closer to our office.',
          'I’d rather you didn’t share the draft externally yet.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Everyday `"If I were..."`, `"I wish I were/had..."`, and `"suggest/recommend that + V1"`.',
        explanation:
          'Notice two simple patterns: (1) After `"I wish..."` for right now, step the verb to past (`"I wish I had more time"`, `"I wish it were warmer"`). (2) After `"It’s important that..."`, use plain `be` (`"It’s important that everyone be on time"`).',
        keyRules: [
          'After `wish` (now), use `were` or past simple (`"I wish he lived closer"`).',
          'After `It is important that...`, use plain `be` or plain V1 (`"be ready"`, `"arrive"`).',
        ],
        examples: [
          'I wish today were Friday!',
          'The coach suggested that Liam rest his knee.',
        ],
      },
      Intermediate: {
        focus: 'Negative mandative subjunctives (`that she not go`), passive subjunctives (`that it be checked`), and `"I’d rather you + V2"`.',
        explanation:
          'To make a formal recommendation negative, NEVER put `"doesn’t"` or `"didn’t"`—just put `"not"` directly before the plain verb (`"They requested that attendees NOT record the session"`). And when preferring what SOMEONE ELSE does now/next, follow `"I’d rather + Subject"` with Past Simple (`"I’d rather you came tomorrow"`).',
        keyRules: [
          'Negative subjunctive: `that + Subject + NOT + V1` (no `don’t/doesn’t`).',
          '`would rather + same subject + V1` ("I’d rather stay"), yet `would rather + different subject + V2` ("I’d rather you stayed").',
        ],
        examples: [
          'Management requested that laptops not be left unattended.',
          'Would you rather I drove tonight?',
        ],
      },
      Advanced: {
        focus: 'Fact vs Demand contrast with `insist` / `suggest`, `"It’s high time..."`, and fixed C2 formulaic phrases.',
        explanation:
          'Compare `insist` meanings carefully: `"Witnesses insisted that the traffic light WAS green"` (claiming a FACT -> normal indicative `was`) vs `"Engineers insisted that the light BE replaced"` (demanding an ACTION -> subjunctive `be`)! Likewise `"It’s (high/about) time we started"` always takes Past Simple `V2` (not `start` or `should`) to urge prompt action.',
        keyRules: [
          'Distinguish indicative fact (`insisted that he had paid`) from mandative demand (`insisted that he pay`).',
          'Pair `"It is high time..."` with Past Simple (`"It’s high time the city upgraded the signal"`).',
        ],
        examples: [
          'Suffice it to say that the pilot exceeded every safety benchmark.',
          'Be that as it may, the committee still requested that the audit proceed.',
        ],
      },
    },
    examples: [
      'insisted that he be present',
      'recommended that she not sign',
      'It is vital that everyone attend',
      'as though it were real',
      'Suffice it to say',
    ],
    exampleSentences: [
      {
        english: 'The safety board recommended that every vessel carry two emergency beacons.',
        usageContext: 'Mandative subjunctive using base "carry" (no "-s") after singular "every vessel"',
        highlightFocus: 'that every vessel carry',
        whyCorrect: 'Drops third-person singular "-s" cleanly to signal formal policy recommendation.',
      },
      {
        english: 'It is essential that confidential client records not be stored on personal drives.',
        usageContext: 'Negative passive mandative subjunctive (`not be + V3`)',
        highlightFocus: 'not be stored',
        whyCorrect: 'Places bare "not" before base passive "be stored" without auxiliary "do".',
      },
      {
        english: 'Elena handled the live broadcast as though she were a twenty-year veteran.',
        usageContext: 'Past subjunctive "were" inside an "as though" comparison',
        highlightFocus: 'as though she were',
        whyCorrect: 'Uses unreal singular "were" cleanly for a contrary-to-fact comparison.',
      },
    ],
    realLifeUsage: [
      'Drafting formal legal policies, committee motions, and academic recommendations ("We propose that the deadline be extended").',
      'Using nuanced polite requests (`"I’d rather you waited"`) and idioms (`"Come what may"`).',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: '`insist` + Fact (Indicative) vs `insist` + Demand (Subjunctive)',
        differenceSummary:
          'When claiming something IS true, use normal tense; when demanding something HAPPEN, use bare subjunctive V1/`be`.',
        contrastExampleA: 'Fact: She insisted that the signature was genuine. (indicative)',
        contrastExampleB: 'Demand: She insisted that a notary verify the signature. (subjunctive)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'The principal demanded that every student wears a badge.',
        correct: 'The principal demanded that every student wear a badge.',
        why: 'Mandative subjunctive drops third-person "-s" ("wear", not "wears").',
      },
      {
        incorrect: 'They requested that guests do not bring flash cameras.',
        correct: 'They requested that guests not bring flash cameras.',
        why: 'Formal negative subjunctive places "not" directly before base V1 ("not bring") without "do".',
      },
      {
        incorrect: 'It is high time the city repairs that wooden footbridge.',
        correct: 'It is high time the city repaired that wooden footbridge.',
        why: '"It is high time + Subject..." takes a past-subjunctive verb (`repaired`), not present `repairs`.',
      },
    ],
    guidedPractice: [
      {
        id: 'm20_t01_gp1',
        instruction: 'Pattern: ...advised that Maya not sign... — Hint: Drop `"shouldn’t"` and place `"not"` directly before `"sign"`.',
        prompt: 'Rewrite formally in the mandative subjunctive: `"The lawyer advised that Maya shouldn’t sign before reading."`',
        modelAnswer: 'The lawyer advised that Maya not sign before reading.',
      },
      {
        id: 'm20_t01_gp2',
        instruction: 'Pattern: I’d rather you + sent... — Hint: After `"would rather + different person"`, use Past Simple.',
        prompt: 'Complete using Past Subjunctive: `"I’d rather you ___ (send) the invoice tomorrow instead of today."`',
        modelAnswer: 'I’d rather you sent the invoice tomorrow instead of today.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm20_t01_ex01',
        type: 'multiple_choice',
        prompt: 'Which sentence uses the formal mandative subjunctive accurately?',
        options: [
          'It is crucial that the lab stays sealed overnight.',
          'The director proposed that a third reviewer is appointed.',
          'The regulations require that every applicant submit two references.',
          'We suggested that he doesn’t travel during the storm.',
        ],
        correctAnswer: 'The regulations require that every applicant submit two references.',
        hint: 'Look for bare base verb (`submit`, no `-s`) after `require that`.',
        explanation: 'Singular `"every applicant"` takes bare subjunctive `"submit"` cleanly after `"require that"`.',
      },
      {
        id: 'm20_t01_ex02',
        type: 'fill_in_blank',
        prompt: 'Complete the negative formal policy: "Management asked that private passwords ___ shared across teams." (three words)',
        correctAnswer: 'not be',
        acceptableAnswers: ['not be'],
        hint: 'Negative passive mandative subjunctive before V3 `"shared"`.',
        explanation: '`"not be"` + V3 (`shared`) forms the formal negative passive subjunctive.',
      },
      {
        id: 'm20_t01_ex03',
        type: 'identify_form',
        prompt: 'Is `insist` expressing a FACT claim or a DEMAND/SUBJUNCTIVE in `"The auditor insisted that the receipts be archived for seven years"`?',
        options: ['Fact claim (indicative)', 'Demand / Policy (subjunctive)'],
        correctAnswer: 'Demand / Policy (subjunctive)',
        hint: 'Notice bare `"be archived"` instead of `"were archived"`.',
        explanation: 'Bare `"be archived"` marks a policy requirement rather than a statement about past reality.',
      },
    ],
    quiz: [
      {
        id: 'm20_t01_q01',
        question: 'Which sentence expresses `"I’d prefer it if he stayed longer"` accurately?',
        options: [
          'I’d rather he stays longer.',
          'I’d rather he stayed longer.',
          'I’d rather him to stay longer.',
          'I’d rather he will stay longer.',
        ],
        correctIndex: 1,
        explanation: '`"would rather + another subject"` requires Past Simple (`stayed`) for present/future preference.',
      },
      {
        id: 'm20_t01_q02',
        question: 'Which fixed phrase preserves the traditional subjunctive mood?',
        options: [
          'As far as it goes',
          'Be that as it may',
          'In the long run',
          'By and large',
        ],
        correctIndex: 1,
        explanation: '`"Be that as it may"` (= even if that is true) retains fronted bare subjunctive `"Be"`.',
      },
    ],
    summary:
      'Use bare base V1/`be` (and `not + V1`) after `that` for demands and recommendations, use `were`/past-subjunctive for `wish`, `as if`, `would rather + person`, and `high time`, and recognize set phrases like `Be that as it may`.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m20_t02',
    title: 'Ellipsis and Substitution',
    difficultyLevel: 'Advanced',
    cefrReference: 'C1-C2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Avoid clumsy repetition cleanly using grammatical ellipsis (deliberate omission) and substitution (`one/ones, do so, so/not`).',
      'Choose accurately between `one/ones` (countable nouns) vs `that/those` (formal comparisons & uncountable/demonstrative reference).',
      'Apply `do so`, `if so / if not`, and infinitive `to` ellipsis without leaving broken structures.',
    ],
    introduction:
      'Compare `"We checked the blue folder, and Maya checked the red folder"` with `"We checked the blue folder, and Maya the red one."` Fluent English rarely repeats identical words twice—it deletes predictable pieces (ellipsis) or swaps in tiny stand-ins like `one`, `so`, `do so`, and `those` (substitution).',
    definition:
      'Ellipsis is the intentional omission of recoverable words already clear from context ("She can play cello, and he can [play cello] too"), while substitution replaces a repeated noun, verb phrase, or clause with a pro-form such as `one/ones`, `that/those`, `do so`, or `so/not`.',
    detailedEnglishExplanation:
      'Master four high-leverage tools for concise prose: (1) **NOUN SUBSTITUTION (`one / ones` vs `that / those`)**: Replace singular/plural countable nouns with `one/ones` (`"I’ll take the smaller suitcase, not the heavy one"`). NEVER use `one` for uncountable nouns (*"cold water and warm one"* is wrong—repeat `"water"` or drop `"one"`!). In formal comparisons, replace `the + noun` before `of/in/with` using **`that / those`** (`"The climate of Lisbon is milder than THAT of Zurich"`; `"Our results match THOSE of earlier trials"`). (2) **CLAUSE SUBSTITUTION (`so / not`, `if so / if not`)**: Replace an entire `that`-clause after `think, hope, suppose, believe, expect, seem` with `so` (`"Will it clear up? — It seems so"`) or `not` (`"If so, we hike; if not, we stay in"`). (3) **VERB PHRASE SUBSTITUTION (`do so / do it / do that`)**: In formal writing, `do so` cleanly replaces a repeated action phrase (`"Anyone wishing to leave early may do so"`). (4) **AUXILIARY & TO-INFINITIVE ELLIPSIS**: Stop directly on the first auxiliary (`"Has Sam left? — He must have."`) or directly on `"to"` (`"Did you lock it? — I forgot to."`).',
    rulesAndStructures: [
      {
        ruleTitle: 'Comparison Substitution (`that of` / `those of`)',
        pattern: 'Singular/Uncountable: ... that of + Noun  |  Plural: ... those of + Noun',
        explanation:
          'Never compare an attribute directly to a whole object (*"The price of gold is higher than silver"* -> `than THAT of silver`).',
        examples: [
          'The battery life of Model B exceeds that of Model A.',
          'The responsibilities of senior mentors differ from those of interns.',
        ],
      },
      {
        ruleTitle: 'Auxiliary, Infinitive `to`, and `do so` Compression',
        pattern: 'Modal/Aux Ellipsis: Aux (+ have/be)  |  Infinitive Ellipsis: want/plan/mean + to  |  Formal Action: do so',
        explanation:
          'Never drop the trailing `"to"` in `"I’d love to"` or keep an unwanted main verb after `"do so"`.',
        examples: [
          'You don’t have to stay unless you want to.',
          'She asked me to sign the petition, so I did so immediately.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Countable `one / ones`, `I’d love to`, and short `I think so / I hope not`.',
        explanation:
          'Instead of saying `"this red shirt and that blue shirt"`, just say `"that blue ONE"`! For plural things (`shoes, bags`), use `"ONES"` (`"these leather ones"`).',
        keyRules: [
          'Singular countable -> `one`; plural countable -> `ones`.',
          'Never use `one` for uncountables like `milk, advice, money` (*"good advice and bad one"* -> *"bad advice"*).',
        ],
        examples: [
          'Which mug is yours? — The green one on the left.',
          'Would you like to join us? — Yes, I’d love to!',
        ],
      },
      Intermediate: {
        focus: '`If so / if not`, `do so`, and `same/different` ellipsis in coordinated clauses.',
        explanation:
          'Start conditional follow-ups crisply with `"If so"` (= if that is true) or `"If not"` (= if that isn’t true): `"Have you packed your charger? If not, borrow mine."` Also trim identical verbs in paired clauses (`"Elena ordered espresso, and Leo [ordered] green tea"`).',
        keyRules: [
          'Use `If so` / `If not` to connect instructions cleanly without repeating whole clauses.',
          'Keep `do so` for voluntary actions (`"You may do so"`), not involuntary states (*"He fell asleep and did so quickly"*).',
        ],
        examples: [
          'Did the courier leave a slip? If so, send me a photo.',
          'Liam plays violin, and his sister [plays] viola.',
        ],
      },
      Advanced: {
        focus: 'Formal comparative `that of / those of`, modal auxiliary stacking in ellipsis (`"He should have"`), and preventing illogical ellipsis mismatches.',
        explanation:
          'When comparing two things in academic essays, parallel comparison requires `that of` (singular/uncountable) or `those of` (plural): `"Boston’s transit network predates THAT of Atlanta."` Also check **gapped ellipsis**: only omit repeated auxiliaries/verbs when voice and number MATCH (`"The windows were washed and the floor [was] mopped"` works smoothly ONLY if `was` is kept when numbers clash: `"The windows were washed and the floor WAS mopped"`, NEVER *"and the floor mopped"*!).',
        keyRules: [
          'Always write `that of` / `those of` in academic comparisons so you never compare a feature to a city or person directly.',
          'Keep the auxiliary whenever singular/plural (`was/were`) or active/passive changes across coordinated clauses.',
        ],
        examples: [
          'The thermal conductivity of copper far surpasses that of stainless steel.',
          'Two proposals were approved, while a third was—unsurprisingly—tabled.',
        ],
      },
    },
    examples: [
      'the blue one / the older ones',
      'exceeds that of Model A',
      'If so / If not',
      'happy to do so',
      'I meant to',
    ],
    exampleSentences: [
      {
        english: 'The population density of Tokyo greatly exceeds that of Oslo.',
        usageContext: 'Formal singular substitution ("that of") avoiding clumsy noun repetition and false comparison',
        highlightFocus: 'that of Oslo',
        whyCorrect: '"That" cleanly replaces "the population density", making an apples-to-apples comparison.',
      },
      {
        english: 'Employees wishing to work remotely on Fridays may do so with manager approval.',
        usageContext: 'Formal verb-phrase substitution ("do so") replacing "work remotely on Fridays"',
        highlightFocus: 'may do so',
        whyCorrect: '"Do so" compresses the voluntary action smoothly in formal policy style.',
      },
      {
        english: 'Have you backed up your files yet? If not, pause the installer now.',
        usageContext: 'Clause substitution ("If not") standing in for "If you have not backed up your files yet"',
        highlightFocus: 'If not,',
        whyCorrect: '"If not" bridges the Yes/No question to the imperative without tedious repetition.',
      },
    ],
    realLifeUsage: [
      'Making academic data comparisons razor-sharp (`"Results from Site B mirror those from Site A"`).',
      'Writing brisk instructions, product copy, and workplace emails (`"If so, click Confirm"`).',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: '`one / ones` vs `that / those`',
        differenceSummary:
          '`One / ones` substitutes informally for countable nouns (`a smaller one`, `new ones`); `that / those` substitutes formally before `of/in`-phrases for both countable and uncountable nouns (`that of steel`).',
        contrastExampleA: 'Casual: My old boots leaked, so I bought waterproof ones.',
        contrastExampleB: 'Formal: The durability of leather boots rivals that of synthetic hikers.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'The speed of fiber broadband is much faster than older cables.',
        correct: 'The speed of fiber broadband is much faster than that of older cables.',
        why: 'Never compare `"speed"` directly to `"cables"`—insert `"that of"` to compare speed to speed.',
      },
      {
        incorrect: 'I prefer fresh bread to stale one.',
        correct: 'I prefer fresh bread to stale bread.',
        why: '"Bread" is uncountable, so it cannot be replaced with `"one"`.',
      },
      {
        incorrect: 'Did you remember to lock the side door? — Sorry, I forgot!',
        correct: 'Did you remember to lock the side door? — Sorry, I forgot to!',
        why: 'When eliding a to-infinitive action (`to lock`), keep trailing `"to"` (`"forgot to"`), or drop it completely only when meaning `"forgot the whole fact"`.',
      },
    ],
    guidedPractice: [
      {
        id: 'm20_t02_gp1',
        instruction: 'Pattern: ...resemble those of a mild cold. — Hint: Plural `"symptoms"` matches plural `"those of"`.',
        prompt: 'Fix the illogical comparison using `that of` or `those of`: `"The symptoms of seasonal allergies resemble a mild cold."`',
        modelAnswer: 'The symptoms of seasonal allergies resemble those of a mild cold.',
      },
      {
        id: 'm20_t02_gp2',
        instruction: 'Pattern: ...even though she had hoped to. — Hint: Stop cleanly on infinitive `"to"`.',
        prompt: 'Shorten using `do so` or `to`: `"She didn’t attend the ceremony, even though she had hoped to attend the ceremony."`',
        modelAnswer: 'She didn’t attend the ceremony, even though she had hoped to.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm20_t02_ex01',
        type: 'multiple_choice',
        prompt: 'Which sentence uses ellipsis or substitution CORRECTLY?',
        options: [
          'The wing span of an albatross is wider than an eagle.',
          'We need hot water now rather than cold one.',
          'The safety standards of aviation surpass those of maritime shipping.',
          'Would you like to join? — Yes, I’d love!',
        ],
        correctAnswer: 'The safety standards of aviation surpass those of maritime shipping.',
        hint: 'Check uncountable *"one"*, missing `"to"` after `"love"`, and parallel comparison.',
        explanation: 'Plural `"those of"` accurately substitutes for `"the safety standards of"`.',
      },
      {
        id: 'm20_t02_ex02',
        type: 'fill_in_blank',
        prompt: 'Complete cleanly without repeating the clause: "Does everyone already have a name badge? ___ , please collect one at Desk B." (two words)',
        correctAnswer: 'If not',
        acceptableAnswers: ['If not', 'if not'],
        hint: 'Negative clause substitute meaning `"If everyone does NOT already have one"`.',
        explanation: '`"If not"` cleanly substitutes for the negative condition.',
      },
      {
        id: 'm20_t02_ex03',
        type: 'sentence_correction',
        prompt: 'Shorten cleanly using `"do so"`: `"Students who wish to retake the quiz may retake the quiz on Friday."`',
        correctAnswer: 'Students who wish to retake the quiz may do so on Friday.',
        acceptableAnswers: [
          'Students who wish to retake the quiz may do so on Friday.',
          'Students who wish to may do so on Friday.',
        ],
        hint: 'Replace the second `"retake the quiz"` with `"do so"`.',
        explanation: '`"may do so"` eliminates clunky repetition while keeping formal tone.',
      },
    ],
    quiz: [
      {
        id: 'm20_t02_q01',
        question: 'Why is *"The salaries of engineers exceed nurses"* flawed in formal writing?',
        options: [
          'Because "salaries" cannot be plural',
          'It compares "salaries" to "nurses" (people) instead of `"those of nurses"`',
          'Because "exceed" requires "than"',
          'Because "nurses" needs an apostrophe',
        ],
        correctIndex: 1,
        explanation: 'Insert `"those of"` (or `"nurses’"`) to keep the comparison parallel between salaries and salaries.',
      },
      {
        id: 'm20_t02_q02',
        question: 'Which noun CANNOT be replaced by `"one"`?',
        options: ['a blue suitcase', 'a steep trail', 'fresh orange juice', 'a quiet café'],
        correctIndex: 2,
        explanation: 'Uncountable nouns like `"juice"` cannot take `"one"`.',
      },
    ],
    summary:
      'Prevent repetition cleanly with countable `one/ones`, comparative `that of / those of`, clause stand-ins `so / not / if not`, action pro-form `do so`, and auxiliary/`to` ellipsis.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m20_t03',
    title: 'Discourse Markers and Connectors',
    difficultyLevel: 'Advanced',
    cefrReference: 'C1-C2',
    estimatedStudyTimeMinutes: 15,
    learningObjectives: [
      'Select precise discourse markers for addition, contrast, concession, cause/result, sequencing, and reformulation.',
      'Punctuate conjunctive adverbs (`however, nevertheless, consequently, furthermore`) accurately vs conjunctions (`although, whereas`) and prepositions (`despite`).',
      'Avoid overstuffing every sentence with mechanical `"Firstly... Moreover... Consequently..."` transitions.',
    ],
    introduction:
      'Think of discourse markers as road signs for your reader: `"Wait—here comes a surprise"` (`nevertheless`), `"Look at the exact opposite"` (`conversely`), or `"Here is what that means in plain words"` (`namely / in other words`). Using the right marker—with the right punctuation—guides readers effortlessly through complex arguments.',
    definition:
      'Discourse markers (linking adverbs, prepositional phrases, and conversational signposts) signal logical, rhetorical, or conversational relationships between sentences and paragraphs—such as addition, concession, contrast, consequence, exemplification, and topic shift.',
    detailedEnglishExplanation:
      'Choose discourse markers by BOTH **logical job** and **grammatical frame**: (1) **CONCESSION & CONTRAST**: `However / Nevertheless / Nonetheless` (admits A, yet asserts surprising B); `Conversely / On the other hand / By contrast` (compares two opposing sides). PUNCTUATION RULE: When linking two independent sentences, NEVER use a bare comma before them (*"It rained, however we went"* = comma splice!)—use a period or semicolon (`It rained; however, we went`). (2) **ADDITION & REINFORCEMENT**: `Furthermore / Moreover / In addition` (formal essay building), `Not only ... but also`. (3) **CAUSE & CONSEQUENCE**: `Therefore / Consequently / Thus / Accordingly` (result); `Owing to / Due to` (prepositional cause + noun). (4) **REFORMULATION & EXAMPLE**: `Namely` (exact list), `That is (to say) / In other words` (clarification), `For instance / Specifically` (example). (5) **CONVERSATIONAL MARKERS**: `Actually` (gentle correction, NOT "currently"!), `By the way` (topic shift), `Anyway` (resuming main point).',
    rulesAndStructures: [
      {
        ruleTitle: 'Three Grammatical Frames for Linking Words',
        pattern: 'Adverb (IC; however, IC.)  |  Conjunction (Although S+V, S+V.)  |  Preposition (Despite Noun/V-ing, S+V.)',
        explanation:
          'Never confuse a sentence adverb (`however, therefore, moreover`) with a conjunction (`although, because`) or preposition (`despite, due to`).',
        examples: [
          'Adverb: Demand surged; consequently, delivery times doubled.',
          'Preposition: Owing to surging demand, delivery times doubled.',
        ],
      },
      {
        ruleTitle: 'Precision Contrast: "Nevertheless" vs "By contrast" vs "Meanwhile"',
        pattern: 'Nevertheless = unexpected survival of B despite A  |  By contrast = direct comparison  |  Meanwhile = simultaneous/other side',
        explanation:
          'Pick the marker matching the exact relationship—don’t treat every contrast word as interchangeable.',
        examples: [
          'The storm damaged three piers; nevertheless, ferries resumed by noon.',
          'Northern valleys stayed dry; by contrast, coastal towns saw record rain.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Everyday signposts: `however`, `therefore`, `for example`, `in addition`, `actually`, `by the way`.',
        explanation:
          'Watch `"actually"` carefully! In English, `"actually"` corrects a guess politely or shares a surprising truth (`"He looks young, but he’s actually forty!"`)—it does NOT mean `"right now"` (that’s `"currently"`).',
        keyRules: [
          'Put a comma after opening markers (`"However, ..."`, `"For example, ..."`).',
          '`actually` = in fact/surprisingly; `currently` = right now.',
        ],
        examples: [
          'I thought the café was closed; actually, it’s open until ten.',
          'The museum is free on Tuesdays. In addition, students get half-price audio guides.',
        ],
      },
      Intermediate: {
        focus: 'Semicolon discipline before `however / therefore / moreover`, and `despite` vs `nevertheless`.',
        explanation:
          'Remember: `"nevertheless"` and `"however"` stand in a NEW clause with `;` or `.` (`"The pass was steep; nevertheless, everyone reached the summit"`), while `"despite"` attaches directly to a NOUN (`"Despite the steep pass, everyone reached the summit"`). Note `"due to"` traditionally modifies nouns (`"The delay was due to fog"`), whereas `"because of / owing to"` cleanly modifies whole verb clauses.',
        keyRules: [
          'Between two independent sentences: `; however,` or `. However,`—never `, however,`.',
          'Use `namely` to list ALL exact items; `for instance` to give ONE/SOME examples.',
        ],
        examples: [
          'Two departments led the growth—namely, Engineering and Cloud Support.',
          'Budget cuts slowed hiring; nevertheless, output rose by twelve percent.',
        ],
      },
      Advanced: {
        focus: 'Subtle mid-position placement (`"was, however, delayed"`), `that said / albeit`, and avoiding robotic over-signposting.',
        explanation:
          'Fluent C1–C2 prose often tucks `however` or `therefore` right inside the clause after the subject or first verb for smooth emphasis (`"The second trial, however, produced mixed data"`) rather than starting every sentence identically. Learn compact concessives too: **`albeit`** introduces a brief qualifying phrase without a finite verb (`"progress was steady, albeit slow"`). And never force a mechanical marker onto every sentence when pronoun reference or logic already connects sentences smoothly!',
        keyRules: [
          'Vary placement (`"The team, however, persisted"`) instead of chaining `"Moreover... Furthermore... Consequently..."` mechanically.',
          'Use `albeit + adjective/PP` for sleek inline concession ("a small, albeit crucial, change").',
        ],
        examples: [
          'The prototype ran cleanly—albeit slightly louder than ideal—throughout the endurance test.',
          'Initial trials looked promising; the follow-up study, however, revealed calibration drift.',
        ],
      },
    },
    examples: [
      '; nevertheless,',
      '; consequently,',
      'by contrast,',
      'namely,',
      'albeit slow',
      'in other words,',
    ],
    exampleSentences: [
      {
        english: 'Battery range improved dramatically; nevertheless, charging speeds still lagged behind rivals.',
        usageContext: 'Concessive adverb "nevertheless" punctuated cleanly with semicolon + comma',
        highlightFocus: '; nevertheless,',
        whyCorrect: 'Signals unexpected shortcoming despite improvement while avoiding a comma splice.',
      },
      {
        english: 'Three coastal towns—namely, Bergen, Ålesund, and Tromsø—recorded record rainfall.',
        usageContext: '"Namely" introducing the exact complete list of three items',
        highlightFocus: '—namely,',
        whyCorrect: 'Unlike "such as", "namely" accurately precedes the full named set.',
      },
      {
        english: 'The restoration was completed on time, albeit slightly over the original estimate.',
        usageContext: 'Compact inline concession using "albeit + prepositional phrase"',
        highlightFocus: ', albeit slightly over',
        whyCorrect: '"Albeit" attaches a non-verbal qualification smoothly without needing a full clause.',
      },
    ],
    realLifeUsage: [
      'Structuring persuasive essays, executive memos, and technical comparisons with effortless transitions.',
      'Navigating real conversations politely ("Actually, the stop is one block further"; "Anyway, back to Friday’s plan").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: '`namely` (Complete Specification) vs `for example / such as` (Sample)',
        differenceSummary:
          'Use `namely` when listing ALL specific items you just referenced; use `for instance / such as` when picking only illustrative examples from a larger set.',
        contrastExampleA: 'Two factors drove the delay—namely, customs clearance and port fog. (all 2)',
        contrastExampleB: 'Several factors drove the delay, such as customs clearance and port fog. (samples)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'The prototype passed drop tests, however it overheated under sustained load.',
        correct: 'The prototype passed drop tests; however, it overheated under sustained load.',
        why: 'Put a semicolon (or period) before `"however"` joining two independent sentences, plus a comma after it.',
      },
      {
        incorrect: 'He looks like a visitor, actually he has worked here for ten years.',
        correct: 'He looks like a visitor; actually, he has worked here for ten years.',
        why: 'Avoid comma splices around `"actually"`, and remember `"actually"` means "in fact", not "currently".',
      },
      {
        incorrect: 'The café offers five vegan pastries, namely croissants.',
        correct: 'The café offers five vegan pastries, such as croissants.',
        why: 'Do not use `"namely"` before only one item out of five—use `"such as"` or `"for example"`.',
      },
    ],
    guidedPractice: [
      {
        id: 'm20_t03_gp1',
        instruction: 'Pattern: ...capacity; by contrast, south stations... — Hint: Use a semicolon + `"by contrast"` / `"conversely"` + comma.',
        prompt: 'Fix the punctuation and choose a sharper contrast marker: `"North stations doubled capacity, however south stations stayed tiny."`',
        modelAnswer: 'North stations doubled capacity; by contrast, south stations stayed tiny.',
      },
      {
        id: 'm20_t03_gp2',
        instruction: 'Pattern: The explanation was helpful, albeit brief. — Hint: Drop `"even though it was"` and keep just `"albeit + adjective"`.',
        prompt: 'Insert `"albeit"` concisely: `"The explanation was helpful, even though it was brief."`',
        modelAnswer: 'The explanation was helpful, albeit brief.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm20_t03_ex01',
        type: 'multiple_choice',
        prompt: 'Which sentence punctuates and selects its discourse marker ACCURATELY?',
        options: [
          'The ferry broke down, consequently we took the coastal bus.',
          'Two cities—for instance, Prague and Vienna—hosted the twin finales.',
          'Solar panels dropped in price; nevertheless, grid storage remained costly.',
          'Actually we are testing the beta version right now (meaning "currently").',
        ],
        correctAnswer: 'Solar panels dropped in price; nevertheless, grid storage remained costly.',
        hint: 'Check semicolon before conjunctive adverbs, `"namely"` vs `"for instance"` for exact count `"Two"`, and `"currently"`.',
        explanation: 'Semicolon + `"nevertheless"` + comma cleanly joins two independent clauses in concessive contrast.',
      },
      {
        id: 'm20_t03_ex02',
        type: 'fill_in_blank',
        prompt: 'Choose `namely` or `such as`: "She speaks four languages—___, Mandarin, English, French, and Spanish."',
        correctAnswer: 'namely',
        acceptableAnswers: ['namely'],
        hint: 'All four languages are named completely.',
        explanation: 'When specifying the complete exact set of four items, use `"namely"`.',
      },
      {
        id: 'm20_t03_ex03',
        type: 'sentence_correction',
        prompt: 'Fix the comma splice: `"The team missed Tuesday’s deadline, therefore we rescheduled the demo."`',
        correctAnswer: 'The team missed Tuesday’s deadline; therefore, we rescheduled the demo.',
        acceptableAnswers: [
          'The team missed Tuesday’s deadline; therefore, we rescheduled the demo.',
          'The team missed Tuesday’s deadline. Therefore, we rescheduled the demo.',
        ],
        hint: 'Place `;` (or `.`) before `therefore` and `,` after it.',
        explanation: 'Separating the two independent clauses with `;` prevents a comma splice.',
      },
    ],
    quiz: [
      {
        id: 'm20_t03_q01',
        question: 'What does `"actually"` express in `"I expected the hike to take four hours, yet it actually took two"`?',
        options: [
          'At the current moment',
          'In reality / surprisingly contrary to expectation',
          'As a direct consequence',
          'To change the topic',
        ],
        correctIndex: 1,
        explanation: '"Actually" marks fact vs expectation ("in reality"), NOT "currently".',
      },
      {
        id: 'm20_t03_q02',
        question: 'Which marker compresses a qualifying adjective without requiring a full verb clause (`"a promising, ___ risky, venture"`)?',
        options: ['although', 'whereas', 'albeit', 'however'],
        correctIndex: 2,
        explanation: '"Albeit" takes a brief phrase or adjective directly (`"albeit risky"`) without a verb.',
      },
    ],
    summary:
      'Match discourse markers to exact logic (`nevertheless` vs `by contrast`, `namely` vs `such as`, `actually` vs `currently`, inline `albeit`), and separate independent clauses around conjunctive adverbs with semicolons or periods.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m20_t04',
    title: 'Hedging and Cautious Language',
    difficultyLevel: 'Advanced',
    cefrReference: 'C1-C2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Use modal verbs, hedging verbs, adverbs, and quantifiers to make balanced, defensible claims in academic and professional writing.',
      'Soften blunt assertions (`"proves"`, `"always"`, `"everybody"`) into credible, nuanced statements (`"suggests"`, `"tends to"`, `"in many cases"`).',
      'Avoid excessive double-hedging that makes prose sound timid or evasive (`"might possibly perhaps suggest"`).',
    ],
    introduction:
      'Compare `"Remote work destroys team culture"` with `"Prolonged remote work may weaken informal mentoring unless teams build intentional check-ins."` The second claim is far harder to refute—not because it is weak, but because it uses **hedging**: the precision toolkit of researchers, analysts, and diplomats.',
    definition:
      'Hedging (cautious language) uses epistemic modals (`may, might, could`), tentative reporting verbs (`suggest, appear, tend to`), probability adverbs (`likely, largely, generally`), and qualifying quantifiers (`many, often`) to calibrate claim certainty accurately to available evidence.',
    detailedEnglishExplanation:
      'Academic, scientific, and executive writing relies on FOUR clean hedging instruments: (1) **EPISTEMIC MODALS**: `may, might, could` (`"Sleep deprivation can impair memory recall"` rather than `"always destroys"`). (2) **CAUTIOUS VERBS**: `appear to, seem to, tend to, suggest, indicate` (`"Early trials indicate that the enzyme slows oxidation"` rather than `"proves once and for all"`). (3) **PROBABILITY ADVERBS & ADJECTIVES**: `likely, potentially, arguably, broadly, generally, plausible` (`"This shift is likely to raise urban transit demand"`). (4) **QUALIFYING QUANTIFIERS & FREQUENCY**: `many, most, a majority of, frequently, typically` instead of absolute `all, every, never, always`. **ONE CRITICAL WARNING**: Use ONE or TWO clean hedges per claim—NEVER stack four hedges into timid mush (*"It might possibly seem perhaps to somewhat suggest..."*)!',
    rulesAndStructures: [
      {
        ruleTitle: 'The Four Hedging Toolkits',
        pattern: 'Modals (may/might/can)  |  Verbs (tend to/suggest/appear)  |  Adverbs (likely/largely)  |  Quantifiers (many/often)',
        explanation:
          'Swap sweeping absolutes (`all, never, proves, always`) for evidence-calibrated qualifiers (`many, rarely, suggests, often`).',
        examples: [
          'Sweeping: Social media causes anxiety in every teenager.',
          'Hedged: Heavy social media use appears to correlate with higher anxiety in many adolescents.',
        ],
      },
      {
        ruleTitle: 'Single-Hedge Precision (No Over-Hedging)',
        pattern: 'Subject + 1–2 Measured Qualifiers + Clear Claim',
        explanation:
          'Stacking three uncertainty words in a row signals zero confidence rather than scientific rigor.',
        examples: [
          'Over-hedged: It could perhaps maybe seem slightly possible that costs rise.',
          'Crisp hedge: Material costs may rise modestly over the next quarter.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Replacing `always / never / everybody` with `often / rarely / many people` and `might / can`.',
        explanation:
          'Whenever you feel tempted to write `"Everyone loves..."` or `"This always happens"`, pause! Real life usually has exceptions—use `"Many people enjoy..."` or `"This often happens"` instead.',
        keyRules: [
          'Swap `all / every` -> `many / most`; `always` -> `usually / often`.',
          'Use `may / might / can` for realistic possibilities.',
        ],
        examples: [
          'Unhedged: Skipping sleep makes everyone irritable.',
          'Hedged: Skipping sleep can make people feel irritable.',
        ],
      },
      Intermediate: {
        focus: 'Using `"tend to"`, `"appear to / seem to"`, and `"suggest / indicate"` in essays and reports.',
        explanation:
          '`"Tend to"` is an everyday workhorse for general patterns (`"Prices tend to dip in January"`), while `"suggest"` and `"indicate"` report data without overclaiming (`"The survey results suggest that commuters prefer express buses"`).',
        keyRules: [
          'Use `tend to + V1` for observable general patterns.',
          'Use `suggest / indicate` instead of `prove` for survey or correlation evidence.',
        ],
        examples: [
          'Older batteries tend to lose capacity in freezing weather.',
          'Initial customer feedback suggests that the new checkout flow is faster.',
        ],
      },
      Advanced: {
        focus: 'Impersonal hedging frames (`"It is plausible that..."`, `"Evidence points toward..."`), diplomatic disagreement, and calibrating certainty accurately.',
        explanation:
          'In high-level debate and peer review, hedging balances **epistemic precision** with **diplomatic tact**: `"While the model captures urban trends well, it appears to underestimate rural transit gaps."` Notice also modal nuance: **`can`** describes general recurring capability (`"Cold air can trigger migraines"`), whereas **`may/might`** describes single-case uncertainty (`"The storm may delay arrivals tonight"`). Avoid over-hedging obvious facts—never hedge verified measurements (`"Water appears to freeze near 0°C"` sounds absurd!).',
        keyRules: [
          'Never hedge undisputed facts/data—hedge only interpretations, causes, and forecasts.',
          'Pair concessive praise + hedged critique for diplomatic feedback (`"While strong on X, it may benefit from Y"`).',
        ],
        examples: [
          'The divergence may stem in part from differences in regional sampling methods.',
          'This design appears well suited to coastal climates, though long-term salt exposure warrants testing.',
        ],
      },
    },
    examples: [
      'tends to correlate with',
      'the findings suggest that',
      'may partly explain',
      'in many cases',
      'appears to indicate',
    ],
    exampleSentences: [
      {
        english: 'Early pilot metrics suggest that shorter onboarding videos improve completion rates.',
        usageContext: 'Balanced research claim using cautious verb "suggest" rather than absolute "prove"',
        highlightFocus: 'Early pilot metrics suggest',
        whyCorrect: 'Calibrates certainty fairly to preliminary ("pilot") evidence.',
      },
      {
        english: 'Urban heat islands tend to amplify nighttime temperatures during prolonged summer dry spells.',
        usageContext: 'Using "tend to" for a well-documented general pattern',
        highlightFocus: 'tend to amplify',
        whyCorrect: 'Accurately captures a recurring meteorological pattern without asserting 100% uniformity.',
      },
      {
        english: 'While the interface is intuitive, first-time users may benefit from brief inline tooltips.',
        usageContext: 'Diplomatic UX/workplace critique hedged softly with "may benefit from"',
        highlightFocus: 'may benefit from',
        whyCorrect: 'Offers actionable critique tactfully without sounding harsh or dogmatic.',
      },
    ],
    realLifeUsage: [
      'Writing academic IELTS/PTE Task 2 essays that avoid sweeping exaggerations.',
      'Delivering constructive feedback and financial/risk forecasts diplomatically.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Crisp Measured Hedge vs Over-Hedged Mush',
        differenceSummary:
          'One or two clear qualifiers earn trust; stacking three or four uncertainty words destroys authority.',
        contrastExampleA: 'Crisp: Seasonal demand is likely to peak in December.',
        contrastExampleB: 'Weak Mush: *It might perhaps seem somewhat likely that demand could possibly peak.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'This single survey proves that all shoppers hate self-checkout lanes.',
        correct: 'This survey suggests that many shoppers find self-checkout lanes frustrating.',
        why: 'Replace absolute `"proves"` and `"all"` with measured `"suggests"` and `"many"`.',
      },
      {
        incorrect: 'It might perhaps be somewhat possible that delays could occur.',
        correct: 'Minor delays may occur.',
        why: 'Remove stacked redundant hedges (`might + perhaps + somewhat + possible + could`); keep one clean modal (`may`).',
      },
      {
        incorrect: 'Water appears to possibly boil around 100°C at sea level.',
        correct: 'Water boils at 100°C at sea level.',
        why: 'Never hedge settled, verified physical constants.',
      },
    ],
    guidedPractice: [
      {
        id: 'm20_t04_gp1',
        instruction: 'Pattern: Bilingual education may / appears to / can support... — Hint: Replace `"guarantees"` and `"every"` with cautious verbs and quantifiers.',
        prompt: 'Hedge this sweeping claim responsibly: `"Bilingual education guarantees higher math scores for every child."`',
        modelAnswer: 'Bilingual education appears to support stronger problem-solving skills in many learners.',
      },
      {
        id: 'm20_t04_gp2',
        instruction: 'Pattern: The bus is likely to / may arrive late. — Hint: Keep just ONE probability marker.',
        prompt: 'Trim the over-hedged sentence into one crisp claim: `"It seems maybe somewhat likely that the bus might probably arrive late."`',
        modelAnswer: 'The bus is likely to arrive late.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm20_t04_ex01',
        type: 'multiple_choice',
        prompt: 'Which sentence demonstrates effective, balanced academic hedging?',
        options: [
          'Every single commuter hates bus transfers without exception.',
          'It might possibly perhaps seem slightly true that delays affect commuters.',
          'Unreliable transfers tend to discourage commuters from switching to public transit.',
          'Paris appears to probably be located in France.',
        ],
        correctAnswer: 'Unreliable transfers tend to discourage commuters from switching to public transit.',
        hint: 'Avoid absolutes (`Every single`), stacked hedges, and hedging settled geographic facts.',
        explanation: '`"tend to discourage"` expresses a credible, evidence-friendly generalization cleanly.',
      },
      {
        id: 'm20_t04_ex02',
        type: 'fill_in_blank',
        prompt: 'Replace `"proves"` with a measured reporting verb: "The preliminary data ___ that early intervention lowers costs."',
        correctAnswer: 'suggests',
        acceptableAnswers: ['suggests', 'indicates', 'implies'],
        hint: 'Singular verb (`data` here treated singular) meaning "points toward without claiming 100% proof".',
        explanation: '`"suggests"` or `"indicates"` fits preliminary findings accurately.',
      },
      {
        id: 'm20_t04_ex03',
        type: 'sentence_correction',
        prompt: 'Make this feedback more diplomatic using `"may"` or `"appear"`: `"Your report ignores last quarter’s travel costs."`',
        correctAnswer: 'Your report appears to omit last quarter’s travel costs.',
        acceptableAnswers: [
          'Your report appears to omit last quarter’s travel costs.',
          'It appears that your report overlooks last quarter’s travel costs.',
          'The report may have overlooked last quarter’s travel costs.',
        ],
        hint: 'Use `"appears to"` or `"may have overlooked"`.',
        explanation: 'Framing with `"appears to"` or `"may have"` keeps feedback polite and constructive.',
      },
    ],
    quiz: [
      {
        id: 'm20_t04_q01',
        question: 'Why is hedging essential in research and analytical writing?',
        options: [
          'To hide the main argument completely',
          'To match the strength of a claim accurately to available evidence and avoid sweeping overstatements',
          'To increase word count with filler phrases',
          'To avoid using Present Simple verbs',
        ],
        correctIndex: 1,
        explanation: 'Hedging aligns claim strength accurately with real evidence, making arguments credible and hard to refute.',
      },
      {
        id: 'm20_t04_q02',
        question: 'Which hedge focuses on GENERAL RECURRING POSSIBILITY rather than a single uncertain future event?',
        options: [
          'Excessive caffeine can disrupt deep sleep.',
          'Tomorrow’s parcel might arrive after five.',
          'It is arguably raining right now.',
          'The bridge appears to perhaps open.',
        ],
        correctIndex: 0,
        explanation: '`"Can"` expresses general recurring potential (`"can disrupt"`), whereas `"might"` handles one-off future uncertainty.',
      },
    ],
    summary:
      'Calibrate claims accurately using epistemic modals (`may, might, can`), cautious verbs (`suggest, tend to, appear`), adverbs (`likely, largely`), and quantifiers (`many, often`)—using one or two clean hedges rather than sweeping absolutes or over-hedged mush.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m20_t05',
    title: 'Collocations',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Recognize collocations as natural, habitual word partnerships (`heavy rain`, `make a decision`, `take a photo`) rather than literal word-by-word translations.',
      'Select accurate Verb + Noun (`make/do/take/have`), Adjective + Noun (`strong/heavy`), and Adverb + Adjective (`deeply/bitterly/highly`) partners.',
      'Eliminate unnatural direct-translation pairs (*"strong rain"*, *"do a mistake"*, *"open the light"*).',
    ],
    introduction:
      'Why do fluent speakers say `"heavy rain"` and `"strong tea"`—yet NEVER `"strong rain"` or `"heavy tea"`? Grammar rules allow both, yet natural English locks words into habitual partnerships called **collocations**. Learning chunks together makes you sound immediately fluent and natural.',
    definition:
      'A collocation is a predictable, natural-sounding pairing or grouping of words that frequently occur together in standard English (`make a mistake`, `heavy traffic`, `bitterly disappointed`, `take responsibility`), where swapping in a synonym sounds awkward even if grammatically legal.',
    detailedEnglishExplanation:
      'Train your ear across the four biggest collocation patterns: (1) **VERB + NOUN**: `make` (a decision, a mistake, progress, an effort, noise), `do` (homework, research, damage, a favor, business), `take` (a break, a photo, notes, responsibility, risk), `pay` (attention, a visit, a compliment), `catch` (a cold, a train, someone’s eye). (2) **ADJECTIVE + NOUN**: `heavy` (rain, traffic, snow, smoker, workload), `strong` (wind, coffee, accent, evidence, opinion), `high` (speed, temperature, priority, quality), `fast` (food, lane, asleep). (3) **ADVERB + ADJECTIVE**: `deeply` (concerned, grateful, sorry), `bitterly` (cold, disappointed, regret), `highly` (likely, recommended, skilled), `utterly` (exhausted, amazed). (4) **VERB + PREPOSITION / ADVERB**: `depend on`, `focus on`, `apologize heavily/sincerely` (NOT *"bigly"*). Learn whole phrases (`"reach a compromise"`, `"run a risk"`) instead of isolated vocabulary words!',
    rulesAndStructures: [
      {
        ruleTitle: 'High-Frequency Verb + Noun Partnerships',
        pattern: 'make (choice/mistake/progress)  |  do (work/research/harm)  |  take (action/notes/risk)  |  pay (attention/visit)',
        explanation:
          'Never translate `"make/do/take"` literally from another language—memorize the exact Verb + Noun chunk.',
        examples: [
          'We made steady progress after doing thorough background research.',
          'Please pay close attention while taking notes.',
        ],
      },
      {
        ruleTitle: 'Intensity Collocations (Adjective+Noun & Adverb+Adjective)',
        pattern: 'heavy (rain/traffic/workload) vs strong (wind/coffee/argument)  |  deeply/bitterly/highly + Adj',
        explanation:
          'Intensity words pair selectively: `"heavy rain"` + `"strong wind"` in the same storm, never *"strong rain"*!',
        examples: [
          'Bitterly cold winds and heavy snow delayed morning trains.',
          'Her portfolio was highly recommended by three senior designers.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: '`make / do / take / have` everyday collocations and `heavy rain / strong coffee`.',
        explanation:
          'Learn words in pairs: don’t just memorize `"mistake"`—memorize `"MAKE a mistake"`. Don’t just memorize `"photo"`—memorize `"TAKE a photo"`. Say `"turn on the light"` (never *"open the light"*).',
        keyRules: [
          'Say `make a mistake`, `take a picture`, `do homework`, `catch a cold`.',
          'Say `heavy rain` and `heavy traffic` (not *"big rain"* or *"strong traffic"*).',
        ],
        examples: [
          'I need to take a short break before doing my homework.',
          'Heavy rain slowed traffic along the bridge.',
        ],
      },
      Intermediate: {
        focus: 'Precision Verb + Noun upgrades (`conduct research, reach an agreement, pose a risk`) and Adverb + Adjective intensifiers.',
        explanation:
          'Notice how professional English uses crisp Verb + Noun collocations: `"carry out / conduct an experiment"` (not *"make an experiment"*), `"commit a crime / make an error"`, `"draw a conclusion"` (not *"take a conclusion"*). Pair intensifiers accurately: `"deeply concerned"`, `"highly unlikely"`, `"deadly serious"`.',
        keyRules: [
          'Use `conduct / carry out` for surveys, experiments, and inspections.',
          'Pair `bitterly` with negative disappointment/cold (`bitterly disappointed`, `bitterly cold`).',
        ],
        examples: [
          'Researchers conducted a two-year study before drawing a firm conclusion.',
          'The hikers were bitterly disappointed when fog hid the summit.',
        ],
      },
      Advanced: {
        focus: 'Academic/executive collocations (`mitigate risk, bridge a gap, bear responsibility, stark contrast, viable alternative`).',
        explanation:
          'High-scoring essays and crisp executive memos rely on idiomatic C1–C2 collocations rather than stiff thesaurus swaps (`"stark contrast"` beats *"big difference"*; `"viable alternative"` beats *"doable choice"*; `"alleviate poverty / ease congestion / wield influence"`). Always test an unfamiliar synonym pair in authentic reading before pairing them.',
        keyRules: [
          'Prefer precise verb collocations (`alleviate pressure, pose a threat, yield results`) over generic `make/get/have`.',
          'Keep adjective-noun pairs natural (`burning issue, steep climb, resounding success, narrow margin`).',
        ],
        examples: [
          'Expanding tram lines offers a viable alternative to widening highways.',
          'The pilot program yielded promising results despite initial skepticism.',
        ],
      },
    },
    examples: [
      'make a decision',
      'do research',
      'heavy traffic',
      'strong wind',
      'highly likely',
      'draw a conclusion',
    ],
    exampleSentences: [
      {
        english: 'Heavy rain and strong gusts forced the ferry to remain docked.',
        usageContext: 'Accurate weather collocations pairing "heavy" with "rain" and "strong" with "gusts"',
        highlightFocus: 'Heavy rain and strong gusts',
        whyCorrect: 'Follows exact native weather pairings rather than *"strong rain"* or *"heavy gusts"*.',
      },
      {
        english: 'After conducting independent tests, the lab drew a clear conclusion.',
        usageContext: 'Academic Verb + Noun collocations ("conduct tests", "draw a conclusion")',
        highlightFocus: 'conducting ... tests ... drew a clear conclusion',
        whyCorrect: 'Natural research verbs replace clunky *"making tests"* or *"taking a conclusion"*.',
      },
      {
        english: 'I am deeply grateful to everyone who took responsibility during the outage.',
        usageContext: 'Adverb + Adjective ("deeply grateful") and Verb + Noun ("took responsibility")',
        highlightFocus: 'deeply grateful ... took responsibility',
        whyCorrect: 'Both pairs sound completely idiomatic and natural.',
      },
    ],
    realLifeUsage: [
      'Upgrading IELTS/PTE speaking and writing vocabulary without sounding forced or unnatural.',
      'Writing natural workplace updates ("reach consensus, meet a deadline, raise a concern").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: '`Make` vs `Do` vs `Take` Collocation Split',
        differenceSummary:
          '`Make` focuses on creating/choosing (`make an effort, make a promise`); `Do` covers tasks/study/impact (`do research, do damage`); `Take` covers actions/opportunities (`take notes, take a chance`).',
        contrastExampleA: 'Make an appointment / make progress / make a mistake',
        contrastExampleB: 'Do your best / do harm / do a favor  |  Take care / take notes / take action',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'We did several mistakes while making the chemistry experiment.',
        correct: 'We made several mistakes while conducting the chemistry experiment.',
        why: 'English pairs `"make a mistake"` and `"conduct / do an experiment"`.',
      },
      {
        incorrect: 'I couldn’t sleep because there was a strong noise outside and strong rain.',
        correct: 'I couldn’t sleep because there was a loud noise outside and heavy rain.',
        why: 'Use `"loud noise"` and `"heavy rain"`, never *"strong noise"* or *"strong rain"*.',
      },
      {
        incorrect: 'Please close the lights when you leave the studio.',
        correct: 'Please turn off the lights when you leave the studio.',
        why: 'Electrical appliances take `"turn on / turn off"` (or `"switch off"`), never *"open/close the lights"*.',
      },
    ],
    guidedPractice: [
      {
        id: 'm20_t05_gp1',
        instruction: 'Pattern: take a quick photo ... take a break ... make a decision — Hint: Pair `"take a photo"` and `"make a decision"`.',
        prompt: 'Replace the awkward verbs: `"Let’s make a quick photo before we take a break and do a decision."`',
        modelAnswer: 'Let’s take a quick photo before we take a break and make a decision.',
      },
      {
        id: 'm20_t05_gp2',
        instruction: 'Pattern: bitterly disappointed / heavy traffic / strong coffee — Hint: Disappointment takes `"bitterly"`, traffic takes `"heavy"`, coffee takes `"strong"`.',
        prompt: 'Pick the natural intensifier (`heavy / strong / bitterly`): `"___ disappointed"`, `"___ traffic"`, `"___ coffee"`.',
        modelAnswer: 'bitterly disappointed, heavy traffic, strong coffee',
      },
    ],
    interactiveExercises: [
      {
        id: 'm20_t05_ex01',
        type: 'multiple_choice',
        prompt: 'Which sentence uses completely natural English collocations?',
        options: [
          'Strong snow delayed our flight, so we made a complaint at the desk.',
          'Please open the air conditioner—it’s very hot in here.',
          'The committee reached a compromise after conducting a thorough review.',
          'He gained a cold after walking in big rain.',
        ],
        correctAnswer: 'The committee reached a compromise after conducting a thorough review.',
        hint: 'Reject *"Strong snow"*, *"open the air conditioner"*, and *"gained a cold / big rain"*.',
        explanation: '`"reached a compromise"` and `"conducting a thorough review"` are exact standard collocations.',
      },
      {
        id: 'm20_t05_ex02',
        type: 'fill_in_blank',
        prompt: 'Complete the standard academic collocation: "The survey ___ (yield / do / make) surprising results about commuter habits."',
        correctAnswer: 'yielded',
        acceptableAnswers: ['yielded', 'produced'],
        hint: 'Formal verb meaning "produced" that pairs idiomatically with `"results"`.',
        explanation: '`"yielded results"` (or `"produced results"`) is a high-value academic collocation.',
      },
      {
        id: 'm20_t05_ex03',
        type: 'identify_form',
        prompt: 'Which adverb pairs most naturally with `"recommended"` in `"This trail is ___ recommended for beginners"`?',
        options: ['strongly / highly', 'bitterly', 'heavily', 'tallly'],
        correctAnswer: 'strongly / highly',
        hint: 'Think of standard travel/book review wording.',
        explanation: '`"Highly recommended"` and `"strongly recommended"` are fixed natural collocations.',
      },
    ],
    quiz: [
      {
        id: 'm20_t05_q01',
        question: 'Which Verb + Noun pair is UNNATURAL in standard English?',
        options: [
          'pay attention',
          'take notes',
          'do a mistake',
          'catch a cold',
        ],
        correctIndex: 2,
        explanation: 'English always says `"make a mistake"`, never *"do a mistake"*.',
      },
      {
        id: 'm20_t05_q02',
        question: 'Which pair matches BOTH weather collocations correctly?',
        options: [
          'strong rain / heavy wind',
          'heavy rain / strong wind',
          'tall rain / loud wind',
          'big rain / thick wind',
        ],
        correctIndex: 1,
        explanation: 'Standard English pairs `"heavy rain"` and `"strong wind"`.',
      },
    ],
    summary:
      'Learn vocabulary in natural word partnerships—`make a decision / do research / take notes`, `heavy rain / strong wind`, `deeply grateful / highly likely / bitterly disappointed`, and academic verbs like `conduct`, `reach`, and `yield`.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m20_t06',
    title: 'Fixed Expressions and Idioms',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Understand fixed expressions and idioms as frozen multi-word units whose words cannot be arbitrarily altered or swapped.',
      'Match high-frequency workplace and everyday idioms (`on the same page`, `hit the ground running`, `by and large`, `in the long run`) to exact contexts.',
      'Distinguish neutral semi-formal expressions (suitable for reports) from casual slang idioms (best kept in speech).',
    ],
    introduction:
      'If someone tells a team `"Let’s get on the same page before we cut corners,"` neither paper nor scissors are involved! Fixed expressions and idioms carry holistic meanings beyond their literal words—and follow strict wording rules so you never say *"on the same book"* or *"by the long run"*.',
    definition:
      'Fixed expressions and idioms are established multi-word phrases whose structure and wording are largely frozen (`by and large`, `call it a day`, `a blessing in disguise`), often carrying a figurative meaning distinct from the literal sum of the individual words.',
    detailedEnglishExplanation:
      'Remember THREE essential rules when using fixed expressions and idioms: (1) **FROZEN WORDING & GRAMMAR**: You cannot swap synonyms, change pluralization, or alter prepositions inside an idiom (`"on the same page"`, NEVER *"at the same page"* or *"on the same sheet"*; `"piece of cake"`, NEVER *"slice of cake"* when meaning "easy"). (2) **REGISTER MATCHING**: Know which idioms fit **formal/business writing** (`in the long run`, `by and large`, `rule of thumb`, `shed light on`, `at the expense of`, `bear in mind`) vs **casual speech** (`call it a day`, `under the weather`, `break the ice`, `once in a blue moon`). Avoid overly informal slang (`piece of cake`, `raining cats and dogs`) in academic essays! (3) **PRECISION IN CONTEXT**: Match every idiom to its exact situation rather than stuffing multiple idioms into one sentence.',
    rulesAndStructures: [
      {
        ruleTitle: 'Workplace & Analytical Fixed Expressions (Safe in Professional Writing)',
        pattern: 'in the long run | by and large | shed light on | bear in mind | rule of thumb | on the same page',
        explanation:
          'These multi-word expressions sound crisp, natural, and credible in emails, meetings, and analytical essays.',
        examples: [
          'Investing in solar insulation pays off in the long run.',
          'Please bear in mind that Friday’s workshop starts at nine sharp.',
        ],
      },
      {
        ruleTitle: 'Conversational Idioms & Frozen Wording Rule',
        pattern: 'call it a day | under the weather | blessing in disguise | break the ice | cut corners',
        explanation:
          'Never substitute words inside frozen idioms (*"under the rain"* or *"slice corners"* breaks the expression).',
        examples: [
          'Missing that early flight turned out to be a blessing in disguise when the highway cleared.',
          'A short trivia round helped break the ice at the start of orientation.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Core everyday idioms (`piece of cake`, `under the weather`, `call it a day`, `break the ice`) and keeping exact words.',
        explanation:
          'Treat every idiom like a single vocabulary word with locked spelling! `"Under the weather"` means feeling slightly sick (`"I’m a bit under the weather today"`—never *"below the weather"*). `"Call it a day"` means stopping work for today.',
        keyRules: [
          'Never change words or prepositions inside an idiom (`in the long run`, NOT *"on the long run"*).',
          'Use everyday idioms mainly in friendly conversation.',
        ],
        examples: [
          'We’ve coded for eight hours—let’s call it a day.',
          'Once the ice was broken, everyone chatted comfortably.',
        ],
      },
      Intermediate: {
        focus: 'High-utility workplace & study expressions (`on the same page`, `hit the ground running`, `cut corners`, `see eye to eye`).',
        explanation:
          'Workplace idioms speed up communication: `"get on the same page"` (reach shared understanding), `"cut corners"` (skip important steps to save time/money—always negative!), `"hit the ground running"` (start effectively right away), `"in a nutshell"` (briefly summarized).',
        keyRules: [
          'Remember `"cut corners"` carries negative disapproval (sloppy shortcuts), never clever efficiency.',
          'Keep exact prepositions: `on the same page`, `see eye to eye`, `in the long run`.',
        ],
        examples: [
          'Let’s review the checklist so everyone is on the same page.',
          'Cutting corners during testing usually leads to costly repairs later.',
        ],
      },
      Advanced: {
        focus: 'Formal idiomatic expressions (`at the expense of`, `pave the way for`, `stem the tide`, `by the same token`) and avoiding mixed metaphors.',
        explanation:
          'C1–C2 academic and executive writing shines with formal fixed expressions (`"shed light on"`, `"at the expense of"`, `"stand the test of time"`, `"a double-edged sword"`). Crucially, NEVER collide two unrelated metaphors in one sentence (*"We must nip this bottleneck in the bud before it snowballs off the rails"*!). Stick to one coherent image or plain phrasing.',
        keyRules: [
          'Avoid mixed metaphors by keeping only ONE figurative image per sentence.',
          'Reserve casual idioms for spoken presentations; choose formal expressions (`bear in mind`, `in light of`) in essays.',
        ],
        examples: [
          'Rapid expansion must never come at the expense of product reliability.',
          'These field measurements shed fresh light on seasonal glacier melt.',
        ],
      },
    },
    examples: [
      'in the long run',
      'by and large',
      'bear in mind',
      'on the same page',
      'cut corners',
      'shed light on',
    ],
    exampleSentences: [
      {
        english: 'Upgrading the insulation costs more upfront, yet it saves money in the long run.',
        usageContext: 'Semi-formal fixed expression "in the long run" (= over a long period of time)',
        highlightFocus: 'in the long run',
        whyCorrect: 'Locks exact preposition "in" and matches balanced cost-benefit comparison.',
      },
      {
        english: 'By and large, commuters adapted smoothly to the new contactless fare gates.',
        usageContext: 'Fixed expression "by and large" (= generally / overall)',
        highlightFocus: 'By and large,',
        whyCorrect: 'Opens the summary claim neatly with exact frozen phrasing.',
      },
      {
        english: 'Our contractor refuses to cut corners on electrical wiring even under tight deadlines.',
        usageContext: 'Workplace idiom "cut corners" (= take unsafe or sloppy shortcuts)',
        highlightFocus: 'cut corners',
        whyCorrect: 'Accurately captures negative shortcut meaning in a professional context.',
      },
    ],
    realLifeUsage: [
      'Understanding natural team calls ("Let’s touch base Friday to make sure we’re on the same page").',
      'Summarizing big findings smoothly in academic and business essays ("In light of these results, we must bear in mind...").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Formal Fixed Expressions vs Informal Slang Idioms',
        differenceSummary:
          'Analytical essays welcome formal idioms like `in the long run` or `shed light on`, whereas playful idioms like `piece of cake` or `over the moon` belong in casual speech.',
        contrastExampleA: 'Academic/Report: Expanding green spaces benefits public health in the long run.',
        contrastExampleB: 'Casual Speech: Setting up the new tablet was a piece of cake!',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Keep it on mind that the museum closes early on Mondays.',
        correct: 'Keep in mind that the museum closes early on Mondays.',
        why: 'The fixed expression is `"keep in mind"` or `"bear in mind"`, never *"keep on mind"*.',
      },
      {
        incorrect: 'We need to be in the same page before launching the campaign.',
        correct: 'We need to be on the same page before launching the campaign.',
        why: 'Always use preposition `"on"` in `"on the same page"`.',
      },
      {
        incorrect: 'In an academic essay: "Solving climate change won’t be a piece of cake."',
        correct: 'In an academic essay: "Addressing climate change will present formidable challenges."',
        why: 'Avoid overly casual idioms like `"piece of cake"` inside formal academic prose.',
      },
    ],
    guidedPractice: [
      {
        id: 'm20_t06_gp1',
        instruction: 'Pattern: shed light on — Hint: Uses `"light"` (`s___ l___ o_`).',
        prompt: 'Replace the underlined wording with a formal fixed expression: `"These new fossils [help explain] early bird flight."`',
        modelAnswer: 'These new fossils shed light on early bird flight.',
      },
      {
        id: 'm20_t06_gp2',
        instruction: 'Pattern: In the long run, ... on the same page. — Hint: Fix `"way"` and `"at"`.',
        prompt: 'Fix the broken prepositions: `"In the long way, honest feedback keeps everyone at the same page."`',
        modelAnswer: 'In the long run, honest feedback keeps everyone on the same page.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm20_t06_ex01',
        type: 'multiple_choice',
        prompt: 'Which sentence uses a fixed expression or idiom accurately and in the right register?',
        options: [
          'At the long run, regular maintenance extends engine life.',
          'Please bear in mind that laboratory passes expire on December 31.',
          'My colleague is under the clouds today, so she stayed home.',
          'By and small, the software migration ran smoothly.',
        ],
        correctAnswer: 'Please bear in mind that laboratory passes expire on December 31.',
        hint: 'Check frozen wording (`in the long run`, `under the weather`, `by and large`).',
        explanation: '`"Bear in mind"` is frozen accurately and matches formal notice register.',
      },
      {
        id: 'm20_t06_ex02',
        type: 'fill_in_blank',
        prompt: 'Complete the frozen idiom: "Even when budgets tighten, our lab refuses to ___ corners on safety."',
        correctAnswer: 'cut',
        acceptableAnswers: ['cut'],
        hint: 'Means taking sloppy or unsafe shortcuts (`___ corners`).',
        explanation: '`"Cut corners"` is the fixed verb-noun idiom for skipping essential quality steps.',
      },
      {
        id: 'm20_t06_ex03',
        type: 'identify_form',
        prompt: 'What does `"by and large"` mean in `"By and large, visitors praised the interactive exhibits"`?',
        options: ['Only very tall exhibits', 'Generally / on the whole', 'For a very high price', 'Step by step'],
        correctAnswer: 'Generally / on the whole',
        hint: 'Think of summarizing the overall impression.',
        explanation: '`"By and large"` means "generally speaking / considering everything overall".',
      },
    ],
    quiz: [
      {
        id: 'm20_t06_q01',
        question: 'What is a `"blessing in disguise"`?',
        options: [
          'A very expensive holiday gift',
          'Something that initially seems bad or unlucky yet turns out to bring a good result',
          'A polite greeting at formal events',
          'A hidden software bug',
        ],
        correctIndex: 1,
        explanation: 'A setback that unexpectedly leads to a better outcome is `"a blessing in disguise"`.',
      },
      {
        id: 'm20_t06_q02',
        question: 'Which fixed expression means `"without sacrificing / harming"` when negated (`"...not at the ___ of quality"`)?',
        options: ['benefit', 'expense', 'degree', 'margin'],
        correctIndex: 1,
        explanation: '`"At the expense of"` means harming or sacrificing one thing in order to gain another.',
      },
    ],
    summary:
      'Keep frozen idioms word-for-word (`bear in mind`, `on the same page`, `in the long run`, `cut corners`), reserve casual idioms for speech, and use formal fixed expressions (`shed light on`, `at the expense of`) in reports and essays.',
  }),
];
