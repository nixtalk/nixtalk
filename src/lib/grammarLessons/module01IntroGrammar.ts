import { AcademyLessonContentSchema } from '../../types/englishAcademy';
import { buildGrammarLesson } from './lessonBuilder';

export const MODULE_01_LESSONS: AcademyLessonContentSchema[] = [
  // 1. What is Grammar?
  buildGrammarLesson({
    id: 'en_gram_m01_t01',
    title: 'What is Grammar?',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 12,
    learningObjectives: [
      'Understand grammar as a practical communication system rather than dry memorization.',
      'Recognize how word order and word endings change sentence meaning.',
      'See how grammar supports clear speaking, listening, reading, and writing.',
    ],
    introduction:
      'Think of vocabulary as the bricks of a house and grammar as the design that holds those bricks together. Without grammar, words sit in a pile; with grammar, people immediately understand what you mean.',
    definition:
      'Grammar is the system of rules and patterns that organizes words, phrases, and endings so sentences communicate clear meaning.',
    detailedEnglishExplanation:
      'English grammar explains two main things: how words change form (for example, book -> books, or walk -> walked) and how words are arranged into sentences ("Sara helps Ali" has a completely different meaning from "Ali helps Sara"). You do not need to memorize every rule before speaking; instead, learning core grammar patterns step by step helps you speak naturally and write clearly.',
    rulesAndStructures: [
      {
        ruleTitle: 'Word Order Controls Who Does What',
        pattern: 'Subject (Doer) + Verb (Action) + Object (Receiver)',
        explanation:
          'English relies heavily on word position. Moving the same words around changes who performs the action.',
        examples: ['The teacher praised the student.', 'The student praised the teacher.'],
      },
      {
        ruleTitle: 'Word Forms Show Time and Number',
        pattern: 'Base word + ending (-s, -ed, -ing)',
        explanation:
          'Small word endings signal whether something is singular/plural or past/present without needing extra words.',
        examples: ['One notebook / three notebooks', 'I work today / I worked yesterday'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Seeing grammar as helpful patterns for basic everyday sentences.',
        explanation:
          'Start with simple building blocks: put the person or thing first, then the action, then the rest of the idea.',
        keyRules: [
          'Put the doer before the verb: "I drink tea."',
          'Add -s when you mean more than one thing: "two cups".',
        ],
        examples: ['I learn English every morning.', 'She likes warm tea.'],
      },
      Intermediate: {
        focus: 'Connecting form, meaning, and time signals cleanly.',
        explanation:
          'At Intermediate level, grammar lets you compare past vs present, link two ideas with conjunctions, and avoid misunderstandings in work or study messages.',
        keyRules: [
          'Match verbs to subjects accurately across longer sentences.',
          'Choose clear connectors (because, although, when) to show logic.',
        ],
        examples: [
          'Although the meeting started late, the team finished on time.',
          'Did they send the updated schedule yesterday?',
        ],
      },
      Advanced: {
        focus: 'Using grammar intentionally for nuance, register, and emphasis.',
        explanation:
          'Advanced speakers use grammar choices—such as active vs passive voice, hedging modals, or clause order—to sound diplomatic, persuasive, and precise.',
        keyRules: [
          'Select active voice for clarity and passive voice when focusing on results.',
          'Adjust sentence structure to fit formal vs conversational tone.',
        ],
        examples: [
          'Rarely have we seen such consistent improvement across the cohort.',
          'The proposal was approved after several constructive revisions.',
        ],
      },
    },
    examples: ['Word order: Ali reads books.', 'Plural form: two apples', 'Past form: She called yesterday.'],
    exampleSentences: [
      {
        english: 'My sister teaches science at a local school.',
        sentenceType: 'affirmative',
        usageContext: 'Clear Subject + Verb + Object statement',
        highlightFocus: 'My sister (subject) + teaches (verb)',
        whyCorrect: 'Follows standard English word order and singular verb agreement.',
      },
      {
        english: 'We do not have class on Sunday.',
        sentenceType: 'negative',
        usageContext: 'Negative everyday schedule statement',
        highlightFocus: 'do not have',
        whyCorrect: 'Uses helping verb "do not" before the base verb "have".',
      },
      {
        english: 'Do you understand this grammar rule?',
        sentenceType: 'interrogative',
        usageContext: 'Checking understanding politely',
        highlightFocus: 'Do + you + understand',
        whyCorrect: 'Places "Do" before the subject to form a direct question.',
      },
    ],
    realLifeUsage: [
      'Introducing yourself clearly when meeting someone new or joining a job interview.',
      'Writing accurate WhatsApp or email updates so colleagues know who is responsible for what.',
      'Understanding whether someone is talking about yesterday, today, or tomorrow.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Vocabulary vs Grammar',
        differenceSummary:
          'Vocabulary gives you individual words and meanings; grammar connects those words into complete thoughts.',
        contrastExampleA: 'Vocabulary alone: "ticket, train, tomorrow, buy"',
        contrastExampleB: 'With grammar: "I will buy a train ticket tomorrow."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Yesterday I go to the market and buy fruits.',
        correct: 'Yesterday I went to the market and bought two mangoes.',
        why: 'Past time markers like "yesterday" require past verb forms, not base present verbs.',
      },
      {
        incorrect: 'Very much I like English learning.',
        correct: 'I like learning English very much.',
        why: 'Adverbs of degree like "very much" normally come at the end of the clause, not before the subject.',
      },
    ],
    guidedPractice: [
      {
        id: 'm01_t01_gp1',
        instruction: 'Arrange these scrambled words into a grammatically clear sentence.',
        prompt: 'every day / practices / Sara / English',
        modelAnswer: 'Sara practices English every day.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm01_t01_ex1',
        type: 'multiple_choice',
        prompt: 'Which sentence clearly follows English grammar word order?',
        options: [
          'Reads every evening Ahmed a book.',
          'Ahmed reads a book every evening.',
          'A book Ahmed every evening reads.',
          'Every evening a book reads Ahmed.',
        ],
        correctAnswer: 'Ahmed reads a book every evening.',
        hint: 'Start with the person doing the action (Subject), then the verb, then the object.',
        explanation: 'English statements follow Subject (Ahmed) + Verb (reads) + Object (a book) + Time (every evening).',
      },
      {
        id: 'm01_t01_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the word order: "Tea drinks my father every morning."',
        correctAnswer: 'My father drinks tea every morning.',
        acceptableAnswers: ['My father drinks tea every morning'],
        hint: 'Who is doing the drinking? Put "My father" first.',
        explanation: 'Because "my father" is the doer, it belongs in subject position before the verb "drinks".',
      },
      {
        id: 'm01_t01_ex3',
        type: 'identify_form',
        prompt: 'In "The students wrote clear notes", which part tells us the action happened in the past?',
        options: ['The students', 'wrote', 'clear', 'notes'],
        correctAnswer: 'wrote',
        hint: 'Look at the verb form.',
        explanation: '"Wrote" is the past form of "write", showing the action is finished in the past.',
      },
    ],
    quiz: [
      {
        id: 'm01_t01_q1',
        question: 'What is the primary job of grammar in English?',
        options: [
          'To make simple ideas sound unnecessarily complicated',
          'To organize words and endings so listeners understand exact meaning',
          'To replace the need for learning new vocabulary',
          'To memorize dictionary definitions word for word',
        ],
        correctIndex: 1,
        explanation: 'Grammar is a communication system that organizes words and word forms so your listener or reader understands you accurately.',
      },
      {
        id: 'm01_t01_q2',
        question: 'Why does "The dog chased the cat" mean something different from "The cat chased the dog"?',
        options: [
          'Because the nouns changed into verbs',
          'Because English relies on word order to show who does the action',
          'Because "cat" is plural in the second sentence',
          'Because punctuation marks changed',
        ],
        correctIndex: 1,
        explanation: 'The word before the verb is the subject (doer), and the word after the verb is the object (receiver).',
      },
    ],
    summary:
      'Grammar is the framework that turns separate words into clear sentences through word order and word forms.',
  }),

  // 2. Why Grammar Matters in Speaking and Writing
  buildGrammarLesson({
    id: 'en_gram_m01_t02',
    title: 'Why Grammar Matters in Speaking and Writing',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 12,
    learningObjectives: [
      'See how small grammar differences prevent real-world misunderstandings.',
      'Compare how grammar supports spoken clarity versus written precision.',
      'Focus on high-impact grammar patterns first instead of chasing perfection.',
    ],
    introduction:
      'Can people guess your meaning with broken grammar? Sometimes yes—but in important moments like job interviews, doctor visits, or workplace emails, clear grammar protects you from costly confusion.',
    definition:
      'Practical grammar matters because it signals exact time, politeness, responsibility, and relationships between ideas in both speech and writing.',
    detailedEnglishExplanation:
      'In face-to-face conversation, tone and gestures help listeners understand you, so minor slips are normal while learning. In writing—such as emails, CVs, and messages—the reader only sees your words, so accurate grammar, punctuation, and tense choices carry the entire message. Learning core structures boosts both confidence when speaking and credibility when writing.',
    rulesAndStructures: [
      {
        ruleTitle: 'Grammar Clarifies Time and Status',
        pattern: 'Present vs Past vs Future markers',
        explanation:
          'Saying "I send the file" when you mean "I sent the file" or "I will send the file" completely changes what a colleague expects.',
        examples: ['I sent the invoice yesterday.', 'I will send the invoice before 5 PM.'],
      },
      {
        ruleTitle: 'Grammar Shapes Politeness in Speaking',
        pattern: 'Direct command vs Polite request (Could / Would you...?)',
        explanation:
          'Using modal verbs or question structures turns an abrupt order into friendly, respectful English.',
        examples: ['Direct: "Give me water."', 'Polite: "Could I have a glass of water, please?"'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Focusing on clarity without fear of small mistakes.',
        explanation:
          'Do not wait for 100% perfection to speak! Focus on clear basic sentences, correct time words, and polite phrases.',
        keyRules: [
          'Always signal past vs future clearly.',
          'Use "please" and "Could you..." for polite requests.',
        ],
        examples: ['I worked yesterday.', 'Could you repeat that, please?'],
      },
      Intermediate: {
        focus: 'Avoiding ambiguity in emails, meetings, and storytelling.',
        explanation:
          'Clear pronouns, conditionals, and tense consistency prevent clients or teammates from misreading your message.',
        keyRules: [
          'Make sure every pronoun clearly points to one person or thing.',
          'Keep verb tenses consistent within one time frame.',
        ],
        examples: [
          'If we leave now, we will catch the 4 o’clock train.',
          'Thank you for sending the contract; I have reviewed every section.',
        ],
      },
      Advanced: {
        focus: 'Precision, credibility, and diplomatic tone in professional communication.',
        explanation:
          'Subtle grammar shifts—like conditional modals or hedging—allow you to disagree respectfully, report accurately, and write persuasive arguments.',
        keyRules: [
          'Match grammatical formality to the audience (board report vs quick chat).',
          'Use punctuation and clause structure to eliminate ambiguity.',
        ],
        examples: [
          'Had we received the figures earlier, we could have adjusted the budget.',
          'I would appreciate it if you could confirm your availability by Thursday.',
        ],
      },
    },
    examples: ['I called vs I will call', 'Give me vs Could you give me', 'Let’s eat, Grandma vs Let’s eat Grandma'],
    exampleSentences: [
      {
        english: 'I submitted the application yesterday afternoon.',
        sentenceType: 'affirmative',
        usageContext: 'Clear workplace/academic status update',
        highlightFocus: 'submitted ... yesterday',
        whyCorrect: 'Matches the past verb "submitted" with "yesterday afternoon" so there is zero doubt.',
      },
      {
        english: 'She did not receive the message until this morning.',
        sentenceType: 'negative',
        usageContext: 'Explaining a communication delay clearly',
        highlightFocus: 'did not receive',
        whyCorrect: 'Clearly places the missed message in the past.',
      },
      {
        english: 'Could you share the meeting link before noon?',
        sentenceType: 'interrogative',
        usageContext: 'Polite spoken or written workplace request',
        highlightFocus: 'Could you share',
        whyCorrect: 'Uses a polite question pattern instead of a blunt command.',
      },
    ],
    realLifeUsage: [
      'Reporting progress accurately to a manager or teacher without causing confusion.',
      'Making polite customer-service or travel requests abroad.',
      'Writing mistake-free resumes, cover letters, and client emails.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Spoken Grammar vs Written Grammar',
        differenceSummary:
          'Spoken English allows shorter replies and contractions; written English relies more on full sentences and punctuation.',
        contrastExampleA: 'Spoken: "Sounds good—I’ll check it later!"',
        contrastExampleB: 'Written email: "Thank you for the update. I will review the file this afternoon."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'I am agree with your plan.',
        correct: 'I agree with your plan.',
        why: '"Agree" is already an action/state verb, so it does not take "am" before it.',
      },
      {
        incorrect: 'Tomorrow I went to the clinic.',
        correct: 'Tomorrow I am going / will go to the clinic.',
        why: 'Mixing a future word ("tomorrow") with a past verb ("went") confuses the listener.',
      },
    ],
    guidedPractice: [
      {
        id: 'm01_t02_gp1',
        instruction: 'Rewrite this blunt command into a polite spoken request.',
        prompt: 'Send me the report today.',
        modelAnswer: 'Could you please send me the report today?',
      },
    ],
    interactiveExercises: [
      {
        id: 'm01_t02_ex1',
        type: 'multiple_choice',
        prompt: 'Which message clearly tells a manager that a task is already finished?',
        options: [
          'I send the client email yesterday.',
          'I will send the client email yesterday.',
          'I sent the client email yesterday.',
          'I sending the client email yesterday.',
        ],
        correctAnswer: 'I sent the client email yesterday.',
        hint: 'Match the past time word "yesterday" with the past verb form.',
        explanation: '"Sent" clearly confirms the action happened in the past.',
      },
      {
        id: 'm01_t02_ex2',
        type: 'sentence_correction',
        prompt: 'Correct the grammar mistake: "I am agree with your idea."',
        correctAnswer: 'I agree with your idea.',
        acceptableAnswers: ['I agree with your idea'],
        hint: 'Remove the unnecessary helping verb "am".',
        explanation: 'Verbs like "agree" work directly after the subject without "am/is/are".',
      },
      {
        id: 'm01_t02_ex3',
        type: 'fill_in_blank',
        prompt: 'Complete politely: "______ you help me carry these books, please?"',
        correctAnswer: 'Could',
        acceptableAnswers: ['Can', 'Would'],
        hint: 'Use a polite modal verb at the start of a request.',
        explanation: '"Could you..." is a natural, polite way to ask for help in speaking and writing.',
      },
    ],
    quiz: [
      {
        id: 'm01_t02_q1',
        question: 'Why is grammar especially important in written emails and applications?',
        options: [
          'Because writers cannot use tone of voice or hand gestures to fix confusion',
          'Because written English does not allow short words',
          'Because spoken English has no grammar rules at all',
          'Because emails never use punctuation',
        ],
        correctIndex: 0,
        explanation: 'In writing, readers rely completely on your words, tenses, and punctuation to understand your exact meaning.',
      },
      {
        id: 'm01_t02_q2',
        question: 'Which approach leads to the best real-world progress in grammar?',
        options: [
          'Staying silent until you never make any mistakes',
          'Practicing core patterns actively in speaking and writing while fixing frequent slips',
          'Memorizing rare dictionary rules before learning simple sentences',
          'Ignoring verb forms completely',
        ],
        correctIndex: 1,
        explanation: 'Practical grammar grows through active use—clear foundational structures give you confidence immediately.',
      },
    ],
    summary:
      'Clear grammar protects meaning, shows respect, and builds trust whenever you speak or write in English.',
  }),

  // 3. Letters, Words, Phrases, Clauses and Sentences
  buildGrammarLesson({
    id: 'en_gram_m01_t03',
    title: 'Letters, Words, Phrases, Clauses and Sentences',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 15,
    learningObjectives: [
      'Distinguish the five structural building blocks of English from smallest to largest.',
      'Tell the difference between a phrase (no subject+verb) and a clause (has subject+verb).',
      'Recognize what makes a sentence grammatically complete.',
    ],
    introduction:
      'Every English paragraph grows step by step: individual letters form words, words group into phrases, phrases combine into clauses, and complete clauses become sentences.',
    definition:
      'Letters build words; phrases are small word groups without a subject-verb pair; clauses contain both a subject and a verb; and sentences express a complete thought.',
    detailedEnglishExplanation:
      'English has 26 letters (vowels a, e, i, o, u and 21 consonants). Letters combine into meaningful words ("book", "quickly"). A phrase adds detail ("on the wooden table") but has no subject-verb engine. A clause has a subject and a finite verb ("when the rain stopped" or "the rain stopped"). An independent clause standing on its own with a capital letter and ending punctuation forms a complete sentence.',
    rulesAndStructures: [
      {
        ruleTitle: 'The 5-Step Hierarchy',
        pattern: 'Letter -> Word -> Phrase -> Clause -> Sentence',
        explanation:
          'Each level adds more grammatical structure until a full idea is complete.',
        examples: ['b -> book -> a helpful book -> she reads a helpful book -> She reads a helpful book every night.'],
      },
      {
        ruleTitle: 'Phrase vs Clause Test',
        pattern: 'Phrase = no Subject + Verb | Clause = has Subject + Verb',
        explanation:
          'Check for both a doer/topic (subject) and a tensed verb. If one is missing, it is a phrase.',
        examples: ['Phrase: "under the blue sky"', 'Clause: "we walked under the blue sky"'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Recognizing words, simple phrases, and complete sentences.',
        explanation:
          'Make sure every sentence you write has at least a subject and a verb so it does not feel cut off.',
        keyRules: [
          'A phrase like "in the morning" is not a complete sentence.',
          'Always start a sentence with a capital letter and end with ., ?, or !.',
        ],
        examples: ['Fragment (phrase): "At the bus stop."', 'Complete sentence: "I waited at the bus stop."'],
      },
      Intermediate: {
        focus: 'Distinguishing independent clauses from dependent clauses.',
        explanation:
          'Some clauses have a subject and verb ("because she studied hard") yet still feel unfinished—these are dependent clauses and must connect to a main clause.',
        keyRules: [
          'Independent clause: stands alone ("She passed the test.").',
          'Dependent clause: needs a main clause ("Because she studied hard, she passed the test.").',
        ],
        examples: [
          'Dependent clause alone (incomplete): "Although it rained."',
          'Complete complex sentence: "Although it rained, we enjoyed the trip."',
        ],
      },
      Advanced: {
        focus: 'Combining phrases and clauses deliberately for rhythm and clarity.',
        explanation:
          'Writers vary sentence length by opening with participial or prepositional phrases and balancing subordinate clauses cleanly without creating sentence fragments.',
        keyRules: [
          'Avoid leaving introductory phrases or subordinate clauses punctuated as full sentences in formal writing.',
          'Use parallel phrases and clauses to express related ideas smoothly.',
        ],
        examples: [
          'Having reviewed the quarterly report, the committee approved the expansion.',
          'What matters most is that every participant feels heard.',
        ],
      },
    },
    examples: ['Letter: a, t', 'Word: train', 'Phrase: on the train', 'Clause: while the train arrived', 'Sentence: The train arrived on time.'],
    exampleSentences: [
      {
        english: 'On a rainy Tuesday morning, the children stayed indoors.',
        sentenceType: 'affirmative',
        usageContext: 'Phrase + independent clause forming a full sentence',
        highlightFocus: 'On a rainy Tuesday morning (phrase) + the children stayed indoors (clause)',
        whyCorrect: 'Separates the opening prepositional phrase with a comma before the complete main clause.',
      },
      {
        english: 'They did not leave until the rain stopped.',
        sentenceType: 'negative',
        usageContext: 'Main clause + dependent time clause',
        highlightFocus: 'They did not leave (independent) + until the rain stopped (dependent)',
        whyCorrect: 'Connects two clauses cleanly into one grammatical sentence.',
      },
      {
        english: 'Did you find your notebook under the desk?',
        sentenceType: 'interrogative',
        usageContext: 'Question containing a prepositional phrase',
        highlightFocus: 'under the desk (phrase)',
        whyCorrect: 'Uses a complete question clause plus a place phrase.',
      },
    ],
    realLifeUsage: [
      'Fixing incomplete sentence fragments in school essays and job emails.',
      'Adding detail smoothly to simple sentences using prepositional phrases.',
      'Connecting ideas with "because", "when", and "although" clauses.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Phrase vs Clause',
        differenceSummary:
          'A phrase is a team of words without a subject-verb pair; a clause always contains a subject and a verb.',
        contrastExampleA: 'Phrase: "after the long meeting" (no verb)',
        contrastExampleB: 'Clause: "after the long meeting ended" (subject: meeting, verb: ended)',
      },
    ],
    comparisonTable: {
      columns: ['Unit', 'Key Feature', 'Example'],
      rows: [
        ['Phrase', 'Group of words; no subject + verb pair', 'in the quiet library'],
        ['Dependent Clause', 'Has subject + verb; incomplete alone', 'while she read quietly'],
        ['Sentence', 'Complete thought; capital + end mark', 'She read quietly in the library.'],
      ],
    },
    commonMistakes: [
      {
        incorrect: 'Because I was tired. I slept early.',
        correct: 'Because I was tired, I slept early.',
        why: '"Because I was tired" is a dependent clause; it should attach to the main clause instead of standing alone.',
      },
      {
        incorrect: 'Walking to the station in the rain.',
        correct: 'I was walking to the station in the rain.',
        why: '"Walking..." has no finite verb or subject, so by itself it is a fragment phrase.',
      },
    ],
    guidedPractice: [
      {
        id: 'm01_t03_gp1',
        instruction: 'Turn this phrase into a complete sentence by adding a subject and verb.',
        prompt: 'during the lunch break',
        modelAnswer: 'We talked about the new project during the lunch break.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm01_t03_ex1',
        type: 'identify_form',
        prompt: 'Is "under the old wooden bridge" a phrase or a clause?',
        options: ['Letter', 'Phrase', 'Dependent Clause', 'Complete Sentence'],
        correctAnswer: 'Phrase',
        hint: 'Check whether there is a subject doing an action.',
        explanation: '"Under the old wooden bridge" has no subject and no verb, so it is a prepositional phrase.',
      },
      {
        id: 'm01_t03_ex2',
        type: 'multiple_choice',
        prompt: 'Which option is a complete sentence (not a fragment)?',
        options: [
          'Running across the green park.',
          'Although the bus arrived late.',
          'The bus arrived ten minutes late.',
          'Before the morning bell.',
        ],
        correctAnswer: 'The bus arrived ten minutes late.',
        hint: 'Look for a subject + verb that expresses a finished idea.',
        explanation: '"The bus arrived ten minutes late." is an independent clause that stands completely on its own.',
      },
      {
        id: 'm01_t03_ex3',
        type: 'sentence_correction',
        prompt: 'Combine into one complete sentence without a fragment: "When the class ended. Everyone packed their bags."',
        correctAnswer: 'When the class ended, everyone packed their bags.',
        acceptableAnswers: ['When the class ended, everyone packed their bags'],
        hint: 'Replace the middle period with a comma and lowercase "everyone".',
        explanation: '"When the class ended" is a dependent clause that needs the main clause to be complete.',
      },
    ],
    quiz: [
      {
        id: 'm01_t03_q1',
        question: 'What MUST a clause contain that a phrase lacks?',
        options: [
          'At least five words',
          'Both a subject and a verb',
          'A capital letter at the start of every word',
          'An exclamation mark',
        ],
        correctIndex: 1,
        explanation: 'Every clause contains a subject and a verb; a phrase does not have a subject-verb pair.',
      },
      {
        id: 'm01_t03_q2',
        question: 'Which item shows the correct order from smallest unit to largest unit?',
        options: [
          'Word -> Letter -> Clause -> Phrase -> Sentence',
          'Letter -> Word -> Phrase -> Clause -> Sentence',
          'Phrase -> Word -> Letter -> Sentence -> Clause',
          'Letter -> Phrase -> Word -> Clause -> Sentence',
        ],
        correctIndex: 1,
        explanation: 'English builds upward from letters to words, phrases, clauses, and full sentences.',
      },
    ],
    summary:
      'Words build phrases, phrases sit inside clauses, and a complete independent clause becomes a sentence.',
  }),

  // 4. Subject and Predicate
  buildGrammarLesson({
    id: 'en_gram_m01_t04',
    title: 'Subject and Predicate',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 12,
    learningObjectives: [
      'Identify the subject (who or what the sentence is about) in any statement.',
      'Identify the predicate (the verb and everything said about the subject).',
      'Spot simple vs complete subjects and compound predicates.',
    ],
    introduction:
      'Every complete English statement splits cleanly into two halves: who or what we are talking about, and what we say about them.',
    definition:
      'The subject names who or what performs the action or is described; the predicate contains the verb and gives information about the subject.',
    detailedEnglishExplanation:
      'To find the subject, locate the main verb first and ask "Who or what + verb?". In "The young engineer designed a bridge", the verb is "designed". Who designed? "The young engineer" (complete subject; simple subject = "engineer"). Everything from the verb onward—"designed a bridge"—is the predicate. Imperative commands like "Open the window!" have an understood subject ("you").',
    rulesAndStructures: [
      {
        ruleTitle: 'Two-Part Sentence Formula',
        pattern: '[Subject] + [Predicate (Verb + Rest of Idea)]',
        explanation:
          'Even very long sentences divide into a subject part and a predicate part.',
        examples: ['[Birds] [fly south in winter].', '[My older cousin from Karachi] [works as a nurse].'],
      },
      {
        ruleTitle: 'Simple vs Complete Subject',
        pattern: 'Complete Subject = head noun + modifiers | Simple Subject = core noun/pronoun',
        explanation:
          'Knowing the simple subject helps you choose the right singular or plural verb.',
        examples: ['Complete: "The box of old photos" | Simple: "box" -> takes singular "is".'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Splitting short sentences into Subject + Verb/Predicate.',
        explanation:
          'Ask two simple questions: "Who?" gives the subject, and "Does what / is what?" gives the predicate.',
        keyRules: [
          'Put the subject before the verb in statements.',
          'Every predicate must contain a verb.',
        ],
        examples: ['[Ali] [plays cricket].', '[The soup] [tastes delicious].'],
      },
      Intermediate: {
        focus: 'Compound subjects, compound predicates, and long noun phrases.',
        explanation:
          'A sentence can have two subjects joined by "and" ("Maya and Tariq") or two verbs sharing one subject ("stood up and smiled").',
        keyRules: [
          'Do not mistake a noun inside a prepositional phrase ("of the students") for the main subject.',
          'Recognize imperative sentences where subject "you" is implied.',
        ],
        examples: [
          'The manager of both branches [attends weekly briefings].',
          'She [checked her notes and answered calmly].',
        ],
      },
      Advanced: {
        focus: 'Inverted subjects, dummy subjects, and subject clauses.',
        explanation:
          'In questions, "There is/are" sentences, and formal negative inversion, the subject appears after an auxiliary or verb rather than at the very start.',
        keyRules: [
          'In "There are three reasons", the real subject is "three reasons".',
          'Entire clauses ("What she said") can serve as the subject.',
        ],
        examples: [
          'What the team needs most [is reliable data].',
          'Never have [I] [seen such dedication].',
        ],
      },
    },
    examples: [
      'Subject: The train | Predicate: arrives at six.',
      'Compound subject: Sara and Bilal | Predicate: arrived early.',
      'Compound predicate: He cooked dinner and washed the dishes.',
    ],
    exampleSentences: [
      {
        english: 'The tall green trees provide shade in summer.',
        sentenceType: 'affirmative',
        usageContext: 'Descriptive complete subject + predicate',
        highlightFocus: 'The tall green trees (subject) | provide shade in summer (predicate)',
        whyCorrect: 'The plural core subject "trees" pairs naturally with the predicate verb "provide".',
      },
      {
        english: 'My phone did not ring during the meeting.',
        sentenceType: 'negative',
        usageContext: 'Negative predicate',
        highlightFocus: 'My phone (subject) | did not ring during the meeting (predicate)',
        whyCorrect: 'Negative helping verb "did not" belongs inside the predicate.',
      },
      {
        english: 'Are your friends arriving tonight?',
        sentenceType: 'interrogative',
        usageContext: 'Question with split predicate around subject',
        highlightFocus: 'your friends (subject) | Are ... arriving tonight (predicate)',
        whyCorrect: 'In questions, the auxiliary "Are" moves in front of the subject while the rest of the predicate stays after it.',
      },
    ],
    realLifeUsage: [
      'Checking that every sentence you write has both a clear topic (subject) and action/state (predicate).',
      'Choosing "is" vs "are" accurately by finding the real head subject in long descriptions.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Subject vs Object',
        differenceSummary:
          'The subject does the action (or is described); the object receives the action inside the predicate.',
        contrastExampleA: 'Subject: "Nadia" in "Nadia wrote the letter."',
        contrastExampleB: 'Object: "the letter" in "Nadia wrote the letter."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'The quality of these apples are excellent.',
        correct: 'The quality of these apples is excellent.',
        why: 'The simple subject is singular "quality", not "apples", so the predicate needs "is".',
      },
      {
        incorrect: 'Always helps my neighbor with groceries.',
        correct: 'My brother always helps my neighbor with groceries.',
        why: 'A predicate without a subject creates an incomplete sentence fragment.',
      },
    ],
    guidedPractice: [
      {
        id: 'm01_t04_gp1',
        instruction: 'Identify both the complete subject and the predicate.',
        prompt: 'Our English teacher explained the new vocabulary clearly.',
        modelAnswer: 'Complete subject: Our English teacher | Predicate: explained the new vocabulary clearly.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm01_t04_ex1',
        type: 'identify_form',
        prompt: 'What is the complete subject in "The little brown puppy slept on the rug"?',
        options: ['puppy', 'The little brown puppy', 'slept on the rug', 'on the rug'],
        correctAnswer: 'The little brown puppy',
        hint: 'Ask "Who slept on the rug?" and include all words describing the noun.',
        explanation: 'The complete subject includes the noun "puppy" plus its modifiers "The little brown".',
      },
      {
        id: 'm01_t04_ex2',
        type: 'multiple_choice',
        prompt: 'Which part is the predicate in "The library closes at 8 PM"?',
        options: ['The library', 'library closes', 'closes at 8 PM', 'at 8 PM'],
        correctAnswer: 'closes at 8 PM',
        hint: 'The predicate begins with the verb and includes everything told about the subject.',
        explanation: '"Closes at 8 PM" contains the verb "closes" and the time detail about the library.',
      },
      {
        id: 'm01_t04_ex3',
        type: 'sentence_correction',
        prompt: 'Add a missing subject to complete the sentence: "Finished all the homework before dinner."',
        correctAnswer: 'She finished all the homework before dinner.',
        acceptableAnswers: [
          'He finished all the homework before dinner.',
          'I finished all the homework before dinner.',
          'They finished all the homework before dinner.',
          'We finished all the homework before dinner.',
        ],
        hint: 'Place a person or pronoun before "finished".',
        explanation: 'A declarative statement needs an explicit subject before the verb.',
      },
    ],
    quiz: [
      {
        id: 'm01_t04_q1',
        question: 'In "Wait at the gate, please!", what is the understood subject?',
        options: ['gate', 'please', 'you', 'there is no subject'],
        correctIndex: 2,
        explanation: 'In commands/imperatives, the implied subject is always "you" ("You wait at the gate").',
      },
      {
        id: 'm01_t04_q2',
        question: 'Which word is the SIMPLE subject in "The bright stars in the night sky shine clearly"?',
        options: ['sky', 'night', 'stars', 'clearly'],
        correctIndex: 2,
        explanation: '"Stars" is the core noun performing the verb "shine", so it is the simple subject.',
      },
    ],
    summary:
      'Every full statement pairs a subject (who/what) with a predicate (verb + details about the subject).',
  }),

  // 5. Capitalization Rules
  buildGrammarLesson({
    id: 'en_gram_m01_t05',
    title: 'Capitalization Rules',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 12,
    learningObjectives: [
      'Capitalize sentence beginnings, the pronoun "I", and specific proper nouns reliably.',
      'Distinguish days, months, and nationalities (capitalized) from seasons (lowercase).',
      'Apply title case rules cleanly in emails, headings, and names.',
    ],
    introduction:
      'Capital letters act like visual signposts for readers: they mark where new sentences begin and spotlight specific names, places, and languages.',
    definition:
      'Capitalization means writing the first letter of a word in uppercase (A–Z) according to standard English conventions.',
    detailedEnglishExplanation:
      'Always capitalize the first word of a sentence, the personal pronoun "I" everywhere, and proper nouns (people’s names, cities, countries, languages, nationalities, days of the week, months, holidays, and companies). Do NOT capitalize common nouns (teacher, city, hospital), school subjects unless they are languages (math vs English), or seasons (spring, winter) unless they start a sentence.',
    rulesAndStructures: [
      {
        ruleTitle: 'Always Capitalized Categories',
        pattern: 'Sentence start · "I" · Names · Places · Days/Months · Languages',
        explanation:
          'If a word names one specific person, city, company, day, or language, capitalize it.',
        examples: ['Dr. Nadia', 'Lahore', 'Monday', 'January', 'English', 'Urdu'],
      },
      {
        ruleTitle: 'Stay Lowercase Categories',
        pattern: 'Common nouns · Seasons · General directions (north/south as direction)',
        explanation:
          'General categories stay lowercase inside a sentence.',
        examples: ['my school', 'in winter', 'drive north (direction) vs the North (region)'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Sentence starts, "I", names, days, months, and countries.',
        explanation:
          'Even in casual chat messages, keeping "I" and people’s names capitalized makes your English immediately cleaner.',
        keyRules: [
          'Always write capital "I", never lowercase "i" alone.',
          'Capitalize days (Friday) and months (March).',
        ],
        examples: ['I have an English class on Tuesday.', 'My friend lives in Turkey.'],
      },
      Intermediate: {
        focus: 'Titles before names, nationalities, institutions, and book/article headings.',
        explanation:
          'Capitalize titles directly before a name ("Professor Tariq"), but keep them lowercase when used generally ("a professor").',
        keyRules: [
          'Capitalize titles attached to names: "President Khan", "Uncle Omar".',
          'Capitalize languages and school course names with numbers ("Biology 101"), but keep general subjects lowercase ("biology").',
        ],
        examples: [
          'I spoke with Dr. Malik about my history project.',
          'We celebrated Eid with our neighbors in August.',
        ],
      },
      Advanced: {
        focus: 'Nuanced capitalization in headings, direct quotes, and geographic regions.',
        explanation:
          'Capitalize major words in formal titles, the first word of a complete quoted sentence, and cultural/geographic regions ("Southeast Asia"), while leaving compass directions lowercase.',
        keyRules: [
          'Capitalize compass words only when referring to recognized regions, not travel directions.',
          'In title case, capitalize nouns, verbs, adjectives, adverbs, and first/last words.',
        ],
        examples: [
          'The report noted, "Economic growth in East Asia exceeded expectations."',
          'We drove west along the coast during autumn.',
        ],
      },
    },
    examples: ['I live in Islamabad.', 'Monday in July', 'Pakistani food', 'physics vs English'],
    exampleSentences: [
      {
        english: 'I will meet Professor Amina at City Hospital on Wednesday.',
        sentenceType: 'affirmative',
        usageContext: 'Capitalizing "I", title + name, organization, and day',
        highlightFocus: 'I, Professor Amina, City Hospital, Wednesday',
        whyCorrect: 'Every specific name, title before a name, institution, and day of the week is capitalized.',
      },
      {
        english: 'She does not usually travel abroad in winter.',
        sentenceType: 'negative',
        usageContext: 'Keeping seasons lowercase',
        highlightFocus: 'winter (lowercase)',
        whyCorrect: 'Seasons (spring, summer, autumn, winter) are common nouns and stay lowercase.',
      },
      {
        english: 'Are you studying Spanish or French next semester?',
        sentenceType: 'interrogative',
        usageContext: 'Capitalizing language names in a question',
        highlightFocus: 'Spanish, French',
        whyCorrect: 'All language and nationality names require a capital letter.',
      },
    ],
    realLifeUsage: [
      'Writing professional emails and resumes where lowercase "i" looks careless.',
      'Addressing envelopes, booking tickets, and filling official online forms accurately.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Common Noun vs Proper Noun Capitalization',
        differenceSummary:
          'General category words stay lowercase; unique official names take capital letters.',
        contrastExampleA: 'Common: "We visited a busy river and a university."',
        contrastExampleB: 'Proper: "We visited the Indus River and Quaid-i-Azam University."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'when i visit dubai in december, i speak english.',
        correct: 'When I visit Dubai in December, I speak English.',
        why: 'Sentence starts, "I", city names, months, and languages must all be capitalized.',
      },
      {
        incorrect: 'My favorite season is Spring because I study Biology.',
        correct: 'My favorite season is spring because I study biology.',
        why: 'Seasons ("spring") and general subjects ("biology") are lowercase unless starting a sentence.',
      },
    ],
    guidedPractice: [
      {
        id: 'm01_t05_gp1',
        instruction: 'Correct every capitalization error in the sentence.',
        prompt: 'on friday, i asked dr. sara about our french exam in october.',
        modelAnswer: 'On Friday, I asked Dr. Sara about our French exam in October.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm01_t05_ex1',
        type: 'sentence_correction',
        prompt: 'Fix all capitalization mistakes: "last monday i met ali in karachi."',
        correctAnswer: 'Last Monday I met Ali in Karachi.',
        acceptableAnswers: ['Last Monday I met Ali in Karachi'],
        hint: 'Capitalize the first word, the day of the week, "I", and both proper names.',
        explanation: '"Last" starts the sentence, "Monday" is a day, "I" is always capital, and "Ali" and "Karachi" are proper nouns.',
      },
      {
        id: 'm01_t05_ex2',
        type: 'multiple_choice',
        prompt: 'Which sentence uses capitalization correctly?',
        options: [
          'My uncle lives in the south of France and visits us every Winter.',
          'My Uncle lives in the south of France and visits us every winter.',
          'My uncle lives in the south of France and visits us every winter.',
          'My uncle lives in the south of france and visits us every winter.',
        ],
        correctAnswer: 'My uncle lives in the south of France and visits us every winter.',
        hint: '"Uncle" without a name and "winter" stay lowercase; "France" is capitalized.',
        explanation: 'Common family terms without a name ("my uncle") and seasons ("winter") stay lowercase, while country names ("France") are capitalized.',
      },
      {
        id: 'm01_t05_ex3',
        type: 'fill_in_blank',
        prompt: 'Choose the right form: "My favorite subject is ______ (English / english), followed by history."',
        correctAnswer: 'English',
        acceptableAnswers: ['English'],
        hint: 'Language names always start with a capital letter.',
        explanation: 'Languages like English, Arabic, and Urdu are always capitalized, whereas general subjects like "history" stay lowercase.',
      },
    ],
    quiz: [
      {
        id: 'm01_t05_q1',
        question: 'Which item should NOT be capitalized inside the middle of a sentence?',
        options: ['Tuesday', 'August', 'summer', 'Japanese'],
        correctIndex: 2,
        explanation: 'Days, months, and languages take capitals, while seasons like "summer" stay lowercase.',
      },
      {
        id: 'm01_t05_q2',
        question: 'When should the word "doctor" be capitalized?',
        options: [
          'Every time you write it',
          'Only when used as a title right before a person’s name (e.g., Doctor / Dr. Patel)',
          'Only at the end of a sentence',
          'Never',
        ],
        correctIndex: 1,
        explanation: 'Job titles are capitalized when attached directly before a name ("Dr. Patel"), not when used generally ("I saw a doctor").',
      },
    ],
    summary:
      'Capitalize sentence starts, the pronoun "I", proper names, days, months, and languages—while keeping general nouns and seasons lowercase.',
  }),

  // 6. Basic Punctuation Marks
  buildGrammarLesson({
    id: 'en_gram_m01_t06',
    title: 'Basic Punctuation Marks',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'End sentences accurately with periods (.), question marks (?), or exclamation marks (!).',
      'Use commas (,) for lists, introductory phrases, and direct address.',
      'Use apostrophes (’) cleanly for contractions and basic possession.',
    ],
    introduction:
      'Punctuation marks are the road signs of written English. They tell readers when to pause, when a question ends, and which words belong together.',
    definition:
      'Punctuation consists of standard marks (periods, commas, question marks, exclamation marks, apostrophes) used to clarify sentence boundaries and meaning.',
    detailedEnglishExplanation:
      'Every complete sentence ends with a terminal mark: a period (.) for statements and mild commands, a question mark (?) for direct questions, or an exclamation mark (!) for strong emotion. Inside sentences, commas (,) separate items in a list ("tea, coffee, and juice"), follow introductory phrases ("After class, we walked home"), and separate names in direct address ("Ali, please check this"). Apostrophes (’) mark missing letters in contractions ("don’t", "it’s") and ownership ("Sara’s phone").',
    rulesAndStructures: [
      {
        ruleTitle: 'Three Sentence Endings',
        pattern: '. (Statement) | ? (Direct Question) | ! (Strong Feeling)',
        explanation:
          'Match ending punctuation to sentence purpose. Never join two separate sentences with only a comma (comma splice).',
        examples: ['The shop opens at nine.', 'When does the shop open?', 'Watch out for that step!'],
      },
      {
        ruleTitle: 'Three Essential Comma Uses',
        pattern: 'List (A, B, and C) · Opening phrase, main clause · Direct address ("Name, ...")',
        explanation:
          'Commas guide the reader smoothly over pauses without breaking the sentence.',
        examples: ['We bought rice, lentils, and apples.', 'Thank you, Nadia, for helping today.'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Ending marks (., ?, !), simple lists, and basic contractions.',
        explanation:
          'Focus first on finishing every sentence clearly with a period or question mark and separating list items with commas.',
        keyRules: [
          'Put a period at the end of normal statements.',
          'Never use a question mark on a statement ("I asked where she lives.").',
        ],
        examples: ['Where do you live?', 'I like apples, bananas, and mangoes.'],
      },
      Intermediate: {
        focus: 'Avoiding comma splices, separating introductory clauses, and apostrophe precision.',
        explanation:
          'Do not connect two complete sentences with just a comma ("It was late, we went home" -> incorrect). Use a period, or a comma + "so/and/but".',
        keyRules: [
          'Use comma + FANBOYS (for, and, nor, but, or, yet, so) to join two independent clauses.',
          'Distinguish "it’s" (it is) from "its" (belonging to it).',
        ],
        examples: [
          'Although the weather was cold, we enjoyed the walk.',
          'The bus was full, so we waited for the next one.',
        ],
      },
      Advanced: {
        focus: 'Colons, semicolons, non-essential clause commas, and punctuation for style.',
        explanation:
          'At advanced levels, punctuation marks logical pauses precisely—semicolons link closely related clauses, and colons introduce explanations or formal lists.',
        keyRules: [
          'Use commas around non-essential relative clauses ("My sister, who lives in Leeds, is visiting").',
          'Reserve exclamation marks for genuine emphasis; avoid them in formal academic or business reports.',
        ],
        examples: [
          'The data revealed one clear trend: mobile usage doubled within twelve months.',
          'We revised the schedule; consequently, every team met the deadline.',
        ],
      },
    },
    examples: ['Statement: Class starts at 9.', 'Question: Ready?', 'List: pens, paper, and ink', 'Apostrophe: Zainab’s bag'],
    exampleSentences: [
      {
        english: 'Before you leave the office, please lock the cabinet, turn off the lights, and sign out.',
        sentenceType: 'imperative',
        usageContext: 'Introductory clause comma + list commas + period',
        highlightFocus: ', please ... , ... , and ... .',
        whyCorrect: 'Uses a comma after the opening time clause and between three list actions.',
      },
      {
        english: 'I did not realize it wasn’t open on Sundays.',
        sentenceType: 'negative',
        usageContext: 'Contraction apostrophe + ending period',
        highlightFocus: 'wasn’t',
        whyCorrect: 'The apostrophe in "wasn’t" marks the omitted "o" in "was not".',
      },
      {
        english: 'Excuse me, could you tell me where the ticket counter is?',
        sentenceType: 'interrogative',
        usageContext: 'Polite phrase comma + question mark',
        highlightFocus: ', ... ?',
        whyCorrect: 'Ends with a question mark because the main clause ("could you tell me...") is a direct question.',
      },
    ],
    realLifeUsage: [
      'Preventing awkward text misunderstandings ("Let’s eat, Mom!" vs "Let’s eat Mom!").',
      'Writing clean workplace emails without confusing run-on sentences.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Direct Question (?) vs Indirect Statement (.)',
        differenceSummary:
          'Direct questions invert the verb and take "?"; sentences reporting a question take a period.',
        contrastExampleA: 'Direct: "Where does Tariq work?"',
        contrastExampleB: 'Indirect: "I wonder where Tariq works."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'I arrived early, the gate was locked.',
        correct: 'I arrived early, but the gate was locked.',
        why: 'Two complete sentences cannot be joined with a bare comma alone (comma splice).',
      },
      {
        incorrect: 'She asked me where I live?',
        correct: 'She asked me where I live.',
        why: '"She asked me..." is a statement reporting a question, so it ends with a period.',
      },
    ],
    guidedPractice: [
      {
        id: 'm01_t06_gp1',
        instruction: 'Add missing punctuation marks and capital letters to fix this sentence.',
        prompt: 'hi bilal please bring tea sugar and milk before 5 pm',
        modelAnswer: 'Hi, Bilal, please bring tea, sugar, and milk before 5 PM.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm01_t06_ex1',
        type: 'multiple_choice',
        prompt: 'Which sentence is punctuated correctly?',
        options: [
          'The train was delayed, we arrived on time.',
          'The train was delayed, yet we arrived on time.',
          'The train was delayed we arrived on time.',
          'The train was delayed? yet we arrived on time.',
        ],
        correctAnswer: 'The train was delayed, yet we arrived on time.',
        hint: 'Use a comma + coordinating word ("yet", "but", "so") between two full clauses.',
        explanation: 'Joining two complete clauses needs a comma plus a conjunction like "yet", or a period.',
      },
      {
        id: 'm01_t06_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the punctuation mistake: "Can you help me find my glasses."',
        correctAnswer: 'Can you help me find my glasses?',
        acceptableAnswers: ['Can you help me find my glasses?'],
        hint: 'This sentence asks a direct question.',
        explanation: 'Direct questions starting with "Can you..." must end with a question mark (?).',
      },
      {
        id: 'm01_t06_ex3',
        type: 'fill_in_blank',
        prompt: 'Add the missing apostrophe word: "That notebook belongs to Hasan. It is ______ notebook."',
        correctAnswer: "Hasan's",
        acceptableAnswers: ['Hasan’s', "Hasan's"],
        hint: 'Add ’s to show singular ownership.',
        explanation: 'Singular nouns show possession with ’s ("Hasan’s notebook").',
      },
    ],
    quiz: [
      {
        id: 'm01_t06_q1',
        question: 'Which sentence correctly uses commas around direct address?',
        options: [
          'Please check the file Nadia before noon.',
          'Please check the file, Nadia, before noon.',
          'Please, check the file Nadia before noon.',
          'Please check, the file Nadia, before noon.',
        ],
        correctIndex: 1,
        explanation: 'When addressing someone by name inside a sentence, place commas both before and after their name.',
      },
      {
        id: 'm01_t06_q2',
        question: 'Why does "it’s" contain an apostrophe?',
        options: [
          'To show plural form',
          'To mark missing letters in "it is" or "it has"',
          'To show possession of "it"',
          'To mark the end of a clause',
        ],
        correctIndex: 1,
        explanation: '"It’s" is always the contraction of "it is" or "it has"; the possessive form is "its" without an apostrophe.',
      },
    ],
    summary:
      'Periods, question marks, exclamation marks, commas, and apostrophes keep sentence boundaries and pauses unmistakable.',
  }),

  // 7. Word Order in Basic English Sentences
  buildGrammarLesson({
    id: 'en_gram_m01_t07',
    title: 'Word Order in Basic English Sentences',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Build accurate English statements using Subject + Verb + Object (+ Place + Time).',
      'Form clear negative and yes/no question word order without scrambling words.',
      'Place adverbs of frequency (always, usually, never) naturally.',
    ],
    introduction:
      'Unlike languages where endings let words move around freely, English relies strictly on word position. Mastering basic SVO word order makes nearly every beginner sentence click into place.',
    definition:
      'English word order is the fixed arrangement of sentence elements—typically Subject + Verb + Object (SVO) in statements, with helping verbs shifting before the subject in questions.',
    detailedEnglishExplanation:
      'In affirmative statements, follow Subject + Verb + Object + Manner + Place + Time ("She reads English books carefully in the library every evening"). Notice that time expressions ("yesterday", "every day") normally appear at the end—or at the very front for emphasis—but NOT squeezed between the verb and its object ("I like very much tea" is wrong). In questions, move the helping verb (am/is/are, do/does/did, can/will) before the subject.',
    rulesAndStructures: [
      {
        ruleTitle: 'Standard Statement Order',
        pattern: 'Subject + Verb + Object + Place + Time',
        explanation:
          'Keep the verb and its object directly together; place location before time at the end.',
        examples: ['We watched a movie at home last night.', 'She speaks Arabic fluently.'],
      },
      {
        ruleTitle: 'Question Inversion Pattern',
        pattern: '(WH-word +) Helping Verb + Subject + Main Verb + Object?',
        explanation:
          'Helping verbs step in front of the subject to mark questions.',
        examples: ['Where do you buy fresh bread?', 'Is Tariq coming to the workshop?'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Core SVO order + keeping verb and object attached.',
        explanation:
          'Never insert "always", "yesterday", or "very much" between a verb and its object.',
        keyRules: [
          'Verb + Object stay together: "I drink coffee", not "I drink every day coffee".',
          'Place before Time at the end: "in Karachi last year".',
        ],
        examples: ['I met my friend at the station yesterday.', 'She likes hot tea very much.'],
      },
      Intermediate: {
        focus: 'Adverbs of frequency, indirect objects, and embedded indirect questions.',
        explanation:
          'Place adverbs like "always/never/often" BEFORE main verbs ("She often walks") but AFTER "be" ("She is often early"). In indirect questions ("Could you tell me where she lives?"), return to statement order!',
        keyRules: [
          'Frequency adverb before main verb, after "be" or first modal.',
          'Indirect questions keep S+V order: "Do you know where the bank is?" (NOT "...is the bank?").',
        ],
        examples: [
          'They have always supported local students.',
          'Could you tell me what time the museum opens?',
        ],
      },
      Advanced: {
        focus: 'Fronting, cleft sentences, and negative inversion for emphasis.',
        explanation:
          'Advanced speakers intentionally vary standard SVO order using clefts ("It was yesterday that...") or negative inversion ("Not only did she lead...") while preserving strict auxiliary rules.',
        keyRules: [
          'Negative opening adverbials ("Seldom", "Not only", "Never") trigger auxiliary + subject inversion.',
          'Maintain standard SVO in embedded noun clauses ("What matters is consistency").',
        ],
        examples: [
          'Not only did they finish ahead of schedule, but they also reduced costs.',
          'It was in that quiet town that I first learned English.',
        ],
      },
    },
    examples: ['S+V+O: Fatima wrote an email.', 'Place+Time: at school today', 'Question: Does he drive to work?'],
    exampleSentences: [
      {
        english: 'Zainab usually practices English speaking in her room after dinner.',
        sentenceType: 'affirmative',
        usageContext: 'Subject + Frequency + Verb + Object + Place + Time',
        highlightFocus: 'usually practices English speaking | in her room | after dinner',
        whyCorrect: 'Places frequency adverb before the main verb, keeps verb+object together, and puts place before time.',
      },
      {
        english: 'They do not play football in the street anymore.',
        sentenceType: 'negative',
        usageContext: 'Negative SVO with place and adverb',
        highlightFocus: 'do not play football',
        whyCorrect: '"Do not" sits cleanly between subject and base verb.',
      },
      {
        english: 'Did your team finish the presentation before 5 PM?',
        sentenceType: 'interrogative',
        usageContext: 'Past Yes/No question order',
        highlightFocus: 'Did + your team + finish',
        whyCorrect: 'Helping verb "Did" precedes the subject while "finish" stays in base form after it.',
      },
    ],
    realLifeUsage: [
      'Giving clear directions and schedules without confusing place and time.',
      'Asking polite indirect questions ("Do you know where the exit is?").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Direct Question Order vs Indirect Question Order',
        differenceSummary:
          'Direct questions invert Helping Verb + Subject; indirect questions after "Do you know..." use normal Subject + Verb order.',
        contrastExampleA: 'Direct: "Where is the nearest pharmacy?"',
        contrastExampleB: 'Indirect: "Could you tell me where the nearest pharmacy is?"',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'I like very much watching English movies.',
        correct: 'I like watching English movies very much.',
        why: 'Never split the verb ("like") and its object ("watching English movies") with "very much".',
      },
      {
        incorrect: 'Do you know where does he live?',
        correct: 'Do you know where he lives?',
        why: 'Inside an indirect question ("Do you know..."), use statement order ("where he lives"), not double inversion.',
      },
    ],
    guidedPractice: [
      {
        id: 'm01_t07_gp1',
        instruction: 'Put these parts in natural English word order (Place before Time).',
        prompt: 'at 8 AM / arrived / at the airport / we / yesterday',
        modelAnswer: 'We arrived at the airport at 8 AM yesterday.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm01_t07_ex1',
        type: 'multiple_choice',
        prompt: 'Choose the sentence with the most natural English word order:',
        options: [
          'She every day studies English at the library.',
          'She studies every day English at the library.',
          'She studies English at the library every day.',
          'At the library every day studies she English.',
        ],
        correctAnswer: 'She studies English at the library every day.',
        hint: 'Follow Subject + Verb + Object + Place + Time.',
        explanation: 'Verb and object ("studies English") stay together, followed by place ("at the library") and time ("every day").',
      },
      {
        id: 'm01_t07_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the word order: "Could you tell me where is the train station?"',
        correctAnswer: 'Could you tell me where the train station is?',
        acceptableAnswers: ['Could you tell me where the train station is'],
        hint: 'After "Could you tell me where...", use Subject + Verb order.',
        explanation: 'Indirect questions keep normal statement word order after the WH-word ("the train station is").',
      },
      {
        id: 'm01_t07_ex3',
        type: 'reorder_words',
        prompt: 'Arrange cleanly: "never / late / is / for meetings / Omar"',
        correctAnswer: 'Omar is never late for meetings.',
        acceptableAnswers: ['Omar is never late for meetings'],
        hint: 'Put "never" right after the verb "is".',
        explanation: 'Adverbs of frequency go after forms of "be" ("is never"), unlike regular action verbs.',
      },
    ],
    quiz: [
      {
        id: 'm01_t07_q1',
        question: 'Where should a frequency adverb like "usually" sit with a regular verb like "walk"?',
        options: [
          'After the object at the very end',
          'Between the subject and the main verb ("I usually walk")',
          'Only before the subject',
          'Inside the prepositional phrase',
        ],
        correctIndex: 1,
        explanation: 'Frequency adverbs sit between subject and regular main verb ("I usually walk"), and after "be" ("I am usually early").',
      },
      {
        id: 'm01_t07_q2',
        question: 'When both Place and Time appear at the end of a sentence, which normally comes first?',
        options: ['Time first, then Place', 'Place first, then Time', 'Either order is impossible', 'Time goes between Verb and Object'],
        correctIndex: 1,
        explanation: 'Standard English places location before time ("at the office this morning").',
      },
    ],
    summary:
      'Keep Subject + Verb + Object together, put Place before Time, and switch back to statement order inside indirect questions.',
  }),

  // 8. Formal vs Informal English
  buildGrammarLesson({
    id: 'en_gram_m01_t08',
    title: 'Formal vs Informal English',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 15,
    learningObjectives: [
      'Recognize the grammatical, vocabulary, and punctuation features of formal vs informal English.',
      'Choose the right register for friends/chat vs workplace emails, interviews, and essays.',
      'Upgrade overly casual phrases into polite professional equivalents without sounding robotic.',
    ],
    introduction:
      'You would not wear beach sandals to a job interview—and in English, you adjust your words and grammar to match who you are talking to.',
    definition:
      'Register refers to the level of formality in English: informal English suits everyday conversation and friends, while formal English fits professional, academic, and official contexts.',
    detailedEnglishExplanation:
      'Informal English uses contractions ("I’m", "didn’t"), phrasal verbs ("find out", "put off"), shorter sentences, and casual greetings ("Hey!"). Formal English prefers full verb forms ("I am", "did not"), single-word academic/business verbs ("discover", "postpone"), complete clauses, polite modals ("Would it be possible..."), and impersonal structures. Neither is "better"—using the wrong one in the wrong setting feels awkward.',
    rulesAndStructures: [
      {
        ruleTitle: 'Key Register Markers',
        pattern: 'Contractions + Phrasal Verbs (Informal) vs Full Forms + Latins/Polite Modals (Formal)',
        explanation:
          'You can shift a sentence’s tone instantly by adjusting contractions, verb choice, and request phrasing.',
        examples: ['Informal: "Sorry I can’t make it tomorrow."', 'Formal: "I apologize, as I will be unable to attend tomorrow."'],
      },
      {
        ruleTitle: 'Neutral Semi-Formal Middle Ground',
        pattern: 'Polite, warm, clear modern workplace English',
        explanation:
          'Modern emails to teammates often sit between extremes—polite and clear without sounding stiff.',
        examples: ['"Thanks for sending the update. Could we review it at 2 PM?"'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Polite basics ("Hello", "Could you...", "Thank you") vs casual friend phrases ("Hey", "Thanks!").',
        explanation:
          'Learn one friendly version and one polite version for greetings, requests, and apologies.',
        keyRules: [
          'Use "Hello / Good morning" instead of "Hey" with teachers or managers.',
          'Use "Could you please..." instead of "Give me..." in shops and offices.',
        ],
        examples: ['Casual: "Thanks a lot!"', 'Polite: "Thank you very much for your help."'],
      },
      Intermediate: {
        focus: 'Emails, workplace messages, and replacing slang/phrasal verbs in reports.',
        explanation:
          'Swap casual expressions ("a lot of", "get", "check out") for clearer professional vocabulary ("numerous", "receive", "review") in official writing.',
        keyRules: [
          'Avoid exclamation marks and chat abbreviations ("u", "pls", "gonna") in work emails.',
          'Use polite indirect openings ("I am writing to inquire about...").',
        ],
        examples: [
          'Informal: "Let me know ASAP if we need to fix this."',
          'Formal: "Please let me know at your earliest convenience whether any revisions are required."',
        ],
      },
      Advanced: {
        focus: 'Subtle register control, passive diplomacy, and academic hedging.',
        explanation:
          'Advanced communication avoids sounding either overly stiff ("Hereby I inform thee") or inappropriately casual, matching institutional tone effortlessly.',
        keyRules: [
          'Keep register consistent within a document—do not mix formal openings with slang closings.',
          'Use hedging ("appears to indicate", "it may be helpful to") to soften critique formally.',
        ],
        examples: [
          'Informal: "Your report totally missed the real point."',
          'Formal: "The report could benefit from addressing the primary objective more directly."',
        ],
      },
    },
    examples: ['ask -> inquire', 'tell -> inform', 'put off -> postpone', 'Hey! -> Dear Hiring Manager,'],
    exampleSentences: [
      {
        english: 'I am writing to confirm my attendance at Friday’s orientation session.',
        sentenceType: 'affirmative',
        usageContext: 'Formal email confirmation',
        highlightFocus: 'I am writing to confirm',
        whyCorrect: 'Uses full verb form ("I am") and precise formal verb ("confirm") suitable for official correspondence.',
      },
      {
        english: 'Unfortunately, we cannot proceed without the signed form.',
        sentenceType: 'negative',
        usageContext: 'Polite semi-formal workplace refusal',
        highlightFocus: 'Unfortunately, we cannot proceed',
        whyCorrect: 'Softens a negative message politely with "Unfortunately" and formal verb "proceed".',
      },
      {
        english: 'Hey, are you free to grab coffee after work?',
        sentenceType: 'interrogative',
        usageContext: 'Natural informal conversation with a friend',
        highlightFocus: 'Hey, ... grab coffee',
        whyCorrect: 'Warm, relaxed phrasing appropriate among friends and close peers.',
      },
    ],
    realLifeUsage: [
      'Writing job application emails, cover letters, and university inquiries.',
      'Chatting naturally with friends in NixTalk voice rooms without sounding like a textbook.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Polite Semi-Formal vs Overly Stiff Language',
        differenceSummary:
          'Good formal English is clear and respectful, not archaic or bloated.',
        contrastExampleA: 'Overly stiff: "Kindly be informed that I shall arrive posthaste."',
        contrastExampleB: 'Natural formal: "Please note that I will arrive shortly."',
      },
    ],
    comparisonTable: {
      columns: ['Meaning', 'Informal (Speech / Friends)', 'Formal (Work / Academic)'],
      rows: [
        ['Ask', 'Ask / check with', 'Inquire / request'],
        ['Sorry', 'Sorry about the wait!', 'I apologize for the delay.'],
        ['Need', 'I need the file soon.', 'I would appreciate receiving the file shortly.'],
      ],
    },
    commonMistakes: [
      {
        incorrect: 'Hey Professor, pls check my assignment asap thx!',
        correct: 'Dear Professor Khan, could you please review my assignment when you have a moment? Thank you.',
        why: 'Texting abbreviations ("pls", "asap", "thx") and "Hey" are inappropriate when emailing a professor.',
      },
      {
        incorrect: 'I am writing to tell u that I won’t come.',
        correct: 'I am writing to inform you that I will be unable to attend.',
        why: 'Avoid mixing formal openings ("I am writing to...") with SMS spelling ("u") and blunt negatives.',
      },
    ],
    guidedPractice: [
      {
        id: 'm01_t08_gp1',
        instruction: 'Upgrade this casual message into a polite formal email sentence.',
        prompt: 'Hi, I got your email and I’ll get back to you soon.',
        modelAnswer: 'Thank you for your email. I will respond with the details shortly.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm01_t08_ex1',
        type: 'multiple_choice',
        prompt: 'Which line is best for an email to a university admissions office?',
        options: [
          'Hey guys, what’s up with my application??',
          'I am writing to inquire about the status of my application.',
          'Yo, check my form pls.',
          'Tell me now if I got in.',
        ],
        correctAnswer: 'I am writing to inquire about the status of my application.',
        hint: 'Look for polite formal verbs ("inquire") and complete punctuation.',
        explanation: '"I am writing to inquire about..." is clear, respectful, and standard in formal correspondence.',
      },
      {
        id: 'm01_t08_ex2',
        type: 'sentence_correction',
        prompt: 'Make this sentence formal for a business report: "We found out that sales went up a lot."',
        correctAnswer: 'We discovered that sales increased significantly.',
        acceptableAnswers: [
          'We discovered that sales increased significantly',
          'We found that sales increased significantly.',
        ],
        hint: 'Replace "found out" with "discovered" and "went up a lot" with "increased significantly".',
        explanation: 'Single-word verbs ("discovered", "increased") and precise adverbs ("significantly") replace phrasal verbs and vague quantifiers in formal prose.',
      },
      {
        id: 'm01_t08_ex3',
        type: 'identify_form',
        prompt: 'Which sentence is INFORMAL?',
        options: [
          'Please find the requested invoice attached.',
          'Could you clarify the delivery timeline?',
          'Sorry, gonna run late—catch you in ten!',
          'We regret any inconvenience caused.',
        ],
        correctAnswer: 'Sorry, gonna run late—catch you in ten!',
        hint: 'Look for conversational contractions like "gonna" and casual idioms.',
        explanation: '"Gonna" and "catch you in ten" are natural spoken/informal expressions for friends.',
      },
    ],
    quiz: [
      {
        id: 'm01_t08_q1',
        question: 'Which feature is most typical of formal English writing?',
        options: [
          'Frequent slang and emojis',
          'Full verb forms, precise vocabulary, and polite indirect structures',
          'Leaving out subjects in every sentence',
          'Ending every sentence with an exclamation mark',
        ],
        correctIndex: 1,
        explanation: 'Formal writing avoids contractions/slang and uses complete grammar and measured vocabulary.',
      },
      {
        id: 'm01_t08_q2',
        question: 'Which pair correctly matches an informal phrasal verb with its formal equivalent?',
        options: [
          'put off -> postpone',
          'hang out -> demolish',
          'find out -> forget',
          'bring up -> ignore',
        ],
        correctIndex: 0,
        explanation: '"Put off" is the everyday informal phrasal verb for "postpone".',
      },
    ],
    summary:
      'Match your grammar and word choice to your audience: relaxed and idiomatic with friends; clear, full, and respectful in formal settings.',
  }),

  // 9. British vs American English Differences (Basic Overview)
  buildGrammarLesson({
    id: 'en_gram_m01_t09',
    title: 'British vs American English Differences (Basic Overview)',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Recognize common British (UK) vs American (US) spelling, vocabulary, and everyday grammar differences.',
      'Understand that both varieties are equally correct—consistency within one text matters most.',
      'Communicate effortlessly with speakers from both regions.',
    ],
    introduction:
      'Have you noticed "colour" vs "color", or "lift" vs "elevator"? British and American English share the same core grammar, with a few predictable differences in spelling, words, and minor structures.',
    definition:
      'British English (BrE) and American English (AmE) are the two major international standards of English, differing slightly in spelling patterns, everyday vocabulary, collective noun agreement, and past/perfect usage.',
    detailedEnglishExplanation:
      'Speakers from London and New York understand each other easily because 95%+ of grammar is identical. The main visible differences are spelling (-our/-or: colour/color; -re/-er: centre/center; -ise/-ize: organise/organize), everyday vocabulary (flat/apartment, holiday/vacation, petrol/gas), collective nouns (UK "The team are playing" vs US "The team is playing"), and recent past actions (UK often prefers Present Perfect "I’ve just eaten", while US often uses Past Simple "I just ate"). Choose one style for formal writing and stay consistent.',
    rulesAndStructures: [
      {
        ruleTitle: 'Core Spelling Patterns (UK vs US)',
        pattern: '-our vs -or | -re vs -er | double -ll- vs single -l-',
        explanation:
          'Learning 3 spelling rules helps you spot dozens of UK/US pairs immediately.',
        examples: ['colour / color · favour / favor', 'centre / center · theatre / theater', 'travelled / traveled'],
      },
      {
        ruleTitle: 'Key Grammar Differences',
        pattern: 'just/already + Present Perfect (UK) vs Past Simple (US) | have got (UK) vs have (US)',
        explanation:
          'Both forms are understood worldwide; consistency in one essay or CV keeps your writing polished.',
        examples: ['UK: "Have you got a pen?" / US: "Do you have a pen?"', 'UK: "I’ve already eaten." / US: "I already ate."'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'High-frequency everyday words and basic spelling pairs.',
        explanation:
          'Know common pairs so signs, menus, and apps never confuse you (lift/elevator, biscuit/cookie, queue/line).',
        keyRules: [
          'Both "colour" and "color" are correct—do not mix both in the same paragraph.',
          'Understand common travel/food word pairs.',
        ],
        examples: ['UK: "Wait in the queue for the underground."', 'US: "Wait in line for the subway."'],
      },
      Intermediate: {
        focus: 'Consistent spelling, prepositions (at the weekend vs on the weekend), and collective nouns.',
        explanation:
          'In exams, reports, or resumes, pick either UK or US conventions depending on your audience or country and stick to it throughout.',
        keyRules: [
          'UK: "at the weekend", "different from/to"; US: "on the weekend", "different from/than".',
          'UK allows plural verbs with companies/teams ("Google are hiring"); US almost always uses singular ("Google is hiring").',
        ],
        examples: [
          'UK: "The government have announced new plans."',
          'US: "The government has announced new plans."',
        ],
      },
      Advanced: {
        focus: 'Register nuance, punctuation (quotation marks), and past participle pairs (gotten vs got).',
        explanation:
          'Notice subtle preferences: US retains "gotten" ("has gotten better"), whereas UK uses "got" ("has got better"); US puts periods inside quotation marks while UK often places them logically outside.',
        keyRules: [
          'Keep regional date format clear in international work (write "12 May 2026" instead of 12/05 vs 05/12).',
          'Match vocabulary and spelling to the target reader’s standard.',
        ],
        examples: [
          'US: "Her confidence has gotten much stronger."',
          'UK: "Her confidence has got much stronger."',
        ],
      },
    },
    examples: ['colour/color', 'centre/center', 'flat/apartment', 'lorry/truck', 'at/on the weekend'],
    exampleSentences: [
      {
        english: 'We are staying in a quiet apartment near the city center.',
        sentenceType: 'affirmative',
        usageContext: 'Consistent American English vocabulary & spelling',
        highlightFocus: 'apartment, center',
        whyCorrect: 'Combines US vocabulary ("apartment") consistently with US spelling ("center").',
      },
      {
        english: 'Have they got enough time before the train leaves?',
        sentenceType: 'interrogative',
        usageContext: 'Common British English question pattern',
        highlightFocus: 'Have they got',
        whyCorrect: 'Natural UK spoken grammar equivalent to US "Do they have...".',
      },
      {
        english: 'I did not realize the colour had changed until Monday.',
        sentenceType: 'negative',
        usageContext: 'Consistent British English spelling',
        highlightFocus: 'colour',
        whyCorrect: 'Uses standard British "-our" spelling accurately.',
      },
    ],
    realLifeUsage: [
      'Keeping your CV or cover letter spelling 100% consistent for UK or US employers.',
      'Avoiding date confusion ("10/04") in international emails by writing out the month.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Mixing UK & US Standards vs Consistency',
        differenceSummary:
          'Neither British nor American English is superior, but mixing spellings like "colour" and "center" in the same email looks unedited.',
        contrastExampleA: 'Mixed: "The organisation reviewed the color of the center."',
        contrastExampleB: 'Consistent (UK): "The organisation reviewed the colour of the centre."',
      },
    ],
    comparisonTable: {
      columns: ['Concept', 'British English (UK)', 'American English (US)'],
      rows: [
        ['Spelling (-our / -re)', 'colour, centre, programme', 'color, center, program'],
        ['Everyday Words', 'flat, lift, holiday, pavement', 'apartment, elevator, vacation, sidewalk'],
        ['Time Preposition', 'at the weekend', 'on the weekend'],
      ],
    },
    commonMistakes: [
      {
        incorrect: 'Our organization has chosen a new favourite color for the centre.',
        correct: 'Our organization has chosen a new favorite color for the center.',
        why: 'Avoid mixing UK ("favourite", "centre") and US ("organization", "color") spellings in the same sentence.',
      },
      {
        incorrect: 'Let’s meet on 04/05/2026 (ambiguous globally).',
        correct: 'Let’s meet on 4 May 2026.',
        why: '04/05 means 4 May in the UK/Pakistan, but April 5 in the US—writing the month name removes all confusion.',
      },
    ],
    guidedPractice: [
      {
        id: 'm01_t09_gp1',
        instruction: 'Rewrite this UK sentence using consistent American English words and spelling.',
        prompt: 'My neighbour drove to the theatre at the weekend.',
        modelAnswer: 'My neighbor drove to the theater on the weekend.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm01_t09_ex1',
        type: 'multiple_choice',
        prompt: 'Which sentence stays 100% consistent in American English?',
        options: [
          'The colour of the apartment is nice.',
          'The color of the flat is nice.',
          'The color of the apartment is nice.',
          'The colour of the center is nice.',
        ],
        correctAnswer: 'The color of the apartment is nice.',
        hint: 'Match US spelling ("color") with US vocabulary ("apartment").',
        explanation: 'Both "color" and "apartment" belong to American English.',
      },
      {
        id: 'm01_t09_ex2',
        type: 'identify_form',
        prompt: 'Which word is the British English equivalent of "elevator"?',
        options: ['lorry', 'lift', 'queue', 'boot'],
        correctAnswer: 'lift',
        hint: 'Think of the word used in UK buildings to go up floors.',
        explanation: 'UK speakers take the "lift", while US speakers take the "elevator".',
      },
      {
        id: 'm01_t09_ex3',
        type: 'sentence_correction',
        prompt: 'Make the spelling consistent in British English: "We visited the museum in the center to see modern color."',
        correctAnswer: 'We visited the museum in the centre to see modern colour.',
        acceptableAnswers: ['We visited the museum in the centre to see modern colour'],
        hint: 'Convert "center" -> "centre" and "color" -> "colour".',
        explanation: 'British English uses -re ("centre") and -our ("colour").',
      },
    ],
    quiz: [
      {
        id: 'm01_t09_q1',
        question: 'What is the best rule when choosing between British and American English in your writing?',
        options: [
          'American English is the only correct standard',
          'British English is always more formal than American English',
          'Both are correct—choose one standard for a piece of writing and stay consistent',
          'Mix both spellings freely in every paragraph',
        ],
        correctIndex: 2,
        explanation: 'Both varieties are globally accepted; consistency within a document is what makes writing look professional.',
      },
      {
        id: 'm01_t09_q2',
        question: 'Which preposition difference is common between UK and US English?',
        options: [
          'UK "at the weekend" vs US "on the weekend"',
          'UK "in Monday" vs US "at Monday"',
          'UK "under January" vs US "over January"',
          'There are zero preposition differences',
        ],
        correctIndex: 0,
        explanation: 'British speakers commonly say "at the weekend", whereas American speakers say "on the weekend".',
      },
    ],
    summary:
      'British and American English share the same core grammar; recognize common spelling and word pairs and keep your chosen style consistent.',
  }),

  // 10. Common Beginner Grammar Mistakes
  buildGrammarLesson({
    id: 'en_gram_m01_t10',
    title: 'Common Beginner Grammar Mistakes',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 15,
    learningObjectives: [
      'Eliminate the top early English grammar errors ("I am agree", missing "be", double past, false plurals).',
      'Spot direct translation traps when moving from other languages into English.',
      'Self-check short sentences quickly before speaking or hitting send.',
    ],
    introduction:
      'Almost every English learner makes the exact same 7 or 8 beginner mistakes at first. Fixing these early gives your English an instant boost in clarity and confidence!',
    definition:
      'Common beginner grammar mistakes are predictable slips caused by omitting helping verbs, doubling past/plural markers, or translating word-for-word from a first language.',
    detailedEnglishExplanation:
      'Notice the top patterns: (1) adding "am/is/are" before action verbs ("I am go" -> "I go" or "I am going"); (2) dropping "be" before adjectives ("She very happy" -> "She is very happy"); (3) doubling past forms ("Did you went?" -> "Did you go?"); (4) adding -s to uncountable nouns ("informations" -> "information"); (5) using "have" for age ("I have 20 years" -> "I am 20 years old"); and (6) putting "me" in subject position ("Me and Ali went" -> "Ali and I went").',
    rulesAndStructures: [
      {
        ruleTitle: 'Never Double the Past or Plural Marker',
        pattern: 'did + V1 (base verb) | uncountable noun stays singular',
        explanation:
          'Once "did" or "didn’t" already shows past time, keep the main verb in its simple base form.',
        examples: ['Wrong: "I didn’t saw him." -> Right: "I didn’t see him."'],
      },
      {
        ruleTitle: 'Every Clause Needs a Real Verb (Often "Be")',
        pattern: 'Subject + am/is/are + Adjective/Age/Job',
        explanation:
          'Unlike some languages that omit "is/are" in present sentences, English always requires a verb.',
        examples: ['Wrong: "My city very crowded." -> Right: "My city is very crowded."'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Fixing "be" verbs, age ("I am 22"), and "I agree" (not "I am agree").',
        explanation:
          'Run a quick mental check on every short sentence: Do I have a verb? Did I accidentally put "am" before a regular verb?',
        keyRules: [
          'Say "I am 24 years old", never "I have 24 years".',
          'Say "I agree" / "I understand", never "I am agree".',
        ],
        examples: ['I am hungry.', 'We agree with your suggestion.'],
      },
      Intermediate: {
        focus: 'Eliminating fossilized habits like "more better", "informations", and "since 3 years".',
        explanation:
          'Even fluent speakers carry small habits from early study—watch out for "since" (point in time) vs "for" (duration) and irregular plurals.',
        keyRules: [
          'Use "for + duration" ("for three years"), "since + start point" ("since 2023").',
          'Never stack comparatives ("more easier" -> "easier").',
        ],
        examples: [
          'I have lived here for five years.',
          'This explanation is much clearer than the last one.',
        ],
      },
      Advanced: {
        focus: 'Eliminating persistent L1 transfer patterns under fast speaking pressure.',
        explanation:
          'Under real-time conversation or timed writing, monitor subtle slips such as "despite of", "discuss about", and missing articles before singular countable nouns.',
        keyRules: [
          'Say "discuss a topic" (not "discuss about") and "despite the rain" (not "despite of").',
          'Always use a determiner (a/the/my) before singular countable nouns.',
        ],
        examples: [
          'Let us discuss the budget during the morning briefing.',
          'Despite the heavy traffic, everyone arrived safely.',
        ],
      },
    },
    examples: ['I am 20 (not have 20)', 'Did you go? (not went)', 'She is tired (not She tired)'],
    exampleSentences: [
      {
        english: 'Did you remember to bring your charger?',
        sentenceType: 'interrogative',
        usageContext: 'Avoiding double past after "Did"',
        highlightFocus: 'Did ... remember',
        whyCorrect: '"Did" carries the past tense, so "remember" stays in its base V1 form.',
      },
      {
        english: 'I did not buy any new furniture for the living room.',
        sentenceType: 'negative',
        usageContext: 'Keeping uncountable noun singular + base verb',
        highlightFocus: 'did not buy ... furniture',
        whyCorrect: '"Furniture" is uncountable (never "furnitures"), and "buy" follows "did not" in base form.',
      },
      {
        english: 'My sister and I are excited about the trip.',
        sentenceType: 'affirmative',
        usageContext: 'Subject pronoun + required "be" verb',
        highlightFocus: 'My sister and I are',
        whyCorrect: 'Uses subject pronoun "I" (not "me") and includes the required verb "are" before the adjective.',
      },
    ],
    realLifeUsage: [
      'Doing a 10-second self-check before sending messages or emails.',
      'Speaking with clean foundational grammar in introductions and daily chats.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Habits vs Actions Right Now',
        differenceSummary:
          'Use simple verb ("I go") for habits; use "am/is/are + -ing" ("I am going") for right now—never "I am go".',
        contrastExampleA: 'Habit: "I take the bus every morning."',
        contrastExampleB: 'Right now: "I am taking the bus right now."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Yesterday I did not went to work because I have fever.',
        correct: 'Yesterday I did not go to work because I had a fever.',
        why: 'Use base "go" after "did not", match past tense "had", and include "a" before "fever".',
      },
      {
        incorrect: 'Teacher gave us many useful advices.',
        correct: 'The teacher gave us a lot of useful advice.',
        why: 'Singular countable "teacher" needs "the/my/a", and uncountable "advice" has no plural -s.',
      },
    ],
    guidedPractice: [
      {
        id: 'm01_t10_gp1',
        instruction: 'Find and fix TWO beginner mistakes in this sentence.',
        prompt: 'Me and my friend is very happy because we didn’t missed the bus.',
        modelAnswer: 'My friend and I are very happy because we didn’t miss the bus.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm01_t10_ex1',
        type: 'multiple_choice',
        prompt: 'Which sentence is 100% grammatically correct?',
        options: [
          'I am agree with your suggestion.',
          'She didn’t went to the clinic yesterday.',
          'He is twenty-five years old.',
          'We discussed about the plan.',
        ],
        correctAnswer: 'He is twenty-five years old.',
        hint: 'Age uses "be" ("is/am/are"), not "have".',
        explanation: '"He is twenty-five years old." correctly uses "is" for age without any double-verb or preposition errors.',
      },
      {
        id: 'm01_t10_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the mistake: "Why didn’t you called me last night?"',
        correctAnswer: 'Why didn’t you call me last night?',
        acceptableAnswers: [
          "Why didn't you call me last night?",
          'Why did you not call me last night?',
        ],
        hint: 'After "didn’t", change the main verb back to base form.',
        explanation: 'Never put -ed on the main verb when "did/didn’t" is already in the clause.',
      },
      {
        id: 'm01_t10_ex3',
        type: 'fill_in_blank',
        prompt: 'Fix the missing verb: "This coffee ______ very hot—be careful!"',
        correctAnswer: 'is',
        acceptableAnswers: ['is'],
        hint: 'English requires a linking verb between "coffee" and "very hot".',
        explanation: '"Coffee" is singular, so it requires the verb "is" before the adjective "very hot".',
      },
    ],
    quiz: [
      {
        id: 'm01_t10_q1',
        question: 'Which correction fixes "I am work in an office every day"?',
        options: [
          'I am works in an office every day.',
          'I work in an office every day.',
          'I working in an office every day.',
          'I am worked in an office every day.',
        ],
        correctIndex: 1,
        explanation: 'Regular habits take the simple verb ("I work") without "am".',
      },
      {
        id: 'm01_t10_q2',
        question: 'Choose the natural English fix for "We need more informations about the course."',
        options: [
          'We need many informations about the course.',
          'We need an information about the course.',
          'We need more information about the course.',
          'We needs more informations about the course.',
        ],
        correctIndex: 2,
        explanation: '"Information" is uncountable, so it never takes -s or "an".',
      },
    ],
    summary:
      'Watch out for missing "be" verbs, double past forms after "did", "I am + base verb", and false plurals on uncountable nouns.',
  }),
];
