import {
  AcademyCourseLevelId,
  AcademySkillLessonContent,
  LessonExampleSentenceItem,
  LessonInteractiveExerciseSpec,
  LessonMistakeItem,
  LessonQuizQuestionSpec,
  SkillCourseLevelContent,
  SkillVocabularyHighlight,
} from '../../types/englishAcademy';

interface ReadingTopicSpec {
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
      passageTitle: string;
      textType: string;
      paragraphs: string[];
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

function buildReadingLesson(spec: ReadingTopicSpec): AcademySkillLessonContent {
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
      readingPassage: {
        title: l.passageTitle,
        textType: l.textType,
        paragraphs: l.paragraphs,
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
    skillArea: 'reading',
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

const READING_SPECS: ReadingTopicSpec[] = [
  {
    topicId: 'en_reading_t01',
    title: 'Reading short everyday messages',
    introduction:
      'Text messages, quick reminders, invitations, and delivery notes pack essential actions into just two or three lines. Learning to read them accurately prevents missed times, wrong places, and social mix-ups.',
    objectives: [
      'Spot who sent a message, why they wrote, and what action you should take.',
      'Understand casual abbreviations, emojis in context, and time changes.',
      'Confirm details accurately when plans shift at the last minute.',
    ],
    relatedGrammarTopicIds: ['en_gram_m08_t01', 'en_gram_m15_t01'],
    keyVocabulary: [
      { word: 'running late', partOfSpeech: 'phrase', pronunciationGuide: '/ˈrʌn.ɪŋ leɪt/', meaning: 'Arriving later than originally scheduled.', example: 'Traffic is heavy—I’m running about ten minutes late.' },
      { word: 'bring along', partOfSpeech: 'phrasal verb', pronunciationGuide: '/brɪŋ əˈlɒŋ/', meaning: 'Take someone or something with you to a place.', example: 'Feel free to bring along a notebook or laptop.' },
      { word: 'confirm', partOfSpeech: 'verb', pronunciationGuide: '/kənˈfɜːrm/', meaning: 'Say or show clearly that an arrangement is definite.', example: 'Please reply by noon to confirm your seat.' },
    ],
    levels: {
      Beginner: {
        focus: 'Understanding basic invitations, reminders, and quick requests.',
        explanation: 'Every short message answers three quick questions: 1) What changed or happened? 2) When/where? 3) Do I need to reply or bring something?',
        keyStrategies: [
          'Check time words ("tonight", "at 6:30", "by Friday") carefully.',
          'Read the final sentence—it usually holds the clear request.',
        ],
        usefulExpressions: [
          { expression: 'Let me know if you can make it.', meaning: 'Tell me whether you are able to attend.', example: 'Dinner is at seven—let me know if you can make it!' },
        ],
        examples: [
          { english: "Hey Sam, class moved from Room 4 to Room 7 today. See you at 5!", usageContext: 'Short room-change text' },
        ],
        passageTitle: 'Text Message from a Study Partner',
        textType: 'Chat message',
        paragraphs: [
          "Hi Sara! Our Thursday English study group won't meet at the library today because the quiet room is booked for exams. Instead, let's meet at Green Leaf Café at 5:30 PM. Please bring your workbook and headphones—no laptop needed. Text me when you get off the bus!",
        ],
        guidedInstruction: 'Check the three changed details before replying to Maya.',
        guidedPrompt: 'Where is the group meeting today, at what time, and what does Sara NOT need to bring?',
        guidedModel: 'Green Leaf Café at 5:30 PM; she should bring her workbook and headphones, and does NOT need a laptop.',
        commonMistakes: [
          { incorrect: 'Going to the library after only skimming the first line', correct: 'Check "won’t meet" and "Instead, let’s meet..."', why: 'Messages often state the canceled plan first, then the replacement.' },
        ],
      },
      Intermediate: {
        focus: 'Handling casual workplace Slack/chat pings and multi-step schedule changes.',
        explanation: 'Everyday team messages use shortened phrases ("FYI", "heads-up", "ASAP") and imply priorities. Notice whether an update requires immediate action or is just informational.',
        keyStrategies: [
          'Distinguish "FYI" (for information only) from explicit action requests.',
          'Look for conditional replies ("If Omar confirms, send the link").',
        ],
        usefulExpressions: [
          { expression: 'Just a quick heads-up...', meaning: 'Friendly advance warning about a change.', example: 'Just a quick heads-up: the building lift is out until 2 PM.' },
        ],
        examples: [
          { english: "FYI, the client call shifted to 3:15—no prep needed on your end.", usageContext: 'Informational team ping' },
        ],
        passageTitle: 'Team Group Message Update',
        textType: 'Workplace chat',
        paragraphs: [
          "Morning team — quick heads-up before the 11 AM rehearsal. Marketing updated slide 6 with fresh customer quotes, so please re-download the deck instead of using yesterday's PDF. Nadia will open the call, and Ben is handling Q&A moderation. Could someone test screen-sharing five minutes early? Thanks!",
        ],
        guidedInstruction: 'Identify what action everyone must take vs what is optional/open.',
        guidedPrompt: 'What file should the team use, and what task still needs a volunteer?',
        guidedModel: 'Everyone must re-download the updated slide deck (not yesterday’s PDF); someone still needs to volunteer to test screen-sharing 5 minutes early.',
        commonMistakes: [
          { incorrect: 'Overlooking open requests like "Could someone..."', correct: 'Check whether a task is assigned by name or open to volunteers.', why: 'Group chats mix named tasks with open calls for help.' },
        ],
      },
      Advanced: {
        focus: 'Reading nuance, polite urgency, and implicit expectations in concise messages.',
        explanation: 'Concise professional messages rarely sound blunt even when urgent. Words like "ideally before 3 PM" or "assuming nothing blocks you" signal soft deadlines and shared accountability.',
        keyStrategies: [
          'Decode polite urgency ("Whenever you get a moment this afternoon" = today, not next week).',
          'Track unspoken assumptions in short updates.',
        ],
        usefulExpressions: [
          { expression: 'Unless anything else crops up, we are set for Thursday.', meaning: 'Confirmed barring unexpected issues.', example: 'Everything is signed—unless anything crops up, see you Thursday.' },
        ],
        examples: [
          { english: "Appreciate you turning this around on short notice.", usageContext: 'Recognizing urgent effort politely' },
        ],
        passageTitle: 'Director’s Pre-Client Message',
        textType: 'Concise professional message',
        paragraphs: [
          "Hi Priya — client team asked whether our pricing table reflects Q3 volume tiers. It looked fine to me on Monday, though finance tweaked tier two yesterday. Would you mind giving cell D14 a quick sanity check before our 2 PM huddle? No need for a full redesign—just flag if totals drift.",
        ],
        guidedInstruction: 'Assess scope, urgency, and exact target cell.',
        guidedPrompt: 'What specific check does Priya need to do, and by when?',
        guidedModel: 'Verify whether cell D14 in the pricing table reflects finance’s tweak to tier two before the 2 PM huddle, without redesigning the sheet.',
        commonMistakes: [
          { incorrect: 'Rebuilding the whole pricing sheet unnecessarily', correct: 'Notice clear scope limits: "No need for a full redesign—just flag if totals drift."', why: 'Good readers spot boundaries so they don’t waste time.' },
        ],
      },
    },
    exercises: [
      {
        id: 'read_t01_ex1',
        type: 'multiple_choice',
        prompt: 'In the study partner text, why isn’t the group meeting at the library?',
        options: [
          'It is closed for holidays.',
          'The quiet room is booked for exams.',
          'Green Leaf Café is cheaper.',
          'Sara lost her library card.',
        ],
        correctAnswer: 'The quiet room is booked for exams.',
        hint: 'Check the first sentence carefully.',
        explanation: 'The text states: "the quiet room is booked for exams."',
      },
      {
        id: 'read_t01_ex2',
        type: 'fill_in_blank',
        prompt: 'In informal texts, "Let me know if you can _____ it" asks whether you can attend.',
        correctAnswer: 'make',
        acceptableAnswers: ['make'],
        hint: 'Three-word idiom: "make it".',
        explanation: '"Make it" is an everyday phrase meaning "manage to arrive or attend".',
      },
    ],
    quiz: [
      {
        id: 'read_t01_q1',
        question: 'In a team chat, what does "Just a quick heads-up" usually introduce?',
        options: [
          'A formal legal contract',
          'An advance notice or small update about a change',
          'A vacation photo',
          'An angry complaint',
        ],
        correctIndex: 1,
        explanation: '"Heads-up" politely warns people in advance about a useful update or change.',
      },
      {
        id: 'read_t01_q2',
        question: 'Which detail should you ALWAYS double-check in a short plan-change message?',
        options: [
          'Whether the sender’s phone is new',
          'The updated time, new location, and whether any reply/action is needed',
          'How many adjectives were used',
          'The font size of the chat bubble',
        ],
        correctIndex: 1,
        explanation: 'Short messages often keep the old venue in line 1 and state the new plan in line 2.',
      },
    ],
    summary: 'Read short messages efficiently by scanning for What Changed, When/Where, and Exact Action Needed.',
  },
  {
    topicId: 'en_reading_t02',
    title: 'Reading notices, forms and emails',
    introduction:
      'Notices, forms, receipts, and official emails rely on headings, fine print, checkboxes, and action deadlines. Knowing how they are laid out prevents costly errors in travel, housing, study, and work.',
    objectives: [
      'Navigate notice headings, bullet lists, and exceptions quickly.',
      'Understand common form labels (DOB, Surname, N/A, Signature, Effective Date).',
      'Catch deadlines and required attachments inside formal emails.',
    ],
    relatedGrammarTopicIds: ['en_gram_m08_t01', 'en_gram_m16_t01'],
    keyVocabulary: [
      { word: 'effective from', partOfSpeech: 'phrase', pronunciationGuide: '/ɪˈfek.tɪv frɒm/', meaning: 'Starting on and applying from a stated date.', example: 'New parking hours apply effective from June 1st.' },
      { word: 'applicable', partOfSpeech: 'adjective', pronunciationGuide: '/əˈplɪk.ə.bəl/', meaning: 'Relevant or required for your specific situation ("if applicable").', example: 'Enter your company tax number, if applicable.' },
      { word: 'attach', partOfSpeech: 'verb', pronunciationGuide: '/əˈtætʃ/', meaning: 'Include a digital file or document with an email or form.', example: 'Please attach a copy of your residency card.' },
    ],
    levels: {
      Beginner: {
        focus: 'Basic public signs, library/building notices, and straightforward form fields.',
        explanation: 'Forms use compact labels instead of full sentences: "Surname" = family name, "N/A" = not applicable, "Signature" = your signed name, "Required *" = mandatory field.',
        keyStrategies: [
          'Always read words in bold or ALL CAPS on building signs ("STAFF ONLY", "CLOSED FOR CLEANING").',
          'Never skip small notes under a heading ("Valid ID required").',
        ],
        usefulExpressions: [
          { expression: 'Please write in BLOCK CAPITALS.', meaning: 'Use large capital letters so staff can read handwriting.', example: 'Complete the registration form in black ink and BLOCK CAPITALS.' },
        ],
        examples: [
          { english: 'Leave blank if not applicable (N/A).', usageContext: 'Common paper form instruction' },
        ],
        passageTitle: 'Community Pool Maintenance Notice',
        textType: 'Public notice',
        paragraphs: [
          'NOTICE TO VISITORS: The Main Swimming Pool will be closed for annual cleaning from Monday, July 8 through Wednesday, July 10. During these three days, the Fitness Gym and Café remain open during normal hours (6:30 AM – 9:00 PM).',
          'All monthly swim passes will automatically be extended by three extra days—no counter visit required. Regular pool hours resume Thursday, July 11 at 6:30 AM.',
        ],
        guidedInstruction: 'Check which facilities stay open and whether pass holders need to visit the counter.',
        guidedPrompt: 'What stays open during July 8–10, and do monthly pass holders need to request extra days?',
        guidedModel: 'The Fitness Gym and Café stay open; no counter visit is required because passes extend automatically by three days.',
        commonMistakes: [
          { incorrect: 'Assuming the entire building is closed', correct: 'Read paragraph 1 sentence 2 ("remain open").', why: 'Notices specify which part is closed vs still open.' },
        ],
      },
      Intermediate: {
        focus: 'Customer emails, service confirmations, and conditional application rules.',
        explanation: 'Service emails use clear sections: Reference Number, Action Required, Deadline, and Contact Support. Always verify dates and reference IDs.',
        keyStrategies: [
          'Copy down Reference IDs before replying.',
          'Check difference between "submit by" (deadline) and "valid until" (expiry).',
        ],
        usefulExpressions: [
          { expression: 'Failure to confirm may result in cancellation.', meaning: 'You could lose your booking if you miss the deadline.', example: 'Please confirm attendance by Friday; failure to confirm may release your seat.' },
        ],
        examples: [
          { english: 'Applications missing supporting documents will not be processed.', usageContext: 'Administrative email warning' },
        ],
        passageTitle: 'University Workshop Confirmation Email',
        textType: 'Formal confirmation email',
        paragraphs: [
          'Subject: Action Required — Academic Writing Clinic Registration (#AWC-409)',
          'Dear Student, Thank you for reserving a seat for Wednesday’s workshop (May 15, 2:00–4:00 PM, Room B210). To finalize enrollment, please upload a one-page sample paragraph through your student portal by 5:00 PM on Monday, May 13. Participants who do not upload a sample by the cutoff will move to the waitlist automatically.',
        ],
        guidedInstruction: 'Find the reference code, the required upload, and the exact deadline.',
        guidedPrompt: 'What happens if a student misses the Monday 5:00 PM upload cutoff?',
        guidedModel: 'They are moved to the waitlist automatically (Ref #AWC-409; upload is a one-page sample paragraph).',
        commonMistakes: [
          { incorrect: 'Confusing the workshop date (May 15) with the upload deadline (May 13)', correct: 'Tag every date with its label: Event Date vs Action Cutoff.', why: 'Confirmation emails nearly always contain two or three different dates.' },
        ],
      },
      Advanced: {
        focus: 'Policy notices, dense fine print, and legal/workplace compliance emails.',
        explanation: 'Formal policies rely on passive voice and conditional exceptions ("provided notice is given at least 48 hours prior"). Read clauses carefully so no exception catches you off guard.',
        keyStrategies: [
          'Highlight modal verbs showing obligation ("must", "shall") vs permission ("may").',
          'Scan footnotes and parenthetical clauses for exclusions.',
        ],
        usefulExpressions: [
          { expression: 'Supersedes all prior guidelines dated before...', meaning: 'Replaces earlier rules completely.', example: 'This expense policy supersedes all prior guidelines dated before 2026.' },
        ],
        examples: [
          { english: 'Cancellations received within 24 hours of check-in incur a one-night fee.', usageContext: 'Hotel fine-print policy' },
        ],
        passageTitle: 'Updated Remote Reimbursement Policy Notice',
        textType: 'Corporate policy memo',
        paragraphs: [
          'Effective October 1, full-time staff working hybrid schedules (at least three in-office days weekly) may claim up to $45/month toward home fiber internet, provided receipts are submitted within 30 days of billing. Hardware purchases remain excluded unless pre-approved in writing by IT procurement.',
        ],
        guidedInstruction: 'Check all three eligibility rules in one pass.',
        guidedPrompt: 'Who qualifies, what is the receipt window, and when can hardware be reimbursed?',
        guidedModel: 'Full-time staff working at least 3 days weekly in-office; receipts due within 30 days; hardware only if pre-approved in writing by IT procurement.',
        commonMistakes: [
          { incorrect: 'Buying a monitor without written IT sign-off', correct: 'Check "unless pre-approved in writing".', why: 'Policy exceptions require strict written proof.' },
        ],
      },
    },
    exercises: [
      {
        id: 'read_t02_ex1',
        type: 'multiple_choice',
        prompt: 'What does "N/A" stand for on an English application form?',
        options: ['No Address', 'Not Applicable', 'New Applicant', 'Name Accepted'],
        correctAnswer: 'Not Applicable',
        hint: 'Used when a question does not apply to your situation.',
        explanation: '"N/A" means "Not Applicable"—meaning the field does not apply to you.',
      },
      {
        id: 'read_t02_ex2',
        type: 'fill_in_blank',
        prompt: 'Forms asking for your "Surname" are requesting your _____ name.',
        correctAnswer: 'family',
        acceptableAnswers: ['family', 'last'],
        hint: 'Your shared family/last name.',
        explanation: '"Surname" is formal British/international form language for family/last name.',
      },
    ],
    quiz: [
      {
        id: 'read_t02_q1',
        question: 'When an official notice reads "Effective November 1", what does that mean?',
        options: [
          'The rules end on November 1.',
          'The rules start taking effect on November 1.',
          'Nobody has to follow them until December.',
          'The office is closed on November 1.',
        ],
        correctIndex: 1,
        explanation: '"Effective [date]" states when a new rule or schedule officially begins.',
      },
      {
        id: 'read_t02_q2',
        question: 'In a confirmation email containing both an Event Date and an Upload Deadline, what prevents a costly mistake?',
        options: [
          'Ignoring every date except the last one',
          'Tagging each date separately by what action is required by that date',
          'Deleting footnotes automatically',
          'Assuming all attachments are optional',
        ],
        correctIndex: 1,
        explanation: 'Emails frequently list the upload cutoff earlier than the event date itself.',
      },
    ],
    summary: 'Break notices, forms, and emails into Scope, Eligibility, Exact Action, and Deadline before responding.',
  },
  {
    topicId: 'en_reading_t03',
    title: 'Reading short stories and articles',
    introduction:
      'Reading stories and short feature articles builds natural English intuition—you see grammar, transitions, dialogue, and emotion working together across connected paragraphs.',
    objectives: [
      'Follow characters, setting, problem, and resolution in narratives.',
      'Track time shifts and pronoun references ("he", "this", "the latter") across paragraphs.',
      'Understand the author’s message or lesson without getting stuck on every rare adjective.',
    ],
    relatedGrammarTopicIds: ['en_gram_m12_t05', 'en_gram_m18_t05'],
    keyVocabulary: [
      { word: 'turn out', partOfSpeech: 'phrasal verb', pronunciationGuide: '/tɜːrn aʊt/', meaning: 'Have a particular final result, often surprising.', example: 'The missed train turned out to be lucky because we met an old friend.' },
      { word: 'hesitate', partOfSpeech: 'verb', pronunciationGuide: '/ˈhez.ɪ.teɪt/', meaning: 'Pause briefly before speaking or acting because you feel unsure.', example: 'She hesitated for a moment, then knocked on the office door.' },
      { word: 'relief', partOfSpeech: 'noun', pronunciationGuide: '/rɪˈliːf/', meaning: 'Calm happiness after worry or stress disappears.', example: 'He sighed in relief when his name appeared on the list.' },
    ],
    levels: {
      Beginner: {
        focus: 'Following clear chronological events and simple character feelings.',
        explanation: 'When reading a short story, look for sequence signals: "At first...", "Suddenly...", "Later that evening...", "In the end...". They act like road signs.',
        keyStrategies: [
          'Ask after each paragraph: What happened? How did the character feel?',
          'Match pronouns ("she", "it", "they") back to the nearest noun.',
        ],
        usefulExpressions: [
          { expression: 'To her surprise...', meaning: 'Introducing an unexpected result.', example: 'To her surprise, the tiny bakery had the best bread in town.' },
        ],
        examples: [
          { english: 'At first Tariq felt nervous, yet within five minutes he was laughing.', usageContext: 'Emotional shift in a story' },
        ],
        passageTitle: 'The Missing Umbrella',
        textType: 'Short story',
        paragraphs: [
          'On Tuesday evening, rain tapped against the office windows while Nadia packed her bag. She reached behind her chair, but her green umbrella was gone. She searched under the desk and beside the printer, growing worried about the fifteen-minute walk to the station.',
          'Just before stepping outside, she noticed a small sticky note taped to the exit door: "Borrowed your umbrella for a quick pharmacy run—back in five minutes! — Leo." Two minutes later, Leo hurried through the lobby holding a dry towel and a hot cup of tea as a thank-you.',
        ],
        guidedInstruction: 'Trace the problem, clue, and resolution.',
        guidedPrompt: 'Why was Nadia worried, and who had her umbrella?',
        guidedModel: 'She could not find her umbrella for a rainy walk to the station; her colleague Leo had borrowed it for a quick pharmacy run.',
        commonMistakes: [
          { incorrect: 'Stopping when seeing an unfamiliar detail like "sticky note"', correct: 'Use nearby clues ("taped to the exit door") to picture a small paper note.', why: 'Story context almost always clarifies small objects naturally.' },
        ],
      },
      Intermediate: {
        focus: 'Following human-interest magazine articles and cause-effect storylines.',
        explanation: 'Short feature articles often open with an anecdote, step back to explain background, and finish by connecting the story to a wider lesson.',
        keyStrategies: [
          'Distinguish narrative flashbacks ("Three years earlier...") from the present timeline.',
          'Notice how dialogue reveals character motivation.',
        ],
        usefulExpressions: [
          { expression: 'What began as a side project quickly grew into...', meaning: 'Common narrative turning point.', example: 'What began as a Saturday repair table grew into a neighborhood workshop.' },
        ],
        examples: [
          { english: 'Looking back, the setback pushed them to rethink everything.', usageContext: 'Reflective article voice' },
        ],
        passageTitle: 'A Bench Outside the Bookshop',
        textType: 'Feature article',
        paragraphs: [
          'When Hannah reopened her grandfather’s narrow bookshop on Elm Street, foot traffic stayed stubbornly low for four months. Online shoppers rarely wandered down the quiet side lane, and window displays alone were not drawing people inside.',
          'Rather than launching expensive ads, Hannah placed a carved wooden bench under the awning beside a basket of free poetry cards and a chalkboard reading "Take a breather." Passersby began pausing with coffee cups; conversations sparked, and within half a year weekend sales nearly doubled—not because of discounts, but because the storefront became a welcoming pause in a rushed street.',
        ],
        guidedInstruction: 'Trace Hannah’s obstacle, creative action, and real reason for success.',
        guidedPrompt: 'Why did sales recover after placing the bench outside?',
        guidedModel: 'The bench and free poetry cards invited passersby to pause and chat, turning a quiet lane into a welcoming community spot.',
        commonMistakes: [
          { incorrect: 'Claiming Hannah offered big price discounts', correct: 'Check the contrast: "not because of discounts, but because..."', why: 'Articles frequently state what did NOT cause an outcome right before the real cause.' },
        ],
      },
      Advanced: {
        focus: 'Reading nuanced essays, subtle irony, and layered narrative arcs.',
        explanation: 'Advanced narratives communicate attitude through pacing, metaphor, and contrast rather than blunt labels. Ask not only *what* happened, but *why* the writer structured the contrast that way.',
        keyStrategies: [
          'Track recurring imagery or motifs across beginning and ending.',
          'Watch how sentence length shifts to reflect tension vs calm.',
        ],
        usefulExpressions: [
          { expression: 'The irony was not lost on anyone in the room.', meaning: 'Everyone noticed the amusing or striking contradiction.', example: 'The speaker advocating simplicity arrived with forty slides; the irony was not lost on anyone.' },
        ],
        examples: [
          { english: 'Silence settled over the platform—not awkward, merely attentive.', usageContext: 'Nuanced descriptive prose' },
        ],
        passageTitle: 'The Precision Clockmaker’s Lesson',
        textType: 'Literary feature',
        paragraphs: [
          'For thirty years, Arthur calibrated mechanical clocks down to fractions of a second, treating any tiny drift as personal defeat. Apprentices dreaded his brass magnifying loupe until the afternoon an antique town-hall pendulum refused to hold steady despite spotless gears.',
          'Rather than disassembling the frame a fourth time, Arthur stepped back and listened to the wooden floorboards vibrate each time a tram rumbled past outside. "Before blaming the mechanism," he told his students quietly, "measure the room it stands in."',
        ],
        guidedInstruction: 'Interpret Arthur’s concluding remark beyond literal clockmaking.',
        guidedPrompt: 'What wider principle does Arthur teach through "measure the room it stands in"?',
        guidedModel: 'Problems are often shaped by the surrounding environment rather than flaws inside the mechanism or person itself.',
        commonMistakes: [
          { incorrect: 'Reading the closing line solely as furniture advice', correct: 'Connect the apprentices’ dread and the tram vibration to broader problem-solving.', why: 'Good short essays use concrete trades as metaphors for deeper insight.' },
        ],
      },
    },
    exercises: [
      {
        id: 'read_t03_ex1',
        type: 'multiple_choice',
        prompt: 'In "A Bench Outside the Bookshop", why did Hannah’s weekend sales double?',
        options: [
          'She cut all book prices in half.',
          'She paid for billboard ads.',
          'Her bench turned the storefront into an inviting place to pause and talk.',
          'She moved to a shopping mall.',
        ],
        correctAnswer: 'Her bench turned the storefront into an inviting place to pause and talk.',
        hint: 'Re-read the second sentence of paragraph 2.',
        explanation: 'The text states sales grew not from discounts, but because the storefront became a welcoming pause.',
      },
      {
        id: 'read_t03_ex2',
        type: 'fill_in_blank',
        prompt: 'In "The Missing Umbrella", Leo left a sticky note saying he _____ the umbrella for a five-minute errand.',
        correctAnswer: 'borrowed',
        acceptableAnswers: ['borrowed'],
        hint: 'Past tense of "borrow".',
        explanation: 'Tracking key actions helps you follow character motives smoothly.',
      },
    ],
    quiz: [
      {
        id: 'read_t03_q1',
        question: 'Which strategy helps most when reading longer stories in English?',
        options: [
          'Look up every single adjective in a dictionary before finishing paragraph 1.',
          'Track the character’s problem, turning point, and resolution across paragraphs.',
          'Skip all dialogue lines.',
          'Translate word-for-word without checking context.',
        ],
        correctIndex: 1,
        explanation: 'Tracking narrative structure keeps reading fluent and builds natural comprehension.',
      },
      {
        id: 'read_t03_q2',
        question: 'When you encounter a pronoun like "them" or "this" in paragraph 2, how do you verify what it refers to?',
        options: [
          'Guess randomly from the title',
          'Trace back to the nearest matching noun or idea in the preceding sentence',
          'Assume it always refers to the author',
          'Skip the entire paragraph',
        ],
        correctIndex: 1,
        explanation: 'Pronoun tracking prevents losing the thread across multi-sentence passages.',
      },
    ],
    summary: 'Follow stories smoothly by tracking Problem → Turning Point → Resolution and checking pronoun links.',
  },
  {
    topicId: 'en_reading_t04',
    title: 'Skimming for general meaning',
    introduction:
      'Skimming means moving your eyes quickly across titles, subheadings, opening lines, and conclusions to understand what an article is about in 30–60 seconds—before deciding where to read closely.',
    objectives: [
      'Grasp overall topic, text structure, and writer purpose rapidly.',
      'Use titles, bold subheadings, first sentences, and conclusions as anchors.',
      'Resist slowing down over minor numbers or unfamiliar details during a first pass.',
    ],
    relatedGrammarTopicIds: ['en_gram_m11_t09', 'en_gram_m18_t03'],
    keyVocabulary: [
      { word: 'skim', partOfSpeech: 'verb', pronunciationGuide: '/skɪm/', meaning: 'Read quickly to get only the main idea rather than every detail.', example: 'Skim the report headings first before reading section three.' },
      { word: 'overview', partOfSpeech: 'noun', pronunciationGuide: '/ˈoʊ.vər.vjuː/', meaning: 'A short general summary of the whole subject.', example: 'The opening paragraph gives a clear overview of the project.' },
      { word: 'subheading', partOfSpeech: 'noun', pronunciationGuide: '/ˈsʌbˌhed.ɪŋ/', meaning: 'A smaller title dividing an article into clear sections.', example: 'Subheadings tell you where methods and results begin.' },
    ],
    levels: {
      Beginner: {
        focus: 'Using titles and first sentences to decide what a short text is about.',
        explanation: 'Most clear English paragraphs put their main topic in the first sentence ("topic sentence"). When skimming, read the title, the first sentence of each paragraph, and the last sentence.',
        keyStrategies: [
          'Read Title → Paragraph 1 sentence 1 → Paragraph 2 sentence 1 → Final sentence.',
          'Summarize the gist mentally in 5–8 words.',
        ],
        usefulExpressions: [
          { expression: 'At a glance, this article covers...', meaning: 'Describing a skimmed overview.', example: 'At a glance, this leaflet explains winter library programs.' },
        ],
        examples: [
          { english: 'Heading: "Three Ways to Save Water at Home" → tells you the exact structure immediately.', usageContext: 'Predictable title signal' },
        ],
        passageTitle: 'Urban Rooftop Gardens Grow Popular',
        textType: 'Magazine brief',
        paragraphs: [
          'Across crowded cities, unused apartment rooftops are turning into green spaces where residents grow tomatoes, herbs, and leafy greens. Shared garden plots cool down top-floor apartments during summer heatwaves while giving neighbors a cheerful spot to meet.',
          'Starting a rooftop garden requires lightweight soil containers and good drainage rather than heavy tools. Many local councils now offer small starter grants and weekend workshops so even first-time growers succeed.',
        ],
        guidedInstruction: 'Practice skimming in 15 seconds using only the title and first sentence of each paragraph.',
        guidedPrompt: 'What two broad topics do Paragraph 1 and Paragraph 2 cover?',
        guidedModel: 'Paragraph 1: benefits of rooftop gardens (cooling buildings + community); Paragraph 2: practical requirements and council support to start one.',
        commonMistakes: [
          { incorrect: 'Stopping to memorize "tomatoes, herbs, leafy greens" while skimming', correct: 'Group examples mentally as "vegetables/plants" and keep moving.', why: 'Details slow down skimming; group lists under one general label.' },
        ],
      },
      Intermediate: {
        focus: 'Skimming multi-paragraph articles to map section purposes quickly.',
        explanation: 'Think of skimming as creating a quick outline in your head: Intro (problem?) → Body 1 (cause?) → Body 2 (solution?) → Ending (outlook?). Knowing *where* information lives makes later detailed reading twice as fast.',
        keyStrategies: [
          'Track transition openers at the start of paragraphs ("Despite...", "On the other hand...", "Finally...").',
          'Skip parenthetical stats during the first 30-second pass.',
        ],
        usefulExpressions: [
          { expression: 'Broadly structured around two arguments...', meaning: 'Mapping an article’s flow.', example: 'The essay compares training cost against long-term productivity.' },
        ],
        examples: [
          { english: 'Paragraph starting "However, critics point out..." → immediately signals opposing view.', usageContext: 'Section-purpose clue' },
        ],
        passageTitle: 'Why Handwritten Notes Still Aid Memory',
        textType: 'Science digest',
        paragraphs: [
          'Typing notes on a laptop feels faster during busy lectures, yet cognitive researchers continue studying why pen and paper hold surprising memory advantages.',
          'Because handwriting moves more slowly than keyboard typing, students cannot copy every spoken word mechanically. Instead, their brains filter key ideas, rephrase definitions in real time, and build stronger connections—a habit you can imitate on keyboards simply by summarizing in your own words.',
        ],
        guidedInstruction: 'Skim both paragraphs and summarize the writer’s main message.',
        guidedPrompt: 'Does the author argue laptops are useless, or explain why summarizing matters?',
        guidedModel: 'The author explains why handwriting boosts memory (forcing mental filtering) and shows laptop users can imitate that benefit by summarizing.',
        commonMistakes: [
          { incorrect: 'Thinking the whole article bans laptops', correct: 'Always skim down to the final clause.', why: 'Writers often balance opening contrasts in their closing tip.' },
        ],
      },
      Advanced: {
        focus: 'Rapidly mapping argument structure, tone, and stance in dense essays.',
        explanation: 'Advanced reading exams and workplace research require skimming 600–900 words under strict time limits. Spot thesis sentences, concession markers, and paragraph topic shifts immediately.',
        keyStrategies: [
          'Look for thesis location at the end of the introduction paragraph.',
          'Read the opening and closing sentence of each body paragraph first.',
        ],
        usefulExpressions: [
          { expression: 'While acknowledging X, the author advocates Y.', meaning: 'Summary formula for balanced argument texts.', example: 'While acknowledging short-term costs, the author advocates public transit investment.' },
        ],
        examples: [
          { english: 'Notice "Admittedly..." vs "Nevertheless..." to detect the writer’s true stance in 2 seconds.', usageContext: 'Stance skimming' },
        ],
        passageTitle: 'Micro-Breaks and Deep Concentration',
        textType: 'Workplace research summary',
        paragraphs: [
          'Workplace productivity culture long idealized uninterrupted three-hour blocks at the desk. Recent field studies, however, challenge the assumption that sitting continuously maximizes output.',
          'Short ninety-second micro-breaks—standing to stretch, gazing out a window, or refilling water without scrolling a phone—restore attention rapidly without breaking project context. Crucially, the benefit depends on genuine mental rest rather than switching from one screen to another.',
        ],
        guidedInstruction: 'Extract the stance shift and key condition in one sentence.',
        guidedPrompt: 'What distinction does the author draw between effective and ineffective breaks?',
        guidedModel: 'Brief screen-free pauses restore concentration, whereas scrolling on another screen fails to provide genuine mental rest.',
        commonMistakes: [
          { incorrect: 'Overlooking the word "Crucially" near the end', correct: 'Flag evaluative adverbs ("Crucially", "Significantly") during skimming.', why: 'Authors highlight their sharpest insight with signpost adverbs.' },
        ],
      },
    },
    exercises: [
      {
        id: 'read_t04_ex1',
        type: 'multiple_choice',
        prompt: 'Which parts of an article give the fastest overview when skimming?',
        options: [
          'Only middle examples and numbers',
          'Title, headings, first sentences of paragraphs, and final conclusion',
          'Every single footnote first',
          'Random lines from the middle',
        ],
        correctAnswer: 'Title, headings, first sentences of paragraphs, and final conclusion',
        hint: 'Where do topic sentences usually sit?',
        explanation: 'Titles, topic sentences, and conclusions summarize structure without trapping you in small details.',
      },
      {
        id: 'read_t04_ex2',
        type: 'multiple_choice',
        prompt: 'When you hit a long list of specific examples ("tomatoes, basil, spinach, lettuce") during a 30-second skim, what should you do?',
        options: [
          'Pause to look up all four plants in a dictionary.',
          'Group them quickly as "plants/vegetables" and keep scanning ahead.',
          'Re-read the opening paragraph three times.',
          'Copy the list on paper before finishing line 1.',
        ],
        correctAnswer: 'Group them quickly as "plants/vegetables" and keep scanning ahead.',
        hint: 'Don’t let detail lists slow down a gist pass.',
        explanation: 'Mentally labeling concrete lists by category keeps your skimming pace fast and clear.',
      },
    ],
    quiz: [
      {
        id: 'read_t04_q1',
        question: 'When should you skim a text?',
        options: [
          'When you need every tiny digit in a legal contract',
          'First, to understand the general topic and layout before detailed reading',
          'Only after memorizing every word',
          'Never in English reading',
        ],
        correctIndex: 1,
        explanation: 'Skimming gives a fast bird’s-eye overview so you know what is worth reading slowly.',
      },
      {
        id: 'read_t04_q2',
        question: 'Where does an author most often signal a shift from background myth to their real viewpoint?',
        options: [
          'Inside transition openers like "However", "Yet", or "Crucially"',
          'Only inside parentheses',
          'In the author biography line',
          'Nowhere in informational writing',
        ],
        correctIndex: 0,
        explanation: 'Contrast and emphasis pivots reveal the writer’s true thesis immediately.',
      },
    ],
    summary: 'Skim first using titles, topic sentences, transition openers, and conclusions to understand the big picture fast.',
  },
  {
    topicId: 'en_reading_t05',
    title: 'Scanning for specific details',
    introduction:
      'Unlike skimming (for general meaning), scanning is a targeted search for one specific fact—a date, a name, a fee, a rule, or a percentage—without re-reading every word.',
    objectives: [
      'Locate names, capitalized words, numbers, and keywords rapidly.',
      'Spot synonyms and paraphrases when exact keywords are reworded in questions.',
      'Verify the whole sentence containing the keyword before answering.',
    ],
    relatedGrammarTopicIds: ['en_gram_m03_t02', 'en_gram_m08_t01'],
    keyVocabulary: [
      { word: 'scan', partOfSpeech: 'verb', pronunciationGuide: '/skæn/', meaning: 'Look quickly over text to find one specific detail.', example: 'Scan the timetable to find the last train on Sunday.' },
      { word: 'paraphrase', partOfSpeech: 'noun/verb', pronunciationGuide: '/ˈpær.ə.freɪz/', meaning: 'Express the same meaning using different words.', example: 'Questions often paraphrase "free entry" as "no admission charge".' },
      { word: 'criteria', partOfSpeech: 'noun (plural)', pronunciationGuide: '/kraɪˈtɪr.i.ə/', meaning: 'Standards or rules used to judge or select something.', example: 'Check the eligibility criteria at the bottom of the page.' },
    ],
    levels: {
      Beginner: {
        focus: 'Hunting visually for capital letters, prices, days, and bold keywords.',
        explanation: 'Numbers (2026, $15, 9:30) and capitalized proper names (Dublin, Dr. Patel) stand out visually on a page. Let your eyes sweep smoothly for those shapes instead of reading word-by-word.',
        keyStrategies: [
          'Pick ONE target word from the question before looking at the text.',
          'Once you spot it, read that sentence carefully from start to end.',
        ],
        usefulExpressions: [
          { expression: 'Look up the opening hours under "Visitors".', meaning: 'Using section labels to narrow a scan.', example: 'Scan the "Fees" row to see student pricing.' },
        ],
        examples: [
          { english: 'Need Thursday closing time? Sweep strictly for "Thursday" or "Thu".', usageContext: 'Visual keyword anchor' },
        ],
        passageTitle: 'Greenwood Botanical Garden Visitor Guide',
        textType: 'Visitor guide',
        paragraphs: [
          'Hours: Open daily 8:00 AM – 6:00 PM (April–September) and 9:00 AM – 4:30 PM (October–March). Last entry is 45 minutes before closing.',
          'Tickets: Adults $14, Students & Seniors $9, Children under 12 free. Guided greenhouse tours depart from the East Gate every Saturday at 10:30 AM and 2:00 PM (included with entry ticket).',
        ],
        guidedInstruction: 'Scan only for two answers—do NOT read every word slowly.',
        guidedPrompt: 'How much does a student ticket cost, and where do Saturday tours depart from?',
        guidedModel: 'Student ticket: $9; Saturday tours depart from the East Gate.',
        commonMistakes: [
          { incorrect: 'Giving 4:30 PM for July closing hours', correct: 'Check the month range in parentheses next to the time!', why: 'Dates and seasons split schedules into multiple rows.' },
        ],
      },
      Intermediate: {
        focus: 'Scanning across longer paragraphs using synonyms and paraphrased keywords.',
        explanation: 'Real reading questions rarely copy exact wording. If the question asks "yearly cost", scan for "annual", "per year", "$", or "fee".',
        keyStrategies: [
          'Think of 1–2 synonyms before scanning ("staff" ↔ "employees", "banned" ↔ "prohibited").',
          'Check surrounding negatives ("rarely", "no longer", "except").',
        ],
        usefulExpressions: [
          { expression: 'Narrow down the paragraph first, then scan.', meaning: 'Combine skimming + scanning.', example: 'Use Paragraph 3 for safety rules, then scan for helmet guidelines.' },
        ],
        examples: [
          { english: 'Question says "started" → scan text for "launched", "founded", or "opened in".', usageContext: 'Synonym scanning' },
        ],
        passageTitle: 'Solar Ferry Pilot on Harbor River',
        textType: 'News brief',
        paragraphs: [
          'Starting May 4, three quiet solar-assisted ferries will connect Pier 2 and Riverfront Market every twenty minutes between 7:00 AM and 8:00 PM. Each vessel carries up to sixty passengers plus twelve bicycles on the lower deck.',
          'Funded jointly by the City Transit Board and two coastal universities, the eighteen-month pilot aims to trim diesel emissions by 42% along the central waterway. Standard commuter tap cards are accepted with zero surcharge.',
        ],
        guidedInstruction: 'Scan using synonym cues: "bicycle limit", "project length", and "emission target".',
        guidedPrompt: 'How many bikes fit on each ferry, how long is the trial, and what percentage emission cut is targeted?',
        guidedModel: '12 bicycles per ferry; 18-month pilot; 42% cut in diesel emissions.',
        commonMistakes: [
          { incorrect: 'Giving "sixty" for bicycles', correct: 'Read the full phrase: "sixty passengers plus twelve bicycles".', why: 'Nearby numbers often refer to different nouns.' },
        ],
      },
      Advanced: {
        focus: 'Precision scanning in dense technical or academic comparisons.',
        explanation: 'In academic passages, several researchers or years appear in the same paragraph. Anchor on surname + year + verb ("Kim (2024) challenged...") to avoid confusing two viewpoints.',
        keyStrategies: [
          'Match claim ownership carefully: Who found X vs who doubted X?',
          'Verify units carefully (million vs thousand, daily vs annually).',
        ],
        usefulExpressions: [
          { expression: 'Cross-reference the footnote against paragraph four.', meaning: 'Confirming accuracy across two spots.', example: 'Check whether the 18% figure includes part-time workers.' },
        ],
        examples: [
          { english: 'Dr. Patel cited urban density, whereas Lin emphasized freight timing.', usageContext: 'Distinguishing two cited experts' },
        ],
        passageTitle: 'Comparing Cold-Chain Vaccine Storage Methods',
        textType: 'Technical summary',
        paragraphs: [
          'Field audits by Morales (2022) across rural clinics revealed that 31% of temperature excursions occurred during last-mile motorcycle transport rather than central warehouse storage. Adding phase-change cooling packs kept vials inside the safe 2°C–8°C band for 19 hours without grid power.',
          'Subsequent trials led by Tan (2024) cut pack weight by 28% using vacuum-insulated liners, though cost per unit remained $18 higher than standard foam boxes.',
        ],
        guidedInstruction: 'Scan cleanly between Morales (2022) and Tan (2024).',
        guidedPrompt: 'Which researcher lowered pack weight by 28%, and how long did phase-change packs hold safe temperatures?',
        guidedModel: 'Tan (2024) cut pack weight by 28%; Morales’s phase-change cooling packs kept safe temperatures (2°C–8°C) for 19 hours.',
        commonMistakes: [
          { incorrect: 'Crediting Tan (2024) with the 31% field audit', correct: 'Check the date and surname at the start of the sentence.', why: 'Dense summaries pack multiple authors sequentially.' },
        ],
      },
    },
    exercises: [
      {
        id: 'read_t05_ex1',
        type: 'multiple_choice',
        prompt: 'In the Solar Ferry news brief, how long will the pilot run?',
        options: ['3 months', '12 months', '18 months', '42 months'],
        correctAnswer: '18 months',
        hint: 'Scan paragraph 2 for "pilot".',
        explanation: 'Paragraph 2 refers to "the eighteen-month pilot".',
      },
      {
        id: 'read_t05_ex2',
        type: 'multiple_choice',
        prompt: 'In the Greenwood Garden guide, when does last entry close on a Saturday in June?',
        options: ['4:30 PM', '5:15 PM', '6:00 PM', '2:00 PM'],
        correctAnswer: '5:15 PM',
        hint: 'June is in April–September (6:00 PM closing) minus 45 minutes.',
        explanation: 'April–September closes at 6:00 PM, and last entry is 45 minutes earlier (5:15 PM).',
      },
    ],
    quiz: [
      {
        id: 'read_t05_q1',
        question: 'If a question asks for a "yearly fee", which words should you scan for in the text?',
        options: [
          'Only the exact letters "yearly fee"',
          '"Annual charge", "per year", "$", or "membership cost"',
          'Every proper noun',
          'Adverbs of manner',
        ],
        correctIndex: 1,
        explanation: 'Effective scanning anticipates synonyms and symbols like "$".',
      },
      {
        id: 'read_t05_q2',
        question: 'Once your eye spots the target keyword when scanning, what should you do next?',
        options: [
          'Pick the first number anywhere on that page.',
          'Read that full sentence carefully to verify negations, units, and who it applies to.',
          'Skip ahead two paragraphs without reading.',
          'Stop scanning for any other details.',
        ],
        correctIndex: 1,
        explanation: 'Verifying the whole sentence stops distractors like wrong nouns or date exceptions.',
      },
    ],
    summary: 'Target one keyword or synonym, scan visually for numbers/capitals, and verify the complete sentence.',
  },
  {
    topicId: 'en_reading_t06',
    title: 'Understanding vocabulary from context',
    introduction:
      'Stopping for a dictionary every ten lines destroys reading flow and slows exam speed. Context clues—definitions, contrasts, examples, and word parts—let you unlock unfamiliar words right on the page.',
    objectives: [
      'Use contrast clues ("unlike", "whereas", "instead of") to infer unknown meanings.',
      'Spot built-in definitions inside dashes, commas, or "such as" lists.',
      'Use prefixes and suffixes (un-, re-, -less, -able) to break down longer words.',
    ],
    relatedGrammarTopicIds: ['en_gram_m06_t01', 'en_gram_m09_t02'],
    keyVocabulary: [
      { word: 'infer', partOfSpeech: 'verb', pronunciationGuide: '/ɪnˈfɜːr/', meaning: 'Reach a logical conclusion from clues rather than direct statement.', example: 'You can infer the meaning of "arid" from the contrast with wet rainforests.' },
      { word: 'prefix', partOfSpeech: 'noun', pronunciationGuide: '/ˈpriː.fɪks/', meaning: 'Letters added to the start of a root word to change meaning (un-, re-, mis-).', example: 'The prefix "re-" in "recheck" means do again.' },
      { word: 'clue', partOfSpeech: 'noun', pronunciationGuide: '/kluː/', meaning: 'A piece of evidence helping you solve or understand something.', example: 'Punctuation dashes often hold a definition clue.' },
    ],
    levels: {
      Beginner: {
        focus: 'Definition clues ("or", commas) and obvious example lists ("such as").',
        explanation: 'Writers frequently explain a hard word right beside it using "means", "such as", or commas: "Nocturnal animals, such as owls and bats, stay awake at night." Even without a dictionary, you know "nocturnal" relates to night!',
        keyStrategies: [
          'Look one sentence before AND one sentence after the unknown word.',
          'Plug your guess back into the sentence to verify grammar and sense.',
        ],
        usefulExpressions: [
          { expression: 'By "x", the surrounding sentence clearly means...', meaning: 'Checking your context guess.', example: '"Fragile"—paired with "handle gently, breaks easily"—clearly means delicate.' },
        ],
        examples: [
          { english: 'The lake was tranquil—completely calm and silent before sunrise.', usageContext: 'Dash definition clue' },
        ],
        passageTitle: 'Packing for Mountain Weather',
        textType: 'Travel advice',
        paragraphs: [
          'Mountain trails look sunny at breakfast, yet weather shifts quickly. Bring a compact, waterproof shell—a light outer jacket that blocks wind and rain without taking up much space in your backpack. Avoid heavy cotton hoodies; once damp, cotton stays soggy and heavy for hours.',
        ],
        guidedInstruction: 'Guess the meanings of "compact" and "soggy" purely from nearby words.',
        guidedPrompt: 'What context clues explain "compact" and "soggy"?',
        guidedModel: '"Compact" means small/easy to pack ("without taking up much space"); "soggy" means uncomfortably wet and heavy ("once damp... heavy for hours").',
        commonMistakes: [
          { incorrect: 'Guessing "soggy" means warm', correct: 'Read the contrast warning: "Avoid heavy cotton hoodies; once damp..."', why: 'Cause ("once damp") reveals negative consequence.' },
        ],
      },
      Intermediate: {
        focus: 'Contrast signals ("however", "unlike") and word-part decoding.',
        explanation: 'When you see "Unlike her gregarious brother, Maya preferred quiet evenings alone", "unlike" guarantees that "gregarious" is the opposite of quiet/alone—meaning outgoing and sociable!',
        keyStrategies: [
          'Use prefixes: un-/in-/dis- (not), mis- (wrongly), over- (too much).',
          'Check positive vs negative tone of the surrounding clause.',
        ],
        usefulExpressions: [
          { expression: 'Contrast clues reverse the trait beside them.', meaning: 'Context rule of thumb.', example: '"Scarcity" contrasted with "abundant supply" means shortage.' },
        ],
        examples: [
          { english: 'Far from being mundane, the routine tour turned surprisingly dramatic.', usageContext: 'Contrast clue for "mundane" (ordinary)' },
        ],
        passageTitle: 'Restoring Coastal Wetlands',
        textType: 'Environmental article',
        paragraphs: [
          'Decades of concrete seawalls left coastal marshes depleted of native grasses. Yet tidal wetlands are remarkably resilient: once engineers reopened natural water channels, plant roots stabilized muddy banks and bird populations rebounded within just three seasons.',
        ],
        guidedInstruction: 'Use the colon explanation after "resilient" to define it accurately.',
        guidedPrompt: 'What does "resilient" mean in this paragraph?',
        guidedModel: 'Able to recover strongly and bounce back quickly after damage ("plant roots stabilized... bird populations rebounded").',
        commonMistakes: [
          { incorrect: 'Guessing "resilient" means permanently broken', correct: 'Check what follows the colon—recovery proves positive resilience.', why: 'Colons (:) in informational writing almost always expand or prove the claim right before them.' },
        ],
      },
      Advanced: {
        focus: 'Nuanced figurative usage, academic collocations, and multi-meaning words.',
        explanation: 'Many common English words take secondary abstract meanings in formal writing ("harness energy", "bridge a divide", "weather a downturn"). Let grammar role (noun/verb) and metaphor guide precision.',
        keyStrategies: [
          'Identify whether a familiar noun is acting as a verb ("shoulder responsibility", "table a motion").',
          'Check register—is a word critical, cautious, or approving?',
        ],
        usefulExpressions: [
          { expression: 'Mitigate the impact of...', meaning: 'Make a negative harm less severe.', example: 'Early drainage upgrades mitigated flooding.' },
        ],
        examples: [
          { english: 'The committee’s consensus remained tentative pending financial audits.', usageContext: 'Conditional clue ("pending audits" → provisional, not final)' },
        ],
        passageTitle: 'Designing Libraries That Age Well',
        textType: 'Architecture essay',
        paragraphs: [
          'Civic buildings that lock every wall into rigid single uses often become obsolete within twenty years as technology shifts. By contrast, libraries built around movable partitions and generous daylight adapt gracefully, proving far more malleable than flashier glass monuments.',
        ],
        guidedInstruction: 'Infer "obsolete" and "malleable" from the contrast structure.',
        guidedPrompt: 'What do "obsolete" and "malleable" mean in this architectural contrast?',
        guidedModel: '"Obsolete" means outdated/no longer usable; "malleable" means flexible and easy to adapt to changing needs.',
        commonMistakes: [
          { incorrect: 'Ignoring "By contrast"', correct: 'Use "By contrast" to pair "rigid / obsolete" against "adapt gracefully / malleable".', why: 'Contrast transitions pair exact antonyms across two sentences.' },
        ],
      },
    },
    exercises: [
      {
        id: 'read_t06_ex1',
        type: 'multiple_choice',
        prompt: 'In "Unlike her gregarious brother, Maya preferred quiet solitude," what does "gregarious" mean?',
        options: ['Shy and silent', 'Sociable and outgoing', 'Forgetful', 'Always tired'],
        correctAnswer: 'Sociable and outgoing',
        hint: '"Unlike" signals an opposite trait to preferring quiet solitude.',
        explanation: 'Contrast word "Unlike" flips "quiet solitude" into "sociable and outgoing".',
      },
      {
        id: 'read_t06_ex2',
        type: 'fill_in_blank',
        prompt: 'A building that becomes outdated and no longer useful has become _____.',
        correctAnswer: 'obsolete',
        acceptableAnswers: ['obsolete'],
        hint: 'Used in the Advanced passage above ("rigid single uses often become...").',
        explanation: '"Obsolete" describes something outdated that is no longer practical to use.',
      },
    ],
    quiz: [
      {
        id: 'read_t06_q1',
        question: 'Which punctuation mark in informational texts often introduces an example or explanation right after a new word?',
        options: ['A question mark', 'A colon (:) or dash (—)', 'An exclamation mark', 'A quotation mark only'],
        correctIndex: 1,
        explanation: 'Authors regularly use dashes and colons to insert inline explanations and evidence.',
      },
      {
        id: 'read_t06_q2',
        question: 'After guessing a word’s meaning from context, how should you verify your guess?',
        options: [
          'Check if it rhymes with the title.',
          'Read the sentence again with your guess swapped in to confirm grammar and logic fit.',
          'Assume every long word has a negative meaning.',
          'Ignore surrounding contrast words like "whereas".',
        ],
        correctIndex: 1,
        explanation: 'Testing your inferred meaning back inside the full sentence confirms both part of speech and sense.',
      },
    ],
    summary: 'Unlock unfamiliar vocabulary smoothly using definition dashes, contrast words, cause/effect logic, and prefixes.',
  },
  {
    topicId: 'en_reading_t07',
    title: 'Identifying main idea and supporting details',
    introduction:
      'Strong paragraphs work like umbrellas: one central main idea sits on top, supported underneath by facts, reasons, and specific examples. Telling them apart makes reading comprehension fast and accurate.',
    objectives: [
      'Distinguish the broad main idea from narrow supporting examples.',
      'Spot topic sentences even when placed second in a paragraph.',
      'Explain *how* each detail supports the writer’s point (reason, statistic, or example).',
    ],
    relatedGrammarTopicIds: ['en_gram_m09_t05', 'en_gram_m18_t07'],
    keyVocabulary: [
      { word: 'evidence', partOfSpeech: 'noun (uncountable)', pronunciationGuide: '/ˈev.ɪ.dəns/', meaning: 'Facts, numbers, or examples proving a claim is true.', example: 'The study provides clear evidence that breaks improve accuracy.' },
      { word: 'illustrate', partOfSpeech: 'verb', pronunciationGuide: '/ˈɪl.ə.streɪt/', meaning: 'Make a point clearer by giving a concrete example.', example: 'Two case stories illustrate how small towns revived markets.' },
      { word: 'central claim', partOfSpeech: 'noun phrase', pronunciationGuide: '/ˈsen.trəl kleɪm/', meaning: 'The core point a paragraph or text argues.', example: 'Identify the central claim before checking the numbers.' },
    ],
    levels: {
      Beginner: {
        focus: 'Separating one broad topic sentence from 2–3 supporting facts.',
        explanation: 'Ask yourself: "Is this sentence big enough to cover the whole paragraph, or is it just ONE small example?" "Fruit has healthy vitamins" is the umbrella (main idea); "Oranges have Vitamin C" is a detail underneath it.',
        keyStrategies: [
          'Check whether a detail only proves part of the paragraph.',
          'Look for list markers ("First", "Another reason", "For example").',
        ],
        usefulExpressions: [
          { expression: 'For instance, ...', meaning: 'Introduces a supporting example.', example: 'For instance, walking twenty minutes boosts mood.' },
        ],
        examples: [
          { english: 'Main Idea: Libraries offer more than books. Detail: Many lend tools and host job workshops.', usageContext: 'Umbrella vs detail' },
        ],
        passageTitle: 'Why Neighborhood Markets Matter',
        textType: 'Informational paragraph',
        paragraphs: [
          'Weekly open-air markets benefit local towns in several practical ways. First, shoppers buy fresh produce picked the day before rather than shipped across continents. Second, small growers keep a larger share of each dollar spent. Finally, neighbors meet face-to-face each Saturday morning, strengthening community trust.',
        ],
        guidedInstruction: 'Separate the one umbrella sentence from the three supporting reasons.',
        guidedPrompt: 'What is the main idea, and what three details prove it?',
        guidedModel: 'Main idea: Weekly markets benefit local towns practically. Details: 1) fresher produce, 2) growers keep more income, 3) stronger community trust.',
        commonMistakes: [
          { incorrect: 'Choosing "shoppers buy fresh produce" as the whole main idea', correct: 'Notice it covers only benefit #1 ("First...").', why: 'A true main idea covers ALL listed points.' },
        ],
      },
      Intermediate: {
        focus: 'Finding implied or second-sentence main ideas after a hook.',
        explanation: 'Sometimes writers begin with a quick question or counter-fact ("Many assume X...") and put the REAL main idea in sentence 2 or 3. Always look for the pivot ("In reality...", "Actually...").',
        keyStrategies: [
          'Notice when sentence 1 is just a warm-up hook.',
          'Label supporting points: Is this a reason, contrast, or statistic?',
        ],
        usefulExpressions: [
          { expression: 'Contrary to popular belief...', meaning: 'Sentence 1 myth is about to be overturned by the real main idea.', example: 'Contrary to popular belief, bilingual children do not suffer speech confusion.' },
        ],
        examples: [
          { english: 'Most people blame bad memory on age. Yet focus habits play a larger role.', usageContext: 'Main idea in sentence 2' },
        ],
        passageTitle: 'Bicycles Are Older Than Cars—And Faster in Rush Hour',
        textType: 'Informational article',
        paragraphs: [
          'Commuters stuck in bumper-to-bumper traffic often picture cars as the fastest way across any modern city. In dense downtown districts, however, electric-assist bicycles routinely beat automobiles door-to-door on trips under five kilometers. Cyclists bypass parking hunts, skip left-turn bottlenecks, and maintain predictable twenty-minute travel times even during rain delays.',
        ],
        guidedInstruction: 'Identify why sentence 1 is NOT the main idea.',
        guidedPrompt: 'Which sentence states the paragraph’s true main idea, and what details support it?',
        guidedModel: 'Sentence 2 is the main idea (e-bikes beat cars door-to-door under 5 km downtown); details are skipping parking hunts, bottlenecks, and predictable timing.',
        commonMistakes: [
          { incorrect: 'Automatically copying sentence 1 without reading sentence 2', correct: 'Check for "however" in sentence 2.', why: 'Counter-opinion hooks sit in sentence 1 to set up contrast.' },
        ],
      },
      Advanced: {
        focus: 'Mapping evidence hierarchy across multi-paragraph arguments.',
        explanation: 'At C1 level, paragraphs serve specific logical functions: presenting an anomaly, evaluating study methodology, or qualifying a claim. Ask what role a given example plays—why did the author include it right there?',
        keyStrategies: [
          'Distinguish primary causal claims from secondary caveats.',
          'Note "Why does the author mention X?" question patterns.',
        ],
        usefulExpressions: [
          { expression: 'Case in point: ...', meaning: 'Introducing concrete evidence for an abstract claim.', example: 'Public fountains reduce plastic bottles—Rome’s network is a case in point.' },
        ],
        examples: [
          { english: 'The Vienna study is cited not to prove perfection, but to illustrate scalability.', usageContext: 'Function of supporting evidence' },
        ],
        passageTitle: 'Reusing Rainwater in Dense Cities',
        textType: 'Academic policy text',
        paragraphs: [
          'Stormwater drains in older cities fail not because annual rainfall increased dramatically, but because asphalt pavements block soil absorption. When intense storms hit, unabsorbed runoff overwhelms century-old pipes within minutes.',
          'Sponge-city pilots—combining permeable brick sidewalks, sunken courtyard gardens, and rooftop cisterns—illustrate how modest surface changes delay peak runoff by up to four hours. While no single park prevents rare extreme floods alone, networks of distributed absorption zones dramatically lower repair bills.',
        ],
        guidedInstruction: 'Separate the core causal claim in P1 from the qualified solution in P2.',
        guidedPrompt: 'Why does P2 mention brick sidewalks and rooftop cisterns, and what limit does the author acknowledge?',
        guidedModel: 'They illustrate how distributed surface changes delay runoff by up to 4 hours; the author acknowledges no single park prevents extreme floods alone.',
        commonMistakes: [
          { incorrect: 'Overstating the solution ("prevents all floods completely")', correct: 'Notice qualifying phrases ("dramatically lower", "while no single park...").', why: 'Academic texts support qualified claims rather than extreme generalizations.' },
        ],
      },
    },
    exercises: [
      {
        id: 'read_t07_ex1',
        type: 'multiple_choice',
        prompt: 'In the downtown commuting paragraph, why does the author mention "skipping parking hunts"?',
        options: [
          'To teach people how to parallel park',
          'As a supporting detail explaining why e-bikes beat cars on short city trips',
          'To argue parking garages should close',
          'Because bicycles require parking meters',
        ],
        correctAnswer: 'As a supporting detail explaining why e-bikes beat cars on short city trips',
        hint: 'Check what claim sentence 2 makes right before that list.',
        explanation: 'Skipping parking hunts is concrete evidence supporting the main claim that e-bikes are faster door-to-door under 5 km.',
      },
      {
        id: 'read_t07_ex2',
        type: 'multiple_choice',
        prompt: 'In "Why Neighborhood Markets Matter", which sentence is the umbrella main idea?',
        options: [
          '"Shoppers buy fresh produce picked the day before."',
          '"Weekly open-air markets benefit local towns in several practical ways."',
          '"Neighbors meet face-to-face each Saturday morning."',
          '"Small growers sell tomatoes on Saturday."',
        ],
        correctAnswer: '"Weekly open-air markets benefit local towns in several practical ways."',
        hint: 'Look for the broad statement that covers all three benefits listed afterward.',
        explanation: 'It covers fresh food, grower income, and community trust underneath one umbrella.',
      },
    ],
    quiz: [
      {
        id: 'read_t07_q1',
        question: 'How can you tell a main idea apart from a supporting detail?',
        options: [
          'The main idea is always the shortest sentence.',
          'The main idea covers the whole paragraph, while supporting details give specific reasons, facts, or examples.',
          'Supporting details never contain numbers.',
          'Main ideas never contain verbs.',
        ],
        correctIndex: 1,
        explanation: 'Main ideas act as the umbrella statement covering the paragraph’s supporting examples and evidence.',
      },
      {
        id: 'read_t07_q2',
        question: 'When sentence 1 states a common myth ("Many people assume...") followed by "However,..." in sentence 2, where is the paragraph’s real main idea?',
        options: [
          'In sentence 1 only',
          'In sentence 2 after the contrast pivot',
          'Missing from the paragraph completely',
          'Inside the final prepositional phrase only',
        ],
        correctIndex: 1,
        explanation: 'Authors often open with a popular myth purely to contrast it with their real claim in sentence 2.',
      },
    ],
    summary: 'Look past warm-up hooks to find the umbrella claim, and check how every example, fact, or statistic supports it.',
  },
  {
    topicId: 'en_reading_t08',
    title: 'Reading opinion and informational texts',
    introduction:
      'News columns, editorials, reviews, and analytical reports mix verifiable facts with personal opinions, persuasive language, and subtle writer bias. Reading critically lets you spot the difference cleanly.',
    objectives: [
      'Separate objective, checkable facts from subjective opinions and predictions.',
      'Detect writer tone (neutral, skeptical, enthusiastic, urgent, balanced).',
      'Spot hedging vs exaggerated persuasive adjectives.',
    ],
    relatedGrammarTopicIds: ['en_gram_m20_t04', 'en_gram_m20_t10'],
    keyVocabulary: [
      { word: 'objective', partOfSpeech: 'adjective', pronunciationGuide: '/əbˈdʒek.tɪv/', meaning: 'Based on measurable facts rather than personal feelings.', example: 'An objective report presents figures from both sides.' },
      { word: 'bias', partOfSpeech: 'noun', pronunciationGuide: '/ˈbaɪ.əs/', meaning: 'An unfair or one-sided preference for or against an idea.', example: 'Emotional adjectives can reveal hidden bias in an article.' },
      { word: 'cautious', partOfSpeech: 'adjective', pronunciationGuide: '/ˈkɔː.ʃəs/', meaning: 'Careful not to make exaggerated claims without strong proof.', example: 'Scientists take a cautious tone using words like "suggests" and "may".' },
    ],
    levels: {
      Beginner: {
        focus: 'Tell simple checkable facts apart from personal likes, judgments, and opinions.',
        explanation: 'A **fact** can be checked and proved true or false ("The train takes 40 minutes", "Open Monday to Friday"). An **opinion** reflects personal taste or value words ("It is boring", "The best route", "Should be free").',
        keyStrategies: [
          'Watch for feeling/judgment adjectives: amazing, terrible, unfair, best, pointless.',
          'Notice opinion verbs: think, believe, feel, should, ought to.',
        ],
        usefulExpressions: [
          { expression: 'In my view, public parks deserve more funding.', meaning: 'Explicit opinion marker.', example: 'In my view, evening buses should run every fifteen minutes.' },
        ],
        examples: [
          { english: 'Fact: The café opened in 2021. Opinion: It serves the coziest coffee downtown.', usageContext: 'Fact vs Opinion contrast' },
        ],
        passageTitle: 'Review: Westside Community Library Renovation',
        textType: 'Local review',
        paragraphs: [
          'Westside Library reopened on May 2 after a four-month renovation that added 120 study seats and bright rooftop windows. Free Wi-Fi now reaches every floor.',
          'While the study hall feels genuinely inspiring, the new self-checkout screens seem unnecessarily confusing for older visitors. Hopefully the staff will post larger printed guides near the main desk soon.',
        ],
        guidedInstruction: 'Sort two pure facts from two reviewer opinions.',
        guidedPrompt: 'List two verifiable facts and two personal opinions from the review.',
        guidedModel: 'Facts: reopened May 2 after 4-month renovation, added 120 seats and rooftop windows. Opinions: study hall is "genuinely inspiring"; screens are "unnecessarily confusing".',
        commonMistakes: [
          { incorrect: 'Treating "unnecessarily confusing" as an objective measurement', correct: 'Notice evaluative adverbs ("genuinely", "unnecessarily") signal opinion.', why: 'Value judgments vary from reader to reader.' },
        ],
      },
      Intermediate: {
        focus: 'Recognizing persuasive columns vs neutral informational reporting.',
        explanation: 'Informational texts report evidence neutrally and mention limits. Opinion editorials use modal recommendations ("must", "cannot afford to"), rhetorical questions, and strong adjectives to persuade you.',
        keyStrategies: [
          'Ask: Who benefits or whom does the writer blame?',
          'Notice whether counterarguments are discussed fairly or dismissed abruptly.',
        ],
        usefulExpressions: [
          { expression: 'While proponents argue..., critics warn...', meaning: 'Balanced informational framing.', example: 'While proponents cite speed, critics warn about maintenance costs.' },
        ],
        examples: [
          { english: 'Rhetorical question: "Can a growing town really afford to ignore safe bike lanes?" → strong persuasive stance.', usageContext: 'Opinion signal' },
        ],
        passageTitle: 'Editorial vs Report: Pedestrian Sundays',
        textType: 'Opinion column excerpt',
        paragraphs: [
          'Every summer, closing three central avenues on Sunday mornings allows families to walk safely and boosts café patios—last July’s trial drew 14,000 visitors across four weekends. Yet a handful of vocal critics still insist traffic diversions inconvenience drivers.',
          'Frankly, prioritizing thirty minutes of car storage over lively, healthy streets is shortsighted. City council should make Pedestrian Sundays permanent across all warm months rather than timidly running one-year pilots.',
        ],
        guidedInstruction: 'Spot one cited fact and three persuasive opinion signals.',
        guidedPrompt: 'What statistic is cited, and which words show the writer’s strong persuasive bias?',
        guidedModel: 'Statistic: 14,000 visitors across four July weekends. Persuasive signals: "a handful of vocal critics", "Frankly", "shortsighted", "should make... permanent", "timidly".',
        commonMistakes: [
          { incorrect: 'Calling the whole passage neutral informational reporting', correct: 'Spot loaded adjectives ("shortsighted", "timidly") and "should" recommendations.', why: 'Columnists blend one real statistic into an emotional argument.' },
        ],
      },
      Advanced: {
        focus: 'Detecting hedged academic claims, subtle framing, and selective evidence.',
        explanation: 'At advanced levels, persuasive bias is rarely loud. Writers frame issues quietly—highlighting one metric while burying trade-offs, or using hedging ("appears to indicate") vs absolute assertions ("proves beyond doubt").',
        keyStrategies: [
          'Track hedging precision: "may correlate with" ≠ "causes".',
          'Ask what comparison group or baseline is missing from a bold statistic.',
        ],
        usefulExpressions: [
          { expression: 'Correlation does not automatically establish causation.', meaning: 'Critical reading check on data.', example: 'Higher tablet use alongside higher grades may reflect school funding rather than tablets alone.' },
        ],
        examples: [
          { english: 'Notice how framing changes tone: "an ambitious investment" vs "a costly gamble".', usageContext: 'Word-choice framing' },
        ],
        passageTitle: 'Evaluating Smart-Meter Energy Programs',
        textType: 'Policy analysis',
        paragraphs: [
          'Utility providers frequently advertise smart thermostats as effortless ways to slash household bills by 15%, citing enthusiastic survey responses from early adopters. Yet independent audits comparing similar neighborhoods reveal more modest savings—typically 4% to 6%—once weather swings and household size are controlled.',
          'Early adopters were already energy-conscious before installation, meaning marketing brochures risk overstating gains for average households unless behavioral support accompanies hardware.',
        ],
        guidedInstruction: 'Identify why the 15% figure overstates typical results.',
        guidedPrompt: 'What flaw in the utility survey does the policy analyst expose?',
        guidedModel: 'Early adopters were already energy-conscious and the audit wasn’t controlled for weather/household size; controlled savings are 4%–6%, not 15%.',
        commonMistakes: [
          { incorrect: 'Accepting headline percentages without checking comparison controls', correct: 'Verify WHO was measured and against what baseline.', why: 'Critical readers inspect methodology before accepting conclusions.' },
        ],
      },
    },
    exercises: [
      {
        id: 'read_t08_ex1',
        type: 'multiple_choice',
        prompt: 'Which sentence is a verifiable FACT rather than an opinion?',
        options: [
          'The renovated reading room is the finest space in the city.',
          'The checkout screens are frustrating for everyone.',
          'The library added 120 study seats and reopened on May 2.',
          'Town councils ought to double weekend funding.',
        ],
        correctAnswer: 'The library added 120 study seats and reopened on May 2.',
        hint: 'Check which statement can be verified objectively.',
        explanation: 'Seat counts and opening dates are checkable facts; "finest", "frustrating", and "ought to" express judgments.',
      },
      {
        id: 'read_t08_ex2',
        type: 'multiple_choice',
        prompt: 'In the Pedestrian Sundays column, which word reveals strong writer judgment rather than neutral fact?',
        options: ['14,000 visitors', 'July', 'shortsighted', 'Sundays'],
        correctAnswer: 'shortsighted',
        hint: 'Look for a negative evaluative adjective.',
        explanation: '"Shortsighted" expresses the columnist’s personal judgment against critics.',
      },
    ],
    quiz: [
      {
        id: 'read_t08_q1',
        question: 'In critical reading, why do analysts use hedging words like "appears to suggest" or "typically"?',
        options: [
          'To fill space',
          'To avoid overstating claims beyond what evidence supports',
          'Because they forgot the topic',
          'To make casual jokes',
        ],
        correctIndex: 1,
        explanation: 'Hedging shows precision and keeps conclusions honest to the strength of the evidence.',
      },
      {
        id: 'read_t08_q2',
        question: 'What is a reliable test to separate a fact from an opinion in a review or article?',
        options: [
          'Check whether it contains adjectives like "best", "unfair", or "ought to" that cannot be measured objectively.',
          'Check whether the sentence has a comma.',
          'Longer sentences are always facts.',
          'Every sentence with a percentage guarantees zero framing bias.',
        ],
        correctIndex: 0,
        explanation: 'Value judgments and "should" recommendations vary by reader and cannot be verified like dates or measurements.',
      },
    ],
    summary: 'Read critically by separating verifiable evidence from value adjectives, hedged claims, and selective framing.',
  },
  {
    topicId: 'en_reading_t09',
    title: 'Summarizing what you read',
    introduction:
      'Summarizing proves true reading mastery: instead of repeating sentences word-for-word, you filter out minor fluff and express the author’s core ideas cleanly in your own clear English.',
    objectives: [
      'Select only essential points (Topic + Central Argument + Core Takeaway).',
      'Paraphrase ideas accurately in fewer words without twisting meaning.',
      'Leave out personal opinions and minor illustrative statistics unless crucial.',
    ],
    relatedGrammarTopicIds: ['en_gram_m11_t15', 'en_gram_m20_t09'],
    keyVocabulary: [
      { word: 'condense', partOfSpeech: 'verb', pronunciationGuide: '/kənˈdens/', meaning: 'Make information shorter while preserving the essential meaning.', example: 'Condense the three-page report into five bullet points.' },
      { word: 'omit', partOfSpeech: 'verb', pronunciationGuide: '/oʊˈmɪt/', meaning: 'Leave something out intentionally.', example: 'Omit minor dates and personal quotes from a short summary.' },
      { word: 'faithful', partOfSpeech: 'adjective', pronunciationGuide: '/ˈfeɪθ.fəl/', meaning: 'Accurate to the original writer’s meaning without inventing claims.', example: 'A good summary stays faithful to the text without adding your own opinion.' },
    ],
    levels: {
      Beginner: {
        focus: 'Turn a short paragraph into one clear 15–20 word summary sentence.',
        explanation: 'Use the **Who/What + Did/Shows What + Why/Result** formula. Cut lists of three or four small examples down to one group word (e.g., "apples, pears, and bananas" → "fruit").',
        keyStrategies: [
          'Never copy whole sentences word-for-word.',
          'Do not start with "I think..."—report what the text says.',
        ],
        usefulExpressions: [
          { expression: 'The passage explains how...', meaning: 'Clean opening stem for any summary.', example: 'The passage explains how small daily habits build vocabulary.' },
        ],
        examples: [
          { english: 'Original (35w) → Summary (14w): "Community bike workshops cut repair costs and encourage more residents to commute safely."', usageContext: 'Clean Beginner condensation' },
        ],
        passageTitle: 'Sleep Screens & Evening Routine',
        textType: 'Short health tip',
        paragraphs: [
          'Bright blue light from phones and tablets late at night signals the brain that it is still daytime, delaying natural sleep hormones. Keeping chargers outside the bedroom and reading a paper book for fifteen minutes helps many adults fall asleep faster and wake up feeling clearer.',
        ],
        guidedInstruction: 'Summarize the paragraph in under 22 words using your own words.',
        guidedPrompt: 'What is the core cause and practical recommendation?',
        guidedModel: 'Late-night phone light disrupts sleep signals, so leaving devices outside the bedroom and reading paper books helps people sleep better.',
        commonMistakes: [
          { incorrect: 'Adding "And I hate reading books at night!"', correct: 'Keep summaries neutral and faithful to the original text.', why: 'Summaries report the author’s points, not your personal reaction.' },
        ],
      },
      Intermediate: {
        focus: 'Combining two or three paragraphs into a 2-sentence balanced summary.',
        explanation: 'Use the **Chunk & Combine** method: label each paragraph with 4 words (P1: Problem; P2: Trial; P3: Result), then connect those labels with linking words ("Although", "To address this", "Consequently").',
        keyStrategies: [
          'Group sub-details under general category nouns.',
          'Keep proportions balanced—do not spend 80% of your summary on paragraph 1.',
        ],
        usefulExpressions: [
          { expression: 'While early costs slowed adoption, long-term savings proved substantial.', meaning: 'Balancing two paragraphs cleanly.', example: 'While setup took six months, team productivity rose noticeably afterward.' },
        ],
        examples: [
          { english: 'P1 problem + P2 solution + P3 outcome = 2 clean sentences.', usageContext: 'Multi-paragraph summary flow' },
        ],
        passageTitle: 'Packaging-Free Neighborhood Grocery Stores',
        textType: 'Business profile',
        paragraphs: [
          'Supermarkets wrap thousands of everyday foods in single-use plastic trays that quickly fill household bins. Zero-waste shops tackle this problem by letting customers weigh grains, spices, and soaps directly into reusable glass jars brought from home.',
          'Although weighing jars takes slightly longer at checkout, loyal shoppers praise the fresher spices and lower food waste—because they can buy exact recipe amounts rather than oversized pre-packed bags.',
        ],
        guidedInstruction: 'Combine Problem, How It Works, Trade-off, and Benefit into 2 sentences.',
        guidedPrompt: 'Draft a concise 2-sentence summary.',
        guidedModel: 'Zero-waste grocery shops reduce single-use plastic by letting shoppers fill reusable jars with exact quantities. Despite slower checkouts, customers appreciate fresher goods and reduced food waste.',
        commonMistakes: [
          { incorrect: 'Listing "grains, spices, soaps, plastic trays" word-for-word', correct: 'Group under "everyday groceries" and "single-use plastic".', why: 'Effective summaries generalize concrete lists.' },
        ],
      },
      Advanced: {
        focus: 'Synthesizing nuanced arguments, counterclaims, and conditions accurately.',
        explanation: 'At C1–C2 level (and in academic or PTE/IELTS summaries), precision means preserving qualifications ("primarily", "only under X conditions") so your condensed sentence never exaggerates the original author.',
        keyStrategies: [
          'Keep attribution neutral ("The article contends...", "Evidence suggests...").',
          'Verify zero distortion—check every quantifier ("many", "some", "rarely") matches the source.',
        ],
        usefulExpressions: [
          { expression: 'Ultimately, the writer argues that X succeeds only when paired with Y.', meaning: 'Preserving conditions inside one sharp sentence.', example: 'Ultimately, remote policies succeed only when paired with clear communication norms.' },
        ],
        examples: [
          { english: 'Keep "many" as "many", never inflate it into "all" inside your summary.', usageContext: 'Precision faithfulness check' },
        ],
        passageTitle: 'Why Urban Tree Planting Alone Falls Short',
        textType: 'Environmental briefing',
        paragraphs: [
          'City campaigns celebrating "one million new trees" generate enthusiastic headlines, yet follow-up audits frequently find up to 35% of saplings die within three years because tiny street pits trap dry compacted soil and road salt.',
          'Arborists contend that planting fewer saplings in wider, connected soil trenches with shared irrigation budgets delivers far greater shade canopy per taxpayer dollar than headline-driven planting blitzes.',
        ],
        guidedInstruction: 'Condense the critique and solution into one accurate 30-word sentence.',
        guidedPrompt: 'Synthesize both paragraphs without exaggerating or dropping the arborists’ condition.',
        guidedModel: 'Arborists argue that funding fewer trees with wider soil trenches and ongoing watering produces healthier urban canopy than high-volume planting campaigns plagued by high sapling loss.',
        commonMistakes: [
          { incorrect: 'Writing "Arborists say cities should stop planting trees"', correct: 'Preserve the nuance: plant FEWER trees with BETTER soil trenches and irrigation.', why: 'Dropping conditions reverses the author’s real recommendation.' },
        ],
      },
    },
    exercises: [
      {
        id: 'read_t09_ex1',
        type: 'multiple_choice',
        prompt: 'Which is the best summary rule when reading a list like "carrots, spinach, broccoli, and peppers"?',
        options: [
          'Copy all four vegetables into a one-sentence summary.',
          'Replace the specific list with a category word like "fresh vegetables".',
          'Add two extra vegetables you enjoy.',
          'Delete the whole sentence topic.',
        ],
        correctAnswer: 'Replace the specific list with a category word like "fresh vegetables".',
        hint: 'Good summaries condense examples into categories.',
        explanation: 'Replacing narrow examples with clear umbrella terms keeps summaries concise and readable.',
      },
      {
        id: 'read_t09_ex2',
        type: 'fill_in_blank',
        prompt: 'A strong summary stays _____ to the original writer’s meaning without inserting new opinions.',
        correctAnswer: 'faithful',
        acceptableAnswers: ['faithful'],
        hint: 'Adjective in key vocabulary #3 above.',
        explanation: 'Being "faithful" to a source text means representing its arguments and conditions accurately.',
      },
    ],
    quiz: [
      {
        id: 'read_t09_q1',
        question: 'Which feature does NOT belong in an objective summary of an article?',
        options: [
          'The author’s main claim',
          'Your personal opinion ("I totally disagree with the author")',
          'Key conclusions condensed in your own words',
          'Neutral reporting verbs like "explains" or "argues"',
        ],
        correctIndex: 1,
        explanation: 'A summary accurately represents the source text without inserting personal reactions.',
      },
      {
        id: 'read_t09_q2',
        question: 'If an article says "Many commuters switched when buses were reliable," how would changing "many" to "all" affect your summary?',
        options: [
          'It improves accuracy.',
          'It distorts the original author’s scope by exaggerating.',
          'Quantifiers do not affect meaning.',
          'It makes the summary shorter without changing meaning.',
        ],
        correctIndex: 1,
        explanation: 'Faithful summaries keep quantifiers and conditions accurate rather than inflating "many" into "all".',
      },
    ],
    summary: 'Condense texts accurately by selecting central claims, generalizing examples, paraphrasing cleanly, and avoiding personal opinions.',
  },
];

export const READING_SKILL_LESSONS: Record<string, AcademySkillLessonContent> = Object.fromEntries(
  READING_SPECS.map(spec => [spec.topicId, buildReadingLesson(spec)])
);
