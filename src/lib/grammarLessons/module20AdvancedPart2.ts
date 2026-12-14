import { AcademyLessonContentSchema } from '../../types/englishAcademy';
import { buildGrammarLesson } from './lessonBuilder';

export const MODULE_20_PART_2_LESSONS: AcademyLessonContentSchema[] = [
  buildGrammarLesson({
    id: 'en_gram_m20_t07',
    title: 'Confusing Word Pairs (affect/effect, say/tell, speak/talk, make/do, lend/borrow)',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Separate high-frequency English pairs by part of speech and direction of action (`affect/effect`, `lend/borrow`, `bring/take`).',
      'Choose accurately between `say/tell`, `speak/talk`, and `make/do` in daily and professional sentences.',
      'Eliminate classic spelling/homophone slips such as `it’s/its`, `their/there/they’re`, and `lose/loose`.',
    ],
    introduction:
      'Even seasoned writers pause on `affect` vs `effect` or `lend` vs `borrow`—and one wrong letter can flip who gave or received something! Locking in a fast memory hook for each notorious pair keeps your writing crisp and authoritative.',
    definition:
      'Confusing word pairs are closely related or similar-sounding English words that differ strictly in part of speech, grammatical complement, direction of motion/transfer, or idiomatic collocation (`affect` vs `effect`, `lend` vs `borrow`, `say` vs `tell`, `speak` vs `talk`, `make` vs `do`).',
    detailedEnglishExplanation:
      'Lock in ONE vivid anchor per pair: (1) **`AFFECT` (Verb = Action/Influence) vs `EFFECT` (Noun = Result)**: Remember **RAVEN** (**R**emember: **A**ffect = **V**erb, **E**ffect = **N**oun). `"Weather affects crops"` vs `"The effect was immediate"` (advanced note: `effect` as a formal verb means `"bring about"`: `"effect change"`). (2) **`LEND` (Give temporarily) vs `BORROW` (Take temporarily)**: Direction is opposite! `Lend someone something` (`"Can you lend me a pen?"`), `Borrow something FROM someone` (`"May I borrow your pen?"`—NEVER *"borrow me a pen"*!). (3) **`SAY` vs `TELL`**: `Say + words` (`to someone`); `Tell + Person + words` (`told me`). (4) **`SPEAK` vs `TALK`**: Both mean communicating verbally, yet **`speak`** is more formal and covers **languages** (`"speak French"`, `"speak at a conference"`, `"May I speak with Dr. Cho?"`), while **`talk`** highlights **two-way conversation** (`"talked for hours about travel"`). (5) **`MAKE` (Create/Produce/Force) vs `DO` (Perform task/activity)**: `"make dinner / make a choice"` vs `"do laundry / do research"`.',
    rulesAndStructures: [
      {
        ruleTitle: 'Direction & Part-of-Speech Quick Hooks',
        pattern: 'Affect (Verb) / Effect (Noun)  |  Lend (Give ->) / Borrow (<- Take from)  |  Bring (Here ->) / Take (Away ->)',
        explanation:
          'Check whether you need a verb or noun first (`affect` vs `effect`), then check the direction of transfer (`lend` out vs `borrow` in).',
        examples: [
          'Noise affects concentration; its negative effect lasts for hours.',
          'Could you lend me five dollars? I’ll only borrow it until noon.',
        ],
      },
      {
        ruleTitle: 'Communication & Action Pair Contrasts',
        pattern: 'speak + Language / formal  |  talk + about (conversational)  |  make (create)  |  do (task/study)',
        explanation:
          'Never say *"talk English"* or *"borrow me your pen"*—use `"speak English"` and `"lend me your pen"`.',
        examples: [
          'Both interns speak Mandarin and love talking about architecture.',
          'Once you finish doing the dishes, let’s make a shopping list.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Mastering `lend` vs `borrow`, `say` vs `tell`, and `make` vs `do` in daily conversations.',
        explanation:
          'If your friend HAS a pen and you want it: `"Can I BORROW your pen?"` OR `"Can you LEND me your pen?"` Never mix them into *"borrow me"*! Also remember: `"SPEAK English"`, not `"talk English"`.',
        keyRules: [
          '`Borrow FROM` (take for a while); `Lend TO` (give for a while).',
          'Use `speak` with language names ("speak Arabic").',
        ],
        examples: [
          'May I borrow your stapler for a second?',
          'My cousin speaks three languages.',
        ],
      },
      Intermediate: {
        focus: '`affect / effect`, `rise / raise`, `lie / lay`, and `lose / loose`.',
        explanation:
          'Pair `affect` (verb) vs `effect` (noun) alongside two other crucial transitive/intransitive splits: `RISE` (goes up by itself: `"Prices rose"`) vs `RAISE` (lifts something: `"They raised prices"`); `LOSE` (verb, 1 `o`: `"Don’t lose your keys"`) vs `LOOSE` (adjective, 2 `o`s: `"This screw is loose"`).',
        keyRules: [
          'Affect = Verb (`will affect sales`); Effect = Noun (`had a huge effect`).',
          '`Rise` takes NO object; `Raise` ALWAYS lifts a direct object.',
        ],
        examples: [
          'Lack of sleep directly affects reaction time.',
          'Please raise your hand if the microphone sound seems loose or distorted.',
        ],
      },
      Advanced: {
        focus: 'Rare edge uses (`effect` as verb = "bring about"; `affect` as psych noun), plus `lie / lay` and `ensure / insure / assure`.',
        explanation:
          'At C1–C2, master precision trios too: **`ASSURE`** someone (reassure a person: `"I assure you"`), **`ENSURE`** an outcome (guarantee: `"double-check to ensure accuracy"`), **`INSURE`** against financial loss (insurance policy: `"insure a home"`). Watch **`LIE`** (recline: `lie–lay–lain`) vs **`LAY`** (place something down: `lay–laid–laid`): `"Yesterday he lay down on the sofa"` (no object), `"Yesterday he laid the keys on the table"` (object!).',
        keyRules: [
          '`Assure` + person; `Ensure` + event/result; `Insure` + property/risk policy.',
          '`Lie` (rest, no object: `lay` past); `Lay` (put object down: `laid` past).',
        ],
        examples: [
          'Checking every citation ensures complete accuracy throughout the report.',
          'The hikers lay on the warm grass after laying their packs beside the trail.',
        ],
      },
    },
    examples: [
      'affect (verb) / effect (noun)',
      'lend me / borrow from me',
      'speak Korean / talk about music',
      'ensure safety / assure you',
    ],
    exampleSentences: [
      {
        english: 'Late-night caffeine can seriously affect sleep quality, and the fatigue effect lingers all next day.',
        usageContext: 'Using "affect" (Verb) and "effect" (Noun) side by side accurately',
        highlightFocus: 'affect sleep quality ... fatigue effect',
        whyCorrect: '"Affect" takes object "sleep quality"; "effect" serves as subject noun before "lingers".',
      },
      {
        english: 'Could you lend me your portable charger until five? I rarely borrow tech without asking early.',
        usageContext: '"Lend" (give to me) contrasted cleanly with "borrow" (receive from someone)',
        highlightFocus: 'lend me ... borrow tech',
        whyCorrect: 'Matches directional direction of both verbs precisely.',
      },
      {
        english: 'The coordinator spoke softly at first, then talked with each volunteer to ensure everyone felt ready.',
        usageContext: '"Speak" (manner/delivery), "talk with" (conversation), and "ensure" (guarantee)',
        highlightFocus: 'spoke softly ... talked with ... ensure',
        whyCorrect: 'Uses all three overlapping verbs in their idiomatic contexts.',
      },
    ],
    realLifeUsage: [
      'Proofreading emails for `affect/effect`, `ensure/assure`, and `lose/loose` slips.',
      'Making polite everyday requests cleanly ("Could I borrow... / Could you lend me...").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: '`Ensure` vs `Assure` vs `Insure`',
        differenceSummary:
          '`Assure` removes doubt for a PERSON (`assure you`); `Ensure` makes a RESULT certain (`ensure quality`); `Insure` buys financial protection (`insure a car`).',
        contrastExampleA: 'Let me assure you that these checks will ensure zero data loss.',
        contrastExampleB: 'Be sure to insure the rented camera gear before traveling.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'The new subway line will effect downtown traffic right away.',
        correct: 'The new subway line will affect downtown traffic right away.',
        why: 'Influence/impact as a verb is `"affect"` (`"have an effect on"` if using the noun).',
      },
      {
        incorrect: 'Can you borrow me your umbrella until tomorrow?',
        correct: 'Can you lend me your umbrella until tomorrow?',
        why: 'Giving temporarily is `"lend"`; taking temporarily is `"borrow"` ("Can I borrow your umbrella?").',
      },
      {
        incorrect: 'Double-check your locks to assure your bicycle stays safe.',
        correct: 'Double-check your locks to ensure your bicycle stays safe.',
        why: 'Guaranteeing a safe outcome takes `"ensure"`, whereas `"assure"` takes a person listener.',
      },
    ],
    guidedPractice: [
      {
        id: 'm20_t07_gp1',
        instruction: 'Pattern: affect (1) ... effect (2) — Hint: (1) needs a verb after `did`; (2) needs a noun after `long-term`.',
        prompt: 'Choose `affect` or `effect`: `"How did the dry summer ___ (1) local harvests, and what was the long-term ___ (2) on soil?"`',
        modelAnswer: 'affect ... effect',
      },
      {
        id: 'm20_t07_gp2',
        instruction: 'Pattern: borrow ... lend — Hint: I take (`borrow`); someone gives (`lend me`).',
        prompt: 'Choose `lend` or `borrow`: `"I forgot my pen—could I ___ yours, or can someone ___ me a spare?"`',
        modelAnswer: 'borrow ... lend',
      },
    ],
    interactiveExercises: [
      {
        id: 'm20_t07_ex01',
        type: 'multiple_choice',
        prompt: 'Which sentence uses EVERY confusing pair accurately?',
        options: [
          'Humidity won’t effect the battery, yet it may loose its grip seal.',
          'Maya can talk Japanese fluently and does great handmade pottery.',
          'Heavy snow affected rail schedules, so we borrowed a neighbor’s sled to carry supplies.',
          'Please borrow me your pen to assure the form is signed.',
        ],
        correctAnswer: 'Heavy snow affected rail schedules, so we borrowed a neighbor’s sled to carry supplies.',
        hint: 'Check `affected` (verb), `borrowed` (took temporarily), `speak Japanese`, `make pottery`, and `ensure`.',
        explanation: '`"affected"` (verb) and `"borrowed"` (took from neighbor) are both accurate.',
      },
      {
        id: 'm20_t07_ex02',
        type: 'fill_in_blank',
        prompt: 'Choose `ensure`, `assure`, or `insure`: "Please verify the shipping zip code to ___ timely delivery."',
        correctAnswer: 'ensure',
        acceptableAnswers: ['ensure'],
        hint: 'Means "make certain" that a result happens.',
        explanation: '`"Ensure"` precedes an outcome (`timely delivery`), whereas `"assure"` takes a person.',
      },
      {
        id: 'm20_t07_ex03',
        type: 'identify_form',
        prompt: 'Choose the right spelling in `"Check that the roof rack isn’t ___ before hitting the highway."`',
        options: ['lose', 'loose'],
        correctAnswer: 'loose',
        hint: 'Adjective meaning "not tight / unfastened".',
        explanation: '`"Loose"` (double `o`) is the adjective opposite of `tight`; `"lose"` is the verb opposite of `find/win`.',
      },
    ],
    quiz: [
      {
        id: 'm20_t07_q01',
        question: 'Which sentence uses `rise` vs `raise` accurately?',
        options: [
          'The landlord decided to rise the rent in June.',
          'Warm air naturally raises toward the ceiling.',
          'Steam rises steadily as the water boils.',
          'Please rise your hand before speaking.',
        ],
        correctIndex: 2,
        explanation: '`"Rise"` is intransitive (no object: steam rises); `"raise"` is transitive (raise your hand / raise rent).',
      },
      {
        id: 'm20_t07_q02',
        question: 'What is the simple past form of intransitive `"lie"` (as in `"lie down on the bed"`)?',
        options: ['lied', 'laid', 'lay', 'lain'],
        correctIndex: 2,
        explanation: 'Intransitive `lie` (recline) conjugates `lie – lay – lain` (`"Yesterday afternoon he lay down"`).',
      },
    ],
    summary:
      'Keep confusing pairs crisp with quick anchors: `affect` (verb) vs `effect` (noun), `lend` (give) vs `borrow` (take), `speak` (languages/formal) vs `talk` (conversation), `make` (create) vs `do` (task), and `ensure` (outcome) vs `assure` (person).',
  }),

  buildGrammarLesson({
    id: 'en_gram_m20_t08',
    title: 'Punctuation Mastery (Comma, Semicolon, Colon, Dash, Apostrophe)',
    difficultyLevel: 'Advanced',
    cefrReference: 'C1-C2',
    estimatedStudyTimeMinutes: 16,
    learningObjectives: [
      'Use commas accurately for introductions, FANBOYS compound joins, and non-essential clauses—without comma splices.',
      'Separate semicolons (joining equal independent clauses) from colons (introducing lists, examples, or explanations after a complete clause).',
      'Apply em-dashes for emphatic interruptions and apostrophes accurately for possession vs contraction (`its` vs `it’s`).',
    ],
    introduction:
      'Punctuation is not decoration—it is structural engineering. A single misplaced comma turns two clear sentences into a splice, while mastering the semicolon, colon, em-dash, and apostrophe lets you control emphasis and rhythm like a published editor.',
    definition:
      'Functional punctuation governs sentence boundaries and internal hierarchy: commas separate introductory, coordinated, and non-essential elements; semicolons link closely related independent clauses (or complex list items); colons announce specifications after a complete clause; em-dashes frame vivid interruptions; and apostrophes mark possession or omitted letters.',
    detailedEnglishExplanation:
      'Master each of the five workhorse marks by its ONE core contract: (1) **COMMA (`,`)**: Use after opening dependent clauses/phrases (`"When fog cleared, we sailed"`), between equal sentences with `, + FANBOYS`, around non-defining extras (`"Dr. Patel, our chair, opened"`), and in lists. NEVER separate a bare Subject from its Verb with a single comma (*"The new solar array on the roof, powers the building"* is broken!), and NEVER join two independent clauses with just a comma. (2) **SEMICOLON (`;`)**: Acts like a soft period between TWO closely related independent clauses (`"Traffic stalled; we walked instead"`), especially before `however / therefore`, and separates list items that already contain internal commas (`"Prague, Czechia; Vienna, Austria; and Zurich, Switzerland"`). (3) **COLON (`:`)**: Requires a **COMPLETE independent clause BEFORE it** (`"Pack three essentials: water, maps, and matches"`—NEVER write *"You should pack: water, maps..."* right after a transitive verb or `are`!). (4) **EM-DASH (`—`)**: Sets off dramatic asides, appositives, or punchy summaries (`"Everything depended on one gauge—and it held steady"`). (5) **APOSTROPHE (`’`)**: Shows contraction (`it’s` = it is/has, `who’s` = who is) or noun possession (`Maya’s desk`, `the students’ lounge`), NEVER pluralizes ordinary nouns (*"1990’s"* -> `1990s`; *"two laptop’s"* -> `two laptops`), and NEVER enters possessive pronouns (`its, hers, yours, theirs, whose`).',
    rulesAndStructures: [
      {
        ruleTitle: 'Semicolon vs Colon Structural Contract',
        pattern: 'Semicolon: [Full Clause] ; [Full Clause]  |  Colon: [Full Clause] : [List / Explanation / Quote]',
        explanation:
          'Before a colon, the opening words MUST stand cleanly as a full sentence—never split a verb from its object (*"We need: ..."*) with a colon.',
        examples: [
          'Semicolon: She checked the pressure twice; every reading looked normal.',
          'Colon: Remember the golden rule of backups: keep one copy off-site.',
        ],
      },
      {
        ruleTitle: 'Apostrophe Zero-Confusion Check (`its/it’s` & Plurals)',
        pattern: 'Possessive Pronouns (its, whose, yours, theirs) = NO apostrophe  |  Plural Nouns = NO apostrophe  |  Possessive Nouns = ’s / s’',
        explanation:
          'Expand `it’s -> it is / it has` mentally; if that expansion breaks the sentence, write `its` without an apostrophe!',
        examples: [
          'The robot adjusted its sensor because it’s (= it is) sensitive to glare.',
          'Both doctors’ offices updated their policies in the 2020s.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Comma after openers, comma + `and/but/so`, and `it’s` vs `its` + basic apostrophes.',
        explanation:
          'Test `"it’s"` every time by saying `"it is"`: `"The dog wagged it is tail"` sounds silly -> write `its`! And never use apostrophes just to make more than one thing (`apples`, `books`, `1990s`—no apostrophe!).',
        keyRules: [
          'Never use an apostrophe for regular plurals (`menus`, NOT *"menu’s"*).',
          'Say `"it is"` aloud to test `it’s` vs `its`.',
        ],
        examples: [
          'The café updated its menu for autumn.',
          'My friends’ bicycles are parked outside.',
        ],
      },
      Intermediate: {
        focus: 'Semicolons before `however`, avoiding colons right after verbs/prepositions, and compound-item commas.',
        explanation:
          'Two huge upgrades: (1) Before `"therefore, however, meanwhile"`, use a semicolon (`;`) between two full sentences. (2) Before a colon (`:`), pause and read ONLY the words before the colon—are they a full sentence? `"Our trip included stops in: Rome, Naples..."` fails because `"included stops in"` isn’t complete! Write `"Our trip included three stops: Rome, Naples, and Bari."`',
        keyRules: [
          'Complete sentence BEFORE a colon—never `"such as: ..."`, `"are: ..."`, or `"include: ..."`.',
          'Use `;` between city–country or name–role list items containing commas.',
        ],
        examples: [
          'Guests arrived from Kyoto, Japan; Seoul, South Korea; and Taipei, Taiwan.',
          'Three cities hosted finals: Prague, Vienna, and Lyon.',
        ],
      },
      Advanced: {
        focus: 'Em-dashes for parenthetical emphasis vs commas/parentheses, hyphenated compound adjectives (`well-known` vs `well known`), and plural possessive nuances (`children’s`, `James’s`).',
        explanation:
          'Choose interrupting punctuation intentionally: **parentheses** whisper background side-notes; **commas** integrate neutral non-defining info smoothly; **em-dashes** shout spotlight emphasis (`"All three models—even the budget unit—passed stress testing"`). Also master compound-adjective hyphens: hyphenate BEFORE a noun (`"a well-known poet"`, `"an up-to-date guide"`), yet drop hyphens AFTER `be` (`"the poet is well known"`, `"the guide is up to date"`), and NEVER hyphenate `-ly` adverbs (`"a widely read essay"`, not *"widely-read"*).',
        keyRules: [
          'Hyphenate compound modifiers BEFORE a noun (`long-term plan`), omit `-ly` adverb hyphens (`highly skilled`).',
          'Irregular plurals without `-s` take `’s` (`children’s books, women’s team`); regular `-s` plurals take `s’` (`students’ lounge`).',
        ],
        examples: [
          'A fast-paced, data-driven audit—led by two external engineers—resolved the bottleneck.',
          'The newly published manual is remarkably up to date.',
        ],
      },
    },
    examples: [
      '; however,',
      'three tools: hammer, saw, and drill',
      '—even under pressure—',
      'its battery / it’s ready',
      'children’s clinic / students’ hall',
    ],
    exampleSentences: [
      {
        english: 'We tested three battery chemistries: lithium iron, nickel manganese, and solid-state ceramic.',
        usageContext: 'Colon introduced cleanly after a complete independent clause',
        highlightFocus: 'three battery chemistries:',
        whyCorrect: 'Everything before the colon forms a complete sentence; hyphenates compound "solid-state" before noun.',
      },
      {
        english: 'The museum closed its main atrium for repainting; however, the sculpture garden remained open.',
        usageContext: 'Possessive "its" (no apostrophe) + semicolon separating independent clauses around "however"',
        highlightFocus: 'its main atrium ... ; however,',
        whyCorrect: 'Handles both `"its"` vs `"it’s"` and conjunctive adverb punctuation cleanly.',
      },
      {
        english: 'Every team member—from the newest intern to the lead architect—contributed to the release.',
        usageContext: 'Paired em-dashes spotlighting an emphatic interrupting range',
        highlightFocus: '—from the newest intern to the lead architect—',
        whyCorrect: 'Balanced em-dashes frame the parenthetical interruption cleanly without comma clutter.',
      },
    ],
    realLifeUsage: [
      'Formatting professional reports, technical specs, and resumes with sharp colons, semicolons, and hyphens.',
      'Eliminating embarrassing `its/it’s` and plural apostrophe errors from signs and slide decks.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Semicolon (`;`) vs Colon (`:`)',
        differenceSummary:
          'A semicolon joins TWO equal independent clauses (`A; B`); a colon introduces explanation, proof, or a list AFTER one complete clause (`A: detail`).',
        contrastExampleA: 'Semicolon: The wind dropped at dusk; the bay turned glassy.',
        contrastExampleB: 'Colon: One obstacle remained: the coastal road was flooded.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'The starter kit includes: two cables, a charger, and a sleeve.',
        correct: 'The starter kit includes three items: two cables, a charger, and a sleeve.',
        why: 'Never place a colon directly between a verb (`includes`) and its objects—complete the clause first.',
      },
      {
        incorrect: 'The café prides itself on it’s fresh pastries and cozy interior.',
        correct: 'The café prides itself on its fresh pastries and cozy interior.',
        why: 'Possessive pronoun `"its"` never takes an apostrophe (`it’s` always means `"it is"` or `"it has"`).',
      },
      {
        incorrect: 'All the guest’s suitcases arrived in the 1990’s.',
        correct: 'All the guests’ suitcases arrived in the 1990s.',
        why: 'Plural possession (`all the guests`) places the apostrophe AFTER `-s` (`guests’`); decade plurals take no apostrophe (`1990s`).',
      },
    ],
    guidedPractice: [
      {
        id: 'm20_t08_gp1',
        instruction: 'Pattern: Our checklist covers three details: flight times, hotel addresses, and its rules. — Hint: Complete the clause before `:`, remove plural apostrophe, and use possessive `its`.',
        prompt: 'Fix the broken colon and apostrophe: `"Our checklist covers: flight times, hotel address’s, and it’s rules."`',
        modelAnswer: 'Our checklist covers three details: flight times, hotel addresses, and its rules.',
      },
      {
        id: 'm20_t08_gp2',
        instruction: 'Pattern: Oslo, Norway; Lima, Peru; and Osaka, Japan. — Hint: Put commas inside city-country pairs and semicolons between each pair.',
        prompt: 'Punctuate this complex list using semicolons: `"Delegates came from Oslo Norway Lima Peru and Osaka Japan."`',
        modelAnswer: 'Delegates came from Oslo, Norway; Lima, Peru; and Osaka, Japan.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm20_t08_ex01',
        type: 'multiple_choice',
        prompt: 'Which sentence uses EVERY punctuation mark accurately?',
        options: [
          'The lab ordered: microscopes, slides, and glass beakers.',
          'Every software update improved it’s startup speed dramatically.',
          'Two principles guide our design: speed and simplicity.',
          'The hikers’ who arrived early, claimed the shaded benches.',
        ],
        correctAnswer: 'Two principles guide our design: speed and simplicity.',
        hint: 'Reject colon after transitive verb, *"it’s speed"*, and subject-verb comma split.',
        explanation: 'Complete clause before the colon smoothly introduces the two named principles.',
      },
      {
        id: 'm20_t08_ex02',
        type: 'fill_in_blank',
        prompt: 'Choose `its` or `it’s`: "Look at that old clock—___ pendulum still keeps perfect time!"',
        correctAnswer: 'its',
        acceptableAnswers: ['its'],
        hint: 'Test `"it is pendulum"`—does that make sense?',
        explanation: 'Possessive determiner `"its"` takes zero apostrophe.',
      },
      {
        id: 'm20_t08_ex03',
        type: 'sentence_correction',
        prompt: 'Fix the hyphen and plural possessive errors: `"The childrens’ playground has a well known climbing wall."`',
        correctAnswer: 'The children’s playground has a well-known climbing wall.',
        acceptableAnswers: ['The children’s playground has a well-known climbing wall.', "The children's playground has a well-known climbing wall."],
        hint: 'Irregular plural `"children"` takes `’s`, and compound modifier before `"climbing wall"` hyphenates.',
        explanation: '`"children’s"` (apostrophe before `s`) and `"well-known"` (hyphenated before noun) are standard.',
      },
    ],
    quiz: [
      {
        id: 'm20_t08_q01',
        question: 'When is a colon (`:`) grammatically INCORRECT?',
        options: [
          'Right after a complete independent clause introducing an example',
          'Right after `"The survey revealed one trend"`',
          'Directly after a verb or preposition splitting it from its object (*"My hobbies are: reading..."*)',
          'Between a book title and its subtitle',
        ],
        correctIndex: 2,
        explanation: 'Never place a colon directly after `are`, `include`, `such as`, or a preposition before its objects.',
      },
      {
        id: 'm20_t08_q02',
        question: 'Which compound phrase should NOT have a hyphen?',
        options: [
          'a long-term investment',
          'an up-to-date schedule',
          'a widely-respected researcher',
          'a three-hour workshop',
        ],
        correctIndex: 2,
        explanation: 'Never hyphenate an `-ly` adverb (`widely`) to the adjective/participle after it (`a widely respected researcher`).',
      },
    ],
    summary:
      'Use commas cleanly without splicing clauses or splitting subjects from verbs, place semicolons between equal clauses, require a full clause before a colon, reserve em-dashes for spotlight interruptions, and keep `its` and plural nouns apostrophe-free.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m20_t09',
    title: 'Parallelism and Conciseness',
    difficultyLevel: 'Advanced',
    cefrReference: 'C1-C2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Maintain strict grammatical parallelism across coordinated lists, comparisons, and correlative conjunctions (`not only...but also`, `both...and`, `either...or`).',
      'Trim wordy filler (`due to the fact that`, `in order to`, `there are many people who`) into brisk, direct prose.',
      'Convert weak noun-heavy "nominalizations" (`make an improvement to`) back into energetic verbs (`improve`).',
    ],
    introduction:
      'Compare `"She enjoys hiking, swimming, and to cycle"` with `"She enjoys hiking, swimming, and cycling."` The second sentence clicks instantly because all three items wear matching grammatical clothing—and trimming bloated filler phrases makes every idea twice as memorable.',
    definition:
      'Parallelism aligns paired or listed sentence elements into identical grammatical forms (gerund with gerund, clause with clause, noun with noun), while conciseness eliminates redundant modifiers, empty filler phrases, and inflated nominalizations without sacrificing meaning.',
    detailedEnglishExplanation:
      'Two principles elevate good grammar into crisp style: (1) **PARALLELISM**: Whenever items join with `and / or / but`, inside comparisons (`than / as`), or inside correlative pairs (`both...and`, `either...or`, `not only...but also`, `neither...nor`), match their exact grammatical structure (`V-ing + V-ing + V-ing`, `to V1 + [to] V1`, or `Clause + Clause`). Crucially, check **correlative placement**: place `"not only"` and `"both"` RIGHT BEFORE the parallel elements (`"She works NOT ONLY swiftly BUT ALSO accurately"`—NOT *"She not only works swiftly but also accurately"*!). (2) **CONCISENESS**: Cut three common sources of bloat: (a) Wordy prepositional/clause pad (`"due to the fact that"` -> `"because"`; `"in the event that"` -> `"if"`; `"at this point in time"` -> `"now"`); (b) Empty `"There is/are"` openers (`"There are three engineers who monitor..."` -> `"Three engineers monitor..."`); (c) Nominalization bloat (`"conduct an investigation of"` -> `"investigate"`; `"reach a decision"` -> `"decide"` when plain directness fits).',
    rulesAndStructures: [
      {
        ruleTitle: 'Correlative & List Parallelism Alignment',
        pattern: 'both [X] and [X]  |  not only [X] but also [X]  |  prefer [X] to [X]  |  [V-ing], [V-ing], and [V-ing]',
        explanation:
          'Read the words immediately after each half of `not only / but also` or `either / or`—both must share the same grammatical shape.',
        examples: [
          'Parallel: The app is fast, reliable, and easy to learn. (3 adjectives)',
          'Parallel correlative: We must either upgrade the server or reduce traffic.',
        ],
      },
      {
        ruleTitle: 'High-Impact Conciseness Replacements',
        pattern: 'in order to -> to | due to the fact that -> because | at all times -> always | make a payment -> pay',
        explanation:
          'Swap inflated multi-word phrases and weak `noun + light verb` bundles for crisp single words whenever precision stays intact.',
        examples: [
          'Wordy: Due to the fact that fog reduced visibility, ferries stopped.',
          'Concise: Because fog reduced visibility, ferries stopped.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Keeping items in 3-part lists matching (`"reading, cooking, and painting"`), and trimming `"in order to"` / `"each and every"`.',
        explanation:
          'Check every `A, B, and C` list: if A and B end in `-ing`, C must end in `-ing` too! Also drop redundant double words like `"free gift"`, `"true fact"`, `"past history"`, and `"repeat again"`.',
        keyRules: [
          'Match forms in lists: all nouns, all `-ing`, or all `to + verb`.',
          'Cut built-in redundancies (`"advance warning"` -> `"warning"`, `"return back"` -> `"return"`).',
        ],
        examples: [
          'Broken: Leo likes running, swimming, and to bike. -> Fixed: Leo likes running, swimming, and biking.',
          'Wordy: Please return back the keys. -> Concise: Please return the keys.',
        ],
      },
      Intermediate: {
        focus: 'Aligning `not only...but also`, `either...or`, and comparisons (`"easier to read than writing"` -> `"than to write"`).',
        explanation:
          'Look closely at where `"not only"` sits: `"Not only did she design the poster, but she also printed fifty copies"` (Clause + Clause) OR `"She not only designed the poster but also printed fifty copies"` (Verb + Verb). Never mix Clause + Verb (`"Not only did she design... but also printed"` fails!). Check comparisons too: `"Walking uphill is harder than walking downhill"`, not *"than to walk"*.',
        keyRules: [
          'Check the word RIGHT AFTER `not only` / `either` / `neither` and match it right after `but also` / `or` / `nor`.',
          'Compare matching forms across `than` and `as ... as` (`to repair ... than to replace`).',
        ],
        examples: [
          'It is often cheaper to repair a steel frame than to replace it.',
          'The mentor gave feedback that was both honest and encouraging.',
        ],
      },
      Advanced: {
        focus: 'De-nominalizing bureaucratic prose, maintaining shared prepositions/articles cleanly, and parallel clause cadence.',
        explanation:
          'Heavy institutional prose hides action inside `-tion/-ment` nouns (`"performed an assessment of"`, `"gave consideration to"`). Unpack those into crisp verbs (`"assessed"`, `"considered"`)! Also audit **shared prepositions** in parallel pairs: `"interested IN and curious ABOUT marine geology"` works ONLY because both prepositions appear; never write *"interested and curious about marine geology"* when `"interested"` requires `"in"`!',
        keyRules: [
          'Keep differing prepositions intact across coordinated adjectives/verbs (`aware of and committed to`, NOT *"aware and committed to"*).',
          'Turn `"carried out an evaluation of"` into active `"evaluated"` unless a technical noun is required.',
        ],
        examples: [
          'Wordy: The team carried out a thorough examination of the logs.',
          'Crisp: The team thoroughly examined the logs.',
        ],
      },
    },
    examples: [
      'fast, quiet, and affordable',
      'either by rail or by ferry',
      'not only accurate but also timely',
      'because (not *due to the fact that)',
    ],
    exampleSentences: [
      {
        english: 'The redesigned training program teaches interns how to analyze datasets, build dashboards, and present insights.',
        usageContext: 'Crisp three-part parallel base verbs governed by single "how to"',
        highlightFocus: 'analyze datasets, build dashboards, and present insights',
        whyCorrect: 'All three items follow exact `Verb + Noun` parallel form cleanly after "how to".',
      },
      {
        english: 'Because two sensors gave conflicting readings, the crew postponed launch.',
        usageContext: 'Concise replacement of wordy *"Due to the fact that..."* and *"made a postponement of"*',
        highlightFocus: 'Because ... postponed launch',
        whyCorrect: 'Direct conjunction + strong verb cuts eight wasted words without losing any fact.',
      },
      {
        english: 'Our research partners are both aware of and deeply committed to the new conservation targets.',
        usageContext: 'Advanced parallelism preserving distinct prepositions ("aware OF" and "committed TO")',
        highlightFocus: 'aware of and deeply committed to',
        whyCorrect: 'Retains `"of"` after `"aware"` instead of forcing invalid `"aware to"`.',
      },
    ],
    realLifeUsage: [
      'Polishing resumes ("Designed, tested, and launched..." instead of mixed nouns/verbs) and slide bullets.',
      'Editing bloated academic drafts under strict word limits.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Broken Correlative Placement vs True Parallel Alignment',
        differenceSummary:
          'Place correlative starters (`not only, either, both`) immediately before the first parallel unit so both halves mirror each other word-for-word.',
        contrastExampleA: 'Skewed: She both excels in physics and enjoys sculpture.',
        contrastExampleB: 'Parallel: She excels in physics and enjoys sculpture. / She excels in both physics and sculpture.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'The workshop covers writing clearly, how to edit quickly, and slide design.',
        correct: 'The workshop covers writing clearly, editing quickly, and designing slides.',
        why: 'Keep all three topics in matching `-ing` gerund form.',
      },
      {
        incorrect: 'Due to the fact that we lacked spare parts, we made a decision to pause.',
        correct: 'Because we lacked spare parts, we decided to pause.',
        why: 'Replace `"Due to the fact that"` -> `"Because"` and `"made a decision"` -> `"decided"`.',
      },
      {
        incorrect: 'Please return back the signed contract at this point in time.',
        correct: 'Please return the signed contract now.',
        why: 'Cut redundant `"back"` after `"return"` and wordy `"at this point in time"`.',
      },
    ],
    guidedPractice: [
      {
        id: 'm20_t09_gp1',
        instruction: 'Pattern: ...reliable, easy to learn, and affordable. — Hint: Match the third item as an adjective.',
        prompt: 'Fix the broken parallelism: `"We want a software tool that is reliable, easy to learn, and doesn’t cost much."`',
        modelAnswer: 'We want a software tool that is reliable, easy to learn, and affordable.',
      },
      {
        id: 'm20_t09_gp2',
        instruction: 'Pattern: Many commuters choose to cycle to save money. — Hint: Cut `"There are ... who"`, `"make the choice"`, and `"in order"`.',
        prompt: 'Trim the bloated prose concisely: `"There are many commuters who make the choice to cycle in order to save money."`',
        modelAnswer: 'Many commuters choose to cycle to save money.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm20_t09_ex01',
        type: 'multiple_choice',
        prompt: 'Which sentence demonstrates STRICT grammatical parallelism?',
        options: [
          'He spends evenings reading novels, practicing cello, and to bake bread.',
          'The hotel was both close to the harbor and the staff was friendly.',
          'To stay healthy, get enough sleep, eat balanced meals, and move every day.',
          'She prefers cycling along flat paths than climbing steep hills.',
        ],
        correctAnswer: 'To stay healthy, get enough sleep, eat balanced meals, and move every day.',
        hint: 'Check three matching imperatives vs mixed verbals, skewed `both...and`, and `prefer X TO Y` (not `than`).',
        explanation: 'All three advice points use exact parallel imperative `Base Verb + Object` phrasing.',
      },
      {
        id: 'm20_t09_ex02',
        type: 'sentence_correction',
        prompt: 'Make this sentence crisp and concise: `"In the event that it rains tomorrow, we will conduct a cancellation of the picnic."`',
        correctAnswer: 'If it rains tomorrow, we will cancel the picnic.',
        acceptableAnswers: ['If it rains tomorrow, we will cancel the picnic.'],
        hint: 'Replace `"In the event that"` and `"conduct a cancellation of"`.',
        explanation: 'Swap wordy padding for `"If"` and direct verb `"cancel"`.',
      },
      {
        id: 'm20_t09_ex03',
        type: 'identify_form',
        prompt: 'Which option accurately preserves required prepositions?',
        options: [
          'The intern is familiar and excited about the new database.',
          'The intern is familiar with and excited about the new database.',
        ],
        correctAnswer: 'The intern is familiar with and excited about the new database.',
        hint: 'Check `"familiar ___"` (`familiar with`, NOT `familiar about`).',
        explanation: 'Retaining `"with"` ensures `"familiar"` keeps its required preposition.',
      },
    ],
    quiz: [
      {
        id: 'm20_t09_q01',
        question: 'Which sentence places `"not only ... but also"` in true parallel symmetry?',
        options: [
          'Maya not only speaks Spanish fluently, but also Italian.',
          'Maya speaks not only Spanish fluently, but also Italian.',
          'Not only Maya speaks Spanish, but also Italian.',
          'Maya speaks Spanish not only, but also Italian.',
        ],
        correctIndex: 1,
        explanation: 'Putting `"not only"` right before `"Spanish"` pairs it cleanly with `"but also Italian"`.',
      },
      {
        id: 'm20_t09_q02',
        question: 'Which rewrite best eliminates nominalization bloat in `"The committee made a recommendation to expand the lab"`?',
        options: [
          'The committee performed a recommendation for lab expansion.',
          'The committee recommended expanding the lab.',
          'There was a recommendation made by the committee to expand.',
          'In order to expand the lab, a recommendation was made.',
        ],
        correctIndex: 1,
        explanation: 'Converting noun `"made a recommendation"` into direct verb `"recommended"` cuts half the words cleanly.',
      },
    ],
    summary:
      'Align coordinated lists, comparisons, and correlative pairs into identical grammatical shapes (preserving distinct prepositions), and strip wordy filler phrases and nominalizations into direct, vigorous verbs.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m20_t10',
    title: 'Tone, Register and Clarity',
    difficultyLevel: 'Advanced',
    cefrReference: 'C1-C2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Match vocabulary, contractions, sentence structure, and politeness to Formal/Academic, Professional/Neutral, or Casual Spoken register.',
      'Eliminate register clashes inside a single message (slang inside formal reports or stiff legalese inside friendly chats).',
      'Write with crystal clarity using concrete subjects, plain precise verbs, and positive phrasing instead of confusing double negatives.',
    ],
    introduction:
      'You wouldn’t wear muddy hiking boots to a graduation speech—or a tuxedo to a beach picnic. Language works the exact same way: choosing the right **register** and **tone** ensures your grammar fits your audience, while clear wording keeps readers from re-reading twice.',
    definition:
      'Register refers to the level of formality suited to a social or professional context (formal/academic, neutral/workplace, casual), tone reflects the speaker’s attitude (objective, warm, urgent, diplomatic), and clarity reflects how effortlessly a reader grasps the exact meaning.',
    detailedEnglishExplanation:
      'Manage three dials simultaneously: (1) **REGISTER CONSISTENCY**: Keep vocabulary, verb choices, and contractions aligned across a piece. In **Formal/Academic** prose (`essays, contracts, papers`): avoid slang and conversational fillers (`kids, stuff, pretty much, tons of`), keep full uncontracted forms (`cannot`, `it is`), prefer single-word Latinate precision verbs (`investigate` over `look into`, `omit` over `leave out`), and avoid first/second person `"you/I"` in objective analyses unless guidelines allow it. In **Neutral Workplace** emails: use crisp everyday verbs (`"Please confirm"`, `"Let’s review"`), natural contractions (`"We’ll share"`), and warm directness without stiff archaic clutter (`"enclosed please find herewith"`). (2) **CONSTRUCTIVE TONE**: Soften sharp demands with modals and receiver-neutral phrasing (`"Could you verify line 4?"` beats `"You forgot line 4"`). (3) **CLARITY OVER COMPLEXITY**: Prefer concrete subjects + strong verbs and clear positive statements (`"accessible to all"` beats `"not inaccessible to anyone"`).',
    rulesAndStructures: [
      {
        ruleTitle: 'Three Register Calibration Levels',
        pattern: 'Casual (slang/contractions/phrasals)  |  Neutral Pro (clear/warm/direct)  |  Formal Academic (uncontracted/precise/impersonal)',
        explanation:
          'Never mix high-formality phrasing with slang in the same sentence (*"The empirical data pretty much proves the whole thing works awesome"*).',
        examples: [
          'Casual: Thanks a ton—I’ll check out those numbers soon!',
          'Neutral Pro: Thank you for sending the report; I’ll review the figures this afternoon.',
          'Formal Academic: The preliminary findings indicate that the intervention merits further investigation.',
        ],
      },
      {
        ruleTitle: 'Clarity & Diplomatic Tone Formulas',
        pattern: 'Plain Concrete Subject + Verb  |  Softened Request (`Would you mind...` / `Could we...`)  |  Positive Framing',
        explanation:
          'Stiff pompous language (`"utilize"`, `"pursuant to"`) is NOT good formal English—clear, plain precision is!',
        examples: [
          'Stiff clutter: Pursuant to your inquiry, kindly utilize the attached form.',
          'Clear professional: As requested, please complete the attached form.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Spotting polite vs abrupt requests and avoiding text-message slang in work or school emails.',
        explanation:
          'In emails to teachers or bosses, skip `"Hey"`, `"u"`, `"gonna"`, and `"thx"`. Open with `"Dear / Hi [Name],"`, use `"Could you please..."`, and close with `"Best regards,"`.',
        keyRules: [
          'Replace `"Give me..."` / `"Send me..."` with `"Could you please send me...?"`.',
          'Avoid slang (`gonna, wanna, stuff, kids`) in essays and formal emails.',
        ],
        examples: [
          'Abrupt: Send the timetable now.',
          'Polite: Could you please share the updated timetable when convenient?',
        ],
      },
      Intermediate: {
        focus: 'Upgrading phrasal verbs & vague words (`a lot of, get, stuff, look into`) in academic/professional writing.',
        explanation:
          'Notice how informal English loves phrasal verbs (`find out, put off, bring up, cut down`), whereas formal essays favor crisp one-word equivalents (`discover, postpone, raise, reduce`). Replace vague fillers (`things, stuff, nice, very big`) with specific nouns and adjectives (`equipment, reliable, substantial`).',
        keyRules: [
          'Swap casual phrasals (`put off` -> `postpone`; `look into` -> `investigate`) in formal essays.',
          'Avoid `"a lot of / lots of"` and `"big"` in academic paragraphs—use `"numerous / considerable / substantial"`.',
        ],
        examples: [
          'Informal: A lot of towns put off fixing old bridges.',
          'Formal: Many municipalities postponed renovating aging bridges.',
        ],
      },
      Advanced: {
        focus: 'Eliminating pompous legalese ("bureaucratese"), vague pronoun antecedents, and passive-aggressive tone.',
        explanation:
          'True C1–C2 clarity strips out both slang AND fake pompous padding (`"at this juncture, facilitate utilization of..."` -> `"now use"`). Check **ambiguous pronoun clarity** too (`"When Maya emailed Priya, she mentioned her travel budget"`—which `"she"`?). Repeat the name (`"Priya mentioned..."`) whenever two same-gender/number nouns compete. Finally, untangle twisted double negatives (`"It is not unlikely that the policy will not fail"` -> `"The policy will likely succeed"`).',
        keyRules: [
          'Reject pompous bloat (`utilize -> use`, `commence -> start`, `in the near future -> soon`) unless context demands legal formality.',
          'Resolve ambiguous pronouns (`he/she/they/this`) immediately when two antecedents exist.',
        ],
        examples: [
          'Ambiguous: After Liam handed Omar the laptop, he spotted a scratch. -> Clear: After Liam handed him the laptop, Omar spotted a scratch.',
          'Clear & Direct: Please submit reimbursement receipts within ten business days.',
        ],
      },
    },
    examples: [
      'postpone (formal) vs put off (casual)',
      'use (clear) vs utilize (stiff)',
      'Could you verify...? (polite)',
      'ambiguous "this/they" clarified',
    ],
    exampleSentences: [
      {
        english: 'Municipal planners postponed the tunnel expansion after soil tests revealed groundwater seepage.',
        usageContext: 'Formal, clear reporting using precise verbs ("postponed", "revealed") and concrete subjects',
        highlightFocus: 'postponed ... soil tests revealed groundwater seepage',
        whyCorrect: 'Maintains consistent formal register without phrasal slang or stiff legalese.',
      },
      {
        english: 'Could you confirm whether Friday’s delivery window still works for your warehouse team?',
        usageContext: 'Warm, clear professional register balancing politeness and conciseness',
        highlightFocus: 'Could you confirm whether',
        whyCorrect: 'Polite indirect modal request reads respectfully without sounding stiff.',
      },
      {
        english: 'When the ferry docked beside the pier, deckhands—not passengers—unloaded the cargo crates.',
        usageContext: 'High-clarity structure removing ambiguity about who performed the action',
        highlightFocus: 'deckhands—not passengers—unloaded',
        whyCorrect: 'Concrete subject contrast prevents misreading.',
      },
    ],
    realLifeUsage: [
      'Adjusting email tone effortlessly between a teammate Slack ping, a client update, and a formal grant application.',
      'Cleaning up academic paragraphs before submitting IELTS/PTE essays or research summaries.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Formal Academic vs Clear Workplace vs Stiff Bureaucratese',
        differenceSummary:
          'Academic style uses precise formal vocabulary (`investigate, substantial`); Workplace style uses clear natural verbs (`check, clear`); Bureaucratese buries simple actions under jargon (`effectuate utilization`).',
        contrastExampleA: 'Bureaucratese: *Pursuant to your communication, kindly utilize the portal.',
        contrastExampleB: 'Clear Pro: Thanks for reaching out—please submit your request through the portal.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'In an academic essay: "Kids nowadays spend tons of time on their phones and stuff."',
        correct: 'Children and adolescents today spend considerable time using mobile devices.',
        why: 'Replace casual slang (`kids, tons of, and stuff`) with neutral, specific academic terms.',
      },
      {
        incorrect: 'When Maya interviewed Dr. Rao, she noticed her microphone had muted.',
        correct: 'During Maya’s interview with Dr. Rao, Maya noticed that her own microphone had muted.',
        why: 'Resolve ambiguous `"she/her"` whenever two antecedents could match.',
      },
      {
        incorrect: 'It is not uncommon for applicants not to omit no optional details.',
        correct: 'Applicants frequently include all optional details.',
        why: 'Untangle triple negatives into clear positive phrasing for instant comprehension.',
      },
    ],
    guidedPractice: [
      {
        id: 'm20_t10_gp1',
        instruction: 'Pattern: Many consumers experience concern when prices rise rapidly. — Hint: Replace `"Lots of"`, `"get pretty"`, `"go up"`, and `"fast"`.',
        prompt: 'Upgrade this casual sentence for a formal research report: `"Lots of people get pretty worried when prices go up fast."`',
        modelAnswer: 'Many households experience significant concern when consumer prices rise rapidly.',
      },
      {
        id: 'm20_t10_gp2',
        instruction: 'Pattern: Following our call, could you please resend the PDF attachment? — Hint: Drop `"Pursuant to"`, remove `"failed to"`, and use a polite `"Could you..."` request.',
        prompt: 'Rewrite this stiff/abrupt message into clear polite workplace English: `"Pursuant to our call, you failed to attach the PDF; resend it ASAP."`',
        modelAnswer: 'Following our call, it looks like the PDF attachment wasn’t included—could you please resend it when you have a moment?',
      },
    ],
    interactiveExercises: [
      {
        id: 'm20_t10_ex01',
        type: 'multiple_choice',
        prompt: 'Which sentence maintains a consistent FORMAL ACADEMIC register without stiff jargon?',
        options: [
          'The results pretty much prove that urban trees are super awesome for cooling.',
          'Urban green canopies significantly reduce daytime street temperatures.',
          'Pursuant to meteorological observation, arboreal canopies effectuate thermal reduction.',
          'Kids and grown-ups really dig hanging out under city trees in July.',
        ],
        correctAnswer: 'Urban green canopies significantly reduce daytime street temperatures.',
        hint: 'Avoid slang (`pretty much, awesome, dig`), and avoid inflated pseudo-legalese (`effectuate`).',
        explanation: 'Clear, precise academic vocabulary (`significantly reduce`) delivers authority and effortless readability.',
      },
      {
        id: 'm20_t10_ex02',
        type: 'fill_in_blank',
        prompt: 'Replace the casual phrasal verb with a formal single verb: "The board decided to ___ (put off) the vote until October."',
        correctAnswer: 'postpone',
        acceptableAnswers: ['postpone', 'defer', 'delay'],
        hint: 'Single formal verb meaning `"reschedule to a later date"`.',
        explanation: '`"Postpone"` (or `"defer"`) cleanly upgrades conversational `"put off"`.',
      },
      {
        id: 'm20_t10_ex03',
        type: 'sentence_correction',
        prompt: 'Fix the ambiguous pronoun clearly: `"After Leo called Sam, he booked the hotel room."` (Assume Sam booked it)',
        correctAnswer: 'After Leo called him, Sam booked the hotel room.',
        acceptableAnswers: [
          'After Leo called him, Sam booked the hotel room.',
          'Sam booked the hotel room after Leo called him.',
        ],
        hint: 'Put `"Sam"` clearly as the subject of `"booked"`.',
        explanation: 'Naming `"Sam"` directly before `"booked"` removes all doubt about who made the reservation.',
      },
    ],
    quiz: [
      {
        id: 'm20_t10_q01',
        question: 'Which change BEST improves clarity in `"It is not impossible that the team may not reject the draft"`?',
        options: [
          'Add another negative ("not impossible that they won’t")',
          'Rewrite positively: `"The team may accept the draft."`',
          'Replace `"draft"` with `"utilization"`',
          'Add an exclamation mark',
        ],
        correctIndex: 1,
        explanation: 'Unwinding stacked negatives into plain positive phrasing restores immediate clarity.',
      },
      {
        id: 'm20_t10_q02',
        question: 'Which phrase represents a REGISTER CLASH inside a formal executive memo?',
        options: [
          'Quarterly operating costs declined by four percent.',
          'Preliminary audits confirm full compliance.',
          'We recommend extending the pilot program, which sounds totally cool.',
          'Further testing will begin early next month.',
        ],
        correctIndex: 2,
        explanation: 'Dropping casual slang (`totally cool`) inside an otherwise formal memo creates an abrupt register clash.',
      },
    ],
    summary:
      'Align vocabulary, contractions, and phrasal vs single-word verbs to your audience’s register; soften demands into polite requests; resolve competing pronouns; and choose direct positive clarity over double negatives or stiff jargon.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m20_t11',
    title: 'Proofreading and Self-Correction Strategies',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Apply a systematic multi-pass proofreading routine instead of reading passively from top to bottom.',
      'Read backward, read aloud, and audit high-yield grammar zones (subject–verb agreement, tense shifts, articles, prepositions, punctuation).',
      'Build a personalized "personal error log" to eliminate recurring individual habits permanently.',
    ],
    introduction:
      'Why do typos and missing `-s` endings hide right in front of your eyes five seconds after you finish writing? Because your brain reads what it **MEANT** to write, not what sits on the screen! Professional editors use targeted multi-pass tricks to force the eye to catch what auto-complete misses.',
    definition:
      'Proofreading and self-correction are structured final-stage editing strategies—such as reading aloud, separating content checks from grammar passes, checking backward sentence by sentence, and auditing personal high-frequency error patterns—to catch grammar, usage, punctuation, and spelling defects.',
    detailedEnglishExplanation:
      'Stop trying to spot EVERY kind of error in a single quick skim—run a disciplined **4-PASS PROOFREADING ROUTINE**: (1) **PASS 1 — COOL-DOWN & READ ALOUD**: Step away even for two minutes (or read from printed/zoomed-out view), then read ALOUD slowly. Your ear instantly catches missing words (`"the"` / `"to"`), awkward rhythm, run-ons, and clunky repetition! (2) **PASS 2 — VERB & AGREEMENT SCAN**: Point to every finite verb: does it match the true head Subject across prepositional phrases (`"The list of new rules IS..."`), and did tense accidentally flip between Present and Past mid-paragraph? (3) **PASS 3 — DETERMINERS, PRONOUNS & MODIFIERS**: Check countable singular nouns (`a/an/the` missing?), `its/it’s` and `their/there`, and dangling opening participles. (4) **PASS 4 — PUNCTUATION & SPELLING (Backward Read)**: Read the last sentence first, working backward one sentence at a time to strip away story momentum so comma splices, fragments, and homophones (`affect/effect`, `then/than`) pop right off the page!',
    rulesAndStructures: [
      {
        ruleTitle: 'The 4-Pass Editing Sequence',
        pattern: '1. Read Aloud (ear) -> 2. Verb/Tense/SVA Scan -> 3. Articles/Pronouns/Word Pairs -> 4. Backward Punctuation Pass',
        explanation:
          'Separating passes prevents cognitive overload and catches three times more errors than one general read-through.',
        examples: [
          'SVA catch: The price of winter flights [plural decoy] HAS risen. (head: price)',
          'Homophone catch: They checked their notes, then compared results—better THAN expected.',
        ],
      },
      {
        ruleTitle: 'Personal Error Log Strategy',
        pattern: 'Track Your Top 3 Habit Mistakes -> Run Targeted Search Before Submitting',
        explanation:
          'Everyone has predictable blind spots (e.g., forgetting third-person `-s`, dropping `the`, or comma-splicing `however`). Write down your own top three and scan ONLY for those before clicking Send!',
        examples: [
          'Quick scan for "however": ensure ";" or "." precedes it every single time.',
          'Quick scan for "it’s / its": expand "it is" mentally on every occurrence.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Reading aloud slowly, checking capital letters/periods, third-person `-s`, and `a/an/the`.',
        explanation:
          'Before turning in ANY paragraph, read it quietly out loud with your finger under each line. Check three quick questions: (1) Does every sentence start with a capital and end with `.` / `?`? (2) Did `he / she / it` verbs get `-s`? (3) Did every single countable thing (`a book`, `the key`) get a determiner?',
        keyRules: [
          'Read aloud slowly so your ear catches missing small words (`a, the, is, to`).',
          'Check every `he/she/it` present verb for `-s`.',
        ],
        examples: [
          'Caught by ear: "Maya go to library every Monday." -> Fixed: "Maya goes to the library every Monday."',
          'Caught by check: "There is three chairs." -> Fixed: "There are three chairs."',
        ],
      },
      Intermediate: {
        focus: 'Subject–verb agreement across `of`-phrases, irregular past/V3 checks, comma splices, and `than/then`, `its/it’s`.',
        explanation:
          'Never trust spellcheck alone! Spellcheck lets *"There waiting over their"* pass untouched because every word is spelled right. Run a deliberate homophone & boundary check: check every `,` between clauses, every `than/then`, every `affect/effect`, and cross out `of ...` phrases in long subjects (`"One [of the three laptops] IS missing"`).',
        keyRules: [
          'Cross out middle `of / with / in` phrases mentally to find the real Subject for verb agreement.',
          'Remember spellcheck misses real-word typos (`form/from`, `then/than`, `their/there`).',
        ],
        examples: [
          'Trap: A box of fragile glass ornaments were delivered. -> Fixed: A box [of ...] WAS delivered.',
          'Trap: This route is shorter then the bridge. -> Fixed: ...shorter THAN the bridge.',
        ],
      },
      Advanced: {
        focus: 'Backward-reading punctuation audits, parallel-list audits, tense-shift verification, and modal/conditional consistency.',
        explanation:
          'Under exam or publication deadlines, reserve the final 3–5 minutes strictly for a **structured backward-then-verb pass**: verify that academic claims stay consistently in Present Simple while past case studies stay in Past Simple, verify every semicolon/colon contract, inspect every `-ing` opener for dangling subjects, and trim empty filler.',
        keyRules: [
          'Separate general timeless literature claims (Present Simple) from specific study events (Past Simple) consistently.',
          'Reserve dedicated final minutes—never write right up to the buzzer with zero proofreading.',
        ],
        examples: [
          'Tense shift fixed: "The 2021 study examined commute times and finds..." -> "...examined commute times and found..."',
          'Parallel check fixed: "The guide covers installation, troubleshooting, and how to back up files." -> "...installation, troubleshooting, and backing up files."',
        ],
      },
    },
    examples: [
      'Read aloud (catches missing words)',
      'Cross out "of"-phrases (catches SVA)',
      'Read backward (catches fragments)',
      'Audit personal top-3 habits',
    ],
    exampleSentences: [
      {
        english: 'The box of fragile ceramic bowls was carefully cushioned before shipping.',
        usageContext: 'Proofreading Subject-Verb Agreement by ignoring plural decoy ("bowls") after "of"',
        highlightFocus: 'The box [of fragile ceramic bowls] was',
        whyCorrect: 'Matches singular head noun "box" cleanly to singular "was".',
      },
      {
        english: 'Today’s battery performs better than last year’s model; however, charging still takes two hours.',
        usageContext: 'Catching both `than/then` homophone and `; however,` boundary during targeted pass',
        highlightFocus: 'better than ... ; however,',
        whyCorrect: 'Passes both homophone check (`than` comparison) and punctuation boundary check.',
      },
      {
        english: 'Each of the final candidates submitted a portfolio, completed a timed task, and answered panel questions.',
        usageContext: 'Combined SVA (`Each -> submitted`), parallel past tense, and list-verb consistency',
        highlightFocus: 'submitted ..., completed ..., and answered',
        whyCorrect: 'All three parallel predicates keep consistent simple past tense.',
      },
    ],
    realLifeUsage: [
      'Checking IELTS/PTE essays in the last 3 minutes to recover easy grammar and spelling points.',
      'Doing a fast 30-second self-audit before hitting Send on important client or job emails.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Relying on Automated Spellcheck vs Human Targeted Passes',
        differenceSummary:
          'Automated spellcheck catches misspelled non-words (*"recieve"*), yet completely misses valid-word homophones (`then/than`, `their/there`), SVA decoys, and missing words (`"I went store"`).',
        contrastExampleA: 'Missed by basic spellcheck: *The collection of rare stamps were sold then expected.',
        contrastExampleB: 'Caught by targeted audit: The collection of rare stamps was sold earlier than expected.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'The quality of the outdoor recordings were clearer then I expected.',
        correct: 'The quality of the outdoor recordings was clearer than I expected.',
        why: 'Singular head `"quality"` takes `"was"`, and comparisons require `"than"` (not time adverb `"then"`).',
      },
      {
        incorrect: 'She walked into the room, turned on the lamp, and checks her voicemail.',
        correct: 'She walked into the room, turned on the lamp, and checked her voicemail.',
        why: 'Verb-pass audit catches the accidental mid-sentence jump from Past (`walked, turned`) to Present (`checks`).',
      },
      {
        incorrect: 'There are a list of updated safety procedures on the bulletin board.',
        correct: 'There is a list of updated safety procedures on the bulletin board.',
        why: 'In `"There is/are"`, match the verb to the real noun right after it (`a list` -> singular `is`).',
      },
    ],
    guidedPractice: [
      {
        id: 'm20_t11_gp1',
        instruction: 'Pattern: is damaged; however, it’s still sealed. — Hint: Fix `"One ... are"`, `, however`, and `"its"` (= it is).',
        prompt: 'Run a 3-point proofreading pass (SVA, homophone, punctuation) on: `"One of the newly arrived crates are damaged, however its still sealed."`',
        modelAnswer: 'One of the newly arrived crates is damaged; however, it’s still sealed.',
      },
      {
        id: 'm20_t11_gp2',
        instruction: 'Pattern: dropped off ... and left — Hint: Match `"Yesterday"` and `"left"` with Past Simple.',
        prompt: 'Catch and repair the tense shift: `"Yesterday the courier drops off the samples and left a receipt."`',
        modelAnswer: 'Yesterday the courier dropped off the samples and left a receipt.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm20_t11_ex01',
        type: 'multiple_choice',
        prompt: 'Which sentence passes EVERY proofreading check (SVA, homophones, tense consistency, punctuation)?',
        options: [
          'A tray of freshly baked scones were placed beside the coffee urn.',
          'Because we left twenty minutes earlier then usual.',
          'Neither of the spare batteries holds a full charge; therefore, bring a power bank.',
          'Each participant received a folder, signed the sheet, and leaves quietly.',
        ],
        correctAnswer: 'Neither of the spare batteries holds a full charge; therefore, bring a power bank.',
        hint: 'Check `"Neither"` (singular `holds`), `; therefore,`, `then/than`, fragment, and tense shift.',
        explanation: '`"Neither"` properly takes singular `"holds"`, and `; therefore,` cleanly separates both independent clauses.',
      },
      {
        id: 'm20_t11_ex02',
        type: 'fill_in_blank',
        prompt: 'Choose `than` or `then`: "Check the pressure gauge first, and ___ open the main valve—much safer ___ guessing." (separate by comma or write first blank `then`)',
        correctAnswer: 'then',
        acceptableAnswers: ['then', 'then, than'],
        hint: 'First blank = next in time sequence (`then`).',
        explanation: '`"Then"` signals next step in time (`first ... and then`), whereas `"than"` compares (`safer than`).',
      },
      {
        id: 'm20_t11_ex03',
        type: 'sentence_correction',
        prompt: 'Proofread and fix all three slips: `"The price of seasonal ferries have risen higher then last summer, so we took the bridge instead."`',
        correctAnswer: 'The price of seasonal ferries has risen higher than last summer, so we took the bridge instead.',
        acceptableAnswers: [
          'The price of seasonal ferries has risen higher than last summer, so we took the bridge instead.',
          'The price of seasonal ferries has risen higher than last summer’s, so we took the bridge instead.',
        ],
        hint: 'Check `"The price ... have"`, `"higher then"`, and verify tense/punctuation.',
        explanation: 'Fixes singular `"price -> has risen"` and comparative `"than"`.',
      },
    ],
    quiz: [
      {
        id: 'm20_t11_q01',
        question: 'Why is reading sentences BACKWARD (from the final sentence up to the first) so effective for punctuation proofreading?',
        options: [
          'Because English grammar reads from right to left',
          'It breaks your brain’s story-anticipation habit so fragments, splices, and typos stand out visibly',
          'It automatically checks vocabulary difficulty',
          'It removes all adjectives',
        ],
        correctIndex: 1,
        explanation: 'Disrupting narrative flow stops your brain from auto-filling what you meant to write, exposing structural flaws.',
      },
      {
        id: 'm20_t11_q02',
        question: 'In `"A series of three sudden power surges ___ damaged the router"`, which auxiliary matches the true head subject?',
        options: ['have', 'has', 'were', 'are'],
        correctIndex: 1,
        explanation: 'Singular head noun `"series"` (despite plural `"surges"` inside the `of`-phrase) requires singular `"has"`.',
      },
    ],
    summary:
      'Proofread systematically across focused passes—read aloud for flow, verify verbs and head-noun agreement across `of`-phrases, audit homophones (`than/then`, `its/it’s`), and scan backward for fragments and splices.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m20_t12',
    title: 'Grammar for Professional and Exam Writing',
    difficultyLevel: 'Advanced',
    cefrReference: 'C1-C2',
    estimatedStudyTimeMinutes: 16,
    learningObjectives: [
      'Combine advanced grammatical range (complex clauses, passive voice, modals, conditionals, inversion) naturally in IELTS, PTE, TOEFL, and executive writing.',
      'Describe trends, comparisons, and data accurately using prepositions (`by`, `to`, `from`, `at`) and precise verb–adverb collocations.',
      'Avoid the "fake complexity" trap—long tangled sentences stuffed with unnatural jargon that hurt readability and score.',
    ],
    introduction:
      'Whether you are aiming for Band 8+ in IELTS/PTE, writing a persuasive cover letter, or drafting a quarterly briefing for leadership, top scores never come from stuffing big words into 50-word tangles. They come from **controlled grammatical range**: matching the exact structure to the exact job—clearly, naturally, and accurately.',
    definition:
      'Professional and exam writing integrates grammatical range (complex subordination, relative clauses, passive reporting, hedging, conditionals, inversion, and parallelism) with genre-specific accuracy—especially trend/data prepositions, paragraph cohesion, and error-free control.',
    detailedEnglishExplanation:
      'High-scoring writing in exams (IELTS, PTE, TOEFL) and workplaces rests on FOUR pillars: (1) **TREND & DATA GRAMMAR (Reports / Task 1)**: Master the preposition difference—`rose BY 15%` (size of change), `rose FROM 20% TO 35%` (endpoints), `peaked AT 80%` (level), `a 15% rise IN ridership` (`rise IN + topic`, `OF + amount`!). Pair verbs + adverbs (`rose steadily`) or adjectives + nouns (`saw a steady rise`). (2) **BALANCED ARGUMENT GRAMMAR (Essays / Task 2 & Proposals)**: Build cohesive topic sentences, concede smartly (`While initial costs remain high, long-term savings...`), hedge responsibly (`may`, `tend to`), and deploy **1–2 natural advanced structures** per essay (e.g., a cleft `"What matters most is..."`, participle clause, or conditional inversion) rather than forcing all of them into every line! (3) **PROFESSIONAL EMAIL & MEMO PRECISION**: Lead with purpose (`"I’m writing to confirm..."`), keep paragraphs short, and use clear active action requests (`"Please review by Thursday"`). (4) **RANGE + ACCURACY BALANCE**: Examiners penalize a broken complex sentence more heavily than a crisp simple sentence—only deploy structures you control reliably!',
    rulesAndStructures: [
      {
        ruleTitle: 'Data & Trend Preposition Precision',
        pattern: 'rose/fell BY [amount] | FROM [start] TO [end] | peaked AT [level] | a [size] rise IN [metric]',
        explanation:
          'Never confuse `"rose to 20%"` (ended at 20%) with `"rose by 20%"` (increased by 20 percentage points/percent).',
        examples: [
          'Solar capacity climbed from 12 GW in 2018 to 30 GW in 2024—a rise of 18 GW.',
          'Daily ridership saw a sharp decline of 14% in February before stabilizing at 42,000.',
        ],
      },
      {
        ruleTitle: 'High-Impact Essay & Executive Structures',
        pattern: 'Concession (While/Although X, Y)  |  Cleft Focus (What X shows is...)  |  Balanced Parallelism  |  Targeted Conditional',
        explanation:
          'Place concession first and your core thesis/recommendation in the main clause; mix crisp simple summary sentences with complex analyses.',
        examples: [
          'While automated tools speed up screening, human judgment remains indispensable in final hiring.',
          'Were cities to expand dedicated bus corridors, peak-hour congestion would drop measurably.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Clear paragraph topic sentences, simple connectors (`First, However, In conclusion`), and basic trend descriptions.',
        explanation:
          'Even at A2–B1, clean clear sentences beat messy long ones! Start every paragraph with one clear main sentence, give one concrete example (`For example, ...`), and keep your verbs accurate.',
        keyRules: [
          'Keep sentences under 20 words until you control connectors smoothly.',
          'Check `"rose from X to Y"` and `"For example,"` punctuation.',
        ],
        examples: [
          'Public parks improve city life. For example, families gather there on weekends.',
          'Bus ticket sales increased from 400 to 650 in May.',
        ],
      },
      Intermediate: {
        focus: 'Combining trend Verb+Adverb and Noun+Adjective patterns, concession openers (`Although/While`), and email clarity.',
        explanation:
          'Avoid repeating `"increased... increased... increased..."` in data reports by alternating Verb + Adverb (`"Output grew steadily"`) with `There was / [Subject] saw + Adj + Noun` (`"Output saw a steady growth"` / `"There was steady growth in output"`). In essays, pair `"While X offers benefits, Y requires attention"` for balanced structure.',
        keyRules: [
          'Alternate `Verb + Adverb` (`fell sharply`) and `Adj + Noun` (`a sharp fall in...`).',
          'Open polite work emails directly (`"I’m writing to share Friday’s agenda"`).',
        ],
        examples: [
          'Online registrations rose steadily in April, followed by a modest dip in May.',
          'While remote courses widen access, learners still benefit from structured deadlines.',
        ],
      },
      Advanced: {
        focus: 'Integrating cleft sentences, participial synthesis, formal conditionals, and crisp hedging without sacrificing readability.',
        explanation:
          'To demonstrate effortless C1–C2 grammatical range in PTE/IELTS or executive briefs: (1) Open key paragraphs with a concise **participle or concession frame** (`"Having piloted the workflow across three branches, our team identified..."`); (2) Focus crucial claims using **What-clefts** (`"What distinguishes high-performing transit systems is reliable frequency rather than fare discounts"`); (3) Guard **readability** ruthlessly—never pack three nested `which`-clauses into one sentence just to look `"advanced"`.',
        keyRules: [
          'Pair grammatical variety with 100% clause control—prefer two crisp accurate clauses over one tangled run-on.',
          'Use `by` vs `to` vs `of` accurately in quantitative reports without exception.',
        ],
        examples: [
          'What separates durable infrastructure policy from short-term fixes is sustained maintenance funding.',
          'Not only did rail ridership surpass 2019 levels, but off-peak usage also climbed by twelve percent.',
        ],
      },
    },
    examples: [
      'rose by 15% / peaked at 84%',
      'While X..., Y remains...',
      'What matters most is...',
      'Not only did it..., but...',
    ],
    exampleSentences: [
      {
        english: 'Between 2019 and 2024, renewable generation climbed from 28% to 47%, representing a rise of 19 percentage points.',
        usageContext: 'Accurate trend reporting pairing "from ... to" endpoints with "a rise of"',
        highlightFocus: 'climbed from 28% to 47%, representing a rise of',
        whyCorrect: 'Combines exact data prepositions with a smooth participial summary clause.',
      },
      {
        english: 'While expanding highway lanes may ease congestion temporarily, investing in frequent rail offers a more sustainable solution.',
        usageContext: 'Balanced Band-8+ concession thesis framing counterargument before stronger main claim',
        highlightFocus: 'While expanding ... may ease ... , investing in frequent rail offers',
        whyCorrect: 'Uses gerund subjects, hedged modal `"may"`, and clear main-clause emphasis.',
      },
      {
        english: 'What distinguishes lasting team habits from brief slogans is consistent daily follow-through.',
        usageContext: 'Focused `What`-cleft sentence highlighting the key executive takeaway',
        highlightFocus: 'What distinguishes ... is consistent daily follow-through',
        whyCorrect: 'Singular `What`-clause subject takes singular `"is"` cleanly for rhetorical impact.',
      },
    ],
    realLifeUsage: [
      'Maximizing IELTS Writing Task 1 & 2, PTE Summarize Written Text / Essay, and TOEFL Academic Discussion scores.',
      'Writing clear, persuasive cover letters, project post-mortems, and quarterly business reviews.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: '`rose BY 10%` vs `rose TO 10%` vs `a rise OF 10%`',
        differenceSummary:
          'After a verb, `by` gives the size of change and `to` gives the final endpoint; after a noun (`a rise`), `of` gives the amount and `in` names the metric.',
        contrastExampleA: 'Verb: Costs rose by $200 (change) from $800 to $1,000 (endpoints).',
        contrastExampleB: 'Noun: There was a 25% rise in (metric) energy costs—an increase of (amount) $200.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'From 2020 to 2023, digital sales increased to 15 percent (when rising from 30% to 45%).',
        correct: 'From 2020 to 2023, digital sales increased by 15 percentage points, reaching 45 percent.',
        why: 'Use `"by"` for the size of increase and `"to"` only for the final level reached.',
      },
      {
        incorrect: 'In spite of the new policy which was introduced in March helped some drivers, many residents complained.',
        correct: 'Although the new policy introduced in March helped some drivers, many residents complained.',
        why: 'Avoid tangled `"In spite of + clause"` hybrids—use `"Although"` + reduced modifier `"introduced in March"`.',
      },
      {
        incorrect: 'What companies really need to thrive are reliable planning and clear communication.',
        correct: 'What companies really need to thrive is reliable planning and clear communication.',
        why: 'Wait—check carefully: with plural complement `"reliable planning and clear communication"`, `"are"` actually occurs in usage, yet singular `"is"` stays safest when treating the compound idea as one quality, or rewrite cleanly: `"To thrive, companies need reliable planning and clear communication."`',
      },
    ],
    guidedPractice: [
      {
        id: 'm20_t12_gp1',
        instruction: 'Pattern: increased by 50 (25%) from 200 ... to 250... — Hint: Use `by` for the difference (50) and `from ... to` for the two values.',
        prompt: 'Describe this data accurately: `"Gym memberships were 200 in January and reached 250 in June."` (Use `"increased by"` and `"from ... to"`)',
        modelAnswer: 'Gym memberships increased by 50—from 200 in January to 250 in June.',
      },
      {
        id: 'm20_t12_gp2',
        instruction: 'Pattern: While online workshops ..., hands-on labs... — Hint: Background the travel savings in `"While..."` and emphasize in-person labs in the main clause.',
        prompt: 'Synthesize into one strong Band-8+ thesis sentence using `"While..."`: `"Online workshops save travel costs. Hands-on labs still need in-person mentoring."`',
        modelAnswer: 'While online workshops save travel costs, hands-on technical labs still benefit significantly from in-person mentoring.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm20_t12_ex01',
        type: 'multiple_choice',
        prompt: 'Select the trend sentence that uses quantitative prepositions ACCURATELY (`2021: 40 units -> 2024: 65 units`):',
        options: [
          'Between 2021 and 2024, output rose to 25 units.',
          'Between 2021 and 2024, output saw a 25-unit increase of 65.',
          'Between 2021 and 2024, output rose by 25 units, climbing from 40 to 65.',
          'Output peaked by 65 units in 2024.',
        ],
        correctAnswer: 'Between 2021 and 2024, output rose by 25 units, climbing from 40 to 65.',
        hint: 'Use `by` for the difference (+25), `from ... to` for endpoints (40 to 65), and `at` for peak.',
        explanation: 'Accurately pairs `by 25` (amount changed) with `from 40 to 65` (endpoints).',
      },
      {
        id: 'm20_t12_ex02',
        type: 'fill_in_blank',
        prompt: 'Complete the nominal data phrase: "The city recorded a dramatic 30% decline ___ downtown car traffic."',
        correctAnswer: 'in',
        acceptableAnswers: ['in'],
        hint: 'Preposition naming the metric after `"a rise / fall / decline"`.',
        explanation: 'Use `"decline IN [metric]"` and `"decline OF [amount]"`.',
      },
      {
        id: 'm20_t12_ex03',
        type: 'sentence_correction',
        prompt: 'Upgrade this basic note into a clean executive concession thesis: `"AI tools write drafts fast. Human editors still must verify facts."` (Start with `While`)',
        correctAnswer: 'While AI tools write drafts quickly, human editors must still verify facts.',
        acceptableAnswers: [
          'While AI tools write drafts quickly, human editors must still verify facts.',
          'While AI tools draft text quickly, human editors must still verify every fact.',
        ],
        hint: 'Fix `"fast"` -> `"quickly"` if helpful, join with `"While ... , ..."`.',
        explanation: 'Concessive `"While"` frames the speed benefit before spotlighting essential human verification.',
      },
    ],
    quiz: [
      {
        id: 'm20_t12_q01',
        question: 'Which sentence demonstrates NATURAL C1–C2 grammatical range without tangled clutter?',
        options: [
          'Notwithstanding the implementation of regulatory guidelines which were enacted previously, noncompliance persisted.',
          'Although updated safety rules took effect in March, several vendors still missed deadlines.',
          'In spite of that new rules happened in March, vendors missed deadlines.',
          'Because of new rules, so vendors still missed deadlines.',
        ],
        correctIndex: 1,
        explanation: 'Clear subordination (`Although ... took effect`) delivers crisp formality without bureaucratic clutter or broken syntax.',
      },
      {
        id: 'm20_t12_q02',
        question: 'In a data summary, if unemployment goes down from `8%` to `5%`, how do you state that accurately?',
        options: [
          'Unemployment fell to 3 percentage points.',
          'Unemployment fell by 3 percentage points, from 8% to 5%.',
          'Unemployment peaked from 5% to 8%.',
          'There was a fall of 8% in 5%.',
        ],
        correctIndex: 1,
        explanation: 'Use `"by"` for the size of drop (`by 3 percentage points`) and `"from ... to"` for starting/ending rates.',
      },
    ],
    summary:
      'Excel in professional and exam writing by pairing exact trend prepositions (`rose by / from ... to / peaked at / rise in`) with balanced concessions, targeted clefts/conditionals, clear conciseness, and disciplined accuracy over fake complexity.',
  }),
];
