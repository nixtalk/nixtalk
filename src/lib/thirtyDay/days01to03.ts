import { ThirtyDayFullDayContent } from '../../types/englishAcademy';

export const THIRTY_DAY_BATCH_01_03: ThirtyDayFullDayContent[] = [
  // =========================================================================
  // DAY 01 — Introducing Yourself & Basic Sentences
  // =========================================================================
  {
    dayNumber: 1,
    dayId: 'day_01',
    weekLabel: 'Week 1 · Foundations',
    weekTheme: 'Core Communication & Everyday Structure',
    levels: {
      Beginner: {
        level: 'Beginner',
        cefrReference: 'A1-A2',
        title: 'Day 01 · Introducing Yourself & Basic Sentences',
        subtitle: 'Clear greetings, names, origins, and Subject + Verb + Object word order',
        introduction:
          'Welcome to Day 1 of the 30-Day English Programme. Today you will learn how to introduce yourself politely and build clean, simple English sentences using Subject + Verb + Object word order.',
        learningObjectives: [
          'Say your name, country, and job or study focus clearly.',
          'Build affirmative English sentences using Subject + Verb + Object.',
          'Use am, is, and are accurately with I, he/she, and you/we/they.',
          'Capitalize the start of every sentence and the pronoun "I".',
        ],
        estimatedMinutes: 20,
        mainExplanation: {
          whatItMeans:
            'Introducing yourself means sharing basic facts about who you are. Every basic English sentence needs a clear subject (who) followed directly by a verb (action or state).',
          whenUsed:
            'Use these patterns when meeting classmates, colleagues, neighbors, or language partners in person or online.',
          howItWorks:
            'Pattern 1 (Be verb): Subject + am/is/are + noun/adjective ("I am Lina. I am from Jordan."). Pattern 2 (Action verb): Subject + Verb + Object ("I speak Arabic. I live in Amman.").',
          correctVsIncorrect: [
            { incorrect: 'i am teacher from brazil.', correct: 'I am a teacher from Brazil.', why: 'Always capitalize "I" and proper country names, and put "a/an" before singular countable jobs.' },
            { incorrect: 'Me live in Madrid.', correct: 'I live in Madrid.', why: 'Use subject pronoun "I" before the verb, never object pronoun "me".' },
            { incorrect: 'My name Sara.', correct: 'My name is Sara.', why: 'English sentences require a verb ("is"); you cannot skip the verb after a noun.' },
          ],
          whyMistakesHappen:
            'Many languages drop the verb "to be" in the present tense or start sentences without a separate subject pronoun. English always requires both a visible subject and a verb.',
          comparisons: [
            {
              relatedConcept: 'I am vs. My name is',
              differenceSummary: 'Both introduce your name, though "I\'m..." sounds slightly warmer and more conversational.',
              contrastExampleA: 'Hi, I am Daniel.',
              contrastExampleB: 'Hello, my name is Daniel.',
            },
            {
              relatedConcept: 'Work vs. Live',
              differenceSummary: 'Use "live in + city/country" for home location and "work in/at + place" for your job.',
              contrastExampleA: 'I live in Lisbon.',
              contrastExampleB: 'I work in a clinic.',
            },
          ],
          everydayUsageNotes: [
            'In spoken English, contractions ("I\'m", "It\'s", "You\'re") sound natural and friendly.',
            'Adding one friendly follow-up ("How about you?" / "Nice to meet you!") keeps a conversation going.',
          ],
        },
        grammarFocusSummary:
          'Focus on Word Order in Basic English Sentences (SVO), Subject Pronouns (I/you/he/she/we/they), and Capitalization Rules.',
        grammarRules: [
          {
            ruleTitle: 'Subject + Verb (+ Object) Order',
            pattern: 'Subject + Verb + Object/Complement',
            explanation: 'Put the person or thing doing the action first, then the verb, then the object or description.',
            examples: ['I learn English.', 'She likes music.', 'They live in Toronto.'],
          },
          {
            ruleTitle: 'Verb "Be" Forms (am / is / are)',
            pattern: 'I am | He/She/It is | You/We/They are',
            explanation: 'Match the form of "be" strictly to the subject.',
            examples: ['I am a student.', 'He is from Seoul.', 'We are ready.'],
          },
        ],
        vocabularyList: [
          { id: 'd01_b_v1', word: 'introduce', partOfSpeech: 'verb', pronunciationGuide: '/ˌɪntrəˈdjuːs/', meaning: 'to tell someone your name or another person’s name for the first time', example: 'Let me introduce myself: I am Tariq.', collocation: 'introduce myself' },
          { id: 'd01_b_v2', word: 'hometown', partOfSpeech: 'noun', pronunciationGuide: '/ˈhoʊmtaʊn/', meaning: 'the city or town where you grew up or live', example: 'My hometown is quiet and near the coast.', collocation: 'from my hometown' },
          { id: 'd01_b_v3', word: 'colleague', partOfSpeech: 'noun', pronunciationGuide: '/ˈkɒliːɡ/', meaning: 'a person you work with', example: 'Sara is my colleague at the design office.', collocation: 'a new colleague' },
          { id: 'd01_b_v4', word: 'native language', partOfSpeech: 'noun phrase', meaning: 'the first language you learned as a child', example: 'My native language is Spanish.', collocation: 'speak a native language' },
          { id: 'd01_b_v5', word: 'hobby', partOfSpeech: 'noun', pronunciationGuide: '/ˈhɒbi/', meaning: 'an activity you enjoy in your free time', example: 'Photography is my favorite hobby.', collocation: 'favorite hobby' },
          { id: 'd01_b_v6', word: 'pleased', partOfSpeech: 'adjective', pronunciationGuide: '/pliːzd/', meaning: 'happy or glad about something', example: 'I am pleased to meet you.', collocation: 'pleased to meet you' },
        ],
        usefulPhrases: [
          { id: 'd01_b_p1', phrase: "Hi, I'm [Name]. Nice to meet you!", meaning: 'Friendly standard greeting for a first meeting', whenToUse: 'Casual or workplace first introductions', example: "Hi, I'm Nadia. Nice to meet you!" },
          { id: 'd01_b_p2', phrase: 'Where are you from?', meaning: 'Polite question asking about someone’s country or city', whenToUse: 'When starting a conversation with someone new', example: 'I live in Dublin now. Where are you from?' },
          { id: 'd01_b_p3', phrase: 'What do you do?', meaning: 'Natural way to ask about someone’s job or study', whenToUse: 'Friendly small talk after exchanging names', example: 'What do you do? — I study nursing.' },
          { id: 'd01_b_p4', phrase: 'How about you?', meaning: 'Short question returning the topic to the other speaker', whenToUse: 'Right after answering a personal question', example: "I'm a nurse. How about you?" },
        ],
        dialogue: {
          title: 'First Day in the Community Study Group',
          setting: 'Two learners meet before an evening conversation club.',
          lines: [
            { speaker: 'Maya', text: "Hello! I'm Maya. Is this seat free?" },
            { speaker: 'Kenji', text: "Yes, it is. Hi Maya, I'm Kenji. Nice to meet you!" },
            { speaker: 'Maya', text: 'Nice to meet you too, Kenji. Where are you from?' },
            { speaker: 'Kenji', text: "I'm from Osaka, in Japan. I work as a chef. How about you?" },
            { speaker: 'Maya', text: "I'm from Cairo. I study architecture and I want to practice my English." },
            { speaker: 'Kenji', text: "That's great. Let's practice together!" },
          ],
        },
        speakingActivity: {
          title: 'Speak Your 3-Sentence Introduction',
          instruction: 'Listen to the model sentence first, then record your own clear introduction aloud.',
          targetPhrase: "Hello, I'm Elena. I'm from Lima, and I'm an engineer.",
          followUpPrompt: 'Try replacing the name, city, and job with your own real details aloud.',
          sampleResponse: "Hello, I'm Omar. I'm from Tunis, and I work in a bakery.",
          pronunciationTip: 'Pause briefly after "Hello," and connect "I\'m a" smoothly (/aɪmə/).',
        },
        listeningActivity: {
          title: 'Meeting Sam at the Language Café',
          speakerContext: 'Listen to Sam introducing himself to a new partner, then answer the questions.',
          scriptLines: [
            { speaker: 'Sam', text: "Hi everyone! My name is Sam Miller. I'm twenty-six years old and I'm from Vancouver, Canada." },
            { speaker: 'Sam', text: 'I work at a local bookstore near the train station. My native language is English, and I am learning French in my free time.' },
            { speaker: 'Sam', text: 'My favorite hobbies are cooking pasta and riding my bicycle on Saturday mornings.' },
          ],
          questions: [
            {
              id: 'd01_b_l1',
              focus: 'main_idea',
              question: 'Why is Sam speaking to the group?',
              options: ['To introduce himself', 'To order food at a café', 'To complain about a train', 'To give directions'],
              correctIndex: 0,
              explanation: 'Sam shares his name, age, city, job, languages, and hobbies as a personal introduction.',
            },
            {
              id: 'd01_b_l2',
              focus: 'detail',
              question: 'Where does Sam work?',
              options: ['At a school', 'At a hospital', 'At a bookstore', 'At a train station ticket desk'],
              correctIndex: 2,
              explanation: 'He says, "I work at a local bookstore near the train station."',
            },
            {
              id: 'd01_b_l3',
              focus: 'vocabulary',
              question: 'Which hobby does Sam mention?',
              options: ['Swimming and painting', 'Cooking pasta and cycling', 'Playing tennis and chess', 'Reading news and singing'],
              correctIndex: 1,
              explanation: 'Sam mentions "cooking pasta and riding my bicycle on Saturday mornings."',
            },
          ],
        },
        readingPassage: {
          title: 'A Friendly New Neighbor',
          textType: 'Short Everyday Profile',
          paragraphs: [
            'Rosa Alvarez is twenty-four years old. She is from Valencia, Spain, but she lives in Manchester now. Rosa works as a graphic designer for a small studio.',
            'Every Wednesday evening, Rosa joins an English speaking group near her apartment. At the group, she meets students, teachers, and office workers from many countries. Rosa likes the club because everyone is patient and friendly.',
          ],
        },
        readingQuestions: [
          {
            id: 'd01_b_r1',
            focus: 'main_idea',
            question: 'What is the passage mostly about?',
            options: ['Rosa’s background and weekly English club', 'How to buy a train ticket in Spain', 'Different jobs in graphic design', 'Apartment prices in Manchester'],
            correctIndex: 0,
            explanation: 'Both paragraphs introduce Rosa, her city/job, and her Wednesday English group.',
          },
          {
            id: 'd01_b_r2',
            focus: 'detail',
            question: 'Where does Rosa live right now?',
            options: ['Valencia', 'Manchester', 'Madrid', 'London'],
            correctIndex: 1,
            explanation: 'Paragraph 1 states: "...she lives in Manchester now."',
          },
          {
            id: 'd01_b_r3',
            focus: 'vocabulary_in_context',
            question: 'What does "patient" mean in the final sentence?',
            options: ['In a hurry', 'Calm and helpful while others learn', 'Quiet and angry', 'Tired after work'],
            correctIndex: 1,
            explanation: 'Because learners need time to speak, "patient and friendly" means calm and supportive.',
          },
        ],
        writingActivity: {
          title: 'Write a 4-Sentence Self-Introduction',
          activityType: 'sentence',
          instruction: 'Write 4 short, accurate sentences giving your name, country/city, job or studies, and one hobby.',
          starterTemplate: "Hi! My name is ...\nI'm from ...\nI work as / study ...\nIn my free time, I like ...",
          targetWordCount: '25–45 words',
          checklist: [
            'Did you capitalize "I", your name, and your city/country?',
            'Does every sentence have a subject and a verb?',
            'Did you use a period (.) at the end of each sentence?',
          ],
          sampleResponse: "Hi! My name is Amir. I am from Casablanca, Morocco. I work as a pharmacist. In my free time, I enjoy reading and walking by the sea.",
        },
        guidedPractice: [
          { id: 'd01_b_gp1', instruction: 'Complete with am, is, or are', prompt: 'My friend and I ___ new here.', modelAnswer: 'are (My friend and I = we -> are)' },
          { id: 'd01_b_gp2', instruction: 'Fix the word order', prompt: 'in / work / I / a bank.', modelAnswer: 'I work in a bank.' },
        ],
        interactiveExercises: [
          {
            id: 'd01_b_ex1',
            type: 'multiple_choice',
            prompt: 'Choose the correct introduction sentence:',
            options: ['I am a student from Peru.', 'Me am student from peru.', 'I student from Peru.', 'Am I a student from Peru.'],
            correctAnswer: 'I am a student from Peru.',
            hint: 'Include subject "I", verb "am", article "a", and capitalize "Peru".',
            explanation: 'English statements follow Subject + Verb + Complement with capitalized country names.',
          },
          {
            id: 'd01_b_ex2',
            type: 'fill_in_blank',
            prompt: 'Complete the greeting: "Hello! My name ___ Nadia, and I ___ from Doha." (Write the two missing verbs separated by a comma, e.g., "is, am")',
            correctAnswer: 'is, am',
            acceptableAnswers: ['is,am', 'is and am', "'s, 'm"],
            hint: 'First blank follows "My name" (singular); second blank follows "I".',
            explanation: 'Use "is" with singular noun "My name", and "am" with pronoun "I".',
          },
          {
            id: 'd01_b_ex3',
            type: 'reorder_words',
            prompt: 'Arrange the words into a natural English sentence:',
            correctAnswer: 'I live in a quiet city.',
            acceptableAnswers: ['I live in a quiet city'],
            hint: 'Start with Subject ("I"), then Verb ("live"), then place phrase.',
            explanation: 'Subject ("I") + Verb ("live") + Prepositional Phrase ("in a quiet city.") follows SVO/SVA order.',
          },
          {
            id: 'd01_b_ex4',
            type: 'sentence_correction',
            prompt: 'Correct the sentence: "my sister are a doctor"',
            correctAnswer: 'My sister is a doctor.',
            acceptableAnswers: ['My sister is a doctor', "My sister's a doctor."],
            hint: 'Capitalize the first word and match singular "my sister" with "is".',
            explanation: '"My sister" is third-person singular (she), so it takes "is", not "are".',
          },
          {
            id: 'd01_b_ex5',
            type: 'matching',
            prompt: 'Match each greeting or question with its natural reply:',
            matchingPairs: [
              { left: 'Nice to meet you!', right: 'Nice to meet you too!' },
              { left: 'Where are you from?', right: "I'm from Ankara." },
              { left: 'What do you do?', right: "I'm an accountant." },
              { left: 'Is your English class good?', right: 'Yes, it is very helpful.' },
            ],
            hint: 'Look at the question word ("Where" -> place, "What do you do" -> job).',
            explanation: 'Matching natural replies builds fast conversational confidence.',
          },
        ],
        dailyQuiz: [
          { id: 'd01_beg_q1', question: 'Which sentence has correct capitalization and grammar?', options: ['i am from cairo.', 'I am from Cairo.', 'I is from Cairo.', 'Me am from Cairo.'], correctIndex: 1, explanation: 'Capitalize "I" and proper city names like "Cairo", and pair "I" with "am".' },
          { id: 'd01_beg_q2', question: 'What does "What do you do?" usually ask?', options: ['Your job or study', 'Your birthday', 'Your favorite food', 'Your phone number'], correctIndex: 0, explanation: 'In everyday English, "What do you do?" asks about your profession or occupation.' },
          { id: 'd01_beg_q3', question: 'Choose the right verb: "My parents ___ very friendly."', options: ['is', 'am', 'are', 'be'], correctIndex: 2, explanation: '"My parents" is plural (they), so use "are".' },
          { id: 'd01_beg_q4', question: 'Which word is a noun in "I study English at home"?', options: ['study', 'at', 'I', 'English'], correctIndex: 3, explanation: '"English" names a language (noun); "study" is the action verb.' },
          { id: 'd01_beg_q5', question: 'Which reply fits "How about you?"', options: ["I'm a nurse in Milan.", 'No, thank you.', 'It is three o’clock.', 'Turn left at the bank.'], correctIndex: 0, explanation: '"How about you?" invites you to share similar personal information.' },
        ],
        commonMistakes: [
          { incorrect: 'I am live in Tokyo.', correct: 'I live in Tokyo.', why: 'Do not mix "am" with a base action verb like "live" for permanent facts.' },
          { incorrect: 'She is engineer.', correct: 'She is an engineer.', why: 'Singular jobs require "a" or "an" ("an engineer" because "engineer" starts with a vowel sound).' },
        ],
        revisionSummary: 'Today you learned polite first introductions, essential Subject + Verb + Object/Complement structure, "am/is/are" agreement, and clean capitalization.',
        dailyChallenge: {
          title: '60-Second Mirror Introduction',
          task: 'Introduce yourself aloud in 4 complete sentences without reading notes, including a follow-up question for your listener.',
          successTip: 'Keep your pace calm and stress important content words (your name, city, and job).',
        },
        completionCriteria: [
          'Read the introduction and grammar rules.',
          'Practice the dialogue and speak your introduction aloud.',
          'Complete at least 4 of 5 interactive exercises.',
          'Score 70% or higher on the Day 01 Daily Quiz.',
        ],
      },
      Intermediate: {
        level: 'Intermediate',
        cefrReference: 'B1-B2',
        title: 'Day 01 · Confident Introductions & Clear Sentence Architecture',
        subtitle: 'Warm professional/social openers, compound clauses, and natural detail expansion',
        introduction:
          'At Intermediate level, introducing yourself goes beyond stating your name and country. Today you will connect ideas smoothly with compound sentences and give engaging context about your work, goals, and background.',
        learningObjectives: [
          'Introduce yourself smoothly in both casual networking and semi-formal situations.',
          'Expand basic SVO sentences using "and", "but", "so", and prepositional details.',
          'Avoid comma splices and missing subjects in longer introductions.',
          'Ask natural follow-up questions that invite real conversation.',
        ],
        estimatedMinutes: 22,
        mainExplanation: {
          whatItMeans:
            'A fluent introduction combines concise personal facts with relevant context ("why I\'m here" or "what I enjoy most") using clear sentence boundaries.',
          whenUsed:
            'Use these patterns in workshops, remote team calls, language exchanges, and social gatherings.',
          howItWorks:
            'Combine a clear main clause with a connecting word: Subject + Verb + Object + (, and / , so / because) + Subject + Verb. Example: "I manage customer support for a tech team, so I speak with clients daily."',
          correctVsIncorrect: [
            { incorrect: "I'm working as analyst since three years, I love data.", correct: "I've worked as an analyst for three years, and I love working with data.", why: 'Two independent clauses cannot be joined with only a comma (comma splice); also use "for" with duration.' },
            { incorrect: 'Am excited to join, because want improve English.', correct: 'I am excited to join because I want to improve my English.', why: 'Keep explicit subjects in both clauses and use "to" after "want".' },
          ],
          whyMistakesHappen:
            'Intermediate speakers often try to connect thoughts quickly in one long sentence and accidentally drop the second subject or skip a conjunction between clauses.',
          comparisons: [
            {
              relatedConcept: 'Nice to meet you vs. Lovely to meet you / Good to connect',
              differenceSummary: '"Nice to meet you" fits every context; "Good to connect" or "Great to finally meet you" suits online or scheduled meetings.',
              contrastExampleA: "Hi, I'm Jonas—nice to meet you!",
              contrastExampleB: "Hi Jonas, great to finally connect on this call.",
            },
          ],
          everydayUsageNotes: [
            'Adding "actually" or "originally" gives natural nuance: "I\'m originally from Seville, though I\'m based in Lyon now."',
          ],
        },
        grammarFocusSummary:
          'Connect SVO clauses accurately using Subject Pronouns, Word Order, and clean punctuation without run-ons.',
        grammarRules: [
          {
            ruleTitle: 'Compound Clause Connection (FANBOYS)',
            pattern: 'Clause 1 + , + (and / but / so) + Clause 2',
            explanation: 'Join two complete thoughts with a comma and a coordinating conjunction rather than a comma alone.',
            examples: ['I grew up in Cairo, but I moved to Ottawa last spring.'],
          },
          {
            ruleTitle: 'Present Simple for Role + Reason',
            pattern: 'I work in [field] / I specialize in [area] + because/so...',
            explanation: 'Express steady career or study roles concisely.',
            examples: ['I work in logistics, so clear communication is essential for me.'],
          },
        ],
        vocabularyList: [
          { id: 'd01_i_v1', word: 'originally', partOfSpeech: 'adverb', pronunciationGuide: '/əˈrɪdʒənəli/', meaning: 'at the beginning; where you came from before moving', example: "I'm originally from Naples, though I live in Zurich now.", collocation: 'originally from' },
          { id: 'd01_i_v2', word: 'specialize in', partOfSpeech: 'verb phrase', meaning: 'to focus your study or work on one particular area', example: 'Our small agency specializes in mobile apps.', collocation: 'specialize in design' },
          { id: 'd01_i_v3', word: 'background', partOfSpeech: 'noun', pronunciationGuide: '/ˈbækɡraʊnd/', meaning: 'your past education, work experience, and upbringing', example: 'She has a strong background in finance.', collocation: 'educational background' },
          { id: 'd01_i_v4', word: 'based in', partOfSpeech: 'adjective phrase', meaning: 'having your main home or workplace in a city', example: 'Our team is based in Singapore.', collocation: 'currently based in' },
          { id: 'd01_i_v5', word: 'fluent', partOfSpeech: 'adjective', pronunciationGuide: '/ˈfluːənt/', meaning: 'able to speak a language smoothly and clearly', example: 'I want to become more fluent in spoken English.', collocation: 'become fluent in' },
          { id: 'd01_i_v6', word: 'look forward to', partOfSpeech: 'phrasal verb', meaning: 'to feel happy and excited about something coming soon', example: 'I look forward to collaborating with everyone.', collocation: 'look forward to + -ing' },
        ],
        usefulPhrases: [
          { id: 'd01_i_p1', phrase: "I'm originally from..., though I'm based in... now.", meaning: 'Share both your hometown and current city smoothly', whenToUse: 'Networking or meeting international peers', example: "I'm originally from Busan, though I'm based in Berlin now." },
          { id: 'd01_i_p2', phrase: 'What brings you here today?', meaning: 'Natural opener at events, workshops, or groups', whenToUse: 'Starting conversation after names', example: 'Great workshop so far—what brings you here today?' },
          { id: 'd01_i_p3', phrase: 'How long have you been in this field?', meaning: 'Polite follow-up about someone’s work or studies', whenToUse: 'Professional or study introductions', example: 'Software testing sounds interesting. How long have you been in this field?' },
        ],
        dialogue: {
          title: 'Cross-Team Project Kickoff',
          setting: 'Two colleagues meet before an online design review.',
          lines: [
            { speaker: 'Priya', text: "Hi Liam! Great to finally meet you. I'm Priya from the marketing team." },
            { speaker: 'Liam', text: "Nice to meet you too, Priya! I'm based in Dublin, and I handle user research." },
            { speaker: 'Priya', text: "Oh, that's helpful—we're updating our onboarding screen next week, so your insights will really help." },
            { speaker: 'Liam', text: "Definitely. By the way, how long have you been with the company?" },
            { speaker: 'Priya', text: 'About two years now. Before this, I worked in retail management.' },
          ],
        },
        speakingActivity: {
          title: '30-Second Contextual Introduction',
          instruction: 'Introduce your name, where you are based, what you focus on, and one personal goal.',
          targetPhrase: "Hi, I'm David. I'm originally from Lima, though I'm based in Madrid now, and I work in healthcare.",
          followUpPrompt: 'Record a 2–3 sentence introduction linking your background to why you are learning English.',
          sampleResponse: "Hi, I'm Leila. I'm based in Rabat and work in customer operations, so I'm practicing English to run smoother client calls.",
          pronunciationTip: 'Keep the pitch slightly rising after "now," to signal more information is coming.',
        },
        listeningActivity: {
          title: 'Online Study Group Kickoff',
          speakerContext: 'Listen to Hannah introducing her background and goal, then answer the questions.',
          scriptLines: [
            { speaker: 'Hannah', text: "Hello everyone! I'm Hannah Park. I'm originally from Daegu, though I've been based in Toronto for the past year." },
            { speaker: 'Hannah', text: 'My background is in environmental science, and right now I analyze water quality reports for local municipalities.' },
            { speaker: 'Hannah', text: "I joined this 30-day programme because I often present technical findings in English, and I want my spoken transitions to sound clearer and more confident." },
          ],
          questions: [
            { id: 'd01_i_l1', focus: 'main_idea', question: 'Why did Hannah join the 30-day programme?', options: ['To improve spoken clarity for presentations', 'To change her job to cooking', 'To apply for a Canadian passport', 'To learn basic numbers'], correctIndex: 0, explanation: 'She wants her spoken transitions to sound clearer and more confident when presenting findings.' },
            { id: 'd01_i_l2', focus: 'detail', question: 'Where does Hannah live now?', options: ['Daegu', 'Toronto', 'Vancouver', 'London'], correctIndex: 1, explanation: 'She says she has been "based in Toronto for the past year."' },
            { id: 'd01_i_l3', focus: 'vocabulary', question: 'What does "background" refer to in her talk?', options: ['Her webcam wallpaper', 'Her education and work experience', 'Her favorite weekend sport', 'Her travel ticket'], correctIndex: 1, explanation: 'She connects her "background in environmental science" directly to her current job.' },
          ],
        },
        readingPassage: {
          title: 'Why Clear Openers Shape Every Conversation',
          textType: 'Practical Communication Article',
          paragraphs: [
            'Most people decide how comfortable they feel in a conversation within the first thirty seconds. When someone introduces themselves with rushed fragments or stops after just their name, the other speaker often struggles to find an easy topic to continue.',
            'A balanced introduction usually includes three simple parts: who you are, a brief detail about your current work, studies, or interests, and one open question back to the listener. Even short connector words such as "though," "so," and "actually" help turn a list of separate facts into natural conversation.',
          ],
        },
        readingQuestions: [
          { id: 'd01_i_r1', focus: 'main_idea', question: 'What is the main point of the article?', options: ['Balanced 3-part introductions make conversations smoother', 'People should memorize long speeches', 'Connectors are only for formal essays', 'Thirty seconds is too short to greet someone'], correctIndex: 0, explanation: 'Paragraph 2 explains the three-part formula plus simple connectors to keep conversation flowing.' },
          { id: 'd01_i_r2', focus: 'detail', question: 'What helps link separate facts into natural speech according to the author?', options: ['Speaking as fast as possible', 'Avoiding personal interests', 'Using short connectors like "though" and "so"', 'Skipping follow-up questions'], correctIndex: 2, explanation: 'The article specifically highlights connectors such as "though", "so", and "actually".' },
          { id: 'd01_i_r3', focus: 'inference', question: 'What happens when a speaker only says their name and stops?', options: ['The listener may find it harder to continue smoothly', 'Everyone starts laughing', 'The meeting finishes immediately', 'Pronunciation automatically improves'], correctIndex: 0, explanation: 'Paragraph 1 notes that stopping after just a name leaves the other speaker searching for an easy topic.' },
        ],
        writingActivity: {
          title: 'Write a Connected Networking Introduction',
          activityType: 'paragraph',
          instruction: 'Write a 4–5 sentence introduction combining where you are from/based, what you do, and why you are strengthening your English—using at least two connectors ("and", "though", "so", or "because").',
          starterTemplate: "Hi! I'm ... I'm originally from ..., though I'm currently based in ...\nRight now I work in / study ..., so I'm practicing English to ...",
          targetWordCount: '50–80 words',
          checklist: [
            'Did you avoid comma splices between independent clauses?',
            'Did you keep subject pronouns explicit after conjunctions?',
            'Did you include a clear purpose or follow-up question?',
          ],
          sampleResponse: "Hi! I'm Mateo. I'm originally from Córdoba, though I'm currently based in Santiago. I coordinate client projects for an education platform, so I write emails and join team calls in English every day. Outside work, I enjoy cycling and cooking, and I'm looking forward to speaking more smoothly this month.",
        },
        guidedPractice: [
          { id: 'd01_i_gp1', instruction: 'Join smoothly without a comma splice', prompt: 'I work in hospitality. I meet travelers from everywhere.', modelAnswer: 'I work in hospitality, so I meet travelers from everywhere.' },
          { id: 'd01_i_gp2', instruction: 'Upgrade with natural phrasing', prompt: 'I am born in Warsaw but I live in Prague now.', modelAnswer: "I'm originally from Warsaw, though I'm based in Prague now." },
        ],
        interactiveExercises: [
          {
            id: 'd01_i_ex1',
            type: 'sentence_correction',
            prompt: 'Fix the comma splice: "My background is in IT, I handle cloud security now."',
            correctAnswer: 'My background is in IT, and I handle cloud security now.',
            acceptableAnswers: ['My background is in IT, so I handle cloud security now.', 'My background is in IT. I handle cloud security now.'],
            hint: 'Add a coordinating conjunction (", and" / ", so") or split into two sentences.',
            explanation: 'Joining two full clauses with only a comma creates a comma splice error.',
          },
          {
            id: 'd01_i_ex2',
            type: 'fill_in_blank',
            prompt: 'Complete the idiom: "I look forward ___ meeting your team on Monday."',
            correctAnswer: 'to',
            acceptableAnswers: ['to'],
            hint: '"Look forward" always pairs with this preposition before a noun or -ing verb.',
            explanation: 'Use "look forward to + noun/-ing" ("to" is a preposition here, not an infinitive marker).',
          },
          {
            id: 'd01_i_ex3',
            type: 'multiple_choice',
            prompt: 'Which option sounds most natural in a team kickoff?',
            options: [
              "I'm based in Seoul, and I specialize in product support.",
              'Base in Seoul am I, specializing product support.',
              'I am specializing to product support in Seoul.',
              'Me based Seoul and specialize product support.',
            ],
            correctAnswer: "I'm based in Seoul, and I specialize in product support.",
            hint: 'Check preposition pairing: "based in" and "specialize in".',
            explanation: 'Both "based in [city]" and "specialize in [area]" are standard natural collocations.',
          },
          {
            id: 'd01_i_ex4',
            type: 'reorder_words',
            prompt: 'Build a natural introduction sentence:',
            correctAnswer: "I'm originally from Oslo, though I live in Vienna now.",
            acceptableAnswers: ["I am originally from Oslo, though I live in Vienna now."],
            hint: 'Start with "I\'m originally from Oslo," followed by the contrast clause.',
            explanation: 'Using "though" smoothly contrasts your hometown with your current residence.',
          },
          {
            id: 'd01_i_ex5',
            type: 'matching',
            prompt: 'Match each phrase to its communicative purpose:',
            matchingPairs: [
              { left: "I'm originally from...", right: 'Naming your hometown' },
              { left: 'I specialize in...', right: 'Stating your main work focus' },
              { left: 'What brings you here?', right: 'Opening a conversation smoothly' },
              { left: 'I look forward to working together.', right: 'Closing warmly' },
            ],
            hint: 'Think about which part of a conversation each phrase fits.',
            explanation: 'Clear openers, role descriptions, and warm closings organize any introduction.',
          },
        ],
        dailyQuiz: [
          { id: 'd01_int_q1', question: 'Which sentence avoids a comma splice?', options: ['I study engineering, I enjoy robotics.', 'I study engineering, and I enjoy robotics.', 'Study engineering, and enjoy robotics.', 'I studying engineering, so enjoy robotics.'], correctIndex: 1, explanation: 'Two independent clauses need a comma + coordinating conjunction (", and") or a period/semicolon.' },
          { id: 'd01_int_q2', question: 'Choose the accurate preposition: "She has a strong background ___ finance."', options: ['on', 'at', 'in', 'with'], correctIndex: 2, explanation: 'We say "a background in [field]".' },
          { id: 'd01_int_q3', question: 'Complete correctly: "We look forward to ___ with you soon."', options: ['speak', 'speaking', 'spoke', 'spoken'], correctIndex: 1, explanation: 'Because "to" in "look forward to" is a preposition, follow it with a gerund (-ing).' },
          { id: 'd01_int_q4', question: 'Which follow-up keeps small talk open instead of ending it?', options: ['Okay, goodbye.', 'What brings you to today’s workshop?', 'My name is short.', 'Yes, it is.'], correctIndex: 1, explanation: 'An open-ended WH-question naturally invites the other speaker to respond.' },
          { id: 'd01_int_q5', question: 'What does "currently based in Rome" mean?', options: ['Born in Rome centuries ago', 'Living/working mainly in Rome right now', 'Visiting Rome for two hours', 'Unable to travel to Rome'], correctIndex: 1, explanation: '"Based in" indicates where someone primarily lives or works at present.' },
        ],
        commonMistakes: [
          { incorrect: 'I am looking forward to meet you.', correct: 'I am looking forward to meeting you.', why: '"To" after "look forward" is a preposition, so the next verb must end in -ing.' },
          { incorrect: 'Actually I am living here since 2022.', correct: 'Currently I have been living here since 2022.', why: 'Use "currently" (not "actually") for "right now", and Present Perfect Continuous with "since 2022".' },
        ],
        revisionSummary: 'Today you strengthened compound SVO clarity, natural networking collocations ("originally from", "based in", "specialize in"), and open-ended follow-up questions.',
        dailyChallenge: {
          title: 'Two-Context Introduction Swap',
          task: 'Say a 25-second casual introduction to a neighbor, then adapt the same facts into a crisp 25-second introduction for a team meeting.',
          successTip: 'Notice how register changes ("Hi, I\'m..." + hobby vs. "Good to connect" + specialization).',
        },
        completionCriteria: [
          'Review comma-splice avoidance and collocation rules.',
          'Practice speaking and listening tasks.',
          'Complete all 5 interactive exercises.',
          'Score 70%+ on the Intermediate Daily Quiz.',
        ],
      },
      Advanced: {
        level: 'Advanced',
        cefrReference: 'C1-C2',
        title: 'Day 01 · Strategic Introductions & High-Impact Sentence Control',
        subtitle: 'Calibrating register, front-loaded appositives, and concise audience-aware openings',
        introduction:
          'At C1–C2 level, introductions are judged on clarity, economy of words, and register fit. Today you will shape concise openings using appositives, subordinate lead-ins, and varied sentence rhythm.',
        learningObjectives: [
          'Adapt self-introductions effortlessly across executive, academic, and informal social contexts.',
          'Use appositive phrases and participle/adverbial lead-ins without creating dangling modifiers.',
          'Contrast crisp simple sentences with nuanced complex structures for emphasis.',
          'Eliminate wordy filler phrases while sounding warm and natural.',
        ],
        estimatedMinutes: 25,
        mainExplanation: {
          whatItMeans:
            'High-level introductions condense background and current relevance into 2–3 well-paced sentences—balancing precision with warmth so listeners immediately grasp your role and perspective.',
          whenUsed:
            'Panel introductions, cross-cultural leadership calls, interviews, and thoughtful social conversations.',
          howItWorks:
            'Use a clean appositive or initial modifier tied tightly to the subject: "Having spent five years in supply-chain analytics, I now lead vendor operations across EMEA." Ensure the subject immediately after the comma matches the actor.',
          correctVsIncorrect: [
            { incorrect: 'Working in Berlin for six years, my focus shifted toward UX strategy.', correct: 'After working in Berlin for six years, I shifted my focus toward UX strategy.', why: '"My focus" did not work in Berlin; match the grammatical subject to the opening phrase to avoid a dangling modifier.' },
            { incorrect: 'Let me briefly introduce myself, I am overseeing regional partnerships.', correct: 'Let me briefly introduce myself: I oversee regional partnerships.', why: 'Avoid comma splices; use a colon or start a fresh sentence, and prefer Present Simple over unnecessary continuous for permanent duties.' },
          ],
          whyMistakesHappen:
            'Advanced speakers frequently stack participial openers ahead of abstract noun subjects ("my goal", "my role"), unintentionally detaching the actor from the action.',
          comparisons: [
            {
              relatedConcept: 'Present Simple ("I oversee...") vs. Present Continuous ("I\'m overseeing...")',
              differenceSummary: 'Present Simple conveys established responsibility; Present Continuous frames a temporary or newly assigned mandate.',
              contrastExampleA: 'I oversee compliance for three European offices.',
              contrastExampleB: "This quarter, I'm overseeing the migration to a new audit platform.",
            },
          ],
          everydayUsageNotes: [
            'Strong openings end cleanly with an outward-facing bridge ("I\'m keen to hear how your team approaches...") rather than trailing off with "so yeah."',
          ],
        },
        grammarFocusSummary:
          'Synthesize SVO precision with appositives, subject-aligned opening modifiers, and register control (Module 01 & Module 18 concepts).',
        grammarRules: [
          {
            ruleTitle: 'Subject Alignment After Opening Participles',
            pattern: '[Participle / Prepositional Phrase], [True Actor Subject] + Verb...',
            explanation: 'Whatever noun follows the comma MUST be the logical subject performing the opening phrase.',
            examples: ['Trained as a civil engineer, Maya now advises municipal transit projects.'],
          },
          {
            ruleTitle: 'Strategic Appositives',
            pattern: 'Subject, [concise noun phrase], + Verb...',
            explanation: 'Embed credentials unobtrusively instead of adding clunky extra "who is" clauses.',
            examples: ['My co-lead, a former clinical pharmacist, handles regulatory review.'],
          },
        ],
        vocabularyList: [
          { id: 'd01_a_v1', word: 'oversee', partOfSpeech: 'verb', pronunciationGuide: '/ˌoʊvərˈsiː/', meaning: 'to supervise or manage an operation or team responsibly', example: 'I oversee onboarding across four regional hubs.', collocation: 'oversee operations' },
          { id: 'd01_a_v2', word: 'transition into', partOfSpeech: 'phrasal verb', meaning: 'to move gradually and intentionally from one role or field into another', example: 'She transitioned into product policy after a decade in journalism.', collocation: 'transition into leadership' },
          { id: 'd01_a_v3', word: 'cross-functional', partOfSpeech: 'adjective', meaning: 'involving people from different departments working together', example: 'Most of our initiatives require cross-functional alignment.', collocation: 'cross-functional team' },
          { id: 'd01_a_v4', word: 'concise', partOfSpeech: 'adjective', pronunciationGuide: '/kənˈsaɪs/', meaning: 'expressing much in few well-chosen words', example: 'A concise opener respects everyone’s time.', collocation: 'clear and concise' },
          { id: 'd01_a_v5', word: 'nuance', partOfSpeech: 'noun', pronunciationGuide: '/ˈnjuːɑːns/', meaning: 'a subtle distinction in meaning, tone, or expression', example: 'Register nuance shapes how peers perceive your message.', collocation: 'subtle nuance' },
          { id: 'd01_a_v6', word: 'keen to', partOfSpeech: 'adjective phrase', meaning: 'eager or genuinely interested in doing something', example: "I'm keen to compare notes on your launch timeline.", collocation: 'keen to explore' },
        ],
        usefulPhrases: [
          { id: 'd01_a_p1', phrase: 'To give you the quick context...', meaning: 'Signal a focused 1–2 sentence background summary', whenToUse: 'Briefings, panels, or new stakeholder calls', example: 'To give you the quick context, our group audits energy data for mid-sized cities.' },
          { id: 'd01_a_p2', phrase: "I'm particularly interested in how your side approaches...", meaning: 'Pivot gracefully from your intro to inviting the other speaker’s view', whenToUse: 'Networking or collaborative meetings', example: "I'm particularly interested in how your side approaches user retention." },
          { id: 'd01_a_p3', phrase: 'Earlier in my career, I..., which led me to...', meaning: 'Connect past trajectory smoothly to current focus', whenToUse: 'Interviews or mentor meetings', example: 'Earlier in my career, I taught secondary math, which led me into curriculum design.' },
        ],
        dialogue: {
          title: 'Pre-Panel Roundtable',
          setting: 'Two speakers introduce themselves before an urban sustainability discussion.',
          lines: [
            { speaker: 'Dr. Nair', text: "Good morning—I'm Kavita Nair. Having researched urban heat islands for eight years, I now advise city planners on street-tree policy." },
            { speaker: 'Tomas', text: "Great to meet you, Kavita. I'm Tomas Lindqvist, a municipal transport analyst in Gothenburg." },
            { speaker: 'Dr. Nair', text: 'Your work sounds closely tied to ours. Are you looking mainly at bus corridors or cycling networks?' },
            { speaker: 'Tomas', text: "Both, actually—though this year I'm focusing on shaded pedestrian routes around transit hubs, so I'm keen to hear your perspective." },
          ],
        },
        speakingActivity: {
          title: 'Executive 20-Second Hook + Bridge',
          instruction: 'Deliver a crisp introduction combining a participle lead-in or appositive with a clear bridge question.',
          targetPhrase: 'Having spent six years in editorial publishing, I now lead content strategy for multilingual education tools.',
          followUpPrompt: 'Record your own 2-sentence introduction using Present Simple for ongoing duties and a warm closing question.',
          sampleResponse: 'Trained as an industrial designer, I now oversee accessibility testing at a healthcare studio. I would love to hear what brought you into this space.',
          pronunciationTip: 'Pause cleanly for 0.3 seconds after the opening clause so the main subject lands clearly.',
        },
        listeningActivity: {
          title: 'Keynote Workshop Introductions',
          speakerContext: 'Listen to Marco introduce himself to a working group, then answer the questions.',
          scriptLines: [
            { speaker: 'Marco', text: "Good afternoon, everyone. I'm Marco Bellini, a systems architect with a small renewable-grid consultancy in Turin." },
            { speaker: 'Marco', text: 'Earlier in my career, I spent seven years maintaining hydroelectric turbines, which gave me firsthand appreciation for why field engineers and software planners need a shared vocabulary.' },
            { speaker: 'Marco', text: "For the next six months, I'm overseeing pilot deployments in rural districts, and I'm keen to compare practical lessons with others here." },
          ],
          questions: [
            { id: 'd01_a_l1', focus: 'main_idea', question: 'How does Marco connect his past work to his current role?', options: ['Field turbine maintenance showed him why engineers and planners must communicate clearly', 'He regrets leaving hydroelectric work completely', 'He now works solely in software sales', 'He plans to retire in six months'], correctIndex: 0, explanation: 'He says his seven years with turbines gave him firsthand appreciation for a shared vocabulary.' },
            { id: 'd01_a_l2', focus: 'detail', question: 'Why does Marco use "I\'m overseeing" in the final sentence?', options: ['Because it is a bounded six-month pilot mandate', 'Because Present Simple is grammatically impossible', 'Because he is unsure of his job title', 'Because the project ended last year'], correctIndex: 0, explanation: 'A temporary six-month assignment fits Present Continuous ("For the next six months, I\'m overseeing...").' },
            { id: 'd01_a_l3', focus: 'vocabulary', question: 'What does "firsthand appreciation" mean here?', options: ['Financial profit', 'Direct personal understanding gained from experience', 'Secondhand rumor', 'Formal written permission'], correctIndex: 1, explanation: '"Firsthand" means learned directly by doing the work yourself.' },
          ],
        },
        readingPassage: {
          title: 'Precision Without Stiffness in First Impressions',
          textType: 'Editorial Analysis',
          paragraphs: [
            'Strong communicators rarely treat an introduction as a résumé recital. Listing five past titles in chronological order often buries the single insight that makes your current work relevant to the room.',
            'Instead, effective speakers anchor their introduction in one concise sentence of identity—often using an appositive or a well-aligned opening phrase—followed immediately by a shared bridge of curiosity. Precision eliminates clutter, while genuine curiosity prevents precision from sounding rehearsed or cold.',
          ],
        },
        readingQuestions: [
          { id: 'd01_a_r1', focus: 'main_idea', question: 'What criticism does the passage make about listing five past titles?', options: ['It obscures the most relevant current point', 'It takes fewer than ten seconds', 'It uses too many simple sentences', 'It violates punctuation rules'], correctIndex: 0, explanation: 'Paragraph 1 states that listing titles often "buries the single insight" relevant to the listeners.' },
          { id: 'd01_a_r2', focus: 'inference', question: 'Why does the author pair "precision" with "a shared bridge of curiosity"?', options: ['To avoid sounding cold or overly scripted', 'To double the speaking time', 'To replace all pronouns', 'To avoid answering questions'], correctIndex: 0, explanation: 'Paragraph 2 explains that curiosity stops concise precision from feeling "rehearsed or cold."' },
          { id: 'd01_a_r3', focus: 'vocabulary_in_context', question: 'In context, "anchor" most nearly means:', options: ['Drop into water', 'Ground or center firmly', 'Complicate deliberately', 'Repeat endlessly'], correctIndex: 1, explanation: 'To "anchor" an introduction in one concise sentence means to build its foundation around that sentence.' },
        ],
        writingActivity: {
          title: 'Draft a 2-Register Introduction Set',
          activityType: 'paragraph',
          instruction: 'Write two concise 2-sentence introductions for yourself: (A) a sharp professional conference opener using an appositive or subject-aligned participle clause, and (B) a warm, relaxed social opener.',
          starterTemplate: 'A (Professional): Having worked in ..., I now ..., and I am keen to ...\nB (Social): Hi, I\'m ... Outside work, I ...',
          targetWordCount: '60–100 words',
          checklist: [
            'Does the subject right after any opening comma match the doer of that opening phrase?',
            'Did you avoid redundant filler ("basically, I kind of just...")?',
            'Is there a clear contrast in tone between A and B?',
          ],
          sampleResponse: "A (Professional): Trained in biomedical editing, I now lead clarity reviews for patient-facing clinical guides at a health publisher. I'm especially interested in how your team tests plain-language readability.\nB (Social): Hi, I'm Nora—I edit medical booklets by day and spend most weekends trying not to overwater my balcony tomatoes. What brought you out tonight?",
        },
        guidedPractice: [
          { id: 'd01_a_gp1', instruction: 'Eliminate the dangling modifier', prompt: 'Having managed hospital teams for ten years, patient trust became my top priority.', modelAnswer: 'Having managed hospital teams for ten years, I made patient trust my top priority.' },
          { id: 'd01_a_gp2', instruction: 'Condense into a crisp appositive', prompt: 'I am Kenji. I am a senior acoustic designer from Osaka.', modelAnswer: "I'm Kenji, a senior acoustic designer from Osaka." },
        ],
        interactiveExercises: [
          {
            id: 'd01_a_ex1',
            type: 'sentence_correction',
            prompt: 'Fix the dangling modifier: "Living in Zurich for a decade, Swiss train punctuality felt completely normal to me."',
            correctAnswer: 'Having lived in Zurich for a decade, I found Swiss train punctuality completely normal.',
            acceptableAnswers: ['Living in Zurich for a decade, I found Swiss train punctuality completely normal.', 'After living in Zurich for a decade, I found Swiss train punctuality completely normal.'],
            hint: 'Make "I" the subject immediately after the opening comma.',
            explanation: 'Train punctuality was not living in Zurich; aligning "I" after the comma resolves the dangling modifier.',
          },
          {
            id: 'd01_a_ex2',
            type: 'multiple_choice',
            prompt: 'Which option uses an appositive cleanly without punctuation errors?',
            options: [
              'My colleague, a former litigation lawyer, now mediates workplace disputes.',
              'My colleague a former litigation lawyer now mediates workplace disputes.',
              'My colleague, who former litigation lawyer, mediates disputes.',
              'My colleague, a former litigation lawyer mediates, disputes.',
            ],
            correctAnswer: 'My colleague, a former litigation lawyer, now mediates workplace disputes.',
            hint: 'Non-essential appositives take matching commas on both sides.',
            explanation: 'Set off a descriptive noun phrase ("a former litigation lawyer") cleanly with paired commas.',
          },
          {
            id: 'd01_a_ex3',
            type: 'fill_in_blank',
            prompt: 'Fill in the precise verb: "She ___ logistics for three distribution centers across the region."',
            correctAnswer: 'oversees',
            acceptableAnswers: ['manages', 'coordinates', 'leads'],
            hint: 'Use a strong third-person singular Present Simple verb meaning "supervises".',
            explanation: '"Oversees" captures high-level ongoing responsibility cleanly in Present Simple.',
          },
          {
            id: 'd01_a_ex4',
            type: 'reorder_words',
            prompt: 'Build a clean sentence with an initial participle clause:',
            correctAnswer: 'Trained as an architect, she now designs public libraries.',
            acceptableAnswers: ['Trained as an architect, she now designs public libraries'],
            hint: 'Place the past participle phrase first, then "she" right after the comma.',
            explanation: '"She" matches "Trained as an architect", giving crisp executive conciseness.',
          },
          {
            id: 'd01_a_ex5',
            type: 'short_writing',
            prompt: 'Rewrite wordily phrased text concisely (under 15 words): "At the present moment in time, I am a person who is working in digital accessibility."',
            correctAnswer: 'Currently, I work in digital accessibility.',
            acceptableAnswers: ['I currently work in digital accessibility.', 'Right now, I work in digital accessibility.'],
            hint: 'Cut filler like "At the present moment in time" and "a person who is".',
            explanation: 'Strong C1–C2 style replaces empty padding with direct verbs and clean modifiers.',
          },
        ],
        dailyQuiz: [
          { id: 'd01_adv_q1', question: 'Which sentence contains a dangling modifier?', options: ['Working late last night, I finished the briefing.', 'Working late last night, the report was finally finished.', 'Having reviewed the data, Maya revised her forecast.', 'Based in Lisbon, our director travels monthly.'], correctIndex: 1, explanation: '"The report" cannot work late last night; the true actor is missing after the comma.' },
          { id: 'd01_adv_q2', question: 'When is Present Continuous ("I\'m overseeing...") preferable to Present Simple ("I oversee...") in an intro?', options: ['For a temporary 3-month interim assignment', 'For a permanent career identity', 'Whenever you speak to strangers', 'It is never grammatical in introductions'], correctIndex: 0, explanation: 'Present Continuous highlights a temporary or time-bounded mandate.' },
          { id: 'd01_adv_q3', question: 'What is the grammatical role of "a former marine biologist" in "Dr. Sato, a former marine biologist, directs the museum"?', options: ['Predicate nominative', 'Appositive noun phrase', 'Subordinating conjunction', 'Dangling participle'], correctIndex: 1, explanation: 'It renames the noun "Dr. Sato" directly between paired commas.' },
          { id: 'd01_adv_q4', question: 'Which phrasing best bridges an introduction outward to the listener?', options: ['And that is everything about me, done.', 'I\'m keen to hear how your team tackles localization.', 'Please ask no questions right now.', 'Anyway, I already talked enough.'], correctIndex: 1, explanation: 'Inviting the listener’s perspective smoothly transitions from introduction to dialogue.' },
          { id: 'd01_adv_q5', question: 'Identify the cleanest revision of "I transitioned into finance, my previous job was journalism":', options: ['I transitioned into finance, so my previous job was journalism.', 'Transitioning into finance, my previous job was journalism.', 'After working in journalism, I transitioned into finance.', 'I transitioned into finance; being journalism before.'], correctIndex: 2, explanation: 'Subordinating the earlier career cleanly removes the comma splice and improves flow.' },
        ],
        commonMistakes: [
          { incorrect: 'Being new to the board, my opinion is still forming.', correct: 'Being new to the board, I am still forming my opinion.', why: '"My opinion" is not new to the board; align "I" right after the comma.' },
          { incorrect: "I'm loving working in cross-functional teams for five years.", correct: "I've enjoyed working in cross-functional teams for five years.", why: 'Duration ("for five years") up to the present calls for Present Perfect rather than continuous.' },
        ],
        revisionSummary: 'Today you mastered concise, high-impact introductions using paired appositives, subject-aligned opening modifiers, and calibrated register.',
        dailyChallenge: {
          title: 'Two-Sentence Pitch Without Filler',
          task: 'Record yourself giving an accurate 2-sentence introduction with zero filler words ("um", "kind of", "basically") and one thoughtful question.',
          successTip: 'Silence for half a second between clauses sounds more authoritative than filler sounds.',
        },
        completionCriteria: [
          'Analyze register differences and participle alignment.',
          'Complete listening, reading, and speaking activities.',
          'Pass all 5 interactive exercises including concise rewrite.',
          'Score 70%+ on the Advanced Daily Quiz.',
        ],
      },
    },
  },

  // =========================================================================
  // DAY 02 — Everyday Vocabulary & Common Expressions
  // =========================================================================
  {
    dayNumber: 2,
    dayId: 'day_02',
    weekLabel: 'Week 1 · Foundations',
    weekTheme: 'Core Communication & Everyday Structure',
    levels: {
      Beginner: {
        level: 'Beginner',
        cefrReference: 'A1-A2',
        title: 'Day 02 · Everyday Vocabulary & Common Expressions',
        subtitle: 'High-frequency daily nouns, polite phrases, and natural responses',
        introduction:
          'Words and short polite expressions are the fuel of daily communication. Today you will build a reliable toolkit of everyday nouns and natural expressions for saying please, thank you, excuse me, and sorry.',
        learningObjectives: [
          'Use countable singular/plural nouns with "a", "an", or "-s" accurately.',
          'Choose the right polite expression ("Excuse me" vs. "I\'m sorry" vs. "Pardon?").',
          'Recognize and pronounce high-frequency everyday objects and routines.',
          'Respond politely when someone thanks you or apologizes.',
        ],
        estimatedMinutes: 20,
        mainExplanation: {
          whatItMeans:
            'Everyday vocabulary covers common objects (keys, wallet, phone, water, ticket) paired with short social expressions that keep interactions warm and respectful.',
          whenUsed:
            'At home, on buses, in shops, at cafés, and in messages with friends or coworkers.',
          howItWorks:
            'Use "a" before consonant sounds ("a key", "a phone") and "an" before vowel sounds ("an umbrella", "an hour"). For more than one, drop "a/an" and add "-s/-es" ("two tickets", "three boxes").',
          correctVsIncorrect: [
            { incorrect: 'I need a water and a keys.', correct: 'I need some water and my keys.', why: '"Water" is uncountable (never "a water"), and plural "keys" never takes "a".' },
            { incorrect: 'Sorry, can you pass please? (getting past someone)', correct: 'Excuse me, could I get past, please?', why: 'Use "Excuse me" before getting someone’s attention or passing by; use "Sorry" after bumping or making a mistake.' },
          ],
          whyMistakesHappen:
            'Learners often translate "sorry" and "excuse me" using one word from their native language, or add "a" to uncountable nouns like "water" and "advice".',
          comparisons: [
            {
              relatedConcept: 'Excuse me vs. Sorry',
              differenceSummary: 'Say "Excuse me" before interrupting or moving past someone; say "Sorry" after an accidental mistake.',
              contrastExampleA: 'Excuse me, is this seat free?',
              contrastExampleB: 'Sorry, I stepped on your bag.',
            },
            {
              relatedConcept: 'Thanks vs. You’re welcome / No problem',
              differenceSummary: '"You\'re welcome" is polite everywhere; "No problem" is warm and relaxed.',
              contrastExampleA: 'Thank you for holding the door. — You’re welcome!',
              contrastExampleB: 'Thanks for texting back! — No problem.',
            },
          ],
          everydayUsageNotes: [
            'If you miss a word in conversation, smile and say "Sorry, could you say that again?" instead of staying silent.',
          ],
        },
        grammarFocusSummary:
          'Practice Nouns, Countable/Uncountable basics, Indefinite Articles (a/an), and natural Interjections.',
        grammarRules: [
          {
            ruleTitle: 'A vs. An by Sound (Not Spelling)',
            pattern: 'a + consonant sound | an + vowel sound (a, e, i, o, u)',
            explanation: 'Listen to the first sound of the next word: "an apple", "an hour" (silent h), "a university" (sounds like "you").',
            examples: ['an email', 'a ticket', 'an umbrella'],
          },
          {
            ruleTitle: 'Polite Question Softeners',
            pattern: 'Excuse me, ... | ..., please. | Could you repeat that?',
            explanation: 'Adding "please" at the end turns a direct command into a polite request.',
            examples: ['A bottle of water, please.', 'Excuse me, what time is it?'],
          },
        ],
        vocabularyList: [
          { id: 'd02_b_v1', word: 'keys', partOfSpeech: 'noun (plural)', pronunciationGuide: '/kiːz/', meaning: 'metal tools used to open doors or start cars', example: 'I always check my keys before leaving home.', collocation: 'house keys' },
          { id: 'd02_b_v2', word: 'wallet', partOfSpeech: 'noun', pronunciationGuide: '/ˈwɒlɪt/', meaning: 'a small pocket case for money and cards', example: 'Keep your wallet safe on the bus.', collocation: 'in my wallet' },
          { id: 'd02_b_v3', word: 'umbrella', partOfSpeech: 'noun', pronunciationGuide: '/ʌmˈbrelə/', meaning: 'an object you hold over your head in the rain', example: 'Take an umbrella—it looks cloudy.', collocation: 'carry an umbrella' },
          { id: 'd02_b_v4', word: 'receipt', partOfSpeech: 'noun', pronunciationGuide: '/rɪˈsiːt/', meaning: 'a paper or digital note showing what you paid', example: 'Would you like your receipt?', collocation: 'keep the receipt' },
          { id: 'd02_b_v5', word: 'schedule', partOfSpeech: 'noun', pronunciationGuide: '/ˈskedʒuːl/', meaning: 'a plan of times for work, classes, or buses', example: 'Let me check today’s bus schedule.', collocation: 'daily schedule' },
          { id: 'd02_b_v6', word: 'helpful', partOfSpeech: 'adjective', pronunciationGuide: '/ˈhelpfəl/', meaning: 'useful or willing to assist others', example: 'The staff at this station are very helpful.', collocation: 'really helpful' },
        ],
        usefulPhrases: [
          { id: 'd02_b_p1', phrase: 'Excuse me, could you say that again?', meaning: 'Polite way to ask someone to repeat', whenToUse: 'When someone speaks quickly or quietly', example: 'Sorry, it is noisy here—could you say that again?' },
          { id: 'd02_b_p2', phrase: 'No problem at all.', meaning: 'Friendly response when someone thanks or apologizes to you', whenToUse: 'Everyday helpful moments', example: 'Sorry I’m five minutes late! — No problem at all.' },
          { id: 'd02_b_p3', phrase: 'Have a great day!', meaning: 'Warm polite goodbye', whenToUse: 'Leaving shops, offices, or chats', example: 'Thanks for the coffee—have a great day!' },
        ],
        dialogue: {
          title: 'Morning Errand Before Work',
          setting: 'Leo stops at a corner café on a rainy morning.',
          lines: [
            { speaker: 'Barista', text: 'Good morning! How can I help you?' },
            { speaker: 'Leo', text: 'Hi! A small black coffee and a bottle of water, please.' },
            { speaker: 'Barista', text: 'Sure. That is four dollars. Would you like a receipt?' },
            { speaker: 'Leo', text: 'No, thank you. Oh—excuse me, is that umbrella by the door yours?' },
            { speaker: 'Barista', text: 'Ah, yes, thank you! You saved me from the rain. Have a great day!' },
            { speaker: 'Leo', text: "You're welcome! See you tomorrow." },
          ],
        },
        speakingActivity: {
          title: 'Polite Requests & Everyday Clarity',
          instruction: 'Listen carefully to the stress on "Excuse me" and "please", then record aloud.',
          targetPhrase: 'Excuse me, could you repeat that slowly, please?',
          followUpPrompt: 'Practice asking politely for a receipt or an umbrella aloud.',
          sampleResponse: 'Excuse me, I forgot my umbrella on that chair. Thank you so much!',
          pronunciationTip: 'Keep the final "p" silent in "receipt" (/rɪˈsiːt/).',
        },
        listeningActivity: {
          title: 'Lost Keys at the Office Reception',
          speakerContext: 'Listen to Rosa checking at the front desk for her missing item.',
          scriptLines: [
            { speaker: 'Rosa', text: 'Excuse me, good morning. Did anyone find a small black wallet or a set of keys near the elevator?' },
            { speaker: 'Receptionist', text: 'Let me check our lost-and-found drawer. One moment, please. Is there an umbrella key tag on it?' },
            { speaker: 'Rosa', text: 'Yes! A little yellow umbrella tag on my silver keys.' },
            { speaker: 'Receptionist', text: 'Here they are. Someone brought them in ten minutes ago.' },
            { speaker: 'Rosa', text: 'Oh, thank you so much! That is a huge help.' },
          ],
          questions: [
            { id: 'd02_b_l1', focus: 'main_idea', question: 'What is Rosa looking for?', options: ['Her office schedule', 'Her wallet or keys', 'A new umbrella to buy', 'Coffee tickets'], correctIndex: 1, explanation: 'Rosa asks if anyone found a small black wallet or a set of keys.' },
            { id: 'd02_b_l2', focus: 'detail', question: 'What is attached to Rosa’s keys?', options: ['A blue receipt', 'A yellow umbrella tag', 'A red phone case', 'A bus ticket'], correctIndex: 1, explanation: 'She says, "A little yellow umbrella tag on my silver keys."' },
            { id: 'd02_b_l3', focus: 'vocabulary', question: 'What does "huge help" mean?', options: ['Very small problem', 'Very big assistance', 'Expensive item', 'Long delay'], correctIndex: 1, explanation: 'Rosa is relieved and grateful, so "huge help" means very big assistance.' },
          ],
        },
        readingPassage: {
          title: 'Small Words That Make Daily Life Easier',
          textType: 'Everyday Tips',
          paragraphs: [
            'You do not need hundreds of rare words to sound polite and confident in English. Every day, people rely on short, friendly phrases like "Excuse me," "Thank you," "No problem," and "Have a nice weekend."',
            'Pay attention to small details as well. Countable objects like "a pen" or "an umbrella" take an article when singular, while liquids like "water" or "coffee" do not take "a" unless you say "a cup of coffee."',
          ],
        },
        readingQuestions: [
          { id: 'd02_b_r1', focus: 'main_idea', question: 'Why does the writer recommend learning short polite phrases?', options: ['They make daily communication friendly and effective right away', 'They replace all grammar rules', 'They are only used in tests', 'People rarely hear them'], correctIndex: 0, explanation: 'Paragraph 1 explains that short everyday expressions immediately help you sound polite and confident.' },
          { id: 'd02_b_r2', focus: 'detail', question: 'How can you use "a" naturally with coffee?', options: ['Say "a coffees"', 'Say "an coffee"', 'Say "a cup of coffee"', 'Say "coffee is an"'], correctIndex: 2, explanation: 'Paragraph 2 shows adding a container ("a cup of coffee") makes it countable.' },
          { id: 'd02_b_r3', focus: 'vocabulary_in_context', question: 'What does "rely on" mean in Paragraph 1?', options: ['Forget about', 'Depend on and use regularly', 'Complain about', 'Avoid saying'], correctIndex: 1, explanation: 'People "rely on" short phrases because they use and depend on them every day.' },
        ],
        writingActivity: {
          title: 'Write a Short Polite Message or Dialogue',
          activityType: 'sentence',
          instruction: 'Write 4 everyday lines: asking for something politely, thanking someone, replying warmly, and saying goodbye.',
          starterTemplate: 'A: Excuse me, could I have ...?\nB: Of course. Here is your ...\nA: Thank you so much!\nB: ...',
          targetWordCount: '25–45 words',
          checklist: [
            'Did you use "a" or "an" accurately before singular countable items?',
            'Did you include "please", "thank you", or "excuse me"?',
            'Did you end questions with a question mark (?)?',
          ],
          sampleResponse: 'A: Excuse me, could I have an extra napkin and a cup of tea, please?\nB: Certainly! Here you go.\nA: Thank you so much!\nB: You are very welcome. Have a great afternoon!',
        },
        guidedPractice: [
          { id: 'd02_b_gp1', instruction: 'Pick a or an', prompt: 'I always carry ___ umbrella and ___ notebook.', modelAnswer: 'an umbrella, a notebook' },
          { id: 'd02_b_gp2', instruction: 'Choose the right expression', prompt: 'You want to ask a stranger for the time. Start politely: "___, do you have the time?"', modelAnswer: 'Excuse me' },
        ],
        interactiveExercises: [
          {
            id: 'd02_b_ex1',
            type: 'multiple_choice',
            prompt: 'Which article fits: "It is raining, so please bring ___ umbrella."',
            options: ['a', 'an', 'two', 'many'],
            correctAnswer: 'an',
            hint: '"Umbrella" starts with a vowel sound (/ʌ/).',
            explanation: 'Use "an" before singular countable nouns starting with a vowel sound.',
          },
          {
            id: 'd02_b_ex2',
            type: 'dialogue_completion',
            prompt: 'Finish the reply naturally: Person A: "Thanks for carrying my bag!" Person B: "___"',
            options: ['Excuse me!', "You're welcome!", 'What time is it?', 'I am sorry!'],
            correctAnswer: "You're welcome!",
            hint: 'Choose the standard polite reply to "Thank you".',
            explanation: '"You\'re welcome!" (or "No problem!") responds directly to thanks.',
          },
          {
            id: 'd02_b_ex3',
            type: 'fill_in_blank',
            prompt: 'Complete the polite request: "___ me, is this the train to Central Station?"',
            correctAnswer: 'Excuse',
            acceptableAnswers: ['excuse'],
            hint: 'Two-word opener before asking a stranger a question.',
            explanation: 'Always begin interruptions or questions to strangers with "Excuse me".',
          },
          {
            id: 'd02_b_ex4',
            type: 'sentence_correction',
            prompt: 'Correct the sentence: "I forgot my keyes and my a wallet."',
            correctAnswer: 'I forgot my keys and my wallet.',
            acceptableAnswers: ['I forgot my keys and my wallet'],
            hint: 'Regular plural of "key" is "keys", and never use "my" + "a" together.',
            explanation: 'Drop "e" before "-s" in "keys" (vowel + y -> +s), and do not combine "my" and "a".',
          },
          {
            id: 'd02_b_ex5',
            type: 'matching',
            prompt: 'Match each expression to the situation:',
            matchingPairs: [
              { left: 'Excuse me', right: 'Getting someone’s attention politely' },
              { left: "I'm sorry", right: 'Apologizing after a mistake' },
              { left: 'Could you repeat that?', right: 'Asking someone to say something again' },
              { left: 'Have a great day!', right: 'Warmly ending a conversation' },
            ],
            hint: 'Distinguish getting attention vs. apologizing after an error.',
            explanation: 'Knowing when to use "Excuse me" vs. "I\'m sorry" avoids awkwardness.',
          },
        ],
        dailyQuiz: [
          { id: 'd02_beg_q1', question: 'Which noun phrase uses "an" correctly?', options: ['an key', 'an wallet', 'an umbrella', 'an schedule'], correctIndex: 2, explanation: '"Umbrella" starts with a vowel sound (/ʌ/), so it takes "an".' },
          { id: 'd02_beg_q2', question: 'You accidentally bump into someone in a store. What do you say?', options: ['You are welcome!', 'Sorry about that!', 'Excuse me, thank you!', 'What do you do?'], correctIndex: 1, explanation: 'Say "Sorry" after accidentally bumping someone.' },
          { id: 'd02_beg_q3', question: 'Which word has a silent "p" in pronunciation?', options: ['receipt', 'wallet', 'please', 'keys'], correctIndex: 0, explanation: '"Receipt" is pronounced /rɪˈsiːt/—the "p" is silent.' },
          { id: 'd02_beg_q4', question: 'Which sentence is grammatically accurate?', options: ['I need an water, please.', 'I need some water, please.', 'I need two waters keys.', 'I need a waters.'], correctIndex: 1, explanation: '"Water" is uncountable, so pair it with "some" or "a bottle of", not "a/an".' },
          { id: 'd02_beg_q5', question: 'Which expression best fits when you do not hear someone clearly?', options: ['No problem at all.', 'Could you say that again, please?', 'See you yesterday.', 'Here is your receipt.'], correctIndex: 1, explanation: '"Could you say that again, please?" politely asks for repetition.' },
        ],
        commonMistakes: [
          { incorrect: 'Thank you! — Same to you.', correct: 'Thank you! — You’re welcome! / Happy to help!', why: 'Use "Same to you" after wishes like "Have a nice weekend!", not after "Thank you".' },
          { incorrect: 'an uniform / a hour', correct: 'a uniform / an hour', why: 'Choose "a/an" by first SOUND (/j/ consonant sound in uniform, vowel sound /aʊ/ in hour).' },
        ],
        revisionSummary: 'Today you learned key everyday nouns, "a/an" sound rules, and natural polite expressions for requests, apologies, and thanks.',
        dailyChallenge: {
          title: 'Five Polite Exchanges Today',
          task: 'Speak or write 5 short everyday exchanges today using "Excuse me", "Could you...", "Please", "Thank you", and "No problem".',
          successTip: 'Notice how smiling or softening tone with "please" changes the warmth of English.',
        },
        completionCriteria: [
          'Review a/an vs. uncountable nouns and polite expressions.',
          'Listen to the reception dialogue and answer all questions.',
          'Complete all 5 interactive exercises.',
          'Score 70%+ on the Day 02 Quiz.',
        ],
      },
      Intermediate: {
        level: 'Intermediate',
        cefrReference: 'B1-B2',
        title: 'Day 02 · Natural Everyday Expressions, Idioms & Phrasal Verbs',
        subtitle: 'Upgrading textbook English with common conversational chunks and countable nuances',
        introduction:
          'Everyday native conversation relies heavily on two-word phrasal verbs and natural fixed phrases ("run errands", "keep in touch", "no rush"). Today you will replace stiff phrases with natural everyday English.',
        learningObjectives: [
          'Use high-frequency everyday phrasal verbs and idioms naturally in context.',
          'Distinguish tricky countable vs. uncountable nouns (advice, information, luggage, furniture).',
          'Recognize casual vs. polite conversational expressions for favors, delays, and gratitude.',
          'Understand fast everyday idioms from spoken context.',
        ],
        estimatedMinutes: 22,
        mainExplanation: {
          whatItMeans:
            'Conversational expressions ("chunks") convey friendly warmth and save you from translating word-for-word from another language.',
          whenUsed:
            'Daily texting, coffee chats, quick phone calls, errands, and informal team messages.',
          howItWorks:
            'Pair natural verbs with common nouns ("run errands", "take a quick break", "catch up") and keep uncountable nouns singular ("useful advice", NEVER "advices").',
          correctVsIncorrect: [
            { incorrect: 'Thanks for the useful advices and informations.', correct: 'Thanks for the useful advice and information.', why: '"Advice" and "information" are always uncountable in English; use "a piece of advice" if counting.' },
            { incorrect: 'Let us stay in touching soon!', correct: 'Let’s keep in touch soon!', why: 'The natural fixed phrase is "keep in touch" or "stay in touch".' },
          ],
          whyMistakesHappen:
            'Nouns like "information", "furniture", and "luggage" are countable in many other languages, leading learners to add "-s". Meanwhile, textbook translations miss short idiomatic phrases like "no rush".',
          comparisons: [
            {
              relatedConcept: 'Take your time / No rush vs. Hurry up',
              differenceSummary: 'Say "Take your time" or "No rush" to reduce pressure politely when someone is helping or replying.',
              contrastExampleA: 'Take your time—I\'m not in a hurry.',
              contrastExampleB: 'No rush on that file; tomorrow morning works too.',
            },
          ],
          everydayUsageNotes: [
            'Short warm phrases like "Appreciate it!" or "Means a lot!" make everyday thanks sound genuinely natural.',
          ],
        },
        grammarFocusSummary:
          'Master Countable vs. Uncountable Nouns (Module 03), Natural Interjections, and Common Word Collocations.',
        grammarRules: [
          {
            ruleTitle: 'Zero-Plural Uncountable Nouns',
            pattern: 'some / a lot of / a piece of + advice / information / luggage / equipment',
            explanation: 'Never add "-s" or "a/an" directly to these nouns; use singular verbs ("The information is helpful").',
            examples: ['She gave me great advice.', 'My luggage is already by the door.'],
          },
          {
            ruleTitle: 'Friendly Softeners for Everyday Requests',
            pattern: 'Any chance you could...? | Would you mind + -ing...? | No rush, but...',
            explanation: 'Soften requests naturally so coworkers and friends feel respected.',
            examples: ['Any chance you could send that photo over?'],
          },
        ],
        vocabularyList: [
          { id: 'd02_i_v1', word: 'run errands', partOfSpeech: 'verb phrase', meaning: 'to make short trips to do daily tasks like banking or shopping', example: 'I need to run a few errands during lunch.', collocation: 'run a quick errand' },
          { id: 'd02_i_v2', word: 'catch up', partOfSpeech: 'phrasal verb', meaning: 'to talk with someone you haven’t seen lately and share news', example: "Let's grab coffee and catch up on Friday.", collocation: 'catch up over coffee' },
          { id: 'd02_i_v3', word: 'make sense', partOfSpeech: 'verb phrase', meaning: 'to be logical, clear, and easy to understand', example: 'Does this bus route make sense to you?', collocation: 'totally makes sense' },
          { id: 'd02_i_v4', word: 'be running late', partOfSpeech: 'verb phrase', meaning: 'to be behind schedule and likely to arrive after the expected time', example: "Texting to let you know I'm running 10 minutes late.", collocation: 'running slightly late' },
          { id: 'd02_i_v5', word: 'advice', partOfSpeech: 'noun (uncountable)', pronunciationGuide: '/ədˈvaɪs/', meaning: 'helpful suggestions about what someone should do', example: 'Could I ask you for a piece of advice?', collocation: 'practical advice' },
          { id: 'd02_i_v6', word: 'appreciate', partOfSpeech: 'verb', pronunciationGuide: '/əˈpriːʃieɪt/', meaning: 'to value something and feel grateful for it', example: 'I really appreciate your flexibility today.', collocation: 'really appreciate it' },
        ],
        usefulPhrases: [
          { id: 'd02_i_p1', phrase: 'No rush at all.', meaning: 'Take whatever time you need; there is no urgency', whenToUse: 'Asking a friend or colleague for a small favor', example: 'Could you share those notes? No rush at all.' },
          { id: 'd02_i_p2', phrase: 'Sounds good to me!', meaning: 'Warm agreement with someone’s suggestion', whenToUse: 'Making plans or confirming schedules', example: 'Meet at 5:30 outside the library? — Sounds good to me!' },
          { id: 'd02_i_p3', phrase: 'Keep me posted.', meaning: 'Let me know if anything changes or updates', whenToUse: 'Waiting for delivery, travel, or plan updates', example: 'Safe trip! Keep me posted once you land.' },
        ],
        dialogue: {
          title: 'Rescheduling Plans Smoothly',
          setting: 'Two friends coordinate after work by voice message.',
          lines: [
            { speaker: 'Nina', text: "Hey Owen! Just a heads-up—I'm running about fifteen minutes late because I had to run a quick errand." },
            { speaker: 'Owen', text: 'No problem at all! Take your time. I grabbed a table by the window.' },
            { speaker: 'Nina', text: 'Thanks, I really appreciate it! It will feel great to finally catch up.' },
            { speaker: 'Owen', text: 'Same here. Keep me posted if traffic gets worse.' },
            { speaker: 'Nina', text: 'Will do! Does ordering appetizers first make sense so we save time?' },
            { speaker: 'Owen', text: 'Sounds good to me!' },
          ],
        },
        speakingActivity: {
          title: 'Natural Daily Updates Aloud',
          instruction: 'Speak smoothly linking "running late" and "appreciate it" without robotic pauses.',
          targetPhrase: "Hey, I'm running ten minutes late—no rush, though, keep me posted!",
          followUpPrompt: 'Record a brief 2-sentence voice update inviting a friend to catch up.',
          sampleResponse: "Hey Sam! Sorry, I'm running a bit late after my errands. I really appreciate you saving a seat—let's catch up soon!",
          pronunciationTip: 'Link "appreciate it" smoothly (/əˈpriːʃieɪt‿ɪt/).',
        },
        listeningActivity: {
          title: 'Quick Desk Check-In Before Errands',
          speakerContext: 'Listen to Maya and Ben wrapping up before lunch, then answer the questions.',
          scriptLines: [
            { speaker: 'Maya', text: "Hey Ben, I'm heading out to run a couple of errands before the post office closes." },
            { speaker: 'Ben', text: 'Got it. By the way, thank you for the advice on formatting our client sheet—the layout makes much more sense now.' },
            { speaker: 'Maya', text: 'Anytime! If you need to tweak the schedule while I’m out, just keep me posted by message. No rush on the summary until tomorrow.' },
          ],
          questions: [
            { id: 'd02_i_l1', focus: 'main_idea', question: 'Why is Maya leaving the office briefly?', options: ['To go home sick', 'To run errands before the post office closes', 'To meet a new client at the airport', 'To buy lunch for Ben'], correctIndex: 1, explanation: 'Maya says she is heading out "to run a couple of errands before the post office closes."' },
            { id: 'd02_i_l2', focus: 'detail', question: 'When does Ben need to finish the summary?', options: ['Within five minutes', 'By tomorrow', 'Last Friday', 'Next month'], correctIndex: 1, explanation: 'Maya says, "No rush on the summary until tomorrow."' },
            { id: 'd02_i_l3', focus: 'vocabulary', question: 'What does "Anytime!" mean in Maya’s reply?', options: ['I am busy right now', 'You are very welcome / happy to help', 'Check your watch', 'Do not ask again'], correctIndex: 1, explanation: '"Anytime!" is a warm, friendly response to "Thank you."' },
          ],
        },
        readingPassage: {
          title: 'Why Phrasal Chunks Beat Literal Translation',
          textType: 'Language Learning Note',
          paragraphs: [
            'Many intermediate learners know formal words like "postpone" or "telecommunicate," yet still pause when a friend texts, "Sorry, running late—catch up soon!" Everyday English runs on short verb combinations and fixed responses that signal warmth quickly.',
            'Learning nouns accurately alongside those phrases matters too. Remembering that "advice," "information," and "feedback" stay singular avoids common slips while letting your vocabulary feel effortless.',
          ],
        },
        readingQuestions: [
          { id: 'd02_i_r1', focus: 'main_idea', question: 'What contrast does the article highlight?', options: ['Formal single words vs. warm everyday phrasal chunks', 'Written novels vs. poetry', 'British vs. Australian spelling', 'Morning vs. evening schedules'], correctIndex: 0, explanation: 'Paragraph 1 contrasts stiff formal words with common everyday expressions.' },
          { id: 'd02_i_r2', focus: 'detail', question: 'Which three nouns stay singular according to Paragraph 2?', options: ['errands, keys, friends', 'advice, information, feedback', 'receipts, umbrellas, bags', 'emails, chats, schedules'], correctIndex: 1, explanation: 'Paragraph 2 lists "advice, information, and feedback" as nouns that stay singular.' },
          { id: 'd02_i_r3', focus: 'inference', question: 'Why does knowing "running late" help in daily texting?', options: ['It immediately conveys an everyday delay naturally', 'It counts as formal legal notice', 'It replaces all past tenses', 'It means canceling permanently'], correctIndex: 0, explanation: '"Running late" is a natural everyday chunk used in quick text updates.' },
        ],
        writingActivity: {
          title: 'Write Two Natural Everyday Messages',
          activityType: 'sentence',
          instruction: 'Write two short messages: (1) telling a friend you are running late after errands, and (2) thanking a coworker for helpful advice without using "advices".',
          starterTemplate: '1) Hey! Just letting you know...\n2) Hi! Thanks again for the advice on...',
          targetWordCount: '45–75 words',
          checklist: [
            'Did you use at least two expressions ("running late", "no rush", "catch up", "keep me posted")?',
            'Did uncountable nouns ("advice", "information") stay singular?',
            'Does the tone feel warm and natural?',
          ],
          sampleResponse: "1) Hey Maya! Just a heads-up—I'm running 10 minutes late because I had to run a quick errand. Keep me posted if you already ordered!\n2) Hi Alex, thanks so much for the practical advice and information yesterday. Your tips really made sense, and I appreciate your time.",
        },
        guidedPractice: [
          { id: 'd02_i_gp1', instruction: 'Replace with natural everyday English', prompt: 'Inform me if anything updates later.', modelAnswer: 'Keep me posted if anything changes later.' },
          { id: 'd02_i_gp2', instruction: 'Fix the uncountable noun error', prompt: 'He shared three helpful advices with me.', modelAnswer: 'He shared three helpful pieces of advice with me.' },
        ],
        interactiveExercises: [
          {
            id: 'd02_i_ex1',
            type: 'sentence_correction',
            prompt: 'Fix the uncountable noun error: "Those informations were super helpful for my trip."',
            correctAnswer: 'That information was super helpful for my trip.',
            acceptableAnswers: ['This information was super helpful for my trip.'],
            hint: '"Information" is uncountable, so it uses singular "that" and singular "was".',
            explanation: 'Uncountable nouns never add "-s" and take singular verb agreement.',
          },
          {
            id: 'd02_i_ex2',
            type: 'multiple_choice',
            prompt: 'Which idiom means "talk to share recent news"?',
            options: ['run errands', 'catch up', 'keep posted', 'make sense'],
            correctAnswer: 'catch up',
            hint: 'You often do this "over coffee" with a friend you haven’t seen recently.',
            explanation: '"Catch up" means reconnecting and sharing updates.',
          },
          {
            id: 'd02_i_ex3',
            type: 'fill_in_blank',
            prompt: 'Complete the phrase: "Does this plan ___ sense to everyone?"',
            correctAnswer: 'make',
            acceptableAnswers: ['make'],
            hint: 'Use the common verb that collocates with "sense" (not "do" or "have").',
            explanation: 'In English, things "make sense" (never "do sense" or "give sense").',
          },
          {
            id: 'd02_i_ex4',
            type: 'dialogue_completion',
            prompt: 'Finish warmly: "Sorry to bother you during lunch!" — "___ What’s up?"',
            options: ['No rush at all—I am late.', 'No worries at all!', 'Please keep your receipt.', 'Excuse me, thank you.'],
            correctAnswer: 'No worries at all!',
            hint: 'Accept an apology gracefully in casual everyday speech.',
            explanation: '"No worries at all!" or "No problem!" puts the other person at ease.',
          },
          {
            id: 'd02_i_ex5',
            type: 'matching',
            prompt: 'Match each conversational chunk with its clear meaning:',
            matchingPairs: [
              { left: 'run errands', right: 'do quick daily chores/shopping' },
              { left: 'keep me posted', right: 'update me on changes' },
              { left: 'no rush', right: 'there is no hurry' },
              { left: 'running late', right: 'arriving behind schedule' },
            ],
            hint: 'Notice how every phrase relies on a high-frequency everyday verb.',
            explanation: 'Mastering everyday chunks boosts both listening speed and natural speech.',
          },
        ],
        dailyQuiz: [
          { id: 'd02_int_q1', question: 'Which phrase is grammatically correct?', options: ['many advices', 'several informations', 'a piece of advice', 'two luggages'], correctIndex: 2, explanation: 'Use counters like "a piece of" before uncountable nouns like "advice".' },
          { id: 'd02_int_q2', question: 'What does "I really appreciate your help" express?', options: ['Surprise', 'Gratitude', 'Annoyance', 'Confusion'], correctIndex: 1, explanation: '"Appreciate" expresses sincere thanks and recognition.' },
          { id: 'd02_int_q3', question: 'Choose the natural collocation: "I have to ___ a few errands before five."', options: ['make', 'run', 'stay', 'walk'], correctIndex: 1, explanation: 'English pairs "run" (or "do") with "errands", never "make".' },
          { id: 'd02_int_q4', question: 'If a teammate says "No rush on that draft," what do they mean?', options: ['Submit it within two minutes', 'You do not need to hurry', 'The project is canceled', 'Delete the file immediately'], correctIndex: 1, explanation: '"No rush" removes urgency politely.' },
          { id: 'd02_int_q5', question: 'Which sentence is completely natural?', options: ['Her explanation did sense.', 'Her explanation made sense.', 'Her explanation had senses.', 'Her explanation took sense.'], correctIndex: 1, explanation: 'Use "make sense" for ideas that are logical and clear.' },
        ],
        commonMistakes: [
          { incorrect: 'Please give me an advice.', correct: 'Please give me some advice. / a piece of advice.', why: '"Advice" is uncountable and cannot take "an".' },
          { incorrect: 'I am doing errands at the supermarket? No—never "making"!', correct: 'I am running errands this afternoon.', why: '"Run errands" (or "do errands") is idiomatic; avoid "make errands".' },
        ],
        revisionSummary: 'Today you learned natural daily chunks ("run errands", "catch up", "make sense", "no rush", "keep me posted") and zero-plural uncountable nouns.',
        dailyChallenge: {
          title: 'Upgrade 3 Textbook Phrases',
          task: 'Swap three stiff translations ("tell me news later", "do not hurry", "it is logical") into natural chunks ("keep me posted", "no rush", "that makes sense").',
          successTip: 'Notice how short conversational chunks immediately make your voice sound warmer.',
        },
        completionCriteria: [
          'Review uncountable nouns and everyday chunks.',
          'Complete audio comprehension and reading checks.',
          'Finish all 5 interactive exercises.',
          'Score 70%+ on the Intermediate Quiz.',
        ],
      },
      Advanced: {
        level: 'Advanced',
        cefrReference: 'C1-C2',
        title: 'Day 02 · Nuanced Idiomatic Expressions, Register & Collocation Precision',
        subtitle: 'Calibrating understated idioms, polite hedging, and subtle countable/uncountable shifts',
        introduction:
          'Fluency at C1–C2 comes not from rare literary words, but from knowing exactly which understated idiom fits a meeting versus a café chat—and catching subtle meaning shifts in everyday nouns.',
        learningObjectives: [
          'Deploy understated conversational idioms naturally without sounding forced or slang-heavy.',
          'Distinguish dual-use nouns whose meaning changes between countable and uncountable ("experience", "paper", "time", "work").',
          'Use diplomatic everyday expressions to decline, soften delays, and manage expectations.',
          'Identify register mismatches in social and workplace exchanges.',
        ],
        estimatedMinutes: 25,
        mainExplanation: {
          whatItMeans:
            'Many common English words change meaning completely depending on countability ("work" = job/effort vs. "works" = art/engineering outputs; "experience" = accumulated skill vs. "an experience" = a single memorable event). Meanwhile, idioms like "play it by ear" or "touch base" carry exact tone signals.',
          whenUsed:
            'Coordinating flexible plans, balancing tact with directness, and interpreting understated speaker intent.',
          howItWorks:
            'Choose idioms that match the social distance: "touch base" or "loop you in" fits colleagues; "play it by ear" or "call it a day" fits friends and teammates alike.',
          correctVsIncorrect: [
            { incorrect: 'I had many great experiences in customer operations, which counts as strong experience? No—check usage: "I have three experiences in teaching."', correct: 'I have three years of experience in teaching, including several memorable classroom experiences.', why: 'General career background is uncountable ("experience"); discrete events are countable ("experiences").' },
            { incorrect: 'Hey VP, let’s chill and play it totally random for Friday’s board deck.', correct: "Let's finalize the core slides today and play the Q&A pacing by ear.", why: '"Play it by ear" works well professionally when paired with structured language; "chill" and "totally random" clash with an executive context.' },
          ],
          whyMistakesHappen:
            'Learners either overuse formal Latinate verbs everywhere (sounding stiff) or drop very informal slang into serious workplace exchanges.',
          comparisons: [
            {
              relatedConcept: 'Touch base vs. Catch up',
              differenceSummary: '"Touch base" is brief and task-oriented; "catch up" implies a warmer, longer personal or social exchange.',
              contrastExampleA: "Let's touch base for five minutes before the vendor call.",
              contrastExampleB: "We haven't spoken since April—we really need to catch up over lunch!",
            },
          ],
          everydayUsageNotes: [
            'Understatement is common in English: "not quite what we expected" often signals a real issue while keeping tone constructive.',
          ],
        },
        grammarFocusSummary:
          'Synthesize Dual-Use Nouns (Module 03), Register & Tone Calibration (Module 20), and Idiomatic Collocations.',
        grammarRules: [
          {
            ruleTitle: 'Countable vs. Uncountable Meaning Shifts',
            pattern: 'Uncountable = general substance/concept | Countable = individual unit/instance',
            explanation: 'Compare "paper" (material) vs. "a paper" (article/newspaper); "room" (space) vs. "a room" (chamber).',
            examples: ["Is there enough room in the budget?", "Let's book a quiet room for the call."],
          },
          {
            ruleTitle: 'Tactful Understatement & Softening',
            pattern: 'for the time being | as things stand | bear with me | ring a bell',
            explanation: 'Maintain collaborative warmth while buying time or admitting uncertainty.',
            examples: ['That name rings a bell, though I cannot place where we met.'],
          },
        ],
        vocabularyList: [
          { id: 'd02_a_v1', word: 'play it by ear', partOfSpeech: 'idiom', meaning: 'to decide what to do as a situation unfolds rather than following a fixed plan', example: 'Traffic looks unpredictable, so let’s play the afternoon schedule by ear.', collocation: 'play things by ear' },
          { id: 'd02_a_v2', word: 'touch base', partOfSpeech: 'idiom', meaning: 'to make brief contact with someone to share a quick update', example: "I'll touch base with procurement before noon.", collocation: 'touch base briefly' },
          { id: 'd02_a_v3', word: 'ring a bell', partOfSpeech: 'idiom', meaning: 'to sound familiar, even if you cannot recall every detail', example: 'Her company name rings a bell—did they speak at last year’s summit?', collocation: 'definitely rings a bell' },
          { id: 'd02_a_v4', word: 'call it a day', partOfSpeech: 'idiom', meaning: 'to stop working on something until the next day', example: 'We have resolved the major bugs; let’s call it a day.', collocation: 'ready to call it a day' },
          { id: 'd02_a_v5', word: 'swamped', partOfSpeech: 'adjective (informal)', pronunciationGuide: '/swɒmpt/', meaning: 'overwhelmed with far too many tasks at once', example: "I'm a bit swamped this morning, so could we speak at three?", collocation: 'completely swamped' },
          { id: 'd02_a_v6', word: 'bear with someone', partOfSpeech: 'phrasal verb', meaning: 'to be patient with someone for a brief delay or issue', example: 'Bear with me for ten seconds while I pull up the agenda.', collocation: 'bear with me' },
        ],
        usefulPhrases: [
          { id: 'd02_a_p1', phrase: 'For the time being...', meaning: 'Temporarily, until a permanent decision is made', whenToUse: 'Holding steady while details remain unsettled', example: "For the time being, let's keep Friday’s slot tentative." },
          { id: 'd02_a_p2', phrase: 'Give me a shout if...', meaning: 'Casual, friendly way to say "contact or ask me anytime if..."', whenToUse: 'Supportive messages to teammates or neighbors', example: 'Give me a shout if you need a second pair of eyes on that draft.' },
          { id: 'd02_a_p3', phrase: 'I’ll take you up on that.', meaning: 'Accept a kind offer warmly', whenToUse: 'Accepting coffee, help, or an invitation', example: 'Happy to review your slides! — Thanks, I’ll take you up on that.' },
        ],
        dialogue: {
          title: 'Navigating a Busy Friday Afternoon',
          setting: 'Two colleagues coordinate flexibly before wrapping up for the week.',
          lines: [
            { speaker: 'Claire', text: "Hey Tariq, sorry for the slow reply—I've been swamped with vendor invoices all morning." },
            { speaker: 'Tariq', text: 'Completely understand. Just touching base before you head out: did the revised timeline ring a bell?' },
            { speaker: 'Claire', text: 'Bear with me a second while I open your thread... Ah yes, for the time being, Wednesday works well.' },
            { speaker: 'Tariq', text: 'Great. Should we lock in room 4B or play the location by ear depending on how many join?' },
            { speaker: 'Claire', text: "Let's reserve 4B for now, and give me a shout on Monday if anyone moves online. Ready to call it a day?" },
          ],
        },
        speakingActivity: {
          title: 'Calibrated Workplace Idioms',
          instruction: 'Speak smoothly, placing gentle emphasis on "swamped" and "for the time being".',
          targetPhrase: 'Bear with me for a moment—I’m a bit swamped today, so let’s play next week’s session by ear.',
          followUpPrompt: 'Record a 2-sentence voice note politely declining an immediate meeting and suggesting a time to touch base.',
          sampleResponse: "I'm completely swamped until three, so bear with me—could we touch base briefly tomorrow morning instead?",
          pronunciationTip: 'Notice "bear" sounds identical to /beər/; link "take you up on" naturally.',
        },
        listeningActivity: {
          title: 'Resolving a Schedule Overlap Tactfully',
          speakerContext: 'Listen to Nadia updating a partner, paying attention to her idioms and tone.',
          scriptLines: [
            { speaker: 'Nadia', text: "Hi Devon, just touching base quickly before four. I know we hoped to review the full budget today, though our regional figures are still coming in." },
            { speaker: 'Nadia', text: "For the time being, does it make sense to sign off on section one and play the second review by ear once finance sends the update?" },
            { speaker: 'Nadia', text: "And thanks for offering to proofread the summary—I'll definitely take you up on that before we call it a day." },
          ],
          questions: [
            { id: 'd02_a_l1', focus: 'main_idea', question: 'What is Nadia proposing?', options: ['Canceling the whole project', 'Approving section one now and deciding the rest flexibly later', 'Working through midnight today', 'Replacing the finance team'], correctIndex: 1, explanation: 'She suggests signing off on section one now and playing the second review by ear.' },
            { id: 'd02_a_l2', focus: 'vocabulary', question: 'What does "I\'ll definitely take you up on that" refer to?', options: ['Rejecting Devon’s help', 'Accepting Devon’s offer to proofread', 'Moving to another floor', 'Booking a flight'], correctIndex: 1, explanation: 'She immediately references his earlier offer to proofread the summary.' },
            { id: 'd02_a_l3', focus: 'detail', question: 'Why isn\'t the full budget ready yet?', options: ['Finance has not finished sending the regional figures', 'Devon forgot the password', 'Nadia lost the file', 'It is a public holiday'], correctIndex: 0, explanation: 'She notes "our regional figures are still coming in."' },
          ],
        },
        readingPassage: {
          title: 'The Quiet Power of Diplomatic Expressions',
          textType: 'Communication Commentary',
          paragraphs: [
            'Translating emotions word-for-word can make even fluent speakers sound unintentionally abrupt. Saying "Wait, I am busy" conveys facts accurately, yet adding "Bear with me—I\'m a little swamped right now" softens friction without hiding the reality.',
            'Equally useful is recognizing subtle noun shifts. When an advisor asks whether you have "room in your week," they mean available time rather than a physical space; when they note your "experience in conflict resolution," they mean accumulated mastery rather than a single episode.',
          ],
        },
        readingQuestions: [
          { id: 'd02_a_r1', focus: 'main_idea', question: 'How do idioms like "bear with me" improve workplace exchanges?', options: ['They maintain factual honesty while reducing social friction', 'They hide deadlines completely', 'They eliminate the need for emails', 'They shorten sentences to one word'], correctIndex: 0, explanation: 'Paragraph 1 explains that such phrases soften friction without hiding reality.' },
          { id: 'd02_a_r2', focus: 'detail', question: 'What does "room in your week" mean in Paragraph 2?', options: ['An empty office upstairs', 'Available time or capacity in your schedule', 'A hotel reservation', 'A storage closet'], correctIndex: 1, explanation: 'Uncountable "room" refers abstractly to space or available capacity.' },
          { id: 'd02_a_r3', focus: 'inference', question: 'Why might word-for-word translation sound abrupt?', options: ['It skips cultural softeners that manage pacing and tone', 'English has no short adjectives', 'Idioms are illegal in messages', 'Other languages lack verbs'], correctIndex: 0, explanation: 'Paragraph 1 notes that bare literal phrasing ("Wait, I am busy") omits tactful softeners.' },
        ],
        writingActivity: {
          title: 'Craft a Tactful Update Using Natural Idioms',
          activityType: 'email',
          instruction: 'Write a short, diplomatic message (4–5 sentences) to a collaborator explaining a temporary delay while keeping rapport warm, using at least three phrases from today’s list.',
          starterTemplate: 'Hi Jordan,\nJust touching base regarding...\nFor the time being,...\nGive me a shout if...',
          targetWordCount: '65–100 words',
          checklist: [
            'Did you avoid mixing overly slangy terms with polite professional phrasing?',
            'Did any countable/uncountable noun ("experience", "room", "advice", "work") match its intended meaning?',
            'Did the closing sound warm and constructive?',
          ],
          sampleResponse: "Hi Jordan,\nJust touching base on Friday's rollout notes. Bear with me until mid-afternoon—our team has been swamped resolving a vendor question, though your earlier suggestions definitely made our review faster. For the time being, let's lock the core timeline and play the final Q&A slot by ear. Thanks for offering to double-check the appendix; I'll take you up on that before calling it a day!",
        },
        guidedPractice: [
          { id: 'd02_a_gp1', instruction: 'Contrast countable vs. uncountable meaning', prompt: 'Explain the difference between "a lot of room" and "a lot of rooms".', modelAnswer: '"A lot of room" = plenty of space/capacity; "a lot of rooms" = many separate chambers in a building.' },
          { id: 'd02_a_gp2', instruction: 'Soften an abrupt statement', prompt: 'Wait five minutes, I have too much work.', modelAnswer: 'Bear with me for five minutes—I am a little swamped right now.' },
        ],
        interactiveExercises: [
          {
            id: 'd02_a_ex1',
            type: 'multiple_choice',
            prompt: 'Which sentence uses uncountable "room" naturally?',
            options: [
              'Is there enough room in Tuesday’s agenda for a ten-minute demo?',
              'Is there a room in Tuesday’s agenda for a ten-minute demo?',
              'Are there rooms in Tuesday’s agenda?',
              'We need an extra room inside the word count.',
            ],
            correctAnswer: 'Is there enough room in Tuesday’s agenda for a ten-minute demo?',
            hint: 'Abstract space/capacity is uncountable.',
            explanation: 'Uncountable "room" means space or capacity (in a bag, schedule, or budget).',
          },
          {
            id: 'd02_a_ex2',
            type: 'fill_in_blank',
            prompt: 'Complete the idiom: "The name doesn’t ___ a bell—could we have met in Berlin?"',
            correctAnswer: 'ring',
            acceptableAnswers: ['ring'],
            hint: 'Think of the verb associated with "a bell".',
            explanation: '"Ring a bell" means sound vaguely familiar.',
          },
          {
            id: 'd02_a_ex3',
            type: 'sentence_correction',
            prompt: 'Fix the idiom & countability error: "Thanks for those insightful feedbacks; let’s take you upon your offer soon."',
            correctAnswer: "Thanks for that insightful feedback; let's take you up on your offer soon.",
            acceptableAnswers: ["Thanks for that insightful feedback; I'll take you up on your offer soon."],
            hint: '"Feedback" is uncountable, and the phrasal idiom is "take someone up on" (two separate prepositions).',
            explanation: 'Keep "feedback" singular and use "take [someone] up on [an offer]".',
          },
          {
            id: 'd02_a_ex4',
            type: 'dialogue_completion',
            prompt: 'Finish diplomatically: "Should we book flights tonight before prices shift?" — "Hold on—prices might drop tomorrow, so let’s ___ until noon."',
            options: ['play it by ear', 'call it a year', 'ring a schedule', 'do a room'],
            correctAnswer: 'play it by ear',
            hint: 'Choose the idiom meaning "wait and decide flexibly as new facts arrive".',
            explanation: '"Play it by ear" captures flexible, situation-based decision-making.',
          },
          {
            id: 'd02_a_ex5',
            type: 'matching',
            prompt: 'Match each expression to its exact nuance:',
            matchingPairs: [
              { left: 'touch base', right: 'make brief task-focused contact' },
              { left: 'call it a day', right: 'finish work for now' },
              { left: 'take someone up on an offer', right: 'gladly accept an invitation or help' },
              { left: 'for the time being', right: 'temporarily while awaiting updates' },
            ],
            hint: 'Notice how each idiom saves a whole clause of explanation.',
            explanation: 'Accurate idiomatic nuance improves clarity and natural rapport.',
          },
        ],
        dailyQuiz: [
          { id: 'd02_adv_q1', question: 'Where is "experience" correctly used as an uncountable noun?', options: ['She shared two wonderful experience in Kyoto.', 'He brings extensive experience in logistics.', 'That was stressful experience.', 'We collected many experience last year.'], correctIndex: 1, explanation: 'General accumulated expertise is uncountable ("extensive experience").' },
          { id: 'd02_adv_q2', question: 'What does "I\'ll take you up on that" signal?', options: ['You are refusing politely', 'You are accepting an offer warmly', 'You think the price is too high', 'You forgot the speaker’s name'], correctIndex: 1, explanation: 'It means accepting someone’s offer (e.g., coffee, help, feedback).' },
          { id: 'd02_adv_q3', question: 'Which option best fits a quick five-minute teammate check-in?', options: ['Let us touch base briefly before lunch.', 'Let us call it a century.', 'Your feedback rings an umbrella.', 'There are many rooms inside my schedule.'], correctIndex: 0, explanation: '"Touch base" specifically denotes brief contact for alignment.' },
          { id: 'd02_adv_q4', question: 'Identify the accurate idiomatic sentence:', options: ['Bear with me while my slides load.', 'Bare with me during my slides.', 'Wear with me while my slides load.', 'Bear on me while slides load.'], correctIndex: 0, explanation: 'Spell "bear" (be patient with) as b-e-a-r in "bear with me".' },
          { id: 'd02_adv_q5', question: 'Which pair contrasts countable vs. uncountable meaning correctly?', options: ['"paper" (material) vs. "a paper" (research article/newspaper)', '"advice" (opinion) vs. "advices" (laws)', '"feedback" (praise) vs. "a feedback" (complaint)', '"luggage" (bag) vs. "luggages" (suitcases)'], correctIndex: 0, explanation: '"Paper" shifts cleanly from material (uncountable) to an article/newspaper (countable).' },
        ],
        commonMistakes: [
          { incorrect: 'Please bare with me for one minute.', correct: 'Please bear with me for one minute.', why: '"Bear" means "endure/be patient"; "bare" means uncovered.' },
          { incorrect: 'Give me your feedbacks on my works.', correct: 'Give me your feedback on my work.', why: 'Both "feedback" and general "work" (tasks/output) are uncountable.' },
        ],
        revisionSummary: 'Today you refined idiomatic precision ("touch base", "play it by ear", "bear with me"), register control, and dual-use noun countability.',
        dailyChallenge: {
          title: 'Countability & Tone Check',
          task: 'Review three messages you wrote this week (or write three fresh ones) and spot any unnecessary filler or uncountable plural slips ("feedbacks", "works", "experiences").',
          successTip: 'Ask yourself: am I referring to an abstract whole or individual countable items?',
        },
        completionCriteria: [
          'Master countable/uncountable meaning shifts.',
          'Complete listening, reading, and speaking exercises.',
          'Finish all 5 interactive tasks cleanly.',
          'Score 70%+ on the Advanced Quiz.',
        ],
      },
    },
  },

  // =========================================================================
  // DAY 03 — Present Simple & Daily Routines
  // =========================================================================
  {
    dayNumber: 3,
    dayId: 'day_03',
    weekLabel: 'Week 1 · Foundations',
    weekTheme: 'Core Communication & Everyday Structure',
    levels: {
      Beginner: {
        level: 'Beginner',
        cefrReference: 'A1-A2',
        title: 'Day 03 · Present Simple & Daily Routines',
        subtitle: 'Habits, schedules, third-person "-s", and frequency adverbs',
        introduction:
          'How do you talk about your morning routine, work hours, or weekend habits? In English, we use the Present Simple tense. Today you will master routine verbs, "-s" endings for he/she/it, and words like "always", "usually", and "never".',
        learningObjectives: [
          'Use Present Simple accurately for habits, daily schedules, and general facts.',
          'Add "-s" or "-es" correctly when the subject is he, she, it, or a singular name.',
          'Place adverbs of frequency (always, usually, sometimes, never) in the right spot.',
          'Tell times and parts of the day clearly ("at 7:30", "in the morning").',
        ],
        estimatedMinutes: 20,
        mainExplanation: {
          whatItMeans:
            'The Present Simple describes things that happen regularly, every day, every week, or are generally true—NOT things only happening this exact second.',
          whenUsed:
            'Talking about morning routines, jobs, bus schedules, hobbies, and true facts ("Water boils at 100°C").',
          howItWorks:
            'With I / You / We / They, use the base verb ("I wake up at seven"). With He / She / It, add -s or -es ("She wakes up at seven. He watches the news."). Place frequency words ("always", "usually", "often", "sometimes", "never") BEFORE main verbs, or AFTER "am/is/are".',
          correctVsIncorrect: [
            { incorrect: 'He wake up at 6:30 every day.', correct: 'He wakes up at 6:30 every day.', why: 'Third-person singular subjects (he/she/it) always need -s/-es on the verb in affirmative statements.' },
            { incorrect: 'I drink always coffee in the morning.', correct: 'I always drink coffee in the morning.', why: 'Put frequency adverbs ("always", "usually", "often") BEFORE the main action verb ("drink").' },
            { incorrect: 'She always is early.', correct: 'She is always early.', why: 'With the verb "be" ("am/is/are"), put the frequency adverb AFTER "be".' },
          ],
          whyMistakesHappen:
            'Because "I/you/we/they" take no ending, it is easy to forget "-s" for "he/she/it". Spelling shifts like "study -> studies" and "go -> goes" also need practice.',
          comparisons: [
            {
              relatedConcept: 'I/You/We/They vs. He/She/It',
              differenceSummary: 'Only He/She/It changes in Present Simple affirmative statements.',
              contrastExampleA: 'We work from 9 to 5, and they take the bus.',
              contrastExampleB: 'She works from 9 to 5, and he takes the train.',
            },
          ],
          everydayUsageNotes: [
            'Use "at + exact time" ("at 8:00"), "in the morning/afternoon/evening", and "on + days" ("on Mondays").',
          ],
        },
        grammarFocusSummary:
          'Apply Module 12 Present Simple rules, Action Verbs (Module 05), and Adverbs of Frequency (Module 07).',
        grammarRules: [
          {
            ruleTitle: 'He / She / It Spelling Rules',
            pattern: 'base + -s | -ch/-sh/-s/-x/-o + -es | consonant+y -> -ies | have -> has',
            explanation: 'Add "-es" after -ch, -sh, -ss, -x, or -o ("watches", "goes"); change consonant + y to "-ies" ("studies").',
            examples: ['He washes his car.', 'Maria studies English.', 'My cat has green eyes.'],
          },
          {
            ruleTitle: 'Frequency Adverb Position',
            pattern: 'Subject + [always/usually/often/sometimes/never] + Verb | Subject + be + [adverb]',
            explanation: 'Frequency words sit before ordinary verbs and after am/is/are.',
            examples: ['I usually cook dinner.', 'They are never late.'],
          },
        ],
        vocabularyList: [
          { id: 'd03_b_v1', word: 'wake up', partOfSpeech: 'phrasal verb', pronunciationGuide: '/weɪk ʌp/', meaning: 'to stop sleeping and open your eyes', example: 'I usually wake up at 6:45 a.m.', collocation: 'wake up early' },
          { id: 'd03_b_v2', word: 'commute', partOfSpeech: 'verb / noun', pronunciationGuide: '/kəˈmjuːt/', meaning: 'to travel regularly between home and work or school', example: 'Omar commutes to the city by train.', collocation: 'daily commute' },
          { id: 'd03_b_v3', word: 'breakfast', partOfSpeech: 'noun', pronunciationGuide: '/ˈbrekfəst/', meaning: 'the first meal of the day in the morning', example: 'She rarely skips breakfast.', collocation: 'have breakfast' },
          { id: 'd03_b_v4', word: 'relax', partOfSpeech: 'verb', pronunciationGuide: '/rɪˈlæks/', meaning: 'to rest and feel calm after work or stress', example: 'After dinner, we relax and listen to music.', collocation: 'relax at home' },
          { id: 'd03_b_v5', word: 'usually', partOfSpeech: 'adverb', pronunciationGuide: '/ˈjuːʒuəli/', meaning: 'most days; what happens normally', example: 'He usually checks his messages after lunch.', collocation: 'usually starts at' },
          { id: 'd03_b_v6', word: 'weekday', partOfSpeech: 'noun', meaning: 'any day from Monday through Friday', example: 'On weekdays, the library opens at eight.', collocation: 'on weekdays' },
        ],
        usefulPhrases: [
          { id: 'd03_b_p1', phrase: 'Every morning, I...', meaning: 'Clear time starter for daily habits', whenToUse: 'Describing morning schedules', example: 'Every morning, I stretch for five minutes and drink water.' },
          { id: 'd03_b_p2', phrase: 'On weekends, I usually...', meaning: 'Talk about Saturday and Sunday routines', whenToUse: 'Comparing workdays and free time', example: 'On weekends, I usually visit my parents.' },
          { id: 'd03_b_p3', phrase: 'What time do you start work?', meaning: 'Everyday question about someone’s schedule', whenToUse: 'Getting to know classmates or coworkers', example: 'What time do you start work? — At nine sharp.' },
        ],
        dialogue: {
          title: 'Comparing Morning Routines',
          setting: 'Two neighbors talk while waiting for the morning bus.',
          lines: [
            { speaker: 'Tarek', text: 'Good morning, Elena! You are always here so early.' },
            { speaker: 'Elena', text: 'Hi Tarek! Yes, I wake up at six o’clock because my hospital shift starts at seven-thirty.' },
            { speaker: 'Tarek', text: 'Wow, that is early! Do you have breakfast at home?' },
            { speaker: 'Elena', text: 'I usually grab toast and tea quickly. How about your weekday routine?' },
            { speaker: 'Tarek', text: 'My wife drives to work at eight, and I take the 8:15 bus. After work, I often go for a walk.' },
          ],
        },
        speakingActivity: {
          title: 'Describe a Family Member’s Routine',
          instruction: 'Speak aloud focusing clearly on every "-s" ending ("wakes", "takes", "finishes").',
          targetPhrase: 'My brother wakes up at seven, eats a quick breakfast, and takes the train to work.',
          followUpPrompt: 'Describe your own weekday morning in three Present Simple sentences.',
          sampleResponse: 'I wake up at six-thirty, brush my teeth, and make tea. At eight, I walk to the station.',
          pronunciationTip: 'Make the "-s" or "-es" clearly audible at the end of "wakes", "eats", and "takes".',
        },
        listeningActivity: {
          title: 'A Busy Baker’s Weekday',
          speakerContext: 'Listen to Daniel describing his sister Priya’s daily routine.',
          scriptLines: [
            { speaker: 'Daniel', text: 'My sister Priya runs a small bakery near the river, so her routine starts very early.' },
            { speaker: 'Daniel', text: 'She wakes up at 4:30 every morning and walks five minutes to the shop. She bakes fresh bread before the first customers arrive at six.' },
            { speaker: 'Daniel', text: 'In the afternoon, Priya finishes work at two, rests for an hour, and usually reads in the park. She never works on Mondays.' },
          ],
          questions: [
            { id: 'd03_b_l1', focus: 'main_idea', question: 'Why does Priya wake up so early?', options: ['She catches a flight every day', 'She runs a bakery and bakes fresh bread before 6 a.m.', 'She works night shifts at a hospital', 'She exercises from 4 to 7 a.m.'], correctIndex: 1, explanation: 'Priya owns a bakery and prepares bread before customers arrive at six.' },
            { id: 'd03_b_l2', focus: 'detail', question: 'Which day does Priya never work?', options: ['Sundays', 'Saturdays', 'Mondays', 'Fridays'], correctIndex: 2, explanation: 'Daniel finishes with "She never works on Mondays."' },
            { id: 'd03_b_l3', focus: 'vocabulary', question: 'What does "runs a small bakery" mean?', options: ['Jogs around a bakery', 'Owns and manages a bakery', 'Closes a bakery', 'Buys bread at a bakery'], correctIndex: 1, explanation: '"Run" before a business means to manage or operate it.' },
          ],
        },
        readingPassage: {
          title: 'Small Habits Build Big Calm',
          textType: 'Lifestyle Note',
          paragraphs: [
            'Carlos works at a busy customer desk, so he keeps his mornings simple and predictable. At seven o’clock, he drinks a glass of water and eats oatmeal with fruit. He never checks work emails before eight.',
            'During his lunch break, Carlos always steps outside for fifteen minutes of sunlight. In the evening, he cooks simple meals, calls his mother on Thursdays, and reads twenty pages before bed. Simple daily habits help him feel steady all week.',
          ],
        },
        readingQuestions: [
          { id: 'd03_b_r1', focus: 'main_idea', question: 'How does Carlos handle his busy job?', options: ['He works twelve hours without breaks', 'He follows calm, steady daily habits', 'He skips lunch every day', 'He reads work emails at 6 a.m.'], correctIndex: 1, explanation: 'Both paragraphs describe predictable, healthy routines that keep Carlos calm.' },
          { id: 'd03_b_r2', focus: 'detail', question: 'What does Carlos do on Thursdays?', options: ['Cooks for coworkers', 'Calls his mother', 'Works late', 'Takes the train'], correctIndex: 1, explanation: 'Paragraph 2 states he "calls his mother on Thursdays."' },
          { id: 'd03_b_r3', focus: 'vocabulary_in_context', question: 'What does "predictable" mean here?', options: ['Confusing and sudden', 'Regular and easy to expect', 'Expensive', 'Always changing'], correctIndex: 1, explanation: 'Because he repeats calm habits at the same times, his mornings are regular and predictable.' },
        ],
        writingActivity: {
          title: 'Write Your Weekday Routine',
          activityType: 'paragraph',
          instruction: 'Write a 5-sentence paragraph describing your typical weekday from morning to evening. Include at least two frequency adverbs (always, usually, sometimes, never).',
          starterTemplate: 'On weekdays, I usually wake up at ...\nAfter breakfast, I ...\nIn the afternoon, ...\nIn the evening, I always ...',
          targetWordCount: '40–65 words',
          checklist: [
            'Did you place frequency adverbs before action verbs (and after am/is/are)?',
            'If writing about someone else (he/she), did you add -s/-es?',
            'Did you use "at" before times and "in" before parts of the day?',
          ],
          sampleResponse: 'On weekdays, I usually wake up at seven o’clock. I drink tea and eat toast, then I take the bus to work at eight. At noon, I eat lunch with a colleague. I get home at five and sometimes cook pasta. Before bed, I always read for twenty minutes.',
        },
        guidedPractice: [
          { id: 'd03_b_gp1', instruction: 'Conjugate cleanly for "she"', prompt: 'She (go) ___ to class and (study) ___ grammar.', modelAnswer: 'She goes to class and studies grammar.' },
          { id: 'd03_b_gp2', instruction: 'Place "never" correctly', prompt: 'They are late for meetings. (+ never)', modelAnswer: 'They are never late for meetings.' },
        ],
        interactiveExercises: [
          {
            id: 'd03_b_ex1',
            type: 'fill_in_blank',
            prompt: 'Complete with the right form of "watch": "My father ___ the evening news at eight."',
            correctAnswer: 'watches',
            acceptableAnswers: ['watches'],
            hint: 'Add "-es" because "watch" ends in -ch and "my father" is singular.',
            explanation: 'Verbs ending in -ch, -sh, -s, -x, or -o take "-es" in third-person singular.',
          },
          {
            id: 'd03_b_ex2',
            type: 'multiple_choice',
            prompt: 'Choose the sentence with correct adverb order:',
            options: [
              'I usually walk to work.',
              'Usually walk I to work.',
              'I walk usually to work.',
              'I am usually walk to work.',
            ],
            correctAnswer: 'I usually walk to work.',
            hint: 'Put "usually" right before the main verb "walk".',
            explanation: 'Frequency adverbs sit between the subject and main action verb.',
          },
          {
            id: 'd03_b_ex3',
            type: 'sentence_correction',
            prompt: 'Fix both mistakes: "Sara have lunch at noon and studys English after."',
            correctAnswer: 'Sara has lunch at noon and studies English after.',
            acceptableAnswers: ['Sara has lunch at noon and studies English afterward.'],
            hint: '"Have" becomes "has" for she, and consonant+y ("study") becomes "-ies".',
            explanation: 'Third-person singular irregular "have -> has" and spelling "study -> studies".',
          },
          {
            id: 'd03_b_ex4',
            type: 'reorder_words',
            prompt: 'Build a clean routine sentence:',
            correctAnswer: 'We are never late on Mondays.',
            acceptableAnswers: ['We are never late on Mondays'],
            hint: 'Place "never" AFTER "are".',
            explanation: 'Adverbs of frequency follow forms of "be" (am/is/are).',
          },
          {
            id: 'd03_b_ex5',
            type: 'matching',
            prompt: 'Match each subject with its accurate Present Simple verb:',
            matchingPairs: [
              { left: 'He', right: 'finishes work at five' },
              { left: 'They', right: 'take the morning train' },
              { left: 'My cat', right: 'sleeps on the sofa' },
              { left: 'We', right: 'always eat breakfast' },
            ],
            hint: 'Match -s/-es verbs to singular "He / My cat" and base verbs to plural "They / We".',
            explanation: 'Agreement between subject number/person and verb ending keeps sentences clear.',
          },
        ],
        dailyQuiz: [
          { id: 'd03_beg_q1', question: 'Complete: "My sister ___ in an international school."', options: ['teach', 'teaches', 'teaching', 'teachs'], correctIndex: 1, explanation: '"Teach" ends in -ch, so add "-es" for singular "My sister".' },
          { id: 'd03_beg_q2', question: 'Where does "often" belong in "They ___ visit ___ their grandparents"?', options: ['Before "visit" ("They often visit")', 'After "grandparents"', 'After "visit" ("visit often")', 'Before "They" ("Often they..." only)'], correctIndex: 0, explanation: 'Adverbs of frequency normally go right before the main verb.' },
          { id: 'd03_beg_q3', question: 'Choose the correct time preposition: "I jog ___ the morning ___ weekdays."', options: ['at / in', 'on / at', 'in / on', 'at / on'], correctIndex: 2, explanation: 'Say "in the morning" and "on weekdays".' },
          { id: 'd03_beg_q4', question: 'Which sentence is completely correct?', options: ['He has breakfast at 7:30.', 'He haves breakfast at 7:30.', 'He have breakfast at 7:30.', 'He is have breakfast at 7:30.'], correctIndex: 0, explanation: 'The third-person singular form of "have" is "has".' },
          { id: 'd03_beg_q5', question: 'What does Present Simple mainly express?', options: ['Actions happening only right now', 'Regular habits, routines, and facts', 'Future dreams only', 'Finished events last year'], correctIndex: 1, explanation: 'Use Present Simple for routines, habits, schedules, and timeless truths.' },
        ],
        commonMistakes: [
          { incorrect: 'She doesn’t wakes up early.', correct: 'She doesn’t wake up early.', why: 'In negatives, "doesn’t" already carries the "-s", so the main verb returns to base form.' },
          { incorrect: 'He goes to bed in 10:30.', correct: 'He goes to bed at 10:30.', why: 'Always use "at" before clock times.' },
        ],
        revisionSummary: 'Today you learned Present Simple for routines and facts, third-person -s/-es/-ies rules, "has", frequency adverb placement, and time prepositions.',
        dailyChallenge: {
          title: 'Two-Perspective Routine Spoken Check',
          task: 'Say 3 sentences about your morning ("I wake up..."), then immediately retell them about a friend ("He/She wakes up...").',
          successTip: 'Listen carefully to yourself so every third-person "-s" is crisp.',
        },
        completionCriteria: [
          'Study Present Simple endings and adverb positions.',
          'Complete listening, reading, and speaking drills.',
          'Answer all 5 interactive exercises.',
          'Score 70%+ on the Day 03 Quiz.',
        ],
      },
      Intermediate: {
        level: 'Intermediate',
        cefrReference: 'B1-B2',
        title: 'Day 03 · Present Simple Fluency, Schedules & Habit Contrast',
        subtitle: 'Scheduled future events, stative verbs, and mid-position adverb variations',
        introduction:
          'Present Simple is not just for "I wake up at 7." Intermediate speakers also use it for fixed public schedules ("The flight leaves at noon"), stative verbs ("prefer", "belong"), and storytelling summaries.',
        learningObjectives: [
          'Distinguish active habit verbs from stative verbs that rarely take -ing ("know", "prefer", "own").',
          'Use Present Simple naturally for fixed timetables, transit schedules, and recurring events.',
          'Place varied frequency phrases ("every other day", "twice a week", "hardly ever") naturally.',
          'Spot subtle subject-verb agreement traps with collective or compound subjects.',
        ],
        estimatedMinutes: 22,
        mainExplanation: {
          whatItMeans:
            'Present Simple expresses permanence, schedules, and non-action states—extending far beyond personal morning habits.',
          whenUsed:
            'Explaining company policies, transport timetables, routines with time expressions ("every other week"), and expressing thoughts, preferences, or possession.',
          howItWorks:
            'Single-word frequency adverbs ("seldom", "hardly ever", "rarely") sit before the verb ("She rarely checks emails late"), while multi-word time expressions ("twice a week", "every Friday") sit at the end or start of a clause ("We hold stand-ups twice a week").',
          correctVsIncorrect: [
            { incorrect: 'I am knowing the schedule and preferring morning shifts.', correct: 'I know the schedule and prefer morning shifts.', why: '"Know" and "prefer" are stative verbs describing mental states, not ongoing physical actions.' },
            { incorrect: 'The train will leaving at 8:10 according to the timetable.', correct: 'The train leaves at 8:10 according to the timetable.', why: 'Use Present Simple for fixed public timetables and departure schedules.' },
          ],
          whyMistakesHappen:
            'Learners trying to sound polite or vivid sometimes overuse "-ing" on stative verbs ("I\'m owning", "I\'m believing") or put long phrases like "every Monday" between the subject and verb ("I every Monday go...").',
          comparisons: [
            {
              relatedConcept: 'Hardly ever / Rarely vs. Twice a week',
              differenceSummary: 'One-word adverbs sit before the verb; multi-word frequency expressions sit at the end or start.',
              contrastExampleA: 'I hardly ever skip lunch.',
              contrastExampleB: 'I take a yoga class twice a week.',
            },
          ],
          everydayUsageNotes: [
            '"Every other day" means alternating days (Monday, Wednesday, Friday)—a super useful conversational routine phrase!',
          ],
        },
        grammarFocusSummary:
          'Connect Module 12 Present Simple with Stative Verbs (Module 05), Adverbs of Frequency (Module 07), and Subject-Verb Agreement.',
        grammarRules: [
          {
            ruleTitle: 'Fixed Timetables in Present Simple',
            pattern: 'Train / Flight / Class / Store + leaves / opens / starts + at [time]',
            explanation: 'Even for tomorrow or next week, official schedules take Present Simple.',
            examples: ['Our workshop starts at nine tomorrow morning.'],
          },
          {
            ruleTitle: 'Agreement Across Prepositional Phrases',
            pattern: '[True Subject] + (of / with / in ...) + Verb matched to [True Subject]',
            explanation: 'Do not match the verb to a plural noun stuck inside a prepositional phrase.',
            examples: ['The quality of these reports improves every quarter. ("quality" -> singular)'],
          },
        ],
        vocabularyList: [
          { id: 'd03_i_v1', word: 'timetable', partOfSpeech: 'noun', pronunciationGuide: '/ˈtaɪmteɪbəl/', meaning: 'an official list showing when buses, trains, or classes start and end', example: 'According to the timetable, the express coach leaves at 7:40.', collocation: 'bus timetable' },
          { id: 'd03_i_v2', word: 'consistent', partOfSpeech: 'adjective', pronunciationGuide: '/kənˈsɪstənt/', meaning: 'happening regularly in the same steady way', example: 'Even twenty minutes of consistent daily study beats cramming.', collocation: 'consistent routine' },
          { id: 'd03_i_v3', word: 'hardly ever', partOfSpeech: 'adverb phrase', meaning: 'almost never; very rarely', example: 'He hardly ever drinks soda during the week.', collocation: 'hardly ever misses' },
          { id: 'd03_i_v4', word: 'every other day', partOfSpeech: 'time phrase', meaning: 'once every two days (e.g., Mon, Wed, Fri)', example: 'I water the herbs every other day.', collocation: 'run every other day' },
          { id: 'd03_i_v5', word: 'shift', partOfSpeech: 'noun', pronunciationGuide: '/ʃɪft/', meaning: 'a set period of scheduled work hours', example: 'My afternoon shift ends at 9 p.m.', collocation: 'morning shift' },
          { id: 'd03_i_v6', word: 'unwind', partOfSpeech: 'verb', pronunciationGuide: '/ʌnˈwaɪnd/', meaning: 'to relax and let go of work tension', example: 'Reading fiction helps me unwind before sleep.', collocation: 'unwind after work' },
        ],
        usefulPhrases: [
          { id: 'd03_i_p1', phrase: 'First thing in the morning, I...', meaning: 'The very first activity you do upon waking or starting work', whenToUse: 'Describing structured priorities', example: 'First thing in the morning, I brew coffee and scan my calendar.' },
          { id: 'd03_i_p2', phrase: 'More often than not...', meaning: 'Usually; in most cases', whenToUse: 'Describing a strong tendency without sounding 100% rigid', example: 'More often than not, our Friday call finishes ten minutes early.' },
          { id: 'd03_i_p3', phrase: 'Stick to a routine', meaning: 'Follow a planned schedule steadily', whenToUse: 'Discussing productivity, health, or study', example: 'Sticking to a 15-minute study routine keeps momentum alive.' },
        ],
        dialogue: {
          title: 'Balancing Work Shifts and Study',
          setting: 'Two colleagues chat about staying consistent with language practice.',
          lines: [
            { speaker: 'Jonas', text: 'How do you manage English study when your clinic shifts rotate every week?' },
            { speaker: 'Amina', text: 'Honestly, I stick to a short routine first thing in the morning. Even on busy days, a quick 15-minute session fits.' },
            { speaker: 'Jonas', text: 'Do you study every single morning, or every other day?' },
            { speaker: 'Amina', text: 'I listen to audio every weekday, and I review vocabulary cards twice a week. Plus my bus leaves at 7:15 sharp, so I use that 20-minute ride!' },
            { speaker: 'Jonas', text: 'Smart—and you hardly ever look stressed about deadlines.' },
            { speaker: 'Amina', text: 'Consistent small habits help me unwind in the evening without guilt.' },
          ],
        },
        speakingActivity: {
          title: 'Speak Smoothly About Routine & Timetables',
          instruction: 'Keep natural rhythm across "every other day" and "hardly ever".',
          targetPhrase: 'My express train leaves at 7:20, so I usually study vocabulary on my commute.',
          followUpPrompt: 'Describe a habit you do twice a week and one thing you hardly ever do.',
          sampleResponse: 'I practice speaking twice a week with a study partner, and I hardly ever check work messages after eight p.m.',
          pronunciationTip: 'Reduce "every" smoothly to two clear syllables (/ˈevri/).',
        },
        listeningActivity: {
          title: 'How Evening Habits Affect Tomorrow’s Focus',
          speakerContext: 'Listen to a productivity coach outlining practical daily scheduling.',
          scriptLines: [
            { speaker: 'Coach', text: 'Many learners believe motivation controls daily progress, when in reality a consistent schedule does most of the work.' },
            { speaker: 'Coach', text: 'Take Elena, a logistics planner in Milan. Her ferry departs at 7:30, and she knows she prefers quiet mornings, so she never leaves her reading for 11 p.m.' },
            { speaker: 'Coach', text: 'More often than not, people unwind much better when tomorrow’s top task already sits written on their desk before five.' },
          ],
          questions: [
            { id: 'd03_i_l1', focus: 'main_idea', question: 'What drives steady progress according to the speaker?', options: ['Last-minute midnight cramming', 'A consistent daily schedule', 'Waiting for sudden inspiration', 'Changing routines every day'], correctIndex: 1, explanation: 'The coach emphasizes that "a consistent schedule does most of the work."' },
            { id: 'd03_i_l2', focus: 'detail', question: 'Why doesn’t Elena leave reading until 11 p.m.?', options: ['Her ferry departs late at night', 'She knows she prefers quiet mornings', 'The library is closed on weekends', 'She works night shifts'], correctIndex: 1, explanation: 'She chooses morning study because she prefers quiet mornings.' },
            { id: 'd03_i_l3', focus: 'vocabulary', question: 'What does "More often than not" mean?', options: ['Never', 'Rarely', 'Usually / in most cases', 'Only on holidays'], correctIndex: 2, explanation: 'It means something is true the majority of the time.' },
          ],
        },
        readingPassage: {
          title: 'Routines That Bend Without Breaking',
          textType: 'Workplace & Study Guide',
          paragraphs: [
            'Rigid schedules often collapse the moment an unexpected meeting arrives. Rather than demanding a flawless two-hour block daily, reliable communicators build flexible anchors: a ten-minute morning review, an audio clip during a commute, or writing practice every other evening.',
            'Notice how stative preferences shape sustainable habits too. People who genuinely prefer quiet mornings rarely thrive with late-night drills—knowing what fits your natural energy matters just as much as the clock.',
          ],
        },
        readingQuestions: [
          { id: 'd03_i_r1', focus: 'main_idea', question: 'Why do overly rigid two-hour study plans often fail?', options: ['Unexpected real-life events interrupt them easily', 'Two hours is always forbidden', 'Commutes are too noisy', 'Stative verbs prevent reading'], correctIndex: 0, explanation: 'Paragraph 1 notes rigid schedules collapse when unexpected meetings disrupt them.' },
          { id: 'd03_i_r2', focus: 'detail', question: 'Which schedule pattern appears in Paragraph 1 as a flexible anchor?', options: ['Studying only once a year', 'Writing practice every other evening', 'Skipping sleep completely', 'Attending daily two-hour lectures'], correctIndex: 1, explanation: 'Paragraph 1 lists "writing practice every other evening" among practical anchors.' },
          { id: 'd03_i_r3', focus: 'inference', question: 'What does the author advise about matching study time to your energy?', options: ['Force yourself to study late even if you dislike nights', 'Respect whether you naturally prefer mornings or evenings', 'Avoid clocks entirely', 'Only study during unexpected meetings'], correctIndex: 1, explanation: 'Paragraph 2 stresses tailoring habits to your real personal preferences and energy.' },
        ],
        writingActivity: {
          title: 'Describe Your Weekly Rhythm & Adjustments',
          activityType: 'paragraph',
          instruction: 'Write 5–6 connected sentences describing your weekly work/study rhythm, including one public timetable or fixed class time, one stative verb ("prefer", "know", "enjoy"), and one multi-word time expression ("twice a week", "every other day").',
          starterTemplate: 'Most weeks, I stick to a steady routine...\nMy work/class starts at...\nTwice a week, I..., though I hardly ever...\nIn the evenings, I prefer...',
          targetWordCount: '65–95 words',
          checklist: [
            'Did you avoid putting "-ing" on stative verbs like "prefer" or "know"?',
            'Did you place "every other day" or "twice a week" at the end or start of the sentence?',
            'Did singular subjects take "-s/-es" consistently?',
          ],
          sampleResponse: 'Most weeks, I stick to a steady routine so work never feels chaotic. First thing in the morning, I brew coffee and review my notes before my 8:20 bus leaves. I attend an online conversation session twice a week, and I practice reading aloud every other evening. Even on busy days, I prefer quiet nights at home because cooking simple food helps me unwind.',
        },
        guidedPractice: [
          { id: 'd03_i_gp1', instruction: 'Correct the stative verb slip', prompt: 'I am knowing three languages and I am preferring podcasts.', modelAnswer: 'I know three languages and I prefer podcasts.' },
          { id: 'd03_i_gp2', instruction: 'Move the multi-word frequency phrase naturally', prompt: 'She twice a week visits the gym.', modelAnswer: 'She visits the gym twice a week.' },
        ],
        interactiveExercises: [
          {
            id: 'd03_i_ex1',
            type: 'sentence_correction',
            prompt: 'Fix the adverb placement and stative verb: "He every other day is preferring morning jogs."',
            correctAnswer: 'He prefers morning jogs every other day.',
            acceptableAnswers: ['Every other day, he prefers morning jogs.'],
            hint: '"Prefer" stays in Present Simple, and "every other day" goes at the end or start.',
            explanation: 'Stative "prefer" resists continuous -ing, and multi-word frequency expressions frame the clause.',
          },
          {
            id: 'd03_i_ex2',
            type: 'multiple_choice',
            prompt: 'Choose the natural sentence for a fixed schedule:',
            options: [
              'The airport shuttle departs at 6:15 tomorrow.',
              'The airport shuttle is knowing 6:15 tomorrow.',
              'The airport shuttle depart at 6:15 tomorrow.',
              'The airport shuttle hardly ever departing.',
            ],
            correctAnswer: 'The airport shuttle departs at 6:15 tomorrow.',
            hint: 'Timetables take third-person Present Simple.',
            explanation: 'Fixed transit schedules routinely use Present Simple ("departs"), even when referring to tomorrow.',
          },
          {
            id: 'd03_i_ex3',
            type: 'fill_in_blank',
            prompt: 'Complete agreement carefully: "The cost of daily commutes ___ every winter." (rise)',
            correctAnswer: 'rises',
            acceptableAnswers: ['rises'],
            hint: 'Look at the true head subject: "cost" (singular), NOT "commutes".',
            explanation: 'Match the verb to "The cost" (singular -> "rises"), ignoring the prepositional phrase.',
          },
          {
            id: 'd03_i_ex4',
            type: 'reorder_words',
            prompt: 'Arrange into a natural routine sentence:',
            correctAnswer: 'She hardly ever skips her morning walk.',
            acceptableAnswers: ['She hardly ever skips her morning walk'],
            hint: 'Place "hardly ever" directly before "skips".',
            explanation: '"Hardly ever" behaves like "rarely" and sits immediately before the main verb.',
          },
          {
            id: 'd03_i_ex5',
            type: 'matching',
            prompt: 'Match each expression to its accurate schedule meaning:',
            matchingPairs: [
              { left: 'every other day', right: 'once every two days' },
              { left: 'hardly ever', right: 'almost never' },
              { left: 'more often than not', right: 'usually / most of the time' },
              { left: 'first thing in the morning', right: 'at the very start of the day' },
            ],
            hint: 'Think carefully about frequency vs. timing.',
            explanation: 'Exact time expressions make your description of routines precise and natural.',
          },
        ],
        dailyQuiz: [
          { id: 'd03_int_q1', question: 'Which verb stays in Present Simple rather than Present Continuous?', options: ['watch', 'know', 'write', 'jog'], correctIndex: 1, explanation: '"Know" is a stative cognitive verb and normally takes Present Simple.' },
          { id: 'd03_int_q2', question: 'Check subject-verb agreement: "The list of daily tasks ___ long today."', options: ['look', 'looks', 'are looking', 'were'], correctIndex: 1, explanation: 'Head subject "The list" is singular, so use "looks".' },
          { id: 'd03_int_q3', question: 'What does "I visit the clinic every other week" mean?', options: ['Twice every single day', 'Once every two weeks', 'Only on holidays', 'Every month'], correctIndex: 1, explanation: '"Every other + time unit" means alternating every second period.' },
          { id: 'd03_int_q4', question: 'Which sentence places the frequency phrase naturally?', options: ['They twice a week hold team reviews.', 'They hold twice a week team reviews.', 'They hold team reviews twice a week.', 'They hold team twice reviews a week.'], correctIndex: 2, explanation: 'Multi-word frequency expressions normally sit at the end (or front) of a clause.' },
          { id: 'd03_int_q5', question: 'Why is "The gallery opens at ten tomorrow" accurate?', options: ['Gallery hours follow a fixed timetable', '"Open" is always a past verb', 'Adjectives require "at ten"', 'It is a conditional wish'], correctIndex: 0, explanation: 'Fixed opening/departure hours take Present Simple.' },
        ],
        commonMistakes: [
          { incorrect: 'The quality of these audio lessons are improving.', correct: 'The quality of these audio lessons is improving.', why: 'Match the verb to singular "quality", not plural "lessons".' },
          { incorrect: 'I am believing consistent habits matter.', correct: 'I believe consistent habits matter.', why: '"Believe" is stative and stays in simple form.' },
        ],
        revisionSummary: 'Today you mastered Present Simple for fixed schedules, stative verb boundaries, accurate agreement across phrases, and natural frequency expressions.',
        dailyChallenge: {
          title: 'Stative & Frequency Audit',
          task: 'Explain your real weekly schedule in 45 seconds using one timetable statement, one "every other..." phrase, and two stative verbs ("prefer", "enjoy/know").',
          successTip: 'Avoid sliding into "-ing" on verbs like "know" or "prefer".',
        },
        completionCriteria: [
          'Review timetable and stative-verb distinctions.',
          'Finish listening, reading, and speaking practice.',
          'Complete all 5 interactive exercises.',
          'Score 70%+ on the Intermediate Daily Quiz.',
        ],
      },
      Advanced: {
        level: 'Advanced',
        cefrReference: 'C1-C2',
        title: 'Day 03 · Present Simple Precision: Commentary, Policy & Habit Inversion',
        subtitle: 'Vivid narrative present, habitual "will", and negative-adverb emphasis ("Seldom does...")',
        introduction:
          'Beyond basic daily routines, C1–C2 speakers harness Present Simple for dramatic summaries, policy instructions, and stylistic contrast—alongside formal negative inversion with "rarely", "seldom", and "never".',
        learningObjectives: [
          'Use Present Simple naturally to summarize plots, articles, reports, and live demonstrations.',
          'Contrast neutral frequency placement with emphatic negative-adverb inversion ("Rarely does a team...").',
          'Distinguish dynamic vs. stative senses of verbs like "think", "have", "see", and "weigh".',
          'Write crisp procedural or policy descriptions with parallel Present Simple verbs.',
        ],
        estimatedMinutes: 25,
        mainExplanation: {
          whatItMeans:
            'Present Simple is the engine of analytical clarity: it anchors scientific generalizations, narrative plot summaries, live process demos, and formal policy standards.',
          whenUsed:
            'Executive summaries, analytical commentary, product walkthroughs, and formal writing emphasizing rarity ("Seldom does...").',
          howItWorks:
            'To emphasize rarity in formal speech or writing, place "Rarely / Seldom / Never" first and invert auxiliary + subject: "Rarely do commuters question the timetable until winter arrives." Note also verbs whose meaning shifts when continuous: "I see your point" (understand) vs. "I\'m seeing my mentor at four" (meeting).',
          correctVsIncorrect: [
            { incorrect: 'Seldom I get enough sleep before Monday briefings.', correct: 'Seldom do I get enough sleep before Monday briefings.', why: 'Fronting a negative/restrictive adverb requires auxiliary inversion ("do I get").' },
            { incorrect: 'I\'m thinking this policy achieves a fair balance.', correct: 'I think this policy achieves a fair balance.', why: '"Think" meaning "hold an opinion" is stative; continuous ("I\'m thinking about changing...") means active mental deliberation.' },
          ],
          whyMistakesHappen:
            'Writers front "Rarely" or "Hardly ever" for rhetorical punch yet forget auxiliary "do/does", or flatten dynamic/stative verb distinctions.',
          comparisons: [
            {
              relatedConcept: 'Simple State ("I think / I have") vs. Dynamic Action ("I\'m thinking / I\'m having")',
              differenceSummary: 'Simple marks opinion or possession; continuous highlights active reflection or scheduled experience.',
              contrastExampleA: 'She has twenty years of experience; I think her plan works.',
              contrastExampleB: "She's having lunch with the editor while I'm thinking through budget options.",
            },
          ],
          everydayUsageNotes: [
            'In live product demos or cooking steps, Present Simple sounds crisp and immediate: "First, the system validates the token; next, it logs the entry."',
          ],
        },
        grammarFocusSummary:
          'Combine Present Simple (Module 12), Negative Adverbs & Inversion (Module 07), and Parallelism (Module 20).',
        grammarRules: [
          {
            ruleTitle: 'Negative Adverb Inversion',
            pattern: 'Rarely / Seldom / Hardly ever + do/does/is/are + Subject + Base Verb',
            explanation: 'Fronted restrictive adverbs trigger subject-auxiliary inversion for formal emphasis.',
            examples: ['Rarely does a single habit transform output so visibly.'],
          },
          {
            ruleTitle: 'Parallel Routine Verbs',
            pattern: 'Subject + Verb1 (+ object), Verb2 (+ object), and Verb3 (+ object).',
            explanation: 'Keep every verb in a multi-step routine parallel in tense and voice.',
            examples: ['The morning checklist flags bottlenecks, assigns owners, and trims meeting time.'],
          },
        ],
        vocabularyList: [
          { id: 'd03_a_v1', word: 'streamline', partOfSpeech: 'verb', pronunciationGuide: '/ˈstriːmlaɪn/', meaning: 'to make a process simpler, faster, and less cluttered', example: 'Batching emails twice a day streamlines my entire afternoon.', collocation: 'streamline daily workflows' },
          { id: 'd03_a_v2', word: 'seldom', partOfSpeech: 'adverb (formal)', pronunciationGuide: '/ˈseldəm/', meaning: 'not often; rarely', example: 'Seldom does an unscheduled meeting yield faster clarity than a five-line memo.', collocation: 'seldom happens' },
          { id: 'd03_a_v3', word: 'deliberate', partOfSpeech: 'adjective', pronunciationGuide: '/dɪˈlɪbərət/', meaning: 'done intentionally and thoughtfully rather than by accident', example: 'Sustainable habits rely on deliberate pacing.', collocation: 'deliberate routine' },
          { id: 'd03_a_v4', word: 'cognitive load', partOfSpeech: 'noun phrase', meaning: 'the total mental effort being used in working memory', example: 'Predictable morning rituals lower early-day cognitive load.', collocation: 'reduce cognitive load' },
          { id: 'd03_a_v5', word: 'sustainable', partOfSpeech: 'adjective', meaning: 'able to be continued steadily over time without burnout', example: 'Intensity fades quickly; sustainable rhythm wins.', collocation: 'sustainable pace' },
          { id: 'd03_a_v6', word: 'anchoring', partOfSpeech: 'noun / verb', meaning: 'attaching a new habit consistently to an existing daily trigger', example: 'Habit anchoring pairs five minutes of reading with morning coffee.', collocation: 'habit anchoring' },
        ],
        usefulPhrases: [
          { id: 'd03_a_p1', phrase: 'By default, our team...', meaning: 'Standard standing practice unless altered', whenToUse: 'Explaining conventions and routine norms', example: 'By default, our team keeps Wednesday mornings meeting-free.' },
          { id: 'd03_a_p2', phrase: 'Rarely does [X] happen without [Y].', meaning: 'Emphatic statement highlighting an essential condition', whenToUse: 'Analytical insights or persuasive discussion', example: 'Rarely does real fluency happen without consistent daily exposure.' },
          { id: 'd03_a_p3', phrase: 'It boils down to...', meaning: 'Natural phrasing summarizing the core essential factor', whenToUse: 'Distilling complex routines or advice', example: 'Consistency usually boils down to lowering daily friction.' },
        ],
        dialogue: {
          title: 'Designing Meeting-Free Deep Work Hours',
          setting: 'Two team leads evaluate how daily norms shape focus.',
          lines: [
            { speaker: 'Sonia', text: 'By default, our engineering group blocks 9 to 11 a.m. for uninterrupted work. How does your team structure mornings?' },
            { speaker: 'Gavin', text: 'We take a similar line. Seldom do we schedule calls before lunch unless an outage occurs.' },
            { speaker: 'Sonia', text: 'Do people actually stick to that when deadlines tighten?' },
            { speaker: 'Gavin', text: 'More reliably than you would expect. It boils down to habit anchoring: everyone updates a quick status thread at 8:55, then silences alerts.' },
            { speaker: 'Sonia', text: "I see what you mean—lowering cognitive load first thing sets a sustainable tone for the whole afternoon." },
          ],
        },
        speakingActivity: {
          title: 'Emphatic Routine Insight Aloud',
          instruction: 'Speak with crisp rhythm across the inversion "Seldom do..." and parallel verbs.',
          targetPhrase: 'Seldom does a rushed schedule streamline work; by default, sustainable habits lower cognitive load.',
          followUpPrompt: 'Record a 2-sentence explanation of a daily work or study principle using one fronted inversion.',
          sampleResponse: 'Rarely do people maintain ambitious goals without daily structure. By default, I anchor language practice directly to my morning tea.',
          pronunciationTip: 'Give a slight pitch lift on "Seldom" and "Rarely" to justify the formal inversion.',
        },
        listeningActivity: {
          title: 'Why Predictable Rituals Outperform Willpower',
          speakerContext: 'Listen to a short talk on cognitive habits, paying close attention to verb precision.',
          scriptLines: [
            { speaker: 'Speaker', text: 'When productivity writers summarize top performers, a clear pattern emerges: seldom do high-output professionals improvise every hour from scratch.' },
            { speaker: 'Speaker', text: 'Instead, they anchor core habits—such as reading industry briefs over breakfast or triaging inboxes at fixed intervals—so routine decisions require almost zero willpower.' },
            { speaker: 'Speaker', text: "Think about the difference between 'I think mornings matter' and 'I'm thinking about shifting my morning slot.' One expresses a steady principle; the other captures active reassessment." },
          ],
          questions: [
            { id: 'd03_a_l1', focus: 'main_idea', question: 'Why do experienced professionals rely on fixed habit anchors?', options: ['To conserve willpower and avoid deciding every hour anew', 'Because they dislike flexible hours', 'So they never read emails', 'To eliminate morning breaks'], correctIndex: 0, explanation: 'Routine anchoring frees them from improvising each hour so decisions require minimal willpower.' },
            { id: 'd03_a_l2', focus: 'detail', question: 'What distinction does the speaker draw with the verb "think"?', options: ['Present Simple expresses a standing principle, while continuous shows active reassessment', 'Continuous is always incorrect with "think"', 'Both sentences carry identical grammar', 'Only plural subjects use continuous'], correctIndex: 0, explanation: 'The speaker contrasts "I think..." (opinion/principle) with "I\'m thinking about..." (active consideration).' },
            { id: 'd03_a_l3', focus: 'vocabulary', question: 'What does "triage" mean in "triaging inboxes"?', options: ['Deleting every message unread', 'Sorting items quickly by urgency and importance', 'Replying only on Sundays', 'Turning off internet service'], correctIndex: 1, explanation: 'To "triage" an inbox means prioritizing urgent messages from lower-priority ones.' },
          ],
        },
        readingPassage: {
          title: 'Frictionless Habits & Present-Tense Clarity',
          textType: 'Analytical Essay Excerpt',
          paragraphs: [
            'Most descriptions of effective daily routines fail because they romanticize discipline while ignoring friction. When a study tool requires three passwords and a noisy desk, learners quietly abandon it by week two. Streamlined systems do the opposite: they place tomorrow’s book beside the kettle and keep default steps effortless.',
            'Stylistically, Present Simple lends analytical writing an enduring authority. In summarizing research, describing system loops, or isolating exceptions through negative inversion ("Seldom does intensity compensate for inconsistency"), crisp present verbs strip away distraction.',
          ],
        },
        readingQuestions: [
          { id: 'd03_a_r1', focus: 'main_idea', question: 'What causes most ambitious routines to fail by week two?', options: ['High daily friction rather than lack of desire', 'Books left beside kettles', 'Using Present Simple in summaries', 'Passwords that are too short'], correctIndex: 0, explanation: 'Paragraph 1 argues friction (passwords, clutter) causes abandonment while streamlined defaults succeed.' },
          { id: 'd03_a_r2', focus: 'detail', question: 'What stylistic effect does Present Simple bring to analytical prose?', options: ['Enduring clarity and directness', 'Vague hesitation', 'Overly poetic length', 'Casual slang energy'], correctIndex: 0, explanation: 'Paragraph 2 notes Present Simple gives analytical writing "enduring authority" and strips away distraction.' },
          { id: 'd03_a_r3', focus: 'inference', question: 'What does "place tomorrow\'s book beside the kettle" illustrate?', options: ['A concrete example of habit anchoring that reduces friction', 'A warning about kitchen safety', 'A rule against drinking tea', 'A purely fictional hobby'], correctIndex: 0, explanation: 'It demonstrates pairing a new habit with a daily trigger so starting is effortless.' },
        ],
        writingActivity: {
          title: 'Write a Crisp Process & Principle Analysis',
          activityType: 'paragraph',
          instruction: 'Write a polished 5–6 sentence paragraph explaining a workflow or study habit you rely on. Include one negative-adverb inversion ("Rarely/Seldom does..."), parallel Present Simple verbs, and one dynamic/stative verb contrast.',
          starterTemplate: 'By default, my sharpest focus comes from...\nSeldom does...\nMy routine streamlines this by [verb-ing/parallel verbs]...',
          targetWordCount: '75–115 words',
          checklist: [
            'Did you invert auxiliary + subject right after "Rarely/Seldom/Never"?',
            'Do parallel verbs share exact tense and form?',
            'Did any stative opinion verb stay in simple form?',
          ],
          sampleResponse: "By default, my clearest thinking happens between 7 and 9 a.m. Seldom does an unscheduled errand derail my morning once I prep materials the night before. My routine lowers cognitive load: it anchors twenty minutes of reading to breakfast, batches replies at noon, and reserves evenings for conversation. While I know schedules shift occasionally, I am thinking about applying the same boundary to weekends too.",
        },
        guidedPractice: [
          { id: 'd03_a_gp1', instruction: 'Apply formal negative inversion', prompt: 'People rarely finish deep tasks when notifications ping constantly.', modelAnswer: 'Rarely do people finish deep tasks when notifications ping constantly.' },
          { id: 'd03_a_gp2', instruction: 'Explain the nuance shift', prompt: '"I have a strict schedule" vs. "I am having a busy week."', modelAnswer: 'First expresses standing possession/state (stative); second expresses a temporary experienced period (dynamic).' },
        ],
        interactiveExercises: [
          {
            id: 'd03_a_ex1',
            type: 'sentence_correction',
            prompt: 'Fix the fronted inversion error: "Seldom our commuters complain once the express timetable stabilizes."',
            correctAnswer: 'Seldom do our commuters complain once the express timetable stabilizes.',
            acceptableAnswers: ['Seldom do commuters complain once the express timetable stabilizes.'],
            hint: 'Add "do" between "Seldom" and "our commuters".',
            explanation: 'Negative/restrictive adverbs at the start of a clause trigger subject-auxiliary inversion.',
          },
          {
            id: 'd03_a_ex2',
            type: 'multiple_choice',
            prompt: 'Which option uses "see" with a dynamic (non-stative) meeting meaning?',
            options: [
              'I am seeing my academic advisor at three this afternoon.',
              'I am seeing exactly what your chart demonstrates.',
              'She sees poorly without her reading glasses right now.',
              'They are seeing why timetables matter conceptually.',
            ],
            correctAnswer: 'I am seeing my academic advisor at three this afternoon.',
            hint: '"Meet/have an appointment with" allows continuous form.',
            explanation: '"See" = "meet by appointment" is dynamic, whereas "see" = "understand/perceive visually" stays stative.',
          },
          {
            id: 'd03_a_ex3',
            type: 'fill_in_blank',
            prompt: 'Complete parallel structure: "A good routine simplifies choices, lowers friction, and ___ momentum." (sustain)',
            correctAnswer: 'sustains',
            acceptableAnswers: ['sustains'],
            hint: 'Match third-person singular "-s" cleanly to "simplifies" and "lowers".',
            explanation: 'All three verbs share singular subject "A good routine".',
          },
          {
            id: 'd03_a_ex4',
            type: 'reorder_words',
            prompt: 'Form a polished inverted sentence:',
            correctAnswer: 'Rarely does intensity replace a sustainable daily routine.',
            acceptableAnswers: ['Rarely does intensity replace a sustainable daily routine'],
            hint: 'Put "Rarely does intensity" first, followed by base verb "replace".',
            explanation: 'Inversion pairs "Rarely does" + singular subject + bare infinitive.',
          },
          {
            id: 'd03_a_ex5',
            type: 'short_writing',
            prompt: 'Contrast "think" (opinion) vs. "think" (active planning) in two short crisp sentences.',
            correctAnswer: 'I think short sessions work best, and I am thinking about adding an audio walk.',
            acceptableAnswers: ['I think routines help, and I am thinking about changing my morning schedule.'],
            hint: 'Use "I think..." for your view and "I\'m thinking about..." for a current plan.',
            explanation: 'Separating stative judgment from active consideration sharpens C1–C2 precision.',
          },
        ],
        dailyQuiz: [
          { id: 'd03_adv_q1', question: 'Which sentence correctly uses negative-adverb inversion?', options: ['Rarely she checks messages after dinner.', 'Rarely does she check messages after dinner.', 'Rarely does she checks messages after dinner.', 'Rarely checks she messages after dinner.'], correctIndex: 1, explanation: 'Use "Rarely + does + subject + base verb" without repeating "-s" on the main verb.' },
          { id: 'd03_adv_q2', question: 'Which sentence misuses a stative sense in the continuous form?', options: ["We're having dinner with guests at seven.", "I'm weighing the suitcase right now.", "She's owning two apartments downtown.", "They're thinking about relocating next spring."], correctIndex: 2, explanation: '"Own" indicates possession and stays simple ("She owns...").' },
          { id: 'd03_adv_q3', question: 'Where is Present Simple the standard choice for analytical clarity?', options: ['Live demos, plot/article summaries, and systemic rules', 'Only completed 19th-century biographies', 'Unreal past regrets exclusively', 'Commands only'], correctIndex: 0, explanation: 'Summaries, technical walkthroughs, and general rules rely on Present Simple.' },
          { id: 'd03_adv_q4', question: 'What does "It boils down to reducing friction" mean?', options: ['Heat water for tea before work', 'The essential core factor is making starting easier', 'Work faster without planning', 'Eliminate every written schedule'], correctIndex: 1, explanation: '"Boils down to" highlights the central underlying reason.' },
          { id: 'd03_adv_q5', question: 'Which verb series maintains clean parallelism?', options: ['tracks habits, cuts noise, and building consistency', 'tracks habits, cuts noise, and builds consistency', 'track habits, cuts noise, and built consistency', 'tracking habits, cuts noise, and to build consistency'], correctIndex: 1, explanation: 'Three third-person singular Present Simple verbs ("tracks", "cuts", "builds") align symmetrically.' },
        ],
        commonMistakes: [
          { incorrect: 'Seldom does consistency fails.', correct: 'Seldom does consistency fail.', why: 'After auxiliary "does", use the base infinitive "fail".' },
          { incorrect: 'I am tasting that this soup needs salt? ("The soup is tasting salty" is wrong; tasting = state/flavor).', correct: 'The soup tastes slightly salty.', why: '"Taste" meaning "have a flavor" is stative ("tastes"); continuous ("is tasting") describes an active chef sampling it.' },
        ],
        revisionSummary: 'Today you mastered Present Simple for analytical clarity, negative-adverb inversion ("Seldom/Rarely does..."), parallelism, and stative/dynamic shifts.',
        dailyChallenge: {
          title: 'Two-Step Process Summary',
          task: 'Summarize a daily workflow you know well in three parallel Present Simple sentences, opening with one "Rarely/Seldom..." or "By default..." insight.',
          successTip: 'Check that all verbs share identical tense and voice.',
        },
        completionCriteria: [
          'Master inversion and dynamic/stative verb contrasts.',
          'Complete audio, reading, and speaking practice.',
          'Pass all 5 interactive exercises.',
          'Score 70%+ on the Advanced Daily Quiz.',
        ],
      },
    },
  },
];
