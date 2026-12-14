import { ThirtyDayFullDayContent } from '../../types/englishAcademy';

export const THIRTY_DAY_BATCH_22_24: ThirtyDayFullDayContent[] = [
  // =========================================================================
  // DAY 22 — Present Perfect & Life Experiences
  // =========================================================================
  {
    dayNumber: 22,
    dayId: 'day_22',
    weekLabel: 'Week 4 · Fluency & Confidence',
    weekTheme: 'Present Perfect & Life Experiences',
    levels: {
      Beginner: {
        level: 'Beginner',
        cefrReference: 'A1-A2',
        title: 'Day 22 · Life Experiences with "Have You Ever...?" & "Since / For"',
        subtitle: 'Sharing things you have done ("I’ve visited...", "never tried"), plus how long habits last with "since" and "for"',
        introduction:
          'Welcome to Week 4—building fluency and natural confidence! Today explores one of English’s most useful conversation bridges: Present Perfect ("have/has + past participle"). You will ask friends about life experiences ("Have you ever tried Thai soup?"), reply smoothly ("Yes, I have / No, never"), and explain how long you’ve lived or worked somewhere using "for" and "since".',
        learningObjectives: [
          'Form Present Perfect cleanly: have/has + past participle (regular "-ed" and high-frequency irregulars like "been, seen, eaten, tried").',
          'Ask and answer "Have you ever...?" without mixing in finished past times like *"yesterday"*.',
          'Distinguish "for" (length of time: "for three years") from "since" (starting point: "since 2023").',
          'Remember "have been to" (visited and returned) vs. "have gone to" (still there now).',
        ],
        estimatedMinutes: 25,
        mainExplanation: {
          whatItMeans:
            'Present Perfect connects the past directly to your life right now—either asking "At ANY time up to today, has this happened?" ("Have you ever ridden a ferry?") or measuring something still true now ("I’ve lived here for two years").',
          whenUsed:
            'Getting to know new friends, talking about food, travel, hobbies, and how long you’ve studied English or lived in your city.',
          howItWorks:
            '1) Formula: I/You/We/They + have + V3 | He/She/It + has + V3. Negatives use "haven’t / hasn’t" or "have never + V3". 2) Never put finished past words ("yesterday / last year / in 2021") inside Present Perfect! Ask generally with Present Perfect ("Have you ever visited Lisbon?"), then tell details in Past Simple ("Yes! I went there last spring"). 3) "For" + duration ("for six months") vs. "Since" + start point ("since May").',
          correctVsIncorrect: [
            { incorrect: 'I have visited Rome last year, and I live here since three years.', correct: 'I visited Rome last year, and I have lived here for three years.', why: 'Specific past time ("last year") takes Past Simple ("visited"); ongoing duration takes Present Perfect + "for three years" (not "since").' },
            { incorrect: 'Have you ever ate sushi? No, I haven’t never.', correct: 'Have you ever eaten sushi? No, I’ve never tried it.', why: 'Use V3 "eaten" (not V2 "ate") and avoid double negatives (*"haven’t never"*).' },
          ],
          whyMistakesHappen:
            'Many languages use simple present for ongoing time (*"I live here since three years"*) or past simple for everything. English uses Present Perfect to glue past start + present moment together.',
          comparisons: [
            {
              relatedConcept: 'Present Perfect ("Have you ever...?") -> Past Simple Follow-Up',
              differenceSummary: 'Open with Present Perfect (any time up to now), then switch immediately to Past Simple once naming WHEN it happened.',
              contrastExampleA: 'Opener: Have you ever baked sourdough bread?',
              contrastExampleB: 'Detail: Yes, I have! I tried my first loaf last Sunday.',
            },
          ],
          everydayUsageNotes: [
            'Short natural answers: "Yes, I have!" or "No, I haven’t—not yet!" Never reply *"Yes, I did"* to a "Have you...?" question.',
          ],
        },
        grammarFocusSummary:
          'Directly reinforces Present Perfect Form & Experiences (M12 T03–T04) and Since vs. For Time Prepositions (M08 T11).',
        grammarRules: [
          {
            ruleTitle: 'Present Perfect Core Rules & Irregular V3',
            pattern: 'Have/Has + V3 (been, seen, eaten, written, visited) | Never + V3 (positive verb)',
            explanation: 'Use V3 past participles, and never pair "haven’t" + "never" together.',
            examples: ['Have you ever seen snow?', 'She has never ridden a horse.', 'I haven’t finished lunch yet.'],
          },
          {
            ruleTitle: 'For vs. Since Anchor',
            pattern: 'FOR + length (for 2 weeks / for five years) | SINCE + start point (since Monday / since 2022)',
            explanation: 'Ask "How long have you...?" and answer using "for" or "since" + Present Perfect.',
            examples: ['We have known Maya for six years.', 'He has worked here since September.'],
          },
        ],
        vocabularyList: [
          { id: 'd22_b_v1', word: 'experience', partOfSpeech: 'noun / verb', pronunciationGuide: '/ɪkˈspɪriəns/', meaning: 'something memorable you have done or lived through', example: 'Cooking with my grandmother was a wonderful experience.', collocation: 'unforgettable experience' },
          { id: 'd22_b_v2', word: 'recently', partOfSpeech: 'adverb', pronunciationGuide: '/ˈriːsəntli/', meaning: 'not long ago; in the past few days or weeks', example: 'Have you read any good books recently?', collocation: 'just recently' },
          { id: 'd22_b_v3', word: 'already', partOfSpeech: 'adverb', pronunciationGuide: '/ɔːlˈredi/', meaning: 'happened earlier than expected or before now', example: 'Thanks, I’ve already eaten lunch!', collocation: 'already finished' },
          { id: 'd22_b_v4', word: 'yet', partOfSpeech: 'adverb', pronunciationGuide: '/jet/', meaning: 'up until now (used at the end of questions and negatives)', example: 'Have you booked your train ticket yet?', collocation: 'not yet' },
          { id: 'd22_b_v5', word: 'abroad', partOfSpeech: 'adverb', pronunciationGuide: '/əˈbrɔːd/', meaning: 'in or to another country across borders', example: 'Have you ever studied or traveled abroad?', collocation: 'travel abroad' },
          { id: 'd22_b_v6', word: 'volunteer', partOfSpeech: 'verb / noun', pronunciationGuide: '/ˌvɒlənˈtɪər/', meaning: 'to freely offer help without being paid', example: 'Leo has volunteered at the park garden since May.', collocation: 'volunteer locally' },
        ],
        usefulPhrases: [
          { id: 'd22_b_p1', phrase: 'Have you ever tried...?', meaning: 'Warm conversation starter asking about food, hobbies, or places', whenToUse: 'Chatting with new classmates, coworkers, or friends', example: 'Have you ever tried hiking up Cedar Ridge?' },
          { id: 'd22_b_p2', phrase: 'No, not yet—though I’d love to!', meaning: 'Friendly positive answer when you haven’t done something', whenToUse: 'Keeping conversations enthusiastic rather than stopping with blunt "No"', example: 'Have you visited Kyoto? — No, not yet, though I’d love to!' },
          { id: 'd22_b_p3', phrase: 'I’ve been there twice!', meaning: 'Natural follow-up sharing how many times up to now', whenToUse: 'Talking about cities, restaurants, museums', example: 'Oh, you love Harbor Café? I’ve been there twice this month!' },
        ],
        dialogue: {
          title: 'Getting to Know a New Neighbor',
          setting: 'Nadia and Marco chat while waiting for the building elevator.',
          lines: [
            { speaker: 'Nadia', text: 'Hi Marco! How long have you lived in this building?' },
            { speaker: 'Marco', text: 'Not long—I’ve lived here for about three months, since February!' },
            { speaker: 'Nadia', text: 'Welcome! Have you tried the little Thai restaurant on Elm Street yet?' },
            { speaker: 'Marco', text: 'Yes, I have! I went there last Friday with my sister, and the noodle soup was amazing. Have you ever been there?' },
            { speaker: 'Nadia', text: 'I’ve been there twice—and I’ve never had a bad meal there!' },
          ],
        },
        speakingActivity: {
          title: 'Experience & Duration Chat',
          instruction: 'Speak three connected sentences aloud: (1) how long you’ve lived in your city or studied English ("for/since"), (2) one "I’ve never..." experience, and (3) one "Have you ever...?" question + Past Simple follow-up.',
          targetPhrase: 'I have lived in this neighborhood for two years, and I’ve studied English since January. I’ve never baked bread from scratch, though I’ve visited two new museums this year—actually, I went to the history museum last Saturday!',
          followUpPrompt: 'Ask and answer one "Have you ever...?" question aloud with a Past Simple story follow-up.',
          sampleResponse: 'Have you ever tried outdoor kayaking? Yes, I have! Last July my cousin and I rented a bright blue kayak on Clear Lake, and it was unforgettable!',
          pronunciationTip: 'Keep short contractions crisp: "I’ve" (/aɪv/), "She’s" (/ʃiːz/), and clear "-en" on "eaten / seen / been".',
        },
        listeningActivity: {
          title: 'Weekend Hobby Swap',
          speakerContext: 'Listen to Sam and Elena talking about hobbies and volunteer work.',
          scriptLines: [
            { speaker: 'Sam', text: 'Elena, how long have you volunteered at the neighborhood library?' },
            { speaker: 'Elena', text: 'I’ve volunteered there for nearly two years—since last March! It’s been such a warm experience.' },
            { speaker: 'Sam', text: 'Have you ever led the Saturday kids’ reading hour?' },
            { speaker: 'Elena', text: 'Not yet, though I helped set up chairs last weekend. Actually, I’ve already signed up to co-host next month!' },
          ],
          questions: [
            { id: 'd22_b_l1', focus: 'detail', question: 'How long has Elena volunteered at the library?', options: ['For six weeks', 'For nearly two years (since last March)', 'Only last weekend', 'Since yesterday'], correctIndex: 1, explanation: 'She says "I’ve volunteered there for nearly two years—since last March!"' },
            { id: 'd22_b_l2', focus: 'detail', question: 'Has Elena led the Saturday kids’ reading hour yet?', options: ['Yes, many times', 'Not yet, though she already signed up for next month', 'No, never wants to', 'She led it yesterday'], correctIndex: 1, explanation: '"Not yet... Actually, I’ve already signed up to co-host next month!"' },
            { id: 'd22_b_l3', focus: 'vocabulary', question: 'Which tense did Elena use to mention setting up chairs "last weekend"?', options: ['Present Perfect', 'Past Simple ("helped") because "last weekend" is finished', 'Future Simple', 'Present Continuous'], correctIndex: 1, explanation: 'Finished time "last weekend" shifts cleanly to Past Simple.' },
          ],
        },
        readingPassage: {
          title: 'Two Questions That Start Great Conversations',
          textType: 'Social Fluency Tip',
          paragraphs: [
            'Meeting someone new often stalls after "What do you do?" Switching to "How long have you lived here?" or "Have you tried anything new recently?" opens friendly stories immediately because listeners love sharing proud moments, travels, or favorite local cafés.',
            'Even better, when a friend answers "Yes, I have!", keep the chat flowing by asking a Past Simple follow-up right away: "Oh nice! When did you go?" or "What was your favorite part?" Present Perfect opens the door; Past Simple steps inside!',
          ],
        },
        readingQuestions: [
          { id: 'd22_b_r1', focus: 'main_idea', question: 'Why are "How long have you...?" and "Have you ever...?" great social openers?', options: ['They test grammar rules', 'They invite warm personal stories, hobbies, and favorite spots', 'They avoid talking about times', 'They end chats quickly'], correctIndex: 1, explanation: 'Paragraph 1 notes they open personal stories smoothly.' },
          { id: 'd22_b_r2', focus: 'detail', question: 'What follow-up question fits smoothly right after someone says "Yes, I have!"?', options: ['"Have you ever?"', '"Oh nice! When did you go?" (Past Simple)', '"Since how long?"', '"Are you yet?"'], correctIndex: 1, explanation: 'Paragraph 2 suggests switching to Past Simple for story details.' },
          { id: 'd22_b_r3', focus: 'vocabulary_in_context', question: 'What does "stalls" mean in "often stalls after..."?', options: ['Stops moving forward comfortably', 'Becomes loud', 'Speeds up fast', 'Starts raining'], correctIndex: 0, explanation: '"Stalls" means slows down or gets stuck awkwardly.' },
        ],
        writingActivity: {
          title: 'Short Life-Experience & Timeline Profile',
          activityType: 'paragraph',
          instruction: 'Write 5–6 sentences introducing your experiences so far: (1) how long you’ve lived somewhere or worked/studied ("for/since"), (2) two things you’ve already tried or visited (with one Past Simple detail), (3) one thing you’ve never done yet, and (4) one "Have you ever...?" question for a friend.',
          starterTemplate: 'I’ve lived in ... for ... (since ...).\nSo far this year, I’ve already ...\nLast ..., I ... and loved it!\nI’ve never ..., though I’d love to try soon.\nHave you ever ...?',
          targetWordCount: '55–85 words',
          checklist: [
            'Did you use V3 participles after "have/has" (e.g., "been, eaten, seen, tried")?',
            'Did finished past times ("last month / yesterday") switch to Past Simple?',
            'Did "for" pair with duration and "since" pair with start date?',
          ],
          sampleResponse: 'I have lived in Seattle for four years, since 2022. Over the past few summers, I’ve visited three mountain parks and taken lots of photos. Last July I climbed to Twin Lakes with my brother, and the view was incredible! I’ve never tried camping in winter yet, though I’ve already bought a warm sleeping bag. Have you ever slept under the stars in a national park?',
        },
        guidedPractice: [
          { id: 'd22_b_gp1', instruction: 'Fix tense & since/for errors', prompt: 'I am living here since three years, and I have visited Paris last summer.', modelAnswer: 'I have lived here for three years, and I visited Paris last summer.' },
          { id: 'd22_b_gp2', instruction: 'Fix V3 participle & double negative', prompt: 'Have you ever ate tacos? No, I haven’t never.', modelAnswer: 'Have you ever eaten tacos? No, I’ve never eaten them (or: No, I haven’t yet).' },
        ],
        interactiveExercises: [
          { id: 'd22_b_ex1', type: 'sentence_correction', prompt: 'Fix two errors: "She works at that clinic since 2021, and she has went to Madrid last month."', correctAnswer: 'She has worked at that clinic since 2021, and she went to Madrid last month.', acceptableAnswers: ['She has been working at that clinic since 2021, and she went to Madrid last month.'], hint: 'Duration up to now uses "has worked since 2021"; finished "last month" uses Past Simple "went".', explanation: 'Separates continuing present duration from finished past trip.' },
          { id: 'd22_b_ex2', type: 'multiple_choice', prompt: 'Choose the right pair: "We have known each other ___ ten years, ___ our first week at college."', options: ['since / for', 'for / since', 'already / yet', 'for / ago'], correctAnswer: 'for / since', acceptableAnswers: ['for / since'], hint: 'Length ("ten years") vs. start point ("our first week").', explanation: 'Duration takes "for"; starting milestone takes "since".' },
          { id: 'd22_b_ex3', type: 'fill_in_blank', prompt: 'Complete with one irregular V3 participle: "Have you ever ___ (see) the northern lights?"', correctAnswer: 'seen', acceptableAnswers: ['seen'], hint: 'see -> saw -> ___', explanation: 'Present Perfect always needs V3 ("seen").' },
          { id: 'd22_b_ex4', type: 'reorder_words', prompt: 'Put the friendly follow-up reply in order:', correctAnswer: 'No, not yet, though I would love to!', acceptableAnswers: ['No, not yet, though I would love to', 'No, not yet, though I’d love to!'], hint: 'Open with "No, not yet,"', explanation: 'Warm answer keeping conversation open.' },
          {
            id: 'd22_b_ex5',
            type: 'matching',
            prompt: 'Match each time/adverb word to its natural sentence:',
            matchingPairs: [
              { left: 'ever', right: 'Have you ever ridden a ferry?' },
              { left: 'yet', right: 'Has the mail arrived yet?' },
              { left: 'already', right: 'No need—I’ve already washed the mugs!' },
              { left: 'for', right: 'She’s studied violin for six years.' },
            ],
            hint: 'Check question experience, "until now", earlier-than-expected, and duration.',
            explanation: 'Signal adverbs lock Present Perfect meaning immediately.',
          },
        ],
        dailyQuiz: [
          { id: 'd22_beg_q1', question: 'Which sentence is 100% grammatically accurate?', options: ['I have saw that movie yesterday.', 'Have you ever been to Vienna?', 'We live in Oslo since five years.', 'He hasn’t never tried mango.'], correctIndex: 1, explanation: '"Have you ever been to...?" uses V3 cleanly with no time trap.' },
          { id: 'd22_beg_q2', question: 'Complete: "Maya isn’t here right now—she has ___ to the bank and will return at two."', options: ['been', 'gone', 'went', 'being'], correctIndex: 1, explanation: 'Still away at the bank = "has gone to"; went and came back = "has been to".' },
          { id: 'd22_beg_q3', question: 'Choose the right "for / since" pair: "I’ve had this bike ___ April, so I’ve ridden it ___ two months."', options: ['for / since', 'since / for', 'since / ago', 'already / yet'], correctIndex: 1, explanation: 'April = starting point ("since"); two months = length ("for").' },
          { id: 'd22_beg_q4', question: 'Your friend says: "Have you ever visited Toronto?" Which follow-up makes total sense?', options: ['Yes, I visited Toronto in 2023!', 'Yes, I have visited yesterday!', 'Yes, I did!', 'No, I am living there since 2023.'], correctIndex: 0, explanation: 'Adding a specific past year switches smoothly to Past Simple ("visited").' },
          { id: 'd22_beg_q5', question: 'Complete cleanly: "Have you finished dinner ___?" — "Yes, I’ve ___ cleared the table!"', options: ['already / yet', 'yet / already', 'ever / since', 'never / for'], correctIndex: 1, explanation: '"Yet" ends open questions; "already" marks earlier completion.' },
        ],
        commonMistakes: [
          { incorrect: 'I am knowing my neighbor since 2020.', correct: 'I have known my neighbor since 2020.', why: 'Always use Present Perfect ("have known"), never Present Continuous, for duration from a past date to now!' },
          { incorrect: 'Have you been to the kitchen? Yes, Dad is gone there now—oh wait, he’s in there!', correct: 'Where is Dad? He’s gone to the store (still away). / I’ve been to the store (and came back).', why: '"Been to" = visited & returned; "gone to" = currently away there.' },
        ],
        revisionSummary: 'Day 22 unlocked Present Perfect confidence: "Have you ever...?" openers, Past Simple follow-ups, "for vs. since", "already/yet", and "been vs. gone".',
        dailyChallenge: {
          title: 'Two-Step Story Bridge',
          task: 'Ask yourself aloud two "Have you ever...?" questions, answer both with "Yes, I have!", and immediately add one Past Simple detail ("Last summer I...").',
          successTip: 'Never drop a specific past year ("in 2023 / yesterday") inside Present Perfect!',
        },
        completionCriteria: ['Contrast Present Perfect vs. Past Simple', 'Finish audio & reading quizzes', 'Pass 5 exercises', 'Score 70%+ on Quiz'],
      },
      Intermediate: {
        level: 'Intermediate',
        cefrReference: 'B1-B2',
        title: 'Day 22 · Result vs. Process: Present Perfect Simple vs. Continuous',
        subtitle: 'Distinguishing finished achievements ("I’ve written three pages") from ongoing effort ("I’ve been writing all morning") and life milestones',
        introduction:
          'Why do fluent speakers say "I’ve painted the kitchen" in one moment yet "I’ve been painting the kitchen" in another? Intermediate mastery lies in that subtle split: completed results and quantities take Present Perfect Simple, while ongoing effort, visible mess, or uninterrupted time lengths take Present Perfect Continuous.',
        learningObjectives: [
          'Contrast Present Perfect Simple (completed quantity/result: "read 40 pages") with Present Perfect Continuous (ongoing activity/visible evidence: "been reading for two hours").',
          'Apply stative-verb boundaries strictly ("I’ve known her for years", never *"been knowing"*).',
          'Compare "This is the first time I’ve + V3" and "How many times have you...?" vs. "How long have you been -ing?".',
          'Use natural storytelling bridges from life experience to present perspective ("Looking back, that summer taught me...").',
        ],
        estimatedMinutes: 25,
        mainExplanation: {
          whatItMeans:
            'Present Perfect Simple spotlights finished results or exact counts; Present Perfect Continuous spotlights active duration, recent effort, or unfinished progress.',
          whenUsed:
            'Explaining why you look tired ("I’ve been weeding the garden"), reporting progress ("We’ve replied to twelve emails"), and reflecting on major personal milestones.',
          howItWorks:
            '1) Ask: Is my focus HOW MANY / FINISHED? -> Simple ("She has baked three loaves"). Is my focus HOW LONG / STILL GOING / WHY MESSY? -> Continuous ("She has been baking all morning—look at the flour!"). 2) Stative verbs ("know, like, belong, understand, have/own") NEVER use "-ing" in duration ("We’ve owned this car since 2019"). 3) Milestone frame: "It’s the first time I’ve ever tried..." always takes Present Perfect Simple!',
          correctVsIncorrect: [
            { incorrect: 'I’ve been writing four emails today, and it’s the first time I drive a hybrid.', correct: 'I’ve written four emails today, and it’s the first time I’ve driven a hybrid.', why: 'Counted finished outputs ("four emails") use Simple; "first/second time" frames always take Present Perfect Simple.' },
            { incorrect: 'How long have you been knowing Priya?', correct: 'How long have you known Priya?', why: 'Stative verb "know" stays in Present Perfect Simple.' },
          ],
          whyMistakesHappen:
            'Both forms share "for/since", so speakers mix "-ing" into quantity counts or forget that "It’s the first time..." requires Present Perfect rather than Present Simple.',
          comparisons: [
            {
              relatedConcept: 'How Many (Simple) vs. How Long / Evidence (Continuous)',
              differenceSummary: 'Result/Number = Simple; Duration/Process/Visible side-effect = Continuous.',
              contrastExampleA: 'Result: I’ve read three chapters of that biography already.',
              contrastExampleB: 'Process: I’ve been reading that biography since breakfast—it’s gripping!',
            },
          ],
          everydayUsageNotes: [
            'Short vivid explanations when someone spots you looking sweaty or dusty: "I’ve been jogging / gardening / moving boxes!"',
          ],
        },
        grammarFocusSummary:
          'Deepens Present Perfect Simple vs. Continuous (M12 T03–T04) and Stative/Duration Links (M08 T11).',
        grammarRules: [
          {
            ruleTitle: 'Simple Result vs. Continuous Effort Rule',
            pattern: 'Count/Done: have/has + V3 | Ongoing/Visible clue: have/has been + V-ing | Stative: have/has + V3',
            explanation: 'Whenever you include an exact number ("three drafts, ten miles"), switch to Present Perfect Simple.',
            examples: ['He’s run ten miles today.', 'He’s been running all morning—that’s why he’s catching his breath!'],
          },
          {
            ruleTitle: 'Milestone Experience Frame',
            pattern: 'It’s / This is the [first / best / only] time + Subject + have/has (ever) + V3',
            explanation: 'Avoid Present Simple or Past Simple inside "This is the first time...".',
            examples: ['This is the nicest hotel we’ve ever stayed in!'],
          },
        ],
        vocabularyList: [
          { id: 'd22_i_v1', word: 'milestone', partOfSpeech: 'noun', pronunciationGuide: '/ˈmaɪlstəʊn/', meaning: 'a significant turning point or achievement in life or a project', example: 'Moving into your first apartment is a huge personal milestone.', collocation: 'reach a milestone' },
          { id: 'd22_i_v2', word: 'perspective', partOfSpeech: 'noun', pronunciationGuide: '/pərˈspektɪv/', meaning: 'a thoughtful way of viewing experiences or challenges', example: 'Living abroad gave her a fresh perspective on hospitality.', collocation: 'gain perspective' },
          { id: 'd22_i_v3', word: 'rewarding', partOfSpeech: 'adjective', pronunciationGuide: '/rɪˈwɔːrdɪŋ/', meaning: 'giving deep personal satisfaction worth the hard work', example: 'Mentoring new volunteers has been surprisingly rewarding.', collocation: 'deeply rewarding' },
          { id: 'd22_i_v4', word: 'overcome', partOfSpeech: 'verb (overcame / overcome)', pronunciationGuide: '/ˌəʊvərˈkʌm/', meaning: 'to succeed in dealing with and moving past a tough challenge', example: 'I’ve gradually overcome my fear of phone calls in English.', collocation: 'overcome shyness' },
          { id: 'd22_i_v5', word: 'adapt', partOfSpeech: 'verb', pronunciationGuide: '/əˈdæpt/', meaning: 'to adjust comfortably to new conditions or surroundings', example: 'He’s been adapting quickly to the morning shift.', collocation: 'adapt smoothly' },
          { id: 'd22_i_v6', word: 'turning point', partOfSpeech: 'noun', meaning: 'a moment when a situation or habit changes direction for good', example: 'Joining a weekly reading club was a real turning point.', collocation: 'major turning point' },
        ],
        usefulPhrases: [
          { id: 'd22_i_p1', phrase: 'This is the first time I’ve ever...', meaning: 'Highlighting a brand-new milestone naturally', whenToUse: 'Trying new foods, visiting cities, public speaking', example: 'This is the first time I’ve ever cooked risotto from scratch!' },
          { id: 'd22_i_p2', phrase: 'I’ve been meaning to...', meaning: 'Friendly admission of something you’ve intended to do for a while', whenToUse: 'Calling an old friend, trying a café, fixing a chore', example: 'Hey! I’ve been meaning to ask how your new job is going!' },
          { id: 'd22_i_p3', phrase: 'Looking back, it taught me...', meaning: 'Connecting a past life event to lasting personal wisdom', whenToUse: 'Interviews, conversations, reflective journals', example: 'Looking back, working summers at a bakery taught me patience under pressure.' },
        ],
        dialogue: {
          title: 'Catching Up on a Weekend Home Project',
          setting: 'Ben drops by Omar’s apartment and notices paint rollers by the door.',
          lines: [
            { speaker: 'Ben', text: 'Whoa—have you been painting all morning? Look at those splatters on your sleeves!' },
            { speaker: 'Omar', text: 'Haha, yes! I’ve been painting since 7:30 a.m., and honestly I’ve already finished two walls in the living room!' },
            { speaker: 'Ben', text: 'Wait—this is the first time you’ve painted an apartment yourself, isn’t it?' },
            { speaker: 'Omar', text: 'Yup! I’ve been meaning to brighten up that hallway for a year, and once I figured out painter’s tape, it turned out surprisingly rewarding.' },
            { speaker: 'Ben', text: 'Well, you’ve definitely earned a break—grab lunch with me!' },
          ],
        },
        speakingActivity: {
          title: 'Count vs. Duration Storytelling',
          instruction: 'Speak for 40 seconds contrasting one ongoing effort ("I’ve been -ing since...") with one completed number/result ("I’ve + V3 [count]"), plus one milestone ("This is the first time I’ve...").',
          targetPhrase: 'I’ve been learning photography for six months now, and I’ve already taken over three hundred outdoor photos. Actually, last weekend’s sunrise walk was the first time I’ve ever used manual focus!',
          followUpPrompt: 'Explain one personal habit or challenge you have gradually overcome over the past year ("I’ve overcome...").',
          sampleResponse: 'Over the past year I’ve been practicing ten minutes of spoken English every breakfast. Looking back, I’ve overcome my hesitation about starting small talk, and this month is the first time I’ve felt totally relaxed chatting on the phone!',
          pronunciationTip: 'Notice irregular V3 "overcome" mirrors base "come" (/ˌəʊvərˈkʌm/), NOT *"overcame"*.',
        },
        listeningActivity: {
          title: 'Community Mentor Interview Clip',
          speakerContext: 'Listen to Maya answering questions about mentoring adult learners.',
          scriptLines: [
            { speaker: 'Host', text: 'Maya, how long have you been coaching neighborhood reading groups?' },
            { speaker: 'Maya', text: 'I’ve been running Saturday reading circles for three years now, and together our members have read more than twenty-five novels!' },
            { speaker: 'Host', text: 'Incredible! What has kept that commitment feeling fresh?' },
            { speaker: 'Maya', text: 'Seeing shy speakers overcome hesitation—two regulars just told me last month was the first time they’ve felt confident speaking in community meetings.' },
          ],
          questions: [
            { id: 'd22_i_l1', focus: 'detail', question: 'How many novels has the group finished together?', options: ['Three novels', 'More than twenty-five novels', 'Only two novels', 'One per year'], correctIndex: 1, explanation: 'Maya reports exact completed count: "have read more than twenty-five novels."' },
            { id: 'd22_i_l2', focus: 'detail', question: 'Why did Maya use "have been running" for three years yet "have read" for twenty-five novels?', options: ['Random choice', '"Running" emphasizes ongoing 3-year activity; "read 25" emphasizes completed count', '"Read" is stative', 'Both mean finished yesterday'], correctIndex: 1, explanation: 'Ongoing duration vs. completed countable result.' },
            { id: 'd22_i_l3', focus: 'vocabulary', question: 'What personal hurdle did two group regulars overcome?', options: ['Slow typing', 'Hesitation when speaking in community meetings', 'Book costs', 'Commute delays'], correctIndex: 1, explanation: '"Seeing shy speakers overcome hesitation" in meetings.' },
          ],
        },
        readingPassage: {
          title: 'Two Lenses on the Same Effort',
          textType: 'Grammar in Action Essay',
          paragraphs: [
            'Compare two simple sentences spoken after gardening: "I’ve been digging out weeds since eight" and "I’ve planted twelve tomato seedlings." Both describe the very same Saturday morning, yet Present Perfect Continuous lets the listener feel the sweat, dirt, and continuous effort, while Present Perfect Simple checks off a crisp, finished tally.',
            'Knowing when stative verbs stay simple matters just as much. Even after decades of friendship, English never says *"I’ve been knowing him for twenty years"*—relationships, ownership, and mental states hold steady inside Present Perfect Simple ("I’ve known him for twenty years").',
          ],
        },
        readingQuestions: [
          { id: 'd22_i_r1', focus: 'main_idea', question: 'What distinction does Paragraph 1 highlight between the two gardening sentences?', options: ['Morning vs. evening', 'Feeling ongoing physical process/effort vs. checking off a completed count', 'Vegetables vs. flowers', 'Past vs. future'], correctIndex: 1, explanation: 'Continuous spotlights ongoing effort; Simple checks off finished quantity.' },
          { id: 'd22_i_r2', focus: 'detail', question: 'Why is *"I’ve been knowing him"* ungrammatical?', options: ['"Know" is a stative verb that stays in Present Perfect Simple', '"Twenty years" needs "since"', '"Him" should be "he"', 'Missing "already"'], correctIndex: 0, explanation: 'Paragraph 2 clarifies stative mental/relationship verbs avoid "-ing".' },
          { id: 'd22_i_r3', focus: 'vocabulary_in_context', question: 'What does "tally" mean in "a crisp, finished tally"?', options: ['Garden tool', 'Total count or score of finished items', 'Dirty boots', 'Long story'], correctIndex: 1, explanation: '"Tally" means a final count (e.g., twelve seedlings).' },
        ],
        writingActivity: {
          title: 'Personal Milestone & Progress Reflection',
          activityType: 'journal',
          instruction: 'Write a 6-sentence reflection about a skill, hobby, or project you have been working on. Include: (1) ongoing effort ("I’ve been -ing for/since..."), (2) exact completed results ("I’ve + V3 + number"), (3) one stative Present Perfect ("I’ve known / had / loved"), and (4) "This is the first time I’ve..." OR "overcome".',
          starterTemplate: 'For the past ..., I’ve been practicing / working on ...\nSo far, I’ve already completed ...\nAt first I felt ..., yet I’ve gradually overcome ...\nLooking back, this is the first time I’ve truly felt ...',
          targetWordCount: '85–120 words',
          checklist: [
            'Did exact numbers/completed items use Simple ("I’ve read four books"), while ongoing time used Continuous?',
            'Did stative verbs ("know, have, be") stay out of "-ing"?',
            'Did "This is the first time..." use Present Perfect Simple?',
          ],
          sampleResponse: 'For the past eight months, I’ve been cooking dinner from scratch most weeknights instead of ordering takeout. So far I’ve mastered twelve reliable recipes, and I’ve owned a sturdy cast-iron pan since January that cooks everything evenly. Initially I felt nervous timing multiple dishes at once, yet steady practice helped me overcome that rush. Last Sunday was actually the first time I’ve ever hosted six friends for homemade pasta without checking a single timer twice—a genuinely rewarding milestone!',
        },
        guidedPractice: [
          { id: 'd22_i_gp1', instruction: 'Pick Simple vs. Continuous & fix stative verb', prompt: 'She has been writing five reports today, and I’ve been knowing her since college.', modelAnswer: 'She has written five reports today, and I’ve known her since college.' },
          { id: 'd22_i_gp2', instruction: 'Fix the "first time" frame & visible clue', prompt: 'Why are your hands covered in flour? — I baked! Also, this is the first time I bake sourdough.', modelAnswer: 'Why are your hands covered in flour? — I’ve been baking! Also, this is the first time I’ve baked sourdough.' },
        ],
        interactiveExercises: [
          { id: 'd22_i_ex1', type: 'sentence_correction', prompt: 'Fix two errors: "I’ve been reading sixty pages so far, and this is the first time I visit Kyoto."', correctAnswer: 'I’ve read sixty pages so far, and this is the first time I’ve visited Kyoto.', acceptableAnswers: ['I have read sixty pages so far, and this is the first time I have visited Kyoto.'], hint: 'Counted quantity ("sixty pages") -> Simple "I’ve read"; "first time" -> Present Perfect "I’ve visited".', explanation: 'Fixes quantity result vs. continuous and milestone tense.' },
          { id: 'd22_i_ex2', type: 'multiple_choice', prompt: 'Pick the sentence explaining why your running shoes look muddy right now:', options: ['I ran three miles yesterday.', 'I’ve been jogging along the muddy river trail!', 'I’ve jogged three miles since ten.', 'I’ve been knowing this trail for years.'], correctAnswer: 'I’ve been jogging along the muddy river trail!', acceptableAnswers: ['I’ve been jogging along the muddy river trail!'], hint: 'Visible present evidence from recent activity uses Continuous.', explanation: 'Present Perfect Continuous connects fresh activity to visible clues.' },
          { id: 'd22_i_ex3', type: 'fill_in_blank', prompt: 'Complete accurately with one V3 participle: "Over the past year, she has ___ (overcome) her fear of driving on highways."', correctAnswer: 'overcome', acceptableAnswers: ['overcome'], hint: 'overcome -> overcame -> ___ (matches base spelling!).', explanation: 'Past participle is "overcome" (not "overcame").' },
          { id: 'd22_i_ex4', type: 'reorder_words', prompt: 'Arrange the polite catch-up opener:', correctAnswer: 'I have been meaning to call you all week!', acceptableAnswers: ['I have been meaning to call you all week', 'I’ve been meaning to call you all week!'], hint: 'Open with "I have been meaning..."', explanation: 'Idiomatic Present Perfect Continuous for unfulfilled warm intentions.' },
          {
            id: 'd22_i_ex5',
            type: 'matching',
            prompt: 'Match each clue to Simple vs. Continuous Present Perfect:',
            matchingPairs: [
              { left: 'Counted output ("four cakes")', right: 'She has baked four cakes today.' },
              { left: 'Visible flour + duration', right: 'She has been baking since nine!' },
              { left: 'Stative verb ("know")', right: 'We have known each other for ages.' },
              { left: '"First time" milestone', right: "It's the first time I've tried pho." },
            ],
            hint: 'Notice count, visible process, stative, and milestone.',
            explanation: 'Knowing WHY determines the right form automatically.',
          },
        ],
        dailyQuiz: [
          { id: 'd22_int_q1', question: 'Which sentence uses Present Perfect Simple vs. Continuous accurately?', options: ["I've been drinking four cups of tea today.", "I've been knowing my supervisor since May.", "Why is the driveway wet? — Because I've been washing the car!", "This is the first time I hear that song."], correctIndex: 2, explanation: 'Visible present clue ("driveway wet") matches Continuous activity ("been washing").' },
          { id: 'd22_int_q2', question: 'Complete: "Wow, this is the best homemade soup I ___!"', options: ['ever tasted', "have ever tasted", "am ever tasting", "was tasting"], correctIndex: 1, explanation: 'Superlative life-to-now frames take Present Perfect ("have ever tasted").' },
          { id: 'd22_int_q3', question: 'Select the error-free quantity report:', options: ['We’ve been painting three bedrooms already.', 'We’ve painted three bedrooms already.', 'We paint three bedrooms since Monday.', 'We’ve been having three paint cans since noon.'], correctIndex: 1, explanation: 'Completed countable output ("three bedrooms") takes Present Perfect Simple.' },
          { id: 'd22_int_q4', question: 'Which verb stays OUT of Present Perfect Continuous even with "for ten years"?', options: ['study', 'wait', 'own', 'garden'], correctIndex: 2, explanation: 'Stative ownership ("own") stays simple ("I’ve owned it for ten years").' },
          { id: 'd22_int_q5', question: 'What does "I’ve been meaning to text you" naturally convey?', options: ['I texted you yesterday already', 'I have intended to text you for a while and finally am', 'I refuse to text you', 'I forgot your phone number permanently'], correctIndex: 1, explanation: 'Warmly expresses lingering good intention.' },
        ],
        commonMistakes: [
          { incorrect: 'How long have you been having that bicycle?', correct: 'How long have you had that bicycle?', why: 'Possession "have" is stative here—use "have you had", never "have you been having".' },
          { incorrect: 'This is the third time I visit this museum.', correct: 'This is the third time I have visited this museum.', why: '"This is the first/second/third time..." requires Present Perfect.' },
        ],
        revisionSummary: 'Day 22 B1–B2 sharpened Present Perfect nuance: completed count/result (Simple) vs. ongoing effort/evidence (Continuous), stative limits, and "first time / ever" milestones.',
        dailyChallenge: {
          title: 'Count + Process Pair',
          task: 'Speak two connected sentences about your week aloud: one naming HOW LONG you’ve been doing something ("I’ve been -ing for..."), and one naming HOW MUCH you finished ("So far I’ve + V3...").',
          successTip: 'Put exact numbers in Simple ("read 20 pages"), not Continuous!',
        },
        completionCriteria: ['Contrast Simple vs. Continuous results', 'Pass audio & reading quizzes', 'Complete 5 exercises', 'Achieve 70%+ on Quiz'],
      },
      Advanced: {
        level: 'Advanced',
        cefrReference: 'C1-C2',
        title: 'Day 22 · Temporal Depth, Narrative Reflection & Perfect Aspect Nuance',
        subtitle: 'Weaving Present Perfect, Past Perfect, and Perfect Participles into compelling stories of personal growth and hindsight',
        introduction:
          'At C1 level, talking about life experience isn’t merely listing cities visited—it is shaping meaning across time: explaining how earlier chapters prepared later breakthroughs (Past Perfect), expressing enduring relevance ("Few habits have shaped my focus more than..."), and reflecting candidly on growth without sounding rehearsed.',
        learningObjectives: [
          'Combine Present Perfect ("has shaped"), Past Simple (pivotal event), and Past Perfect ("had never realized until...") seamlessly in spoken and written narratives.',
          'Use formal & conversational emphatic perfect structures ("Not once have I...", "Seldom have we seen...", "Never have I felt...").',
          'Distinguish subtle aspect nuances ("lived there for five years" = finished past chapter vs. "have lived here for five years" = still ongoing).',
          'Articulate personal lessons with natural sophistication ("formative", "humbling", "in hindsight", "take for granted").',
        ],
        estimatedMinutes: 30,
        mainExplanation: {
          whatItMeans:
            'Advanced aspect control shows listeners exactly how memories connect: what preceded a turning point (Past Perfect), what ended cleanly (Past Simple), and what still echoes today (Present Perfect).',
          whenUsed:
            'Job interviews ("Tell me about a time you adapted"), personal essays, speeches, and rich late-night conversations with friends.',
          howItWorks:
            '1) Negative-adverb inversion for memorable emphasis: Put "Never / Seldom / Rarely / Not once" first, then invert auxiliary "have/had" + Subject + V3 ("Never have I felt more welcome"). 2) Closed chapter vs. continuing state: "I lived in Osaka for three years" (I moved away); "I’ve lived in Chicago for three years" (I still live here). 3) Background flashback: "Until I moved abroad, I had always taken shared cultural shorthand for granted."',
          correctVsIncorrect: [
            { incorrect: 'Never I have experienced such generosity, and until last year I never worked with a bilingual team.', correct: 'Never have I experienced such generosity; until last year, I had never worked with a bilingual team.', why: 'Fronted negative "Never" triggers auxiliary inversion ("Never have I..."), and an earlier baseline before "last year" takes Past Perfect ("had never worked").' },
          ],
          whyMistakesHappen:
            'Writers often forget subject-auxiliary inversion after fronted "Never / Seldom" or flatten all backstory into Past Simple, losing the clear sense of "before that turning point".',
          comparisons: [
            {
              relatedConcept: 'Lived (Closed Chapter) vs. Have Lived (Still True)',
              differenceSummary: 'Both take "for + duration", yet Past Simple closes the timeline while Present Perfect keeps it open now.',
              contrastExampleA: 'Closed: I worked in customer support for four years before shifting into design.',
              contrastExampleB: 'Open now: I have worked in design for six years—and still learn weekly.',
            },
          ],
          everydayUsageNotes: [
            'Keep negative inversion ("Never have I...") sparse—one well-placed inverted sentence adds genuine punch; overusing it sounds theatrical.',
          ],
        },
        grammarFocusSummary:
          'Synthesizes Present vs. Past Perfect Time Architecture (M12), Negative Inversion, and Narrative Cohesion.',
        grammarRules: [
          {
            ruleTitle: 'Fronted Negative Emphasis Inversion',
            pattern: 'Never / Seldom / Rarely / Not once + have/has/had + Subject + V3',
            explanation: 'Invert auxiliary directly after fronted negative/restrictive adverbs.',
            examples: ['Rarely have I seen a group adapt so swiftly.', 'Not once had she complained during the climb.'],
          },
          {
            ruleTitle: 'Three-Timeline Growth Arc',
            pattern: 'Earlier baseline (had V3) -> Pivotal shift (V2) -> Lasting present impact (has/have V3)',
            explanation: 'Anchor growth stories with three clear temporal layers instead of flat past chains.',
            examples: ['I had always avoided public speaking until a volunteer panel pushed me onstage—an afternoon that has boosted my confidence ever since.'],
          },
        ],
        vocabularyList: [
          { id: 'd22_a_v1', word: 'formative', partOfSpeech: 'adjective', pronunciationGuide: '/ˈfɔːrmətɪv/', meaning: 'having a deep, lasting influence on how someone grows or thinks', example: 'Working at a community clinic proved deeply formative.', collocation: 'formative experience' },
          { id: 'd22_a_v2', word: 'humbling', partOfSpeech: 'adjective', pronunciationGuide: '/ˈhʌmblɪŋ/', meaning: 'making you feel modest, appreciative, and less overconfident', example: 'Learning a third language from scratch is wonderfully humbling.', collocation: 'humbling reminder' },
          { id: 'd22_a_v3', word: 'take for granted', partOfSpeech: 'idiom', meaning: 'to undervalue something familiar instead of appreciating it', example: 'Until moving away, I had taken quiet neighborhood parks for granted.', collocation: 'never take for granted' },
          { id: 'd22_a_v4', word: 'enduring', partOfSpeech: 'adjective', pronunciationGuide: '/ɪnˈdjʊərɪŋ/', meaning: 'lasting steadily over a long period of time', example: 'Those shared meals forged enduring friendships.', collocation: 'enduring lesson' },
          { id: 'd22_a_v5', word: 'pivotal', partOfSpeech: 'adjective', pronunciationGuide: '/ˈpɪvətəl/', meaning: 'critically important in changing what happens afterward', example: 'Moving cities marked a pivotal moment in her career.', collocation: 'pivotal moment' },
          { id: 'd22_a_v6', word: 'culminate', partOfSpeech: 'verb', pronunciationGuide: '/ˈkʌlmɪneɪt/', meaning: 'to reach a final peak or meaningful result after steady buildup', example: 'Months of rehearsal culminated in a standing-room showcase.', collocation: 'culminate in' },
        ],
        usefulPhrases: [
          { id: 'd22_a_p1', phrase: 'Rarely have I...', meaning: 'Memorable, understated emphasis on a standout experience', whenToUse: 'Praise, speeches, interviews, reflective storytelling', example: 'Rarely have I met a mentor so generous with honest feedback.' },
          { id: 'd22_a_p2', phrase: 'Had it not been for...', meaning: 'Heartfelt way to credit someone or an event in hindsight', whenToUse: 'Thanking mentors, explaining unexpected turns', example: 'Had it not been for that evening class, I never would have tried translating.' },
          { id: 'd22_a_p3', phrase: 'What stayed with me most was...', meaning: 'Focusing a life story onto its lasting human takeaway', whenToUse: 'Concluding personal anecdotes meaningfully', example: 'What stayed with me most was how calmly the host welcomed complete strangers.' },
        ],
        dialogue: {
          title: 'Reflecting on a Formative Chapter',
          setting: 'Claire and Julian chat over coffee about a volunteer project that wrapped up.',
          lines: [
            { speaker: 'Julian', text: 'I still can’t get over how smoothly Friday’s community showcase came together—months of planning really culminated in a warm evening.' },
            { speaker: 'Claire', text: 'Truly! Rarely have I seen neighbors pitch in from so many blocks at once.' },
            { speaker: 'Julian', text: 'Honestly, until I joined this board two years ago, I had taken local neighborhood organizers completely for granted.' },
            { speaker: 'Claire', text: 'Same here—it’s been a humbling, formative stretch. What stayed with me most was seeing teens who had felt too shy to speak in September co-hosting Q&A by spring.' },
            { speaker: 'Julian', text: 'An enduring memory if there ever was one!' },
          ],
        },
        speakingActivity: {
          title: 'Three-Timeline Personal Growth Story',
          instruction: 'Speak a 45-second reflection using the three-timeline arc: Past Perfect ("Until..., I had..."), pivotal Past Simple shift, Present Perfect enduring impact ("has taught/given"), plus one clean "Rarely/Never have I..." or "take for granted".',
          targetPhrase: 'Until I volunteered to teach basic computer skills to seniors, I had taken everyday digital fluency completely for granted. That first Saturday felt deeply humbling, yet rarely have I gained a more enduring appreciation for patient listening—an experience that has shaped every workshop I’ve led since.',
          followUpPrompt: 'Share a brief tribute thanking someone or a moment that changed your path ("Had it not been for...").',
          sampleResponse: 'Had it not been for a stubborn flat tire outside a small mountain village years ago, I never would have met the family who hosted us for dinner—a kindness that has shaped how I welcome travelers ever since.',
          pronunciationTip: 'Keep subtle stress on inverted auxiliary ("Rarely HAVE I...") so the cadence lands naturally without sounding stiff.',
        },
        listeningActivity: {
          title: 'Interview: Lessons from Living in Three Cities',
          speakerContext: 'Listen to a designer reflecting on past moves and lasting takeaways.',
          scriptLines: [
            { speaker: 'Host', text: 'You lived in Lisbon for five years before moving to Vancouver—how did that chapter reshape your work?' },
            { speaker: 'Guest', text: 'Before Lisbon, I had always treated speed as the top virtue. Living at a neighborhood’s human pace for five years proved pivotal: rarely have I felt more grounded, and that lesson has guided how I design calm schedules ever since.' },
          ],
          questions: [
            { id: 'd22_a_l1', focus: 'detail', question: 'Why did the host say "You lived in Lisbon for five years" instead of "have lived"?', options: ['Grammar mistake', 'She already moved away to Vancouver—it is a closed past chapter', 'It was less than a year', 'She plans to move next month'], correctIndex: 1, explanation: 'Closed past durations use Past Simple ("lived").' },
            { id: 'd22_a_l2', focus: 'detail', question: 'What attitude had she held BEFORE Lisbon (Past Perfect)?', options: ['She hated deadlines', 'She had always treated speed as the top virtue', 'She never lived in cities', 'She avoided design'], correctIndex: 1, explanation: '"Before Lisbon, I had always treated speed as the top virtue."' },
            { id: 'd22_a_l3', focus: 'vocabulary', question: 'How does she describe the ongoing impact today?', options: ['It ended last year', 'It has guided how she designs calm schedules ever since', 'She forgot it quickly', 'It caused burnout'], correctIndex: 1, explanation: 'Present Perfect ("has guided... ever since") carries the lesson into the present.' },
          ],
        },
        readingPassage: {
          title: 'How Aspect Choice Shapes Meaning in Life Stories',
          textType: 'Narrative Craft Essay',
          paragraphs: [
            'Skilled storytellers use verb aspect like camera lenses rather than dry grammar labels. Saying "I worked at the harbor café for three summers" closes a finished chapter cleanly behind you, leaving space for what followed next. Switching into Present Perfect—"Those summers have shaped how I handle busy mornings ever since"—pulls that past insight directly into the living present.',
            'Fronted negative adverbs offer a subtler lens still. Writing "Seldom have I encountered such quiet resilience" elevates an ordinary praise sentence into a memorable moment—especially when anchored by Past Perfect context ("Until that winter storm, I had taken neighborhood solidarity for granted").',
          ],
        },
        readingQuestions: [
          { id: 'd22_a_r1', focus: 'main_idea', question: 'What metaphor does Paragraph 1 use for verb aspect in life stories?', options: ['A broken clock', 'Camera lenses zooming between closed chapters and living present impact', 'Heavy bricks', 'City maps'], correctIndex: 1, explanation: 'Verb aspect frames closed past chapters vs. continuing relevance.' },
          { id: 'd22_a_r2', focus: 'detail', question: 'What grammatical structure turns praise into a memorable focal point in Paragraph 2?', options: ['Passive adjectives', 'Fronted negative/restrictive inversion ("Seldom have I...")', 'Repeating "very"', 'Short imperatives'], correctIndex: 1, explanation: 'Inversion after "Seldom / Never / Rarely" creates crisp rhetorical weight.' },
          { id: 'd22_a_r3', focus: 'vocabulary_in_context', question: 'What does "solidarity" mean in "neighborhood solidarity"?', options: ['Brick sidewalks', 'Mutual support and unity among community members', 'Cold weather', 'Loud noise'], correctIndex: 1, explanation: '"Solidarity" refers to community unity and mutual care.' },
        ],
        writingActivity: {
          title: 'Formative Experience Essay Paragraph',
          activityType: 'paragraph',
          instruction: 'Write a cohesive 6-sentence reflective paragraph about a turning point or meaningful stretch in your life. Include: (1) Past Perfect baseline ("Until..., I had..."), (2) Past Simple closed duration or pivotal event, (3) Present Perfect lasting legacy ("has shaped / taught"), (4) one fronted negative inversion ("Rarely / Never have I..."), and (5) "formative / humbling / take for granted / enduring".',
          starterTemplate: 'Until ..., I had always taken ... for granted.\nI worked / lived there for ... before a pivotal ...\nLooking back, that afternoon proved deeply humbling: rarely have I ...\nEver since, that enduring lesson has shaped ...',
          targetWordCount: '100–145 words',
          checklist: [
            'Does fronted "Rarely / Never" invert auxiliary before subject ("Rarely have I...", NOT *"Rarely I have..."*)?',
            'Are closed past chapters in Past Simple ("lived for three years") vs. ongoing legacy in Present Perfect?',
            'Do Past Perfect verbs anchor what came earlier?',
          ],
          sampleResponse: 'Until I spent two summers helping restore hiking trails in Oregon, I had taken clear wooden footbridges and quiet mountain paths completely for granted. I worked on a six-person trail crew for ten weeks before a sudden July landslide tested our whole plan. Clearing fallen timber beside retired carpenters proved deeply humbling: rarely have I witnessed steadier teamwork under muddy, exhausting conditions. What stayed with me most wasn’t the soreness, though, so much as the pride of leaving something built to last. Ever since, that formative summer has anchored how I approach long, unglamorous projects—reminders that patient craft always culminates in enduring value.',
        },
        guidedPractice: [
          { id: 'd22_a_gp1', instruction: 'Fix negative inversion & closed-vs-open timeline', prompt: 'Never I have felt so proud; I have lived in Rome for two years before moving to Berlin.', modelAnswer: 'Never have I felt so proud; I lived in Rome for two years before moving to Berlin.' },
          { id: 'd22_a_gp2', instruction: 'Add Past Perfect baseline before a pivotal shift', prompt: 'Until I tried public speaking, I never understood clear pacing.', modelAnswer: 'Until I tried public speaking, I had never understood clear pacing.' },
        ],
        interactiveExercises: [
          { id: 'd22_a_ex1', type: 'sentence_correction', prompt: 'Fix two C1 aspect/inversion errors: "Seldom I have heard such candor, and until Tuesday I never saw that archive."', correctAnswer: 'Seldom have I heard such candor, and until Tuesday I had never seen that archive.', acceptableAnswers: ['Seldom have I heard such candor, and until Tuesday I had never seen that archive'], hint: 'Invert "have I" after "Seldom"; earlier baseline before "Tuesday" takes Past Perfect "had never seen".', explanation: 'Applies negative inversion and Past Perfect baseline.' },
          { id: 'd22_a_ex2', type: 'multiple_choice', prompt: 'Which sentence clearly shows the speaker NO LONGER lives in Madrid?', options: ['I have lived in Madrid for four years.', 'I lived in Madrid for four years before relocating to Lyon.', 'I have been living in Madrid since 2022.', 'Rarely have I left Madrid.'], correctAnswer: 'I lived in Madrid for four years before relocating to Lyon.', acceptableAnswers: ['I lived in Madrid for four years before relocating to Lyon.'], hint: 'Closed completed duration uses Past Simple.', explanation: '"Lived for four years" closes the Madrid chapter cleanly.' },
          { id: 'd22_a_ex3', type: 'fill_in_blank', prompt: 'Complete the idiom cleanly (two words): "Until the power outage, most of us took instant Wi-Fi ___ ___."', correctAnswer: 'for granted', acceptableAnswers: ['for granted'], hint: 'Undervalued familiar blessings ("take ___ ___").', explanation: '"Take [something] for granted" is fixed idiomatic English.' },
          { id: 'd22_a_ex4', type: 'reorder_words', prompt: 'Put the memorable inverted reflection in order:', correctAnswer: 'Rarely have I encountered a more humbling lesson.', acceptableAnswers: ['Rarely have I encountered a more humbling lesson'], hint: 'Begin with "Rarely have I..."', explanation: 'Clean auxiliary inversion for narrative highlight.' },
          {
            id: 'd22_a_ex5',
            type: 'matching',
            prompt: 'Match each C1 narrative lens to its exact verb structure:',
            matchingPairs: [
              { left: 'Baseline before turning point', right: 'I had taken quiet mornings for granted.' },
              { left: 'Closed past chapter', right: 'I coached youth soccer for three years.' },
              { left: 'Living legacy up to now', right: 'That trip has shaped my choices ever since.' },
              { left: 'Emphatic fronted praise', right: 'Never have I met a kinder host.' },
            ],
            hint: 'Notice prior baseline, closed span, continuing impact, and inversion.',
            explanation: 'Temporal precision elevates storytelling effortlessly.',
          },
        ],
        dailyQuiz: [
          { id: 'd22_adv_q1', question: 'Which sentence applies negative adverb inversion accurately?', options: ['Not once I have regretted taking that leap.', 'Rarely have we seen such steady improvement in a month.', 'Seldom she had spoken before larger groups.', 'Never they will forget that welcome.'], correctIndex: 1, explanation: 'Fronted "Rarely" inverts "have" ahead of subject "we".' },
          { id: 'd22_adv_q2', question: 'Select the cleanest closed-vs-open timeline contrast:', options: ['I have worked in Milan for two years before moving to London last fall.', 'I worked in Milan for two years before moving to London, where I’ve lived ever since.', 'Until moving to Milan, I have never spoken Italian.', 'Seldom have I lived in Milan since 2019 before leaving.'], correctIndex: 1, explanation: 'Closed past ("worked") transitions into ongoing present ("have lived ever since").' },
          { id: 'd22_adv_q3', question: 'Which adjective means "making you modest and appreciative rather than boastful"?', options: ['pivotal', 'humbling', 'enduring', 'formative'], correctIndex: 1, explanation: '"Humbling" describes quiet modesty after a sobering or inspiring experience.' },
          { id: 'd22_adv_q4', question: 'Complete cleanly: "Years of steady mentorship ___ in our neighborhood design award."', options: ['culminated', 'took for granted', 'pivoted', 'humiliated'], correctIndex: 0, explanation: '"Culminate in" marks reaching a final peak outcome.' },
          { id: 'd22_adv_q5', question: 'Which sentence correctly pairs Past Perfect baseline with a pivotal Past Simple shift?', options: ['Until I attended Tuesday’s clinic, I had never realized how clear plain English feels.', 'Until I attended Tuesday’s clinic, I have never realized how clear plain English feels.', 'Until I had attended Tuesday’s clinic, I never realize.', 'Never had I realized until I am attending.'], correctIndex: 0, explanation: 'Prior lack of awareness ("had never realized") precedes Tuesday’s discovery.' },
        ],
        commonMistakes: [
          { incorrect: 'Never I had imagined living near the sea.', correct: 'Never had I imagined living near the sea.', why: 'Invert "had" before "I" immediately after fronted "Never".' },
          { incorrect: 'Years of study culminated to an enduring skill.', correct: 'Years of study culminated in an enduring skill.', why: '"Culminate" always pairs with "in", never "to".' },
        ],
        revisionSummary: 'Day 22 C1 refined temporal storytelling: Past Perfect baselines, closed vs. living durations, negative-adverb inversion ("Rarely have I..."), and lasting personal reflections.',
        dailyChallenge: {
          title: 'One-Minute Growth Arc',
          task: 'Record a 45-second life takeaway using all three timelines: "Until [shift], I had... -> In [year], I [Past Simple] -> Ever since, that experience has...".',
          successTip: 'Double-check inversion if starting with "Never / Rarely" and pair "culminate" with "in"!',
        },
        completionCriteria: ['Master 3-timeline storytelling & inversion', 'Pass audio & reading tasks', 'Complete 5 exercises', 'Achieve 70%+ on Quiz'],
      },
    },
  },

  // =========================================================================
  // DAY 23 — Conditionals & Hypothetical Situations
  // =========================================================================
  {
    dayNumber: 23,
    dayId: 'day_23',
    weekLabel: 'Week 4 · Fluency & Confidence',
    weekTheme: 'Conditionals & Hypothetical Situations',
    levels: {
      Beginner: {
        level: 'Beginner',
        cefrReference: 'A1-A2',
        title: 'Day 23 · Real vs. Imaginary "If" Sentences (Zero, 1st & 2nd Conditionals)',
        subtitle: 'Talking about daily facts, real future plans ("If it rains, I’ll..."), and fun dreams ("If I had time, I’d...")',
        introduction:
          'English uses "if" sentences every day—for kitchen science ("If you freeze water, it turns to ice"), real weekend plans ("If it’s sunny tomorrow, we’ll walk to the lake"), and playful daydreams ("If I lived near the sea, I’d swim every morning!"). Today makes all three crystal clear.',
        learningObjectives: [
          'Use Zero Conditional (If + Present, Present) for universal facts and routines.',
          'Use First Conditional (If + Present Simple, will + verb) for real likely future outcomes—never putting "will" inside the "if"-clause!',
          'Use Second Conditional (If + Past Simple, would + verb) for imaginary or unlikely dreams right now.',
          'Use punctuation cleanly: comma after an opening "if"-clause ("If it rains, stay inside"), no comma when "if" sits in the middle.',
        ],
        estimatedMinutes: 25,
        mainExplanation: {
          whatItMeans:
            'Conditionals link a condition ("If...") to its result. Picking Present vs. Past after "if" tells listeners whether something is genuinely likely or just an imaginary thought.',
          whenUsed:
            'Making weather backup plans, giving warnings, giving friendly advice ("If I were you, I’d rest"), and sharing dreams.',
          howItWorks:
            '1) Zero (Always true): "If I drink coffee late, I can’t sleep." 2) First (Real future possibility): Keep PRESENT SIMPLE after "if", and put "will / can / might" in the result! ("If the bus comes soon, we’ll arrive on time" — NEVER *"If the bus will come"*). 3) Second (Imaginary now/future): Use PAST SIMPLE after "if", and "would" in the result ("If I won a free ticket, I’d visit Japan").',
          correctVsIncorrect: [
            { incorrect: 'If it will rain tomorrow, we stay home; and if I have a million dollars, I will buy an island.', correct: 'If it rains tomorrow, we’ll stay home; and if I had a million dollars, I’d buy an island.', why: 'Real future "if" drops "will" ("If it rains"); unlikely dream uses Past Simple + "would" ("If I had... I’d buy").' },
          ],
          whyMistakesHappen:
            'Because First Conditional talks about tomorrow, learners naturally want "will" right after "if" (*"If she will call"*). Lock this habit: NEVER put "will" or "would" inside a normal conditional "if"-clause!',
          comparisons: [
            {
              relatedConcept: 'First Conditional (Real) vs. Second Conditional (Imaginary)',
              differenceSummary: 'Likely plan = If + Present, will | Dream / Unlikely = If + Past, would.',
              contrastExampleA: 'Real: If I finish work at five, I’ll cook pasta tonight.',
              contrastExampleB: 'Dream: If I finished work at noon every day, I’d learn pottery.',
            },
          ],
          everydayUsageNotes: [
            'Useful warm advice chunk: "If I were you, I’d..." ("If I were you, I’d pack a light sweater").',
          ],
        },
        grammarFocusSummary:
          'Directly supports Zero, First & Second Conditionals in Module 19 (T02–T04).',
        grammarRules: [
          {
            ruleTitle: 'Three Core "If" Blueprints',
            pattern: '0: If + Pres, Pres | 1st: If + Pres, will + V | 2nd: If + Past, would + V',
            explanation: 'Notice no "will" and no "would" inside the "if"-clause itself.',
            examples: ['If you heat ice, it melts.', 'If we hurry, we’ll catch the ferry.', 'If I had more free evenings, I’d join a choir.'],
          },
          {
            ruleTitle: 'Comma Rule & "Unless"',
            pattern: 'If [condition], [result]. | [Result] if [condition]. | unless = if ... not',
            explanation: 'Only add a comma when the "if"-clause comes first; "unless" already means "if not" so keep its verb positive!',
            examples: ['Unless it snows, the market opens at eight. (= If it doesn’t snow...)'],
          },
        ],
        vocabularyList: [
          { id: 'd23_b_v1', word: 'unless', partOfSpeech: 'conjunction', pronunciationGuide: '/ənˈles/', meaning: 'except if; if something does not happen', example: 'We’ll eat outside unless it starts raining.', collocation: 'unless it rains' },
          { id: 'd23_b_v2', word: 'imagine', partOfSpeech: 'verb', pronunciationGuide: '/ɪˈmædʒɪn/', meaning: 'to form a picture or idea of something unreal in your mind', example: 'Imagine how calm mornings would feel without traffic!', collocation: 'imagine if' },
          { id: 'd23_b_v3', word: 'depend', partOfSpeech: 'verb', pronunciationGuide: '/dɪˈpend/', meaning: 'to be decided or changed by another condition (with "on")', example: 'Our picnic depends on Saturday’s weather.', collocation: 'it depends on' },
          { id: 'd23_b_v4', word: 'backup', partOfSpeech: 'noun / adjective', pronunciationGuide: '/ˈbækʌp/', meaning: 'an extra plan or copy kept ready in case the first fails', example: 'If the patio fills up, our backup plan is Mario’s Pizza.', collocation: 'backup plan' },
          { id: 'd23_b_v5', word: 'opportunity', partOfSpeech: 'noun', pronunciationGuide: '/ˌɒpərˈtjuːnəti/', meaning: 'a good chance to do something positive', example: 'If I got an opportunity to live abroad, I’d study Spanish.', collocation: 'great opportunity' },
          { id: 'd23_b_v6', word: 'advice', partOfSpeech: 'noun', meaning: 'helpful suggestion about a future choice', example: 'If I were you, I’d take that friendly advice.', collocation: 'If I were you' },
        ],
        usefulPhrases: [
          { id: 'd23_b_p1', phrase: 'If I were you, I’d...', meaning: 'Warm, friendly way to give personal advice', whenToUse: 'Helping a friend make a tough choice', example: 'If I were you, I’d bring an umbrella just in case!' },
          { id: 'd23_b_p2', phrase: 'It depends on...', meaning: 'Natural answer when a plan relies on a condition', whenToUse: 'Weekend plans, travel, work schedules', example: 'Are you coming Sunday? — It depends on whether my cold clears up!' },
          { id: 'd23_b_p3', phrase: 'Just in case...', meaning: 'Preparing calmly for a possible future condition', whenToUse: 'Packing coats, saving extra backups, leaving early', example: 'Let’s carry cash just in case the market stalls don’t take cards.' },
        ],
        dialogue: {
          title: 'Rain Backup Plan & Travel Daydream',
          setting: 'Nora and Leo check tomorrow’s weather forecast while packing snacks.',
          lines: [
            { speaker: 'Leo', text: 'Did you check Saturday’s forecast? What do we do if it rains tomorrow?' },
            { speaker: 'Nora', text: 'If it’s sunny, we’ll hike Cedar Trail and picnic by the lake. If it rains, we’ll visit the Science Museum instead!' },
            { speaker: 'Leo', text: 'Smart backup plan! Unless we leave early, parking near the museum gets crowded.' },
            { speaker: 'Nora', text: 'True—if I were you, I’d set an alarm for eight! Hey, just for fun: if you won two free plane tickets anywhere tomorrow, where would you go?' },
            { speaker: 'Leo', text: 'Easy! If I won free tickets, I’d fly straight to Vancouver to visit my cousin!' },
          ],
        },
        speakingActivity: {
          title: 'Real Plan vs. Daydream Switch',
          instruction: 'Speak three conditional sentences aloud: one Zero fact, one First Conditional plan ("If I have time this weekend, I’ll..."), and one Second Conditional daydream ("If I had..., I would...").',
          targetPhrase: 'If I drink tea after eight, I stay awake late. Tomorrow, if I finish chores before noon, I’ll walk to the park—and if I had an extra month off, I’d learn how to sail!',
          followUpPrompt: 'Give a friend gentle advice about a tired week using "If I were you, I’d...".',
          sampleResponse: 'If I were you, I’d turn off my alarm tomorrow morning, sleep an extra hour, and take a slow walk in the sunshine!',
          pronunciationTip: 'Keep "I’d" (/aɪd/) and "I’ll" (/aɪl/) crisp so listeners instantly hear dream vs. real plan!',
        },
        listeningActivity: {
          title: 'Saturday Gardening Forecast',
          speakerContext: 'Listen to Maya and Sam making weekend garden plans.',
          scriptLines: [
            { speaker: 'Maya', text: 'If the soil dries out by tomorrow morning, I’ll plant the tomato seedlings—they never grow well if you plant them in soaking mud.' },
            { speaker: 'Sam', text: 'Makes sense! Unless strong wind picks up, I’ll help you build the wooden trellis too.' },
            { speaker: 'Maya', text: 'Awesome! Honestly, if we had a bigger backyard, I’d plant two apple trees and a little greenhouse!' },
          ],
          questions: [
            { id: 'd23_b_l1', focus: 'detail', question: 'When will Maya plant the tomato seedlings?', options: ['In soaking mud', 'If the soil dries out by tomorrow morning', 'During strong wind', 'Next month'], correctIndex: 1, explanation: 'First Conditional plan: "If the soil dries out by tomorrow morning, I’ll plant..."' },
            { id: 'd23_b_l2', focus: 'detail', question: 'What universal gardening fact (Zero Conditional) does Maya mention?', options: ['Tomatoes grow inside snow', 'Seedlings never grow well if you plant them in soaking mud', 'Apple trees hate sun', 'Wind helps trellises'], correctIndex: 1, explanation: 'Present + Present states a general gardening truth.' },
            { id: 'd23_b_l3', focus: 'vocabulary', question: 'Why does Maya say "if we had a bigger backyard, I’d plant..."?', options: ['Because their yard is already huge', 'It’s an imaginary Second Conditional wish—their current yard isn’t big enough', 'She already planted apple trees', 'She plans to move Friday'], correctIndex: 1, explanation: 'Past tense "had" + "I’d" marks an imaginary present dream.' },
          ],
        },
        readingPassage: {
          title: 'How One Verb Shifts Reality to Imagination',
          textType: 'Everyday Grammar Insight',
          paragraphs: [
            'Listen closely to the tiny shift between "If I get Friday off, I’ll visit the coast" and "If I got Friday off, I’d visit the coast." Both discuss the exact same Friday trip, yet the verb form tells your listener what you honestly expect. Present simple ("get") signals realistic hope; past simple ("got") signals low odds or daydreaming.',
            'Notice too how helpful "unless" is in everyday planning. Saying "We’ll eat on the patio unless it gets chilly" sounds brisker and cleaner than "if it doesn’t get chilly," as long as you remember not to put "not" after "unless."',
          ],
        },
        readingQuestions: [
          { id: 'd23_b_r1', focus: 'main_idea', question: 'What does switching "If I get..." to "If I got..." communicate to a listener?', options: ['Yesterday vs. next year', 'Realistic hope vs. unlikely daydream', 'Formal vs. rude tone', 'Zero vs. plural nouns'], correctIndex: 1, explanation: 'Paragraph 1 explains Present = realistic hope; Past = unlikely daydream.' },
          { id: 'd23_b_r2', focus: 'detail', question: 'What grammar rule must you watch after "unless"?', options: ['Always add "will"', 'Keep the verb positive—do NOT add "not"', 'Always use "-ing"', 'Put a comma before every word'], correctIndex: 1, explanation: '"Unless" already means "if not", so adding "not" creates a double negative.' },
          { id: 'd23_b_r3', focus: 'vocabulary_in_context', question: 'What does "low odds" mean in Paragraph 1?', options: ['Very unlikely chance of happening', 'Cheap prices', 'Quiet numbers', 'Easy habits'], correctIndex: 0, explanation: '"Low odds" means improbable or unlikely.' },
        ],
        writingActivity: {
          title: 'Weekend Backup Plans & One Dream Wish',
          activityType: 'paragraph',
          instruction: 'Write 5–6 sentences about your upcoming weekend and one fun daydream. Include: (1) one Zero Conditional daily fact, (2) one First Conditional plan ("If..., I’ll..."), (3) one "unless" sentence, (4) one Second Conditional daydream ("If I had / lived..., I’d..."), and (5) proper commas.',
          starterTemplate: 'My weekend schedule always depends on weather and energy.\nIf I sleep poorly, I usually ...\nTomorrow, if it stays bright, I’ll ..., unless ...\nOf course, if I had unlimited free time this summer, I’d ...!',
          targetWordCount: '55–90 words',
          checklist: [
            'Did you avoid putting "will" or "would" inside any "if"-clause?',
            'Did "unless" stay positive without "not"?',
            'Did opening "if"-clauses end with a comma?',
          ],
          sampleResponse: 'My weekends usually depend on the sky! If I wake up early on Saturday, I always brew a big pot of tea first. Tomorrow, if the weather stays mild, I’ll bike down to the farmers market for fresh berries—unless heavy rain rolls in! If it pours, I’ll stay cozy inside with a novel instead. Of course, if I lived right beside the Mediterranean, I’d swim every morning before breakfast!',
        },
        guidedPractice: [
          { id: 'd23_b_gp1', instruction: 'Remove illegal "will" & fix double negative after "unless"', prompt: 'If it will snow tonight, we cancel class unless it doesn’t clear by six.', modelAnswer: 'If it snows tonight, we’ll cancel class unless it clears by six.' },
          { id: 'd23_b_gp2', instruction: 'Convert into an imaginary Second Conditional', prompt: 'If I (have) a bigger kitchen, I (bake) bread every Sunday.', modelAnswer: 'If I had a bigger kitchen, I’d (would) bake bread every Sunday.' },
        ],
        interactiveExercises: [
          { id: 'd23_b_ex1', type: 'sentence_correction', prompt: 'Fix two errors: "If my bus will arrive early, I text you; and if I were rich, I will travel all year."', correctAnswer: 'If my bus arrives early, I’ll text you; and if I were rich, I’d travel all year.', acceptableAnswers: ['If my bus arrives early, I will text you; and if I were rich, I would travel all year.'], hint: 'First Conditional drops "will" after "if"; Second Conditional result takes "would".', explanation: 'Fixes future "will" inside "if" and matches "were -> would".' },
          { id: 'd23_b_ex2', type: 'multiple_choice', prompt: 'Choose the right meaning for "We’ll picnic outdoors unless it gets windy":', options: ['We’ll picnic even in a storm.', 'We’ll picnic outdoors if it does NOT get windy.', 'We won’t picnic if it is sunny.', 'We’ll picnic only when it gets windy.'], correctAnswer: 'We’ll picnic outdoors if it does NOT get windy.', acceptableAnswers: ['We’ll picnic outdoors if it does NOT get windy.'], hint: '"Unless" = "if ... not".', explanation: 'Positive verb after "unless" carries negative condition.' },
          { id: 'd23_b_ex3', type: 'fill_in_blank', prompt: 'Complete the warm advice phrase: "If I ___ you, I’d wear comfortable walking shoes."', correctAnswer: 'were', acceptableAnswers: ['were', 'was'], hint: 'Traditional Second Conditional advice form.', explanation: '"If I were you, I’d..." is universal friendly advice.' },
          { id: 'd23_b_ex4', type: 'reorder_words', prompt: 'Arrange the Zero Conditional scientific fact:', correctAnswer: 'If you leave butter in the sun, it melts.', acceptableAnswers: ['If you leave butter in the sun, it melts'], hint: 'Both clauses use Present Simple.', explanation: 'General cause-and-effect fact.' },
          {
            id: 'd23_b_ex5',
            type: 'matching',
            prompt: 'Match each "if" sentence to its conditional type:',
            matchingPairs: [
              { left: 'Zero (always true)', right: 'If plants lack light, leaves turn yellow.' },
              { left: 'First (likely future)', right: 'If it clears up, we’ll walk to town.' },
              { left: 'Second (imaginary dream)', right: 'If I spoke five languages, I’d translate books.' },
              { left: 'Unless (= if not)', right: 'She’ll join us unless traffic stops her.' },
            ],
            hint: 'Notice fact, likely plan, unreal dream, and negative condition.',
            explanation: 'Clean verb cues keep every "if" unambiguous.',
          },
        ],
        dailyQuiz: [
          { id: 'd23_beg_q1', question: 'Which First Conditional sentence is 100% accurate?', options: ['If she will arrive before six, we’ll grab dinner.', 'If she arrives before six, we’ll grab dinner.', 'If she arrived before six, we’ll grab dinner.', 'If she arrives before six, we grab dinner tomorrow.'], correctIndex: 1, explanation: 'Keep Present Simple ("arrives") inside the real future "if"-clause.' },
          { id: 'd23_beg_q2', question: 'Complete the daydream: "If we ___ closer to the beach, we ___ swim before work."', options: ['live / would', 'lived / would', 'will live / will', 'lived / will'], correctIndex: 1, explanation: 'Unreal present wish = Past Simple ("lived") + "would".' },
          { id: 'd23_beg_q3', question: 'Select the valid "unless" sentence:', options: ["Unless it doesn't rain, let's hike!", 'Unless it rains, let’s hike!', 'Unless it will rain, let’s hike!', 'Unless raining, let’s hike!'], correctIndex: 1, explanation: '"Unless + positive Present Simple" already means "if it doesn’t rain".' },
          { id: 'd23_beg_q4', question: 'Pick the natural advice starter:', options: ['If I am you, I will rest.', 'If I were you, I’d rest today.', 'If I would be you, I rested.', 'Unless I were you, I rest.'], correctIndex: 1, explanation: '"If I were you, I’d..." is standard warm advice.' },
          { id: 'd23_beg_q5', question: 'Which sentence needs NO comma?', options: ['If you hurry, you’ll catch the express.', 'If water freezes, it expands.', 'We’ll call a taxi if the last bus leaves early.', 'Unless he calls, stay inside.'], correctIndex: 2, explanation: 'When "if" sits in the middle of the sentence, skip the comma!' },
        ],
        commonMistakes: [
          { incorrect: 'If I will have free time tomorrow, I’ll call you.', correct: 'If I have free time tomorrow, I’ll call you.', why: 'Keep "will" out of the "if"-clause—use Present Simple ("have").' },
          { incorrect: 'If I would live in Spain, I’d eat fresh oranges daily.', correct: 'If I lived in Spain, I’d eat fresh oranges daily.', why: 'Put Past Simple ("lived") inside the "if"-clause and save "would" only for the result!' },
        ],
        revisionSummary: 'Day 23 built clean conditional control: Zero facts, First plans (no "will" after "if"), Second daydreams (If + Past, would), "If I were you", and positive verbs after "unless".',
        dailyChallenge: {
          title: 'Two-Side Weather Test',
          task: 'Look out your window and say two paired sentences aloud: one real First Conditional for tonight ("If it..., I’ll...") and one Second Conditional daydream ("If we had..., I’d...").',
          successTip: 'Listen carefully—did "will" or "would" sneak right after "if"? Keep "if"-clauses clean!',
        },
        completionCriteria: ['Contrast Zero, 1st & 2nd Conditionals', 'Finish audio & reading quizzes', 'Pass 5 exercises', 'Score 70%+ on Quiz'],
      },
      Intermediate: {
        level: 'Intermediate',
        cefrReference: 'B1-B2',
        title: 'Day 23 · Third Conditional Hindsight, Mixed Time & Flexible Connectors',
        subtitle: 'Reflecting on unreal past moments ("If I’d left earlier, I wouldn’t have missed..."), plus "provided that", "even if", and "in case"',
        introduction:
          'Yesterday covered present dreams and real plans; today adds past reflection and real-world precision! Third Conditional ("If I had known, I would have stayed") lets you imagine how past choices could have ended differently, while connectors like "even if", "as long as", and "in case" express real conditions far sharper than plain "if".',
        learningObjectives: [
          'Build Third Conditional cleanly for unreal past reflection (If + Past Perfect, would/could/might have + V3).',
          'Distinguish "in case" (precaution BEFORE something might happen) from "if" (wait to see first).',
          'Apply nuanced conditional hinges: "even if" (result stays unchanged), "as long as / provided that" (strict requirement).',
          'Connect past cause to present result gently using Mixed Conditionals ("If I’d slept eight hours last night, I’d feel sharper right now").',
        ],
        estimatedMinutes: 25,
        mainExplanation: {
          whatItMeans:
            'Third Conditional lets speakers replay unchangeable past moments with "what if?", while "in case / even if / as long as" clarify exact backup plans and boundaries.',
          whenUsed:
            'Learning from missed trains or past decisions, explaining backup precautions, and stating fair conditions ("You can borrow the bike as long as you lock it").',
          howItWorks:
            '1) Third Conditional: If + Subject + had (not) + V3, Subject + would/could/might (not) have + V3 ("If you had texted me, I would have waited!"). Never put *"would have"* inside the "if"-clause! 2) "In case" vs. "If": "Take a sweater IN CASE it gets cold" = pack it NOW regardless! "Put on a sweater IF it gets cold" = put it on ONLY when cold starts. 3) "Even if" = whether yes or no, the outcome stays the same ("I’m jogging today even if it drizzles").',
          correctVsIncorrect: [
            { incorrect: 'If I would have seen your call, I would reply right away.', correct: 'If I had seen your call, I would have replied right away.', why: 'Keep "would have" OUT of the "if"-clause (use Past Perfect "had seen"), and complete result with "would have + V3".' },
            { incorrect: 'Pack snacks if you get hungry on the train later!', correct: 'Pack snacks in case you get hungry on the train later!', why: 'Action done NOW as a precaution uses "in case", not "if".' },
          ],
          whyMistakesHappen:
            'Spoken English uses "\'d" for BOTH "had" and "would" ("If I’d known, I’d have come"), tricking learners into writing *"If I would have known"*!',
          comparisons: [
            {
              relatedConcept: 'If (Conditional Action) vs. In Case (Proactive Precaution)',
              differenceSummary: 'Do X IF Y happens later; do X now IN CASE Y happens later.',
              contrastExampleA: 'IF: Call me IF the courier arrives early.',
              contrastExampleB: 'IN CASE: Leave my spare phone number on the gate IN CASE the courier gets lost.',
            },
          ],
          everydayUsageNotes: [
            'Spoken shortcut: "If only I’d known!" or "I wish I hadn’t said that!" work nicely as short Third-Conditional thoughts.',
          ],
        },
        grammarFocusSummary:
          'Deepens Third & Mixed Conditionals plus "In Case / Even If / As Long As" across Module 19 (T02–T04).',
        grammarRules: [
          {
            ruleTitle: 'Third & Mixed Conditional Structures',
            pattern: 'Past-Past: If + had V3, would/could/might have V3 | Past-Now Mixed: If + had V3, would + V (now)',
            explanation: 'Remember that "\'d" after "if" ALWAYS stands for "had" ("If I’d known = If I had known").',
            examples: ['If they had left at six, they wouldn’t have hit rush hour.', 'If I’d set my alarm, I wouldn’t be rushing right now!'],
          },
          {
            ruleTitle: 'Precision Conditional Connectors',
            pattern: 'as long as / provided (that) = only if | even if = despite condition | in case = precaution now',
            explanation: 'All three follow the normal rule: use Present Simple (never "will") for future situations!',
            examples: ['You can stay as long as you keep voices low.', 'Even if prices rise slightly, quality stays worth it.'],
          },
        ],
        vocabularyList: [
          { id: 'd23_i_v1', word: 'precaution', partOfSpeech: 'noun', pronunciationGuide: '/prɪˈkɔːʃən/', meaning: 'a smart safety step taken ahead of time to prevent trouble', example: 'I packed extra bandages as a precaution in case anyone blistered.', collocation: 'take a precaution' },
          { id: 'd23_i_v2', word: 'outcome', partOfSpeech: 'noun', pronunciationGuide: '/ˈaʊtkʌm/', meaning: 'the final result of an action, event, or decision', example: 'Even if the outcome shifts, preparing well pays off.', collocation: 'likely outcome' },
          { id: 'd23_i_v3', word: 'hindsight', partOfSpeech: 'noun', meaning: 'clear understanding looking back after events finish', example: 'With hindsight, if we’d booked Tuesday, flights would have cost less.', collocation: 'with hindsight' },
          { id: 'd23_i_v4', word: 'regret', partOfSpeech: 'noun / verb', pronunciationGuide: '/rɪˈɡret/', meaning: 'sadness or disappointment over something done or missed in the past', example: 'She felt zero regret after taking the quieter neighborhood apartment.', collocation: 'zero regret' },
          { id: 'd23_i_v5', word: 'condition', partOfSpeech: 'noun', pronunciationGuide: '/kənˈdɪʃən/', meaning: 'a rule or requirement that must be met for something else to happen', example: 'You can borrow the car on one condition—fill the tank before Monday.', collocation: 'on one condition' },
          { id: 'd23_i_v6', word: 'flexible', partOfSpeech: 'adjective', pronunciationGuide: '/ˈfleksəbəl/', meaning: 'willing and able to adapt smoothly when plans shift', example: 'As long as dates stay flexible, finding cheap seats is easy.', collocation: 'stay flexible' },
        ],
        usefulPhrases: [
          { id: 'd23_i_p1', phrase: 'Just in case it slips my mind...', meaning: 'Natural explanation for writing notes or sending early reminders', whenToUse: 'Calendar invites, grocery lists, polite follow-ups', example: 'Let me put Friday’s pickup in my calendar right now just in case it slips my mind!' },
          { id: 'd23_i_p2', phrase: 'As long as everyone agrees...', meaning: 'Fair boundary checking consensus before proceeding', whenToUse: 'Splitting tabs, shifting schedules, team plans', example: 'I’m happy to host Saturday as long as everyone pitches in for dessert.' },
          { id: 'd23_i_p3', phrase: 'If I’d only known earlier...', meaning: 'Warm empathy when someone encountered an avoidable surprise', whenToUse: 'Reacting kindly to a friend’s minor travel or cooking mishap', example: 'Oh no—if I’d known your train got canceled, I would have driven over to grab you!' },
        ],
        dialogue: {
          title: 'Missed Meetup & Smart Precautions',
          setting: 'Tarek and Priya chat after Priya walked through surprise afternoon rain.',
          lines: [
            { speaker: 'Tarek', text: 'Oh no, you got caught in that downpour! If I’d known you were still walking along Elm Street, I would have offered you a ride!' },
            { speaker: 'Priya', text: 'Thanks, Tarek! Honestly, if I’d checked the radar before leaving, I wouldn’t be shivering right now!' },
            { speaker: 'Tarek', text: 'Wait—did your notebook inside your bag stay dry?' },
            { speaker: 'Priya', text: 'Yes, luckily! I slipped a plastic folder inside this morning in case it drizzled—glad I took that precaution!' },
            { speaker: 'Tarek', text: 'Smart move! Well, next Saturday I’m jogging at nine even if clouds roll in—feel free to join as long as you bring your waterproof jacket!' },
          ],
        },
        speakingActivity: {
          title: 'Hindsight & Precaution Pairs',
          instruction: 'Speak three connected turns aloud: (1) one Third Conditional reflection ("If I’d..., I would/wouldn’t have..."), (2) one Mixed Conditional linking past choice to right now, and (3) one practical precaution using "in case".',
          targetPhrase: 'If I had checked the ferry app earlier yesterday, I wouldn’t have waited forty minutes on the pier. In fact, if I’d gone to bed earlier too, I’d feel far sharper right now! Today I packed a spare charger in case my battery drops.',
          followUpPrompt: 'State one friendly household or trip condition using "as long as" and one determined goal using "even if".',
          sampleResponse: 'You’re welcome to borrow my travel adapter for your trip as long as you pack it in your carry-on! And I’m practicing twenty minutes of speaking daily even if my schedule gets busy.',
          pronunciationTip: 'Keep unstressed "have" light inside "would’ve / wouldn’t’ve" (/ˈwʊdəv/) while landing crisp "-ed/V3" endings.',
        },
        listeningActivity: {
          title: 'Post-Workshop Debrief Call',
          speakerContext: 'Listen to Elena and Ben reviewing how Saturday’s outdoor event handled wind.',
          scriptLines: [
            { speaker: 'Elena', text: 'Good thing we brought extra tent weights in case afternoon gusts picked up—our welcome booth didn’t budge once!' },
            { speaker: 'Ben', text: 'Seriously! If we hadn’t anchored the corners early, half our flyers would have blown straight down the park!' },
            { speaker: 'Elena', text: 'Next month, let’s keep outdoor tables open as long as wind stays calm, and switch indoors even if only light drizzle starts.' },
          ],
          questions: [
            { id: 'd23_i_l1', focus: 'detail', question: 'Why did they bring extra tent weights beforehand?', options: ['Because weights were free', 'As a precaution in case afternoon gusts picked up', 'To hold drinks', 'Because tables broke'], correctIndex: 1, explanation: '"We brought extra tent weights in case afternoon gusts picked up."' },
            { id: 'd23_i_l2', focus: 'main_idea', question: 'What would have happened if they hadn’t anchored the corners early?', options: ['Rain would have stopped', 'Half their flyers would have blown down the park', 'More people would have joined', 'Tents would shrink'], correctIndex: 1, explanation: 'Ben uses Third Conditional: "half our flyers would have blown straight down the park!"' },
            { id: 'd23_i_l3', focus: 'vocabulary', question: 'Under what strict condition will outdoor tables stay open next month?', options: ['Even if storms hit', 'As long as wind stays calm', 'Only in winter', 'Without flyers'], correctIndex: 1, explanation: '"As long as wind stays calm" states the requirement.' },
          ],
        },
        readingPassage: {
          title: 'Why "If" and "In Case" Say Very Different Things',
          textType: 'Practical Language Guide',
          paragraphs: [
            'Swapping "if" and "in case" can accidentally flip an instruction upside down. Compare "Buy extra bread if guests arrive tonight" with "Buy extra bread in case guests arrive tonight." The first tells you to wait and check first; the second sends you straight to the bakery now as a calm precaution.',
            'Third and Mixed Conditionals bring equal clarity to reflection. Instead of beating yourself up over yesterday’s slip, "If I’d asked earlier, I wouldn’t be guessing now" calmly spots the causal link between a past decision and your present morning—turning hindsight into smarter habits tomorrow.',
          ],
        },
        readingQuestions: [
          { id: 'd23_i_r1', focus: 'main_idea', question: 'How does "Buy extra bread in case guests arrive" differ from "...if guests arrive"?', options: ['Both wait until tonight', '"In case" means buy bread NOW to stay prepared regardless; "if" waits to check first', '"In case" skips the bakery', 'There is zero difference'], correctIndex: 1, explanation: 'Paragraph 1 explains "in case" triggers proactive preparation now.' },
          { id: 'd23_i_r2', focus: 'detail', question: 'What do Mixed Conditionals connect in Paragraph 2?', options: ['Two future holidays', 'A past decision ("If I’d asked") to its present impact ("wouldn’t be guessing now")', 'Present habits to science facts', 'Two nouns without verbs'], correctIndex: 1, explanation: 'Mixed Conditionals join Past Perfect causes with present "would + base" results.' },
          { id: 'd23_i_r3', focus: 'vocabulary_in_context', question: 'What does "proactive preparation" align with in this passage?', options: ['Waiting until disaster strikes', 'Taking sensible precautions ahead of time ("in case")', 'Forgetting notes', 'Arguing later'], correctIndex: 1, explanation: 'Preparing beforehand captures the exact meaning of "in case".' },
        ],
        writingActivity: {
          title: 'Lessons Learned & Backup Plan Note',
          activityType: 'journal',
          instruction: 'Write a 6-sentence reflection about a past minor travel, study, or cooking mishap and your smarter plan moving forward. Include: (1) one Third Conditional ("If I had / hadn’t + V3, I would have..."), (2) one Mixed Conditional OR "with hindsight", (3) "in case" precaution, and (4) "as long as" OR "even if".',
          starterTemplate: 'Looking back at ..., with hindsight things could have gone smoother.\nIf I had ..., I wouldn’t have ...\nIn fact, if I hadn’t ..., I wouldn’t be ... today!\nMoving forward, I always pack ... in case ..., and I keep plans flexible as long as ...',
          targetWordCount: '85–120 words',
          checklist: [
            'Did all "if / in case / as long as" clauses keep out *"would have"* and *"will"*?',
            'Did Third Conditional results include "have + past participle"?',
            'Does "in case" genuinely describe a proactive precaution?',
          ],
          sampleResponse: 'With hindsight, my rainy ferry trip last autumn taught me three lasting lessons. If I had checked tide schedules the night before, I wouldn’t have arrived at an empty pier two hours early! Worse still, I wore canvas sneakers—if I’d packed waterproof boots, my shoes wouldn’t still carry water stains today. Now I keep a light folding poncho inside my daypack in case sudden squalls blow in off the bay. I still love coastal trips even if gray clouds threaten, as long as I verify departures ahead of time.',
        },
        guidedPractice: [
          { id: 'd23_i_gp1', instruction: 'Remove illegal "would have" inside the if-clause', prompt: 'If you would have reminded me yesterday, I would bring the folder today.', modelAnswer: 'If you had reminded me yesterday, I would have brought (or: would bring) the folder today.' },
          { id: 'd23_i_gp2', instruction: 'Pick "if" vs. "in case" & fix future "will"', prompt: 'Take my umbrella (if / in case) it will rain later!', modelAnswer: 'Take my umbrella in case it rains later!' },
        ],
        interactiveExercises: [
          { id: 'd23_i_ex1', type: 'sentence_correction', prompt: 'Fix two errors: "If I would have left at seven, I wouldn’t miss the 8:00 train!"', correctAnswer: 'If I had left at seven, I wouldn’t have missed the 8:00 train!', acceptableAnswers: ['If I had left at seven, I would not have missed the 8:00 train!'], hint: 'Never use "would have" after "if" (use Past Perfect "had left"), and put "have missed" in past result.', explanation: 'Standard Third Conditional structure for unreal past.' },
          { id: 'd23_i_ex2', type: 'multiple_choice', prompt: 'Pick the sentence expressing proactive preparation BEFORE leaving home:', options: ['Wear sunglasses if it gets bright later.', 'Pack your sunglasses in case it gets bright later.', 'Wear sunglasses unless it gets bright.', 'If you would wear sunglasses, it gets bright.'], correctAnswer: 'Pack your sunglasses in case it gets bright later.', acceptableAnswers: ['Pack your sunglasses in case it gets bright later.'], hint: 'Action done now for possible later need = "in case".', explanation: '"In case" shows calm preparation ahead of time.' },
          { id: 'd23_i_ex3', type: 'fill_in_blank', prompt: 'Complete the condition word: "I’m keeping my morning walk ___ ___ heavy snow shuts the sidewalk." (two words meaning "regardless / despite")', correctAnswer: 'even if', acceptableAnswers: ['even if'], hint: 'Outcome stays true despite tough condition: ___ ___.', explanation: '"Even if" emphasizes commitment despite obstacles.' },
          { id: 'd23_i_ex4', type: 'reorder_words', prompt: 'Arrange the Mixed Conditional linking yesterday’s choice to right now:', correctAnswer: 'If I had slept earlier, I would feel sharper now.', acceptableAnswers: ['If I had slept earlier, I would feel sharper now', 'If I’d slept earlier, I would feel sharper now.'], hint: 'Past Perfect cause + present "would feel... now".', explanation: 'Mixed Conditional connects past regret to current state.' },
          {
            id: 'd23_i_ex5',
            type: 'matching',
            prompt: 'Match each B1–B2 conditional hinge to its exact meaning:',
            matchingPairs: [
              { left: 'as long as', right: 'Only if this requirement stays met' },
              { left: 'even if', right: 'Outcome stays unchanged regardless' },
              { left: 'in case', right: 'Precaution taken ahead of potential need' },
              { left: 'had + V3 -> would have + V3', right: 'Imagining an altered past event' },
            ],
            hint: 'Notice requirement, persistence, precaution, and past hindsight.',
            explanation: 'Precise hinges replace vague "if" guesswork.',
          },
        ],
        dailyQuiz: [
          { id: 'd23_int_q1', question: 'Which Third Conditional sentence is 100% grammatically accurate?', options: ['If she would have practiced more, she wouldn’t have panicked.', 'If she had practiced more, she wouldn’t have panicked.', 'If she practiced more yesterday, she wouldn’t have panicked.', 'If she had practiced more, she wouldn’t panic yesterday.'], correctIndex: 1, explanation: 'If + had practiced (Past Perfect), wouldn’t have panicked (would have V3).' },
          { id: 'd23_int_q2', question: 'Select the cleanest Mixed Conditional linking a past decision to TODAY:', options: ['If I saved money last year, I would have bought a bike tomorrow.', 'If I had learned Spanish in high school, I wouldn’t need a translator right now.', 'If I would have studied harder, I am fluent today.', 'If I learn Spanish last year, I’d speak now.'], correctIndex: 1, explanation: 'Past Perfect ("had learned") -> Present unreal result ("wouldn’t need right now").' },
          { id: 'd23_int_q3', question: 'Complete: "I always jot down confirmation codes ___ my phone loses signal at check-in."', options: ['unless', 'in case', 'as long as', 'even if'], correctIndex: 1, explanation: 'Backup step taken early = "in case".' },
          { id: 'd23_int_q4', question: 'Which connector means "only on the condition that"?', options: ['even if', 'in case', 'as long as', 'unless'], correctIndex: 2, explanation: '"As long as / provided that" sets a strict condition.' },
          { id: 'd23_int_q5', question: 'Spot the hidden trap when speakers say "If I’d known, I’d have helped"—what does the FIRST "\'d" stand for?', options: ['would', 'did', 'had', 'should'], correctIndex: 2, explanation: 'Inside the "if"-clause, "\'d + V3" ALWAYS stands for "had" ("If I had known").' },
        ],
        commonMistakes: [
          { incorrect: 'If they would have arrived earlier, we’d have started on time.', correct: 'If they had arrived earlier, we’d have started on time.', why: 'Never expand "\'d" in an "if"-clause to *"would have"*—it is always "had".' },
          { incorrect: 'Carry an extra battery if your flashlight will die.', correct: 'Carry an extra battery in case your flashlight dies.', why: 'Precaution takes "in case", and condition clauses drop "will".' },
        ],
        revisionSummary: 'Day 23 B1–B2 unlocked Third & Mixed Conditionals ("If I’d known -> would have / would be now") plus sharp real-world connectors ("in case", "even if", "as long as").',
        dailyChallenge: {
          title: 'Mixed-Time Sound Check',
          task: 'Say one Third Conditional ("If I’d..., I would have...") and one Mixed Conditional ("If I’d..., I’d be ... right now") aloud, consciously expanding "\'d" to "had" inside the "if" half!',
          successTip: 'Never let "would" cross into the "if" half—save "would" strictly for the result!',
        },
        completionCriteria: ['Master Third & Mixed Conditionals', 'Finish audio & reading tasks', 'Pass 5 exercises', 'Score 70%+ on Quiz'],
      },
      Advanced: {
        level: 'Advanced',
        cefrReference: 'C1-C2',
        title: 'Day 23 · Inverted Conditionals, Alternatives to "If" & Tactful Hypotheticals',
        subtitle: 'Deploying crisp "Were I to / Should you / Had we known", "but for", "supposing", and polite hypothetical proposals',
        introduction:
          'At C1 level, conditionals gain both formal elegance and everyday persuasive softness. Inverted conditionals ("Should you have any questions...", "Had we verified earlier...", "Were we to launch Friday...") trim clunky "if" repetition smoothly, while "Were it not for / But for" and tentative hypotheticals ("Suppose we tried...") make proposals collaborative rather than confrontational.',
        learningObjectives: [
          'Form all three inverted conditionals accurately: "Should + S + V" (1st), "Were + S + to V" (2nd), "Had + S + V3" (3rd)—never contracting negative inverted forms (*"Hadn’t we known"* -> "Had we not known").',
          'Use concise alternatives to "if": "But for...", "Were it not for...", "Otherwise", "Supposing...", and "Whether ... or not".',
          'Frame polite exploratory workplace proposals with tentative hypotheticals ("Were we to shift Monday’s deadline, how would testing look?").',
          'Avoid hybrid errors like *"If had we known"* or *"Hadn’t it been for"*.',
        ],
        estimatedMinutes: 30,
        mainExplanation: {
          whatItMeans:
            'Inverted conditionals delete "if" and lift "Should / Were / Had" straight to the front of the sentence—creating brisk formal precision in emails and thoughtful nuance in talks.',
          whenUsed:
            'Closing professional correspondence ("Should any questions arise..."), attributing credit gracefully ("Had it not been for Maya’s catch..."), and floating trial ideas ("Were we to test...").',
          howItWorks:
            '1) 1st Inversion (formal possible): "Should you need extra time, let me know." 2) 2nd Inversion (hypothetical): "Were we to expand hours, staffing costs would rise." (Requires "to + verb" for action verbs: "Were she to resign", NOT *"Were she resigned"*!). 3) 3rd Inversion (past unreal): "Had we checked earlier, we’d have caught it." Crucial Negative Rule: Put "not" AFTER the subject ("Had we NOT checked...", NEVER *"Hadn’t we checked"*!).',
          correctVsIncorrect: [
            { incorrect: 'If had I known earlier, I’d help; and hadn’t it been for Sam, we failed.', correct: 'Had I known earlier, I’d have helped; and had it not been for Sam, we would have failed.', why: 'Delete "if" when inverting; put "not" after subject ("Had it not been"), never contracted upfront; keep full 3rd Conditional "would have + V3".' },
          ],
          whyMistakesHappen:
            'Forgetting to drop "if" (*"If had I"*), contracting negative inversions (*"Hadn’t you told me"*), or omitting "to" before action verbs in "Were S to V" are classic C1 slips.',
          comparisons: [
            {
              relatedConcept: 'Inverted Trio Without "If"',
              differenceSummary: '1st: Should + S + V | 2nd: Were + S + to V | 3rd: Had + S + (not) V3.',
              contrastExampleA: 'Formal opening/closing: Should anything shift before Friday, please reach out immediately.',
              contrastExampleB: 'Graceful credit: Were it not for clear checklists, onboarding would stall.',
            },
          ],
          everydayUsageNotes: [
            'Short spoken alternative to long conditionals: "Otherwise" ("Leave by seven; otherwise you’ll hit bridge gridlock").',
          ],
        },
        grammarFocusSummary:
          'Capstone Conditional Inversion & Nuanced Alternatives across Module 19 (T02–T04).',
        grammarRules: [
          {
            ruleTitle: 'Three Inverted Conditionals (Zero "If", Zero Contraction)',
            pattern: 'Should S + V... | Were S + to V / Adj... | Had S + (not) + V3...',
            explanation: 'Keep "not" strictly after the subject in negative inversions ("Had she not reminded us").',
            examples: ['Should demand exceed capacity, we’ll add a second evening session.', 'Were we to automate invoicing, hours would shrink.'],
          },
          {
            ruleTitle: 'Prepositional Substitutes ("But for / Were it not for")',
            pattern: 'But for + Noun Phrase | Were it not for + Noun Phrase | Had it not been for + Noun Phrase',
            explanation: '"But for" / "Were it not for" concisely replace "If X hadn’t existed / helped".',
            examples: ['But for Leo’s quick backup drive, Tuesday’s entire session would have vanished.'],
          },
        ],
        vocabularyList: [
          { id: 'd23_a_v1', word: 'contingent', partOfSpeech: 'adjective', pronunciationGuide: '/kənˈtɪndʒənt/', meaning: 'dependent on something else happening first (with "upon/on")', example: 'Outdoor seating remains contingent upon dry afternoon forecasts.', collocation: 'contingent upon' },
          { id: 'd23_a_v2', word: 'but for', partOfSpeech: 'preposition phrase', meaning: 'except for; if it were/had not been for (followed by a noun phrase)', example: 'But for a tiny battery glitch, the demo ran flawlessly.', collocation: 'but for your help' },
          { id: 'd23_a_v3', word: 'tentative', partOfSpeech: 'adjective', pronunciationGuide: '/ˈtentətɪv/', meaning: 'not yet final; shared carefully as an open possibility', example: 'Floating tentative hypotheticals lets groups weigh risk calmly.', collocation: 'tentative proposal' },
          { id: 'd23_a_v4', word: 'foreseeable', partOfSpeech: 'adjective', pronunciationGuide: '/fɔːrˈsiːəbəl/', meaning: 'able to be predicted or expected ahead of time', example: 'Barring unforeseen holds, routes stay steady for the foreseeable future.', collocation: 'foreseeable future' },
          { id: 'd23_a_v5', word: 'ramification', partOfSpeech: 'noun', pronunciationGuide: '/ˌræmɪfɪˈkeɪʃən/', meaning: 'a complex indirect consequence following an action or decision', example: 'Were we to slash testing time, quality ramifications could follow.', collocation: 'downstream ramifications' },
          { id: 'd23_a_v6', word: 'barring', partOfSpeech: 'preposition', pronunciationGuide: '/ˈbɑːrɪŋ/', meaning: 'except for; unless something unexpected occurs', example: 'Barring heavy fog, the morning ferry docks at nine sharp.', collocation: 'barring unforeseen delays' },
        ],
        usefulPhrases: [
          { id: 'd23_a_p1', phrase: 'Should any questions arise...', meaning: 'Crisp, polished closing for professional emails', whenToUse: 'Proposals, onboarding packets, event instructions', example: 'Should any questions arise prior to Thursday, please feel free to reach out.' },
          { id: 'd23_a_p2', phrase: 'Were we to explore...', meaning: 'Low-pressure hypothetical opener for floating bold ideas', whenToUse: 'Brainstorms, strategic discussions, respectful pushback', example: 'Were we to split the workshop into two mornings, how might attendance shift?' },
          { id: 'd23_a_p3', phrase: 'Barring unforeseen surprises...', meaning: 'Realistic caveat expressing confidence without rigid guarantees', whenToUse: 'Timelines, travel schedules, project estimates', example: 'Barring unforeseen courier holds, samples should arrive Wednesday morning.' },
        ],
        dialogue: {
          title: 'Testing a Tentative Schedule Shift',
          setting: 'Claire and Julian weigh whether splitting a full-day workshop works better.',
          lines: [
            { speaker: 'Julian', text: 'Claire, were we to trim Friday’s six-hour summit into two calm three-hour mornings, how would speaker timing look?' },
            { speaker: 'Claire', text: 'Honestly, participants would absorb far more! Had we done that last quarter, nobody would have flagged afternoon fatigue.' },
            { speaker: 'Julian', text: 'Agreed—though room availability stays contingent upon the library confirming Thursday morning.' },
            { speaker: 'Claire', text: 'True. But for that small room constraint, splitting looks clearly superior. Should the library confirm by noon today, let’s lock it in!' },
            { speaker: 'Julian', text: 'And barring any technical snags, I’ll circulate revised invites right after!' },
          ],
        },
        speakingActivity: {
          title: 'Polished Hypothetical & Inversion Brief',
          instruction: 'Deliver a 45-second statement deploying all three C1 conditional patterns cleanly: one "Were we to...", one "Had [subject] not + V3...", and one "Should [subject] + V..." or "But for...".',
          targetPhrase: 'Were we to push onboarding online, regional attendance would double. Had our coordinator not caught that broken signup link yesterday, however, Friday’s rollout would have stalled—so should any feedback trickle in tonight, let’s review it immediately.',
          followUpPrompt: 'Credit someone’s timely help aloud using "Had it not been for..." or "But for...".',
          sampleResponse: 'But for Elena checking the spare microphone batteries ten minutes before opening remarks, our guest keynote would have opened in silence—we owe her huge thanks!',
          pronunciationTip: 'Deliver "Had it NOT been for..." with clean uncontracted stress on "not" rather than mushy "Hadn’t".',
        },
        listeningActivity: {
          title: 'Board Strategy Check-In',
          speakerContext: 'Listen to two directors reviewing contingency plans.',
          scriptLines: [
            { speaker: 'Director A', text: 'Barring heavy rain, outdoor seating remains set for Saturday—our final setup stays contingent upon tomorrow’s noon forecast.' },
            { speaker: 'Director B', text: 'Good call. Had we not booked the courtyard hall as backup back in March, we’d be scrambling right now. Were attendance to exceed eighty guests, should we open the side balcony?' },
            { speaker: 'Director A', text: 'Yes—and should volunteers need extra chairs, reception holds forty more.' },
          ],
          questions: [
            { id: 'd23_a_l1', focus: 'main_idea', question: 'Why aren’t the directors panicking about Saturday’s forecast?', options: ['Rain is impossible', 'They already booked the courtyard hall backup back in March', 'They canceled the event', 'Attendance dropped to ten'], correctIndex: 1, explanation: '"Had we not booked the courtyard hall as backup back in March, we’d be scrambling right now."' },
            { id: 'd23_a_l2', focus: 'detail', question: 'What does final outdoor setup depend ("contingent upon") on?', options: ['Guest count only', 'Tomorrow’s noon forecast', 'Forty chairs', 'Balcony keys'], correctIndex: 1, explanation: '"Final setup stays contingent upon tomorrow’s noon forecast."' },
            { id: 'd23_a_l3', focus: 'vocabulary', question: 'What does "Barring heavy rain" mean?', options: ['Expecting heavy rain', 'Unless heavy rain occurs / except for heavy rain', 'Inside heavy rain', 'Causing heavy rain'], correctIndex: 1, explanation: '"Barring" = unless an obstacle interrupts.' },
          ],
        },
        readingPassage: {
          title: 'Hypothetical Grace: How Inversion Softens Bold Ideas',
          textType: 'Style & Rhetoric Note',
          paragraphs: [
            'Floating an ambitious proposal bluntly—"We must double weekend hours"—invites instant resistance. Framing the exact idea as a calm hypothetical through Second Conditional inversion—"Were we to extend Sunday hours by two, what staffing trade-offs might surface?"—turns debate into shared inquiry rather than territory defense.',
            'Negative inversion demands one strict structural rule worth memorizing: never contract inside the inverted opening. Write "Had I not verified the address" or "Were it not for patient testing"—never *"Hadn’t I verified"* or *"Weren’t it for"*. Keeping the negative uncontracted after the subject preserves rhythm and formal accuracy.',
          ],
        },
        readingQuestions: [
          { id: 'd23_a_r1', focus: 'main_idea', question: 'Why does "Were we to extend Sunday hours..." encourage better discussion than blunt demands?', options: ['It hides real costs', 'It frames the idea as shared collaborative inquiry rather than defensive conflict', 'It forces immediate votes', 'It uses fewer words'], correctIndex: 1, explanation: 'Paragraph 1 highlights collaborative inquiry instead of territory defense.' },
          { id: 'd23_a_r2', focus: 'detail', question: 'What structural error must writers strictly avoid in negative inverted conditionals?', options: ['Adding commas', 'Contracting "not" before the subject (*"Hadn’t I..."*) instead of placing "not" after the subject', 'Using Past Participles', 'Naming days of the week'], correctIndex: 1, explanation: 'Paragraph 2 warns against *"Hadn’t I / Weren’t it"* contractions upfront.' },
          { id: 'd23_a_r3', focus: 'vocabulary_in_context', question: 'What does "territory defense" mean in Paragraph 1?', options: ['Garden fences', 'Protective stubborn resistance when people feel pushed', 'City borders', 'Legal contracts'], correctIndex: 1, explanation: 'Refers to teammates defending existing routines defensively.' },
        ],
        writingActivity: {
          title: 'Contingency Proposal Email',
          activityType: 'email',
          instruction: 'Write a 6-sentence crisp proposal or contingency note. Include: (1) one 2nd Conditional inversion ("Were we to..."), (2) one negative 3rd inversion ("Had [subject] not + V3..." — uncontracted!), (3) "But for" OR "contingent upon" OR "barring", and (4) polite 1st Conditional inverted close ("Should any...").',
          starterTemplate: 'Hi Team,\nBarring any unforeseen holds, Saturday’s rollout remains on track—though outdoor setup stays contingent upon ...\nWere we to split ..., we would ...\nHad our coordinator not ..., we might have missed ...\nShould any questions arise prior to Friday, please let me know!',
          targetWordCount: '95–135 words',
          checklist: [
            'Did ALL inverted conditionals drop "if" cleanly?',
            'Did negative inversions place "not" strictly AFTER the subject (no *"Hadn’t / Weren’t"* upfront)?',
            'Did "Were + S + to V" keep "to" before action verbs?',
          ],
          sampleResponse: 'Hi Team, Barring any last-minute courier delays, Saturday’s neighborhood workshop remains green, though outdoor registration tables stay contingent upon Friday’s evening forecast. Were we to shift sign-in under the covered atrium, guests would stay comfortable without cramming the main hallway. Honestly, had Maya not spotted the narrow hallway bottleneck during yesterday’s walkthrough, morning check-in could well have stalled—but for her sharp catch, we’d be scrambling tomorrow. Should any equipment questions arise ahead of setup, please message me before five.',
        },
        guidedPractice: [
          { id: 'd23_a_gp1', instruction: 'Fix inverted contraction & illegal "if"', prompt: 'If had we checked earlier—and hadn’t it been for Sam, we lost everything!', modelAnswer: 'Had we checked earlier—and had it not been for Sam, we would have lost everything!' },
          { id: 'd23_a_gp2', instruction: 'Fix missing "to" inside 2nd inversion', prompt: 'Were she accepted that job, she would move abroad.', modelAnswer: 'Were she to accept that job, she would move abroad.' },
        ],
        interactiveExercises: [
          { id: 'd23_a_ex1', type: 'sentence_correction', prompt: 'Fix two inversion errors: "Hadn’t we booked early, seats sold out; and were they move dates, tell me."', correctAnswer: 'Had we not booked early, seats would have sold out; and were they to move dates, please tell me.', acceptableAnswers: ['Had we not booked early, seats would have sold out; and should they move dates, please tell me.'], hint: 'Never contract *"Hadn’t we"*; use "Had we not..." + "would have sold out", and "were they to move" (with "to").', explanation: 'Fixes negative inversion order, result tense, and missing infinitive "to".' },
          { id: 'd23_a_ex2', type: 'multiple_choice', prompt: 'Pick the sentence completely free of C1 conditional errors:', options: ['If should you need edits, call me.', 'Weren’t it for quick braking, they’d have crashed.', 'Should any scheduling conflict arise, notify reception immediately.', 'Were he took the early bus, he’d arrive first.'], correctAnswer: 'Should any scheduling conflict arise, notify reception immediately.', acceptableAnswers: ['Should any scheduling conflict arise, notify reception immediately.'], hint: 'No "if", uncontracted negatives, bare infinitive after "Should".', explanation: '"Should + S + bare verb" is pristine formal conditional.' },
          { id: 'd23_a_ex3', type: 'fill_in_blank', prompt: 'Complete the prepositional conditional (two words): "___ ___ Leo’s reminder, I would have completely forgotten Friday’s renewal."', correctAnswer: 'But for', acceptableAnswers: ['But for'], hint: 'Concise two-word preposition meaning "If it had not been for...".', explanation: '"But for + noun phrase" expresses indispensable help concisely.' },
          { id: 'd23_a_ex4', type: 'reorder_words', prompt: 'Arrange the polite negative 3rd inversion:', correctAnswer: 'Had it not been for rain, we would have hiked.', acceptableAnswers: ['Had it not been for rain, we would have hiked'], hint: 'Begin with "Had it not been for..."', explanation: 'Zero upfront contraction + full 3rd Conditional result.' },
          {
            id: 'd23_a_ex5',
            type: 'matching',
            prompt: 'Match each C1 conditional tool to its best setting:',
            matchingPairs: [
              { left: 'Should you need help...', right: 'Polite formal email closing' },
              { left: 'Were we to adjust scope...', right: 'Non-defensive exploratory proposal' },
              { left: 'Had it not been for...', right: 'Crediting crucial past help cleanly' },
              { left: 'contingent upon', right: 'Strictly dependent on another factor' },
            ],
            hint: 'Notice closing, hypothetical test, credit, and dependency.',
            explanation: 'C1 conditionals express nuanced diplomacy cleanly.',
          },
        ],
        dailyQuiz: [
          { id: 'd23_adv_q1', question: 'Which inverted conditional is 100% grammatically accurate?', options: ["Hadn't they called ahead, the gate stayed locked.", 'If had they called ahead, the gate would have opened.', 'Had they not called ahead, the gate would have remained locked.', 'Were they called ahead, we’d open it.'], correctIndex: 2, explanation: 'Zero "if", "not" strictly after subject "they", and full 3rd Conditional result.' },
          { id: 'd23_adv_q2', question: 'Select the cleanest Second Conditional inversion for an action verb:', options: ['Were we launching a week later, feedback would improve.', 'Were we to launch a week later, testing coverage would improve.', 'Were we launch a week later, testing would improve.', 'Weren’t we to launch early, testing failed.'], correctIndex: 1, explanation: 'Action verbs inside "Were" inversion require "to + base verb" ("Were we to launch").' },
          { id: 'd23_adv_q3', question: 'Complete: "Outdoor seating remains strictly ___ dry evening forecasts."', options: ['but for', 'contingent upon', 'barring', 'had not'], correctIndex: 1, explanation: '"Contingent upon" = dependent on.' },
          { id: 'd23_adv_q4', question: 'Which preposition cleanly introduces an unexpected exception ("Unless delays occur...")?', options: ['But for', 'Barring', 'Were it not', 'Contingent'], correctIndex: 1, explanation: '"Barring unexpected delays, we arrive at nine."' },
          { id: 'd23_adv_q5', question: 'Identify the error in *"Were it not for Sam’s note, I would have missed yesterday’s train"*: ', options: ['"Were" mixes present time with "would have missed" (use "Had it not been for..." for pure past)', 'Missing comma', 'Wrong spelling of "missed"', 'No error exists'], correctIndex: 0, explanation: 'Pure past events require "Had it not been for...", while "Were it not for..." applies to current/ongoing states.' },
        ],
        commonMistakes: [
          { incorrect: 'If should you need clarification, write anytime.', correct: 'Should you need clarification, write anytime.', why: 'Never combine "if" with inverted "Should / Were / Had"!' },
          { incorrect: 'Hadn’t he reminded me, I would have missed the train.', correct: 'Had he not reminded me, I would have missed the train.', why: 'Keep "not" strictly after the subject in inverted conditionals.' },
        ],
        revisionSummary: 'Day 23 C1 refined inverted conditionals ("Should / Were...to / Had...not"), prepositional alternatives ("But for / Barring / Contingent upon"), and tentative proposals.',
        dailyChallenge: {
          title: 'Zero-Contraction Inversion Trio',
          task: 'Say three crisp sentences aloud without "if": one "Should you...", one "Were we to...", and one uncontracted "Had I not...".',
          successTip: 'Check that "not" never attaches onto "Had" or "Were" at the very front!',
        },
        completionCriteria: ['Master C1 conditional inversions', 'Pass audio & reading tasks', 'Complete 5 exercises', 'Achieve 70%+ on Quiz'],
      },
    },
  },

  // =========================================================================
  // DAY 24 — Connecting Ideas & Complex Sentences
  // =========================================================================
  {
    dayNumber: 24,
    dayId: 'day_24',
    weekLabel: 'Week 4 · Fluency & Confidence',
    weekTheme: 'Connecting Ideas & Complex Sentences',
    levels: {
      Beginner: {
        level: 'Beginner',
        cefrReference: 'A1-A2',
        title: 'Day 24 · Linking Thoughts with And, But, So, Because & Simple Relative Clauses',
        subtitle: 'Turning short choppy sentences into smooth stories using connectors and "who / which / that"',
        introduction:
          'Beginner English often sounds choppy: "I stayed home. It rained. I made soup. It was warm." Today you will connect thoughts effortlessly using everyday linkers ("because, so, although, first, then") plus simple describing links ("who" for people, "which / that" for things) so your English flows smoothly!',
        learningObjectives: [
          'Connect causes and results accurately using "because" (reason) vs. "so" (result)—and never put BOTH in one sentence!',
          'Add simple contrast with "but" and "although" without repeating "but" after "although".',
          'Combine short choppy noun ideas using "who" (people) and "which / that" (objects/places).',
          'Order simple stories with clear time bridges ("First, Next, Then, Finally").',
        ],
        estimatedMinutes: 25,
        mainExplanation: {
          whatItMeans:
            'Connectors act like road signs—showing listeners whether the next idea adds more ("and"), contrasts ("but/although"), explains WHY ("because"), or shows what happened NEXT ("so/then").',
          whenUsed:
            'Every conversation longer than one breath: explaining choices, describing friends or favorite gadgets, and telling weekend stories.',
          howItWorks:
            '1) Pick ONE bridge between two clauses—never double them! Say "Because it rained, we stayed in" OR "It rained, so we stayed in" (NEVER *"Because it rained, so we stayed in"*!). Same with contrast: "Although I was tired, I walked" OR "I was tired, but I walked" (NEVER *"Although... but..."*!). 2) Simple relative links: "She’s the neighbor WHO bakes sourdough" (people = who/that); "That’s the café WHICH/THAT opens at seven" (things = which/that).',
          correctVsIncorrect: [
            { incorrect: 'Although I missed the bus, but I arrived early; and that is the friend which helped me.', correct: 'Although I missed the bus, I arrived early; and that is the friend who helped me.', why: 'Drop "but" after "although", and use "who" (not "which") for a person!' },
            { incorrect: 'Because I forgot my umbrella, so I got wet.', correct: 'Because I forgot my umbrella, I got wet. (or: I forgot my umbrella, so I got wet.)', why: 'Use either "because" OR "so"—never both in the same two-clause link.' },
          ],
          whyMistakesHappen:
            'Many languages pair "although... yet/but" and "because... therefore/so" together. In English, ONE conjunction connects two clauses—never two!',
          comparisons: [
            {
              relatedConcept: 'Because (Cause) vs. So (Result)',
              differenceSummary: '"Because" points backward to the reason; "so" points forward to the result.',
              contrastExampleA: 'I brought a jacket because the evening looked windy.',
              contrastExampleB: 'The evening looked windy, so I brought a jacket.',
            },
          ],
          everydayUsageNotes: [
            'Remember: don’t repeat a pronoun inside a relative clause! Say "The book that I bought is great" (NOT *"The book that I bought it is great"*!).',
          ],
        },
        grammarFocusSummary:
          'Connects Conjunctions (M09 T01–T02), Relative Clauses ("who/which/that" M18 T05), and Narrative Sequencers (M11 T11).',
        grammarRules: [
          {
            ruleTitle: 'One Connector Per Two-Clause Bridge',
            pattern: 'Because A, B. / A, so B. | Although A, B. / A, but B.',
            explanation: 'Pick either the subordinator ("Because / Although") OR the coordinator ("so / but"), never both together.',
            examples: ['Although the coffee was hot, I drank it fast.', 'The coffee was cold, so she warmed it up.'],
          },
          {
            ruleTitle: 'Who vs. Which/That Without Extra Pronouns',
            pattern: 'Person + who/that | Thing/Place + which/that (never keep extra "it/them/him" inside!)',
            explanation: '"Who" or "which" already replaces the repeated noun—drop "it/him/her" inside the clause.',
            examples: ['The teacher who taught me last year moved north.', 'Here is the mug that I bought yesterday. (no "it")'],
          },
        ],
        vocabularyList: [
          { id: 'd24_b_v1', word: 'although', partOfSpeech: 'conjunction', pronunciationGuide: '/ɔːlˈðəʊ/', meaning: 'in spite of the fact that; even though', example: 'Although the trail looked steep, the walk felt easy.', collocation: 'although it rained' },
          { id: 'd24_b_v2', word: 'reason', partOfSpeech: 'noun', pronunciationGuide: '/ˈriːzən/', meaning: 'the cause explaining why something happens', example: 'Traffic was the main reason we arrived late.', collocation: 'the main reason' },
          { id: 'd24_b_v3', word: 'result', partOfSpeech: 'noun', pronunciationGuide: '/rɪˈzʌlt/', meaning: 'what happens directly because of an earlier action', example: 'Steady reading produces a clear result over thirty days.', collocation: 'as a result' },
          { id: 'd24_b_v4', word: 'however', partOfSpeech: 'adverb', pronunciationGuide: '/haʊˈevər/', meaning: 'nevertheless; on the other hand (starts a new contrast sentence)', example: 'I wanted to hike today. However, heavy fog rolled in.', collocation: 'However, ...' },
          { id: 'd24_b_v5', word: 'meanwhile', partOfSpeech: 'adverb', pronunciationGuide: '/ˈmiːnwaɪl/', meaning: 'at the same time while something else is happening', example: 'Ben chopped vegetables; meanwhile, Sara heated the pan.', collocation: 'meanwhile' },
          { id: 'd24_b_v6', word: 'eventually', partOfSpeech: 'adverb', pronunciationGuide: '/ɪˈventʃuəli/', meaning: 'in the end, especially after a delay or effort', example: 'We waited twenty minutes, and eventually the shuttle arrived.', collocation: 'eventually arrived' },
        ],
        usefulPhrases: [
          { id: 'd24_b_p1', phrase: 'First..., then..., and finally...', meaning: 'Clear three-step storytelling chain', whenToUse: 'Explaining recipes, trips, or how a problem got fixed', example: 'First I restarted the Wi-Fi, then I refreshed the page, and finally it loaded!' },
          { id: 'd24_b_p2', phrase: 'That’s the person who...', meaning: 'Smooth way to identify someone by what they did', whenToUse: 'Introducing coworkers, neighbors, helpers', example: 'See Maya over there? That’s the neighbor who lent us her ladder!' },
          { id: 'd24_b_p3', phrase: 'As a result,...', meaning: 'Clear transition showing a natural outcome', whenToUse: 'Explaining why plans changed or worked well', example: 'We set off early; as a result, we caught the quiet morning ferry.' },
        ],
        dialogue: {
          title: 'How the Picnic Came Together',
          setting: 'Nadia tells Leo about organizing a quick rooftop lunch.',
          lines: [
            { speaker: 'Leo', text: 'I heard Saturday’s rooftop lunch went super well! Didn’t clouds roll in around noon?' },
            { speaker: 'Nadia', text: 'Yes! Although the sky looked gray at eleven, the wind cleared it before twelve.' },
            { speaker: 'Leo', text: 'Awesome! Who brought those warm cheese rolls that everyone raved about?' },
            { speaker: 'Nadia', text: 'Sam brought them—he’s the colleague who lives right above Elm Street Bakery!' },
            { speaker: 'Leo', text: 'Nice! Next time we’re hungry, we know who to invite first!' },
          ],
        },
        speakingActivity: {
          title: 'Smooth Connected Mini-Story',
          instruction: 'Combine four ideas aloud into smooth connected English using "because" OR "so", "although" (with NO "but"), and one "who / that" relative clause.',
          targetPhrase: 'Although I woke up slightly late today, I still caught the 8:15 train because I packed my bag last night! On the train, I chatted with a neighbor who works near the library that I visit on Saturdays.',
          followUpPrompt: 'Describe your favorite everyday object using "which / that" without adding an extra "it" inside.',
          sampleResponse: 'My favorite everyday item is the insulated blue mug that my brother gave me last winter—I use it every morning because it keeps tea hot for hours!',
          pronunciationTip: 'Drop slightly in pitch at commas after "Although...," so the contrast lands clearly.',
        },
        listeningActivity: {
          title: 'Lost Wallet Found!',
          speakerContext: 'Listen to Omar explaining how his missing wallet returned safely.',
          scriptLines: [
            { speaker: 'Omar', text: 'Yesterday was wild! I left my brown leather wallet on the bus seat because I was rushing to grab my umbrella.' },
            { speaker: 'Omar', text: 'Although I felt really worried for an hour, an honest passenger who found it handed it straight to the driver. Eventually I picked it up at Central Station, so everything ended happily!' },
          ],
          questions: [
            { id: 'd24_b_l1', focus: 'detail', question: 'Why did Omar leave his wallet on the bus?', options: ['He fell asleep', 'Because he was rushing to grab his umbrella', 'He gave it away', 'The seat broke'], correctIndex: 1, explanation: 'He says "because I was rushing to grab my umbrella."' },
            { id: 'd24_b_l2', focus: 'detail', question: 'Who turned the wallet in to the driver?', options: ['A store clerk', 'An honest passenger who found it', 'Omar’s neighbor', 'A police officer'], correctIndex: 1, explanation: '"An honest passenger who found it handed it straight to the driver."' },
            { id: 'd24_b_l3', focus: 'vocabulary', question: 'What does "eventually" tell us in the final sentence?', options: ['Never happened', 'Happened in the end after waiting/worry', 'Happened before getting on the bus', 'Cost money'], correctIndex: 1, explanation: '"Eventually" means finally after a delay.' },
          ],
        },
        readingPassage: {
          title: 'Why Shorter Doesn’t Always Mean Clearer',
          textType: 'Writing Craft Note',
          paragraphs: [
            'Short sentences work well for headlines, yet writing five tiny five-word sentences in a row forces readers to guess how ideas relate. Adding simple connectors like "because", "so", and "although" acts like glue, showing immediately whether one action caused, followed, or contrasted with another.',
            'Relative links ("who", "which", "that") tidy up repetitions too. Instead of writing "I bought a jacket. It keeps rain out. It was on sale," linking smoothly—"I bought a waterproof jacket that was on sale"—feels natural and easy to read.',
          ],
        },
        readingQuestions: [
          { id: 'd24_b_r1', focus: 'main_idea', question: 'What problem happens when writers string too many tiny isolated sentences together?', options: ['Sentences become illegal', 'Readers have to guess how ideas connect in cause or contrast', 'Words look longer', 'Verbs disappear'], correctIndex: 1, explanation: 'Paragraph 1 explains connectors reveal cause, sequence, and contrast immediately.' },
          { id: 'd24_b_r2', focus: 'detail', question: 'How do relative links ("who, which, that") improve short writing?', options: ['They remove repeated nouns and choppy breaks', 'They add extra "it" pronouns', 'They replace every verb', 'They eliminate periods'], correctIndex: 0, explanation: 'Paragraph 2 shows relative words combine repeated thoughts cleanly.' },
          { id: 'd24_b_r3', focus: 'vocabulary_in_context', question: 'What does "acts like glue" mean in Paragraph 1?', options: ['Feels sticky on hands', 'Binds separate ideas smoothly into one whole', 'Slows typing down', 'Breaks grammar rules'], correctIndex: 1, explanation: 'Connectors hold separate thoughts together coherently.' },
        ],
        writingActivity: {
          title: 'Connected Story Paragraph (Zero Choppy Chains)',
          activityType: 'paragraph',
          instruction: 'Write 5–6 connected sentences about a pleasant surprise, rainy trip, or helpful friend. Include: (1) "because" OR "so" (never both together!), (2) "although" (no "but"!), (3) one "who" clause for a person, (4) one "that / which" clause for a thing (no extra "it"!), and (5) "eventually" OR "meanwhile".',
          starterTemplate: 'Last week, although ..., things turned out great.\nFirst, ... because ...\nFortunately, a kind ... who ... helped me find the ... that ...\nEventually, ..., so we ...!',
          targetWordCount: '55–90 words',
          checklist: [
            'Did you avoid *"Because..., so..."* and *"Although..., but..."*?',
            'Did people use "who/that" and things use "which/that" without repeating "it/him/her"?',
            'Does the whole paragraph flow smoothly from start to finish?',
          ],
          sampleResponse: 'Last Friday, although heavy clouds covered the sky all morning, our class picnic still went smoothly! First we carried all the snacks to a covered pavilion because we wanted to stay dry. Meanwhile, a friendly park ranger who noticed our big group unlocked extra benches for us. We shared the warm vegetable soup that Elena had cooked earlier, and eventually the sun came out around two o’clock, so everyone stayed for a long walk!',
        },
        guidedPractice: [
          { id: 'd24_b_gp1', instruction: 'Remove double connectors', prompt: 'Because the café was full, so we walked home; although it was far, but we laughed.', modelAnswer: 'Because the café was full, we walked home; although it was far, we laughed.' },
          { id: 'd24_b_gp2', instruction: 'Combine two choppy sentences with "who/that" & drop extra pronoun', prompt: 'That is the café. I love it. + Here is the barista. She makes great tea.', modelAnswer: 'That is the café that I love. + Here is the barista who makes great tea.' },
        ],
        interactiveExercises: [
          { id: 'd24_b_ex1', type: 'sentence_correction', prompt: 'Fix two classic errors: "Although I felt tired, but I read the book which I borrowed it."', correctAnswer: 'Although I felt tired, I read the book which I borrowed.', acceptableAnswers: ['Although I felt tired, I read the book that I borrowed.', 'Although I felt tired, I read the book I borrowed.'], hint: 'Drop "but" after "although", and drop repeated "it" after "which I borrowed".', explanation: 'Fixes double conjunction and redundant pronoun in relative clause.' },
          { id: 'd24_b_ex2', type: 'multiple_choice', prompt: 'Pick the sentence completely free of double-connector errors:', options: ['Because it snowed, so buses stopped.', 'Although prices rose, but quality stayed high.', 'Because traffic slowed down, we took the subway instead.', 'Since she was hungry, so she ordered soup.'], correctAnswer: 'Because traffic slowed down, we took the subway instead.', acceptableAnswers: ['Because traffic slowed down, we took the subway instead.'], hint: 'Keep ONE connector per two clauses.', explanation: '"Because" connects cause to outcome cleanly on its own.' },
          { id: 'd24_b_ex3', type: 'fill_in_blank', prompt: 'Complete cleanly for a person: "The coworker ___ helped me set up the projector speaks three languages."', correctAnswer: 'who', acceptableAnswers: ['who', 'that'], hint: 'Relative pronoun for people.', explanation: 'People take "who" (or casual "that"), never "which".' },
          { id: 'd24_b_ex4', type: 'reorder_words', prompt: 'Put the cause-and-effect sentence in order:', correctAnswer: 'The market closed early, so we cooked pasta.', acceptableAnswers: ['The market closed early, so we cooked pasta'], hint: 'Reason first, then ", so" + result.', explanation: 'Comma precedes coordinating "so".' },
          {
            id: 'd24_b_ex5',
            type: 'matching',
            prompt: 'Match each connector to its exact logical bridge:',
            matchingPairs: [
              { left: 'because', right: 'Introduces the reason/cause' },
              { left: 'so', right: 'Introduces the natural result' },
              { left: 'although', right: 'Introduces an unexpected contrast' },
              { left: 'meanwhile', right: 'Shows something else happening at the same time' },
            ],
            hint: 'Notice cause, result, contrast, and parallel timing.',
            explanation: 'Knowing logical roles stops connector collisions.',
          },
        ],
        dailyQuiz: [
          { id: 'd24_beg_q1', question: 'Which sentence is 100% grammatically accurate?', options: ['Because I missed my alarm, so I took a taxi.', 'Although it was cold, we walked along the river.', 'Although she studied hard, but she felt nervous.', 'That’s the neighbor which watered our plants.'], correctIndex: 1, explanation: 'One contrast connector ("Although") cleanly links both clauses.' },
          { id: 'd24_beg_q2', question: 'Select the cleanest relative clause without extra pronouns:', options: ['The scarf that I bought it yesterday is wool.', 'The scarf that I bought yesterday is warm and soft.', 'The doctor which checked my throat was kind.', 'The bus who stops here goes downtown.'], correctIndex: 1, explanation: 'Thing = "that/which", and omit extra "it".' },
          { id: 'd24_beg_q3', question: 'Complete: "___ we didn’t have any milk left, Sam walked to the corner store."', options: ['So', 'Because', 'However', 'But'], correctIndex: 1, explanation: 'Reason clause starting the sentence takes "Because".' },
          { id: 'd24_beg_q4', question: 'Which transition means "at the same time while another action happens"?', options: ['eventually', 'meanwhile', 'although', 'as a result'], correctIndex: 1, explanation: '"Meanwhile" links simultaneous actions.' },
          { id: 'd24_beg_q5', question: 'Which sentence punctuates "However" properly between two ideas?', options: ['I tried calling, however nobody answered.', 'I tried calling. However, nobody answered.', 'Although I tried calling, however nobody answered.', 'I tried calling so however nobody answered.'], correctIndex: 1, explanation: '"However," opens a new sentence (or follows a semicolon) with a comma after it.' },
        ],
        commonMistakes: [
          { incorrect: 'I wanted to join, however I had a headache.', correct: 'I wanted to join; however, I had a headache. (or: ...join. However, I...)', why: '"However" is a conjunctive adverb, NOT a comma-joiner like "but"—use a period or semicolon before it!' },
          { incorrect: 'The friend which told me about this app lives nearby.', correct: 'The friend who told me about this app lives nearby.', why: 'Always use "who" (or "that") for people—never "which".' },
        ],
        revisionSummary: 'Day 24 eliminated choppy sentences: one-connector-per-pair ("because/so", "although/but"), clean relative links ("who/which/that" without extra pronouns), and semicolon/period rules for "however".',
        dailyChallenge: {
          title: 'Zero-Double-Connector Test',
          task: 'Speak three sentences aloud starting with "Although...", "Because...", and "The person who..."—making sure NO stray "but", "so", or extra "he/it" sneaks into the second half!',
          successTip: 'Pause softly at the comma after "Although..." and jump straight to the main subject.',
        },
        completionCriteria: ['Master clean linking & relative clauses', 'Finish audio & reading quizzes', 'Pass 5 exercises', 'Score 70%+ on Quiz'],
      },
      Intermediate: {
        level: 'Intermediate',
        cefrReference: 'B1-B2',
        title: 'Day 24 · Concession, Contrast Punctuation & Non-Defining Relative Clauses',
        subtitle: 'Distinguishing "despite / even though / whereas", semicolon/comma punctuation for "however/therefore", and comma-wrapped extra details',
        introduction:
          'At B1–B2 level, linking ideas cleanly means matching grammar form to each connector: "although / even though" take full Subject+Verb clauses, whereas "despite / in spite of" take nouns or "-ing"! You will also master "which" commenting on an entire previous fact (", which saved us an hour") and eliminate comma splices around "however" and "therefore".',
        learningObjectives: [
          'Match grammar structure strictly to contrast connectors: "Although/Even though + S + V" vs. "Despite/In spite of + Noun/-ing".',
          'Prevent comma splices before conjunctive adverbs ("however, therefore, moreover, nevertheless") using periods or semicolons.',
          'Contrast defining relative clauses (no commas, essential) vs. non-defining clauses (commas, extra info—always "who/which", never "that"!).',
          'Use ", which..." cleanly to comment on an entire preceding clause ("The café offered free tea, which made waiting pleasant").',
        ],
        estimatedMinutes: 25,
        mainExplanation: {
          whatItMeans:
            'Intermediate sentence synthesis controls both logic (concession, cause, contrast, elaboration) and punctuation cues that guide listeners/readers effortlessly.',
          whenUsed:
            'Balanced opinion paragraphs, clear workplace explanations, storytelling with rich side-details, and editing drafts cleanly.',
          howItWorks:
            '1) Clause vs. Noun rule: "Even though IT RAINED, we walked" (S+V) vs. "Despite THE RAIN / RAINING, we walked" (Noun/-ing). Same for cause: "Because WE WERE LATE..." vs. "Because of THE TRAFFIC...". 2) Non-defining commas: Put commas around bonus info ("My uncle, who lives in Toronto, bakes bread"). Inside commas, NEVER use "that"—always "who" or "which"! 3) Whole-clause ", which": "Our train arrived early, which gave us time for coffee."',
          correctVsIncorrect: [
            { incorrect: 'Despite it was chilly, we walked, however my sister, that hates cold, stayed inside.', correct: 'Even though it was chilly, we walked; however, my sister, who hates cold, stayed inside.', why: '"Despite" cannot precede a full clause ("it was"), "however" needs a semicolon/period before it, and comma-wrapped relative clauses forbid "that".' },
          ],
          whyMistakesHappen:
            'Learners often treat "however" like "but" (creating comma splices), forget "that" is banned inside comma relative clauses, or put full clauses directly after "despite".',
          comparisons: [
            {
              relatedConcept: 'Defining (Essential) vs. Non-Defining (Bonus Commas)',
              differenceSummary: 'No commas narrows down WHICH one ("that/who/which"); commas add bonus info about a clear subject ("who/which" only).',
              contrastExampleA: 'Defining: The bike that sits by the gate belongs to Leo. (identifies which bike)',
              contrastExampleB: 'Non-Defining: My old mountain bike, which has carried me for eight years, still rides smoothly.',
            },
          ],
          everydayUsageNotes: [
            'To soften "despite + full clause", insert "the fact that": "Despite the fact that flights doubled, turnout stayed steady."',
          ],
        },
        grammarFocusSummary:
          'Deepens Subordination vs. Prepositional Contrast (M09), Semicolon Punctuation (M11 T11), and Relative Clause Types (M18 T05).',
        grammarRules: [
          {
            ruleTitle: 'Clause vs. Noun Phrase Connectors',
            pattern: 'Clause (S+V): although / even though / whereas / because / since | Noun/-ing: despite / in spite of / because of / due to',
            explanation: 'Never put a finite verb clause directly after "despite" or "because of".',
            examples: ['Despite waking up late, he caught the bus.', 'Even though he woke up late, he caught the bus.'],
          },
          {
            ruleTitle: 'Relative Commas & Whole-Sentence ", which"',
            pattern: 'Bonus info: , who / which ..., | Whole idea comment: [Clause], which [singular verb]...',
            explanation: 'Never drop "that" between commas, and use singular verbs after whole-clause ", which".',
            examples: ['Sam’s bakery, which opened in May, sells out daily.', 'She left spare keys under the mat, which was super thoughtful.'],
          },
        ],
        vocabularyList: [
          { id: 'd24_i_v1', word: 'whereas', partOfSpeech: 'conjunction', pronunciationGuide: '/ˌwerˈæz/', meaning: 'in contrast; comparing two different facts directly', example: 'Morning buses run every ten minutes, whereas evening buses run hourly.', collocation: 'whereas in contrast' },
          { id: 'd24_i_v2', word: 'nevertheless', partOfSpeech: 'adverb', pronunciationGuide: '/ˌnevərðəˈles/', meaning: 'in spite of what was just said; even so', example: 'The route was hilly; nevertheless, everyone finished smiling.', collocation: 'Nevertheless, ...' },
          { id: 'd24_i_v3', word: 'moreover', partOfSpeech: 'adverb', meaning: 'in addition; adding a second stronger supporting point', example: 'Walking saves bus fare; moreover, it clears morning stress.', collocation: 'Moreover, ...' },
          { id: 'd24_i_v4', word: 'consequently', partOfSpeech: 'adverb', meaning: 'as a direct result; therefore', example: 'Fog grounded ferries; consequently, commuters switched to the rail bridge.', collocation: 'Consequently, ...' },
          { id: 'd24_i_v5', word: 'drawback', partOfSpeech: 'noun', meaning: 'a disadvantage or negative feature of an otherwise good choice', example: 'Living downtown is lively, though late noise is one drawback.', collocation: 'minor drawback' },
          { id: 'd24_i_v6', word: 'perspective', partOfSpeech: 'noun', meaning: 'a clear point of view when weighing facts together', example: 'Comparing both sides gives readers balanced perspective.', collocation: 'balanced perspective' },
        ],
        usefulPhrases: [
          { id: 'd24_i_p1', phrase: '..., which made all the difference.', meaning: 'Warm natural comment praising one crucial detail', whenToUse: 'Explaining why a trip, meal, or task succeeded', example: 'Our host sent clear parking directions beforehand, which made all the difference!' },
          { id: 'd24_i_p2', phrase: 'Even so,...', meaning: 'Crisp spoken synonym for "nevertheless / however"', whenToUse: 'Acknowledging a snag while continuing confidently', example: 'Parking was tight; even so, we found a spot in five minutes.' },
          { id: 'd24_i_p3', phrase: 'Due to + noun / -ing...', meaning: 'Clear formal/neutral cause phrase', whenToUse: 'Notices, schedule emails, explanations', example: 'Due to bridge maintenance, Bus 4 is running on a brief detour.' },
        ],
        dialogue: {
          title: 'Comparing Neighborhood Commutes',
          setting: 'Ben and Elena compare moving downtown versus staying in Maple Park.',
          lines: [
            { speaker: 'Ben', text: 'So are you leaning toward the downtown apartment, despite the higher rent?' },
            { speaker: 'Elena', text: 'Honestly, yes! Downtown saves forty minutes each morning; moreover, I wouldn’t need a car, which cuts fuel and insurance costs.' },
            { speaker: 'Ben', text: 'Fair trade-off! Maple Park is quieter at night, whereas downtown stays busy until midnight.' },
            { speaker: 'Elena', text: 'True—night noise is one drawback. Even so, the building has double-pane windows, which block almost all street traffic!' },
          ],
        },
        speakingActivity: {
          title: 'Balanced Two-Clause Fluency Drill',
          instruction: 'Speak three complex sentences aloud: (1) one contrast with "Despite + noun/-ing" vs. "whereas", (2) one bonus detail using ", which..." to comment on the whole idea, and (3) one "therefore / even so" bridge.',
          targetPhrase: 'Despite heavy Monday morning rain, trains ran smoothly, whereas highway traffic slowed to a crawl. Luckily, I checked transit alerts beforehand, which saved me thirty minutes; even so, I packed a dry pair of socks just in case!',
          followUpPrompt: 'Describe a person or place you know well using a non-defining comma clause (", who..." or ", which...").',
          sampleResponse: 'My favorite neighborhood library, which sits inside a bright renovated train station, stays quiet all afternoon even though school groups visit after three.',
          pronunciationTip: 'Pause gently around comma-wrapped clauses (", which sits...") so listeners hear bonus detail vs. main point.',
        },
        listeningActivity: {
          title: 'City Bike-Share Feedback Clip',
          speakerContext: 'Listen to a commuter reviewing a city bike program.',
          scriptLines: [
            { speaker: 'Commuter', text: 'Even though hills near the river feel steep at first, the new e-bike docks make commuting effortless—which surprised almost everyone in our office.' },
            { speaker: 'Commuter', text: 'Admittedly, finding empty return slots at 9:00 a.m. remains one drawback; nevertheless, despite occasional full racks, half our team now bikes instead of driving.' },
          ],
          questions: [
            { id: 'd24_i_l1', focus: 'detail', question: 'What surprised the commuter’s office mates (", which surprised...")?', options: ['Steep bridge tolls', 'How effortless new e-bikes make commuting despite river hills', 'Full afternoon trains', 'Rainy weather'], correctIndex: 1, explanation: '", which surprised..." refers to the whole fact that e-bikes made commuting effortless.' },
            { id: 'd24_i_l2', focus: 'detail', question: 'What one drawback remains at 9:00 a.m.?', options: ['Broken pedals', 'Finding empty return slots at racks', 'Expensive helmets', 'Short rides'], correctIndex: 1, explanation: '"Finding empty return slots at 9:00 a.m. remains one drawback."' },
            { id: 'd24_i_l3', focus: 'vocabulary', question: 'What structure follows "despite" in the final clause?', options: ['A full S+V clause', 'A noun phrase ("occasional full racks")', 'An imperative', 'A question'], correctIndex: 1, explanation: '"Despite + occasional full racks" keeps the noun-phrase rule cleanly.' },
          ],
        },
        readingPassage: {
          title: 'Why Punctuation Controls Sentence Rhythm',
          textType: 'Intermediate Writing Guide',
          paragraphs: [
            'Two tiny marks—semicolons and commas—prevent the most stubborn intermediate sentence errors. Joining two independent thoughts with a comma before "however" or "therefore" (*"It rained, however we stayed dry"*) produces a jarring comma splice. Replacing that comma with a period or semicolon gives readers a clean breath before the pivot.',
            'Commas around relative clauses carry meaning too. Compare "My sister who lives in Milan works in hospitality" (implying you have multiple sisters and are specifying which one) with "My sister, who lives in Milan, works in hospitality" (you have one sister, and Milan is friendly bonus information).',
          ],
        },
        readingQuestions: [
          { id: 'd24_i_r1', focus: 'main_idea', question: 'What punctuation mistake does Paragraph 1 warn against?', options: ['Using periods at ends of sentences', 'Joining two full sentences with only a comma before "however" or "therefore"', 'Putting commas after "Although..."', 'Using semicolons with "whereas"'], correctIndex: 1, explanation: 'Paragraph 1 diagnoses comma splices before conjunctive adverbs.' },
          { id: 'd24_i_r2', focus: 'detail', question: 'What difference do commas create around "who lives in Milan"?', options: ['No difference', 'Without commas identifies which of multiple sisters; with commas adds bonus info about one sister', 'With commas replaces "who" with "that"', 'Commas change Past to Future'], correctIndex: 1, explanation: 'Paragraph 2 distinguishes defining identification vs. non-defining bonus detail.' },
          { id: 'd24_i_r3', focus: 'vocabulary_in_context', question: 'What does "jarring" mean in "a jarring comma splice"?', options: ['Contained in glass', 'Abrupt, clunky, or disruptive to smooth reading', 'Very short', 'Formal'], correctIndex: 1, explanation: '"Jarring" describes something that interrupts smooth rhythm awkwardly.' },
        ],
        writingActivity: {
          title: 'Balanced Compare-and-Contrast Paragraph',
          activityType: 'paragraph',
          instruction: 'Write a 6-sentence balanced opinion paragraph comparing two everyday habits or choices (e.g., cooking vs. takeout, reading print vs. audio). Include: (1) "Despite + noun/-ing" AND "Even though + clause", (2) "whereas", (3) properly punctuated "; however," or "; nevertheless,", and (4) one non-defining ", which..." comment.',
          starterTemplate: 'Comparing ... and ... highlights clear trade-offs.\nEven though ... saves time, ... costs less; moreover, ...\nDespite ..., one clear drawback is ...\nIn practice, ... fits busy weekdays, whereas ... works best on weekends—which keeps routines balanced.',
          targetWordCount: '90–125 words',
          checklist: [
            'Does "Despite" take strictly a noun phrase or "-ing" (no S+V clause)?',
            'Are conjunctive adverbs ("however, moreover, nevertheless") preceded by a period or semicolon?',
            'Are comma-wrapped relative clauses strictly "who/which" (never "that")?',
          ],
          sampleResponse: 'Comparing audiobooks with paperbacks reveals why both earn a place in a weekly routine. Even though print books invite slower highlighting and margin notes, audiobooks turn dull dishwashing into engaging story time, whereas physical pages require free hands. Admittedly, drifting focus during noisy commutes is one minor drawback of audio; nevertheless, pairing chapters with quiet evening walks works remarkably well. Despite occasional narrators speaking slightly fast, adjusting playback speed fixes pacing cleanly—which makes finishing long biographies surprisingly effortless.',
        },
        guidedPractice: [
          { id: 'd24_i_gp1', instruction: 'Fix despite/clause, comma splice & illegal comma-"that"', prompt: 'Despite it was late, we stayed, however my friend, that works early, left at nine.', modelAnswer: 'Even though it was late, we stayed; however, my friend, who works early, left at nine.' },
          { id: 'd24_i_gp2', instruction: 'Fix "because of" + clause error', prompt: 'We delayed lunch because of everyone arrived late.', modelAnswer: 'We delayed lunch because everyone arrived late. (or: ...because of everyone’s late arrival.)' },
        ],
        interactiveExercises: [
          { id: 'd24_i_ex1', type: 'sentence_correction', prompt: 'Fix three errors: "Despite the weather was windy, we biked, however my bike, that is old, rattled."', correctAnswer: 'Although the weather was windy, we biked; however, my bike, which is old, rattled.', acceptableAnswers: ['Even though the weather was windy, we biked; however, my bike, which is old, rattled.', 'Despite the windy weather, we biked; however, my bike, which is old, rattled.'], hint: 'Fix "Despite + clause", add semicolon before "however", and swap "that" for "which" between commas.', explanation: 'Fixes clause/noun category, splice, and non-defining relative rule.' },
          { id: 'd24_i_ex2', type: 'multiple_choice', prompt: 'Pick the sentence with valid relative punctuation and connector form:', options: ['Paris, that has great bakeries, is walkable.', 'We skipped the park because of heavy rain, which disappointed the kids.', 'We skipped the park due to it rained heavily.', 'Morning trains are brisk, therefore I sleep late.'], correctAnswer: 'We skipped the park because of heavy rain, which disappointed the kids.', acceptableAnswers: ['We skipped the park because of heavy rain, which disappointed the kids.'], hint: '"Because of + noun" + whole-clause ", which".', explanation: 'Clean noun phrase + accurate ", which" evaluation.' },
          { id: 'd24_i_ex3', type: 'fill_in_blank', prompt: 'Complete with one formal/neutral noun-phrase cause connector (two words): "___ ___ unexpected snow, morning ferries stayed docked."', correctAnswer: 'Due to', acceptableAnswers: ['Due to', 'Because of'], hint: 'Prepositional cause connector followed by noun phrase "unexpected snow".', explanation: '"Due to / Because of + noun phrase" never takes a full clause.' },
          { id: 'd24_i_ex4', type: 'reorder_words', prompt: 'Put the clear two-sided contrast in order:', correctAnswer: 'Trains arrive right downtown, whereas buses stop outside.', acceptableAnswers: ['Trains arrive right downtown, whereas buses stop outside'], hint: 'Comma before "whereas".', explanation: 'Parallel contrast with "whereas".' },
          {
            id: 'd24_i_ex5',
            type: 'matching',
            prompt: 'Match each connector/clause type to its strict grammatical rule:',
            matchingPairs: [
              { left: 'despite / due to', right: 'Followed strictly by Noun or -ing' },
              { left: 'even though / whereas', right: 'Followed by full Subject + Verb clause' },
              { left: '; however,', right: 'Semicolon or period before it, comma after' },
              { left: ', which [singular verb]', right: 'Comments on the whole preceding clause' },
            ],
            hint: 'Match noun/-ing, clause, punctuation, and whole-idea comment.',
            explanation: 'Four rules prevent nearly every B1–B2 linking mistake.',
          },
        ],
        dailyQuiz: [
          { id: 'd24_int_q1', question: 'Which sentence uses "despite" accurately?', options: ['Despite she felt exhausted, she smiled warmly.', 'Despite feeling exhausted, she smiled warmly.', 'Despite of feeling exhausted, she smiled.', 'Despite exhausted she felt, she smiled.'], correctIndex: 1, explanation: '"Despite + -ing" ("feeling exhausted") works cleanly with no "of".' },
          { id: 'd24_int_q2', question: 'Pick the sentence completely free of a comma splice:', options: ['The trail was muddy, however our boots stayed dry.', 'The trail was muddy; nevertheless, our boots stayed dry.', 'The trail was muddy, therefore we turned back.', 'The trail was muddy, moreover it was steep.'], correctIndex: 1, explanation: 'Semicolon before "nevertheless" + comma after prevents a splice.' },
          { id: 'd24_int_q3', question: 'Which relative sentence violates standard non-defining rules?', options: ['Our coach, who grew up in Lima, speaks warmly.', 'His backpack, that costs thirty dollars, holds three laptops.', 'She sent notes early, which saved everyone hours.', 'The café that sits across from my office opens at six.'], correctIndex: 1, explanation: 'Never put "that" inside comma-wrapped non-defining clauses—use "which"!' },
          { id: 'd24_int_q4', question: 'Complete: "Bus #7 runs all night, ___ the metro closes at midnight."', options: ['despite', 'whereas', 'therefore', 'due to'], correctIndex: 1, explanation: '"Whereas" contrasts two simultaneous opposing facts.' },
          { id: 'd24_int_q5', question: 'Choose the cleanest completion: "Our host shared shortcut maps early, ___ made driving effortless."', options: ['that', 'who', 'which', 'what'], correctIndex: 2, explanation: 'Whole-clause comment after a comma uses strictly ", which".' },
        ],
        commonMistakes: [
          { incorrect: 'Our neighborhood café, that serves fresh scones, closes at four.', correct: 'Our neighborhood café, which serves fresh scones, closes at four.', why: 'Comma-wrapped bonus relative clauses must use "which" (or "who"), never "that".' },
          { incorrect: 'I packed snacks, moreover I brought water.', correct: 'I packed snacks; moreover, I brought water.', why: 'Always put a period or semicolon before conjunctive adverbs ("however, moreover, therefore, consequently").' },
        ],
        revisionSummary: 'Day 24 B1–B2 sharpened complex synthesis: noun-vs-clause contrast ("despite vs. even though"), semicolon punctuation, non-defining ", who/which" clauses, and whole-idea ", which" comments.',
        dailyChallenge: {
          title: 'Splice-Free Paragraph Audit',
          task: 'Speak two connected sentences aloud contrasting two things using "whereas", then add a ", which..." whole-clause comment at the end!',
          successTip: 'Never drop "that" into a comma-wrapped relative clause—keep it strictly "who/which"!',
        },
        completionCriteria: ['Master despite/even though & commas', 'Finish audio & reading quizzes', 'Pass 5 exercises', 'Achieve 70%+ on Quiz'],
      },
      Advanced: {
        level: 'Advanced',
        cefrReference: 'C1-C2',
        title: 'Day 24 · Fronted Concessives, Reduced Clauses & Elegant Sentence Architecture',
        subtitle: 'Deploying "Much as / Albeit / Granted", participle & verbless reduction, cleft focus ("What matters most is..."), and rhythmic sentence variety',
        introduction:
          'At C1–C2 level, linking ideas isn’t merely avoiding comma splices—it is sculpting emphasis, concession, and flow so long passages feel effortless to read aloud. Today unlocks crisp C1 connectors ("albeit", "much as", "given that", "notwithstanding"), reduced clauses, and cleft focus ("It was clarity—not length—that convinced the team").',
        learningObjectives: [
          'Use high-precision C1 linkers concisely: "albeit" (short phrase/adj concession), "much as" (warm disagreement/affection), "granted", and "thereby + -ing".',
          'Focus attention deliberately with cleft sentences ("What surprised everyone was...", "It wasn’t until... that...").',
          'Vary sentence length purposefully: balance multi-clause subordination with short punchy sentences for impact.',
          'Avoid clunky or wrong syntax around "albeit" (never a full S+V clause) and "thereby + -ing".',
        ],
        estimatedMinutes: 30,
        mainExplanation: {
          whatItMeans:
            'Advanced synthesis controls sentence spotlight ("What sets X apart is..."), tightens mid-sentence concessions ("effective, albeit slower"), and clarifies knock-on results ("thereby freeing two hours").',
          whenUsed:
            'Persuasive essays, thoughtful talks, executive briefs, and vivid reflective storytelling.',
          howItWorks:
            '1) "Albeit" means "although it be" and precedes ONLY an adjective, adverb, or prepositional phrase—never a full finite verb clause! ("We made steady, albeit gradual, progress"). 2) "Thereby + -ing" links an action straight to its practical mechanism ("We batched errands, thereby cutting transit time in half"). 3) Cleft focus ("What / It is ... that") puts the spotlight cleanly on what matters most.',
          correctVsIncorrect: [
            { incorrect: 'We updated the form, albeit it took an hour, thereby we saved time later.', correct: 'We updated the form—albeit through a slightly tedious hour—thereby saving teams hours every week.', why: '"Albeit" takes a phrase (no finite "it took"), and "thereby" governs an "-ing" participle ("saving"), not a new independent clause!' },
          ],
          whyMistakesHappen:
            'Because "albeit" translates roughly as "even though" and "thereby" as "as a result", learners attach full Subject+Verb clauses after both instead of short phrases ("albeit slow") and participles ("thereby saving").',
          comparisons: [
            {
              relatedConcept: 'It-Cleft & Wh-Cleft Spotlight',
              differenceSummary: 'Clefts isolate one crucial detail cleanly from background facts.',
              contrastExampleA: 'Wh-cleft: What kept morale steady wasn’t perks, so much as transparent communication.',
              contrastExampleB: 'It-cleft: It wasn’t until Friday’s rehearsal that the pacing finally clicked.',
            },
          ],
          everydayUsageNotes: [
            '"Much as I admire..." opens polite respectful disagreement gracefully ("Much as I love rooftop seating, August sun feels intense at noon").',
          ],
        },
        grammarFocusSummary:
          'Synthesizes C1 Clause Compression (M11), Cleft Emphasis, and High-Level Cohesion across Modules 09, 18, and 20.',
        grammarRules: [
          {
            ruleTitle: 'Albeit & Thereby Syntax Guardrails',
            pattern: 'Clause + , albeit + Adj / Adv / Prep Phrase | Action + , thereby + V-ing',
            explanation: 'Never put a subject + conjugated verb directly after "albeit" or "thereby".',
            examples: ['The hike offered clear, albeit chilly, views.', 'She automated reminders, thereby eliminating missed appointments.'],
          },
          {
            ruleTitle: 'Fronted "Much As" & Cleft Focus',
            pattern: 'Much as + S + V (like/admire/want), [contrast] | What [S + V] is/was... | It was [X] that...',
            explanation: '"Much as" opens empathetic concessions cleanly without sounding stiff.',
            examples: ['Much as I enjoy spontaneous road trips, booking early saves half the hassle.'],
          },
        ],
        vocabularyList: [
          { id: 'd24_a_v1', word: 'albeit', partOfSpeech: 'conjunction', pronunciationGuide: '/ˌɔːlˈbiːɪt/', meaning: 'even though; although (introducing a short qualifying phrase, not a full clause)', example: 'Sales grew steadily, albeit at a gentler pace than July.', collocation: 'albeit slowly' },
          { id: 'd24_a_v2', word: 'thereby', partOfSpeech: 'adverb', pronunciationGuide: '/ˌðerˈbaɪ/', meaning: 'by that exact action or means (followed smoothly by "-ing")', example: 'They moved Q&A upfront, thereby ensuring every question got answered.', collocation: 'thereby reducing' },
          { id: 'd24_a_v3', word: 'granted', partOfSpeech: 'adverb / conjunction', pronunciationGuide: '/ˈɡrɑːntɪd/', meaning: 'admittedly; true, though another important point follows', example: 'Granted, mornings start early; still, finishing by three feels wonderful.', collocation: 'Granted, ...' },
          { id: 'd24_a_v4', word: 'conversely', partOfSpeech: 'adverb', pronunciationGuide: '/ˈkɒnvɜːrsli/', meaning: 'in the exact opposite way when flipping perspectives', example: 'Over-explaining bores readers; conversely, skipping context confuses them.', collocation: 'Conversely, ...' },
          { id: 'd24_a_v5', word: 'corroborate', partOfSpeech: 'verb', meaning: 'to confirm or support a claim with independent evidence', example: 'Survey figures corroborated what frontline staff had noticed for months.', collocation: 'corroborate findings' },
          { id: 'd24_a_v6', word: 'concise', partOfSpeech: 'adjective', meaning: 'expressing rich meaning cleanly without wasted padding', example: 'Cleft spotlighting keeps long arguments crisp and concise.', collocation: 'crisp and concise' },
        ],
        usefulPhrases: [
          { id: 'd24_a_p1', phrase: 'Much as I appreciate...', meaning: 'Warm, gracious opening before offering a different view', whenToUse: 'Diplomatic disagreement in meetings, family talks, or reviews', example: 'Much as I appreciate the bold colors, softer contrast makes long reading gentler.' },
          { id: 'd24_a_p2', phrase: 'It wasn’t until ... that...', meaning: 'Dramatic spotlight highlighting a delayed turning point', whenToUse: 'Storytelling, realizations, discoveries', example: 'It wasn’t until I heard myself recorded that I noticed my rushing habits.' },
          { id: 'd24_a_p3', phrase: 'Thereby ensuring / freeing...', meaning: 'Tight cause-to-benefit hinge without clunky extra clauses', whenToUse: 'Proposals, instructions, efficiency updates', example: 'Pre-packing lunches takes ten minutes at night, thereby freeing calm mornings.' },
        ],
        dialogue: {
          title: 'Sculpting a Persuasive Team Recommendation',
          setting: 'Claire and Devon tighten a community newsletter plan.',
          lines: [
            { speaker: 'Devon', text: 'Much as I love writing detailed neighborhood profiles, readers rarely scroll past paragraph four on mobile.' },
            { speaker: 'Claire', text: 'Granted, long stories work great on Sunday mornings; conversely, weekday digests perform best when scannable.' },
            { speaker: 'Devon', text: 'Exactly—what kept opening rates high last spring wasn’t fancy layout so much as crisp two-line takeaways.' },
            { speaker: 'Claire', text: 'Let’s trim each weekday spotlight to a concise, albeit vivid, sixty-word card—thereby saving readers five minutes and keeping engagement steady!' },
          ],
        },
        speakingActivity: {
          title: 'Cleft & Compression Mastery Drill',
          instruction: 'Speak a 45-second reflection using at least three C1 synthesis devices: "Much as I...", "albeit + short phrase", "thereby + -ing", and one Wh-cleft or It-cleft ("What matters most is... / It wasn’t until... that...").',
          targetPhrase: 'Much as I enjoy ambitious Sunday reading lists, it wasn’t until I switched to a modest—albeit consistent—ten-page habit that my retention soared, thereby turning reading from a chore into daily calm.',
          followUpPrompt: 'Use "Granted, ...; conversely, ..." aloud to weigh two sides of remote vs. in-person workshops.',
          sampleResponse: 'Granted, virtual workshops widen access across cities; conversely, in-person sessions spark spontaneous hallway conversations—what bridges the gap best is hosting occasional local coffee meetups.',
          pronunciationTip: 'Give subtle rhythmic pauses around "—albeit consistent—" like vocal parentheses so syntax stays transparent.',
        },
        listeningActivity: {
          title: 'Editorial Craft Talk',
          speakerContext: 'Listen to an editor analyzing why a simple layout change doubled readership.',
          scriptLines: [
            { speaker: 'Editor', text: 'Initially we blamed short attention spans for low newsletter clicks; however, it wasn’t until we moved the summary upfront that completion jumped 40%.' },
            { speaker: 'Editor', text: 'Moving the takeaway upfront gave readers immediate orientation—albeit with slightly plainer design—thereby removing guesswork before scrolling.' },
          ],
          questions: [
            { id: 'd24_a_l1', focus: 'main_idea', question: 'When did newsletter completion actually jump 40%?', options: ['When articles got longer', 'Not until they moved the summary upfront', 'When colors changed', 'When topics switched'], correctIndex: 1, explanation: 'It-cleft pinpoints: "it wasn’t until we moved the summary upfront that completion jumped 40%."' },
            { id: 'd24_a_l2', focus: 'detail', question: 'What qualification does "albeit with slightly plainer design" add?', options: ['Design looked flashy', 'Even though the design became a bit simpler, clarity improved', 'Nobody read it', 'Design broke'], correctIndex: 1, explanation: '"Albeit" introduces a modest trade-off concisely without a full clause.' },
            { id: 'd24_a_l3', focus: 'vocabulary', question: 'What did "thereby removing guesswork" accomplish?', options: ['Increased clicks by removing confusion upfront', 'Deleted summaries', 'Made layouts busier', 'Shortened attention spans'], correctIndex: 0, explanation: 'Moving summaries upfront directly eliminated reader guesswork.' },
          ],
        },
        readingPassage: {
          title: 'The Architecture of Sentence Rhythm',
          textType: 'Senior Prose Craft Essay',
          paragraphs: [
            'Advanced fluency rarely stems from piling ten clauses onto one breathless marathon sentence. Instead, accomplished speakers alternate deliberate compression with strategic brevity: qualifying an observation smoothly ("a steady, albeit modest, rebound"), linking action to mechanism ("thereby cutting onboarding steps in half"), and spotlighting key turns via cleft syntax ("What shifted consensus wasn’t data alone, but candid stories").',
            'Equally effective is balancing cadence. After a richly textured sentence explaining complex trade-offs, landing a crisp six-word insight immediately lets readers pause, absorb, and agree.',
          ],
        },
        readingQuestions: [
          { id: 'd24_a_r1', focus: 'main_idea', question: 'What misconception about advanced writing does Paragraph 1 reject?', options: ['Using commas', 'Equating fluency with piling endless breathless clauses into one marathon sentence', 'Alternating sentence lengths', 'Using cleft emphasis'], correctIndex: 1, explanation: 'True control alternates tight compression with rhythmic brevity.' },
          { id: 'd24_a_r2', focus: 'detail', question: 'Why does Paragraph 2 recommend following a rich complex sentence with a short six-word takeaway?', options: ['To hit a word minimum', 'To let readers pause, absorb, and agree cleanly', 'To hide grammar errors', 'To replace verbs'], correctIndex: 1, explanation: 'Contrasting sentence length creates memorable cadence and clarity.' },
          { id: 'd24_a_r3', focus: 'vocabulary_in_context', question: 'What does "cadence" mean in "balancing cadence"?', options: ['Font size', 'The musical flow, pace, and rhythm of sentences', 'Spelling rules', 'Chapter numbers'], correctIndex: 1, explanation: '"Cadence" refers to rhythmic flow when read aloud.' },
        ],
        writingActivity: {
          title: 'Rhythmic Analytical Synthesis Paragraph',
          activityType: 'paragraph',
          instruction: 'Write a 6-sentence persuasive paragraph explaining why a simple daily habit or workflow change beats complicated overhauls. Include: (1) "Much as..." OR "Granted...; conversely...", (2) "albeit + phrase" (no S+V clause!), (3) "thereby + -ing", (4) one cleft focus sentence ("What / It wasn’t until..."), and (5) one crisp final sentence under 8 words for cadence!',
          starterTemplate: 'Much as ambitious overhauls inspire weekend enthusiasm, ...\nIt wasn’t until ... that ...\nInstead, shifting to a modest—albeit steady—fifteen-minute cue works reliably, thereby ...\nGranted, ...; conversely, ...\nSmall steady anchors always win.',
          targetWordCount: '95–135 words',
          checklist: [
            'Does "albeit" govern strictly a phrase/adjective (no Subject+Verb)?',
            'Does "thereby" govern "-ing" cleanly?',
            'Does sentence length alternate deliberately for readable rhythm?',
          ],
          sampleResponse: 'Much as dramatic January overhauls spark brief bursts of energy, most collapse once ordinary weekdays resume. For years I assumed hour-long evening blocks were mandatory; it wasn’t until I tethered practice to my morning kettle—a modest, albeit non-negotiable, ten-minute anchor—that vocabulary actually stuck. Removing daily decision fatigue turned practice automatic, thereby freeing willpower for harder projects later. Granted, deep weekends still accelerate bigger goals; conversely, without small weekday glue, momentum quietly evaporates. Consistency outlasts intensity.',
        },
        guidedPractice: [
          { id: 'd24_a_gp1', instruction: 'Fix illegal "albeit" and "thereby" clause syntax', prompt: 'He chose the scenic train, albeit it cost ten dollars more, thereby he arrived rested.', modelAnswer: 'He chose the scenic train—albeit at ten dollars extra—thereby arriving well rested.' },
          { id: 'd24_a_gp2', instruction: 'Spotlight the turning point with an It-cleft', prompt: 'We didn’t notice the missing line until we read the draft aloud.', modelAnswer: 'It wasn’t until we read the draft aloud that we noticed the missing line.' },
        ],
        interactiveExercises: [
          { id: 'd24_a_ex1', type: 'sentence_correction', prompt: 'Fix two C1 linker errors: "We approved the plan, albeit two dates shifted, thereby we saved time."', correctAnswer: 'We approved the plan—albeit with two shifted dates—thereby saving time.', acceptableAnswers: ['We approved the plan, albeit with two shifted dates, thereby saving time.'], hint: '"Albeit" takes phrase ("with two shifted dates"); "thereby" takes "-ing" ("saving").', explanation: 'Fixes finite clauses wrongly placed after "albeit" and "thereby".' },
          { id: 'd24_a_ex2', type: 'multiple_choice', prompt: 'Pick the sentence demonstrating crisp C1 cleft focus & concession:', options: ['Much as I respect his speed, what worries me is skipping verification.', 'Albeit he is fast, thereby worrying me.', 'Granted, he works quick, however errors occur.', 'It wasn’t until noon when we saw it.'], correctAnswer: 'Much as I respect his speed, what worries me is skipping verification.', acceptableAnswers: ['Much as I respect his speed, what worries me is skipping verification.'], hint: 'Note: "It wasn’t until..." pairs strictly with "that" (never "when")!', explanation: '"Much as" concession + Wh-cleft spotlight ("what worries me is...") are flawless.' },
          { id: 'd24_a_ex3', type: 'fill_in_blank', prompt: 'Complete the cleft structure strictly: "It wasn’t until May ___ the garden finally bloomed." (one word)', correctAnswer: 'that', acceptableAnswers: ['that'], hint: 'It-clefts ("It wasn’t until...") ALWAYS take "___", never "when".', explanation: '"It wasn’t until [time] THAT [event]."' },
          { id: 'd24_a_ex4', type: 'reorder_words', prompt: 'Arrange the "albeit" qualified praise cleanly:', correctAnswer: 'They delivered solid, albeit slightly delayed, updates.', acceptableAnswers: ['They delivered solid, albeit slightly delayed, updates'], hint: 'Place ", albeit slightly delayed," neatly between adjectives/noun.', explanation: 'Compact mid-phrase concession.' },
          {
            id: 'd24_a_ex5',
            type: 'matching',
            prompt: 'Match each C1 synthesis device to its structural signature:',
            matchingPairs: [
              { left: 'albeit', right: 'Followed strictly by adjective/adverb/phrase' },
              { left: 'thereby', right: 'Followed cleanly by -ing participle' },
              { left: 'It wasn’t until... that...', right: 'Spotlights a delayed turning point' },
              { left: 'Much as...', right: 'Empathetic warm concession opener' },
            ],
            hint: 'Notice phrase, -ing, cleft "that", and warm opener.',
            explanation: 'C1 elegance combines crisp grammar with rhythmic grace.',
          },
        ],
        dailyQuiz: [
          { id: 'd24_adv_q1', question: 'Which sentence uses "albeit" accurately?', options: ['She finished on time, albeit she felt tired.', 'She made steady, albeit gradual, progress all autumn.', 'Albeit it rained, we hiked anyway.', 'They signed quickly albeit the room was noisy.'], correctIndex: 1, explanation: '"Albeit" governs an adjective/phrase ("gradual"), never a full finite clause.' },
          { id: 'd24_adv_q2', question: 'Select the cleanest "thereby" mechanism link:', options: ['We moved standups to 9:00, thereby freeing uninterrupted focus blocks.', 'We moved standups to 9:00, thereby we freed focus blocks.', 'Thereby moving standups, focus blocks freed.', 'We moved standups to 9:00, albeit freeing focus blocks.'], correctIndex: 0, explanation: '"Thereby + -ing" smoothly connects action to consequence.' },
          { id: 'd24_adv_q3', question: 'Fix *"It wasn’t until midnight when the storm cleared"* cleanly:', options: ['It wasn’t until midnight where the storm cleared.', 'It wasn’t until midnight that the storm cleared.', 'Until midnight it wasn’t that the storm cleared.', 'It wasn’t until midnight albeit the storm cleared.'], correctIndex: 1, explanation: 'Standard It-cleft time structure uses strictly "that", never "when".' },
          { id: 'd24_adv_q4', question: 'Which opening expresses graceful disagreement without sounding blunt?', options: ['You’re wrong about afternoon sessions.', 'Much as I appreciate the lively debate, breaking for five minutes helps everyone reset.', 'Conversely, stop talking now.', 'Granted you spoke, however stop.'], correctIndex: 1, explanation: '"Much as I appreciate..." affirms goodwill before pivoting gently.' },
          { id: 'd24_adv_q5', question: 'Which adverb pairs cleanly with a semicolon to introduce an opposite comparison ("On the flip side")?', options: ['albeit', 'thereby', 'conversely', 'granted'], correctIndex: 2, explanation: '"Conversely," flips neatly to the contrasting side after a period or semicolon.' },
        ],
        commonMistakes: [
          { incorrect: 'It wasn’t until Tuesday when she noticed the typo.', correct: 'It wasn’t until Tuesday that she noticed the typo.', why: 'Even for time words, "It wasn’t until..." requires "that", never "when"!' },
          { incorrect: 'He offered great advice, albeit it came slightly late.', correct: 'He offered great advice, albeit slightly late.', why: 'Drop "it came" so "albeit" governs a crisp phrase ("slightly late").' },
        ],
        revisionSummary: 'Day 24 C1 elevated sentence architecture: phrase-only "albeit", participial "thereby + -ing", cleft spotlights ("It wasn’t until... that..."), "Much as" concessions, and rhythmic cadence.',
        dailyChallenge: {
          title: 'Two-Device Polish Pass',
          task: 'Speak aloud two polished sentences about your learning routine using one "albeit + adjective" and one "It wasn’t until ... that ...".',
          successTip: 'Keep "albeit" clause-free and pair "It wasn’t until..." strictly with "that"!',
        },
        completionCriteria: ['Master albeit, thereby & clefts', 'Pass audio & reading quizzes', 'Complete 5 exercises', 'Achieve 70%+ on Quiz'],
      },
    },
  },
];
