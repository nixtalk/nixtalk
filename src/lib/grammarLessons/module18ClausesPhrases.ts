import { AcademyLessonContentSchema } from '../../types/englishAcademy';
import { buildGrammarLesson } from './lessonBuilder';

export const MODULE_18_LESSONS: AcademyLessonContentSchema[] = [
  buildGrammarLesson({
    id: 'en_gram_m18_t01',
    title: 'Phrases vs Clauses',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 12,
    learningObjectives: [
      'Distinguish a phrase (no finite Subject + Verb core) from a clause (contains a Subject + finite Verb).',
      'Explain why participles ("running down the hall") and infinitives ("to win the prize") form phrases rather than clauses.',
      'Spot sentence fragments created by mistaking a long phrase for a full clause.',
    ],
    introduction:
      'Every English sentence is built from two fundamental LEGO bricks: phrases and clauses. Once you can tell immediately whether a group of words has a working Subject + finite Verb engine inside it, sentence structure, commas, and fragment fixes become effortless.',
    definition:
      'A phrase is a related group of words working as a single grammatical unit WITHOUT both a subject and a finite verb ("on the top shelf", "having finished lunch"), whereas a clause IS a grammatical unit that contains both a subject and a finite verb ("when the rain stopped").',
    detailedEnglishExplanation:
      'Run ONE simple test to separate any phrase from any clause: look for a **Subject + Finite Verb** pair (a verb showing tense, person, or modal time like "runs, walked, has arrived, will open"). (1) PHRASE (No Subject + Finite Verb): Even a 12-word prepositional or participial group is STILL only a phrase if its verb is non-finite ("to-infinitive", "-ing" without "be", or bare V3 without "have/be")—for example, `"Standing beside the old stone fountain in the center of the park"` has NO finite verb, so it is a phrase! (2) CLAUSE (Has Subject + Finite Verb): Even a tiny two-word unit like `"Birds sing"` or `"because he left"` HAS a Subject (`Birds`, `he`) + a finite Verb (`sing`, `left`), so it IS a clause!',
    rulesAndStructures: [
      {
        ruleTitle: 'The Subject + Finite Verb Test',
        pattern: 'Phrase = NO Subject + Finite Verb  |  Clause = Subject + Finite Verb',
        explanation:
          'Verbals ("to wait", "waiting", "broken") alone do NOT count as finite clause verbs unless paired with a tense-carrying auxiliary ("was waiting", "has broken").',
        examples: [
          'Phrase: "after the long winter storm" / "to catch the early ferry"',
          'Clause: "after the winter storm ended" / "so we caught the early ferry"',
        ],
      },
      {
        ruleTitle: 'Punctuating Introductory Phrases vs Fragments',
        pattern: 'Introductory Phrase, + Main Clause  (NEVER Phrase. Alone as a sentence)',
        explanation:
          'Long phrases look impressive yet still cannot stand alone as complete sentences—attach them cleanly to a main clause.',
        examples: [
          'Fragment (Phrase alone): "Walking quickly along the quiet river path."',
          'Complete Sentence: "Walking quickly along the quiet river path, we spotted an otter."',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Checking whether a word group has a "who/what" + a real tense verb.',
        explanation:
          'Ask two quick questions: Who is doing it? What tense verb are they doing? `"In the blue jacket"` has NO action verb -> Phrase! `"He wore a blue jacket"` has `"He"` + `"wore"` -> Clause!',
        keyRules: [
          'No subject + real verb = Phrase ("under the wooden desk").',
          'Subject + real verb = Clause ("she sat under the desk").',
        ],
        examples: [
          'Phrase: before sunrise',
          'Clause: before the sun rose',
        ],
      },
      Intermediate: {
        focus: 'Separating prepositional/participial/infinitive phrases from subordinate clauses with "because / after / when / although".',
        explanation:
          'Notice how the exact same idea can be written as EITHER a phrase OR a clause depending on the connector: `"During the heavy rain"` (preposition + noun = Phrase) vs `"While it rained heavily"` (conjunction + Subject + Verb = Clause). Beware `-ing` and `to + V1` lookalikes: `"Finishing the test early"` has NO subject and NO tense auxiliary, so it is a phrase!',
        keyRules: [
          'Preposition + Noun = Phrase ("despite the delay").',
          'Conjunction + Subject + Verb = Clause ("although it was delayed").',
        ],
        examples: [
          'Phrase: Having locked the studio door, Maya headed home.',
          'Clause: After Maya locked the studio door, she headed home.',
        ],
      },
      Advanced: {
        focus: 'Absolute phrases ("Her bags packed, she called a cab"), verbless clauses, and spotting disguised fragments in formal writing.',
        explanation:
          'Academic writers often compose 15-word noun or appositive phrases (`"A breakthrough once thought impossible outside specialized cryogenic laboratories"`)—still a PHRASE because `"thought"` is a reduced participle, not a finite main verb! Distinguish also nominative absolute phrases (`"Weather permitting, we launch at dawn"`), which supply a noun + participle modifying the entire clause without forming an independent finite clause.',
        keyRules: [
          'Length never turns a phrase into a clause—always test for a finite main verb.',
          'Attach absolute phrases (`"Engines humming, the ferry pulled away"`) cleanly with commas.',
        ],
        examples: [
          'Phrase (appositive): A veteran architect with thirty years of coastal projects, Elena led the review.',
          'Absolute Phrase: All tickets having been sold, the box office closed early.',
        ],
      },
    },
    examples: [
      'on the wooden shelf (phrase)',
      'to win the medal (phrase)',
      'when the bell rang (clause)',
      'birds fly south (clause)',
    ],
    exampleSentences: [
      {
        english: 'Before the morning briefing, the team reviewed all safety logs.',
        usageContext: 'Prepositional phrase ("Before the morning briefing") introducing a main clause',
        highlightFocus: 'Before the morning briefing',
        whyCorrect: '"Before the morning briefing" contains only preposition + noun phrase (no finite verb), followed by a full main clause.',
      },
      {
        english: 'Before the morning briefing began, the team reviewed all safety logs.',
        usageContext: 'Subordinate clause ("Before the morning briefing began") with Subject + finite Verb',
        highlightFocus: 'Before the morning briefing began',
        whyCorrect: 'Adding finite verb "began" turns the prepositional phrase into a dependent time clause.',
      },
      {
        english: 'Hoping to beat the afternoon traffic, we packed the van at six.',
        usageContext: 'Participial phrase ("Hoping to beat...") linked to main clause',
        highlightFocus: 'Hoping to beat the afternoon traffic',
        whyCorrect: '"Hoping" without an auxiliary + subject is a participial phrase, properly attached by comma.',
      },
    ],
    realLifeUsage: [
      'Fixing incomplete bullet fragments when turning notes into formal paragraphs.',
      'Combining choppy sentences smoothly by compressing extra clauses into crisp phrases.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Prepositional Phrase (`during / despite / because of`) vs Adverbial Clause (`while / although / because`)',
        differenceSummary:
          'Prepositions govern noun phrases (`despite the fog`); conjunctions govern Subject + Verb clauses (`although it was foggy`).',
        contrastExampleA: 'Phrase: Because of the icy roads, buses ran slowly.',
        contrastExampleB: 'Clause: Because the roads were icy, buses ran slowly.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Standing outside in the pouring rain for twenty minutes.',
        correct: 'We stood outside in the pouring rain for twenty minutes.',
        why: 'A participial phrase alone ("Standing...") lacks a subject and finite verb, creating a sentence fragment.',
      },
      {
        incorrect: 'Despite she studied hard, she felt nervous before the oral exam.',
        correct: 'Despite studying hard, she felt nervous before the oral exam.',
        why: '"Despite" is a preposition and takes a noun/-ing phrase, not a full Subject + Verb clause (use "Although" for a clause).',
      },
      {
        incorrect: 'During the train was delayed, passengers read quietly.',
        correct: 'While the train was delayed, passengers read quietly.',
        why: '"During" takes only a noun phrase ("During the delay"); use "While" before a Subject + Verb clause.',
      },
    ],
    guidedPractice: [
      {
        id: 'm18_t01_gp1',
        instruction: 'Pattern: after + Subject + Verb — Hint: Give "the concert" an action verb in past or present tense.',
        prompt: 'Turn this phrase into a full clause by adding a subject and finite verb: `"after the concert"`',
        modelAnswer: 'after the concert ended (e.g., "After the concert ended, everyone cheered.")',
      },
      {
        id: 'm18_t01_gp2',
        instruction: 'Pattern: because of + Noun Phrase — Hint: Use "because of" + noun phrase.',
        prompt: 'Compress this clause into a prepositional phrase: `"because there was heavy snow"`',
        modelAnswer: 'because of the heavy snow',
      },
    ],
    interactiveExercises: [
      {
        id: 'm18_t01_ex01',
        type: 'identify_form',
        prompt: 'Is `"walking slowly along the crowded boardwalk at sunset"` a Phrase or a Clause?',
        options: ['Phrase', 'Clause'],
        correctAnswer: 'Phrase',
        hint: 'Look for a grammatical subject + tense-carrying finite verb.',
        explanation: 'Despite its length, it has only an "-ing" participle with no subject or finite verb—making it a Phrase.',
      },
      {
        id: 'm18_t01_ex02',
        type: 'multiple_choice',
        prompt: 'Which option is a CLAUSE rather than a phrase?',
        options: [
          'to repair the broken radiator before winter',
          'underneath the newly painted wooden bridge',
          'since the courier dropped off the crate',
          'having written three drafts of the report',
        ],
        correctAnswer: 'since the courier dropped off the crate',
        hint: 'Find the group containing a Subject ("who") + finite Verb ("did what").',
        explanation: '"the courier" (Subject) + "dropped off" (finite past verb) makes it a dependent Clause.',
      },
      {
        id: 'm18_t01_ex03',
        type: 'fill_in_blank',
        prompt: 'Choose `Despite` or `Although` for a PHRASE: "___ the sudden hailstorm, the outdoor market stayed busy."',
        correctAnswer: 'Despite',
        acceptableAnswers: ['Despite', 'despite'],
        hint: '"the sudden hailstorm" is a noun phrase, not a Subject + Verb clause.',
        explanation: 'Preposition "Despite" introduces a noun phrase; "Although" would require a full clause.',
      },
    ],
    quiz: [
      {
        id: 'm18_t01_q01',
        question: 'What MUST every clause contain that a phrase lacks?',
        options: [
          'At least five words and a comma',
          'A preposition and an adjective',
          'A subject paired with a finite (tense-carrying) verb',
          'A capital letter and a period',
        ],
        correctIndex: 2,
        explanation: 'A clause is defined structurally by having both a Subject and a finite Verb.',
      },
      {
        id: 'm18_t01_q02',
        question: 'Which sentence correctly fixes the phrase fragment *"To save electricity during peak summer afternoons."*?',
        options: [
          'To save electricity during peak summer afternoons, closing all blinds.',
          'To save electricity during peak summer afternoons, households closed their blinds.',
          'Saving electricity during peak summer afternoons.',
          'Because to save electricity during peak summer afternoons.',
        ],
        correctIndex: 1,
        explanation: 'Attaching the infinitive phrase to a main clause ("households closed their blinds") creates a complete sentence.',
      },
    ],
    summary:
      'A phrase works as a single unit without a Subject + finite Verb, while a clause contains both a Subject and a finite Verb; matching connectors (`despite` vs `although`) to phrases vs clauses prevents fragments.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m18_t02',
    title: 'Noun Phrases, Verb Phrases, Adjective Phrases, Adverb Phrases, Prepositional Phrases',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 15,
    learningObjectives: [
      'Identify the head word and grammatical function of all five major phrase types.',
      'Tell whether a Prepositional Phrase acts adjectivally (modifying a noun) or adverbially (modifying a verb).',
      'Build concise, natural-sounding noun and verb phrases without overloading modifiers.',
    ],
    introduction:
      'Individual words rarely work alone in real English—determiners, adjectives, auxiliaries, and prepositions cluster around one "head word" to act together like a super-noun, super-verb, super-adjective, or super-adverb. Naming these five phrase types lets you map any long sentence cleanly.',
    definition:
      'Phrases are categorized by their head word and role: Noun Phrases center on a noun/pronoun, Verb Phrases group auxiliaries + main verb, Adjective Phrases modify nouns around an adjective head, Adverb Phrases modify verbs/adjectives around an adverb head, and Prepositional Phrases open with a preposition + object to function adjectivally or adverbially.',
    detailedEnglishExplanation:
      'Identify each of the five phrase types by finding its **HEAD WORD** (the core anchor): (1) NOUN PHRASE (NP): Built around a noun/pronoun with determiners, pre-modifiers, and post-modifiers (`"the freshly painted wooden gate near the pond"` -> acts as Subject or Object). (2) VERB PHRASE (VP): All auxiliaries + main verb (`"might have been waiting"` -> carries tense, aspect, modal, voice). (3) ADJECTIVE PHRASE (AdjP): Centered on an adjective (`"extremely proud of her team"`, `"ready to start"` -> describes a noun). (4) ADVERB PHRASE (AdvP): Centered on an adverb (`"surprisingly quickly"`, `"quite often"` -> modifies verb/adj/adverb). (5) PREPOSITIONAL PHRASE (PP): `Preposition + Object` (`"on the top shelf"`, `"with great care"`). Note that a PP has NO independent job—it acts EITHER as an Adjective Phrase answering *Which one?* (`"the book ON THE DESK"`) OR as an Adverb Phrase answering *Where/When/How?* (`"She placed it ON THE DESK"`).',
    rulesAndStructures: [
      {
        ruleTitle: 'Head-Word Mapping of the Five Phrase Types',
        pattern: 'NP (head Noun)  |  VP (Aux + Main Verb)  |  AdjP (head Adj)  |  AdvP (head Adv)  |  PP (Prep + Object)',
        explanation:
          'Test a phrase by seeing if its single head word could hold the same grammatical slot alone ("The tall blue vase" -> "Vase").',
        examples: [
          'NP: "several handwritten letters from Lisbon" (head: letters)',
          'VP: "should have been inspected" (head: inspected)',
        ],
      },
      {
        ruleTitle: 'Dual Function of Prepositional Phrases',
        pattern: 'Noun + PP = Adjectival ("the key in my pocket")  |  Verb + PP = Adverbial ("waited in the lobby")',
        explanation:
          'Check what the prepositional phrase points to: if it identifies a noun ("Which key?"), it acts as an adjective; if it tells where/when/how a verb happens, it acts as an adverb.',
        examples: [
          'Adjectival PP: The cafe [across the street] sells almond croissants. (Which cafe?)',
          'Adverbial PP: We met Maya [across the street]. (Met where?)',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Spotting Noun Phrases, Verb Phrases, and simple Prepositional Phrases inside a sentence.',
        explanation:
          'Look at chunks instead of single words: `"The small black cat"` works together as one Noun Phrase; `"has been sleeping"` works together as one Verb Phrase; `"under the warm blanket"` is a Prepositional Phrase.',
        keyRules: [
          'Find the Noun + its helpers = Noun Phrase; find the Verb + helpers = Verb Phrase.',
          'Start at a preposition ("in, on, under, with, before") + its noun = Prepositional Phrase.',
        ],
        examples: [
          '[My younger brother] [is practicing] [on the piano].',
          '[That tall glass] looks [very fragile].',
        ],
      },
      Intermediate: {
        focus: 'Adjective Phrases vs Adverb Phrases, plus Prepositional Phrases embedded inside Noun Phrases.',
        explanation:
          'Be careful: an Adjective Phrase often wraps an adjective + prepositional complement (`"afraid of heights"`, `"keen on cycling"`), while an Adverb Phrase centers strictly on an adverb (`"almost immediately"`, `"remarkably well"`). Also spot nested PPs: `"the house [on the corner [of Elm Street]]"` functions inside ONE large Noun Phrase!',
        keyRules: [
          'Put an adjectival Prepositional Phrase right AFTER the noun it describes ("a letter with no stamp").',
          'Avoid dangling modifiers by placing adverbial/prepositional phrases close to what they modify.',
        ],
        examples: [
          'AdjP: Everyone seemed [genuinely excited about the trip].',
          'AdvP: The mechanic repaired the engine [far more quickly than expected].',
        ],
      },
      Advanced: {
        focus: 'Discontinuous/split verb phrases in questions, complex pre- vs post-modification in NPs, and misplaced PP ambiguity.',
        explanation:
          'Academic prose packs dense information into expanded Noun Phrases (`"recent empirical evidence regarding urban heat islands"`). Watch for ambiguous trailing Prepositional Phrases (`"I saw the hiker with binoculars"`—who had binoculars?). Move or rephrase ambiguous PPs (`"Using binoculars, I saw the hiker"`). Note also how questions split a Verb Phrase (`"Have [you] been working?"`).',
        keyRules: [
          'Resolve misplaced PP ambiguity by relocating the PP next to its true target.',
          'Recognize prepositional complements inside Adjective Phrases ("capable of lifting", "similar to ours").',
        ],
        examples: [
          'Ambiguous: The guard chased the intruder in a red jacket. -> Clearer: Wearing a red jacket, the guard chased the intruder.',
          'Dense NP: [A newly published survey of commuter habits] revealed a shift toward rail.',
        ],
      },
    },
    examples: [
      'the old library roof (NP)',
      'will have finished (VP)',
      'remarkably calm under pressure (AdjP)',
      'much too quickly (AdvP)',
      'behind the glass door (PP)',
    ],
    exampleSentences: [
      {
        english: 'The newly hired analyst has been working surprisingly efficiently since Monday.',
        usageContext: 'Combines NP ("The newly hired analyst"), VP ("has been working"), AdvP ("surprisingly efficiently"), and PP ("since Monday")',
        highlightFocus: 'surprisingly efficiently',
        whyCorrect: '"Surprisingly efficiently" centers on adverb "efficiently" to modify "has been working" cleanly.',
      },
      {
        english: 'Passengers eager for an early boarding time waited near Gate 4.',
        usageContext: 'Post-noun Adjective Phrase ("eager for an early boarding time") + Adverbial PP ("near Gate 4")',
        highlightFocus: 'eager for an early boarding time',
        whyCorrect: 'Adjective head "eager" + its PP complement directly modifies "Passengers".',
      },
      {
        english: 'That box with the fragile label belongs on the top shelf.',
        usageContext: 'One adjectival PP ("with the fragile label") + one adverbial PP ("on the top shelf")',
        highlightFocus: 'with the fragile label ... on the top shelf',
        whyCorrect: 'First PP identifies which box (adjectival); second PP tells where it belongs (adverbial).',
      },
    ],
    realLifeUsage: [
      'Expanding plain sentences naturally with vivid noun and adverb phrases without creating run-ons.',
      'Fixing confusing modifier placement in technical instructions ("Press the button on the left panel").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Adjectival Prepositional Phrase vs Adverbial Prepositional Phrase',
        differenceSummary:
          'Both look identical (`Prep + Noun`), yet an adjectival PP describes a preceding noun (*Which one?*), while an adverbial PP modifies a verb/clause (*Where/When/How?*).',
        contrastExampleA: 'Adjectival: We chose the trail [by the waterfall]. (identifies which trail)',
        contrastExampleB: 'Adverbial: We rested [by the waterfall]. (tells where we rested)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'She put the cracked vase on the shelf in the hallway with roses.',
        correct: 'She put the cracked vase with roses on the hallway shelf.',
        why: 'Keep the adjectival phrase ("with roses") directly beside the noun it modifies ("vase"), not trailing far behind "hallway".',
      },
      {
        incorrect: 'The team is capable for solving this quickly.',
        correct: 'The team is capable of solving this quickly.',
        why: 'Adjective phrases require the exact prepositional complement ("capable of", not *"capable for"*).',
      },
      {
        incorrect: 'They talked very quick during the call.',
        correct: 'They talked very quickly during the call.',
        why: 'An Adverb Phrase modifying an action verb ("talked") must have an adverb head ("quickly"), not an adjective ("quick").',
      },
    ],
    guidedPractice: [
      {
        id: 'm18_t02_gp1',
        instruction: 'Pattern: Verb Phrase (VP) — Hint: Look at the head word "missed" plus helping verbs.',
        prompt: 'Identify the phrase type of the bracketed words: `"Dr. Patel [might have missed] the early ferry."`',
        modelAnswer: 'Verb Phrase (modal + auxiliary + main verb)',
      },
      {
        id: 'm18_t02_gp2',
        instruction: 'Pattern: Prepositional Phrase acting as Adjective — Hint: Starts with preposition "with" and describes "folder".',
        prompt: 'Identify the phrase type AND job: `"The folder [with blue tabs] contains tax forms."`',
        modelAnswer: 'Prepositional Phrase (acting adjectivally to tell which folder)',
      },
    ],
    interactiveExercises: [
      {
        id: 'm18_t02_ex01',
        type: 'identify_form',
        prompt: 'What kind of phrase is `"deeply proud of her students"` in `"The mentor felt deeply proud of her students"`?',
        options: ['Noun Phrase', 'Verb Phrase', 'Adjective Phrase', 'Adverb Phrase'],
        correctAnswer: 'Adjective Phrase',
        hint: 'Look at the head word ("proud") and what it describes ("The mentor").',
        explanation: 'Head word "proud" (modified by "deeply" and complemented by "of her students") forms an Adjective Phrase.',
      },
      {
        id: 'm18_t02_ex02',
        type: 'multiple_choice',
        prompt: 'In which sentence does `"in the front row"` act as an ADJECTIVAL prepositional phrase?',
        options: [
          'The violinist sat in the front row.',
          'We left our coats in the front row.',
          'The seat in the front row offers the clearest view.',
          'They whispered softly in the front row.',
        ],
        correctAnswer: 'The seat in the front row offers the clearest view.',
        hint: 'Find where `"in the front row"` answers *Which seat?* right after a noun.',
        explanation: 'Right after "The seat", `"in the front row"` identifies which seat, functioning adjectivally.',
      },
      {
        id: 'm18_t02_ex03',
        type: 'fill_in_blank',
        prompt: 'Name the phrase type of `"almost every single morning"` in `"He jogs almost every single morning"` (or `"far too slowly"` = Adverb Phrase; for `"the bright copper kettle"` = ___ Phrase).',
        correctAnswer: 'Noun',
        acceptableAnswers: ['Noun', 'noun', 'Noun Phrase'],
        hint: 'Head word is "kettle".',
        explanation: 'Determiner + adjectives modifying the head noun "kettle" form a Noun Phrase.',
      },
    ],
    quiz: [
      {
        id: 'm18_t02_q01',
        question: 'Which bracketed group is a VERB PHRASE?',
        options: [
          '[During the heavy downpour] we stayed indoors.',
          'The parcels [should have been delivered] yesterday.',
          'Maya bought [a sturdy leather backpack].',
          'He finished the test [surprisingly quickly].',
        ],
        correctIndex: 1,
        explanation: '"should have been delivered" groups modal + auxiliaries + main verb into one Verb Phrase.',
      },
      {
        id: 'm18_t02_q02',
        question: 'Why is `"I spotted a deer walking with a telephoto lens"` confusing?',
        options: [
          'Because "spotted" is an intransitive verb',
          'Because "with a telephoto lens" is a misplaced PP suggesting the deer held the lens',
          'Because "telephoto" is an adverb phrase',
          'Because "walking" is a noun phrase',
        ],
        correctIndex: 1,
        explanation: 'Trailing PPs attach visually to the nearest noun; relocate it ("Using a telephoto lens, I spotted...") for clarity.',
      },
    ],
    summary:
      'Identify the five phrase types by their head word—Noun, Verb, Adjective, Adverb, or Preposition (+ Object)—and place prepositional modifiers close to the nouns or verbs they describe.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m18_t03',
    title: 'Independent vs Dependent Clauses',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Tell an independent clause (stands alone as a complete sentence) from a dependent/subordinate clause (relies on a main clause).',
      'Explain how adding one subordinating word ("because, although, when, if, who, that") turns an independent clause dependent.',
      'Join independent and dependent clauses cleanly without fragments or comma splices.',
    ],
    introduction:
      'Notice how `"The power went out"` is a full sentence, yet adding just one tiny word—`"When the power went out"`—suddenly leaves you hanging! Understanding the border between independent and dependent clauses stops both sentence fragments and comma splices for good.',
    definition:
      'An independent (main) clause contains a subject and finite verb and expresses a complete standalone thought, whereas a dependent (subordinate) clause also contains a subject and finite verb yet begins with a subordinator or relative word that prevents it from standing alone.',
    detailedEnglishExplanation:
      'Every clause has a Subject + finite Verb, so what separates INDEPENDENT from DEPENDENT? One word at the front! (1) INDEPENDENT CLAUSE: Stands on its own two feet with no subordinating marker ("The courier arrived at noon"; "We checked the inventory"). Join two independent clauses ONLY with a period, a semicolon (`;`), or `, + FANBOYS` (`for, and, nor, but, or, yet, so`)—never with just a comma! (2) DEPENDENT CLAUSE: Begins with a subordinator (`although, because, if, since, until, when, while`), a relative pronoun (`who, which, that, whose`), or a noun-clause marker (`what, whether, how`). Even though it contains a real Subject + Verb (`"although we arrived early"`), the opening marker leaves the meaning unfinished until attached to a main clause (`"Although we arrived early, the gate was already locked"`).',
    rulesAndStructures: [
      {
        ruleTitle: 'Clauses Standing Alone vs Attaching',
        pattern: 'Independent Clause.  |  Dependent Clause, + Independent Clause.  |  Independent Clause + Dependent Clause.',
        explanation:
          'Put a comma after an OPENING dependent clause; usually omit the comma when a necessary dependent clause comes second.',
        examples: [
          'Opening dependent: Because the fog was thick, the ferry waited.',
          'Trailing dependent: The ferry waited because the fog was thick.',
        ],
      },
      {
        ruleTitle: 'Joining Two Independent Clauses (Avoiding Comma Splices)',
        pattern: 'IC. IC.  |  IC; IC.  |  IC, and/but/so IC.',
        explanation:
          'Never join two independent clauses with ONLY a comma (*"It rained, we stayed inside"* = comma splice).',
        examples: [
          'Right: It rained heavily, so we stayed inside.',
          'Right: It rained heavily; consequently, we stayed inside.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'The "walk-into-a-room" test for complete vs unfinished thoughts.',
        explanation:
          'Imagine walking into a room and saying just that one group of words. If you say `"Because I forgot my lunch"`, people wait: *"Well, what happened?"* That makes it DEPENDENT! Add the rest: `"Because I forgot my lunch, I bought a sandwich."`',
        keyRules: [
          'Never leave a "because / when / although / if" clause by itself with a period.',
          'Put a comma when the dependent clause comes FIRST ("When the bell rings, stop writing.").',
        ],
        examples: [
          'Independent: The lights flickered.',
          'Dependent: Before the lights flickered -> Needs main clause!',
        ],
      },
      Intermediate: {
        focus: 'Preventing "Although ... but" double-conjunction errors and comma splices with "however / therefore".',
        explanation:
          'Two huge intermediate traps: (1) Never pair `although/because` with `but/so` in the same two-clause sentence (*"Although it was cold, but we hiked"* is broken—pick ONE connector!). (2) Words like `however, therefore, moreover` are conjunctive ADVERBS, NOT FANBOYS coordinators—join two sentences around `however` with a semicolon or period (`"The route was long; however, the scenery was worth it"`).',
        keyRules: [
          'Use EITHER "Although" OR "but"—never both together.',
          'Always use a semicolon (or period) before "however / therefore" joining two main clauses.',
        ],
        examples: [
          'Although the flight was delayed, we still reached the hotel before midnight.',
          'The flight was delayed; however, we still reached the hotel before midnight.',
        ],
      },
      Advanced: {
        focus: 'Nested multi-clause hierarchy and distinguishing non-essential trailing clauses ("... , although / whereas / which").',
        explanation:
          'While trailing adverbial clauses of time/reason usually take NO comma (`"He left because he was ill"`), trailing clauses of CONTRAST (`although, even though, whereas`) and non-defining `which`-clauses DO take a preceding comma (`"Nina preferred rail travel, whereas her brother loved driving"`). Note also that a main clause can stay intact while hosting both an opening and a trailing dependent clause (`"When the alarm rang, staff exited calmly until firefighters cleared the wing"`).',
        keyRules: [
          'Use a comma before trailing contrast clauses ("... , whereas / although / even though").',
          'Verify every complex sentence contains at least ONE un-subordinated Independent Clause.',
        ],
        examples: [
          'While initial costs remain high, maintenance expenses drop sharply over ten years, whereas older models require annual overhauls.',
          'Because the bridge was closed after the storm, commuters took the tunnel.',
        ],
      },
    },
    examples: [
      'The rain stopped. (independent)',
      'When the rain stopped (dependent)',
      'because traffic stalled (dependent)',
      'We arrived safely. (independent)',
    ],
    exampleSentences: [
      {
        english: 'Although the laboratory lights were still on, everyone had already gone home.',
        usageContext: 'Dependent concession clause ("Although...") + comma + Independent main clause',
        highlightFocus: 'Although the laboratory lights were still on,',
        whyCorrect: 'Subordinator "Although" makes the first clause dependent; a comma separates it cleanly from the main clause.',
      },
      {
        english: 'The software updated smoothly; therefore, no data was lost.',
        usageContext: 'Two independent clauses linked accurately with a semicolon + "therefore"',
        highlightFocus: '; therefore,',
        whyCorrect: 'Semicolon prevents a comma splice before conjunctive adverb "therefore".',
      },
      {
        english: 'The parcel arrived early because the courier took the northern highway.',
        usageContext: 'Independent clause + trailing necessary reason clause (no comma)',
        highlightFocus: 'because the courier took',
        whyCorrect: 'When "because" follows the main clause directly, no comma is needed.',
      },
    ],
    realLifeUsage: [
      'Eliminating accidental `"Because..."` fragments and `"..., however, ..."` comma splices in academic essays.',
      'Connecting causes, contrasts, and timelines crisply in workplace reports.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Subordinating Conjunction (`although`) vs Conjunctive Adverb (`however`)',
        differenceSummary:
          '`Although` makes a clause dependent (`Although it rained, we went`); `however` leaves both clauses independent, so it requires a period or semicolon (`It rained; however, we went`).',
        contrastExampleA: 'Although the test was tough, Maya passed easily.',
        contrastExampleB: 'The test was tough; however, Maya passed easily.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Although the schedule was tight, but the crew finished on time.',
        correct: 'Although the schedule was tight, the crew finished on time.',
        why: 'Never use both "Although" and "but" in the same sentence—keep one or the other.',
      },
      {
        incorrect: 'The ferry was canceled, therefore we took the bridge.',
        correct: 'The ferry was canceled; therefore, we took the bridge.',
        why: '"Therefore" cannot join two independent clauses after a mere comma; use a semicolon or add "and".',
      },
      {
        incorrect: 'Because every seat in the auditorium was already reserved.',
        correct: 'We stood at the back because every seat in the auditorium was already reserved.',
        why: 'A dependent "Because..." clause cannot stand alone as a sentence—attach an independent main clause.',
      },
    ],
    guidedPractice: [
      {
        id: 'm18_t03_gp1',
        instruction: 'Pattern: Because ..., Subject + Verb.  OR  ..., so ... — Hint: Delete either "Because" or "so".',
        prompt: 'Fix this double-conjunction error: `"Because the bridge was icy, so traffic moved slowly."`',
        modelAnswer: 'Because the bridge was icy, traffic moved slowly.',
      },
      {
        id: 'm18_t03_gp2',
        instruction: 'Pattern: IC; however, IC. — Hint: Replace the first comma with a semicolon.',
        prompt: 'Fix this comma splice using a semicolon: `"The printer jammed, however we still finished printing."`',
        modelAnswer: 'The printer jammed; however, we still finished printing.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm18_t03_ex01',
        type: 'identify_form',
        prompt: 'Is `"until the technician replaces the worn gasket"` an Independent Clause or a Dependent Clause?',
        options: ['Independent Clause', 'Dependent Clause'],
        correctAnswer: 'Dependent Clause',
        hint: 'Check the opening word ("until"). Can this stand alone as a finished sentence?',
        explanation: 'Opening subordinator "until" makes the clause dependent on a main clause.',
      },
      {
        id: 'm18_t03_ex02',
        type: 'multiple_choice',
        prompt: 'Which sentence joins clauses WITHOUT a comma splice or double conjunction?',
        options: [
          'Although it snowed overnight, yet the roads stayed clear.',
          'The roads stayed clear, however it snowed heavily overnight.',
          'The museum closed early because a pipe burst.',
          'Since the battery ran out before we saved.',
        ],
        correctAnswer: 'The museum closed early because a pipe burst.',
        hint: 'Reject *"Although ... yet"*, *"..., however ..."*, and standalone *"Since..."* fragment.',
        explanation: 'Main independent clause + trailing dependent "because"-clause forms a clean complex sentence.',
      },
      {
        id: 'm18_t03_ex03',
        type: 'fill_in_blank',
        prompt: 'Insert the punctuation mark needed before `however`: `"I checked twice___ however, the file wasn’t there."`',
        correctAnswer: ';',
        acceptableAnswers: [';', '.'],
        hint: 'Separates two independent clauses before a conjunctive adverb.',
        explanation: 'Use a semicolon (or period) before "however" when connecting two independent clauses.',
      },
    ],
    quiz: [
      {
        id: 'm18_t03_q01',
        question: 'What turns an independent clause like `"He arrived late"` into a dependent clause?',
        options: [
          'Changing "arrived" to "arrives"',
          'Adding a subordinating word like "because" or "although" at the start',
          'Adding an adjective before "late"',
          'Ending it with an exclamation mark',
        ],
        correctIndex: 1,
        explanation: 'Adding a subordinator ("because he arrived late") makes the clause depend on a main clause.',
      },
      {
        id: 'm18_t03_q02',
        question: 'Which sentence fixes *"The train was late, we missed the opening talk"* properly?',
        options: [
          'Because the train was late, so we missed the opening talk.',
          'The train was late, therefore we missed the opening talk.',
          'The train was late, so we missed the opening talk.',
          'Since the train was late. We missed the opening talk.',
        ],
        correctIndex: 2,
        explanation: 'A comma + coordinating conjunction (", so") properly connects two independent clauses.',
      },
    ],
    summary:
      'Independent clauses stand alone; dependent clauses open with subordinators ("because, although, when, who, if") and must attach to a main clause without comma splices or double conjunctions.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m18_t04',
    title: 'Noun Clauses',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Identify noun clauses acting as Subject, Direct Object, Object of a Preposition, or Subject Complement.',
      'Construct "that"-clauses, "whether/if"-clauses, and WH-noun clauses using accurate Subject + Verb statement order.',
      'Use anticipatory "It is..." with trailing noun clauses cleanly for smooth style.',
    ],
    introduction:
      'Sometimes a single noun isn’t big enough to express your idea—instead of saying `"I know the answer,"` you say `"I know [where the keys are hidden]."` Whenever an entire Subject + Verb clause steps into a noun slot, you’re using a noun clause!',
    definition:
      'A noun clause is a dependent clause introduced by "that, if, whether", or a WH-word ("what, who, where, when, why, how, whatever, whoever") that performs any grammatical role of a noun—such as subject, object, subject complement, or prepositional object.',
    detailedEnglishExplanation:
      'To test if a dependent clause is a **Noun Clause**, replace the entire clause with the single pronoun `"IT"` or `"SOMETHING"`. If the sentence still works grammatically (`"I heard [that they moved]"` -> `"I heard IT"`), it is a Noun Clause! Noun clauses fill four slots: (1) OBJECT OF A VERB (`"Everyone knows [that water freezes at 0°C]"`). (2) SUBJECT (`"[What she proposed] surprised the board"` — takes a SINGULAR verb!). Better yet, shift heavy subject clauses to the end with anticipatory `It`: `"It surprised the board [that she proposed that]"` (remember: you can NEVER omit `that` when the noun clause sits FIRST as subject: `"THAT he forgot annoyed us"`, never *"He forgot annoyed us"*). (3) SUBJECT COMPLEMENT AFTER `BE` (`"The mystery is [how the lock opened]"`). (4) OBJECT OF A PREPOSITION (`"We are curious about [what they decide]"`). Crucial rule: EVERY WH/if noun clause uses **Subject + Verb statement order**, NEVER question inversion!',
    rulesAndStructures: [
      {
        ruleTitle: 'The "Something / It" Substitution Test',
        pattern: '[that / if / whether / WH-word + Subject + Statement Verb]  ≈  "something / it"',
        explanation:
          'Unlike adjective or adverb clauses (which can often be deleted), a noun clause is a core noun slot—removing it breaks the sentence.',
        examples: [
          'Object: Maya explained [why the backup had failed]. (Maya explained SOMETHING.)',
          'Subject: [How the team solved it] remains confidential. (IT remains confidential.)',
        ],
      },
      {
        ruleTitle: 'Subject Noun Clauses & Anticipatory "It"',
        pattern: 'That + S + V + Singular Main Verb  |  It + is/seems + Adj + that + S + V',
        explanation:
          'Subject noun clauses always take a singular verb and CANNOT drop opening "that"; anticipatory "It..." sounds lighter and more natural.',
        examples: [
          'That nobody noticed the leak is astonishing. (Keep "That"!)',
          'It is astonishing that nobody noticed the leak.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Noun clauses as objects after `think, know, hope, believe, ask, wonder` with statement order.',
        explanation:
          'After `"I know..."`, `"I wonder..."`, or `"Tell me..."`, put the Subject BEFORE the Verb (`"I don’t know where the exit IS"`—not `"where is the exit"`!).',
        keyRules: [
          'Use statement order (`Subject + Verb`) inside WH-noun clauses.',
          'Singular verb after `"What..."` subject clauses (`"What I need IS a coffee"`).',
        ],
        examples: [
          'I hope that you feel better soon.',
          'Do you remember where she works?',
        ],
      },
      Intermediate: {
        focus: '"What" vs "That", prepositional objects ("about what...", "in whether..."), and "whoever / whatever".',
        explanation:
          'A classic contrast: `WHAT` means `"the thing(s) that"`, whereas `THAT` simply introduces a fact (`"What he said surprised us"` vs `"That he lied surprised us"`). Remember that ONLY `whether` (never `if`) can sit after a preposition (`"depends on whether it rains"`) or open a subject clause (`"Whether we go depends on weather"`).',
        keyRules: [
          'After prepositions ("about, on, in, for"), use `whether` or a WH-word—never `if` or `that` directly (`"depends on whether..."`, NOT *"depends on if"*).',
          'Distinguish `what` (= the thing which) from `that` (= fact connector).',
        ],
        examples: [
          'Our picnic depends on whether the forecast improves.',
          'Whoever finishes last should turn off the lights.',
        ],
      },
      Advanced: {
        focus: '"The fact that..." after prepositions, mandative subjunctive in noun clauses (`insist that it be...`), and subject-verb agreement with `What`-clauses.',
        explanation:
          'Because English forbids `preposition + that` directly (*"despite that he failed"* is broken), bridge with `"the fact that"` (`"despite the fact that he failed"`, `"excited about the fact that..."`). Note also `What`-clause agreement: `"What we need IS time"` (singular), yet `"What we need ARE three sturdy chairs"` (plural when linked via `be` to a plural complement!).',
        keyRules: [
          'Never write `preposition + that + clause` (*"in spite of that..."*)—insert `"the fact that"` or drop the preposition (`"in spite of the fact that..."`).',
          'Use `whoever` (subject inside noun clause: `"Give it to whoever asks"`) vs `whomever` (object inside noun clause).',
        ],
        examples: [
          'Give this spare pass to whoever arrives first at the booth.',
          'In spite of the fact that traffic stalled, the keynote began on time.',
        ],
      },
    },
    examples: [
      'that the bus arrived early',
      'what you decided',
      'whether she will apply',
      'whoever finishes first',
    ],
    exampleSentences: [
      {
        english: 'What the committee decides tomorrow will shape the entire spring budget.',
        usageContext: 'WH noun clause functioning as the singular subject of "will shape"',
        highlightFocus: 'What the committee decides tomorrow',
        whyCorrect: 'The whole clause acts like "It" as the subject of the sentence.',
      },
      {
        english: 'Success often depends on how carefully a team tests its early assumptions.',
        usageContext: 'Noun clause functioning as the object of preposition "on"',
        highlightFocus: 'how carefully a team tests its early assumptions',
        whyCorrect: 'Statement order ("a team tests") fits smoothly directly after preposition "on".',
      },
      {
        english: 'It is encouraging that so many volunteers signed up before noon.',
        usageContext: 'Extraposed "that"-noun clause paired with anticipatory "It"',
        highlightFocus: 'It is encouraging that so many volunteers signed up',
        whyCorrect: 'Moves the heavy subject clause after "is encouraging" for natural English rhythm.',
      },
    ],
    realLifeUsage: [
      'Expressing claims, plans, and uncertainties cleanly in workplace and academic prose ("Whether the pilot scales depends on...").',
      'Writing persuasive `"What matters most is..."` emphasis sentences.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Noun Clause (`what / that`) vs Adjective/Relative Clause (`which / that`)',
        differenceSummary:
          'A Noun Clause fills a core noun slot (`I heard [what she said]`); an Adjective Clause modifies a noun already present (`I heard the song [that she sang]`).',
        contrastExampleA: 'Noun Clause: Tell me what you found. (replaces a noun)',
        contrastExampleB: 'Relative Clause: Show me the coin that you found. (describes "the coin")',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'I don’t know why did she turn down the offer.',
        correct: 'I don’t know why she turned down the offer.',
        why: 'Noun clauses always use statement word order (Subject before Verb), dropping positive "did".',
      },
      {
        incorrect: 'Whether we go camping depend on the weekend forecast.',
        correct: 'Whether we go camping depends on the weekend forecast.',
        why: 'A noun clause acting as subject always takes a singular main verb ("depends").',
      },
      {
        incorrect: 'He forgot the map annoyed all the hikers.',
        correct: 'That he forgot the map annoyed all the hikers.',
        why: 'Never omit "That" when a "that"-noun clause stands at the very front as the sentence subject.',
      },
    ],
    guidedPractice: [
      {
        id: 'm18_t04_gp1',
        instruction: 'Pattern: That + S + V + was obvious. — Hint: Keep "That" at the front of the subject clause.',
        prompt: 'Combine into a subject noun clause: `Something was obvious. + The battery was dead.` (Start with "That...")',
        modelAnswer: 'That the battery was dead was obvious. (or "It was obvious that the battery was dead.")',
      },
      {
        id: 'm18_t04_gp2',
        instruction: 'Pattern: ...depends on whether... — Hint: Use "whether" after preposition "on", never "if".',
        prompt: 'Fix the word order and connector: `"Our decision depends on if the lab passes inspection."`',
        modelAnswer: 'Our decision depends on whether the lab passes inspection.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm18_t04_ex01',
        type: 'multiple_choice',
        prompt: 'Which sentence uses a Noun Clause ACCURATELY?',
        options: [
          'What she wants to know is where does the shuttle stop.',
          'Our plan depends on if the weather clears.',
          'That everyone arrived safely relieved the organizers.',
          'You missed the meeting was unfortunate.',
        ],
        correctAnswer: 'That everyone arrived safely relieved the organizers.',
        hint: 'Reject question inversion, *"on if"*, and missing opening `"That"` on a subject clause.',
        explanation: 'Subject noun clause opens properly with `"That"` and drives main verb `"relieved"`.',
      },
      {
        id: 'm18_t04_ex02',
        type: 'fill_in_blank',
        prompt: 'Choose `whoever` or `whomever`: "Give the extra wristband to ___ asks first."',
        correctAnswer: 'whoever',
        acceptableAnswers: ['whoever'],
        hint: 'Check its role INSIDE the noun clause ("___ asks first").',
        explanation: 'Even after "to", the pronoun serves as the SUBJECT of "asks" inside the noun clause, so use "whoever".',
      },
      {
        id: 'm18_t04_ex03',
        type: 'identify_form',
        prompt: 'What grammatical role does `[why the sensor failed]` play in `"The engineer explained [why the sensor failed]"`?',
        options: ['Subject', 'Direct Object', 'Object of a Preposition', 'Adjective Modifier'],
        correctAnswer: 'Direct Object',
        hint: 'Replace the bracketed clause with `"it"`: `"The engineer explained it."`',
        explanation: 'It receives the transitive verb "explained", serving as the Direct Object.',
      },
    ],
    quiz: [
      {
        id: 'm18_t04_q01',
        question: 'Which sentence fixes *"About what he wrote surprised the editor"* or *"He left early surprised us"* properly?',
        options: [
          'He left early, that surprised us.',
          'That he left early surprised us.',
          'If he left early surprised us.',
          'What he left early surprised us.',
        ],
        correctIndex: 1,
        explanation: 'Keep opening `"That"` when placing a fact noun clause in Subject position.',
      },
      {
        id: 'm18_t04_q02',
        question: 'Which option CANNOT appear directly after a preposition like `"about"` or `"on"`?',
        options: ['what', 'how', 'whether', 'if'],
        correctIndex: 3,
        explanation: 'Prepositions accept `what, how, whether, who`, but NEVER `if` (*"depends on if"* -> `"depends on whether"`).',
      },
    ],
    summary:
      'Noun clauses act as subjects, objects, complements, or prepositional objects—always keep Subject + Verb statement order, keep opening "That" on subject clauses, and use "whether" (not "if") after prepositions or as subject.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m18_t05',
    title: 'Adjective / Relative Clauses (Defining and Non-Defining)',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 15,
    learningObjectives: [
      'Distinguish defining (essential, no commas) from non-defining (extra information, paired commas) relative clauses.',
      'Select accurate relative markers (`who, whom, whose, which, that, where, when, why`) and know when `that` or omission is forbidden.',
      'Avoid the redundant-pronoun trap (*"the bike that I bought it"*).',
    ],
    introduction:
      'Compare `"My sister who lives in Madrid is visiting"` with `"My sister, who lives in Madrid, is visiting."` Those two tiny commas tell your reader whether you have multiple sisters or just one! Mastering defining vs non-defining relative clauses brings surgical precision to your descriptions.',
    definition:
      'An adjective (relative) clause modifies a preceding noun using a relative pronoun or adverb (`who, whom, whose, which, that, where, when, why`), functioning as either a defining clause (essential identification, no commas) or a non-defining clause (bonus detail, set off by commas, never using `that`).',
    detailedEnglishExplanation:
      'Every relative clause sits directly after the noun it describes (the antecedent). Separate the two types strictly: (1) DEFINING (RESTRICTIVE) RELATIVE CLAUSE: Narrows down WHICH person or thing you mean—remove it and the meaning breaks (`"Passengers who hold Priority tickets board first"`). Uses NO COMMAS; allows `that` for people or things; and allows you to OMIT `who/which/that` ONLY when it acts as the OBJECT of the relative clause (`"the book [that] I borrowed"` -> `"the book I borrowed"`, NEVER omit when it is the subject like `"the woman who called"`). (2) NON-DEFINING (NON-RESTRICTIVE) RELATIVE CLAUSE: Adds extra commentary to an already unique noun (`"Dr. Patel," "Kyoto," "my left hand"`). ALWAYS use commas around it; NEVER use `that` (only `who, whom, whose, which, where, when`); and NEVER omit the relative pronoun! Also never repeat a personal pronoun (`it, him, them`) inside any relative clause.',
    rulesAndStructures: [
      {
        ruleTitle: 'Defining vs Non-Defining Rules Table',
        pattern: 'Defining: NO commas + "that" OK + object pronoun omittable  |  Non-Defining: COMMAS required + NO "that" + NEVER omit',
        explanation:
          'Check whether the noun is already uniquely identified ("the Eiffel Tower", "my mother"): if unique, use commas and "which/who" (never "that").',
        examples: [
          'Defining: The laptop that/which sits on Desk 2 needs a charger.',
          'Non-Defining: My laptop, which I bought last spring, still holds a 10-hour charge.',
        ],
      },
      {
        ruleTitle: 'Choosing "which" vs "where / when" & Prepositional Fronting',
        pattern: 'in/at + which = where (place) / when (time)  |  Preposition + whom/which (NO "that")',
        explanation:
          'Use "where" ONLY if an action happens IN/AT that place ("the café where we met"); if the place is the direct object of the verb ("the café that we visited"), use "which/that", NOT "where"!',
        examples: [
          'Right: the village where I grew up (grew up IN it)',
          'Right: the village that/which we photographed (photographed IT—no "in")',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Picking `who` (people), `which/that` (things), `whose` (ownership), and dropping duplicate `it/him`.',
        explanation:
          'Use `who` for people, `which` or `that` for things, and `whose` for owners (`"the artist whose paintings..."`). Once you put `who` or `that` at the start of the clause, throw away `"he/she/it"` at the end (`"the key that I lost"`, NOT *"the key that I lost it"*).',
        keyRules: [
          'Never repeat "it/him/her/them" at the end of a relative clause.',
          'Use "whose" for belonging ("the neighbor whose dog barked").',
        ],
        examples: [
          'The student who won the medal lives next door.',
          'The parcel that arrived this morning is on the counter.',
        ],
      },
      Intermediate: {
        focus: 'Commas + `which` vs no commas + `that`, omitting object pronouns, and `where` vs `which` for places.',
        explanation:
          'Ask: "Does the place take a preposition (`lived IN that town` -> `where`) or a direct object (`visited that town` -> `which/that`)?" Check `"the hotel where we stayed"` vs `"the hotel that we booked"`. Remember also NEVER to use `"that"` right after a comma!',
        keyRules: [
          'NEVER write `", that"` in standard non-defining clauses—always write `", which"` or `", who"`.',
          'Use `which/that` (not `where`) when the place is the direct object of `visit, see, build, recommend`.',
        ],
        examples: [
          'Lisbon, which sits on seven hills, has historic yellow trams.',
          'The museum that we visited yesterday had a fossil wing.',
        ],
      },
      Advanced: {
        focus: 'Sentential `, which...` clauses, quantifier relative clauses (`"many of whom"`, `"none of which"`), and formal `Preposition + whom/which`.',
        explanation:
          'A non-defining `, which...` clause can refer back to an entire preceding clause (`"The train arrived thirty minutes early, which surprised everyone"`). In formal prose, attach quantifiers + prepositions before `whom/which` (`"We interviewed twelve finalists, three of whom spoke four languages"` — never `"three of them"` after a comma!). Also note that `prep + that` is invalid: write `"the tool WITH WHICH she carved it"` or `"the tool that she carved it WITH"`.',
        keyRules: [
          'Join quantified add-on clauses with `", many/most/none of whom/which"` (never `", many of them"` = comma splice!).',
          'Prepositions directly before a pronoun require `whom` or `which`—never `who` or `that`.',
        ],
        examples: [
          'They tested forty solar cells, thirty-eight of which exceeded expectations.',
          'The mentor to whom I owe my career retired last June.',
        ],
      },
    },
    examples: [
      'the engineer who designed it',
      'my hometown, which is near the coast,',
      'the café where we met',
      'the café that we visited',
    ],
    exampleSentences: [
      {
        english: 'Employees who complete the safety module before Friday receive an early certificate.',
        usageContext: 'Defining relative clause (no commas) identifying which employees',
        highlightFocus: 'who complete the safety module before Friday',
        whyCorrect: 'Restricts "Employees" without commas because not all employees are meant.',
      },
      {
        english: 'Professor Lin, whose lab pioneered the battery test, will speak at two o’clock.',
        usageContext: 'Non-defining possessive clause set off by paired commas',
        highlightFocus: ', whose lab pioneered the battery test,',
        whyCorrect: 'Named person takes paired commas around bonus information with possessive "whose".',
      },
      {
        english: 'She stayed late to double-check every receipt, which prevented a costly billing error.',
        usageContext: 'Sentential `, which` referring to the entire preceding action',
        highlightFocus: ', which prevented a costly billing error',
        whyCorrect: 'Uses comma + "which" smoothly to comment on the whole previous clause.',
      },
    ],
    realLifeUsage: [
      'Explaining people, places, and technical objects precisely without writing two choppy sentences.',
      'Adding background citations smoothly in reports ("The archive, which opened in 1962, houses...").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: '`the city where we lived` vs `the city that we visited`',
        differenceSummary:
          'Use `where` when the noun acts like `in/at that place` (`lived there`); use `which/that` when the noun is the direct object of the verb (`visited it`).',
        contrastExampleA: 'The studio where Maya records podcasts is soundproof. (records IN it)',
        contrastExampleB: 'The studio that Maya photographed is historic. (photographed IT)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'The new stadium, that holds sixty thousand fans, opens in May.',
        correct: 'The new stadium, which holds sixty thousand fans, opens in May.',
        why: 'Non-defining relative clauses (set off by commas) NEVER use "that"—always use "which" or "who".',
      },
      {
        incorrect: 'The jacket that I left it on the bus was blue.',
        correct: 'The jacket that I left on the bus was blue.',
        why: 'Never keep a redundant object pronoun ("it") inside a relative clause—already replaced by "that".',
      },
      {
        incorrect: 'Is this the library where you recommended last week?',
        correct: 'Is this the library that you recommended last week?',
        why: '"Recommend" takes a direct object ("recommended the library"), not a location adverb—use "that/which".',
      },
    ],
    guidedPractice: [
      {
        id: 'm18_t05_gp1',
        instruction: 'Pattern: Kyoto, which ..., is famous... — Hint: Use commas and "which" (never "that") for a city name.',
        prompt: 'Combine into a non-defining clause: `Kyoto is famous for wooden temples. We visited Kyoto in autumn.`',
        modelAnswer: 'Kyoto, which we visited in autumn, is famous for wooden temples.',
      },
      {
        id: 'm18_t05_gp2',
        instruction: 'Pattern: ...five interns, two of whom... — Hint: Replace "them" with relative object pronoun "whom".',
        prompt: 'Fix the comma splice: `"They hired five interns, two of them speak Japanese."`',
        modelAnswer: 'They hired five interns, two of whom speak Japanese.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm18_t05_ex01',
        type: 'multiple_choice',
        prompt: 'Which relative-clause sentence is grammatically CORRECT?',
        options: [
          'The town where we visited on Sunday had a stone lighthouse.',
          'The bicycle that I repaired it yesterday rides smoothly now.',
          'Mount Fuji, that stands southwest of Tokyo, appears in countless woodblock prints.',
          'The colleague whose desk sits beside mine speaks three languages.',
        ],
        correctAnswer: 'The colleague whose desk sits beside mine speaks three languages.',
        hint: 'Reject *"town where we visited"*, redundant *"it"*, and *", that"*.',
        explanation: '"Whose desk" shows possession cleanly in a defining clause with no commas.',
      },
      {
        id: 'm18_t05_ex02',
        type: 'fill_in_blank',
        prompt: 'Complete the formal non-defining quantifier clause: "We inspected twenty prototypes, none of ___ passed the drop test."',
        correctAnswer: 'which',
        acceptableAnswers: ['which'],
        hint: 'Refers to things ("prototypes") right after preposition "of".',
        explanation: 'Directly after preposition "of" referring to things, only "which" works ("none of which").',
      },
      {
        id: 'm18_t05_ex03',
        type: 'identify_form',
        prompt: 'Can you omit the relative pronoun `"who"` in `"The technician who fixed the boiler left a receipt"`?',
        options: ['Yes, omit it', 'No, keep it'],
        correctAnswer: 'No, keep it',
        hint: 'Check whether `"who"` is the SUBJECT or OBJECT of `"fixed"`.',
        explanation: 'Because `"who"` is the SUBJECT doing `"fixed"`, it can never be omitted (*"The technician fixed the boiler left"* breaks the sentence).',
      },
    ],
    quiz: [
      {
        id: 'm18_t05_q01',
        question: 'What does `"My brother, who works in Oslo, plays cello"` imply compared to `"My brother who works in Oslo plays cello"`?',
        options: [
          'The comma version implies you have ONLY ONE brother; the no-comma version distinguishes one brother among several',
          'Both mean the exact same thing; commas are purely decorative',
          'The comma version means he no longer works in Oslo',
          'The no-comma version is ungrammatical',
        ],
        correctIndex: 0,
        explanation: 'Non-defining commas give extra detail on an already unique person; no commas restrict which brother you mean.',
      },
      {
        id: 'm18_t05_q02',
        question: 'Which relative sentence properly replaces *"The report that she wrote it won first prize"*?',
        options: [
          'The report, that she wrote, won first prize.',
          'The report which she wrote it won first prize.',
          'The report she wrote won first prize.',
          'The report whom she wrote won first prize.',
        ],
        correctIndex: 2,
        explanation: 'Dropping redundant "it" (and optionally omitting object "that") yields crisp defining `"The report she wrote won first prize."`.',
      },
    ],
    summary:
      'Use defining clauses (no commas, `that` allowed, object pronoun omittable) to identify which noun, non-defining clauses (commas, never `that`, never omit) for extra info, and never leave redundant `it/them` inside.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m18_t06',
    title: 'Reduced Relative Clauses',
    difficultyLevel: 'Advanced',
    cefrReference: 'C1-C2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Compress defining and non-defining relative clauses cleanly into `-ing` active phrases, `-ed/V3` passive phrases, prepositional phrases, or appositives.',
      'Decide accurately when to use a Present Participle (`V-ing`) vs Past Participle (`V3`) based on active vs passive meaning.',
      'Avoid invalid reductions on object relative clauses or past single events where active `-ing` clashes with tense.',
    ],
    introduction:
      'Compare `"The woman who is standing near the gate is our guide"` with `"The woman standing near the gate is our guide."` Reducing relative clauses trims unnecessary `"who is / which were"` clutter—turning wordy drafts into sleek, publication-grade English.',
    definition:
      'A reduced relative clause shortens a full relative clause by removing the relative pronoun (`who, which, that`) and auxiliary `be` (or replacing an active verb with `V-ing`), leaving a concise participial, prepositional, adjective, or appositive phrase.',
    detailedEnglishExplanation:
      'Apply three reliable reduction pathways ONLY when the relative pronoun is the **SUBJECT** of its clause (object clauses just drop `that` directly without changing the verb!): (1) ACTIVE MEANING -> `V-ing` (Present Participle): Delete `who/which/that` (+ `is/are/was/were`) and use `V-ing` for ongoing actions or general states (`"Passengers who carry liquids..."` -> `"Passengers carrying liquids..."`; `"The train that leaves at nine"` -> `"The train leaving at nine"`). (2) PASSIVE MEANING -> `V3` (Past Participle): Delete `who/which/that + be` and keep ONLY `V3` (`"The bridge that was built in 1920"` -> `"The bridge built in 1920"`). (3) `BE` + PREPOSITIONAL PHRASE / ADJECTIVE / NOUN (Appositive): Delete `who/which/that + be` completely (`"The files that are on the desk"` -> `"The files on the desk"`; `"Dr. Rao, who is a marine biologist,"` -> `"Dr. Rao, a marine biologist,"`). Warning: Do NOT reduce single completed past active actions with `-ing` when it makes time ambiguous (*"The person winning the 1998 race"* -> keep `"who won the 1998 race"`), and preserve `being + V3` only when stressing `"right now"` (`"the bridge being repaired"`).',
    rulesAndStructures: [
      {
        ruleTitle: 'Active (`V-ing`) vs Passive (`V3`) Reduction',
        pattern: 'Active: [Noun] + V-ing  |  Passive: [Noun] + V3  |  Ongoing Passive: [Noun] + being + V3',
        explanation:
          'Check whether the noun in front DOES the participle action (`V-ing`) or RECEIVES it (`V3`).',
        examples: [
          'Active: Anyone [who applies] -> Anyone [applying] before Friday gets priority.',
          'Passive: Proposals [which were submitted] late -> Proposals [submitted] late were excluded.',
        ],
      },
      {
        ruleTitle: 'Appositive, Prepositional & Infinitive Reductions',
        pattern: 'Noun + Prep Phrase / Adj Phrase / Appositive  |  the first/last/only + Noun + to + V1',
        explanation:
          'Superlatives and ordinals (`the first, the next, the last, the only`) reduce cleanly with `to + V1` instead of `-ing`!',
        examples: [
          'Appositive: Cairo, [which is] Egypt’s capital, sits along the Nile. -> Cairo, Egypt’s capital, sits...',
          'Ordinal + to: She was the first engineer [who reached] -> to reach the summit.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Dropping `"who is / which are / that was"` before `-ing`, `V3`, and place phrases.',
        explanation:
          'When you see `who is`, `which are`, or `that was` before an `-ing` verb, a `V3` passive verb, or a place (`on the table`), you can delete those two words cleanly: `"The boy [who is] wearing a red cap"` -> `"The boy wearing a red cap."`',
        keyRules: [
          'Delete `who/which/that + be` before `V-ing`, `V3`, or `in/on/at` phrases.',
          'Keep commas when reducing a non-defining clause (`"Paris, [which is] the City of Light, ..."`).',
        ],
        examples: [
          'The lamp sitting on the desk is vintage.',
          'The cookies baked this morning smell wonderful.',
        ],
      },
      Intermediate: {
        focus: 'Choosing `V-ing` vs `V3` reliably and replacing active non-progressive verbs (`anyone who has -> anyone having`).',
        explanation:
          'You don’t need `"be"` in the original clause to reduce an active verb! `"Students who need extra practice"` reduces straight to `"Students needing extra practice"`; `"rivers that flow south"` becomes `"rivers flowing south."` Meanwhile, passive `"items that were damaged"` MUST keep `V3`: `"items damaged"` (NEVER *"items damaging"*!).',
        keyRules: [
          'Noun DOES the action -> `V-ing` ("travelers carrying backpacks").',
          'Noun RECEIVES the action -> `V3` ("packages packed in foam").',
        ],
        examples: [
          'Candidates holding a valid license may apply online.',
          'Data collected during the pilot confirmed our hypothesis.',
        ],
      },
      Advanced: {
        focus: 'Ordinal/superlative `to-infinitive` reductions, ongoing `being + V3`, and knowing when reduction is BLOCKED.',
        explanation:
          'Reduction is INVALID in three cases: (1) Non-continuous single completed past active actions with specific time (`"The guest who arrived at 3:02"` -> NEVER *"The guest arriving at 3:02"* unless habitual/background); (2) Active modal meanings (`"a rule that must be obeyed"` -> use `to be obeyed`, NOT *"obeyed"*); (3) Standalone bare adjectives before nouns (`"the man who was worried"` moves `"worried"` BEFORE `"man"`, unless it has a long complement like `"worried about the exam"`). Remember `the first/last/only + to V1` (`"the only flight to depart on time"`).',
        keyRules: [
          'After `the first, second, last, only` or superlatives, reduce active/passive clauses using `(to be) + V1/V3`.',
          'Preserve `being + V3` (`"the road being paved now"`) to distinguish ongoing work from completed `"paved"`.',
        ],
        examples: [
          'She was the last finalist to submit her design.',
          'The bridge currently being retrofitted will reopen next autumn.',
        ],
      },
    },
    examples: [
      'passengers waiting at Gate 5',
      'messages sent after midnight',
      'the folder on the top shelf',
      'the first runner to cross the line',
    ],
    exampleSentences: [
      {
        english: 'Applicants possessing prior lab experience should attach a brief summary.',
        usageContext: 'Active reduced relative clause ("who possess" -> "possessing")',
        highlightFocus: 'Applicants possessing prior lab experience',
        whyCorrect: '"Applicants" actively hold the experience, so Present Participle "possessing" compresses smoothly.',
      },
      {
        english: 'All laptops purchased before 2023 qualify for a complimentary battery check.',
        usageContext: 'Passive reduced relative clause ("that were purchased" -> "purchased")',
        highlightFocus: 'laptops purchased before 2023',
        whyCorrect: '"Laptops" receive the purchase, so Past Participle V3 "purchased" fits accurately.',
      },
      {
        english: 'Neil Armstrong became the first astronaut to walk on the Moon.',
        usageContext: 'Ordinal "the first" reduced via to-infinitive ("who walked" -> "to walk")',
        highlightFocus: 'the first astronaut to walk',
        whyCorrect: '"the first/last/only + noun" reduces idiomatically with "to + V1".',
      },
    ],
    realLifeUsage: [
      'Tightening wordy academic abstracts and resumes ("Reports written for executive review...").',
      'Eliminating repetitive `"who are / which was"` filler in IELTS/PTE essays.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: '`V-ing` (Active Reduction) vs `V3` (Passive Reduction)',
        differenceSummary:
          '`V-ing` shows the noun performs the action; `V3` shows the noun receives the action.',
        contrastExampleA: 'The technician repairing the crane wore a harness. (who is repairing)',
        contrastExampleB: 'The crane repaired yesterday passed inspection. (which was repaired)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'The bicycles parking near the fire exit will be removed.',
        correct: 'The bicycles parked near the fire exit will be removed.',
        why: 'Bicycles do not park themselves—use passive Past Participle "parked".',
      },
      {
        incorrect: 'Students wanted to join the debate club should sign here.',
        correct: 'Students wanting to join the debate club should sign here.',
        why: 'Students actively feel the wish ("who want"), so reduce with active "wanting", not "wanted".',
      },
      {
        incorrect: 'She was the only guest bringing a homemade pie.',
        correct: 'She was the only guest to bring a homemade pie.',
        why: 'After "the only / the first / the last", English uses a "to-infinitive" ("to bring") for a completed unique event.',
      },
    ],
    guidedPractice: [
      {
        id: 'm18_t06_gp1',
        instruction: 'Pattern: Anyone + V-ing... — Hint: Drop "who" and change active "arrives" to "-ing".',
        prompt: 'Reduce concisely: `"Anyone who arrives after nine must check in at Reception."`',
        modelAnswer: 'Anyone arriving after nine must check in at Reception.',
      },
      {
        id: 'm18_t06_gp2',
        instruction: 'Pattern: The instructions + V3... — Hint: Drop "that were" and keep passive V3 "printed".',
        prompt: 'Reduce concisely: `"The instructions that were printed on the box were faint."`',
        modelAnswer: 'The instructions printed on the box were faint.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm18_t06_ex01',
        type: 'multiple_choice',
        prompt: 'Choose the accurately reduced relative clause: "All packages ___ incorrect addresses were returned to sender."',
        options: ['bearing', 'borne', 'are bearing', 'were borne'],
        correctAnswer: 'bearing',
        hint: 'Ask: do the packages actively carry/display the addresses ("which bear")?',
        explanation: '"Packages bearing..." compresses active "which bore/bear" cleanly with V-ing.',
      },
      {
        id: 'm18_t06_ex02',
        type: 'fill_in_blank',
        prompt: 'Complete the passive reduction: "The bridge ___ (design) by a local firm opened ahead of schedule."',
        correctAnswer: 'designed',
        acceptableAnswers: ['designed'],
        hint: 'The bridge received the design ("which was designed").',
        explanation: 'Passive relative clauses reduce directly to Past Participle V3 ("designed").',
      },
      {
        id: 'm18_t06_ex03',
        type: 'sentence_correction',
        prompt: 'Reduce concisely using an infinitive: `"Elena was the first student who solved the bonus puzzle."`',
        correctAnswer: 'Elena was the first student to solve the bonus puzzle.',
        acceptableAnswers: [
          'Elena was the first student to solve the bonus puzzle.',
          'Elena was the first student to solve the bonus puzzle',
        ],
        hint: 'Replace `"who solved"` after `"the first student"` with `to + V1`.',
        explanation: 'Ordinal + noun + `"who solved"` reduces smoothly to `"to solve"`.',
      },
    ],
    quiz: [
      {
        id: 'm18_t06_q01',
        question: 'Which reduced relative sentence uses the participle INCORRECTLY?',
        options: [
          'The parcel delivered at noon contained lab lenses.',
          'Passengers waiting in Zone B will board next.',
          'The oak tree planting beside the library grew rapidly.',
          'Cairo, Egypt’s capital, draws millions of visitors.',
        ],
        correctIndex: 2,
        explanation: 'A tree does not plant itself; passive `"which was planted"` must reduce to `"planted"`.',
      },
      {
        id: 'm18_t06_q02',
        question: 'Which sentence properly preserves ongoing passive action in reduced form?',
        options: [
          'The tunnel excavated right now will link both lines.',
          'The tunnel being excavated right now will link both lines.',
          'The tunnel excavating right now will link both lines.',
          'The tunnel to excavate right now will link both lines.',
        ],
        correctIndex: 1,
        explanation: '"being + V3" distinguishes an ongoing passive process ("which is being excavated") from completed "excavated".',
      },
    ],
    summary:
      'Reduce subject relative clauses to `V-ing` (active), `V3` (passive), `being + V3` (ongoing passive), `to + V1` (after first/last/only), or appositive/prepositional phrases—never reducing object clauses into participles.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m18_t07',
    title: 'Adverbial Clauses (Time, Reason, Condition, Contrast, Purpose, Result)',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 15,
    learningObjectives: [
      'Build and punctuate all six major adverbial clause families accurately.',
      'Observe the future-time tense rule: use Present Simple (never "will") inside time and condition clauses.',
      'Separate Purpose ("so that + modal") from Result ("so + adj + that") and Reason ("since/because") from Contrast ("although/whereas").',
    ],
    introduction:
      'An adverbial clause answers the big relationship questions between events: WHEN did it happen? WHY? UNDER WHAT CONDITION? DESPITE WHAT? FOR WHAT PURPOSE? WITH WHAT RESULT? Mastering these six families turns flat lists of facts into clear, logical arguments.',
    definition:
      'An adverbial clause is a dependent clause introduced by a subordinating conjunction (`when, until, because, since, if, unless, although, whereas, so that`) that modifies a main verb or clause by expressing time, reason, condition, contrast, purpose, or result.',
    detailedEnglishExplanation:
      'Master the six essential families and their key rules: (1) TIME (`when, while, before, after, until, as soon as, once, since`): CRITICAL RULE—for future events, keep the time clause in Present Simple (or Present Perfect), NEVER `"will"` (`"Call me as soon as you ARRIVE,"` NOT *"will arrive"*). (2) REASON (`because, since, as, seeing that`): Explains cause (`"Since lines were long, we ordered online"`). (3) CONDITION (`if, unless, provided that, as long as, in case`): Sets requirements (`"Unless traffic clears, we’ll take the subway"` — again, no `"will"` after `if/unless`!). (4) CONTRAST / CONCESSION (`although, even though, though, whereas, while`): Contrast facts (`"Although he practiced little, he played cleanly"`; `"whereas"` contrasts opposites). (5) PURPOSE (`so that, in order that` + `can/could/may/might/will/would`): Explains intended goal (`"Write it down so that you won’t forget"`). (6) RESULT (`so + adj/adv + that`, `such + (a/an) + adj + noun + that`): Shows consequence (`"It was SUCH a loud storm THAT windows rattled"`).',
    rulesAndStructures: [
      {
        ruleTitle: 'Six Adverbial Clause Conjunction Families',
        pattern: 'Time (when/until) | Reason (because/since) | Condition (if/unless) | Contrast (although/whereas) | Purpose (so that + modal) | Result (so...that / such...that)',
        explanation:
          'Put a comma after any opening adverbial clause; keep trailing clauses un-commaed EXCEPT contrast clauses (`", whereas / although"`).',
        examples: [
          'Time (future): Wait here until the green light turns on.',
          'Result: The fog grew so dense that ferries paused.',
        ],
      },
      {
        ruleTitle: 'No-"Will" Future Rule & "So ... that" vs "Such ... that"',
        pattern: 'Time/Condition + Present Simple -> Future Main Clause  |  so + adj/adv + that  vs  such + (a/an) + (adj) + noun + that',
        explanation:
          'Choose "so" directly before bare adjectives/adverbs ("so fast that"), and "such" whenever a noun sits at the center ("such a fast train that").',
        examples: [
          'As soon as the data loads (NOT *will load*), export the chart.',
          'She gave such clear directions that nobody got lost.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Time clauses (`when, before, after, until`) with Present Simple for future, plus `because` and `although`.',
        explanation:
          'Two golden beginner habits: (1) Inside `when / before / after / until / if` clauses talking about tomorrow, use Present Simple (`"When I get home, I’ll text you"`). (2) Never write `Although ... but` or `Because ... so` together!',
        keyRules: [
          'Future meaning in time clauses still uses Present Simple ("Wait until I call").',
          'Put a comma when the clause is at the start; no comma at the end for `because/when`.',
        ],
        examples: [
          'I’ll wash the dishes after everyone finishes eating.',
          'We took umbrellas because the sky looked gray.',
        ],
      },
      Intermediate: {
        focus: 'Purpose (`so that + can/could`) vs Result (`so + adj + that` / `such + noun + that`), plus `whereas` and `unless`.',
        explanation:
          'Compare Purpose vs Result carefully: `"She spoke slowly SO THAT everyone could follow"` (intended goal -> Purpose) vs `"She spoke SO slowly THAT everyone fell asleep"` (actual outcome -> Result!). Watch `such + a/an` with singular countable nouns (`"such a noisy hall"`, NOT *"so noisy hall"*).',
        keyRules: [
          '`so` + adjective/adverb (`so tall that`, `so quietly that`); `such` + noun phrase (`such tall trees that`).',
          '`unless` already means `"if not"`, so keep the verb positive (`"Unless it rains"`, NOT *"Unless it doesn’t rain"*).',
        ],
        examples: [
          'We left at six so that we wouldn’t miss the sunrise.',
          'It was such an inspiring workshop that everyone stayed for Q&A.',
        ],
      },
      Advanced: {
        focus: 'Ambiguous `since` / `while` disambiguation, `lest` / `in case`, and `much as / even if` nuances.',
        explanation:
          'Notice how `since` and `while` do double duty: `since` can mean TIME (`"since she moved here"`) or REASON (`"since tickets sold out"`), and `while` can mean TIME (`"while we waited"`) or CONTRAST (`"while some agreed, others objected"`). In formal writing, prefer `"because"` or `"although"` whenever `since`/`while` could be misread as time! Also separate `even though` (real fact: `"Even though it is raining..."`) from `even if` (hypothetical: `"Even if it rains tomorrow..."`).',
        keyRules: [
          'Separate real-fact `even though` from hypothetical `even if`.',
          'Avoid ambiguous `while/since` at sentence openings when time vs contrast/reason could clash.',
        ],
        examples: [
          'Even though the bridge had only one lane open, traffic flowed steadily.',
          'She packed a spare charger in case the outlet failed.',
        ],
      },
    },
    examples: [
      'when you arrive',
      'since nobody objected',
      'unless it rains',
      'even though it was late',
      'so that we could see',
      'such a storm that...',
    ],
    exampleSentences: [
      {
        english: 'We will publish the full itinerary as soon as the final speaker confirms.',
        usageContext: 'Time clause referring to the future using Present Simple ("confirms")',
        highlightFocus: 'as soon as the final speaker confirms',
        whyCorrect: 'Follows the English time-clause rule: Present Simple inside "as soon as...", paired with "will publish".',
      },
      {
        english: 'The engineer backed up the database twice so that no historical records would be lost.',
        usageContext: 'Purpose adverbial clause using "so that + modal (would)"',
        highlightFocus: 'so that no historical records would be lost',
        whyCorrect: '"So that + modal" clearly frames the intended goal of backing up twice.',
      },
      {
        english: 'They received such overwhelming feedback that they extended the exhibition by two weeks.',
        usageContext: 'Result adverbial clause using "such + uncountable noun + that"',
        highlightFocus: 'such overwhelming feedback that',
        whyCorrect: '"Such" (without "a") pairs accurately with uncountable noun phrase "overwhelming feedback".',
      },
    ],
    realLifeUsage: [
      'Writing clear project contingencies ("unless the vendor ships today", "in case of delay").',
      'Connecting causes, purposes, and impacts smoothly in analytical essays.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: '`so + adj/adv + that` vs `such + (a/an) + noun + that`',
        differenceSummary:
          'Put `so` right before an adjective or adverb alone (`so cold that`); put `such` before a noun phrase (`such cold weather that` / `such a cold day that`).',
        contrastExampleA: 'The hall was so crowded that we stood near the doorway.',
        contrastExampleB: 'It was such a crowded hall that we stood near the doorway.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Text me as soon as your plane will land.',
        correct: 'Text me as soon as your plane lands.',
        why: 'Never use "will" inside a future time clause (`when, before, after, until, as soon as`)—use Present Simple.',
      },
      {
        incorrect: 'It was so loud thunder that the windows shook.',
        correct: 'It was such loud thunder that the windows shook.',
        why: 'Because a noun ("thunder") sits in the phrase, use "such", not "so".',
      },
      {
        incorrect: 'Unless you don’t wear a badge, security won’t admit you.',
        correct: 'Unless you wear a badge, security won’t admit you.',
        why: '"Unless" already means "if not", so keep the verb inside the "unless"-clause positive.',
      },
    ],
    guidedPractice: [
      {
        id: 'm18_t07_gp1',
        instruction: 'Pattern: They were such clear instructions that... — Hint: Pair "such" with plural noun phrase "clear instructions".',
        prompt: 'Rewrite using `"such ... that"`: `"The instructions were so clear that everyone finished early."`',
        modelAnswer: 'They were such clear instructions that everyone finished early.',
      },
      {
        id: 'm18_t07_gp2',
        instruction: 'Pattern: Take a flashlight so that you can... — Hint: Follow "so that" with "you can...".',
        prompt: 'Join as a Purpose clause: `"Take a flashlight. You will be able to see the path."` (Use `so that`)',
        modelAnswer: 'Take a flashlight so that you can see the path.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm18_t07_ex01',
        type: 'multiple_choice',
        prompt: 'Choose the sentence with accurate adverbial-clause grammar:',
        options: [
          'Wait beside the entrance until the shuttle will arrive.',
          'Although the test was long, yet Maya finished ten minutes early.',
          'It was such a steep climb that everyone paused for water.',
          'He spoke so quiet that nobody in the back heard him.',
        ],
        correctAnswer: 'It was such a steep climb that everyone paused for water.',
        hint: 'Check future time clauses, double conjunctions, `such + a + adj + noun`, and adverb form.',
        explanation: '"Such + a + steep + climb + that" correctly constructs a Result clause around singular noun "climb".',
      },
      {
        id: 'm18_t07_ex02',
        type: 'fill_in_blank',
        prompt: 'Complete the future time clause: "We won’t start the projector until every guest ___ (sit) down."',
        correctAnswer: 'sits',
        acceptableAnswers: ['sits', 'has sat'],
        hint: 'Use Present Simple (or Present Perfect) for future time after "until".',
        explanation: 'Future time clauses after "until" require Present Simple ("sits"), never "will sit".',
      },
      {
        id: 'm18_t07_ex03',
        type: 'identify_form',
        prompt: 'What type of adverbial clause is `"so that the paint would dry evenly"` in `"We opened both vents so that the paint would dry evenly"`?',
        options: ['Time', 'Reason', 'Purpose', 'Result'],
        correctAnswer: 'Purpose',
        hint: 'Does it explain an intended goal (`so that + modal`)?',
        explanation: '`"So that + would"` introduces an intended goal—a Purpose clause.',
      },
    ],
    quiz: [
      {
        id: 'm18_t07_q01',
        question: 'Which conjunction contrasts TWO opposite facts accurately?',
        options: ['so that', 'because', 'whereas', 'until'],
        correctIndex: 2,
        explanation: '"Whereas" contrasts two different facts side by side ("North gets rain, whereas South stays dry").',
      },
      {
        id: 'm18_t07_q02',
        question: 'When should you choose `"such"` instead of `"so"` in a `... that` Result clause?',
        options: [
          'Before a bare adverb ("quickly")',
          'Before a bare adjective ("tired")',
          'Whenever the modified core word is a noun ("such an intense race that...")',
          'Only in negative sentences',
        ],
        correctIndex: 2,
        explanation: 'Use `so` before bare adjectives/adverbs and `such` whenever a noun anchors the phrase.',
      },
    ],
    summary:
      'Use Present Simple inside future Time/Condition clauses, distinguish `so + adj/adv + that` from `such + noun + that`, pair `so that + modal` for Purpose, and match contrast/reason conjunctions without double connectors.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m18_t08',
    title: 'Participle Clauses',
    difficultyLevel: 'Advanced',
    cefrReference: 'C1-C2',
    estimatedStudyTimeMinutes: 15,
    learningObjectives: [
      'Build concise Present (`V-ing`), Past (`V3`), and Perfect (`Having + V3` / `Having been + V3`) participle clauses.',
      'Express time sequence, cause, condition, and simultaneous action crisply without wordy repetition.',
      'Detect and repair dangling participles by aligning the participle’s implied doer with the main-clause subject.',
    ],
    introduction:
      'Writers at C1–C2 level don’t write `"After she had checked all three gauges, she opened the main valve"` every single time—they compress it effortlessly into `"Having checked all three gauges, she opened the main valve."` Participle clauses deliver cinematic flow and economy, with one non-negotiable subject rule.',
    definition:
      'A participle clause is a non-finite adverbial or modifying clause opening or closing with a Present Participle (`V-ing`), Past Participle (`V3`), or Perfect Participle (`Having + V3` / `Having been + V3`) whose implied subject must match the grammatical subject of the main clause.',
    detailedEnglishExplanation:
      'Choose among the four participle clause forms by matching **VOICE** (active vs passive) and **TIMING** (same time vs earlier time): (1) PRESENT PARTICIPLE (`V-ing` — Active, same time or immediate sequence): `"Walking into the studio, Leo spotted the broken tripod"` (Reason too: `"Not knowing the password, we waited"`). (2) PAST PARTICIPLE (`V3` — Passive): `"Built in 1888, the observatory still operates daily."` (3) PERFECT PARTICIPLE ACTIVE (`Having + V3` — Clearly EARLIER completed action): `"Having locked all exits, the guard walked to his car"` (never *"Locking all exits"* if locking finished completely before walking). (4) PERFECT PARTICIPLE PASSIVE (`Having been + V3` — Earlier passive event): `"Having been warned about the tide, the kayakers turned back early."` **THE GOLDEN SUBJECT RULE**: Whichever noun sits directly at the start of the MAIN clause MUST be the logical doer/receiver of the opening participle (`"Turning the corner, WE saw the harbor"`—NEVER *"Turning the corner, the harbor appeared"* = dangling modifier!).',
    rulesAndStructures: [
      {
        ruleTitle: 'Four-Way Participle Matrix (Active vs Passive & Timing)',
        pattern: 'Same/Continuous Active: V-ing  |  Passive: V3  |  Earlier Active: Having + V3  |  Earlier Passive: Having been + V3',
        explanation:
          'Put "Not" directly BEFORE the participle to negate (`"Not wanting to wake anyone..."`, `"Never having visited..."`).',
        examples: [
          'Having finished the audit early, the team left before five.',
          'Surrounded by pine forests, the cabin stayed cool all afternoon.',
        ],
      },
      {
        ruleTitle: 'Same-Subject Alignment Rule (No Dangling Participles)',
        pattern: '[Participle Clause], + [Matching Logical Subject] + [Main Verb]...',
        explanation:
          'Unless introducing an explicit separate subject ("Weather permitting...", "With lights dimmed..."), the main-clause subject MUST match the participle.',
        examples: [
          'Dangling: Crossing the footbridge, a red fox ran past.',
          'Fixed: Crossing the footbridge, we saw a red fox run past.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Same-time `V-ing` actions (`"Smiling warmly, she opened the door"`) and basic `V3` openings.',
        explanation:
          'Start a sentence with `V-ing` ONLY when the SAME person does both actions (`"Holding a map, Tom asked for directions"` = Tom holds the map AND Tom asks).',
        keyRules: [
          'Match the person after the comma to the `-ing` action.',
          'Put "Not" in front for negative (`"Not knowing the way, he stopped"`).',
        ],
        examples: [
          'Waving goodbye, Maya stepped onto the train.',
          'Exhausted by the climb, we sat on a flat rock.',
        ],
      },
      Intermediate: {
        focus: 'Distinguishing `V-ing` (simultaneous/reason) from `Having + V3` (clearly earlier action) and `V3` (passive).',
        explanation:
          'Use `Having + V3` when the first action completely FINISHED before the second began (`"Having saved enough money, Ana booked her ticket"`). Use bare `V3` when the main subject RECEIVED the first action (`"Written in plain language, the guide was easy to follow"`).',
        keyRules: [
          'Completed earlier action -> `Having + V3` ("Having studied all night...").',
          'Passive condition/reason -> `V3` ("Treated with care, the wood lasts decades").',
        ],
        examples: [
          'Having read the contract twice, Leo asked one final question.',
          'Located steps from the metro, the café draws commuters every morning.',
        ],
      },
      Advanced: {
        focus: 'Explicit-subject / absolute participle clauses (`"All guests having left..."`), conditional `V3` (`"Unless stated otherwise"`), and `with + Noun + Participle`.',
        explanation:
          'When the two clauses NEED different subjects, NEVER dangle the participle—add its own explicit subject directly before the participle (`"The storm having passed, planes resumed boarding"` or `"With the engine humming quietly, the boat glided out"`). Conjunctions like `when, while, once, although, unless` also pair neatly with participles (`"Once baked, the bread cools on racks"`).',
        keyRules: [
          'Different subjects require an explicit subject inside an absolute or `with`-clause ("His passport lost, he went to the embassy").',
          'Check passive vs active inside `Having been + V3` ("Having been delayed twice, we missed the gala").',
        ],
        examples: [
          'Its batteries having overheated, the drone triggered an automatic landing.',
          'Unless instructed otherwise, submit all lab logs in PDF format.',
        ],
      },
    },
    examples: [
      'Walking down the stairs,',
      'Having finished lunch,',
      'Designed for cold climates,',
      'Not wanting to interrupt,',
    ],
    exampleSentences: [
      {
        english: 'Having checked every weather buoy along the coast, the captain cleared the vessel to sail.',
        usageContext: 'Perfect participle ("Having checked") showing an action completed before sailing',
        highlightFocus: 'Having checked every weather buoy',
        whyCorrect: '"Having + V3" marks sequence clearly and aligns cleanly with main subject "the captain".',
      },
      {
        english: 'Damaged by salt air over fifty winters, the iron railings required full restoration.',
        usageContext: 'Passive Past Participle opening matching inanimate receiver ("the iron railings")',
        highlightFocus: 'Damaged by salt air',
        whyCorrect: 'Because "the iron railings" received the damage, passive V3 "Damaged" aligns smoothly.',
      },
      {
        english: 'With half the stage lights already dimmed, the cellist stepped into the spotlight.',
        usageContext: 'Absolute "with + noun + V3" clause smoothly introducing a separate subject',
        highlightFocus: 'With half the stage lights already dimmed',
        whyCorrect: 'Supplying explicit subject "half the stage lights" after "With" avoids any dangling mismatch.',
      },
    ],
    realLifeUsage: [
      'Writing vivid narrative transitions without repeating `"After he... Then he..."`',
      'Composing concise technical and product descriptions (`"Engineered for alpine trails, this pack..."`).',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: '`Walking into the room...` vs `Having walked into the room...`',
        differenceSummary:
          '`V-ing` describes simultaneous or rapid back-to-back actions; `Having + V3` emphasizes that one action finished well before the next began.',
        contrastExampleA: 'Stepping off the bus, she opened her umbrella immediately. (instant sequence)',
        contrastExampleB: 'Having spent five years in Kyoto, she spoke fluent Japanese. (completed earlier period)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Driving along the coastal road, the lighthouse suddenly came into view.',
        correct: 'Driving along the coastal road, we suddenly saw the lighthouse come into view.',
        why: 'The lighthouse wasn’t driving! Align the main-clause subject ("we") with the opening participle.',
      },
      {
        incorrect: 'Not having no spare key, we waited outside until five.',
        correct: 'Having no spare key, we waited outside until five.',
        why: 'Use either `"Not having a spare key"` OR `"Having no spare key"`—never double-negate!',
      },
      {
        incorrect: 'Constructing in 1912, the town clock tower still keeps exact time.',
        correct: 'Constructed in 1912, the town clock tower still keeps exact time.',
        why: 'A clock tower receives construction—use passive V3 `"Constructed"`, not active `"Constructing"`.',
      },
    ],
    guidedPractice: [
      {
        id: 'm18_t08_gp1',
        instruction: 'Pattern: Having + V3..., Maya opened... — Hint: Match both actions to subject "Maya".',
        prompt: 'Compress using `"Having + V3"`: `"After Maya completed the residency, she opened her own clinic."`',
        modelAnswer: 'Having completed the residency, Maya opened her own clinic.',
      },
      {
        id: 'm18_t08_gp2',
        instruction: 'Pattern: Waiting ..., [person] heard / While [person] was waiting... — Hint: Either give the opening clause its own subject ("While I was waiting...") or make "I" the main subject ("Waiting..., I heard the phone ring").',
        prompt: 'Fix the dangling participle: `"Waiting for the kettle to boil, the phone suddenly rang."`',
        modelAnswer: 'While I was waiting for the kettle to boil, the phone suddenly rang.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm18_t08_ex01',
        type: 'multiple_choice',
        prompt: 'Which sentence has NO dangling or voice participle error?',
        options: [
          'Running down the platform, the train pulled away without us.',
          'Written in clear everyday English, the manual helped every new user.',
          'Having parked the van, the heavy crates were unloaded.',
          'Locking the front door carefully, my keys fell under the porch.',
        ],
        correctAnswer: 'Written in clear everyday English, the manual helped every new user.',
        hint: 'Check that the first noun right after the comma is the logical doer/receiver of the opening participle.',
        explanation: '"The manual" is the logical receiver of passive `"Written"`, whereas the trains/crates/keys couldn’t run/park/lock.',
      },
      {
        id: 'm18_t08_ex02',
        type: 'fill_in_blank',
        prompt: 'Complete the earlier completed action: "___ (lose) his boarding pass twice before, Omar kept a digital copy on his phone." (two words)',
        correctAnswer: 'Having lost',
        acceptableAnswers: ['Having lost'],
        hint: 'Perfect Participle Active (`Having + V3`) for prior experience.',
        explanation: '`"Having lost"` expresses an earlier completed experience leading to the main habit.',
      },
      {
        id: 'm18_t08_ex03',
        type: 'sentence_correction',
        prompt: 'Fix the dangling modifier: `"Finishing the final exam early, the sunny courtyard felt welcoming."` (Use "I" as the student)',
        correctAnswer: 'Finishing the final exam early, I found the sunny courtyard welcoming.',
        acceptableAnswers: [
          'Finishing the final exam early, I found the sunny courtyard welcoming.',
          'After finishing the final exam early, I walked into the sunny courtyard.',
          'When I finished the final exam early, the sunny courtyard felt welcoming.',
        ],
        hint: 'Put "I" right after the comma (or expand into a "When I..." clause).',
        explanation: 'Placing "I" right after the comma makes "I" the clear subject of "Finishing".',
      },
    ],
    quiz: [
      {
        id: 'm18_t08_q01',
        question: 'Which participle form expresses an EARLIER PASSIVE action (`after it had been tested`)?',
        options: [
          'Testing',
          'Having tested',
          'Having been tested',
          'To test',
        ],
        correctIndex: 2,
        explanation: '"Having been + V3" combines earlier timing ("Having") with passive voice ("been tested").',
      },
      {
        id: 'm18_t08_q02',
        question: 'Why is *"Arriving at the harbor, the fog obscured the lighthouse"* ungrammatical?',
        options: [
          'Because "arriving" cannot start a sentence',
          'Because "the fog" is placed as the subject of "Arriving" instead of the traveler',
          'Because "obscured" needs an auxiliary verb',
          'Because "at the harbor" is an adjective phrase',
        ],
        correctIndex: 1,
        explanation: 'Opening participles bind to the main-clause subject—unless fixed, it falsely claims the fog arrived at the harbor.',
      },
    ],
    summary:
      'Use `V-ing` (active same-time), `V3` (passive), `Having + V3` (earlier active), and `Having been + V3` (earlier passive) to write sleek prose, always ensuring the main-clause subject matches the participle’s doer or receiver.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m18_t09',
    title: 'Clause Combining and Sentence Variety',
    difficultyLevel: 'Advanced',
    cefrReference: 'C1-C2',
    estimatedStudyTimeMinutes: 15,
    learningObjectives: [
      'Balance simple, compound, complex, and compound-complex sentences intentionally for pacing and emphasis.',
      'Use coordination for equal weight vs subordination/reduction for logical hierarchy.',
      'Vary sentence openings and lengths without sacrificing clarity or creating bloated run-ons.',
    ],
    introduction:
      'Even grammatically perfect English turns dull if every sentence runs ten words long with `Subject + Verb + Object`. Great writers sculpt rhythm by pairing short punchy sentences with rich compound-complex sentences—and choosing between coordination and subordination deliberately.',
    definition:
      'Clause combining and sentence variety is the craft of uniting related ideas through coordination (equal weight via FANBOYS or semicolons), subordination (unequal logical hierarchy via dependent clauses), and phrase/participle reduction while varying sentence types, lengths, and openings.',
    detailedEnglishExplanation:
      'Combine sentences with strategy, not random length: (1) COORDINATION (Equal Ideas — Compound): Link two equally important main points with `, + FANBOYS` or `;` (`"Solar output peaked at noon, yet battery storage remained low"`). (2) SUBORDINATION (Main Idea vs Supporting Context — Complex): Put the CORE point in the Independent Clause and tuck background cause, time, or concession into a Dependent Clause (`"Although solar output peaked at noon, battery storage remained low"` puts clear focus on the storage bottleneck!). (3) REDUCTION (Conciseness): Compress secondary clauses into appositives, PPs, or participles (`"Peaking at noon, solar output still left batteries low"`). (4) COMPOUND-COMPLEX RHYTHM: Combine two main clauses + at least one dependent clause, then contrast with a crisp 5-word simple sentence right afterward for maximum punch!',
    rulesAndStructures: [
      {
        ruleTitle: 'The Four Architectural Sentence Types',
        pattern: 'Simple (1 IC)  |  Compound (2+ IC)  |  Complex (1 IC + 1+ DC)  |  Compound-Complex (2+ IC + 1+ DC)',
        explanation:
          'Mix all four types across a paragraph: lead or land key points in crisp simple/complex sentences, and link paired developments with compound or compound-complex frames.',
        examples: [
          'Simple punch: Everything changed overnight.',
          'Compound-Complex: When the ferry broke down, tourists crowded the station, so extra buses were dispatched.',
        ],
      },
      {
        ruleTitle: 'Subordination Hierarchy Principle',
        pattern: 'Put the MAIN claim in the Independent Clause; put background/concession in the Dependent Clause.',
        explanation:
          'Never hide your headline inside an `"although..."` or `"which..."` clause—elevate it to the main clause!',
        examples: [
          'Weak focus: Maya won the national grant, although she submitted late.',
          'Strong focus: Although she submitted late, Maya won the national grant.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Turning three short choppy sentences into one natural compound or complex sentence.',
        explanation:
          'Don’t repeat `"The café was small. The café was warm. We stayed two hours."` Join two details first (`"The small, warm café"` or `"Because the café was warm, we stayed two hours."`).',
        keyRules: [
          'Combine choppy repeats using `and/but/so` or `because/when`.',
          'Start some sentences with time/place phrases ("In the afternoon, ...").',
        ],
        examples: [
          'Choppy: It rained. We stayed in. We played chess.',
          'Combined: Because it rained, we stayed in and played chess.',
        ],
      },
      Intermediate: {
        focus: 'Varying openings (adverbials, prepositional phrases, appositives) so every sentence doesn’t begin with "The / I / It".',
        explanation:
          'Check your last paragraph: if four sentences in a row start with `"The..."` or `"He..."`, flip one to open with a prepositional phrase (`"By midday, ..."`), one with a dependent clause (`"While tests ran, ..."`), and fold one detail into an appositive (`"Dr. Cho, our lead chemist, ..."`).',
        keyRules: [
          'Rotate openings across clauses, phrases, and standard subjects.',
          'Fold redundant `"which is"` definitions into concise appositives.',
        ],
        examples: [
          'Choppy: Leo is a violinist. He plays in Vienna. He grew up in Osaka.',
          'Smooth: Born in Osaka, Leo now performs as a violinist in Vienna.',
        ],
      },
      Advanced: {
        focus: 'Periodic vs cumulative cadence, inverted/emphatic openings, and keeping complex sentences under 35 words.',
        explanation:
          'Skillful writers balance **cumulative sentences** (main clause first, modifiers trailing: `"The probe landed smoothly, slowing its descent with twin thrusters..."`) with **periodic sentences** (suspenseful clauses first, main verb at the end: `"Despite fierce crosswinds and frozen sensors, the pilot landed smoothly"`). Crucially, sentence variety never means 60-word tangles: once a sentence stacks three dependent clauses, split it and follow with a crisp simple sentence!',
        keyRules: [
          'Alternate longer compound-complex explanations with short, memorable punchline sentences.',
          'Limit nested `"which/that"` chains to avoid sprawling, hard-to-parse sentences.',
        ],
        examples: [
          'After three rounds of prototypes and two months of wind-tunnel trials, the wing held steady. The design finally worked.',
          'The probe touched down smoothly, deploying its solar array before dust settled across the crater.',
        ],
      },
    },
    examples: [
      'Choppy -> Combined via subordination',
      'Equal weight -> Compound (, yet)',
      'Definition -> Appositive phrase',
      'Punch -> Short simple follow-up',
    ],
    exampleSentences: [
      {
        english: 'Although the prototype cost twice as much as planned, it cut energy waste in half, and hospitals adopted it immediately.',
        usageContext: 'Balanced Compound-Complex sentence showing concession, main achievement, and outcome',
        highlightFocus: 'Although ... , it cut ... , and hospitals adopted',
        whyCorrect: 'Pairs one dependent concession clause with two coordinated independent clauses clearly and briskly.',
      },
      {
        english: 'Dr. Nair, a structural engineer from Chennai, redesigned the suspension cables before monsoon season arrived.',
        usageContext: 'Appositive phrase + time clause combining three choppy facts into one crisp sentence',
        highlightFocus: ', a structural engineer from Chennai,',
        whyCorrect: 'Eliminates repetitive `"Dr. Nair is..."` without losing clarity.',
      },
      {
        english: 'Every backup drive passed inspection. The migration could finally begin.',
        usageContext: 'Deliberate short simple sentence pair creating crisp emphasis',
        highlightFocus: 'The migration could finally begin.',
        whyCorrect: 'Short simple follow-up highlights the climax naturally after technical detail.',
      },
    ],
    realLifeUsage: [
      'Editing essays, cover letters, and reports from stiff bullet-like prose into engaging paragraphs.',
      'Highlighting key takeaways in executive summaries using subordination.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Coordination (`X, and Y`) vs Subordination (`Although X, Y`)',
        differenceSummary:
          'Coordination gives X and Y equal spotlight; subordination backgrounds X so Y stands out as the main takeaway.',
        contrastExampleA: 'Equal: The train ran late, and we missed the ferry.',
        contrastExampleB: 'Subordinated: Because the train ran late, we missed the ferry. (focus on missing ferry)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'We arrived at the museum and we bought tickets and we saw the dinosaur hall and then we had lunch.',
        correct: 'After arriving at the museum and buying tickets, we toured the dinosaur hall before stopping for lunch.',
        why: 'Stringing four clauses together with `"and... and... and"` creates monotonous "run-on coordination"; combine via phrases and subordination.',
      },
      {
        incorrect: 'Although Maya won the grand prize, she practiced for only six months.',
        correct: 'Although Maya had practiced for only six months, she won the grand prize.',
        why: 'Put the surprising headline achievement ("she won the grand prize") in the independent clause, not tucked inside "Although".',
      },
      {
        incorrect: 'The new bridge opens tomorrow, it will shorten commutes by twenty minutes.',
        correct: 'Opening tomorrow, the new bridge will shorten commutes by twenty minutes.',
        why: 'Never combine two independent sentences with a bare comma—use a participle phrase, relative clause, or semicolon.',
      },
    ],
    guidedPractice: [
      {
        id: 'm18_t09_gp1',
        instruction: 'Pattern: Elena, a marine biologist, + verb + along... — Hint: Use `, a marine biologist,` right after `Elena`.',
        prompt: 'Combine cleanly into ONE complex sentence with an appositive: `"Elena is a marine biologist. She tagged forty sea turtles. She worked along the northern reef."`',
        modelAnswer: 'Elena, a marine biologist, tagged forty sea turtles along the northern reef.',
      },
      {
        id: 'm18_t09_gp2',
        instruction: 'Pattern: Although Leo hurt..., he finished... — Hint: Put the injury inside `"Although..."`.',
        prompt: 'Flip focus so `"he finished the marathon"` is the highlighted MAIN clause: `"Although he finished the marathon, Leo hurt his ankle at mile twenty."`',
        modelAnswer: 'Although Leo hurt his ankle at mile twenty, he finished the marathon.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm18_t09_ex01',
        type: 'multiple_choice',
        prompt: 'Which sentence is a COMPOUND-COMPLEX sentence?',
        options: [
          'The bakery on Pine Street opens early.',
          'We packed umbrellas, yet the afternoon stayed sunny.',
          'Because the bridge was closed, commuters took the tunnel, and traffic doubled.',
          'Although the weather turned chilly, everyone enjoyed the bonfire.',
        ],
        correctAnswer: 'Because the bridge was closed, commuters took the tunnel, and traffic doubled.',
        hint: 'Count at least TWO independent clauses plus at least ONE dependent clause.',
        explanation: 'Has 1 dependent clause ("Because the bridge was closed") + 2 independent clauses ("commuters took..." + "traffic doubled").',
      },
      {
        id: 'm18_t09_ex02',
        type: 'sentence_correction',
        prompt: 'Combine cleanly using an opening participle or time clause: `"Tom checked his passport. Then he booked the flight."`',
        correctAnswer: 'After checking his passport, Tom booked the flight.',
        acceptableAnswers: [
          'After checking his passport, Tom booked the flight.',
          'Having checked his passport, Tom booked the flight.',
          'After Tom checked his passport, he booked the flight.',
        ],
        hint: 'Use `Having checked...` or `After checking...`.',
        explanation: 'Eliminates choppy two-sentence repetition while preserving exact sequence.',
      },
      {
        id: 'm18_t09_ex03',
        type: 'identify_form',
        prompt: 'Which revision puts the strongest spotlight on `"they solved the software crash"`?',
        options: [
          'They solved the software crash, although they only had three hours.',
          'Although they only had three hours, they solved the software crash.',
        ],
        correctAnswer: 'Although they only had three hours, they solved the software crash.',
        hint: 'The strongest position is the un-subordinated Independent Clause (especially at the end).',
        explanation: 'Putting the time limit in `"Although..."` elevates `"they solved the software crash"` to the main climax.',
      },
    ],
    quiz: [
      {
        id: 'm18_t09_q01',
        question: 'What defines a COMPLEX sentence?',
        options: [
          'Any sentence longer than twenty words',
          'Two independent clauses joined by "and"',
          'Exactly one independent clause paired with at least one dependent clause',
          'A sentence containing at least three prepositional phrases',
        ],
        correctIndex: 2,
        explanation: 'A complex sentence contains one independent clause and one or more dependent clauses.',
      },
      {
        id: 'm18_t09_q02',
        question: 'How do you fix `"stringy coordination"` (`"I woke up and I ate and I ran out and I missed the bus"`)?',
        options: [
          'Replace every "and" with a comma',
          'Keep all four "ands" but remove subjects',
          'Combine steps using phrases, subordination, or two balanced sentences',
          'Add semicolons before every "and"',
        ],
        correctIndex: 2,
        explanation: 'Subordination and phrase reduction replace monotonous `"and ... and ... and"` chains with clear hierarchy.',
      },
    ],
    summary:
      'Vary rhythm across Simple, Compound, Complex, and Compound-Complex structures—using coordination for equal weight, subordination to highlight main claims, and appositives/participles to eliminate choppiness.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m18_t10',
    title: 'Common Mistakes with Clauses and Phrases',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Spot and fix sentence fragments, comma splices, and fused run-on sentences cleanly.',
      'Repair dangling modifiers, misplaced prepositional phrases, and broken relative clauses (`", that"` / redundant `it`).',
      'Correct mismatched connectors (`despite + clause`, `although + but`, `preposition + if`).',
    ],
    introduction:
      'Most high-stakes writing errors—from school essays to client emails—boil down to clause boundaries and modifier attachment: splitting a dependent clause off as a fragment, gluing two sentences with a comma, or dangling a participle. This diagnostic checklist helps you catch every single one.',
    definition:
      'Clause and phrase error analysis identifies structural boundary failures (fragments, comma splices, run-ons), connector-complement mismatches (`despite + S+V`, `although...but`), misplaced or dangling modifiers, and defective relative/noun clauses.',
    detailedEnglishExplanation:
      'Audit every paragraph using five high-impact checkpoints: (1) FRAGMENTS: Any standalone phrase (`"Running late for the train."`) or lone dependent clause (`"Because the bridge closed."` / `"Which annoyed everyone."`) MUST attach to a main clause with a finite verb. (2) COMMA SPLICES & RUN-ONS: Never join two independent clauses with zero punctuation (`"It rained we stayed in"`) or just a comma (`"It rained, we stayed in"`, `"It rained, however we stayed in"`). Fix with a period, `;`, `, + FANBOYS`, or subordination. (3) CONNECTOR-FRAME CLASHES: Keep prepositions (`despite, during, because of`) with NOUN phrases, and conjunctions (`although, while, because`) with CLAUSES—and never write `Although...but` or `Because...so`. (4) RELATIVE CLAUSE TRAPS: Never write `", that"`, never leave a redundant `it/them`, and keep `where` strictly for locative `in/at` meaning. (5) DANGLING & MISPLACED MODIFIERS: Match opening `-ing / V3` participles to the main-clause subject right after the comma.',
    rulesAndStructures: [
      {
        ruleTitle: 'Boundary Repairs: Fragment vs Comma Splice vs Run-On',
        pattern: 'Fragment: attach to IC  |  Comma Splice / Run-On: split with (.) or (;) or join with (, + FANBOYS) / Subordinator',
        explanation:
          'Every standalone period-to-period sentence must contain at least one un-subordinated Independent Clause, and two Independent Clauses cannot sit side by side with only a comma.',
        examples: [
          'Fragment -> Fixed: Because the power failed. -> Because the power failed, we lit candles.',
          'Splice -> Fixed: The café closed, we walked home. -> The café closed, so we walked home.',
        ],
      },
      {
        ruleTitle: 'Connector & Modifier Alignment',
        pattern: 'Preposition + Noun/V-ing  |  Conjunction + S + V  |  Opening Participle -> Main Subject',
        explanation:
          'Never cross preposition + full clause (`despite he tried`), never double-mark contrast (`although...but`), and never leave an opening participle orphaned from its doer.',
        examples: [
          'Wrong: Despite he tried hard -> Right: Despite trying hard / Although he tried hard',
          'Wrong: Walking in, the vase broke. -> Right: Walking in, I accidentally bumped the vase.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Fixing `"Because..."` fragments, basic comma splices (`"I ran, I missed it"`), and `"Although ... but"`.',
        explanation:
          'Remember three quick fixes: (1) A sentence starting with `Because / When / If / Although` needs TWO parts separated by a comma. (2) Two full sentences need `, and / , but / , so` or a period—never just a comma! (3) Drop `"but"` whenever you start with `"Although"`.',
        keyRules: [
          'Two halves after "Because/When/Although": Part 1, Part 2.',
          'Never join two complete thoughts with only a comma.',
        ],
        examples: [
          'Wrong: Although it rained, but we walked. -> Right: Although it rained, we walked.',
          'Wrong: Maya called, I missed it. -> Right: Maya called, but I missed it.',
        ],
      },
      Intermediate: {
        focus: 'Fixing `despite/during` + clause clashes, `", that"` non-defining errors, and `however` comma splices.',
        explanation:
          'Check connectors carefully: `"During we stayed"` -> `"While we stayed"`; `"Despite he was tired"` -> `"Despite being tired"`. Check commas before `"that"` (`", that"` is always wrong—switch to `", which"`!) and put a semicolon before `"however"` between two clauses.',
        keyRules: [
          'Change `during / despite + S+V` to `while / although + S+V` (or reduce to a noun/-ing phrase).',
          'Put `;` before `however, therefore, meanwhile` linking two sentences.',
        ],
        examples: [
          'Wrong: Despite traffic was heavy -> Right: Despite the heavy traffic / Although traffic was heavy',
          'Wrong: Kyoto, that has many shrines -> Right: Kyoto, which has many shrines',
        ],
      },
      Advanced: {
        focus: 'Eliminating dangling participles, split `, which` fragments, and nested noun/relative agreement slips.',
        explanation:
          'Watch `"afterthought relative fragments"` in polished drafts: `"She finished the marathon in three hours. Which amazed all her coaches."` Attach `, which` with a comma (`"...three hours, which amazed..."`)! Also audit opening participles (`"Having inspected the roof, a leak was found"` -> `"Having inspected the roof, the roofer found a leak"`).',
        keyRules: [
          'Never start a new standalone sentence with `"Which..."` referring back to the previous sentence—join with a comma.',
          'Align every opening `V-ing / V3 / Having + V3` modifier with the first noun of the main clause.',
        ],
        examples: [
          'Wrong: Having checked the wiring, the light turned on. -> Right: Having checked the wiring, the electrician turned the light on.',
          'Wrong: They hired three interns. Who started on Monday. -> Right: They hired three interns, who started on Monday.',
        ],
      },
    },
    examples: [
      'No comma splices (, however -> ; however,)',
      'No fragments (Because... alone)',
      'No dangling participles',
      'No despite + S+V',
    ],
    exampleSentences: [
      {
        english: 'Despite missing the first train, Omar reached the conference hall on time.',
        usageContext: 'Preposition "Despite" properly paired with gerund phrase instead of full clause',
        highlightFocus: 'Despite missing the first train',
        whyCorrect: 'Avoids *"Despite he missed"* by pairing "Despite" with "-ing" phrase.',
      },
      {
        english: 'Opening the antique cedar chest, Elena discovered three bundled letters.',
        usageContext: 'Aligned participial opening avoiding a dangling modifier',
        highlightFocus: 'Opening the antique cedar chest, Elena',
        whyCorrect: '"Elena" immediately follows the comma as the person who opened the chest.',
      },
      {
        english: 'The ferry paused for fog; consequently, passengers waited in the lounge.',
        usageContext: 'Semicolon preventing a comma splice before "consequently"',
        highlightFocus: '; consequently,',
        whyCorrect: 'Correctly separates two independent clauses around a conjunctive adverb.',
      },
    ],
    realLifeUsage: [
      'Proofreading reports, scholarship essays, and documentation rapidly before publishing.',
      'Polishing transitions so complex ideas never trip over broken punctuation.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Comma Splice vs Fixed Join Options',
        differenceSummary:
          'A comma splice puts ONLY `,` between two sentences; fix it with `.` / `;` / `, so` / or `because`.',
        contrastExampleA: 'Splice: The alarm rang, everyone exited calmly.',
        contrastExampleB: 'Fixed: When the alarm rang, everyone exited calmly. / The alarm rang, so everyone exited calmly.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'The meeting lasted three hours, however we reached a clear agreement.',
        correct: 'The meeting lasted three hours; however, we reached a clear agreement.',
        why: 'Use a semicolon (or period) before "however" when connecting two independent clauses.',
      },
      {
        incorrect: 'Examining the fossils closely, a tiny fracture appeared along the spine.',
        correct: 'Examining the fossils closely, the researcher spotted a tiny fracture along the spine.',
        why: 'Fix the dangling participle so the main subject ("the researcher") is the one examining the fossils.',
      },
      {
        incorrect: 'Despite the tickets were expensive, the concert sold out in ten minutes.',
        correct: 'Although the tickets were expensive, the concert sold out in ten minutes.',
        why: 'Use conjunction "Although" (not preposition "Despite") before a full Subject + Verb clause.',
      },
    ],
    guidedPractice: [
      {
        id: 'm18_t10_gp1',
        instruction: 'Pattern: Comma splice -> The bridge was icy, so... / Because the bridge... — Hint: Two complete independent clauses joined only by a comma.',
        prompt: 'Identify the error type and fix: `"The bridge was icy, the city closed two lanes."`',
        modelAnswer: 'Because the bridge was icy, the city closed two lanes.',
      },
      {
        id: 'm18_t10_gp2',
        instruction: 'Pattern: When/While the storm ..., which frustrated everyone. — Hint: Fix preposition "During" + clause AND non-defining `", that"`.',
        prompt: 'Fix both clause errors: `"During the storm knocked out power, that frustrated everyone."`',
        modelAnswer: 'While the storm knocked out power, it frustrated everyone. (or "The storm knocked out power, which frustrated everyone.")',
      },
    ],
    interactiveExercises: [
      {
        id: 'm18_t10_ex01',
        type: 'multiple_choice',
        prompt: 'Which sentence has ZERO clause or phrase errors?',
        options: [
          'Although the rain stopped early, but the grass stayed soaked.',
          'Packing our bags quickly, the taxi arrived right on time.',
          'The old lighthouse, which overlooks the bay, runs on solar power.',
          'We missed the early bus, therefore we walked to the station.',
        ],
        correctAnswer: 'The old lighthouse, which overlooks the bay, runs on solar power.',
        hint: 'Check `"Although...but"`, dangling `"Packing..."`, and `"therefore"` comma splice.',
        explanation: 'Non-defining `, which ...,` uses paired commas and `"which"` cleanly without any splice or dangling modifier.',
      },
      {
        id: 'm18_t10_ex02',
        type: 'sentence_correction',
        prompt: 'Fix the connector clash: `"Despite the trail was steep, we reached the ridge before noon."`',
        correctAnswer: 'Although the trail was steep, we reached the ridge before noon.',
        acceptableAnswers: [
          'Although the trail was steep, we reached the ridge before noon.',
          'Even though the trail was steep, we reached the ridge before noon.',
          'Despite the steep trail, we reached the ridge before noon.',
        ],
        hint: 'Replace `"Despite"` with `"Although"` (or turn `"the trail was steep"` into `"the steep trail"`).',
        explanation: '"Although" governs a Subject + Verb clause, whereas "Despite" governs a noun/-ing phrase.',
      },
      {
        id: 'm18_t10_ex03',
        type: 'identify_form',
        prompt: 'What kind of error is `"Because the morning ferry had already departed."` standing alone as a sentence?',
        options: ['Comma splice', 'Sentence fragment', 'Dangling participle', 'Redundant pronoun'],
        correctAnswer: 'Sentence fragment',
        hint: 'A lone dependent clause ending in a period.',
        explanation: 'A dependent "Because..." clause cannot stand alone—it is a Sentence Fragment.',
      },
    ],
    quiz: [
      {
        id: 'm18_t10_q01',
        question: 'Which correction properly fixes the dangling modifier in *"Walking across the plaza, the clock tower chimed five"*?',
        options: [
          'Walking across the plaza, five was chimed by the clock tower.',
          'Walking across the plaza, we heard the clock tower chime five.',
          'Across the plaza walking, the clock tower chimed five.',
          'Walking across the plaza; the clock tower chimed five.',
        ],
        correctIndex: 1,
        explanation: 'Placing "we" right after the comma gives "Walking across the plaza" its true human doer.',
      },
      {
        id: 'm18_t10_q02',
        question: 'Which fix removes the fragment error in `"He passed every exam. Which surprised nobody."`?',
        options: [
          'He passed every exam, that surprised nobody.',
          'He passed every exam; which surprised nobody.',
          'He passed every exam, which surprised nobody.',
          'He passed every exam which it surprised nobody.',
        ],
        correctIndex: 2,
        explanation: 'Attach a sentential comment clause directly with `, which` (comma, never a period or semicolon or `that`).',
      },
    ],
    summary:
      'Keep sentences error-free by attaching fragments to main clauses, separating independent clauses with `.` / `;` / `, + FANBOYS`, matching prepositions to phrases vs conjunctions to clauses, avoiding `", that"`, and aligning opening participles to main subjects.',
  }),
];
