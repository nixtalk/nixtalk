import { AcademyLessonContentSchema } from '../../types/englishAcademy';
import { buildGrammarLesson } from './lessonBuilder';

export const MODULE_02_LESSONS: AcademyLessonContentSchema[] = [
  // 1. Noun
  buildGrammarLesson({
    id: 'en_gram_m02_t01',
    title: 'Noun',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Define what a noun does and recognize nouns by their job in a sentence.',
      'Distinguish major noun types (common, proper, concrete, abstract, countable, uncountable, collective).',
      'Spot when the same word works as a noun vs a verb or adjective.',
    ],
    introduction:
      'Almost every English sentence begins with someone or something at the center. Nouns are the naming words that give your sentences people, places, things, and ideas to talk about.',
    definition:
      'A noun is a word that names a person, place, physical object, animal, quality, or abstract idea.',
    detailedEnglishExplanation:
      'How do you identify a noun inside a sentence? Look for words that answer "Who?" or "What?", often appear after articles ("a", "an", "the") or possessives ("my", "Sara’s"), and act as the subject ("The teacher smiled") or object ("She opened the notebook"). Remember that English words can switch roles depending on position: "book" is a noun in "I read a book", yet a verb in "Please book two tickets."',
    partsOfSpeechClassifications: [
      'Common vs Proper Nouns (city vs Islamabad, teacher vs Ms. Khan)',
      'Concrete vs Abstract Nouns (table vs honesty, coffee vs patience)',
      'Countable vs Uncountable Nouns (apple/apples vs water, advice, information)',
      'Collective & Compound Nouns (team, family, airport, notebook)',
    ],
    sameWordMultiFunctionExamples: [
      {
        word: 'book',
        role: 'Noun',
        sentence: 'I borrowed an English book from the library.',
        explanation: 'Follows article "an" + adjective "English" and names a physical object.',
      },
      {
        word: 'book',
        role: 'Verb',
        sentence: 'We need to book our train tickets early.',
        explanation: 'Follows "to" and expresses the action of reserving.',
      },
      {
        word: 'light',
        role: 'Noun',
        sentence: 'Please turn on the light in the hallway.',
        explanation: 'Appears after "the" and names the thing being turned on.',
      },
      {
        word: 'light',
        role: 'Adjective',
        sentence: 'She carried a light suitcase onto the plane.',
        explanation: 'Describes the noun "suitcase" (meaning not heavy).',
      },
    ],
    rulesAndStructures: [
      {
        ruleTitle: 'Three Quick Noun Identification Tests',
        pattern: 'Can it follow "the/my"? · Can it be Subject or Object? · Does it answer Who/What?',
        explanation:
          'Check sentence position rather than guessing from memory alone.',
        examples: ['The "walk" (noun) was relaxing vs Let’s "walk" (verb) home.'],
      },
      {
        ruleTitle: 'Capitalization & Countability Rule',
        pattern: 'Proper Noun = Capital | Uncountable Noun = Singular Verb (no -s, no a/an)',
        explanation:
          'Specific names take capitals; mass or abstract concepts like "advice" and "information" never add plural -s.',
        examples: ['Ms. Nadia gave helpful advice.', 'Karachi is a busy port city.'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Person, place, thing, and basic singular vs plural nouns.',
        explanation:
          'Practice spotting nouns after "a/the" and capitalizing proper names of people, cities, and days.',
        keyRules: [
          'Use "a/an" only with singular countable nouns ("a book", "an orange").',
          'Capitalize proper nouns like "Lahore", "Monday", and "Ayesha".',
        ],
        examples: ['The teacher wrote a word on the board.', 'My cousin lives in Dubai.'],
      },
      Intermediate: {
        focus: 'Abstract nouns, uncountable nouns, and word-class shifts.',
        explanation:
          'Distinguish countable vs uncountable nouns ("a suggestion" vs "some advice") and learn common noun suffixes (-tion, -ment, -ness, -ity).',
        keyRules: [
          'Never pluralize "information", "advice", "luggage", or "furniture".',
          'Recognize noun endings like "happiness", "agreement", and "decision".',
        ],
        examples: [
          'Honesty builds strong trust in any team.',
          'Could you share some information about the schedule?',
        ],
      },
      Advanced: {
        focus: 'Nominalization, gerund phrases as nouns, and countable/uncountable shifts.',
        explanation:
          'Some nouns shift meaning when made countable ("coffee" as substance vs "two coffees" as two cups; "experience" vs "an unforgettable experience").',
        keyRules: [
          'Use nominalizations selectively for concise formal writing without making prose heavy.',
          'Spot dual countable/uncountable nouns like "paper", "time", "glass", and "work".',
        ],
        examples: [
          'Her prompt arrival prevented unnecessary delay.',
          'We ordered two coffees while reviewing the research paper.',
        ],
      },
    },
    examples: ['teacher', 'Karachi', 'notebook', 'honesty', 'team', 'information'],
    exampleSentences: [
      {
        english: 'The engineer checked the bridge with patience and care.',
        sentenceType: 'affirmative',
        usageContext: 'Concrete + abstract nouns in a full sentence',
        highlightFocus: 'engineer, bridge, patience, care',
        whyCorrect: '"Engineer" and "bridge" name concrete things; "patience" and "care" name abstract qualities.',
      },
      {
        english: 'She did not bring much luggage on her weekend trip.',
        sentenceType: 'negative',
        usageContext: 'Uncountable noun in negative sentence',
        highlightFocus: 'luggage (singular form)',
        whyCorrect: '"Luggage" is uncountable, so it pairs with "much" and never adds -s.',
      },
      {
        english: 'Did the committee reach a final decision yesterday?',
        sentenceType: 'interrogative',
        usageContext: 'Collective noun + abstract noun',
        highlightFocus: 'committee, decision',
        whyCorrect: '"Committee" names a group acting as one unit, and "decision" names the outcome.',
      },
    ],
    realLifeUsage: [
      'Introducing people, jobs, and cities clearly.',
      'Checking out at stores or airports using countable vs uncountable nouns accurately ("two bags, little luggage").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Noun vs Pronoun (Module 02 · Topic 02)',
        differenceSummary:
          'A noun names someone or something directly; a pronoun stands in for a noun already mentioned.',
        contrastExampleA: 'Noun: "Tariq forgot Tariq’s keys."',
        contrastExampleB: 'Pronoun replacement: "Tariq forgot his keys."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'She gave me many useful advices.',
        correct: 'She gave me useful advice / many pieces of advice.',
        why: '"Advice" is uncountable in English and cannot take -s or "many" directly.',
      },
      {
        incorrect: 'i visited lahore last monday.',
        correct: 'I visited Lahore last Monday.',
        why: 'Proper nouns (Lahore, Monday) and "I" must always be capitalized.',
      },
    ],
    guidedPractice: [
      {
        id: 'm02_t01_gp1',
        instruction: 'List all nouns in this sentence and label whether "work" is a noun or verb.',
        prompt: 'Her morning work at the clinic brings deep satisfaction.',
        modelAnswer: 'Nouns: work, clinic, satisfaction. ("Work" follows "Her morning" as the subject noun.)',
      },
    ],
    interactiveExercises: [
      {
        id: 'm02_t01_ex1',
        type: 'identify_form',
        prompt: 'What part of speech is the word "answer" in: "I waited for your answer all day"?',
        options: ['Verb', 'Noun', 'Adjective', 'Adverb'],
        correctAnswer: 'Noun',
        hint: 'Look at the possessive word "your" right before "answer".',
        explanation: 'After "your", "answer" names a thing—so here it functions as a noun (unlike "Please answer the phone").',
      },
      {
        id: 'm02_t01_ex2',
        type: 'multiple_choice',
        prompt: 'Which word in "Courage helps learners overcome shyness" is an abstract noun?',
        options: ['helps', 'learners', 'overcome', 'Courage'],
        correctAnswer: 'Courage',
        hint: 'Choose the noun naming an inner quality you cannot touch.',
        explanation: '"Courage" (and "shyness") names an intangible quality, making it an abstract noun.',
      },
      {
        id: 'm02_t01_ex3',
        type: 'sentence_correction',
        prompt: 'Fix the noun error: "We need more informations before booking the flight."',
        correctAnswer: 'We need more information before booking the flight.',
        acceptableAnswers: ['We need more information before booking the flight'],
        hint: '"Information" is an uncountable noun.',
        explanation: 'Uncountable nouns like "information" do not add -s.',
      },
    ],
    quiz: [
      {
        id: 'm02_t01_q1',
        question: 'In which sentence is "water" used as a VERB rather than a noun?',
        options: [
          'Cold water tastes refreshing.',
          'Please water the plants before sunset.',
          'We bought bottled water at the station.',
          'The water in the river is clear.',
        ],
        correctIndex: 1,
        explanation: 'In "Please water the plants", "water" expresses the action of pouring water onto plants.',
      },
      {
        id: 'm02_t01_q2',
        question: 'Which sentence handles an uncountable noun properly?',
        options: [
          'They bought two new furnitures.',
          'She gave me a good advice.',
          'Our luggage arrived safely at the gate.',
          'He has many homeworks tonight.',
        ],
        correctIndex: 2,
        explanation: '"Luggage", "furniture", "advice", and "homework" are all uncountable and stay singular.',
      },
    ],
    summary:
      'Nouns name people, places, things, and ideas, and you can confirm a word is acting as a noun by checking its job as subject or object.',
  }),

  // 2. Pronoun
  buildGrammarLesson({
    id: 'en_gram_m02_t02',
    title: 'Pronoun',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Understand how pronouns replace nouns cleanly to avoid clumsy repetition.',
      'Identify personal, possessive, demonstrative, reflexive, relative, and indefinite pronouns.',
      'Distinguish pronouns standing alone from adjectives/determiners standing before a noun.',
    ],
    introduction:
      'Imagine saying "Sara took Sara’s bag because Sara was late." Pronouns rescue English from repeating the same nouns over and over.',
    definition:
      'A pronoun is a word that takes the place of a noun or noun phrase already understood from context.',
    detailedEnglishExplanation:
      'To recognize a pronoun in a sentence, check whether the word replaces a noun completely rather than sitting right in front of a noun. Notice the difference: in "This is delicious", "This" stands alone as a demonstrative pronoun; in "This soup is delicious", "This" modifies "soup" as a demonstrative adjective/determiner. Pronouns also change form depending on job: subject ("I, she, they"), object ("me, her, them"), and possessive ("mine, hers, theirs").',
    partsOfSpeechClassifications: [
      'Personal Pronouns (Subject: I, you, he, she, it, we, they | Object: me, him, her, us, them)',
      'Possessive Pronouns (mine, yours, his, hers, ours, theirs)',
      'Reflexive & Intensive Pronouns (myself, yourself, himself, herself, themselves)',
      'Demonstrative, Interrogative, Relative & Indefinite Pronouns (this, who, which, everyone, someone)',
    ],
    sameWordMultiFunctionExamples: [
      {
        word: 'this',
        role: 'Pronoun',
        sentence: 'This is my favorite notebook.',
        explanation: 'Stands alone as the subject without a noun right after it.',
      },
      {
        word: 'this',
        role: 'Adjective / Determiner',
        sentence: 'This notebook has clean dotted pages.',
        explanation: 'Points directly to the noun "notebook", so it functions as a demonstrative determiner/adjective.',
      },
      {
        word: 'her',
        role: 'Object Pronoun',
        sentence: 'We thanked her after the workshop.',
        explanation: 'Receives the action of the verb "thanked".',
      },
      {
        word: 'her',
        role: 'Possessive Determiner (Adjective)',
        sentence: 'We read her presentation slides carefully.',
        explanation: 'Modifies the noun "presentation slides" to show ownership.',
      },
    ],
    rulesAndStructures: [
      {
        ruleTitle: 'Standalone Test for Pronouns',
        pattern: 'Pronoun = replaces the noun completely | Determiner/Adjective = sits before a noun',
        explanation:
          'Words like "mine", "yours", "theirs", "someone", and "who" stand in place of a noun instead of modifying one.',
        examples: ['Pronoun: "That umbrella is mine."', 'Possessive adjective: "That is my umbrella."'],
      },
      {
        ruleTitle: 'Subject vs Object Position',
        pattern: 'Before verb -> Subject (I/he/she/we/they) | After verb or preposition -> Object (me/him/her/us/them)',
        explanation:
          'Even in pairs like "Ali and I" vs "between Ali and me", keep subject forms before verbs and object forms after verbs/prepositions.',
        examples: ['Sara and I organized the event.', 'The manager praised Sara and me.'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Subject, object, and basic possessive pronouns.',
        explanation:
          'Keep clear track of who a pronoun refers to: use "he/him" for male, "she/her" for female, "it" for one thing, and "they/them" for plural.',
        keyRules: [
          'Use "he/she/they" before verbs and "him/her/them" after verbs.',
          'Never write "mines"—the possessive pronoun is "mine".',
        ],
        examples: ['She called me yesterday.', 'These seats are ours.'],
      },
      Intermediate: {
        focus: 'Relative pronouns (who, which, that), indefinite pronouns, and compound subjects.',
        explanation:
          'Check paired pronouns by removing the other person mentally: would you say "Me went" or "I went"? ("My friend and I went.")',
        keyRules: [
          'Words like "everyone", "someone", "nobody" take singular verbs ("Everyone is ready").',
          'Use "who" for people and "which" for things in relative clauses.',
        ],
        examples: [
          'The colleague who designed the slide is absent today.',
          'Everyone brought their own laptop to the session.',
        ],
      },
      Advanced: {
        focus: 'Eliminating vague pronoun reference, "who" vs "whom", and singular "they".',
        explanation:
          'In complex writing, ensure pronouns ("this", "which", "they") never point ambiguously to two different earlier nouns.',
        keyRules: [
          'After "this" at the start of a formal sentence, add a summary noun if unclear ("This decision...", not bare "This...").',
          'Use "whom" after prepositions in formal prose ("to whom it may concern").',
        ],
        examples: [
          'The mentor advised the intern before she left -> rewrite to clarify who left.',
          'The candidate whom the panel interviewed arrived early.',
        ],
      },
    },
    examples: ['she / her / hers', 'they / them / theirs', 'myself', 'someone', 'who / which'],
    exampleSentences: [
      {
        english: 'Maya and I shared our notes with them after class.',
        sentenceType: 'affirmative',
        usageContext: 'Subject pronoun ("I") + object pronoun ("them")',
        highlightFocus: 'I, them',
        whyCorrect: '"I" is part of the subject before "shared", and "them" is the object after preposition "with".',
      },
      {
        english: 'Nobody knew why the printer was not working.',
        sentenceType: 'negative',
        usageContext: 'Indefinite pronoun as subject',
        highlightFocus: 'Nobody',
        whyCorrect: '"Nobody" replaces naming specific people and takes singular verb "knew".',
      },
      {
        english: 'Whose backpack is this—yours or mine?',
        sentenceType: 'interrogative',
        usageContext: 'Demonstrative + standalone possessive pronouns',
        highlightFocus: 'this, yours, mine',
        whyCorrect: '"This", "yours", and "mine" all stand completely on their own without following nouns.',
      },
    ],
    realLifeUsage: [
      'Keeping stories and conversations natural without repeating names constantly.',
      'Asking clear questions about lost items or responsibilities ("Who left this here? Is it yours?").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Possessive Pronoun vs Possessive Adjective',
        differenceSummary:
          'Possessive pronouns (mine, yours, theirs) replace the noun completely; possessive adjectives (my, your, their) always sit before a noun.',
        contrastExampleA: 'Pronoun: "That charger is yours."',
        contrastExampleB: 'Adjective: "That is your charger."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Me and Bilal are studying together.',
        correct: 'Bilal and I are studying together.',
        why: '"Me" is an object pronoun; subjects before the verb require "I" (and politely put the other person first).',
      },
      {
        incorrect: 'This blue pen is my.',
        correct: 'This blue pen is mine.',
        why: 'Without a noun after it, use the standalone possessive pronoun "mine", not "my".',
      },
    ],
    guidedPractice: [
      {
        id: 'm02_t02_gp1',
        instruction: 'Replace the repeated nouns with appropriate pronouns.',
        prompt: 'Nadia bought a new phone because Nadia dropped Nadia’s old phone.',
        modelAnswer: 'Nadia bought a new phone because she dropped her old one.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm02_t02_ex1',
        type: 'identify_form',
        prompt: 'How is "that" functioning in: "That sounds like a wonderful plan"?',
        options: ['Noun', 'Pronoun', 'Adjective', 'Preposition'],
        correctAnswer: 'Pronoun',
        hint: 'Check whether a noun comes right after "That".',
        explanation: 'Because "That" stands alone as the subject before "sounds", it is a demonstrative pronoun.',
      },
      {
        id: 'm02_t02_ex2',
        type: 'fill_in_blank',
        prompt: 'Choose the right form: "Please send the document to Ayesha and ______ (I / me)."',
        correctAnswer: 'me',
        acceptableAnswers: ['me'],
        hint: 'Remove "Ayesha and" mentally: "send the document to ___".',
        explanation: 'After the preposition "to", English requires the object pronoun "me".',
      },
      {
        id: 'm02_t02_ex3',
        type: 'sentence_correction',
        prompt: 'Correct the sentence: "Those notebooks on the shelf are our."',
        correctAnswer: 'Those notebooks on the shelf are ours.',
        acceptableAnswers: ['Those notebooks on the shelf are ours'],
        hint: 'Use the standalone possessive pronoun.',
        explanation: '"Ours" replaces "our notebooks" when no noun follows it.',
      },
    ],
    quiz: [
      {
        id: 'm02_t02_q1',
        question: 'In which sentence is "some" used as a PRONOUN rather than an adjective?',
        options: [
          'Would you like some tea?',
          'Some students stayed after class.',
          'We brought extra chairs, and some are still folded.',
          'I need some paper.',
        ],
        correctIndex: 2,
        explanation: 'In "some are still folded", "some" stands alone in place of "some chairs", acting as an indefinite pronoun.',
      },
      {
        id: 'm02_t02_q2',
        question: 'Which sentence uses subject and object pronouns accurately?',
        options: [
          'Her and me walked to the station.',
          'The coach picked him and I.',
          'He and I helped organize the chairs.',
          'Between you and I, the exam was fair.',
        ],
        correctIndex: 2,
        explanation: '"He and I" are both subject pronouns before the verb "helped". (After prepositions like "between", object "me" is required.)',
      },
    ],
    summary:
      'Pronouns stand in for nouns to keep sentences smooth—always verify whether the word stands alone (pronoun) or sits before a noun (determiner/adjective).',
  }),

  // 3. Verb
  buildGrammarLesson({
    id: 'en_gram_m02_t03',
    title: 'Verb',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Identify verbs as the engine of every English clause (actions, states, and links).',
      'Recognize main verbs, linking verbs, helping/auxiliary verbs, and modal verbs.',
      'Spot when the same word works as a verb vs a noun.',
    ],
    introduction:
      'If nouns are the actors on stage, verbs are the lights and movement. Without a verb, words cannot make a complete English sentence.',
    definition:
      'A verb is a word that expresses an action (run, explain), an inner state (know, prefer), an occurrence (happen, grow), or a link to a description (is, seems, becomes).',
    detailedEnglishExplanation:
      'To spot the verb in a sentence, look for what changes when you shift the sentence from Today to Yesterday ("She walks" -> "She walked"; "He is calm" -> "He was calm"). Verbs can be one word ("reads") or a verb phrase combining helping verbs plus a main verb ("has been reading", "will help", "must wait"). Many everyday English words work as both nouns and verbs depending on context ("We plan" vs "our plan"). (Deep tense formulas are taught later in Module 12.)',
    partsOfSpeechClassifications: [
      'Action Verbs (physical: write, cook | mental: think, decide)',
      'Linking & State Verbs (be, seem, feel, know, own, believe)',
      'Helping / Auxiliary Verbs (be, do, have)',
      'Modal Helping Verbs (can, could, will, would, should, must, may, might)',
    ],
    sameWordMultiFunctionExamples: [
      {
        word: 'plan',
        role: 'Verb',
        sentence: 'We plan our weekly study goals every Sunday.',
        explanation: 'Follows the subject "We" and expresses an action.',
      },
      {
        word: 'plan',
        role: 'Noun',
        sentence: 'Our study plan worked really well this week.',
        explanation: 'Follows "Our study" as the thing that worked.',
      },
      {
        word: 'call',
        role: 'Verb',
        sentence: 'Please call me when you arrive at the gate.',
        explanation: 'Expresses the action requested.',
      },
      {
        word: 'call',
        role: 'Noun',
        sentence: 'I missed an important call during class.',
        explanation: 'Follows "an important" and names the event received.',
      },
    ],
    rulesAndStructures: [
      {
        ruleTitle: 'The Time-Shift Test for Verbs',
        pattern: 'Today -> Yesterday: the word that changes form is the verb',
        explanation:
          'Nouns and adjectives stay the same when time changes, while finite verbs shift form.',
        examples: ['"The train arrives" -> "The train arrived" ("arrives" is the verb).'],
      },
      {
        ruleTitle: 'Helping + Main Verb Order',
        pattern: 'Subject + (Modal / Auxiliary) + Main Verb',
        explanation:
          'When two or three verb words appear together, the last word carries the main meaning while earlier ones show time, question, negative, or mood.',
        examples: ['She [is] [studying].', 'They [could not] [attend].'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Action verbs + "be" (am/is/are/was/were) as core verbs.',
        explanation:
          'Make sure every sentence has a clear verb—especially remembering "am/is/are" in sentences without an action ("She is ready").',
        keyRules: [
          'Add -s/-es to present verbs for "he/she/it" ("He cooks").',
          'Never skip "am/is/are" before adjectives.',
        ],
        examples: ['Ali drives to work.', 'The kitchen is clean.'],
      },
      Intermediate: {
        focus: 'Linking verbs, stative vs action verbs, and auxiliary verbs.',
        explanation:
          'Notice how sensory verbs ("look", "taste", "feel") act as linking verbs before adjectives ("The soup tastes good") rather than taking adverbs.',
        keyRules: [
          'Pair linking verbs with adjectives, not -ly adverbs ("She seems happy", not "happily").',
          'Avoid "-ing" on pure stative verbs like "know", "own", or "understand".',
        ],
        examples: [
          'The students seemed confident during the presentation.',
          'I understand your question clearly now.',
        ],
      },
      Advanced: {
        focus: 'Transitivity, verb complementation, and subtle verb nuances.',
        explanation:
          'Advanced speakers distinguish transitive vs intransitive uses ("raise" vs "rise") and recognize finite verbs vs verbals (infinitives, gerunds, participles) functioning in other roles.',
        keyRules: [
          'Notice verbs that shift meaning from stative to dynamic ("I think so" vs "I am thinking about moving").',
          'Keep subject-verb agreement precise across complex clauses.',
        ],
        examples: [
          'The committee raised several questions while costs continued to rise.',
          'Having tasted the sauce, the chef adjusted the seasoning.',
        ],
      },
    },
    examples: ['run', 'believe', 'seem', 'is working', 'should ask'],
    exampleSentences: [
      {
        english: 'The instructor explained the diagram and answered every question.',
        sentenceType: 'affirmative',
        usageContext: 'Two action verbs sharing one subject',
        highlightFocus: 'explained, answered',
        whyCorrect: 'Both words describe past actions carried out by "The instructor".',
      },
      {
        english: 'These instructions do not seem complicated at all.',
        sentenceType: 'negative',
        usageContext: 'Auxiliary "do" + linking verb "seem"',
        highlightFocus: 'do not seem',
        whyCorrect: '"Do" supports negation while "seem" links "instructions" to the adjective "complicated".',
      },
      {
        english: 'Can you watch my bag for a minute?',
        sentenceType: 'interrogative',
        usageContext: 'Modal verb + main action verb',
        highlightFocus: 'Can ... watch',
        whyCorrect: 'Modal "Can" asks about permission/ability, paired with base verb "watch".',
      },
    ],
    realLifeUsage: [
      'Giving clear step-by-step instructions or recipes using strong action verbs.',
      'Checking that every sentence you speak or write contains a clear verb.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Verb vs Noun (Same Spelling Words)',
        differenceSummary:
          'English uses many identical forms ("work", "answer", "email", "stay") as verbs when expressing actions and nouns when naming things.',
        contrastExampleA: 'Verb: "Please email the receipt today."',
        contrastExampleB: 'Noun: "I received your email this morning."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'My phone very slow today.',
        correct: 'My phone is very slow today.',
        why: 'Every English sentence needs a verb—insert the linking verb "is" before "very slow".',
      },
      {
        incorrect: 'I am knowing the answer.',
        correct: 'I know the answer.',
        why: '"Know" is a stative mental verb and is not normally used in the continuous (-ing) form.',
      },
    ],
    guidedPractice: [
      {
        id: 'm02_t03_gp1',
        instruction: 'Identify all verbs (helping + main) in this sentence.',
        prompt: 'Our team has reviewed the notes and will present them tomorrow.',
        modelAnswer: 'has reviewed (helping + main verb), will present (modal + main verb).',
      },
    ],
    interactiveExercises: [
      {
        id: 'm02_t03_ex1',
        type: 'identify_form',
        prompt: 'In "Let’s stop for a short rest", what part of speech is "stop"?',
        options: ['Noun', 'Verb', 'Adjective', 'Adverb'],
        correctAnswer: 'Verb',
        hint: '"Let’s" (= Let us) is followed by a base action word.',
        explanation: 'Here "stop" expresses an action ("Let’s stop"), whereas "rest" after "a short" is a noun.',
      },
      {
        id: 'm02_t03_ex2',
        type: 'multiple_choice',
        prompt: 'Which word is a LINKING verb connecting the subject to an adjective?',
        options: [
          'She kicked the ball.',
          'The soup smells wonderful.',
          'They built a bridge.',
          'He wrote a poem.',
        ],
        correctAnswer: 'The soup smells wonderful.',
        hint: 'Look for a verb that links the subject to how it looks, feels, or smells rather than describing an action on an object.',
        explanation: '"Smells" connects "soup" to the adjective "wonderful" (like "The soup is wonderful").',
      },
      {
        id: 'm02_t03_ex3',
        type: 'sentence_correction',
        prompt: 'Fix the stative verb mistake: "She is believing every word you say."',
        correctAnswer: 'She believes every word you say.',
        acceptableAnswers: ['She believes every word you say'],
        hint: 'Replace continuous "is believing" with simple present.',
        explanation: '"Believe" expresses a steady state of mind, not an ongoing physical action.',
      },
    ],
    quiz: [
      {
        id: 'm02_t03_q1',
        question: 'In which sentence is "visit" used as a NOUN instead of a verb?',
        options: [
          'We visit our grandparents every month.',
          'Please visit the reception desk first.',
          'Your visit made everyone smile.',
          'They might visit London next summer.',
        ],
        correctIndex: 2,
        explanation: 'In "Your visit", "visit" follows the possessive determiner "Your" and acts as the subject noun.',
      },
      {
        id: 'm02_t03_q2',
        question: 'Which sentence contains a helping verb + main verb pair?',
        options: [
          'The bus arrived early.',
          'Students must submit the form today.',
          'Coffee tastes bitter without sugar.',
          'Birds fly south.',
        ],
        correctIndex: 1,
        explanation: '"Must" is a modal helping verb supporting the main verb "submit".',
      },
    ],
    summary:
      'Verbs express actions, states, or links, and the Time-Shift Test helps you spot them reliably in any clause.',
  }),

  // 4. Adjective
  buildGrammarLesson({
    id: 'en_gram_m02_t04',
    title: 'Adjective',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Identify adjectives by checking whether they describe or specify a noun or pronoun.',
      'Place adjectives accurately before nouns and after linking verbs.',
      'Distinguish adjectives from adverbs and recognize multi-role words like "fast" and "daily".',
    ],
    introduction:
      'Without adjectives, every house, meal, and story sounds flat. Adjectives add color, size, number, feeling, and clarity to nouns.',
    definition:
      'An adjective is a word that describes, modifies, or limits a noun or pronoun by telling what kind, which one, whose, or how many.',
    detailedEnglishExplanation:
      'In English, adjectives stay completely singular—we say "red apples", NEVER "reds apples". Adjectives sit in two main spots: right before a noun ("a quiet room") or after a linking verb like be, seem, look, feel, or taste ("The room is quiet"). Watch out for words that look like adjectives or nouns depending on context: "a glass bottle" uses "glass" as a noun modifier/adjective role, while "fast" can be either an adjective ("a fast train") or an adverb ("drives fast").',
    partsOfSpeechClassifications: [
      'Descriptive Adjectives (size, color, opinion, condition: warm, honest, tiny)',
      'Quantitative & Number Adjectives (some, enough, three, several)',
      'Demonstrative, Possessive & Interrogative Determiners/Adjectives (this, my, which)',
      'Comparative & Superlative Forms (clearer, clearest; more helpful, most helpful)',
    ],
    sameWordMultiFunctionExamples: [
      {
        word: 'fast',
        role: 'Adjective',
        sentence: 'The high-speed train is very fast.',
        explanation: 'Describes the noun "train" after the linking verb "is".',
      },
      {
        word: 'fast',
        role: 'Adverb',
        sentence: 'The train travels fast between cities.',
        explanation: 'Modifies the action verb "travels" (tells how it travels).',
      },
      {
        word: 'daily',
        role: 'Adjective',
        sentence: 'She follows a daily reading habit.',
        explanation: 'Sits before and describes the noun "reading habit".',
      },
      {
        word: 'daily',
        role: 'Adverb',
        sentence: 'She practices speaking English daily.',
        explanation: 'Modifies the verb "practices" (tells how often).',
      },
    ],
    rulesAndStructures: [
      {
        ruleTitle: 'Two Core Adjective Positions',
        pattern: 'Article + Adjective + Noun | Subject + Linking Verb + Adjective',
        explanation:
          'English places descriptive adjectives BEFORE nouns, unlike some languages where adjectives follow the noun.',
        examples: ['a helpful guide (before noun)', 'The guide was helpful (after linking verb).'],
      },
      {
        ruleTitle: 'Never Pluralize Adjectives',
        pattern: 'singular or plural noun -> adjective stays unchanged',
        explanation:
          'Add -s to the noun, never to the adjective describing it.',
        examples: ['Wrong: "tall buildings -> talls buildings" | Right: "two tall buildings".'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Placing adjectives before nouns, after "be", and keeping adjectives singular.',
        explanation:
          'Always place describing words before the noun ("blue sky", not "sky blue") and never add -s to adjectives.',
        keyRules: [
          'Put adjectives before the noun ("an interesting film").',
          'Never add -s ("three new books", not "news books").',
        ],
        examples: ['We ordered hot soup.', 'These chairs are comfortable.'],
      },
      Intermediate: {
        focus: '-ing vs -ed participle adjectives and natural adjective order.',
        explanation:
          'Use -ing adjectives for the cause ("an exciting match") and -ed adjectives for how a person feels ("I felt excited"). Put opinion adjectives before physical facts ("a lovely wooden table").',
        keyRules: [
          '-ing = causes the feeling ("boring lecture"); -ed = experiences the feeling ("bored student").',
          'Opinion comes before size, age, color, and material.',
        ],
        examples: [
          'She wore a stylish green cotton jacket.',
          'The instructions were confusing, so the trainees felt confused.',
        ],
      },
      Advanced: {
        focus: 'Compound hyphenated adjectives, gradable vs extreme adjectives, and postpositive adjectives.',
        explanation:
          'Hyphenate multi-word modifiers before a noun ("a well-written report", "a ten-minute walk"—note "minute" stays singular!). Do not modify extreme adjectives ("freezing", "huge") with "very"; use "absolutely".',
        keyRules: [
          'Hyphenate compound adjectives before nouns ("a two-hour exam"), not after ("the exam lasted two hours").',
          'Pair non-gradable extreme adjectives with "absolutely/completely", not "very".',
        ],
        examples: [
          'We took a much-needed five-minute break.',
          'The view from the ridge was absolutely breathtaking.',
        ],
      },
    },
    examples: ['clear', 'friendly', 'three', 'interested vs interesting', 'well-organized'],
    exampleSentences: [
      {
        english: 'A patient mentor makes difficult topics feel manageable.',
        sentenceType: 'affirmative',
        usageContext: 'Adjectives before nouns and after linking verb "feel"',
        highlightFocus: 'patient, difficult, manageable',
        whyCorrect: '"Patient" and "difficult" describe nouns directly; "manageable" completes linking verb "feel".',
      },
      {
        english: 'The old bridge is not safe for heavy trucks.',
        sentenceType: 'negative',
        usageContext: 'Descriptive adjectives in negative statement',
        highlightFocus: 'old, safe, heavy',
        whyCorrect: 'Each adjective cleanly modifies a noun ("bridge", "trucks") without plural -s.',
      },
      {
        english: 'Was the museum tour interesting or exhausting?',
        sentenceType: 'interrogative',
        usageContext: 'Question with -ing cause adjectives',
        highlightFocus: 'interesting, exhausting',
        whyCorrect: 'Describes the effect the tour produced on visitors.',
      },
    ],
    realLifeUsage: [
      'Describing products, apartments, symptoms, or job qualities accurately.',
      'Shopping or ordering food politely ("a small warm cup", "fresh green salad").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Adjective vs Adverb (Module 02 · Topic 05)',
        differenceSummary:
          'Adjectives describe nouns and pronouns; adverbs describe verbs, adjectives, or other adverbs.',
        contrastExampleA: 'Adjective: "She gave a quick answer." (describes noun "answer")',
        contrastExampleB: 'Adverb: "She answered quickly." (describes verb "answered")',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'There are many talls trees in the park.',
        correct: 'There are many tall trees in the park.',
        why: 'Adjectives in English never take a plural -s ending.',
      },
      {
        incorrect: 'I am very boring in this long wait.',
        correct: 'I am very bored during this long wait.',
        why: 'Use -ed ("bored") for a person’s feeling; "boring" describes what causes boredom.',
      },
    ],
    guidedPractice: [
      {
        id: 'm02_t04_gp1',
        instruction: 'Find all adjectives in the sentence and state which noun each describes.',
        prompt: 'Three cheerful children carried bright umbrellas down the wet street.',
        modelAnswer: 'Three & cheerful -> children | bright -> umbrellas | wet -> street.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm02_t04_ex1',
        type: 'identify_form',
        prompt: 'In "The early bus was completely full", what part of speech is "early"?',
        options: ['Adverb', 'Adjective', 'Verb', 'Preposition'],
        correctAnswer: 'Adjective',
        hint: 'Check what word sits immediately after "early".',
        explanation: 'Here "early" sits before and describes the noun "bus", making it an adjective (unlike "He arrived early", where it is an adverb).',
      },
      {
        id: 'm02_t04_ex2',
        type: 'fill_in_blank',
        prompt: 'Choose the right form: "The directions were clear, so nobody felt ______ (confusing / confused)."',
        correctAnswer: 'confused',
        acceptableAnswers: ['confused'],
        hint: 'We are describing how people felt.',
        explanation: 'People’s feelings take the -ed adjective ("confused"), while things/situations causing confusion are "confusing".',
      },
      {
        id: 'm02_t04_ex3',
        type: 'sentence_correction',
        prompt: 'Fix the adjective mistake: "We walked across two olds wooden bridges."',
        correctAnswer: 'We walked across two old wooden bridges.',
        acceptableAnswers: ['We walked across two old wooden bridges'],
        hint: 'Adjectives never add -s.',
        explanation: 'Remove the -s from "olds"—only the noun "bridges" becomes plural.',
      },
    ],
    quiz: [
      {
        id: 'm02_t04_q1',
        question: 'In which sentence is "late" used as an ADJECTIVE?',
        options: [
          'The guests arrived late.',
          'Please do not stay up late.',
          'We took the late train home.',
          'He woke up late again.',
        ],
        correctIndex: 2,
        explanation: 'In "the late train", "late" describes the noun "train"; in all other choices it modifies a verb as an adverb.',
      },
      {
        id: 'm02_t04_q2',
        question: 'Which phrase is grammatically correct?',
        options: [
          'a three-hours workshop',
          'a three-hour workshop',
          'a workshop three-hour',
          'three-hours workshops',
        ],
        correctIndex: 1,
        explanation: 'Compound measurement adjectives before a noun stay singular ("three-hour workshop").',
      },
    ],
    summary:
      'Adjectives describe nouns and pronouns before nouns or after linking verbs, never add plural -s, and pair -ing (cause) vs -ed (feeling) forms clearly.',
  }),

  // 5. Adverb
  buildGrammarLesson({
    id: 'en_gram_m02_t05',
    title: 'Adverb',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Identify adverbs modifying verbs, adjectives, other adverbs, or entire sentences.',
      'Categorize adverbs of manner, time, place, frequency, and degree.',
      'Avoid confusing -ly adverbs with adjectives after linking verbs or irregular adverbs like "well".',
    ],
    introduction:
      'Verbs tell us what happened; adverbs tell us HOW, WHEN, WHERE, HOW OFTEN, and HOW MUCH it happened.',
    definition:
      'An adverb is a word that modifies a verb, an adjective, another adverb, or an entire clause.',
    detailedEnglishExplanation:
      'Many adverbs of manner end in -ly ("speak calmly", "write clearly"), though common adverbs do not end in -ly ("soon", "here", "always", "very", "well", "fast", "hard"). To tell whether a word is an adverb, ask: How? When? Where? How often? Or to what degree? Remember a key rule: after action verbs use an adverb ("She sings beautifully"), whereas after linking verbs like "be/seem/taste" use an adjective ("The song sounds beautiful"). Also note "hard" vs "hardly": "hard" means with strong effort ("She works hard"), while "hardly" means almost not at all ("She hardly sleeps").',
    partsOfSpeechClassifications: [
      'Adverbs of Manner — How? (carefully, fluently, well, fast)',
      'Adverbs of Time — When? (yesterday, soon, already, recently)',
      'Adverbs of Place — Where? (here, outside, upstairs, nearby)',
      'Adverbs of Frequency — How often? (always, usually, sometimes, rarely, never)',
      'Adverbs of Degree & Sentence Adverbs — How much / Speaker attitude (very, quite, extremely, fortunately)',
    ],
    sameWordMultiFunctionExamples: [
      {
        word: 'well',
        role: 'Adverb',
        sentence: 'Tariq speaks and writes English very well.',
        explanation: 'Modifies the action verbs "speaks" and "writes" (the adverb partner of "good").',
      },
      {
        word: 'well',
        role: 'Adjective',
        sentence: 'I am feeling much better and completely well today.',
        explanation: 'Describes health of the subject after the linking verb.',
      },
      {
        word: 'hard',
        role: 'Adverb',
        sentence: 'Every student practiced hard before the oral exam.',
        explanation: 'Modifies the verb "practiced" (tells how much effort).',
      },
      {
        word: 'hard',
        role: 'Adjective',
        sentence: 'That was a hard question on the final page.',
        explanation: 'Modifies the noun "question" (meaning difficult).',
      },
    ],
    rulesAndStructures: [
      {
        ruleTitle: 'Good vs Well Rule',
        pattern: 'good = Adjective (describes noun) | well = Adverb (describes verb)',
        explanation:
          'Say "a good speaker" (noun) vs "speaks well" (verb).',
        examples: ['Right: "She did well on the test."', 'Wrong: "She did good on the test" (informal/non-standard).'],
      },
      {
        ruleTitle: 'Frequency Adverb Placement',
        pattern: 'Subject + Frequency + Main Verb | Subject + "be"/Modal + Frequency',
        explanation:
          'Put "always, often, rarely, never" right before main verbs, or right after "am/is/are/was/were" and first helping verbs.',
        examples: ['He always checks his notes.', 'They are rarely late.'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Common manner (-ly), time, place, and frequency adverbs + "good vs well".',
        explanation:
          'Add -ly to many adjectives to describe actions ("slow -> slowly"), and remember "well" goes with verbs.',
        keyRules: [
          'Use "well" for actions ("cooks well"), "good" for nouns ("good cook").',
          'Put time words like "yesterday" and "today" at the end or start.',
        ],
        examples: ['Please speak slowly.', 'I always brush my teeth before bed.'],
      },
      Intermediate: {
        focus: 'Tricky pairs (hard/hardly, late/lately), degree adverbs (very/quite/too), and order.',
        explanation:
          'Do not confuse "lately" (recently) with "late" (not on time), or "hardly" (almost never) with "hard" (with great effort).',
        keyRules: [
          '"Too" means excessive/problematic ("too hot to drink"), whereas "very" just means a high amount ("very hot").',
          'When combining Manner + Place + Time at the end, order them M -> P -> T.',
        ],
        examples: [
          'She spoke clearly in the hall this morning.',
          'Have you spoken with your advisor lately?',
        ],
      },
      Advanced: {
        focus: 'Sentence-modifying stance adverbs ("fortunately", "interestingly") and negative inversion.',
        explanation:
          'Sentence adverbs comment on an entire clause ("Realistically, we need two more days"). Putting negative adverbs ("Seldom", "Rarely", "Not only") first triggers formal inversion.',
        keyRules: [
          'Separate sentence adverbs at the beginning with a comma ("Honestly, I expected a shorter delay").',
          'Avoid dangling adverbs and keep "only" right before the word it limits.',
        ],
        examples: [
          'Fortunately, the backup system restored all files immediately.',
          'Seldom have analysts observed such rapid adoption.',
        ],
      },
    },
    examples: ['carefully', 'already', 'outside', 'usually', 'extremely', 'well'],
    exampleSentences: [
      {
        english: 'The nurse explained the dosage very patiently to the family.',
        sentenceType: 'affirmative',
        usageContext: 'Degree adverb modifying manner adverb modifying verb',
        highlightFocus: 'very (degree) + patiently (manner)',
        whyCorrect: '"Patiently" describes how the nurse explained; "very" intensifies "patiently".',
      },
      {
        english: 'I have never visited a quieter village than this one.',
        sentenceType: 'negative',
        usageContext: 'Frequency adverb between auxiliary and past participle',
        highlightFocus: 'never',
        whyCorrect: 'Sits cleanly between helping verb "have" and main verb "visited".',
      },
      {
        english: 'Did they arrive safely at the airport?',
        sentenceType: 'interrogative',
        usageContext: 'Manner adverb modifying action verb in a question',
        highlightFocus: 'safely',
        whyCorrect: 'Describes the action "arrive" (how they arrived), not a noun.',
      },
    ],
    realLifeUsage: [
      'Asking people politely to speak more slowly or clearly during phone calls.',
      'Describing daily routines accurately using frequency adverbs.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Hard vs Hardly',
        differenceSummary:
          '"Hard" = with strong effort or solid; "hardly" = almost not / scarcely.',
        contrastExampleA: '"He studied hard all week." (intense effort)',
        contrastExampleB: '"He hardly studied all week." (almost zero studying)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'She speaks English very good.',
        correct: 'She speaks English very well.',
        why: 'Use the adverb "well" to describe the verb "speaks", not the adjective "good".',
      },
      {
        incorrect: 'Always I drink tea in the morning.',
        correct: 'I always drink tea in the morning.',
        why: 'Frequency adverbs like "always" go between subject and main verb, not before the subject.',
      },
    ],
    guidedPractice: [
      {
        id: 'm02_t05_gp1',
        instruction: 'Identify every adverb and state what word it modifies.',
        prompt: 'Yesterday, our driver politely waited outside.',
        modelAnswer: 'Yesterday (modifies clause/waited), politely (modifies waited), outside (modifies waited).',
      },
    ],
    interactiveExercises: [
      {
        id: 'm02_t05_ex1',
        type: 'fill_in_blank',
        prompt: 'Choose the right word: "You handled that customer complaint really ______ (good / well)."',
        correctAnswer: 'well',
        acceptableAnswers: ['well'],
        hint: 'We are describing the verb "handled".',
        explanation: 'Actions ("handled") take the adverb "well", not the adjective "good".',
      },
      {
        id: 'm02_t05_ex2',
        type: 'identify_form',
        prompt: 'In "This mango is surprisingly sweet", what word does the adverb "surprisingly" modify?',
        options: ['This', 'mango', 'is', 'sweet'],
        correctAnswer: 'sweet',
        hint: 'Ask "Surprisingly what?"',
        explanation: '"Surprisingly" intensifies the adjective "sweet"—adverbs modify verbs, adjectives, or other adverbs.',
      },
      {
        id: 'm02_t05_ex3',
        type: 'sentence_correction',
        prompt: 'Fix the adverb error: "Look at the sky—the stars shine brightful and clear."',
        correctAnswer: 'Look at the sky—the stars shine brightly and clearly.',
        acceptableAnswers: [
          'The stars shine brightly and clearly.',
          'Look at the sky—the stars shine brightly and clearly',
        ],
        hint: 'Use proper -ly manner adverbs after the action verb "shine".',
        explanation: '"Brightful" is not an English word; use "brightly and clearly" to modify how the stars shine.',
      },
    ],
    quiz: [
      {
        id: 'm02_t05_q1',
        question: 'Which sentence uses "friendly" correctly? (Careful: words ending in -ly are NOT always adverbs!)',
        options: [
          'She smiled friendly at us.',
          'He spoke friendly to the guest.',
          'Our new neighbor is a very friendly person.',
          'They answered friendly.',
        ],
        correctIndex: 2,
        explanation: '"Friendly" is an adjective ending in -ly (meaning kind/warm). For a verb, say "spoke in a friendly way".',
      },
      {
        id: 'm02_t05_q2',
        question: 'What does "She hardly had time for lunch" mean?',
        options: [
          'She had plenty of relaxed time for lunch.',
          'She had almost no time for lunch.',
          'She ate very hard food for lunch.',
          'She always eats lunch.',
        ],
        correctIndex: 1,
        explanation: '"Hardly" is an adverb of degree meaning "almost not at all".',
      },
    ],
    summary:
      'Adverbs describe how, when, where, how often, or how intensely—modifying verbs, adjectives, and other adverbs.',
  }),

  // 6. Preposition
  buildGrammarLesson({
    id: 'en_gram_m02_t06',
    title: 'Preposition',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Understand prepositions as linkers that show time, place, direction, and logical connections.',
      'Always pair prepositions with an object (noun, pronoun, or -ing gerund).',
      'Distinguish prepositions from adverbs and conjunctions using the object test.',
    ],
    introduction:
      'Tiny words like "in", "on", "at", "by", and "through" carry huge meaning—changing "in the box", "on the box", or "behind the box" changes the whole picture.',
    definition:
      'A preposition is a connecting word placed before a noun, pronoun, or gerund to show relationships of time, place, direction, cause, or method.',
    detailedEnglishExplanation:
      'Every preposition needs a partner noun or pronoun called its object ("at the station", "after lunch", "for them", "without checking"). Together they form a prepositional phrase. How do you tell a preposition apart from an adverb when the same word appears ("in", "on", "before", "outside")? Check what follows: if a noun/pronoun follows as its object ("Walk inside the hall"), it is a preposition; if the word stands alone modifying the verb ("Please step inside"), it is an adverb!',
    partsOfSpeechClassifications: [
      'Prepositions of Place / Position (in, on, at, under, between, behind)',
      'Prepositions of Time (at 5 PM, on Monday, in July, since, for, during)',
      'Prepositions of Direction / Movement (to, into, across, toward, through)',
      'Instrument, Agent & Abstract Prepositions (by, with, about, despite, because of)',
    ],
    sameWordMultiFunctionExamples: [
      {
        word: 'before',
        role: 'Preposition',
        sentence: 'Finish your revision before the exam.',
        explanation: 'Followed directly by a noun phrase ("the exam"), with no verb.',
      },
      {
        word: 'before',
        role: 'Conjunction',
        sentence: 'Finish your revision before the exam begins.',
        explanation: 'Connects to a full clause with a subject and verb ("the exam begins").',
      },
      {
        word: 'outside',
        role: 'Preposition',
        sentence: 'Wait outside the main gate.',
        explanation: 'Takes the noun phrase "the main gate" as its object.',
      },
      {
        word: 'outside',
        role: 'Adverb',
        sentence: 'The children are playing outside.',
        explanation: 'Has no noun object after it; simply tells where they are playing.',
      },
    ],
    rulesAndStructures: [
      {
        ruleTitle: 'Core Time & Place Triangle (at / on / in)',
        pattern: 'AT = exact point/time | ON = surface/day/date | IN = enclosed space/month/year',
        explanation:
          'Zoom from narrowest ("at 7:30", "at the door") to flat surfaces/days ("on the desk", "on Friday") to larger areas/periods ("in the room", "in 2026").',
        examples: ['at noon, at the corner', 'on May 12, on the shelf', 'in summer, in Islamabad'],
      },
      {
        ruleTitle: 'Verb After a Preposition Takes -ing',
        pattern: 'Preposition + Verb-ing (Gerund)',
        explanation:
          'Because prepositions require a noun-like object, use the -ing form rather than a base or to-infinitive after prepositions.',
        examples: ['Good at speaking', 'Before leaving the room', 'Thank you for helping'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Mastering basic location and time prepositions (in, on, at, under, next to, to, from).',
        explanation:
          'Remember: exact clock times take "at", days/dates take "on", and months/years/cities take "in".',
        keyRules: [
          'AT 6 PM · ON Monday · IN August.',
          'Say "arrive at the station / arrive in London" (not "arrive to").',
        ],
        examples: ['My keys are on the table.', 'Class begins at 9 AM on Wednesday.'],
      },
      Intermediate: {
        focus: 'Preposition + gerund (-ing) and common verb-preposition pairs.',
        explanation:
          'Many English verbs require a fixed preposition ("depend on", "interested in", "apologize for", "listen to") while some verbs take NO preposition ("discuss", "enter", "marry").',
        keyRules: [
          'Always use -ing after "by, for, without, after, before, instead of".',
          'Do NOT add "about" after "discuss" ("discuss the issue", not "discuss about the issue").',
        ],
        examples: [
          'She improved her fluency by practicing every day.',
          'They apologized for arriving late.',
        ],
      },
      Advanced: {
        focus: 'Complex prepositions ("in spite of", "on behalf of") and preposition vs particle awareness.',
        explanation:
          'In formal prose, distinguish prepositions ("despite the rain") from conjunctions ("although it rained") so clauses remain grammatically sound.',
        keyRules: [
          'Never write "despite of"—use "despite" alone or "in spite of".',
          'Use "during + noun" ("during the lecture") vs "while + clause" ("while the teacher spoke").',
        ],
        examples: [
          'Despite initial delays, the team launched on schedule.',
          'We took careful notes during the seminar.',
        ],
      },
    },
    examples: ['at noon', 'on Friday', 'in Karachi', 'interested in learning', 'despite the rain'],
    exampleSentences: [
      {
        english: 'We met at the cafe on Oak Street in the afternoon.',
        sentenceType: 'affirmative',
        usageContext: 'Using at (exact spot), on (street), and in (part of day)',
        highlightFocus: 'at, on, in',
        whyCorrect: 'Applies English spatial and time preposition logic cleanly.',
      },
      {
        english: 'He left without saying goodbye to anyone.',
        sentenceType: 'negative',
        usageContext: 'Preposition "without" + -ing gerund',
        highlightFocus: 'without saying',
        whyCorrect: '"Saying" serves as the noun object of preposition "without".',
      },
      {
        english: 'Which platform does the express train depart from?',
        sentenceType: 'interrogative',
        usageContext: 'Natural spoken preposition in WH-question',
        highlightFocus: 'from',
        whyCorrect: 'Natural English places "from" at the end of conversational questions ("from which platform" in very formal writing).',
      },
    ],
    realLifeUsage: [
      'Giving clear meeting points ("at the main gate on 5th Avenue").',
      'Explaining schedules ("on Tuesday morning at 10:30").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Preposition vs Conjunction',
        differenceSummary:
          'A preposition takes a noun/pronoun/-ing object; a conjunction connects a full clause with subject + verb.',
        contrastExampleA: 'Preposition: "After the storm, the sky cleared."',
        contrastExampleB: 'Conjunction: "After the storm ended, the sky cleared."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'We discussed about the exam in Monday.',
        correct: 'We discussed the exam on Monday.',
        why: '"Discuss" takes no preposition ("discuss something"), and days take "on", not "in".',
      },
      {
        incorrect: 'Thank you for help me with my bag.',
        correct: 'Thank you for helping me with my bag.',
        why: 'After a preposition like "for", a verb must take the -ing gerund form.',
      },
    ],
    guidedPractice: [
      {
        id: 'm02_t06_gp1',
        instruction: 'Decide whether "before" is a preposition or conjunction in each sentence.',
        prompt: 'A: Wash your hands before dinner. | B: Wash your hands before we eat dinner.',
        modelAnswer: 'A: Preposition (followed by noun "dinner"). | B: Conjunction (followed by clause "we eat dinner").',
      },
    ],
    interactiveExercises: [
      {
        id: 'm02_t06_ex1',
        type: 'fill_in_blank',
        prompt: 'Fill in the right preposition: "Our online workshop starts ______ 9:30 AM ______ Friday."',
        correctAnswer: 'at, on',
        acceptableAnswers: ['at / on', 'at on'],
        hint: 'Clock times use "at"; days of the week use "on".',
        explanation: 'Say "at 9:30 AM" (exact time) and "on Friday" (specific day).',
      },
      {
        id: 'm02_t06_ex2',
        type: 'identify_form',
        prompt: 'In "Please step outside for fresh air", what part of speech is "outside"?',
        options: ['Preposition', 'Adverb', 'Conjunction', 'Pronoun'],
        correctAnswer: 'Adverb',
        hint: 'Look right after "outside": is "for fresh air" its object, or does "outside" stand alone telling where to step?',
        explanation: '"Outside" has no noun object here ("for" begins its own phrase), so "outside" acts as an adverb of place.',
      },
      {
        id: 'm02_t06_ex3',
        type: 'sentence_correction',
        prompt: 'Fix the preposition error: "Despite of the rain, everyone arrived at the wedding."',
        correctAnswer: 'Despite the rain, everyone arrived at the wedding.',
        acceptableAnswers: [
          'Despite the rain, everyone arrived at the wedding',
          'In spite of the rain, everyone arrived at the wedding.',
        ],
        hint: 'Remove "of" after "Despite" (or switch to "In spite of").',
        explanation: '"Despite" never takes "of". Either use "Despite the rain" or "In spite of the rain".',
      },
    ],
    quiz: [
      {
        id: 'm02_t06_q1',
        question: 'Which sentence correctly puts a verb after a preposition?',
        options: [
          'She is excited about to travel abroad.',
          'She is excited about travel abroad.',
          'She is excited about traveling abroad.',
          'She is excited about traveled abroad.',
        ],
        correctIndex: 2,
        explanation: 'Prepositions ("about") always take the -ing gerund form ("traveling") when followed by a verb.',
      },
      {
        id: 'm02_t06_q2',
        question: 'In which sentence is "after" acting as a PREPOSITION?',
        options: [
          'After we finished dinner, we walked.',
          'We walked after dinner.',
          'Soon after, the lights went out.',
          'He arrived shortly after.',
        ],
        correctIndex: 1,
        explanation: 'In "after dinner", "after" takes the single noun object "dinner".',
      },
    ],
    summary:
      'Prepositions link a noun, pronoun, or -ing gerund to show time, place, direction, or logical relationships.',
  }),

  // 7. Conjunction
  buildGrammarLesson({
    id: 'en_gram_m02_t07',
    title: 'Conjunction',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Use conjunctions cleanly to connect words, phrases, and clauses.',
      'Distinguish coordinating (FANBOYS), subordinating (because, although, when), and correlative (both...and, either...or) conjunctions.',
      'Avoid classic English conjunction errors like combining "Although" and "but" together.',
    ],
    introduction:
      'Short choppy sentences sound robotic. Conjunctions are the bridges that join ideas together and show whether they agree, contrast, or explain cause and effect.',
    definition:
      'A conjunction is a joining word or pair of words that connects words, phrases, or clauses and shows their logical relationship.',
    detailedEnglishExplanation:
      'Conjunctions come in three families: (1) Coordinating conjunctions (for, and, nor, but, or, yet, so — FANBOYS) join equal parts ("tea and coffee", "I studied, so I felt ready"); (2) Subordinating conjunctions (because, although, since, if, when, while, unless) link a dependent reason/time/condition clause to a main clause; (3) Correlative pairs work as teams ("either...or", "neither...nor", "not only...but also"). One rule saves learners from a very common slip: use EITHER "although" OR "but"—never both in the same sentence!',
    partsOfSpeechClassifications: [
      'Coordinating Conjunctions — FANBOYS (for, and, nor, but, or, yet, so)',
      'Subordinating Conjunctions (because, although, even though, if, unless, when, while, until)',
      'Correlative Conjunction Pairs (both...and, either...or, neither...nor, not only...but also)',
    ],
    sameWordMultiFunctionExamples: [
      {
        word: 'for',
        role: 'Preposition',
        sentence: 'I bought fresh flowers for my mother.',
        explanation: 'Takes the noun phrase "my mother" as its object.',
      },
      {
        word: 'for',
        role: 'Conjunction (formal)',
        sentence: 'We hurried inside, for a storm was approaching.',
        explanation: 'Connects two full clauses (meaning "because").',
      },
      {
        word: 'since',
        role: 'Conjunction',
        sentence: 'Since you already know the neighborhood, please lead the way.',
        explanation: 'Introduces a full reason clause ("you already know...").',
      },
      {
        word: 'since',
        role: 'Preposition',
        sentence: 'We have lived in this apartment since 2022.',
        explanation: 'Followed by a single time noun ("2022").',
      },
    ],
    rulesAndStructures: [
      {
        ruleTitle: 'One Connector Per Pair of Clauses',
        pattern: 'Although [Clause 1], [Clause 2]  OR  [Clause 1], but [Clause 2]',
        explanation:
          'English uses only one contrast conjunction between two clauses—never stack "Although... but..." or "Because... so...".',
        examples: [
          'Wrong: "Although it was cold, but we walked."',
          'Right: "Although it was cold, we walked."',
        ],
      },
      {
        ruleTitle: 'Comma Rule with FANBOYS & Subordinators',
        pattern: '[Clause 1], + FANBOYS + [Clause 2] | Subordinator [Clause 1], [Clause 2]',
        explanation:
          'Put a comma before a FANBOYS conjunction joining two full sentences, and after a dependent clause when it comes first.',
        examples: ['I called twice, so she texted back.', 'When I called, she texted back.'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Core connectors: and, but, or, so, because, when.',
        explanation:
          'Connect short ideas naturally: "and" adds, "but" contrasts, "so" gives a result, and "because" gives a reason.',
        keyRules: [
          'Use "because" for reason ("I stayed home because I was sick").',
          'Use "so" for result ("I was sick, so I stayed home").',
        ],
        examples: ['I like tea, but my brother prefers coffee.', 'We smiled because we passed!'],
      },
      Intermediate: {
        focus: 'Although/even though vs despite, unless, and avoiding double connectors.',
        explanation:
          'Remember that "although/though" takes a full clause (subject + verb), whereas "despite/in spite of" takes a noun or -ing form.',
        keyRules: [
          'Never pair "although" with "but", or "because" with "so".',
          '"Unless" already means "if not" ("Unless you hurry..." = "If you don’t hurry...").',
        ],
        examples: [
          'Although the instructions were brief, everyone understood them.',
          'You will miss the bus unless you leave right now.',
        ],
      },
      Advanced: {
        focus: 'Parallelism in correlative pairs and distinguishing conjunctions from conjunctive adverbs.',
        explanation:
          'Words like "however", "therefore", and "moreover" are conjunctive adverbs, NOT conjunctions—join clauses before them with a semicolon or period, never a mere comma.',
        keyRules: [
          'Keep grammatical forms parallel around "both...and" and "not only...but also".',
          'Use "; however," between independent clauses, not ", however,".',
        ],
        examples: [
          'The workshop was both informative and engaging.',
          'Sales rose in Q1; however, shipping expenses increased slightly.',
        ],
      },
    },
    examples: ['and, but, or, so', 'because, although, if, unless', 'either...or, not only...but also'],
    exampleSentences: [
      {
        english: 'Although the traffic was heavy, we reached the clinic before ten.',
        sentenceType: 'affirmative',
        usageContext: 'Subordinating contrast clause without "but"',
        highlightFocus: 'Although ..., we reached',
        whyCorrect: 'Uses one clear contrast conjunction ("Although") plus comma before the main clause.',
      },
      {
        english: 'Neither the manager nor the assistants were told about the change.',
        sentenceType: 'negative',
        usageContext: 'Correlative conjunction pair expressing dual negative',
        highlightFocus: 'Neither ... nor',
        whyCorrect: 'Pairs "Neither" with "nor" cleanly without adding "not" to the verb.',
      },
      {
        english: 'Would you prefer to meet online or in person?',
        sentenceType: 'interrogative',
        usageContext: 'Coordinating conjunction joining two choices',
        highlightFocus: 'or',
        whyCorrect: 'Connects two parallel prepositional phrases ("online" / "in person").',
      },
    ],
    realLifeUsage: [
      'Explaining reasons and solutions clearly in customer support or workplace chats.',
      'Connecting spoken ideas smoothly instead of pausing awkwardly after every 4-word sentence.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Because (Reason) vs So (Result)',
        differenceSummary:
          '"Because" introduces WHY something happened; "so" introduces WHAT HAPPENED AS A RESULT.',
        contrastExampleA: '"I took an umbrella because it was raining."',
        contrastExampleB: '"It was raining, so I took an umbrella."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Although he was tired, but he finished the project.',
        correct: 'Although he was tired, he finished the project.',
        why: 'Never use "although" and "but" together for the same contrast—keep one connector.',
      },
      {
        incorrect: 'Because I forgot my wallet, so I walked home.',
        correct: 'Because I forgot my wallet, I walked home.',
        why: 'Drop "so" when the sentence already begins with "Because".',
      },
    ],
    guidedPractice: [
      {
        id: 'm02_t07_gp1',
        instruction: 'Join these two sentences once using "because" and once using "so".',
        prompt: 'The train was canceled. We took a taxi.',
        modelAnswer: 'We took a taxi because the train was canceled. / The train was canceled, so we took a taxi.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm02_t07_ex1',
        type: 'sentence_correction',
        prompt: 'Fix the double-conjunction error: "Although the test was tricky, yet Nadia scored high."',
        correctAnswer: 'Although the test was tricky, Nadia scored high.',
        acceptableAnswers: [
          'Although the test was tricky, Nadia scored high',
          'The test was tricky, yet Nadia scored high.',
        ],
        hint: 'Remove either "Although" or "yet" so only one contrast connector remains.',
        explanation: 'English allows only one conjunction to connect two clauses.',
      },
      {
        id: 'm02_t07_ex2',
        type: 'fill_in_blank',
        prompt: 'Complete the correlative pair: "She speaks not only Urdu ______ fluent Arabic."',
        correctAnswer: 'but also',
        acceptableAnswers: ['but also'],
        hint: 'Pair "not only" with its matching two-word partner.',
        explanation: 'Correlative "not only" pairs with "but also".',
      },
      {
        id: 'm02_t07_ex3',
        type: 'identify_form',
        prompt: 'In "Please wait until the green light turns on", what part of speech is "until"?',
        options: ['Preposition', 'Subordinating Conjunction', 'Adverb', 'Interjection'],
        correctAnswer: 'Subordinating Conjunction',
        hint: 'Check what follows "until": a single noun or a subject + verb clause?',
        explanation: 'Because "the green light turns on" is a full clause (subject + verb), "until" is a subordinating conjunction.',
      },
    ],
    quiz: [
      {
        id: 'm02_t07_q1',
        question: 'Which sentence joins two clauses accurately?',
        options: [
          'Because it rained, so the picnic moved indoors.',
          'Although it rained, but we enjoyed the afternoon.',
          'It rained, so the picnic moved indoors.',
          'Unless you don’t hurry, you will miss the train.',
        ],
        correctIndex: 2,
        explanation: '"It rained, so the picnic moved indoors." uses one clean coordinating conjunction ("so") with a comma.',
      },
      {
        id: 'm02_t07_q2',
        question: 'In which sentence is "for" acting as a CONJUNCTION?',
        options: [
          'This gift is for you.',
          'We waited for twenty minutes.',
          'She smiled warmly, for she recognized her old friend.',
          'Ask for the manager.',
        ],
        correctIndex: 2,
        explanation: 'Here "for" joins two full clauses with the formal meaning of "because".',
      },
    ],
    summary:
      'Conjunctions connect words, phrases, and clauses cleanly—remember to use only one connector between two clauses.',
  }),

  // 8. Interjection
  buildGrammarLesson({
    id: 'en_gram_m02_t08',
    title: 'Interjection',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 10,
    learningObjectives: [
      'Recognize interjections as brief expressions of emotion, surprise, reaction, or hesitation.',
      'Punctuate mild interjections with a comma (,) and strong ones with an exclamation mark (!).',
      'Choose natural interjections for friendly conversation while avoiding them in formal writing.',
    ],
    introduction:
      'Before we even form a full sentence, human reaction slips out in a single word: "Oh!", "Wow!", "Ouch!", or "Well, let’s check." Those quick reaction words are interjections.',
    definition:
      'An interjection is a word or short phrase used to express sudden emotion, surprise, greeting, hesitation, or attention, standing grammatically independent of the rest of the sentence.',
    detailedEnglishExplanation:
      'Unlike nouns, verbs, or conjunctions, an interjection has NO grammatical connection to the subject or predicate around it—you can remove it and the main sentence stays grammatically complete ("Well, I understand" -> "I understand"). Punctuate strong emotion with an exclamation mark ("Wow! That painting is incredible.") and gentle reactions or conversational openers with a comma ("Oh, I didn’t notice that."). Words like "well", "great", and "hey" can function as interjections when expressing reaction, even though "well" is usually an adverb and "great" is usually an adjective.',
    partsOfSpeechClassifications: [
      'Joy & Excitement (Hurray!, Awesome!, Yay!, Great!)',
      'Surprise & Realization (Wow!, Oh!, Really!, Goodness!)',
      'Pain, Disappointment & Relief (Ouch!, Oops!, Alas!, Phew!)',
      'Greeting, Attention & Hesitation (Hello!, Hey!, Excuse me!, Well, Hmm, Um)',
    ],
    sameWordMultiFunctionExamples: [
      {
        word: 'well',
        role: 'Interjection',
        sentence: 'Well, let’s try a different example together.',
        explanation: 'Starts the sentence as a conversational pause/reaction, set off by a comma.',
      },
      {
        word: 'well',
        role: 'Adverb',
        sentence: 'You explained that rule really well.',
        explanation: 'Modifies the verb "explained" inside the grammar of the clause.',
      },
      {
        word: 'great',
        role: 'Interjection',
        sentence: 'Great! See you at five o’clock.',
        explanation: 'Stands independently to show agreement and enthusiasm.',
      },
      {
        word: 'great',
        role: 'Adjective',
        sentence: 'That was a great presentation.',
        explanation: 'Modifies the noun "presentation".',
      },
    ],
    rulesAndStructures: [
      {
        ruleTitle: 'Punctuating Mild vs Strong Interjections',
        pattern: 'Strong emotion: Interjection! + New sentence | Mild emotion: Interjection, + clause',
        explanation:
          'Use an exclamation mark for sharp feelings (and start the next word with a capital letter), or a comma for mild conversational openers.',
        examples: ['Ouch! That pan is still hot.', 'Oh, I forgot my umbrella.'],
      },
      {
        ruleTitle: 'Register Rule',
        pattern: 'Everyday conversation / stories = Natural | Formal essays / business reports = Avoid',
        explanation:
          'Interjections make spoken English sound warm and human, but formal reports replace them with measured prose.',
        examples: ['Spoken: "Phew! We finished on time."', 'Formal: "Fortunately, the team met the deadline."'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Everyday greetings, apologies, and basic reaction words.',
        explanation:
          'Learn natural everyday reactions ("Oh, I see!", "Oops, sorry!", "Great!") to sound friendlier in conversation.',
        keyRules: [
          'Put a comma after mild openers like "Well," and "Oh,".',
          'Use "!" after sharp exclamations like "Ouch!" or "Watch out!".',
        ],
        examples: ['Hello! How are you today?', 'Oops, I dropped my pen.'],
      },
      Intermediate: {
        focus: 'Natural conversational fillers ("Well,", "Actually,", "Let’s see,") and punctuation accuracy.',
        explanation:
          'Using polite conversation starters ("Well, I think...", "Oh, really?") buys thinking time smoothly without awkward silence.',
        keyRules: [
          'Do not overuse "um" or "uh"—replace with brief silent pauses or "Well,".',
          'Never drop interjections inside formal job applications or essays.',
        ],
        examples: [
          'Phew! The train waited an extra minute.',
          'Well, that depends on tomorrow’s schedule.',
        ],
      },
      Advanced: {
        focus: 'Dialogue realism in creative writing and pragmatic tone in spoken discourse.',
        explanation:
          'Skilled speakers recognize how pragmatic markers ("Look,", "Honestly,", "Right,") soften disagreement or signal a topic shift smoothly.',
        keyRules: [
          'Avoid multiple exclamation marks ("Wow!!!") in professional or published writing.',
          'Use interjections intentionally inside quoted speech to convey character voice.',
        ],
        examples: [
          '"Ah, now the timeline makes complete sense," the architect remarked.',
          'Right, shall we move to the next agenda item?',
        ],
      },
    },
    examples: ['Wow!', 'Oh, really?', 'Ouch!', 'Phew!', 'Well, let’s check.', 'Oops!'],
    exampleSentences: [
      {
        english: 'Wow! Your English pronunciation has improved so much!',
        sentenceType: 'exclamatory',
        usageContext: 'Strong positive surprise',
        highlightFocus: 'Wow!',
        whyCorrect: 'Strong interjection followed by "!" before a capitalized full sentence.',
      },
      {
        english: 'Oh, I didn’t realize the museum closed early today.',
        sentenceType: 'negative',
        usageContext: 'Mild realization',
        highlightFocus: 'Oh,',
        whyCorrect: 'Mild interjection separated cleanly from the negative clause with a comma.',
      },
      {
        english: 'Excuse me! Could you tell me if this seat is taken?',
        sentenceType: 'interrogative',
        usageContext: 'Polite attention-getting interjection before a question',
        highlightFocus: 'Excuse me!',
        whyCorrect: 'Polite conversational opener before a direct question.',
      },
    ],
    realLifeUsage: [
      'Reacting warmly in English voice rooms and conversations ("Oh, nice!", "Really?", "Phew!").',
      'Getting someone’s attention politely ("Excuse me,").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Interjection vs Adverb',
        differenceSummary:
          'An adverb modifies a verb/adjective inside the sentence; an interjection sits outside grammar to express reaction.',
        contrastExampleA: 'Interjection: "Well, I agree with your point."',
        contrastExampleB: 'Adverb: "She played the piano very well."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Oh! thank you for the reminder.',
        correct: 'Oh, thank you for the reminder. / Oh! Thank you for the reminder.',
        why: 'After an exclamation mark (!), capitalize the next word; if staying lowercase, use a comma (,).',
      },
      {
        incorrect: 'Wow!!! Our quarterly report shows amazing profits!!! (in a formal report)',
        correct: 'Our quarterly report shows strong profit growth.',
        why: 'Avoid interjections and triple exclamation marks in formal business or academic writing.',
      },
    ],
    guidedPractice: [
      {
        id: 'm02_t08_gp1',
        instruction: 'Choose an appropriate interjection and punctuate the sentence cleanly.',
        prompt: '______ that hot pan burned my finger',
        modelAnswer: 'Ouch! That hot pan burned my finger.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm02_t08_ex1',
        type: 'identify_form',
        prompt: 'In "Well, we can review the rules tomorrow", what part of speech is "Well"?',
        options: ['Noun', 'Adverb', 'Interjection', 'Adjective'],
        correctAnswer: 'Interjection',
        hint: 'Does "Well" describe how we review, or open the sentence as a conversational pause?',
        explanation: 'At the start with a comma ("Well,"), it stands outside the clause as a conversational interjection.',
      },
      {
        id: 'm02_t08_ex2',
        type: 'multiple_choice',
        prompt: 'Which sentence is punctuated correctly?',
        options: [
          'Ouch! that hurt my knee.',
          'Ouch, that hurt my knee!',
          'Wow! I can hardly believe it.',
          'Hey, Can you pass the salt.',
        ],
        correctAnswer: 'Wow! I can hardly believe it.',
        hint: 'Check capitalization after "!" and commas.',
        explanation: '"Wow!" ends with an exclamation mark, followed by a capital "I" and a complete sentence.',
      },
      {
        id: 'm02_t08_ex3',
        type: 'fill_in_blank',
        prompt: 'Add a natural interjection showing relief: "______, the rain stopped just before our walk!"',
        correctAnswer: 'Phew',
        acceptableAnswers: ['Phew', 'Great', 'Awesome', 'Thank goodness'],
        hint: 'Think of the short word people say when a worry passes.',
        explanation: '"Phew" naturally expresses sudden relief.',
      },
    ],
    quiz: [
      {
        id: 'm02_t08_q1',
        question: 'Which statement is true about interjections?',
        options: [
          'They must always agree with the subject verb.',
          'They stand grammatically independent from the rest of the sentence.',
          'They are required in formal academic essays.',
          'They always appear at the end of a clause.',
        ],
        correctIndex: 1,
        explanation: 'Interjections express emotion or reaction outside the core grammar of a sentence and are mainly used in speech or informal writing.',
      },
      {
        id: 'm02_t08_q2',
        question: 'In which sentence is "Hey" used as an INTERJECTION?',
        options: [
          'Farmers store dry hay for winter.',
          'Hey! You left your umbrella on the chair.',
          'They walked across the quiet street.',
          'She spoke calmly.',
        ],
        correctIndex: 1,
        explanation: '"Hey!" is a spoken attention-getting interjection.',
      },
    ],
    summary:
      'Interjections express quick emotions, greetings, and pauses independently of sentence grammar—comma for mild tone, exclamation mark for strong emotion.',
  }),
];
