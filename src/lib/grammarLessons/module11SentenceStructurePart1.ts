import { AcademyLessonContentSchema } from '../../types/englishAcademy';
import { buildGrammarLesson } from './lessonBuilder';

export const MODULE_11_PART_1_LESSONS: AcademyLessonContentSchema[] = [
  buildGrammarLesson({
    id: 'en_gram_m11_t01',
    title: 'Sentence vs Fragment',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 12,
    learningObjectives: [
      'Identify the three essentials of a complete English sentence: subject, finite verb, and complete independent thought.',
      'Spot common sentence fragments caused by missing subjects, non-finite verbs (-ing/to), or lone subordinate clauses.',
      'Repair fragments quickly by adding missing parts or attaching them to a nearby main clause.',
    ],
    introduction:
      'Starting with a capital letter and ending with a period does not automatically create a sentence. Every complete English sentence needs a grammatical engine: a subject, a finite verb, and an independent idea.',
    definition:
      'A sentence expresses a complete thought with at least one independent subject-verb unit; a fragment is an incomplete group of words punctuated as if it were a full sentence.',
    detailedEnglishExplanation:
      'Fragments slip into writing in three predictable ways: (1) missing subject or verb ("Running down the hallway at noon."), (2) participle/-ing or infinitive phrases with no main finite verb ("The student sitting near the window."), and (3) dependent clauses starting with "because", "although", "when", or "which" left standing alone ("Because the bus arrived late."). Note that imperative commands like "Stop!" are NOT fragments—they have an understood subject ("you"). Also, conversational replies ("Sure.", "Not yet.") are normal in casual dialogue, though formal essays require complete sentences.',
    rulesAndStructures: [
      {
        ruleTitle: 'Complete Sentence Checklist',
        pattern: 'Subject + Finite Verb + Complete Independent Idea',
        explanation:
          'Verify who performs the action (subject), check that the verb shows real tense/agreement (finite), and make sure no subordinator traps the clause.',
        examples: [
          'Complete: The courier delivered the parcel at noon.',
          'Fragment: Delivering the parcel at noon.',
        ],
      },
      {
        ruleTitle: 'Two Ways to Fix a Fragment',
        pattern: 'Method A: Add missing Subject/Verb  |  Method B: Attach to nearby Main Clause',
        explanation:
          'Either turn the fragment into a real independent clause or join it cleanly to the sentence beside it.',
        examples: [
          'Fragment: Although she studied hard. -> Fix: Although she studied hard, she still reviewed her notes.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Checking every sentence for a subject and a real tense verb.',
        explanation:
          'Read each group of words and ask: Who or what? And what happened or is true? Make sure "-ing" words have "am/is/are/was/were" before them when used as the main verb.',
        keyRules: [
          'A bare "-ing" verb cannot be the main verb of a sentence ("She working" is incomplete).',
          'Do not leave a "Because..." clause by itself in formal writing.',
        ],
        examples: [
          'Fragment: Waiting for the train. -> Sentence: We are waiting for the train.',
          'Fragment: Because I felt tired. -> Sentence: I slept early because I felt tired.',
        ],
      },
      Intermediate: {
        focus: 'Spotting sneaky appositive, participial, and relative-clause fragments.',
        explanation:
          'Long noun phrases packed with modifiers ("A city famous for its bridges, cozy cafés, and historic libraries.") still lack a main verb and remain fragments.',
        keyRules: [
          'Check long descriptive openings—find the finite verb that drives the whole sentence.',
          'Attach "which..." or "such as..." afterthoughts to the preceding clause with a comma.',
        ],
        examples: [
          'Fragment: Which surprised everyone at the meeting. -> Fixed: He resigned early, which surprised everyone at the meeting.',
        ],
      },
      Advanced: {
        focus: 'Intentional stylistic fragments vs unintentional grammatical errors.',
        explanation:
          'Skilled writers occasionally use deliberate fragments in fiction or persuasive rhetoric for punch ("Every single time."). However, in academic essays, technical reports, and exams (IELTS/PTE), accidental dependent-clause or verbal fragments lower grammar scores immediately.',
        keyRules: [
          'Distinguish elliptical imperatives ("Sit down.") from accidental fragments.',
          'Audit sentences starting with "Especially", "Including", "Such as", or "Whereas".',
        ],
        examples: [
          'Error: The lab upgraded three microscopes. Especially the digital lenses.',
          'Fixed: The lab upgraded three microscopes, especially the digital lenses.',
        ],
      },
    },
    examples: ['Wait! (complete imperative)', 'She waited. (complete)', 'Waiting outside. (fragment)', 'Because it rained. (fragment)'],
    exampleSentences: [
      {
        english: 'The engineer inspected the bridge before rush hour.',
        usageContext: 'Complete sentence with subject + finite past verb',
        highlightFocus: 'The engineer inspected',
        whyCorrect: 'Has a clear subject ("engineer"), finite verb ("inspected"), and complete thought.',
      },
      {
        english: 'Because the ferry departed early, we took the coastal bus.',
        usageContext: 'Dependent clause attached to an independent clause',
        highlightFocus: 'we took the coastal bus',
        whyCorrect: 'Attaching the main clause completes the thought cleanly.',
      },
      {
        english: 'The café offers several dairy-free options, such as oat and almond milk.',
        usageContext: 'Example phrase attached instead of left as fragment',
        highlightFocus: ', such as oat and almond milk',
        whyCorrect: 'A "such as..." list must stay connected to the noun it illustrates.',
      },
      {
        english: 'Did everyone receive the updated schedule?',
        sentenceType: 'interrogative',
        usageContext: 'Complete interrogative sentence',
        highlightFocus: 'Did everyone receive',
        whyCorrect: 'Contains auxiliary + subject + verb and forms a complete question.',
      },
    ],
    realLifeUsage: [
      'Editing paragraphs in essays and cover letters so no "Because..." or "Which..." thoughts hang unfinished.',
      'Checking workplace updates before hitting send.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Short Imperative vs Fragment',
        differenceSummary:
          'Commands like "Stop!" or "Check the lock." are complete sentences because the subject "you" is grammatically understood; noun or -ing phrases are fragments.',
        contrastExampleA: 'Read the instructions carefully. (complete sentence)',
        contrastExampleB: 'Reading the instructions carefully. (fragment)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'I moved to Madrid last fall. Because I wanted to study architecture.',
        correct: 'I moved to Madrid last fall because I wanted to study architecture.',
        why: 'A "because" clause cannot stand alone in standard writing; attach it to the main clause.',
      },
      {
        incorrect: 'The package sitting on the front porch since noon.',
        correct: 'The package has been sitting on the front porch since noon.',
        why: '"Sitting" without an auxiliary verb cannot serve as the finite main verb.',
      },
    ],
    guidedPractice: [
      {
        id: 'm11_t01_gp1',
        instruction: 'Decide if this is a complete sentence or a fragment, then fix it if needed.',
        prompt: 'Whenever the wind blows through the pine trees.',
        modelAnswer: 'Fragment — fix: Whenever the wind blows through the pine trees, the cabin feels peaceful.',
      },
      {
        id: 'm11_t01_gp2',
        instruction: 'Fix the missing-verb fragment.',
        prompt: 'A quiet town surrounded by green hills and clear lakes.',
        modelAnswer: 'It is a quiet town surrounded by green hills and clear lakes.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm11_t01_ex1',
        type: 'identify_form',
        prompt: 'Which group of words is a COMPLETE sentence?',
        options: [
          'Running across the wet grass before sunset.',
          'Although the bakery opens at six every morning.',
          'Open the window gently.',
          'A tall skyscraper overlooking the harbor.',
        ],
        correctAnswer: 'Open the window gently.',
        hint: 'Look for an imperative command with understood subject "you".',
        explanation: 'Imperative sentences are grammatically complete; the other three options lack a main independent verb or are trapped by "Although".',
      },
      {
        id: 'm11_t01_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the fragment by attaching it cleanly: "She won first prize. Which delighted her parents."',
        correctAnswer: 'She won first prize, which delighted her parents.',
        hint: 'Replace the period before "Which" with a comma.',
        explanation: 'Non-defining "which" clauses must attach to the preceding clause.',
      },
      {
        id: 'm11_t01_ex3',
        type: 'fill_in_blank',
        prompt: 'Add a finite auxiliary to complete the sentence: "The students ___ preparing their science posters now."',
        correctAnswer: 'are',
        hint: 'Present plural auxiliary to pair with "preparing".',
        explanation: '"Are preparing" creates a complete finite verb phrase.',
      },
    ],
    quiz: [
      {
        id: 'm11_t01_q1',
        question: 'Why is "After the guests finished dessert and coffee." a fragment?',
        options: [
          'It has no adjectives.',
          'It begins with "After", leaving the dependent time clause without a main clause.',
          'It uses past tense.',
          'It ends with "coffee".',
        ],
        correctIndex: 1,
        explanation: '"After..." creates a dependent clause that needs a main independent clause to be complete.',
      },
      {
        id: 'm11_t01_q2',
        question: 'Which item is NOT a fragment?',
        options: [
          'To finish the marathon under four hours.',
          'Wait here.',
          'The woman wearing the yellow coat.',
          'Because we missed the last ferry.',
        ],
        correctIndex: 1,
        explanation: '"Wait here." is a complete imperative sentence with understood subject "you".',
      },
    ],
    summary:
      'Every complete sentence requires a subject, a finite verb, and an independent thought. Spot fragments caused by lone "-ing" phrases or orphan "because/which/after" clauses and complete or attach them.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m11_t02',
    title: 'Parts of a Sentence (Subject, Verb, Object, Complement, Adjunct)',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 15,
    learningObjectives: [
      'Identify the five core building slots in English clauses: Subject (S), Verb (V), Object (O), Complement (C), and Adjunct/Adverbial (A).',
      'Distinguish essential core elements from optional adjuncts.',
      'Build grammatical sentences in standard SVO / SVC / SVOA word order.',
    ],
    introduction:
      'Words join together like architectural blocks inside a clause. Learning the five functional sentence slots—Subject, Verb, Object, Complement, and Adjunct—gives you a blueprint for understanding almost any English sentence.',
    definition:
      'The five clause elements describe the grammatical job each phrase performs: Subject (who/what acts or is described), Verb (the action or state), Object (who/what receives the action), Complement (describes or renames the subject/object), and Adjunct (optional detail of time, place, manner, or reason).',
    detailedEnglishExplanation:
      'In English statements, word order carries core meaning. Standard clauses follow patterns built from S, V, O, C, and A: "Birds (S) fly (V)." "Maya (S) reads (V) novels (O)." "The soup (S) smells (V) delicious (C)." "Leo (S) sent (V) me (O) an email (O) yesterday (A)." Notice the key difference between Objects/Complements (often required to complete the verb’s meaning) and Adjuncts (extra circumstances like "in the morning" or "quickly" that can usually be removed without breaking grammar).',
    rulesAndStructures: [
      {
        ruleTitle: 'Core English Word Order (SVOA)',
        pattern: 'Subject + Verb + Object / Complement + Adjunct (Place -> Time)',
        explanation:
          'English rarely separates a verb from its object with an adverbial. Put manner/place/time adjuncts after the object.',
        examples: [
          'She (S) signed (V) the contract (O) at the office (A-place) this morning (A-time).',
          'NOT: She signed at the office this morning the contract.',
        ],
      },
      {
        ruleTitle: 'Five Clause Patterns',
        pattern: 'SV | SVO | SVC | SVOO | SVOC',
        explanation:
          'Every standard declarative clause expands from one of these five base skeletons plus optional adjuncts.',
        examples: [
          'SV: Prices fell.',
          'SVC: The weather became mild.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Subject + Verb + Object + Place/Time.',
        explanation:
          'Keep Subject before Verb, Object right after Verb, and time or place phrases at the end (or opening for time).',
        keyRules: [
          'Ask "Who?" for Subject, "Did what?" for Verb, and "To whom/what?" for Object.',
          'Put time words ("yesterday", "at 8 PM") at the end or very start—not between verb and object.',
        ],
        examples: [
          'I (S) drank (V) tea (O) in the kitchen (A).',
          'The classroom (S) looks (V) bright (C).',
        ],
      },
      Intermediate: {
        focus: 'Distinguishing Complements from Objects and Place-Before-Time order.',
        explanation:
          'An Object is a separate entity affected by an action verb ("She met a doctor"); a Subject Complement renames or describes the Subject after a linking verb ("She became a doctor"). When stacking adjuncts at the end, normal order is Manner -> Place -> Time.',
        keyRules: [
          'After linking verbs (be, seem, become, feel, look), expect a Complement, not an Object.',
          'Use Manner -> Place -> Time: "worked quietly (M) at her desk (P) all evening (T)".',
        ],
        examples: [
          'The children played happily (M) in the garden (P) until dusk (T).',
          'He became a pilot (C).',
        ],
      },
      Advanced: {
        focus: 'Obligatory adverbials, cleft/passive shifts, and multi-word subjects.',
        explanation:
          'Some verbs require a location/direction phrase (SVA, such as "put the book on the shelf"—"put" cannot drop the location), making it obligatory rather than a pure adjunct. Complex noun clauses and gerund phrases can fill the Subject or Object slot cleanly.',
        keyRules: [
          'Identify entire subordinate clauses acting as single S or O slots ("What you said surprised us").',
          'Verify obligatory complements after verbs like "put", "place", and "reside".',
        ],
        examples: [
          'What she proposed (S) seemed (V) practical (C) during the review (A).',
          'They placed the sensor (O) inside the chamber (Obligatory A).',
        ],
      },
    },
    examples: ['Subject: The train', 'Verb: arrived', 'Object: a letter', 'Complement: calm / a teacher', 'Adjunct: at noon'],
    exampleSentences: [
      {
        english: 'The technician repaired the printer quickly this morning.',
        usageContext: 'SVO + Manner Adjunct + Time Adjunct',
        highlightFocus: 'repaired the printer quickly this morning',
        whyCorrect: 'Verb stays next to object "the printer", followed by manner then time.',
      },
      {
        english: 'The sky turned orange before sunset.',
        usageContext: 'Subject + Linking Verb + Complement + Time Adjunct',
        highlightFocus: 'turned orange',
        whyCorrect: '"Orange" describes the sky (Complement), not something receiving an action.',
      },
      {
        english: 'Every Friday, our team reviews upcoming tasks.',
        usageContext: 'Fronted Time Adjunct + SVO',
        highlightFocus: 'Every Friday,',
        whyCorrect: 'Time adjuncts can move to the front with a comma without breaking SVO order.',
      },
      {
        english: 'Where did you leave the keys yesterday?',
        sentenceType: 'interrogative',
        usageContext: 'WH-question asking about a Place Adjunct',
        highlightFocus: 'Where ... yesterday',
        whyCorrect: '"Where" stands in for the place adjunct while keeping "leave + keys" intact.',
      },
    ],
    realLifeUsage: [
      'Fixing unnatural word order like "I watch every night TV" -> "I watch TV every night."',
      'Breaking long newspaper sentences down into S-V-O-A to read faster.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Object vs Complement vs Adjunct',
        differenceSummary:
          'An Object receives an action; a Complement describes/renames the Subject or Object; an Adjunct adds optional time, place, or manner.',
        contrastExampleA: 'She painted the wall (O) blue (C) yesterday (A).',
        contrastExampleB: 'She became an architect (C) in 2022 (A).',
      },
    ],
    comparisonTable: {
      columns: ['Slot', 'Question It Answers', 'Example'],
      rows: [
        ['Subject (S)', 'Who or what?', 'The tall cyclist ...'],
        ['Verb (V)', 'Does what / is what?', '... crossed / became ...'],
        ['Object (O)', 'Who or what receives it?', '... the finish line ...'],
        ['Complement (C)', 'What state / identity?', '... exhausted / the winner'],
        ['Adjunct (A)', 'When / where / how / why?', '... in ten minutes / carefully'],
      ],
    },
    commonMistakes: [
      {
        incorrect: 'I like very much classical music.',
        correct: 'I like classical music very much.',
        why: 'Never insert a degree or frequency adjunct between a verb and its direct object.',
      },
      {
        incorrect: 'She walked yesterday to the library.',
        correct: 'She walked to the library yesterday.',
        why: 'Place phrases normally precede time phrases at the end of a clause.',
      },
    ],
    guidedPractice: [
      {
        id: 'm11_t02_gp1',
        instruction: 'Reorder into natural Place -> Time order.',
        prompt: 'We will meet at 3 PM at the main gate.',
        modelAnswer: 'We will meet at the main gate at 3 PM.',
      },
      {
        id: 'm11_t02_gp2',
        instruction: 'Label "happy" in "The news made Mia happy."',
        prompt: 'Is "happy" an adjunct or a complement?',
        modelAnswer: 'Object complement — it describes the object "Mia" and is required by "made".',
      },
    ],
    interactiveExercises: [
      {
        id: 'm11_t02_ex1',
        type: 'identify_form',
        prompt: 'In "The barista handed me a warm muffin outside," what role does "outside" play?',
        options: ['Subject', 'Object', 'Complement', 'Adjunct'],
        correctAnswer: 'Adjunct',
        hint: 'It gives optional place information and can be removed cleanly.',
        explanation: '"Outside" is a place adjunct.',
      },
      {
        id: 'm11_t02_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the word order: "He speaks very well French."',
        correctAnswer: 'He speaks French very well.',
        hint: 'Keep the object right after the verb.',
        explanation: 'Manner adjuncts like "very well" go after the direct object "French".',
      },
      {
        id: 'm11_t02_ex3',
        type: 'multiple_choice',
        prompt: 'Which sentence follows standard Manner -> Place -> Time adjunct order?',
        options: [
          'They arrived at midnight safely at home.',
          'They safely at home arrived at midnight.',
          'They arrived safely at home at midnight.',
          'At midnight safely they arrived home.',
        ],
        correctAnswer: 'They arrived safely at home at midnight.',
        hint: 'Check How -> Where -> When.',
        explanation: '"Safely" (manner) + "at home" (place) + "at midnight" (time) follows natural English order.',
      },
    ],
    quiz: [
      {
        id: 'm11_t02_q1',
        question: 'In "The soup tasted slightly salty," what grammatical element is "slightly salty"?',
        options: ['Direct object', 'Subject complement', 'Indirect object', 'Subject'],
        correctIndex: 1,
        explanation: 'After the linking verb "tasted", "slightly salty" describes the subject "The soup".',
      },
      {
        id: 'm11_t02_q2',
        question: 'Which slot can normally be deleted without making the sentence ungrammatical?',
        options: ['Finite verb', 'Required direct object', 'Optional adjunct', 'Subject in a declarative sentence'],
        correctIndex: 2,
        explanation: 'Adjuncts add optional time, place, or manner details.',
      },
    ],
    summary:
      'English clauses organize around five slots: Subject, Verb, Object, Complement, and Adjunct. Keep verbs adjacent to objects and arrange trailing adjuncts in Manner -> Place -> Time order.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m11_t03',
    title: 'Direct and Indirect Objects',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Distinguish a direct object (what is acted upon) from an indirect object (who receives it).',
      'Use both ditransitive patterns fluently: V + IO + DO and V + DO + to/for + IO.',
      'Handle verbs that allow only the prepositional pattern (such as explain, suggest, describe, recommend).',
    ],
    introduction:
      'Verbs of giving, sending, teaching, and buying often involve two participants after the verb: the thing transferred and the person receiving it. Knowing how English arranges direct and indirect objects prevents one of the biggest intermediate grammar mistakes.',
    definition:
      'A direct object (DO) is the thing or person directly acted upon by a transitive verb; an indirect object (IO) is the recipient or beneficiary who receives the direct object.',
    detailedEnglishExplanation:
      'Many everyday verbs—give, send, show, tell, offer, lend, buy, cook—accept two layouts: (1) S + V + Indirect Object + Direct Object ("She sent Maya a link") OR (2) S + V + Direct Object + to/for + Indirect Object ("She sent a link to Maya"). Crucial rule #1: When the direct object is a pronoun like "it" or "them", always use the prepositional layout ("Give it to me", NOT "Give me it" in standard formal English). Crucial rule #2: Verbs like "explain", "suggest", "describe", "introduce", "mention", and "recommend" NEVER take an indirect object right after the verb—say "Explain the rule to me", never "Explain me the rule."',
    rulesAndStructures: [
      {
        ruleTitle: 'Two Patterns for Ditransitive Verbs',
        pattern: 'V + Person (IO) + Thing (DO)   <=>   V + Thing (DO) + to/for + Person (IO)',
        explanation:
          'Transfer verbs (give, send, tell, lend) take "to"; service/creation verbs (buy, make, cook, book) take "for".',
        examples: [
          'He offered his guest a chair. = He offered a chair to his guest.',
          'She baked her friend a cake. = She baked a cake for her friend.',
        ],
      },
      {
        ruleTitle: '"Explain / Suggest" Preposition Rule',
        pattern: 'explain / suggest / describe / recommend + Thing + to + Person',
        explanation:
          'These verbs cannot place a person directly after the verb without "to".',
        examples: [
          'Correct: Can you explain this chart to me?',
          'Incorrect: Can you explain me this chart?',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Finding "what" (DO) vs "to/for whom" (IO).',
        explanation:
          'Ask "Verb + what?" for the direct object and "To whom / for whom?" for the indirect object.',
        keyRules: [
          'Put the person first with no "to": "Give Sam the pen."',
          'Or put the thing first with "to/for": "Give the pen to Sam."',
        ],
        examples: [
          'I bought my mom flowers.',
          'I bought flowers for my mom.',
        ],
      },
      Intermediate: {
        focus: 'To vs For verbs, pronoun order, and the "explain/suggest" trap.',
        explanation:
          'Remember "explain + something + to + someone" and "suggest + something + to + someone". Use the "to/for" pattern when the direct object is "it" or "them".',
        keyRules: [
          'Say "Send it to him", preferring prepositional order when DO is "it/them".',
          'Never say "suggest me", "explain me", or "describe me a place".',
        ],
        examples: [
          'Could you recommend a good dentist to me?',
          'Please pass it to Maya.',
        ],
      },
      Advanced: {
        focus: 'Information focus, end-weight principle, and passive voice with two objects.',
        explanation:
          'English places longer, heavier, or brand-new information at the end of a sentence (end-weight). If the recipient is a long phrase ("to everyone who registered before April"), place the short direct object first and put the heavy recipient after "to/for". Most ditransitive verbs allow two passive forms ("I was given a ticket" or "A ticket was given to me").',
        keyRules: [
          'Use V + DO + to/for + long IO when the recipient phrase is long or carries new focus.',
          'Distinguish "say something to someone" vs "tell someone something".',
        ],
        examples: [
          'The curator showed the rare manuscript to the visiting historians from Kyoto.',
          'We were offered a full refund within twenty-four hours.',
        ],
      },
    },
    examples: ['She gave Leo (IO) a map (DO).', 'She gave a map (DO) to Leo (IO).', 'Explain the rule to me.'],
    exampleSentences: [
      {
        english: 'My neighbor lent me a ladder for the weekend.',
        usageContext: 'IO before DO with no preposition',
        highlightFocus: 'me a ladder',
        whyCorrect: 'Person ("me") precedes thing ("a ladder") cleanly.',
      },
      {
        english: 'The chef cooked a special meal for the anniversary couple.',
        usageContext: '"For" prepositional recipient pattern (heavy recipient at end)',
        highlightFocus: 'a special meal for the anniversary couple',
        whyCorrect: '"Cook" uses "for", and placing the longer noun phrase at the end balances the sentence.',
      },
      {
        english: 'The guide explained the safety rules to every climber.',
        usageContext: '"Explain + DO + to + IO" rule',
        highlightFocus: 'explained the safety rules to every climber',
        whyCorrect: '"Explain" does not accept a bare indirect object immediately after the verb.',
      },
      {
        english: 'Did they already send the invoice to the client?',
        sentenceType: 'interrogative',
        usageContext: 'Interrogative with DO + to + IO',
        highlightFocus: 'the invoice to the client',
        whyCorrect: 'Clear verb + direct object + recipient question.',
      },
    ],
    realLifeUsage: [
      'Writing polite requests at work without saying "Please explain me..." or "Suggest me...".',
      'Emphasizing the recipient naturally by shifting between the two object patterns.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Say vs Tell with Objects',
        differenceSummary:
          '"Tell" normally takes an immediate person IO ("Tell me the truth"); "say" uses "to" before a listener ("Say hello to everyone").',
        contrastExampleA: 'He told us the announcement early.',
        contrastExampleB: 'He said something helpful to us.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Please explain me how this form works.',
        correct: 'Please explain to me how this form works. (or: Explain this form to me.)',
        why: '"Explain" requires "to" before the listener.',
      },
      {
        incorrect: 'She suggested us a quiet restaurant.',
        correct: 'She suggested a quiet restaurant to us.',
        why: '"Suggest" follows "suggest + thing + to + person".',
      },
    ],
    guidedPractice: [
      {
        id: 'm11_t03_gp1',
        instruction: 'Rewrite using the prepositional "to/for" pattern.',
        prompt: 'Noah bought his sister a warm scarf.',
        modelAnswer: 'Noah bought a warm scarf for his sister.',
      },
      {
        id: 'm11_t03_gp2',
        instruction: 'Correct the object structure with "describe".',
        prompt: 'Describe me the view from your balcony.',
        modelAnswer: 'Describe the view from your balcony to me.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm11_t03_ex1',
        type: 'multiple_choice',
        prompt: 'Which sentence is grammatically standard?',
        options: [
          'Can you explain me this error message?',
          'Can you suggest me a topic?',
          'Can you explain this error message to me?',
          'Can you recommend me a hotel?',
        ],
        correctAnswer: 'Can you explain this error message to me?',
        hint: 'Verbs like explain, suggest, and recommend require "to" before the person.',
        explanation: '"Explain + thing + to + person" is required.',
      },
      {
        id: 'm11_t03_ex2',
        type: 'identify_form',
        prompt: 'In "The coach handed Maya a water bottle," which phrase is the DIRECT object?',
        options: ['The coach', 'Maya', 'handed', 'a water bottle'],
        correctAnswer: 'a water bottle',
        hint: 'Ask: What was actually handed?',
        explanation: '"A water bottle" is the thing transferred (direct object); "Maya" is the recipient (indirect object).',
      },
      {
        id: 'm11_t03_ex3',
        type: 'sentence_correction',
        prompt: 'Fix the incorrect sentence: "I will send tomorrow the contract to you."',
        correctAnswer: 'I will send the contract to you tomorrow.',
        acceptableAnswers: ['I will send you the contract tomorrow.'],
        hint: 'Do not place time adverbs between the verb and its direct object.',
        explanation: 'Keep the object right after the verb and move "tomorrow" to the end.',
      },
    ],
    quiz: [
      {
        id: 'm11_t03_q1',
        question: 'Which preposition replaces the indirect-object slot in "She made her son a sandwich"?',
        options: ['to', 'for', 'with', 'at'],
        correctIndex: 1,
        explanation: 'Verbs of making, buying, cooking, or building for someone’s benefit use "for": "made a sandwich for her son".',
      },
      {
        id: 'm11_t03_q2',
        question: 'Which verb CANNOT take [Person + Thing] immediately without "to"?',
        options: ['give', 'show', 'send', 'explain'],
        correctIndex: 3,
        explanation: '"Explain" requires "explain [thing] to [person]".',
      },
    ],
    summary:
      'Direct objects name what is acted on; indirect objects name who receives or benefits. Most transfer/service verbs alternate V + IO + DO with V + DO + to/for + IO, while verbs like explain and suggest always need "to + person".',
  }),

  buildGrammarLesson({
    id: 'en_gram_m11_t04',
    title: 'Subject and Object Complements',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Identify subject complements after linking verbs (nouns, pronouns, and adjectives describing the subject).',
      'Identify object complements that rename or describe the direct object after verbs like make, name, elect, call, find, consider.',
      'Avoid the common mistake of using an adverb instead of a subject complement after linking verbs.',
    ],
    introduction:
      'Some sentences do not just state what a subject did to an object—they equate or transform something: "She became a surgeon" or "They painted the door red." The completing word ("a surgeon", "red") is a complement.',
    definition:
      'A subject complement follows a linking verb to rename or describe the subject; an object complement follows a direct object to rename or describe that object.',
    detailedEnglishExplanation:
      'A subject complement (SC) connects to the subject through a linking verb (be, become, seem, appear, look, feel, smell, taste, sound, remain). It can be a noun/noun phrase ("predicate nominative": "He is an engineer") or an adjective ("predicate adjective": "The soup tastes spicy"). An object complement (OC) sits right after a direct object to complete the effect of verbs like make, call, name, elect, appoint, consider, keep, and find ("The news made us happy"; "They elected Maya captain"). Crucially, verbs of sense (look, smell, taste, feel) take ADJECTIVE complements when describing the subject—not "-ly" adverbs ("You look tired", NOT "tiredly").',
    rulesAndStructures: [
      {
        ruleTitle: 'Subject Complement Pattern',
        pattern: 'Subject + Linking Verb + Noun Phrase / Adjective (SC)',
        explanation:
          'A linking verb acts like an equals sign (=) pointing backward to the subject.',
        examples: [
          'Dr. Chen (=) became (=) the department head.',
          'The plan (=) sounds (=) realistic.',
        ],
      },
      {
        ruleTitle: 'Object Complement Pattern',
        pattern: 'Subject + Verb + Direct Object + Noun / Adjective (OC)',
        explanation:
          'You can mentally insert "to be" or "=" between the Direct Object and Object Complement.',
        examples: [
          'They named the puppy (=) Milo.',
          'I consider the report (=) complete.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Recognizing noun and adjective complements after "be", "look", "feel", "become".',
        explanation:
          'After "be", "feel", or "look", use an adjective ("She feels happy"), not an "-ly" adverb ("happily").',
        keyRules: [
          'Linking verbs connect Subject to Adjective or Noun.',
          'Say "The flowers smell sweet" (not "sweetly").',
        ],
        examples: [
          'My brother is a firefighter.',
          'That cake smells delicious.',
        ],
      },
      Intermediate: {
        focus: 'Distinguishing Subject Complements, Direct Objects, and Object Complements.',
        explanation:
          'Compare "She appointed a manager" (DO = she picked someone) with "She appointed Sam manager" (Sam = DO, manager = OC renaming Sam). Notice "feel well" (healthy) vs "feel good" (happy/comfortable).',
        keyRules: [
          'Test Subject Complements by replacing the linking verb with "=".',
          'Test Object Complements by inserting "to be" between Object and Complement.',
        ],
        examples: [
          'We found the trail (DO) steep (OC).',
          'The crowd fell silent (SC).',
        ],
      },
      Advanced: {
        focus: 'Preposition "as" with certain verbs and dual action/linking verbs.',
        explanation:
          'Verbs like "taste", "smell", "feel", and "look" act as ACTION verbs with adverbs ("He looked carefully at the map") OR LINKING verbs with adjectives ("He looked calm"). Verbs like "regard", "describe", and "view" require "as" before their complement ("We regard the policy as fair").',
        keyRules: [
          'Use "as" after regard/view/treat/describe ("treat X as urgent").',
          'Watch perception dualism: action verb -> adverb; linking verb -> adjective complement.',
        ],
        examples: [
          'The chef tasted the broth carefully (action + adverb); it tasted salty (linking + adjective SC).',
          'Many scholars regard this chapter as decisive.',
        ],
      },
    },
    examples: ['is a pilot (SC)', 'looks calm (SC)', 'painted it blue (OC)', 'elected her president (OC)'],
    exampleSentences: [
      {
        english: 'The hallway stayed completely silent during the exam.',
        usageContext: 'Adjective phrase as subject complement after "stayed"',
        highlightFocus: 'completely silent',
        whyCorrect: '"Silent" describes the subject "The hallway" through the linking verb "stayed".',
      },
      {
        english: 'The committee appointed Tariq chairperson for the next term.',
        usageContext: 'Noun object complement renaming the direct object',
        highlightFocus: 'Tariq (DO) chairperson (OC)',
        whyCorrect: '"Chairperson" states what Tariq became as a result of "appointed".',
      },
      {
        english: 'Clean windows make a small apartment look brighter.',
        usageContext: 'Object + bare infinitive/complement structure',
        highlightFocus: 'look brighter',
        whyCorrect: '"Brighter" describes "a small apartment".',
      },
      {
        english: 'Did the judges find your argument persuasive?',
        sentenceType: 'interrogative',
        usageContext: 'Adjective object complement in a question',
        highlightFocus: 'your argument persuasive',
        whyCorrect: '"Persuasive" describes the direct object "your argument".',
      },
    ],
    realLifeUsage: [
      'Using sense verbs accurately in conversation ("That sounds great!", "The milk smells sour").',
      'Writing concise workplace evaluations ("We consider the milestone ready for release").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Indirect Object + Direct Object vs Direct Object + Object Complement',
        differenceSummary:
          'IO + DO refer to TWO different entities ("He called me a cab" = cab ≠ me); DO + OC refer to ONE entity ("He called me a friend" = me = friend).',
        contrastExampleA: 'She made her friend (IO) a sweater (DO). (two different things)',
        contrastExampleB: 'She made her friend (DO) proud (OC). ("proud" describes "her friend")',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'The fresh bread smells wonderfully in the kitchen.',
        correct: 'The fresh bread smells wonderful in the kitchen.',
        why: '"Smells" links the subject "bread" to a condition, so use the adjective complement "wonderful".',
      },
      {
        incorrect: 'We elected him as our captain.',
        correct: 'We elected him our captain.',
        why: 'Verbs like "elect", "name", and "call" take an object complement directly without "as".',
      },
    ],
    guidedPractice: [
      {
        id: 'm11_t04_gp1',
        instruction: 'Label the bold phrase as Subject Complement or Object Complement.',
        prompt: 'The long walk left everyone **exhausted**.',
        modelAnswer: 'Object complement — "exhausted" describes the direct object "everyone".',
      },
      {
        id: 'm11_t04_gp2',
        instruction: 'Pick the correct word after the linking verb.',
        prompt: 'The acoustic guitar sounded (warm / warmly) in that hall.',
        modelAnswer: 'The acoustic guitar sounded warm in that hall.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm11_t04_ex1',
        type: 'identify_form',
        prompt: 'In "The residents keep the courtyard spotless," what is "spotless"?',
        options: ['Subject complement', 'Direct object', 'Object complement', 'Indirect object'],
        correctAnswer: 'Object complement',
        hint: '"Spotless" describes the direct object "the courtyard".',
        explanation: 'It completes the verb "keep" by describing the object "the courtyard".',
      },
      {
        id: 'm11_t04_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the complement error: "Why does the piano sound so strangely today?"',
        correctAnswer: 'Why does the piano sound so strange today?',
        hint: '"Sound" is acting as a linking verb here.',
        explanation: 'Linking verbs require an adjective complement ("strange"), not an adverb ("strangely").',
      },
      {
        id: 'm11_t04_ex3',
        type: 'multiple_choice',
        prompt: 'Which sentence contains a Subject Complement?',
        options: [
          'They painted the fence white.',
          'We called the kitten Pepper.',
          'Maria became a lead architect.',
          'He handed me the keys.',
        ],
        correctAnswer: 'Maria became a lead architect.',
        hint: 'Look for a linking verb connecting the subject to what she became.',
        explanation: '"A lead architect" renames the subject "Maria" after the linking verb "became".',
      },
    ],
    quiz: [
      {
        id: 'm11_t04_q1',
        question: 'Compare "She made me a cup of tea" and "She made me happy." Which statement is accurate?',
        options: [
          'Both contain object complements.',
          'The first has IO + DO; the second has DO + Object Complement.',
          'Both contain subject complements.',
          'The first has DO + OC; the second has IO + DO.',
        ],
        correctIndex: 1,
        explanation: '"A cup of tea" is a separate thing given to "me" (DO); "happy" describes "me" (OC).',
      },
      {
        id: 'm11_t04_q2',
        question: 'In which sentence is an "-ly" adverb CORRECT because the verb shows action rather than a state?',
        options: [
          'You look tiredly.',
          'The curry smells spicily.',
          'The inspector looked closely at the seal.',
          'She feels happily today.',
        ],
        correctIndex: 2,
        explanation: '"Looked at the seal" is physical action, so the manner adverb "closely" is right.',
      },
    ],
    summary:
      'Subject complements rename or describe the subject after linking verbs (using nouns or adjectives, not -ly adverbs); object complements rename or describe the direct object right after it.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m11_t05',
    title: 'Declarative Sentences',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 10,
    learningObjectives: [
      'Recognize declarative sentences as statements that share facts, opinions, explanations, or plans.',
      'Build both affirmative and negative declarative sentences in standard Subject + Verb order.',
      'Punctuate declarative sentences cleanly with a period, avoiding misplaced question marks on indirect questions.',
    ],
    introduction:
      'More than eighty percent of everyday speech, news articles, and essays consists of declarative sentences—the standard statement form used to share facts, describe events, and express ideas.',
    definition:
      'A declarative sentence makes a statement—affirmative or negative—stating a fact, belief, observation, or intention, normally in Subject-before-Verb order ending with a period.',
    detailedEnglishExplanation:
      'Declarative sentences answer "What is true?" or "What happened?". They may be short simple sentences ("The train arrived.") or complex statements ("Although it rained, the festival continued."). Two traps trip learners up: first, negative statements ("She does not drive") are still declarative sentences! Second, reported or indirect questions like "I wonder where he went." are declarative statements—not direct questions—so they keep Subject + Verb order ("where he went") and end with a period, not a question mark.',
    rulesAndStructures: [
      {
        ruleTitle: 'Standard Statement Order',
        pattern: 'Subject + (Auxiliary) + Main Verb + Rest of Clause + .',
        explanation:
          'Place the subject before the verb and close with a period (full stop).',
        examples: [
          'Solar panels convert sunlight into electricity.',
          'They have not announced the winner yet.',
        ],
      },
      {
        ruleTitle: 'Indirect Questions Are Declarative',
        pattern: 'I wonder / She asked + WH-word + Subject + Verb + .',
        explanation:
          'Embedded questions inside statements keep statement word order and end with a period.',
        examples: ['I do not know when the library closes.'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Writing clear affirmative and negative statements ending with a period.',
        explanation:
          'Start with the subject, follow with the verb, and end with a period. Use "do not / does not / did not" for simple negative statements.',
        keyRules: [
          'Always include a clear subject (except in commands).',
          'End every statement with a single period.',
        ],
        examples: [
          'The bookstore opens at nine.',
          'We do not live far from the park.',
        ],
      },
      Intermediate: {
        focus: 'Embedded clauses inside declarative statements ("I wonder why...").',
        explanation:
          'When a question idea sits inside a statement ("She asked where the exit was."), drop "do/does/did" inversion and end with a period.',
        keyRules: [
          'Say "Tell me what you need."—no question mark after an imperative/statement.',
          'Keep "I wonder if..." as a declarative sentence ending with ".".',
        ],
        examples: [
          'He asked whether the seat was available.',
          'I wonder why the street lights turned off early.',
        ],
      },
      Advanced: {
        focus: 'Declarative questions (rising intonation) vs formal hedging statements.',
        explanation:
          'In casual conversation, speakers sometimes keep declarative word order with rising intonation to verify surprise ("You left your wallet at home?"). In formal writing, keep declarative statements authoritative and objective, using hedged modals ("may indicate", "appears to suggest") carefully.',
        keyRules: [
          'Reserve declarative questions ("You finished already?") strictly for informal dialogue.',
          'In academic prose, check that every statement carries a verifiable verb and period.',
        ],
        examples: [
          'Evidence suggests that early sleep improves memory recall.',
          'Wait—you memorized all fifty terms in one afternoon?',
        ],
      },
    },
    examples: ['Water boils at 100°C.', 'I did not hear the bell.', 'I wonder where Maya went.'],
    exampleSentences: [
      {
        english: 'The museum hosts free workshops every Saturday morning.',
        sentenceType: 'affirmative',
        usageContext: 'Factual declarative statement',
        highlightFocus: 'The museum hosts',
        whyCorrect: 'Follows Subject + Verb + Object + Adjunct ending with a period.',
      },
      {
        english: 'We have not received the final invoice yet.',
        sentenceType: 'negative',
        usageContext: 'Negative declarative statement',
        highlightFocus: 'have not received',
        whyCorrect: 'Negating the statement does not change its declarative sentence type.',
      },
      {
        english: 'She asked where the nearest pharmacy was located.',
        usageContext: 'Indirect question inside a declarative statement',
        highlightFocus: 'where the nearest pharmacy was located.',
        whyCorrect: 'Uses statement order (subject before verb) and closes with a period.',
      },
    ],
    realLifeUsage: [
      'Delivering clear facts, updates, and explanations in emails, essays, and news reports.',
      'Polite indirect inquiries ("I was wondering when the results come out.").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Direct Question vs Declarative Indirect Question',
        differenceSummary:
          'A direct question inverts auxiliary + subject and ends in "?"; an indirect question inside a statement uses Subject + Verb and ends in ".".',
        contrastExampleA: 'Where does the ferry dock? (interrogative)',
        contrastExampleB: 'I need to check where the ferry docks. (declarative)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'I wonder where did they put the spare keys?',
        correct: 'I wonder where they put the spare keys.',
        why: 'Statements starting with "I wonder..." are declarative: keep Subject + Verb order and use a period.',
      },
      {
        incorrect: 'Is very crowded today.',
        correct: 'It is very crowded today.',
        why: 'Declarative sentences cannot omit their subject—use dummy "It" or "There" when needed.',
      },
    ],
    guidedPractice: [
      {
        id: 'm11_t05_gp1',
        instruction: 'Convert the direct question into a declarative indirect statement.',
        prompt: 'When does the museum close? -> I am not sure ___.',
        modelAnswer: 'I am not sure when the museum closes.',
      },
      {
        id: 'm11_t05_gp2',
        instruction: 'Add the missing subject to fix the declarative sentence.',
        prompt: 'Rained heavily all afternoon.',
        modelAnswer: 'It rained heavily all afternoon.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm11_t05_ex1',
        type: 'identify_form',
        prompt: 'Which of the following is a DECLARATIVE sentence?',
        options: [
          'Please close the gate quietly.',
          'What a bright morning this is!',
          'She asked why the bus stopped early.',
          'Did you lock the back door?',
        ],
        correctAnswer: 'She asked why the bus stopped early.',
        hint: 'Look for a statement telling what she asked, ending with a period.',
        explanation: 'It states a fact about what she asked in declarative form.',
      },
      {
        id: 'm11_t05_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the word order and punctuation: "I wonder why is the office locked?"',
        correctAnswer: 'I wonder why the office is locked.',
        hint: 'Make it a declarative indirect statement ending with a period.',
        explanation: 'After "I wonder why", use Subject + Verb ("the office is") and end with a period.',
      },
      {
        id: 'm11_t05_ex3',
        type: 'multiple_choice',
        prompt: 'True or False: Negative statements like "The store is not open on Sundays." are still declarative sentences.',
        options: ['True — declarative sentences can be positive or negative', 'False — negative sentences are imperative', 'False — negative sentences are fragments', 'True — only if they start with "No"'],
        correctAnswer: 'True — declarative sentences can be positive or negative',
        hint: 'Does it still state a fact and end with a period?',
        explanation: 'Both affirmative and negative statements are declarative sentences.',
      },
    ],
    quiz: [
      {
        id: 'm11_t05_q1',
        question: 'Which sentence is punctuated and ordered correctly as a declarative sentence?',
        options: [
          'He asked me where was the station?',
          'He asked me where the station was.',
          'He asked me where the station was?',
          'Asked me where the station was.',
        ],
        correctIndex: 1,
        explanation: 'Indirect questions embedded in statements keep subject-before-verb order and end with a period.',
      },
      {
        id: 'm11_t05_q2',
        question: 'What is the primary purpose of a declarative sentence?',
        options: [
          'To issue an urgent command',
          'To express sudden shock only',
          'To state information, opinions, or facts',
          'To ask for direct confirmation',
        ],
        correctIndex: 2,
        explanation: 'Declarative sentences communicate statements of fact, opinion, or narrative.',
      },
    ],
    summary:
      'Declarative sentences state facts, opinions, or negative truths in Subject + Verb order ending with a period—and include indirect statements beginning with "I wonder..." or "She asked...".',
  }),

  buildGrammarLesson({
    id: 'en_gram_m11_t06',
    title: 'Interrogative Sentences',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 12,
    learningObjectives: [
      'Identify the four kinds of interrogative sentences: Yes/No, WH-, Choice (Alternative), and Tag questions.',
      'Invert auxiliary verbs and subjects accurately in English questions.',
      'Distinguish subject WH-questions (no do/did) from object WH-questions.',
    ],
    introduction:
      'Asking clear questions is how we gather information, verify details, and keep conversations flowing. English questions rely on auxiliary inversion and a closing question mark.',
    definition:
      'An interrogative sentence asks a direct question for information or confirmation, typically placing an auxiliary or "be" verb before the subject and ending with a question mark (?).',
    detailedEnglishExplanation:
      'English uses four question patterns: (1) Yes/No questions start with an auxiliary or "be" ("Are you ready?", "Did she call?"). (2) WH-questions open with a question word ("Where do you live?", "Why is he late?"). Exception: when "who/what/which" IS the subject, do NOT add "do/does/did" ("Who called?" not "Who did call?"). (3) Alternative questions offer choices ("Would you like tea or coffee?"). (4) Tag questions append a mini-question to a statement ("You finished, didn’t you?"). Note that Module 15 covers every question structure in complete detail.',
    rulesAndStructures: [
      {
        ruleTitle: 'Standard Auxiliary Inversion Formula',
        pattern: '(WH-Word) + Auxiliary / Be + Subject + Base/Main Verb + ... + ?',
        explanation:
          'When no auxiliary appears in a present/past statement, bring in "do / does / did" and return the main verb to its base form.',
        examples: [
          'Does the train stop at Central Station?',
          'When did they finish the renovation?',
        ],
      },
      {
        ruleTitle: 'Subject Question Exception (No Do/Does/Did)',
        pattern: 'Who / What + Finite Verb + Object + ?',
        explanation:
          'If the WH-word itself stands for the doer (Subject), keep normal statement order without adding "do/does/did".',
        examples: ['Who left this notebook on the desk?'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Yes/No questions with "be" and "do/does/did" plus basic WH-questions.',
        explanation:
          'Move "am/is/are" before the subject, or add "do/does/did" at the start and use the base verb.',
        keyRules: [
          'After "does" or "did", drop "-s" or "-ed" from the main verb ("Did he go?", not "Did he went?").',
          'Always end a direct question with "?".',
        ],
        examples: [
          'Is your brother at school?',
          'Where do they work?',
        ],
      },
      Intermediate: {
        focus: 'Subject vs object questions, negative questions, and question tags.',
        explanation:
          'Compare "Who called Maya?" (Who = subject, no "did") with "Who did Maya call?" (Who = object, uses "did"). Question tags reverse the statement’s polarity ("is" -> "isn’t").',
        keyRules: [
          'Positive statement -> negative tag; negative statement -> positive tag.',
          'Check whether the WH-word asks about the doer or the receiver.',
        ],
        examples: [
          'What caused the delay?',
          'The meeting starts at ten, doesn’t it?',
        ],
      },
      Advanced: {
        focus: 'Polite indirect vs direct interrogatives and rhetorical questions.',
        explanation:
          'When wrapping a question inside a polite frame ("Could you tell me...?"), ONLY the outer polite phrase uses question inversion; the inner clause reverts to Subject + Verb order ("Could you tell me where the gate is?", ending with "?").',
        keyRules: [
          'Invert only once in polite embedded questions ("Do you know when it starts?").',
          'Use tag intonation cleanly: rising for real doubt, falling for expected agreement.',
        ],
        examples: [
          'Could you let me know whether the figures have been verified?',
          'Who wouldn’t want a shorter commute? (rhetorical)',
        ],
      },
    },
    examples: ['Are you coming?', 'Where did she go?', 'Who broke the vase?', 'You agree, don’t you?'],
    exampleSentences: [
      {
        english: 'Did everyone receive the confirmation email this morning?',
        sentenceType: 'interrogative',
        usageContext: 'Past-simple Yes/No question with base verb',
        highlightFocus: 'Did everyone receive',
        whyCorrect: '"Did" carries past tense, so "receive" stays in base form.',
      },
      {
        english: 'Which platform does the express train depart from?',
        sentenceType: 'interrogative',
        usageContext: 'Object WH-question with auxiliary "does"',
        highlightFocus: 'does the express train depart',
        whyCorrect: '"The express train" is the subject, so "does" precedes it and "depart" drops "-s".',
      },
      {
        english: 'Who designed the new city library?',
        sentenceType: 'interrogative',
        usageContext: 'Subject WH-question without "did"',
        highlightFocus: 'Who designed',
        whyCorrect: '"Who" is the subject performing the action, so past tense stays on "designed".',
      },
      {
        english: 'Could you tell me what time the shuttle arrives?',
        sentenceType: 'interrogative',
        usageContext: 'Polite embedded interrogative (single inversion)',
        highlightFocus: 'Could you tell me ... the shuttle arrives?',
        whyCorrect: '"Could you" inverts once; "the shuttle arrives" keeps statement order.',
      },
    ],
    realLifeUsage: [
      'Asking polite questions in airports, hotels, and meetings ("Do you know if...").',
      'Checking details accurately without "Did he went?" or double-inversion mistakes.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Subject Question vs Object Question',
        differenceSummary:
          'When WH asks for the subject, keep verb directly after WH; when WH asks for the object, insert auxiliary + subject.',
        contrastExampleA: 'Who invited Leo? (Who = doer -> no "did")',
        contrastExampleB: 'Who did Leo invite? (Who = receiver -> uses "did")',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Did she bought the tickets online?',
        correct: 'Did she buy the tickets online?',
        why: 'Use the base verb "buy" after "Did".',
      },
      {
        incorrect: 'Do you know where is the subway station?',
        correct: 'Do you know where the subway station is?',
        why: 'Inside "Do you know...", keep the second clause in Subject + Verb order.',
      },
    ],
    guidedPractice: [
      {
        id: 'm11_t06_gp1',
        instruction: 'Turn the statement into a Yes/No question.',
        prompt: 'She checks her messages before breakfast.',
        modelAnswer: 'Does she check her messages before breakfast?',
      },
      {
        id: 'm11_t06_gp2',
        instruction: 'Fix the double inversion in the polite question.',
        prompt: 'Could you tell me how much does this jacket cost?',
        modelAnswer: 'Could you tell me how much this jacket costs?',
      },
    ],
    interactiveExercises: [
      {
        id: 'm11_t06_ex1',
        type: 'sentence_correction',
        prompt: 'Fix the verb form: "When did the flight arrived?"',
        correctAnswer: 'When did the flight arrive?',
        hint: 'Remember what happens to the main verb after "did".',
        explanation: 'Use the base verb "arrive" whenever "did" carries past tense.',
      },
      {
        id: 'm11_t06_ex2',
        type: 'multiple_choice',
        prompt: 'Which question is grammatically correct?',
        options: [
          'Do you know what time does the show start?',
          'Do you know what time starts the show?',
          'Do you know what time the show starts?',
          'Know you what time the show starts?',
        ],
        correctAnswer: 'Do you know what time the show starts?',
        hint: 'Invert once at "Do you know", then keep Subject + Verb.',
        explanation: 'Embedded clauses keep statement order ("the show starts").',
      },
      {
        id: 'm11_t06_ex3',
        type: 'identify_form',
        prompt: 'Which sentence is a subject question?',
        options: [
          'What did you order for lunch?',
          'Who baked these cinnamon rolls?',
          'Where are you staying tonight?',
          'Why did the alarm ring?',
        ],
        correctAnswer: 'Who baked these cinnamon rolls?',
        hint: 'Look for the question with no auxiliary "do/did" before the verb.',
        explanation: '"Who" is the subject doing the baking.',
      },
    ],
    quiz: [
      {
        id: 'm11_t06_q1',
        question: 'In "Does the printer work properly?", why is there no "-s" on "work"?',
        options: [
          '"Printer" is plural.',
          'The auxiliary "Does" already carries the third-person singular tense/agreement.',
          'Questions always use past tense.',
          '"Work" is an adjective.',
        ],
        correctIndex: 1,
        explanation: 'In do-support questions, tense and agreement move onto "does", leaving the main verb in base form.',
      },
      {
        id: 'm11_t06_q2',
        question: 'Which polite question uses correct embedded word order?',
        options: [
          'Can you explain why is the gate closed?',
          'Can you explain why the gate is closed?',
          'Can you explain why did the gate close?',
          'You can explain why the gate is closed?',
        ],
        correctIndex: 1,
        explanation: 'Use Subject + Verb ("the gate is closed") after the polite frame "Can you explain...".',
      },
    ],
    summary:
      'Interrogative sentences ask questions using auxiliary/be inversion and end in "?". Keep the main verb in base form after do/does/did, omit do-support in subject questions, and invert only once in polite indirect questions.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m11_t07',
    title: 'Imperative Sentences',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 11,
    learningObjectives: [
      'Form affirmative and negative imperative sentences using the base verb and "Do not / Don’t".',
      'Recognize the implied subject "you" and use imperative sentences for commands, instructions, warnings, invitations, and advice.',
      'Soften direct imperatives with "please", "let’s", or polite modal requests when appropriate.',
    ],
    introduction:
      'Recipes, GPS directions, software buttons, and friendly advice all rely on imperative sentences—short, direct sentences that start right with the base verb.',
    definition:
      'An imperative sentence gives a command, instruction, request, warning, or invitation, using the base verb with an understood subject ("you") and ending with a period or exclamation mark.',
    detailedEnglishExplanation:
      'To build an imperative, drop the subject "you" and start directly with the base verb ("Open the file.", "Be patient."). For negative imperatives, put "Don’t" or "Do not" (or "Never") before the base verb—even with "be" ("Don’t be late!"). Use "Let’s" ("Let us") for inclusive suggestions that include the speaker ("Let’s take a break", negative: "Let’s not rush"). Notice punctuation: calm instructions end with a period (.), while urgent warnings end with an exclamation mark (!). Add "please" or "kindly" to keep commands polite.',
    rulesAndStructures: [
      {
        ruleTitle: 'Affirmative & Negative Imperatives',
        pattern: 'Base Verb + ...  |  Do not / Don’t + Base Verb + ...',
        explanation:
          'Never add "-s", "-ed", or "-ing" to the imperative verb, and always use "Don’t" even before "be".',
        examples: [
          'Check your seatbelt before takeoff.',
          'Don’t be nervous about the interview.',
        ],
      },
      {
        ruleTitle: 'Inclusive "Let’s" Imperative',
        pattern: 'Let’s + Base Verb  |  Let’s not + Base Verb',
        explanation:
          'Includes both speaker and listener in a shared suggestion or action.',
        examples: [
          'Let’s review the checklist together.',
          'Let’s not forget the umbrellas.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Giving simple positive and negative instructions ("Open...", "Don’t touch...").',
        explanation:
          'Start with the plain dictionary form of the verb, and put "Don’t" in front to say no.',
        keyRules: [
          'Use base verb only ("Be quiet", never "Are quiet").',
          'Say "Don’t be late", not "No be late".',
        ],
        examples: [
          'Turn left at the traffic light.',
          'Please wait outside for five minutes.',
        ],
      },
      Intermediate: {
        focus: 'Emphatic "Do" imperatives, "Let’s", and imperative + "and/or" conditionals.',
        explanation:
          'Adding "Do" before a positive imperative creates warm encouragement ("Do come in!", "Do take a seat"). An imperative paired with "and" or "or" can express a condition ("Hurry up, or we will miss the ferry").',
        keyRules: [
          'Use "Do + base verb" for polite emphasis or earnest invitation.',
          'Remember imperative + "will you?" / "won’t you?" question tags.',
        ],
        examples: [
          'Do let us know if your travel plans change.',
          'Save your work often, or you might lose edits.',
        ],
      },
      Advanced: {
        focus: 'Pragmatic politeness: softening imperatives in workplace communication.',
        explanation:
          'In professional emails to peers or clients, bare imperatives ("Send me the report.") can sound blunt or bossy. Soften them with "Please" or convert commands into indirect modal requests ("Could you send over the report when you have a moment?"). Reserve bare imperatives for user interfaces, step-by-step manuals, and urgent safety signs.',
        keyRules: [
          'Match imperative directness to audience power dynamics and urgency.',
          'Recognize explicit subject "You" imperatives ("You stay right here!") used only for stern contrast.',
        ],
        examples: [
          'Bare UI/Manual: Click "Export" to download the CSV summary.',
          'Polite Workplace: Please review the attached draft by Thursday if possible.',
        ],
      },
    },
    examples: ['Press Start.', 'Don’t forget your keys.', 'Be careful!', 'Let’s begin.', 'Do sit down.'],
    exampleSentences: [
      {
        english: 'Stir the sauce gently for three minutes until it thickens.',
        usageContext: 'Calm step-by-step recipe instruction ending in a period',
        highlightFocus: 'Stir',
        whyCorrect: 'Base verb leads the sentence with understood subject "you".',
      },
      {
        english: 'Do not leave laptops unattended in the lounge.',
        usageContext: 'Formal negative public notice',
        highlightFocus: 'Do not leave',
        whyCorrect: '"Do not + base verb" is standard for formal negative rules.',
      },
      {
        english: 'Watch out! The floor was just mopped.',
        usageContext: 'Urgent safety warning with exclamation mark',
        highlightFocus: 'Watch out!',
        whyCorrect: 'Exclamation mark captures urgency cleanly.',
      },
      {
        english: 'Let’s confirm the room booking before noon, shall we?',
        sentenceType: 'interrogative',
        usageContext: 'Inclusive "Let’s" imperative with polite confirmation tag',
        highlightFocus: 'Let’s confirm ... shall we?',
        whyCorrect: '"Let’s" suggestions naturally pair with the tag "shall we?".',
      },
    ],
    realLifeUsage: [
      'Following GPS, cooking recipes, and software onboarding steps.',
      'Giving clear emergency warnings ("Step back from the edge!").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Imperative vs Exclamatory Sentence',
        differenceSummary:
          'Even when an imperative ends in "!", it tells someone what TO DO (verb-first); an exclamatory sentence expresses strong feeling ("What a view!").',
        contrastExampleA: 'Stop right there! (imperative command)',
        contrastExampleB: 'What a fast runner you are! (exclamatory emotion)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Not open that attachment from an unknown sender.',
        correct: 'Do not open that attachment from an unknown sender.',
        why: 'Negative imperatives require "Do not / Don’t" before the base verb—never bare "Not".',
      },
      {
        incorrect: 'Are quiet during the recording.',
        correct: 'Be quiet during the recording.',
        why: 'Use the base form "Be", not "Are", in imperative sentences.',
      },
    ],
    guidedPractice: [
      {
        id: 'm11_t07_gp1',
        instruction: 'Make this instruction negative.',
        prompt: 'Park in front of the fire exit.',
        modelAnswer: 'Do not park in front of the fire exit. (or: Don’t park...)',
      },
      {
        id: 'm11_t07_gp2',
        instruction: 'Soften this blunt email command for a client.',
        prompt: 'Sign the form and email it back.',
        modelAnswer: 'Could you please sign the form and email it back when convenient?',
      },
    ],
    interactiveExercises: [
      {
        id: 'm11_t07_ex1',
        type: 'multiple_choice',
        prompt: 'Which sentence is a grammatically correct negative imperative?',
        options: [
          'No worry about the typo.',
          'Doesn’t worry about the typo.',
          'Don’t worry about the typo.',
          'Not worrying about the typo.',
        ],
        correctAnswer: 'Don’t worry about the typo.',
        hint: 'Start negative commands with "Do not / Don’t + base verb".',
        explanation: '"Don’t worry" correctly uses "Do not + base verb".',
      },
      {
        id: 'm11_t07_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the imperative verb: "Please are seated before the curtains open."',
        correctAnswer: 'Please be seated before the curtains open.',
        hint: 'Imperatives always use the base form of "to be".',
        explanation: 'Use "Be", never "Are", in an imperative.',
      },
      {
        id: 'm11_t07_ex3',
        type: 'fill_in_blank',
        prompt: 'Complete the negative inclusive suggestion: "Let’s ___ waste any more time."',
        correctAnswer: 'not',
        hint: 'Put one word between "Let’s" and "waste".',
        explanation: 'The standard negative of "Let’s" is "Let’s not + base verb".',
      },
    ],
    quiz: [
      {
        id: 'm11_t07_q1',
        question: 'What is the implied grammatical subject of "Turn down the radio, please"?',
        options: ['The radio', 'Down', 'You', 'There is no subject in any form'],
        correctIndex: 2,
        explanation: 'English imperatives have the understood subject "you".',
      },
      {
        id: 'm11_t07_q2',
        question: 'Which tag question correctly pairs with "Let’s grab coffee after class"?',
        options: ['will we?', 'do we?', 'shall we?', 'are we?'],
        correctIndex: 2,
        explanation: '"Let’s..." takes the tag "shall we?".',
      },
    ],
    summary:
      'Imperative sentences start with the base verb (understood subject "you") to instruct, warn, invite, or advise; negative imperatives always use "Do not / Don’t + base verb".',
  }),

  buildGrammarLesson({
    id: 'en_gram_m11_t08',
    title: 'Exclamatory Sentences',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 10,
    learningObjectives: [
      'Form true exclamatory sentences using "What (a/an) + noun phrase..." and "How + adjective/adverb...".',
      'Keep Subject + Verb in statement order at the end of exclamatory clauses (not question inversion).',
      'Distinguish true exclamations from WH-questions and excited declarative sentences.',
    ],
    introduction:
      'Saying "That sunset is pretty!" is an excited statement, while saying "What a breathtaking sunset that is!" or "How quickly the week flew by!" uses English’s special exclamatory grammar.',
    definition:
      'An exclamatory sentence expresses strong surprise, admiration, joy, or emotion—strictly formed in English with "What + (a/an) + noun phrase" or "How + adjective/adverb" followed by Subject + Verb and an exclamation mark (!).',
    detailedEnglishExplanation:
      'Two dedicated patterns build formal exclamations in English. First, use "What" before a NOUN phrase: "What a brilliant idea (you had)!" (singular countable nouns MUST keep "a/an"; plural or uncountable nouns omit "a/an": "What lovely weather!", "What huge waves!"). Second, use "How" before an ADJECTIVE or ADVERB alone: "How peaceful the lake looks!" or "How carefully she painted!". Crucial rule: NEVER invert the verb like a question—keep Subject before Verb ("What a smart dog he is!", NOT "What a smart dog is he!").',
    rulesAndStructures: [
      {
        ruleTitle: '"What" Exclamation Pattern (Focus on Noun)',
        pattern: 'What + (a/an) + Adjective + Noun + (Subject + Verb) + !',
        explanation:
          'Use "a/an" before singular countable nouns; omit "a/an" before plural or uncountable nouns.',
        examples: [
          'What a generous offer that was!',
          'What delicious pastries these are!',
        ],
      },
      {
        ruleTitle: '"How" Exclamation Pattern (Focus on Adjective/Adverb)',
        pattern: 'How + Adjective / Adverb + Subject + Verb + !',
        explanation:
          'Do not put a noun right after the adjective in a "How" exclamation, and keep Subject before Verb.',
        examples: [
          'How quickly time passes!',
          'How quiet the library is tonight!',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Choosing between "What a..." and "How..." correctly.',
        explanation:
          'Look at the words right after the blank: if there is a noun ("a nice day"), use "What"; if there is only an adjective or adverb ("nice!"), use "How".',
        keyRules: [
          '"What a + singular noun!" ("What a lovely song!").',
          '"How + adjective!" ("How lovely!").',
        ],
        examples: [
          'What a big suitcase!',
          'How tall that building is!',
        ],
      },
      Intermediate: {
        focus: 'Uncountable/plural nouns without "a", and preventing question inversion.',
        explanation:
          'Do not write "What a nice weather!" ("weather" is uncountable) or "How cold is it!" (question inversion). Always keep "it is", "they were", "she sings" in statement order.',
        keyRules: [
          'Omit "a/an" for uncountable/plural nouns: "What awful traffic!", "What bright colors!".',
          'Keep Subject before Verb: "How fast he runs!", not "How fast runs he!".',
        ],
        examples: [
          'What terrible luck we had at the airport!',
          'How smoothly the software updated!',
        ],
      },
      Advanced: {
        focus: '"So / Such" exclamative alternatives and negative exclamation nuance.',
        explanation:
          'In everyday speech, English also creates emotional emphasis with "so + adjective/adverb" and "such (a/an) + noun phrase" ("It was such a relief!"), as well as negative rhetorical exclamations ("Isn’t that view stunning!"). Reserve exclamation marks carefully in formal writing.',
        keyRules: [
          'Use "such (a/an)" with nouns and "so" with standalone adjectives/adverbs.',
          'Contrast exclamative "How + Adj + S + V!" against interrogative "How + Adj + Aux + S + V?".',
        ],
        examples: [
          'How fast did he finish? (question) vs How fast he finished! (exclamation)',
          'They are such thoughtful hosts!',
        ],
      },
    },
    examples: ['What a surprise!', 'What nice weather!', 'How kind you are!', 'How fast she ran!'],
    exampleSentences: [
      {
        english: 'What an inspiring speech the captain gave!',
        usageContext: '"What an" + singular countable noun + S + V',
        highlightFocus: 'What an inspiring speech the captain gave',
        whyCorrect: 'Uses "an" before vowel-sound "inspiring", and keeps "the captain gave" in statement order.',
      },
      {
        english: 'What friendly neighbors we have on this street!',
        usageContext: '"What" + plural noun (no "a/an")',
        highlightFocus: 'What friendly neighbors',
        whyCorrect: 'Plural "neighbors" takes no article "a/an".',
      },
      {
        english: 'How calmly the pilot handled the crosswind landing!',
        usageContext: '"How" + adverb + Subject + Verb',
        highlightFocus: 'How calmly the pilot handled',
        whyCorrect: '"Calmly" modifies the verb "handled" cleanly without question inversion.',
      },
      {
        english: 'How early did the volunteers arrive today?',
        sentenceType: 'interrogative',
        usageContext: 'Contrast: Interrogative uses "did", not exclamative order',
        highlightFocus: 'How early did',
        whyCorrect: 'Shows why keeping vs omitting "did" separates questions from exclamations.',
      },
    ],
    realLifeUsage: [
      'Giving genuine compliments in conversation ("What a warm home you have!", "How thoughtful of you!").',
      'Expressing amazement politely without relying only on "Very good!".',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'How Exclamation vs How Question',
        differenceSummary:
          'An exclamation keeps Subject + Verb ("How tall you are!"); a question inverts Verb + Subject ("How tall are you?").',
        contrastExampleA: 'How late it is! (exclamation — surprise)',
        contrastExampleB: 'How late is it? (question — asking the time)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'What a terrible weather we are having!',
        correct: 'What terrible weather we are having!',
        why: '"Weather" is uncountable in English and never takes "a".',
      },
      {
        incorrect: 'How fast did she solve the puzzle!',
        correct: 'How fast she solved the puzzle!',
        why: 'Exclamations use normal statement word order ("she solved"), not question inversion ("did she solve").',
      },
    ],
    guidedPractice: [
      {
        id: 'm11_t08_gp1',
        instruction: 'Choose "What" or "What a" or "How".',
        prompt: '___ clear the mountain air feels this morning!',
        modelAnswer: 'How clear the mountain air feels this morning!',
      },
      {
        id: 'm11_t08_gp2',
        instruction: 'Turn into a "What" exclamation.',
        prompt: 'That was a brave decision.',
        modelAnswer: 'What a brave decision that was!',
      },
    ],
    interactiveExercises: [
      {
        id: 'm11_t08_ex1',
        type: 'multiple_choice',
        prompt: 'Choose the correct exclamation: "___ heavy luggage you are carrying!"',
        options: ['What a', 'What', 'How', 'How a'],
        correctAnswer: 'What',
        hint: '"Luggage" is an uncountable noun phrase.',
        explanation: 'Uncountable nouns take "What" with no "a/an".',
      },
      {
        id: 'm11_t08_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the word order: "How peaceful is the forest at dawn!"',
        correctAnswer: 'How peaceful the forest is at dawn!',
        hint: 'Exclamatory sentences keep Subject before Verb.',
        explanation: 'Move "is" after the subject "the forest".',
      },
      {
        id: 'm11_t08_ex3',
        type: 'fill_in_blank',
        prompt: 'Complete with one word: "___ a relief to find my passport!"',
        correctAnswer: 'What',
        hint: 'Notice "a relief" is a singular countable noun phrase.',
        explanation: 'Noun phrases after an exclamative opener require "What".',
      },
    ],
    quiz: [
      {
        id: 'm11_t08_q1',
        question: 'Which sentence is a grammatically correct exclamatory sentence?',
        options: [
          'What an exciting news!',
          'How a clever solution that is!',
          'How thoughtfully you planned this trip!',
          'What beautiful is the garden!',
        ],
        correctIndex: 2,
        explanation: '"How + adverb + Subject + Verb!" is accurate; "news" cannot take "an", and "How" never precedes "a + noun".',
      },
      {
        id: 'm11_t08_q2',
        question: 'Which option turns "They are talented musicians" into a standard exclamation?',
        options: [
          'What a talented musicians they are!',
          'How talented musicians are they!',
          'What talented musicians they are!',
          'What talented musicians are they!',
        ],
        correctIndex: 2,
        explanation: 'Plural noun phrase takes "What" (no "a") and keeps Subject + Verb ("they are").',
      },
    ],
    summary:
      'Build true English exclamatory sentences with "What (a/an) + noun phrase (+ S + V)!" or "How + adjective/adverb + S + V!", always keeping Subject before Verb and dropping "a/an" for plural/uncountable nouns.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m11_t09',
    title: 'Simple Sentences',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 11,
    learningObjectives: [
      'Define a simple sentence accurately as one containing exactly ONE independent clause (not merely a short sentence).',
      'Build simple sentences with compound subjects, compound verbs, and prepositional phrases while staying a single clause.',
      'Use crisp simple sentences effectively to create punch and clarity in writing.',
    ],
    introduction:
      'Many learners assume "simple sentence" means a tiny three-word sentence. In grammar, a simple sentence can actually be quite long—as long as all its words belong to ONE single independent clause.',
    definition:
      'A simple sentence consists of a single independent clause containing one subject-verb unit (which may have compound subjects, compound predicates, and modifying phrases) and no dependent clauses.',
    detailedEnglishExplanation:
      'What makes a sentence "simple" is having ONE subject-predicate core rather than two joined clauses. For example, "Birds sing." is simple, and "Both Lena and her younger brother packed their backpacks early and caught the sunrise bus to the mountains." is ALSO a simple sentence! Why? Because "Lena and her younger brother" share the same compound verb "packed... and caught..." inside ONE clause without starting a new independent or dependent clause.',
    rulesAndStructures: [
      {
        ruleTitle: 'Single-Clause Patterns (All Simple Sentences)',
        pattern: 'S + V  |  [S1 and S2] + V  |  S + [V1 and V2]  |  Phrase + , + S + V',
        explanation:
          'Adding compound subjects, compound predicates, or prepositional phrases still keeps the sentence a single independent clause.',
        examples: [
          'Simple: Rain fell.',
          'Simple with compound predicate: The baker kneaded the dough and slid the tray into the oven.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Building clean one-clause sentences with clear subject-verb agreement.',
        explanation:
          'Start with one clear subject and verb, then add details like where or when with prepositions ("in the morning", "near the station").',
        keyRules: [
          'Match plural verbs to compound subjects joined by "and" ("Sam and Mia live nearby").',
          'Do not put a comma between one subject and its verb.',
        ],
        examples: [
          'Our neighbor waters his plants every evening.',
          'The train stops at three stations.',
        ],
      },
      Intermediate: {
        focus: 'Distinguishing a compound predicate (simple sentence) from a compound sentence.',
        explanation:
          'Compare "She opened the letter and smiled." (1 clause = simple sentence, no comma) with "She opened the letter, and her eyes widened." (2 clauses = compound sentence, comma required).',
        keyRules: [
          'Count how many complete Subject + Verb clause cores exist.',
          'Remember: prepositional phrases ("During the storm", "Despite the delay") do NOT turn a simple sentence into a complex one.',
        ],
        examples: [
          'Despite the heavy snow, the mail carrier reached every house on the street.',
          'Maya and Omar checked the figures and sent the memo.',
        ],
      },
      Advanced: {
        focus: 'Rhetorical impact of simple sentences amid longer prose.',
        explanation:
          'Strategic simple sentences act like drumbeats after dense complex analysis ("That single assumption failed."). Verbal phrases (gerunds, infinitives, participles) expand simple sentences cleanly without adding extra clauses.',
        keyRules: [
          'Use short simple sentences deliberately to highlight thesis claims or key turns.',
          'Check that participial modifiers at the front match the grammatical subject immediately after the comma.',
        ],
        examples: [
          'Reviewing the quarterly numbers, the board approved an immediate expansion.',
          'Every detail mattered.',
        ],
      },
    },
    examples: ['S + V: Dogs bark.', 'S + S + V: Tea and coffee help.', 'S + V + V: He stood and cheered.', 'Prep phrase + S + V'],
    exampleSentences: [
      {
        english: 'The barista steamed the milk and poured a neat leaf design.',
        usageContext: 'Simple sentence with compound predicate (no comma)',
        highlightFocus: 'steamed ... and poured',
        whyCorrect: 'One subject ("The barista") performs two verbs inside a single clause.',
      },
      {
        english: 'Both the teacher and the students stayed late for rehearsals.',
        usageContext: 'Simple sentence with compound subject',
        highlightFocus: 'Both the teacher and the students',
        whyCorrect: 'A paired subject sharing one verb ("stayed") stays one independent clause.',
      },
      {
        english: 'During the intermission, guests chatted near the fountain.',
        usageContext: 'Simple sentence opening with a prepositional phrase',
        highlightFocus: 'During the intermission,',
        whyCorrect: '"During the intermission" has no verb, so the sentence contains only one clause.',
      },
      {
        english: 'Did both trains arrive on schedule this morning?',
        sentenceType: 'interrogative',
        usageContext: 'Simple interrogative sentence',
        highlightFocus: 'Did both trains arrive',
        whyCorrect: 'Single independent question clause.',
      },
    ],
    realLifeUsage: [
      'Breaking up dense paragraphs with crisp single-clause takeaways.',
      'Checking whether a comma before "and" is needed (usually NOT in a simple sentence!).',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Simple Sentence (Compound Predicate) vs Compound Sentence',
        differenceSummary:
          'A simple sentence has ONE subject doing two verbs; a compound sentence joins TWO independent clauses, each with its own subject.',
        contrastExampleA: 'He finished dinner and washed the pan. (simple — 1 subject)',
        contrastExampleB: 'He finished dinner, and his sister washed the pan. (compound — 2 subjects)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'The runner drank some water, and stretched before the race.',
        correct: 'The runner drank some water and stretched before the race.',
        why: 'In a simple sentence with one subject and two verbs, omit the comma before "and".',
      },
      {
        incorrect: 'Because of the traffic.',
        correct: 'We arrived late because of the traffic.',
        why: 'A prepositional phrase alone cannot stand as a simple sentence; it still needs a subject and finite verb.',
      },
    ],
    guidedPractice: [
      {
        id: 'm11_t09_gp1',
        instruction: 'Classify this sentence as Simple or Compound.',
        prompt: 'Leo and Nina packed their bags and boarded the bus.',
        modelAnswer: 'Simple sentence — it has one compound subject and one compound predicate inside a single clause.',
      },
      {
        id: 'm11_t09_gp2',
        instruction: 'Combine these two short thoughts into ONE simple sentence with a compound verb.',
        prompt: 'Maya opened the curtains. Maya watered the window herbs.',
        modelAnswer: 'Maya opened the curtains and watered the window herbs.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm11_t09_ex1',
        type: 'identify_form',
        prompt: 'Which of the following is a SIMPLE sentence?',
        options: [
          'I called you, but your phone was off.',
          'Although she felt tired, she kept walking.',
          'Both Ali and Sara reviewed the notes and corrected three typos.',
          'Wait until the light turns green.',
        ],
        correctAnswer: 'Both Ali and Sara reviewed the notes and corrected three typos.',
        hint: 'Count independent + dependent clauses; a simple sentence has exactly one clause total.',
        explanation: 'Despite having two people and two actions, it has only one Subject-Predicate unit and zero subordinate clauses.',
      },
      {
        id: 'm11_t09_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the punctuation in this simple sentence: "The chef chopped onions, and heated olive oil."',
        correctAnswer: 'The chef chopped onions and heated olive oil.',
        hint: 'Does "heated olive oil" have its own separate subject?',
        explanation: 'Remove the comma before "and" in a single-subject compound predicate.',
      },
      {
        id: 'm11_t09_ex3',
        type: 'multiple_choice',
        prompt: 'Which addition would change "The dog barked loudly" from a SIMPLE sentence into a COMPLEX sentence?',
        options: [
          'Adding "in the backyard"',
          'Adding "and wagged its tail"',
          'Adding "when the mail carrier arrived"',
          'Adding "at midnight"',
        ],
        correctAnswer: 'Adding "when the mail carrier arrived"',
        hint: 'Look for a dependent clause with its own subject and verb.',
        explanation: '"When the mail carrier arrived" adds a subordinate clause, making the sentence complex.',
      },
    ],
    quiz: [
      {
        id: 'm11_t09_q1',
        question: 'What defines a simple sentence in English grammar?',
        options: [
          'It must be fewer than six words long.',
          'It contains no adjectives or adverbs.',
          'It consists of exactly one independent clause and no dependent clauses.',
          'It cannot contain the word "and".',
        ],
        correctIndex: 2,
        explanation: 'A simple sentence has one independent clause—whether short or expanded with phrases, compound subjects, or compound verbs.',
      },
      {
        id: 'm11_t09_q2',
        question: 'Why is "During the heavy afternoon storm, the ferry waited safely in the harbor" a simple sentence?',
        options: [
          'It contains only nouns.',
          '"During the heavy afternoon storm" and "in the harbor" are prepositional phrases, leaving just one Subject + Verb clause.',
          '"Waited" is a linking verb.',
          'It ends in a period.',
        ],
        correctIndex: 1,
        explanation: 'Prepositional phrases do not create new clauses; the sentence still has one subject ("the ferry") and one verb ("waited").',
      },
    ],
    summary:
      'A simple sentence has one independent clause (no extra independent or dependent clauses). It can stay short for punch or expand with compound subjects, compound predicates, and modifying phrases.',
  }),
];
