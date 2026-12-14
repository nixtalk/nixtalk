import { ThirtyDayFullDayContent } from '../../types/englishAcademy';

export const THIRTY_DAY_BATCH_07_09: ThirtyDayFullDayContent[] = [
  // =========================================================================
  // DAY 07 — Week 1 Revision & Assessment
  // =========================================================================
  {
    dayNumber: 7,
    dayId: 'day_07',
    weekLabel: 'Week 1 · Foundations',
    weekTheme: 'Week 1 Revision & Assessment',
    levels: {
      Beginner: {
        level: 'Beginner',
        cefrReference: 'A1-A2',
        title: 'Day 07 · Week 1 Revision & Assessment',
        subtitle: 'Bringing together introductions, SVO order, Present Simple, questions, adjectives, and Present Continuous',
        introduction:
          'Congratulations on finishing Week 1! Today you will review every core building block from Days 1–6: clear introductions, everyday polite expressions, Present Simple habits vs. Present Continuous right now, WH-questions, and descriptive adjectives.',
        learningObjectives: [
          'Combine SVO order, capitalization, and subject-verb agreement accurately without missing "be" verbs.',
          'Switch cleanly between Present Simple (daily routines) and Present Continuous (actions right now).',
          'Form Yes/No and WH-questions without leaving "-s" on main verbs after "does".',
          'Verify mastery with a comprehensive Week 1 Assessment Quiz.',
        ],
        estimatedMinutes: 25,
        mainExplanation: {
          whatItMeans:
            'Revision turns separate grammar rules into smooth everyday instincts so you can introduce yourself, describe places, ask questions, and explain what you do daily vs. right now.',
          whenUsed:
            'Every everyday conversation: meeting someone new, talking about your routine, asking for details, and updating a friend.',
          howItWorks:
            'Check three core switches: 1) Who is speaking? Match am/is/are and third-person "-s". 2) Is it every day (Present Simple) or right now (am/is/are + -ing)? 3) Question/Negative? Use Do/Does/Don’t/Doesn’t + base verb (or invert am/is/are).',
          correctVsIncorrect: [
            { incorrect: 'Does she lives in a apartment quiet right now?', correct: 'Does she live in a quiet apartment right now?', why: 'Drop "-s" after "Does", use "an" before vowel sound "apartment", and put adjective "quiet" before the noun.' },
            { incorrect: 'Usually I am drinking tea, but right now I drink water.', correct: 'Usually I drink tea, but right now I am drinking water.', why: 'Habits ("Usually") take Present Simple; right now takes Present Continuous.' },
          ],
          whyMistakesHappen:
            'When speaking fast, learners mix Week 1 helpers together ("Do you are...", "She doesn\'t works..."). Slowing down for the Week 1 checklist fixes these automatically.',
          comparisons: [
            {
              relatedConcept: 'Week 1 Quick Tense Check',
              differenceSummary: '"Always / usually / on weekdays" = Present Simple; "Look! / right now / today" = Present Continuous.',
              contrastExampleA: 'He walks to class every morning.',
              contrastExampleB: 'Today he is running late, so he is taking the bus.',
            },
          ],
          everydayUsageNotes: [
            'Before finishing any short message, check two quick things: capital letters ("I", names) and whether every sentence has a subject and verb.',
          ],
        },
        grammarFocusSummary:
          'Consolidate Common Beginner Mistakes (M01), Subject–Verb Agreement (M05), and Present Simple vs. Continuous (M12).',
        grammarRules: [
          {
            ruleTitle: 'Week 1 Self-Check Rules',
            pattern: 'SVO order | No "do" with "be" | Base verb after does/doesn’t | Adj + Noun',
            explanation: 'Apply these four checks to catch 90% of beginner slips instantly.',
            examples: ['Are you tired? (no "do")', 'My brother doesn’t drive. (base verb)', 'two red notebooks (no "-s" on "red")'],
          },
          {
            ruleTitle: 'There is / There are vs. It is',
            pattern: 'There is + 1 item | There are + 2+ items | It is + description',
            explanation: 'Introduce a place first with "There is/are", then describe it with "It is / They are".',
            examples: ['There is a cozy bakery nearby. It is open until seven.'],
          },
        ],
        vocabularyList: [
          { id: 'd07_b_v1', word: 'review', partOfSpeech: 'verb / noun', pronunciationGuide: '/rɪˈvjuː/', meaning: 'to look at lessons again so you remember them clearly', example: 'Let’s review our Week 1 notes together.', collocation: 'quick review' },
          { id: 'd07_b_v2', word: 'progress', partOfSpeech: 'noun (uncountable)', pronunciationGuide: '/ˈprɒɡres/', meaning: 'steady improvement forward in a skill', example: 'You are making great progress in English!', collocation: 'make progress' },
          { id: 'd07_b_v3', word: 'check', partOfSpeech: 'verb', pronunciationGuide: '/tʃek/', meaning: 'to examine something to verify it is right', example: 'Always check your verb endings before sending.', collocation: 'double check' },
          { id: 'd07_b_v4', word: 'habit', partOfSpeech: 'noun', pronunciationGuide: '/ˈhæbɪt/', meaning: 'something you do regularly as part of daily life', example: 'Reading ten minutes daily is a healthy habit.', collocation: 'daily habit' },
          { id: 'd07_b_v5', word: 'conversation', partOfSpeech: 'noun', meaning: 'an informal spoken talk between two or more people', example: 'We had a friendly conversation at lunch.', collocation: 'have a conversation' },
          { id: 'd07_b_v6', word: 'confident', partOfSpeech: 'adjective', pronunciationGuide: '/ˈkɒnfɪdənt/', meaning: 'feeling sure about your ability to succeed', example: 'Practice helps you feel more confident.', collocation: 'feel confident' },
        ],
        usefulPhrases: [
          { id: 'd07_b_p1', phrase: 'Excuse me, could you repeat that, please?', meaning: 'Polite request to hear words again', whenToUse: 'During conversations when speaking fast', example: 'Sorry, it’s noisy—could you repeat that, please?' },
          { id: 'd07_b_p2', phrase: 'Usually I..., but today I am...', meaning: 'Clear sentence pairing habit and present change', whenToUse: 'Updating friends or colleagues on your day', example: 'Usually I cook lunch, but today I am eating with a colleague.' },
          { id: 'd07_b_p3', phrase: 'How is your week going?', meaning: 'Warm natural opener when checking in with someone', whenToUse: 'Greeting classmates, coworkers, or friends', example: 'Hi Sam! How is your week going?' },
        ],
        dialogue: {
          title: 'Week 1 Coffee Catch-Up',
          setting: 'Two classmates meet on Saturday morning and review their week.',
          lines: [
            { speaker: 'Maya', text: "Hi Tariq! Are you enjoying your weekend?" },
            { speaker: 'Tariq', text: "Yes, I am! Usually I wake up early on Saturdays, but today I'm relaxing at this quiet café." },
            { speaker: 'Maya', text: 'What does your brother usually do on weekends? Does he live nearby?' },
            { speaker: 'Tariq', text: "He lives two streets away, and right now he's baking bread for lunch. There is a great park beside his house." },
            { speaker: 'Maya', text: 'Lovely! Wait—where is my notebook? Oh, here it is inside my blue bag!' },
          ],
        },
        speakingActivity: {
          title: 'Week 1 Integrated Speaking Check',
          instruction: 'Speak smoothly combining an introduction, a routine fact, and one live "right now" action.',
          targetPhrase: "Hi, I'm Nadia. I usually study in the evening, and right now I'm reviewing my Week 1 English lessons.",
          followUpPrompt: 'Record 3 connected sentences: introduce your name/city, describe one daily habit, and describe one item in your room.',
          sampleResponse: "Hello, I'm Omar from Amman. Every weekday I take the bus at eight, and there is a bright green plant on my desk.",
          pronunciationTip: 'Pause neatly between clauses and keep "-s" endings clear.',
        },
        listeningActivity: {
          title: 'Sunday Check-In Voice Message',
          speakerContext: 'Listen to Elena combining every Week 1 skill in one message.',
          scriptLines: [
            { speaker: 'Elena', text: 'Hi Daniel! Happy Sunday. Right now I am sitting in a small sunny café near Green Park.' },
            { speaker: 'Elena', text: 'Usually I work at the clinic on weekday mornings, so Sunday feels calm and quiet. There are two friendly bakers here, and the coffee smells amazing!' },
            { speaker: 'Elena', text: 'Do you want to meet here at four? No problem if you are busy—keep me posted!' },
          ],
          questions: [
            { id: 'd07_b_l1', focus: 'main_idea', question: 'Where is Elena while recording the voice message?', options: ['At the hospital clinic', 'At a sunny café near Green Park', 'Inside a crowded train', 'At home in bed'], correctIndex: 1, explanation: 'She opens with "Right now I am sitting in a small sunny café near Green Park."' },
            { id: 'd07_b_l2', focus: 'detail', question: 'When does Elena normally work at the clinic?', options: ['Sunday evenings', 'Weekday mornings', 'Saturday nights', 'Every afternoon'], correctIndex: 1, explanation: 'She says "Usually I work at the clinic on weekday mornings."' },
            { id: 'd07_b_l3', focus: 'vocabulary', question: 'Which adjective describes the café atmosphere?', options: ['noisy and crowded', 'calm and quiet', 'dark and cold', 'run-down'], correctIndex: 1, explanation: 'She states "Sunday feels calm and quiet" and mentions friendly bakers.' },
          ],
        },
        readingPassage: {
          title: 'Seven Days of Steady English',
          textType: 'Milestone Summary',
          paragraphs: [
            'One week ago, many learners wondered how to form clean questions or describe their mornings without translating every word. Across six days, simple building blocks add up: Subject + Verb + Object order keeps thoughts clear, "a/an" pairs with countable singular items, and polite expressions smooth everyday greetings.',
            'Even when you pause to check whether an action is regular ("She works") or happening right now ("She is working"), that pause shows your brain is building reliable habits.',
          ],
        },
        readingQuestions: [
          { id: 'd07_b_r1', focus: 'main_idea', question: 'What is the main message of this Week 1 reflection?', options: ['Small daily grammar and phrase blocks build reliable habits quickly', 'Learners must memorize 1,000 idioms in seven days', 'Pausing to think means you failed', 'Present Continuous replaces Present Simple'], correctIndex: 0, explanation: 'Both paragraphs celebrate how Week 1 fundamentals combine into steady skills.' },
          { id: 'd07_b_r2', focus: 'detail', question: 'Which building block keeps English thoughts clear according to Paragraph 1?', options: ['Dropping all verbs', 'Subject + Verb + Object order', 'Pluralizing adjectives', 'Skipping articles'], correctIndex: 1, explanation: 'Paragraph 1 notes "Subject + Verb + Object order keeps thoughts clear."' },
          { id: 'd07_b_r3', focus: 'vocabulary_in_context', question: 'What does "add up" mean in Paragraph 1?', options: ['Disappear quickly', 'Combine to create strong results over time', 'Cost extra money', 'Stop working'], correctIndex: 1, explanation: 'Daily skills "add up" by accumulating into meaningful fluency.' },
        ],
        writingActivity: {
          title: 'Week 1 Milestone Paragraph',
          activityType: 'paragraph',
          instruction: 'Write a 5-sentence Week 1 summary about yourself: (1) name & city, (2) a weekday habit, (3) one question for a friend, (4) a short description of your room/street, and (5) what you are doing right now.',
          starterTemplate: 'Hi! My name is ...\nEvery weekday I usually ...\nThere is ... near my desk.\nRight now, I am ...',
          targetWordCount: '45–75 words',
          checklist: [
            'Did every sentence start with a capital letter and end with . or ? ?',
            'Did Present Simple and Present Continuous match "usually" vs. "right now"?',
            'Are all adjectives placed before nouns without "-s"?',
          ],
          sampleResponse: 'Hi! My name is Nadia, and I live in Amman. Every weekday I usually wake up at seven and drink tea before work. My room is bright, and there is a small wooden desk near the window. Do you like quiet mornings too? Right now, I am reviewing my Week 1 English lessons and feeling proud!',
        },
        guidedPractice: [
          { id: 'd07_b_gp1', instruction: 'Correct all errors in one pass', prompt: 'me brother live in a house big and he don’t likes rain.', modelAnswer: 'My brother lives in a big house, and he doesn’t like rain.' },
          { id: 'd07_b_gp2', instruction: 'Contrast habit & live action', prompt: 'What you doing? Usually you read at night.', modelAnswer: 'What are you doing? Usually you read at night.' },
        ],
        interactiveExercises: [
          { id: 'd07_b_ex1', type: 'sentence_correction', prompt: 'Fix Week 1 grammar: "Does your sister works in an hospital small?"', correctAnswer: 'Does your sister work in a small hospital?', acceptableAnswers: ['Does your sister work in a small hospital'], hint: 'Base verb "work" after "Does", article "a" before /s/ sound ("small"), and adjective before noun.', explanation: 'Keep "work" in base form after "Does" and place "small" before "hospital".' },
          { id: 'd07_b_ex2', type: 'multiple_choice', prompt: 'Choose the right pair: "Listen! The kettle ___ , and I always ___ green tea at ten."', options: ['boils / am making', 'is boiling / make', 'boiling / makes', 'is boil / make'], correctAnswer: 'is boiling / make', hint: '"Listen!" -> Continuous; "always" -> Simple.', explanation: 'Ongoing right-now sound ("is boiling") vs. daily habit ("make").' },
          { id: 'd07_b_ex3', type: 'fill_in_blank', prompt: 'Complete accurately: "___ are two comfortable chairs next to the window."', correctAnswer: 'There', acceptableAnswers: ['there'], hint: 'Existential opener for plural objects.', explanation: 'Use "There are + plural noun".' },
          { id: 'd07_b_ex4', type: 'reorder_words', prompt: 'Arrange the polite Week 1 question:', correctAnswer: 'Excuse me, where is the nearest pharmacy?', acceptableAnswers: ['Excuse me, where is the nearest pharmacy'], hint: 'Start with polite opener "Excuse me," then WH-word + is + noun.', explanation: 'Polite opener + clean "Where is..." word order.' },
          {
            id: 'd07_b_ex5',
            type: 'matching',
            prompt: 'Match each Week 1 skill to its exact example:',
            matchingPairs: [
              { left: 'Introduction', right: "I'm Elena from Lima." },
              { left: 'Daily habit', right: 'He usually catches the 8:00 bus.' },
              { left: 'Action happening now', right: "Look, it's snowing outside!" },
              { left: 'Polite negative', right: "I'm afraid I don't know." },
            ],
            hint: 'Match function to structure.',
            explanation: 'Recognizing function helps you pick structures naturally.',
          },
        ],
        dailyQuiz: [
          { id: 'd07_beg_q1', question: 'Which sentence is 100% accurate?', options: ['i am an teacher from brazil.', 'I am a teacher from Brazil.', 'I teacher from Brazil.', 'Me is a teacher from Brazil.'], correctIndex: 1, explanation: 'Capitalize "I" and "Brazil", include "am", and use "a" before consonant /t/.' },
          { id: 'd07_beg_q2', question: 'Complete: "My cousin ___ coffee, so he is making herbal tea right now."', options: ["don't drink", "doesn't drinks", "doesn't drink", "isn't drink"], correctIndex: 2, explanation: 'Singular "My cousin" takes "doesn’t" + base verb "drink".' },
          { id: 'd07_beg_q3', question: 'Choose the accurate noun phrase:', options: ['three yellows umbrellas', 'an heavy suitcase', 'two modern offices', 'a good advices'], correctIndex: 2, explanation: 'Invariant adjective "modern" + plural noun "offices" is completely correct.' },
          { id: 'd07_beg_q4', question: 'Which question asks correctly about an action happening right now?', options: ['What do you cooking?', 'What are you cook?', 'What are you cooking?', 'Where you cooking?'], correctIndex: 2, explanation: 'WH-word + "are" + subject + verb-ing.' },
          { id: 'd07_beg_q5', question: 'Pick the natural polite reply when someone thanks you:', options: ['Excuse me!', 'You are welcome!', 'No, it isn’t.', 'Where are you from?'], correctIndex: 1, explanation: '"You are welcome!" (or "No problem!") answers thanks warmly.' },
        ],
        commonMistakes: [
          { incorrect: 'Do you living near the station?', correct: 'Do you live near the station? / Are you living near the station?', why: 'Never mix "Do" with "-ing" verbs.' },
          { incorrect: 'She is always busy on Friday, and she doesn’t comes here.', correct: 'She is always busy on Fridays, so she doesn’t come here.', why: 'Keep base verb "come" after "doesn’t".' },
        ],
        revisionSummary: 'Week 1 complete! You reviewed core sentence order, articles/adjectives, Present Simple habits vs. Present Continuous actions, and everyday polite expressions.',
        dailyChallenge: {
          title: '60-Second Week 1 Integration',
          task: 'Speak freely for 60 seconds covering: who you are, your daily schedule, your favorite room, and what you are doing today.',
          successTip: 'Aim for steady rhythm rather than rushing.',
        },
        completionCriteria: ['Review all Week 1 core rules', 'Complete audio & reading tasks', 'Pass 5 exercises', 'Score 70%+ on Week 1 Assessment'],
      },
      Intermediate: {
        level: 'Intermediate',
        cefrReference: 'B1-B2',
        title: 'Day 07 · Week 1 Consolidation: Nuance, Register & Tense Precision',
        subtitle: 'Integrated review of compound clauses, uncountable traps, stative limits, and indirect questions',
        introduction:
          'Half the errors intermediate speakers make come from speed rather than lack of knowledge—sliding into comma splices, adding "-s" to "feedback", or putting "does" inside indirect questions. Today’s assessment integrates all Week 1 intermediate skills cleanly.',
        learningObjectives: [
          'Eliminate comma splices, missing auxiliaries in indirect questions, and "-ing" stative errors.',
          'Use natural everyday chunks ("catch up", "run errands", "come across as") accurately.',
          'Combine -ing/-ed adjectives and OSASCOMP adjective order in clear descriptions.',
          'Validate Week 1 mastery on a realistic multi-skill quiz.',
        ],
        estimatedMinutes: 25,
        mainExplanation: {
          whatItMeans:
            'Intermediate consolidation focuses on linking Week 1 parts into cohesive, natural-sounding speech and writing without small structural friction.',
          whenUsed:
            'Self-editing emails, checking spoken clarity in team discussions, and keeping tones appropriate across situations.',
          howItWorks:
            'Run a 4-point mental audit: 1) Clauses separated cleanly (", and/but/so" or period)? 2) Indirect questions keeping statement order ("where the office is")? 3) Uncountables singular ("advice", "feedback")? 4) Stative verbs simple ("prefer", "belong") vs. temporary trends continuous ("is improving")?',
          correctVsIncorrect: [
            { incorrect: 'Could you tell me who did send those helpful feedbacks, I am preferring email.', correct: 'Could you tell me who sent that helpful feedback? I prefer email.', why: 'Subject question ("who sent") skips "did", "feedback" stays singular uncountable, comma splice splits cleanly, and "prefer" stays simple.' },
          ],
          whyMistakesHappen:
            'Under real-time pressure, learners stack rules in one sentence without checking embedded clauses or noun countability.',
          comparisons: [
            {
              relatedConcept: 'Direct Question vs. Embedded Indirect Question',
              differenceSummary: 'Direct questions invert; embedded indirect clauses keep subject before verb.',
              contrastExampleA: 'When does the express bus depart?',
              contrastExampleB: 'Do you happen to know when the express bus departs?',
            },
          ],
          everydayUsageNotes: [
            'Short pauses after connectors ("though,", "so,") give listeners clear breathing room and improve perceived fluency.',
          ],
        },
        grammarFocusSummary:
          'Synthesize Week 1 Intermediate structures across Modules 01, 03, 06, 12, and 15.',
        grammarRules: [
          {
            ruleTitle: 'Four-Point Intermediate Self-Edit',
            pattern: 'Clause boundary | Embedded question order | Uncountable singular | -ing vs -ed',
            explanation: 'Scanning these four targets removes the highest-frequency intermediate slips.',
            examples: ['Do you know why she looks frustrated? (embedded order + -ed emotion)'],
          },
          {
            ruleTitle: 'Temporary vs. Timetable vs. Stative Trio',
            pattern: 'Timetable = Simple | Trend/Temporary = Continuous | Ownership/Preference = Simple',
            explanation: 'Pick aspect by meaning rather than guessing.',
            examples: ['The ferry leaves at six, so I am packing early because I prefer calm mornings.'],
          },
        ],
        vocabularyList: [
          { id: 'd07_i_v1', word: 'consolidate', partOfSpeech: 'verb', pronunciationGuide: '/kənˈsɒlɪdeɪt/', meaning: 'to combine separate things into a stronger, unified whole', example: 'Day 7 helps consolidate everything from Week 1.', collocation: 'consolidate skills' },
          { id: 'd07_i_v2', word: 'friction', partOfSpeech: 'noun', pronunciationGuide: '/ˈfrɪkʃən/', meaning: 'small awkwardness or difficulty that slows communication', example: 'Polite indirect questions reduce social friction.', collocation: 'reduce friction' },
          { id: 'd07_i_v3', word: 'adaptable', partOfSpeech: 'adjective', pronunciationGuide: '/əˈdæptəbəl/', meaning: 'able to adjust comfortably to different situations', example: 'An adaptable speaker shifts tone smoothly.', collocation: 'stay adaptable' },
          { id: 'd07_i_v4', word: 'cohesive', partOfSpeech: 'adjective', meaning: 'forming a clear, logical connected whole', example: 'Conjunctions make short paragraphs feel cohesive.', collocation: 'cohesive paragraph' },
          { id: 'd07_i_v5', word: 'milestone', partOfSpeech: 'noun', pronunciationGuide: '/ˈmaɪlstoʊn/', meaning: 'an important stage or point of achievement', example: 'Finishing Week 1 marks your first big milestone.', collocation: 'reach a milestone' },
          { id: 'd07_i_v6', word: 'clarification', partOfSpeech: 'noun', meaning: 'an explanation that makes something easier to understand', example: 'Thanks for the quick clarification on Friday’s timetable.', collocation: 'quick clarification' },
        ],
        usefulPhrases: [
          { id: 'd07_i_p1', phrase: 'Just to double-check...', meaning: 'Polite opener before confirming a fact or time', whenToUse: 'Preventing schedule mix-ups', example: 'Just to double-check, our session starts at nine, doesn’t it?' },
          { id: 'd07_i_p2', phrase: 'What stands out most is...', meaning: 'Focus attention clearly on the top observation', whenToUse: 'Reviewing a place, experience, or week of study', example: 'What stands out most this week is how natural short chunks feel.' },
          { id: 'd07_i_p3', phrase: 'Overall, things are coming along nicely.', meaning: 'Warm progress summary', whenToUse: 'Reporting how a course or project is going', example: 'Busy mornings lately, though overall things are coming along nicely.' },
        ],
        dialogue: {
          title: 'Week 1 Progress Check-In',
          setting: 'Two study partners swap notes after completing Week 1.',
          lines: [
            { speaker: 'Rami', text: 'Hey Nadia! How is the 30-day programme coming along so far?' },
            { speaker: 'Nadia', text: "Honestly, things are coming along nicely. What stands out most is noticing stative verbs automatically instead of guessing." },
            { speaker: 'Rami', text: 'Same here! I used to ask "Where does the office is?", and now indirect questions come out smoothly.' },
            { speaker: 'Nadia', text: "Just to double-check, we're meeting on Tuesday to catch up, aren't we?" },
            { speaker: 'Rami', text: 'Yes, at the cozy stone café across from the station—no rush if your bus runs late!' },
          ],
        },
        speakingActivity: {
          title: '60-Second Intermediate Week 1 Summary',
          instruction: 'Speak calmly connecting your ideas with "though", "so", and one question tag.',
          targetPhrase: "I'm gradually feeling more confident in English, though I still double-check indirect questions—practice really helps, doesn't it?",
          followUpPrompt: 'Record 3 connected sentences reviewing what improved most for you in Week 1 and one temporary goal for next week.',
          sampleResponse: "My speaking rhythm is steadily improving these days, though I still pause before uncountable nouns. What stands out most is how friendly phrases reduce friction.",
          pronunciationTip: 'Keep "-ed" endings distinct on adjectives ("exhausted", "relaxed") vs. "-ing" forms.',
        },
        listeningActivity: {
          title: 'Tutor Feedback Recap After Week 1',
          speakerContext: 'Listen to an instructor summarizing three common Week 1 breakthroughs.',
          scriptLines: [
            { speaker: 'Tutor', text: 'Reaching Day 7 is a real milestone. Across hundreds of learners, three habits turn stiff English into natural conversation within one week.' },
            { speaker: 'Tutor', text: 'First, replacing blunt direct questions with calm indirect openings ("Do you happen to know..."). Second, checking that nouns like "feedback" and "advice" stay singular. Third, knowing when Present Continuous shows temporary change—like saying "My listening is gradually getting sharper."' },
          ],
          questions: [
            { id: 'd07_i_l1', focus: 'main_idea', question: 'What three habits transform English in Week 1 according to the tutor?', options: ['Indirect questions, singular uncountables, and continuous trends', 'Memorizing rare legal terms only', 'Dropping all connectors', 'Using passive voice in greetings'], correctIndex: 0, explanation: 'The tutor highlights indirect openings, singular feedback/advice, and Present Continuous for temporary progress.' },
            { id: 'd07_i_l2', focus: 'detail', question: 'Which phrase exemplifies continuous progress in the talk?', options: ['My listening got yesterday', 'My listening is gradually getting sharper', 'My listening belongs to me', 'Does my listening is sharp'], correctIndex: 1, explanation: 'She quotes "My listening is gradually getting sharper."' },
            { id: 'd07_i_l3', focus: 'vocabulary', question: 'What does "milestone" mean here?', options: ['A physical road hazard', 'A meaningful achievement checkpoint', 'A long grammar quiz', 'A type of dictionary'], correctIndex: 1, explanation: 'Day 7 serves as a milestone marking one week of completed progress.' },
          ],
        },
        readingPassage: {
          title: 'From Isolated Rules to Natural Flow',
          textType: 'Learning Reflection',
          paragraphs: [
            'Grammar rules often feel clear individually yet slip away the moment a real conversation moves quickly. Consolidation bridges that gap by testing rules together—noticing whether a question needs "do", whether a description stacks adjectives smoothly, and whether a response respects tone.',
            'Even native-like clarity relies less on rare vocabulary than on clean basics: solid word order, accurate small words ("a", "the", "to"), and natural everyday expressions that put listeners at ease.',
          ],
        },
        readingQuestions: [
          { id: 'd07_i_r1', focus: 'main_idea', question: 'Why does mixed consolidation matter after learning separate topics?', options: ['Real conversation requires combining rules simultaneously', 'Individual rules become wrong on Day 7', 'Readers must skip basic words', 'Only rare idioms create fluency'], correctIndex: 0, explanation: 'Paragraph 1 notes consolidation helps rules hold together when real conversation moves fast.' },
          { id: 'd07_i_r2', focus: 'detail', question: 'What underpins clear communication according to Paragraph 2?', options: ['Clean basics, accurate small words, and warm expressions', 'Long complicated paragraphs', 'Rare literary adjectives only', 'Avoiding questions'], correctIndex: 0, explanation: 'Paragraph 2 credits word order, small accuracy words, and natural everyday chunks.' },
          { id: 'd07_i_r3', focus: 'inference', question: 'Why does the author mention "small words" like "a" and "to"?', options: ['Tiny function words hold clarity together disproportionately', 'They are the longest words in English', 'They are optional in speech', 'They never appear in dialogues'], correctIndex: 0, explanation: 'Accuracy on high-frequency little words prevents friction in everyday exchanges.' },
        ],
        writingActivity: {
          title: 'Write Your Week 1 Self-Reflection & Check-In',
          activityType: 'journal',
          instruction: 'Write a 5–6 sentence journal reflection describing: where you are from/based, how your daily English routine works, one skill that is gradually improving, and one indirect question for a study partner.',
          starterTemplate: "Reaching Day 7 feels great—originally I..., though right now...\nUsually I..., and these days my ... is gradually...\nBy the way, could you tell me how...?",
          targetWordCount: '70–105 words',
          checklist: [
            'Are all independent clauses properly joined or punctuated (zero comma splices)?',
            'Did indirect questions keep statement word order?',
            'Did uncountable nouns stay singular and stative verbs stay simple?',
          ],
          sampleResponse: "Reaching Day 7 feels encouraging! I'm originally from Guadalajara, though I'm based in Austin these days, and I stick to a short morning routine before my shift starts at nine. Usually I read short articles over coffee, and right now I'm noticing my sentence order is gradually getting smoother. I know helpful feedback matters, so I'm staying consistent. By the way, could you tell me which section you enjoyed most in Week 1?",
        },
        guidedPractice: [
          { id: 'd07_i_gp1', instruction: 'Fix four Week 1 errors in one sentence', prompt: 'Could you tell me where does she buys those wonderful advices, I am wanting some too.', modelAnswer: 'Could you tell me where she gets that wonderful advice? I want some too.' },
          { id: 'd07_i_gp2', instruction: 'Match the question tag', prompt: 'Things are coming along nicely, ___?', modelAnswer: "aren't they?" },
        ],
        interactiveExercises: [
          { id: 'd07_i_ex1', type: 'sentence_correction', prompt: 'Fix multiple Week 1 slips: "Do you know who did organize yesterday’s workshop, I felt exhausting after it."', correctAnswer: 'Do you know who organized yesterday’s workshop? I felt exhausted after it.', acceptableAnswers: ['Do you know who organized yesterday’s workshop, because I felt exhausted after it?'], hint: 'Subject question skips "did", fix the comma splice, and use "-ed" for human feeling.', explanation: 'Combines Subject Question order, sentence boundary, and -ed participle adjective.' },
          { id: 'd07_i_ex2', type: 'multiple_choice', prompt: 'Which option combines natural OSASCOMP order and accurate countability?', options: ['He shared useful informations about a leather small bag.', 'He shared useful information about a small brown leather bag.', 'He shared informations useful about a brown small leather bag.', 'He is knowing useful information about a leather bag.'], correctAnswer: 'He shared useful information about a small brown leather bag.', hint: 'Singular "information" + Size -> Color -> Material.', explanation: 'Respects uncountable "information" and clean adjective order.' },
          { id: 'd07_i_ex3', type: 'fill_in_blank', prompt: 'Add the matching tag: "Everyone appreciated the clear clarification, ___ they?"', correctAnswer: "didn't", acceptableAnswers: ['did not'], hint: 'Past simple positive verb -> negative past tag.', explanation: 'Pronoun "they" pairs with negative "didn’t" for "Everyone + appreciated".' },
          { id: 'd07_i_ex4', type: 'reorder_words', prompt: 'Build a clean indirect question:', correctAnswer: 'Do you happen to know when the train leaves?', acceptableAnswers: ['Do you happen to know when the train leaves'], hint: 'Embed "the train leaves" in statement order.', explanation: 'Indirect timetable question keeps statement order and Present Simple.' },
          {
            id: 'd07_i_ex5',
            type: 'matching',
            prompt: 'Match each Week 1 error with its exact correction rule:',
            matchingPairs: [
              { left: '"two advices"', right: 'Use singular "advice" or "two pieces of advice"' },
              { left: '"where is it?" inside "Do you know..."', right: 'Keep "where it is" in statement order' },
              { left: '"I am knowing"', right: 'Keep stative verbs in simple form' },
              { left: '"I felt boring"', right: 'Use -ed ("bored") for personal feeling' },
            ],
            hint: 'Recall the four core Week 1 principles.',
            explanation: 'Spotting error patterns builds fast self-correction habits.',
          },
        ],
        dailyQuiz: [
          { id: 'd07_int_q1', question: 'Choose the cleanest sentence:', options: ["I'm based in Lyon, and I'm looking forward to meet your team.", "I'm based in Lyon, and I'm looking forward to meeting your team.", "I'm based in Lyon, I look forward to meeting your team.", 'Originally in Lyon, my team specializes in UX.'], correctIndex: 1, explanation: 'Uses proper connector + "look forward to + -ing".' },
          { id: 'd07_int_q2', question: 'Which question is an accurate indirect Subject Question?', options: ['Could you tell me who did leave this umbrella?', 'Could you tell me who left this umbrella?', 'Could you tell me did who leave this umbrella?', 'Could you tell me who was leave this umbrella?'], correctIndex: 1, explanation: 'Subject "who" keeps active verb "left" directly without "did".' },
          { id: 'd07_int_q3', question: 'Complete accurately: "Our neighborhood café ___ steadily ___ busier these days."', options: ['is / getting', 'does / getting', 'is / belong', 'are / get'], correctIndex: 0, explanation: 'Changing current trends take "is steadily getting".' },
          { id: 'd07_int_q4', question: 'Identify the sentence with accurate -ing / -ed usage:', options: ['The crowded bus was frustrating, so commuters looked exhausted.', 'The crowded bus was frustrated, so commuters looked exhausting.', 'The crowded bus felt exhausting, so commuters were frustrating.', 'Commuters were boring by the delaying bus.'], correctIndex: 0, explanation: 'The bus caused frustration (-ing); commuters felt exhaustion (-ed).' },
          { id: 'd07_int_q5', question: 'What does "No rush—keep me posted" mean?', options: ['Reply immediately within 60 seconds', 'Take your time and update me later', 'Cancel the plan forever', 'Only speak in person'], correctIndex: 1, explanation: 'Combines removing urgency with asking for updates.' },
        ],
        commonMistakes: [
          { incorrect: 'Do you know what time does our Week 2 start?', correct: 'Do you know what time Week 2 starts?', why: 'Drop "does" in embedded indirect questions.' },
          { incorrect: 'I am having three years of experiences in sales.', correct: 'I have three years of experience in sales.', why: 'Possession ("have") and career background ("experience") stay simple and uncountable.' },
        ],
        revisionSummary: 'Week 1 Intermediate complete! You consolidated compound clauses, indirect/subject questions, uncountable nouns, OSASCOMP order, -ing/-ed participles, and stative limits.',
        dailyChallenge: {
          title: 'Zero-Slip 60-Second Check-In',
          task: 'Record a 60-second review introducing yourself, describing a changing habit, and asking one polite indirect question without comma splices or stative "-ing" slips.',
          successTip: 'Listen back once specifically checking "a/an", singular "advice/feedback", and "-ing/-ed".',
        },
        completionCriteria: ['Master Week 1 error detection', 'Complete audio & reading tasks', 'Pass 5 exercises', 'Score 70%+ on Week 1 Assessment'],
      },
      Advanced: {
        level: 'Advanced',
        cefrReference: 'C1-C2',
        title: 'Day 07 · Week 1 Synthesis: Register Precision, Inversion & Stylistic Control',
        subtitle: 'Integrated Week 1 C1–C2 audit: modifiers, negative inversion, continuous tact, and concise clauses',
        introduction:
          'Welcome to the Week 1 C1–C2 synthesis. Rather than testing isolated mechanics, today’s review integrates everything from Days 1–6: dangling-modifier repair, compound adjective hyphens, negative inversion, continuous diplomatic framing, and dual-sense countability.',
        learningObjectives: [
          'Diagnose and eliminate dangling modifiers, comma splices, and misplaced hyphens in polished prose.',
          'Shift effortlessly between direct analytical Present Simple and diplomatic Present Continuous.',
          'Use negative-adverb inversion and unambiguous negative-question answers naturally.',
          'Demonstrate Week 1 C1–C2 accuracy on the integrated assessment quiz.',
        ],
        estimatedMinutes: 30,
        mainExplanation: {
          whatItMeans:
            'At C1–C2, accuracy is invisible elegance: every comma, hyphen, auxiliary inversion, and aspect choice steers reader attention cleanly without drawing notice to itself.',
          whenUsed:
            'Professional briefings, thoughtful discussions, editorial writing, and sensitive stakeholder updates.',
          howItWorks:
            'Synthesize Week 1’s precision tools: 1) Align opening participle subjects cleanly. 2) Hyphenate pre-noun compounds ("well-lit"), never "-ly" phrases ("widely known"). 3) Invert after fronted negatives ("Rarely does..."). 4) Frame delicate updates tentatively ("I\'m wondering whether...", Passive Continuous "is being reviewed").',
          correctVsIncorrect: [
            { incorrect: 'Having audited the newly-renovated wing, the acoustics felt noticeably hushed, though seldom residents notice such care.', correct: 'Having audited the newly renovated wing, I found the acoustics remarkably hushed, though seldom do residents notice such care.', why: 'Fixes dangling modifier ("I" after comma), removes hyphen after "-ly" ("newly renovated"), and restores inversion ("seldom do residents").' },
          ],
          whyMistakesHappen:
            'Packing multiple advanced stylistic tools into one sentence creates friction if subject alignment or auxiliary placement slips.',
          comparisons: [
            {
              relatedConcept: 'Concise Appositive + Active Verb vs. Bloated Passive Clutter',
              differenceSummary: 'Active phrasing with a paired appositive communicates credentials faster than stacked "who is/which was" clauses.',
              contrastExampleA: 'Dr. Nair, a municipal planner, now oversees green corridors.',
              contrastExampleB: 'Dr. Nair, who is a planner working in the city, is currently overseeing...',
            },
          ],
          everydayUsageNotes: [
            'Good C1–C2 English rarely feels "heavy"—clear short sentences after a complex opener create crisp, natural cadence.',
          ],
        },
        grammarFocusSummary:
          'Unified Week 1 mastery across Modules 01, 03, 06, 07, 11, 12, 15, 16, 18, and 20.',
        grammarRules: [
          {
            ruleTitle: 'C1–C2 Five-Point Polish Checklist',
            pattern: 'Dangling Modifiers | Compound Hyphens | Inverted Negatives | Stative/Behavior "Being" | Dual Nouns',
            explanation: 'Audit each clause boundary deliberately before finalizing polished copy or talks.',
            examples: ['Trained as a linguist, Leo seldom overlooks subtle tone shifts.'],
          },
          {
            ruleTitle: 'Continuous Passive + Diplomatic Hedge Pairing',
            pattern: "I'm hoping/wondering whether + [clause] + while [item] is being [V3]",
            explanation: 'Maintains courteous tone while reporting active processes accurately.',
            examples: ["I'm wondering whether we could hold Friday's slot while options are being vetted."],
          },
        ],
        vocabularyList: [
          { id: 'd07_a_v1', word: 'synthesis', partOfSpeech: 'noun', pronunciationGuide: '/ˈsɪnθəsɪs/', meaning: 'the combining of separate skills or ideas into one coherent whole', example: 'Day 7 offers a synthesis of register, aspect, and clause control.', collocation: 'clear synthesis' },
          { id: 'd07_a_v2', word: 'unambiguous', partOfSpeech: 'adjective', pronunciationGuide: '/ˌʌnæmˈbɪɡjuəs/', meaning: 'clear and leaving zero doubt about intended meaning', example: 'Adding short verb clauses makes negative replies unambiguous.', collocation: 'unambiguous signal' },
          { id: 'd07_a_v3', word: 'calibrate', partOfSpeech: 'verb', pronunciationGuide: '/ˈkælɪbreɪt/', meaning: 'to adjust tone, wording, or precision carefully to match an audience', example: 'Experienced speakers calibrate formality within seconds.', collocation: 'calibrate tone' },
          { id: 'd07_a_v4', word: 'streamlined', partOfSpeech: 'adjective', meaning: 'designed or revised to run cleanly without extra clutter', example: 'A streamlined intro makes stronger impact than a résumé list.', collocation: 'streamlined prose' },
          { id: 'd07_a_v5', word: 'scrutinize', partOfSpeech: 'verb', pronunciationGuide: '/ˈskruːtənaɪz/', meaning: 'to examine closely and critically for tiny flaws', example: 'Editors scrutinize opening clauses for dangling participles.', collocation: 'closely scrutinize' },
          { id: 'd07_a_v6', word: 'measured', partOfSpeech: 'adjective', meaning: 'carefully considered, calm, and restrained in tone', example: 'Her measured critique prompted honest teamwork rather than pushback.', collocation: 'measured response' },
        ],
        usefulPhrases: [
          { id: 'd07_a_p1', phrase: 'To distill Week 1 into one principle...', meaning: 'Summarize a multi-part topic into its essence', whenToUse: 'Opening reviews or closing discussions', example: 'To distill Week 1 into one principle, clarity beats complexity every time.' },
          { id: 'd07_a_p2', phrase: 'It strikes a chord when...', meaning: 'Resonates naturally and authentically with listeners', whenToUse: 'Evaluating effective communication', example: 'A warm question after a crisp opener always strikes a chord.' },
          { id: 'd07_a_p3', phrase: 'With that caveat in mind...', meaning: 'Keeping one specific limitation or condition clearly noted', whenToUse: 'Moving forward diplomatically after noting a condition', example: 'With that caveat in mind, let’s confirm room 2C for Tuesday.' },
        ],
        dialogue: {
          title: 'Editorial Calibration Review',
          setting: 'Two colleagues polish a partner briefing together.',
          lines: [
            { speaker: 'Iris', text: "I'm wondering whether the opening paragraph sounds slightly abrupt—didn't the client ask for a warmer, measured tone?" },
            { speaker: 'Devon', text: "No, they haven't changed their mind; you're spot-on. Also, 'widely-used' shouldn't carry a hyphen since it ends in -ly." },
            { speaker: 'Iris', text: 'Good catch. And look at line four: "Having reviewed the blueprint, the timeline feels tight." That participle dangles.' },
            { speaker: 'Devon', text: "Exactly—let's anchor it to 'we found the timeline tight.' Seldom does a quick five-minute polish fail to pay off!" },
          ],
        },
        speakingActivity: {
          title: 'Week 1 C1–C2 Spoken Synthesis',
          instruction: 'Deliver two crisp sentences combining an aligned participle, a compound modifier, and measured pacing.',
          targetPhrase: 'Having refined my daily study routine, I now prefer streamlined, well-structured practice that builds unambiguous fluency.',
          followUpPrompt: 'Record a 3-sentence reflection explaining which Week 1 principle most reshaped your speaking or writing.',
          sampleResponse: "To distill Week 1 into one principle, precise small choices shape tone dramatically. Seldom do listeners notice an accurate hyphen or subject alignment consciously, yet clutter always creates friction.",
          pronunciationTip: 'Pause briefly before non-defining clauses and negative inversions so cadence sounds composed.',
        },
        listeningActivity: {
          title: 'Five-Minute Precision Audit',
          speakerContext: 'Listen to an editorial mentor explaining why top communicators edit out clutter.',
          scriptLines: [
            { speaker: 'Mentor', text: 'To distill strong communication into one habit, clarity comes from subtracting noise rather than adding big words.' },
            { speaker: 'Mentor', text: 'Seldom do senior editors rewrite a note simply to make vocabulary fancier. More often, changes are actively being made to align dangling opening phrases, calibrate tone with tentative continuous framing, and strip "-ly" hyphen clutter.' },
            { speaker: 'Mentor', text: 'With those habits in place, a three-sentence update conveys both warmth and authority.' },
          ],
          questions: [
            { id: 'd07_a_l1', focus: 'main_idea', question: 'What do senior editors actually prioritize when polishing prose?', options: ['Subtracting structural noise and aligning clauses cleanly', 'Inserting long Latinate jargon', 'Adding extra hyphens after every adverb', 'Avoiding short sentences'], correctIndex: 0, explanation: 'The mentor states clarity comes from "subtracting noise rather than adding big words."' },
            { id: 'd07_a_l2', focus: 'detail', question: 'Which passive continuous verb appears in the talk?', options: ['Seldom do editors rewrite', 'changes are actively being made', 'clarity comes from', 'conveys both warmth'], correctIndex: 1, explanation: '"Changes are actively being made" uses Present Continuous Passive cleanly.' },
            { id: 'd07_a_l3', focus: 'vocabulary', question: 'What does "measured" mean when describing tone?', options: ['Measured in inches', 'Calm, thoughtful, and balanced', 'Rushed and careless', 'Overly emotional'], correctIndex: 1, explanation: 'A "measured" tone shows poised restraint and careful judgment.' },
          ],
        },
        readingPassage: {
          title: 'Why Precision Serves Warmth',
          textType: 'Editorial Conclusion',
          paragraphs: [
            'Some learners worry that scrutinizing hyphens, subject alignment, or inversion makes speech feel mechanical. In practice, the opposite occurs: once structural habits settle into muscle memory, speakers stop worrying about mechanics and listen far more attentively to the person across from them.',
            'Knowing when a continuous form softens an edge ("I\'m hoping...") or when an unambiguous verb clause resolves confusion ("Actually, yes, I did") protects goodwill—ensuring clarity and warmth reinforce each other.',
          ],
        },
        readingQuestions: [
          { id: 'd07_a_r1', focus: 'main_idea', question: 'How does mastering structural precision improve live conversation?', options: ['Automating accuracy frees attention to engage warmly with listeners', 'It forces people to memorize textbooks while speaking', 'It removes human emotion completely', 'It prevents asking questions'], correctIndex: 0, explanation: 'Paragraph 1 explains automated accuracy lets speakers stop worrying about rules and focus on listeners.' },
          { id: 'd07_a_r2', focus: 'detail', question: 'Why does the author cite "Actually, yes, I did"?', options: ['To show how short verb clauses resolve ambiguous negative questions', 'To criticize Present Simple', 'To demonstrate a comma splice', 'To illustrate a dangling participle'], correctIndex: 0, explanation: 'It resolves potential ambiguity in responses to negative questions cleanly.' },
          { id: 'd07_a_r3', focus: 'inference', question: 'What is the overall relationship between precision and warmth?', options: ['They work against each other', 'They support and strengthen one another', 'Precision only belongs in math', 'Warmth replaces grammar'], correctIndex: 1, explanation: 'Paragraph 2 concludes they "reinforce each other."' },
        ],
        writingActivity: {
          title: 'Week 1 C1–C2 Synthesis Paragraph',
          activityType: 'paragraph',
          instruction: 'Write a cohesive 5–6 sentence analytical reflection on effective everyday communication synthesizing at least THREE Week 1 structures: (1) aligned participle clause or appositive, (2) one properly punctuated compound modifier (plus optional "-ly" check), and (3) one negative inversion OR Continuous Passive clause.',
          starterTemplate: 'To distill strong communication into practice...\nHaving observed..., writers...\nSeldom does...\nWith that insight in mind, my own writing is gradually being...',
          targetWordCount: '85–125 words',
          checklist: [
            'Check opening comma alignment (zero dangling modifiers).',
            'Check hyphens (yes on pre-noun compounds, no on "-ly" adverbs).',
            'Check auxiliary inversion after fronted negatives ("Seldom/Rarely...").',
          ],
          sampleResponse: 'To distill effective communication into one practice, precision and warmth reinforce each other continuously. Having scrutinized my own messages over the past week, I noticed how often well-chosen small words calm potential friction. Seldom does an overly long sentence clarify what a streamlined, widely understood expression handles in half the time. While my older drafts are steadily being refined, I am hoping to carry this measured clarity into every live dialogue ahead.',
        },
        guidedPractice: [
          { id: 'd07_a_gp1', instruction: 'Spot and fix 3 C1–C2 issues simultaneously', prompt: 'Living in Toronto, the newly-opened transit hub is being very crowded, seldom riders complain though.', modelAnswer: 'Living in Toronto, I see the newly opened transit hub getting crowded, though seldom do riders complain.' },
          { id: 'd07_a_gp2', instruction: 'Write an unambiguous negative-question reply', prompt: 'Q: "You aren\'t skipping Day 8, are you?" (Fact: you WILL do Day 8)', modelAnswer: 'Actually, no—I am not skipping it? Wait: Fact = WILL do Day 8 -> "Actually, I am doing Day 8!" / "No, I\'m not skipping it."' },
        ],
        interactiveExercises: [
          { id: 'd07_a_ex1', type: 'sentence_correction', prompt: 'Repair the synthesis sentence: "Having revised the draft, the newly-written policy is updating right now and rarely readers miss the point."', correctAnswer: 'Having revised the draft, we are updating the newly written policy right now, and rarely do readers miss the point.', acceptableAnswers: ['Having revised the draft, we note the newly written policy is being updated right now, and rarely do readers miss the point.'], hint: 'Align "we" after comma, drop hyphen after "newly", fix passive/active update, and invert "rarely do readers".', explanation: 'Tests all four Week 1 C1–C2 precision rules cleanly.' },
          { id: 'd07_a_ex2', type: 'multiple_choice', prompt: 'Identify the sentence with ZERO errors:', options: ['She is being tall today while a widely-read memo is being reviewed.', 'Rarely does a well-planned intro sound mechanical when calibrated calmly.', 'By no means the report is being completed by Tuesday.', 'Having checked the figures, the spreadsheet looked accurate.'], correctAnswer: 'Rarely does a well-planned intro sound mechanical when calibrated calmly.', hint: 'Check inversion, hyphen ("well-planned"), and subject alignment.', explanation: 'Options A ("being tall", "widely-read"), C (no inversion), and D (dangling modifier) each contain clear errors.' },
          { id: 'd07_a_ex3', type: 'fill_in_blank', prompt: 'Complete the negative-question clarification accurately (Fact: you DID read the file): "Didn\'t you read the file? — Yes, I ___."', correctAnswer: 'did', acceptableAnswers: ['did'], hint: 'Match positive fact with "Yes" + past auxiliary.', explanation: 'Explicit short auxiliary confirms affirmative truth cleanly.' },
          { id: 'd07_a_ex4', type: 'reorder_words', prompt: 'Build an inverted synthesis statement:', correctAnswer: 'Seldom does clarity flourish without measured editing.', acceptableAnswers: ['Seldom does clarity flourish without measured editing'], hint: 'Open with "Seldom does clarity...".', explanation: 'Auxiliary "does" inverts cleanly ahead of singular noun "clarity".' },
          {
            id: 'd07_a_ex5',
            type: 'short_writing',
            prompt: 'Write one crisp diplomatic sentence combining "I\'m wondering whether..." and a Present Continuous Passive ("is being...").',
            correctAnswer: "I'm wondering whether we might hold room 4B while the audio booth is being tested.",
            acceptableAnswers: ["I'm wondering whether we could reschedule while the document is being reviewed."],
            hint: 'Keep embedded clause order uninverted and use "is being + V3".',
            explanation: 'Combines tentative hedge with live passive update gracefully.',
          },
        ],
        dailyQuiz: [
          { id: 'd07_adv_q1', question: 'Which opening modifier is grammatically aligned?', options: ['Checking the timetable, the bus had already left.', 'Checking the timetable, I saw the bus had already left.', 'Walking inside, the room felt chilly.', 'Having mailed the form, a receipt arrived late.'], correctIndex: 1, explanation: '"I" is the person checking the timetable right after the comma.' },
          { id: 'd07_adv_q2', question: 'Select the cleanly hyphenated noun phrase:', options: ['a clearly-explained, fast paced lesson', 'a clearly explained, fast-paced lesson', 'a clearly-explained, fast-paced lesson', 'a clear-explained, fastly-paced lesson'], correctIndex: 1, explanation: 'No hyphen after "-ly" ("clearly explained"), YES hyphen in compound "fast-paced" before noun.' },
          { id: 'd07_adv_q3', question: 'Which sentence handles Present Continuous nuance inaccurately?', options: ['Our interns are being unusually thorough today.', 'The briefing deck is currently being formatted.', 'These vintage watches are belonging to my grandfather.', "I'm hoping we can align schedules before noon."], correctIndex: 2, explanation: '"Belong" expresses static ownership and rejects "-ing".' },
          { id: 'd07_adv_q4', question: 'Fix: "Under no circumstances we should compromise clarity."', options: ['Under no circumstances should we compromise clarity.', 'Under no circumstances we must compromise clarity.', 'Under no circumstances did we should compromise clarity.', 'Should under no circumstances we compromise clarity.'], correctIndex: 0, explanation: 'Invert modal "should" before subject "we".' },
          { id: 'd07_adv_q5', question: 'What does "calibrate tone" mean?', options: ['Speak at maximum volume', 'Adjust formality and phrasing carefully for your audience', 'Delete all adjectives', 'Speak only in single-word sentences'], correctIndex: 1, explanation: 'Calibrating tone matches your register accurately to context and listener.' },
        ],
        commonMistakes: [
          { incorrect: 'Seldom I had seen a widely-known mistake.', correct: 'Seldom have I seen a widely known mistake.', why: 'Invert after "Seldom" and drop hyphen after "-ly".' },
          { incorrect: 'Wait—didn\'t you finish? — Yes, I didn\'t.', correct: 'No, I haven\'t finished yet.', why: 'Negative reality always pairs with "No", never "Yes".' },
        ],
        revisionSummary: 'Week 1 Advanced synthesis complete! You integrated dangling-modifier repair, compound hyphenation, negative inversion, continuous tact, and countability accuracy.',
        dailyChallenge: {
          title: 'Executive Edit Challenge',
          task: 'Draft a 3-sentence stakeholder update using zero comma splices, zero "-ly" hyphens, one Present Continuous Passive, and one polite continuous hedge.',
          successTip: 'Read aloud once to ensure the tone sounds warm rather than stiff.',
        },
        completionCriteria: ['Audit Week 1 precision points', 'Complete listening & reading synthesis', 'Finish all 5 interactive drills', 'Score 70%+ on Week 1 C1–C2 Quiz'],
      },
    },
  },

  // =========================================================================
  // DAY 08 — Past Simple & Experiences
  // =========================================================================
  {
    dayNumber: 8,
    dayId: 'day_08',
    weekLabel: 'Week 2 · Building Communication Skills',
    weekTheme: 'Timeframes, Prepositions, Modals & Comparisons',
    levels: {
      Beginner: {
        level: 'Beginner',
        cefrReference: 'A1-A2',
        title: 'Day 08 · Past Simple & Experiences',
        subtitle: 'Talking about yesterday, last week, regular "-ed" verbs, common irregulars, and "didn\'t"',
        introduction:
          'Welcome to Week 2! How do you tell a friend what you did yesterday, last weekend, or on a trip last year? English uses the Past Simple tense. Today you will learn regular "-ed" endings, essential irregular verbs, and how to ask and say "no" in the past.',
        learningObjectives: [
          'Talk about finished past events with clear time words ("yesterday", "last night", "two days ago").',
          'Build regular Past Simple verbs ("walked", "studied", "stopped") and top irregular verbs ("went", "saw", "ate", "had", "was/were").',
          'Form negative sentences and questions in the past using "didn’t + base verb" and "Did + subject + base verb?".',
          'Keep "didn’t" + base verb clean (NEVER "didn’t went").',
        ],
        estimatedMinutes: 20,
        mainExplanation: {
          whatItMeans:
            'Past Simple shows an action that started AND finished in the past at a known or finished time ("yesterday", "last Friday", "in 2022").',
          whenUsed:
            'Sharing weekend stories, explaining what happened at work, or describing childhood memories and trips.',
          howItWorks:
            'Regular verbs add "-ed" ("cooked", "visited"). Irregular verbs change form ("go -> went", "buy -> bought", "be -> was/were"). For questions and negatives with action verbs, use "did / didn’t" + BASE VERB ("Did you enjoy it? I didn’t buy anything"). For "be", use "was / were / wasn’t / weren’t" (no "did").',
          correctVsIncorrect: [
            { incorrect: 'I didn’t went to the market yesterday.', correct: "I didn't go to the market yesterday.", why: 'After "didn’t", always return the main verb to its base form ("go").' },
            { incorrect: 'Did you were tired after work?', correct: 'Were you tired after work?', why: 'Never combine "Did" with "was/were"; put "Was/Were" directly before the subject.' },
          ],
          whyMistakesHappen:
            'Because irregular forms like "went" and "saw" feel strong in memory, learners accidentally keep them inside negatives ("didn’t saw") and questions ("Did you went?").',
          comparisons: [
            {
              relatedConcept: 'Was / Were vs. Did',
              differenceSummary: 'Use Was/Were for past states/places ("I was home"); use Did + base verb for past actions ("I stayed home").',
              contrastExampleA: 'Were they at the café last night?',
              contrastExampleB: 'Did they meet at the café last night?',
            },
          ],
          everydayUsageNotes: [
            'Pronounce "-ed" gently without always making an extra syllable: "walked" sounds like /wɔːkt/ (one beat), "played" /pleɪd/, while only -t/-d endings add "-id" ("wanted", "needed").',
          ],
        },
        grammarFocusSummary:
          'Practice Module 12 Past Simple alongside Regular & Irregular Verbs (Module 05).',
        grammarRules: [
          {
            ruleTitle: 'One Rule Saves Thousands of Mistakes',
            pattern: 'Affirmative: V2 (went, cooked) | Negative: didn’t + V1 (go, cook) | Question: Did + S + V1?',
            explanation: '"Did/didn’t" already carries past time, so the main verb stays in base form V1.',
            examples: ['She bought fruit. -> Did she buy fruit? -> She didn’t buy bread.'],
          },
          {
            ruleTitle: 'Regular "-ed" Spelling',
            pattern: 'live -> lived (+d) | try -> tried (y -> ied) | plan -> planned (double consonant)',
            explanation: 'Watch consonant + y changes ("study -> studied") vs. vowel + y ("stay -> stayed").',
            examples: ['carried', 'stopped', 'enjoyed'],
          },
        ],
        vocabularyList: [
          { id: 'd08_b_v1', word: 'yesterday', partOfSpeech: 'adverb / noun', pronunciationGuide: '/ˈjestərdeɪ/', meaning: 'the day before today', example: 'We visited my aunt yesterday afternoon.', collocation: 'yesterday evening' },
          { id: 'd08_b_v2', word: 'last weekend', partOfSpeech: 'time phrase', meaning: 'the Saturday and Sunday just before this week', example: 'What did you do last weekend?', collocation: 'last weekend' },
          { id: 'd08_b_v3', word: 'ago', partOfSpeech: 'adverb', pronunciationGuide: '/əˈɡoʊ/', meaning: 'back in past time from now', example: 'The train left ten minutes ago.', collocation: 'two days ago' },
          { id: 'd08_b_v4', word: 'trip', partOfSpeech: 'noun', pronunciationGuide: '/trɪp/', meaning: 'a journey to visit a place and return', example: 'Our family took a short trip to the lake.', collocation: 'take a trip' },
          { id: 'd08_b_v5', word: 'enjoy', partOfSpeech: 'verb', pronunciationGuide: '/ɪnˈdʒɔɪ/', meaning: 'to feel happy doing or experiencing something', example: 'Did you enjoy the outdoor concert?', collocation: 'really enjoyed' },
          { id: 'd08_b_v6', word: 'miss', partOfSpeech: 'verb', pronunciationGuide: '/mɪs/', meaning: 'to arrive too late for a bus/train, or feel sad without someone', example: 'I missed the early bus, so I walked.', collocation: 'missed the bus' },
        ],
        usefulPhrases: [
          { id: 'd08_b_p1', phrase: 'How was your weekend?', meaning: 'Warm Monday greeting asking about Saturday/Sunday', whenToUse: 'Chatting with coworkers, neighbors, or friends', example: 'Morning, Leo! How was your weekend?' },
          { id: 'd08_b_p2', phrase: 'I had a great time!', meaning: 'Natural way to say you really enjoyed an event or trip', whenToUse: 'Describing a party, dinner, or outing', example: 'Thanks for inviting us—we had a great time!' },
          { id: 'd08_b_p3', phrase: 'Nothing special, just...', meaning: 'Modest casual reply when your weekend was quiet', whenToUse: 'Answering "What did you do?" casually', example: 'Nothing special, just cooked soup and watched a film.' },
        ],
        dialogue: {
          title: 'Monday Morning Weekend Catch-Up',
          setting: 'Two coworkers chat while making coffee Monday morning.',
          lines: [
            { speaker: 'Sara', text: 'Good morning, Dan! How was your weekend?' },
            { speaker: 'Dan', text: "It was lovely, thanks! On Saturday my family went to the botanical garden and ate lunch outside." },
            { speaker: 'Sara', text: 'Oh, nice! Did it rain at all?' },
            { speaker: 'Dan', text: "No, it didn't rain—the weather stayed sunny all afternoon! What did you do?" },
            { speaker: 'Sara', text: 'I stayed home on Saturday, cleaned my desk, and read half a novel.' },
          ],
        },
        speakingActivity: {
          title: 'Tell a Short 3-Sentence Past Story',
          instruction: 'Speak smoothly using clear past verbs ("went", "cooked", "watched", "was").',
          targetPhrase: 'Yesterday evening I cooked dinner at home, called my parents, and watched a short film.',
          followUpPrompt: 'Answer aloud: What did you do yesterday evening, and what was one thing you didn’t do?',
          sampleResponse: "Last night I walked in the park and bought groceries. I didn't stay up late because I was tired.",
          pronunciationTip: 'Keep "cooked" and "watched" one crisp beat (/kʊkt/, /wɒtʃt/) without saying "cook-ed".',
        },
        listeningActivity: {
          title: 'Elena’s Day Trip to the Coast',
          speakerContext: 'Listen to Elena sharing a short Sunday memory.',
          scriptLines: [
            { speaker: 'Elena', text: 'Last Sunday, my friend Nadia and I took a morning train to a small fishing town two hours away.' },
            { speaker: 'Elena', text: 'We walked along the pier, bought fresh grilled fish for lunch, and took lots of photos near the lighthouse.' },
            { speaker: 'Elena', text: "We didn't swim because the ocean water was too cold, though we still had a wonderful time and caught the six-o'clock train back." },
          ],
          questions: [
            { id: 'd08_b_l1', focus: 'main_idea', question: 'How did Elena and Nadia travel to the coast?', options: ['By car', 'By morning train', 'By bicycle', 'By ferry'], correctIndex: 1, explanation: 'Elena begins: "...my friend Nadia and I took a morning train to a small fishing town."' },
            { id: 'd08_b_l2', focus: 'detail', question: 'Why didn’t they swim?', options: ['The beach was closed', 'It rained heavily', 'The ocean water was too cold', 'They forgot their towels'], correctIndex: 2, explanation: 'She says "We didn’t swim because the ocean water was too cold."' },
            { id: 'd08_b_l3', focus: 'vocabulary', question: 'What is the past tense of "catch" heard at the end?', options: ['catched', 'caught', 'catching', 'cought'], correctIndex: 1, explanation: 'Elena says they "caught the six-o\'clock train back."' },
          ],
        },
        readingPassage: {
          title: 'A Busy Saturday in Three Photos',
          textType: 'Short Journal Entry',
          paragraphs: [
            'Two days ago, my cousin Omar visited our city for the first time. In the morning, we met at Central Station and walked through the old book district. Omar found two rare history books and smiled all morning.',
            'At two o’clock, we stopped at a tiny noodle shop because both of us were starving. We didn’t visit the museum until four, yet we saw almost every gallery before closing time.',
          ],
        },
        readingQuestions: [
          { id: 'd08_b_r1', focus: 'main_idea', question: 'What did the writer do two days ago?', options: ['Moved to a new apartment', 'Showed his visiting cousin Omar around the city', 'Studied alone at home', 'Missed his train at the station'], correctIndex: 1, explanation: 'Both paragraphs describe walking around town, dining, and visiting a museum with Omar.' },
          { id: 'd08_b_r2', focus: 'detail', question: 'When did they visit the museum?', options: ['At eight in the morning', 'At two o’clock', 'At four o’clock', 'After closing time'], correctIndex: 2, explanation: 'Paragraph 2 states: "We didn’t visit the museum until four..."' },
          { id: 'd08_b_r3', focus: 'vocabulary_in_context', question: 'What does "starving" mean in Paragraph 2?', options: ['Sleepy', 'Very hungry', 'Very cold', 'Angry'], correctIndex: 1, explanation: 'Stopping at a noodle shop because they were "starving" means extremely hungry.' },
        ],
        writingActivity: {
          title: 'Write a 4–5 Sentence Weekend Diary Note',
          activityType: 'journal',
          instruction: 'Write about a real or imagined day in the past (yesterday or last weekend). Include at least two irregular verbs ("went", "saw", "had", "ate", "bought") and one negative past sentence with "didn’t".',
          starterTemplate: 'Last weekend, I ...\nIn the morning, I ... and ...\nI didn’t ..., because ...\nOverall, I had ...',
          targetWordCount: '40–65 words',
          checklist: [
            'Did verbs stay in base form after "didn’t"?',
            'Did you use "was / were" (not "did") for states/locations?',
            'Did you include a clear finished time phrase ("yesterday", "last Saturday", "ago")?',
          ],
          sampleResponse: "Last Saturday, I woke up early and went to the morning market with my sister. We bought fresh apples, bread, and flowers, then ate warm soup at home. We didn't watch TV because the afternoon was so sunny. Instead, we walked through the park and had a lovely time.",
        },
        guidedPractice: [
          { id: 'd08_b_gp1', instruction: 'Convert to Past Simple negative', prompt: 'She bought a new notebook yesterday.', modelAnswer: "She didn't buy a new notebook yesterday." },
          { id: 'd08_b_gp2', instruction: 'Write Past Simple question', prompt: 'they / arrive / on time?', modelAnswer: 'Did they arrive on time?' },
        ],
        interactiveExercises: [
          { id: 'd08_b_ex1', type: 'multiple_choice', prompt: 'Choose the accurate Past Simple negative:', options: ["I didn't saw him at the station.", "I didn't see him at the station.", "I wasn't see him at the station.", "I not saw him at the station."], correctAnswer: "I didn't see him at the station.", hint: 'Always pair "didn’t" with base verb V1 ("see").', explanation: 'Helper "didn’t" marks the past tense; main verb stays in base form.' },
          { id: 'd08_b_ex2', type: 'fill_in_blank', prompt: 'Complete with the past form of "study" and "go": "Yesterday Nadia ___ for an hour and then ___ for a walk."', correctAnswer: 'studied, went', acceptableAnswers: ['studied,went', 'studied and went'], hint: 'Change consonant+y in "study -> studied"; irregular "go -> went".', explanation: 'Regular "-ied" and high-frequency irregular "went".' },
          { id: 'd08_b_ex3', type: 'sentence_correction', prompt: 'Fix the question: "Did you were at home last night?"', correctAnswer: 'Were you at home last night?', acceptableAnswers: ['Were you at home last night'], hint: 'Drop "Did" and put "Were" at the start.', explanation: 'Never pair "Did" with "was/were".' },
          { id: 'd08_b_ex4', type: 'reorder_words', prompt: 'Form a past time sentence:', correctAnswer: 'The train arrived ten minutes ago.', acceptableAnswers: ['The train arrived ten minutes ago'], hint: 'Place "ago" at the very end after "ten minutes".', explanation: '"[Duration] + ago" always goes after the quantity of time.' },
          {
            id: 'd08_b_ex5',
            type: 'matching',
            prompt: 'Match each base verb to its irregular Past Simple form:',
            matchingPairs: [
              { left: 'buy', right: 'bought' },
              { left: 'catch', right: 'caught' },
              { left: 'eat', right: 'ate' },
              { left: 'take', right: 'took' },
            ],
            hint: 'Recall high-frequency everyday irregulars.',
            explanation: 'Automating top irregular V2 forms boosts storytelling speed.',
          },
        ],
        dailyQuiz: [
          { id: 'd08_beg_q1', question: 'Complete: "We ___ a fantastic trip to the mountains last autumn."', options: ['take', 'taked', 'took', 'taken'], correctIndex: 2, explanation: 'Irregular Past Simple of "take" is "took".' },
          { id: 'd08_beg_q2', question: 'Which question is grammatically correct?', options: ['Did he liked the soup?', 'Did he like the soup?', 'Liked he the soup?', 'Does he liked the soup yesterday?'], correctIndex: 1, explanation: '"Did" + subject + base verb ("like").' },
          { id: 'd08_beg_q3', question: 'Choose the right time word: "She graduated three years ___."', options: ['last', 'yesterday', 'ago', 'before'], correctIndex: 2, explanation: 'Use "ago" after a duration ("three years ago").' },
          { id: 'd08_beg_q4', question: 'Complete: "Why ___ Maya absent yesterday?"', options: ['did', 'were', 'was', 'is'], correctIndex: 2, explanation: 'Singular subject "Maya" takes "was" (no "did" with adjectives).' },
          { id: 'd08_beg_q5', question: 'Which reply sounds natural for "How was your weekend?"', options: ['Yes, I do!', 'It was relaxing—thanks!', 'I am going yesterday.', "No, she doesn't."], correctIndex: 1, explanation: 'Describe how the weekend felt using past "was".' },
        ],
        commonMistakes: [
          { incorrect: 'I buyed bread two hours before.', correct: 'I bought bread two hours ago.', why: '"Buy -> bought" is irregular, and time distance uses "ago", not "before".' },
          { incorrect: "Did they went home?", correct: 'Did they go home?', why: 'Never put V2 after "Did".' },
        ],
        revisionSummary: 'Today you learned Past Simple regular "-ed" rules, essential irregulars ("went", "bought", "caught", "ate"), "was/were" vs. "did/didn’t", and "ago".',
        dailyChallenge: {
          title: 'Yesterday in 4 Clean Sentences',
          task: 'Tell aloud 3 things you did yesterday (using different verbs) and 1 thing you didn’t do.',
          successTip: 'Double-check every verb after "didn’t" returns to base V1.',
        },
        completionCriteria: ['Master regular/irregular Past Simple & did/was split', 'Complete audio & reading checks', 'Finish 5 exercises', 'Score 70%+ on Quiz'],
      },
      Intermediate: {
        level: 'Intermediate',
        cefrReference: 'B1-B2',
        title: 'Day 08 · Narrative Flow: Past Simple, Past Continuous & "Used To"',
        subtitle: 'Weaving main events ("arrived") with background scenes ("was raining") and past habits ("used to")',
        introduction:
          'Storytelling becomes engaging when you don’t just list events ("I left. It rained. I saw Tom."). Intermediate speakers layer background actions (Past Continuous), sudden interrupting events (Past Simple), and discontinued past habits ("used to").',
        learningObjectives: [
          'Combine Past Continuous (background scene) and Past Simple (main interrupting action) using "when" and "while".',
          'Use "used to + base verb" cleanly for discontinued past habits vs. one-time past events.',
          'Recall trickier irregular past verbs cleanly ("lent", "laid", "chose", "taught", "forgot").',
          'Sequence events cleanly with "meanwhile", "suddenly", "afterward", and "eventually".',
        ],
        estimatedMinutes: 22,
        mainExplanation: {
          whatItMeans:
            'Past Simple moves a story forward step by step ("opened", "answered", "left"). Past Continuous paints what was already underway around that moment ("was cooking", "were chatting"). "Used to" marks old routines that stopped.',
          whenUsed:
            'Recounting travel mishaps, explaining how a problem happened at work, or reminiscing about childhood/former jobs.',
          howItWorks:
            'Scene + Interruption: "While I was walking to the bus stop, I ran into my old classmate." Past Habit (no longer true): "I used to commute two hours, though now I work remotely." Note: In questions/negatives, drop "-d": "Did you use to...?" / "I didn’t use to..."',
          correctVsIncorrect: [
            { incorrect: 'I was knowing him since school and used to lived in Rome.', correct: 'I knew him from school, and I used to live in Rome.', why: 'Stative "know" avoids continuous "-ing", and "used to" always takes base verb V1 ("live").' },
            { incorrect: 'I used to went to Madrid once in 2019.', correct: 'I went to Madrid once in 2019.', why: 'One-time past events take Past Simple ("went"), never "used to" (reserved for repeated past habits/states).' },
          ],
          whyMistakesHappen:
            'Learners sometimes use "used to" for single events ("I used to visit Paris once") or forget to drop "-d" inside "didn’t use to".',
          comparisons: [
            {
              relatedConcept: 'Past Simple vs. Used To',
              differenceSummary: 'Past Simple works for both single events and repeated habits; "used to" specifically emphasizes that a past habit or state is NO LONGER true today.',
              contrastExampleA: 'We went to the shore last July. (single trip)',
              contrastExampleB: 'We used to spend every July by the shore when I was young. (former habit)',
            },
          ],
          everydayUsageNotes: [
            'Pair "while" with the longer background action ("While we were waiting...") and "when" with either clause ("When the bell rang, everyone stood up").',
          ],
        },
        grammarFocusSummary:
          'Integrate Past Simple & Past Continuous (Module 12) with Used To (Module 14) and Time Clauses.',
        grammarRules: [
          {
            ruleTitle: 'Interrupted Action Pattern',
            pattern: 'While + Past Continuous, + Past Simple | Past Continuous + when + Past Simple',
            explanation: 'Show a longer ongoing action crossed by a shorter completed event.',
            examples: ['She was carrying hot tea when the phone rang.'],
          },
          {
            ruleTitle: 'Used To Forms',
            pattern: 'used to + V1 | didn’t use to + V1 | Did + S + use to + V1?',
            explanation: 'Never use "used to" for present habits ("Usually I..." not "I use to...").',
            examples: ["I didn't use to enjoy spicy food, yet now I love it."],
          },
        ],
        vocabularyList: [
          { id: 'd08_i_v1', word: 'run into someone', partOfSpeech: 'phrasal verb', meaning: 'to meet someone unexpectedly by chance', example: 'I ran into an old classmate while boarding the tram.', collocation: 'ran into an old friend' },
          { id: 'd08_i_v2', word: 'turn out', partOfSpeech: 'phrasal verb', meaning: 'to end up happening in a particular unexpected way', example: 'The rainy hike turned out to be the best day of our trip.', collocation: 'turned out well' },
          { id: 'd08_i_v3', word: 'mishap', partOfSpeech: 'noun', pronunciationGuide: '/ˈmɪshæp/', meaning: 'a minor unlucky accident or mix-up', example: 'Despite one luggage mishap, our trip went smoothly.', collocation: 'minor mishap' },
          { id: 'd08_i_v4', word: 'meanwhile', partOfSpeech: 'adverb', pronunciationGuide: '/ˈmiːnwaɪl/', meaning: 'at the same time while another thing was happening', example: 'I checked in at reception; meanwhile, my partner parked the car.', collocation: 'meanwhile, at home' },
          { id: 'd08_i_v5', word: 'eventually', partOfSpeech: 'adverb', pronunciationGuide: '/ɪˈventʃuəli/', meaning: 'finally, after a long wait or series of difficulties', example: 'After forty minutes on hold, support eventually answered.', collocation: 'eventually arrived' },
          { id: 'd08_i_v6', word: 'reminisce', partOfSpeech: 'verb', pronunciationGuide: '/ˌremɪˈnɪs/', meaning: 'to talk happily about past memories', example: 'Over dinner, we reminisced about college projects.', collocation: 'reminisce about' },
        ],
        usefulPhrases: [
          { id: 'd08_i_p1', phrase: 'Believe it or not...', meaning: 'Natural story hook introducing a surprising true detail', whenToUse: 'Telling a funny or unexpected past incident', example: 'Believe it or not, my umbrella blew inside out twice!' },
          { id: 'd08_i_p2', phrase: 'Out of the blue...', meaning: 'Completely unexpectedly, without warning', whenToUse: 'Describing surprise calls, rain, or chance meetings', example: 'We hadn’t spoken in years, and out of the blue she texted me.' },
          { id: 'd08_i_p3', phrase: 'At the time, I didn’t realize...', meaning: 'Connect past viewpoint to present hindsight', whenToUse: 'Reflecting thoughtfully on an experience', example: 'At the time, I didn’t realize we had boarded the express train.' },
        ],
        dialogue: {
          title: 'An Unexpected Reunion on a Rainy Commute',
          setting: 'Two friends swap stories over lunch.',
          lines: [
            { speaker: 'Ben', text: "How did your conference trip go? Any travel mishaps?" },
            { speaker: 'Maya', text: "Actually, yes! While I was rushing through Terminal 2 with coffee in hand, I literally ran into my old university roommate out of the blue." },
            { speaker: 'Ben', text: "No way! Didn't she use to live in Montreal?" },
            { speaker: 'Maya', text: "She did, though she moved back last spring. At the time I thought I'd miss my gate, yet everything turned out great and we caught up on the flight!" },
          ],
        },
        speakingActivity: {
          title: 'Layered Story Opener Aloud',
          instruction: 'Contrast the continuous background pitch smoothly against the crisp Past Simple interruption.',
          targetPhrase: 'While I was waiting for the delayed ferry, an old coworker walked up out of the blue.',
          followUpPrompt: 'Share a 3-sentence memory using one "While I was...", one Past Simple surprise, and one "used to" contrast.',
          sampleResponse: "I used to hate public speaking, though during a small team meeting while my notes were loading, I shared a quick story off the cuff—and it turned out wonderfully.",
          pronunciationTip: 'Notice "used to" blends smoothly as /ˈjuːstə/ (voiceless /s/, no /z/).',
        },
        listeningActivity: {
          title: 'The Power-Outage Team Dinner',
          speakerContext: 'Listen to Tariq telling how an evening problem turned into a great memory.',
          scriptLines: [
            { speaker: 'Tariq', text: 'Two winters ago, our neighborhood had a sudden power outage right while my roommates and I were cooking dinner.' },
            { speaker: 'Tariq', text: "At first everyone felt annoyed because the oven stopped halfway through. Meanwhile, our neighbor knocked on the door carrying two flashlights and a portable camp stove." },
            { speaker: 'Tariq', text: 'We didn’t use to talk much with people on our floor before that night, yet we eventually ate soup together by candlelight and laughed for two hours. Believe it or not, that mishap turned out to be the friendliest evening all year!' },
          ],
          questions: [
            { id: 'd08_i_l1', focus: 'main_idea', question: 'What happened during the winter dinner?', options: ['A power outage led neighbors to cook and eat together warmly', 'A fire destroyed the kitchen completely', 'Everyone went to sleep angry and hungry', 'The neighbor complained about noise'], correctIndex: 0, explanation: 'A neighbor brought flashlights and a camp stove, turning the mishap into a warm floor gathering.' },
            { id: 'd08_i_l2', focus: 'detail', question: 'What changed after that night?', options: ['Tariq moved away immediately', 'They began talking more with neighbors they previously barely knew', 'They bought five ovens', 'They stopped cooking dinner'], correctIndex: 1, explanation: 'Tariq notes "We didn’t use to talk much with people on our floor before that night."' },
            { id: 'd08_i_l3', focus: 'vocabulary', question: 'What does "eventually" signal in the story?', options: ['It happened at the very first second', 'It happened finally after waiting/adjusting', 'It never happened', 'It happens every Friday'], correctIndex: 1, explanation: '"Eventually" means finally after an initial delay or difficulty.' },
          ],
        },
        readingPassage: {
          title: 'Why Minor Mishaps Make the Best Stories',
          textType: 'Feature Reflection',
          paragraphs: [
            'Perfectly smooth vacations rarely linger in memory; we forget the effortless taxi ride and instead reminisce about the afternoon we missed a ferry in the pouring rain and discovered a tiny harbor café while waiting for the next boat.',
            'Good storytellers shape those moments grammatically. Using Past Continuous ("while rain was drumming on the awning") sets the sensory backdrop, whereas sharp Past Simple verbs ("ran", "laughed", "ordered") keep the narrative moving briskly without bogging readers down.',
          ],
        },
        readingQuestions: [
          { id: 'd08_i_r1', focus: 'main_idea', question: 'Why do small travel mishaps stay vivid in memory?', options: ['Unexpected detours often spark memorable surprises and connection', 'Tourists enjoy losing luggage', 'Smooth trips are forbidden to tell', 'Rain ruins every story'], correctIndex: 0, explanation: 'Paragraph 1 notes detours like missing a ferry often lead to unexpected discoveries we reminisce about.' },
          { id: 'd08_i_r2', focus: 'detail', question: 'What grammatical role does Past Continuous play in storytelling according to Paragraph 2?', options: ['Setting the sensory background scene', 'Ending the story rapidly', 'Expressing future schedules', 'Replacing all nouns'], correctIndex: 0, explanation: 'Paragraph 2 explains Past Continuous "sets the sensory backdrop."' },
          { id: 'd08_i_r3', focus: 'inference', question: 'What does "without bogging readers down" suggest?', options: ['Without slowing the story into dull heaviness', 'Without mentioning boats', 'Without using Past Simple', 'Without punctuation'], correctIndex: 0, explanation: '"Bogged down" means slowed excessively; crisp Past Simple verbs keep pacing brisk.' },
        ],
        writingActivity: {
          title: 'Tell a Short Memory With Background + Turning Point',
          activityType: 'paragraph',
          instruction: 'Write a 5–6 sentence paragraph about a small surprise, reunion, or minor mishap. Include one "While I was... , [Past Simple]" pair, one "used to" contrast, and one sequence connector ("meanwhile", "eventually", or "turned out").',
          starterTemplate: 'I used to think..., until one day...\nWhile I was..., suddenly...\nAt the time, I didn\'t realize..., yet it turned out...',
          targetWordCount: '70–105 words',
          checklist: [
            'Did Past Continuous set background while Past Simple carried the sudden event?',
            'Did "used to" describe a discontinued habit/state (not a single one-off event)?',
            'Did negative "didn’t use to" drop the "-d" on "use"?',
          ],
          sampleResponse: "Two years ago, I used to get anxious before speaking with strangers in English. Then one afternoon, while I was waiting at a crowded train platform in Prague, an elderly traveler asked me for directions out of the blue. At the time, I didn't realize how nervous I'd sound, yet I guided him step by step to Gate 4. Eventually, we chatted for five minutes while waiting, and the whole exchange turned out to be a huge confidence boost.",
        },
        guidedPractice: [
          { id: 'd08_i_gp1', instruction: 'Combine background + event cleanly', prompt: 'She walked home. She found a lost puppy. (Use while)', modelAnswer: 'While she was walking home, she found a lost puppy.' },
          { id: 'd08_i_gp2', instruction: 'Fix the "used to" slip', prompt: 'Did you used to work at a bakery?', modelAnswer: 'Did you use to work at a bakery?' },
        ],
        interactiveExercises: [
          { id: 'd08_i_ex1', type: 'multiple_choice', prompt: 'Pick the sentence that distinguishes "used to" vs. single past event accurately:', options: ['I used to visit Rome once last April.', 'We used to live near the coast, though we moved inland last spring.', "She didn't used to drink black coffee.", 'Usually I use to wake up at seven now.'], correctAnswer: 'We used to live near the coast, though we moved inland last spring.', hint: '"Used to" fits repeated past habits/states that stopped; drop "-d" after "didn\'t"; never use for present.', explanation: 'Expresses a discontinued past residence contrasted cleanly with a single Past Simple move.' },
          { id: 'd08_i_ex2', type: 'sentence_correction', prompt: 'Fix the interrupted-action tense: "While we sat in the café, someone was grabbing my umbrella by mistake!"', correctAnswer: 'While we were sitting in the café, someone grabbed my umbrella by mistake!', acceptableAnswers: ['While we were sitting in the café, someone took my umbrella by mistake!'], hint: 'Background "sitting" = Past Continuous; sudden event "grabbed" = Past Simple.', explanation: 'Align continuous background with sudden Past Simple event.' },
          { id: 'd08_i_ex3', type: 'fill_in_blank', prompt: 'Complete with the right past phrasal verb: "Despite missing the shuttle, our afternoon ___ out better than planned."', correctAnswer: 'turned', acceptableAnswers: ['turned'], hint: '"___ out" means ended up happening.', explanation: '"Turned out" frames the final unexpected outcome.' },
          { id: 'd08_i_ex4', type: 'reorder_words', prompt: 'Form an accurate past negative habit sentence:', correctAnswer: "I didn't use to enjoy long train commutes.", acceptableAnswers: ["I didn't use to enjoy long train commutes"], hint: 'Remember "didn\'t" + base "use to".', explanation: '"Didn\'t" absorbs the past marker, leaving "use to" uninflected.' },
          {
            id: 'd08_i_ex5',
            type: 'matching',
            prompt: 'Match each past narrative tool to its exact role:',
            matchingPairs: [
              { left: 'was waiting / were chatting', right: 'Ongoing background scene' },
              { left: 'arrived / ran into', right: 'Completed interrupting event' },
              { left: 'used to commute', right: 'Discontinued past routine' },
              { left: 'eventually', right: 'Outcome after delay/effort' },
            ],
            hint: 'Separate background atmosphere, single plot actions, and old habits.',
            explanation: 'Balancing all four gives stories crisp natural pacing.',
          },
        ],
        dailyQuiz: [
          { id: 'd08_int_q1', question: 'Which question about a former childhood habit is grammatical?', options: ['Did you used to play chess?', 'Did you use to play chess?', 'Were you used to played chess?', 'Use you to play chess?'], correctIndex: 1, explanation: 'Auxiliary "Did" pairs with bare "use to".' },
          { id: 'd08_int_q2', question: 'Choose the right combination: "While he ___ the report, his laptop suddenly ___."', options: ['wrote / was crashing', 'was writing / crashed', 'wrote / crashed during', 'was writing / was crash'], correctIndex: 1, explanation: 'Background action ("was writing") interrupted by sudden event ("crashed").' },
          { id: 'd08_int_q3', question: 'What does "run into someone out of the blue" mean?', options: ['Meet someone intentionally by calendar', 'Meet someone unexpectedly without planning', 'Drive carelessly into a store', 'Forget someone’s name completely'], correctIndex: 1, explanation: 'Both idioms highlight an unplanned surprise encounter.' },
          { id: 'd08_int_q4', question: 'Which irregular past tense is spelled correctly?', options: ['choosed', 'lend -> lended', 'lend -> lent', 'teach -> teached'], correctIndex: 2, explanation: 'Irregular past forms are "chose", "lent", and "taught".' },
          { id: 'd08_int_q5', question: 'When should you NOT use "used to"?', options: ['For a single dated trip ("in 2021")', 'For an old childhood routine', 'For a past job you left', 'For a habit you quit last year'], correctIndex: 0, explanation: 'Single finished occurrences always take Past Simple.' },
        ],
        commonMistakes: [
          { incorrect: 'I use to walk every morning now.', correct: 'I usually walk every morning now.', why: '"Used to" applies ONLY to the past; use "usually" for present habits.' },
          { incorrect: 'While I drove to work, I saw a rainbow.', correct: 'While I was driving to work, I saw a rainbow.', why: 'Use Past Continuous after "while" for ongoing background driving.' },
        ],
        revisionSummary: 'Today you mastered layering Past Simple events onto Past Continuous backdrops alongside accurate "used to" / "didn’t use to" forms.',
        dailyChallenge: {
          title: 'Two-Tense Story Telling',
          task: 'Record a 45-second true memory starting with "Back then, I used to...", setting a scene with "While I was...", and ending with "Eventually, it turned out..."',
          successTip: 'Watch that "didn’t use to" never keeps a "-d".',
        },
        completionCriteria: ['Layer Past Simple & Continuous smoothly', 'Complete audio & reading tasks', 'Pass 5 exercises', 'Score 70%+ on Quiz'],
      },
      Advanced: {
        level: 'Advanced',
        cefrReference: 'C1-C2',
        title: 'Day 08 · Narrative Depth: Past Perfect Sequencing, "Would" Habits & Past Regret Nuance',
        subtitle: 'Sequencing earlier past causes ("had already left"), nostalgic "would", and stylistic time shifts',
        introduction:
          'At C1–C2 level, telling what happened relies on chronological precision. Past Perfect clarifies which past event occurred first ("By the time we arrived, the panel had started"), while nostalgic "would" distinguishes past repeated actions from static states.',
        learningObjectives: [
          'Sequence multi-event narratives accurately with Past Perfect ("had + V3") and Past Perfect Continuous ("had been + -ing").',
          'Contrast "used to" (actions AND states) with nostalgic "would + base verb" (repeated past actions only).',
          'Use "barely / scarcely / no sooner... than" inversion subtly in vivid storytelling.',
          'Spot where Past Simple suffices when chronological order is obvious ("After we ate, we walked").',
        ],
        estimatedMinutes: 25,
        mainExplanation: {
          whatItMeans:
            'Past Perfect acts as "the past before the past," stepping backward smoothly from an established past reference point without confusing listeners about timeline order.',
          whenUsed:
            'Explaining root causes of past mistakes, framing hindsight reflections, telling multi-step career stories, and nostalgic storytelling.',
          howItWorks:
            '1) Prior Cause: "By the time I reached the station, the express train had already pulled out." 2) Ongoing Prior Duration: "We had been waiting forty minutes before the gate opened." 3) Nostalgic Habit: "Every summer, my grandfather would wake at dawn and tend the garden" (use "used to", NEVER "would", for states like "We used to live near the sea").',
          correctVsIncorrect: [
            { incorrect: 'Every winter, my family would own a small cabin in the hills.', correct: 'Every winter, my family used to own a small cabin in the hills.', why: 'Past "would" describes repeated ACTIONS only ("would hike", "would bake"), never static states like "own", "live", or "be".' },
            { incorrect: 'No sooner had we sat down when the lights went out.', correct: 'No sooner had we sat down than the lights went out.', why: 'Pair "No sooner..." strictly with "than" (whereas "Hardly/Scarcely..." pairs with "when").' },
          ],
          whyMistakesHappen:
            'Overusing "had" on every sequential verb clogs a story unnecessarily when "after/before" already makes sequence crystal clear, while applying "would" to states breaks grammatical nuance.',
          comparisons: [
            {
              relatedConcept: 'Used to vs. Would (Past Habits)',
              differenceSummary: '"Used to" works for ALL past habits and states; "would" paints vivid repeated actions inside an already established past frame.',
              contrastExampleA: 'Back in college, we used to live on Elm Street.',
              contrastExampleB: 'Every Sunday morning, we would walk down to the river market together.',
            },
          ],
          everydayUsageNotes: [
            'Notice how once "After" or "Before" states order clearly ("Before he spoke, he paused"), simple Past Simple reads cleaner than heavy "had paused" unless emphasizing duration or surprise.',
          ],
        },
        grammarFocusSummary:
          'Synthesize Past Perfect & Past Perfect Continuous (Module 12), Used To vs. Would (Module 14), and Time Conjunctions.',
        grammarRules: [
          {
            ruleTitle: 'Past Perfect vs. Chronological Past Simple',
            pattern: 'Use "had + V3" when jumping BACKWARD from a later past anchor',
            explanation: 'Reserve Past Perfect for flash-backs, prior causes, or "by the time" contrasts.',
            examples: ['She realized immediately that she had sent the unedited file.'],
          },
          {
            ruleTitle: 'Emphatic Rapid-Succession Inversion',
            pattern: 'No sooner had + S + V3 + than + Past Simple | Hardly had + S + V3 + when + Past Simple',
            explanation: 'Conveys two events happening almost simultaneously with crisp narrative punch.',
            examples: ['No sooner had the train cleared the tunnel than sunlight flooded the cabin.'],
          },
        ],
        vocabularyList: [
          { id: 'd08_a_v1', word: 'hindsight', partOfSpeech: 'noun', pronunciationGuide: '/ˈhaɪndsaɪt/', meaning: 'understanding of a past event only after it has happened', example: 'In hindsight, we should have checked whether the office had relocated.', collocation: 'with hindsight' },
          { id: 'd08_a_v2', word: 'unravel', partOfSpeech: 'verb', pronunciationGuide: '/ʌnˈrævəl/', meaning: 'to begin to fail, fall apart, or become clear step by step', example: 'Our carefully timed schedule began to unravel once one flight delayed.', collocation: 'slowly unravel' },
          { id: 'd08_a_v3', word: 'inadvertently', partOfSpeech: 'adverb', pronunciationGuide: '/ˌɪnədˈvɜːrtəntli/', meaning: 'unintentionally; without realizing what you were doing', example: 'He realized he had inadvertently archived the active thread.', collocation: 'inadvertently omitted' },
          { id: 'd08_a_v4', word: 'prelude', partOfSpeech: 'noun', pronunciationGuide: '/ˈpreljuːd/', meaning: 'an earlier event or action leading directly into something larger', example: 'That brief freelance job served as the prelude to her consulting career.', collocation: 'prelude to' },
          { id: 'd08_a_v5', word: 'pivotal', partOfSpeech: 'adjective', pronunciationGuide: '/ˈpɪvətəl/', meaning: 'crucially important because other developments depend on it', example: 'Switching teams proved a pivotal turning point.', collocation: 'pivotal moment' },
          { id: 'd08_a_v6', word: 'vivid', partOfSpeech: 'adjective', meaning: 'producing clear, bright, lifelike mental pictures', example: 'Past "would" lends nostalgic stories a vivid sense of rhythm.', collocation: 'vivid recollection' },
        ],
        usefulPhrases: [
          { id: 'd08_a_p1', phrase: 'In hindsight...', meaning: 'Looking back now with full knowledge', whenToUse: 'Reflecting honestly on lessons learned', example: 'In hindsight, I hadn’t allowed enough time for customs.' },
          { id: 'd08_a_p2', phrase: 'It dawned on me that...', meaning: 'I suddenly realized something important in the past', whenToUse: 'Narrating the exact turning point of awareness', example: 'Midway through the call, it dawned on me that I had missed page two.' },
          { id: 'd08_a_p3', phrase: 'Little did I know...', meaning: 'Storytelling hook highlighting surprising hindsight', whenToUse: 'Setting up an unexpected outcome', example: 'Little did I know my temporary contract would spark a five-year move.' },
        ],
        dialogue: {
          title: 'Untangling a Schedule Mix-Up',
          setting: 'Two leads look back calmly on why an earlier workshop started late.',
          lines: [
            { speaker: 'Claire', text: 'In hindsight, the delay wasn’t anyone’s carelessness—by the time we checked Room 2B, someone had already locked the storage cabinet.' },
            { speaker: 'Liam', text: "Right, and we'd been waiting on the IT keys for twenty minutes before anyone realized the coordinator had moved floors!" },
            { speaker: 'Claire', text: "No sooner had facilities opened the side door than all twenty participants filed in calmly." },
            { speaker: 'Liam', text: 'Funny enough, the old coordinator used to tape spare keys under the desk—every Friday we would joke about that backup plan.' },
          ],
        },
        speakingActivity: {
          title: 'Hindsight & Flashback Sequencing Aloud',
          instruction: 'Keep "had" lightly contracted ("I’d realized", "they’d left") so pacing stays natural rather than heavy.',
          targetPhrase: "By the time it dawned on me that I'd misread the platform number, the express train had already departed.",
          followUpPrompt: 'Recount a 2–3 sentence turning point using "had been + -ing", "it dawned on me", and a vivid past habit.',
          sampleResponse: "I'd been commuting by car for years when a bridge closure forced me onto the train; little did I know I would read twelve books that year.",
          pronunciationTip: 'Contract "had" cleanly ("they’d", "we’d") except when emphasizing inversion ("No sooner had we...").',
        },
        listeningActivity: {
          title: 'Reflecting on a Pivotal Career Shift',
          speakerContext: 'Listen to Jonas describing a turning point using Past Perfect and "would".',
          scriptLines: [
            { speaker: 'Jonas', text: 'Back in my twenties, I used to think an uninterrupted linear career path was the only safe choice.' },
            { speaker: 'Jonas', text: 'Every evening after work, I would stay an extra hour refining spreadsheets I barely cared about. After I had spent four years in that routine, a regional office merger closed our department overnight.' },
            { speaker: 'Jonas', text: 'Little did I know that setback would prove pivotal: by the time severance ended, I had already volunteered on two community housing studies and discovered urban planning.' },
          ],
          questions: [
            { id: 'd08_a_l1', focus: 'main_idea', question: 'How did the department closure reshape Jonas’s trajectory?', options: ['It pushed him to pivot from routine spreadsheets into urban planning', 'He gave up working altogether', 'He returned to identical spreadsheet work immediately', 'He regretted volunteering completely'], correctIndex: 0, explanation: 'Volunteering during the transition revealed his passion for urban planning.' },
            { id: 'd08_a_l2', focus: 'detail', question: 'Why does Jonas use "used to think" in sentence one and "would stay" in sentence two?', options: ['"Think" here is a static belief (requires used to), whereas "stay" is a repeated action (fits would)', '"Would" is ungrammatical with all mental verbs', 'Only "stay" occurred yesterday', 'There is no grammatical difference at all'], correctIndex: 0, explanation: 'Stative beliefs accept "used to", while repeated past actions take "would" smoothly.' },
            { id: 'd08_a_l3', focus: 'vocabulary', question: 'What does "pivotal" mean in the final sentence?', options: ['Trivial and minor', 'Crucially decisive for later direction', 'Unpleasant forever', 'Accidental and forgotten'], correctIndex: 1, explanation: '"Pivotal" marks a central turning point.' },
          ],
        },
        readingPassage: {
          title: 'Economy of Timeframes in Storytelling',
          textType: 'Narrative Craft Essay',
          paragraphs: [
            'Skilled writers treat Past Perfect like a camera zoom rather than a constant uniform filter. When events march forward sequentially—"She unlocked the studio, brewed coffee, and opened the shutters"—Past Simple moves cleanly without friction. Only when the narrator steps backward in time to expose an unseen cause ("someone had inadvertently reset the thermostat overnight") does Past Perfect earn its weight.',
            'Similarly, alternating "used to" to anchor childhood setting ("We used to live beside an orchard") with rhythmic "would" clauses ("every September we would haul crates before dawn") creates effortless atmosphere.',
          ],
        },
        readingQuestions: [
          { id: 'd08_a_r1', focus: 'main_idea', question: 'When does Past Perfect "earn its weight" according to Paragraph 1?', options: ['When jumping backward from the story timeline to explain an earlier cause', 'On every single verb in every paragraph', 'Never in spoken conversation', 'Whenever events follow simple order'], correctIndex: 0, explanation: 'Paragraph 1 compares it to a zoom backward to reveal a prior cause rather than repeating "had" on sequential verbs.' },
          { id: 'd08_a_r2', focus: 'detail', question: 'Why did the author pair "used to live" with "would haul"?', options: ['States take "used to", while repeated nostalgic actions suit "would"', '"Would" cannot describe September', '"Used to" never pairs with living', 'Both mean future intentions'], correctIndex: 0, explanation: 'Paragraph 2 distinguishes setting state ("used to live") from repeated seasonal actions ("would haul").' },
          { id: 'd08_a_r3', focus: 'vocabulary_in_context', question: 'What does "inadvertently" mean in Paragraph 1?', options: ['Deliberately out of anger', 'Accidentally without intending to', 'Legally on paper', 'Repeatedly every morning'], correctIndex: 1, explanation: 'Resetting a thermostat accidentally is doing it "inadvertently."' },
        ],
        writingActivity: {
          title: 'Write a Retrospective Turning-Point Narrative',
          activityType: 'journal',
          instruction: 'Write a 5–6 sentence reflection about a moment when hindsight changed how you viewed an experience. Include: (1) one Past Perfect or Past Perfect Continuous prior-cause clause, (2) one "used to" vs. "would" contrast, and (3) "in hindsight" or "no sooner... than".',
          starterTemplate: 'Years ago, I used to..., and every week I would...\nAfter I had been..., it suddenly dawned on me...\nIn hindsight,...',
          targetWordCount: '85–130 words',
          checklist: [
            'Did "would" describe repeated past actions (never static states like "live/own/be")?',
            'Did Past Perfect jump strictly backward from an established past reference?',
            'If using "No sooner...", did you pair it with "than"?',
          ],
          sampleResponse: "Years ago, I used to view mistakes as setbacks to hide, and after every difficult call I would replay every awkward phrase for hours. Then one spring, after I had spent weeks dreading a quarterly review, I inadvertently misread a slide number mid-sentence—and paused calmly to correct myself. No sooner had I laughed lightly and owned the slip than the whole room relaxed into genuine discussion. In hindsight, that tiny mishap proved pivotal in teaching me composure.",
        },
        guidedPractice: [
          { id: 'd08_a_gp1', instruction: 'Verify whether "would" fits or must change to "used to"', prompt: '"Back in 2010, I would have a bright red bicycle and would ride everywhere."', modelAnswer: '"Back in 2010, I used to have a bright red bicycle and would ride everywhere." ("have" = possession state -> used to).' },
          { id: 'd08_a_gp2', instruction: 'Combine with rapid inversion', prompt: 'We closed our umbrellas. The sun appeared.', modelAnswer: 'No sooner had we closed our umbrellas than the sun appeared.' },
        ],
        interactiveExercises: [
          { id: 'd08_a_ex1', type: 'multiple_choice', prompt: 'Where is nostalgic "would" UNGRAMMATICAL?', options: ['Every summer we would swim across the cove.', 'My uncle would always bring warm pastries on Sundays.', 'Our grandparents would live in a stone cottage near the mill.', 'On rainy evenings she would read aloud by the lamp.'], correctAnswer: 'Our grandparents would live in a stone cottage near the mill.', hint: '"Live" expresses a continuous state, not a recurring action.', explanation: 'Past states require "used to" ("used to live"), never "would".' },
          { id: 'd08_a_ex2', type: 'sentence_correction', prompt: 'Fix the paired connector: "No sooner had the train departed when I spotted my scarf on the bench."', correctAnswer: 'No sooner had the train departed than I spotted my scarf on the bench.', acceptableAnswers: ['Hardly had the train departed when I spotted my scarf on the bench.'], hint: '"No sooner..." pairs exclusively with "than".', explanation: '"No sooner... than" contrasts with "Hardly/Scarcely... when".' },
          { id: 'd08_a_ex3', type: 'fill_in_blank', prompt: 'Complete prior duration cleanly: "They ___ waiting nearly an hour before the shuttle finally pulled up."', correctAnswer: 'had been', acceptableAnswers: ['had been'], hint: 'Duration ongoing right up to a past moment takes Past Perfect Continuous.', explanation: '"Had been + -ing" emphasizes duration before a later past anchor ("pulled up").' },
          { id: 'd08_a_ex4', type: 'reorder_words', prompt: 'Arrange a vivid hindsight sentence:', correctAnswer: 'Little did I realize the detour had saved us hours.', acceptableAnswers: ['Little did I realize the detour had saved us hours'], hint: 'Open with inverted "Little did I realize...".', explanation: 'Fronted "Little" triggers inversion and bridges smoothly into Past Perfect hindsight.' },
          {
            id: 'd08_a_ex5',
            type: 'short_writing',
            prompt: 'Explain briefly why "After he finished lunch, he walked back" reads cleaner than "After he had finished lunch, he walked back."',
            correctAnswer: 'Because "After" already makes the chronological sequence unmistakable, Past Simple avoids heavy redundant "had" clutter.',
            acceptableAnswers: ['"After" already establishes time order clearly, so Past Simple reads lighter and more naturally.'],
            hint: 'Recall the economy principle from today’s reading passage.',
            explanation: 'Use Past Perfect when chronology would otherwise feel unclear or when jumping backward.' },
        ],
        dailyQuiz: [
          { id: 'd08_adv_q1', question: 'Select the accurate "used to / would" sentence:', options: ['I would know her back in Madrid.', 'We would be nervous before every concert.', 'Every August, our neighbors would host a street picnic.', 'He would own two bakeries in his youth.'], correctIndex: 2, explanation: 'Hosting an annual picnic is a repeated past event, fitting nostalgic "would".' },
          { id: 'd08_adv_q2', question: 'Complete accurately: "Hardly had we unpacked our bags ___ a thunderstorm rattled the windows."', options: ['than', 'when', 'while', 'then'], correctIndex: 1, explanation: 'Pair "Hardly/Scarcely" with "when" (and "No sooner" with "than").' },
          { id: 'd08_adv_q3', question: 'Which sentence needs Past Perfect to keep timeline clear?', options: ['By the time Nadia called the client, someone else had already resolved the ticket.', 'I drank water and went to sleep.', 'Last Friday he walked into the shop and ordered tea.', 'She closed the door and locked it.'], correctIndex: 0, explanation: 'The resolution happened BEFORE Nadia’s past call ("By the time...").' },
          { id: 'd08_adv_q4', question: 'What does "inadvertently" mean?', options: ['Done purposefully for profit', 'Done accidentally without realizing', 'Done aggressively', 'Done every single week'], correctIndex: 1, explanation: 'It means unintentionally or by oversight.' },
          { id: 'd08_adv_q5', question: 'Which inversion is correct?', options: ['Little I knew what awaited us.', 'Little did I know what awaited us.', 'Little knew I what awaited us.', 'Did little I know what awaited us.'], correctIndex: 1, explanation: 'Fronted negative/restrictive "Little" takes "did + subject + base verb".' },
        ],
        commonMistakes: [
          { incorrect: 'No sooner had we arrived when it snowed.', correct: 'No sooner had we arrived than it snowed.', why: 'Pair comparative "sooner" logically with "than".' },
          { incorrect: 'Before I moved, I would live in Osaka.', correct: 'Before I moved, I used to live in Osaka.', why: 'Living in a city is a continuous state -> "used to".' },
        ],
        revisionSummary: 'Today you mastered Past Perfect flashback control, nostalgic "would" vs. "used to" limits, and rapid "No sooner... than" inversion.',
        dailyChallenge: {
          title: 'Backstory & Habit Contrast',
          task: 'Tell a 4-sentence story pairing one setting state ("used to live/have"), two vivid repeated actions ("would..."), and one turning-point flashback ("had already...").',
          successTip: 'Check that "would" attaches strictly to actions, not states.',
        },
        completionCriteria: ['Master Past Perfect & would/used to limits', 'Complete audio & reading analysis', 'Finish 5 exercises', 'Score 70%+ on Quiz'],
      },
    },
  },

  // =========================================================================
  // DAY 09 — Future Forms & Plans
  // =========================================================================
  {
    dayNumber: 9,
    dayId: 'day_09',
    weekLabel: 'Week 2 · Building Communication Skills',
    weekTheme: 'Timeframes, Prepositions, Modals & Comparisons',
    levels: {
      Beginner: {
        level: 'Beginner',
        cefrReference: 'A1-A2',
        title: 'Day 09 · Future Forms & Plans',
        subtitle: '"Be going to" for plans, "will" for quick decisions and promises, and future time words',
        introduction:
          'How do you talk about tomorrow’s plans, weekend trips, or spontaneous offers? In English, we choose mainly between "am/is/are going to" (plans already decided) and "will" (quick decisions right now, promises, and predictions).',
        learningObjectives: [
          'Use "am/is/are going to + base verb" for plans and intentions you already decided.',
          'Use "will / won’t + base verb" for promises, offers, and on-the-spot decisions.',
          'Build future questions and negatives cleanly ("Are you going to...?", "Will it rain?").',
          'Use clear future time markers ("tomorrow", "next week", "tonight", "soon").',
        ],
        estimatedMinutes: 20,
        mainExplanation: {
          whatItMeans:
            'English does not have one single future verb ending—instead it uses helper phrases before the base verb to show whether a plan was already made ("going to") or just decided this second ("will").',
          whenUsed:
            'Making weekend plans with friends, offering quick help ("I’ll carry that!"), checking weather, and scheduling calls.',
          howItWorks:
            '1) Decided plan: Subject + am/is/are going to + base verb ("I\'m going to visit my aunt on Saturday"). 2) Quick decision / Offer / Promise: Subject + will (\'ll) / won’t + base verb ("Wait, I\'ll open the door!"). Never use "to" after "will"!',
          correctVsIncorrect: [
            { incorrect: 'I will to call you tonight.', correct: 'I will call you tonight.', why: 'Never put "to" after modal helper "will"; go straight to base verb "call".' },
            { incorrect: 'She going to cook pasta tomorrow.', correct: 'She is going to cook pasta tomorrow.', why: 'Always include "am / is / are" before "going to".' },
          ],
          whyMistakesHappen:
            'Learners often omit "is/are" in "going to", or insert "to" after "will" by treating it like "want to".',
          comparisons: [
            {
              relatedConcept: 'Going to (Plan) vs. Will (Spontaneous Offer)',
              differenceSummary: 'Before you speak, did you already decide? Yes = "going to". Just decided right now = "I\'ll..."',
              contrastExampleA: "I bought flour—I'm going to bake bread tonight.",
              contrastExampleB: 'Your hands are full! Wait, I’ll carry that bag.',
            },
          ],
          everydayUsageNotes: [
            'In spoken English, "I’ll", "we’ll", and "won’t" (/woʊnt/) sound natural and friendly.',
          ],
        },
        grammarFocusSummary:
          'Practice Module 12 Future Simple ("will" / "going to") alongside polite offers and time markers.',
        grammarRules: [
          {
            ruleTitle: 'Will / Won’t Structure',
            pattern: 'S + will / won’t + base verb | Will + S + base verb?',
            explanation: 'Same form for all subjects (I/he/we/they)—never add "-s" or "to".',
            examples: ["I'll text you at six.", "It won't take long."],
          },
          {
            ruleTitle: 'Be Going To Structure',
            pattern: 'S + am/is/are + (not) + going to + base verb',
            explanation: 'Great for settled plans and visible clues ("Look at those dark clouds—it\'s going to rain!").',
            examples: ["We're going to study together on Friday."],
          },
        ],
        vocabularyList: [
          { id: 'd09_b_v1', word: 'tomorrow', partOfSpeech: 'adverb / noun', pronunciationGuide: '/təˈmɒroʊ/', meaning: 'the day after today', example: 'Are you going to work from home tomorrow?', collocation: 'tomorrow morning' },
          { id: 'd09_b_v2', word: 'next week', partOfSpeech: 'time phrase', meaning: 'the week after this current week', example: 'We will start a fresh topic next week.', collocation: 'early next week' },
          { id: 'd09_b_v3', word: 'promise', partOfSpeech: 'verb / noun', pronunciationGuide: '/ˈprɒmɪs/', meaning: 'to say for sure that you will do something', example: "I promise I'll arrive on time.", collocation: 'keep a promise' },
          { id: 'd09_b_v4', word: 'plan', partOfSpeech: 'verb / noun', pronunciationGuide: '/plæn/', meaning: 'an arrangement or decision about what to do in the future', example: 'Do you have plans for Sunday afternoon?', collocation: 'make plans' },
          { id: 'd09_b_v5', word: 'soon', partOfSpeech: 'adverb', pronunciationGuide: '/suːn/', meaning: 'in a short time from now', example: 'Summer will arrive soon.', collocation: 'see you soon' },
          { id: 'd09_b_v6', word: 'arrange', partOfSpeech: 'verb', pronunciationGuide: '/əˈreɪndʒ/', meaning: 'to organize or agree on a time and place for something', example: 'Let’s arrange a short call for Thursday.', collocation: 'arrange a meeting' },
        ],
        usefulPhrases: [
          { id: 'd09_b_p1', phrase: "I'll get it!", meaning: 'Spontaneous offer to answer the phone/door or pay', whenToUse: 'Quick everyday helpful reactions', example: 'Is someone knocking? — Sit tight, I’ll get it!' },
          { id: 'd09_b_p2', phrase: 'What are you going to do this weekend?', meaning: 'Standard friendly question about upcoming plans', whenToUse: 'Thursday/Friday small talk', example: 'Happy Friday! What are you going to do this weekend?' },
          { id: 'd09_b_p3', phrase: 'I don’t think it will...', meaning: 'Polite negative prediction', whenToUse: 'Weather, traffic, or timing estimates', example: "I don't think it will rain before evening." },
        ],
        dialogue: {
          title: 'Making Weekend Hiking Plans',
          setting: 'Two friends decide what to bring for Saturday’s walk.',
          lines: [
            { speaker: 'Maya', text: 'Hey Leo! Are you going to join our trail walk on Saturday morning?' },
            { speaker: 'Leo', text: "Yes! My cousin is coming too. We're going to pack sandwiches tonight." },
            { speaker: 'Maya', text: 'Great! Look at the weather app—it says it’s going to be sunny and warm.' },
            { speaker: 'Leo', text: 'Nice! Does anyone have extra water bottles? Oh wait—I have two clean bottles at home. I’ll bring them!' },
            { speaker: 'Maya', text: "Thank you! I won't forget the map, I promise." },
          ],
        },
        speakingActivity: {
          title: 'Contrasting Plans ("Going To") & Offers ("Will")',
          instruction: 'Speak smoothly shortening "I will" to "I’ll" and keeping "going to" connected without skipping "am/is/are".',
          targetPhrase: "I'm going to visit my aunt tomorrow, and I promise I'll call you when I get back.",
          followUpPrompt: 'Say aloud 1 already-decided plan for tomorrow and 1 spontaneous offer ("I’ll help you...").',
          sampleResponse: "I'm going to clean my desk tonight, and if you need help moving chairs tomorrow, I'll come early.",
          pronunciationTip: 'Keep "won’t" (/woʊnt/, rhymes with "don’t") distinct from "want" (/wɒnt/).',
        },
        listeningActivity: {
          title: 'Thursday Evening Plans Message',
          speakerContext: 'Listen to Sam leaving a quick message about Friday’s schedule.',
          scriptLines: [
            { speaker: 'Sam', text: "Hi Elena! Just confirming tomorrow's plan. I'm going to pick up coffee and muffins at eight, and then I'll meet you outside the library." },
            { speaker: 'Sam', text: "Don't bring heavy umbrellas—the forecast says it won't rain tomorrow morning. Wait, I forgot my notebook at home! I'll grab an extra pad at the corner shop." },
          ],
          questions: [
            { id: 'd09_b_l1', focus: 'main_idea', question: 'What is Sam confirming for tomorrow morning?', options: ['A quick plan to grab coffee and meet outside the library', 'Canceling the study session', 'Booking a plane ticket', 'Cooking dinner tonight'], correctIndex: 0, explanation: 'Sam confirms buying coffee/muffins at eight and meeting Elena outside the library.' },
            { id: 'd09_b_l2', focus: 'detail', question: 'Why doesn’t Elena need a heavy umbrella?', options: ['They are meeting inside a train', 'The forecast says it won’t rain tomorrow morning', 'Sam has three umbrellas', 'It is snowing'], correctIndex: 1, explanation: 'Sam says "the forecast says it won’t rain tomorrow morning."' },
            { id: 'd09_b_l3', focus: 'vocabulary', question: 'Which word shows Sam just decided on-the-spot to buy a pad?', options: ['am going to pick up', 'won’t rain', "I'll grab", 'forecast says'], correctIndex: 2, explanation: 'Right after remembering his notebook, he reacts spontaneously with "I’ll grab..."' },
          ],
        },
        readingPassage: {
          title: 'Planning Ahead Without Overplanning',
          textType: 'Everyday Life Note',
          paragraphs: [
            'Good weekend plans stay simple. When Maya prepares for a busy Saturday, she writes down two fixed things she is going to finish in the morning—like paying rent and buying fresh groceries.',
            'For everything else, she stays flexible. When a friend texts asking to meet at three, she can happily answer, "Sure, I’ll bring tea!" Leaving space between settled plans and easy offers keeps weekends relaxing.',
          ],
        },
        readingQuestions: [
          { id: 'd09_b_r1', focus: 'main_idea', question: 'How does Maya balance her Saturday schedule?', options: ['Two settled morning tasks plus open room for spontaneous plans', 'Twenty rigid hourly appointments', 'Sleeping until four p.m.', 'Writing nothing down'], correctIndex: 0, explanation: 'She sets two morning goals ("going to finish") and stays open for spontaneous invites ("I’ll bring tea!").' },
          { id: 'd09_b_r2', focus: 'detail', question: 'Which two tasks does Maya plan for the morning?', options: ['Watching films and swimming', 'Paying rent and buying fresh groceries', 'Cleaning the roof and painting', 'Calling overseas offices'], correctIndex: 1, explanation: 'Paragraph 1 mentions paying rent and buying fresh groceries.' },
          { id: 'd09_b_r3', focus: 'vocabulary_in_context', question: 'What does "flexible" mean in Paragraph 2?', options: ['Strict and angry', 'Easy to adjust when plans change', 'Very expensive', 'Always late'], correctIndex: 1, explanation: 'Staying flexible means leaving room to adjust plans calmly.' },
        ],
        writingActivity: {
          title: 'Write Your Plans for Tomorrow & Next Weekend',
          activityType: 'sentence',
          instruction: 'Write 4–5 future sentences: two already-decided plans using "going to", one offer or promise using "will / \'ll", and one negative prediction using "won’t".',
          starterTemplate: 'Tomorrow morning, I am going to ...\nNext weekend, my family/friends and I are going to ...\nI promise I will ...\nI hope it won\'t ...',
          targetWordCount: '40–65 words',
          checklist: [
            'Did every "going to" phrase have "am / is / are"?',
            'Did you avoid putting "to" after "will / won’t"?',
            'Did you include a future time expression ("tomorrow", "next week")?',
          ],
          sampleResponse: "Tomorrow morning, I am going to wake up early and prepare breakfast for my family. Next Saturday, we are going to visit the science museum downtown. I promise I'll buy the tickets tonight so we won't wait in a long line!",
        },
        guidedPractice: [
          { id: 'd09_b_gp1', instruction: 'Pick going to (plan) or will (spontaneous offer)', prompt: '"Oh, your pen broke! Here, I (lend) ___ you mine."', modelAnswer: "I'll lend (spontaneous helpful reaction)" },
          { id: 'd09_b_gp2', instruction: 'Fix the missing helper error', prompt: 'They going to travel next month.', modelAnswer: 'They are going to travel next month.' },
        ],
        interactiveExercises: [
          { id: 'd09_b_ex1', type: 'multiple_choice', prompt: 'Someone knocks on the door while you are chatting. What sounds most natural?', options: ["I'm going to open it!", "I'll get it!", 'I going open it!', 'I will to get it!'], correctAnswer: "I'll get it!", hint: 'An immediate reaction uses "will / \'ll", without "to".', explanation: 'Spontaneous offers use "I’ll + base verb".' },
          { id: 'd09_b_ex2', type: 'fill_in_blank', prompt: 'Complete the planned intention: "Look at those grey clouds! It ___ going to rain soon."', correctAnswer: 'is', acceptableAnswers: ["'s"], hint: 'Singular subject "It" needs this form of "be".', explanation: 'Visible present evidence uses "It is going to + verb".' },
          { id: 'd09_b_ex3', type: 'sentence_correction', prompt: 'Fix the modal mistake: "I promise I will to send the photo tonight."', correctAnswer: 'I promise I will send the photo tonight.', acceptableAnswers: ["I promise I'll send the photo tonight."], hint: 'Delete "to" after "will".', explanation: 'Modal "will" always connects directly to the base verb.' },
          { id: 'd09_b_ex4', type: 'reorder_words', prompt: 'Arrange the future plan question:', correctAnswer: 'Are you going to cook dinner tonight?', acceptableAnswers: ['Are you going to cook dinner tonight'], hint: 'Start with "Are you going to...".', explanation: 'Invert "Are" before subject "you" for "going to" questions.' },
          {
            id: 'd09_b_ex5',
            type: 'matching',
            prompt: 'Match each future situation to its natural English form:',
            matchingPairs: [
              { left: 'Already bought train tickets', right: "We're going to visit Rome." },
              { left: 'Quick helpful offer right now', right: "I'll carry that heavy box." },
              { left: 'Promise to a friend', right: "I won't forget your book." },
              { left: 'Dark clouds overhead', right: "It's going to rain!" },
            ],
            hint: 'Notice how spontaneous reaction = "will", prior plan or visible sign = "going to".',
            explanation: 'Matching intention type makes future tense instinctive.' },
        ],
        dailyQuiz: [
          { id: 'd09_beg_q1', question: 'Which sentence is completely accurate?', options: ['We will to meet at four.', 'We going to meet at four.', 'We are going to meet at four.', 'We will meets at four.'], correctIndex: 2, explanation: '"Are going to meet" pairs "are" + "going to" + base verb.' },
          { id: 'd09_beg_q2', question: 'Choose the right negative form of "will":', options: ["willn't", "don't will", "won't", "isn't will"], correctIndex: 2, explanation: 'Negative contraction of "will not" is "won’t".' },
          { id: 'd09_beg_q3', question: 'A friend dropped their keys right in front of you. You say:', options: ['I will pick them up for you!', 'I am going to pick them up last week.', 'Do I picking them up?', 'I won’t to pick them up.'], correctIndex: 0, explanation: 'Immediate helpful action uses "will / \'ll".' },
          { id: 'd09_beg_q4', question: 'Complete: "___ your sister going to study medicine next year?"', options: ['Does', 'Will', 'Is', 'Do'], correctIndex: 2, explanation: '"Going to" questions use "Am / Is / Are" ("Is your sister going to...?").' },
          { id: 'd09_beg_q5', question: 'Which time expression refers to the future?', options: ['two days ago', 'last Monday', 'next Friday', 'yesterday afternoon'], correctIndex: 2, explanation: '"Next Friday" refers to upcoming time.' },
        ],
        commonMistakes: [
          { incorrect: 'I want stay home tomorrow? Wait—check future: "I want that you will come."', correct: 'I hope you will come tomorrow.', why: 'Use "hope + will", not "want + that + will".' },
          { incorrect: 'What do you going to eat?', correct: 'What are you going to eat?', why: 'Always pair "going to" with am/is/are, never "do".' },
        ],
        revisionSummary: 'Today you learned "going to" for settled plans and visible evidence vs. "will / won’t" for quick decisions, offers, and promises.',
        dailyChallenge: {
          title: 'Two Plans + Two Promises Spoken Check',
          task: 'Speak aloud two decided plans for next week ("I’m going to...") and two promises or quick offers ("I’ll..." / "I won’t...").',
          successTip: 'Never add "to" after "will" or skip "am/is/are" before "going to".',
        },
        completionCriteria: ['Master will vs. going to choices', 'Complete audio & reading checks', 'Finish 5 exercises', 'Score 70%+ on Quiz'],
      },
      Intermediate: {
        level: 'Intermediate',
        cefrReference: 'B1-B2',
        title: 'Day 09 · Choosing the Exact Future: Arrangements, Timetables & Predictions',
        subtitle: 'Present Continuous ("I\'m meeting Ana at 4"), Present Simple ("The bus leaves"), "going to", and "will"',
        introduction:
          'Why do fluent speakers say "I’m flying to Lisbon on Tuesday" instead of "I will fly"? English uses FOUR distinct future tools depending on how settled an arrangement is. Today you will choose effortlessly among Present Continuous, Present Simple, "going to", and "will".',
        learningObjectives: [
          'Use Present Continuous cleanly for fixed personal/social arrangements with a time/place ("I\'m seeing Dr. Sato at 3").',
          'Contrast evidence-based predictions ("is going to") with opinion predictions ("I think it will...").',
          'Observe the Present Simple rule in future time clauses ("Wait until he arrives", NEVER "until he will arrive").',
          'Use "might / may" and "probably won’t" to qualify uncertain predictions realistically.',
        ],
        estimatedMinutes: 22,
        mainExplanation: {
          whatItMeans:
            'English ranks future certainty along a spectrum: public timetables (Present Simple) -> booked personal calendars (Present Continuous) -> personal intentions (going to) -> opinions/instant reactions (will / might).',
          whenUsed:
            'Coordinating calendars at work, discussing forecasts, promising follow-ups, and explaining "when / if / before / until" future conditions.',
          howItWorks:
            '1) Calendar Arrangement: "We\'re having lunch with Maya on Friday." 2) Evidence vs. Opinion: "Those boxes are tilting—they\'re going to fall!" vs. "I think the team will enjoy the venue." 3) Time Clauses: After "when / until / as soon as / before / after", keep Present Simple even for tomorrow ("Text me as soon as you land").',
          correctVsIncorrect: [
            { incorrect: "I'll call you as soon as I will arrive at the hotel.", correct: "I'll call you as soon as I arrive at the hotel.", why: 'Never put "will" inside a future time clause starting with "when", "until", "as soon as", or "before".' },
            { incorrect: "Look—we already booked the tickets! Tomorrow we will fly at six.", correct: "We already booked the tickets! Tomorrow we're flying at six.", why: 'Booked personal travel arrangements sound far more natural in Present Continuous ("we\'re flying").' },
          ],
          whyMistakesHappen:
            'Many languages use future tense in BOTH halves of "When I will arrive, I will call you", whereas English compresses the condition/time clause into Present Simple.',
          comparisons: [
            {
              relatedConcept: 'Booked Arrangement ("I\'m meeting...") vs. General Intention ("I\'m going to meet...")',
              differenceSummary: 'Present Continuous implies both sides agreed on a concrete time/place; "going to" focuses on your personal intention.',
              contrastExampleA: "I'm meeting Sara at Central Café at 4:00.",
              contrastExampleB: "I'm going to call Sara sometime this week to catch up.",
            },
          ],
          everydayUsageNotes: [
            'Put "probably" AFTER "will" ("She will probably agree") and BEFORE "won’t" ("She probably won’t stay late")!',
          ],
        },
        grammarFocusSummary:
          'Integrate Future Arrangements (Module 12), Future Time Clauses (Module 18), and Adverbs of Probability.',
        grammarRules: [
          {
            ruleTitle: 'Zero-"Will" Rule in Future Time Clauses',
            pattern: '[when / as soon as / before / after / until] + Present Simple, + will / imperative',
            explanation: 'Both events are future, yet the time clause takes Present Simple.',
            examples: ["We won't launch until everyone signs off.", 'Message me when your train pulls in.'],
          },
          {
            ruleTitle: 'Probably Placement',
            pattern: 'Subject + will + probably + V1 | Subject + probably + won’t + V1',
            explanation: 'Notice how "probably" flips side between affirmative "will" and negative "won’t".',
            examples: ["He'll probably arrive early, though traffic probably won't clear before six."],
          },
        ],
        vocabularyList: [
          { id: 'd09_i_v1', word: 'arrangement', partOfSpeech: 'noun', pronunciationGuide: '/əˈreɪndʒmənt/', meaning: 'a settled plan made with another person or service', example: 'We already made arrangements to meet at four.', collocation: 'travel arrangements' },
          { id: 'd09_i_v2', word: 'tentatively', partOfSpeech: 'adverb', pronunciationGuide: '/ˈtentətɪvli/', meaning: 'in a provisional way that might still change', example: 'We are tentatively holding Friday morning for the walkthrough.', collocation: 'tentatively scheduled' },
          { id: 'd09_i_v3', word: 'as soon as', partOfSpeech: 'conjunction', meaning: 'immediately at the moment something happens', example: 'Let me know as soon as the delivery arrives.', collocation: 'as soon as possible' },
          { id: 'd09_i_v4', word: 'forecast', partOfSpeech: 'noun / verb', pronunciationGuide: '/ˈfɔːrkæst/', meaning: 'a statement predicting future weather, sales, or trends', example: 'According to the weather forecast, skies will clear by noon.', collocation: 'weather forecast' },
          { id: 'd09_i_v5', word: 'postpone', partOfSpeech: 'verb', pronunciationGuide: '/poʊstˈpoʊn/', meaning: 'to move a planned event to a later time', example: 'If rain keeps falling, we might postpone the picnic.', collocation: 'postpone until Friday' },
          { id: 'd09_i_v6', word: 'stick with', partOfSpeech: 'phrasal verb', meaning: 'to stay committed to a plan rather than changing it', example: "Let's stick with our original departure time.", collocation: 'stick with the plan' },
        ],
        usefulPhrases: [
          { id: 'd09_i_p1', phrase: "I'm seeing [Name] on [Day] at [Time].", meaning: 'Booked appointment or social calendar arrangement', whenToUse: 'Sharing confirmed calendar events', example: "I'm seeing my dentist on Wednesday at two." },
          { id: 'd09_i_p2', phrase: 'As soon as I hear back...', meaning: 'Natural promise linking conditional update to Present Simple', whenToUse: 'Waiting for replies, approvals, or tickets', example: "As soon as I hear back from Claire, I'll forward the link." },
          { id: 'd09_i_p3', phrase: 'Chances are...', meaning: 'Conversational way to say "it is quite likely that..."', whenToUse: 'Everyday predictions', example: 'Chances are the express train will still make the connection.' },
        ],
        dialogue: {
          title: 'Coordinating Next Week’s Site Visit',
          setting: 'Two coordinators confirm travel, predictions, and contingencies.',
          lines: [
            { speaker: 'Rami', text: 'Just checking next week: our morning train leaves at 7:45 on Tuesday, right?' },
            { speaker: 'Sora', text: "Yes—and I'm meeting the local vendor at 10:30 right outside their studio." },
            { speaker: 'Rami', text: "Awesome. Look at the weather forecast though—heavy wind is moving in, so ferry service probably won't run if waves rise." },
            { speaker: 'Sora', text: "Good catch! Let's stick with the bridge bus instead. I'll text you as soon as I board on Tuesday." },
          ],
        },
        speakingActivity: {
          title: 'Switching Smoothly Across Four Future Forms',
          instruction: 'Use Present Simple in "as soon as I land", NOT "as soon as I will land".',
          targetPhrase: "My flight leaves at nine tomorrow, I'm meeting Sam at noon, and I'll text you as soon as I land.",
          followUpPrompt: 'Record 2 sentences combining a calendar arrangement ("I\'m meeting...") and a "probably won’t" estimate.',
          sampleResponse: "I'm having coffee with Maya tomorrow afternoon, though we probably won't stay past five because my train departs at 5:40.",
          pronunciationTip: 'Put crisp stress on "won’t" when placing "probably" ahead of it ("probably WON’T").',
        },
        listeningActivity: {
          title: 'Pre-Event Logistics Call',
          speakerContext: 'Listen to Nadia coordinating Friday’s workshop setup.',
          scriptLines: [
            { speaker: 'Nadia', text: "Hey team, quick Friday update: the main hall opens at 8:00, and our sound technician is arriving at 8:15 as arranged." },
            { speaker: 'Nadia', text: "Wait—looking at registration numbers, we're going to need ten extra chairs along the back wall. Jonas, once you finish printing the handouts, could you help set those up?" },
            { speaker: 'Nadia', text: "Lunch probably won't get delayed, and I'll message everyone as soon as doors open." },
          ],
          questions: [
            { id: 'd09_i_l1', focus: 'main_idea', question: 'Why do they need ten extra chairs?', options: ['Registration numbers are higher than expected', 'Ten chairs broke overnight', 'The hall opens late', 'Lunch was canceled'], correctIndex: 0, explanation: 'Nadia cites "looking at registration numbers, we\'re going to need ten extra chairs" (visible evidence!).' },
            { id: 'd09_i_l2', focus: 'detail', question: 'When does Nadia promise to message everyone?', options: ['Tonight at midnight', 'As soon as doors open', 'Before 7:00 a.m.', 'After lunch ends'], correctIndex: 1, explanation: 'She says "I\'ll message everyone as soon as doors open" (Present Simple time clause!).' },
            { id: 'd09_i_l3', focus: 'vocabulary', question: 'Which phrase reflects an agreed schedule with a person?', options: ['looks at registration', 'is arriving at 8:15', 'will probably need', 'opens at 8:00'], correctIndex: 1, explanation: 'The sound technician "is arriving at 8:15 as arranged" (Present Continuous arrangement).' },
          ],
        },
        readingPassage: {
          title: 'Why English Splits the Future Into Four Tools',
          textType: 'Grammar Perspective Note',
          paragraphs: [
            'To learners, using four different verb forms for tomorrow can look arbitrary—until you notice each form tells listeners HOW settled a plan feels. Saying "The train leaves at nine" points to an official schedule nobody controls personally. Saying "I\'m meeting Claire at nine" tells a friend the café and time are already in your calendar.',
            'Even small word choices signal confidence cleanly: dropping "will" inside "as soon as I reach home" keeps rhythm brisk while saving "will" for your promise ("I\'ll call you").',
          ],
        },
        readingQuestions: [
          { id: 'd09_i_r1', focus: 'main_idea', question: 'What decides which future form English speakers choose?', options: ['How settled the arrangement or evidence is', 'How old the speaker is', 'Whether the speaker likes coffee', 'Alphabetical order of verbs'], correctIndex: 0, explanation: 'Paragraph 1 notes each form signals how settled a timetable, calendar plan, or intention is.' },
          { id: 'd09_i_r2', focus: 'detail', question: 'What does "I\'m meeting Claire at nine" communicate?', options: ['A vague wish for next year', 'A confirmed calendar arrangement between speakers', 'An official train timetable', 'A refusal'], correctIndex: 1, explanation: 'Present Continuous marks an agreed time and appointment.' },
          { id: 'd09_i_r3', focus: 'inference', question: 'Which clause is ALWAYS kept in Present Simple despite future meaning?', options: ['A time clause introduced by "as soon as" or "until"', 'A spontaneous offer', 'An opinion starting with "I think..."', 'A promise after "Wait!"'], correctIndex: 0, explanation: 'Time conjunctions take Present Simple even when referring to tonight or tomorrow.' },
        ],
        writingActivity: {
          title: 'Write a Multi-Form Upcoming Week Plan',
          activityType: 'paragraph',
          instruction: 'Write a 5–6 sentence update about next week using: (1) one Present Simple public timetable, (2) one Present Continuous booked appointment, (3) one "probably won’t" estimate, and (4) one future time clause ("when / as soon as / before + Present Simple").',
          starterTemplate: 'Next week looks busy. My class/train starts at...\nOn Wednesday afternoon, I am meeting...\nI probably won\'t..., though as soon as I finish..., I\'ll...',
          targetWordCount: '65–100 words',
          checklist: [
            'Did you avoid placing "will" inside "when / until / as soon as" clauses?',
            'Did "probably" sit BEFORE "won’t" (or AFTER "will")?',
            'Are calendar appointments clearly marked with Present Continuous?',
          ],
          sampleResponse: "Next week stays busy, though well organized. My Monday train departs at 7:30, and I'm meeting our product designer at ten in Studio A to finalize layouts. Because Tuesday's schedule is packed, I probably won't go to the gym until Wednesday evening. As soon as I wrap up Tuesday's slides, I'll send everyone a quick confirmation.",
        },
        guidedPractice: [
          { id: 'd09_i_gp1', instruction: 'Remove incorrect "will" from time clause', prompt: 'I will message you when I will get home.', modelAnswer: "I'll message you when I get home." },
          { id: 'd09_i_gp2', instruction: 'Place "probably" accurately', prompt: 'He won’t attend the Friday seminar. (+ probably)', modelAnswer: "He probably won't attend the Friday seminar." },
        ],
        interactiveExercises: [
          { id: 'd09_i_ex1', type: 'sentence_correction', prompt: 'Fix the future time-clause mistake: "Please wait here until the receptionist will return."', correctAnswer: 'Please wait here until the receptionist returns.', acceptableAnswers: ['Please wait here until the receptionist gets back.'], hint: 'Drop "will" after "until" and add singular "-s" to "return".', explanation: 'Future time clauses starting with "until" take Present Simple.' },
          { id: 'd09_i_ex2', type: 'multiple_choice', prompt: 'Pick the sentence with accurate "probably" placement:', options: ["They won't probably accept a Friday change.", "They probably won't accept a Friday change.", "Probably they won't to accept a change.", "They will accepts probably the change."], correctAnswer: "They probably won't accept a Friday change.", hint: '"Probably" precedes negative "won’t".', explanation: 'Say "will probably" (affirmative) vs. "probably won’t" (negative).' },
          { id: 'd09_i_ex3', type: 'fill_in_blank', prompt: 'Complete with booked-arrangement tense: "We ___ having dinner with Uncle Ken at seven tomorrow—he already reserved the table."', correctAnswer: 'are', acceptableAnswers: ["'re"], hint: 'Settled personal calendar arrangement uses Present Continuous.', explanation: '"Are having" accurately frames an already booked appointment.' },
          { id: 'd09_i_ex4', type: 'reorder_words', prompt: 'Arrange a future time-clause sentence:', correctAnswer: "I'll call you as soon as I land.", acceptableAnswers: ["I will call you as soon as I land"], hint: 'Main promise uses "\'ll call"; "as soon as" clause uses simple "land".', explanation: 'Pair main future promise cleanly with Present Simple time clause.' },
          {
            id: 'd09_i_ex5',
            type: 'matching',
            prompt: 'Match each future nuance to its matching English form:',
            matchingPairs: [
              { left: 'Official bus departure', right: 'The coach leaves at 6:15.' },
              { left: 'Confirmed dentist visit', right: "I'm seeing my dentist on Thursday." },
              { left: 'Dark storm clouds overhead', right: "It's going to pour any minute!" },
              { left: 'Quick spontaneous offer', right: "Hang on, I'll hold the elevator!" },
            ],
            hint: 'Classify timetable vs. appointment vs. visible clue vs. instant reaction.',
            explanation: 'Choosing by certainty level makes future tense intuitive.' },
        ],
        dailyQuiz: [
          { id: 'd09_int_q1', question: 'Which sentence handles the "before" time clause accurately?', options: ["I'll review notes before the speaker will arrive.", "I'll review notes before the speaker arrives.", 'I review notes before the speaker will arrives.', "I'm reviewing notes before will arrive the speaker."], correctIndex: 1, explanation: 'Use Present Simple ("arrives") inside "before" time clauses.' },
          { id: 'd09_int_q2', question: 'Select the accurate negative probability sentence:', options: ["It won't probably rain tonight.", "It probably won't rain tonight.", "It will probably not rains tonight.", "It going to probably not rain."], correctIndex: 1, explanation: '"Probably" goes BEFORE negative "won’t".' },
          { id: 'd09_int_q3', question: 'When is Present Continuous ("I\'m meeting...") best?', options: ['When you have an agreed appointment at a specific time/place', 'When forecasting stock prices 10 years ahead', 'When reacting to a spilled cup right now', 'When stating an eternal science fact'], correctIndex: 0, explanation: 'Present Continuous signals confirmed calendar plans.' },
          { id: 'd09_int_q4', question: 'What does "Chances are they\'ll postpone it" mean?', options: ['It is impossible to postpone', 'It is quite likely they will move it to a later time', 'They already canceled it last week', 'Nobody knows what postpone means'], correctIndex: 1, explanation: '"Chances are..." introduces a likely prediction, and "postpone" means delay.' },
          { id: 'd09_int_q5', question: 'Which sentence describes a fixed public timetable?', options: ['Our gate closes at 8:20 tomorrow.', 'I think our gate is closing eventually.', "Look! The gate will probably closing.", 'We are going to close the sky.'], correctIndex: 0, explanation: 'Published departure/closing hours use Present Simple.' },
        ],
        commonMistakes: [
          { incorrect: "Don't leave until I will come back.", correct: "Don't leave until I come back.", why: 'Drop "will" after "until".' },
          { incorrect: "I'll go to meet my client at 2 p.m. as scheduled last week.", correct: "I'm meeting my client at 2 p.m.", why: 'Pre-scheduled meetings sound far more natural in Present Continuous than "will".' },
        ],
        revisionSummary: 'Today you mastered English’s four-part future spectrum, "will/won’t + probably" placement, and Present Simple inside future time clauses.',
        dailyChallenge: {
          title: 'Four-Future Morning Brief',
          task: 'Record 4 short sentences about tomorrow using (1) one timetable ("starts at"), (2) one booked plan ("I\'m meeting"), (3) one evidence guess ("going to"), and (4) one "as soon as + Present Simple" promise.',
          successTip: 'Keep "will" completely out of the "as soon as" clause.',
        },
        completionCriteria: ['Master 4 future forms & time clauses', 'Complete audio & reading checks', 'Finish 5 exercises', 'Score 70%+ on Quiz'],
      },
      Advanced: {
        level: 'Advanced',
        cefrReference: 'C1-C2',
        title: 'Day 09 · Advanced Future Aspect: Future Continuous, Future Perfect & "Be Due To"',
        subtitle: 'Projecting mid-action progress ("will be flying"), completed milestones ("will have finished"), and formal schedules ("is due to / set to")',
        introduction:
          'At C1–C2 level, expressing the future involves framing exact viewpoints across time: looking at an action still underway at a future hour (Future Continuous), looking back at a completed milestone by a deadline (Future Perfect), and signaling official projections ("is due to", "is bound to").',
        learningObjectives: [
          'Use Future Continuous ("will be + -ing") both for actions in progress at a future time AND polite inquiries ("Will you be using...").',
          'Use Future Perfect ("will have + V3") with "by + deadline" to project completed milestones accurately.',
          'Deploy concise formal future expressions ("be due to", "be set to", "be about to", "be bound to").',
          'Avoid Future Continuous / Future Perfect errors in time clauses ("By the time you have landed...").',
        ],
        estimatedMinutes: 25,
        mainExplanation: {
          whatItMeans:
            'Advanced future tenses let you step forward in imagination and look around—either observing an action happening mid-stride ("At 3 p.m., we\'ll be reviewing slides") or standing past a deadline looking backward ("By Friday, we\'ll have finalized every contract").',
          whenUsed:
            'Project milestone forecasts, polite requests checking someone’s plans without pressuring them, formal announcements, and travel logistics.',
          howItWorks:
            '1) Mid-action future: Subject + will be + -ing ("This time tomorrow I\'ll be boarding"). 2) Completed by deadline: Subject + will have + V3 ("By June, she will have lived here ten years"). 3) Polite check: "Will you be heading past the station later?" sounds far less pushy than "Can you drive me?". 4) Expected certainty: "be due to" (scheduled), "be bound to" (virtually certain).',
          correctVsIncorrect: [
            { incorrect: 'By next Friday, we will finish all 12 onboarding sessions.', correct: 'By next Friday, we will have finished all 12 onboarding sessions.', why: '"By + future deadline" focuses on completion BEFORE or AT that boundary, calling for Future Perfect ("will have finished").' },
            { incorrect: 'Will you use the projector at three? (sounds slightly blunt for borrowing)', correct: 'Will you be using the projector around three?', why: 'Future Continuous frames a polite, low-pressure inquiry about someone’s existing routine.' },
          ],
          whyMistakesHappen:
            'Learners default to simple "will + V1" after "By next month...", losing the completed-milestone precision of Future Perfect, or confuse "be due to" (scheduled) with "be bound to" (inevitable).',
          comparisons: [
            {
              relatedConcept: 'Be due to vs. Be about to vs. Be bound to',
              differenceSummary: '"Due to" = expected on a timetable/deadline; "about to" = happening within seconds; "bound to" = virtually guaranteed by nature/logic.',
              contrastExampleA: 'The train is due to arrive at 6:05, and boarding is about to begin.',
              contrastExampleB: 'Rushing without backups is bound to create avoidable slips.',
            },
          ],
          everydayUsageNotes: [
            'Using "By the time + Present Simple/Present Perfect, [Subject] will have + V3" pairs naturally in strategic planning updates.',
          ],
        },
        grammarFocusSummary:
          'Master Module 12 Future Continuous & Future Perfect alongside Modals of Probability and Formal Register.',
        grammarRules: [
          {
            ruleTitle: 'Future Perfect Deadline Rule',
            pattern: 'By [future point] / By the time + [Present], + Subject + will have + V3',
            explanation: 'Use when emphasizing that an outcome will already stand completed at a future benchmark.',
            examples: ['By noon tomorrow, everyone will have received the revised agenda.'],
          },
          {
            ruleTitle: 'Polite Future Continuous Inquiry',
            pattern: 'Will you be + [verb-ing] + [future time]?',
            explanation: 'Asks unobtrusively about someone’s existing plan before asking a favor.',
            examples: ['Will you be stopping by the post office on your way back?'],
          },
        ],
        vocabularyList: [
          { id: 'd09_a_v1', word: 'be due to', partOfSpeech: 'phrase', meaning: 'scheduled or expected to happen or arrive at a set time', example: 'The regional briefing is due to wrap up at four.', collocation: 'due to open' },
          { id: 'd09_a_v2', word: 'be bound to', partOfSpeech: 'phrase', meaning: 'virtually certain or inevitable to happen', example: 'Leaving out clear instructions is bound to prompt follow-up emails.', collocation: 'bound to happen' },
          { id: 'd09_a_v3', word: 'be on the verge of', partOfSpeech: 'phrase', meaning: 'very close to experiencing or doing something', example: 'Our city is on the verge of launching contactless ferry passes.', collocation: 'on the verge of + -ing' },
          { id: 'd09_a_v4', word: 'milestone', partOfSpeech: 'noun', pronunciationGuide: '/ˈmaɪlstoʊn/', meaning: 'a significant checkpoint marking progress toward a goal', example: 'By Week 3, learners will have crossed several communication milestones.', collocation: 'key milestone' },
          { id: 'd09_a_v5', word: 'contingency', partOfSpeech: 'noun', pronunciationGuide: '/kənˈtɪndʒənsi/', meaning: 'a backup arrangement prepared in case an unexpected problem occurs', example: "We've built a clear contingency plan if Friday's ferry stalls.", collocation: 'contingency plan' },
          { id: 'd09_a_v6', word: 'wrap up', partOfSpeech: 'phrasal verb', meaning: 'bring an activity, discussion, or phase to completion', example: "By five o'clock, I'll have wrapped up every client summary.", collocation: 'wrap up by noon' },
        ],
        usefulPhrases: [
          { id: 'd09_a_p1', phrase: 'This time next week, I’ll be...', meaning: 'Vivid contrast projecting mid-action future scene', whenToUse: 'Anticipating travel, milestones, or shifts', example: 'This time next week, I’ll be hiking along the coast.' },
          { id: 'd09_a_p2', phrase: 'Will you be needing [X] later?', meaning: 'Extra-courteous check before borrowing or moving something', whenToUse: 'Workplace, home, or shared study spaces', example: 'Will you be needing the quiet booth after three?' },
          { id: 'd09_a_p3', phrase: 'By the time [X happens], we’ll have...', meaning: 'Project completed milestone relative to another future event', whenToUse: 'Schedules, logistics, project timelines', example: 'By the time guests arrive, we’ll have tested all microphones.' },
        ],
        dialogue: {
          title: 'Finalizing Summit Logistics',
          setting: 'Two planners verify milestones and courteous handoffs.',
          lines: [
            { speaker: 'Elena', text: "Just checking timelines—by the time our keynote speaker lands at four, we'll have finalized the welcome packets, won't we?" },
            { speaker: 'Marcus', text: "Yes, print delivery is due to arrive by two, and Nadia will be assembling badges all afternoon." },
            { speaker: 'Elena', text: 'Great. By the way, will you be driving past the south terminal around 3:45?' },
            { speaker: 'Marcus', text: "Actually, yes—I'll pick up the extra cables along the way. Wait, skipping backups would be bound to cause stress tomorrow!" },
          ],
        },
        speakingActivity: {
          title: 'Natural Future Perfect & Polite Future Continuous',
          instruction: 'Keep "will have" smooth (/wɪl‿əv/) and lift tone politely on "Will you be..." inquiries.',
          targetPhrase: 'By the end of this month, I will have practiced thirty structured English lessons. Will you be joining tomorrow’s review?',
          followUpPrompt: 'Speak 2 sentences projecting what you will have completed by Day 30 plus one scheduled "is due to" event.',
          sampleResponse: "By Day 30, I'll have built much sharper listening accuracy, and our quarterly report is due to ship next Thursday.",
          pronunciationTip: 'Contract "will have" naturally as "I’ll have" (/aɪləv/) in connected speech.',
        },
        listeningActivity: {
          title: 'Airport Expansion Briefing',
          speakerContext: 'Listen to a project update using Future Continuous, Future Perfect, and formal projections.',
          scriptLines: [
            { speaker: 'Director', text: 'Good morning. The renovated North Wing is due to open on November 12, and staff are currently completing final checks.' },
            { speaker: 'Director', text: 'This time next Thursday, passenger shuttles will already be running along the new loop, and by midnight Sunday technicians will have migrated every departure screen cleanly.' },
            { speaker: 'Director', text: 'Of course, launching a hub of this scale is bound to prompt first-week questions, so extra volunteers will be greeting travelers at all exits.' },
          ],
          questions: [
            { id: 'd09_a_l1', focus: 'main_idea', question: 'What milestone will technicians achieve by midnight Sunday?', options: ['Migrating all departure screens cleanly', 'Opening a new train station downtown', 'Replacing passenger shuttles', 'Canceling November 12 flights'], correctIndex: 0, explanation: 'Future Perfect states: "by midnight Sunday technicians will have migrated every departure screen cleanly."' },
            { id: 'd09_a_l2', focus: 'detail', question: 'Why are extra volunteers stationed at exits?', options: ['A launch this big is bound to generate first-week questions', 'Shuttle drivers went on holiday', 'Screens broke permanently', 'Tickets are free'], correctIndex: 0, explanation: 'He explains launching at this scale is "bound to prompt first-week questions."' },
            { id: 'd09_a_l3', focus: 'vocabulary', question: 'Which phrase signals an official timetable date?', options: ['is due to open', 'is bound to prompt', 'will have migrated', 'will already be running'], correctIndex: 0, explanation: '"Be due to" denotes a scheduled or expected arrival/launch.' },
          ],
        },
        readingPassage: {
          title: 'Politeness & Precision Beyond Simple "Will"',
          textType: 'Stylistic Grammar Note',
          paragraphs: [
            'Asking a colleague "Are you going to use the studio tomorrow?" can subtly sound like you are checking whether they forgot to cancel a plan, or even rushing them. Switching to Future Continuous—"Will you be using the studio tomorrow?"—frames the question around their natural routine, signaling zero pressure.',
            'Similarly, distinguishing Future Perfect ("By Friday, we’ll have compiled the feedback") from simple future clarifies whether Friday marks the finish line or merely the day work begins—a tiny distinction that keeps project expectations crystal clear.',
          ],
        },
        readingQuestions: [
          { id: 'd09_a_r1', focus: 'main_idea', question: 'Why does "Will you be using the studio?" feel more polite than "Are you going to..."?', options: ['It asks neutrally about an ongoing routine without implying pressure to change it', 'It orders the colleague out of the room', 'It uses Future Perfect', 'It refers only to past years'], correctIndex: 0, explanation: 'Paragraph 1 explains Future Continuous treats the listener’s plan neutrally without pressuring them.' },
          { id: 'd09_a_r2', focus: 'detail', question: 'What confusion does Future Perfect resolve in project updates?', options: ['Whether a future date marks completion vs. start of a task', 'How to spell "tomorrow"', 'Whether "due to" is an adjective', 'How many studios exist'], correctIndex: 0, explanation: 'Paragraph 2 clarifies Future Perfect marks Friday clearly as the completion benchmark.' },
          { id: 'd09_a_r3', focus: 'inference', question: 'When someone says "That change is bound to confuse newcomers," how certain are they?', options: ['Virtually certain based on logic/experience', 'Unsure (20% chance)', 'Talking about a bus timetable', 'Describing an event happening within 2 seconds'], correctIndex: 0, explanation: '"Bound to" signals near certainty.' },
        ],
        writingActivity: {
          title: 'Draft a Milestone Forecast & Courteous Inquiry',
          activityType: 'email',
          instruction: 'Write a 4–5 sentence project/study update incorporating: (1) one Future Perfect milestone with "By...", (2) one Future Continuous polite inquiry or mid-action forecast, and (3) one "be due to" or "be bound to" projection.',
          starterTemplate: 'Hi team,\nThe updated schedule is due to...\nBy ..., we will have...\nWill you be... around ...? Skipping clarity checks is bound to...',
          targetWordCount: '75–115 words',
          checklist: [
            'Did Future Perfect pair "will have + past participle (V3)" with a "By..." deadline?',
            'Did Future Continuous frame your question politely without pressuring?',
            'Did "due to / bound to" match scheduled vs. inevitable logic?',
          ],
          sampleResponse: "Hi team,\nThe autumn community guide is due to go live next Monday morning. By 4 p.m. Friday, our editors will have verified every local address and opening hour, while design will be formatting final print pages across the afternoon. Will you be reviewing the front-page note around two? Double-checking dates now is bound to prevent confusion once readers pick up copies next week.",
        },
        guidedPractice: [
          { id: 'd09_a_gp1', instruction: 'Convert to Future Perfect completion by deadline', prompt: 'By next month, she (complete) ___ all five design modules.', modelAnswer: 'will have completed' },
          { id: 'd09_a_gp2', instruction: 'Pick "due to", "about to", or "bound to"', prompt: 'The plane is ___ land in 10 minutes per schedule; hurrying without checking tags is ___ cause lost bags.', modelAnswer: 'due to / bound to' },
        ],
        interactiveExercises: [
          { id: 'd09_a_ex1', type: 'fill_in_blank', prompt: 'Complete Future Perfect: "By the time you finish breakfast tomorrow, the courier ___ delivered your package."', correctAnswer: 'will have', acceptableAnswers: ["'ll have"], hint: 'Deadline "By the time..." + completed past participle "delivered".', explanation: 'Use "will have + V3" when an action stands completed by a future point.' },
          { id: 'd09_a_ex2', type: 'multiple_choice', prompt: 'Which question makes the most courteous, low-pressure request before borrowing a colleague’s car?', options: ['Will you drive your car at lunch or give it to me?', 'Will you be using your car during lunch today?', 'Are you bound to use your car?', 'Will you have used your car yet?'], correctAnswer: 'Will you be using your car during lunch today?', hint: 'Future Continuous checks ongoing plans unobtrusively.', explanation: '"Will you be + -ing?" respects the listener’s existing plans.' },
          { id: 'd09_a_ex3', type: 'sentence_correction', prompt: 'Fix the projection expression & deadline form: "By 2028, our city is bound to building three lines, and the mayor\'s train is bound to arrive at 9:05 sharp per timetable."', correctAnswer: 'By 2028, our city will have built three lines, and the mayor’s train is due to arrive at 9:05 sharp.', acceptableAnswers: ['By 2028, our city will have built three new lines, and the mayor’s train is due to arrive at 9:05 sharp.'], hint: '"By 2028" -> Future Perfect ("will have built"), and timetable arrival -> "due to arrive" (not "bound to").', explanation: 'Distinguishes completed benchmark from scheduled timetable ("due to").' },
          { id: 'd09_a_ex4', type: 'reorder_words', prompt: 'Form an accurate Future Continuous scene:', correctAnswer: 'This time next week, we will be boarding our ferry.', acceptableAnswers: ["This time next week, we'll be boarding our ferry"], hint: 'Open with "This time next week," then "we will be boarding...".', explanation: 'Projects an action unfolding mid-moment in the future.' },
          {
            id: 'd09_a_ex5',
            type: 'matching',
            prompt: 'Match each advanced future pattern to its exact nuance:',
            matchingPairs: [
              { left: 'will have finished', right: 'Completed before a future deadline' },
              { left: 'will be traveling', right: 'In progress at a future point / polite inquiry' },
              { left: 'is due to open', right: 'Expected per official schedule' },
              { left: 'is bound to improve', right: 'Virtually certain by logic' },
            ],
            hint: 'Notice completion vs. mid-progress vs. schedule vs. inevitability.',
            explanation: 'Nuanced future phrasing keeps forecasts exact.' },
        ],
        dailyQuiz: [
          { id: 'd09_adv_q1', question: 'Select the accurate Future Perfect sentence:', options: ['By June, I will be completing ten months here.', 'By June, I will have worked here for ten months.', 'By June, I have worked here ten months.', 'By June, I am due to worked ten months.'], correctIndex: 1, explanation: '"By + future date" + accumulated milestone calls for "will have + V3".' },
          { id: 'd09_adv_q2', question: 'Which expression warns of a virtually inevitable consequence?', options: ['is due to happen', 'is bound to happen', 'is about to arriving', 'will be happening politely'], correctIndex: 1, explanation: '"Be bound to" conveys near-certainty.' },
          { id: 'd09_adv_q3', question: 'Why ask "Will you be passing the pharmacy later?" instead of "Can you go to the pharmacy?"?', options: ['It checks gently whether the errand already fits their route', 'It expresses annoyance', 'It refers to yesterday’s errands', 'It uses passive voice'], correctIndex: 0, explanation: 'Future Continuous avoids sounding demanding by asking about their existing plan first.' },
          { id: 'd09_adv_q4', question: 'Fix the future time clause: "By the time they ___ the venue, we\'ll have set up every chair."', options: ['will reach', 'reach', 'reached', 'would reach'], correctIndex: 1, explanation: 'Even with Future Perfect in the main clause, "By the time" takes Present Simple ("reach") or Present Perfect ("have reached").' },
          { id: 'd09_adv_q5', question: 'What does "on the verge of launching" mean?', options: ['Abandoned two years ago', 'About to launch very soon', 'Completely impossible to launch', 'Already finished five months ago'], correctIndex: 1, explanation: '"On the verge of + -ing" means right at the brink of starting.' },
        ],
        commonMistakes: [
          { incorrect: 'By Friday I will finish the entire book.', correct: 'By Friday I will have finished the entire book.', why: 'Pair "By [deadline]" with "will have + V3" when highlighting completion.' },
          { incorrect: 'The bus is bound to arrive at 8:10 according to the sign.', correct: 'The bus is due to arrive at 8:10 according to the sign.', why: 'Timetable arrivals use "due to", not "bound to".' },
        ],
        revisionSummary: 'Today you mastered Future Continuous (mid-action & polite inquiries), Future Perfect ("by + deadline"), and formal markers ("due to", "bound to", "on the verge of").',
        dailyChallenge: {
          title: 'Two-Point Horizon Check',
          task: 'Say aloud one milestone you will have reached by Day 30 ("By Day 30, I’ll have..."), one polite "Will you be..." check, and one "is bound to..." insight.',
          successTip: 'Ensure "will have" connects cleanly to the past participle V3.',
        },
        completionCriteria: ['Master Future Continuous, Future Perfect & due/bound to', 'Complete listening & reading checks', 'Pass 5 exercises', 'Score 70%+ on Quiz'],
      },
    },
  },
];
