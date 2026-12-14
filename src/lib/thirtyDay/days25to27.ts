import { ThirtyDayFullDayContent } from '../../types/englishAcademy';

export const THIRTY_DAY_BATCH_25_27: ThirtyDayFullDayContent[] = [
  // =========================================================================
  // DAY 25 — Paragraph & Email Writing
  // =========================================================================
  {
    dayNumber: 25,
    dayId: 'day_25',
    weekLabel: 'Week 4 · Fluency & Confidence',
    weekTheme: 'Paragraph & Email Writing',
    levels: {
      Beginner: {
        level: 'Beginner',
        cefrReference: 'A1-A2',
        title: 'Day 25 · Clear Everyday Paragraphs & Simple Emails',
        subtitle: 'Building one clear idea per paragraph and writing polite, easy-to-read messages',
        introduction:
          'Good writing does not need long, difficult words. Whether you are texting a classmate, emailing your building manager, or writing a short paragraph about your week, clear structure helps people understand you quickly. Today you will learn the 3-step paragraph pattern (topic sentence, supporting details, closing) and a clean layout for polite everyday emails.',
        learningObjectives: [
          'Write a clear topic sentence that tells the reader what your whole paragraph is about.',
          'Add two or three short supporting sentences with examples or reasons using "First", "Also", and "Finally".',
          'Structure a polite everyday email with a clear subject line, greeting, main request, and friendly closing.',
          'Fix common spacing, capitalization, and run-on sentence mistakes before hitting Send.',
        ],
        estimatedMinutes: 22,
        mainExplanation: {
          whatItMeans:
            'A paragraph is a small group of sentences focused on ONE main topic. An everyday email uses short paragraphs so the reader immediately sees why you wrote and what action is needed.',
          whenUsed:
            'Writing short journal entries, replying to neighbors or teachers, asking about an appointment, or sending a polite thank-you note.',
          howItWorks:
            '1) Paragraph formula: Start with a Topic Sentence ("My Saturday mornings are relaxing."). Add 2–3 Detail Sentences ("First, I drink tea by the window. After that, I walk to the market."). Finish with a Closing Sentence ("That calm start helps me enjoy the weekend."). 2) Email formula: Clear Subject ("Question about Tuesday’s class") -> Greeting ("Hi Ms. Ortiz,") -> Reason + Detail -> Polite Closing ("Thank you, / Best regards, Maya").',
          correctVsIncorrect: [
            { incorrect: 'hi teacher i am sick today i cannot come sorry bye', correct: 'Hi Mr. Chen, I am not feeling well today, so I cannot attend class. Thank you for understanding. Best, Omar', why: 'Use capitalization, a greeting, separate sentences, and a polite closing instead of one long lowercase line.' },
            { incorrect: 'My favorite hobby is cooking. My brother plays soccer. Buses arrive at eight.', correct: 'My favorite hobby is cooking. I like trying simple soup recipes on Sunday evenings. Cooking helps me relax after work.', why: 'Keep every sentence in a paragraph focused on the SAME main idea.' },
          ],
          whyMistakesHappen:
            'Many learners write the same way they send quick voice-note texts—without periods, capital letters, or separate lines for greetings and requests.',
          comparisons: [
            {
              relatedConcept: 'Friendly Text vs. Polite Email',
              differenceSummary: 'Texts with close friends can be short and casual, while emails to teachers, landlords, or offices need a subject line, greeting, and sign-off.',
              contrastExampleA: 'Text to a friend: Hey! Still good for coffee at 4?',
              contrastExampleB: 'Email to a coordinator: Subject: Schedule Check for Thursday — Hello Sam, could we confirm our 4:00 p.m. meeting? Best regards, Lin',
            },
          ],
          everydayUsageNotes: [
            'Keep email subject lines short and specific ("Appointment Change — Friday") instead of writing "Hi" or "Question".',
            'Leave one blank line between the greeting, the body paragraph, and the closing so your email looks neat on phone screens.',
          ],
        },
        grammarFocusSummary:
          'Applies Punctuation Basics (M11 T10), Sentence Flow & Capitalization (M11 T13), and Writing Clarity Foundations (M20 T08).',
        grammarRules: [
          {
            ruleTitle: 'Three-Part Paragraph Blueprint',
            pattern: 'Topic Sentence (Main Idea) + 2–3 Supporting Details + Closing Sentence',
            explanation: 'Every sentence inside one paragraph should support the opening topic sentence.',
            examples: ['Topic: Our neighborhood park is wonderful.', 'Detail: Families walk along the shaded path every evening.', 'Closing: It is my favorite place to unwind.'],
          },
          {
            ruleTitle: 'Polite Email Openings & Closings',
            pattern: 'Greeting + Comma ("Hello Priya,") -> Purpose Sentence -> Action/Thanks -> Closing ("Best regards,")',
            explanation: 'Put a comma after the greeting and after your closing phrase, then write your name on the next line.',
            examples: ['Subject: Library Card Renewal', 'Hello Desk Team, / Could you please renew my card? / Thank you, / Daniel'],
          },
        ],
        vocabularyList: [
          { id: 'd25_b_v1', word: 'subject line', partOfSpeech: 'noun', pronunciationGuide: '/ˈsʌbdʒɪkt laɪn/', meaning: 'the short title at the top of an email explaining what it is about', example: 'Always write a clear subject line before sending an email.', collocation: 'clear subject line' },
          { id: 'd25_b_v2', word: 'paragraph', partOfSpeech: 'noun', pronunciationGuide: '/ˈpærəɡræf/', meaning: 'a group of related sentences covering one main idea', example: 'Start a new paragraph when you change to a new topic.', collocation: 'short paragraph' },
          { id: 'd25_b_v3', word: 'greeting', partOfSpeech: 'noun', pronunciationGuide: '/ˈɡriːtɪŋ/', meaning: 'the polite opening words at the start of a letter or email', example: '"Dear Dr. Patel," is a polite email greeting.', collocation: 'warm greeting' },
          { id: 'd25_b_v4', word: 'detail', partOfSpeech: 'noun', pronunciationGuide: '/ˈdiːteɪl/', meaning: 'a small specific fact, reason, or example', example: 'Add one helpful detail so your reader understands your request.', collocation: 'supporting detail' },
          { id: 'd25_b_v5', word: 'confirm', partOfSpeech: 'verb', pronunciationGuide: '/kənˈfɜːrm/', meaning: 'to check and make sure a time, plan, or fact is certain', example: 'I am writing to confirm our appointment on Monday.', collocation: 'confirm a date' },
          { id: 'd25_b_v6', word: 'regards', partOfSpeech: 'noun (plural)', pronunciationGuide: '/rɪˈɡɑːrdz/', meaning: 'friendly good wishes used to close an email', example: '"Best regards," works well for almost every polite email.', collocation: 'best regards' },
        ],
        usefulPhrases: [
          { id: 'd25_b_p1', phrase: 'I am writing to ask about...', meaning: 'Clear opening line stating the purpose of your email', whenToUse: 'Asking about classes, bookings, orders, or schedules', example: 'I am writing to ask about the Saturday painting workshop.' },
          { id: 'd25_b_p2', phrase: 'Thank you for your help.', meaning: 'Warm, polite closing before your sign-off', whenToUse: 'Right before "Best regards," in any helpful request', example: 'Thank you for your help. Best regards, Nadia' },
          { id: 'd25_b_p3', phrase: 'Could you please let me know...?', meaning: 'Kind, natural way to ask for an answer or confirmation', whenToUse: 'When waiting on dates, prices, or availability', example: 'Could you please let me know if room 204 is free tomorrow?' },
        ],
        dialogue: {
          title: 'Checking an Email Draft Together',
          setting: 'Tarek asks his friend Hannah to look over a quick email to his landlord.',
          lines: [
            { speaker: 'Tarek', text: 'Hannah, could you check this short email before I send it to Mr. Brooks?' },
            { speaker: 'Hannah', text: 'Sure! First, your message makes sense, though there is no subject line yet. Let’s add "Kitchen Sink Repair — Apt 3B".' },
            { speaker: 'Tarek', text: 'Oh, smart! That way he knows which apartment it is right away.' },
            { speaker: 'Hannah', text: 'Exactly. Also, break the message into two short paragraphs: first describe the leak, then write when you are home this week.' },
            { speaker: 'Tarek', text: 'Got it! And I’ll finish with "Thank you for your help, Best regards, Tarek." Looks much cleaner!' },
          ],
        },
        speakingActivity: {
          title: 'Read-Aloud Self-Check',
          instruction: 'When you finish writing a paragraph or email, reading it aloud helps you hear missing words and punctuation stops. Read this short email aloud cleanly, pausing naturally at commas and periods.',
          targetPhrase: 'Subject: Cooking Class Next Tuesday. Hello Chef Rosa, I am writing to confirm my spot in Tuesday’s evening class. I will bring my own apron as requested. Could you please let me know what time the doors open? Thank you for your help. Best regards, Sofia.',
          followUpPrompt: 'Say aloud how you would politely open and close an email asking a library about weekend hours.',
          sampleResponse: 'Hello Oak Library Team, I am writing to ask about your Saturday opening hours. Could you please let me know if the study room is open on Sunday afternoon? Thank you very much. Best regards, Karim.',
          pronunciationTip: 'Pause briefly at each period so ideas do not run together.',
        },
        listeningActivity: {
          title: 'Three Quick Tips from a Writing Workshop',
          speakerContext: 'Listen to instructor Mei giving beginner email advice to her adult class.',
          scriptLines: [
            { speaker: 'Mei', text: 'Here are three habits that make your emails clear right away. First, write a specific subject line like "Thursday Dentist Appointment" instead of leaving it blank.' },
            { speaker: 'Mei', text: 'Second, keep your first sentence simple and direct so your reader does not have to guess why you wrote.' },
            { speaker: 'Mei', text: 'Third, check names, dates, and basic punctuation before clicking Send. One extra ten-second look prevents most misunderstandings!' },
          ],
          questions: [
            { id: 'd25_b_l1', focus: 'main_idea', question: 'What is Mei mainly teaching in this clip?', options: ['How to install a new email app', 'Three simple habits to make emails clearer', 'How to write a long novel', 'How to speak faster on the phone'], correctIndex: 1, explanation: 'She introduces three practical habits for clear emails.' },
            { id: 'd25_b_l2', focus: 'detail', question: 'Which subject line example does Mei recommend?', options: ['Hi', 'Urgent!!!', 'Thursday Dentist Appointment', 'No subject needed'], correctIndex: 2, explanation: 'Mei gives "Thursday Dentist Appointment" as a clear, specific subject line.' },
            { id: 'd25_b_l3', focus: 'vocabulary', question: 'What does Mei suggest doing for ten seconds before clicking Send?', options: ['Deleting the greeting', 'Checking names, dates, and basic punctuation', 'Adding twenty emojis', 'Changing the topic'], correctIndex: 1, explanation: 'She advises a quick ten-second check of names, dates, and punctuation.' },
          ],
        },
        readingPassage: {
          title: 'Why Short Paragraphs Work Best',
          textType: 'Practical Writing Guide',
          paragraphs: [
            'Most people read emails and messages on small phone screens while riding the bus or taking a short break. When a reader sees one giant wall of fifteen lines with no breaks, it feels tiring before they even read the first word.',
            'Splitting your writing into neat three- or four-sentence paragraphs makes every message welcoming. Start each paragraph with one main sentence, add two helpful facts, and leave a blank line before your closing. Clear structure shows respect for your reader’s time.',
          ],
        },
        readingQuestions: [
          { id: 'd25_b_r1', focus: 'main_idea', question: 'Why should writers avoid long walls of text?', options: ['Phones cannot display long messages', 'Long unbroken blocks feel tiring to read on small screens', 'Readers only read on Fridays', 'Short paragraphs have no grammar'], correctIndex: 1, explanation: 'Paragraph 1 notes that a giant wall of text feels tiring on small screens.' },
          { id: 'd25_b_r2', focus: 'detail', question: 'How long does the guide suggest making each neat paragraph?', options: ['Three or four sentences', 'Exactly twenty sentences', 'One single word', 'Only questions'], correctIndex: 0, explanation: 'Paragraph 2 suggests neat three- or four-sentence paragraphs.' },
          { id: 'd25_b_r3', focus: 'vocabulary_in_context', question: 'In the passage, what does "shows respect for your reader’s time" mean?', options: ['Makes the reader wait longer', 'Helps the reader understand quickly without extra effort', 'Uses rare dictionary words', 'Hides the main point until the end'], correctIndex: 1, explanation: 'Clear structure lets the reader grasp the message easily and saves time.' },
        ],
        writingActivity: {
          title: 'Write a Short Polite Email',
          activityType: 'email',
          instruction: 'Write a short, polite email (50–75 words) to a local community center asking about an evening English or fitness class. Include a Subject line, greeting, clear purpose sentence, one detail question (day or price), and polite closing.',
          starterTemplate: 'Subject: Question about Evening Class\n\nHello Community Team,\n\nI am writing to ask about...\nCould you please let me know...?\n\nThank you for your help.\nBest regards,\n[Your Name]',
          targetWordCount: '50–75 words',
          checklist: [
            'Included a specific subject line',
            'Started with a polite greeting and comma',
            'Stated the reason clearly in sentence one',
            'Checked periods, capital letters, and sign-off',
          ],
          sampleResponse: 'Subject: Question about Wednesday Yoga Class\n\nHello Oak Center Team,\n\nI am writing to ask about your Wednesday evening yoga class. I would love to join next week as a beginner.\n\nCould you please let me know the monthly fee and whether I need to bring my own mat?\n\nThank you for your help.\nBest regards,\nAmina',
        },
        guidedPractice: [
          { id: 'd25_b_gp1', instruction: 'Write a clear topic sentence for a paragraph about your favorite place in town.', prompt: 'My favorite place to relax in my town...', modelAnswer: 'My favorite place to relax in my town is the quiet riverside park near Maple Street.' },
          { id: 'd25_b_gp2', instruction: 'Turn this blunt note into a polite email request: "Tell me when the store opens."', prompt: 'Hello, ...', modelAnswer: 'Hello, could you please let me know what time your store opens on Saturdays? Thank you!' },
        ],
        interactiveExercises: [
          {
            id: 'd25_b_ex1',
            type: 'multiple_choice',
            prompt: 'Which email subject line is clearest for changing a dentist visit?',
            options: ['Hi there', 'Question', 'Request to Reschedule Friday Appointment', 'Please read now!!!'],
            correctAnswer: 'Request to Reschedule Friday Appointment',
            hint: 'Specific subjects tell the reader the topic before opening.',
            explanation: '"Request to Reschedule Friday Appointment" is concise, polite, and specific.',
          },
          {
            id: 'd25_b_ex2',
            type: 'fill_in_blank',
            prompt: 'Complete the polite opening: "I am writing to ___ about your weekend guitar class."',
            correctAnswer: 'ask',
            acceptableAnswers: ['ask', 'inquire'],
            hint: 'Common 3-letter verb meaning request information.',
            explanation: '"I am writing to ask about..." is clear and natural for everyday emails.',
          },
          {
            id: 'd25_b_ex3',
            type: 'sentence_correction',
            prompt: 'Fix capitalization and punctuation: "hello sam i will arrive at six best regards leo"',
            correctAnswer: 'Hello Sam, I will arrive at six. Best regards, Leo.',
            acceptableAnswers: ['Hello Sam, I will arrive at six. Best regards, Leo.', 'Hello Sam, I will arrive at six. Best regards, Leo'],
            hint: 'Capitalize names/starts and separate the greeting, sentence, and sign-off.',
            explanation: 'Clean capitalization and punctuation separate the greeting, message, and closing.',
          },
          {
            id: 'd25_b_ex4',
            type: 'reorder_words',
            prompt: 'Put the words in order to make a polite email question.',
            correctAnswer: 'Could you please confirm tomorrow morning?',
            hint: 'Start with "Could you please...".',
            explanation: '"Could you please confirm tomorrow morning?" is a courteous, clear question.',
          },
          {
            id: 'd25_b_ex5',
            type: 'matching',
            prompt: 'Match each email part to its best example.',
            matchingPairs: [
              { left: 'Subject line', right: 'Question about Apartment Key' },
              { left: 'Greeting', right: 'Hello Ms. Rivera,' },
              { left: 'Purpose line', right: 'I am writing to check the pickup time.' },
              { left: 'Closing', right: 'Best regards, Tariq' },
            ],
            hint: 'Follow top-to-bottom email layout.',
            explanation: 'Each section plays a distinct job from subject down to sign-off.',
          },
        ],
        dailyQuiz: [
          { id: 'd25_beg_q1', question: 'What is the main job of a topic sentence in a paragraph?', options: ['To say goodbye at the end', 'To introduce the single main idea of the paragraph', 'To list random unrelated facts', 'To replace the email subject line'], correctIndex: 1, explanation: 'A topic sentence tells the reader what the whole paragraph is about.' },
          { id: 'd25_beg_q2', question: 'Which closing is polite and natural for an email to a teacher or office?', options: ['See ya later', 'Best regards,', 'Write back fast', 'Bye buddy'], correctIndex: 1, explanation: '"Best regards," is universally polite and clean.' },
          { id: 'd25_beg_q3', question: 'Which sentence stays on topic after: "Morning walks give me energy."?', options: ['My cousin bought a blue jacket.', 'Fresh air helps me wake up before work.', 'Winter snow falls in January.', 'Pizza is popular everywhere.'], correctIndex: 1, explanation: '"Fresh air helps me wake up before work" directly supports morning walks.' },
          { id: 'd25_beg_q4', question: 'What punctuation normally follows an email greeting like "Hello Maya"?', options: ['A question mark', 'A comma', 'An exclamation triangle', 'No space at all'], correctIndex: 1, explanation: 'Standard greetings take a comma ("Hello Maya,").' },
          { id: 'd25_beg_q5', question: 'Why is leaving a blank line between short paragraphs helpful?', options: ['It makes the text harder to scroll', 'It keeps messages organized and easy to scan', 'It deletes spelling errors automatically', 'It removes the need for periods'], correctIndex: 1, explanation: 'White space makes each part of your message easy to read quickly.' },
        ],
        commonMistakes: [
          { incorrect: 'Subject: Urgent Question Please Reply Today Thanks', correct: 'Subject: Question about Friday Class Registration', why: 'Keep subject lines brief and informative rather than urgent or crowded.' },
          { incorrect: 'Dear Sir, please send me the form.', correct: 'Hello Customer Team,\n\nCould you please send me the registration form? Thank you!', why: 'Avoid overly stiff openings combined with abrupt command verbs; add a polite request and blank line.' },
        ],
        revisionSummary:
          'One clear idea per paragraph (Topic + Details + Closing) and clean email structure (Subject + Greeting + Clear Purpose + Polite Closing) make your everyday writing clear and respected.',
        dailyChallenge: {
          title: 'Send or Draft One Real-Life Clean Message',
          task: 'Draft a real message you need to send this week (to a friend, teacher, coworker, or service) using two clean short paragraphs, a greeting, and a polite sign-off.',
          successTip: 'Read your draft once slowly before finishing to catch missing periods or capital letters.',
        },
        completionCriteria: [
          'Completed vocabulary & useful email phrases',
          'Reviewed reading and listening email habits',
          'Drafted a 50–75 word polite email',
          'Scored at least 4/5 on the Day 25 Daily Quiz',
        ],
      },

      Intermediate: {
        level: 'Intermediate',
        cefrReference: 'B1-B2',
        title: 'Day 25 · Cohesive Paragraphs, Tone & Workplace Emails',
        subtitle: 'Connecting ideas smoothly with linking expressions and matching register from warm to formal',
        introduction:
          'At B1–B2, readers notice not only whether your grammar is correct, but also whether your sentences flow smoothly together and sound appropriately polite. Today focuses on paragraph cohesion—using topic sentences, transitions ("however", "as a result", "for instance"), and clear email register so requests, apologies, and updates achieve quick, positive responses.',
        learningObjectives: [
          'Organize unified paragraphs using the PEEL flow (Point, Evidence/Example, Explanation, Link).',
          'Connect contrasting, causal, and additive ideas smoothly without overusing "and" or "but".',
          'Adjust email tone cleanly between warm-professional colleagues and formal external recipients.',
          'Write concise, actionable emails that highlight dates, questions, and next steps clearly.',
        ],
        estimatedMinutes: 22,
        mainExplanation: {
          whatItMeans:
            'Cohesion is the glue holding a paragraph together through pronouns ("this policy", "these changes") and transition words. Tone (register) ensures an email sounds respectful and natural for the specific reader.',
          whenUsed:
            'Writing workplace updates, customer support emails, cover notes, feedback summaries, or multi-paragraph opinion responses.',
          howItWorks:
            '1) Front-load the action in emails: state why you are writing in line 1 ("I’m writing to confirm Tuesday’s delivery window" rather than burying it at the bottom). 2) Control cohesion inside paragraphs: avoid jumping topics mid-paragraph; use pronouns + connectors ("Therefore,", "On the other hand,"). 3) Soften direct demands into collaborative requests ("Would it be possible to...?", "I’d appreciate it if...").',
          correctVsIncorrect: [
            { incorrect: 'Send me the updated schedule today because I waited three days already.', correct: 'Could you please share the updated schedule when convenient today? Thank you in advance.', why: 'Replacing harsh imperatives and blame with polite modals keeps cooperation smooth.' },
            { incorrect: 'Remote work saves travel time. Also, many cafes sell good coffee. Therefore, trains are busy.', correct: 'Remote work saves commuting time. For instance, employees can use an extra hour for exercise or family breakfast. As a result, many teams report higher morning energy.', why: 'Transitions must connect genuine logical relationships around ONE topic sentence.' },
          ],
          whyMistakesHappen:
            'Direct translation of formal requests can sound commanding ("Inform me soon") or overly dramatic ("I beg your kind help"), while weak transitions create choppy sentence lists.',
          comparisons: [
            {
              relatedConcept: 'Warm-Professional vs. Formal Email Register',
              differenceSummary: 'Warm-professional fits colleagues and familiar contacts; formal suits new clients, HR, or official inquiries.',
              contrastExampleA: 'Warm-Professional: Hi Priya, Thanks for sending the slides! Could we move our check-in to 3:00 p.m.? Best, Alex',
              contrastExampleB: 'Formal: Dear Ms. Kapoor, Thank you for forwarding the presentation. Would it be possible to reschedule our review to 3:00 p.m.? Sincerely, Alex Vance',
            },
          ],
          everydayUsageNotes: [
            'Use bullet points in emails whenever listing two or more dates, items, or action questions so nothing gets missed.',
            'Never use "However" or "Therefore" as a comma splice (*"I was late, however I apologized"*)—use a period or semicolon before them.',
          ],
        },
        grammarFocusSummary:
          'Integrates Punctuation & Semicolons (M11 T10), Sentence Linking & Paragraph Unity (M11 T13), and Tone/Register Control (M20 T08).',
        grammarRules: [
          {
            ruleTitle: 'Comma Rules with Transition Words',
            pattern: 'Sentence 1. However, Sentence 2. | Sentence 1; therefore, Sentence 2.',
            explanation: 'Do not join two full clauses with only a comma before "however", "therefore", or "meanwhile".',
            examples: ['The supplier delayed shipment. Consequently, we adjusted our launch date.', 'We checked the draft; however, two figures still need review.'],
          },
          {
            ruleTitle: 'Action-First Request Framing',
            pattern: 'Context ("Following our call...") + Polite Modal ("Could you please...?" / "Would you mind + -ing?") + Deadline',
            explanation: 'Combining a brief context clue with a specific timeframe makes replies faster and clearer.',
            examples: ['Following Monday’s meeting, could you please share the signed form by Thursday afternoon?'],
          },
        ],
        vocabularyList: [
          { id: 'd25_i_v1', word: 'reschedule', partOfSpeech: 'verb', pronunciationGuide: '/ˌriːˈskedʒuːl/', meaning: 'to change the planned date or time of an event', example: 'Could we reschedule our Thursday call for Friday morning?', collocation: 'reschedule an appointment' },
          { id: 'd25_i_v2', word: 'convenient', partOfSpeech: 'adjective', pronunciationGuide: '/kənˈviːniənt/', meaning: 'fitting easily into someone’s schedule without causing trouble', example: 'Please reply whenever it is convenient for you this week.', collocation: 'mutually convenient time' },
          { id: 'd25_i_v3', word: 'clarify', partOfSpeech: 'verb', pronunciationGuide: '/ˈklærəfaɪ/', meaning: 'to make an unclear detail simpler and easier to understand', example: 'I am writing to clarify the delivery address on order #412.', collocation: 'clarify a detail' },
          { id: 'd25_i_v4', word: 'consequently', partOfSpeech: 'adverb', pronunciationGuide: '/ˈkɒnsɪkwəntli/', meaning: 'as a result of the event just mentioned', example: 'Heavy rain flooded the track; consequently, trains ran slowly.', collocation: 'consequently delayed' },
          { id: 'd25_i_v5', word: 'attach', partOfSpeech: 'verb', pronunciationGuide: '/əˈtætʃ/', meaning: 'to include a document or file inside an email', example: 'Please find the updated invoice attached to this message.', collocation: 'attached file' },
          { id: 'd25_i_v6', word: 'appreciate', partOfSpeech: 'verb', pronunciationGuide: '/əˈpriːʃieɪt/', meaning: 'to value and feel grateful for someone’s help or effort', example: 'I really appreciate your quick response on this.', collocation: 'greatly appreciate' },
        ],
        usefulPhrases: [
          { id: 'd25_i_p1', phrase: 'Just following up on...', meaning: 'Polite reminder about an earlier email or conversation', whenToUse: 'Checking in gently after 2–3 business days without sounding impatient', example: 'Hi Jordan, just following up on the budget notes I sent on Tuesday.' },
          { id: 'd25_i_p2', phrase: 'Please let me know if that works for you.', meaning: 'Collaborative closing when proposing a time or plan', whenToUse: 'Suggesting meetings, calls, or shared deadlines', example: 'I’m free Tuesday at 2:00 p.m.—please let me know if that works for you.' },
          { id: 'd25_i_p3', phrase: 'Apologies for the confusion.', meaning: 'Calm, professional way to own and fix a mix-up', whenToUse: 'Correcting a wrong attachment, date, or misunderstood note', example: 'Apologies for the confusion—I’ve attached the corrected PDF below.' },
        ],
        dialogue: {
          title: 'Polishing a Follow-Up Email',
          setting: 'Colleagues Marco and Denise review a tricky client follow-up message.',
          lines: [
            { speaker: 'Marco', text: 'Denise, I wrote to the design vendor three days ago and still haven’t heard back. Does "Why haven’t you replied yet?" sound too harsh?' },
            { speaker: 'Denise', text: 'Definitely! Readers shut down when they feel accused. Try opening warmly: "I hope your week is going well. Just following up on Monday’s quote request."' },
            { speaker: 'Marco', text: 'Much better. Should I mention that we need the numbers by Friday?' },
            { speaker: 'Denise', text: 'Yes—frame it around shared planning: "If possible, could you share the estimate by Friday noon so we can finalize next week’s schedule?"' },
            { speaker: 'Marco', text: 'Clear, polite, and gives them a real reason for the deadline. Thanks!' },
          ],
        },
        speakingActivity: {
          title: 'Tone Check: Turning Blunt Notes into Polite Messages',
          instruction: 'Say aloud how you would politely deliver these two tricky messages: (1) asking a coworker for an overdue slide deck, and (2) correcting a wrong meeting link you sent earlier.',
          targetPhrase: 'Hi Elena, I hope your morning is going well. Just following up on the client slides—would you be able to send them over by three o’clock today so I can combine our sections? Thanks so much, I really appreciate it!',
          followUpPrompt: 'Speak a two-sentence apology aloud for attaching the wrong file earlier.',
          sampleResponse: 'Hi everyone, apologies for the confusion in my last email—I forgot to attach the updated schedule. I’ve included the right document below; please let me know if you have any trouble opening it.',
          pronunciationTip: 'Keep friendly rising pitch on polite openers like "Just following up..." and steady clarity on dates/times.',
        },
        listeningActivity: {
          title: 'Why Busy Readers Miss Half Your Email',
          speakerContext: 'Listen to communication coach Ben explaining a simple inbox habit.',
          scriptLines: [
            { speaker: 'Ben', text: 'Most workplace delays happen not because people ignore emails, but because important questions get buried inside one long eight-line paragraph.' },
            { speaker: 'Ben', text: 'When you ask two or three separate things, put each item on its own short line or bullet. And put the most important deadline right in your opening paragraph.' },
            { speaker: 'Ben', text: 'Finally, avoid passive-aggressive phrases like "As I said before." Instead, write "Quick recap below so everything is in one place." People reply twice as fast when an email feels helpful.' },
          ],
          questions: [
            { id: 'd25_i_l1', focus: 'main_idea', question: 'According to Ben, why are email questions often missed?', options: ['People never check email', 'Questions are buried inside dense, unbroken paragraphs', 'Bullet points delete text', 'Subject lines are too short'], correctIndex: 1, explanation: 'Ben explains that important questions get hidden inside long paragraphs.' },
            { id: 'd25_i_l2', focus: 'detail', question: 'What phrasing does Ben suggest instead of "As I said before"?', options: ['Read my first email', 'Why did you miss this?', 'Quick recap below so everything is in one place', 'Check your inbox immediately'], correctIndex: 2, explanation: 'He recommends "Quick recap below so everything is in one place."' },
            { id: 'd25_i_l3', focus: 'vocabulary', question: 'Where should the most important deadline go?', options: ['Hidden in the signature', 'Right in your opening paragraph', 'Inside a separate attachment only', 'Nowhere in the email'], correctIndex: 1, explanation: 'Ben advises putting the key deadline right in the opening paragraph.' },
          ],
        },
        readingPassage: {
          title: 'Paragraph Cohesion: The Bridge Between Ideas',
          textType: 'Writing Craft Article',
          paragraphs: [
            'Strong writers guide the reader effortlessly from one sentence to the next so there are no sudden jumps. Notice how an opening claim works like a promise: if a paragraph starts with "Cycling to work reduces both stress and travel costs," every sentence inside that paragraph should explore stress, travel costs, or a concrete example supporting both.',
            'To glue sentences together smoothly without repeating the same nouns, alternate three natural tools: summary nouns ("this habit", "such savings"), clear transition markers ("for example", "in contrast", "as a result"), and consistent tense. When cohesion is strong, even complex ideas feel effortless to read.',
          ],
        },
        readingQuestions: [
          { id: 'd25_i_r1', focus: 'main_idea', question: 'What does a topic sentence act like, according to paragraph 1?', options: ['A random joke', 'A promise guiding every sentence that follows', 'A decorative heading', 'A closing signature'], correctIndex: 1, explanation: 'It states that an opening claim works like a promise for the sentences inside that paragraph.' },
          { id: 'd25_i_r2', focus: 'detail', question: 'Which three tools does paragraph 2 recommend for smooth cohesion?', options: ['All-caps words, emojis, and italics', 'Summary nouns, transition markers, and consistent tense', 'Only one-word sentences', 'Repeating the same noun every line'], correctIndex: 1, explanation: 'Paragraph 2 lists summary nouns, transition markers, and consistent tense.' },
          { id: 'd25_i_r3', focus: 'inference', question: 'Which sentence would break unity in the cycling-to-work paragraph?', options: ['Commuters skip crowded traffic jams.', 'Monthly fuel bills drop noticeably.', 'Last August, my cousin adopted a golden retriever.', 'Fresh morning air boosts daytime focus.'], correctIndex: 2, explanation: 'Adopting a dog is unrelated to stress or travel costs of commuting by bike.' },
        ],
        writingActivity: {
          title: 'Write a Polite Rescheduling & Clarification Email',
          activityType: 'email',
          instruction: 'Write a clear, warm-professional email (95–130 words) to a colleague or instructor explaining why you need to reschedule tomorrow’s meeting, proposing two alternative times, and asking one brief clarification question about materials to prepare.',
          starterTemplate: 'Subject: Rescheduling Tomorrow’s Check-In\n\nHi [Name],\n\nI hope your week is going smoothly. Something unexpected came up tomorrow morning; consequently, would it be possible to move our check-in?\n\nI am available at either of these times:\n- ...\n- ...\n\nAlso, could you clarify...? Thank you for your flexibility!\n\nBest regards,\n[Your Name]',
          targetWordCount: '95–130 words',
          checklist: [
            'Used a specific, informative subject line',
            'Positioned the request clearly in the opening paragraph',
            'Proposed two clear alternatives using easy-to-scan formatting',
            'Used at least one clean transition ("consequently", "however", "also") without comma splices',
          ],
          sampleResponse: 'Subject: Rescheduling Tomorrow’s Project Review\n\nHi Maya,\n\nI hope your week is going well. An urgent client call was just booked during our 10:00 a.m. slot tomorrow; consequently, would it be possible to reschedule our project review?\n\nIf either of these works for you, I am completely free:\n- Thursday afternoon between 2:00 and 4:00 p.m.\n- Friday morning at 9:30 a.m.\n\nIn addition, could you clarify whether I should bring the updated budget sheet or just the timeline summary? Apologies for the short notice, and thank you very much for your flexibility.\n\nBest regards,\nDaniel',
        },
        guidedPractice: [
          { id: 'd25_i_gp1', instruction: 'Rewrite to fix the comma splice: "I checked the attachment, however it was the older version."', prompt: 'I checked the attachment...', modelAnswer: 'I checked the attachment; however, it was the older version.' },
          { id: 'd25_i_gp2', instruction: 'Join these ideas into a unified mini-paragraph with a transition: "Walking meetings boost creativity." + "Sitting all day slows focus."', prompt: 'Sitting all day slows focus...', modelAnswer: 'Sitting at a desk all afternoon often slows creative focus. In contrast, short walking meetings refresh energy and help small teams brainstorm naturally.' },
        ],
        interactiveExercises: [
          {
            id: 'd25_i_ex1',
            type: 'sentence_correction',
            prompt: 'Fix the punctuation error with "however": "The café was crowded, however we found a quiet corner."',
            correctAnswer: 'The café was crowded; however, we found a quiet corner.',
            acceptableAnswers: ['The café was crowded; however, we found a quiet corner.', 'The café was crowded. However, we found a quiet corner.'],
            hint: '"However" cannot join two full sentences with only a comma.',
            explanation: 'Use a period or semicolon before "however", followed by a comma.',
          },
          {
            id: 'd25_i_ex2',
            type: 'fill_in_blank',
            prompt: 'Complete the polite follow-up: "Just ___ up on the schedule I sent earlier this week."',
            correctAnswer: 'following',
            acceptableAnswers: ['following'],
            hint: 'Phrasal verb meaning check back on.',
            explanation: '"Just following up on..." is warm, natural, and never aggressive.',
          },
          {
            id: 'd25_i_ex3',
            type: 'multiple_choice',
            prompt: 'Which closing question is most collaborative when proposing meeting times?',
            options: ['Be there at three.', 'Let me know if either slot works for you.', 'You must confirm right away.', 'Why didn’t you pick a time?'],
            correctAnswer: 'Let me know if either slot works for you.',
            hint: 'Look for polite flexibility.',
            explanation: 'Offering options with "Let me know if either slot works for you" invites easy agreement.',
          },
          {
            id: 'd25_i_ex4',
            type: 'reorder_words',
            prompt: 'Arrange the words into a polished clarification question.',
            correctAnswer: 'Could you please clarify which version we should review?',
            hint: 'Begin with "Could you please clarify...".',
            explanation: '"Could you please clarify which version we should review?" uses embedded question word order cleanly.',
          },
          {
            id: 'd25_i_ex5',
            type: 'matching',
            prompt: 'Match each transition word to its logical role in a paragraph.',
            matchingPairs: [
              { left: 'Consequently,', right: 'Shows result or outcome' },
              { left: 'For instance,', right: 'Introduces a concrete example' },
              { left: 'In contrast,', right: 'Highlights an opposite point' },
              { left: 'In addition,', right: 'Adds a supporting point' },
            ],
            hint: 'Think cause, example, contrast, addition.',
            explanation: 'Picking exact transitions guides readers cleanly through your logic.',
          },
        ],
        dailyQuiz: [
          { id: 'd25_int_q1', question: 'Where should the primary reason for writing appear in a workplace email?', options: ['Buried at the bottom after background history', 'Directly in the opening lines', 'Only inside the signature', 'Omitted completely'], correctIndex: 1, explanation: 'Busy readers respond faster when the main purpose appears right at the start.' },
          { id: 'd25_int_q2', question: 'Which sentence uses "therefore" with correct punctuation?', options: ['Rain fell heavily, therefore we canceled.', 'Rain fell heavily; therefore, we canceled.', 'Rain fell heavily therefore, we canceled.', 'Rain fell heavily; therefore we canceled;'], correctIndex: 1, explanation: 'Use a semicolon (or period) before "therefore" and a comma after it.' },
          { id: 'd25_int_q3', question: 'Which phrase softens a delayed request politely without sounding pushy?', options: ['Reply now as ordered.', 'As I already told you twice,', 'Just following up in case my earlier note was buried—', 'Why are you ignoring my mail?'], correctIndex: 2, explanation: 'A friendly follow-up acknowledges busy schedules without blame.' },
          { id: 'd25_int_q4', question: 'What makes a paragraph "cohesive"?', options: ['Every sentence has thirty words', 'Ideas connect smoothly through one focus, summary nouns, and accurate transitions', 'It changes topics every sentence', 'It avoids pronouns completely'], correctIndex: 1, explanation: 'Cohesion links related ideas logically around a single guiding point.' },
          { id: 'd25_int_q5', question: 'When sending an email with three separate dates or action items, what improves readability most?', options: ['Putting everything in one unspaced block', 'Formatting items as short bullet points', 'Writing in all capital letters', 'Repeating each date four times'], correctIndex: 1, explanation: 'Short bullets prevent readers from overlooking questions or deadlines.' },
        ],
        commonMistakes: [
          { incorrect: 'Please find the attached file, also let me know your view, however take your time.', correct: 'I have attached the file below. Please share your thoughts whenever you have a moment.', why: 'Avoid chaining separate clauses into comma-spliced run-ons.' },
          { incorrect: 'I demand an immediate reply regarding my ticket.', correct: 'Could you please provide an update on ticket #204 when possible? Thank you.', why: '"I demand" sounds confrontational even when urgent; state urgency politely with dates/reference numbers.' },
        ],
        revisionSummary:
          'Strong paragraphs stay loyal to one clear topic sentence and link sentences logically; effective emails front-load the action, format choices cleanly, and match tone to the relationship.',
        dailyChallenge: {
          title: 'Upgrade One Real Paragraph or Email',
          task: 'Take an old 4–5 sentence email or note you wrote recently and rewrite it with a clearer subject line, one cohesive paragraph, and a collaborative closing question.',
          successTip: 'Check every "however", "therefore", and "moreover" to verify it has a period or semicolon before it.',
        },
        completionCriteria: [
          'Mastered comma vs. semicolon transition rules',
          'Practiced polite email tone shifts aloud',
          'Completed the 95–130 word rescheduling email',
          'Scored at least 4/5 on the Day 25 Daily Quiz',
        ],
      },

      Advanced: {
        level: 'Advanced',
        cefrReference: 'C1-C2',
        title: 'Day 25 · Executive Clarity, Cohesion & Nuanced Correspondence',
        subtitle: 'Synthesizing concise paragraphs, managing delicate tone, and writing high-impact messages',
        introduction:
          'At C1–C2, strong writing is rarely measured by ornate vocabulary—it is measured by precision, economy, and diplomatic intelligence. Whether drafting an analytical paragraph, declining a proposal gracefully, or aligning busy stakeholders over email, every word should clarify decisions, preserve goodwill, and move work forward cleanly.',
        learningObjectives: [
          'Craft high-cohesion paragraphs using theme–rheme ("known-to-new") information progression.',
          'Eliminate wordy filler ("in order to facilitate the process of...") in favor of crisp active verbs.',
          'Navigate delicate emails (declining requests, pushing back on timelines, resolving errors) with calm diplomacy.',
          'Edit drafts ruthlessly for parallel structure, scannable layout, and unmistakable next steps.',
        ],
        estimatedMinutes: 22,
        mainExplanation: {
          whatItMeans:
            'Advanced cohesion relies on information flow: each sentence opens with context the reader already recognizes ("theme") and lands on the new point ("rheme"). Diplomatic correspondence balances candor with respect, separating issues from personalities.',
          whenUsed:
            'Writing executive summaries, cross-team proposals, diplomatic declines, sensitive feedback, or concise editorial essays.',
          howItWorks:
            '1) Known-to-New chaining: End sentence A with a key concept; begin sentence B with a concise summary noun ("This bottleneck...", "That trade-off..."). 2) BLUF (Bottom Line Up Front): Open long emails with a 1–2 sentence executive takeaway + explicit decision needed, followed by concise supporting context. 3) Tactful pushback: Acknowledge value -> State realistic constraint -> Offer constructive alternative ("While I appreciate the ambition of Friday’s target, testing requires two more days; could we aim for Tuesday launch instead?").',
          correctVsIncorrect: [
            { incorrect: 'Due to the fact that there was a delay in receiving inputs, it is not possible for us to finalize.', correct: 'Because final inputs arrived today, we will publish the report on Thursday morning.', why: 'Cutting nominalized padding ("due to the fact that...") produces crisp, accountable English.' },
            { incorrect: 'Your timeline makes no sense and we cannot possibly do that.', correct: 'While we share your goal of launching quickly, compressing QA risks reliability. Moving go-live to Wednesday preserves full quality.', why: 'Diplomatic framing defends quality constructively rather than attacking the sender.' },
          ],
          whyMistakesHappen:
            'Advanced learners sometimes over-formalize with Victorian filler ("kindly do the needful", "with reference to the aforementioned") or drop politeness entirely when trying to sound decisive.',
          comparisons: [
            {
              relatedConcept: 'Padded Bureaucratic Style vs. Crisp Executive English',
              differenceSummary: 'Modern professional prose favors concrete subjects and active verbs over passive, noun-heavy phrasing.',
              contrastExampleA: 'Padded: An evaluation of the current onboarding flow is currently being undertaken by our team.',
              contrastExampleB: 'Crisp: Our team is evaluating the onboarding flow and will share recommendations by Friday.',
            },
          ],
          everydayUsageNotes: [
            'Use bold lead-ins sparingly in multi-topic emails ("Decision needed:", "Next steps:") so senior readers grasp the ask in five seconds.',
            'Never send a reactive email while frustrated—draft the facts, remove charged adjectives, and re-read from the recipient’s chair.',
          ],
        },
        grammarFocusSummary:
          'Synthesizes Advanced Punctuation/Colons/Dashes (M11 T10), Discourse Cohesion (M11 T13), and Concise Register Precision (M20 T08).',
        grammarRules: [
          {
            ruleTitle: 'Known-to-New Sentence Chaining ("This + Summary Noun")',
            pattern: 'Clause ending in concept X -> "This [accurate category noun] + verb..."',
            explanation: 'Using a targeted summary noun ("This shift", "Such oversight", "That constraint") avoids ambiguous bare "This is...".',
            examples: ['Customer calls spiked 30% after the update. This surge highlighted two confusing checkout screens.'],
          },
          {
            ruleTitle: 'Concession + Constraint + Alternative Formula',
            pattern: 'While / Although [shared goal], [specific constraint]; [proposed solution].',
            explanation: 'Frames disagreement or delay around shared priorities and immediate solutions.',
            examples: ['While I see the appeal of a single-day rollout, phased testing protects existing users; let’s pilot Group A first.'],
          },
        ],
        vocabularyList: [
          { id: 'd25_a_v1', word: 'concise', partOfSpeech: 'adjective', pronunciationGuide: '/kənˈsaɪs/', meaning: 'giving complete information clearly in few words without padding', example: 'A concise three-sentence summary saves everyone ten minutes.', collocation: 'clear and concise' },
          { id: 'd25_a_v2', word: 'stakeholder', partOfSpeech: 'noun', pronunciationGuide: '/ˈsteɪkhoʊldər/', meaning: 'any person or group affected by or involved in a decision', example: 'Align key stakeholders before announcing the schedule change.', collocation: 'key stakeholders' },
          { id: 'd25_a_v3', word: 'constraint', partOfSpeech: 'noun', pronunciationGuide: '/kənˈstreɪnt/', meaning: 'a practical limit such as time, budget, or staffing', example: 'Given our current staffing constraint, Tuesday is the earliest safe date.', collocation: 'budget constraint' },
          { id: 'd25_a_v4', word: 'diplomatic', partOfSpeech: 'adjective', pronunciationGuide: '/ˌdɪpləˈmætɪk/', meaning: 'handling sensitive topics tactfully without causing unnecessary offense', example: 'Her diplomatic reply resolved the disagreement calmly.', collocation: 'diplomatic phrasing' },
          { id: 'd25_a_v5', word: 'mitigate', partOfSpeech: 'verb', pronunciationGuide: '/ˈmɪtɪɡeɪt/', meaning: 'to reduce the severity or negative impact of a problem', example: 'Early communication helped mitigate frustration around the outage.', collocation: 'mitigate risk' },
          { id: 'd25_a_v6', word: 'alignment', partOfSpeech: 'noun', pronunciationGuide: '/əˈlaɪnmənt/', meaning: 'shared agreement on goals, expectations, and next steps', example: 'I wanted to confirm alignment on priorities before Monday’s kickoff.', collocation: 'confirm alignment' },
        ],
        usefulPhrases: [
          { id: 'd25_a_p1', phrase: 'Bottom line up front:', meaning: 'Signals an immediate one-sentence takeaway before supporting detail', whenToUse: 'Long updates where managers need the core decision immediately', example: 'Bottom line up front: we recommend postponing the launch by 48 hours to complete accessibility checks.' },
          { id: 'd25_a_p2', phrase: 'To keep things moving smoothly, could we...?', meaning: 'Constructive bridge from obstacle to clear action', whenToUse: 'Proposing practical next steps after a delay or disagreement', example: 'To keep things moving smoothly, could we lock the copy by noon Thursday?' },
          { id: 'd25_a_p3', phrase: 'Happy to adjust if priorities shift.', meaning: 'Confident, flexible close on proposals or timelines', whenToUse: 'Giving stakeholders room to weigh in without sounding uncertain', example: 'We will proceed with Option B on Wednesday—happy to adjust if priorities shift.' },
        ],
        dialogue: {
          title: 'Trimming a Wordy Executive Update',
          setting: 'Senior lead Nadia edits an overly stiff draft with her teammate Samir.',
          lines: [
            { speaker: 'Samir', text: 'Nadia, this quarterly email still reads sluggish—I wrote 260 words before even stating what we need approved.' },
            { speaker: 'Nadia', text: 'Easy fix: invert the pyramid. Put the one-sentence decision needed right at the top—say, "Requesting sign-off on Phase 2 budget by Thursday."' },
            { speaker: 'Samir', text: 'Right, then support it with three bullet points on scope, cost, and timeline.' },
            { speaker: 'Nadia', text: 'Exactly. Also swap "due to the fact that vendor pricing increased" for "because vendor rates rose 6%." Half the syllables, twice the clarity.' },
            { speaker: 'Samir', text: 'Done—down to 115 crisp words and completely unmistakable.' },
          ],
        },
        speakingActivity: {
          title: 'Oral Executive Compression',
          instruction: 'Explain a complicated change in under 30 seconds aloud using the BLUF + Concession + Next Step pattern: state the decision first, acknowledge one concern, and name one concrete action.',
          targetPhrase: 'Quick heads-up on Friday’s release: we’re shifting go-live to Monday morning so the billing team can finish live verification. While I know everyone was eager to ship before the weekend, an extra day mitigates customer-support risk. Please flag any urgent blockers before three today.',
          followUpPrompt: 'Verbally decline an extra task politely while offering a constructive alternative.',
          sampleResponse: 'Thanks for thinking of our team for the newsletter redesign. Given our current sprint commitments through Thursday, taking it on this week would stretch quality; however, we could gladly review drafts next Tuesday or suggest two freelancers today.',
          pronunciationTip: 'Deliver numbers, dates, and action verbs slightly slower with firm downward pitch for authority.',
        },
        listeningActivity: {
          title: 'Writing with Precision Under Time Pressure',
          speakerContext: 'Listen to editorial director Maya discussing high-trust written communication.',
          scriptLines: [
            { speaker: 'Maya', text: 'When readers trust a writer, it is rarely because of fancy phrasing. Trust comes from intellectual honesty and frictionless structure.' },
            { speaker: 'Maya', text: 'If there is bad news—a slipped deadline, a cost overrun—put it cleanly in sentence one alongside your mitigation plan. Hiding trouble in paragraph four only erodes credibility.' },
            { speaker: 'Maya', text: 'Equally, respect subtle boundaries: summarize what has been agreed, state clearly who owns what next, and cut every sentence that merely repeats an earlier thought.' },
          ],
          questions: [
            { id: 'd25_a_l1', focus: 'main_idea', question: 'What builds reader trust most according to Maya?', options: ['Rare academic adjectives', 'Intellectual honesty and frictionless structure', 'Burying risks in paragraph four', 'Writing long introductions'], correctIndex: 1, explanation: 'She attributes reader trust to intellectual honesty and clear, frictionless structure.' },
            { id: 'd25_a_l2', focus: 'detail', question: 'Where should bad news like a slipped deadline be placed?', options: ['Omitted from the email', 'Cleanly in sentence one paired with a mitigation plan', 'Inside a tiny footnote', 'Only in a separate meeting next month'], correctIndex: 1, explanation: 'Maya stresses putting bad news transparently in sentence one along with how you will mitigate it.' },
            { id: 'd25_a_l3', focus: 'vocabulary', question: 'What does "erodes credibility" mean in this talk?', options: ['Strengthens authority', 'Gradually weakens people’s trust in you', 'Improves grammar accuracy', 'Speeds up replies'], correctIndex: 1, explanation: 'To erode credibility means to wear down trust.' },
          ],
        },
        readingPassage: {
          title: 'Known-to-New Flow: Why Some Paragraphs Glide',
          textType: 'Editorial Style Essay',
          paragraphs: [
            'Two writers can express identical facts and earn completely different reactions. Often the difference lies in information order rather than vocabulary size. Readers process unfamiliar concepts far more easily when each sentence anchors its opening in shared or previously introduced context—then delivers new analysis at the end of the clause.',
            'Notice the subtle danger of an orphaned pronoun: opening a sentence with bare "This shows..." forces readers to guess which noun from the previous three lines you mean. Pairing "this" with an exact category noun ("This bottleneck...", "Such transparency...") sharpens logic instantly while cutting re-reading time in half.',
          ],
        },
        readingQuestions: [
          { id: 'd25_a_r1', focus: 'main_idea', question: 'What primarily separates smooth analytical prose from choppy prose in the essay?', options: ['Longer sentences', 'Information order anchored from known context to new analysis', 'More exclamation marks', 'Avoiding all transitions'], correctIndex: 1, explanation: 'Paragraph 1 argues that known-to-new information sequencing determines flow.' },
          { id: 'd25_a_r2', focus: 'detail', question: 'How should writers fix an ambiguous "This shows..." sentence opening?', options: ['Delete the period', 'Pair "this" with a specific summary noun like "This bottleneck"', 'Switch to passive voice everywhere', 'Replace it with "It"'], correctIndex: 1, explanation: 'Paragraph 2 advises pairing "this" with an exact category noun.' },
          { id: 'd25_a_r3', focus: 'inference', question: 'Why should new information generally sit near the end of a sentence?', options: ['Readers pay lowest attention at the end', 'End-position naturally highlights emphasis after familiar context sets the stage', 'Grammar rules ban new nouns at the start', 'Spellcheckers prefer it'], correctIndex: 1, explanation: 'Anchoring known context first lets readers absorb the emphasized new point cleanly at the end.' },
        ],
        writingActivity: {
          title: 'Draft a Diplomatic Timeline Pushback Email',
          activityType: 'email',
          instruction: 'Write a concise, diplomatic email (120–160 words) to a partner or stakeholder explaining why a Friday deadline should shift to Tuesday, acknowledging shared goals, identifying one concrete risk, and specifying clear next steps with owner clarity.',
          starterTemplate: 'Subject: Proposal to Shift Rollout from Friday to Tuesday\n\nHi [Name],\n\nBottom line: to ensure zero disruption for users, I recommend moving our rollout from Friday afternoon to Tuesday at 9:00 a.m.\n\nWhile we share the goal of delivering quickly, ...\n\nNext steps for alignment:\n- ...\n- ...\n\nPlease let me know by Wednesday noon if you have any concerns.\n\nBest regards,\n[Your Name]',
          targetWordCount: '120–160 words',
          checklist: [
            'Front-loaded recommendation cleanly in lines 1–2',
            'Used concession + constraint + constructive alternative',
            'Paired "this/such" with concrete summary nouns (no orphaned "This is...")',
            'Eliminated wordy padding in favor of crisp active verbs',
          ],
          sampleResponse: 'Subject: Recommendation to Shift Portal Update to Tuesday\n\nHi Priya,\n\nBottom line: to ensure a seamless experience for returning members, I recommend moving Friday’s portal update to Tuesday at 9:00 a.m.\n\nWhile I fully support delivering these improvements quickly, final payment-testing uncovered two edge cases this morning. Attempting a rushed Friday afternoon release would leave limited support coverage if minor display bugs appear. This two-day buffer allows engineering to verify every fix cleanly and keeps customer disruption near zero.\n\nSuggested next steps:\n- Engineering completes regression checks by Monday at 2:00 p.m.\n- Support shares brief release notes with front-desk staff Monday afternoon.\n\nPlease let me know by Thursday noon if this adjustment aligns with your launch schedule.\n\nBest regards,\nTariq',
        },
        guidedPractice: [
          { id: 'd25_a_gp1', instruction: 'Tighten this padded sentence cleanly: "Due to the fact that we had a shortage of time, a decision was made by us to shorten the agenda."', prompt: 'Because...', modelAnswer: 'Because time was tight, we shortened the agenda.' },
          { id: 'd25_a_gp2', instruction: 'Replace the vague bare "This" opening: "Attendance rose 18% after evening hours started. This proved our assumption."', prompt: 'Attendance rose 18% after evening hours started...', modelAnswer: 'Attendance rose 18% after evening hours started. This uptick confirmed that learners preferred flexible schedules.' },
        ],
        interactiveExercises: [
          {
            id: 'd25_a_ex1',
            type: 'sentence_correction',
            prompt: 'Replace the vague bare pronoun opening with a summary noun: "Three invoices contained duplicate tax lines. This delayed payment." (Use "This oversight")',
            correctAnswer: 'Three invoices contained duplicate tax lines. This oversight delayed payment.',
            acceptableAnswers: ['Three invoices contained duplicate tax lines. This oversight delayed payment.'],
            hint: 'Keep sentence 1 exact and replace "This" with "This oversight".',
            explanation: 'Pairing "This" with "oversight" instantly clarifies what caused the delay.',
          },
          {
            id: 'd25_a_ex2',
            type: 'multiple_choice',
            prompt: 'Which revision removes bureaucratic padding most cleanly without losing meaning?',
            options: [
              'In order to facilitate an improvement in response times, it is advised that staff check queues.',
              'To speed up replies, please check the inbox twice daily.',
              'With reference to response-time enhancement, checking is hereby requested.',
              'It is of high importance that inbox checking be undertaken.',
            ],
            correctAnswer: 'To speed up replies, please check the inbox twice daily.',
            hint: 'Pick active verbs and direct clarity.',
            explanation: 'Concrete action verbs communicate faster and earn higher engagement.',
          },
          {
            id: 'd25_a_ex3',
            type: 'fill_in_blank',
            prompt: 'Complete the risk-reduction collocation: "Extra testing will help ___ potential launch issues."',
            correctAnswer: 'mitigate',
            acceptableAnswers: ['mitigate', 'reduce'],
            hint: 'Formal C1 verb meaning lessen severity.',
            explanation: '"Mitigate potential issues/risks" is crisp, natural professional English.',
          },
          {
            id: 'd25_a_ex4',
            type: 'reorder_words',
            prompt: 'Arrange the words into a concise diplomatic concession.',
            correctAnswer: 'While we appreciate your urgency, quality requires extra testing.',
            hint: 'Start with "While we appreciate...".',
            explanation: 'Acknowledging urgency before stating the quality requirement preserves collaboration.',
          },
          {
            id: 'd25_a_ex5',
            type: 'matching',
            prompt: 'Match each wordy phrase to its crisp executive replacement.',
            matchingPairs: [
              { left: 'due to the fact that', right: 'because' },
              { left: 'at this point in time', right: 'currently / now' },
              { left: 'in order to evaluate', right: 'to evaluate' },
              { left: 'make an adjustment to', right: 'adjust' },
            ],
            hint: 'Cut filler prepositions and heavy noun conversions.',
            explanation: 'Single strong verbs and conjunctions cut clutter without losing politeness.',
          },
        ],
        dailyQuiz: [
          { id: 'd25_adv_q1', question: 'What does the "known-to-new" principle recommend for paragraph flow?', options: ['Start every sentence with a surprise statistic', 'Anchor sentence openings in shared context and place new focus near the end', 'Write only passive sentences', 'Avoid repeating related ideas across sentences'], correctIndex: 1, explanation: 'Known-to-new progression reduces mental friction as readers move through complex arguments.' },
          { id: 'd25_adv_q2', question: 'Which phrasing improves an orphaned bare pronoun like "This caused friction"?', options: ['That caused friction', 'It caused friction', 'This miscommunication caused friction', 'Which caused friction'], correctIndex: 2, explanation: 'A targeted summary noun removes ambiguity immediately.' },
          { id: 'd25_adv_q3', question: 'In sensitive business correspondence, what does "BLUF" mean?', options: ['Burying limits under footnotes', 'Bottom Line Up Front—putting the core decision/takeaway first', 'Bold lettering under footers', 'Brief letters using fragments'], correctIndex: 1, explanation: 'BLUF places the recommendation or required decision in the opening lines.' },
          { id: 'd25_adv_q4', question: 'Which opening handles a missed target most credibly?', options: ['Let’s discuss various factors before mentioning dates.', 'To protect product reliability, we are shifting Friday’s release to Tuesday alongside two weekend checks.', 'Nobody told us testing would take long.', 'See attached long history for details.'], correctIndex: 1, explanation: 'Transparent statement + clear mitigation + exact date builds immediate trust.' },
          { id: 'd25_adv_q5', question: 'Why should writers replace "conduct an analysis of" with "analyze"?', options: ['Because "analyze" is less accurate', 'Active verbs cut nominalized clutter and make responsibility clearer', 'Short verbs omit grammar', 'Formal writing bans single-word verbs'], correctIndex: 1, explanation: 'Trimming heavy verb-noun conversions improves energy, clarity, and conciseness.' },
        ],
        commonMistakes: [
          { incorrect: 'Kindly revert back to me at your earliest convenience regarding the aforementioned.', correct: 'Please let me know by Thursday afternoon if this timeline works for you.', why: 'Dated idioms ("kindly revert back", "aforementioned") feel stiff and vague; use direct modern phrasing with exact dates.' },
          { incorrect: 'Spending fell in Q3. This means we should cut outreach.', correct: 'Spending fell in Q3. This slowdown suggests we should review our outreach timing.', why: 'Clarify "This" with a precise noun ("This slowdown") and avoid leaping without measured tone.' },
        ],
        revisionSummary:
          'High-trust writing pairs known-to-new cohesion with crisp active verbs, front-loaded recommendations, and diplomatic concession-plus-solution framing.',
        dailyChallenge: {
          title: 'The 30% Word-Cut Edit',
          task: 'Take any 150-word paragraph or work email you recently drafted and trim at least 30% of the word count without removing a single core fact or polite cue.',
          successTip: 'Hunt down phrases starting with "in order to", "due to the fact", and "there is/are" first.',
        },
        completionCriteria: [
          'Practiced known-to-new cohesion and summary nouns',
          'Delivered a 30-second oral BLUF explanation',
          'Drafted a diplomatic timeline pushback email',
          'Scored at least 4/5 on the Day 25 Daily Quiz',
        ],
      },
    },
  },

  // =========================================================================
  // DAY 26 — Listening for Meaning & Details
  // =========================================================================
  {
    dayNumber: 26,
    dayId: 'day_26',
    weekLabel: 'Week 4 · Fluency & Confidence',
    weekTheme: 'Listening for Meaning & Details',
    levels: {
      Beginner: {
        level: 'Beginner',
        cefrReference: 'A1-A2',
        title: 'Day 26 · Catching Key Numbers, Names & Main Points',
        subtitle: 'Staying calm when people speak fast and catching the exact details that matter',
        introduction:
          'When listening to real English speakers, you do not need to catch every single word to understand the message! Most learners freeze when they miss one unfamiliar word and then miss the whole next sentence. Today you will practice listening for the big picture first ("What does the speaker want?") and then catching crucial numbers, times, names, and changes.',
        learningObjectives: [
          'Separate the main purpose of a short message from extra background words.',
          'Catch tricky number pairs accurately (13 vs. 30, 15 vs. 50, times, and platform numbers).',
          'Listen for polite correction signals ("Actually,", "Wait—sorry,") that change an earlier detail.',
          'Ask clearly for repetition without panic ("Sorry, could you say the time one more time?").',
        ],
        estimatedMinutes: 22,
        mainExplanation: {
          whatItMeans:
            'Smart listening happens in two steps: first listen for WHY someone is speaking (invitation, instruction, schedule change), then lock onto the key facts (WHO, WHEN, WHERE, HOW MUCH).',
          whenUsed:
            'Train announcements, cafe orders, voicemails from clinics or offices, and daily small talk with friends.',
          howItWorks:
            '1) Watch out for self-corrections: speakers often say one time or price and then fix it ("Let’s meet at six—oh wait, make that six-thirty!"). The SECOND detail is usually the real answer! 2) Listen for stressed "-teen" vs "-ty" sounds: "fif-TEEN" stresses the second beat; "FIF-ty" stresses the first beat. 3) Don’t stop translating a single hard word while the speaker keeps talking.',
          correctVsIncorrect: [
            { incorrect: 'Listener hears "Thursday... wait, actually Friday" -> writes Thursday.', correct: 'Listener hears "actually Friday" -> updates answer to Friday.', why: 'Words like "actually", "sorry", or "make that" signal the final true plan.' },
            { incorrect: 'Stopping mid-sentence to translate one unknown word and missing the time.', correct: 'Letting the hard word pass and listening for "at 4:15" or "Room 12".', why: 'Missing one decorative word rarely stops you from understanding the key fact.' },
          ],
          whyMistakesHappen:
            'Beginners often expect 100% word-for-word understanding, so one fast adjective causes panic and makes them tune out the rest of the sentence.',
          comparisons: [
            {
              relatedConcept: 'Listening for Gist vs. Listening for Specific Detail',
              differenceSummary: 'Gist asks "What is the topic or goal?" while Detail asks "Which time, price, or platform was confirmed?"',
              contrastExampleA: 'Gist: "Is the announcement about canceling a train or moving its platform?"',
              contrastExampleB: 'Detail: "Which platform does the 4:15 train leave from now?"',
            },
          ],
          everydayUsageNotes: [
            'If a caller speaks quickly on the phone, repeat the time or number back: "Got it—so Wednesday at 2:15?" That confirms the fact politely!',
          ],
        },
        grammarFocusSummary:
          'Applies Reported Info Basics (M17 T01), Clarifying Questions (M15 T08), and Spoken Meaning Tracking (M20 T03).',
        grammarRules: [
          {
            ruleTitle: 'Change-of-Plan Signal Words',
            pattern: '"Actually, ..." / "Sorry, I meant ..." / "Make that ..."',
            explanation: 'When you hear these phrases in spoken English, replace the first detail with what comes right after.',
            examples: ['The class starts at seven—sorry, I meant seven-fifteen!', 'Table for three—actually, four, my sister is coming too.'],
          },
          {
            ruleTitle: 'Confirming Spoken Details Naturally',
            pattern: '"So that’s [detail], right?" / "Could you repeat the [noun], please?"',
            explanation: 'Specific confirmation questions work much better than vague "What?"',
            examples: ['Could you repeat the room number, please?', 'So that’s $14.50 total, right?'],
          },
        ],
        vocabularyList: [
          { id: 'd26_b_v1', word: 'announcement', partOfSpeech: 'noun', pronunciationGuide: '/əˈnaʊnsmənt/', meaning: 'a spoken public notice about schedules, delays, or events', example: 'Listen closely to the station announcement about Gate 4.', collocation: 'public announcement' },
          { id: 'd26_b_v2', word: 'actually', partOfSpeech: 'adverb', pronunciationGuide: '/ˈæktʃuəli/', meaning: 'used to gently correct or give the real fact', example: 'It starts at six—oh, actually, six-thirty today.', collocation: 'actually meant' },
          { id: 'd26_b_v3', word: 'platform', partOfSpeech: 'noun', pronunciationGuide: '/ˈplætfɔːrm/', meaning: 'the raised area in a train or subway station where passengers board', example: 'The express train now leaves from Platform 5.', collocation: 'change platforms' },
          { id: 'd26_b_v4', word: 'repeat', partOfSpeech: 'verb', pronunciationGuide: '/rɪˈpiːt/', meaning: 'to say something one more time clearly', example: 'Could you please repeat your last name slowly?', collocation: 'repeat slowly' },
          { id: 'd26_b_v5', word: 'voicemail', partOfSpeech: 'noun', pronunciationGuide: '/ˈvɔɪsmeɪl/', meaning: 'a recorded phone message left when someone cannot answer', example: 'The clinic left a quick voicemail confirming Tuesday’s visit.', collocation: 'leave a voicemail' },
          { id: 'd26_b_v6', word: 'delay', partOfSpeech: 'noun / verb', pronunciationGuide: '/dɪˈleɪ/', meaning: 'when something happens later than originally planned', example: 'There is a fifteen-minute delay on the morning bus.', collocation: 'short delay' },
        ],
        usefulPhrases: [
          { id: 'd26_b_p1', phrase: 'Sorry, could you say that one more time?', meaning: 'Warm, natural way to ask someone to repeat', whenToUse: 'When noisy background or fast speech made a word unclear', example: 'Sorry, could you say that street name one more time?' },
          { id: 'd26_b_p2', phrase: 'Just to check, did you say...?', meaning: 'Polite way to verify numbers, dates, or spellings', whenToUse: 'Phone bookings, deliveries, and appointments', example: 'Just to check, did you say 15 or 50 dollars?' },
          { id: 'd26_b_p3', phrase: 'Make that...', meaning: 'Common spoken phrase when speakers quickly change a number or order', whenToUse: 'Restaurants, scheduling calls, shopping counters', example: 'Two coffees please—actually, make that three!' },
        ],
        dialogue: {
          title: 'Confirming a Clinic Appointment',
          setting: 'Receptionist Clara calls Omar to confirm and update his check-up.',
          lines: [
            { speaker: 'Clara', text: 'Hello Omar, this is Clara from Oak Street Clinic calling about tomorrow’s check-up.' },
            { speaker: 'Omar', text: 'Hi Clara! Yes, I’m down for 10:15, right?' },
            { speaker: 'Clara', text: 'Actually, Dr. Kim had a small delay earlier, so could we make that 10:40 instead? And we’re in Room 14, not Room 40.' },
            { speaker: 'Omar', text: 'Got it—let me repeat that back: 10:40 a.m. in Room 14, one-four. Thanks for letting me know!' },
            { speaker: 'Clara', text: 'Exactly right! See you tomorrow morning, Omar.' },
          ],
        },
        speakingActivity: {
          title: 'Stress Practice: "-teen" vs. "-ty" Numbers',
          instruction: 'Speak these pairs aloud clearly so a listener can hear the stress difference, then read the full confirmation sentence cleanly.',
          targetPhrase: 'Thir-TEEN versus THIR-ty; fif-TEEN versus FIF-ty; nine-TEEN versus NINE-ty. Just to check, did you say Room 15—one-five—at 3:30?',
          followUpPrompt: 'Practice asking a friend aloud to repeat a meeting time and address slowly.',
          sampleResponse: 'Sorry, it’s a bit noisy here—could you say that address one more time? Just to check, did you say 16 Maple Road at 5:30?',
          pronunciationTip: 'Stretch the second syllable slightly on "fif-TEEN" and hit the first beat strongly on "FIF-ty".',
        },
        listeningActivity: {
          title: 'Station Platform Update',
          speakerContext: 'Listen carefully to a short morning train announcement with a correction.',
          scriptLines: [
            { speaker: 'Announcer', text: 'Good morning, passengers! Please note a quick platform change for the 8:15 local train to Greenfield.' },
            { speaker: 'Announcer', text: 'Instead of departing from Platform 3, the 8:15 train will now board on Platform 6 due to track maintenance.' },
            { speaker: 'Announcer', text: 'Wait—apologies, our screen just updated: the train will leave five minutes later at 8:20 from Platform 6. Thank you for your patience!' },
          ],
          questions: [
            { id: 'd26_b_l1', focus: 'main_idea', question: 'What is the main purpose of this announcement?', options: ['To cancel all trains today', 'To share a platform and departure-time update for the Greenfield train', 'To sell train snacks', 'To close the station'], correctIndex: 1, explanation: 'The announcer informs passengers of a platform and departure time change.' },
            { id: 'd26_b_l2', focus: 'detail', question: 'Which platform and time are finally confirmed?', options: ['Platform 3 at 8:15', 'Platform 6 at 8:20', 'Platform 6 at 8:15', 'Platform 5 at 8:30'], correctIndex: 1, explanation: 'The final update confirms 8:20 from Platform 6.' },
            { id: 'd26_b_l3', focus: 'vocabulary', question: 'Why did the platform change?', options: ['Bad coffee', 'Track maintenance', 'Too few tickets sold', 'Rain on the roof'], correctIndex: 1, explanation: 'The announcer mentions "due to track maintenance".' },
          ],
        },
        readingPassage: {
          title: 'How Good Listeners Listen Differently',
          textType: 'Fluency Tip Sheet',
          paragraphs: [
            'Many learners think native speakers catch every single syllable effortlessly. In truth, even fluent listeners miss small words in busy rooms—their brain simply uses context, speaker tone, and key stressed nouns to fill the gaps calmly.',
            'To build this skill, stop translating every word inside your head while audio plays. Instead, ask yourself two quick questions: "What is the main topic?" and "What action or number changed?" Over just a few weeks, your ears begin catching details naturally.',
          ],
        },
        readingQuestions: [
          { id: 'd26_b_r1', focus: 'main_idea', question: 'What do fluent listeners rely on when rooms are noisy?', options: ['Stopping every two seconds', 'Context, tone, and stressed key words', 'Reading subtitles everywhere', 'Guessing without listening'], correctIndex: 1, explanation: 'Paragraph 1 notes they use context, tone, and key stressed nouns.' },
          { id: 'd26_b_r2', focus: 'detail', question: 'What habit slows learners down while audio is playing?', options: ['Taking brief notes', 'Translating every word inside their head', 'Asking polite follow-up questions', 'Listening for numbers'], correctIndex: 1, explanation: 'Paragraph 2 warns against translating word-for-word mid-stream.' },
          { id: 'd26_b_r3', focus: 'inference', question: 'Which listening strategy matches the advice best?', options: ['Quit whenever one unknown word appears', 'Focus on the main goal first, then catch exact times and changes', 'Memorize every preposition silently', 'Never ask speakers to repeat'], correctIndex: 1, explanation: 'Focusing on topic first and specific facts second keeps comprehension steady.' },
        ],
        writingActivity: {
          title: 'Write a Short Voicemail Note',
          activityType: 'paragraph',
          instruction: 'Imagine you just listened to a friend’s voicemail changing tonight’s dinner plan from 6:30 at Sunny Tacos to 7:15 at Harbor Noodles because Sunny Tacos is closed. Write a short summary note (45–65 words) capturing the old plan, the change, and your reply.',
          starterTemplate: 'Marco just left a voicemail about dinner tonight. Originally we planned..., but actually... So our new plan is...',
          targetWordCount: '45–65 words',
          checklist: [
            'Mentioned the original plan vs. the updated time and place',
            'Included the reason clearly',
            'Kept details accurate without extra guessing',
          ],
          sampleResponse: 'Marco just left a voicemail about dinner tonight. Originally we planned to meet at 6:30 at Sunny Tacos, but it is closed for repairs this evening. Actually, our new plan is 7:15 at Harbor Noodles instead. I texted him back to confirm that 7:15 works great for me.',
        },
        guidedPractice: [
          { id: 'd26_b_gp1', instruction: 'What is the final meeting time if someone says: "Let’s meet at two—oh wait, make that two-thirty"?', prompt: 'Final time:', modelAnswer: '2:30 (two-thirty) — "make that" updates the time.' },
          { id: 'd26_b_gp2', instruction: 'Write a polite sentence checking whether you heard 15 or 50.', prompt: 'Just to check,...', modelAnswer: 'Just to check, did you say fifteen or fifty?' },
        ],
        interactiveExercises: [
          {
            id: 'd26_b_ex1',
            type: 'multiple_choice',
            prompt: 'Listen carefully to this spoken line: "Send it to 14 Elm—sorry, I meant 40 Elm Street." Which number is correct?',
            options: ['14', '40', 'Both 14 and 40', '4'],
            correctAnswer: '40',
            hint: '"Sorry, I meant..." signals a correction.',
            explanation: 'The corrected detail after "sorry, I meant" is 40.',
          },
          {
            id: 'd26_b_ex2',
            type: 'fill_in_blank',
            prompt: 'Complete the polite check: "Sorry, could you ___ that room number one more time?"',
            correctAnswer: 'repeat',
            acceptableAnswers: ['repeat', 'say'],
            hint: 'Verb meaning say again.',
            explanation: '"Could you repeat..." asks politely for repetition.',
          },
          {
            id: 'd26_b_ex3',
            type: 'dialogue_completion',
            prompt: 'Speaker: "Your package arrives Tuesday—actually, Wednesday morning." Listener confirms cleanly:',
            options: ['No way!', 'Got it—so Wednesday morning, right?', 'Tuesday is great.', 'Why Tuesday?'],
            correctAnswer: 'Got it—so Wednesday morning, right?',
            hint: 'Confirm the UPDATED day.',
            explanation: 'Repeating the corrected day ensures zero misunderstanding.',
          },
          {
            id: 'd26_b_ex4',
            type: 'reorder_words',
            prompt: 'Put the words in order to ask someone to check a number.',
            correctAnswer: 'Just to check, did you say fifteen?',
            hint: 'Start with "Just to check,...".',
            explanation: '"Just to check, did you say fifteen?" is brief and friendly.',
          },
          {
            id: 'd26_b_ex5',
            type: 'matching',
            prompt: 'Match each spoken signal phrase to what it tells the listener.',
            matchingPairs: [
              { left: 'Actually, make that...', right: 'Update the number or plan you heard earlier' },
              { left: 'Due to maintenance...', right: 'Explains the reason for a change' },
              { left: 'Just to check...', right: 'Listener verifies an important detail' },
              { left: 'Could you speak slowly?', right: 'Polite request when speech is too fast' },
            ],
            hint: 'Think about the speaker’s or listener’s goal.',
            explanation: 'Recognizing spoken cues helps you follow live conversations calmly.',
          },
        ],
        dailyQuiz: [
          { id: 'd26_beg_q1', question: 'If a speaker says "Meet at 5:00—actually, let’s make that 5:30," when should you arrive?', options: ['5:00', '5:30', '4:30', 'Cancel the meeting'], correctIndex: 1, explanation: '"Actually, let’s make that..." replaces the first time with 5:30.' },
          { id: 'd26_beg_q2', question: 'What should you do if you miss one unfamiliar word in a spoken announcement?', options: ['Stop listening immediately', 'Stay calm and focus on the key stressed facts like times and places', 'Guess randomly without checking', 'Leave the room'], correctIndex: 1, explanation: 'Keeping attention on stressed key details helps you catch the full meaning.' },
          { id: 'd26_beg_q3', question: 'Which question asks politely for repetition on the phone?', options: ['Speak better!', 'What?!', 'Sorry, could you say that time one more time?', 'Never mind.'], correctIndex: 2, explanation: 'Specifying what you missed ("that time") gets a faster, clearer answer.' },
          { id: 'd26_beg_q4', question: 'Which word normally gets strong stress on the SECOND syllable?', options: ['THIR-ty', 'FIF-ty', 'fif-TEEN', 'TWEN-ty'], correctIndex: 2, explanation: '"-teen" numbers carry strong stress on "-TEEN" when pronounced clearly.' },
          { id: 'd26_beg_q5', question: 'What is "listening for gist"?', options: ['Memorizing every comma', 'Understanding the speaker’s overall topic and goal', 'Counting syllables', 'Translating word-by-word'], correctIndex: 1, explanation: 'Gist means grasping the big-picture message first.' },
        ],
        commonMistakes: [
          { incorrect: 'Hearing "15" in "fifty dollars" because both start with "fif-".', correct: 'Listen to syllable stress + confirm aloud: "Just to check—five-zero, fifty?"', why: 'Always spell or break digits apart ("one-five" vs. "five-zero") when accuracy matters.' },
          { incorrect: 'Saying blunt "Repeat!" when you didn’t catch a phrase.', correct: '"Sorry, I didn’t quite catch that—could you repeat the last part?"', why: 'Polite requests keep conversations comfortable.' },
        ],
        revisionSummary:
          'Listen in two layers—main purpose first, exact details second—watch for self-corrections ("actually", "make that"), and confirm tricky numbers aloud.',
        dailyChallenge: {
          title: 'Two-Minute Active Listening Drill',
          task: 'Play a short 60-second English clip or weather/news update once for the main topic, then replay it once writing down only numbers, names, and times.',
          successTip: 'Do not pause after the first hard word—let the whole clip finish first.',
        },
        completionCriteria: [
          'Practiced "-teen" vs "-ty" stress aloud',
          'Answered all station announcement listening questions',
          'Completed the voicemail summary paragraph',
          'Scored at least 4/5 on the Day 26 Daily Quiz',
        ],
      },

      Intermediate: {
        level: 'Intermediate',
        cefrReference: 'B1-B2',
        title: 'Day 26 · Following Tone, Intent & Distractors in Speech',
        subtitle: 'Spotting speaker attitude, polite disagreement, and changed details in natural dialogue',
        introduction:
          'Real conversations rarely move in straight lines. Speakers pause, soften answers ("Well, I’d love to, except..."), change their mind mid-sentence, or express doubt through intonation rather than blunt words. Today trains you to catch speaker attitude, track fast factual turns, and recognize common "distractor" traps in announcements and workplace calls.',
        learningObjectives: [
          'Infer speaker attitude (enthusiastic, hesitant, relieved, doubtful) from word choice and tone cues.',
          'Spot spoken "distractors" where an option is mentioned first and then ruled out.',
          'Follow multi-speaker turn-taking when plans shift during a conversation.',
          'Summarize spoken instructions accurately using indirect/reported expressions.',
        ],
        estimatedMinutes: 22,
        mainExplanation: {
          whatItMeans:
            'Intermediate listening goes beyond single nouns: it notices WHY a speaker says something, how certain they sound, and which final decision survives after alternatives are rejected.',
          whenUsed:
            'Team calls, customer conversations, podcasts, voicemails with multiple options, and social planning.',
          howItWorks:
            '1) Distractor radar: In real speech, people compare options before deciding ("We thought about booking Thursday, though Friday morning actually gives everyone time to prep"). Watch for turn markers like "though", "whereas", "unless", and "turned out". 2) Hesitation & soft "no": Phrases like "That sounds interesting, although..." or "I might need to check..." often signal gentle refusal or doubt—listen beyond the polite first three words!',
          correctVsIncorrect: [
            { incorrect: 'Speaker: "I’d love to join Friday, though my train gets in late, so Saturday suits me better." -> Listener thinks they are meeting Friday.', correct: 'Listener catches the contrast marker "though... so" and records Saturday.', why: 'Polite openers ("I’d love to") frequently set up a polite turn with "though / except / however".' },
            { incorrect: 'Treating "Might work" as 100% firm confirmation.', correct: 'Recognizing modal hedging ("might", "probably", "I’ll double-check") means follow-up is still needed.', why: 'Degree of certainty changes what action you take afterward.' },
          ],
          whyMistakesHappen:
            'Learners lock onto the very first familiar word they hear ("Friday!") and mentally check out before the crucial qualifying clause ("...though Saturday suits me better").',
          comparisons: [
            {
              relatedConcept: 'Direct Refusal vs. Hedged Hesitation',
              differenceSummary: 'In English conversation, speakers often cushion disagreement or refusal behind warm opening words before stating the problem.',
              contrastExampleA: 'Firm Yes: "Count me in—Thursday at three works perfectly!"',
              contrastExampleB: 'Soft Hesitation: "Thursday at three sounds great in theory, though I’m a bit worried our audit runs late."',
            },
          ],
          everydayUsageNotes: [
            'Listen carefully to intonation on "Sure...": a quick bright "Sure!" means enthusiastic agreement; a slow flat "Suuuure..." can mean doubt or reluctance.',
          ],
        },
        grammarFocusSummary:
          'Develops Reported Speech Shifts (M17 T01), Clarifying Questions (M15 T08), and Spoken Pragmatics & Hedging (M20 T03).',
        grammarRules: [
          {
            ruleTitle: 'Contrast Markers That Flip the Decision',
            pattern: '[Option A mentioned] + though / however / except / as it turns out + [Option B chosen]',
            explanation: 'Wait until the full turn finishes before locking in a time, place, or decision.',
            examples: ['We planned an outdoor picnic, though the forecast turned rainy, so we moved indoors.'],
          },
          {
            ruleTitle: 'Reporting Spoken Plans Accurately',
            pattern: 'She mentioned (that)... / He asked whether... / They decided to...',
            explanation: 'Use reporting verbs accurately without mixing raw quote punctuation.',
            examples: ['Nora mentioned that Friday was packed, so she asked whether Saturday morning worked.'],
          },
        ],
        vocabularyList: [
          { id: 'd26_i_v1', word: 'hesitant', partOfSpeech: 'adjective', pronunciationGuide: '/ˈhezɪtənt/', meaning: 'unsure or slow to agree because of doubt or concern', example: 'He sounded hesitant when the topic of weekend overtime came up.', collocation: 'sound hesitant' },
          { id: 'd26_i_v2', word: 'rule out', partOfSpeech: 'phrasal verb', pronunciationGuide: '/ruːl aʊt/', meaning: 'to decide that an option is not possible', example: 'Parking issues forced them to rule out the downtown venue.', collocation: 'rule out an option' },
          { id: 'd26_i_v3', word: 'workaround', partOfSpeech: 'noun', pronunciationGuide: '/ˈwɜːrkəraʊnd/', meaning: 'a clever temporary way to solve a practical problem', example: 'Since the projector broke, we used screen-sharing as a workaround.', collocation: 'quick workaround' },
          { id: 'd26_i_v4', word: 'turn out', partOfSpeech: 'phrasal verb', pronunciationGuide: '/tɜːrn aʊt/', meaning: 'to end up happening in a particular way (often unexpectedly)', example: 'It turned out that both teams had booked the same room.', collocation: 'turned out well' },
          { id: 'd26_i_v5', word: 'clarification', partOfSpeech: 'noun', pronunciationGuide: '/ˌklærəfɪˈkeɪʃən/', meaning: 'extra explanation that removes confusion', example: 'Thanks for that clarification—now the timeline makes total sense.', collocation: 'ask for clarification' },
          { id: 'd26_i_v6', word: 'takeaway', partOfSpeech: 'noun', pronunciationGuide: '/ˈteɪkəweɪ/', meaning: 'the most important point or conclusion remembered after a talk', example: 'My main takeaway from the briefing was to test earlier.', collocation: 'key takeaway' },
        ],
        usefulPhrases: [
          { id: 'd26_i_p1', phrase: 'If I’m hearing you right...', meaning: 'Constructive paraphrase check to make sure you understood intent', whenToUse: 'After a long or nuanced explanation in calls or meetings', example: 'If I’m hearing you right, we’re keeping the budget flat and delaying hiring until Q2?' },
          { id: 'd26_i_p2', phrase: 'That works in theory, though...', meaning: 'Polite signal that a practical catch is coming next', whenToUse: 'Noticing speakers hesitate over a suggested plan', example: 'Sharing one van works in theory, though half the team lives south.' },
          { id: 'd26_i_p3', phrase: 'As it turns out...', meaning: 'Introduces a surprising final update or discovered fact', whenToUse: 'Telling stories or summarizing unexpected changes', example: 'As it turns out, the workshop isn’t full after all!' },
        ],
        dialogue: {
          title: 'Choosing a Team Offsite Venue',
          setting: 'Co-workers Sam and Priya narrow down three lunch spots on a call.',
          lines: [
            { speaker: 'Sam', text: 'So for Friday’s team lunch, what about Harbor Grill? Everybody loves seafood.' },
            { speaker: 'Priya', text: 'Harbor Grill has great views, though two interns don’t eat shellfish, and parking there takes twenty minutes.' },
            { speaker: 'Sam', text: 'Good catch—let’s rule out Harbor Grill then. Courtyard Bistro is closer, or should we look at Green Bowl Café?' },
            { speaker: 'Priya', text: 'Courtyard Bistro closes at two on Fridays as it turns out! Green Bowl has bright tables, plenty of options, and is five minutes on foot.' },
            { speaker: 'Sam', text: 'If I’m hearing you right, Green Bowl Café solves both diet and parking. Let’s book noon there!' },
          ],
        },
        speakingActivity: {
          title: 'Paraphrase Confirmation Aloud',
          instruction: 'After hearing someone raise a practical concern, confirm their real point cleanly in your own words without sounding defensive. Speak this confirmation aloud smoothly.',
          targetPhrase: 'If I’m hearing you right, Harbor Grill looks nice on paper, though limited parking and menu restrictions make it stressful for the group—so Green Bowl Café is our smartest bet at noon.',
          followUpPrompt: 'Verbally report Priya’s reason for ruling out Courtyard Bistro using indirect speech.',
          sampleResponse: 'Priya pointed out that Courtyard Bistro closes at two on Fridays, so it wouldn’t give the team enough time for a relaxed lunch.',
          pronunciationTip: 'Pause slightly after introductory clauses ("If I’m hearing you right,") so your summary lands cleanly.',
        },
        listeningActivity: {
          title: 'Podcast Listener Call: Changing Work Commutes',
          speakerContext: 'Listen to host Daniel interviewing commuter Rachel about her daily train routine.',
          scriptLines: [
            { speaker: 'Daniel', text: 'Rachel, listeners tell us you used to drive ninety minutes each way—did switching to the commuter train instantly feel relaxing?' },
            { speaker: 'Rachel', text: 'Honest answer? Not at first! The first week felt rushed because I kept catching the 7:40 express and standing the whole ride.' },
            { speaker: 'Daniel', text: 'So what changed your mind?' },
            { speaker: 'Rachel', text: 'As it turns out, the 7:25 local takes eight extra minutes, yet it’s half empty! Now I get a window seat, read my novel, and arrive calmer—so I’ve completely ruled out driving back.' },
          ],
          questions: [
            { id: 'd26_i_l1', focus: 'main_idea', question: 'How did Rachel feel during her very first week taking the train?', options: ['Instantly relaxed', 'Rushed because the 7:40 express was standing-room only', 'Bored because nobody talked', 'Angry at the conductor'], correctIndex: 1, explanation: 'She says "Not at first! The first week felt rushed" on the crowded 7:40 express.' },
            { id: 'd26_i_l2', focus: 'detail', question: 'Why does Rachel now prefer the 7:25 local over the 7:40 express?', options: ['It is free on Mondays', 'Even though it takes 8 minutes longer, she gets a seat and reads calmly', 'It arrives faster than driving', 'Her friend drives it'], correctIndex: 1, explanation: 'She trades 8 extra minutes for a calm window seat on the half-empty 7:25 local.' },
            { id: 'd26_i_l3', focus: 'vocabulary', question: 'What does Rachel mean by "I’ve completely ruled out driving back"?', options: ['She bought a second car', 'She has firmly decided not to go back to driving', 'She lost her driver’s license', 'She drives only on Tuesdays'], correctIndex: 1, explanation: '"Rule out" means cross off or decide firmly against.' },
          ],
        },
        readingPassage: {
          title: 'Why First Mentions Are Often Distractors',
          textType: 'Communication Analysis',
          paragraphs: [
            'In everyday conversation, speakers rarely announce their final decision in word one. Instead, they think out loud: mentioning an appealing first option, testing it against practical limits like cost or timing, and pivoting mid-sentence with markers such as "though", "unless", or "on second thought."',
            'Listeners who grab the very first detail and stop tracking the rest of the sentence often walk away with the exact opposite plan. Training yourself to stay curious right up to the speaker’s final clause turns confusing chats into crystal-clear takeaways.',
          ],
        },
        readingQuestions: [
          { id: 'd26_i_r1', focus: 'main_idea', question: 'Why do first options mentioned in conversation frequently change?', options: ['Speakers enjoy confusing guests', 'Speakers think aloud, weighing practical limits before pivoting', 'Grammar bans single options', 'Listeners forget to nod'], correctIndex: 1, explanation: 'Paragraph 1 explains that people weigh practical constraints aloud and pivot mid-turn.' },
          { id: 'd26_i_r2', focus: 'detail', question: 'Which signal words warn a listener that a decision may pivot?', options: ['First, second, third', 'Though, unless, and on second thought', 'Hello and goodbye', 'Always and forever'], correctIndex: 1, explanation: 'Paragraph 1 highlights "though", "unless", and "on second thought".' },
          { id: 'd26_i_r3', focus: 'inference', question: 'What habit prevents falling for a distractor option?', options: ['Writing down only the first noun you hear', 'Tracking the whole turn until the final clause confirms the decision', 'Ignoring contrast words', 'Interrupting before the speaker finishes'], correctIndex: 1, explanation: 'Staying attentive through the final clause ensures you capture the confirmed choice.' },
        ],
        writingActivity: {
          title: 'Summarize a Decision & Rejected Options',
          activityType: 'paragraph',
          instruction: 'Write a clear 80–110 word recap paragraph reporting Sam and Priya’s lunch venue discussion above. Use indirect speech ("Sam suggested...", "Priya pointed out...") to explain why two places were ruled out and which option won.',
          starterTemplate: 'During our call to choose Friday’s team lunch, Sam initially suggested... However, Priya pointed out that... Next, they checked..., which turned out to... Ultimately, they agreed on...',
          targetWordCount: '80–110 words',
          checklist: [
            'Summarized the two rejected options accurately',
            'Used indirect reporting verbs ("suggested", "pointed out", "noted")',
            'Included contrast markers ("however", "as it turns out") properly',
          ],
          sampleResponse: 'During our planning call for Friday’s team lunch, Sam initially suggested Harbor Grill. However, Priya pointed out two drawbacks: parking is difficult and two interns avoid shellfish, so they ruled it out. Next, they considered Courtyard Bistro, yet as it turns out, the bistro closes at two on Fridays. Ultimately, they decided on Green Bowl Café at noon because it offers varied dishes and sits only five minutes away on foot.',
        },
        guidedPractice: [
          { id: 'd26_i_gp1', instruction: 'What is the speaker’s true attitude here? "Sure, expanding Saturday hours sounds lovely in theory, though staffing two desks could burn out our team."', prompt: 'Attitude & real view:', modelAnswer: 'Polite skepticism / reluctant—they appreciate the idea politely yet worry it will overwork staff.' },
          { id: 'd26_i_gp2', instruction: 'Convert to reported speech: Leo said, "I’ve ruled out moving next month."', prompt: 'Leo mentioned that...', modelAnswer: 'Leo mentioned that he had ruled out moving the following month (or next month).' },
        ],
        interactiveExercises: [
          {
            id: 'd26_i_ex1',
            type: 'multiple_choice',
            prompt: 'Speaker: "We considered booking Room B, except the projector failed yesterday, so let’s grab Room C." Where will the meeting happen?',
            options: ['Room A', 'Room B', 'Room C', 'Canceled completely'],
            correctAnswer: 'Room C',
            hint: 'Track the contrast "except... so".',
            explanation: 'Room B was rejected due to the broken projector; Room C is the confirmed room.',
          },
          {
            id: 'd26_i_ex2',
            type: 'fill_in_blank',
            prompt: 'Complete the paraphrase confirmation: "If I’m ___ you right, we’re keeping the morning slot."',
            correctAnswer: 'hearing',
            acceptableAnswers: ['hearing', 'understanding'],
            hint: 'Spoken phrase for verifying what someone said.',
            explanation: '"If I’m hearing you right..." respectfully checks your understanding.',
          },
          {
            id: 'd26_i_ex3',
            type: 'identify_form',
            prompt: 'In "That’s an interesting suggestion, though our budget is tight," which words signal polite disagreement?',
            options: ['"That’s an"', '"suggestion"', '"interesting..., though"', '"is"'],
            correctAnswer: '"interesting..., though"',
            hint: 'Compliment + contrast conjunction.',
            explanation: 'Praising briefly followed by "though" is a classic English softening pattern.',
          },
          {
            id: 'd26_i_ex4',
            type: 'reorder_words',
            prompt: 'Build a smooth reported summary sentence.',
            correctAnswer: 'She explained why we ruled out Friday.',
            hint: 'Start with "She explained...".',
            explanation: 'Clean indirect clause order: "why + subject + verb".',
          },
          {
            id: 'd26_i_ex5',
            type: 'matching',
            prompt: 'Match each spoken expression to the speaker’s likely intent.',
            matchingPairs: [
              { left: 'It sounds great in theory, though...', right: 'Polite disagreement / raising a catch' },
              { left: 'As it turns out...', right: 'Revealing an unexpected final fact' },
              { left: 'If I’m hearing you right...', right: 'Checking shared understanding' },
              { left: 'We used a quick workaround.', right: 'Found a practical temporary solution' },
            ],
            hint: 'Think about pragmatic intent beyond literal words.',
            explanation: 'Catching conversational cues prevents awkward misreads.',
          },
        ],
        dailyQuiz: [
          { id: 'd26_int_q1', question: 'Why are first-mentioned dates or options often risky to lock in immediately?', options: ['Speakers cannot pronounce numbers', 'Speakers frequently test options aloud and pivot mid-turn', 'First words are always silent', 'Contrast words never occur in speech'], correctIndex: 1, explanation: 'Waiting through "though", "except", and "as it turns out" catches the true decision.' },
          { id: 'd26_int_q2', question: 'What does "ruled out" mean in conversation?', options: ['Selected as the top choice', 'Eliminated as impossible or unsuitable', 'Repeated louder', 'Scheduled immediately'], correctIndex: 1, explanation: 'Ruling out an option removes it from consideration.' },
          { id: 'd26_int_q3', question: 'Which listener response best confirms nuanced understanding in a meeting?', options: ['Yeah whatever.', 'If I’m hearing you right, we’re prioritizing cost over speed this month?', 'Start over from page one.', 'Why did you say "though"?'], correctIndex: 1, explanation: 'Summarizing back in your own words checks alignment politely.' },
          { id: 'd26_int_q4', question: 'In Rachel’s commute story, why did the slower train turn out better?', options: ['She got to sleep all morning', 'It had open seats so she arrived calm instead of standing', 'It stopped outside her kitchen', 'The express didn’t run on weekdays'], correctIndex: 1, explanation: 'Eight extra minutes traded for a calm seat improved her whole morning.' },
          { id: 'd26_int_q5', question: 'What does "hedged language" ("might", "looks a bit tight") usually signal?', options: ['Total certainty', 'Caution, mild doubt, or gentle pushback', 'Excitement', 'Anger'], correctIndex: 1, explanation: 'Hedging softens limits or disagreement gracefully.' },
        ],
        commonMistakes: [
          { incorrect: 'Hearing "Sounds awesome!" and stopping before "...except I’m traveling Friday."', correct: 'Keep listening past enthusiastic openers until the sentence fully ends.', why: 'Friendly cushions are part of polite English phrasing before declining.' },
          { incorrect: 'Reporting "He said me he can’t come."', correct: 'He told me he couldn’t come / He said he couldn’t make it.', why: '"Tell" takes an object ("told me"); "say" does not take a personal direct object (*"said me"*).' },
        ],
        revisionSummary:
          'Fluent listening tracks speaker intent through polite hedges and pivot markers ("though", "as it turns out") and confirms nuanced takeaways aloud before acting.',
        dailyChallenge: {
          title: 'Catch Three Spoken Pivots',
          task: 'During a 3-minute English podcast or interview clip, jot down every time a speaker uses "actually", "though", "on the other hand", or "as it turns out" and note what flipped.',
          successTip: 'Notice how calm and natural these pivots sound—steal one for your own speaking!',
        },
        completionCriteria: [
          'Practiced paraphrase confirmation aloud',
          'Identified Rachel’s commute trade-off in listening',
          'Wrote an 80–110 word indirect-speech summary',
          'Scored at least 4/5 on the Day 26 Daily Quiz',
        ],
      },

      Advanced: {
        level: 'Advanced',
        cefrReference: 'C1-C2',
        title: 'Day 26 · Connected Speech, Subtext & Rapid Spoken Reasoning',
        subtitle: 'Decoding natural reductions, implied meaning, and fast multi-speaker arguments',
        introduction:
          'Why can someone read advanced articles effortlessly yet still feel tripped up when two native speakers chat quickly over coffee? The answer is connected speech (linked, reduced, and dropped sounds) combined with subtle subtext (understatement, irony, and implicit assumptions). Today sharpens both your ear for natural speed and your instinct for what speakers truly mean beneath polite words.',
        learningObjectives: [
          'Decode common connected-speech reductions ("could’ve", "shouldn’t’ve", "sort of", consonant-to-vowel linking) without losing track.',
          'Infer speaker stance, dry understatement, and subtle caveats in fast discussions.',
          'Distinguish explicit evidence from tentative speculation when synthesizing spoken arguments.',
          'Report nuanced multi-speaker takeaways accurately without distorting certainty.',
        ],
        estimatedMinutes: 22,
        mainExplanation: {
          whatItMeans:
            'In natural unscripted speech, words blend across boundaries ("picked it up" -> "pik-ti-dup") and function words ("to, of, have, can") compress into quick unstressed syllables ("schwa" /ə/). Meanwhile, speakers rely heavily on understatement ("not ideal" = serious problem).',
          whenUsed:
            'Unscripted team debates, rapid Q&A sessions, panel discussions, films, and nuanced negotiations.',
          howItWorks:
            '1) Stress-timed rhythm: English squeezes unstressed words between stressed content beats. Do not hunt for crisp dictionary pronunciation of "and/of/have"—ride the stressed content peaks! 2) Subtext radar: Notice strategic understatement ("a touch ambitious" = unrealistic) and epistemic modals ("would appear to", "hardly guarantees") signaling careful skepticism. 3) Keep track of attribution ("X argued that..., whereas Y countered...").',
          correctVsIncorrect: [
            { incorrect: 'Hearing "not entirely convinced" as "50% agreed".', correct: 'Recognizing polite understatement: "not entirely convinced" usually signals strong quiet skepticism.', why: 'C1/C2 speakers frequently understate objections to keep discussions collegial.' },
            { incorrect: 'Reporting "They proved it works" when the speaker said "Early numbers point in an encouraging direction."', correct: 'Reporting accurately: "They noted that early indicators look promising, though inconclusive."', why: 'Preserve the exact level of spoken certainty.' },
          ],
          whyMistakesHappen:
            'Textbook audio pronounces every syllable cleanly, leaving advanced readers surprised when unstressed vowels vanish or polite understatement hides real pushback.',
          comparisons: [
            {
              relatedConcept: 'Literal Surface Meaning vs. Pragmatic Understatement',
              differenceSummary: 'British, North American, and international workplace English frequently soften blunt criticism into mild-sounding negatives.',
              contrastExampleA: 'Literal reading of "That timeline is somewhat optimistic" -> slightly cheerful.',
              contrastExampleB: 'Pragmatic subtext -> "That deadline is almost certainly unrealistic."',
            },
          ],
          everydayUsageNotes: [
            'Shadowing a 20-second unscripted clip once a day—matching its rhythm and contractions—trains both your ear and natural flow simultaneously.',
          ],
        },
        grammarFocusSummary:
          'Synthesizes Attribution & Reported Nuance (M17 T01), Embedded Clarification (M15 T08), and Spoken Pragmatics & Subtext (M20 T03).',
        grammarRules: [
          {
            ruleTitle: 'Connected Speech Linking & Weak Forms',
            pattern: 'Consonant + Vowel link ("an_aim", "turn_it_off") | Weak modals ("might’ve" = /maɪtəv/)',
            explanation: 'Content words carry pitch and length; weak auxiliary words shrink into rapid rhythmic glue.',
            examples: ['"Should’ve told us" flows like /ʃʊdəv ˈtoʊldəs/.', '"Turn_it_up_a bit" links smoothly across four words.'],
          },
          {
            ruleTitle: 'Preserving Certainty in Spoken Summaries',
            pattern: 'claimed / contended / conceded / cautioned + that-clause',
            explanation: 'Choose precise reporting verbs matching the speaker’s actual conviction.',
            examples: ['While the finance lead conceded short-term savings, she cautioned that support costs could climb.'],
          },
        ],
        vocabularyList: [
          { id: 'd26_a_v1', word: 'understatement', partOfSpeech: 'noun', pronunciationGuide: '/ˈʌndərsteɪtmənt/', meaning: 'describing something as far smaller or milder than it genuinely is', example: 'Calling a three-hour outage "a minor hiccup" was quite an understatement.', collocation: 'classic understatement' },
          { id: 'd26_a_v2', word: 'nuance', partOfSpeech: 'noun', pronunciationGuide: '/ˈnuːɑːns/', meaning: 'a subtle distinction in meaning, tone, or attitude', example: 'Catching conversational nuance prevents misreading polite hesitation.', collocation: 'subtle nuance' },
          { id: 'd26_a_v3', word: 'concede', partOfSpeech: 'verb', pronunciationGuide: '/kənˈsiːd/', meaning: 'to admit that a point raised by someone else is valid', example: 'She conceded that early training would take extra time.', collocation: 'concede a point' },
          { id: 'd26_a_v4', word: 'skepticism', partOfSpeech: 'noun', pronunciationGuide: '/ˈskeptɪsɪzəm/', meaning: 'careful doubt about whether a claim or plan will truly work', example: 'His mild tone masked deep skepticism about the forecast.', collocation: 'healthy skepticism' },
          { id: 'd26_a_v5', word: 'imply', partOfSpeech: 'verb', pronunciationGuide: '/ɪmˈplaɪ/', meaning: 'to suggest an idea indirectly without stating it openly', example: 'Her sigh implied she hadn’t received any update yet.', collocation: 'strongly imply' },
          { id: 'd26_a_v6', word: 'verbatim', partOfSpeech: 'adverb / adjective', pronunciationGuide: '/vɜːrˈbeɪtɪm/', meaning: 'word for word exactly as originally spoken or written', example: 'Summarize the core disagreement rather than copying every line verbatim.', collocation: 'quote verbatim' },
        ],
        usefulPhrases: [
          { id: 'd26_a_p1', phrase: 'Read between the lines', meaning: 'Notice the unspoken worry or real opinion behind polite wording', whenToUse: 'Analyzing diplomatic team remarks or cautious interviews', example: 'Reading between the lines, they’d prefer delaying until next quarter.' },
          { id: 'd26_a_p2', phrase: 'With all due respect, I’d caution against...', meaning: 'Measured, high-stakes disagreement signaling strong concern', whenToUse: 'Formal discussions when spotting a serious risk', example: 'With all due respect, I’d caution against cutting QA before peak season.' },
          { id: 'd26_a_p3', phrase: 'If we unpack that slightly...', meaning: 'Smooth bridge to dig deeper into a dense spoken claim', whenToUse: 'Asking a speaker to clarify vague terms or assumptions', example: 'If we unpack "streamlining" slightly, which steps are actually changing?' },
        ],
        dialogue: {
          title: 'Reading Subtext in a Strategy Debrief',
          setting: 'Analysts Elena and Tariq unpack remarks right after a cross-department meeting.',
          lines: [
            { speaker: 'Tariq', text: 'Well, Ops sounded pretty supportive—Mark called our timeline "ambitious" and didn’t raise any formal block.' },
            { speaker: 'Elena', text: 'Careful—read between the lines there! Notice how he paused and said, "That’s certainly one way to sequence it, provided nothing else slips."' },
            { speaker: 'Tariq', text: 'Oh, right—polite understatement for "We think you’re cutting it dangerously thin."' },
            { speaker: 'Elena', text: 'Exactly. He conceded the goal makes sense, yet his subtext signaled healthy skepticism about staffing. Let’s send him a buffer option today before plans harden.' },
            { speaker: 'Tariq', text: 'Smart catch—catching that nuance saves us a surprise friction next Tuesday.' },
          ],
        },
        speakingActivity: {
          title: 'Shadowing Rhythm & Reporting Subtext',
          instruction: 'Read this fast-paced connected-speech line smoothly with contractions intact, then deliver a crisp two-sentence spoken synthesis distinguishing explicit support from implicit doubt.',
          targetPhrase: 'Mark noted we could’ve launched by Friday if everything lined up, though he’s not entirely convinced our support queue could’ve handled an early spike without backup.',
          followUpPrompt: 'Explain aloud what "an ambitious target, provided nothing slips" really implies in a workplace call.',
          sampleResponse: 'On the surface it sounds cautiously open, yet the qualifier "provided nothing slips" implies the speaker expects delays and doubts the timeline has realistic breathing room.',
          pronunciationTip: 'Let weak contractions ("could’ve" -> /ˈkʊdəv/) flow effortlessly while landing clear stress on key meaning verbs ("convinced", "handled").',
        },
        listeningActivity: {
          title: 'Panel Exchange: AI Tools in Local Journalism',
          speakerContext: 'Listen to moderator Liam and editor Clara debating workflow automation.',
          scriptLines: [
            { speaker: 'Liam', text: 'Clara, smaller newsrooms praise automated transcription for freeing up hours—surely that’s an unambiguous win?' },
            { speaker: 'Clara', text: 'For raw drafts, absolutely—I’d never go back to typing two-hour council tapes verbatim. Still, calling it "hands-free" is quite an understatement.' },
            { speaker: 'Liam', text: 'Meaning verification takes longer than advertised?' },
            { speaker: 'Clara', text: 'Precisely. Automated summaries smoothly invent confident quotes out of mumbled audio, so editors actually spend sharpened focus double-checking nuance rather than just fixing typos.' },
          ],
          questions: [
            { id: 'd26_a_l1', focus: 'main_idea', question: 'What is Clara’s nuanced position on transcription automation?', options: ['She rejects all digital tools', 'It saves raw typing time, yet careful human verification remains essential', 'It produces flawless final articles automatically', 'Journalists should type everything verbatim again'], correctIndex: 1, explanation: 'She values it for raw drafts while warning against treating it as hands-free.' },
            { id: 'd26_a_l2', focus: 'detail', question: 'What subtle danger does Clara highlight in automated summaries?', options: ['They refuse to work on councils', 'They can smooth over mumbled audio into confident-sounding errors', 'They cost too much electricity', 'They delete headlines'], correctIndex: 1, explanation: 'Clara notes they can "invent confident quotes out of mumbled audio".' },
            { id: 'd26_a_l3', focus: 'vocabulary', question: 'What does Clara mean by saying calling it "hands-free" is an understatement (overstatement of ease)?', options: ['It takes zero effort', 'Far more active human review is required than the label suggests', 'Reporters do not need keyboards', 'Audio quality never matters'], correctIndex: 1, explanation: 'She challenges the simplistic "hands-free" claim because editors must verify nuance closely.' },
          ],
        },
        readingPassage: {
          title: 'Why Stress-Timed Rhythm Matters for Comprehension',
          textType: 'Linguistics Note',
          paragraphs: [
            'Many languages allocate roughly equal time to every syllable, whereas English spaces stressed content words at relatively steady beats and compresses grammar glue in between. Consequently, learners listening for crisp textbook boundaries around "have", "of", or "to" frequently miss the forest for the trees.',
            'Paired with pragmatic understatement—where "somewhat challenging" means nearly impossible and "interesting approach" signals quiet resistance—advanced listening becomes less about decoding faster syllables and more about reading rhythm, stress peaks, and strategic caveats.',
          ],
        },
        readingQuestions: [
          { id: 'd26_a_r1', focus: 'main_idea', question: 'How does English rhythm treat small grammar words between stressed peaks?', options: ['Pronounces each syllable slowly', 'Compresses and reduces them between stressed beats', 'Moves them to the end of sentences', 'Drops all nouns'], correctIndex: 1, explanation: 'Paragraph 1 explains that unstressed grammar glue gets compressed in stress-timed English.' },
          { id: 'd26_a_r2', focus: 'detail', question: 'According to paragraph 2, what can "interesting approach" signal in polite workplace speech?', options: ['Instant agreement', 'Quiet skepticism or resistance', 'A celebration', 'Technical failure'], correctIndex: 1, explanation: 'The passage cites "interesting approach" as diplomatic phrasing masking resistance.' },
          { id: 'd26_a_r3', focus: 'inference', question: 'What improves advanced listening speed most sustainably?', options: ['Insisting speakers slow down permanently', 'Tracking stressed content peaks, linking, and hedged caveats', 'Ignoring speaker tone', 'Memorizing isolated word lists silently'], correctIndex: 1, explanation: 'Tuning into rhythm peaks and pragmatic caveats aligns with real spoken English.' },
        ],
        writingActivity: {
          title: 'Synthesize a Nuanced Spoken Debate',
          activityType: 'paragraph',
          instruction: 'Write a crisp 100–130 word analytical synthesis of Liam and Clara’s discussion above. Use accurate reporting verbs ("contended", "conceded", "cautioned") to capture both the time-saving benefit and the verification risk without oversimplifying.',
          starterTemplate: 'In a recent exchange on newsroom automation, moderator Liam framed automated transcription as... In response, editor Clara conceded that... However, she cautioned against..., noting that...',
          targetWordCount: '100–130 words',
          checklist: [
            'Captured both sides accurately without exaggerating certainty',
            'Used at least two precise reporting verbs ("conceded", "cautioned", "noted")',
            'Maintained concise, objective C1 tone',
          ],
          sampleResponse: 'During an exchange on newsroom automation, moderator Liam suggested that digital transcription represents an unambiguous efficiency gain. In response, editor Clara conceded that automated drafts eliminate tedious verbatim typing from lengthy civic recordings. However, she cautioned against treating such tools as genuinely hands-free. Specifically, she noted that automated summaries can smooth mumbled remarks into misleadingly confident quotes, shifting editorial effort away from basic typo repair toward rigorous fact and nuance verification.',
        },
        guidedPractice: [
          { id: 'd26_a_gp1', instruction: 'Decode the understated subtext: "That budget projection is certainly bold, assuming zero unexpected repairs all year."', prompt: 'Real meaning:', modelAnswer: 'They believe the budget is unrealistically low because repairs are almost certain to happen.' },
          { id: 'd26_a_gp2', instruction: 'Upgrade the vague reporting verb: "Clara said automation helps, though it makes errors."', prompt: 'Clara conceded..., yet cautioned...', modelAnswer: 'Clara conceded that automation speeds up first drafts, yet cautioned that editors must verify subtle misquotes.' },
        ],
        interactiveExercises: [
          {
            id: 'd26_a_ex1',
            type: 'multiple_choice',
            prompt: 'Colleague: "We’re not entirely convinced that dropping weekend support won’t spark complaints." What is their likely stance?',
            options: ['Enthusiastically in favor', 'Skeptical and worried complaints will rise', 'Indifferent', 'Unsure what weekends are'],
            correctAnswer: 'Skeptical and worried complaints will rise',
            hint: 'Notice the understated "not entirely convinced" + double negative.',
            explanation: 'Understated negative hedging typically signals firm concern.',
          },
          {
            id: 'd26_a_ex2',
            type: 'fill_in_blank',
            prompt: 'Complete the precise reporting sentence: "The lead ___ that setup costs were low, though she questioned long-term savings."',
            correctAnswer: 'conceded',
            acceptableAnswers: ['conceded', 'acknowledged'],
            hint: 'Verb meaning admitted a valid point on the other side.',
            explanation: '"Conceded" cleanly pairs admitting one point before raising a counterpoint.',
          },
          {
            id: 'd26_a_ex3',
            type: 'identify_form',
            prompt: 'In rapid natural speech, how do the words "could have seen" typically sound?',
            options: ['"could-HAHV-seen" equally stressed', '"could’ve seen" with reduced schwa in "have"', '"could seen" dropping "have" completely in meaning', '"couldn’t seen"'],
            correctAnswer: '"could’ve seen" with reduced schwa in "have"',
            hint: 'Auxiliary "have" shrinks to an unstressed /əv/.',
            explanation: 'Weakening auxiliaries helps English keep steady stress-timed beats.',
          },
          {
            id: 'd26_a_ex4',
            type: 'reorder_words',
            prompt: 'Arrange the words into an analytical attribution sentence.',
            correctAnswer: 'She cautioned against assuming automation removes oversight.',
            hint: 'Start with "She cautioned against...".',
            explanation: '"Cautioned against + -ing" accurately reports warnings.',
          },
          {
            id: 'd26_a_ex5',
            type: 'matching',
            prompt: 'Match each polite understatement to its probable real meaning.',
            matchingPairs: [
              { left: 'a touch ambitious', right: 'unrealistic given current limits' },
              { left: 'not entirely convinced', right: 'skeptical / unpersuaded' },
              { left: 'interesting approach', right: 'quietly doubtful / puzzled' },
              { left: 'provided nothing slips', right: 'risk of delay feels high' },
            ],
            hint: 'Read past surface politeness.',
            explanation: 'Recognizing polite hedging prevents misinterpreting high-context feedback.',
          },
        ],
        dailyQuiz: [
          { id: 'd26_adv_q1', question: 'Why do English auxiliary words ("have", "to", "of") often sound blurred at natural speed?', options: ['Speakers forget grammar rules', 'English is stress-timed, compressing unstressed syllables between content peaks', 'Microphones cut vowels', 'They are omitted in writing too'], correctIndex: 1, explanation: 'Unstressed function words shrink into quick rhythmic glue.' },
          { id: 'd26_adv_q2', question: 'What does a colleague likely imply by calling a deadline "certainly ambitious"?', options: ['Easy to finish days early', 'Probably unrealistic without cutting scope or adding support', 'Already completed', 'Completely effortless'], correctIndex: 1, explanation: '"Ambitious" paired with cautious tone often flags unrealistic expectations.' },
          { id: 'd26_adv_q3', question: 'Which reporting verb captures admitting a counterpoint before offering an objection?', options: ['Shouted', 'Conceded', 'Ignored', 'Fabricated'], correctIndex: 1, explanation: '"Conceded" marks fair acknowledgment of the other side’s valid point.' },
          { id: 'd26_adv_q4', question: 'In Clara’s journalism interview, why can automated summaries be deceptive?', options: ['They delete audio recordings', 'They present errors from mumbled audio with misleadingly fluent polish', 'They refuse to run on laptops', 'They only support poetry'], correctIndex: 1, explanation: 'Fluent phrasing can mask factual errors requiring rigorous review.' },
          { id: 'd26_adv_q5', question: 'Which question usefully unpacks a vague spoken claim in a meeting?', options: ['Speak English!', 'If we unpack "streamlining" slightly, which approval steps actually change?', 'Why are you smiling?', 'Never mind, let’s end early.'], correctIndex: 1, explanation: 'Asking politely to unpack buzzwords surfaces concrete facts.' },
        ],
        commonMistakes: [
          { incorrect: 'Over-correcting "could’ve" into spoken *"could of"* in writing.', correct: 'Remember spoken /ˈkʊdəv/ is written "could have" or "could’ve", never *"could of"*.', why: 'Reduced pronunciation sounds like "of", yet grammatically the auxiliary is always "have".' },
          { incorrect: 'Taking diplomatic praise at 100% face value while ignoring the "provided..." qualifier.', correct: 'Track qualifying clauses closely—that’s where real conditions sit.', why: 'Conditions after "assuming" or "provided" often carry the speaker’s real concern.' },
        ],
        revisionSummary:
          'Advanced listening rides stressed content beats across linked weak forms while tuning into understatement, qualifiers, and speaker certainty.',
        dailyChallenge: {
          title: 'Twenty-Second Shadowing Loop',
          task: 'Pick a 20-second clip of a clear English speaker (interview or talk), listen twice for subtext, and read along aloud matching contractions and sentence stress.',
          successTip: 'Focus on natural rhythm and linking rather than rushing individual words.',
        },
        completionCriteria: [
          'Practiced connected-speech shadowing aloud',
          'Decoded Clara’s automation subtext accurately',
          'Drafted a 100–130 word balanced debate synthesis',
          'Scored at least 4/5 on the Day 26 Daily Quiz',
        ],
      },
    },
  },

  // =========================================================================
  // DAY 27 — Reading Comprehension & Vocabulary in Context
  // =========================================================================
  {
    dayNumber: 27,
    dayId: 'day_27',
    weekLabel: 'Week 4 · Fluency & Confidence',
    weekTheme: 'Reading Comprehension & Vocabulary in Context',
    levels: {
      Beginner: {
        level: 'Beginner',
        cefrReference: 'A1-A2',
        title: 'Day 27 · Understanding Short Texts & Guessing New Words',
        subtitle: 'Finding main ideas quickly and using surrounding clues instead of stopping for every word',
        introduction:
          'Do you ever stop reading an English message or short story because you hit one unfamiliar word and reach straight for a dictionary? Today you will practice a smarter habit: reading first for the big idea, scanning quickly for names, times, and facts, and using context clues right inside the sentence to figure out new vocabulary.',
        learningObjectives: [
          'Use skimming (fast read) to spot the main topic of a short notice or story.',
          'Use scanning to locate exact dates, prices, or names without re-reading every word.',
          'Guess unfamiliar words using simple clues like "or", "for example", and opposite cues ("but").',
          'Answer clear main-idea and detail comprehension questions with confidence.',
        ],
        estimatedMinutes: 22,
        mainExplanation: {
          whatItMeans:
            'Reading comprehension means understanding what a text really says—not translating word by word. "Vocabulary in context" means letting friendly neighbor words explain a new word for you.',
          whenUsed:
            'Reading community flyers, store signs, email notices, short news stories, and daily English messages.',
          howItWorks:
            '1) Skim first: Read the title and first sentence of each paragraph to learn what the text is about. 2) Scan for answers: Look directly for numbers, capital letters (names/days), or keywords from your question. 3) Context clues: Look for definitions ("a shelter, a safe indoor place"), examples ("citrus fruits like oranges and lemons"), or opposites ("Although the trail looked steep, the walk was easy").',
          correctVsIncorrect: [
            { incorrect: 'Stopping at word 4 of a café menu to look up "artisanal" before finishing the line.', correct: 'Reading "artisanal sourdough bread, baked fresh every morning by hand" -> guessing "carefully handmade".', why: 'Following phrases often explain the harder adjective right away.' },
            { incorrect: 'Reading a 200-word notice slowly three times just to find Tuesday’s closing time.', correct: 'Scanning quickly for the word "Tuesday" or numbers with "p.m."', why: 'Scanning saves energy and finds exact facts in seconds.' },
          ],
          whyMistakesHappen:
            'School habits often train learners to treat every unknown word like a stop sign instead of using sentence clues.',
          comparisons: [
            {
              relatedConcept: 'Skimming vs. Scanning',
              differenceSummary: 'Skimming gets the overall idea quickly; scanning hunts for one specific detail like a price or time.',
              contrastExampleA: 'Skimming: "Is this notice about a library book sale or a road closure?"',
              contrastExampleB: 'Scanning: "What time does the Saturday book sale open?"',
            },
          ],
          everydayUsageNotes: [
            'Save a new word to your notebook ONLY after finishing the paragraph—seeing it inside a whole story helps you remember it twice as well!',
          ],
        },
        grammarFocusSummary:
          'Applies Contrast Linkers ("although / but", M18 T03), Meaning from Context (M20 T05), and Text Clue Reading (M20 T07).',
        grammarRules: [
          {
            ruleTitle: 'Three Everyday Context Clues',
            pattern: 'Example Clue ("such as / like...") | Contrast Clue ("but / although...") | Restate Clue ("...or...")',
            explanation: 'Writers often place simple clues right beside harder words.',
            examples: ['She felt exhausted, or very tired, after the long hike.', 'Unlike his noisy puppy, the older cat stayed calm.'],
          },
          {
            ruleTitle: 'Paragraph Main Idea Check',
            pattern: 'Title + Opening Sentence + Repeated Topic Word = Main Idea',
            explanation: 'Do not pick a small detail from one line when asked for the overall main idea.',
            examples: ['A paragraph about library hours, cards, and Wi-Fi has the main idea "Library visitor information," not "Wi-Fi password".'],
          },
        ],
        vocabularyList: [
          { id: 'd27_b_v1', word: 'skim', partOfSpeech: 'verb', pronunciationGuide: '/skɪm/', meaning: 'to read quickly to get the main general idea', example: 'Skim the title and opening lines before reading every detail.', collocation: 'skim a page' },
          { id: 'd27_b_v2', word: 'scan', partOfSpeech: 'verb', pronunciationGuide: '/skæn/', meaning: 'to move your eyes quickly to find one specific date, name, or number', example: 'Scan the timetable to find the afternoon bus.', collocation: 'scan for times' },
          { id: 'd27_b_v3', word: 'context', partOfSpeech: 'noun', pronunciationGuide: '/ˈkɒntekst/', meaning: 'the surrounding words and situation that explain a word’s meaning', example: 'Look at the context before checking a dictionary.', collocation: 'guess from context' },
          { id: 'd27_b_v4', word: 'notice', partOfSpeech: 'noun', pronunciationGuide: '/ˈnoʊtɪs/', meaning: 'a short public sign or written announcement', example: 'There is a notice on the door about holiday hours.', collocation: 'read a notice' },
          { id: 'd27_b_v5', word: 'volunteer', partOfSpeech: 'noun / verb', pronunciationGuide: '/ˌvɒlənˈtɪər/', meaning: 'someone who helps freely without expecting payment', example: 'Neighborhood volunteers planted thirty new trees in the park.', collocation: 'community volunteer' },
          { id: 'd27_b_v6', word: 'essential', partOfSpeech: 'adjective', pronunciationGuide: '/ɪˈsenʃəl/', meaning: 'completely necessary and very important', example: 'Comfortable shoes and water are essential for a long walk.', collocation: 'essential items' },
        ],
        usefulPhrases: [
          { id: 'd27_b_p1', phrase: 'Based on the sentence...', meaning: 'Helpful frame when explaining how you guessed a word’s meaning', whenToUse: 'Discussing reading passages in class or study groups', example: 'Based on the sentence, "chilly" means a little cold because they put on sweaters.' },
          { id: 'd27_b_p2', phrase: 'Mainly about...', meaning: 'Simple way to state the main idea cleanly', whenToUse: 'Summarizing short notices, texts, or stories', example: 'This email is mainly about Saturday’s park cleanup.' },
          { id: 'd27_b_p3', phrase: 'Keep reading to the end of the line', meaning: 'Golden reading reminder when hitting an unknown word', whenToUse: 'Whenever tempted to pause mid-sentence for a dictionary', example: 'If you see a hard word, keep reading to the end of the line for clues.' },
        ],
        dialogue: {
          title: 'Reading a Community Notice Without Panic',
          setting: 'Neighbors Leo and Mei read a bulletin board flyer near their building lobby.',
          lines: [
            { speaker: 'Leo', text: 'Look at this new flyer! Wait—what does "bring sturdy footwear" mean? I don’t know "sturdy".' },
            { speaker: 'Mei', text: 'Let’s use context before opening our phones! Read the whole sentence: "We will walk across muddy grass and rocky paths, so bring sturdy footwear."' },
            { speaker: 'Leo', text: 'Aha! Muddy grass and rocks... so "sturdy" means strong and solid, not light sandals!' },
            { speaker: 'Mei', text: 'Exactly! Now scan quickly for the date and starting spot.' },
            { speaker: 'Leo', text: 'Easy—Saturday at 9:00 a.m. by the East Fountain. That was way faster!' },
          ],
        },
        speakingActivity: {
          title: 'Explain a Context Clue Aloud',
          instruction: 'Read this sentence aloud and explain in your own words what the bolded word means using the clues around it: "Even though the street outside was bustling with cars and shoppers, the bookstore inside felt quiet and peaceful."',
          targetPhrase: 'In that sentence, "bustling" must mean busy and noisy because the writer uses "Even though" to contrast it with "quiet and peaceful" inside the bookstore.',
          followUpPrompt: 'Explain aloud how you would find the closing time on a long shop notice quickly.',
          sampleResponse: 'Instead of reading every sentence from top to bottom, I would scan the notice quickly for bold words like "Hours" or numbers ending in p.m.',
          pronunciationTip: 'Stress contrast markers like "Even though" and "instead" so your reasoning sounds clear.',
        },
        listeningActivity: {
          title: 'Radio Plug: Saturday Garden Swap',
          speakerContext: 'Listen to host Nina reading an announcement about a weekend neighborhood swap.',
          scriptLines: [
            { speaker: 'Nina', text: 'Looking to freshen up your balcony? Stop by our Saturday Seed and Plant Swap at Riverview Schoolyard from 10:00 a.m. to 1:00 p.m.' },
            { speaker: 'Nina', text: 'Bring a spare potted herb, extra flower seeds, or unused garden pots, and trade them freely with neighbors—zero money needed!' },
            { speaker: 'Nina', text: 'Beginners are welcome too! Experienced gardeners will stay near the entrance table to share easy tips on sunlight and watering.' },
          ],
          questions: [
            { id: 'd27_b_l1', focus: 'main_idea', question: 'What is the main topic of this announcement?', options: ['A paid plant market for experts only', 'A free neighborhood seed and plant trade on Saturday', 'Closing Riverview Schoolyard', 'Selling kitchen furniture'], correctIndex: 1, explanation: 'It announces a free Saturday seed and plant swap open to beginners too.' },
            { id: 'd27_b_l2', focus: 'detail', question: 'How much does it cost to join the swap?', options: ['$10', '$5 per pot', 'It is free—zero money needed', 'Beginners pay double'], correctIndex: 2, explanation: 'Nina emphasizes "trade them freely... zero money needed".' },
            { id: 'd27_b_l3', focus: 'vocabulary', question: 'In context, what does "spare" mean in "a spare potted herb"?', options: ['Broken', 'Extra that you do not need', 'Very expensive', 'Dry'], correctIndex: 1, explanation: '"Extra flower seeds" right beside it shows "spare" means extra.' },
          ],
        },
        readingPassage: {
          title: 'Green Corner Community Market',
          textType: 'Neighborhood Flyer & Update',
          paragraphs: [
            'Every Sunday morning from April to October, Green Corner Plaza transforms into a lively outdoor market. Local bakers set up tables under bright canopies—colorful cloth tents that shade shoppers from warm sunshine—selling fresh loaves, honey, and seasonal berries.',
            'Because parking near the plaza is scarce, visitors are encouraged to walk, cycle, or take Bus 14, which stops right beside the south gate. Bringing a reusable cloth bag is also helpful so you can carry produce home easily without wasting plastic.',
          ],
        },
        readingQuestions: [
          { id: 'd27_b_r1', focus: 'vocabulary_in_context', question: 'Based on paragraph 1, what are "canopies"?', options: ['Fresh loaves of bread', 'Colorful cloth tents providing shade', 'Types of sweet honey', 'Local buses'], correctIndex: 1, explanation: 'The dash defines canopies directly: "colorful cloth tents that shade shoppers".' },
          { id: 'd27_b_r2', focus: 'vocabulary_in_context', question: 'In paragraph 2, why does "scarce" mean hard to find / very limited?', options: ['Because parking costs millions', 'Because right after it, shoppers are told to walk, cycle, or take Bus 14', 'Because there are hundreds of empty spaces', 'Because cars are sold there'], correctIndex: 1, explanation: 'Advising walking, cycling, and buses implies parking spaces are limited.' },
          { id: 'd27_b_r3', focus: 'detail', question: 'Which bus stops right next to the south gate?', options: ['Bus 4', 'Bus 14', 'Bus 40', 'Only taxis'], correctIndex: 1, explanation: 'Scanning for numbers finds "Bus 14".' },
        ],
        writingActivity: {
          title: 'Write a Short Context-Clue Sentence',
          activityType: 'sentence',
          instruction: 'Choose two useful words ("generous", "chilly", "crowded", or "fragile") and write a short 45–65 word mini-story where surrounding clues make their meanings easy to guess without giving a dictionary definition.',
          starterTemplate: 'Yesterday morning felt chilly, so I put on... When I stepped onto the crowded bus, ...',
          targetWordCount: '45–65 words',
          checklist: [
            'Included clear everyday clues (actions, contrasts, or examples)',
            'Used clean Present or Past Simple consistently',
            'Kept sentences natural and easy to follow',
          ],
          sampleResponse: 'Yesterday morning felt chilly, so I pulled on my thick wool scarf and warm gloves before walking out the door. At the corner, I stepped onto a crowded bus where every seat was already full of commuters holding umbrellas. Even standing, I enjoyed watching the quiet city wake up.',
        },
        guidedPractice: [
          { id: 'd27_b_gp1', instruction: 'Use the contrast clue to guess "timid": "Usually Leo’s puppy is timid around guests, yet today he ran up wagging his tail bravely."', prompt: '"Timid" means:', modelAnswer: 'Shy or nervous (contrasted with running up bravely).' },
          { id: 'd27_b_gp2', instruction: 'What does "skimming" help you find faster?', prompt: 'Skimming finds...', modelAnswer: 'The overall main topic and purpose of a text.' },
        ],
        interactiveExercises: [
          {
            id: 'd27_b_ex1',
            type: 'multiple_choice',
            prompt: 'Read: "The library was tranquil—completely quiet except for softly turning pages." What does "tranquil" mean?',
            options: ['Noisy and crowded', 'Calm and peaceful', 'Very cold', 'Closed for repairs'],
            correctAnswer: 'Calm and peaceful',
            hint: 'Look right after the dash ("completely quiet").',
            explanation: 'The phrase after the dash defines "tranquil" directly.',
          },
          {
            id: 'd27_b_ex2',
            type: 'fill_in_blank',
            prompt: 'Complete the sentence: "To find only the price of a ticket on a flyer, you ___ quickly for numbers."',
            correctAnswer: 'scan',
            acceptableAnswers: ['scan'],
            hint: 'Reading quickly to spot one specific fact.',
            explanation: 'Scanning hunts for targeted facts such as prices, dates, or names.',
          },
          {
            id: 'd27_b_ex3',
            type: 'identify_form',
            prompt: 'Which clue word signals an OPPOSITE meaning for an unknown word?',
            options: ['"for example"', '"or"', '"although"', '"first"'],
            correctAnswer: '"although"',
            hint: 'Think contrast!',
            explanation: '"Although" introduces contrast, helping you infer opposite meanings.',
          },
          {
            id: 'd27_b_ex4',
            type: 'reorder_words',
            prompt: 'Put the words in order to form a smart reading rule.',
            correctAnswer: 'Read the whole sentence before checking.',
            hint: 'Start with "Read the whole...".',
            explanation: 'Finishing the sentence often reveals helpful clues immediately.',
          },
          {
            id: 'd27_b_ex5',
            type: 'matching',
            prompt: 'Match each clue style to an example sentence.',
            matchingPairs: [
              { left: 'Direct dash / "or" clue', right: 'An arid, or very dry, climate' },
              { left: 'Example clue', right: 'Utensils such as forks and spoons' },
              { left: 'Contrast clue', right: 'Though tired, she felt cheerful.' },
              { left: 'Scanning target', right: 'Looking quickly for "Bus 14"' },
            ],
            hint: 'Notice how each sentence helps the reader.',
            explanation: 'Recognizing clue patterns builds independent reading confidence.',
          },
        ],
        dailyQuiz: [
          { id: 'd27_beg_q1', question: 'What should you do FIRST when you hit one unknown word in a paragraph?', options: ['Close the page immediately', 'Keep reading to the end of the sentence to check context clues', 'Look up every word in the paragraph', 'Skip the whole article'], correctIndex: 1, explanation: 'Surrounding words often explain or contrast the unfamiliar word.' },
          { id: 'd27_beg_q2', question: 'Which skill helps you find the opening time on a museum schedule fastest?', options: ['Scanning for hours/numbers', 'Memorizing every paragraph word for word', 'Translating slowly from the bottom up', 'Reading aloud twice'], correctIndex: 0, explanation: 'Scanning searches rapidly for specific targets like times.' },
          { id: 'd27_beg_q3', question: 'In "Unlike her anxious brother, Maya stayed calm before the test," what does "anxious" mean?', options: ['Sleepy', 'Nervous or worried', 'Hungry', 'Very tall'], correctIndex: 1, explanation: '"Unlike" contrasts "anxious" directly with "calm".' },
          { id: 'd27_beg_q4', question: 'In "Green Corner Plaza transforms into a lively market," why did the writer mention bakers and bright tents?', options: ['To give specific supporting details about the market', 'To warn people not to visit', 'To explain bus fares', 'To talk about winter sports'], correctIndex: 0, explanation: 'Details illustrate what makes the market lively.' },
          { id: 'd27_beg_q5', question: 'When should you save a useful new reading word to your Vocabulary Notebook?', options: ['Before reading the title', 'Right after finishing the paragraph so you remember its real context', 'Never', 'Only if it is 12 letters long'], correctIndex: 1, explanation: 'Saving words with their sentence context strengthens memory.' },
        ],
        commonMistakes: [
          { incorrect: 'Picking a tiny detail ("Bus 14") as the "main idea" of a two-paragraph flyer.', correct: 'Summarize what ALL paragraphs share ("Weekend Green Corner Market visitor guide").', why: 'Main ideas cover the whole passage; details support one part.' },
          { incorrect: 'Ignoring small contrast words like "unlike" or "however" when guessing words.', correct: 'Circle or notice contrast words—they flip meanings cleanly.', why: 'Missing "unlike" can make you guess the exact opposite meaning!' },
        ],
        revisionSummary:
          'Skim for big-picture purpose, scan for specific facts, and let surrounding definitions, examples, and contrasts unlock unfamiliar words naturally.',
        dailyChallenge: {
          title: 'Five-Clue Reading Hunt',
          task: 'Read one short English article or community post today without opening a translator until the end. Highlight 2 new words, guess their meanings from context first, then verify.',
          successTip: 'Celebrate every partial guess ("sounds positive" or "means a type of tool")—that’s how fluent readers read!',
        },
        completionCriteria: [
          'Practiced context-clue explanation aloud',
          'Answered all Green Corner Market reading questions',
          'Wrote a short context-clue story',
          'Scored at least 4/5 on the Day 27 Daily Quiz',
        ],
      },

      Intermediate: {
        level: 'Intermediate',
        cefrReference: 'B1-B2',
        title: 'Day 27 · Inference, Main Ideas & Fact vs. Opinion',
        subtitle: 'Distinguishing stated facts from writer opinions and unlocking intermediate vocabulary through word parts',
        introduction:
          'As you read longer articles, blog posts, and workplace reports, authors stop spelling every conclusion out directly. Instead, they expect you to connect clues (inference), separate objective facts from persuasive opinions, and decode multi-syllable words using prefixes, roots, and discourse context. Today builds all three skills step by step.',
        learningObjectives: [
          'Distinguish clearly between central thesis/main idea and supporting examples or anecdotes.',
          'Separate verifiable facts ("42% of riders...") from writer opinions and value judgments ("overpriced", "clearly better").',
          'Use prefixes ("un-", "mis-", "re-", "over-") and sentence logic to decode unfamiliar vocabulary accurately.',
          'Draw grounded inferences directly supported by evidence in the text—not outside guesses.',
        ],
        estimatedMinutes: 22,
        mainExplanation: {
          whatItMeans:
            'Strong intermediate reading combines structural awareness (how paragraphs build an argument), critical reading (fact vs. opinion), and word-part detective skills.',
          whenUsed:
            'News features, product comparisons, work memos, community proposals, and longer storytelling.',
          howItWorks:
            '1) Fact vs. Opinion check: Facts can be verified ("Built in 2018", "Costs $12/month"). Opinions express judgment, preference, or prediction ("worth every cent", "unfairly ignored"). 2) Inference rule: An inference is a logical step ONE inch beyond the literal sentence—backed by text clues, never wild assumptions. 3) Word detective: Break long words ("mis-understand-ing", "over-crowd-ed", "un-predict-able") into familiar pieces plus surrounding tone.',
          correctVsIncorrect: [
            { incorrect: 'Treating "Our city desperately needs wider bike lanes" as a pure statistic fact.', correct: 'Recognizing it as an opinion/recommendation ("desperately needs") that still requires supporting evidence.', why: 'Strong adjectives ("desperately", "brilliant", "disastrous") usually signal writer opinion.' },
            { incorrect: 'Inventing unsupported story endings when answering an inference question.', correct: 'Pointing to two specific lines in the text that support your logical conclusion.', why: 'Valid inferences always stay anchored in textual clues.' },
          ],
          whyMistakesHappen:
            'Persuasive writers often blend numbers and strong adjectives inside one sentence ("Over 60% endure an absurdly slow commute"), tempting readers to treat the entire sentence as neutral fact.',
          comparisons: [
            {
              relatedConcept: 'Literal Fact vs. Grounded Inference vs. Wild Guess',
              differenceSummary: 'Fact = stated directly; Inference = strongly implied by clues; Guess = invented from personal opinion.',
              contrastExampleA: 'Text: "All three umbrellas by the door were soaked, and boots lined the mat." -> Inference: People recently came in from heavy rain.',
              contrastExampleB: 'Wild Guess: "They probably lost their car keys at a football stadium." (zero support in text).',
            },
          ],
          everydayUsageNotes: [
            'Look at paragraph topic sentences first when summarizing long articles—they reveal 80% of the author’s structure.',
          ],
        },
        grammarFocusSummary:
          'Applies Clause Contrast & Inference (M18 T03), Word Formation & Vocabulary Logic (M20 T05), and Critical Text Analysis (M20 T07).',
        grammarRules: [
          {
            ruleTitle: 'Useful Prefixes for Fast Vocabulary Decoding',
            pattern: 'mis- (wrongly: mislead) | re- (again: reconsider) | over- (too much: overreact) | under- (too little: underestimate)',
            explanation: 'Recognizing a prefix often tells you the direction of meaning instantly.',
            examples: ['"Underfunded clinics" = clinics receiving too little funding.', '"Misplaced confidence" = confidence placed in the wrong thing.'],
          },
          {
            ruleTitle: 'Language Markers of Opinion vs. Evidence',
            pattern: 'Fact cues: "According to survey data...", "Recorded in 2024" | Opinion cues: "arguably", "ought to", "remarkable"',
            explanation: 'Notice modal recommendations ("should", "must") and evaluative adjectives.',
            examples: ['Fact: Ridership grew 18% last year.', 'Opinion: That impressive jump proves earlier trains are overdue.'],
          },
        ],
        vocabularyList: [
          { id: 'd27_i_v1', word: 'inference', partOfSpeech: 'noun', pronunciationGuide: '/ˈɪnfərəns/', meaning: 'a logical conclusion reached from evidence rather than direct statement', example: 'From the empty shelves, it was an easy inference that the sale worked.', collocation: 'draw an inference' },
          { id: 'd27_i_v2', word: 'bias', partOfSpeech: 'noun', pronunciationGuide: '/ˈbaɪəs/', meaning: 'a personal preference that influences a writer toward one side', example: 'Check whether a product review shows bias toward one brand.', collocation: 'spot bias' },
          { id: 'd27_i_v3', word: 'underestimate', partOfSpeech: 'verb', pronunciationGuide: '/ˌʌndərˈestɪmeɪt/', meaning: 'to think something is smaller, cheaper, or easier than it truly is', example: 'Writers often underestimate how long careful editing takes.', collocation: 'never underestimate' },
          { id: 'd27_i_v4', word: 'credible', partOfSpeech: 'adjective', pronunciationGuide: '/ˈkredəbəl/', meaning: 'trustworthy and backed by solid evidence', example: 'Readers trust articles that cite credible local surveys.', collocation: 'credible source' },
          { id: 'd27_i_v5', word: 'consequently', partOfSpeech: 'adverb', pronunciationGuide: '/ˈkɒnsɪkwəntli/', meaning: 'happening as a direct result of what came before', example: 'Rent doubled downtown; consequently, many cafés moved east.', collocation: 'consequently shifted' },
          { id: 'd27_i_v6', word: 'impractical', partOfSpeech: 'adjective', pronunciationGuide: '/ɪmˈpræktɪkəl/', meaning: 'difficult or unrealistic to use in real life', example: 'Carrying glass bottles up a mountain trail proved impractical.', collocation: 'impractical plan' },
        ],
        usefulPhrases: [
          { id: 'd27_i_p1', phrase: 'The passage implies that...', meaning: 'Standard way to introduce a text-backed inference', whenToUse: 'Explaining meaning not stated word-for-word', example: 'The passage implies that volunteers were unprepared for the rainy turnout.' },
          { id: 'd27_i_p2', phrase: 'While the data shows..., the author argues...', meaning: 'Separates verified facts from writer opinion clearly', whenToUse: 'Summarizing articles or balanced reports', example: 'While the data shows fewer late buses, the author argues weekend frequency still lags.' },
          { id: 'd27_i_p3', phrase: 'Taken in context...', meaning: 'Points back to the surrounding paragraph before defining a word', whenToUse: 'Checking whether a word has positive or negative nuance', example: 'Taken in context, "ambitious" here clearly means risky rather than inspiring.' },
        ],
        dialogue: {
          title: 'Separating Facts from Hype in a Neighborhood Blog',
          setting: 'Friends Nina and Carlos read an opinionated post about a new downtown café street.',
          lines: [
            { speaker: 'Carlos', text: 'Listen to this article: "Closing Elm Street to cars has turned our city center into an unforgettable paradise!"' },
            { speaker: 'Nina', text: 'Haha—clearly strong opinion words like "unforgettable paradise"! Does the writer include any actual facts further down?' },
            { speaker: 'Carlos', text: 'Wait—yes, paragraph three says pedestrian foot traffic rose 24% over summer, and three small bakeries extended their evening hours.' },
            { speaker: 'Nina', text: 'Now THAT’S credible evidence. Though what can we infer about nearby drivers if parking isn’t mentioned at all?' },
            { speaker: 'Carlos', text: 'Good catch—it might be a slightly one-sided post, so we shouldn’t assume everyone agrees until we check local transit feedback too.' },
          ],
        },
        speakingActivity: {
          title: 'Justify an Inference Aloud',
          instruction: 'Read this brief excerpt aloud, state one grounded inference, and point to the exact clue supporting it: "Every morning at 7:55, Mia’s laptop battery sat at 12%, yet she still lingered over two chapters of her paperback before checking the train app."',
          targetPhrase: 'Looking at the clues, we can reasonably infer that Mia values calm morning reading and isn’t rushing out the door yet—or perhaps works nearby—because she takes time for two full chapters even with a low battery.',
          followUpPrompt: 'Explain aloud why "an unforgettable paradise" counts as opinion rather than verifiable fact.',
          sampleResponse: 'Words like "unforgettable" and "paradise" reflect personal enthusiasm and value judgment; two visitors could walk the exact same street and disagree completely, unlike a measured percentage.',
          pronunciationTip: 'Pause briefly before "because" when linking your inference directly to textual clues.',
        },
        listeningActivity: {
          title: 'Book Club Discussion: Checking Source Credibility',
          speakerContext: 'Listen to community organizer Sam advising new newsletter writers.',
          scriptLines: [
            { speaker: 'Sam', text: 'When sharing neighborhood updates, always label recommendations separately from tested facts. Saying "Park benches need repainting" is an opinion—saying "Twelve benches along the north path show peeling paint" gives everyone concrete evidence.' },
            { speaker: 'Sam', text: 'Equally, watch prefixes when reading quick social posts: "misstated" means reported wrongly, whereas "overstated" means exaggerated.' },
            { speaker: 'Sam', text: 'Readers immediately trust writers who let clear facts speak before adding personal enthusiasm.' },
          ],
          questions: [
            { id: 'd27_i_l1', focus: 'main_idea', question: 'What is Sam’s core advice to newsletter writers?', options: ['Stop writing about parks', 'Separate testable facts cleanly from personal recommendations', 'Use stronger emotional adjectives', 'Only write one-word updates'], correctIndex: 1, explanation: 'Sam advises labeling concrete evidence clearly apart from opinions.' },
            { id: 'd27_i_l2', focus: 'detail', question: 'According to Sam, what is the difference between "misstated" and "overstated"?', options: ['They mean identical things', '"Misstated" means stated wrongly; "overstated" means exaggerated', '"Overstated" means whispered', 'Both mean omitted'], correctIndex: 1, explanation: 'Prefixes "mis-" (wrongly) and "over-" (too much) separate the two meanings.' },
            { id: 'd27_i_l3', focus: 'vocabulary', question: 'Which phrasing does Sam give as concrete evidence?', options: ['Benches look terrible', 'Twelve benches along the north path show peeling paint', 'Someone ought to fix everything', 'The park is an eyesore'], correctIndex: 1, explanation: 'Countable, observable details ("twelve benches", "peeling paint") constitute testable fact.' },
          ],
        },
        readingPassage: {
          title: 'The Quiet Return of Neighborhood Libraries',
          textType: 'Feature Article',
          paragraphs: [
            'A decade ago, commentators predicted that glowing e-readers would soon turn neighborhood libraries into outdated relics. Yet city records tell a surprisingly different story: last year, municipal branches across twelve mid-sized towns logged an 18% climb in evening study visits and weekend family workshops.',
            'Rather than competing purely on paperback shelves, many branches adapted pragmatically—loaning tool kits, hosting conversational language tables, and offering quiet desks without expecting visitors to buy coffee every hour. Critics occasionally complain that tighter budgets leave branches understaffed during busy Saturdays; even so, community demand has rarely looked healthier.',
          ],
        },
        readingQuestions: [
          { id: 'd27_i_r1', focus: 'vocabulary_in_context', question: 'In paragraph 1, what does "outdated relics" mean in context?', options: ['Expensive luxury hotels', 'Old-fashioned places no longer useful in modern life', 'Brand-new digital apps', 'Busy sports centers'], correctIndex: 1, explanation: 'Commentators expected e-readers to replace libraries, framing libraries as obsolete/outdated.' },
          { id: 'd27_i_r2', focus: 'main_idea', question: 'Why have neighborhood libraries grown busier according to paragraph 2?', options: ['They banned all computers', 'They adapted pragmatically by offering workshops, tool loans, and free study space', 'They started charging entry fees', 'Coffee shops closed globally'], correctIndex: 1, explanation: 'Paragraph 2 explains how practical services beyond books drew visitors.' },
          { id: 'd27_i_r3', focus: 'inference', question: 'What can we infer about libraries’ Saturday staffing from the final sentence?', options: ['Every branch has too many employees', 'High Saturday visitor turnout can strain available staff when budgets are tight', 'Branches close permanently on Saturdays', 'Nobody attends weekend workshops'], correctIndex: 1, explanation: '"Understaffed during busy Saturdays" implies high visitor demand outpaces staff size.' },
        ],
        writingActivity: {
          title: 'Write a Fact + Opinion Summary Paragraph',
          activityType: 'paragraph',
          instruction: 'Write a 90–120 word response summarizing the library article above. Separate two stated facts cleanly from one observation/opinion, and include one word using a prefix ("outdated", "understaffed", or "reimagined") naturally.',
          starterTemplate: 'Ten years ago, many predicted e-readers would make libraries obsolete; however, recent city data shows... Branches adapted by... While critics point out that..., the evidence suggests...',
          targetWordCount: '90–120 words',
          checklist: [
            'Accurately reported at least two factual details from the passage',
            'Identified the critics’ concern or an evidence-backed takeaway clearly',
            'Used clean linking words and accurate tense consistency',
          ],
          sampleResponse: 'Ten years ago, commentators predicted e-readers would turn local libraries into outdated spaces; however, recent city records show an 18% rise in evening study visits and weekend workshops across twelve towns. Rather than relying solely on books, libraries adapted practically by lending tools, hosting conversation tables, and providing calm workspaces without requiring purchases. While critics note that tight budgets leave some branches understaffed on busy Saturdays, the rising turnout indicates strong ongoing community value.',
        },
        guidedPractice: [
          { id: 'd27_i_gp1', instruction: 'Identify Fact or Opinion: "Last year municipal branches logged an 18% climb in evening study visits."', prompt: 'Classification + why:', modelAnswer: 'Fact — an 18% climb in recorded visits can be checked against city records.' },
          { id: 'd27_i_gp2', instruction: 'Decode using prefix + context: "Misguided cuts can leave evening desks understaffed."', prompt: '"Misguided" and "understaffed" mean:', modelAnswer: 'Misguided = poorly planned/wrongly directed; understaffed = lacking enough workers.' },
        ],
        interactiveExercises: [
          {
            id: 'd27_i_ex1',
            type: 'multiple_choice',
            prompt: 'Which statement is clearly an OPINION rather than a testable fact?',
            options: [
              'The branch opens at 9:00 a.m. Tuesday through Saturday.',
              'Saturday story hour attracts twenty-five families.',
              'Neighborhood libraries remain our city’s most inspiring public space.',
              'Visitors can borrow hand tools with a free card.',
            ],
            correctAnswer: 'Neighborhood libraries remain our city’s most inspiring public space.',
            hint: 'Look for a subjective value adjective ("most inspiring").',
            explanation: '"Most inspiring" expresses personal appreciation rather than a measurable figure.',
          },
          {
            id: 'd27_i_ex2',
            type: 'fill_in_blank',
            prompt: 'Use the right prefix to mean "wrongly understand": "Readers sometimes ___interpret polite silence as agreement."',
            correctAnswer: 'mis',
            acceptableAnswers: ['mis', 'misinterpret'],
            hint: '3-letter prefix meaning wrongly.',
            explanation: '"Misinterpret" means interpret inaccurately.',
          },
          {
            id: 'd27_i_ex3',
            type: 'identify_form',
            prompt: 'Which phrase signals a writer introducing a balanced counterpoint?',
            options: ['"Even so,"', '"First of all,"', '"For instance,"', '"Furthermore,"'],
            correctAnswer: '"Even so,"',
            hint: 'Means "nevertheless / despite that".',
            explanation: '"Even so" pivots cleanly after acknowledging a problem or criticism.',
          },
          {
            id: 'd27_i_ex4',
            type: 'reorder_words',
            prompt: 'Order the words into a precise inference statement.',
            correctAnswer: 'The passage implies budgets remain tight.',
            hint: 'Start with "The passage implies...".',
            explanation: '"The passage implies budgets remain tight" separates implied meaning cleanly.',
          },
          {
            id: 'd27_i_ex5',
            type: 'matching',
            prompt: 'Match each prefix-word to its accurate context meaning.',
            matchingPairs: [
              { left: 'understaffed', right: 'having too few workers on duty' },
              { left: 'overstated', right: 'exaggerated beyond the real facts' },
              { left: 'misleading', right: 'giving an inaccurate impression' },
              { left: 'reimagined', right: 'redesigned for a fresh purpose' },
            ],
            hint: 'Use under- (too little), over- (too much), mis- (wrong), re- (again).',
            explanation: 'Prefix recognition accelerates reading of intermediate articles.',
          },
        ],
        dailyQuiz: [
          { id: 'd27_int_q1', question: 'What separates a valid inference from a wild guess?', options: ['Length of the answer', 'Direct textual clues supporting a logical step', 'Personal feelings alone', 'Ignoring paragraph two'], correctIndex: 1, explanation: 'Inferences must stay grounded in concrete evidence inside the text.' },
          { id: 'd27_int_q2', question: 'Which word in "Neighborhood parks arguably offer the best weekend relaxation" clearly signals an opinion?', options: ['parks', 'weekend', 'arguably', 'neighborhood'], correctIndex: 2, explanation: 'Adverbs like "arguably" and superlatives like "the best" signal personal judgment rather than a neutral statistic.' },
          { id: 'd27_int_q3', question: 'In the library article, why were e-readers expected to harm physical libraries?', options: ['Commentators assumed digital books would make physical shelves obsolete', 'Libraries ran out of chairs', 'Paper stopped existing', 'Wi-Fi was banned'], correctIndex: 0, explanation: 'Paragraph 1 notes commentators predicted e-readers would make libraries outdated relics.' },
          { id: 'd27_int_q4', question: 'What does the prefix "under-" contribute to "underestimate"?', options: ['Above or too much', 'Wrongly backwards', 'Less than the real amount', 'Repeated twice'], correctIndex: 2, explanation: 'To underestimate means to judge lower than actual cost, difficulty, or value.' },
          { id: 'd27_int_q5', question: 'If an article praises a policy enthusiastically without mentioning any cost or downside, what should a careful reader check?', options: ['Font size only', 'Potential bias or missing perspectives', 'Whether commas exist', 'Nothing—assume it is complete'], correctIndex: 1, explanation: 'One-sided praise may reflect bias or omit practical trade-offs.' },
        ],
        commonMistakes: [
          { incorrect: 'Thinking "According to this blog post, X is the absolute best!" proves an objective fact.', correct: 'Notice whether the blog cites verifiable data or purely subjective praise.', why: 'Even confident phrasing can be pure opinion unless backed by checkable evidence.' },
          { incorrect: 'Over-inferring things the author never hinted at ("Library visitors hate coffee shops").', correct: 'Stick strictly to what the text supports ("Offering desks without requiring purchases attracts visitors").', why: 'Do not turn a neutral benefit into an invented hostility.' },
        ],
        revisionSummary:
          'Mature reading tracks paragraph structure, decodes words cleanly via prefixes and surrounding logic, distinguishes testable data from opinion, and keeps every inference tethered to text clues.',
        dailyChallenge: {
          title: 'Two-Highlighter Reading Check',
          task: 'Read one 300-word article on a city, lifestyle, or workplace topic and mentally tag three concrete facts versus two writer opinions/judgments.',
          successTip: 'Pay special attention to adjectives like "remarkable", "disappointing", or "overdue"—they almost always flag opinion!',
        },
        completionCriteria: [
          'Delivered a clue-backed inference explanation aloud',
          'Completed the Neighborhood Libraries passage questions',
          'Wrote a 90–120 word fact + opinion summary',
          'Scored at least 4/5 on the Day 27 Daily Quiz',
        ],
      },

      Advanced: {
        level: 'Advanced',
        cefrReference: 'C1-C2',
        title: 'Day 27 · Nuanced Argument Analysis, Connotation & Synthesis',
        subtitle: 'Evaluating authorial tone, word connotation, subtle assumptions, and cross-paragraph logic',
        introduction:
          'At C1–C2, skilled writers rarely announce "This is biased" or "Here is my hidden assumption." Instead, they shape reader judgment through deliberate word connotations ("frugal" vs. "stingy"), selective framing, subtle irony, and strategic concessions. Today hones your ability to read analytically: spotting rhetorical tone, decoding abstract vocabulary in context, and synthesizing complex viewpoints cleanly.',
        learningObjectives: [
          'Evaluate subtle differences in connotation ("streamlined" vs. "gutted", "persistent" vs. "stubborn") to read authorial attitude.',
          'Identify unstated assumptions and selective framing inside persuasive essays.',
          'Infer precise meanings of advanced abstract vocabulary from syntactic contrast and concession cues.',
          'Synthesize an author’s nuanced thesis without flattening caveats or counterarguments.',
        ],
        estimatedMinutes: 22,
        mainExplanation: {
          whatItMeans:
            'Analytical reading examines HOW a text builds persuasion—not merely WHAT it states. Connotation reveals attitude; structural concessions ("While undeniable..., this overlooks...") reveal where the author actually stands.',
          whenUsed:
            'Long-form essays, editorial commentary, policy briefs, strategic memos, and nuanced critiques.',
          howItWorks:
            '1) Connotation lens: Ask why a writer chose "curated" over "restricted", or "sprawling" over "generous"—word flavor exposes stance immediately. 2) Pivot tracking: In complex essays, the first paragraph often summarizes a popular view ONLY to complicate or dismantle it in paragraph 2 ("At first glance... Yet closer scrutiny reveals..."). Never mistake the introductory foil for the author’s thesis! 3) Syntactic clues for rare words: Colons, parenthetical appositives, and "rather than" contrasts usually encode exact definitions.',
          correctVsIncorrect: [
            { incorrect: 'Assuming paragraph 1’s popular claim ("Critics say X saves money") is the author’s own conclusion.', correct: 'Tracking whether paragraph 2 pivots ("Yet such savings prove illusory once...") before stating the author’s real thesis.', why: 'Advanced writers routinely open by steelmanning the view they plan to challenge.' },
            { incorrect: 'Equating neutral denotation with tone ("calculating" = "careful").', correct: 'Recognizing "calculating" carries skeptical/negative connotation while "prudent" carries approval.', why: 'Ignoring word connotation leads to misreading endorsement as criticism.' },
          ],
          whyMistakesHappen:
            'Readers moving fast treat opening claims as permanent theses or substitute dictionary synonyms without checking positive/negative emotional charge.',
          comparisons: [
            {
              relatedConcept: 'Authorial Foil vs. Core Thesis',
              differenceSummary: 'A foil summarizes conventional wisdom first so the author can sharpen their real argument by contrast.',
              contrastExampleA: 'Foil opener: "Conventional wisdom holds that longer hours signal dedication."',
              contrastExampleB: 'Author thesis after pivot: "Yet cross-team audits indicate late-night activity often masks unclear priorities."',
            },
          ],
          everydayUsageNotes: [
            'When encountering an unfamiliar C2 word inside a "not X, rather Y" frame, mirror the opposite of X cleanly before checking any glossary.',
          ],
        },
        grammarFocusSummary:
          'Synthesizes Concession & Contrast Clauses (M18 T03), Advanced Collocation & Connotation (M20 T05), and Analytical Text Critique (M20 T07).',
        grammarRules: [
          {
            ruleTitle: 'Spotting the Thesis Pivot ("Steelman -> Rebuttal")',
            pattern: 'Granted / Admittedly / Popular consensus holds [View A]. Yet / Closer examination suggests [Author Thesis B].',
            explanation: 'Concession adverbs ("admittedly", "undoubtedly") signal points the writer grants BEFORE introducing their true thesis.',
            examples: ['Admittedly, remote onboarding lowers travel overhead; nevertheless, new hires lose informal mentorship.'],
          },
          {
            ruleTitle: 'Connotation Pairs Sharing Core Denotation',
            pattern: 'Positive/Measured vs. Negative/Critical ("confident" vs. "arrogant" | "thrifty" vs. "tight-fisted")',
            explanation: 'Writers steer audience sympathy through subtle lexical selection.',
            examples: ['Calling a policy "agile" praises speed; calling the same policy "haphazard" critiques disorder.'],
          },
        ],
        vocabularyList: [
          { id: 'd27_a_v1', word: 'connotation', partOfSpeech: 'noun', pronunciationGuide: '/ˌkɒnəˈteɪʃən/', meaning: 'the emotional or cultural association a word carries beyond its literal definition', example: '"Youthful" carries a positive connotation, whereas "immature" carries a negative one.', collocation: 'carry a connotation' },
          { id: 'd27_a_v2', word: 'illusory', partOfSpeech: 'adjective', pronunciationGuide: '/ɪˈluːsəri/', meaning: 'appearing real or valuable at first glance yet actually misleading or false', example: 'Quick cost cuts proved illusory once repair bills doubled.', collocation: 'prove illusory' },
          { id: 'd27_a_v3', word: 'scrutiny', partOfSpeech: 'noun', pronunciationGuide: '/ˈskruːtəni/', meaning: 'careful, thorough inspection of details or claims', example: 'Under closer scrutiny, the survey relied on only thirty replies.', collocation: 'under close scrutiny' },
          { id: 'd27_a_v4', word: 'pragmatic', partOfSpeech: 'adjective', pronunciationGuide: '/præɡˈmætɪk/', meaning: 'focused on realistic, workable results rather than pure theory', example: 'Rather than chasing ideals, the council took a pragmatic approach.', collocation: 'pragmatic compromise' },
          { id: 'd27_a_v5', word: 'complacent', partOfSpeech: 'adjective', pronunciationGuide: '/kəmˈpleɪsənt/', meaning: 'unconcerned and overly satisfied, missing real risks ahead', example: 'Early popularity can tempt teams to grow complacent about quality.', collocation: 'grow complacent' },
          { id: 'd27_a_v6', word: 'unintended', partOfSpeech: 'adjective', pronunciationGuide: '/ˌʌnɪnˈtendɪd/', meaning: 'happening without being planned or wished for', example: 'Strict fee rules had the unintended effect of shrinking casual turnout.', collocation: 'unintended consequence' },
        ],
        usefulPhrases: [
          { id: 'd27_a_p1', phrase: 'At first glance..., yet closer scrutiny reveals...', meaning: 'Classic analytical pivot contrasting surface myth with deeper evidence', whenToUse: 'Unpacking counterintuitive articles or reports', example: 'At first glance, express lanes save time, yet closer scrutiny reveals bottlenecks at exits.' },
          { id: 'd27_a_p2', phrase: 'Carries an unmistakable critical undertone', meaning: 'Describes subtle negative slant achieved via word connotation', whenToUse: 'Explaining tone in essays or journalism', example: 'Calling the redesign "cosmetic" carries an unmistakable critical undertone.' },
          { id: 'd27_a_p3', phrase: 'Concedes X without abandoning Y', meaning: 'Describes balanced arguments that stay persuasive', whenToUse: 'Evaluating editorial fairness', example: 'The author concedes rising setup costs without abandoning the case for solar roofs.' },
        ],
        dialogue: {
          title: 'Unpacking Connotation in an Editorial',
          setting: 'Reading partners Maya and Leo inspect two competing headlines about a city transit fee.',
          lines: [
            { speaker: 'Maya', text: 'Look at the two local papers covering the exact same bus-pass hike: Paper A writes "Pragmatic Fare Adjustment Funds Night Routes."' },
            { speaker: 'Leo', text: 'And Paper B writes "Ill-Timed Fee Hike Hits Evening Commuters." Totally different connotation before reading a single statistic!' },
            { speaker: 'Maya', text: 'Right—"adjustment" sounds minor and reasonable, while "hike" and "hits" create urgency and frustration.' },
            { speaker: 'Leo', text: 'And notice paragraph two of Paper A: it concedes riders dislike higher fares, yet frames opposition as "short-sighted," nudging readers quietly toward approval.' },
            { speaker: 'Maya', text: 'Once you spot those framing words, reading news gets ten times sharper.' },
          ],
        },
        speakingActivity: {
          title: 'Critique Connotation & Thesis Pivot Aloud',
          instruction: 'Speak a concise 30-second analysis explaining how an author can critique an idea subtly using connotation and a concession pivot rather than blunt anger.',
          targetPhrase: 'Notice how calling a software update "cosmetic tinkering" instead of "a thoughtful refresh" immediately signals skepticism without raising the volume. Paired with an opening concession like "Admittedly, the layout looks cleaner," the writer sounds fair yet unmistakably critical.',
          followUpPrompt: 'Verbally explain why readers should never treat paragraph 1’s opening consensus as the author’s final thesis before reading paragraph 2.',
          sampleResponse: 'Writers often summarize the popular view first as a rhetorical foil; the real thesis usually lands right after a contrast turn like "yet closer scrutiny suggests."',
          pronunciationTip: 'Contrast paired terms cleanly ("cosmetic tinkering" vs. "thoughtful refresh") with deliberate pause and emphasis.',
        },
        listeningActivity: {
          title: 'Mini-Lecture: Reading Beneath Neutral-Looking Reports',
          speakerContext: 'Listen to Professor Ortiz discussing hidden assumptions in workplace reports.',
          scriptLines: [
            { speaker: 'Ortiz', text: 'Even reports packed with bar charts make quiet assumptions. Suppose an internal memo celebrates a "40% jump in resolved support tickets."' },
            { speaker: 'Ortiz', text: 'On the surface, productivity soared. Yet an analytical reader asks immediately: did customers actually get better answers, or did agents start closing complicated tickets prematurely just to hit a quota?' },
            { speaker: 'Ortiz', text: 'Look carefully at what metrics get omitted alongside what gets spotlighted—absent numbers often carry half the real story.' },
          ],
          questions: [
            { id: 'd27_a_l1', focus: 'main_idea', question: 'What is Professor Ortiz’s central lesson for analytical readers?', options: ['Bar charts are always fake', 'Look for hidden assumptions and omitted metrics behind impressive statistics', 'Avoid reading workplace memos', 'Support agents never work hard'], correctIndex: 1, explanation: 'Ortiz stresses questioning what a celebrated statistic might leave unmeasured.' },
            { id: 'd27_a_l2', focus: 'detail', question: 'What unintended behavior could cause a 40% jump in closed tickets?', options: ['Deleting customer emails', 'Closing complex issues prematurely to meet quotas', 'Hiring ten thousand bots', 'Shortening office hours'], correctIndex: 1, explanation: 'She notes agents might close tricky tickets early just to hit numeric targets.' },
            { id: 'd27_a_l3', focus: 'vocabulary', question: 'What does "prematurely" mean in this context?', options: ['Too loudly', 'Too early, before the problem was truly solved', 'By mistake on Fridays', 'Very expensively'], correctIndex: 1, explanation: 'Closing tickets prematurely means closing them before genuine resolution.' },
          ],
        },
        readingPassage: {
          title: 'The Paradox of Effortless Convenience',
          textType: 'Analytical Essay',
          paragraphs: [
            'Conventional wisdom celebrates frictionless living—one-tap deliveries, instant groceries, and automated reminders that erase tiny daily delays. Undoubtedly, sparing busy households routine errands frees valuable evening hours. Yet beneath that smooth surface lies an unintended psychological shift: when every minor wait disappears, patience itself grows fragile.',
            'Closer scrutiny of neighborhood habits reveals how small frictions—chatting briefly while waiting for coffee, walking ten minutes to a corner grocer—once anchored informal community trust. Treating every slow minute as a defect to eliminate can render cities superficially efficient while quietly thinning the casual encounters that make neighborhoods feel alive.',
          ],
        },
        readingQuestions: [
          { id: 'd27_a_r1', focus: 'main_idea', question: 'What is the essay’s central argument after its opening concession?', options: ['One-tap apps should be outlawed', 'Eliminating every small daily wait can erode patience and weaken casual neighborhood ties', 'Evening hours are always wasted', 'Corner grocers never sell fresh food'], correctIndex: 1, explanation: 'After conceding saved time, the author argues removing small frictions weakens patience and community trust.' },
          { id: 'd27_a_r2', focus: 'vocabulary_in_context', question: 'In paragraph 2, why does "superficially efficient" carry a critical connotation?', options: ['It praises deep perfection', 'It implies efficiency exists only on the surface while harming social warmth underneath', 'It measures train speed', 'It means free of charge'], correctIndex: 1, explanation: '"Superficially" paired with "quietly thinning casual encounters" signals a hollow surface benefit.' },
          { id: 'd27_a_r3', focus: 'inference', question: 'What role does the sentence starting "Undoubtedly, sparing busy households..." play?', options: ['It proves the author hates families', 'It acts as a fair concession before introducing the counter-argument', 'It contradicts paragraph 2 by mistake', 'It lists grocery prices'], correctIndex: 1, explanation: 'Conceding real benefits first makes the subsequent critique appear measured and credible.' },
        ],
        writingActivity: {
          title: 'Write a Nuanced Critical Synthesis',
          activityType: 'paragraph',
          instruction: 'Write a 110–145 word analytical response summarizing "The Paradox of Effortless Convenience." Identify the author’s concession, explain the core thesis in your own words, and analyze how one word choice ("fragile", "superficially", or "defect") reveals authorial stance.',
          starterTemplate: 'In "The Paradox of Effortless Convenience," the writer initially concedes that... However, the essay pivots to argue that... Notably, the author’s choice of the phrase "..." reveals a measured concern that...',
          targetWordCount: '110–145 words',
          checklist: [
            'Distinguished the opening concession from the central thesis clearly',
            'Paraphrased without copying full sentences verbatim',
            'Analyzed specific word connotation accurately',
          ],
          sampleResponse: 'In "The Paradox of Effortless Convenience," the author opens by conceding that one-tap conveniences genuinely rescue time for busy households. Yet the essay quickly pivots beyond that conventional view, arguing that eradicating minor delays produces unintended social costs: weakened patience and fewer spontaneous neighborhood interactions. Notably, describing speed-focused design as merely "superficially efficient" carries an unmistakable critical undertone. By contrasting surface speed with "thinning casual encounters," the writer warns readers not to confuse frictionless logistics with thriving community life.',
        },
        guidedPractice: [
          { id: 'd27_a_gp1', instruction: 'Contrast the connotation of calling a small shop’s inventory "curated" vs. "skimpy".', prompt: 'Connotation contrast:', modelAnswer: '"Curated" implies thoughtful, tasteful selection; "skimpy" implies disappointing shortage.' },
          { id: 'd27_a_gp2', instruction: 'What does "Yet closer scrutiny reveals..." tell you about the sentence BEFORE it?', prompt: 'Structural role:', modelAnswer: 'The previous sentence presented an appealing surface belief or foil that the author is about to complicate.' },
        ],
        interactiveExercises: [
          {
            id: 'd27_a_ex1',
            type: 'multiple_choice',
            prompt: 'Which pair shares similar literal meaning yet conveys OPPOSITE writer attitudes (positive vs. negative)?',
            options: [
              'table / desk',
              'resolute / stubborn',
              'morning / afternoon',
              'bus / train',
            ],
            correctAnswer: 'resolute / stubborn',
            hint: 'Both describe sticking firmly to a decision, with opposite judgments.',
            explanation: '"Resolute" admires steady determination; "stubborn" criticizes inflexibility.',
          },
          {
            id: 'd27_a_ex2',
            type: 'fill_in_blank',
            prompt: 'Complete the analytical critique: "Early sales gains proved ___ once return rates spiked in May."',
            correctAnswer: 'illusory',
            acceptableAnswers: ['illusory', 'temporary'],
            hint: 'C1 adjective meaning deceptive / false upon closer check.',
            explanation: '"Proved illusory" cleanly captures gains that disappeared under scrutiny.',
          },
          {
            id: 'd27_a_ex3',
            type: 'identify_form',
            prompt: 'In an essay, what structural job does "Granted, automated tools trim costs..." perform?',
            options: ['Final conclusion', 'Concession acknowledging a valid point before pivoting', 'Irrelevant anecdote', 'Vocabulary definition'],
            correctAnswer: 'Concession acknowledging a valid point before pivoting',
            hint: '"Granted" works like "Admittedly".',
            explanation: 'Conceding a genuine strength establishes credibility before raising drawbacks.',
          },
          {
            id: 'd27_a_ex4',
            type: 'reorder_words',
            prompt: 'Arrange the words into an analytical observation on connotation.',
            correctAnswer: 'Word choice subtly shapes reader sympathy.',
            hint: 'Start with "Word choice subtly...".',
            explanation: 'Loaded nouns and adjectives subtly steer how readers judge events.',
          },
          {
            id: 'd27_a_ex5',
            type: 'matching',
            prompt: 'Match each analytical term to its practical reading function.',
            matchingPairs: [
              { left: 'Connotation', right: 'Emotional slant beyond literal dictionary meaning' },
              { left: 'Opening foil', right: 'Popular belief cited before the author’s real pivot' },
              { left: 'Concession cue ("Admittedly")', right: 'Fairly grants one opposing merit before rebutting' },
              { left: 'Omitted metric', right: 'Important aspect left unmeasured by a headline figure' },
            ],
            hint: 'Connect each concept to how persuasive prose works.',
            explanation: 'Spotting these mechanics elevates critical reading across all genres.',
          },
        ],
        dailyQuiz: [
          { id: 'd27_adv_q1', question: 'Why should readers watch closely for "Yet", "Nevertheless", and "Closer scrutiny" after paragraph 1?', options: ['They end the article immediately', 'They often mark where the author leaves a popular foil and states their actual thesis', 'They introduce dictionary glossaries', 'They delete previous claims'], correctIndex: 1, explanation: 'Complex essays regularly open with consensus views before pivoting to their core thesis.' },
          { id: 'd27_adv_q2', question: 'Which adjective conveys a negative connotation for saving money?', options: ['Prudent', 'Resourceful', 'Stingy', 'Thrifty'], correctIndex: 2, explanation: '"Stingy" criticizes unwillingness to spend fairly, unlike "prudent" or "thrifty".' },
          { id: 'd27_adv_q3', question: 'In the convenience essay, what unintended side effect does frictionless life produce?', options: ['Lower battery life', 'Fragile patience and fewer casual community encounters', 'Longer grocery lines', 'Higher bus fares'], correctIndex: 1, explanation: 'Removing small waits quietly reduces everyday social trust and patience.' },
          { id: 'd27_adv_q4', question: 'When a memo touts "40% faster ticket closures," what critical question should a C1 reader ask?', options: ['What font was used?', 'Were issues genuinely resolved, or closed early just to meet targets?', 'Did managers use blue ink?', 'How heavy is the printer?'], correctIndex: 1, explanation: 'Unmeasured quality metrics reveal whether speed harmed real outcomes.' },
          { id: 'd27_adv_q5', question: 'What does "complacent" mean in "Early success can make teams complacent"?', options: ['Deeply worried', 'Overly comfortable and blind to emerging risks', 'Eager to learn', 'Carefully skeptical'], correctIndex: 1, explanation: 'Complacency lowers vigilance after early wins.' },
        ],
        commonMistakes: [
          { incorrect: 'Quoting the opening foil ("Conventional wisdom says instant living saves hours") as the author’s main point.', correct: 'Summarize the full arc: the author concedes saved hours yet warns against eroded community trust.', why: 'Always check whether paragraph 1 is setting up a contrast.' },
          { incorrect: 'Treating all synonyms ("frugal / stingy", "frank / blunt") as interchangeable in tone.', correct: 'Match word connotation strictly to the speaker’s attitude.', why: 'Swapping connotation distorts meaning in summaries and writing alike.' },
        ],
        revisionSummary:
          'Critical reading tracks thesis pivots past opening concessions, weighs unmeasured assumptions behind metrics, and decodes authorial stance through word connotation.',
        dailyChallenge: {
          title: 'Headline Framing Comparison',
          task: 'Pick one real news story today and compare how two different articles describe the same event—list three loaded verbs or adjectives each writer chose and explain their connotation.',
          successTip: 'Notice how headlines alone often reveal whether a piece aims to inform neutrally or persuade emotionally.',
        },
        completionCriteria: [
          'Delivered a 30-second spoken connotation analysis',
          'Completed the Paradox of Effortless Convenience questions',
          'Wrote a 110–145 word analytical synthesis',
          'Scored at least 4/5 on the Day 27 Daily Quiz',
        ],
      },
    },
  },
];
