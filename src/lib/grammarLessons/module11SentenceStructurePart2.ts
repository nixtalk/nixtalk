import { AcademyLessonContentSchema } from '../../types/englishAcademy';
import { buildGrammarLesson } from './lessonBuilder';

export const MODULE_11_PART_2_LESSONS: AcademyLessonContentSchema[] = [
  buildGrammarLesson({
    id: 'en_gram_m11_t10',
    title: 'Compound Sentences',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Identify compound sentences built from two or more independent clauses of equal grammatical weight.',
      'Join independent clauses cleanly using three valid methods: comma + FANBOYS, semicolon, or semicolon + conjunctive adverb + comma.',
      'Avoid run-on sentences and comma splices when building compound sentences.',
    ],
    introduction:
      'When two related thoughts can each stand on their own as full sentences, combining them into a compound sentence shows readers their equal partnership—whether addition, contrast, choice, or result.',
    definition:
      'A compound sentence joins two or more independent clauses (each containing its own subject and finite verb) without any dependent clauses, linked by a coordinating conjunction, semicolon, or conjunctive adverb.',
    detailedEnglishExplanation:
      'You have three reliable tools to form a compound sentence: (1) Comma + FANBOYS ("The meeting ended early, so we walked to lunch"), (2) A standalone semicolon when the two ideas are tightly linked without a conjunction ("She writes the lyrics; he composes the melody"), and (3) Semicolon + transition adverb + comma ("The road was flooded; therefore, buses took the upper route"). Joining two independent clauses with ONLY a comma—or with no punctuation at all—breaks compound sentence grammar.',
    rulesAndStructures: [
      {
        ruleTitle: 'Three Legal Compound Clause Links',
        pattern: 'IC1, + FANBOYS + IC2   |   IC1; + IC2   |   IC1; + transition, + IC2',
        explanation:
          'Every half of a compound sentence must pass the standalone-sentence test on its own.',
        examples: [
          'The alarm sounded, yet nobody left the lab.',
          'The cafe was packed; we sat on the patio.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Joining two full sentences with ", and / , but / , so / , or".',
        explanation:
          'Check that both sides have a Subject + Verb, then put a comma and a FANBOYS word between them.',
        keyRules: [
          'Always put the comma BEFORE the conjunction.',
          'Make sure both halves could end with their own period.',
        ],
        examples: [
          'I cooked pasta, and Leo tossed the salad.',
          'We looked everywhere, but the key was missing.',
        ],
      },
      Intermediate: {
        focus: 'Using semicolons and transition adverbs (; however, / ; therefore,) in compound sentences.',
        explanation:
          'Semicolons add crisp variety when two balanced clauses explain or contrast each other directly.',
        keyRules: [
          'Do not capitalize the word after a semicolon unless it is a proper noun or "I".',
          'Remember ", however," between two clauses is a comma splice—use "; however,".',
        ],
        examples: [
          'Online courses offer flexibility; in-person classes offer instant discussion.',
          'Ticket demand surged; consequently, a second show was added.',
        ],
      },
      Advanced: {
        focus: 'Colons for explanatory balance and avoiding "over-compounding" strings.',
        explanation:
          'A colon can link two independent clauses when the second explains, illustrates, or delivers the punchline of the first ("She kept one rule in mind: clarity always beats length."). Avoid chaining three or four ", and" clauses together in one sprawling sentence.',
        keyRules: [
          'Break three-clause chains into crisp varied sentences unless parallel rhythm demands triadic coordination.',
          'Use colons only when the second clause directly explains or proves the first.',
        ],
        examples: [
          'One problem remained: nobody had backed up the server.',
          'The study compared two diets; the Mediterranean group showed lower inflammation, whereas results in the control group remained flat.',
        ],
      },
    },
    examples: ['IC1, and IC2', 'IC1, but IC2', 'IC1; IC2', 'IC1; however, IC2'],
    exampleSentences: [
      {
        english: 'The museum stays open until nine on Fridays, so we went after work.',
        usageContext: 'Comma + "so" joining two independent clauses',
        highlightFocus: ', so we went',
        whyCorrect: 'Both clauses have independent subjects and verbs linked with ", so".',
      },
      {
        english: 'Elena prefers quiet mornings; her sister thrives at midnight.',
        usageContext: 'Balanced semicolon contrast',
        highlightFocus: '; her sister thrives',
        whyCorrect: 'Closely parallel contrasting clauses need no extra conjunction with a semicolon.',
      },
      {
        english: 'The shipment arrived late; nevertheless, the team assembled every display on time.',
        usageContext: 'Semicolon + transition adverb + comma',
        highlightFocus: '; nevertheless,',
        whyCorrect: 'Proper punctuation prevents a comma splice with "nevertheless".',
      },
      {
        english: 'Should we call a cab, or should we take the night tram?',
        sentenceType: 'interrogative',
        usageContext: 'Compound interrogative sentence',
        highlightFocus: ', or should we',
        whyCorrect: 'Two independent questions joined cleanly by ", or".',
      },
    ],
    realLifeUsage: [
      'Showing clear cause-result or contrast across equal ideas in emails and essays.',
      'Replacing repetitive "and... and... and..." storytelling with smooth semicolons and commas.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Compound Sentence vs Complex Sentence',
        differenceSummary:
          'Compound sentences join equal independent clauses (FANBOYS or ";"); complex sentences combine an independent clause with a dependent clause (because, although, which).',
        contrastExampleA: 'The test was long, but everyone finished. (compound)',
        contrastExampleB: 'Although the test was long, everyone finished. (complex)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'The movie started at eight, we reached our seats at seven-fifty.',
        correct: 'The movie started at eight, and we reached our seats at seven-fifty. (or use a semicolon)',
        why: 'A comma alone cannot join two independent clauses (comma splice).',
      },
      {
        incorrect: 'The battery is new; Therefore, the remote should work.',
        correct: 'The battery is new; therefore, the remote should work.',
        why: 'Keep "therefore" lowercase after a semicolon.',
      },
    ],
    guidedPractice: [
      {
        id: 'm11_t10_gp1',
        instruction: 'Combine these two independent clauses into a compound sentence using a semicolon + "however".',
        prompt: 'The trail looked easy on the map. It climbed steeply for three miles.',
        modelAnswer: 'The trail looked easy on the map; however, it climbed steeply for three miles.',
      },
      {
        id: 'm11_t10_gp2',
        instruction: 'Check whether this is a compound sentence or a simple sentence.',
        prompt: 'Ravi washed the fruit and sliced the apples.',
        modelAnswer: 'No—it is a simple sentence (one subject "Ravi" with two verbs).',
      },
    ],
    interactiveExercises: [
      {
        id: 'm11_t10_ex1',
        type: 'identify_form',
        prompt: 'Which sentence is a true COMPOUND sentence?',
        options: [
          'When the snow melted, trails reopened.',
          'She opened the box and checked the warranty card.',
          'The train was delayed, yet everyone arrived calmly.',
          'Walking through the old market took two hours.',
        ],
        correctAnswer: 'The train was delayed, yet everyone arrived calmly.',
        hint: 'Look for two complete Subject + Verb clauses joined by a FANBOYS word.',
        explanation: 'Both clauses can stand alone and are joined by ", yet".',
      },
      {
        id: 'm11_t10_ex2',
        type: 'sentence_correction',
        prompt: 'Repair the comma splice to make a clean compound sentence: "It grew dark, we lit the lanterns."',
        correctAnswer: 'It grew dark, so we lit the lanterns.',
        acceptableAnswers: ['It grew dark; we lit the lanterns.', 'It grew dark, and we lit the lanterns.'],
        hint: 'Add a FANBOYS conjunction after the comma or replace the comma with a semicolon.',
        explanation: 'Two independent clauses need ", + FANBOYS" or a semicolon.',
      },
      {
        id: 'm11_t10_ex3',
        type: 'multiple_choice',
        prompt: 'Which punctuation correctly replaces the blank: "The library closes at eight ___ however, the study lounge stays open all night."',
        options: [',', ';', ':', '— no punctuation —'],
        correctAnswer: ';',
        hint: 'Transition words like "however" require a semicolon or period before them.',
        explanation: '"; however," cleanly joins two independent clauses.',
      },
    ],
    quiz: [
      {
        id: 'm11_t10_q1',
        question: 'How many clauses—and of what type—does a compound sentence have?',
        options: [
          'One independent clause and one dependent clause',
          'At least two independent clauses and zero dependent clauses',
          'Only one independent clause with two adjectives',
          'Two dependent clauses',
        ],
        correctIndex: 1,
        explanation: 'A compound sentence links two or more equal independent clauses.',
      },
      {
        id: 'm11_t10_q2',
        question: 'Which option joins two independent clauses legally?',
        options: [
          'The printer jammed, I cleared the tray.',
          'The printer jammed; I cleared the tray.',
          'The printer jammed therefore, I cleared the tray.',
          'The printer jammed, however I cleared the tray.',
        ],
        correctIndex: 1,
        explanation: 'A semicolon accurately links two closely related independent clauses.',
      },
    ],
    summary:
      'A compound sentence combines two or more equal independent clauses using ", + FANBOYS", a semicolon, or "; + transition word + ,". Never join two complete sentences with only a comma.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m11_t11',
    title: 'Complex Sentences',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Build complex sentences combining one independent clause with at least one dependent clause (adverbial, adjective/relative, or noun clause).',
      'Use subordination to show hierarchy—putting the main idea in the independent clause and supporting context in the dependent clause.',
      'Punctuate leading dependent clauses and non-defining relative clauses accurately.',
    ],
    introduction:
      'Not every idea in a sentence deserves equal weight. Complex sentences let you spotlight your main message in an independent clause while tucking background time, cause, contrast, or description into a dependent clause.',
    definition:
      'A complex sentence contains exactly one independent clause combined with one or more dependent (subordinate) clauses introduced by subordinating conjunctions or relative pronouns/adverbs.',
    detailedEnglishExplanation:
      'Dependent clauses come in three flavors: (1) Adverbial clauses start with subordinators like because, although, when, if, while ("When the lights dimmed, the stage glowed"). (2) Adjective (relative) clauses start with who, which, that, whose, where, when and modify a noun ("The app that we tested saved time"). (3) Noun clauses fill a noun slot as subject or object ("What you suggested works well"). Comma rule: put a comma after an opening adverbial clause, and wrap non-essential ("which/who") extra-info clauses in commas.',
    rulesAndStructures: [
      {
        ruleTitle: 'Complex Sentence with Adverbial Clause',
        pattern: 'Subordinator + Dependent Clause + , + Independent Clause   |   IC + Subordinator + DC',
        explanation:
          'Comma follows an introductory dependent clause; usually no comma when the dependent clause trails.',
        examples: [
          'Since you checked the forecast, should we bring boots?',
          'We stayed indoors because lightning struck nearby.',
        ],
      },
      {
        ruleTitle: 'Complex Sentence with Relative / Noun Clause',
        pattern: 'Subject + [who/that/which Clause] + Verb   |   [What/That Clause] + Verb',
        explanation:
          'Embedded relative or noun clauses weave extra detail smoothly inside a single main clause.',
        examples: [
          'The route that crosses the ridge offers the clearest view.',
          'Nobody knew where the spare key was hidden.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Complex sentences with "because", "when", "if", and simple "who/that".',
        explanation:
          'Use "because" for reason, "when" for time, and "if" for conditions—always connected to one complete main clause.',
        keyRules: [
          'Remember the comma if "When / If / Because" comes first.',
          'Never leave a dependent clause standing alone.',
        ],
        examples: [
          'When my alarm rings, I stretch for five minutes.',
          'She thanked the neighbor who found her wallet.',
        ],
      },
      Intermediate: {
        focus: 'Emphasis through subordination and comma distinction (that vs , which).',
        explanation:
          'Put your core action in the main clause and background context in the dependent clause. Use no commas for identifying "that/who" clauses, and use commas around extra "which/who" comments.',
        keyRules: [
          'Use "that" (no comma) for essential identification; use ", which ... ," for bonus info.',
          'Do not put "but" after an "although" clause.',
        ],
        examples: [
          'The laptop that sits on the desk needs charging.',
          'My new laptop, which arrived yesterday, boots in seconds.',
        ],
      },
      Advanced: {
        focus: 'Nested subordination, periodic sentences, and noun-clause subjects.',
        explanation:
          'Periodic complex sentences build suspense by opening with a dependent clause ("Although preliminary trials raised safety questions, final data confirmed strong efficacy."). Avoid stacking three or more "which/that" clauses inside one sentence ("house-that-Jack-built" tangles).',
        keyRules: [
          'Front background concessions to give the main clause crisp end-focus.',
          'Break overly deep relative-clause chains into participial or appositive phrases for readability.',
        ],
        examples: [
          'Whether the project expands depends on how local schools respond this autumn.',
          'The policy that the council approved last spring—which took effect in July—lowered transit fares.',
        ],
      },
    },
    examples: ['Although it rained, we hiked.', 'The guide who led us smiled.', 'I know what happened.'],
    exampleSentences: [
      {
        english: 'Before the interview starts, silence any desktop notifications.',
        usageContext: 'Leading adverbial time clause + imperative main clause',
        highlightFocus: 'Before the interview starts,',
        whyCorrect: 'One dependent clause followed by one independent clause.',
      },
      {
        english: 'The engineer who designed this bridge won a national medal.',
        usageContext: 'Essential relative clause inside the subject',
        highlightFocus: 'who designed this bridge',
        whyCorrect: 'Identifies which engineer without extra commas.',
      },
      {
        english: 'What she discovered in the attic surprised the entire family.',
        usageContext: 'Noun clause filling the subject slot',
        highlightFocus: 'What she discovered in the attic',
        whyCorrect: 'The dependent noun clause acts as subject of "surprised".',
      },
      {
        english: 'Will you call me if the flight arrives earlier than expected?',
        sentenceType: 'interrogative',
        usageContext: 'Complex interrogative with trailing condition clause',
        highlightFocus: 'if the flight arrives earlier than expected',
        whyCorrect: 'Condition clause attaches seamlessly at the end with no comma.',
      },
    ],
    realLifeUsage: [
      'Prioritizing main claims in IELTS/academic essays instead of chaining everything with "and".',
      'Clarifying exactly which item or person you mean using relative clauses.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Complex Sentence vs Simple Sentence with Prepositional Phrase',
        differenceSummary:
          'A complex sentence has a dependent clause with its own subject + verb; a simple sentence may have a prepositional phrase with NO verb.',
        contrastExampleA: 'After the game ended, we walked home. (complex — "ended" is a verb)',
        contrastExampleB: 'After the game, we walked home. (simple — "After the game" has no verb)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Although the road was icy, but he drove carefully.',
        correct: 'Although the road was icy, he drove carefully.',
        why: 'Never add "but" after an "although" dependent clause.',
      },
      {
        incorrect: 'Because she forgot her badge at home.',
        correct: 'She had to sign in at reception because she forgot her badge at home.',
        why: 'A dependent clause alone is a fragment until attached to an independent clause.',
      },
    ],
    guidedPractice: [
      {
        id: 'm11_t11_gp1',
        instruction: 'Combine into a complex sentence showing reason.',
        prompt: 'The concert was moved indoors. Heavy thunderstorms were forecast.',
        modelAnswer: 'The concert was moved indoors because heavy thunderstorms were forecast.',
      },
      {
        id: 'm11_t11_gp2',
        instruction: 'Combine using a relative pronoun ("that" or "which").',
        prompt: 'I finally finished the novel. You lent me the novel last month.',
        modelAnswer: 'I finally finished the novel that you lent me last month.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm11_t11_ex1',
        type: 'identify_form',
        prompt: 'Which sentence is a COMPLEX sentence?',
        options: [
          'She bought apples, oranges, and fresh mint.',
          'The train left on time, and we reached the coast by noon.',
          'After the rain stopped, children ran onto the field.',
          'During the break, everyone drank coffee.',
        ],
        correctAnswer: 'After the rain stopped, children ran onto the field.',
        hint: 'Look for one dependent clause (with its own verb) plus one independent clause.',
        explanation: '"After the rain stopped" is a dependent clause; "children ran onto the field" is the independent clause.',
      },
      {
        id: 'm11_t11_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the punctuation: "Whenever you feel ready let me know."',
        correctAnswer: 'Whenever you feel ready, let me know.',
        hint: 'Add a comma right after the introductory dependent clause.',
        explanation: 'A comma marks the end of the opening subordinate clause.',
      },
      {
        id: 'm11_t11_ex3',
        type: 'multiple_choice',
        prompt: 'In "The bakery that sells sourdough bread closes at four," which part is the dependent clause?',
        options: [
          'The bakery closes at four',
          'that sells sourdough bread',
          'closes at four',
          'sourdough bread',
        ],
        correctAnswer: 'that sells sourdough bread',
        hint: 'Look for the relative clause starting with "that".',
        explanation: '"That sells sourdough bread" modifies "The bakery" as a dependent relative clause.',
      },
    ],
    quiz: [
      {
        id: 'm11_t11_q1',
        question: 'What is the minimum requirement for a complex sentence?',
        options: [
          'At least twelve words and two adjectives',
          'Two independent clauses joined by a semicolon',
          'One independent clause and at least one dependent clause',
          'At least three commas',
        ],
        correctIndex: 2,
        explanation: '1 independent clause + 1+ dependent clause(s) defines a complex sentence.',
      },
      {
        id: 'm11_t11_q2',
        question: 'Which sentence is SIMPLE (not complex) because the opening phrase has no verb?',
        options: [
          'Before the bell rang, students took their seats.',
          'Before class, students took their seats.',
          'When class began, students took their seats.',
          'Because class began early, students hurried.',
        ],
        correctIndex: 1,
        explanation: '"Before class" is a prepositional phrase, leaving only one clause total.',
      },
    ],
    summary:
      'Complex sentences combine one independent clause with one or more dependent clauses (adverbial, relative, or noun clauses) to show exact cause, time, contrast, and definition.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m11_t12',
    title: 'Compound-Complex Sentences',
    difficultyLevel: 'Advanced',
    cefrReference: 'C1-C2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Identify and construct compound-complex sentences containing at least two independent clauses and at least one dependent clause.',
      'Control punctuation cleanly across multiple clause boundaries using commas, FANBOYS, and semicolons.',
      'Balance complexity with clarity so long sentences stay effortless to read.',
    ],
    introduction:
      'When an explanation needs to capture both two parallel developments AND a qualifying condition or reason in one sweep, English reaches for its richest sentence pattern: the compound-complex sentence.',
    definition:
      'A compound-complex sentence contains two or more independent clauses plus at least one dependent (subordinate) clause.',
    detailedEnglishExplanation:
      'Think of a compound-complex sentence as a blend: two main columns (independent clauses linked by ", + FANBOYS" or a semicolon) plus at least one supporting wing (a dependent adverbial, relative, or noun clause). Example: "Although the storm knocked out the lights [DC], we lit candles [IC1], and the evening turned surprisingly cozy [IC2]." The golden rule of style at C1–C2 level is control: place the dependent clause cleanly at the front, middle, or end, verify every comma and semicolon, and split any sentence exceeding ~30–35 words if readers might lose the thread.',
    rulesAndStructures: [
      {
        ruleTitle: 'Standard Compound-Complex Blueprint',
        pattern: '[Dependent Clause] + , + [Independent Clause 1] + , FANBOYS / ; + [Independent Clause 2]',
        explanation:
          'Verify two standalone main clauses and at least one dependent clause attached by a subordinator or relative pronoun.',
        examples: [
          'When the bell rang, students packed their bags, and the teacher erased the board.',
          'The prototype passed every lab check; however, it needs waterproof casing before customers use it outdoors.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Recognizing the three pieces (two full sentences + one "because/when" piece).',
        explanation:
          'Even if you prefer shorter sentences now, learn to spot the two main parts plus the extra "when/because" part when reading stories.',
        keyRules: [
          'Look for one subordinator ("when", "because") AND one coordinator ("and", "but", "so").',
          'Check commas at each boundary.',
        ],
        examples: [
          'Because it was Friday, Maya ordered pizza, and we watched a film.',
        ],
      },
      Intermediate: {
        focus: 'Combining short drafts into smooth compound-complex sentences without comma splices.',
        explanation:
          'When turning three short notes into one sentence, decide which note is background (dependent) and which two are main events (independent).',
        keyRules: [
          'Always use a comma before FANBOYS joining the two independent clauses.',
          'Keep subjects clear so pronouns do not confuse readers across three clauses.',
        ],
        examples: [
          'The guide who knew the forest took the lead, so nobody lost the trail.',
        ],
      },
      Advanced: {
        focus: 'Semicolons for heavily punctuated compound-complex clauses & stylistic pacing.',
        explanation:
          'When an independent clause already holds commas (for an opening dependent clause or non-defining relative clause), a semicolon between IC1 and IC2 keeps the major boundary unmistakable ("Although early forecasts looked bleak, exports rebounded in May; consequently, factories hired new staff before autumn.").',
        keyRules: [
          'Use a semicolon between main clauses whenever internal commas make ", and" hard to scan.',
          'Verify that neither main clause accidentally lost its finite verb.',
        ],
        examples: [
          'Unless funding arrives by Friday, the workshop—which has forty enrolled learners—will pause; however, online modules remain open.',
        ],
      },
    },
    examples: ['DC + IC1 + , and IC2', 'IC1 + [Rel DC] + , but IC2', 'IC1; IC2 + DC'],
    exampleSentences: [
      {
        english: 'Although the museum closes at five, the courtyard stays lit, so visitors still take evening photos.',
        usageContext: 'Leading DC + IC1 + ", so" + IC2',
        highlightFocus: 'Although... [DC], stays lit [IC1], so ... take [IC2]',
        whyCorrect: 'One dependent clause ("Although...") + two equal main clauses linked with ", so".',
      },
      {
        english: 'The engineer who built the sensor calibrated the screen, and her partner tested the battery.',
        usageContext: 'Embedded relative DC inside IC1 + ", and" + IC2',
        highlightFocus: 'who built the sensor ... , and her partner tested',
        whyCorrect: 'Relative clause qualifies "The engineer", followed by two balanced main actions.',
      },
      {
        english: 'We booked the earlier ferry because rain was forecast; nevertheless, skies stayed clear all afternoon.',
        usageContext: 'IC1 + trailing DC + semicolon transition + IC2',
        highlightFocus: 'because rain was forecast; nevertheless,',
        whyCorrect: 'Semicolon cleanly separates the two main thoughts across the internal subordinate clause.',
      },
      {
        english: 'Did you check whether the door locked, or should I walk back upstairs?',
        sentenceType: 'interrogative',
        usageContext: 'Compound-complex question (IC1 + noun DC + , or + IC2)',
        highlightFocus: 'whether the door locked, or should I',
        whyCorrect: '"Whether the door locked" is a dependent noun clause inside IC1, joined to IC2 by ", or".',
      },
    ],
    realLifeUsage: [
      'Writing rich analytical summaries in IELTS/TOEFL essays and executive reports.',
      'Combining context, action, and outcome smoothly in storytelling.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Complex vs Compound-Complex',
        differenceSummary:
          'A complex sentence has only ONE independent clause plus dependent clause(s); a compound-complex sentence MUST have at least TWO independent clauses plus at least one dependent clause.',
        contrastExampleA: 'When she arrived, we started dinner. (complex: 1 DC + 1 IC)',
        contrastExampleB: 'When she arrived, we started dinner, and Leo poured tea. (compound-complex: 1 DC + 2 ICs)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'When the bell rang, students left the room, the hallway filled quickly.',
        correct: 'When the bell rang, students left the room, and the hallway filled quickly.',
        why: 'Missing "and" (or a semicolon) leaves a comma splice between the two independent clauses.',
      },
      {
        incorrect: 'Although it rained, and we stayed inside.',
        correct: 'Although it rained, we stayed inside. (or: Although it rained, we stayed inside, and we played chess.)',
        why: 'Do not use "and" to connect a dependent clause ("Although...") directly to one independent clause.',
      },
    ],
    guidedPractice: [
      {
        id: 'm11_t12_gp1',
        instruction: 'Combine these three ideas into one smooth compound-complex sentence.',
        prompt: '1) When winter arrives. 2) Bears hibernate. 3) Birds migrate south.',
        modelAnswer: 'When winter arrives, bears hibernate, and many birds migrate south.',
      },
      {
        id: 'm11_t12_gp2',
        instruction: 'Identify all 3 clauses (IC1, DC, IC2) in this sentence.',
        prompt: 'I forgot my umbrella because I hurried, so my jacket got soaked.',
        modelAnswer: 'IC1: I forgot my umbrella | DC: because I hurried | IC2: so my jacket got soaked.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm11_t12_ex1',
        type: 'identify_form',
        prompt: 'Which sentence is COMPOUND-COMPLEX?',
        options: [
          'The lights flickered, and the generator started.',
          'Because the lights flickered, we saved our files.',
          'Because the lights flickered, we saved our files, and everyone logged off.',
          'We saved our files and logged off before the lights flickered.',
        ],
        correctAnswer: 'Because the lights flickered, we saved our files, and everyone logged off.',
        hint: 'Count at least TWO independent clauses AND at least ONE dependent clause.',
        explanation: '1 dependent ("Because...") + 2 independent ("we saved...", "everyone logged off").',
      },
      {
        id: 'm11_t12_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the missing link between the two main clauses: "If the train runs late, text me, I will pick you up."',
        correctAnswer: 'If the train runs late, text me, and I will pick you up.',
        acceptableAnswers: ['If the train runs late, text me; I will pick you up.'],
        hint: 'Add ", and" or a semicolon between "text me" and "I will pick you up".',
        explanation: 'Two independent clauses need a coordinating conjunction or semicolon.',
      },
      {
        id: 'm11_t12_ex3',
        type: 'multiple_choice',
        prompt: 'In "The barista who trained me left last week, so I now open the café alone," how many independent clauses are there?',
        options: ['One', 'Two', 'Three', 'Zero'],
        correctAnswer: 'Two',
        hint: '"The barista left last week" and "I now open the café alone" are the two main clauses.',
        explanation: 'One dependent relative clause ("who trained me") sits inside the first of two independent clauses.',
      },
    ],
    quiz: [
      {
        id: 'm11_t12_q1',
        question: 'Which formula represents a compound-complex sentence?',
        options: [
          '1 Independent + 0 Dependent',
          '2 Independent + 0 Dependent',
          '1 Independent + 2 Dependent',
          '2+ Independent + 1+ Dependent',
        ],
        correctIndex: 3,
        explanation: 'Both compound (2+ independent clauses) and complex (1+ dependent clause) features must be present.',
      },
      {
        id: 'm11_t12_q2',
        question: 'Why is "After we ate dinner, we washed dishes and swept the porch" complex rather than compound-complex?',
        options: [
          '"Washed dishes and swept the porch" is a compound predicate sharing one subject ("we"), so there is only one independent clause.',
          '"After we ate dinner" is not a clause.',
          'There is no semicolon.',
          'It ends with a period.',
        ],
        correctIndex: 0,
        explanation: 'A compound predicate without a second subject stays one independent clause.',
      },
    ],
    summary:
      'Compound-complex sentences combine two or more independent clauses with one or more dependent clauses. Mark boundaries cleanly with commas, FANBOYS, and semicolons for clear, readable flow.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m11_t13',
    title: 'Run-On Sentences and Comma Splices',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Define fused (run-on) sentences and comma splices accurately.',
      'Spot hidden comma splices involving pronouns ("it", "they") or transition words ("however", "then").',
      'Apply the four standard repairs: period, semicolon, comma + FANBOYS, or subordination.',
    ],
    introduction:
      'A comma splice—joining two complete sentences with just a comma—is one of the most frequent errors in student essays and workplace messages. Fortunately, you always have four clean ways to fix it.',
    definition:
      'A fused (run-on) sentence joins two independent clauses with no punctuation or connector at all; a comma splice joins two independent clauses with only a comma.',
    detailedEnglishExplanation:
      'In English, a comma by itself is too weak to carry two full independent clauses. Writing "She checked her watch, it was already five." is a comma splice; omitting the comma ("She checked her watch it was already five.") is a fused run-on. Notice that long sentences are NOT automatically run-ons—even a four-word pair like "I ran, he walked." is a comma splice! Repair any run-on or comma splice in one of four ways: (1) Period: "She checked her watch. It was already five." (2) Semicolon: "She checked her watch; it was already five." (3) Comma + FANBOYS: "She checked her watch, and it was already five." (4) Subordination: "When she checked her watch, it was already five."',
    rulesAndStructures: [
      {
        ruleTitle: 'Four Ways to Fix a Run-On or Comma Splice',
        pattern: '1) IC1. IC2.  |  2) IC1; IC2.  |  3) IC1, FANBOYS IC2.  |  4) Subordinator + IC1, IC2.',
        explanation:
          'Choose the repair that best matches how closely the two ideas relate.',
        examples: [
          'Splice: The cafe was noisy, we moved upstairs.',
          'Fix (Subordination): Because the cafe was noisy, we moved upstairs.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Catching ", then", ", so" (missing), and ", it/he/she/they" splices.',
        explanation:
          'Whenever the second half of your sentence starts with "it", "he", "she", "they", "we", or "there" + a verb, check that you did not use just a comma.',
        keyRules: [
          'Do not write "It was late, we went home." — add "so" or use a period.',
          '"Then" is not a conjunction: write ", and then" or ". Then".',
        ],
        examples: [
          'Wrong: I pressed save, then I closed the tab.',
          'Right: I pressed save, and then I closed the tab.',
        ],
      },
      Intermediate: {
        focus: 'Catching transition-word comma splices (", however,", ", therefore,").',
        explanation:
          'Words like "however", "therefore", "moreover", "meanwhile", and "instead" cannot join clauses with a comma. Upgrade the comma before them to a semicolon or period.',
        keyRules: [
          'Comma before "however" between two full clauses is ALWAYS a comma splice.',
          'Use all four repairs strategically depending on logic.',
        ],
        examples: [
          'Splice: The flight was short, however, security took an hour.',
          'Fixed: The flight was short; however, security took an hour.',
        ],
      },
      Advanced: {
        focus: 'Choosing the strongest repair for prose rhythm and exam scoring.',
        explanation:
          'While periods fix every splice mechanically, overusing short choppy periods sounds monotonous. Subordination ("Since...", "Whereas...") often creates tighter logical precision than mere coordination ("and/so"). Note that famous triadic literary splices ("I came, I saw, I conquered") are rare rhetorical exceptions—avoid comma splices in academic, business, and IELTS/PTE writing.',
        keyRules: [
          'Audit long sentences at every pronoun or adverbial turn for hidden splices.',
          'Use subordination when one clause states cause, contrast, or time.',
        ],
        examples: [
          'Original splice: Demand rose sharply, prices adjusted within days.',
          'Best academic fix: Because demand rose sharply, prices adjusted within days.',
        ],
      },
    },
    examples: ['Fused: It rained we stayed.', 'Splice: It rained, we stayed.', 'Fix: It rained, so we stayed.', 'Fix: It rained; we stayed.'],
    exampleSentences: [
      {
        english: 'The traffic light turned green; the cyclist pedaled forward.',
        usageContext: 'Comma splice repaired cleanly with a semicolon',
        highlightFocus: '; the cyclist',
        whyCorrect: 'Semicolon holds two closely paired independent events legally.',
      },
      {
        english: 'First, we checked the tire pressure, and then we loaded the trunk.',
        usageContext: 'Avoiding the common ", then" comma splice',
        highlightFocus: ', and then',
        whyCorrect: '"Then" is an adverb; adding "and" supplies the missing conjunction.',
      },
      {
        english: 'Since the battery was nearly empty, I plugged in the charger.',
        usageContext: 'Comma splice repaired via subordination',
        highlightFocus: 'Since the battery was nearly empty,',
        whyCorrect: 'Turns cause into a dependent clause showing logical hierarchy.',
      },
      {
        english: 'Did the printer jam again, or did it just run out of paper?',
        sentenceType: 'interrogative',
        usageContext: 'Properly joined two-part question',
        highlightFocus: ', or did',
        whyCorrect: 'Avoids fusing two questions together without ", or".',
      },
    ],
    realLifeUsage: [
      'Eliminating high-frequency ", it..." and ", however," errors in business emails.',
      'Meeting strict grammar accuracy criteria on university and language proficiency tests.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Fused Run-On vs Comma Splice',
        differenceSummary:
          'A fused run-on has zero punctuation between two sentences; a comma splice puts an unsupported comma between them. Both need the same four fixes.',
        contrastExampleA: 'Fused: The door opened the cat ran out.',
        contrastExampleB: 'Comma splice: The door opened, the cat ran out.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'The museum opens at ten, it closes at six.',
        correct: 'The museum opens at ten, and it closes at six. (or: ...at ten; it closes at six.)',
        why: 'Two independent clauses ("opens at ten" / "it closes at six") cannot share only a comma.',
      },
      {
        incorrect: 'He studied medicine, however he chose to teach.',
        correct: 'He studied medicine; however, he chose to teach.',
        why: '"However" is a conjunctive adverb, not a conjunction.',
      },
    ],
    guidedPractice: [
      {
        id: 'm11_t13_gp1',
        instruction: 'Repair this comma splice in two different ways.',
        prompt: 'The soup was cold, I heated it on the stove.',
        modelAnswer: '1) The soup was cold, so I heated it on the stove. 2) Because the soup was cold, I heated it on the stove.',
      },
      {
        id: 'm11_t13_gp2',
        instruction: 'Fix the ", then" error.',
        prompt: 'We signed the guestbook, then we toured the gallery.',
        modelAnswer: 'We signed the guestbook, and then we toured the gallery. (or: ...guestbook; then we toured...)',
      },
    ],
    interactiveExercises: [
      {
        id: 'm11_t13_ex1',
        type: 'identify_form',
        prompt: 'Which sentence is a COMMA SPLICE?',
        options: [
          'Because the road flooded, buses took a detour.',
          'The road flooded, so buses took a detour.',
          'The road flooded, buses took a detour.',
          'The road flooded; buses took a detour.',
        ],
        correctAnswer: 'The road flooded, buses took a detour.',
        hint: 'Look for two full independent clauses joined by ONLY a comma.',
        explanation: 'A comma alone cannot link "The road flooded" and "buses took a detour".',
      },
      {
        id: 'm11_t13_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the fused sentence using ", so": "The room felt stuffy I opened a window."',
        correctAnswer: 'The room felt stuffy, so I opened a window.',
        hint: 'Place a comma and "so" between the two clauses.',
        explanation: '", so" properly coordinates the cause and result clauses.',
      },
      {
        id: 'm11_t13_ex3',
        type: 'multiple_choice',
        prompt: 'Which sentence is punctuated accurately?',
        options: [
          'She finished the draft, then she sent it to her editor.',
          'She finished the draft, and then she sent it to her editor.',
          'She finished the draft then she sent it to her editor.',
          'She finished the draft, therefore, she sent it to her editor.',
        ],
        correctAnswer: 'She finished the draft, and then she sent it to her editor.',
        hint: 'Remember "then" and "therefore" cannot join clauses with just a comma.',
        explanation: 'Adding "and" turns ", and then" into valid coordination.',
      },
    ],
    quiz: [
      {
        id: 'm11_t13_q1',
        question: 'Which of these is NOT one of the four standard ways to fix a comma splice?',
        options: [
          'Replace the comma with a period.',
          'Replace the comma with a semicolon.',
          'Add a coordinating conjunction (FANBOYS) after the comma.',
          'Simply make the sentence shorter without changing the comma.',
        ],
        correctIndex: 3,
        explanation: 'Even short independent clauses ("I left, he stayed.") remain comma splices if joined by only a comma.',
      },
      {
        id: 'm11_t13_q2',
        question: 'Identify the fused (run-on) sentence:',
        options: [
          'After lunch, we reviewed the design.',
          'We reviewed the design and updated two charts.',
          'We reviewed the design it looked clear.',
          'We reviewed the design; it looked clear.',
        ],
        correctIndex: 2,
        explanation: '"We reviewed the design" and "it looked clear" collide with no punctuation or conjunction.',
      },
    ],
    summary:
      'Never join two independent clauses with zero punctuation (fused run-on) or only a comma (comma splice). Fix them with a period, a semicolon, comma + FANBOYS, or subordination.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m11_t14',
    title: 'Sentence Transformation',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 15,
    learningObjectives: [
      'Transform sentences across structural types (Simple <-> Compound <-> Complex) without changing their core meaning.',
      'Convert between affirmative/negative, active/passive, and "too...to" / "so...that" / "enough to" patterns accurately.',
      'Paraphrase ideas smoothly for exams, essays, and natural conversation.',
    ],
    introduction:
      'Saying the exact same idea in two or three different grammatical shapes is a superpower in English—it prevents repetition in essays and helps you pass paraphrasing tasks effortlessly.',
    definition:
      'Sentence transformation is the controlled rewriting of a sentence from one grammatical structure to another while preserving its original meaning.',
    detailedEnglishExplanation:
      'Mastering four everyday transformations unlocks flexible paraphrasing: (1) Simple <-> Complex using prepositions vs conjunctions ("Despite the noise, she slept" <-> "Although it was noisy, she slept"). (2) "Too... to" <-> "So... that + cannot" ("The box is too heavy to lift" <-> "The box is so heavy that I cannot lift it"). (3) Affirmative <-> Negative using opposites or "no sooner... than" ("Everyone agrees" <-> "Nobody disagrees"; "As soon as he left, it rained" <-> "No sooner had he left than it rained"). (4) Statement <-> Exclamation / Question ("It was a brilliant match" <-> "What a brilliant match it was!").',
    rulesAndStructures: [
      {
        ruleTitle: 'Simple <-> Complex Preposition/Conjunction Swap',
        pattern: 'Despite + Noun Phrase   <=>   Although + Subject + Verb',
        explanation:
          'Swap prepositions (despite, because of, during) for subordinators (although, because, while) + full clauses.',
        examples: [
          'Simple: We stayed home because of the storm.',
          'Complex: We stayed home because there was a storm.',
        ],
      },
      {
        ruleTitle: '"Too... to" <-> "So... that... not"',
        pattern: 'too + Adj + to + Verb   <=>   so + Adj + that + Subject + cannot/could not + Verb',
        explanation:
          'Watch tense consistency: "is too hot" pairs with "cannot", whereas "was too hot" pairs with "could not".',
        examples: [
          'The tea was too hot to drink. = The tea was so hot that I could not drink it.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Swapping statements <-> questions, and affirmative <-> negative with opposites.',
        explanation:
          'Practice keeping meaning identical when flipping positive and negative forms ("The room is clean" = "The room is not dirty").',
        keyRules: [
          'Keep tense identical during transformation (past stays past).',
          'Check that meaning stays 100% faithful.',
        ],
        examples: [
          'This exercise is easy. -> This exercise is not difficult.',
          'She has a blue bike. -> Does she have a blue bike?',
        ],
      },
      Intermediate: {
        focus: '"Too...to" / "so...that" / "enough to", and "Despite" <-> "Although".',
        explanation:
          'Remember "enough" comes AFTER adjectives ("warm enough"), unlike "too", which comes BEFORE ("too cold").',
        keyRules: [
          '"Not warm enough to swim" = "too cold to swim".',
          'Use "cannot" for present "so...that" and "could not" for past.',
        ],
        examples: [
          'The suitcase is too heavy to carry. -> The suitcase is not light enough to carry.',
          'Despite his fatigue, he smiled. -> Although he was fatigued, he smiled.',
        ],
      },
      Advanced: {
        focus: '"As soon as" <-> "No sooner... than" / "Hardly... when", and nominalization.',
        explanation:
          'Academic paraphrasing transforms verb clauses into concise noun phrases (nominalization) or applies negative inversion ("No sooner had the train pulled in than passengers surged forward"—note "than" pairs with "no sooner", whereas "when" pairs with "hardly/scarcely").',
        keyRules: [
          'Pair "No sooner... than" and "Hardly/Scarcely... when" with auxiliary inversion.',
          'Preserve logical register when converting between active, passive, and nominalized structures.',
        ],
        examples: [
          'As soon as we opened the gate, the dog ran out. -> No sooner had we opened the gate than the dog ran out.',
          'Because costs rose rapidly, the firm paused hiring. -> Owing to rapidly rising costs, the firm paused hiring.',
        ],
      },
    },
    examples: ['Despite the cold = Although it was cold', 'Too young to vote = So young that she cannot vote', 'No sooner... than'],
    exampleSentences: [
      {
        english: 'The font is too small for my grandfather to read comfortably.',
        usageContext: 'Simple "too...to" structure',
        highlightFocus: 'too small ... to read',
        whyCorrect: 'Expresses excess preventing an action.',
      },
      {
        english: 'The font is so small that my grandfather cannot read it comfortably.',
        usageContext: 'Transformed complex "so...that" structure',
        highlightFocus: 'so small that ... cannot read it',
        whyCorrect: 'Restores explicit object "it" and matching present modal "cannot".',
      },
      {
        english: 'No sooner had we sat down than the waiter brought warm bread.',
        usageContext: 'Advanced negative-inversion transformation of "As soon as"',
        highlightFocus: 'No sooner had we sat ... than',
        whyCorrect: 'Uses inverted past perfect ("had we sat") paired with "than".',
      },
      {
        english: 'Could anything be more refreshing than cold water after a hike?',
        sentenceType: 'interrogative',
        usageContext: 'Rhetorical interrogative equivalent to "Nothing is more refreshing..."',
        highlightFocus: 'Could anything be more refreshing',
        whyCorrect: 'Question form transforms an emphatic negative assertion without losing sense.',
      },
    ],
    realLifeUsage: [
      'Paraphrasing essay prompts cleanly in IELTS/TOEFL Writing without copying source phrasing.',
      'Rewriting repetitive sentences in drafts for stronger variety.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'No Sooner... Than vs Hardly... When',
        differenceSummary:
          '"No sooner" (comparative "-er") always takes "than"; "hardly/scarcely" always takes "when".',
        contrastExampleA: 'No sooner had she arrived than the show began.',
        contrastExampleB: 'Hardly had she arrived when the show began.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'The coffee was so hot that I cannot drink it.',
        correct: 'The coffee was so hot that I could not drink it.',
        why: 'Match past tense "was" in the main clause with past modal "could not".',
      },
      {
        incorrect: 'No sooner had he finished when the phone rang.',
        correct: 'No sooner had he finished than the phone rang.',
        why: '"No sooner" pairs with "than", never "when".',
      },
    ],
    guidedPractice: [
      {
        id: 'm11_t14_gp1',
        instruction: 'Transform from complex ("Although...") to simple ("Despite...").',
        prompt: 'Although the traffic was heavy, we arrived before six.',
        modelAnswer: 'Despite the heavy traffic, we arrived before six.',
      },
      {
        id: 'm11_t14_gp2',
        instruction: 'Transform using "so... that...".',
        prompt: 'The box was too heavy to lift.',
        modelAnswer: 'The box was so heavy that nobody could lift it.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm11_t14_ex1',
        type: 'multiple_choice',
        prompt: 'Which sentence transforms "Because of the fog, planes stayed grounded" into a COMPLEX sentence accurately?',
        options: [
          'Despite the fog, planes stayed grounded.',
          'Because it was foggy, planes stayed grounded.',
          'Due to the fog, planes stayed grounded.',
          'It was foggy, so planes stayed grounded.',
        ],
        correctAnswer: 'Because it was foggy, planes stayed grounded.',
        hint: 'Choose the sentence with one subordinating clause and one independent clause.',
        explanation: '"Because it was foggy" turns the prepositional phrase into a dependent clause.',
      },
      {
        id: 'm11_t14_ex2',
        type: 'fill_in_blank',
        prompt: 'Complete the negative-inversion transformation: "No sooner had the bell rung ___ the students cheered."',
        correctAnswer: 'than',
        hint: 'Match the comparative word "sooner".',
        explanation: '"No sooner" always pairs with "than".',
      },
      {
        id: 'm11_t14_ex3',
        type: 'sentence_correction',
        prompt: 'Fix the tense match in the transformation: "The puzzle was too hard -> The puzzle was so hard that I cannot solve it."',
        correctAnswer: 'The puzzle was so hard that I could not solve it.',
        acceptableAnswers: ['The puzzle was so hard that I couldn’t solve it.'],
        hint: 'Notice "was" is past tense.',
        explanation: 'Use past "could not" to match past "was".',
      },
    ],
    quiz: [
      {
        id: 'm11_t14_q1',
        question: 'Which transformation preserves the exact meaning of "Only Maya knew the passcode"?',
        options: [
          'Everyone knew the passcode except Maya.',
          'Nobody besides Maya knew the passcode.',
          'Maya did not know the passcode.',
          'Someone else knew the passcode too.',
        ],
        correctIndex: 1,
        explanation: '"Only X" transforms into "Nobody besides/but X".',
      },
      {
        id: 'm11_t14_q2',
        question: 'How do you rewrite "He is not tall enough to reach the top shelf" using "too"?',
        options: [
          'He is too tall to reach the top shelf.',
          'He is too short to reach the top shelf.',
          'He is so short to reach the top shelf.',
          'He is short too to reach the top shelf.',
        ],
        correctIndex: 1,
        explanation: '"Not tall enough" reverses the adjective to "too short" before the infinitive.',
      },
    ],
    summary:
      'Sentence transformation swaps structures (simple/complex, too/so-that, despite/although, as soon as/no sooner...than) while preserving exact tense and meaning.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m11_t15',
    title: 'Synthesis of Sentences',
    difficultyLevel: 'Advanced',
    cefrReference: 'C1-C2',
    estimatedStudyTimeMinutes: 15,
    learningObjectives: [
      'Combine two or more short simple sentences into a single smooth simple, compound, or complex sentence.',
      'Use participles, appositives, infinitives, prepositional phrases, and relative/adverbial clauses to synthesize ideas.',
      'Eliminate choppy, repetitive prose and dangling participles during synthesis.',
    ],
    introduction:
      'Writing choppy string after string of short sentences ("Maya opened the report. She saw an error. She called her manager.") makes advanced writers sound robotic. Sentence synthesis weaves separate facts into tight, purposeful prose.',
    definition:
      'Sentence synthesis is the art of combining two or more separate simple sentences into one well-formed simple, compound, or complex sentence without losing or distorting meaning.',
    detailedEnglishExplanation:
      'When synthesizing sentences, match the technique to the relationship between ideas: (1) Into a SIMPLE sentence using a participle ("Opening the report, Maya spotted an error"), an appositive ("Dr. Chen, a marine biologist, led the expedition"), a prepositional phrase ("Despite the rain, they hiked"), or an infinitive ("She stayed late to finish the chart"). (2) Into a COMPOUND sentence when ideas have equal weight ("Maya saw the error, so she called her manager"). (3) Into a COMPLEX sentence when one idea defines, times, or causes the other ("When Maya opened the report, she spotted an error"). Always check that a fronted participle modifies the exact subject right after the comma!',
    rulesAndStructures: [
      {
        ruleTitle: 'Participle Synthesis Rule (Same-Subject Requirement)',
        pattern: 'Present/Past Participle Phrase + , + Matching Subject + Main Verb',
        explanation:
          'Only use a leading "-ing" or "-ed" phrase if BOTH original sentences share the same doer/subject.',
        examples: [
          'Original: Leo finished dinner. Leo washed the dishes.',
          'Synthesized: Having finished dinner, Leo washed the dishes.',
        ],
      },
      {
        ruleTitle: 'Appositive Synthesis Rule',
        pattern: 'Main Noun + , + Renamed Noun Phrase + , + Main Verb',
        explanation:
          'Turn a whole "X is a..." sentence into a concise appositive between commas.',
        examples: [
          'Original: Tokyo is Japan’s capital. It hosts millions of commuters daily.',
          'Synthesized: Tokyo, Japan’s capital, hosts millions of commuters daily.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Combining two short sentences with "and", "but", "so", or "because".',
        explanation:
          'Join equal facts with "and/but/so" and join cause-and-effect with "because".',
        keyRules: [
          'Drop repeated subject names when using a pronoun in the second half.',
          'Keep comma placement clean.',
        ],
        examples: [
          'I lost my keys. I called my roommate. -> I lost my keys, so I called my roommate.',
        ],
      },
      Intermediate: {
        focus: 'Using relative clauses, infinitives of purpose, and appositives.',
        explanation:
          'Instead of always using "and", tuck descriptions into appositives or "who/which" clauses, and show purpose with "to + verb".',
        keyRules: [
          'Combine "He went to Rome. He wanted to study art." -> "He went to Rome to study art."',
          'Use appositives to cut unnecessary "who is" filler.',
        ],
        examples: [
          'Marie Curie, a pioneer in physics, won two Nobel Prizes.',
          'I bought a notebook to sketch mountain views.',
        ],
      },
      Advanced: {
        focus: 'Perfect participles ("Having + V3"), nominative absolutes, and avoiding dangling modifiers.',
        explanation:
          'Use "Having + past participle" to show an earlier completed step before the main verb ("Having checked every valve, the crew began pressure testing"). If the two original clauses have DIFFERENT subjects, keep the first subject inside an absolute construction ("Weather permitting, the ferry sails at dawn"; "The meeting having ended, delegates dispersed").',
        keyRules: [
          'Verify the noun after the comma performs the opening participle’s action.',
          'Use nominative absolutes ("His hands trembling,...") when subjects differ.',
        ],
        examples: [
          'Built in 1890, the bridge still carries freight trains daily.',
          'The lights having failed, the host continued the concert by candlelight.',
        ],
      },
    },
    examples: ['Participle: Hearing the knock, she...', 'Appositive: Lima, Peru’s capital, ...', 'Infinitive: ... to catch the train', 'Relative: The book that you sent...'],
    exampleSentences: [
      {
        english: 'Having checked every calculation twice, Elena submitted the tax return.',
        usageContext: 'Simple sentence synthesized with a perfect participle',
        highlightFocus: 'Having checked every calculation twice, Elena',
        whyCorrect: 'Elena performed both checking and submitting, so the participle modifies her cleanly.',
      },
      {
        english: 'Nairobi, the capital of Kenya, sits high above sea level.',
        usageContext: 'Two sentences combined via an appositive phrase',
        highlightFocus: ', the capital of Kenya,',
        whyCorrect: 'Compresses "Nairobi is the capital of Kenya" smoothly into one simple sentence.',
      },
      {
        english: 'He took the early subway to reach the embassy before eight.',
        usageContext: 'Synthesizing reason/purpose via an infinitive',
        highlightFocus: 'to reach the embassy',
        whyCorrect: 'Replaces "He wanted to reach..." cleanly without an extra clause.',
      },
      {
        english: 'Did the package that you ordered on Monday arrive damaged?',
        sentenceType: 'interrogative',
        usageContext: 'Synthesizing two facts inside a single question',
        highlightFocus: 'that you ordered on Monday',
        whyCorrect: 'Embeds "You ordered it on Monday" neatly inside the question.',
      },
    ],
    realLifeUsage: [
      'Cutting wordiness by 25–40% in resumes, reports, and academic summaries.',
      'Polishing choppy paragraphs during final editing.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Valid Participle Synthesis vs Dangling Modifier',
        differenceSummary:
          'Valid synthesis places the true doer right after the comma; dangling synthesis puts a different noun there.',
        contrastExampleA: 'Valid: Walking through the gate, Maya noticed the fountain.',
        contrastExampleB: 'Dangling: Walking through the gate, the fountain looked huge.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Running for the train, my umbrella slipped out of my hand.',
        correct: 'While I was running for the train, my umbrella slipped out of my hand.',
        why: 'The umbrella was not running for the train—when subjects differ, use a full "While I..." clause instead of a bare participle.',
      },
      {
        incorrect: 'She bought a laptop, it was on sale.',
        correct: 'She bought a laptop that was on sale.',
        why: 'Combining with only a comma creates a comma splice; use a relative clause.',
      },
    ],
    guidedPractice: [
      {
        id: 'm11_t15_gp1',
        instruction: 'Synthesize into ONE simple sentence using an appositive.',
        prompt: 'Dr. Nair is our head cardiologist. She published a new study yesterday.',
        modelAnswer: 'Dr. Nair, our head cardiologist, published a new study yesterday.',
      },
      {
        id: 'm11_t15_gp2',
        instruction: 'Synthesize using an infinitive of purpose.',
        prompt: 'Liam saved for six months. He wanted to buy a reliable camera.',
        modelAnswer: 'Liam saved for six months to buy a reliable camera.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm11_t15_ex1',
        type: 'multiple_choice',
        prompt: 'Which option best synthesizes: "The museum was renovated last year. It now welcomes twice as many visitors." without any dangling modifier?',
        options: [
          'Renovating last year, visitors love the museum now.',
          'Renovated last year, the museum now welcomes twice as many visitors.',
          'The museum renovated last year, it now welcomes twice as many visitors.',
          'Having renovated last year, twice as many visitors come.',
        ],
        correctAnswer: 'Renovated last year, the museum now welcomes twice as many visitors.',
        hint: 'Check which noun after the comma was actually renovated.',
        explanation: 'Passive past participle "Renovated last year" accurately describes "the museum".',
      },
      {
        id: 'm11_t15_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the dangling synthesis: "Turning the corner, the tall clock tower appeared."',
        correctAnswer: 'Turning the corner, we saw the tall clock tower appear.',
        acceptableAnswers: ['When we turned the corner, the tall clock tower appeared.'],
        hint: 'A clock tower cannot turn a corner—make the people the subject or use a "When..." clause.',
        explanation: 'Supplies the actual doer ("we") for "Turning the corner".',
      },
      {
        id: 'm11_t15_ex3',
        type: 'fill_in_blank',
        prompt: 'Complete the appositive synthesis: "Ottawa, ___ capital of Canada, freezes into a skating canal each winter."',
        correctAnswer: 'the',
        hint: 'Insert the definite article before the unique appositive title.',
        explanation: '"Ottawa, the capital of Canada," cleanly merges two sentences into one.',
      },
    ],
    quiz: [
      {
        id: 'm11_t15_q1',
        question: 'Which synthesis method joins "He trained hard" and "He wanted to break the record" into a single SIMPLE sentence?',
        options: [
          'He trained hard, so he broke the record.',
          'He trained hard because he wanted to break the record.',
          'He trained hard to break the record.',
          'Although he trained hard, he broke the record.',
        ],
        correctIndex: 2,
        explanation: 'Using the infinitive phrase "to break the record" keeps the sentence a single simple clause.',
      },
      {
        id: 'm11_t15_q2',
        question: 'When is a fronted "-ing" participle synthesis ("Hearing the siren, ...") grammatically safe?',
        options: [
          'Whenever the first noun after the comma is the person/thing performing that "-ing" action',
          'Only in questions',
          'Only when two subjects are completely different',
          'Whenever there is a semicolon',
        ],
        correctIndex: 0,
        explanation: 'The subject immediately following the comma must be the agent of the opening participle.',
      },
    ],
    summary:
      'Sentence synthesis merges short sentences into concise, fluent English using participles, appositives, infinitives, coordination, and subordination—always matching opening modifiers to the right subject.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m11_t16',
    title: 'Cleft Sentences and Emphasis',
    difficultyLevel: 'Advanced',
    cefrReference: 'C1-C2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Form It-clefts ("It was Maya who solved it") and Wh-clefts ("What I need is rest") to highlight specific sentence information.',
      'Use cleft structures to correct misunderstandings or spotlight contrast naturally.',
      'Maintain accurate verb agreement and relative-pronoun rules inside cleft sentences.',
    ],
    introduction:
      'In speech, you can raise your voice to emphasize a word ("MAYA fixed the bug, not Liam"). In writing—and sharp speaking—English splits a single clause into two parts, called a cleft sentence, to put a bright spotlight on the exact piece you want to stress.',
    definition:
      'A cleft sentence ("cleaved" = split) divides a single simple message into two clauses—most commonly an It-cleft ("It is/was X that/who...") or a Wh-cleft ("What X verb is/was...")—to focus attention on one emphasized element.',
    detailedEnglishExplanation:
      'Two cleft families dominate English: (1) IT-CLEFTS follow "It + is/was + [Emphasized Element] + that/who + [Rest]". You can spotlight a subject ("It was my sister who called"), an object ("It was the red folder that he took"), or a time/place phrase ("It wasn’t until midnight that the power returned"). Note: the verb after "It" stays singular ("It is", "It was") even when highlighting a plural noun ("It was the students who organized the drive"). (2) WH-CLEFTS (pseudo-clefts) put the focus at the END: "What bothers me is the delay." "All I want is five quiet minutes."',
    rulesAndStructures: [
      {
        ruleTitle: 'It-Cleft Blueprint',
        pattern: 'It + is/was + [Focused Element] + who / that + [Rest of Clause]',
        explanation:
          'Keep "It is / It was" singular regardless of whether the focused noun is singular or plural.',
        examples: [
          'It was Lena who noticed the missing signature.',
          'It is the packaging—not the flavor—that needs updating.',
        ],
      },
      {
        ruleTitle: 'Wh-Cleft (Pseudo-Cleft) Blueprint',
        pattern: 'What + Subject + Verb + is/was + [Focused Element]',
        explanation:
          'Builds brief suspense before revealing the highlighted phrase right after "is/was".',
        examples: [
          'What our team needs most is clearer priorities.',
          'What he did was back up the drive before formatting.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Recognizing simple "It was... who/that..." spotlights.',
        explanation:
          'Use "It was [person] who..." when you want to point clearly to the exact person responsible.',
        keyRules: [
          'Start with "It is" (present) or "It was" (past).',
          'Use "who" or "that" for people and "that" for things/times.',
        ],
        examples: [
          'It was Sam who baked this bread.',
          'It is Mondays that feel busiest.',
        ],
      },
      Intermediate: {
        focus: 'Wh-clefts ("What I like is...") and contrasting time/place with It-clefts.',
        explanation:
          'Notice that "It was on Tuesday that we met" uses "that", NOT "when", in standard cleft grammar (or drop it smoothly in informal speech).',
        keyRules: [
          'Use "that" rather than "when/where" after time/place in formal It-clefts.',
          'Match the verb after "who/that" to the focused noun: "It is YOU who ARE right."',
        ],
        examples: [
          'What makes this café special is the quiet courtyard.',
          'It was in Lisbon that they first met.',
        ],
      },
      Advanced: {
        focus: 'Verb-focus Wh-clefts, "All... is...", and "The reason why / The person who" clefts.',
        explanation:
          'You can even highlight an action with a Wh-cleft ("What she did was rewrite the opening"). Notice the bare infinitive or to-infinitive is both standard after "What X did was...". Reserve clefts for genuine contrast or persuasive punch; overusing them bloats prose.',
        keyRules: [
          'Pair "What + S + do/did + is/was + (to) V" to emphasize actions.',
          'Keep "It is/was" singular even before plural nouns ("It was those two typos that cost points").',
        ],
        examples: [
          'All we ask is that you confirm attendance by Friday.',
          'It is not lack of talent but lack of feedback that slows learners down.',
        ],
      },
    },
    examples: ['It was Mia who called.', 'It is clarity that matters.', 'What we need is time.', 'All I want is peace.'],
    exampleSentences: [
      {
        english: 'It was the second chapter that confused most readers.',
        usageContext: 'It-cleft highlighting the subject noun phrase',
        highlightFocus: 'It was the second chapter that',
        whyCorrect: 'Places bright focus on "the second chapter" over other chapters.',
      },
      {
        english: 'It was the interns—not the directors—who spotted the pricing glitch.',
        usageContext: 'Contrastive It-cleft with plural noun',
        highlightFocus: 'It was the interns ... who spotted',
        whyCorrect: 'Verb "was" stays singular after "It" even with plural "interns".',
      },
      {
        english: 'What kept the hikers going was the warm cabin waiting at the pass.',
        usageContext: 'Wh-cleft saving the dramatic reveal for the end',
        highlightFocus: 'What kept the hikers going was',
        whyCorrect: 'Wh-clause acts as subject while emphasizing "the warm cabin...".',
      },
      {
        english: 'Was it Dr. Patel who approved the lab upgrade?',
        sentenceType: 'interrogative',
        usageContext: 'Interrogative It-cleft for confirming a specific person',
        highlightFocus: 'Was it Dr. Patel who',
        whyCorrect: 'Inverts "Was it" to check whether Dr. Patel (specifically) approved it.',
      },
    ],
    realLifeUsage: [
      'Clarifying credit or correcting assumptions politely in meetings ("Actually, it was Priya who built the template").',
      'Writing engaging hooks and persuasive conclusions in essays and talks.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'It-Cleft vs Wh-Cleft Focus Position',
        differenceSummary:
          'An It-cleft puts the spotlight word early ("It was X that..."); a Wh-cleft builds suspense and puts the spotlight word at the end ("What happened was X").',
        contrastExampleA: 'It was a loose cable that stopped the audio. (front focus)',
        contrastExampleB: 'What stopped the audio was a loose cable. (end focus)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'It were my cousins who brought the cake.',
        correct: 'It was my cousins who brought the cake.',
        why: 'Always keep "It is" / "It was" singular in cleft sentences, even before a plural noun.',
      },
      {
        incorrect: 'It was in 2020 when the bridge opened.',
        correct: 'It was in 2020 that the bridge opened.',
        why: 'Standard cleft grammar uses "that" (not "when" or "where") after prepositional phrases.',
      },
    ],
    guidedPractice: [
      {
        id: 'm11_t16_gp1',
        instruction: 'Rewrite as an It-cleft emphasizing "your patience".',
        prompt: 'Your patience helped the class succeed.',
        modelAnswer: 'It was your patience that helped the class succeed.',
      },
      {
        id: 'm11_t16_gp2',
        instruction: 'Rewrite as a Wh-cleft starting with "What".',
        prompt: 'A short walk after lunch clears my mind.',
        modelAnswer: 'What clears my mind is a short walk after lunch.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm11_t16_ex1',
        type: 'multiple_choice',
        prompt: 'Choose the grammatically standard It-cleft:',
        options: [
          'It were the engineers who fixed the leak.',
          'It was the engineers who fixed the leak.',
          'There were the engineers which fixed the leak.',
          'It was the engineers whom fixed the leak.',
        ],
        correctAnswer: 'It was the engineers who fixed the leak.',
        hint: '"It" always takes a singular verb, and "who" is the subject pronoun here.',
        explanation: '"It was" stays singular before plural "the engineers", followed by "who".',
      },
      {
        id: 'm11_t16_ex2',
        type: 'sentence_correction',
        prompt: 'Turn into a Wh-cleft starting with "What": "I need an extra hour of sleep."',
        correctAnswer: 'What I need is an extra hour of sleep.',
        hint: 'Follow "What + Subject + Verb + is + ...".',
        explanation: '"What I need is..." emphasizes "an extra hour of sleep".',
      },
      {
        id: 'm11_t16_ex3',
        type: 'fill_in_blank',
        prompt: 'Complete the formal cleft: "It was not until Tuesday ___ the parcel arrived."',
        correctAnswer: 'that',
        hint: 'Use the standard cleft linker (not "when").',
        explanation: '"It was not until... that..." is a classic time cleft.',
      },
    ],
    quiz: [
      {
        id: 'm11_t16_q1',
        question: 'Why does a speaker choose "It was Maya who sent the file" instead of "Maya sent the file"?',
        options: [
          'To turn the sentence into passive voice',
          'To contrast or emphasize that Maya specifically—not someone else—sent it',
          'To make the sentence shorter',
          'Because "Maya" cannot be a subject',
        ],
        correctIndex: 1,
        explanation: 'Cleft sentences isolate and spotlight one element, often to clarify or contrast.',
      },
      {
        id: 'm11_t16_q2',
        question: 'Which sentence is a valid Wh-cleft?',
        options: [
          'What surprised us was the sudden silence.',
          'What surprised us were it was silent.',
          'Which surprised us was the sudden silence.',
          'It was surprised us that the silence.',
        ],
        correctIndex: 0,
        explanation: '"What surprised us" forms the Wh-clause subject paired with "was the sudden silence".',
      },
    ],
    summary:
      'Cleft sentences split one message into two clauses (It-clefts "It is/was... that/who..." or Wh-clefts "What... is/was...") to highlight contrast or key focus clearly.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m11_t17',
    title: 'Inversion for Emphasis',
    difficultyLevel: 'Advanced',
    cefrReference: 'C1-C2',
    estimatedStudyTimeMinutes: 15,
    learningObjectives: [
      'Form subject-auxiliary inversion cleanly after fronted negative/restrictive adverbials (Never, Rarely, Seldom, Not only, Little, Only after, Under no circumstances).',
      'Use conditional inversion ("Had I known", "Were I you", "Should you need") in formal English.',
      'Handle place-adverbial full-verb inversion ("Here comes the bus", "On the hill stood an old tower") accurately.',
    ],
    introduction:
      'Normally, English statements lock Subject before Verb. Yet when you move a strong negative or limiting phrase to the very front—"Never have I seen..." or "Not only did she win..."—the auxiliary verb flips ahead of the subject like a question, delivering dramatic emphasis.',
    definition:
      'Inversion for emphasis places the auxiliary verb (or main verb in certain locative structures) before the grammatical subject in a declarative sentence, triggered by fronted negative/restrictive adverbials, conditional omissions, or fronted place expressions.',
    detailedEnglishExplanation:
      'Master three inversion triggers: (1) NEGATIVE / RESTRICTIVE ADVERBIALS at the start ("Never", "Seldom", "Rarely", "Little", "Not once", "Not only", "No sooner", "Under no circumstances"): invert Auxiliary + Subject + Main Verb ("Never have I tasted better tea"; "Did" is inserted for simple tenses: "Rarely did she complain"). Crucial trap with "Only after / Only when / Only by": invert the SECOND (main) clause, NOT the "when/after" clause ("Only after he left did I realize..."). (2) CONDITIONAL INVERSION drops "if": "Had I known...", "Were she here...", "Should you need...". (3) PLACE EXPRESSIONS + intransitive verbs invert the whole main verb ("Out rushed the children", "In the doorway stood a tall figure")—unless the subject is a pronoun ("Here it comes").',
    rulesAndStructures: [
      {
        ruleTitle: 'Negative/Restrictive Inversion Formula',
        pattern: 'Negative/Restrictive Opener + Auxiliary (do/did/have/can/be) + Subject + Main Verb',
        explanation:
          'Behaves exactly like question auxiliary order, yet ends with a period (.).',
        examples: [
          'Seldom have analysts seen such rapid recovery.',
          'Under no circumstances should you share your PIN.',
        ],
      },
      {
        ruleTitle: 'Delayed Inversion with "Only after / Only when / Not until"',
        pattern: 'Only after / Not until + [Normal Clause/Phrase] + Auxiliary + Subject + Main Verb',
        explanation:
          'Never invert inside the time clause itself; invert the main clause that follows.',
        examples: [
          'Not until the mist lifted did we see the harbor.',
          'Only by testing early can teams prevent major delays.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Everyday "Here comes / There goes" and "So do I / Neither do I".',
        explanation:
          'Notice simple daily inversions you already hear: "So am I!", "Neither can he!", and "Here comes the train!".',
        keyRules: [
          'Say "Here comes the bus" (noun after verb) vs "Here it comes" (pronoun before verb).',
          'Use "So/Neither + auxiliary + I" to agree politely.',
        ],
        examples: [
          'A: I love jazz. — B: So do I!',
          'There goes the last ferry!',
        ],
      },
      Intermediate: {
        focus: 'Fronted "Never", "Rarely", "Not only", and "Little".',
        explanation:
          'Remember to add "do/does/did" if the original statement had no auxiliary verb ("She rarely spoke" -> "Rarely did she speak").',
        keyRules: [
          'Keep the main verb in base form after "do/does/did" inversion.',
          'Use inversion mainly in formal speech, essays, or dramatic storytelling.',
        ],
        examples: [
          'Never have we welcomed so many volunteers.',
          'Not only did the choir sing, but they also played strings.',
        ],
      },
      Advanced: {
        focus: '"Only after/when/if", "So + adj + that...", "Such + be + ... that...", and formal conditionals.',
        explanation:
          'Literary and C1–C2 academic prose also inverts after "So + adjective" ("So clear was the water that pebbles glowed below") and "Such" ("Such was the demand that tickets sold out in minutes"). Remember NOT to invert after "Only after" until reaching the main verb.',
        keyRules: [
          'Delay inversion until the main clause after "Only when / Only after / Not until".',
          'Substitute "Had / Were / Should" cleanly for "If" clauses in formal register.',
        ],
        examples: [
          'Only when the audit concluded did the missing records surface.',
          'Should you require assistance, please contact the front desk.',
        ],
      },
    },
    examples: ['Never have I...', 'Not only did she...', 'Not until noon did we...', 'Had I known...', 'On the desk lay...'],
    exampleSentences: [
      {
        english: 'Rarely does a first-time author capture dialogue so naturally.',
        usageContext: 'Negative-frequency adverbial inversion with "does"',
        highlightFocus: 'Rarely does a first-time author capture',
        whyCorrect: '"Does" precedes the subject and leaves "capture" in base form.',
      },
      {
        english: 'Not until the final minute did either team score a goal.',
        usageContext: 'Delayed inversion on the main clause after "Not until"',
        highlightFocus: 'did either team score',
        whyCorrect: 'No inversion inside "Not until the final minute"; inversion sits on the main verb.',
      },
      {
        english: 'Had we checked the tide chart earlier, we would have moved the boat.',
        usageContext: 'Third-conditional inversion omitting "If"',
        highlightFocus: 'Had we checked',
        whyCorrect: 'Fronted "Had" replaces "If we had" formally.',
      },
      {
        english: 'In the center of the courtyard stood an ancient stone fountain.',
        usageContext: 'Locative full-verb inversion in descriptive writing',
        highlightFocus: 'stood an ancient stone fountain',
        whyCorrect: 'Intransitive "stood" precedes the heavy noun subject after a fronted place phrase.',
      },
    ],
    realLifeUsage: [
      'Elevating persuasive speeches, essays, and formal correspondence ("Should you have questions...").',
      'Agreeing smoothly in daily conversation ("Neither have I!").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Normal Statement Order vs Negative Inversion',
        differenceSummary:
          'Adverbs in mid-position keep Subject + Verb; fronting negative/restrictive adverbs triggers Auxiliary + Subject.',
        contrastExampleA: 'I have never seen northern lights. (normal order)',
        contrastExampleB: 'Never have I seen northern lights. (emphatic inversion)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Never I have visited such a quiet island.',
        correct: 'Never have I visited such a quiet island.',
        why: 'Fronting "Never" requires inverting "have" before "I".',
      },
      {
        incorrect: 'Only after did the rain stop we walked outside.',
        correct: 'Only after the rain stopped did we walk outside.',
        why: 'Invert the MAIN clause ("did we walk"), not the "after" clause.',
      },
    ],
    guidedPractice: [
      {
        id: 'm11_t17_gp1',
        instruction: 'Start with "Seldom" and invert cleanly.',
        prompt: 'We seldom experience snow in April.',
        modelAnswer: 'Seldom do we experience snow in April.',
      },
      {
        id: 'm11_t17_gp2',
        instruction: 'Rewrite formally by dropping "If".',
        prompt: 'If you should need another copy, let us know.',
        modelAnswer: 'Should you need another copy, let us know.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm11_t17_ex1',
        type: 'multiple_choice',
        prompt: 'Choose the sentence with accurate negative inversion:',
        options: [
          'Little they realized how close the storm was.',
          'Little did they realize how close the storm was.',
          'Little did they realized how close the storm was.',
          'Little realized they how close the storm was.',
        ],
        correctAnswer: 'Little did they realize how close the storm was.',
        hint: 'Add "did" before "they" and keep "realize" in base form.',
        explanation: 'Fronted negative "Little" takes Auxiliary + Subject + Base Verb.',
      },
      {
        id: 'm11_t17_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the delayed inversion error: "Not until did the lights turn on we found the stairs."',
        correctAnswer: 'Not until the lights turned on did we find the stairs.',
        hint: 'Invert the second (main) clause, keeping "the lights turned on" normal.',
        explanation: 'Inversion applies to the main clause after "Not until...".',
      },
      {
        id: 'm11_t17_ex3',
        type: 'fill_in_blank',
        prompt: 'Complete the formal conditional inversion: "___ I in your position, I would accept the fellowship."',
        correctAnswer: 'Were',
        hint: 'Replaces "If I were" cleanly.',
        explanation: '"Were I..." is the standard formal second-conditional inversion.',
      },
    ],
    quiz: [
      {
        id: 'm11_t17_q1',
        question: 'Which sentence places inversion in the CORRECT clause after "Only when"?',
        options: [
          'Only when did the bell ring students stood up.',
          'Only when the bell rang students stood up.',
          'Only when the bell rang did students stand up.',
          'Only when rang the bell did students stand up.',
        ],
        correctIndex: 2,
        explanation: 'Keep the "when" clause in normal order and invert the main clause ("did students stand up").',
      },
      {
        id: 'm11_t17_q2',
        question: 'Which fronted phrase does NOT trigger inversion with a pronoun subject?',
        options: [
          'Never have I...',
          'Under no circumstances must you...',
          'Here it comes!',
          'Rarely did she...',
        ],
        correctIndex: 2,
        explanation: 'With "Here/There" and a pronoun ("it", "they"), keep normal pronoun-before-verb order ("Here it comes!").',
      },
    ],
    summary:
      'Fronted negative/restrictive expressions (Never, Rarely, Not only, Little) trigger Auxiliary + Subject inversion; "Only after/when/Not until" invert the main clause that follows; and "Had / Were / Should" replace "If" in formal conditionals.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m11_t18',
    title: 'Common Sentence Structure Mistakes',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Diagnose and repair the top five English sentence-structure errors: fragments, comma splices/run-ons, missing dummy subjects, misplaced/dangling modifiers, and faulty parallelism.',
      'Spot "double subjects" (resumptive pronouns like "My brother he...") and word-order slips between verb and object.',
      'Proofread paragraphs systematically with a fast structural checklist.',
    ],
    introduction:
      'Once you understand how English clauses fit together, editing becomes fast and predictable. Almost all structural mistakes fall into five clear patterns you can catch in one careful pass.',
    definition:
      'Common sentence structure mistakes are recurring syntax errors—including fragments, comma splices, missing subjects, repeated pronoun subjects, dangling modifiers, and misplaced word order—that break clause clarity.',
    detailedEnglishExplanation:
      'Run every important paragraph through a five-point structural scan: (1) Complete Clause Check: no orphan "Because..." or "-ing" fragments, and no missing "It / There" subjects ("There are three reasons", not "Have three reasons"). (2) No Double Subjects: never repeat a noun with an extra pronoun ("The manager he agreed" -> "The manager agreed"). (3) Boundary Check: no comma splices or fused run-ons. (4) Modifier Proximity: place adjectives, adverbs, and opening "-ing" phrases next to the exact word they modify ("Only" goes right before what it limits; opening participles match the subject after the comma). (5) Parallel Balance: match forms across "and / or / both...and".',
    rulesAndStructures: [
      {
        ruleTitle: 'No Double Subject (Topic-Comment Transfer)',
        pattern: 'Subject Noun + Verb   (NEVER: Subject Noun + Pronoun + Verb)',
        explanation:
          'Even after a long relative clause, do not insert an extra "he/she/it/they" before the main verb.',
        examples: [
          'Wrong: The package that arrived yesterday it was damaged.',
          'Right: The package that arrived yesterday was damaged.',
        ],
      },
      {
        ruleTitle: 'Existential "There is/are" vs "Have"',
        pattern: 'There is/are + Noun + Place   (NEVER: Here/In this city have + Noun)',
        explanation:
          'Use "There is / There are" to state that something exists in a place—not verb "have" without a personal owner.',
        examples: [
          'Wrong: In our neighborhood has a quiet park.',
          'Right: In our neighborhood, there is a quiet park.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Fixing missing "It/There" subjects, double subjects ("My friend he..."), and fragments.',
        explanation:
          'Every statement needs ONE clear subject—never zero subjects and never two subjects for the same verb.',
        keyRules: [
          'Say "It is raining" (not "Is raining") and "There are two buses" (not "Have two buses").',
          'Delete extra pronouns right after a noun subject ("My sister she works" -> "My sister works").',
        ],
        examples: [
          'There are three cafés on Main Street.',
          'The book on the table is mine.',
        ],
      },
      Intermediate: {
        focus: 'Repairing misplaced modifiers ("only", "almost") and dangling "-ing" openers.',
        explanation:
          'Notice how moving "only" changes meaning: "She only ate rice" vs "She ate only rice". Also check that any phrase before the main comma describes the subject right after it.',
        keyRules: [
          'Place limiting adverbs ("only", "just", "nearly") directly before the phrase they limit.',
          'Never split a verb from its direct object with a long adverbial.',
        ],
        examples: [
          'He works only on weekends. (clearer than "He only works on weekends.")',
          'After checking my notes, I emailed the summary.',
        ],
      },
      Advanced: {
        focus: 'Eliminating mixed constructions ("The reason... is because", "By doing X causes Y") and squinting modifiers.',
        explanation:
          'Mixed constructions shift grammatical plans mid-sentence ("Just because you dislike traffic doesn’t mean biking is effortless" -> prefer "The fact that you dislike traffic does not make biking effortless"). Squinting modifiers sit ambiguously between two verbs ("Students who practice often improve fast"—does "often" modify "practice" or "improve"?).',
        keyRules: [
          'Do not use a prepositional phrase ("In this report shows...") as the grammatical subject.',
          'Move ambiguous middle adverbs so only one verb can claim them.',
        ],
        examples: [
          'Mixed: In this chart shows rising sales. -> Fixed: This chart shows rising sales.',
          'Clear: Students who often practice improve quickly.',
        ],
      },
    },
    examples: ['There is (not Has)', 'The man who called (no "he")', 'After I arrived (not dangling)', 'This chart shows (not In this chart shows)'],
    exampleSentences: [
      {
        english: 'There are two direct trains to Edinburgh every morning.',
        usageContext: 'Correct existential "There are" vs "Have two trains"',
        highlightFocus: 'There are two direct trains',
        whyCorrect: '"There are" introduces existence cleanly with plural agreement.',
      },
      {
        english: 'The colleague who led the workshop lives in Toronto.',
        usageContext: 'Single subject after a long relative clause (no extra "she")',
        highlightFocus: 'workshop lives',
        whyCorrect: 'Omits redundant pronoun "she" between the subject clause and main verb.',
      },
      {
        english: 'Walking into the gallery, visitors immediately notice the glass ceiling.',
        usageContext: 'Opening participle matched to the true subject "visitors"',
        highlightFocus: 'Walking ... , visitors',
        whyCorrect: '"Visitors" perform the action of "Walking into the gallery".',
      },
      {
        english: 'Does this report explain why attendance rose last quarter?',
        sentenceType: 'interrogative',
        usageContext: 'Clean question structure without mixed prepositional subject',
        highlightFocus: 'Does this report explain',
        whyCorrect: '"This report" (not "In this report") serves cleanly as subject.',
      },
    ],
    realLifeUsage: [
      'Final proofreading pass before submitting essays, emails, and job applications.',
      'Fixing common L1 transfer errors ("Have many people", "My teacher he said...").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Prepositional Phrase vs True Subject',
        differenceSummary:
          'A phrase starting with "In / By / For" cannot act as the subject of a verb—drop the preposition or add a real subject.',
        contrastExampleA: 'Error: According to the article says costs fell.',
        contrastExampleB: 'Fixed: According to the article, costs fell. (or: The article says costs fell.)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'In the city center have many historic theaters.',
        correct: 'In the city center, there are many historic theaters.',
        why: 'Use "there is / there are" for existence instead of "have".',
      },
      {
        incorrect: 'The laptop that I bought yesterday it runs silently.',
        correct: 'The laptop that I bought yesterday runs silently.',
        why: 'Never insert a resumptive pronoun ("it") after the noun subject.',
      },
    ],
    guidedPractice: [
      {
        id: 'm11_t18_gp1',
        instruction: 'Remove the mixed construction error.',
        prompt: 'According to the manual recommends restarting the router.',
        modelAnswer: 'According to the manual, you should restart the router. (or: The manual recommends restarting the router.)',
      },
      {
        id: 'm11_t18_gp2',
        instruction: 'Fix the double subject.',
        prompt: 'My cousin from Vancouver she is visiting next week.',
        modelAnswer: 'My cousin from Vancouver is visiting next week.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm11_t18_ex1',
        type: 'sentence_correction',
        prompt: 'Fix the double-subject error: "The student who won the medal he thanked his coach."',
        correctAnswer: 'The student who won the medal thanked his coach.',
        hint: 'Delete the extra pronoun after "medal".',
        explanation: 'Do not repeat "The student..." with an extra "he".',
      },
      {
        id: 'm11_t18_ex2',
        type: 'multiple_choice',
        prompt: 'Which sentence avoids mixed construction and exists grammatically?',
        options: [
          'In this graph shows how prices changed.',
          'According to the survey found high satisfaction.',
          'This graph shows how prices changed.',
          'In our town has three public libraries.',
        ],
        correctAnswer: 'This graph shows how prices changed.',
        hint: 'Check that the main verb has a noun phrase—not a preposition—as its subject.',
        explanation: '"This graph" is a clear noun-phrase subject for "shows".',
      },
      {
        id: 'm11_t18_ex3',
        type: 'sentence_correction',
        prompt: 'Fix the missing dummy subject: "On the corner has a cozy bakery."',
        correctAnswer: 'On the corner, there is a cozy bakery.',
        acceptableAnswers: ['There is a cozy bakery on the corner.'],
        hint: 'Use "there is" instead of "has".',
        explanation: 'English uses existential "there is/are" to introduce something in a location.',
      },
    ],
    quiz: [
      {
        id: 'm11_t18_q1',
        question: 'Which sentence is completely free of sentence-structure errors?',
        options: [
          'Because the road was icy, so we drove slowly.',
          'The parcel arrived early, I signed for it.',
          'Having locked the door, Maya walked to the bus stop.',
          'The book that you lent me it was inspiring.',
        ],
        correctIndex: 2,
        explanation: 'Opening participle "Having locked..." accurately modifies the subject "Maya" with clean punctuation.',
      },
      {
        id: 'm11_t18_q2',
        question: 'Why is "According to the email states the deadline moved" incorrect?',
        options: [
          '"Deadline" should be plural.',
          'It mixes a prepositional phrase ("According to...") directly into a verb ("states") with no noun subject.',
          'Past tense "moved" is wrong.',
          'You cannot start a sentence with "According to".',
        ],
        correctIndex: 1,
        explanation: 'Either drop "According to" ("The email states...") or drop "states" ("According to the email, the deadline moved.").',
      },
    ],
    summary:
      'Check every draft against five core syntax habits: complete clauses with single clear subjects (using It/There when needed), no double subjects, clean clause boundaries, matched opening modifiers, and no prepositional-subject mixes.',
  }),
];
