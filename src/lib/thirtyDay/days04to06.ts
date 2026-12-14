import { ThirtyDayFullDayContent } from '../../types/englishAcademy';

export const THIRTY_DAY_BATCH_04_06: ThirtyDayFullDayContent[] = [
  // =========================================================================
  // DAY 04 — Questions, Answers & Negation
  // =========================================================================
  {
    dayNumber: 4,
    dayId: 'day_04',
    weekLabel: 'Week 1 · Foundations',
    weekTheme: 'Core Communication & Everyday Structure',
    levels: {
      Beginner: {
        level: 'Beginner',
        cefrReference: 'A1-A2',
        title: 'Day 04 · Questions, Answers & Negation',
        subtitle: 'Do/Does questions, WH-openers, don’t/doesn’t, and natural short answers',
        introduction:
          'Conversations need two voices: asking clearly and answering clearly. Today you will learn how to build Yes/No questions, WH-questions (What, Where, When, Why, Who, How), negative sentences, and polite short replies.',
        learningObjectives: [
          'Ask Yes/No questions using Do/Does and Am/Is/Are.',
          'Build WH-questions in clear Word Order (WH-word + auxiliary + subject + verb).',
          'Say "no" clearly with do not / don’t, does not / doesn’t, and am not / isn’t / aren’t.',
          'Give friendly short answers ("Yes, I do." / "No, she doesn’t.").',
        ],
        estimatedMinutes: 20,
        mainExplanation: {
          whatItMeans:
            'In English statements, the subject comes first ("You live here"). To ask a question or make a negative with action verbs, English brings in helper verbs "do" or "does" (or puts "am/is/are" in front).',
          whenUsed:
            'Every daily conversation: asking directions, checking hours, clarifying dislikes, and confirming plans.',
          howItWorks:
            'Yes/No Action Question: Do/Does + Subject + Base Verb? ("Do you like tea? Does he work here?"). Negation: Subject + don’t/doesn’t + Base Verb ("He doesn’t drive"). Note: With "does/doesn’t", drop "-s" from the main verb!',
          correctVsIncorrect: [
            { incorrect: 'You like coffee?', correct: 'Do you like coffee?', why: 'Standard English questions use helper "Do" before "you" instead of statement order alone.' },
            { incorrect: 'She doesn’t works on Sundays.', correct: 'She doesn’t work on Sundays.', why: '"Doesn’t" already carries the "-s", so use base verb "work".' },
            { incorrect: 'Where you live?', correct: 'Where do you live?', why: 'WH-questions with action verbs require "do/does" between the WH-word and subject.' },
          ],
          whyMistakesHappen:
            'Learners often use rising voice on a statement ("Where you work?") or keep the "-s" on both "doesn’t" and the main verb.',
          comparisons: [
            {
              relatedConcept: 'Do/Does vs. Am/Is/Are Questions',
              differenceSummary: 'Use Am/Is/Are when there is NO action verb (just noun, adjective, or place); use Do/Does with action verbs.',
              contrastExampleA: 'Are you tired? / Is she at home?',
              contrastExampleB: 'Do you feel tired? / Does she stay home?',
            },
          ],
          everydayUsageNotes: [
            'Short answers sound much warmer than a bare "Yes" or "No": "Yes, I do!" / "No, sorry, I don’t."',
          ],
        },
        grammarFocusSummary:
          'Practice Module 15 Yes/No Questions, WH-Questions, Negative Statements, and Short Answers.',
        grammarRules: [
          {
            ruleTitle: 'WH-Question Formula',
            pattern: 'WH-word + do/does + Subject + Base Verb?',
            explanation: 'Place What/Where/When/Who/Why/How first, then helper + subject + base verb.',
            examples: ['Where does Mia study?', 'What time do stores close?'],
          },
          {
            ruleTitle: 'Polite Short Answers',
            pattern: 'Yes, [pronoun] do/does/am/is/are. | No, [pronoun] don’t/doesn’t/isn’t/aren’t.',
            explanation: 'Repeat the helper verb in short answers instead of repeating the whole sentence.',
            examples: ['Do they live nearby? — Yes, they do.', 'Is the café open? — No, it isn’t.'],
          },
        ],
        vocabularyList: [
          { id: 'd04_b_v1', word: 'open', partOfSpeech: 'adjective / verb', pronunciationGuide: '/ˈoʊpən/', meaning: 'ready for customers or visitors; not closed', example: 'Is the pharmacy open on Sundays?', collocation: 'open late' },
          { id: 'd04_b_v2', word: 'prefer', partOfSpeech: 'verb', pronunciationGuide: '/prɪˈfɜːr/', meaning: 'to like one thing better than another', example: 'Do you prefer tea or coffee?', collocation: 'prefer tea to coffee' },
          { id: 'd04_b_v3', word: 'free', partOfSpeech: 'adjective', pronunciationGuide: '/friː/', meaning: 'not busy; available, or costing nothing', example: 'Are you free this afternoon?', collocation: 'free this evening' },
          { id: 'd04_b_v4', word: 'remember', partOfSpeech: 'verb', pronunciationGuide: '/rɪˈmembər/', meaning: 'to keep something in your mind and recall it', example: "I don't remember his room number.", collocation: "don't remember" },
          { id: 'd04_b_v5', word: 'understand', partOfSpeech: 'verb', pronunciationGuide: '/ˌʌndərˈstænd/', meaning: 'to know the meaning of words or ideas', example: 'Sorry, I don’t understand this question.', collocation: 'clearly understand' },
          { id: 'd04_b_v6', word: 'nearby', partOfSpeech: 'adjective / adverb', pronunciationGuide: '/ˌnɪrˈbaɪ/', meaning: 'close in distance; not far away', example: 'Does a good bakery open nearby?', collocation: 'live nearby' },
        ],
        usefulPhrases: [
          { id: 'd04_b_p1', phrase: 'Do you mind if I sit here?', meaning: 'Polite check before taking a seat', whenToUse: 'Cafés, waiting rooms, buses', example: 'Excuse me, do you mind if I sit here? — No, not at all!' },
          { id: 'd04_b_p2', phrase: "I'm not sure.", meaning: 'Honest, friendly way to say you do not know', whenToUse: 'When asked something uncertain', example: 'When does the clinic close? — I’m not sure, sorry.' },
          { id: 'd04_b_p3', phrase: 'No, not really.', meaning: 'Soft, polite negative response', whenToUse: 'Answering "Do you like...?" or "Is it hard?" gently', example: 'Is the walk far? — No, not really, about five minutes.' },
        ],
        dialogue: {
          title: 'Finding a Study Spot Together',
          setting: 'Two classmates plan where to study after class.',
          lines: [
            { speaker: 'Lina', text: 'Are you free after five o’clock today?' },
            { speaker: 'Marco', text: 'Yes, I am! Where do you want to meet?' },
            { speaker: 'Lina', text: 'Do you like the quiet library on Elm Street?' },
            { speaker: 'Marco', text: "I do, but it doesn't stay open past six. Does the café nearby have Wi-Fi?" },
            { speaker: 'Lina', text: "Yes, it does, and it isn't noisy on Tuesdays. Let's go there!" },
          ],
        },
        speakingActivity: {
          title: 'Natural Question Melody & Short Replies',
          instruction: 'Use rising intonation on Yes/No questions ("Do you work nearby?") and gentle falling tone on WH-questions ("Where do you live?").',
          targetPhrase: 'Where does your sister work, and does she enjoy her schedule?',
          followUpPrompt: 'Ask two real questions using "Do you..." and answer them negatively with "don’t" or "isn’t".',
          sampleResponse: 'Do you drive to work? — No, I don’t drive. My apartment isn’t far, so I walk.',
          pronunciationTip: 'Blend "do you" lightly (/djuː/ or /dəjə/) in relaxed natural speech.',
        },
        listeningActivity: {
          title: 'Asking About Evening Gym Classes',
          speakerContext: 'Listen to Sam calling a neighborhood center about evening classes.',
          scriptLines: [
            { speaker: 'Sam', text: 'Hello! I have two quick questions. Does the center open on Saturday mornings?' },
            { speaker: 'Staff', text: 'Yes, it does! We open at seven on Saturdays, though we don’t run yoga classes until nine.' },
            { speaker: 'Sam', text: 'Great. And do visitors need their own mat?' },
            { speaker: 'Staff', text: "No, they don't. Our studio lends clean mats for free." },
          ],
          questions: [
            { id: 'd04_b_l1', focus: 'main_idea', question: 'Why is Sam calling?', options: ['To ask about Saturday opening hours and class items', 'To cancel his membership', 'To order lunch', 'To apply for a job'], correctIndex: 0, explanation: 'Sam asks about Saturday opening hours, class times, and whether visitors need their own mat.' },
            { id: 'd04_b_l2', focus: 'detail', question: 'When do yoga classes start on Saturdays?', options: ['Seven', 'Eight', 'Nine', 'Ten'], correctIndex: 2, explanation: 'Staff says they "don’t run yoga classes until nine."' },
            { id: 'd04_b_l3', focus: 'vocabulary', question: 'What does "for free" mean?', options: ['Expensive', 'At zero cost', 'Outside', 'After nine'], correctIndex: 1, explanation: '"For free" means without paying money.' },
          ],
        },
        readingPassage: {
          title: 'Do You Ask Questions When You Travel?',
          textType: 'Practical Learner Tip',
          paragraphs: [
            'Many new speakers feel shy about asking questions, so they guess instead. Yet three simple question patterns solve almost every daily problem: "Is this...?", "Does this bus go to...?", and "Where can I find...?"',
            'Clear negative answers matter equally. Saying "Sorry, I don’t understand" or "I don’t have change" quickly clears confusion without awkward silence.',
          ],
        },
        readingQuestions: [
          { id: 'd04_b_r1', focus: 'main_idea', question: 'What does the writer encourage learners to do?', options: ['Guess silently instead of speaking', 'Use clear simple question and negative patterns', 'Memorize dictionaries', 'Only travel with friends'], correctIndex: 1, explanation: 'Both paragraphs encourage using straightforward question and negative forms rather than staying silent.' },
          { id: 'd04_b_r2', focus: 'detail', question: 'Which negative sentence helps clear confusion politely?', options: ['"Sorry, I don’t understand."', '"Leave immediately."', '"Don’t speak."', '"Why are you late?"'], correctIndex: 0, explanation: 'Paragraph 2 cites "Sorry, I don’t understand" as a helpful everyday phrase.' },
          { id: 'd04_b_r3', focus: 'vocabulary_in_context', question: 'What does "shy" mean here?', options: ['Angry', 'Nervous or hesitant to speak', 'Very loud', 'Exhausted'], correctIndex: 1, explanation: 'Feeling hesitant to speak with people is being "shy".' },
        ],
        writingActivity: {
          title: 'Write a 4-Turn Question & Answer Exchange',
          activityType: 'sentence',
          instruction: 'Write 2 questions (one Yes/No and one WH-question) plus their complete negative and affirmative replies.',
          starterTemplate: 'Q1: Do you ...?\nA1: No, I don’t, because ...\nQ2: Where does ...?\nA2: ...',
          targetWordCount: '35–55 words',
          checklist: [
            'Did you use Do/Does or Am/Is/Are cleanly before the subject in questions?',
            'Did verbs stay in base form after "doesn’t" and "does"?',
            'Did every question end with a question mark (?)?',
          ],
          sampleResponse: 'Q1: Does your brother live near the train station?\nA1: No, he doesn’t live near the station. He lives near the park.\nQ2: Where do you usually buy fresh fruit?\nA2: I usually buy it at the Saturday market.',
        },
        guidedPractice: [
          { id: 'd04_b_gp1', instruction: 'Turn into a Yes/No question', prompt: 'She speaks Portuguese.', modelAnswer: 'Does she speak Portuguese?' },
          { id: 'd04_b_gp2', instruction: 'Make negative cleanly', prompt: 'He works on Fridays.', modelAnswer: "He doesn't work on Fridays." },
        ],
        interactiveExercises: [
          { id: 'd04_b_ex1', type: 'multiple_choice', prompt: 'Choose the right question:', options: ['Where does Anna live?', 'Where Anna lives?', 'Where does Anna lives?', 'Where do Anna live?'], correctAnswer: 'Where does Anna live?', hint: 'Use "does" + singular subject + base verb.', explanation: 'WH-questions need auxiliary "does" and base verb "live".' },
          { id: 'd04_b_ex2', type: 'fill_in_blank', prompt: 'Complete the negative reply: "Does the museum open on Mondays? — No, it ___."', correctAnswer: "doesn't", acceptableAnswers: ['does not'], hint: 'Match the question’s helper verb "does" in negative short form.', explanation: 'Questions with "Does" take "No, it doesn’t."' },
          { id: 'd04_b_ex3', type: 'sentence_correction', prompt: 'Fix the sentence: "My friend don’t likes cold weather."', correctAnswer: "My friend doesn't like cold weather.", acceptableAnswers: ['My friend does not like cold weather.'], hint: '"My friend" is singular -> "doesn’t", and drop "-s" from "likes".', explanation: 'Third-person singular uses "doesn’t" + base verb.' },
          { id: 'd04_b_ex4', type: 'reorder_words', prompt: 'Build a clear WH-question:', correctAnswer: 'What time do you finish work?', acceptableAnswers: ['What time do you finish work'], hint: 'Start with "What time", then "do you", then base verb.', explanation: 'WH phrase + do + subject + base verb.' },
          {
            id: 'd04_b_ex5',
            type: 'matching',
            prompt: 'Match each question with its accurate short answer:',
            matchingPairs: [
              { left: 'Are they ready?', right: 'Yes, they are.' },
              { left: 'Does Omar cook?', right: 'No, he doesn’t.' },
              { left: 'Do you speak French?', right: 'Yes, a little.' },
              { left: 'Is the bus late?', right: 'No, it isn’t.' },
            ],
            hint: 'Keep the same helper verb ("are", "does", "is") in the reply.',
            explanation: 'Matching the auxiliary makes short answers accurate and natural.',
          },
        ],
        dailyQuiz: [
          { id: 'd04_beg_q1', question: 'Complete: "___ your parents live in the same neighborhood?"', options: ['Does', 'Do', 'Are', 'Is'], correctIndex: 1, explanation: '"Your parents" is plural (they), so use "Do".' },
          { id: 'd04_beg_q2', question: 'Which negative sentence is correct?', options: ["He doesn't drives at night.", "He don't drive at night.", "He doesn't drive at night.", "He not drive at night."], correctIndex: 2, explanation: 'Use "doesn’t" + base form "drive".' },
          { id: 'd04_beg_q3', question: 'Choose the right short answer: "Is Maria at the office?"', options: ["Yes, she does.", "No, she doesn't.", "No, she isn't.", "Yes, she has."], correctIndex: 2, explanation: 'Questions starting with "Is" answer with "is/isn’t".' },
          { id: 'd04_beg_q4', question: 'Which WH-word asks about time?', options: ['Where', 'Who', 'When', 'Why'], correctIndex: 2, explanation: '"When" asks about time; "Where" asks about place.' },
          { id: 'd04_beg_q5', question: 'Fix: "Why you are tired?"', options: ['Why do you tired?', 'Why are you tired?', 'Why is you tired?', 'Why you tired?'], correctIndex: 1, explanation: 'Place "are" before subject "you" after "Why".' },
        ],
        commonMistakes: [
          { incorrect: 'Do you are from Morocco?', correct: 'Are you from Morocco?', why: 'Never combine "Do" with "am/is/are".' },
          { incorrect: 'I no like spicy food.', correct: "I don't like spicy food.", why: 'Use "don’t" (never "no") before main verbs.' },
        ],
        revisionSummary: 'Today you learned Yes/No and WH-question word order, "don’t/doesn’t" with base verbs, and polite short answers.',
        dailyChallenge: {
          title: 'Five Quick Questions Challenge',
          task: 'Write or speak 5 different WH-questions (What, Where, When, Why, How often) about a friend’s day and answer each one.',
          successTip: 'Double-check every sentence uses do/does/is/are before the subject.',
        },
        completionCriteria: ['Study question & negative word order', 'Complete audio & reading tasks', 'Pass all 5 exercises', 'Score 70%+ on Quiz'],
      },
      Intermediate: {
        level: 'Intermediate',
        cefrReference: 'B1-B2',
        title: 'Day 04 · Subject vs. Object Questions, Question Tags & Polite Negation',
        subtitle: 'Avoiding auxiliary errors in "Who called?" vs. "Who did you call?" and natural confirmation tags',
        introduction:
          'At Intermediate level, two question shapes separate confident speakers from hesitant ones: knowing when NOT to add "do/did" ("Who told you?"), and softening direct questions and negative answers so conversations stay respectful.',
        learningObjectives: [
          'Distinguish Subject Questions ("Who organized the event?") from Object Questions ("Who did you invite?").',
          'Use rising and falling Question Tags accurately to confirm facts or invite agreement.',
          'Soften direct questions with indirect openers ("Could you tell me where...?").',
          'Avoid double negatives and use negative short answers diplomatically.',
        ],
        estimatedMinutes: 22,
        mainExplanation: {
          whatItMeans:
            'When "Who", "What", or "Which" IS the subject doing the action, keep statement word order without "do/does/did". When asking about the receiver (object), invert with "do/does/did".',
          whenUsed:
            'Asking who caused or sent something at work, double-checking information with question tags, and asking strangers or managers politely.',
          howItWorks:
            'Subject Q: Who + Verb + Object? ("Who wrote this summary?"). Object Q: Who/What + do/does/did + Subject + Verb? ("Who did you send it to?"). Indirect Q: "Do you know when the train arrives?" (NO inversion after the WH-word!).',
          correctVsIncorrect: [
            { incorrect: 'Could you tell me where is the reception desk?', correct: 'Could you tell me where the reception desk is?', why: 'Indirect questions invert ONLY the outer polite opener ("Could you tell me"); the inner clause returns to normal subject + verb order.' },
            { incorrect: 'Who did break the printer this morning?', correct: 'Who broke the printer this morning?', why: '"Who" is the subject doing the breaking, so skip "did" and use the main verb form.' },
          ],
          whyMistakesHappen:
            'Learners memorize "always use do/did in questions" and overapply it to Subject Questions and Indirect Questions.',
          comparisons: [
            {
              relatedConcept: 'Who called Ana? vs. Who did Ana call?',
              differenceSummary: 'First asks who made the call (subject); second asks who received Ana’s call (object).',
              contrastExampleA: 'Who called Ana? — David called her.',
              contrastExampleB: 'Who did Ana call? — She called customer service.',
            },
          ],
          everydayUsageNotes: [
            'Tag questions flip polarity: positive statement -> negative tag ("It’s chilly today, isn’t it?"), negative statement -> positive tag ("You don’t work Saturdays, do you?").',
          ],
        },
        grammarFocusSummary:
          'Deepen Module 15 mastery: Subject vs. Object Questions, Question Tags, Indirect/Polite Questions, and Negative Nuance.',
        grammarRules: [
          {
            ruleTitle: 'Indirect Questions Keep Statement Order',
            pattern: 'Could you tell me / Do you know / I wonder + WH/if + Subject + Verb',
            explanation: 'Drop "do/does/did" and keep subject before verb in the embedded clause.',
            examples: ['Do you happen to know what time the clinic opens?'],
          },
          {
            ruleTitle: 'Question Tag Matching',
            pattern: '[+] statement, [-] tag? | [-] statement, [+] tag? ("I\'m" -> "aren\'t I?")',
            explanation: 'Use the exact tense auxiliary from the main clause ("He didn’t sign, did he?").',
            examples: ["You've met Clara before, haven't you?"],
          },
        ],
        vocabularyList: [
          { id: 'd04_i_v1', word: 'clarify', partOfSpeech: 'verb', pronunciationGuide: '/ˈklærəfaɪ/', meaning: 'to make an unclear statement easier to understand', example: 'Could you clarify what Tuesday’s deadline covers?', collocation: 'clarify a point' },
          { id: 'd04_i_v2', word: 'hesitate', partOfSpeech: 'verb', pronunciationGuide: '/ˈhezɪteɪt/', meaning: 'to pause before speaking or acting because you feel unsure', example: "Don't hesitate to ask if anything seems unclear.", collocation: "don't hesitate to" },
          { id: 'd04_i_v3', word: 'double-check', partOfSpeech: 'verb', meaning: 'to verify details a second time to prevent mistakes', example: 'Let me double-check when the shuttle leaves.', collocation: 'double-check the schedule' },
          { id: 'd04_i_v4', word: 'neither', partOfSpeech: 'determiner / pronoun', pronunciationGuide: '/ˈnaɪðər/', meaning: 'not one and not the other of two choices', example: 'Neither option works for Friday morning.', collocation: 'neither of us' },
          { id: 'd04_i_v5', word: 'confirm', partOfSpeech: 'verb', pronunciationGuide: '/kənˈfɜːrm/', meaning: 'to state officially or verify that something is true', example: 'You confirmed the booking yesterday, didn’t you?', collocation: 'confirm details' },
          { id: 'd04_i_v6', word: 'blunt', partOfSpeech: 'adjective', pronunciationGuide: '/blʌnt/', meaning: 'speaking directly without softening, sometimes sounding rude', example: 'Indirect questions avoid sounding too blunt.', collocation: 'sound blunt' },
        ],
        usefulPhrases: [
          { id: 'd04_i_p1', phrase: 'Do you happen to know...?', meaning: 'Extra-polite indirect question opener', whenToUse: 'Asking strangers, receptionists, or managers', example: 'Excuse me, do you happen to know where platform four is?' },
          { id: 'd04_i_p2', phrase: "I'm afraid not.", meaning: 'Polite, gentle negative reply', whenToUse: 'Delivering a "no" without sounding abrupt', example: 'Does this café take cash? — I’m afraid not; it’s card only.' },
          { id: 'd04_i_p3', phrase: "Isn't that right?", meaning: 'Warm confirmation tag', whenToUse: 'Checking shared facts gently', example: 'Our workshop starts at two, isn’t that right?' },
        ],
        dialogue: {
          title: 'Clarifying Meeting Details Politely',
          setting: 'Two teammates confirm logistics before a training workshop.',
          lines: [
            { speaker: 'Rami', text: 'Hey Claire, do you happen to know who sent the updated slide link?' },
            { speaker: 'Claire', text: 'I think Sofia sent it this morning. Wait—you received the calendar invite, didn’t you?' },
            { speaker: 'Rami', text: "I did, thanks! I just wasn't sure which room we booked." },
            { speaker: 'Claire', text: 'Could you clarify whether we are in Room 2B or 3A?' },
            { speaker: 'Rami', text: "Wait, let me double-check... Neither! It says Auditorium West." },
          ],
        },
        speakingActivity: {
          title: 'Softening Questions & Tag Melody',
          instruction: 'Use falling intonation on the tag when confirming something you already believe is true.',
          targetPhrase: "Could you tell me who organized this workshop? It starts at three, doesn't it?",
          followUpPrompt: 'Practice converting a blunt question ("Where is the exit?") into a polite indirect question aloud.',
          sampleResponse: 'Excuse me, do you happen to know where the main exit is?',
          pronunciationTip: 'Pause briefly before "doesn\'t it" and lower pitch slightly when seeking agreement.',
        },
        listeningActivity: {
          title: 'Hotel Desk Information Check',
          speakerContext: 'Listen to a traveler checking transport details politely.',
          scriptLines: [
            { speaker: 'Guest', text: 'Good morning. Could you tell me how often the airport shuttle runs?' },
            { speaker: 'Clerk', text: 'Sure—it leaves every thirty minutes on the hour and half-hour. You’re checking out today, aren’t you?' },
            { speaker: 'Guest', text: 'Yes, at noon. Does the driver accept contactless bank cards?' },
            { speaker: 'Clerk', text: "I'm afraid not; neither cash nor contactless works on board—guests pay right here at reception first." },
          ],
          questions: [
            { id: 'd04_i_l1', focus: 'main_idea', question: 'What does the guest need to know about the shuttle?', options: ['Its frequency and payment method', 'How to become a driver', 'Why it rained yesterday', 'Which restaurant serves breakfast'], correctIndex: 0, explanation: 'The guest asks how often it runs and whether contactless cards work.' },
            { id: 'd04_i_l2', focus: 'detail', question: 'Where must guests pay for the shuttle?', options: ['On the shuttle with cash', 'At hotel reception before boarding', 'At the airport gate', 'Through an app on arrival'], correctIndex: 1, explanation: 'The clerk states "guests pay right here at reception first."' },
            { id: 'd04_i_l3', focus: 'vocabulary', question: 'What tone does "I\'m afraid not" create?', options: ['Angry refusal', 'Polite, gentle "no"', 'Uncertain guess', 'Excitement'], correctIndex: 1, explanation: '"I\'m afraid not" softens a negative reply politely.' },
          ],
        },
        readingPassage: {
          title: 'Why Indirect Questions Open More Doors',
          textType: 'Communication Tip',
          paragraphs: [
            'Asking direct questions is efficient with close friends, yet a blunt "Why did you reject my form?" can put a stranger or service agent on the defensive. Starting with "Could you clarify why..." or "Do you happen to know..." signals respect and usually earns clearer help.',
            'Watch the word order inside indirect questions: English inverts only once. Put "is", "are", or the main verb AFTER the subject ("Could you tell me where the office is?"), and leave out helper verbs "do" and "does."',
          ],
        },
        readingQuestions: [
          { id: 'd04_i_r1', focus: 'main_idea', question: 'Why should speakers choose indirect questions in delicate situations?', options: ['They avoid sounding accusatory and invite cooperation', 'They save words by dropping all verbs', 'They are the only grammatical questions', 'They force people to say yes'], correctIndex: 0, explanation: 'Paragraph 1 notes blunt questions can trigger defensiveness whereas polite openers build cooperation.' },
          { id: 'd04_i_r2', focus: 'detail', question: 'What grammatical rule applies to the embedded clause in indirect questions?', options: ['Keep normal subject + verb statement order', 'Add two extra "do" auxiliaries', 'Always put the verb before the subject', 'Remove the subject entirely'], correctIndex: 0, explanation: 'Paragraph 2 explains English inverts only once, keeping normal subject + verb order inside.' },
          { id: 'd04_i_r3', focus: 'vocabulary_in_context', question: 'What does "put on the defensive" mean?', options: ['Make someone feel guarded or ready to argue back', 'Offer someone free tea', 'Give someone a promotion', 'Teach someone grammar'], correctIndex: 0, explanation: 'Being "on the defensive" means reacting protectively to perceived criticism.' },
        ],
        writingActivity: {
          title: 'Rewrite Direct Questions Politely',
          activityType: 'grammar_correction',
          instruction: 'Write a 4-sentence message to a program coordinator asking two indirect questions, confirming one detail with a question tag, and using one polite negative phrase.',
          starterTemplate: 'Hi Sara,\nCould you clarify what time...?\nAlso, do you happen to know whether...?\nThe session includes..., doesn\'t it?',
          targetWordCount: '50–80 words',
          checklist: [
            'Did your indirect questions avoid inverting the embedded subject and verb?',
            'Did any Subject Question omit unnecessary "do/did"?',
            'Does the question tag match the verb/tense of its clause?',
          ],
          sampleResponse: "Hi Sara,\nDo you happen to know who leads Tuesday's discussion group? Also, could you tell me where the study room is located? I checked the first floor earlier, and neither noticeboard had an update. Our session starts at 6:30, doesn't it?",
        },
        guidedPractice: [
          { id: 'd04_i_gp1', instruction: 'Convert to an indirect question', prompt: 'When does the ferry leave?', modelAnswer: 'Could you tell me when the ferry leaves?' },
          { id: 'd04_i_gp2', instruction: 'Distinguish Subject vs. Object question', prompt: 'Ask about the person who called Sam vs. the person Sam called.', modelAnswer: 'Who called Sam? (Subject) vs. Who did Sam call? (Object)' },
        ],
        interactiveExercises: [
          { id: 'd04_i_ex1', type: 'sentence_correction', prompt: 'Fix the indirect question: "Do you know what time does the pharmacy close?"', correctAnswer: 'Do you know what time the pharmacy closes?', acceptableAnswers: ['Do you know when the pharmacy closes?'], hint: 'Drop "does" and move "-s" onto "closes" after subject "the pharmacy".', explanation: 'Embedded indirect questions follow statement word order without "do/does".' },
          { id: 'd04_i_ex2', type: 'multiple_choice', prompt: 'Choose the accurate Subject Question:', options: ['Who did organize yesterday’s workshop?', 'Who organized yesterday’s workshop?', 'Who did organized yesterday’s workshop?', 'Who does organized yesterday’s workshop?'], correctAnswer: 'Who organized yesterday’s workshop?', hint: '"Who" is the person doing the organizing (the subject).', explanation: 'Subject questions omit auxiliary "do/does/did" in affirmative past/present form.' },
          { id: 'd04_i_ex3', type: 'fill_in_blank', prompt: 'Add the matching question tag: "She hasn’t replied yet, ___ she?"', correctAnswer: 'has', acceptableAnswers: ['has'], hint: 'Negative statement ("hasn\'t") pairs with a positive tag.', explanation: 'Flip negative "hasn\'t" to positive "has she?".' },
          { id: 'd04_i_ex4', type: 'reorder_words', prompt: 'Arrange the polite indirect question:', correctAnswer: 'Could you clarify where the workshop begins?', acceptableAnswers: ['Could you clarify where the workshop begins'], hint: 'Start with "Could you clarify", then keep "the workshop" before "begins".', explanation: 'Only the outer opener inverts; the inner WH-clause uses normal word order.' },
          {
            id: 'd04_i_ex5',
            type: 'matching',
            prompt: 'Match each statement with its natural question tag:',
            matchingPairs: [
              { left: "You live nearby,", right: "don't you?" },
              { left: "They weren't late,", right: 'were they?' },
              { left: "I'm on the list,", right: "aren't I?" },
              { left: "Nobody called,", right: 'did they?' },
            ],
            hint: 'Remember special tags: "I\'m..." -> "aren\'t I?", "Nobody..." -> plural "they".',
            explanation: 'Standard English question tags flip polarity and preserve tense.',
          },
        ],
        dailyQuiz: [
          { id: 'd04_int_q1', question: 'Which indirect question has correct word order?', options: ['Could you tell me where is the exit?', 'Could you tell me where the exit is?', 'Could you tell me where does the exit is?', 'Could you tell me is where the exit?'], correctIndex: 1, explanation: 'Subject "the exit" precedes verb "is" inside an indirect question.' },
          { id: 'd04_int_q2', question: 'Which is an Object Question?', options: ['Who locked the door?', 'What caused the delay?', 'Who did you meet at reception?', 'Which bus stops here?'], correctIndex: 2, explanation: '"You" is the subject and "Who" is the person you met (object), requiring "did".' },
          { id: 'd04_int_q3', question: 'Pick the correct question tag: "Let\'s review the plan together, ___?"', options: ["don't we", 'shall we', "aren't we", 'will you'], correctIndex: 1, explanation: 'Suggestions starting with "Let’s..." take "shall we?".' },
          { id: 'd04_int_q4', question: 'Which sentence avoids a double negative?', options: ["I didn't see nobody in the hall.", "I hardly never go there.", "I didn't see anyone in the hall.", "Neither option isn't open."], correctIndex: 2, explanation: 'Pair negative "didn’t" with "anyone", not "nobody".' },
          { id: 'd04_int_q5', question: 'What is the polite way to decline a request when a café only accepts cards?', options: ['No, impossible.', "I'm afraid not—we only take cards.", "Why didn't you bring a card?", 'Cash never works here!'], correctIndex: 1, explanation: '"I\'m afraid not" + helpful reason keeps tone courteous.' },
        ],
        commonMistakes: [
          { incorrect: 'I don’t know where does he work.', correct: "I don't know where he works.", why: 'Never invert with "does" inside embedded WH-clauses.' },
          { incorrect: "You didn't saw nothing, didn't you?", correct: "You didn't see anything, did you?", why: 'Avoid double negatives and flip negative main clause to positive tag.' },
        ],
        revisionSummary: 'Today you mastered Subject vs. Object questions, embedded indirect question order, question tags, and polite negative replies.',
        dailyChallenge: {
          title: 'Indirect Clarification Trio',
          task: 'Turn three blunt questions ("Why is this late?", "Who changed the time?", "Where is the file?") into polite indirect or subject questions.',
          successTip: 'Check each sentence for single inversion.',
        },
        completionCriteria: ['Contrast subject/object & indirect order', 'Complete audio & reading checks', 'Finish 5 exercises', 'Score 70%+ on Quiz'],
      },
      Advanced: {
        level: 'Advanced',
        cefrReference: 'C1-C2',
        title: 'Day 04 · Nuanced Questions, Negative Inversion & Tactful Pushback',
        subtitle: 'Negative questions for surprise/persuasion, rhetorical hedging, and formal negation',
        introduction:
          'At C1–C2 level, questions and negatives carry persuasive and interpersonal nuance. Saying "Didn’t we agree on Friday?" signals surprise or gentle reminder, while formal negatives ("Neither did they...", "Not only...") add sharp emphasis.',
        learningObjectives: [
          'Interpret and use negative questions accurately ("Isn\'t that risky?" vs. neutral questions).',
          'Handle negative-response clarity cleanly ("Aren\'t you joining?" — "No, I\'m not / Yes, I am").',
          'Use negative-inversion connectors ("Not only did...", "Seldom have...", "Never before...").',
          'Frame critical questions tactfully without triggering defensiveness.',
        ],
        estimatedMinutes: 25,
        mainExplanation: {
          whatItMeans:
            'Negative questions do not merely ask for unknown facts—they express surprise, expectation, confirmation, or polite persuasion. Meanwhile, negative fronting creates dramatic focus.',
          whenUsed:
            'Constructive pushback in discussions, checking expectations politely, and formal speeches or reports.',
          howItWorks:
            'When answering a negative question in English, ignore the "not" when choosing Yes/No: "No" ALWAYS goes with a negative reality ("No, I can’t"), and "Yes" ALWAYS goes with an affirmative reality ("Yes, I can"). For formal emphasis, place "Not only" or "Under no circumstances" first and invert auxiliary + subject.',
          correctVsIncorrect: [
            { incorrect: "Didn't you receive the memo? — Yes, I didn't receive it.", correct: "Didn't you receive the memo? — No, I haven't received it yet.", why: 'In English, answer the factual truth directly: negative fact -> "No, I didn’t / haven’t" (never "Yes, I didn’t").' },
            { incorrect: 'Not only the schedule slipped, but costs also rose.', correct: 'Not only did the schedule slip, but costs also rose.', why: 'Fronting "Not only" requires auxiliary inversion ("did the schedule slip").' },
          ],
          whyMistakesHappen:
            'Many languages answer negative questions with "Yes, I didn’t" (confirming the negative premise); English always aligns Yes/No with the polarity of your own verb.',
          comparisons: [
            {
              relatedConcept: 'Neutral "Did you see the update?" vs. Negative "Didn\'t you see the update?"',
              differenceSummary: 'The neutral question seeks pure info; the negative form conveys surprise or reminds someone of an expected action.',
              contrastExampleA: 'Did you check the latest schedule?',
              contrastExampleB: "Didn't you check the latest schedule? (I expected you had!)",
            },
          ],
          everydayUsageNotes: [
            '"Wouldn\'t it make more sense to...?" is one of the smartest polite persuasion phrases in English—it invites a peer to rethink without sounding confrontational.',
          ],
        },
        grammarFocusSummary:
          'Integrate Negative Questions (Module 15), Negative Inversion (Module 07/11), and Diplomatic Hedging (Module 20).',
        grammarRules: [
          {
            ruleTitle: 'Negative-Question Response Rule',
            pattern: 'Yes = Affirmative fact ("Yes, I did") | No = Negative fact ("No, I didn\'t")',
            explanation: 'Answer what IS true rather than agreeing with the negative wording of the question.',
            examples: ["Isn't the office closed today? — No, it isn't; it stays open till two."],
          },
          {
            ruleTitle: 'Paired Negative Inversion',
            pattern: 'Not only + aux + S + V, but [S + also + V] | Neither + aux + S',
            explanation: 'Invert only the clause introduced by the negative expression.',
            examples: ['Not only did she spot the flaw, but she also proposed an immediate fix.'],
          },
        ],
        vocabularyList: [
          { id: 'd04_a_v1', word: 'pushback', partOfSpeech: 'noun', meaning: 'polite or firm resistance or objection to an idea', example: 'Framing questions diplomatically reduces unnecessary pushback.', collocation: 'handle pushback' },
          { id: 'd04_a_v2', word: 'overlook', partOfSpeech: 'verb', pronunciationGuide: '/ˌoʊvərˈlʊk/', meaning: 'to fail to notice or consider something unintentionally', example: "Aren't we overlooking the travel buffer in Tuesday’s plan?", collocation: 'overlook a detail' },
          { id: 'd04_a_v3', word: 'discrepancy', partOfSpeech: 'noun', pronunciationGuide: '/dɪˈskrepənsi/', meaning: 'an unexpected difference between two figures or accounts', example: 'Did anyone flag the discrepancy in last month’s ledger?', collocation: 'flag a discrepancy' },
          { id: 'd04_a_v4', word: 'ambiguous', partOfSpeech: 'adjective', pronunciationGuide: '/æmˈbɪɡjuəs/', meaning: 'open to more than one interpretation; unclear', example: 'Saying "Yes" to a negative question without a clause can feel ambiguous.', collocation: 'remain ambiguous' },
          { id: 'd04_a_v5', word: 'counterproductive', partOfSpeech: 'adjective', meaning: 'having the opposite effect to what you intended', example: "Wouldn't rushing the launch prove counterproductive?", collocation: 'prove counterproductive' },
          { id: 'd04_a_v6', word: 'by no means', partOfSpeech: 'adverbial phrase', meaning: 'not at all; certainly not', example: 'By no means is the schedule finalized yet.', collocation: 'by no means certain' },
        ],
        usefulPhrases: [
          { id: 'd04_a_p1', phrase: "Wouldn't it be wiser to...?", meaning: 'Gentle persuasive counter-proposal framed as a shared question', whenToUse: 'Offering an alternative without sounding harsh', example: "Wouldn't it be wiser to pilot this with ten users first?" },
          { id: 'd04_a_p2', phrase: "I'm curious whether...", meaning: 'Soft, open curiosity opener inviting explanation rather than defensiveness', whenToUse: 'Reviewing decisions or probing unclear assumptions', example: "I'm curious whether we accounted for weekend transit delays." },
          { id: 'd04_a_p3', phrase: 'Not only did..., but...', meaning: 'Emphatic two-part connector', whenToUse: 'Summarizing paired impacts', example: 'Not only did the checklist prevent errors, but it also cut meeting time in half.' },
        ],
        dialogue: {
          title: 'Constructive Review of a Tight Timeline',
          setting: 'Two leads evaluate a proposal politely during a check-in.',
          lines: [
            { speaker: 'Helena', text: "I'm curious whether we overlooked QA testing time on Thursday. Isn't that cutting it quite close?" },
            { speaker: 'Mark', text: "No, it isn't ideal—you're right to raise it. Didn't operations ask for a full 48-hour buffer?" },
            { speaker: 'Helena', text: "Yes, they did. Wouldn't it be wiser to push customer announcements to Monday?" },
            { speaker: 'Mark', text: 'Definitely. Not only would that protect quality, but it would also give support time to brief staff.' },
          ],
        },
        speakingActivity: {
          title: 'Diplomatic Persuasive Questions',
          instruction: 'Keep tone warm and collaborative on "Wouldn\'t it be wiser..." so it sounds curious rather than sarcastic.',
          targetPhrase: "Wouldn't it make more sense to verify the figures before publishing? By no means should we rush.",
          followUpPrompt: 'Record a brief tactful question raising a potential risk in a plan.',
          sampleResponse: "I'm curious whether we left enough room for revisions. Wouldn't a 2-day buffer avoid unnecessary stress?",
          pronunciationTip: 'Soften "Wouldn’t it" smoothly (/ˈwʊdnt‿ɪt/) with a gentle open pitch.',
        },
        listeningActivity: {
          title: 'Resolving Ambiguity in Negative Replies',
          speakerContext: 'Listen to an international communication trainer discussing negative questions.',
          scriptLines: [
            { speaker: 'Trainer', text: 'One of the quickest ways misunderstandings slip into cross-border calls is through bare Yes or No replies to negative questions.' },
            { speaker: 'Trainer', text: "Suppose a colleague asks, 'You didn't archive the old folder, did you?' If you only reply 'Yes,' listeners aren't sure whether you mean 'Yes, you're right, I didn't' or 'Yes, I actually did archive it.'" },
            { speaker: 'Trainer', text: "Follow a crisp rule: always attach the short verb clause—'No, I didn't' or 'Actually, yes, I did.' Not only does that kill ambiguity immediately, but it also sounds assured." },
          ],
          questions: [
            { id: 'd04_a_l1', focus: 'main_idea', question: 'Why does a bare "Yes" after a negative question confuse listeners?', options: ['Listeners cannot tell if "Yes" confirms the negative statement or asserts the opposite', 'Short words are impolite in English', 'Negative questions require silent answers', 'Auxiliary verbs are forbidden'], correctIndex: 0, explanation: 'Bare "Yes" could be misread as agreeing with the negative assumption or contradicting it.' },
            { id: 'd04_a_l2', focus: 'detail', question: 'What practical habit does the trainer recommend?', options: ['Avoid all negative questions forever', 'Attach the short auxiliary clause ("No, I didn\'t" / "Yes, I did")', 'Change the topic immediately', 'Write only in capital letters'], correctIndex: 1, explanation: 'Adding the explicit short verb phrase eliminates ambiguity completely.' },
            { id: 'd04_a_l3', focus: 'vocabulary', question: 'What does "kill ambiguity" mean in this talk?', options: ['Remove all uncertainty cleanly', 'Create formal legal documents', 'End the phone call', 'Speed up speaking rate'], correctIndex: 0, explanation: 'It means eliminating confusion about the intended meaning.' },
          ],
        },
        readingPassage: {
          title: 'Questions as Diplomatic Instruments',
          textType: 'Leadership & Rhetoric Note',
          paragraphs: [
            'Heavy-handed directives rarely persuade thoughtful teams. When a reviewer states, "Your timeline is unrealistic," listeners brace to defend their effort. Frame the identical concern as a collaborative negative or exploratory question—"Aren\'t we leaving very little margin if vendor review stalls?"—and attention shifts smoothly from ego to problem-solving.',
            'Precision in formal negation reinforces credibility too. Fronted structures such as "Under no circumstances should..." or "By no means is this final" signal careful limits, provided the speaker maintains crisp auxiliary inversion.',
          ],
        },
        readingQuestions: [
          { id: 'd04_a_r1', focus: 'main_idea', question: 'How does framing concern as a question change a discussion?', options: ['It shifts energy from defensive ego protection to collaborative problem-solving', 'It hides serious mistakes permanently', 'It removes leadership responsibility', 'It forbids direct answers'], correctIndex: 0, explanation: 'Paragraph 1 contrasts blunt accusations with exploratory questions that invite joint problem-solving.' },
          { id: 'd04_a_r2', focus: 'detail', question: 'Which grammatical feature is required after "Under no circumstances" at the start of a sentence?', options: ['Auxiliary inversion', 'Double negation', 'Dropping the subject', 'Replacing verbs with nouns'], correctIndex: 0, explanation: 'Paragraph 2 states such fronted negative structures require "crisp auxiliary inversion."' },
          { id: 'd04_a_r3', focus: 'inference', question: 'Why might a blunt statement fail even when factually true?', options: ['Listeners react defensively to tone rather than analyzing the underlying issue', 'Factual statements are always ungrammatical', 'Teams ignore numbers completely', 'Questions take fewer words'], correctIndex: 0, explanation: 'When people "brace to defend their effort," tone blocks analytical discussion.' },
        ],
        writingActivity: {
          title: 'Write a Diplomatic Critical Review',
          activityType: 'paragraph',
          instruction: 'Write a 4–5 sentence constructive critique of a hypothetical weekend event schedule. Include one persuasive negative question ("Wouldn\'t it...?"), one unambiguous negative response pattern, and one fronted negative inversion ("Not only..." or "By no means...").',
          starterTemplate: "Thanks for pulling this schedule together. I'm curious whether...\nWouldn't it...\nBy no means...",
          targetWordCount: '70–110 words',
          checklist: [
            'Did your fronted negative structure invert auxiliary + subject accurately?',
            'Does the negative question sound constructive rather than sarcastic?',
            'Did you keep embedded clauses in clean statement order?',
          ],
          sampleResponse: "Thanks for pulling Saturday's workshop plan together—it already covers great ground. I'm curious whether a ten-minute break between Sessions 2 and 3 gives attendees enough room to network. Wouldn't it be more practical to trim the intro slightly so people don't feel rushed? By no means does the overall sequence need a complete overhaul; not only are the speakers strong, but the closing Q&A slot also hits the exact right length.",
        },
        guidedPractice: [
          { id: 'd04_a_gp1', instruction: 'Invert cleanly after fronted negation', prompt: 'By no means this rule is optional.', modelAnswer: 'By no means is this rule optional.' },
          { id: 'd04_a_gp2', instruction: 'Resolve an ambiguous reply to a negative question', prompt: '"You aren\'t attending Friday, are you?" (Fact: you ARE going)', modelAnswer: 'Actually, yes, I am attending Friday.' },
        ],
        interactiveExercises: [
          { id: 'd04_a_ex1', type: 'sentence_correction', prompt: 'Fix the fronted inversion: "Under no circumstances visitors should enter without badges."', correctAnswer: 'Under no circumstances should visitors enter without badges.', acceptableAnswers: ['Under no circumstances must visitors enter without badges.'], hint: 'Move modal "should" before subject "visitors".', explanation: 'Fronted "Under no circumstances" triggers subject-auxiliary inversion.' },
          { id: 'd04_a_ex2', type: 'dialogue_completion', prompt: 'Answer unambiguously when the fact is NEGATIVE: "Didn\'t Nadia submit the notes?"', options: ["Yes, she didn't.", "No, she hasn't submitted them yet.", "Yes, maybe never.", "No, she did."], correctAnswer: "No, she hasn't submitted them yet.", hint: 'English pairs "No" with a negative reality.', explanation: 'Always match "No" to a negative fact and include the verb clause for clarity.' },
          { id: 'd04_a_ex3', type: 'fill_in_blank', prompt: 'Complete formal emphasis: "Not only ___ the delay frustrate commuters, but it also disrupted deliveries." (past simple)', correctAnswer: 'did', acceptableAnswers: ['did'], hint: 'Past simple inversion with action verb "frustrate" needs this past auxiliary.', explanation: 'Use "Not only did + subject + base verb" for past-tense negative inversion.' },
          { id: 'd04_a_ex4', type: 'reorder_words', prompt: 'Build a diplomatic persuasive question:', correctAnswer: "Wouldn't it be wiser to test the layout first?", acceptableAnswers: ["Wouldn't it be wiser to test the layout first"], hint: 'Open with "Wouldn\'t it be wiser..."', explanation: 'Negative modal questions soften recommendations smoothly.' },
          {
            id: 'd04_a_ex5',
            type: 'short_writing',
            prompt: 'Rewrite bluntly worded pushback tactfully: "Your plan ignores travel time completely."',
            correctAnswer: "Aren't we overlooking travel time in this plan?",
            acceptableAnswers: ["I'm curious whether we accounted for travel time in this plan.", "Wouldn't it help to add travel time to this plan?"],
            hint: 'Reframe as a collaborative question ("Aren\'t we..." or "Wouldn\'t it...").',
            explanation: 'Reframing blunt criticism as a shared question preserves rapport.',
          },
        ],
        dailyQuiz: [
          { id: 'd04_adv_q1', question: 'Which sentence inverts correctly after "Not only"?', options: ['Not only she arrived early, but she brought notes.', 'Not only did she arrive early, but she also brought notes.', 'Not only did she arrived early, but she brought notes.', 'Not only arrived she early, she brought notes.'], correctIndex: 1, explanation: 'Use "Not only + did + subject + base verb".' },
          { id: 'd04_adv_q2', question: 'You WERE present at the meeting, yet someone asks: "Weren\'t you at the meeting?" Choose the clearest reply:', options: ['Yes, I was.', 'No, I was.', 'Yes, I wasn\'t.', 'Maybe not.'], correctIndex: 0, explanation: 'When reality is affirmative, answer "Yes, I was."' },
          { id: 'd04_adv_q3', question: 'Which question primarily conveys surprise or gentle persuasion rather than neutral curiosity?', options: ["Isn't that timeline overly optimistic?", 'What date did you select?', 'Where is the venue?', 'How many chairs do we have?'], correctIndex: 0, explanation: 'Negative questions carry expectation, surprise, or gentle challenge.' },
          { id: 'd04_adv_q4', question: 'Identify the accurate formal sentence:', options: ['By no means the outcome is guaranteed.', 'By no means is the outcome guaranteed.', 'By no means isn\'t the outcome guaranteed.', 'Not by any means the outcome is guaranteed.'], correctIndex: 1, explanation: '"By no means" at the clause opening triggers inversion ("is the outcome").' },
          { id: 'd04_adv_q5', question: 'Why is "I\'m curious whether..." useful in professional discussions?', options: ['It invites explanation calmly instead of triggering defensiveness', 'It demands an immediate apology', 'It drops all grammatical subjects', 'It counts as a double negative'], correctIndex: 0, explanation: 'Framing questions around curiosity reduces interpersonal friction.' },
        ],
        commonMistakes: [
          { incorrect: 'Not only did costs rose, but delays widened.', correct: 'Not only did costs rise, but delays also widened.', why: 'Keep main verb in base form ("rise") after inverted "did".' },
          { incorrect: 'Yes, I didn\'t attend.', correct: "No, I didn't attend.", why: 'Never mix "Yes" with a negative verb.' },
        ],
        revisionSummary: 'Today you mastered negative questions, unambiguous replies, paired negative inversion, and diplomatic pushback.',
        dailyChallenge: {
          title: 'Gentle Challenge Rewrite',
          task: 'Take two blunt critiques and rephrase each using "Wouldn\'t it..." or "I\'m curious whether..." plus one clean fronted negative sentence.',
          successTip: 'Check verb base forms after "did" and "does".',
        },
        completionCriteria: ['Master negative question responses & inversion', 'Complete audio & reading checks', 'Pass all 5 interactive exercises', 'Score 70%+ on Advanced Quiz'],
      },
    },
  },

  // =========================================================================
  // DAY 05 — Describing People, Objects & Places
  // =========================================================================
  {
    dayNumber: 5,
    dayId: 'day_05',
    weekLabel: 'Week 1 · Foundations',
    weekTheme: 'Core Communication & Everyday Structure',
    levels: {
      Beginner: {
        level: 'Beginner',
        cefrReference: 'A1-A2',
        title: 'Day 05 · Describing People, Objects & Places',
        subtitle: 'Clear adjectives, "There is / There are", and natural adjective placement',
        introduction:
          'Whether you are describing a lost bag, your hometown, or a helpful friend, adjectives bring English to life. Today you will learn practical descriptive words, where adjectives sit in a sentence, and how to describe places with "There is / There are".',
        learningObjectives: [
          'Place adjectives accurately BEFORE nouns ("a quiet street") or AFTER be/look/feel.',
          'Never add plural "-s" to English adjectives ("two tall buildings", never "talls").',
          'Use "There is" (singular) and "There are" (plural) to describe rooms and neighborhoods.',
          'Describe appearance, personality, size, color, and atmosphere clearly.',
        ],
        estimatedMinutes: 20,
        mainExplanation: {
          whatItMeans:
            'Adjectives give information about nouns (size, color, age, feeling, quality). Unlike many languages, English puts adjectives BEFORE the noun and never makes adjectives plural.',
          whenUsed:
            'Introducing your city, talking about family personalities, shopping for items, or describing rooms.',
          howItWorks:
            '1) Adjective + Noun: "a small red backpack". 2) Subject + am/is/are + Adjective: "My neighbor is friendly." 3) Places: "There is a park near my house. There are two bright windows."',
          correctVsIncorrect: [
            { incorrect: 'I have a car blue and two bags greats.', correct: 'I have a blue car and two great bags.', why: 'Put adjectives BEFORE nouns, and never add "-s" to adjectives ("great", not "greats").' },
            { incorrect: 'There is three cafés on my street.', correct: 'There are three cafés on my street.', why: 'Use "There are" with plural nouns ("three cafés").' },
          ],
          whyMistakesHappen:
            'Speakers of Spanish, French, or Arabic often put adjectives after nouns ("car blue") and make them plural. English keeps adjectives unchanged before nouns.',
          comparisons: [
            {
              relatedConcept: 'It is vs. There is',
              differenceSummary: '"There is" introduces that something exists in a place; "It is" describes a specific known thing.',
              contrastExampleA: 'There is a quiet café on the corner.',
              contrastExampleB: 'It is cozy and warm inside.',
            },
          ],
          everydayUsageNotes: [
            'Combine adjectives gently with "and": "She is smart and kind" (after "be") or "a warm, bright kitchen" (before a noun).',
          ],
        },
        grammarFocusSummary:
          'Practice Adjectives (Module 02 & Module 06) alongside Prepositions of Place (Module 08) and Subject-Verb Agreement.',
        grammarRules: [
          {
            ruleTitle: 'Invariant Adjective Form',
            pattern: 'Singular: a tall tree | Plural: tall trees (NO -s on adjective)',
            explanation: 'Adjectives stay identical whether the noun is singular or plural.',
            examples: ['two comfortable chairs', 'friendly neighbors'],
          },
          {
            ruleTitle: 'There is / There are',
            pattern: 'There is + singular/uncountable | There are + plural noun',
            explanation: 'Match "is" or "are" to the noun right after it.',
            examples: ['There is a fountain in the square.', 'There are many trees nearby.'],
          },
        ],
        vocabularyList: [
          { id: 'd05_b_v1', word: 'friendly', partOfSpeech: 'adjective', pronunciationGuide: '/ˈfrendli/', meaning: 'kind, warm, and welcoming to people', example: 'Our new neighbors are very friendly.', collocation: 'warm and friendly' },
          { id: 'd05_b_v2', word: 'crowded', partOfSpeech: 'adjective', pronunciationGuide: '/ˈkraʊdɪd/', meaning: 'full of too many people', example: 'The subway is crowded at eight a.m.', collocation: 'a crowded street' },
          { id: 'd05_b_v3', word: 'quiet', partOfSpeech: 'adjective', pronunciationGuide: '/ˈkwaɪət/', meaning: 'having little or no noise; peaceful', example: 'There is a quiet garden behind the library.', collocation: 'quiet neighborhood' },
          { id: 'd05_b_v4', word: 'modern', partOfSpeech: 'adjective', pronunciationGuide: '/ˈmɒdərn/', meaning: 'new in style or design', example: 'The train station looks clean and modern.', collocation: 'modern building' },
          { id: 'd05_b_v5', word: 'heavy', partOfSpeech: 'adjective', pronunciationGuide: '/ˈhevi/', meaning: 'weighing a lot; hard to lift', example: 'My blue suitcase is very heavy.', collocation: 'heavy bag' },
          { id: 'd05_b_v6', word: 'organized', partOfSpeech: 'adjective', pronunciationGuide: '/ˈɔːrɡənaɪzd/', meaning: 'neat, tidy, and well planned', example: 'Sam is a calm, organized coworker.', collocation: 'well organized' },
        ],
        usefulPhrases: [
          { id: 'd05_b_p1', phrase: 'What does it look like?', meaning: 'Ask for physical appearance of a person or object', whenToUse: 'Finding a lost item or meeting someone new', example: 'I lost my bag! — What does it look like?' },
          { id: 'd05_b_p2', phrase: 'What is he/she like?', meaning: 'Ask about someone’s personality and character', whenToUse: 'Talking about friends, teachers, or coworkers', example: 'What is your new manager like? — Very patient and fair.' },
          { id: 'd05_b_p3', phrase: 'right next to', meaning: 'Immediately beside something', whenToUse: 'Describing where places sit', example: 'There is a pharmacy right next to the post office.' },
        ],
        dialogue: {
          title: 'Describing a New Apartment',
          setting: 'Nadia tells her friend Tom about the flat she just rented.',
          lines: [
            { speaker: 'Tom', text: 'Congratulations on the new place, Nadia! What is the neighborhood like?' },
            { speaker: 'Nadia', text: "Thanks, Tom! It's very quiet and green. There is a small park right across the street." },
            { speaker: 'Tom', text: 'That sounds lovely. Are the rooms bright?' },
            { speaker: 'Nadia', text: 'Yes! There are two big windows in the living room, and the kitchen is modern.' },
            { speaker: 'Tom', text: 'Are there any grocery stores nearby?' },
            { speaker: 'Nadia', text: 'Yes, there is a great market just around the corner.' },
          ],
        },
        speakingActivity: {
          title: 'Describe Your Favorite Room Aloud',
          instruction: 'Use clear adjective-before-noun order and practice "There is / There are".',
          targetPhrase: 'My favorite room is bright and quiet. There is a wooden desk near a large window.',
          followUpPrompt: 'Describe an everyday object in your room (color, size, and quality) in 2 sentences aloud.',
          sampleResponse: 'I have a small silver lamp on my desk. It is light and very useful at night.',
          pronunciationTip: 'Be careful with two syllables in "qui-et" (/ˈkwaɪət/), different from "quite" (/kwaɪt/).',
        },
        listeningActivity: {
          title: 'Describing a Missing Jacket at the Station',
          speakerContext: 'Listen to Omar describing his lost jacket at the station office.',
          scriptLines: [
            { speaker: 'Omar', text: 'Hello, I left my jacket on bench three near the east gate.' },
            { speaker: 'Agent', text: 'Sure, what does it look like?' },
            { speaker: 'Omar', text: 'It is a medium dark-green cotton jacket. There are two large pockets on the front and a silver zipper. Inside the left pocket, there is a small blue notebook.' },
          ],
          questions: [
            { id: 'd05_b_l1', focus: 'main_idea', question: 'Why is Omar speaking to the station agent?', options: ['To describe a lost jacket', 'To buy a train ticket', 'To ask for lunch recommendations', 'To rent a locker'], correctIndex: 0, explanation: 'Omar explains where he left his jacket and describes its details.' },
            { id: 'd05_b_l2', focus: 'detail', question: 'What is inside the left pocket?', options: ['A silver key', 'A red phone', 'A small blue notebook', 'Two tickets'], correctIndex: 2, explanation: 'He says "Inside the left pocket, there is a small blue notebook."' },
            { id: 'd05_b_l3', focus: 'vocabulary', question: 'Which words describe the jacket’s color and material?', options: ['bright yellow wool', 'dark-green cotton', 'heavy black leather', 'light gray silk'], correctIndex: 1, explanation: 'Omar calls it "a medium dark-green cotton jacket."' },
          ],
        },
        readingPassage: {
          title: 'Green Street Market on Saturdays',
          textType: 'Neighborhood Sketch',
          paragraphs: [
            'Every Saturday morning, Green Street turns into a lively outdoor market. There are wooden tables with fresh vegetables, warm bread, and colorful flowers. Although the street gets crowded after ten, the atmosphere stays cheerful and friendly.',
            'Near the fountain, there is a tall brick building with an old clock on the front. People often meet under that clock before shopping together.',
          ],
        },
        readingQuestions: [
          { id: 'd05_b_r1', focus: 'main_idea', question: 'What is the passage describing?', options: ['A weekly neighborhood market and meeting spot', 'A quiet library', 'A hospital schedule', 'How to bake bread'], correctIndex: 0, explanation: 'The two paragraphs describe Saturday morning at Green Street Market.' },
          { id: 'd05_b_r2', focus: 'detail', question: 'Where do people often meet before shopping?', options: ['At the train gate', 'Under the old clock on a brick building', 'Inside the bakery', 'Behind the supermarket'], correctIndex: 1, explanation: 'Paragraph 2 notes they meet under the old clock on the tall brick building.' },
          { id: 'd05_b_r3', focus: 'vocabulary_in_context', question: 'What does "lively" mean in Paragraph 1?', options: ['Empty and silent', 'Full of energy and activity', 'Closed for winter', 'Dark and sad'], correctIndex: 1, explanation: 'A market filled with people, fresh food, and colorful flowers is energetic and lively.' },
        ],
        writingActivity: {
          title: 'Describe Your Neighborhood or Room',
          activityType: 'descriptive',
          instruction: 'Write 4–5 clear sentences describing a room, street, or park you know well. Use "There is / There are" and at least 4 descriptive adjectives.',
          starterTemplate: 'My favorite place nearby is ...\nThere is a ...\nThere are ...\nIt feels ... because ...',
          targetWordCount: '40–65 words',
          checklist: [
            'Do all adjectives sit BEFORE their nouns (or after be/look/feel)?',
            'Did adjectives stay singular (no "-s") even with plural nouns?',
            'Did you match "There is" (singular) and "There are" (plural) correctly?',
          ],
          sampleResponse: 'My favorite place in town is Riverside Park. It is quiet and green, with long walking paths. There is a clean wooden bridge over the water, and there are tall shady trees beside the benches. I love reading there because the air feels fresh and calm.',
        },
        guidedPractice: [
          { id: 'd05_b_gp1', instruction: 'Fix adjective plural & position', prompt: 'I bought shoes blacks and comfortable.', modelAnswer: 'I bought comfortable black shoes.' },
          { id: 'd05_b_gp2', instruction: 'Choose There is or There are', prompt: '___ two friendly dogs in the yard.', modelAnswer: 'There are' },
        ],
        interactiveExercises: [
          { id: 'd05_b_ex1', type: 'sentence_correction', prompt: 'Fix the sentence: "There is two bigs windows in the office."', correctAnswer: 'There are two big windows in the office.', acceptableAnswers: ['There are two large windows in the office.'], hint: 'Plural "windows" requires "There are", and drop "-s" from "big".', explanation: 'Plural nouns take "There are" and invariant adjectives.' },
          { id: 'd05_b_ex2', type: 'multiple_choice', prompt: 'What does "What is your teacher like?" ask about?', options: ['What food your teacher eats', 'Your teacher’s personality/character', 'Where your teacher lives', 'What clothes your teacher wears'], correctAnswer: 'Your teacher’s personality/character', hint: '"Be like" asks about character, while "look like" asks about appearance.', explanation: 'Use "What is X like?" for personality/overall impression.' },
          { id: 'd05_b_ex3', type: 'fill_in_blank', prompt: 'Complete smoothly: "___ is a quiet café right across the street."', correctAnswer: 'There', acceptableAnswers: ['there'], hint: 'Use the existential pronoun introducing a place.', explanation: 'Say "There is + singular noun" to introduce what exists in a location.' },
          { id: 'd05_b_ex4', type: 'reorder_words', prompt: 'Arrange into natural adjective + noun order:', correctAnswer: 'She carried a heavy brown leather bag.', acceptableAnswers: ['She carried a heavy brown leather bag'], hint: 'Size/weight ("heavy") -> color ("brown") -> material ("leather") -> noun.', explanation: 'Adjectives precede nouns in natural quality order.' },
          {
            id: 'd05_b_ex5',
            type: 'matching',
            prompt: 'Match each adjective with its natural opposite:',
            matchingPairs: [
              { left: 'quiet', right: 'noisy / crowded' },
              { left: 'heavy', right: 'light' },
              { left: 'modern', right: 'old-fashioned' },
              { left: 'friendly', right: 'rude / cold' },
            ],
            hint: 'Think of pairs used for places, objects, and people.',
            explanation: 'Antonym pairs strengthen descriptive recall.',
          },
        ],
        dailyQuiz: [
          { id: 'd05_beg_q1', question: 'Which noun phrase is completely correct?', options: ['two reds apples', 'two apple red', 'two red apples', 'a red apples'], correctIndex: 2, explanation: 'Put the invariant adjective "red" before plural noun "apples".' },
          { id: 'd05_beg_q2', question: 'Choose the right opener: "___ many helpful volunteers at the clinic."', options: ['There is', 'There are', 'They are having', 'It is'], correctIndex: 1, explanation: 'Plural "volunteers" pairs with "There are".' },
          { id: 'd05_beg_q3', question: 'Which question asks about someone’s physical appearance?', options: ['What does he look like?', 'What is he like?', 'What does he like?', 'Where does he live?'], correctIndex: 0, explanation: '"Look like" asks about physical appearance.' },
          { id: 'd05_beg_q4', question: 'Complete: "Our classroom feels warm and ___."', options: ['comfortably', 'quietly', 'bright', 'brightness'], correctIndex: 2, explanation: 'Linking verb "feels" takes adjectives ("bright"), not adverbs.' },
          { id: 'd05_beg_q5', question: 'Which word means "full of many people"?', options: ['organized', 'crowded', 'light', 'patient'], correctIndex: 1, explanation: '"Crowded" means packed with people.' },
        ],
        commonMistakes: [
          { incorrect: 'What does she like? (asking about personality)', correct: 'What is she like?', why: '"What does she like?" asks about hobbies/food; "What is she like?" asks about character.' },
          { incorrect: 'The soup smells well.', correct: 'The soup smells good.', why: 'Sense verbs ("smell", "look", "feel") take adjectives ("good"), not adverbs.' },
        ],
        revisionSummary: 'Today you learned invariant adjective placement, "There is / There are" for places, and "look like" vs. "be like".',
        dailyChallenge: {
          title: '30-Second Window View',
          task: 'Look out a window (or picture a favorite place) and say 4 descriptive sentences aloud using "There is/are" and vivid adjectives.',
          successTip: 'Keep every adjective before its noun without adding "-s".',
        },
        completionCriteria: ['Practice adjective placement', 'Complete audio & reading checks', 'Finish 5 exercises', 'Score 70%+ on Quiz'],
      },
      Intermediate: {
        level: 'Intermediate',
        cefrReference: 'B1-B2',
        title: 'Day 05 · Vivid Descriptions: Adjective Order, -ing/-ed & Sensory Detail',
        subtitle: 'OSASCOMP order, bored vs. boring, and layered prepositional detail',
        introduction:
          'When describing a busy market, a memorable colleague, or a broken gadget, two details elevate Intermediate descriptions immediately: distinguishing "-ing" (cause) from "-ed" (feeling), and stacking adjectives in natural English order.',
        learningObjectives: [
          'Separate -ing adjectives ("interesting", "tiring") from -ed adjectives ("interested", "tired").',
          'Order two or three adjectives naturally before a noun (Opinion + Size + Age + Color + Material).',
          'Combine descriptive clauses using prepositional phrases ("with high ceilings", "in the corner").',
          'Use "looks", "seems", and "feels" with accurate adjective modifiers.',
        ],
        estimatedMinutes: 22,
        mainExplanation: {
          whatItMeans:
            'Strong description goes beyond single words ("nice", "big") to explain how places affect people (-ing vs. -ed) and stack specific features smoothly without sounding clunky.',
          whenUsed:
            'Recommending restaurants or cities, telling stories, explaining defects in items, and describing workplace environments.',
          howItWorks:
            'Use "-ing" for the thing or person causing a feeling ("a confusing map", "an inspiring mentor") and "-ed" for the person experiencing the feeling ("I felt confused", "We were inspired"). Keep adjective stacking to 2–3 natural words max (Opinion before Fact: "a cozy old wooden café").',
          correctVsIncorrect: [
            { incorrect: 'The long meeting was very bored, so everyone felt tiring.', correct: 'The long meeting was very boring, so everyone felt tired.', why: 'The meeting caused the boredom (-ing); the people felt the emotion (-ed).' },
            { incorrect: 'She bought a leather small Italian brown handbag.', correct: 'She bought a small brown Italian leather handbag.', why: 'Order adjectives naturally: Size ("small") -> Color ("brown") -> Origin ("Italian") -> Material ("leather").' },
          ],
          whyMistakesHappen:
            'Mixing up "-ing" and "-ed" reverses who is feeling vs. causing the emotion, and putting material adjectives before size sounds unnatural to English ears.',
          comparisons: [
            {
              relatedConcept: 'Opinion Adjectives vs. Fact Adjectives',
              differenceSummary: 'Always put personal opinion ("charming", "practical", "awful") BEFORE factual traits (size, color, material).',
              contrastExampleA: 'a charming small stone cottage',
              contrastExampleB: 'a practical lightweight aluminum stand',
            },
          ],
          everydayUsageNotes: [
            'Instead of piling 4 adjectives in front of a noun, move one detail AFTER the noun with "with": "a bright modern studio with floor-to-ceiling windows."',
          ],
        },
        grammarFocusSummary:
          'Apply Module 06 Order of Adjectives (OSASCOMP), Participle Adjectives (-ing vs. -ed), and Prepositional Phrases (Module 08).',
        grammarRules: [
          {
            ruleTitle: 'Participle Adjectives (-ing vs. -ed)',
            pattern: 'Thing/Cause = -ing (exciting, exhausting) | Experiencer = -ed (excited, exhausted)',
            explanation: 'Only living beings who experience emotions normally take "-ed" states.',
            examples: ['The instructions looked confusing, so I felt frustrated.'],
          },
          {
            ruleTitle: 'Natural Adjective Sequence (OSASCOMP)',
            pattern: 'Opinion -> Size -> Age -> Shape -> Color -> Origin -> Material + Noun',
            explanation: 'Opinion precedes objective physical details, and material sits right beside the noun.',
            examples: ['a lovely spacious Victorian brick house'],
          },
        ],
        vocabularyList: [
          { id: 'd05_i_v1', word: 'spacious', partOfSpeech: 'adjective', pronunciationGuide: '/ˈspeɪʃəs/', meaning: 'having plenty of open room inside', example: 'The co-working lounge feels bright and spacious.', collocation: 'spacious interior' },
          { id: 'd05_i_v2', word: 'cozy', partOfSpeech: 'adjective', pronunciationGuide: '/ˈkoʊzi/', meaning: 'warm, comfortable, and invitingly small', example: 'We found a cozy corner booth near the window.', collocation: 'cozy atmosphere' },
          { id: 'd05_i_v3', word: 'reliable', partOfSpeech: 'adjective', pronunciationGuide: '/rɪˈlaɪəbəl/', meaning: 'able to be trusted to work steadily or keep promises', example: 'Marco is one of our most reliable teammates.', collocation: 'reliable source' },
          { id: 'd05_i_v4', word: 'overwhelming', partOfSpeech: 'adjective', pronunciationGuide: '/ˌoʊvərˈwelmɪŋ/', meaning: 'so intense or huge that it is hard to handle', example: 'At rush hour, the main market feels a bit overwhelming.', collocation: 'feel overwhelmed' },
          { id: 'd05_i_v5', word: 'lightweight', partOfSpeech: 'adjective', meaning: 'weighing much less than average; easy to carry', example: 'She prefers a lightweight canvas backpack for travel.', collocation: 'lightweight design' },
          { id: 'd05_i_v6', word: 'run-down', partOfSpeech: 'adjective', meaning: 'in poor repair; neglected and needing work', example: 'They renovated a run-down stone warehouse into an art hub.', collocation: 'run-down building' },
        ],
        usefulPhrases: [
          { id: 'd05_i_p1', phrase: 'It has a really [welcoming / vibrant] vibe.', meaning: 'Natural way to describe the feeling of a place', whenToUse: 'Reviewing cafés, neighborhoods, or events', example: 'Try the bakery on 4th—it has a really welcoming vibe.' },
          { id: 'd05_i_p2', phrase: 'What stands out most is...', meaning: 'Highlight the single most noticeable feature', whenToUse: 'Describing a place, person, or product', example: 'What stands out most is the quiet courtyard behind the shop.' },
          { id: 'd05_i_p3', phrase: 'come across as', meaning: 'Give a certain first impression to others', whenToUse: 'Describing how someone seems in conversation', example: 'Even in tough meetings, Nadia comes across as calm and fair.' },
        ],
        dialogue: {
          title: 'Recommending a Quiet Workspace',
          setting: 'Two colleagues swap recommendations for a focused afternoon outside the office.',
          lines: [
            { speaker: 'Ben', text: 'Have you tried that new library annex downtown? Yesterday our open-plan floor felt overwhelming.' },
            { speaker: 'Sora', text: "I went on Tuesday! Honestly, it's amazing—a bright, spacious old stone hall with wide oak tables." },
            { speaker: 'Ben', text: 'Does it get noisy near the entrance?' },
            { speaker: 'Sora', text: "Not really. What stands out most is how peaceful the upper gallery stays, so you leave feeling refreshed instead of exhausted." },
          ],
        },
        speakingActivity: {
          title: 'Layered Place Description Aloud',
          instruction: 'Balance pre-noun adjectives with a "with..." phrase so description flows naturally.',
          targetPhrase: 'It is a cozy modern café with warm lighting, comfortable chairs, and a welcoming vibe.',
          followUpPrompt: 'Describe an inspiring coworker or place using at least one -ing/-ed pair aloud.',
          sampleResponse: 'Our mentor is inspiring; even when topics are confusing, nobody feels discouraged in her sessions.',
          pronunciationTip: 'Pronounce "-ed" in "exhausted" (/ɪɡˈzɔːstɪd/) and "organized" (/ˈɔːrɡənaɪzd/) cleanly.',
        },
        listeningActivity: {
          title: 'Reviewing a Newly Renovated Community Hub',
          speakerContext: 'Listen to Maya describing how an old building changed after renovation.',
          scriptLines: [
            { speaker: 'Maya', text: 'For years, the corner building on Pine Avenue sat dark and run-down, and passersby barely noticed it.' },
            { speaker: 'Maya', text: 'Last month, local volunteers reopened it as a vibrant community studio. Now there is a spacious wooden courtyard with potted olive trees, and what stands out most is the natural sunlight pouring through tall glass doors.' },
            { speaker: 'Maya', text: 'Visiting neighbors told me they felt genuinely amazed because the transformation felt so welcoming.' },
          ],
          questions: [
            { id: 'd05_i_l1', focus: 'main_idea', question: 'How did the corner building change?', options: ['A run-down building became a bright, welcoming community studio', 'It was demolished for parking', 'It closed permanently last month', 'It became a noisy factory'], correctIndex: 0, explanation: 'Volunteers transformed the neglected building into a sunlit community studio.' },
            { id: 'd05_i_l2', focus: 'detail', question: 'What stands out most to visitors according to Maya?', options: ['The dark basement', 'Natural sunlight coming through tall glass doors', 'Expensive ticket prices', 'Tiny wooden chairs'], correctIndex: 1, explanation: 'She says "what stands out most is the natural sunlight pouring through tall glass doors."' },
            { id: 'd05_i_l3', focus: 'vocabulary', question: 'Why did neighbors feel "amazed" (not "amazing")?', options: ['They were the people experiencing the surprise', 'They caused the building to look tall', '"Amazed" always describes buildings', '"Amazing" is ungrammatical'], correctIndex: 0, explanation: 'People experiencing emotion use "-ed" ("amazed").' },
          ],
        },
        readingPassage: {
          title: 'How Details Bring Descriptions Alive',
          textType: 'Writing Craft Note',
          paragraphs: [
            'Calling a person "nice" or a hotel "good" leaves the listener with almost no mental picture. Specific adjectives anchored to observation—"a reliable teammate who stays calm under pressure" or "a lightweight grey canvas pack with side pockets"—create immediate clarity without extra length.',
            'Equally important is natural rhythm. Putting three adjectives before a noun and adding the rest after ("with..." or "where...") prevents heavy, breathless sentences while respecting natural English order.',
          ],
        },
        readingQuestions: [
          { id: 'd05_i_r1', focus: 'main_idea', question: 'What problem does the passage identify with vague adjectives like "good" or "nice"?', options: ['They fail to create a specific mental image', 'They are grammatically wrong', 'They are only for nouns', 'They make sentences too long'], correctIndex: 0, explanation: 'Paragraph 1 explains generic labels leave listeners with almost no concrete picture.' },
          { id: 'd05_i_r2', focus: 'detail', question: 'How can writers prevent breathless noun phrases packed with adjectives?', options: ['Move extra details after the noun using "with..."', 'Remove every noun from the sentence', 'Pluralize all adjectives', 'Only use one-word sentences'], correctIndex: 0, explanation: 'Paragraph 2 suggests placing additional features after the noun with "with..." or "where...".' },
          { id: 'd05_i_r3', focus: 'inference', question: 'Which phrase illustrates specific descriptive craft?', options: ['a nice bag', 'a lightweight grey canvas pack with side pockets', 'a good bag that is good', 'two bags nice'], correctIndex: 1, explanation: 'It stacks weight, color, material, and a concrete "with" detail cleanly.' },
        ],
        writingActivity: {
          title: 'Write a Vivid Place & Vibe Snapshot',
          activityType: 'descriptive',
          instruction: 'Describe a favorite café, street, workspace, or everyday object in 5–6 sentences. Include one -ing/-ed contrast, one 2–3 adjective phrase following OSASCOMP order, and one "with..." detail.',
          starterTemplate: 'What stands out most about ... is ...\nIt is a [opinion + size/color + material] ... with ...\nSpending time there feels [-ing], so visitors leave feeling [-ed].',
          targetWordCount: '65–100 words',
          checklist: [
            'Did opinion precede size/color/material before nouns?',
            'Did -ing describe the cause and -ed describe the person’s feeling?',
            'Did you avoid stuffing more than 3 adjectives before one noun?',
          ],
          sampleResponse: 'What stands out most about Harbor Bookshop is how cozy and peaceful it feels inside. It sits inside a charming old brick building with tall arched windows overlooking the water. Downstairs, there are neat wooden shelves and a lightweight folding reading bench in every corner. Even after an exhausting workday, browsing there feels genuinely refreshing, so I always walk out feeling relaxed.',
        },
        guidedPractice: [
          { id: 'd05_i_gp1', instruction: 'Pick -ing vs. -ed cleanly', prompt: 'The tour guide was (fascinate), so the guests stayed (fascinate) all morning.', modelAnswer: 'The tour guide was fascinating, so the guests stayed fascinated all morning.' },
          { id: 'd05_i_gp2', instruction: 'Reorder into natural OSASCOMP sequence', prompt: 'a [wooden / practical / small] desk', modelAnswer: 'a practical small wooden desk' },
        ],
        interactiveExercises: [
          { id: 'd05_i_ex1', type: 'multiple_choice', prompt: 'Choose the right -ing / -ed pair:', options: ['The steep hike was exhausted, so we felt exhausting.', 'The steep hike was exhausting, so we felt exhausted.', 'The steep hike felt exhausting, so we were exhausting.', 'The steep hike was exhaust, so we felt exhausted.'], correctAnswer: 'The steep hike was exhausting, so we felt exhausted.', hint: 'Hike = cause (-ing); people = experiencers (-ed).', explanation: 'Things causing a state use -ing; people feeling the state use -ed.' },
          { id: 'd05_i_ex2', type: 'sentence_correction', prompt: 'Fix the adjective order: "He packed an aluminum silver sleek laptop."', correctAnswer: 'He packed a sleek silver aluminum laptop.', acceptableAnswers: ['He packed a sleek, silver aluminum laptop.'], hint: 'Opinion ("sleek") -> Color ("silver") -> Material ("aluminum"), and change "an" to "a" before consonant sound /s/.', explanation: 'Opinion precedes color and material, and "sleek" takes article "a".' },
          { id: 'd05_i_ex3', type: 'fill_in_blank', prompt: 'Complete the idiom: "Despite tight deadlines, our lead comes ___ as patient and calm."', correctAnswer: 'across', acceptableAnswers: ['across'], hint: 'Two-word phrasal verb meaning "gives an impression to others".', explanation: '"Come across as + adjective" describes perceived impression.' },
          { id: 'd05_i_ex4', type: 'reorder_words', prompt: 'Build a balanced description with a "with..." phrase:', correctAnswer: 'It is a spacious modern studio with wide windows.', acceptableAnswers: ['It is a spacious modern studio with wide windows'], hint: 'Size/opinion adjectives before "studio", then "with wide windows".', explanation: 'Pairing 2 pre-noun adjectives with a post-noun prepositional phrase creates crisp rhythm.' },
          {
            id: 'd05_i_ex5',
            type: 'matching',
            prompt: 'Match each category to its right OSASCOMP example:',
            matchingPairs: [
              { left: 'Opinion', right: 'charming, reliable' },
              { left: 'Size / Age', right: 'spacious, antique' },
              { left: 'Color', right: 'charcoal, navy' },
              { left: 'Material', right: 'canvas, oak' },
            ],
            hint: 'Keep Opinion earliest and Material closest to the noun.',
            explanation: 'Knowing OSASCOMP layers stops awkward stacking naturally.',
          },
        ],
        dailyQuiz: [
          { id: 'd05_int_q1', question: 'Which order of adjectives sounds natural?', options: ['a leather black stylish jacket', 'a stylish black leather jacket', 'a black stylish leather jacket', 'a leather stylish black jacket'], correctIndex: 1, explanation: 'Opinion ("stylish") -> Color ("black") -> Material ("leather").' },
          { id: 'd05_int_q2', question: 'Complete accurately: "I was ___ by the confusing transit map."', options: ['frustrating', 'frustrated', 'frustrate', 'frustration'], correctIndex: 1, explanation: 'The speaker experiencing the emotion takes "-ed" ("frustrated").' },
          { id: 'd05_int_q3', question: 'What does "She comes across as approachable" mean?', options: ['She walks across the street quickly', 'She gives the impression of being easy to talk to', 'She dislikes talking to colleagues', 'She lives nearby'], correctIndex: 1, explanation: '"Come across as" describes the impression someone projects.' },
          { id: 'd05_int_q4', question: 'Which adjective means "needing repair / neglected"?', options: ['spacious', 'lightweight', 'run-down', 'reliable'], correctIndex: 2, explanation: '"Run-down" describes a building or area in poor condition.' },
          { id: 'd05_int_q5', question: 'Why move extra details after the noun with "with..."?', options: ['To avoid overloading the front of a noun phrase', 'Because English forbids all adjectives before nouns', 'To eliminate verbs completely', 'To change singular nouns into plural'], correctIndex: 0, explanation: 'Splitting details ("a bright room with high ceilings") preserves rhythm and clarity.' },
        ],
        commonMistakes: [
          { incorrect: 'an old boring wooden brown chair', correct: 'a boring old brown wooden chair', why: 'Opinion ("boring") comes before Age ("old"), Color ("brown"), and Material ("wooden").' },
          { incorrect: "I'm very interesting in architectural photography.", correct: "I'm very interested in architectural photography.", why: 'Use "-ed" for your own personal feeling of interest.' },
        ],
        revisionSummary: 'Today you learned -ing vs. -ed participle adjectives, OSASCOMP adjective order, and natural prepositional detail phrases.',
        dailyChallenge: {
          title: 'Two-Sentence Concrete Upgrade',
          task: 'Upgrade "My bag is good and my desk is nice" into two specific descriptive sentences using OSASCOMP order and a "with..." phrase.',
          successTip: 'Check that opinion adjectives come first.',
        },
        completionCriteria: ['Master -ing vs. -ed & OSASCOMP', 'Finish listening & reading tasks', 'Complete 5 interactive exercises', 'Score 70%+ on Quiz'],
      },
      Advanced: {
        level: 'Advanced',
        cefrReference: 'C1-C2',
        title: 'Day 05 · Evocative Precision: Compound Modifiers, Hyphens & Relative Detail',
        subtitle: 'Hyphenated compound adjectives, post-nominal modifiers, and vivid character portrayal',
        introduction:
          'At C1–C2 level, descriptions combine economy and atmosphere. Instead of stacking clunky adjectives, advanced speakers pack precision into hyphenated compound modifiers ("well-lit", "sun-drenched"), non-defining relative clauses, and sensory verbs.',
        learningObjectives: [
          'Punctuate pre-noun compound adjectives cleanly with hyphens ("a glass-fronted hall" vs. "The hall is glass fronted").',
          'Distinguish subtle character adjectives ("reserved" vs. "aloof", "meticulous" vs. "fussy").',
          'Blend post-noun modifiers and defining/non-defining relative clauses without comma errors.',
          'Replace weak adverbs ("very big", "really clean") with exact single-word descriptors.',
        ],
        estimatedMinutes: 25,
        mainExplanation: {
          whatItMeans:
            'Hyphenated compound modifiers condense a whole phrase into one crisp unit ahead of a noun ("a fast-paced workplace", "a five-minute walk"). Meanwhile, connotation separates flattering precision from criticism.',
          whenUsed:
            'Describing neighborhoods, workplace culture, product craftsmanship, or character traits in interviews, essays, and conversations.',
          howItWorks:
            'Hyphenate multi-word modifiers BEFORE a noun ("a well-maintained courtyard", "an eye-catching facade"), and normally drop the hyphen after "be" ("The courtyard is well maintained"). Note that "-ly" adverbs NEVER take hyphens ("a newly renovated hall", NOT "newly-renovated").',
          correctVsIncorrect: [
            { incorrect: 'They rented a newly-furnished, sun drenched apartment.', correct: 'They rented a newly furnished, sun-drenched apartment.', why: 'Never hyphenate -ly adverbs ("newly furnished"); DO hyphenate noun+participle before a noun ("sun-drenched").' },
            { incorrect: 'She is very meticulous and kind—she always checks details! (Wait: check fussy vs. meticulous)', correct: 'She is thorough and meticulous, catching subtle errors before launch.', why: '"Meticulous" carries positive precision, whereas "fussy" implies annoying perfectionism.' },
          ],
          whyMistakesHappen:
            'Writers frequently hyphenate "-ly" adverbs ("widely-used") out of habit while omitting hyphens on compound numbers/measurements before nouns ("a three-hour drive").',
          comparisons: [
            {
              relatedConcept: 'Pre-Noun Hyphen vs. Predicate No-Hyphen',
              differenceSummary: 'Compound modifiers before nouns bind together with hyphens; after the verb, they usually stand apart.',
              contrastExampleA: 'It is a well-lit workspace.',
              contrastExampleB: 'The workspace is well lit.',
            },
          ],
          everydayUsageNotes: [
            'Swapping "very + basic adjective" ("very crowded", "very quiet", "very detailed") for one exact word ("packed", "hushed", "meticulous") sharpens tone effortlessly.',
          ],
        },
        grammarFocusSummary:
          'Synthesize Compound Adjectives (Module 06), Relative Clauses (Module 18), and Punctuation Mastery (Module 20).',
        grammarRules: [
          {
            ruleTitle: 'Compound Adjective Hyphen Rule',
            pattern: '[Modifier-Modifier] + Noun ("two-hour trip", "cost-effective tool") | Never hyphenate "-ly"',
            explanation: 'Hyphens prevent misreading when two words act as one joint modifier before a noun.',
            examples: ['a tree-lined boulevard', 'a softly spoken presenter (no hyphen after -ly)'],
          },
          {
            ruleTitle: 'Non-Defining Relative Clause Framing',
            pattern: 'Noun, + which/who ..., + Main Verb',
            explanation: 'Use paired commas to tuck atmospheric or background facts smoothly around a noun.',
            examples: ['The old conservatory, which overlooks the river, doubles as a winter reading room.'],
          },
        ],
        vocabularyList: [
          { id: 'd05_a_v1', word: 'meticulous', partOfSpeech: 'adjective', pronunciationGuide: '/məˈtɪkjələs/', meaning: 'showing extreme care and precision about small details', example: 'His meticulous layout made the guide effortless to scan.', collocation: 'meticulous attention' },
          { id: 'd05_a_v2', word: 'sun-drenched', partOfSpeech: 'compound adjective', meaning: 'filled generously with bright natural sunlight', example: 'We worked from a sun-drenched atrium overlooking the courtyard.', collocation: 'sun-drenched terrace' },
          { id: 'd05_a_v3', word: 'understated', partOfSpeech: 'adjective', pronunciationGuide: '/ˌʌndərˈsteɪtɪd/', meaning: 'tasteful, subtle, and avoiding flashy exaggeration', example: 'The café has an understated elegance that invites quiet focus.', collocation: 'understated charm' },
          { id: 'd05_a_v4', word: 'approachable', partOfSpeech: 'adjective', pronunciationGuide: '/əˈproʊtʃəbəl/', meaning: 'friendly, open, and easy for others to talk to', example: 'Despite her senior title, she remains remarkably approachable.', collocation: 'warm and approachable' },
          { id: 'd05_a_v5', word: 'bustling', partOfSpeech: 'adjective', pronunciationGuide: '/ˈbʌslɪŋ/', meaning: 'full of lively movement, energy, and purposeful activity', example: 'Outside the quiet gallery lies a bustling weekend street market.', collocation: 'bustling neighborhood' },
          { id: 'd05_a_v6', word: 'ergonomic', partOfSpeech: 'adjective', pronunciationGuide: '/ˌɜːrɡəˈnɒmɪk/', meaning: 'designed carefully for physical comfort and efficiency', example: 'Supportive ergonomic seating matters during eight-hour shifts.', collocation: 'ergonomic setup' },
        ],
        usefulPhrases: [
          { id: 'd05_a_p1', phrase: 'strikes a balance between [A] and [B]', meaning: 'Combines two contrasting qualities harmoniously', whenToUse: 'Evaluating spaces, styles, or personalities', example: 'The district strikes a balance between bustling commerce and tree-lined calm.' },
          { id: 'd05_a_p2', phrase: 'at first glance', meaning: 'On quick initial inspection, before looking closely', whenToUse: 'Contrasting surface appearance with hidden depth', example: 'At first glance, the building looks austere, yet inside it feels remarkably warm.' },
          { id: 'd05_a_p3', phrase: 'speaks volumes about', meaning: 'Reveals a great deal indirectly about quality or character', whenToUse: 'Observing telling details', example: 'How cleanly a team documents handoffs speaks volumes about its culture.' },
        ],
        dialogue: {
          title: 'Evaluating a Neighborhood Studio Space',
          setting: 'Two architects compare notes after touring a prospective workspace.',
          lines: [
            { speaker: 'Iris', text: 'At first glance, that brick warehouse looked rather stark, didn’t it?' },
            { speaker: 'Devon', text: 'It did, though stepping into the glass-roofed atrium completely shifted my impression. It’s a remarkably well-proportioned, sun-drenched space.' },
            { speaker: 'Iris', text: 'Agreed—and it strikes a rare balance between understated calm inside and a bustling transit corridor two blocks away.' },
            { speaker: 'Devon', text: 'Even the landlord’s meticulous maintenance record speaks volumes about how smoothly the building is managed.' },
          ],
        },
        speakingActivity: {
          title: 'Concise Sensory Contrast Aloud',
          instruction: 'Contrast initial impression and deeper detail clearly using paired relative pauses.',
          targetPhrase: 'At first glance, the street looks understated, yet its sun-drenched courtyards reveal meticulous local care.',
          followUpPrompt: 'Describe a person or place you admire in 2 sentences using one compound modifier and "strikes a balance between".',
          sampleResponse: 'Our clinic director is fast-thinking yet approachable, striking an ideal balance between precision and warmth.',
          pronunciationTip: 'Give clear secondary stress on "sun-DRENCHED" and "well-LIT" before a noun.',
        },
        listeningActivity: {
          title: 'Design Critique of a Civic Library',
          speakerContext: 'Listen to a brief radio feature evaluating a remodeled public library.',
          scriptLines: [
            { speaker: 'Reviewer', text: 'Too often, civic renovations sacrifice warmth for sterile minimalism. Fortunately, the newly opened Harbor Library avoids that trap.' },
            { speaker: 'Reviewer', text: 'Its timber-framed reading room, which overlooks a bustling ferry terminal, pairs hushed acoustics with generous ergonomic seating.' },
            { speaker: 'Reviewer', text: 'At first glance, the modest concrete exterior hides how thoughtfully the interior strikes a balance between communal study tables and quiet corners.' },
          ],
          questions: [
            { id: 'd05_a_l1', focus: 'main_idea', question: 'Why does the reviewer praise Harbor Library?', options: ['It balances modern public energy with warm, quiet study design', 'It uses sterile minimalist white walls everywhere', 'It banned communal tables completely', 'It closed the ferry view'], correctIndex: 0, explanation: 'The reviewer notes it avoids sterile minimalism and balances communal areas with quiet corners.' },
            { id: 'd05_a_l2', focus: 'detail', question: 'What sits right outside the reading room view?', options: ['An airport runway', 'A bustling ferry terminal', 'An industrial factory', 'A private highway'], correctIndex: 1, explanation: 'The reading room "overlooks a bustling ferry terminal."' },
            { id: 'd05_a_l3', focus: 'vocabulary', question: 'What does "hushed acoustics" indicate?', options: ['Loud echoing halls', 'Soft, quiet sound control inside the room', 'Broken speakers', 'Heavy traffic noise indoors'], correctIndex: 1, explanation: '"Hushed" means softly quiet and peaceful.' },
          ],
        },
        readingPassage: {
          title: 'Precision Over Ornament in Descriptive Prose',
          textType: 'Style Essay',
          paragraphs: [
            'Novice writers frequently mistake strings of intense adverbs ("incredibly, unbelievably massive") for vividness, when exact nouns and compound modifiers achieve far more in half the space. Calling a lane "tree-lined" or a colleague "meticulous" places a concrete scene directly in front of the reader.',
            'Hyphenation discipline quietly protects that clarity. Writing "a widely respected designer" without a hyphen—since "-ly" adverbs already signal how words attach—while hyphenating "a well-organized studio" keeps meaning unambiguous at a glance.',
          ],
        },
        readingQuestions: [
          { id: 'd05_a_r1', focus: 'main_idea', question: 'What makes description vivid according to Paragraph 1?', options: ['Exact nouns and compound modifiers rather than piled-up adverbs', 'Stacking three intense adverbs before every noun', 'Avoiding adjectives completely', 'Writing long passive clauses'], correctIndex: 0, explanation: 'Paragraph 1 favors concrete nouns and exact modifiers over generic "incredibly massive" phrasing.' },
          { id: 'd05_a_r2', focus: 'detail', question: 'Why does "widely respected designer" skip a hyphen?', options: ['Words ending in -ly already mark how the adverb modifies the participle', 'Respected never connects to designers', 'Hyphens are forbidden before people', 'British English removes all hyphens'], correctIndex: 0, explanation: 'Paragraph 2 explains -ly adverbs already signal grammatical attachment unambiguously.' },
          { id: 'd05_a_r3', focus: 'inference', question: 'How does hyphenation affect reading speed?', options: ['It prevents readers from momentarily misgrouping words before a noun', 'It forces people to read backward', 'It doubles word counts', 'It hides verb tenses'], correctIndex: 0, explanation: 'Binding compound modifiers shows which words act as a single descriptive unit.' },
        ],
        writingActivity: {
          title: 'Draft a High-Craft Descriptive Portrait',
          activityType: 'descriptive',
          instruction: 'Write a 5–6 sentence architectural or character sketch incorporating two properly punctuated compound adjectives (and one unhyphenated "-ly" + participle phrase), one non-defining relative clause, and "strikes a balance between".',
          starterTemplate: 'At first glance, ...\nIts ..., which ..., reveals ...\nUltimately, it strikes a balance between ... and ...',
          targetWordCount: '80–120 words',
          checklist: [
            'Did pre-noun compounds ("well-lit", "tree-lined") keep hyphens while "-ly" phrases skipped them?',
            'Did non-defining relative clauses ("... , which ...,") carry paired commas?',
            'Did you avoid weak "very + adjective" fillers?',
          ],
          sampleResponse: 'At first glance, our neighborhood print shop looks like an understated corner storefront. Yet its newly renovated interior, which opens onto a sun-drenched brick patio, reveals a meticulously organized workspace. Long oak counters display hand-bound notebooks alongside practical, lightweight stationery. Even on bustling Saturday afternoons, the shop strikes an effortless balance between lively local chatter and calm artistic focus.',
        },
        guidedPractice: [
          { id: 'd05_a_gp1', instruction: 'Apply hyphen rules accurately', prompt: 'a [clearly / written] manual in a [fast / paced] clinic', modelAnswer: 'a clearly written manual in a fast-paced clinic' },
          { id: 'd05_a_gp2', instruction: 'Upgrade "very + basic adjective"', prompt: 'The manager is very careful about details and very calm when busy.', modelAnswer: 'The manager is meticulous and composed under pressure.' },
        ],
        interactiveExercises: [
          { id: 'd05_a_ex1', type: 'multiple_choice', prompt: 'Which option follows compound modifier punctuation rules cleanly?', options: ['a well-written, widely-read guide', 'a well written, widely read guide', 'a well-written, widely read guide', 'a well-written, widely-readed guide'], correctAnswer: 'a well-written, widely read guide', hint: 'Hyphenate "well-written" before a noun; NEVER hyphenate "-ly" adverb "widely".', explanation: 'Adverbs ending in -ly do not take hyphens in compound modifiers.' },
          { id: 'd05_a_ex2', type: 'sentence_correction', prompt: 'Fix the hyphenation error: "We stayed at a family owned guesthouse on a quiet tree lined avenue."', correctAnswer: 'We stayed at a family-owned guesthouse on a quiet, tree-lined avenue.', acceptableAnswers: ['We stayed at a family-owned guesthouse on a quiet tree-lined avenue.'], hint: 'Add hyphens inside both pre-noun compound modifiers ("family-owned", "tree-lined").', explanation: 'Hyphenating compound adjectives before nouns binds each modifier into one clear unit.' },
          { id: 'd05_a_ex3', type: 'fill_in_blank', prompt: 'Replace "very crowded with lively energy" using one vivid adjective: "A ___ street market."', correctAnswer: 'bustling', acceptableAnswers: ['lively', 'vibrant'], hint: 'Today’s vocabulary word meaning full of lively movement and energy.', explanation: '"Bustling" replaces wordy phrases concisely.' },
          { id: 'd05_a_ex4', type: 'reorder_words', prompt: 'Build a balanced non-defining relative sentence:', correctAnswer: 'The terrace, which faces south, stays sun-drenched.', acceptableAnswers: ['The terrace, which faces south, stays sun-drenched'], hint: 'Set ", which faces south," between paired commas.', explanation: 'Non-defining relative clauses wrap smoothly around the noun phrase.' },
          {
            id: 'd05_a_ex5',
            type: 'short_writing',
            prompt: 'Explain the connotation difference between "meticulous" and "fussy".',
            correctAnswer: '"Meticulous" praises careful precision, while "fussy" criticizes excessive worrying over trivial details.',
            acceptableAnswers: ['Meticulous is positive precision; fussy is negative nitpicking.'],
            hint: 'Notice how one praises quality and the other criticizes needless pickiness.',
            explanation: 'Connotation accuracy avoids accidentally insulting someone while trying to compliment them.',
          },
        ],
        dailyQuiz: [
          { id: 'd05_adv_q1', question: 'Which compound phrase is punctuated properly BEFORE a noun?', options: ['a highly-respected mentor', 'a highly respected mentor', 'an old-fashionedly room', 'a sunlit-widely hall'], correctIndex: 1, explanation: 'Never place a hyphen after an adverb ending in "-ly".' },
          { id: 'd05_adv_q2', question: 'When should you normally DROP the hyphen in "well-maintained"?', options: ['When it appears AFTER "be" ("The garden is well maintained.")', 'When it stands right before a noun', 'When describing buildings', 'Never'], correctIndex: 0, explanation: 'Predicative adjective phrases after linking verbs normally drop the hyphen.' },
          { id: 'd05_adv_q3', question: 'What does "speaks volumes about" mean?', options: ['Speaks loudly in a library', 'Reveals important character or quality indirectly', 'Reads ten books weekly', 'Ignores clear evidence'], correctIndex: 1, explanation: 'A telling detail "speaks volumes" when it reveals deep insight without saying everything explicitly.' },
          { id: 'd05_adv_q4', question: 'Which replacement most concisely upgrades "not flashy, quietly tasteful"?', options: ['overwhelming', 'understated', 'run-down', 'ambiguous'], correctIndex: 1, explanation: '"Understated" means subtle, restrained, and tasteful.' },
          { id: 'd05_adv_q5', question: 'Choose the cleanest non-defining clause:', options: ['Our studio, that overlooks the park, feels airy.', 'Our studio, which overlooks the park, feels airy.', 'Our studio which overlooks the park, feels airy.', 'Our studio, which overlooks the park feels airy.'], correctIndex: 1, explanation: 'Non-defining clauses use "which" (never "that") and matching commas on both sides.' },
        ],
        commonMistakes: [
          { incorrect: 'a newly-built bridge', correct: 'a newly built bridge', why: 'Do not hyphenate "-ly" adverbs before participles.' },
          { incorrect: 'It was a five hours train ride.', correct: 'It was a five-hour train ride.', why: 'Hyphenated measurement modifiers before nouns stay singular ("five-hour", never "five-hours").' },
        ],
        revisionSummary: 'Today you mastered compound-adjective hyphenation, connotation nuances, and non-defining descriptive clauses.',
        dailyChallenge: {
          title: 'Zero-"Very" Description Edit',
          task: 'Write 3 sentences describing your ideal workspace without using "very" or "really"—use exact adjectives and one hyphenated modifier instead.',
          successTip: 'Check measurement modifiers ("ten-minute walk") stay singular inside hyphens.',
        },
        completionCriteria: ['Master compound modifiers & hyphens', 'Complete audio & reading analysis', 'Finish 5 interactive tasks', 'Score 70%+ on Quiz'],
      },
    },
  },

  // =========================================================================
  // DAY 06 — Present Continuous & Actions Now
  // =========================================================================
  {
    dayNumber: 6,
    dayId: 'day_06',
    weekLabel: 'Week 1 · Foundations',
    weekTheme: 'Core Communication & Everyday Structure',
    levels: {
      Beginner: {
        level: 'Beginner',
        cefrReference: 'A1-A2',
        title: 'Day 06 · Present Continuous & Actions Now',
        subtitle: 'am/is/are + verb-ing for actions happening right now vs. everyday habits',
        introduction:
          'How do you say what you are doing right at this moment? English uses the Present Continuous ("I am cooking dinner", "She is waiting outside"). Today you will learn how to build it cleanly and compare it with Day 3’s Present Simple.',
        learningObjectives: [
          'Build Present Continuous statements, negatives, and questions using am/is/are + verb-ing.',
          'Spell "-ing" verbs cleanly ("making", "sitting", "studying").',
          'Distinguish actions happening right now ("Look! It’s raining") from habits ("It rains in autumn").',
          'Recognize common time cues ("right now", "at the moment", "today").',
        ],
        estimatedMinutes: 20,
        mainExplanation: {
          whatItMeans:
            'Present Continuous shows an action in progress right now or around today—not finished yet.',
          whenUsed:
            'Phone updates ("I am walking to the bus"), describing photos, explaining what people around you are doing now.',
          howItWorks:
            'Subject + am / is / are + verb-ing ("He is reading"). Negative: Subject + am not / isn’t / aren’t + verb-ing ("They aren’t sleeping"). Question: Am/Is/Are + Subject + verb-ing? ("Are you listening?").',
          correctVsIncorrect: [
            { incorrect: 'I reading a good book right now.', correct: 'I am reading a good book right now.', why: 'Never forget helper "am / is / are" before "-ing".' },
            { incorrect: 'Look! She writes on the board right now.', correct: 'Look! She is writing on the board right now.', why: 'An action visibly happening right now takes Present Continuous ("is writing").' },
          ],
          whyMistakesHappen:
            'Learners sometimes skip "am/is/are" ("He working") or double letters wrong when adding "-ing".',
          comparisons: [
            {
              relatedConcept: 'Present Simple (habit) vs. Present Continuous (now)',
              differenceSummary: 'Simple is for every day; Continuous is for this exact moment or temporary week.',
              contrastExampleA: 'Omar usually drives to work.',
              contrastExampleB: 'Today, his car is broken, so he is taking the train.',
            },
          ],
          everydayUsageNotes: [
            'Drop silent final "-e" before "-ing" ("make -> making", "write -> writing"), and double the consonant in short CVC verbs ("sit -> sitting", "run -> running").',
          ],
        },
        grammarFocusSummary:
          'Practice Module 12 Present Continuous alongside Action vs. Stative Verbs (Module 05).',
        grammarRules: [
          {
            ruleTitle: '-ing Spelling Rules',
            pattern: 'silent -e -> drop e + ing | short vowel + single consonant -> double consonant + ing',
            explanation: 'Change "take" -> "taking", "plan" -> "planning", while keeping "y" in "study" -> "studying".',
            examples: ['baking', 'stopping', 'carrying'],
          },
          {
            ruleTitle: 'Questions & Negatives with am/is/are',
            pattern: 'Am/Is/Are + Subject + verb-ing? | Subject + am not/isn’t/aren’t + verb-ing',
            explanation: 'Do NOT use do/does/don’t with Present Continuous.',
            examples: ['Are they waiting outside?', 'He isn’t wearing a coat.'],
          },
        ],
        vocabularyList: [
          { id: 'd06_b_v1', word: 'right now', partOfSpeech: 'time phrase', meaning: 'at this exact moment', example: 'I am calling you from the train right now.', collocation: 'busy right now' },
          { id: 'd06_b_v2', word: 'at the moment', partOfSpeech: 'time phrase', meaning: 'currently; during this short time', example: 'Sara is talking with a customer at the moment.', collocation: 'unavailable at the moment' },
          { id: 'd06_b_v3', word: 'wait', partOfSpeech: 'verb', pronunciationGuide: '/weɪt/', meaning: 'to stay in one place until someone arrives or something happens', example: 'We are waiting for the green light.', collocation: 'wait for the bus' },
          { id: 'd06_b_v4', word: 'wear', partOfSpeech: 'verb', pronunciationGuide: '/weər/', meaning: 'to have clothes, glasses, or shoes on your body', example: 'He is wearing a warm grey sweater today.', collocation: 'wearing a jacket' },
          { id: 'd06_b_v5', word: 'prepare', partOfSpeech: 'verb', pronunciationGuide: '/prɪˈpeər/', meaning: 'to get food, notes, or items ready', example: 'Dad is preparing lunch in the kitchen.', collocation: 'prepare dinner' },
          { id: 'd06_b_v6', word: 'temporary', partOfSpeech: 'adjective', meaning: 'lasting only for a short time, not permanent', example: 'I am staying at my cousin’s temporary flat this week.', collocation: 'temporary plan' },
        ],
        usefulPhrases: [
          { id: 'd06_b_p1', phrase: 'What are you doing right now?', meaning: 'Everyday check on someone’s current activity', whenToUse: 'Phone calls, text chats, greeting family', example: 'Hey! What are you doing right now? — Just making tea.' },
          { id: 'd06_b_p2', phrase: "I'm on my way!", meaning: 'I am traveling toward you right now', whenToUse: 'Texting when heading to meet someone', example: "Don't worry, I'm walking out the door—I'm on my way!" },
          { id: 'd06_b_p3', phrase: 'Hold on, I’m checking...', meaning: 'Wait briefly while I look at something', whenToUse: 'During phone calls or desk help', example: "Hold on a second, I'm checking today's calendar." },
        ],
        dialogue: {
          title: 'Quick Phone Check Before Dinner',
          setting: 'Maya calls Leo while both are commuting home.',
          lines: [
            { speaker: 'Maya', text: 'Hi Leo! Where are you? Are you still working?' },
            { speaker: 'Leo', text: "No, I'm not working anymore—I'm walking past the bakery right now. What about you?" },
            { speaker: 'Maya', text: "I'm sitting on the bus, and it's raining hard outside!" },
            { speaker: 'Leo', text: 'Oh no! Are you carrying an umbrella?' },
            { speaker: 'Maya', text: "Yes, I am! Wait—my stop is next. I'm getting off now, see you in five minutes!" },
          ],
        },
        speakingActivity: {
          title: 'Live Commentary Practice',
          instruction: 'Speak clearly keeping the auxiliary ("is", "are", "\'m") crisp before "-ing".',
          targetPhrase: 'Right now I am sitting at my table, practicing English, and drinking warm tea.',
          followUpPrompt: 'Look around your room and say 2 true Present Continuous sentences about what is happening now.',
          sampleResponse: 'Outside my window, cars are passing slowly, and my brother is cooking soup in the kitchen.',
          pronunciationTip: 'Pronounce "-ing" cleanly without turning it into "-ink".',
        },
        listeningActivity: {
          title: 'Saturday Morning at the Park',
          speakerContext: 'Listen to Sam describing a live scene over a quick voice note.',
          scriptLines: [
            { speaker: 'Sam', text: "Hey! I'm calling from Riverside Park—it's super sunny here this morning." },
            { speaker: 'Sam', text: 'Two children are chasing a yellow kite near the pond, and an older couple is sitting on a bench reading newspapers. My sister isn’t jogging today because her ankle hurts, so she’s painting by the fountain instead.' },
          ],
          questions: [
            { id: 'd06_b_l1', focus: 'main_idea', question: 'What is Sam describing?', options: ['Actions happening around him in the park right now', 'His routine from five years ago', 'A storm last winter', 'Cooking dinner at night'], correctIndex: 0, explanation: 'Sam describes live scenes happening as he speaks in Present Continuous.' },
            { id: 'd06_b_l2', focus: 'detail', question: 'What is Sam’s sister doing right now?', options: ['Jogging around the pond', 'Painting by the fountain', 'Reading a newspaper', 'Chasing a kite'], correctIndex: 1, explanation: 'He states she isn’t jogging; "she’s painting by the fountain instead."' },
            { id: 'd06_b_l3', focus: 'vocabulary', question: 'Which word tells you the weather in the park?', options: ['raining', 'foggy', 'sunny', 'freezing'], correctIndex: 2, explanation: 'Sam starts with "it’s super sunny here this morning."' },
          ],
        },
        readingPassage: {
          title: 'Busy Morning in the Neighborhood',
          textType: 'Descriptive Scene',
          paragraphs: [
            'It is eight-fifteen on Tuesday morning, and Green Street is full of motion. Bakers are carrying trays of hot bread to the front counter while commuters wait calmly at the corner bus stop.',
            'Normally, Mr. Costa opens his flower shop at nine, but today he is sweeping the steps early because a school group is visiting the street at noon.',
          ],
        },
        readingQuestions: [
          { id: 'd06_b_r1', focus: 'main_idea', question: 'What contrast appears in Paragraph 2?', options: ['Usual 9:00 opening (Present Simple) vs. sweeping early today (Present Continuous)', 'Morning vs. midnight', 'Winter vs. summer prices', 'Buses vs. airplanes'], correctIndex: 0, explanation: 'Mr. Costa "opens" normally (Simple) vs. "is sweeping" early today (Continuous).' },
          { id: 'd06_b_r2', focus: 'detail', question: 'What are the bakers carrying?', options: ['Newspapers', 'Trays of hot bread', 'Suitcases', 'Umbrellas'], correctIndex: 1, explanation: 'Paragraph 1 notes bakers "are carrying trays of hot bread to the front counter."' },
          { id: 'd06_b_r3', focus: 'vocabulary_in_context', question: 'What does "motion" mean in Paragraph 1?', options: ['Silence', 'Movement and activity', 'Darkness', 'Sleep'], correctIndex: 1, explanation: '"Full of motion" describes people actively moving and working.' },
        ],
        writingActivity: {
          title: 'Write a Live Scene + Routine Contrast',
          activityType: 'paragraph',
          instruction: 'Write 4–5 sentences describing what you or people near you are doing right now, plus 1 contrast with what usually happens.',
          starterTemplate: 'Right now, I am ...\nOutside / Near me, ...\nUsually I ..., but today I am ...',
          targetWordCount: '40–65 words',
          checklist: [
            'Did every continuous verb include "am", "is", or "are"?',
            'Did you check "-ing" spelling ("making", "sitting", "studying")?',
            'Did you use Present Simple for "Usually..." and Continuous for "Right now / today..."?',
          ],
          sampleResponse: 'Right now, I am sitting at the kitchen table and practicing English. My roommate is making tea, and soft rain is falling outside the window. Usually, I walk to the library in the evening, but today I am staying indoors because of the wet weather.',
        },
        guidedPractice: [
          { id: 'd06_b_gp1', instruction: 'Spell the -ing form cleanly', prompt: 'run / make / study', modelAnswer: 'running / making / studying' },
          { id: 'd06_b_gp2', instruction: 'Contrast habit vs. today', prompt: 'She usually (wear) ___ glasses, but today she (wear) ___ contacts.', modelAnswer: 'wears / is wearing' },
        ],
        interactiveExercises: [
          { id: 'd06_b_ex1', type: 'fill_in_blank', prompt: 'Complete with Present Continuous: "Quiet, please! The baby ___ right now." (sleep)', correctAnswer: 'is sleeping', acceptableAnswers: ["'s sleeping"], hint: 'Singular subject "The baby" needs "is" + verb-ing.', explanation: 'Actions in progress now take "is + -ing".' },
          { id: 'd06_b_ex2', type: 'multiple_choice', prompt: 'Which spelling of the -ing verb is right?', options: ['runing', 'writeing', 'sitting', 'studing'], correctAnswer: 'sitting', hint: 'Short CVC verb "sit" doubles final "t"; "write" drops "e"; "study" keeps "y".', explanation: '"Sit" -> "sitting" doubles the final consonant cleanly.' },
          { id: 'd06_b_ex3', type: 'sentence_correction', prompt: 'Fix the sentence: "They working in the garden at the moment."', correctAnswer: 'They are working in the garden at the moment.', acceptableAnswers: ["They're working in the garden at the moment."], hint: 'Add "are" between "They" and "working".', explanation: 'Present Continuous always requires auxiliary "am/is/are".' },
          { id: 'd06_b_ex4', type: 'reorder_words', prompt: 'Form a Present Continuous question:', correctAnswer: 'Are you waiting for the bus?', acceptableAnswers: ['Are you waiting for the bus'], hint: 'Start with "Are you" before "waiting".', explanation: 'Invert "Are" before subject "you" to ask continuous questions.' },
          {
            id: 'd06_b_ex5',
            type: 'matching',
            prompt: 'Match each clue with Simple (habit) or Continuous (now/temporary):',
            matchingPairs: [
              { left: 'Right now / Look!', right: 'is waiting / am walking' },
              { left: 'Every morning / Usually', right: 'walks / takes' },
              { left: 'This week only (temporary)', right: 'is staying with friends' },
              { left: 'Permanent hometown fact', right: 'lives in Tokyo' },
            ],
            hint: 'Notice how time signals separate permanent routines from temporary ongoing actions.',
            explanation: 'Time markers clarify which tense matches your meaning.',
          },
        ],
        dailyQuiz: [
          { id: 'd06_beg_q1', question: 'Complete: "Listen! Someone ___ at the door."', options: ['knock', 'knocks', 'is knocking', 'are knocking'], correctIndex: 2, explanation: '"Listen!" signals an action happening right now, taking singular "is knocking".' },
          { id: 'd06_beg_q2', question: 'Which negative sentence is correct?', options: ["We don't eating lunch now.", "We aren't eating lunch now.", "We not eating lunch now.", "We isn't eating lunch now."], correctIndex: 1, explanation: 'Use "aren\'t" with "We" in Present Continuous.' },
          { id: 'd06_beg_q3', question: 'Choose the right spelling of "make + -ing":', options: ['makeing', 'makking', 'making', 'makin'], correctIndex: 2, explanation: 'Drop silent "-e" before adding "-ing".' },
          { id: 'd06_beg_q4', question: 'Pick the best pair: "He normally ___ jeans, but today he ___ a suit."', options: ['is wearing / wears', 'wears / is wearing', 'wear / wearing', 'wearing / wears'], correctIndex: 1, explanation: 'Habit = Simple ("wears"); today’s temporary exception = Continuous ("is wearing").' },
          { id: 'd06_beg_q5', question: 'How do you ask what a friend is cooking?', options: ['What do you cooking?', 'What are you cooking?', 'What you are cooking?', 'Are what you cooking?'], correctIndex: 1, explanation: 'WH-word + "are" + "you" + "-ing".' },
        ],
        commonMistakes: [
          { incorrect: "Don't they coming with us?", correct: "Aren't they coming with us?", why: 'Never use "don\'t" with an "-ing" verb; negate using "am/is/are".' },
          { incorrect: 'I am study English now.', correct: 'I am studying English now.', why: 'Add "-ing" to the main verb after "am/is/are".' },
        ],
        revisionSummary: 'Today you learned Present Continuous for live and temporary actions, "-ing" spelling rules, and how it contrasts with Present Simple.',
        dailyChallenge: {
          title: 'Two-Sentence Photo Narration',
          task: 'Look at any real photo nearby and say 3 Present Continuous sentences aloud describing what each person or object is doing.',
          successTip: 'Keep "is/are" crisp before every "-ing" verb.',
        },
        completionCriteria: ['Practice continuous rules & -ing spelling', 'Complete listening & reading checks', 'Pass 5 exercises', 'Score 70%+ on Quiz'],
      },
      Intermediate: {
        level: 'Intermediate',
        cefrReference: 'B1-B2',
        title: 'Day 06 · Temporary Trends, Stative Limits & Changing Situations',
        subtitle: 'Ongoing projects, rising trends ("getting better"), and verbs that change meaning in -ing',
        introduction:
          'At Intermediate level, Present Continuous goes far beyond "I am sitting right now." Speakers use it for temporary multi-week projects ("I’m reading a great novel this month"), shifting trends ("Prices are rising"), and subtle meaning flips with stative verbs.',
        learningObjectives: [
          'Use Present Continuous for temporary situations around now—even if not happening this exact second.',
          'Describe changing situations cleanly with "getting", "becoming", and "rising/growing".',
          'Avoid "-ing" on stative verbs ("belong", "seem", "prefer") while using active senses of "have", "think", and "look".',
          'Contrast repeated irritating habits ("always + -ing") politely.',
        ],
        estimatedMinutes: 22,
        mainExplanation: {
          whatItMeans:
            'Present Continuous expresses any bounded, temporary, or evolving situation in progress—whether lasting five minutes or six months.',
          whenUsed:
            'Talking about temporary living setups, work projects this quarter, improving skills ("My listening is getting smoother"), and trends.',
          howItWorks:
            'Pair Present Continuous with "this week / this semester / these days / gradually" for active progress. Keep stative verbs simple ("own", "cost", "matter"), while distinguishing dual-sense verbs ("I look tired" = appearance vs. "I’m looking for my keys" = action).',
          correctVsIncorrect: [
            { incorrect: 'This bicycle is belonging to my younger brother.', correct: 'This bicycle belongs to my younger brother.', why: '"Belong" expresses ownership (stative), so it stays in Present Simple.' },
            { incorrect: 'My speaking gets gradually more confident this month.', correct: 'My speaking is gradually getting more confident this month.', why: 'Use Present Continuous to highlight an evolving change happening around now.' },
          ],
          whyMistakesHappen:
            'Learners often think Present Continuous ONLY means "happening at this exact second" or put "-ing" onto possession/emotion verbs like "belong" and "owe".',
          comparisons: [
            {
              relatedConcept: 'Permanent Residence vs. Temporary Stay',
              differenceSummary: 'Simple shows settled home; Continuous shows a temporary stay with an end in sight.',
              contrastExampleA: 'I live in Amman.',
              contrastExampleB: "I'm living in Milan for a six-month design fellowship.",
            },
          ],
          everydayUsageNotes: [
            '"Always + -ing" ("My phone is always running out of battery!") expresses mild frustration about an overly frequent habit.',
          ],
        },
        grammarFocusSummary:
          'Synthesize Present Continuous (Module 12) with Stative Verbs (Module 05) and Adverbs of Degree/Manner.',
        grammarRules: [
          {
            ruleTitle: 'Trends & Gradual Shifts',
            pattern: 'is/are + (gradually / steadily) + getting / becoming / rising / improving',
            explanation: 'Continuous captures upward or downward trends unfolding currently.',
            examples: ['Remote tools are steadily becoming easier to use.'],
          },
          {
            ruleTitle: 'Dual-Meaning Verbs (State vs. Action)',
            pattern: 'have/think/look (Simple = state/opinion) vs. be having/thinking/looking (action)',
            explanation: 'Verify whether the verb describes an active process or an unchanging condition.',
            examples: ['This plan looks solid. (state) / I am looking closely at slide two. (action)'],
          },
        ],
        vocabularyList: [
          { id: 'd06_i_v1', word: 'these days', partOfSpeech: 'time phrase', meaning: 'currently; during the present period of weeks or months', example: 'People are shopping online more often these days.', collocation: 'popular these days' },
          { id: 'd06_i_v2', word: 'gradually', partOfSpeech: 'adverb', pronunciationGuide: '/ˈɡrædʒuəli/', meaning: 'slowly and steadily step by step', example: 'Traffic in the city center is gradually easing.', collocation: 'gradually improving' },
          { id: 'd06_i_v3', word: 'renovate', partOfSpeech: 'verb', pronunciationGuide: '/ˈrenəveɪt/', meaning: 'to repair and improve an old room or building', example: 'They are renovating the main lobby this month.', collocation: 'being renovated' },
          { id: 'd06_i_v4', word: 'crash with someone', partOfSpeech: 'phrasal verb (informal)', meaning: 'to stay temporarily at a friend’s or relative’s place', example: "I'm crashing with my sister while my flat is painted.", collocation: 'crashing for a week' },
          { id: 'd06_i_v5', word: 'shortage', partOfSpeech: 'noun', pronunciationGuide: '/ˈʃɔːrtɪdʒ/', meaning: 'a situation where there is not enough of something needed', example: 'Several cafés are facing a temporary milk shortage.', collocation: 'face a shortage' },
          { id: 'd06_i_v6', word: 'wrap up', partOfSpeech: 'phrasal verb', meaning: 'to finish the final part of a task or meeting', example: "We're wrapping up testing before Friday afternoon.", collocation: 'wrapping things up' },
        ],
        usefulPhrases: [
          { id: 'd06_i_p1', phrase: 'Things are starting to settle down.', meaning: 'Life or work is gradually becoming calmer', whenToUse: 'Updating a friend after a busy stretch', example: 'This month was hectic, though things are starting to settle down.' },
          { id: 'd06_i_p2', phrase: "I'm in the middle of...", meaning: 'Currently busy doing an activity that shouldn’t be interrupted long', whenToUse: 'Phone calls or quick desk visits', example: "Sorry—I'm in the middle of cooking; can I call you back in ten?" },
          { id: 'd06_i_p3', phrase: 'How is [project/course] coming along?', meaning: 'Natural way to ask how an ongoing effort is progressing', whenToUse: 'Checking in with friends or peers', example: 'How is your 30-day English programme coming along?' },
        ],
        dialogue: {
          title: 'Temporary Relocation & Steady Progress',
          setting: 'Two friends catch up on a video call.',
          lines: [
            { speaker: 'Talia', text: "Hey Jonah! How is the new apartment coming along?" },
            { speaker: 'Jonah', text: "Honestly, they're still renovating the kitchen, so I'm staying with my cousin for two weeks." },
            { speaker: 'Talia', text: 'Oh, that sounds dusty! At least your commute looks shorter from there.' },
            { speaker: 'Jonah', text: "True—and things are gradually settling down. Wait, what are you working on these days?" },
            { speaker: 'Talia', text: "I'm taking an evening speaking workshop, and my confidence is steadily getting stronger!" },
          ],
        },
        speakingActivity: {
          title: 'Talking About Ongoing Projects & Trends',
          instruction: 'Place the adverb cleanly between auxiliary and "-ing" ("is gradually improving").',
          targetPhrase: "We are wrapping up a busy month, and my daily speaking comfort is steadily getting better.",
          followUpPrompt: 'Record 2 sentences explaining a temporary change in your week vs. your normal routine.',
          sampleResponse: "Usually I eat lunch at home, though this week I'm training downtown, so I'm trying nearby cafés.",
          pronunciationTip: 'Pronounce "gradually" with natural flow (/ˈɡrædʒuəli/) without stopping hard between syllables.',
        },
        listeningActivity: {
          title: 'Mid-Quarter Team Stand-Up',
          speakerContext: 'Listen to Elena sharing a project status update, noting simple vs. continuous verbs.',
          scriptLines: [
            { speaker: 'Elena', text: 'Morning everyone! Overall, response speeds are steadily improving across our support queue this week.' },
            { speaker: 'Elena', text: "Right now, Marcus and I are updating the onboarding checklist because new hires still find step three confusing. We know most questions concern billing, so we're rewriting two examples today." },
            { speaker: 'Elena', text: 'Everything belongs in the shared folder once we wrap up at four.' },
          ],
          questions: [
            { id: 'd06_i_l1', focus: 'main_idea', question: 'What temporary task are Elena and Marcus handling today?', options: ['Rewriting unclear examples in the onboarding checklist', 'Hiring twenty new billing managers', 'Moving to another building', 'Canceling support queues'], correctIndex: 0, explanation: 'They are updating step three and rewriting two examples today.' },
            { id: 'd06_i_l2', focus: 'detail', question: 'Which verb stays in Present Simple in Elena’s update?', options: ['improving', 'updating', 'know / belongs', 'rewriting'], correctIndex: 2, explanation: 'Stative verbs "know" and "belongs" remain in Present Simple.' },
            { id: 'd06_i_l3', focus: 'vocabulary', question: 'What does "wrap up" mean at the end?', options: ['Begin from scratch', 'Finish / complete', 'Delete forever', 'Postpone until next year'], correctIndex: 1, explanation: '"Wrap up at four" means finish the work at four o’clock.' },
          ],
        },
        readingPassage: {
          title: 'Why "Now" Can Mean This Whole Month',
          textType: 'Grammar Usage Essay',
          paragraphs: [
            'Many learners hesitate to use Present Continuous unless an action is happening at the exact second they speak. In reality, English treats any temporary period "in progress"—such as reading a novel over three weeks or living in another city for the summer—as happening "now."',
            'Stative verbs mark the clear boundary. Even if an experience feels temporary, verbs of ownership ("belong", "own") and mental belief ("know", "prefer") keep their simple forms unless you actively shift their meaning—for instance, "thinking about moving" rather than "thinking it’s a good idea."',
          ],
        },
        readingQuestions: [
          { id: 'd06_i_r1', focus: 'main_idea', question: 'What misconception about Present Continuous does Paragraph 1 correct?', options: ['That it only describes actions occurring at the exact second of speech', 'That it requires -ed endings', 'That it cannot describe summer plans', 'That it replaces Past Simple'], correctIndex: 0, explanation: 'Paragraph 1 notes temporary multi-week projects ("reading a novel over three weeks") also take Present Continuous.' },
          { id: 'd06_i_r2', focus: 'detail', question: 'Which verb can switch to "-ing" when describing active deliberation?', options: ['belong', 'own', 'think ("thinking about moving")', 'resemble'], correctIndex: 2, explanation: 'Paragraph 2 distinguishes active consideration ("thinking about moving") from fixed opinion ("thinking it’s a good idea").' },
          { id: 'd06_i_r3', focus: 'vocabulary_in_context', question: 'What does "boundary" mean in Paragraph 2?', options: ['A clear limit or dividing line', 'A long story', 'A type of adjective', 'A mistake'], correctIndex: 0, explanation: 'Stative verbs mark the dividing limit where continuous "-ing" normally stops.' },
        ],
        writingActivity: {
          title: 'Write a Current Update & Trend Reflection',
          activityType: 'journal',
          instruction: 'Write 5–6 sentences covering: (1) a temporary project or routine you are working on these days, (2) one evolving skill/trend ("gradually getting..."), and (3) one stative verb kept in Present Simple.',
          starterTemplate: 'These days, I am ...\nWhile my usual schedule stays busy, things are gradually ...\nI know/prefer ..., so I am focusing on ...',
          targetWordCount: '65–95 words',
          checklist: [
            'Did you place "gradually / steadily" cleanly inside "am/is/are + adv + verb-ing"?',
            'Did stative verbs ("know", "belong", "prefer", "matter") remain in Simple form?',
            'Is the temporary timeframe clear ("this month", "these days")?',
          ],
          sampleResponse: 'These days, I am adjusting to an earlier weekday start while our team wraps up a seasonal update. Because I am practicing reading aloud every morning, my pronunciation comfort is gradually getting stronger. I know consistency matters more than speed, so I am sticking to twenty focused minutes daily while my family stays at my aunt’s house nearby.',
        },
        guidedPractice: [
          { id: 'd06_i_gp1', instruction: 'Contrast state vs. active meaning', prompt: '"I look tired" vs. "I\'m looking for my charger."', modelAnswer: 'First describes appearance/state (Simple); second describes active searching (Continuous).' },
          { id: 'd06_i_gp2', instruction: 'Insert gradual trend adverb', prompt: 'Transit delays are becoming shorter. (+ steadily)', modelAnswer: 'Transit delays are steadily becoming shorter.' },
        ],
        interactiveExercises: [
          { id: 'd06_i_ex1', type: 'multiple_choice', prompt: 'Which sentence correctly uses a temporary continuous form?', options: ["I'm owning a smaller car this month.", "I'm driving my sister's car while mine is repaired.", "This manual is belonging to our team.", "She's knowing all the bus routes already."], correctAnswer: "I'm driving my sister's car while mine is repaired.", hint: 'Driving a borrowed car temporarily is an action; owning/belonging/knowing are stative.', explanation: 'Temporary ongoing situations take continuous with action verbs.' },
          { id: 'd06_i_ex2', type: 'sentence_correction', prompt: 'Fix the stative mistake: "Wait, I am not believing how fast this week is going!"', correctAnswer: "Wait, I can't believe how fast this week is going!", acceptableAnswers: ["Wait, I don't believe how fast this week is going!"], hint: '"Believe" stays simple (or "can\'t believe").', explanation: 'Mental stative verbs do not take "-ing" for simple disbelief.' },
          { id: 'd06_i_ex3', type: 'fill_in_blank', prompt: 'Complete the conversation check-in: "How is your new project coming ___?"', correctAnswer: 'along', acceptableAnswers: ['along'], hint: 'One-word particle pairing with "come" to ask about progress.', explanation: '"How is X coming along?" asks warmly about steady progress.' },
          { id: 'd06_i_ex4', type: 'reorder_words', prompt: 'Build a trend sentence with natural adverb placement:', correctAnswer: 'Evening temperatures are gradually dropping this week.', acceptableAnswers: ['Evening temperatures are gradually dropping this week'], hint: 'Put "gradually" between "are" and "dropping".', explanation: 'Adverbs of manner/degree sit neatly between auxiliary and participle.' },
          {
            id: 'd06_i_ex5',
            type: 'matching',
            prompt: 'Match each dual-meaning sentence to Simple (state) or Continuous (action):',
            matchingPairs: [
              { left: 'The soup tastes salty.', right: 'State / permanent quality' },
              { left: 'The chef is tasting the soup.', right: 'Active sampling right now' },
              { left: 'We have two bicycles.', right: 'Possession (state)' },
              { left: 'We are having dinner together.', right: 'Ongoing event/meal' },
            ],
            hint: 'Ask: is the subject actively DOING something or simply HAVING a quality?',
            explanation: 'Distinguishing active vs. stative senses prevents common intermediate errors.',
          },
        ],
        dailyQuiz: [
          { id: 'd06_int_q1', question: 'Where is Present Continuous most appropriate?', options: ['A friend staying in Rome for a two-month course', 'An unchanging math law (2+2=4)', 'Ownership of your house ("belong")', 'General daily preference ("prefer")'], correctIndex: 0, explanation: 'Temporary bounded stays take Present Continuous.' },
          { id: 'd06_int_q2', question: 'Complete accurately: "Look at the chart—city air quality ___ steadily ___."', options: ['is / improving', 'does / improve', 'is / belong', 'are / improving'], correctIndex: 0, explanation: 'Singular "air quality" + ongoing trend -> "is steadily improving".' },
          { id: 'd06_int_q3', question: 'Which sentence expresses mild annoyance at a repeated habit?', options: ['My charger works fine.', 'My charger is always unplugging itself!', 'I always unplug my charger gently.', 'My charger belonged to Tom.'], correctIndex: 1, explanation: '"Always + verb-ing" signals a noticeably frequent or annoying recurring event.' },
          { id: 'd06_int_q4', question: 'What does "I\'m in the middle of something" tell a caller?', options: ['I am completely free for an hour', 'I am currently occupied and need a brief pause/callback', 'I finished everything yesterday', 'Please come inside now'], correctIndex: 1, explanation: 'It politely flags you are engaged in an ongoing task right now.' },
          { id: 'd06_int_q5', question: 'Which sentence misuses a stative verb?', options: ["We're having a team lunch.", "I'm thinking of visiting Lisbon.", 'This badge is belonging to guest visitors.', "He's looking for his glasses."], correctIndex: 2, explanation: '"Belong" expresses ownership and remains in simple form ("belongs").' },
        ],
        commonMistakes: [
          { incorrect: 'Prices are getting high every day? Wait: "Prices are rising high" / "It gets warmer now."', correct: 'The weather is getting warmer this week.', why: 'Changing conditions unfolding right now prefer Continuous ("is getting warmer").' },
          { incorrect: 'Are you wanting coffee right now?', correct: 'Do you want coffee right now?', why: '"Want" is a stative desire verb and stays in Present Simple even for "right now".' },
        ],
        revisionSummary: 'Today you mastered Present Continuous for temporary multi-week situations, changing trends, "always + -ing" annoyance nuance, and dual-sense verbs.',
        dailyChallenge: {
          title: 'Two-Track Update Voice Note',
          task: 'Speak 3 sentences describing an ongoing multi-week project, one trend ("gradually getting..."), and one stative boundary ("I know...").',
          successTip: 'Keep "want / know / belong / prefer" in simple form.',
        },
        completionCriteria: ['Contrast temporary vs. stative meanings', 'Complete listening & reading tasks', 'Pass 5 exercises', 'Score 70%+ on Quiz'],
      },
      Advanced: {
        level: 'Advanced',
        cefrReference: 'C1-C2',
        title: 'Day 06 · Continuous Aspect Nuance: Tentative Politeness, "Being" & Commentary',
        subtitle: 'Diplomatic distancing ("I was/am hoping..."), "He is being stubborn", and live narrative immediacy',
        introduction:
          'At C1–C2 level, the continuous aspect becomes a tool for social nuance and precision. You can distinguish temporary behavior ("He\'s being cautious") from core character ("He is cautious"), soften requests ("I\'m hoping you might..."), and handle passive continuous progress cleanly.',
        learningObjectives: [
          'Contrast permanent character ("He is helpful") with temporary atypical behavior ("He is being unusually helpful").',
          'Use Present Continuous ("I\'m wondering / hoping...") to frame tentative, low-pressure requests.',
          'Form Present Continuous Passive cleanly ("The report is being reviewed right now").',
          'Recognize subtle "always/constantly + -ing" praise vs. exasperation in conversation.',
        ],
        estimatedMinutes: 25,
        mainExplanation: {
          whatItMeans:
            'Using "is being + adjective" spotlights deliberate or temporary behavior right now, whereas simple "is + adjective" states an enduring trait. Meanwhile, Present Continuous Passive keeps focus on work actively underway.',
          whenUsed:
            'Diplomatic negotiations, observing temporary mood/behavior, giving status briefings ("Changes are currently being tested"), and polite requests.',
          howItWorks:
            '1) Behavior right now: Subject + is/are being + controllable adjective ("You\'re being very generous", NOT "She\'s being tall"). 2) Continuous Passive: Subject + is/are being + past participle V3 ("The bridge is being repainted"). 3) Polite hedging: "I\'m wondering whether Friday still works."',
          correctVsIncorrect: [
            { incorrect: 'Look at that oak tree—it is being very tall this spring.', correct: 'Look at that oak tree—it looks remarkably tall this spring.', why: '"Is being + adj" works ONLY for controllable, temporary human/animal behavior ("being stubborn/kind"), never height or inanimate traits.' },
            { incorrect: 'The new schedule is updating by operations right now.', correct: 'The new schedule is being updated by operations right now.', why: 'When the subject ("schedule") receives the ongoing action, use Continuous Passive ("is being updated").' },
          ],
          whyMistakesHappen:
            'Speakers either omit "being" in passive continuous ("The room is painting") or apply "is being" to non-controllable states like "ill", "tall", or "happy".',
          comparisons: [
            {
              relatedConcept: 'She is patient (trait) vs. She is being remarkably patient (right now)',
              differenceSummary: 'Simple describes who she is generally; "is being" highlights notable patience in this specific stressful moment.',
              contrastExampleA: 'Maya is a patient instructor.',
              contrastExampleB: "Maya is being remarkably patient despite the third Wi-Fi drop.",
            },
          ],
          everydayUsageNotes: [
            '"I\'m hoping we can..." feels noticeably warmer and less demanding than "I hope you will..." in delicate requests.',
          ],
        },
        grammarFocusSummary:
          'Integrate Continuous Aspect (Module 12), Passive Continuous (Module 16), and Polite Hedging (Module 20).',
        grammarRules: [
          {
            ruleTitle: 'Controllable Behavior With "am/is/are being"',
            pattern: 'Person + am/is/are being + polite/stubborn/generous/cautious (controllable behavior)',
            explanation: 'Highlights conscious temporary conduct rather than fixed nature or physical state.',
            examples: ["I'm not being picky; I just want the measurements verified."],
          },
          {
            ruleTitle: 'Present Continuous Passive',
            pattern: 'Thing affected + is/are + being + V3 (past participle)',
            explanation: 'Shows an external action currently modifying or processing the subject.',
            examples: ['Patient records are currently being digitized.'],
          },
        ],
        vocabularyList: [
          { id: 'd06_a_v1', word: 'tentative', partOfSpeech: 'adjective', pronunciationGuide: '/ˈtentətɪv/', meaning: 'not final or fully settled; provisional or hesitant', example: "I'm sharing a tentative schedule while replies are being gathered.", collocation: 'tentative plan' },
          { id: 'd06_a_v2', word: 'picky', partOfSpeech: 'adjective', meaning: 'overly concerned about tiny flaws or preferences', example: "I don't mean to sound picky, though the font looks small.", collocation: 'being picky' },
          { id: 'd06_a_v3', word: 'underway', partOfSpeech: 'adjective', meaning: 'already started and actively in progress', example: 'Road repairs are currently underway along 5th Avenue.', collocation: 'well underway' },
          { id: 'd06_a_v4', word: 'phased out', partOfSpeech: 'phrasal verb (passive)', meaning: 'gradually removed from use in planned stages', example: 'Paper parking slips are steadily being phased out across town.', collocation: 'being phased out' },
          { id: 'd06_a_v5', word: 'accommodating', partOfSpeech: 'adjective', meaning: 'willing to adjust politely to help someone else', example: 'The landlord is being extraordinarily accommodating about moving dates.', collocation: 'being accommodating' },
          { id: 'd06_a_v6', word: 'reiterate', partOfSpeech: 'verb', pronunciationGuide: '/riˈɪtəreɪt/', meaning: 'to repeat a point clearly for emphasis', example: "I'm reiterating this point because deadlines are shifting.", collocation: 'worth reiterating' },
        ],
        usefulPhrases: [
          { id: 'd06_a_p1', phrase: "I'm wondering whether...", meaning: 'Soft, low-pressure tentative inquiry', whenToUse: 'Asking favors or proposing delicate changes', example: "I'm wondering whether we might move our check-in by thirty minutes." },
          { id: 'd06_a_p2', phrase: 'Noticeably shifting toward...', meaning: 'Analytical phrasing for active ongoing trends', whenToUse: 'Discussing workplace, cultural, or market habits', example: 'Readers are noticeably shifting toward shorter daily briefs.' },
          { id: 'd06_a_p3', phrase: 'Not to be [awkward/picky], but...', meaning: 'Polite disclaimer before raising a specific detail', whenToUse: 'Flagging minor issues constructively', example: "I'm not trying to be picky, but two slide numbers are missing." },
        ],
        dialogue: {
          title: 'Smooth Transition Updates Without Friction',
          setting: 'Two coordinators adjust room bookings while maintenance work happens.',
          lines: [
            { speaker: 'Rachel', text: "Hi Kenji—I'm wondering whether we could switch to Room 3C this afternoon. The north hall is currently being repainted." },
            { speaker: 'Kenji', text: "Sure, of course. Is the older lighting system also being replaced?" },
            { speaker: 'Rachel', text: 'Yes, fluorescent tubes are gradually being phased out across the floor. Facilities is being remarkably accommodating about minimizing noise.' },
            { speaker: 'Kenji', text: "That's great to hear. Let's post a quick note on the door so attendees know repairs are underway." },
          ],
        },
        speakingActivity: {
          title: 'Polite Tentative Framing & Continuous Passive',
          instruction: 'Keep tone gentle on "I\'m wondering" and pronounce "being" cleanly (/ˈbiːɪŋ/).',
          targetPhrase: "I'm wondering whether Friday still suits everyone, since the conference hall is being updated.",
          followUpPrompt: 'Record a 2-sentence status note contrasting temporary behavior ("is being...") with a passive ongoing change ("is being + V3").',
          sampleResponse: 'The vendor is being very flexible while the delivery dock is being repaired this week.',
          pronunciationTip: 'Keep "being" distinct from "been" (/biːɪŋ/ vs. /bɪn/).',
        },
        listeningActivity: {
          title: 'Managing Change Over a Live Rollout',
          speakerContext: 'Listen to a team update showcasing continuous passive and diplomatic framing.',
          scriptLines: [
            { speaker: 'Lead', text: "Quick update before noon: paper vouchers are steadily being phased out this month while our mobile pass is being tested at two gates." },
            { speaker: 'Lead', text: "First-time commuters are understandably being cautious at the scanners, so staff aren't rushing anyone. I'm hoping we can place two extra greeters near Gate B tomorrow morning." },
          ],
          questions: [
            { id: 'd06_a_l1', focus: 'main_idea', question: 'Why is the lead proposing extra greeters tomorrow?', options: ['Commuters are cautiously adjusting to new gate scanners during the rollout', 'Mobile passes were canceled completely', 'Staff refused to answer questions', 'Paper vouchers are returning permanently'], correctIndex: 0, explanation: 'Because the pass is actively being tested and commuters are cautious, extra greeters will ease flow.' },
            { id: 'd06_a_l2', focus: 'detail', question: 'Which structure describes the paper vouchers?', options: ['Present Simple active', 'Present Continuous passive ("are steadily being phased out")', 'Past Perfect', 'Conditional'], correctIndex: 1, explanation: '"Are steadily being phased out" marks an ongoing gradual passive transition.' },
            { id: 'd06_a_l3', focus: 'vocabulary', question: 'Why does the speaker say commuters "are being cautious" instead of "are cautious"?', options: ['It emphasizes their temporary reaction to the new scanners right now', 'Cautious is an inanimate trait', 'Simple present is ungrammatical with commuters', 'It expresses past regret'], correctIndex: 0, explanation: '"Are being + adj" frames situational, deliberate behavior right now.' },
          ],
        },
        readingPassage: {
          title: 'Grammatical Choice as Social Tact',
          textType: 'Applied Linguistics Note',
          paragraphs: [
            'Most speakers recognize that Present Continuous signals unfinished action, yet fewer notice how powerfully it calibrates politeness. Opening a delicate email with "I\'m hoping we might revisit Tuesday’s fee" feels noticeably less rigid than "I expect us to revisit Tuesday’s fee." The continuous form frames the wish as tentative and open to dialogue.',
            'Equally subtle is the contrast between character and conduct. Telling a friend "You\'re being stubborn" critiques a momentary stance rather than condemning their entire personality—a distinction that keeps disagreement constructive.',
          ],
        },
        readingQuestions: [
          { id: 'd06_a_r1', focus: 'main_idea', question: 'How does "I\'m hoping..." affect requests compared to simple forms?', options: ['It creates polite tentativeness, leaving room for negotiation', 'It sounds harsher and more urgent', 'It turns a request into a passive command', 'It removes the speaker’s opinion'], correctIndex: 0, explanation: 'Paragraph 1 notes continuous framing signals tentativeness and openness to dialogue.' },
          { id: 'd06_a_r2', focus: 'detail', question: 'Why is "You\'re being stubborn" less harsh than "You are stubborn"?', options: ['It targets temporary behavior right now rather than permanent character', 'It praises stubbornness as a virtue', 'It uses passive voice', 'It refers only to past years'], correctIndex: 0, explanation: 'Paragraph 2 explains it critiques a momentary stance rather than condemning overall personality.' },
          { id: 'd06_a_r3', focus: 'inference', question: 'When would "being + adjective" fail grammatically?', options: ['With uncontrollable physical or non-behavioral traits like "tall" or "lucky"', 'With "helpful"', 'With "patient"', 'With "cautious"'], correctIndex: 0, explanation: 'Only controllable conduct supports continuous "be".' },
        ],
        writingActivity: {
          title: 'Write a Tactful Change & Status Memo',
          activityType: 'email',
          instruction: 'Draft a 4–5 sentence polite operational update asking for a tentative adjustment ("I\'m wondering/hoping..."), reporting two processes actively underway in Continuous Passive ("is/are being + V3"), and noting temporary behavior ("is being...").',
          starterTemplate: "Hi team,\nI'm hoping we might ...\nAt the moment, ... is being ..., and ... are gradually being ...\nEveryone is being ...",
          targetWordCount: '75–115 words',
          checklist: [
            'Did Continuous Passive clauses include "is/are + being + V3"?',
            'Did "being + adjective" describe controllable behavior only?',
            'Does the opening ask softly without sounding demanding?',
          ],
          sampleResponse: "Hi team,\nI'm wondering whether we could shift tomorrow's client walkthrough to Studio B. Our main audio booth is currently being rewired, and older microphones are gradually being phased out across the hall. Guests are being extraordinarily understanding about the noise, so moving spaces will keep our call crisp and uninterrupted.",
        },
        guidedPractice: [
          { id: 'd06_a_gp1', instruction: 'Convert to Present Continuous Passive', prompt: 'Technicians are calibrating the sensors right now.', modelAnswer: 'The sensors are being calibrated by technicians right now.' },
          { id: 'd06_a_gp2', instruction: 'Spot whether "being + adj" is valid', prompt: '"The child is being hungry" vs. "The child is being unusually polite."', modelAnswer: '"Being unusually polite" is valid (behavior); "being hungry" is wrong (physical state -> "is hungry").' },
        ],
        interactiveExercises: [
          { id: 'd06_a_ex1', type: 'multiple_choice', prompt: 'Which sentence uses "being + adjective" grammatically?', options: ['Our landlord is being very helpful about the lease.', 'Our apartment is being sunny today.', 'He is being six feet tall.', 'She is being thirsty after running.'], correctAnswer: 'Our landlord is being very helpful about the lease.', hint: 'Choose conscious, controllable human conduct.', explanation: '"Being helpful" describes deliberate temporary behavior.' },
          { id: 'd06_a_ex2', type: 'sentence_correction', prompt: 'Fix the active/passive mismatch: "The conference slides are currently translating into Spanish."', correctAnswer: 'The conference slides are currently being translated into Spanish.', acceptableAnswers: ['The slides are currently being translated into Spanish.'], hint: 'Slides do not translate themselves; insert "being" + V3.', explanation: 'Present Continuous Passive uses "are being + past participle".' },
          { id: 'd06_a_ex3', type: 'fill_in_blank', prompt: 'Complete the polite hedge: "I\'m ___ whether you might have ten minutes to review this note."', correctAnswer: 'wondering', acceptableAnswers: ['wondering'], hint: 'Tentative inquiry verb pairing with "whether".', explanation: '"I\'m wondering whether..." softens delicate requests.' },
          { id: 'd06_a_ex4', type: 'reorder_words', prompt: 'Build a Continuous Passive sentence:', correctAnswer: 'Paper forms are steadily being phased out.', acceptableAnswers: ['Paper forms are steadily being phased out'], hint: 'Put "steadily" between "are" and "being".', explanation: 'Adverbs sit smoothly right after the first auxiliary "are".' },
          {
            id: 'd06_a_ex5',
            type: 'short_writing',
            prompt: 'Explain the difference between "Sam is cautious" and "Sam is being cautious today."',
            correctAnswer: 'The first describes Sam’s permanent personality trait, while the second describes temporary careful behavior in today’s specific situation.',
            acceptableAnswers: ['First is permanent character; second is temporary situational behavior.'],
            hint: 'Compare standing personality vs. situational behavior.',
            explanation: 'Simple "be" = general nature; continuous "be" = momentary conduct.',
          },
        ],
        dailyQuiz: [
          { id: 'd06_adv_q1', question: 'Which sentence correctly uses Present Continuous Passive?', options: ['The bridge is painting this summer.', 'The bridge is being painted this summer.', 'The bridge is been painted this summer.', 'The bridge has being painted this summer.'], correctIndex: 1, explanation: 'Use "is/are + being + past participle (V3)" for ongoing passive actions.' },
          { id: 'd06_adv_q2', question: 'Where is "is being + adjective" UNGRAMMATICAL?', options: ['He is being unusually generous.', 'You are being unfair.', 'She is being exhausted right now.', 'They are being very patient.'], correctIndex: 2, explanation: 'Feeling exhausted is an involuntary state, not controllable conduct ("She is exhausted").' },
          { id: 'd06_adv_q3', question: 'Why might an advisor write "I\'m hoping we can adjust the fee"?', options: ['To frame the request tentatively and invite collaboration', 'To indicate the request already failed last year', 'To replace passive voice', 'To express past regret'], correctIndex: 0, explanation: 'Continuous mental/attitudinal verbs soften tone politely.' },
          { id: 'd06_adv_q4', question: 'What does "gradually being phased out" mean?', options: ['Stopped abruptly without warning', 'Removed step by step in planned stages', 'Repaired overnight', 'Bought in bulk'], correctIndex: 1, explanation: '"Phase out" means discontinuing something gradually.' },
          { id: 'd06_adv_q5', question: 'Which phrasing keeps "always + -ing" natural?', options: ['He is always leaving clear notes for the night shift—super thoughtful!', 'Always he leaving notes.', 'He is always being tall.', 'He always leaving clear notes.'], correctIndex: 0, explanation: '"Always + -ing" can express affectionate appreciation as well as annoyance!' },
        ],
        commonMistakes: [
          { incorrect: 'Your package is currently delivering today.', correct: 'Your package is currently being delivered today.', why: 'Packages are delivered by drivers -> use Continuous Passive ("is being delivered").' },
          { incorrect: "He's being sick with a cold.", correct: 'He is sick with a cold.', why: 'Physical illness is involuntary, not controllable conduct.' },
        ],
        revisionSummary: 'Today you mastered continuous aspect nuance: controllable "being + adjective", Present Continuous Passive, and diplomatic tentative requests.',
        dailyChallenge: {
          title: 'Polite Continuous Softener Drill',
          task: 'Rewrite two blunt requests ("Move this meeting", "Send the file now") using "I\'m hoping/wondering..." and report one active task in Continuous Passive.',
          successTip: 'Check "is/are being + V3" carefully.',
        },
        completionCriteria: ['Master continuous passive & behavioral "being"', 'Complete audio & reading analysis', 'Pass 5 exercises', 'Score 70%+ on Quiz'],
      },
    },
  },
];
