import {
  AcademyCourseLevelId,
  AcademySkillLessonContent,
  LessonExampleSentenceItem,
  LessonInteractiveExerciseSpec,
  LessonMistakeItem,
  LessonQuizQuestionSpec,
  SkillCourseLevelContent,
  SkillDialogueLine,
  SkillVocabularyHighlight,
} from '../../types/englishAcademy';

interface ListeningTopicSpec {
  topicId: string;
  title: string;
  introduction: string;
  objectives: string[];
  relatedGrammarTopicIds: string[];
  keyVocabulary: SkillVocabularyHighlight[];
  levels: Record<
    AcademyCourseLevelId,
    {
      focus: string;
      explanation: string;
      keyStrategies: string[];
      usefulExpressions: Array<{ expression: string; meaning: string; example: string }>;
      examples: LessonExampleSentenceItem[];
      scriptTitle: string;
      speakerContext: string;
      scriptLines: SkillDialogueLine[];
      guidedInstruction: string;
      guidedPrompt: string;
      guidedModel: string;
      commonMistakes: LessonMistakeItem[];
    }
  >;
  exercises: LessonInteractiveExerciseSpec[];
  quiz: LessonQuizQuestionSpec[];
  summary: string;
}

function buildListeningLesson(spec: ListeningTopicSpec): AcademySkillLessonContent {
  const buildLevel = (level: AcademyCourseLevelId): SkillCourseLevelContent => {
    const l = spec.levels[level];
    return {
      level,
      cefrReference: level === 'Beginner' ? 'A1-A2' : level === 'Intermediate' ? 'B1-B2' : 'C1-C2',
      focus: l.focus,
      explanation: l.explanation,
      keyStrategies: l.keyStrategies,
      usefulExpressions: l.usefulExpressions,
      examples: l.examples,
      audioScript: {
        title: l.scriptTitle,
        speakerContext: l.speakerContext,
        scriptLines: l.scriptLines,
      },
      guidedPractice: [
        {
          id: `${spec.topicId}_${level.toLowerCase()}_gp1`,
          instruction: l.guidedInstruction,
          prompt: l.guidedPrompt,
          modelAnswer: l.guidedModel,
        },
      ],
      commonMistakes: l.commonMistakes,
    };
  };

  return {
    topicId: spec.topicId,
    skillArea: 'listening',
    title: spec.title,
    objectives: spec.objectives,
    introduction: spec.introduction,
    keyVocabulary: spec.keyVocabulary,
    levelVariants: {
      Beginner: buildLevel('Beginner'),
      Intermediate: buildLevel('Intermediate'),
      Advanced: buildLevel('Advanced'),
    },
    interactiveExercises: spec.exercises,
    quiz: spec.quiz,
    relatedGrammarTopicIds: spec.relatedGrammarTopicIds,
    summary: spec.summary,
  };
}

const LISTENING_SPECS: ListeningTopicSpec[] = [
  {
    topicId: 'en_listening_t01',
    title: 'Understanding everyday greetings and introductions',
    introduction:
      'In real life, greetings happen quickly. Training your ear for names, countries, jobs, and polite opening phrases helps you follow first conversations without stress.',
    objectives: [
      'Catch names, cities, and roles cleanly during natural introductions.',
      'Recognize fast casual greetings versus polite workplace greetings.',
      'Respond appropriately when you need someone to repeat a name.',
    ],
    relatedGrammarTopicIds: ['en_gram_m01_t07', 'en_gram_m15_t08'],
    keyVocabulary: [
      { word: 'catch', partOfSpeech: 'verb', pronunciationGuide: '/kætʃ/', meaning: 'Hear and understand clearly ("Sorry, I did not catch your name").', example: 'Could you repeat that? I didn’t quite catch your last name.' },
      { word: 'originally', partOfSpeech: 'adverb', pronunciationGuide: '/əˈrɪdʒ.ən.əl.i/', meaning: 'From the beginning or home place.', example: 'I’m originally from Lahore, though I live in Manchester now.' },
      { word: 'pleasure', partOfSpeech: 'noun', pronunciationGuide: '/ˈpleʒ.ər/', meaning: 'A polite feeling of enjoyment when meeting someone.', example: 'It’s a pleasure to finally meet you in person.' },
    ],
    levels: {
      Beginner: {
        focus: 'Catching names, hometowns, and simple "How are you?" answers.',
        explanation: 'Listen for stressed key words: the greeting ("Hi / Good morning"), the name after "I’m...", and the city after "from...". Ignore small filler words at first.',
        keyStrategies: [
          'Focus first on stressed words: name, place, and occupation.',
          'Listen for polite questions returning to you: "And how about you?"',
        ],
        usefulExpressions: [
          { expression: 'Nice to meet you!', meaning: 'Standard polite reply on first meeting.', example: 'Hi Sam, nice to meet you!' },
          { expression: "Sorry, I didn't catch your name.", meaning: 'Polite request to repeat a name.', example: "Sorry, I didn't catch your name—could you spell it?" },
        ],
        examples: [
          { english: "Good morning! I'm Nora from Cairo, and this is my colleague Ben.", usageContext: 'Two-person introduction' },
          { english: "Not too bad, thanks! Just a little busy this morning.", usageContext: 'Common natural answer to "How are you?"' },
        ],
        scriptTitle: 'Community Center Welcome Desk',
        speakerContext: 'Receptionist welcoming a new visitor at normal beginner pace.',
        scriptLines: [
          { speaker: 'Maya', text: "Good morning! Welcome to Oakwood Center. I'm Maya." },
          { speaker: 'Hassan', text: "Hi Maya, I'm Hassan. Nice to meet you." },
          { speaker: 'Maya', text: 'Nice to meet you too, Hassan. Are you new to the neighborhood?' },
          { speaker: 'Hassan', text: 'Yes, I moved here from Amman last month. I work at a pharmacy nearby.' },
        ],
        guidedInstruction: 'Listen carefully and write down the three main facts about Hassan.',
        guidedPrompt: 'What is his name, where did he move from, and where does he work?',
        guidedModel: 'His name is Hassan, he moved from Amman last month, and he works at a nearby pharmacy.',
        commonMistakes: [
          { incorrect: 'Hearing "How are you?" as a detailed medical question', correct: 'Expect short natural replies like "Good, thanks" or "Pretty well".', why: 'In English, "How are you?" is usually a brief greeting.' },
        ],
      },
      Intermediate: {
        focus: 'Following linked introductions, job roles, and fast "How’s it going?" exchanges.',
        explanation: 'Speakers often link words together ("Nice t’meet you", "Where’re you based?"). Train yourself to recognize the whole phrase chunk rather than single isolated words.',
        keyStrategies: [
          'Listen for context clues like "based in", "transferred from", and "working on".',
          'Notice rising intonation when someone expects a reply back.',
        ],
        usefulExpressions: [
          { expression: 'Good to finally put a face to the name.', meaning: 'Friendly phrase when meeting someone you emailed before.', example: 'Hi Claire! Good to finally put a face to the name.' },
          { expression: "I'm based in...", meaning: 'My main home or office city is...', example: "I'm currently based in Birmingham." },
        ],
        examples: [
          { english: "Hey, how've you been keeping since last winter?", usageContext: 'Reconnecting greeting' },
          { english: "I coordinate logistics for the northern region.", usageContext: 'Workplace introduction' },
        ],
        scriptTitle: 'Regional Training Workshop Check-In',
        speakerContext: 'Two attendees meeting before a morning session.',
        scriptLines: [
          { speaker: 'Elena', text: "Hi there! Are you here for the customer communication workshop?" },
          { speaker: 'Rami', text: "Yes, I am. I'm Rami—I handle client support in the Leeds office." },
          { speaker: 'Elena', text: "Oh, great! I'm Elena, originally from Madrid, now based in Bristol. Have you been with the company long?" },
          { speaker: 'Rami', text: 'Just over two years. How about yourself?' },
        ],
        guidedInstruction: 'Summarize Elena and Rami’s roles and cities after listening once.',
        guidedPrompt: 'Where does Rami work, and where was Elena originally from?',
        guidedModel: 'Rami handles client support in Leeds; Elena is originally from Madrid and now based in Bristol.',
        commonMistakes: [
          { incorrect: 'Confusing "originally from" with current residence', correct: 'Track "now based in" vs "originally from".', why: 'Many speakers mention both their hometown and current city.' },
        ],
      },
      Advanced: {
        focus: 'Subtle register shifts, fast networking introductions, and pragmatic small talk.',
        explanation: 'At higher speeds, speakers compress pronouns and auxiliaries ("D’you know Maya?", "Been here long?"). Catching attitude, warmth, and follow-up hooks lets you join smoothly.',
        keyStrategies: [
          'Track implied context when speakers skip opening subjects ("Long commute today?").',
          'Notice transitional openers leading from small talk into business ("So, what brings you to...").',
        ],
        usefulExpressions: [
          { expression: 'What brings you to today’s forum?', meaning: 'Polite networking opener.', example: 'So, Daniel, what brings you to today’s forum?' },
          { expression: "I've heard great things about your team's work.", meaning: 'Warm professional compliment.', example: "Nice to meet you—I've heard great things about your team's design rollout." },
        ],
        examples: [
          { english: 'Fancy running into you here—are you presenting this afternoon?', usageContext: 'Unexpected encounter at a conference' },
        ],
        scriptTitle: 'Conference Coffee Break Networking',
        speakerContext: 'Fast-paced professional greeting and small-talk transition.',
        scriptLines: [
          { speaker: 'Priya', text: 'Excuse me—is anyone using this table? Terrible queues at the espresso bar today.' },
          { speaker: 'Jonas', text: "Not at all, please join me. I'm Jonas—I oversee product research at Northstar." },
          { speaker: 'Priya', text: "Priya, operations lead at Meridian. Actually, I've been following your sustainability rollout—very impressive." },
          { speaker: 'Jonas', text: 'Thank you! What brings Meridian to the summit this year?' },
        ],
        guidedInstruction: 'Listen for register cues and each speaker’s title.',
        guidedPrompt: 'Identify both speakers’ roles and the topic Priya brings up to build rapport.',
        guidedModel: 'Jonas oversees product research at Northstar; Priya leads operations at Meridian and compliments their sustainability rollout.',
        commonMistakes: [
          { incorrect: 'Missing elliptical openers like "Terrible queues today"', correct: 'Recognize omitted "There are..." as natural conversation style.', why: 'Fluent speakers frequently drop introductory subjects in casual remarks.' },
        ],
      },
    },
    exercises: [
      {
        id: 'list_t01_ex1',
        type: 'multiple_choice',
        prompt: 'In the beginner audio script, where did Hassan move from?',
        options: ['Cairo', 'Amman', 'Toronto', 'Leeds'],
        correctAnswer: 'Amman',
        hint: 'Listen to Hassan’s second line.',
        explanation: 'Hassan says: "I moved here from Amman last month."',
      },
      {
        id: 'list_t01_ex2',
        type: 'fill_in_blank',
        prompt: 'Complete the polite request: "Sorry, I did not _____ your name."',
        correctAnswer: 'catch',
        acceptableAnswers: ['catch'],
        hint: 'A short verb meaning hear clearly.',
        explanation: '"Sorry, I didn’t catch your name" is natural and polite.',
      },
    ],
    quiz: [
      {
        id: 'list_t01_q1',
        question: 'If a speaker says "I’m originally from Cairo, now based in Leeds," where do they currently live or work?',
        options: ['Cairo', 'Leeds', 'London', 'Unknown'],
        correctIndex: 1,
        explanation: '"Now based in..." introduces their current location.',
      },
      {
        id: 'list_t01_q2',
        question: 'What does "Good to finally put a face to the name" mean?',
        options: [
          'You forgot the person’s name.',
          'You previously communicated by text/email and are now meeting in person.',
          'You want to take a photo together.',
          'You are ending the conversation.',
        ],
        correctIndex: 1,
        explanation: 'It is a warm greeting when meeting someone you previously only knew via messages or emails.',
      },
    ],
    summary: 'Listen for stressed names, current vs original locations, and return questions to follow natural greetings effortlessly.',
  },
  {
    topicId: 'en_listening_t02',
    title: 'Numbers, dates, prices and times',
    introduction:
      'Missing a single digit in a price, gate number, time, or date changes everything. This lesson trains you to separate confusing sound pairs like 15/50 and track corrections.',
    objectives: [
      'Distinguish -teen (13–19) vs -ty (30–90) stress patterns accurately.',
      'Record dates, times, discounts, and phone numbers without losing digits.',
      'Spot self-corrections ("actually, make that 4:15 instead of 4:50").',
    ],
    relatedGrammarTopicIds: ['en_gram_m08_t01', 'en_gram_m13_t10'],
    keyVocabulary: [
      { word: 'quarter past', partOfSpeech: 'time phrase', pronunciationGuide: '/ˈkwɔːr.tər pɑːst/', meaning: '15 minutes after the hour (e.g., 3:15).', example: 'The train leaves at a quarter past seven.' },
      { word: 'total', partOfSpeech: 'noun', pronunciationGuide: '/ˈtoʊ.təl/', meaning: 'Final combined amount after tax or discounts.', example: 'Your total comes to forty-eight dollars fifty.' },
      { word: 'reschedule', partOfSpeech: 'verb', pronunciationGuide: '/ˌriːˈskedʒ.uːl/', meaning: 'Move an event to a new time or date.', example: 'We need to reschedule Tuesday’s checkup to Thursday at 2:30.' },
    ],
    levels: {
      Beginner: {
        focus: 'Listening for clear prices, clock times, and -teen vs -ty stress.',
        explanation: 'In "-teen" numbers (fourTEEN, fifTEEN), the second syllable is stressed and longer. In "-ty" numbers (FORty, FIFty), the FIRST syllable is stressed and short.',
        keyStrategies: [
          'Listen to which syllable sounds louder: fif-TEEN vs FIF-ty.',
          'Write digits immediately instead of spelling full words.',
        ],
        usefulExpressions: [
          { expression: 'That comes to $18.50.', meaning: 'Total price phrase at checkout.', example: 'With the discount, that comes to $18.50.' },
          { expression: 'From 9:15 to 10:30', meaning: 'Time span for meetings or classes.', example: 'Registration runs from 9:15 to 10:30.' },
        ],
        examples: [
          { english: 'The ticket is fifteen dollars—not fifty!', usageContext: 'Clear contrast of -teen vs -ty' },
          { english: 'Our appointment is on May fourteenth at half past two.', usageContext: 'Date + time' },
        ],
        scriptTitle: 'Train Station Ticket Counter',
        speakerContext: 'Clerk confirming ticket price, platform, and departure time.',
        scriptLines: [
          { speaker: 'Traveler', text: 'Hi, how much is a return ticket to Brighton for Tuesday, May 14th?' },
          { speaker: 'Clerk', text: 'A standard return is twenty-eight dollars, or eighteen fifty if you take the 10:40 train.' },
          { speaker: 'Traveler', text: '10:40 sounds good. Which platform does it leave from?' },
          { speaker: 'Clerk', text: 'Platform 16—oh, sorry, check the screen: it changed to Platform 6 today.' },
        ],
        guidedInstruction: 'Note the final price, train time, and corrected platform number.',
        guidedPrompt: 'What is the ticket price for 10:40, and which platform should the traveler go to?',
        guidedModel: 'Price: $18.50; Departure: 10:40; Corrected Platform: Platform 6.',
        commonMistakes: [
          { incorrect: 'Stopping listening after hearing "Platform 16"', correct: 'Wait through "oh, sorry, check the screen: it changed to..."', why: 'Real-life announcements and bookings frequently include last-second corrections.' },
        ],
      },
      Intermediate: {
        focus: 'Dates, percentages, grouped phone numbers, and price revisions.',
        explanation: 'Native speakers group long phone or order numbers into 3- or 4-digit rhythms ("oh-seven-nine... double-four..."), and say "double" or "triple" for repeated numbers.',
        keyStrategies: [
          'Expect phrases like "double two" (22) and "oh" for zero (0).',
          'Watch out for distractors ("normally $60, today $42").',
        ],
        usefulExpressions: [
          { expression: 'Actually, let me double-check—make that...', meaning: 'Self-correction signal.', example: 'It was $340—actually, make that $314 after the voucher.' },
          { expression: 'Twenty percent off the original price', meaning: 'Discount description.', example: 'Members save twenty percent off the regular fee.' },
        ],
        examples: [
          { english: 'Call us on 020-7946-0822 before Friday the 23rd.', usageContext: 'Grouped phone number + date' },
        ],
        scriptTitle: 'Dental Clinic Appointment Call',
        speakerContext: 'Receptionist confirming a rescheduled appointment and fee.',
        scriptLines: [
          { speaker: 'Receptionist', text: 'Good afternoon, Harbor Dental. Your checkup with Dr. Patel was booked for June 13th at 3:50.' },
          { speaker: 'Patient', text: 'That’s right. Can we move it to the following week?' },
          { speaker: 'Receptionist', text: 'Let’s see—we have Thursday, June 19th at 2:15. The consultation fee is $75, or $60 with your health card.' },
          { speaker: 'Patient', text: 'I’ll bring the card. Thanks!' },
        ],
        guidedInstruction: 'Track the original date vs the final confirmed date, time, and fee.',
        guidedPrompt: 'When is the new appointment and how much will the patient pay with a health card?',
        guidedModel: 'Thursday, June 19th at 2:15 PM; fee is $60 with a health card.',
        commonMistakes: [
          { incorrect: 'Writing the cancelled date (June 13th) instead of the rescheduled one', correct: 'Circle the final agreed date after confirmation.', why: 'Listeners often capture the first number mentioned and miss updates.' },
        ],
      },
      Advanced: {
        focus: 'Rapid quarterly metrics, decimal rates, and multi-condition pricing.',
        explanation: 'In meetings and briefings, numbers carry comparisons ("up from 14.5% to 19.8%", "roughly three-quarters"). Distinguish absolute figures from percentage changes.',
        keyStrategies: [
          'Pair every number with its label: % change vs total units vs target.',
          'Listen for qualifiers: "just under", "roughly", "barely", "capped at".',
        ],
        usefulExpressions: [
          { expression: 'A year-on-year increase of 12.4%', meaning: 'Comparison to same period last year.', example: 'Attendance showed a year-on-year increase of 12.4%.' },
        ],
        examples: [
          { english: 'Roughly two-thirds of orders—around 680 units—arrived ahead of the 15th.', usageContext: 'Approximate vs exact figures' },
        ],
        scriptTitle: 'Quarterly Operations Update',
        speakerContext: 'Brief spoken report comparing Q1 and Q2 figures.',
        scriptLines: [
          { speaker: 'Manager', text: 'Quick update on regional deliveries: in Q1 we averaged 1,450 parcels weekly, rising to 1,680 in Q2.' },
          { speaker: 'Manager', text: 'On-time rates climbed from 89.5% to 94.2%, though peak-hour surcharges added roughly 1.8% to courier costs.' },
        ],
        guidedInstruction: 'Extract Q2 parcel volume and the exact Q2 on-time rate.',
        guidedPrompt: 'What were Q2 weekly parcels and Q2 on-time percentage?',
        guidedModel: '1,680 parcels weekly and 94.2% on-time.',
        commonMistakes: [
          { incorrect: 'Mixing Q1 baseline numbers with Q2 current numbers', correct: 'Write two tiny columns: Old vs New while listening.', why: 'Reports always cite previous benchmarks before current results.' },
        ],
      },
    },
    exercises: [
      {
        id: 'list_t02_ex1',
        type: 'multiple_choice',
        prompt: 'In the ticket counter conversation, which platform did the 10:40 train change to?',
        options: ['Platform 16', 'Platform 6', 'Platform 14', 'Platform 10'],
        correctAnswer: 'Platform 6',
        hint: 'Listen to the clerk’s correction at the very end.',
        explanation: 'The clerk first said Platform 16, then corrected it: "it changed to Platform 6 today."',
      },
      {
        id: 'list_t02_ex2',
        type: 'multiple_choice',
        prompt: 'Which syllable carries the main stress in "FIFty"?',
        options: ['The second syllable (-ty)', 'The first syllable (FIF-)', 'Equal stress on both', 'No stress'],
        correctAnswer: 'The first syllable (FIF-)',
        hint: 'Compare FIF-ty vs fif-TEEN.',
        explanation: 'Multiples of ten (-ty) stress the first syllable.',
      },
    ],
    quiz: [
      {
        id: 'list_t02_q1',
        question: 'When a speaker says "oh-double-seven-four", what digits should you write?',
        options: ['074', '0774', '7740', '07774'],
        correctIndex: 1,
        explanation: '"Oh" is zero (0), and "double seven" means two sevens (77), giving 0774.',
      },
      {
        id: 'list_t02_q2',
        question: 'Why do English listening tasks often include phrases like "Wait—actually it moved to..."?',
        options: [
          'To test whether you keep listening after the first number for self-corrections.',
          'Because numbers cannot be repeated.',
          'To teach slang.',
          'Because dates have no fixed rules.',
        ],
        correctIndex: 0,
        explanation: 'Natural speakers frequently self-correct dates, prices, and platforms mid-sentence.',
      },
    ],
    summary: 'Distinguish -teen/-ty stress, group digits cleanly, and always stay alert for mid-sentence corrections.',
  },
  {
    topicId: 'en_listening_t03',
    title: 'Short daily conversations',
    introduction:
      'Everyday errands—asking neighbors for favors, agreeing on meeting times, or sorting out weekend plans—rely on quick back-and-forth exchanges and unspoken agreement cues.',
    objectives: [
      'Identify who wants what and what final decision two speakers reach.',
      'Recognize polite hesitation ("Actually, Tuesday is tough for me").',
      'Catch modal clues like "Could you...", "How about...", and "Sounds good".',
    ],
    relatedGrammarTopicIds: ['en_gram_m14_t02', 'en_gram_m15_t08'],
    keyVocabulary: [
      { word: 'tie up', partOfSpeech: 'phrasal verb', pronunciationGuide: '/taɪ ʌp/', meaning: 'Busy or occupied with another commitment.', example: 'I’m tied up until 4 PM, so let’s talk after that.' },
      { word: 'works for me', partOfSpeech: 'phrase', pronunciationGuide: '/wɜːrks fɔːr miː/', meaning: 'A proposed time or plan is convenient.', example: 'Saturday morning at 10 works for me.' },
      { word: 'drop off', partOfSpeech: 'phrasal verb', pronunciationGuide: '/drɒp ɒf/', meaning: 'Deliver someone or something quickly along the way.', example: 'I can drop off the spare keys before work.' },
    ],
    levels: {
      Beginner: {
        focus: 'Following simple daily plans between friends, family, or roommates.',
        explanation: 'Look for three simple points in every short conversation: Topic (what are they talking about?), Problem/Detail, and Final Plan.',
        keyStrategies: [
          'Ask yourself: Did they agree on A, B, or a new option C?',
          'Listen for words of agreement ("Sure", "Sounds great", "Works for me").',
        ],
        usefulExpressions: [
          { expression: 'How about tomorrow evening?', meaning: 'Simple way to suggest a plan.', example: 'Are you free tonight?—No, how about tomorrow evening?' },
          { expression: 'No problem at all.', meaning: 'Warm agreement to a small favor.', example: 'Could you water the plants?—No problem at all.' },
        ],
        examples: [
          { english: "Shall we walk to the market?—Let's take the bus; it might rain.", usageContext: 'Changing a plan due to weather' },
        ],
        scriptTitle: 'Roommates Planning Dinner',
        speakerContext: 'Two roommates deciding what to cook and buy after work.',
        scriptLines: [
          { speaker: 'Nadia', text: 'Hey Ben, are you cooking tonight, or should we pick up groceries?' },
          { speaker: 'Ben', text: "I'm running late at the library. Could you grab pasta and tomatoes on your way home?" },
          { speaker: 'Nadia', text: 'Sure! Do we have olive oil left?' },
          { speaker: 'Ben', text: 'Plenty of olive oil—just grab some garlic bread too if the bakery is still open.' },
        ],
        guidedInstruction: 'List what Nadia needs to buy vs what they already have.',
        guidedPrompt: 'What should Nadia buy, and why isn’t Ben shopping?',
        guidedModel: 'Ben is running late at the library; Nadia should buy pasta, tomatoes, and garlic bread (they already have olive oil).',
        commonMistakes: [
          { incorrect: 'Assuming Nadia needs to buy everything mentioned in the chat', correct: 'Check affirmative vs negative answers ("Plenty of olive oil").', why: 'Items mentioned in questions are often things speakers already have.' },
        ],
      },
      Intermediate: {
        focus: 'Tracking negotiations, schedule swaps, and polite declines.',
        explanation: 'People rarely say a blunt "no" in daily English. Listen for softeners ("I’d love to, only...", "Would you mind if...") that signal a change of plan.',
        keyStrategies: [
          'Notice "Actually..." or "The thing is..."—a counter-proposal usually follows.',
          'Verify final confirmation rather than the initial suggestion.',
        ],
        usefulExpressions: [
          { expression: 'Would you mind if we pushed it back half an hour?', meaning: 'Polite request to delay a meeting.', example: 'Would you mind if we pushed lunch back to 1:30?' },
          { expression: "I'll text you when I'm outside.", meaning: 'Common arrival coordination.', example: "Sounds good—I'll text you when I'm outside." },
        ],
        examples: [
          { english: "Friday looks packed—could we aim for Saturday morning instead?", usageContext: 'Negotiating a meetup' },
        ],
        scriptTitle: 'Coordinating a Package Pickup',
        speakerContext: 'Two neighbors arranging a delivery favor by voice message.',
        scriptLines: [
          { speaker: 'Clara', text: 'Hi Omar, a parcel is arriving for me around 2 PM, and I’m stuck across town.' },
          { speaker: 'Omar', text: 'No worries! I have a call until 2:15, so leave a note telling the courier to ring Apartment 4B.' },
          { speaker: 'Clara', text: 'Amazing—thank you. Should I pick it up around 6:30 tonight?' },
          { speaker: 'Omar', text: 'Actually, I step out at 6:15 for gym class. Let’s do 7:45 if that works for you.' },
        ],
        guidedInstruction: 'Listen for the courier instruction and the final pickup time.',
        guidedPrompt: 'Which apartment should the courier ring, and what time will Clara collect the parcel?',
        guidedModel: 'Apartment 4B; Clara will collect it at 7:45 PM.',
        commonMistakes: [
          { incorrect: 'Picking 6:30 as the pickup time', correct: 'Notice Omar’s counter-proposal at 7:45.', why: 'Intermediate dialogues often reject the first proposed time politely.' },
        ],
      },
      Advanced: {
        focus: 'Pragmatic subtext, humor, understatement, and rapid turn-taking.',
        explanation: 'Fluent speakers rely on shared context, understatement ("It wasn’t exactly cheap"), and quick topic shifts. Pay attention to rising/falling tone to read sarcasm vs enthusiasm.',
        keyStrategies: [
          'Distinguish literal words from tone ("Oh, brilliant—another train delay" = frustration).',
          'Track rapid interruptions that resolve into shared action.',
        ],
        usefulExpressions: [
          { expression: 'Let’s play it by ear.', meaning: 'Decide later depending on how the situation develops.', example: 'If the traffic clears by five, we’ll meet downtown—otherwise let’s play it by ear.' },
        ],
        examples: [
          { english: "She seemed thrilled—well, mildly relieved at best.", usageContext: 'Recognizing understatement' },
        ],
        scriptTitle: 'Last-Minute Travel Plan Change',
        speakerContext: 'Two colleagues deciding between train and carpool in bad weather.',
        scriptLines: [
          { speaker: 'Devon', text: 'Have you seen the storm alert? The coastal line is already running twenty minutes behind.' },
          { speaker: 'Sana', text: 'Lovely timing, just what I needed today. Think we should bail on the 8:10 train and share a cab?' },
          { speaker: 'Devon', text: 'Splitting a cab beats standing on a windy platform, though the bridge gets jammed after eight.' },
          { speaker: 'Sana', text: 'Fair point. Let’s leave fifteen minutes early and take the tunnel instead.' },
        ],
        guidedInstruction: 'Identify the sarcasm and the final travel decision.',
        guidedPrompt: 'Does Sana actually think the delay is "lovely", and how do they decide to travel?',
        guidedModel: 'No, "Lovely timing" is ironic frustration; they decide to share a cab leaving 15 minutes early via the tunnel.',
        commonMistakes: [
          { incorrect: 'Taking ironic comments like "Lovely timing" literally', correct: 'Match words against the context (storm alert + delay).', why: 'Everyday English uses irony frequently for mild frustration.' },
        ],
      },
    },
    exercises: [
      {
        id: 'list_t03_ex1',
        type: 'multiple_choice',
        prompt: 'In the roommates dialogue, why does Ben ask Nadia to shop?',
        options: [
          'He dislikes cooking pasta.',
          'He is running late at the library.',
          'He forgot his wallet.',
          'The bakery is already closed.',
        ],
        correctAnswer: 'He is running late at the library.',
        hint: 'Check Ben’s first reply.',
        explanation: 'Ben says: "I’m running late at the library."',
      },
      {
        id: 'list_t03_ex2',
        type: 'multiple_choice',
        prompt: 'What does "Let’s play it by ear" mean in daily conversation?',
        options: [
          'Listen to music together.',
          'Keep plans flexible and decide as things happen.',
          'Cancel the plan immediately.',
          'Speak louder on the phone.',
        ],
        correctAnswer: 'Keep plans flexible and decide as things happen.',
        hint: 'Common idiomatic planning phrase.',
        explanation: '"Play it by ear" means decide flexibly based on how the situation unfolds.',
      },
    ],
    quiz: [
      {
        id: 'list_t03_q1',
        question: 'What usually follows "Actually, I have..." or "The thing is..." in a daily plan?',
        options: [
          'An enthusiastic yes',
          'A polite reason why the first idea does not work',
          'A goodbye greeting',
          'A dictionary definition',
        ],
        correctIndex: 1,
        explanation: 'These softeners politely introduce an obstacle or counter-proposal.',
      },
      {
        id: 'list_t03_q2',
        question: 'When listening to a casual chat, why should you focus on the final sentence?',
        options: [
          'It always repeats every grocery price.',
          'Speakers often confirm the final agreed time or plan right before saying goodbye.',
          'It is only polite small talk with no details.',
          'The main problem is never mentioned until the end.',
        ],
        correctIndex: 1,
        explanation: 'Plans frequently shift mid-conversation, so the final confirmation locks in the real plan.',
      },
    ],
    summary: 'Follow daily conversations by tracking Problem → Negotiation → Final Agreement and watching tone cues.',
  },
  {
    topicId: 'en_listening_t04',
    title: 'Instructions and announcements',
    introduction:
      'Public announcements at airports, clinics, offices, and events give critical rules and sequence steps—usually spoken once without pausing. Learning sequence markers keeps you one step ahead.',
    objectives: [
      'Follow multi-step instructions using sequence markers (first, next, before, once).',
      'Spot urgent changes, exceptions, and safety warnings in announcements.',
      'Distinguish mandatory rules from optional advice.',
    ],
    relatedGrammarTopicIds: ['en_gram_m11_t07', 'en_gram_m14_t06'],
    keyVocabulary: [
      { word: 'proceed', partOfSpeech: 'verb', pronunciationGuide: '/prəˈsiːd/', meaning: 'Move forward or go to a specified place.', example: 'Passengers in Group B may now proceed to Gate 12.' },
      { word: 'prior to', partOfSpeech: 'preposition', pronunciationGuide: '/ˈpraɪ.ər tuː/', meaning: 'Before (formal announcements).', example: 'Please switch off phones prior to entering the exam room.' },
      { word: 'delay', partOfSpeech: 'noun/verb', pronunciationGuide: '/dɪˈleɪ/', meaning: 'A period of waiting when something happens later than planned.', example: 'We apologize for the short delay in departure.' },
    ],
    levels: {
      Beginner: {
        focus: 'Simple classroom, clinic, and store step-by-step instructions.',
        explanation: 'Listen for imperative action verbs at the start of sentences ("Sign here", "Take a ticket", "Wait in Row B") and sequence words ("First", "Then", "Finally").',
        keyStrategies: [
          'Focus on the action verb: bring, wait, show, turn off, keep.',
          'Match numbers to zones: Desk 3, Window 2, Room 105.',
        ],
        usefulExpressions: [
          { expression: 'Please have your ID ready.', meaning: 'Hold your ID out before reaching the counter.', example: 'Please have your passport and ticket ready at the desk.' },
        ],
        examples: [
          { english: 'First, fill out the blue form. Then, bring it to Desk 2.', usageContext: 'Two-step counter instruction' },
        ],
        scriptTitle: 'Clinic Check-In Instructions',
        speakerContext: 'Receptionist giving clear arrival steps to patients.',
        scriptLines: [
          { speaker: 'Staff', text: 'Welcome everyone. First, please write your name and phone number on the sign-in sheet.' },
          { speaker: 'Staff', text: 'Next, keep your insurance card ready for Window 3. Do not sit in the back hallway—please wait in the main seating area until your name is called.' },
        ],
        guidedInstruction: 'Identify the two required steps and one rule NOT to break.',
        guidedPrompt: 'What should visitors do first, which window handles cards, and where should they wait?',
        guidedModel: '1) Write name and phone number; 2) Keep insurance card ready for Window 3; Wait in main seating area (not the back hallway).',
        commonMistakes: [
          { incorrect: 'Missing negative instructions ("Do not...")', correct: 'Pay sharp attention to "Do not", "Never", and "Except".', why: 'Ignoring negative imperatives leads to going to the wrong area.' },
        ],
      },
      Intermediate: {
        focus: 'Transit announcements, boarding groups, gate changes, and office briefings.',
        explanation: 'Announcements pack key data into short clauses: Reason + Affected Group + Action Required. Skip polite apologies ("We regret to inform...") and lock onto who must move where and when.',
        keyStrategies: [
          'Identify WHO the announcement applies to ("Passengers on Flight 402...").',
          'Note time shifts ("delayed by 25 minutes", "boarding closes at 6:10").',
        ],
        usefulExpressions: [
          { expression: 'Due to unforeseen weather conditions...', meaning: 'Standard explanation for transit delays.', example: 'Due to heavy fog, inbound trains are running 15 minutes late.' },
        ],
        examples: [
          { english: 'Passengers with tight connections should speak with staff at Desk 4 immediately.', usageContext: 'Targeted travel instruction' },
        ],
        scriptTitle: 'Airport Gate Change Announcement',
        speakerContext: 'Gate agent speaking over terminal PA system.',
        scriptLines: [
          { speaker: 'Announcer', text: 'Attention please, passengers traveling on Meridian Air Flight MA-218 to Dublin.' },
          { speaker: 'Announcer', text: 'Please note a gate change: boarding will now take place at Gate 14B instead of Gate 9.' },
          { speaker: 'Announcer', text: 'Priority boarding opens at 4:20 PM, followed by Groups 2 and 3. Prior to reaching the desk, please place small liquids in a clear bag.' },
        ],
        guidedInstruction: 'Note the flight number, new gate, and pre-desk requirement.',
        guidedPrompt: 'Which flight is affected, what is the new gate, and when does priority boarding open?',
        guidedModel: 'Flight MA-218 to Dublin; new gate 14B; priority boarding opens at 4:20 PM.',
        commonMistakes: [
          { incorrect: 'Going to Gate 9 after hearing "Gate 9"', correct: 'Listen for "instead of..."—the old gate is only a contrast!', why: 'Announcements cite old details to clarify changes.' },
        ],
      },
      Advanced: {
        focus: 'Conditional policies, multi-branch procedures, and rapid emergency/safety briefs.',
        explanation: 'Advanced workplace and public briefings combine conditions ("Should the alarm sound...", "Unless exempted..."). Listen for logical connectors like provided that, unless, and in the event of.',
        keyStrategies: [
          'Map IF/UNLESS branches cleanly: Condition → Required Action.',
          'Separate optional suggestions ("guests are welcome to...") from compulsory rules ("must be submitted by...").',
        ],
        usefulExpressions: [
          { expression: 'Unless notified otherwise, remain in your designated zone.', meaning: 'Default rule pending update.', example: 'Unless notified otherwise, submit drafts via the shared portal.' },
        ],
        examples: [
          { english: 'Should a power interruption occur, backup lighting will activate within five seconds.', usageContext: 'Formal safety conditional' },
        ],
        scriptTitle: 'Museum Tour & Security Briefing',
        speakerContext: 'Curator briefing visitors before entering a special exhibition.',
        scriptLines: [
          { speaker: 'Curator', text: 'Before stepping into the archive wing, kindly silence all mobile devices. Flash photography is strictly prohibited to protect original manuscripts, though handheld sketching is permitted provided you stay behind the brass barrier.' },
          { speaker: 'Curator', text: 'Guided audio headsets must be returned to the east foyer prior to exiting.' },
        ],
        guidedInstruction: 'Separate what is prohibited, conditionally allowed, and mandatory.',
        guidedPrompt: 'What condition applies to sketching, and where must headsets be returned?',
        guidedModel: 'Sketching is allowed provided you stay behind the brass barrier; headsets must be returned to the east foyer before exiting.',
        commonMistakes: [
          { incorrect: 'Assuming all creative activities are banned after hearing "strictly prohibited"', correct: 'Listen for contrast markers like "though" and "provided".', why: 'Announcements often permit exceptions right after stating a strict rule.' },
        ],
      },
    },
    exercises: [
      {
        id: 'list_t04_ex1',
        type: 'multiple_choice',
        prompt: 'In the airport announcement, where should Flight MA-218 passengers go?',
        options: ['Gate 9', 'Gate 14B', 'Gate 218', 'Desk 4'],
        correctAnswer: 'Gate 14B',
        hint: 'Notice "instead of Gate 9".',
        explanation: 'Boarding moved to Gate 14B instead of Gate 9.',
      },
      {
        id: 'list_t04_ex2',
        type: 'fill_in_blank',
        prompt: 'In the museum briefing, "_____ to exiting" means "before exiting".',
        correctAnswer: 'prior',
        acceptableAnswers: ['prior'],
        hint: 'Formal announcement word paired with "to".',
        explanation: '"Prior to" is the formal spoken equivalent of "before".',
      },
    ],
    quiz: [
      {
        id: 'list_t04_q1',
        question: 'When listening to an airport announcement, what does "instead of Gate 9" signal?',
        options: [
          'Gate 9 is the new correct gate.',
          'Gate 9 is the OLD gate you should avoid.',
          'Both gates are open.',
          'The flight is cancelled.',
        ],
        correctIndex: 1,
        explanation: '"Instead of X" always marks the replaced or canceled option.',
      },
      {
        id: 'list_t04_q2',
        question: 'Why must listeners pay special attention to "Do not..." or "Except..." in public briefings?',
        options: [
          'They mark optional friendly suggestions.',
          'They identify strict prohibitions or exceptions that reverse a general rule.',
          'They introduce speaker names only.',
          'They signal the announcement is over.',
        ],
        correctIndex: 1,
        explanation: 'Negative imperatives and exception words define crucial boundaries you could otherwise break.',
      },
    ],
    summary: 'Capture announcements accurately by filtering WHO, ACTION VERB, EXCEPTIONS, and UPDATED DETAILS.',
  },
  {
    topicId: 'en_listening_t05',
    title: 'Workplace conversations',
    introduction:
      'Workplace conversations move fast because teammates share background context. Learning to track ownership, deadlines, polite feedback, and action items keeps you confident in meetings and daily check-ins.',
    objectives: [
      'Identify who is responsible for each task and by what deadline.',
      'Recognize diplomatic disagreement and soft workplace feedback.',
      'Understand common workplace idioms and status phrases.',
    ],
    relatedGrammarTopicIds: ['en_gram_m14_t04', 'en_gram_m16_t01'],
    keyVocabulary: [
      { word: 'follow up', partOfSpeech: 'phrasal verb', pronunciationGuide: '/ˈfɒl.oʊ ʌp/', meaning: 'Check progress or send a reminder after an earlier step.', example: 'I will follow up with the supplier on Thursday morning.' },
      { word: 'bottleneck', partOfSpeech: 'noun', pronunciationGuide: '/ˈbɒt.əl.nek/', meaning: 'A point where work slows down because of limited capacity.', example: 'Manual approvals are creating a bottleneck in shipping.' },
      { word: 'on track', partOfSpeech: 'phrase', pronunciationGuide: '/ɒn træk/', meaning: 'Progressing as planned toward a goal or deadline.', example: 'Despite Tuesday’s delay, the launch is back on track.' },
    ],
    levels: {
      Beginner: {
        focus: 'Understanding clear daily task handoffs and simple manager requests.',
        explanation: 'In basic workplace chats, focus on three anchors: Task (what needs doing?), Person (who will do it?), and Time (today, tomorrow morning, by Friday?).',
        keyStrategies: [
          'Write initials next to tasks while listening (e.g., S = Sam, L = Lina).',
          'Listen for confirmation phrases ("Got it", "I’ll handle that").',
        ],
        usefulExpressions: [
          { expression: "I'll take care of that right away.", meaning: 'Assuring a teammate you will do the task.', example: "Send me the draft and I'll take care of formatting." },
        ],
        examples: [
          { english: 'Can you email the client before 3 PM while I prepare the slides?', usageContext: 'Dividing tasks' },
        ],
        scriptTitle: 'Morning Reception Handoff',
        speakerContext: 'Two office coordinators dividing morning duties.',
        scriptLines: [
          { speaker: 'Sam', text: 'Morning, Nadia. Did the printer ink arrive yet?' },
          { speaker: 'Nadia', text: 'Yes, it’s in the storage cabinet. Could you welcome the 10 AM visitors at the lobby?' },
          { speaker: 'Sam', text: 'Sure, I’ll meet them at ten. Are you preparing the welcome folders?' },
          { speaker: 'Nadia', text: 'Already printed—just need to add today’s schedule sheets before 9:45.' },
        ],
        guidedInstruction: 'Assign each task to Sam or Nadia.',
        guidedPrompt: 'Who is greeting the 10 AM visitors, and who is finishing the welcome folders?',
        guidedModel: 'Sam will greet the 10 AM visitors; Nadia is adding schedule sheets to the welcome folders before 9:45.',
        commonMistakes: [
          { incorrect: 'Thinking Sam has to unpack ink too', correct: 'Notice "it’s in the storage cabinet" = already done.', why: 'Distinguish completed status from upcoming tasks.' },
        ],
      },
      Intermediate: {
        focus: 'Team check-ins, shifting priorities, and diplomatic suggestions.',
        explanation: 'Colleagues often soften criticism ("It looks solid overall, though we may want to..."). Notice "though" or "one small concern"—the real revision request always comes right after!',
        keyStrategies: [
          'Catch polite problem phrases: "a slight hiccup", "tight turnaround", "worth revisiting".',
          'Track revised deadlines at the end of the discussion.',
        ],
        usefulExpressions: [
          { expression: "Let's circle back to that on Wednesday.", meaning: 'Return to discuss a topic later.', example: "We don't have final numbers yet, so let's circle back on Wednesday." },
        ],
        examples: [
          { english: 'The design works nicely, though the font feels slightly small on mobile.', usageContext: 'Diplomatic feedback' },
        ],
        scriptTitle: 'Weekly Project Stand-Up',
        speakerContext: 'Team lead and developer discussing client review feedback.',
        scriptLines: [
          { speaker: 'Liam', text: 'So, the client loved the dashboard layout, though they raised one concern about export speed.' },
          { speaker: 'Aisha', text: 'Right—large CSV exports timed out twice yesterday. I can optimize the query this afternoon if QA tests it tomorrow morning.' },
          { speaker: 'Liam', text: 'That works. Let’s hold off sending the updated build until QA signs off around noon.' },
        ],
        guidedInstruction: 'Track the concern, the fix owner, and the release rule.',
        guidedPrompt: 'What caused concern for the client, and when will the updated build go out?',
        guidedModel: 'Slow CSV export speed; Aisha will optimize it today, and Liam wants to wait until QA signs off around noon tomorrow.',
        commonMistakes: [
          { incorrect: 'Assuming "loved the layout" means zero changes needed', correct: 'Wait for "though..." to hear the required action item.', why: 'Professional feedback almost always opens with praise before pointing out an issue.' },
        ],
      },
      Advanced: {
        focus: 'Cross-team alignment, subtle pushback, and executive summaries.',
        explanation: 'Senior discussions involve trade-offs ("scope creep", "resource allocation", "sign-off"). Listen for indirect disagreement ("I see the merit, yet...") to know when a proposal is actually being blocked.',
        keyStrategies: [
          'Identify true alignment vs polite pushback.',
          'Listen for conditional approval ("We can green-light Phase 2 provided budget stays flat").',
        ],
        usefulExpressions: [
          { expression: 'To put it in plain terms, we cannot absorb another scope change.', meaning: 'Firm boundary in polite language.', example: 'To put it bluntly, adding three features delays launch by two weeks.' },
        ],
        examples: [
          { english: 'I’m reluctant to commit before legal reviews the clause.', usageContext: 'Cautious professional refusal' },
        ],
        scriptTitle: 'Budget & Launch Timeline Meeting',
        speakerContext: 'Operations director responding diplomatically to a marketing request.',
        scriptLines: [
          { speaker: 'Marketing', text: 'If we add a live webinar series before launch, registrations could jump thirty percent.' },
          { speaker: 'Director', text: 'I appreciate the upside, truly. Still, pulling engineers onto webinar tooling now risks missing our core reliability milestone. Let’s lock core delivery first and revisit webinars in Month 2.' },
        ],
        guidedInstruction: 'Determine whether the director accepts or defers the proposal and why.',
        guidedPrompt: 'What is the director’s real decision despite saying "I appreciate the upside"?',
        guidedModel: 'The director politely declines adding webinars before launch to protect the core reliability milestone, deferring them to Month 2.',
        commonMistakes: [
          { incorrect: 'Interpreting "I appreciate the upside" as yes', correct: 'Follow the turn signal "Still, ..." to hear the actual decision.', why: 'Diplomatic leaders validate an idea verbally before rejecting or deferring it.' },
        ],
      },
    },
    exercises: [
      {
        id: 'list_t05_ex1',
        type: 'multiple_choice',
        prompt: 'In the stand-up dialogue, what does Liam ask the team to wait for before sending the build?',
        options: ['Next Monday', 'Client payment', 'QA sign-off around noon tomorrow', 'A new layout'],
        correctAnswer: 'QA sign-off around noon tomorrow',
        hint: 'Check Liam’s last sentence ("Let’s hold off...").',
        explanation: 'Liam says: "Let’s hold off sending the updated build until QA signs off around noon."',
      },
      {
        id: 'list_t05_ex2',
        type: 'multiple_choice',
        prompt: 'What does "circle back to something" mean in a meeting?',
        options: ['Delete it permanently', 'Revisit or discuss it again later', 'Print copies', 'End the call immediately'],
        correctAnswer: 'Revisit or discuss it again later',
        hint: 'Very common workplace phrasal verb.',
        explanation: '"Circle back" means return to an open topic at a later time.',
      },
    ],
    quiz: [
      {
        id: 'list_t05_q1',
        question: 'When a manager says "The report is strong overall, though the intro feels rushed," what should you focus on?',
        options: [
          'Only the praise—no edits needed',
          'Revising the introduction',
          'Deleting the whole report',
          'Changing the font color',
        ],
        correctIndex: 1,
        explanation: 'In workplace English, "though..." introduces the actionable feedback point.',
      },
      {
        id: 'list_t05_q2',
        question: 'Which three anchors help most during a fast workplace handoff chat?',
        options: [
          'Task, owner, and deadline',
          'Job title, office color, and coffee order',
          'Greeting, joke, and spelling rules',
          'Grammar term, tense name, and syllable count',
        ],
        correctIndex: 0,
        explanation: 'Capturing WHAT needs doing, WHO owns it, and BY WHEN prevents missed workplace commitments.',
      },
    ],
    summary: 'Track task owners, spot diplomatic softeners ("though", "still"), and capture final next steps accurately.',
  },
  {
    topicId: 'en_listening_t06',
    title: 'Listening for main ideas',
    introduction:
      'Understanding 100% of every word is unnecessary—and impossible at natural speed. Listening for the main idea ("gist") trains you to grasp a speaker’s core message, purpose, and attitude even when unfamiliar words appear.',
    objectives: [
      'Identify the topic and speaker’s primary purpose within the first 20 seconds.',
      'Separate the big central idea from supporting anecdotes or minor examples.',
      'Recognize summary signposts ("The real takeaway is...", "What this comes down to...").',
    ],
    relatedGrammarTopicIds: ['en_gram_m09_t05', 'en_gram_m20_t03'],
    keyVocabulary: [
      { word: 'takeaway', partOfSpeech: 'noun', pronunciationGuide: '/ˈteɪk.ə.weɪ/', meaning: 'The most important point to remember from a talk.', example: 'The main takeaway is that short daily study beats cramming.' },
      { word: 'point out', partOfSpeech: 'phrasal verb', pronunciationGuide: '/pɔɪnt aʊt/', meaning: 'Draw attention to a key fact.', example: 'She pointed out that energy costs peak in July.' },
      { word: 'broadly', partOfSpeech: 'adverb', pronunciationGuide: '/ˈbrɔːd.li/', meaning: 'In general, without focusing on tiny details.', example: 'Broadly speaking, remote work improved retention.' },
    ],
    levels: {
      Beginner: {
        focus: 'Spotting the overall topic and whether the speaker feels positive or negative.',
        explanation: 'When listening for the big picture, ask two questions: "What is this mainly about?" and "Does the speaker like it, recommend it, or warn against it?"',
        keyStrategies: [
          'Notice words that repeat across sentences—they point directly to the main theme.',
          'Pay attention to the final summary sentence.',
        ],
        usefulExpressions: [
          { expression: 'All in all, it was worth the trip.', meaning: 'Overall summary opinion.', example: 'The museum was crowded, yet all in all, it was worth the trip.' },
        ],
        examples: [
          { english: 'The real secret to gardening is simple: start with healthy soil.', usageContext: 'Main thesis statement' },
        ],
        scriptTitle: 'Short Community Podcast Clip',
        speakerContext: 'Host sharing one practical tip about city cycling.',
        scriptLines: [
          { speaker: 'Host', text: 'Many people buy expensive bikes and quit riding after two weeks because city hills feel exhausting. Yet the issue is rarely fitness—it’s route choice. Using flatter side streets adds just three minutes to your ride while making daily cycling enjoyable.' },
        ],
        guidedInstruction: 'Don’t worry about tiny numbers—state the central message in one short sentence.',
        guidedPrompt: 'What is the host’s main idea?',
        guidedModel: 'Choosing flatter side-street routes makes city cycling much more enjoyable than buying an expensive bike.',
        commonMistakes: [
          { incorrect: 'Picking "expensive bikes" as the main topic', correct: 'Notice what the speaker says is the REAL solution.', why: 'Opening anecdotes set up a contrast with the real main idea.' },
        ],
      },
      Intermediate: {
        focus: 'Tracking topic sentences, problem-solution shifts, and speaker purpose.',
        explanation: 'In 1–2 minute talks or interviews, speakers open with background, introduce a turning point ("However, recent data suggests..."), and conclude with a recommendation. Your main idea lives in that turning point and conclusion.',
        keyStrategies: [
          'Listen for pivot phrases: "What surprised us was...", "The key lesson here...".',
          'Ignore lengthy illustrative examples when summarizing the gist.',
        ],
        usefulExpressions: [
          { expression: 'What this comes down to is...', meaning: 'Boiling a complex story down to its core point.', example: 'What this comes down to is clearer labeling for shoppers.' },
        ],
        examples: [
          { english: 'In short, flexibility matters more than perfection.', usageContext: 'Concise gist recap' },
        ],
        scriptTitle: 'Radio Feature on Sleep Habits',
        speakerContext: 'Health journalist summarizing a workplace study.',
        scriptLines: [
          { speaker: 'Reporter', text: 'Office workers often blame late-night emails for tiredness, and lighting does play a small role. Yet researchers tracking 400 employees noticed a stronger pattern: irregular wake-up times on weekends disrupted Monday focus far more than reading messages after dinner. Keeping a consistent wake-up hour proved to be the single biggest boost.' },
        ],
        guidedInstruction: 'Separate the minor factor from the central conclusion.',
        guidedPrompt: 'What is the main finding of the study?',
        guidedModel: 'Consistent wake-up times—including on weekends—improve focus far more than simply avoiding late-night emails.',
        commonMistakes: [
          { incorrect: 'Over-focusing on "late-night emails" mentioned first', correct: 'Listen past the initial myth to the contrasting finding.', why: 'Articles and broadcasts often start by testing or questioning a popular belief.' },
        ],
      },
      Advanced: {
        focus: 'Synthesizing multi-speaker arguments and implicit themes.',
        explanation: 'In panel discussions or lectures, nobody announces "Here is my main idea!" You must weigh which claim ties together the evidence, tone, and final conclusion across multiple paragraphs.',
        keyStrategies: [
          'Ask: If I had to give this talk a 7-word headline, what would it be?',
          'Notice concessions ("Admittedly, X helps; nevertheless, Y drives outcome").',
        ],
        usefulExpressions: [
          { expression: 'The underlying shift here is...', meaning: 'Naming the deeper trend behind surface facts.', example: 'The underlying shift here is from ownership toward shared access.' },
        ],
        examples: [
          { english: 'Rather than replacing teachers, well-designed tools free up class time for discussion.', usageContext: 'Balanced thesis framing' },
        ],
        scriptTitle: 'Urban Planning Seminar Excerpt',
        speakerContext: 'Professor summarizing why pedestrian streets succeed.',
        scriptLines: [
          { speaker: 'Speaker', text: 'Shopkeepers understandably worry when cars are restricted outside storefronts—early foot-traffic dips can look alarming. Across twelve European towns, though, streets adding shaded benches, play corners, and slower evening lighting saw retail revenue recover within six months and grow by year two. Cars weren’t the customer engine; lingering space was.' },
        ],
        guidedInstruction: 'Summarize the speaker’s thesis in one crisp sentence.',
        guidedPrompt: 'What does the speaker prove about pedestrian streets?',
        guidedModel: 'Although car bans worry shopkeepers initially, creating inviting public spaces boosts retail revenue over time.',
        commonMistakes: [
          { incorrect: 'Concluding car restrictions permanently hurt shops', correct: 'Track the timeline from early concern to long-term recovery.', why: 'Academic speakers frequently validate objections first before refuting them with data.' },
        ],
      },
    },
    exercises: [
      {
        id: 'list_t06_ex1',
        type: 'multiple_choice',
        prompt: 'In the sleep radio feature, what gave employees the biggest focus boost?',
        options: [
          'Buying dimmer office lamps',
          'Keeping a consistent wake-up time including weekends',
          'Drinking more coffee on Mondays',
          'Working shorter shifts',
        ],
        correctAnswer: 'Keeping a consistent wake-up time including weekends',
        hint: 'Listen to the final sentence of the clip.',
        explanation: 'The reporter identifies a consistent wake-up hour as the single biggest boost.',
      },
      {
        id: 'list_t06_ex2',
        type: 'fill_in_blank',
        prompt: 'The core point a listener should remember from a talk is called the main _____.',
        options: ['takeaway', 'receipt', 'hallway', 'commute'],
        correctAnswer: 'takeaway',
        acceptableAnswers: ['takeaway'],
        hint: 'Check key vocabulary #1 above.',
        explanation: 'A "takeaway" is the key conclusion or point to carry away from a talk.',
      },
    ],
    quiz: [
      {
        id: 'list_t06_q1',
        question: 'When listening for the main idea, what should you do if you miss an unfamiliar vocabulary word?',
        options: [
          'Stop listening and try to spell the word.',
          'Keep following the speaker’s overall flow, repeated terms, and conclusion.',
          'Assume the entire clip was about that one word.',
          'Restart from zero after every unknown word.',
        ],
        correctIndex: 1,
        explanation: 'Staying with the speaker’s overall argument and conclusion preserves gist comprehension.',
      },
      {
        id: 'list_t06_q2',
        question: 'Which phrase typically signals the speaker is about to summarize their core main idea?',
        options: [
          '"For instance..."',
          '"What this comes down to is..."',
          '"On Tuesday morning..."',
          '"Excuse me..."',
        ],
        correctIndex: 1,
        explanation: '"What this comes down to is..." distills details into the central takeaway.',
      },
    ],
    summary: 'Follow repeated keywords, contrast pivots ("yet/however"), and final takeaways to grasp main ideas effortlessly.',
  },
  {
    topicId: 'en_listening_t07',
    title: 'Listening for specific details',
    introduction:
      'While gist gives you the map, specific-detail listening gets you the exact room number, eligibility rule, exception, or sequence step. Learn how to anticipate details before you hear them.',
    objectives: [
      'Predict what type of detail (place, reason, exception, number) you need before listening.',
      'Spot qualification words like "only if", "except on", "up to", and "provided".',
      'Verify exact facts without getting tricked by nearby distractors.',
    ],
    relatedGrammarTopicIds: ['en_gram_m08_t11', 'en_gram_m19_t07'],
    keyVocabulary: [
      { word: 'exempt', partOfSpeech: 'adjective', pronunciationGuide: '/ɪɡˈzempt/', meaning: 'Free from an obligation or rule that applies to others.', example: 'Children under five are exempt from the entry fee.' },
      { word: 'eligible', partOfSpeech: 'adjective', pronunciationGuide: '/ˈel.ɪ.dʒə.bəl/', meaning: 'Meeting the rules to qualify for something.', example: 'Full-time staff are eligible for travel reimbursement.' },
      { word: 'maximum', partOfSpeech: 'noun/adjective', pronunciationGuide: '/ˈmæk.sɪ.məm/', meaning: 'The highest amount or limit allowed.', example: 'Carry-on bags have a maximum weight of eight kilos.' },
    ],
    levels: {
      Beginner: {
        focus: 'Catching who, where, when, and simple exceptions in short voice messages.',
        explanation: 'Before audio starts, decide what exact fact you are hunting for (e.g., closing time, color, or platform). Your brain will recognize related clues much faster.',
        keyStrategies: [
          'Listen for exception words: "except", "only", "not on Sundays".',
          'Check nouns carefully ("Bring your receipt, not the box").',
        ],
        usefulExpressions: [
          { expression: 'Available Tuesday through Saturday', meaning: 'Open from Tuesday to Saturday (closed Sunday/Monday).', example: 'Hot breakfast is served Tuesday through Saturday.' },
        ],
        examples: [
          { english: 'The library stays open until 8 PM, except on Fridays when it closes at 5.', usageContext: 'Opening hours with exception' },
        ],
        scriptTitle: 'Voicemail About Apartment Viewing',
        speakerContext: 'Property manager leaving clear visit details.',
        scriptLines: [
          { speaker: 'Agent', text: 'Hi Lina, this is Mark from CityHomes about Apartment 3C on Oak Street. You can view it tomorrow at 4:30 PM. Please use the side gate next to the pharmacy—not the front glass door, which is under repair. Bring a photo ID for building security.' },
        ],
        guidedInstruction: 'Extract the three specific details: entrance, time, and what to bring.',
        guidedPrompt: 'Which entrance should Lina use, at what time, and what must she bring?',
        guidedModel: 'Side gate next to the pharmacy, at 4:30 PM tomorrow, bringing a photo ID.',
        commonMistakes: [
          { incorrect: 'Going to the front glass door', correct: 'Notice "not the front glass door, which is under repair."', why: 'Always listen after an item name to check whether it is confirmed or excluded.' },
        ],
      },
      Intermediate: {
        focus: 'Filtering eligibility rules, conditions, and multi-detail bookings.',
        explanation: 'Detail questions often hide inside qualifying phrases ("only for bookings made before Friday", "excluding bank holidays"). Train your ear to pause mentally on condition markers.',
        keyStrategies: [
          'Catch boundary prepositions: until, by, since, excluding, up to.',
          'Check plural vs singular nouns when writing short answers.',
        ],
        usefulExpressions: [
          { expression: 'Subject to availability at check-in', meaning: 'Not guaranteed in advance; depends on remaining space.', example: 'Late checkout until 2 PM is subject to availability.' },
        ],
        examples: [
          { english: 'Refunds apply within 14 days provided tags remain attached.', usageContext: 'Return policy condition' },
        ],
        scriptTitle: 'Library Membership Benefits Recording',
        speakerContext: 'Information desk recording detailing borrowing limits.',
        scriptLines: [
          { speaker: 'Guide', text: 'Standard members may borrow up to twelve books for three weeks. Digital audiobooks renew automatically unless reserved by another reader. Note that workshop rooms are free for residents, whereas non-residents pay ten dollars per hour.' },
        ],
        guidedInstruction: 'Capture book limit, loan duration, and non-resident room fee.',
        guidedPrompt: 'How many books can standard members borrow, for how long, and what do non-residents pay for rooms?',
        guidedModel: 'Up to 12 books for 3 weeks; non-residents pay $10 per hour for workshop rooms.',
        commonMistakes: [
          { incorrect: 'Thinking workshop rooms are free for everyone', correct: 'Catch the contrast "whereas non-residents pay..."', why: 'Words like "whereas" and "while" split rules between two groups.' },
        ],
      },
      Advanced: {
        focus: 'Precision tracking across fast policy clauses, subtle exceptions, and technical specifics.',
        explanation: 'In academic briefings or technical calls, speakers revise constraints quickly ("Originally slated for Zone A, though hazardous materials shifted to Bay 4"). Cross-check every qualifier.',
        keyStrategies: [
          'Track negation prefixes too (non-refundable, pre-approved, post-inspection).',
          'Note causal links: what triggers an extra fee or exemption?',
        ],
        usefulExpressions: [
          { expression: 'Applies exclusively to pre-registered attendees', meaning: 'Only people who registered earlier qualify.', example: 'Workshop seating applies exclusively to pre-registered attendees.' },
        ],
        examples: [
          { english: 'The waiver covers tuition alone and does not extend to laboratory materials.', usageContext: 'Exact coverage boundary' },
        ],
        scriptTitle: 'Research Grant Briefing Clip',
        speakerContext: 'Coordinator clarifying eligible expenses.',
        scriptLines: [
          { speaker: 'Coordinator', text: 'Quick clarification on Cycle 4 travel stipends: rail fares and economy flights booked at least three weeks ahead qualify in full. Hotel stays are capped at $160 nightly, and meals remain an out-of-pocket expense unless presenters are hosting external reviewers.' },
        ],
        guidedInstruction: 'Identify booking lead time, hotel cap, and the meal exception.',
        guidedPrompt: 'When must flights be booked, what is the hotel cap, and when are meals covered?',
        guidedModel: 'At least 3 weeks ahead; hotel capped at $160/night; meals are covered only when hosting external reviewers.',
        commonMistakes: [
          { incorrect: 'Thinking meals are never covered', correct: 'Track "unless presenters are hosting external reviewers".', why: 'Exception clauses at the end of sentences reverse the general rule.' },
        ],
      },
    },
    exercises: [
      {
        id: 'list_t07_ex1',
        type: 'multiple_choice',
        prompt: 'In the grant briefing, when are meals reimbursed?',
        options: [
          'Always up to $160',
          'Never under any rule',
          'Only when hosting external reviewers',
          'Only on train journeys',
        ],
        correctAnswer: 'Only when hosting external reviewers',
        hint: 'Listen to the "unless..." clause at the end.',
        explanation: 'Meals are out-of-pocket UNLESS presenters are hosting external reviewers.',
      },
      {
        id: 'list_t07_ex2',
        type: 'fill_in_blank',
        prompt: 'Children under five do not have to pay—they are _____ from the fee.',
        correctAnswer: 'exempt',
        acceptableAnswers: ['exempt'],
        hint: 'Vocabulary adjective meaning free from a rule or charge.',
        explanation: '"Exempt from" means officially excluded from paying or following a rule.',
      },
    ],
    quiz: [
      {
        id: 'list_t07_q1',
        question: 'Which signal words most reliably introduce a critical detail trap in listening?',
        options: [
          '"Hello" and "Good morning"',
          '"Except", "unless", "whereas", and "instead of"',
          '"Very" and "really"',
          '"Perhaps" and "maybe" alone',
        ],
        correctIndex: 1,
        explanation: 'Exception and contrast markers reveal boundaries, exclusions, and updated facts.',
      },
      {
        id: 'list_t07_q2',
        question: 'What is the smartest step BEFORE pressing play on a specific-detail listening task?',
        options: [
          'Try to translate every word afterward from memory.',
          'Predict the type of fact needed (place, price, condition, or time).',
          'Ignore numbers and proper nouns.',
          'Set playback speed to silent.',
        ],
        correctIndex: 1,
        explanation: 'Knowing whether you are listening for a gate, dollar figure, or condition sharpens focus immediately.',
      },
    ],
    summary: 'Predict the target detail beforehand and watch carefully for boundary words ("except", "unless", "up to", "whereas").',
  },
  {
    topicId: 'en_listening_t08',
    title: 'Recognizing connected speech and natural speed',
    introduction:
      'Written English shows neat spaces between words, whereas spoken English blends words together into smooth sound waves. Mastering linking, weak forms, and contractions unlocks fast natural speech.',
    objectives: [
      'Recognize reduced weak forms (to → /tə/, and → /n/, of → /əv/).',
      'Hear word-boundary linking ("pick it up" sounds like "pi-ki-tup").',
      'Decode common spoken contractions and blends ("going to → gonna", "would have → would’ve").',
    ],
    relatedGrammarTopicIds: ['en_gram_m13_t04', 'en_gram_m14_t13'],
    keyVocabulary: [
      { word: 'contraction', partOfSpeech: 'noun', pronunciationGuide: '/kənˈtræk.ʃən/', meaning: 'Shortened combined form of two words (e.g., I’m, didn’t, we’ll).', example: 'Natural speech uses contractions far more often than full forms.' },
      { word: 'linking', partOfSpeech: 'noun', pronunciationGuide: '/ˈlɪŋ.kɪŋ/', meaning: 'Joining the final consonant of one word to the opening vowel of the next.', example: 'Say "turn off" smoothly as "tur-noff".' },
      { word: 'weak form', partOfSpeech: 'noun phrase', pronunciationGuide: '/wiːk fɔːrm/', meaning: 'Unstressed, quick pronunciation of grammar words like "for", "at", "can", "to".', example: 'In "Wait for me", "for" reduces softly to /fər/.' },
    ],
    levels: {
      Beginner: {
        focus: 'Hearing clear contractions and basic consonant-to-vowel linking.',
        explanation: 'When a word ends in a consonant and the next begins with a vowel ("an apple", "wake up", "look at it"), English connects them smoothly so it sounds like one continuous rhythm.',
        keyStrategies: [
          'Don’t expect a pause between every word in natural speech.',
          'Listen for stressed content words (nouns, main verbs) while grammar words glide softly.',
        ],
        usefulExpressions: [
          { expression: 'What do you want to do? ("Whaddaya wanna do?")', meaning: 'Natural relaxed rhythm of "What do you want to do?".', example: 'It stopped raining—whaddaya wanna do this afternoon?' },
        ],
        examples: [
          { english: 'Pick it up ("pi-ki-tup") and put it on the table.', usageContext: 'Consonant-vowel linking' },
        ],
        scriptTitle: 'Quick Morning Errand Exchange',
        speakerContext: 'Natural relaxed morning chat featuring everyday linking.',
        scriptLines: [
          { speaker: 'Alex', text: "Did you get a chance to check out that café? It's an easy walk from here." },
          { speaker: 'Jules', text: "Yeah, I picked up a coffee on my way in—we should head over at noon." },
        ],
        guidedInstruction: 'Notice how "get a", "check out", "picked up a", and "head over" glide smoothly.',
        guidedPrompt: 'Which two words connect together inside "picked up a coffee"?',
        guidedModel: '"picked", "up", and "a" link across consonant-to-vowel boundaries ("pick-tu-pa").',
        commonMistakes: [
          { incorrect: 'Thinking fluent speakers are swallowing half their sentence', correct: 'Unstressed grammar words ("a", "to", "of") simply shrink into quick schwa sounds.', why: 'Understanding weak forms stops your ear from hunting for loud "a" or "for".' },
        ],
      },
      Intermediate: {
        focus: 'Weak forms of auxiliaries, "did you / could you" assimilation, and past modals.',
        explanation: 'When /d/ or /t/ meets /j/ ("did you", "would you", "want you"), sounds blend naturally ("didja", "wouldja"). Past modals like "should have" sound like "shoulda" or "should’ve".',
        keyStrategies: [
          'Use grammar clues alongside sound: "I should’ve called" is always modal + have + V3.',
          'Train your ear on short natural clips rather than robotic single words.',
        ],
        usefulExpressions: [
          { expression: 'Did you get my message? ("Didja get...")', meaning: 'Natural blended question.', example: 'Hey, did you get a look at the schedule yet?' },
        ],
        examples: [
          { english: 'Could you let us know ("Couldja le-tus know") by five?', usageContext: 'Assimilation + linking' },
        ],
        scriptTitle: 'Arriving Late at a Café',
        speakerContext: 'Two friends catching up after a delayed bus.',
        scriptLines: [
          { speaker: 'Nina', text: "Sorry I'm late! I should've left ten minutes earlier—did you wait long?" },
          { speaker: 'Theo', text: "No stress, I just got here myself. Want to grab a booth in the corner?" },
        ],
        guidedInstruction: 'Catch the reduced past modal in Nina’s opening sentence.',
        guidedPrompt: 'What does "should’ve left" express, and why does "have" sound like a short "-əv"?',
        guidedModel: 'It expresses past regret (she did not leave earlier); "have" is unstressed and weakens to /-əv/.',
        commonMistakes: [
          { incorrect: 'Writing "should of" after hearing /-əv/', correct: 'Always write "should have" or "should’ve".', why: 'Weak "have" sounds identical to weak "of" in connected speech!' },
        ],
      },
      Advanced: {
        focus: 'Elision, dropped /t/ and /d/ clusters, and rapid authentic broadcast flow.',
        explanation: 'At full native pace, middle consonants in clusters drop gently ("next week" → "nex week", "old friend" → "ol friend") and /h/ drops in unstressed pronouns ("tell him" → "tellim").',
        keyStrategies: [
          'Read syntactic expectation ahead: grammar predicts whether "him", "her", or "them" fits.',
          'Practice shadowing short scripts at 1.15x speed to internalize natural rhythm.',
        ],
        usefulExpressions: [
          { expression: 'I must’ve missed that email ("mus-təv missed")', meaning: 'Logical deduction about a missed message.', example: 'Apologies—I must’ve overlooked your earlier note.' },
        ],
        examples: [
          { english: 'Ask him what happened last week.', usageContext: 'Elided /t/ in "last week" and soft /h/ in "him"' },
        ],
        scriptTitle: 'Fast Broadcast Debate Snippet',
        speakerContext: 'Rapid conversational commentary with natural reductions.',
        scriptLines: [
          { speaker: 'Commentator', text: "Honestly, most of the commuters I spoke to yesterday would’ve switched to rail years ago if the last-mile bus links had been reliable. It’s not speed people lack—it’s predictability." },
        ],
        guidedInstruction: 'Spot the reduced modal ("would’ve switched") and consonant linking ("most of", "spoke to").',
        guidedPrompt: 'Why haven’t more commuters switched to rail according to the speaker?',
        guidedModel: 'Because last-mile bus connections have lacked reliability and predictability.',
        commonMistakes: [
          { incorrect: 'Missing negatives or conditionals buried in weak forms', correct: 'Notice stress stays on "most", "switched", and "reliable" while auxiliaries glide.', why: 'Content-word stress anchors meaning even at very fast speed.' },
        ],
      },
    },
    exercises: [
      {
        id: 'list_t08_ex1',
        type: 'multiple_choice',
        prompt: 'In natural fast speech, what grammar structure does the sound "should’ve" come from?',
        options: ['should of', 'should have', 'should off', 'should has'],
        correctAnswer: 'should have',
        hint: 'Modal + auxiliary + past participle.',
        explanation: '"Should’ve" is the contraction of "should have"—"have" weakens to /-əv/, making it sound like "of".',
      },
      {
        id: 'list_t08_ex2',
        type: 'multiple_choice',
        prompt: 'Why do "pick it up" and "turn off" sound blended in speech?',
        options: [
          'Final consonants link smoothly onto opening vowel sounds of the next word.',
          'English speakers always pause after verbs.',
          'Prepositions are never pronounced.',
          'Only British accents link words.',
        ],
        correctAnswer: 'Final consonants link smoothly onto opening vowel sounds of the next word.',
        hint: 'Think of consonant-to-vowel transitions.',
        explanation: 'Consonant-to-vowel linking joins adjacent words without choppy stops.',
      },
    ],
    quiz: [
      {
        id: 'list_t08_q1',
        question: 'Which statement best explains why natural English feels faster than textbook audio?',
        options: [
          'Speakers omit all main verbs.',
          'Grammar words weaken to schwa sounds and words link across boundaries.',
          'Every word receives heavy equal stress.',
          'Nouns are replaced by numbers.',
        ],
        correctIndex: 1,
        explanation: 'Weak forms and consonant-vowel linking create smooth connected rhythm.',
      },
      {
        id: 'list_t08_q2',
        question: 'Which words usually KEEP strong stress even in rapid connected English?',
        options: [
          'Small articles like "a" and "the"',
          'Core content words (main nouns, action verbs, and negatives)',
          'Prepositions like "to" and "of" alone',
          'Silent punctuation marks',
        ],
        correctIndex: 1,
        explanation: 'English is stress-timed, so key nouns, main verbs, and negatives anchor meaning clearly.',
      },
    ],
    summary: 'Hear connected speech clearly by anchoring on stressed content words while recognizing linking and weak forms.',
  },
];

export const LISTENING_SKILL_LESSONS: Record<string, AcademySkillLessonContent> = Object.fromEntries(
  LISTENING_SPECS.map(spec => [spec.topicId, buildListeningLesson(spec)])
);
