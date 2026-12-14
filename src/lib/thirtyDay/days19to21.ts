import { ThirtyDayFullDayContent } from '../../types/englishAcademy';

export const THIRTY_DAY_BATCH_19_21: ThirtyDayFullDayContent[] = [
  // =========================================================================
  // DAY 19 — Telephone, Messaging & Social Conversations
  // =========================================================================
  {
    dayNumber: 19,
    dayId: 'day_19',
    weekLabel: 'Week 3 · Practical English in Real Life',
    weekTheme: 'Telephone, Messaging & Social Conversations',
    levels: {
      Beginner: {
        level: 'Beginner',
        cefrReference: 'A1-A2',
        title: 'Day 19 · Phone Calls, Text Messages & Friendly Small Talk',
        subtitle: 'Starting phone calls ("Speaking!"), asking someone to wait ("Hold on"), leaving voicemails, and natural tag checks',
        introduction:
          'Phone calls feel harder than face-to-face talks because you cannot see gestures or smiles! Today you will learn standard English phone greetings ("This is Nadia calling"), how to handle poor signal ("Could you speak up a little?"), short clear text messages, and friendly conversation-keepers.',
        learningObjectives: [
          'Answer and introduce yourself on the phone cleanly ("Hello, this is Leo" — never *"I am Leo"* right at pickup).',
          'Handle common phone situations: asking for someone, leaving a short message, or checking bad audio.',
          'Write polite, clear text messages for plans, delays, and quick confirmations.',
          'Keep casual small talk moving warmly with simple follow-up questions ("How about you?", "Is that right?").',
        ],
        estimatedMinutes: 25,
        mainExplanation: {
          whatItMeans:
            'Telephone and messaging English relies on crisp fixed scripts that help callers identify speakers quickly without visual cues.',
          whenUsed:
            'Calling clinics, restaurants, neighbors, delivery drivers, and texting friends or classmates.',
          howItWorks:
            '1) On the phone, identify yourself with "This is [Name]" ("Hi, this is Maya calling")—and when someone asks for you, say "Speaking!" 2) Asking for someone: "May I speak with Ben, please?" 3) Checking audio: "Sorry, you’re breaking up slightly—could you repeat that?"',
          correctVsIncorrect: [
            { incorrect: 'Hello, I am Omar. Wait one minute, I give phone to Sara.', correct: 'Hello, this is Omar. Hold on a moment, please—I’ll pass the phone to Sara.', why: 'Phone introductions use "This is [Name]" and "Hold on a moment" sounds natural.' },
            { incorrect: 'Wait I call you after ten minutes.', correct: 'I’ll call you back in ten minutes.', why: 'Return phone calls use "call [someone] back in [time]".' },
          ],
          whyMistakesHappen:
            'Translating "I am [Name]" or "Wait me" literally into phone calls sounds abrupt or confusing without seeing faces.',
          comparisons: [
            {
              relatedConcept: 'In-Person Greeting vs. Phone Greeting',
              differenceSummary: 'Face-to-face uses "Hi, I’m Maya"; over the phone uses "Hi, this is Maya" or "Maya speaking."',
              contrastExampleA: 'In person: Hi! I’m Maya, nice to meet you.',
              contrastExampleB: 'On phone: Hello, Maya speaking! / Hi, this is Maya calling about Tuesday.',
            },
          ],
          everydayUsageNotes: [
            'Short text sign-offs that sound friendly and natural: "Let me know!", "See you soon!", "Running 5 mins late—sorry!".',
          ],
        },
        grammarFocusSummary:
          'Connects Greeting/Punctuation Accuracy (M01 T08), Polite Questions & Tag Checks (M15 T04), and Simple Reported Requests ("Tell him I called" M17 T06).',
        grammarRules: [
          {
            ruleTitle: 'Core Phone Call Phrases',
            pattern: 'This is [Name] calling. | Speaking! | Could I leave a message? | I’ll call you back.',
            explanation: 'Keep openings clear and end calls politely with "Thanks for calling!" or "Talk soon!".',
            examples: ['May I speak with Nadia?', 'Hold on, please—I’ll get her.', 'Sorry, wrong number!'],
          },
          {
            ruleTitle: 'Friendly Small-Talk Follow-Ups & Tags',
            pattern: 'It’s lovely today, isn’t it? | You live nearby, don’t you? | How about you?',
            explanation: 'Short tag questions invite the other person warmly into the chat.',
            examples: ['The coffee here is great, isn’t it?', 'I’m studying design—how about you?'],
          },
        ],
        vocabularyList: [
          { id: 'd19_b_v1', word: 'voicemail', partOfSpeech: 'noun', pronunciationGuide: '/ˈvɔɪsmeɪl/', meaning: 'a recorded phone message left when someone cannot answer', example: 'Nobody picked up, so I left a short voicemail.', collocation: 'leave a voicemail' },
          { id: 'd19_b_v2', word: 'signal', partOfSpeech: 'noun', pronunciationGuide: '/ˈsɪɡnəl/', meaning: 'phone or wireless connection strength', example: 'Sorry, the signal is weak inside the elevator!', collocation: 'weak signal' },
          { id: 'd19_b_v3', word: 'hang up', partOfSpeech: 'phrasal verb', pronunciationGuide: '/hæŋ ʌp/', meaning: 'to end a phone call', example: 'Hold on, don’t hang up yet—let me check my calendar!', collocation: 'hang up the phone' },
          { id: 'd19_b_v4', word: 'call back', partOfSpeech: 'phrasal verb', meaning: 'to phone someone again later', example: 'I’m on the bus right now—can I call you back at six?', collocation: 'call someone back' },
          { id: 'd19_b_v5', word: 'available', partOfSpeech: 'adjective', pronunciationGuide: '/əˈveɪləbəl/', meaning: 'free and ready to talk or meet', example: 'Is Dr. Lin available for a quick question?', collocation: 'available to talk' },
          { id: 'd19_b_v6', word: 'extension', partOfSpeech: 'noun', pronunciationGuide: '/ɪkˈstenʃən/', meaning: 'a specific internal office phone number', example: 'Please dial extension 204 for reception.', collocation: 'dial an extension' },
        ],
        usefulPhrases: [
          { id: 'd19_b_p1', phrase: 'Hold on a moment, please.', meaning: 'Polite request asking a caller to wait briefly', whenToUse: 'Checking notes or passing the phone to someone', example: 'Hold on a moment, please—let me check Friday’s schedule.' },
          { id: 'd19_b_p2', phrase: 'Sorry, you’re breaking up a little.', meaning: 'Telling a caller the sound is cutting in and out', whenToUse: 'Bad cell reception or noisy streets', example: 'Sorry, you’re breaking up a little—could you repeat the street number?' },
          { id: 'd19_b_p3', phrase: 'I’ll text you the details.', meaning: 'Closing a quick call with a helpful follow-up', whenToUse: 'Sending addresses, times, or links cleanly', example: 'Great talking with you—I’ll text you the details right after we hang up!' },
        ],
        dialogue: {
          title: 'Calling to Book a Haircut',
          setting: 'Nora calls a neighborhood salon on Tuesday morning.',
          lines: [
            { speaker: 'Reception', text: 'Good morning, Elm Hair Studio, Sam speaking. How can I help?' },
            { speaker: 'Nora', text: 'Hi Sam! This is Nora calling. Is Maya available for a quick trim this Thursday afternoon?' },
            { speaker: 'Reception', text: 'Hold on a moment, please—let me check her book. Yes, she has an opening at 3:30!' },
            { speaker: 'Nora', text: 'Wait, sorry, you broke up slightly—did you say 3:30 or 4:30?' },
            { speaker: 'Reception', text: '3:30 p.m.! Should I put your name down?' },
            { speaker: 'Nora', text: 'Yes, please! Thank you, Sam—have a lovely day!' },
          ],
        },
        speakingActivity: {
          title: 'Voicemail & Phone Greeting Practice',
          instruction: 'Speak a crisp 20-second voicemail leaving your name, reason for calling, phone number placeholder, and a polite callback request.',
          targetPhrase: 'Hi Ben, this is Elena calling about Saturday’s picnic. Could you please call me back when you’re free? Thanks—talk soon!',
          followUpPrompt: 'Record a 2-sentence small-talk opener using one friendly tag question ("...isn’t it? / ...don’t you?").',
          sampleResponse: 'Hi! Warm weather is finally arriving, isn’t it? By the way, you take the morning train to Elm Street too, don’t you?',
          pronunciationTip: 'Pause neatly between digits or details on voicemails so listeners don’t have to replay.',
        },
        listeningActivity: {
          title: 'Leaving a Message at a Clinic',
          speakerContext: 'Listen to Leo calling a dental office and speaking with reception.',
          scriptLines: [
            { speaker: 'Desk', text: 'BrightSmile Dental, Elena speaking.' },
            { speaker: 'Leo', text: 'Hi Elena, this is Leo Chen. May I speak with Dr. Patel about tomorrow’s check-up?' },
            { speaker: 'Desk', text: 'She’s with a patient right now, Leo. Can I take a message or have her call you back after two?' },
            { speaker: 'Leo', text: 'Please tell her I need to move my 10:00 a.m. slot to 11:30 if available. She can call me back or text me anytime!' },
          ],
          questions: [
            { id: 'd19_b_l1', focus: 'main_idea', question: 'Why does Leo call BrightSmile Dental?', options: ['To cancel permanently', 'To ask about moving tomorrow’s appointment time', 'To order toothpaste', 'To complain about signal'], correctIndex: 1, explanation: 'He asks to move his 10:00 a.m. slot to 11:30.' },
            { id: 'd19_b_l2', focus: 'detail', question: 'Why can’t Dr. Patel speak right away?', options: ['She is on holiday', 'She is currently with a patient', 'Her phone broke', 'The clinic is closed'], correctIndex: 1, explanation: 'Elena says "She’s with a patient right now."' },
            { id: 'd19_b_l3', focus: 'vocabulary', question: 'When can Dr. Patel call Leo back?', options: ['Tomorrow evening', 'After two o’clock', 'Next Monday', 'Only in cash'], correctIndex: 1, explanation: '"Have her call you back after two."' },
          ],
        },
        readingPassage: {
          title: 'Clean Text Messages Everyone Loves Getting',
          textType: 'Digital Etiquette Tip',
          paragraphs: [
            'Short text messages save phone calls for bigger talks, yet vague texts like "Hey" followed by silence leave friends guessing why you wrote. Putting your main point in one friendly message—"Hi Sam! Are we still on for coffee at four? No worries if you’re busy!"—gives your friend everything they need to reply in ten seconds.',
            'Similarly, if traffic delays you, text early rather than at meeting time: "Bus is slow—running about 10 mins late! So sorry, see you soon!" Clear, kind updates build reliability.',
          ],
        },
        readingQuestions: [
          { id: 'd19_b_r1', focus: 'main_idea', question: 'Why should text messages include your main question right away?', options: ['To avoid using capital letters', 'So the other person can understand and answer quickly without guessing', 'To make texts longer', 'To replace phone calls completely'], correctIndex: 1, explanation: 'Paragraph 1 notes clear complete texts let friends reply in seconds.' },
          { id: 'd19_b_r2', focus: 'detail', question: 'When should you text if traffic slows you down?', options: ['Thirty minutes after arrival', 'As early as possible before the meeting time', 'Never text when late', 'Only next morning'], correctIndex: 1, explanation: 'Paragraph 2 advises "text early rather than at meeting time."' },
          { id: 'd19_b_r3', focus: 'vocabulary_in_context', question: 'What does "Are we still on for coffee?" mean?', options: ['Are we drinking coffee on the floor?', 'Are our plans for coffee still happening as agreed?', 'Did you pay for coffee?', 'Is the café open?'], correctIndex: 1, explanation: '"Are we still on for..." confirms scheduled plans.' },
        ],
        writingActivity: {
          title: 'Two Everyday Messages (Late Update + Friendly Invite)',
          activityType: 'sentence',
          instruction: 'Write two short, friendly real-world messages (3 sentences each): (1) a clear text telling a friend you are running 10 minutes late, and (2) a polite phone voicemail leaving your name, question, and callback request.',
          starterTemplate: 'Text: Hi Maya! Just a quick heads-up—...\nVoicemail: Hello, this is ... calling about ...\nCould you please call me back ...?',
          targetWordCount: '45–75 words',
          checklist: [
            'Did phone introductions use "This is [Name]" instead of *"I am [Name]"*?',
            'Did callback phrases use "call me back" cleanly?',
            'Are both messages warm, clear, and complete?',
          ],
          sampleResponse: 'Text: Hi Maya! Just a quick heads-up—my bus got stuck near Oak Street, so I’m running about ten minutes late! So sorry, see you at the café soon! Voicemail: Hello, this is Ben Ortiz calling about Saturday’s library volunteer shift. Could you please call me back when you’re available? Thank you—talk soon!',
        },
        guidedPractice: [
          { id: 'd19_b_gp1', instruction: 'Fix beginner phone & small-talk slips', prompt: 'Hello, I am Sara! Wait me one minute, I call you back after five minutes.', modelAnswer: 'Hello, this is Sara! Hold on a minute, please—or I’ll call you back in five minutes.' },
          { id: 'd19_b_gp2', instruction: 'Add a friendly tag question to keep small talk moving', prompt: 'This park is peaceful today, ___?', modelAnswer: 'This park is peaceful today, isn’t it?' },
        ],
        interactiveExercises: [
          { id: 'd19_b_ex1', type: 'multiple_choice', prompt: 'You answer your own phone and someone asks "May I speak with Leo?" What do you reply naturally?', options: ['I am Leo!', 'Speaking!', 'Hold off!', 'Wrong number!'], correctAnswer: 'Speaking!', acceptableAnswers: ['Speaking!'], hint: 'One crisp standard word confirming you are the person asked for.', explanation: '"Speaking!" (or "This is Leo!") is standard polite phone English.' },
          { id: 'd19_b_ex2', type: 'fill_in_blank', prompt: 'Complete the poor-audio phrase: "Sorry, you’re breaking ___ slightly—could you repeat that?" (one particle)', correctAnswer: 'up', acceptableAnswers: ['up'], hint: 'Signal cutting out = breaking ___.', explanation: '"Breaking up" describes choppy phone audio.' },
          { id: 'd19_b_ex3', type: 'sentence_correction', prompt: 'Fix the phone & tag errors: "Hello, I am Lina calling. Nice weather today, isn’t he?"', correctAnswer: 'Hello, this is Lina calling. Nice weather today, isn’t it?', acceptableAnswers: ['Hello, this is Lina calling. Nice weather today, isn’t it'], hint: 'Phone opener = "This is [Name]"; weather pronoun = "it".', explanation: 'Fixes caller identification and tag pronoun.' },
          { id: 'd19_b_ex4', type: 'reorder_words', prompt: 'Put the polite callback message in order:', correctAnswer: 'Could you ask him to call me back?', acceptableAnswers: ['Could you ask him to call me back'], hint: 'Open with "Could you ask him..."', explanation: 'Clear polite message request.' },
          {
            id: 'd19_b_ex5',
            type: 'matching',
            prompt: 'Match each phone/text moment to its best natural phrase:',
            matchingPairs: [
              { left: 'Asking caller to wait briefly', right: 'Hold on a moment, please.' },
              { left: 'Checking if meetup still stands', right: 'Are we still on for four?' },
              { left: 'Ending a call politely', right: 'Talk soon—thanks for calling!' },
              { left: 'Confirming you are the listener', right: 'Yes, speaking!' },
            ],
            hint: 'Notice wait, confirm plans, sign-off, and pickup.',
            explanation: 'Fixed social scripts remove hesitation on the phone.',
          },
        ],
        dailyQuiz: [
          { id: 'd19_beg_q1', question: 'How do you politely introduce yourself at the start of a phone call?', options: ['Wait me, I am Maya.', 'Hello, this is Maya calling.', 'My phone is Maya.', 'Maya talks now.'], correctIndex: 1, explanation: '"This is [Name] calling" is clear and natural.' },
          { id: 'd19_beg_q2', question: 'Complete: "I’m stepping onto the subway—can I ___ you ___ in fifteen minutes?"', options: ['hang / up', 'call / back', 'break / up', 'hold / on'], correctIndex: 1, explanation: '"Call someone back" = return a phone call later.' },
          { id: 'd19_beg_q3', question: 'Which tag question matches "You live near Central Park, ___?"', options: ["aren't you", "isn't it", "don't you", "didn't you"], correctIndex: 2, explanation: 'Present Simple positive "You live" takes negative tag "don’t you?".' },
          { id: 'd19_beg_q4', question: 'What do you say when cell reception cuts in and out?', options: ["Sorry, you're hanging up!", "Sorry, you're breaking up a little.", "Sorry, leave a voicemail.", "Sorry, dial extension one."], correctIndex: 1, explanation: '"Breaking up" describes choppy voice reception.' },
          { id: 'd19_beg_q5', question: 'Which short text best confirms Saturday’s lunch plan?', options: ['Hi.', 'Are we still on for lunch at noon Saturday?', 'Hold on!', 'Wait me lunch.'], correctIndex: 1, explanation: 'Putting time and clear question upfront makes replying easy.' },
        ],
        commonMistakes: [
          { incorrect: 'Please wait until I back call you.', correct: 'Please wait—I’ll call you back soon.', why: 'Order is always "call + [person] + back", never *"back call"*.', },
          { incorrect: 'Sorry, I cut off the phone by mistake—I hung down!', correct: 'Sorry, we got cut off by mistake—I didn’t mean to hang up!', why: 'Ending a call is "hang up", and dropped signal is "we got cut off".' },
        ],
        revisionSummary: 'Day 19 built real-world phone, text, and small-talk fluency: "This is [Name]", "Speaking!", "Hold on / breaking up", clean texts, and warm tag checks.',
        dailyChallenge: {
          title: '30-Second Voicemail & Small Talk',
          task: 'Record one crisp voicemail asking a friend to call you back tonight, followed by two small-talk tag sentences ("...isn’t it? / ...don’t you?").',
          successTip: 'Keep tag intonation rising slightly when genuinely checking!',
        },
        completionCriteria: ['Master phone & text scripts', 'Finish audio & reading quizzes', 'Pass 5 exercises', 'Score 70%+ on Quiz'],
      },
      Intermediate: {
        level: 'Intermediate',
        cefrReference: 'B1-B2',
        title: 'Day 19 · Reported Messages, Active Listening & Navigating Tricky Chats',
        subtitle: 'Passing along phone messages accurately ("She asked if we could..."), sustaining small talk smoothly, and graceful exit lines',
        introduction:
          'Half of everyday phone and chat English happens AFTER you hang up—telling a teammate what someone asked or checking whether a message got through! Today covers clean reported statements/questions, natural follow-up phrases that keep conversations flowing ("How did that go?"), and polite ways to wrap up a long call without feeling rude.',
        learningObjectives: [
          'Report phone and text messages cleanly using backshifted tenses and "ask/tell + object + to" ("He asked me to call him back after four").',
          'Keep social conversations warm with active-listening reactions ("No way!", "How did that turn out?", "That makes total sense").',
          'Wrap up calls or long chats gracefully ("I should let you get back to your day, though let’s catch up Friday!").',
          'Avoid "say/tell" errors like *"He said me that..."* or *"She told that..."*.',
        ],
        estimatedMinutes: 25,
        mainExplanation: {
          whatItMeans:
            'Reported speech turns direct messages into accurate updates ("Sam texted that he’s running late"), while active-listening reactions keep chats lively and balanced.',
          whenUsed:
            'Passing reception messages to coworkers, updating partners after phone calls, networking events, and polite text threads.',
          howItWorks:
            '1) Say vs. Tell vs. Ask: "TELL" needs a person immediately after it ("She told ME that..."); "SAY" does not ("She said [that] she’d arrive at six"). Requests use "asked [person] to [verb]" ("He asked me to forward the link"). 2) Polite call exit: summarize + thank + release ("Anyway, I won’t keep you any longer—I’ll shoot you that address in a minute!").',
          correctVsIncorrect: [
            { incorrect: 'Nora said me that she will call back, and asked what time does the class start.', correct: 'Nora told me (that) she would call back, and asked what time the class started.', why: '"Tell + person" replaces *"say + person"*, "will" shifts to "would", and reported questions keep statement order without "does".' },
          ],
          whyMistakesHappen:
            'Learners often blend "say" and "tell" (*"He said me"*) or leave direct question order inside reported questions (*"She asked where is the office"*).',
          comparisons: [
            {
              relatedConcept: 'Say vs. Tell vs. Ask in Reported Messages',
              differenceSummary: 'Say + message | Tell + person + message | Ask + person + to V / if+clause.',
              contrastExampleA: 'Elena said she’d be ten minutes late. (or: Elena told me she’d be...)',
              contrastExampleB: 'She asked me to save a seat near the front.',
            },
          ],
          everydayUsageNotes: [
            'When an audio glitch drops a call mid-sentence, text/redial with: "Looks like we got cut off! As I was saying..."',
          ],
        },
        grammarFocusSummary:
          'Deepens Reported Speech & Embedded Requests (M17 T06), Tag Intonation (M15 T04), and Conversational Cohesion.',
        grammarRules: [
          {
            ruleTitle: 'Passing Along Phone Messages',
            pattern: 'tell [person] + clause | say + clause | ask [person] + (not) to + V | ask if/whether + S + V',
            explanation: 'Never put a bare object pronoun directly after "say" (*"said me"*); drop "does/did" in reported questions.',
            examples: ['Sam told me he was stuck in traffic.', 'The receptionist asked whether you needed an earlier slot.'],
          },
          {
            ruleTitle: 'Conversational Turn-Taking & Graceful Exits',
            pattern: 'Speaking of which... | By the way... | Anyway, I should let you get back to...',
            explanation: 'Bridge topics smoothly and end calls warmly so nobody feels brushed off.',
            examples: ['Oh, how did your interview go?', 'Anyway, I won’t keep you—great catching up!'],
          },
        ],
        vocabularyList: [
          { id: 'd19_i_v1', word: 'relay', partOfSpeech: 'verb / noun', pronunciationGuide: '/ˈriːleɪ/', meaning: 'to pass a message or information on from one person to another', example: 'Could you relay my message to Maya when she gets off her call?', collocation: 'relay a message' },
          { id: 'd19_i_v2', word: 'get cut off', partOfSpeech: 'phrasal verb phrase', meaning: 'to have a phone call suddenly disconnect mid-conversation', example: 'Sorry, I think we got cut off right as I entered the tunnel.', collocation: 'got cut off' },
          { id: 'd19_i_v3', word: 'catch up', partOfSpeech: 'phrasal verb', meaning: 'to talk with someone you haven’t seen recently and share updates', example: 'Let’s grab tea this weekend and catch up properly!', collocation: 'catch up soon' },
          { id: 'd19_i_v4', word: 'tone', partOfSpeech: 'noun', pronunciationGuide: '/təʊn/', meaning: 'the emotional feeling or attitude expressed by voice or text', example: 'Without facial expressions, short texts can accidentally sound abrupt in tone.', collocation: 'friendly tone' },
          { id: 'd19_i_v5', word: 'heads-up', partOfSpeech: 'noun (informal)', meaning: 'an early warning or notice so someone isn’t surprised', example: 'Thanks for the quick heads-up about the room change!', collocation: 'quick heads-up' },
          { id: 'd19_i_v6', word: 'follow up', partOfSpeech: 'phrasal verb', meaning: 'to check back again after an earlier message or request', example: 'I’ll follow up with an email if they haven’t replied by Thursday.', collocation: 'follow up on' },
        ],
        usefulPhrases: [
          { id: 'd19_i_p1', phrase: 'Looks like we got cut off!', meaning: 'Friendly opener when redialing after a dropped call', whenToUse: 'Reconnecting after signal loss', example: 'Hey, looks like we got cut off right at the address—could you repeat the apartment number?' },
          { id: 'd19_i_p2', phrase: 'How did that turn out?', meaning: 'Warm follow-up showing genuine interest in someone’s earlier story', whenToUse: 'Social catch-ups and work chats', example: 'You had your cooking workshop on Saturday—how did that turn out?' },
          { id: 'd19_i_p3', phrase: 'Anyway, I won’t keep you any longer.', meaning: 'Polite cue to wrap up a phone call or hallway chat smoothly', whenToUse: 'Ending a conversation kindly without sounding rushed', example: 'Anyway, I won’t keep you any longer—let’s finalize details by text!' },
        ],
        dialogue: {
          title: 'Relaying a Phone Message & Reconnecting',
          setting: 'Ben tells Priya about a quick phone call from their delivery driver.',
          lines: [
            { speaker: 'Ben', text: 'Hey Priya, the courier just called while you were on your walk—though we actually got cut off mid-sentence!' },
            { speaker: 'Priya', text: 'Oh no! Did he say whether he’d still make the afternoon window?' },
            { speaker: 'Ben', text: 'Yes, he told me he was only ten minutes away, and he asked me to make sure the side gate stayed unlocked.' },
            { speaker: 'Priya', text: 'Got it, thanks for relaying that! By the way, how did your dentist visit turn out this morning?' },
            { speaker: 'Ben', text: 'Quick and painless! Anyway, I won’t keep you while you’re unlocking the gate—talk after lunch!' },
          ],
        },
        speakingActivity: {
          title: 'Relay a Message & Graceful Exit',
          instruction: 'Speak a 35-second voice note reporting a short phone call cleanly (using "told me" + "asked me to") and wrapping up naturally ("Anyway, I won’t keep you...").',
          targetPhrase: 'Hi Sara, Sam just called while you were out—he told me traffic delayed him near Elm Bridge and asked me to let you know he’ll arrive at 2:15. Anyway, just wanted to give you a quick heads-up!',
          followUpPrompt: 'Record two enthusiastic active-listening replies to a friend’s news ("That’s awesome—how did you manage that?" / "No way, what happened next?").',
          sampleResponse: 'Wait, you actually got front-row seats for the neighborhood concert? No way—how did that turn out? Tell me everything over coffee tomorrow!',
          pronunciationTip: 'Give warmth to "Anyway, I won’t keep you..." with a gentle downward cadence so your exit feels natural.',
        },
        listeningActivity: {
          title: 'Office Reception Hand-Off',
          speakerContext: 'Listen to Leo briefing a coworker on an incoming client call.',
          scriptLines: [
            { speaker: 'Leo', text: 'Quick heads-up, Dana—Mr. Sato called around 11:15 while you were away from your desk. He said he had reviewed Tuesday’s draft and loved the layout.' },
            { speaker: 'Leo', text: 'He asked if we could swap Friday’s 10:00 a.m. call to 11:00 instead, and he asked me to remind you to attach the updated price list when following up.' },
          ],
          questions: [
            { id: 'd19_i_l1', focus: 'main_idea', question: 'What did Mr. Sato ask to change about Friday’s call?', options: ['Cancel it completely', 'Move 10:00 a.m. to 11:00 a.m.', 'Meet at a restaurant', 'Send paper mail'], correctIndex: 1, explanation: 'Leo reports "He asked if we could swap Friday’s 10:00 a.m. call to 11:00 instead."' },
            { id: 'd19_i_l2', focus: 'detail', question: 'What did Mr. Sato say about Tuesday’s draft?', options: ['It was missing slides', 'He had reviewed it and loved the layout', 'He didn’t open it', 'He wanted a refund'], correctIndex: 1, explanation: 'Leo reports "He said he had reviewed Tuesday’s draft and loved the layout."' },
            { id: 'd19_i_l3', focus: 'vocabulary', question: 'What should Dana attach when following up?', options: ['Bus schedules', 'The updated price list', 'A gym waiver', 'Menu cards'], correctIndex: 1, explanation: '"Remind you to attach the updated price list when following up."' },
          ],
        },
        readingPassage: {
          title: 'Why Tone Matters More Than Speed in Everyday Messaging',
          textType: 'Communication Commentary',
          paragraphs: [
            'Short chat apps reward speed, yet a three-word reply like "Fine. Send it." can accidentally sound irritated even when the sender just typed fast between errands. Adding a tiny warm cushion—"Sounds good—please send it when you get a chance!"—keeps workplace and friendship trust effortless.',
            'Knowing how to report spoken updates accurately prevents misunderstandings too. Passing along "Maya told me she’d join after three and asked us to save two seats" replaces vague rumors with clear, reliable facts.',
          ],
        },
        readingQuestions: [
          { id: 'd19_i_r1', focus: 'main_idea', question: 'What risk does Paragraph 1 highlight about ultra-short text replies?', options: ['They cost extra money', 'They can accidentally sound cold or irritated without visual cues', 'They take longer to type', 'Phones block them'], correctIndex: 1, explanation: 'Without voice/facial warmth, clipped texts can feel abrupt.' },
          { id: 'd19_i_r2', focus: 'detail', question: 'How can a sender fix a cold-sounding text in two seconds?', options: ['Use all capitals', 'Add a small warm cushion like "Sounds good—whenever you get a chance!"', 'Delete the app', 'Call five times'], correctIndex: 1, explanation: 'Paragraph 1 shows brief friendly cushions preserve tone easily.' },
          { id: 'd19_i_r3', focus: 'vocabulary_in_context', question: 'What does "vague rumors" contrast with in Paragraph 2?', options: ['Clear, accurate reported updates', 'Angry voicemails', 'Missed calls', 'Long novels'], correctIndex: 0, explanation: 'Accurate reported speech replaces guesswork with clear facts.' },
        ],
        writingActivity: {
          title: 'Message Relay Note & Warm Chat Follow-Up',
          activityType: 'email',
          instruction: 'Write a 6-sentence note to a teammate or roommate relaying what a caller said earlier. Include: (1) "got cut off" or "heads-up", (2) "said [clause]" (no "me"), (3) "told [person] [clause]", (4) "asked [person] to + verb" OR "asked whether...", and (5) a friendly follow-up or exit line.',
          starterTemplate: 'Hi Jordan,\nJust a quick heads-up: Elena called while you were ...\nShe said ..., and she told me ...\nShe also asked me to remind you to ...\nAnyway, let me know once you follow up!',
          targetWordCount: '75–110 words',
          checklist: [
            'Did you avoid *"said me"* and use "told me" / "said [that]" accurately?',
            'Did reported requests use "asked [person] to [verb]" cleanly?',
            'Did reported questions drop do/does/did inversion?',
          ],
          sampleResponse: 'Hi Jordan, Just a quick heads-up: Aunt Clara called right around noon while you were out jogging—we nearly got cut off near the end, yet I caught all the details! She said her Saturday train arrives at 4:15 p.m., and she told me she didn’t want anyone carrying heavy luggage up the stairs alone. She also asked whether we’d prefer picking her up at East Gate instead of the main lobby, and asked us to text her the gate number tonight. Let’s follow up with her right after dinner!',
        },
        guidedPractice: [
          { id: 'd19_i_gp1', instruction: 'Fix "say/tell" & reported question order', prompt: 'He said me that he is tired, and asked where did I park.', modelAnswer: 'He told me that he was tired, and asked where I had parked (or: parked).' },
          { id: 'd19_i_gp2', instruction: 'Convert direct request into clean reported speech', prompt: 'Caller: "Please send the slides before three." -> He asked...', modelAnswer: 'He asked me to send the slides before three.' },
        ],
        interactiveExercises: [
          { id: 'd19_i_ex1', type: 'sentence_correction', prompt: 'Fix two reported-speech mistakes: "She said me she would arrive late, and asked what time does dinner start."', correctAnswer: 'She told me she would arrive late, and asked what time dinner started.', acceptableAnswers: ['She told me she would arrive late, and asked what time dinner starts.'], hint: '"Tell + person" (never *"said me"*); drop "does" inside reported questions.', explanation: 'Fixes say/tell confusion and indirect question order.' },
          { id: 'd19_i_ex2', type: 'multiple_choice', prompt: 'Which phrase smoothly ends a warm phone call without sounding abrupt?', options: ['Bye now, stop talking.', 'Anyway, I won’t keep you any longer—let’s catch up Friday!', 'Hang up immediately!', 'Say me when you finish.'], correctAnswer: 'Anyway, I won’t keep you any longer—let’s catch up Friday!', acceptableAnswers: ['Anyway, I won’t keep you any longer—let’s catch up Friday!'], hint: 'Polite closing bridge + future plan.', explanation: 'Standard friendly call-ending formula.' },
          { id: 'd19_i_ex3', type: 'fill_in_blank', prompt: 'Complete the dropped-call phrase (two words): "Sorry about that—looks like we ___ ___ off in the tunnel!"', correctAnswer: 'got cut', acceptableAnswers: ['got cut', 'were cut'], hint: 'Disconnected mid-call = ___ ___ off.', explanation: '"We got cut off" is natural spoken English.' },
          { id: 'd19_i_ex4', type: 'reorder_words', prompt: 'Put the reported request cleanly in order:', correctAnswer: 'He asked me to relay the updated schedule.', acceptableAnswers: ['He asked me to relay the updated schedule'], hint: 'Subject + asked + object + to + verb.', explanation: 'Standard reported request syntax.' },
          {
            id: 'd19_i_ex5',
            type: 'matching',
            prompt: 'Match each messaging/phone expression to its exact role:',
            matchingPairs: [
              { left: 'quick heads-up', right: 'Early friendly warning so nobody is surprised' },
              { left: 'follow up', right: 'Check back again after an earlier message' },
              { left: 'How did that turn out?', right: 'Warm curiosity about a past event' },
              { left: 'relay a message', right: 'Pass along someone’s note accurately' },
            ],
            hint: 'Notice warning, re-checking, curiosity, and passing along.',
            explanation: 'Builds crisp phone and chat habits.',
          },
        ],
        dailyQuiz: [
          { id: 'd19_int_q1', question: 'Which reported sentence is 100% accurate?', options: ['Marco said me he was running late.', 'Marco told that his bus stopped.', 'Marco told me he was running late and asked us to wait five minutes.', 'Marco asked where was the main exit.'], correctIndex: 2, explanation: '"Tell + object" + "ask + object + to verb" are completely clean.' },
          { id: 'd19_int_q2', question: 'What should you say if your phone disconnects mid-sentence and you redial?', options: ['Why did you hang me up?', 'Sorry, looks like we got cut off!', 'Wait for my voicemail!', 'Say me again!'], correctIndex: 1, explanation: '"Got cut off" neutrally blames the signal rather than the caller.' },
          { id: 'd19_int_q3', question: 'Select the cleanest reported question:', options: ['She asked whether could I confirm by noon.', 'She asked if I could confirm by noon.', 'She asked me that I confirm by noon.', 'She said if I could confirm by noon.'], correctIndex: 1, explanation: '"Asked if/whether + subject + verb" keeps clean statement order.' },
          { id: 'd19_int_q4', question: 'Which text adds warmth without wasting words?', options: ['Send.', 'Fine. Do it.', 'Sounds great—feel free to send it when you get a chance!', 'Why haven’t you replied yet?'], correctIndex: 2, explanation: 'Brief warm phrasing avoids unintended sharp tone.' },
          { id: 'd19_int_q5', question: 'Which phrase signals you are politely ready to finish a catch-up call?', options: ['Anyway, I won’t keep you any longer!', 'You are breaking up!', 'Hold on!', 'Tell me again!'], correctIndex: 0, explanation: 'Warmly releases the other person from the call.' },
        ],
        commonMistakes: [
          { incorrect: 'He said me to follow up tomorrow.', correct: 'He told me to follow up tomorrow. / He asked me to follow up tomorrow.', why: 'Never put a person object right after "say".' },
          { incorrect: 'Thanks for the head-up!', correct: 'Thanks for the heads-up!', why: 'The idiom always keeps "-s" on "heads-up".' },
        ],
        revisionSummary: 'Day 19 B1–B2 sharpened phone/chat communication: accurate message relaying ("say vs. tell vs. ask"), active-listening warmth, dropped-call recovery, and polite call exits.',
        dailyChallenge: {
          title: 'Clean Three-Line Relay',
          task: 'Think of any short message someone told you today and report it aloud using one "told me", one "asked me to", and one "asked if...".',
          successTip: 'Never let "said me" slip out—pause cleanly before choosing "said" vs. "told me"!',
        },
        completionCriteria: ['Master say/tell/ask reporting', 'Finish audio & reading tasks', 'Pass 5 exercises', 'Achieve 70%+ on Quiz'],
      },
      Advanced: {
        level: 'Advanced',
        cefrReference: 'C1-C2',
        title: 'Day 19 · Conversational Agility, Subtext & High-Stakes Calls',
        subtitle: 'Reading subtext in calls/texts, bridging awkward pauses, pivoting topics diplomatically, and concise synchronous etiquette',
        introduction:
          'At C1 level, effortless conversation isn’t reciting scripts—it’s social agility: picking up polite hesitation in someone’s voice ("Sounds like you might have a lot on your plate right now"), redirecting rambling calls tactfully ("Just to make sure we cover your key point before the hour ends..."), and crafting asynchronous messages crisp enough that nobody needs three follow-ups.',
        learningObjectives: [
          'Interpret polite spoken/written hedging and soft declines without missing subtext ("Let’s play it by ear", "I’ll see what I can do").',
          'Redirect long or tangential calls kindly using positive time-framing ("I want to be mindful of your clock...").',
          'Write high-efficiency async messages ("BLUF": Bottom Line Up Front + clear ask + fallback date) that save everyone ping-pong.',
          'Use natural discourse bridges smoothly ("That reminds me...", "To circle back briefly...", "Touch base").',
        ],
        estimatedMinutes: 30,
        mainExplanation: {
          whatItMeans:
            'High-level social and phone agility balances warmth with clarity—respecting everyone’s time while reading subtle cues of hesitation or agreement.',
          whenUsed:
            'Fast-paced video calls, sensitive family/friend chats, vendor calls, and cross-timezone messaging threads.',
          howItWorks:
            '1) Async clarity beats endless pings: state context + clear options + gentle default ("Are you free Tuesday 2–3 p.m. or Thursday morning? If neither works, happy to push to next week!"). 2) Tactful redirection: validate first, then pivot toward the goal ("That’s a fascinating context—and just to stay mindful of your 3:00 call, could we lock in our next step first?"). 3) Read soft subtext: "I’m pretty swamped this week, let’s play it by ear" usually means "probably not this week—don’t push hard."',
          correctVsIncorrect: [
            { incorrect: 'Stop talking about unrelated stories because we only have five minutes left.', correct: 'I really appreciate that context—and just to be mindful of your next call, could we nail down our action item in these last three minutes?', why: 'Validating before time-framing redirects smoothly without bruised feelings.' },
          ],
          whyMistakesHappen:
            'Either callers let meetings drift completely off-track out of politeness, or they cut in too harshly; balanced C1 pivoting solves both.',
          comparisons: [
            {
              relatedConcept: 'Vague Ping vs. Zero-Friction Async Message',
              differenceSummary: 'Vague pings force 4 back-and-forth texts; complete async notes offer concrete slots and an easy out.',
              contrastExampleA: 'Ping: Hey, got a sec to talk sometime this week?',
              contrastExampleB: 'Crisp: Hey Alex! Quick check on Friday’s volunteer roster—do you have 10 mins Tue 11:00 or Wed 2:30? Happy to handle via email instead if swamped!',
            },
          ],
          everydayUsageNotes: [
            '"Circle back" (return to a topic later) and "touch base" (brief check-in) are idiomatic when used lightly—just pair them with exact times so they stay concrete!',
          ],
        },
        grammarFocusSummary:
          'Synthesizes Discourse Pivots, Diplomatic Hedging (M14), and Nuanced Reported Intent (M17).',
        grammarRules: [
          {
            ruleTitle: 'Polite Time-Keeping & Redirection Formula',
            pattern: 'I appreciate [point] — and just to be mindful of your time, let’s [action] / let’s circle back to...',
            explanation: 'Place "your time/schedule" as the shared priority so pivoting feels helpful rather than impatient.',
            examples: ['Just to be mindful of your 4:00 p.m., let’s settle Friday’s handoff first and circle back to seating later.'],
          },
          {
            ruleTitle: 'Zero-Friction Async Ask Structure',
            pattern: 'Context + 2 concrete options + low-pressure fallback ("or feel free to...")',
            explanation: 'Removes mental effort for busy recipients and boosts instant replies.',
            examples: ['Does Thursday 9:30 or Friday 1:00 suit? If both are tight, a quick voice note works great too.'],
          },
        ],
        vocabularyList: [
          { id: 'd19_a_v1', word: 'subtext', partOfSpeech: 'noun', pronunciationGuide: '/ˈsʌbtekst/', meaning: 'the unspoken feeling or real message beneath literal words', example: 'Reading the gentle subtext saved us from pushing an unwilling friend.', collocation: 'pick up on subtext' },
          { id: 'd19_a_v2', word: 'tangent', partOfSpeech: 'noun', pronunciationGuide: '/ˈtændʒənt/', meaning: 'a sudden turn away from the main topic of discussion', example: 'Our call drifted onto a tangent about old software before we pivoted back.', collocation: 'go off on a tangent' },
          { id: 'd19_a_v3', word: 'mindful', partOfSpeech: 'adjective', meaning: 'carefully aware and respectful of something (often someone’s time)', example: 'Let’s stay mindful of Sam’s noon deadline.', collocation: 'be mindful of' },
          { id: 'd19_a_v4', word: 'rapport', partOfSpeech: 'noun', pronunciationGuide: '/ræˈpɔːr/', meaning: 'friendly mutual understanding and ease between speakers', example: 'Two minutes of warm opening chat builds genuine rapport before logistics.', collocation: 'build rapport' },
          { id: 'd19_a_v5', word: 'swamped', partOfSpeech: 'adjective (informal)', meaning: 'completely buried in urgent tasks or commitments', example: 'She sounded swamped this week, so I offered to push our catch-up.', collocation: 'completely swamped' },
          { id: 'd19_a_v6', word: 'clarification', partOfSpeech: 'noun', meaning: 'making an unclear point simple and unambiguous', example: 'One concise voice note resolved every clarification needed.', collocation: 'brief clarification' },
        ],
        usefulPhrases: [
          { id: 'd19_a_p1', phrase: 'Let’s play it by ear.', meaning: 'Decide smoothly later based on how things unfold rather than forcing plans now', whenToUse: 'Flexible plans or gracefully softening uncertain schedules', example: 'With rain moving in Saturday, let’s play the park walk by ear!' },
          { id: 'd19_a_p2', phrase: 'To circle back briefly...', meaning: 'Returning cleanly to an earlier unresolved point', whenToUse: 'Keeping phone calls or meetings cohesive', example: 'Great point—to circle back briefly to parking logistics, did Gate B stay open?' },
          { id: 'd19_a_p3', phrase: 'Just to be mindful of your clock...', meaning: 'Courteous cue to summarize and move toward next steps', whenToUse: 'Steering long conversations smoothly without cutting people off harshly', example: 'Just to be mindful of your clock, let’s lock down Tuesday’s pickup time before wrapping up.' },
        ],
        dialogue: {
          title: 'Steering a Busy Call with Warmth and Precision',
          setting: 'Claire calls Julian to finalize event logistics while respecting his packed day.',
          lines: [
            { speaker: 'Claire', text: 'Hey Julian, thanks for hopping on! Sounds like you’re swamped with venue prep—I’ll keep this super quick.' },
            { speaker: 'Julian', text: 'Appreciated! Speaking of venues, wait till I tell you about the sound tech mix-up yesterday...' },
            { speaker: 'Claire', text: 'Haha, sounds intense—let’s swap full stories over coffee Friday! Just to be mindful of your 2:00 p.m., let’s circle back briefly to one question: does the courier have Gate C’s access code?' },
            { speaker: 'Julian', text: 'Oh, good redirect—yes, I texted it to him an hour ago, and I’ll let you play evening setup by ear once crates arrive.' },
            { speaker: 'Claire', text: 'Perfect—won’t hold you another second. Talk Friday!' },
          ],
        },
        speakingActivity: {
          title: 'Warm Redirection & Zero-Friction Voice Note',
          instruction: 'Speak a 45-second turn covering two realistic moves: (1) gracefully pivot a friendly tangent back to a deadline ("Just to be mindful of..."), and (2) leave a crisp 2-option async voice note without vague pings.',
          targetPhrase: 'I’d love to hear more about your trip over lunch! Just to be mindful of your next meeting, though, let’s circle back to Thursday’s schedule—does 10:00 or 2:30 work better, or should we play tomorrow by ear?',
          followUpPrompt: 'Explain aloud how you spot polite hesitation ("subtext") when someone says "I’ll try my best to swing by."',
          sampleResponse: 'When a busy friend says "I’ll try to swing by, though this week is hectic," picking up on that gentle subtext lets me reply warmly—"No pressure at all if you’re swamped; let’s catch up next week!"—preserving genuine rapport.',
          pronunciationTip: 'Keep "rapport" silent-t (/ræˈpɔːr/) and deliver pivots warmly rather than briskly.',
        },
        listeningActivity: {
          title: 'Communication Coach Podcast Clip',
          speakerContext: 'Listen to two hosts discussing modern messaging fatigue.',
          scriptLines: [
            { speaker: 'Host A', text: 'Nothing drains daily focus faster than vague messaging pings—sending just "Hi, got a minute?" forces three rounds of guessing before the real question appears.' },
            { speaker: 'Host B', text: 'Exactly! Putting context, two concrete time slots, and an easy fallback in one concise note respects everyone’s clock while actually building stronger rapport.' },
          ],
          questions: [
            { id: 'd19_a_l1', focus: 'main_idea', question: 'Why do "Hi, got a minute?" pings drain focus?', options: ['They use bad spelling', 'They force unnecessary back-and-forth guessing before stating the actual point', 'They cost extra data', 'They sound angry'], correctIndex: 1, explanation: 'Listeners must stop and ask what the message is actually about.' },
            { id: 'd19_a_l2', focus: 'detail', question: 'What three ingredients solve vague pings according to Host B?', options: ['Caps lock, emojis, and silence', 'Context, two concrete options, and an easy fallback', 'Voicemail only', 'Long essays'], correctIndex: 1, explanation: '"Putting context, two concrete time slots, and an easy fallback in one concise note."' },
            { id: 'd19_a_l3', focus: 'vocabulary', question: 'What does "rapport" mean here?', options: ['A bug report', 'Warm mutual trust and ease between communicators', 'Phone battery', 'Strict contract'], correctIndex: 1, explanation: 'Respectful clarity strengthens mutual trust ("rapport").' },
          ],
        },
        readingPassage: {
          title: 'Navigating Subtext Without Losing Warmth',
          textType: 'Modern Communication Essay',
          paragraphs: [
            'Across phone calls and messaging threads, clarity and tact are rarely opposites—they reinforce one another. Consider how seasoned communicators redirect a wandering conversation: rather than snapping "Get back on topic," they honor the speaker’s point briefly before invoking shared time constraints ("Just to be mindful of your 3:00 p.m., let’s lock in Friday’s speaker order first").',
            'Equally helpful is recognizing polite English subtext. Phrases like "It’s a pretty packed week, so let’s play it by ear" gently signal low likelihood without forcing an uncomfortable refusal. Responding warmly ("No pressure at all—let’s reconnect next week!") keeps rapport high.',
          ],
        },
        readingQuestions: [
          { id: 'd19_a_r1', focus: 'main_idea', question: 'How do skilled speakers combine clarity and warmth during a wandering call?', options: ['By staying silent until the call ends', 'By acknowledging the speaker briefly, then pivoting around shared time limits', 'By hanging up early', 'By texting during the call'], correctIndex: 1, explanation: 'Paragraph 1 illustrates honoring the point briefly before time-framing a pivot.' },
          { id: 'd19_a_r2', focus: 'detail', question: 'What does "let’s play it by ear" often signal in busy adult scheduling?', options: ['Firm confirmation', 'Low likelihood / flexible soft reluctance without hard conflict', 'Musical plans', 'Bad signal'], correctIndex: 1, explanation: 'Paragraph 2 explains it can signal gentle hesitation so friends can relieve pressure kindly.' },
          { id: 'd19_a_r3', focus: 'vocabulary_in_context', question: 'What does "invoking" mean in "invoking shared time constraints"?', options: ['Complaining loudly about', 'Referring to or bringing forward gently as a helpful reason', 'Canceling', 'Ignoring'], correctIndex: 1, explanation: 'Using shared schedule reality as a polite pivot.' },
        ],
        writingActivity: {
          title: 'Zero-Friction Async Note OR Tactful Call Summary',
          activityType: 'email',
          instruction: 'Write a 6-sentence crisp async coordination email/message (replacing messy "Got a minute?" pings). Include: (1) friendly rapport opener, (2) immediate bottom-line goal, (3) two concrete time options + low-pressure fallback, (4) "circle back" OR "mindful of", and (5) warm reading of any busy schedule ("swamped / play it by ear").',
          starterTemplate: 'Hi Jordan,\nHope your week is going smoothly—I know Wednesday afternoons get swamped!\nTo be mindful of your clock, here’s a quick note to circle back on ...\nCould you reply with option A or B, or should we play ... by ear?',
          targetWordCount: '90–130 words',
          checklist: [
            'Does the recipient know your exact ask by sentence two (zero guessing)?',
            'Did you provide concrete options + an easy fallback?',
            'Are C1 idioms ("mindful of", "circle back", "swamped", "play it by ear") accurate?',
          ],
          sampleResponse: 'Hi Jordan, Hope your week is going well—I know end-of-month schedules get completely swamped! Just to be mindful of your inbox, I wanted to circle back briefly on our neighborhood book swap flyers before printing Friday. Could we either lock in 10:15 a.m. Thursday or 3:00 p.m. Friday for a quick five-minute proofread—or, if calling feels tight, simply reply "Approved" and I’ll run twenty copies? And regarding Saturday’s outdoor coffee after, no pressure at all if energy runs low; let’s play it by ear!',
        },
        guidedPractice: [
          { id: 'd19_a_gp1', instruction: 'Upgrade a vague ping into a crisp zero-friction async message', prompt: 'Hey, are you free sometime? Need to talk about the event.', modelAnswer: 'Hey Sam! Quick check on Saturday’s seating chart—could we take 5 mins today at 2:00 or 4:30, or just swap notes by email if your afternoon is swamped?' },
          { id: 'd19_a_gp2', instruction: 'Soften an abrupt meeting pivot', prompt: 'Stop talking about parking—we’re out of time!', modelAnswer: 'Great point on parking—let’s circle back to that after wrapping up, and just to be mindful of your 3:00 call, let’s confirm our speaker intro right now.' },
        ],
        interactiveExercises: [
          { id: 'd19_a_ex1', type: 'multiple_choice', prompt: 'Which phrase redirects a wandering call most gracefully?', options: ['You went off on a tangent—stop!', 'I’d love to hear more over lunch—just to be mindful of your noon call, let’s circle back to Tuesday’s decision first.', 'Never mind your story, answer me.', 'Let’s play my question by ear.'], correctAnswer: 'I’d love to hear more over lunch—just to be mindful of your noon call, let’s circle back to Tuesday’s decision first.', acceptableAnswers: ['I’d love to hear more over lunch—just to be mindful of your noon call, let’s circle back to Tuesday’s decision first.'], hint: 'Affirm warmly + respect their time + clear focus.', explanation: 'Protects rapport while keeping agenda moving.' },
          { id: 'd19_a_ex2', type: 'fill_in_blank', prompt: 'Complete the idiomatic phrase (four words): "Without fixed rain plans, let’s ___ ___ ___ ___ on Saturday!"', correctAnswer: 'play it by ear', acceptableAnswers: ['play it by ear'], hint: 'Decide flexibly as things unfold.', explanation: '"Play it by ear" works for flexible plans and gentle hedging.' },
          { id: 'd19_a_ex3', type: 'sentence_correction', prompt: 'Turn this blunt message into empathetic subtext awareness: "You said maybe so come tomorrow anyway!"', correctAnswer: 'I know your week sounds completely swamped—no pressure at all if tomorrow feels tight; let’s catch up next week!', acceptableAnswers: ['No pressure if your week is swamped—feel free to play tomorrow by ear and we can catch up next week!'], hint: 'Acknowledge busy schedule and remove pressure warmly.', explanation: 'Reading gentle reluctance gracefully deepens trust.' },
          { id: 'd19_a_ex4', type: 'reorder_words', prompt: 'Put the crisp recap transition in order:', correctAnswer: 'To circle back briefly, did everyone approve the draft?', acceptableAnswers: ['To circle back briefly, did everyone approve the draft'], hint: 'Open with "To circle back briefly,"', explanation: 'Smoothly closes open loops before hanging up.' },
          {
            id: 'd19_a_ex5',
            type: 'matching',
            prompt: 'Match each C1 conversational concept to its real example:',
            matchingPairs: [
              { left: 'tangent', right: 'Drifting into vacation stories mid-budget call' },
              { left: 'subtext', right: 'Sensing quiet reluctance behind "I’ll try"' },
              { left: 'rapport', right: 'Warm mutual trust built through respect' },
              { left: 'mindful of your clock', right: 'Honoring the listener’s tight schedule' },
            ],
            hint: 'Match drift, hidden signal, trust, and time care.',
            explanation: 'Conversational mastery combines empathy with crisp brevity.',
          },
        ],
        dailyQuiz: [
          { id: 'd19_adv_q1', question: 'What makes a text message truly "zero-friction" for a busy recipient?', options: ['Opening only with "Hey!"', 'Including clear context, two concrete time slots, and a simple fallback in one message', 'Calling repeatedly without voicemail', 'Writing five unformatted paragraphs'], correctIndex: 1, explanation: 'One structured async note saves multiple slow back-and-forth pings.' },
          { id: 'd19_adv_q2', question: 'Which pivot keeps mutual rapport high when someone goes off on a tangent?', options: ['Stop wandering off topic!', 'That sounds fun—and just to be mindful of your 4:00 call, could we circle back to Friday’s checklist first?', 'Wait until I hang up.', 'Why didn’t you stay focused?'], correctIndex: 1, explanation: 'Acknowledge -> time-frame -> pivot keeps tone respectful.' },
          { id: 'd19_adv_q3', question: 'What does "picking up on subtext" help you notice?', options: ['Exact spelling typos', 'Quiet hesitation or polite indirect cues beneath literal words', 'Phone signal bars', 'Extension numbers'], correctIndex: 1, explanation: 'Subtext reveals unspoken feelings or soft declines.' },
          { id: 'd19_adv_q4', question: 'Complete cleanly: "Thanks for squeezing me in—I know you’re ___ with end-of-quarter deadlines."', options: ['mindful', 'tangent', 'swamped', 'rapports'], correctIndex: 2, explanation: '"Swamped" idiomatically captures being overwhelmed with busy tasks.' },
          { id: 'd19_adv_q5', question: 'Note the silent letter in "rapport"—how does it relate to communication?', options: ['It means disconnected audio', 'It means warm mutual trust and conversational ease', 'It means an angry email', 'It means a formal invoice'], correctIndex: 1, explanation: '"Rapport" (/ræˈpɔːr/) describes easy mutual understanding.' },
        ],
        commonMistakes: [
          { incorrect: 'He went off in a tangent during our call.', correct: 'He went off on a tangent during our call.', why: 'The exact idiom is always "go off ON a tangent".' },
          { incorrect: 'Let’s play it by the ear.', correct: 'Let’s play it by ear.', why: 'Drop "the"—it is always fixed as "play it by ear".' },
        ],
        revisionSummary: 'Day 19 C1 elevated phone & async agility: zero-friction messaging, graceful time-mindful pivots, reading polite subtext, and sustaining warm rapport.',
        dailyChallenge: {
          title: 'Single-Ping Message Rewrite',
          task: 'Before sending your next text or work message today, ensure it contains clear context + concrete options + an easy fallback—zero bare "Hey!" pings!',
          successTip: 'Remember: "go off ON a tangent" and "play it BY ear" (no "the").',
        },
        completionCriteria: ['Master C1 pivoting & async clarity', 'Finish audio & reading quizzes', 'Pass 5 exercises', 'Achieve 70%+ on Quiz'],
      },
    },
  },

  // =========================================================================
  // DAY 20 — Workplace & Professional English
  // =========================================================================
  {
    dayNumber: 20,
    dayId: 'day_20',
    weekLabel: 'Week 3 · Practical English in Real Life',
    weekTheme: 'Workplace & Professional English',
    levels: {
      Beginner: {
        level: 'Beginner',
        cefrReference: 'A1-A2',
        title: 'Day 20 · Everyday Office Tasks, Emails & Team Teamwork',
        subtitle: 'Talking about daily duties, polite work emails ("Please find attached"), and asking coworkers for simple help',
        introduction:
          'Clear workplace English helps you start strong in any team—whether writing a polite short email, sharing what task you’re working on in a morning check-in, or asking a colleague how a tool works. Today gives you crisp, friendly everyday work vocabulary and clean email habits.',
        learningObjectives: [
          'Explain your daily role and current tasks simply ("I work in customer care", "I’m updating the schedule right now").',
          'Open and close short work emails cleanly ("Hi Maya,", "Best regards,", "Please let me know if you have any questions").',
          'Ask coworkers politely for clarification or deadlines ("When do you need this by?", "Could you show me how this works?").',
          'Avoid "give/make/do" slips like *"do a meeting"* ("have/hold a meeting") or *"make my work"* ("do my work").',
        ],
        estimatedMinutes: 25,
        mainExplanation: {
          whatItMeans:
            'Workplace English pairs helpful action collocations ("attend a meeting", "send an email", "meet a deadline") with polite, clear messages.',
          whenUsed:
            'Morning standups, quick team chats, polite workplace emails, and collaborating with coworkers or supervisors.',
          howItWorks:
            '1) Watch Make vs. Do vs. Have at work: DO work / do a task / do a favor; MAKE a phone call / make a plan / make a mistake; HAVE a meeting / have lunch / have a break. 2) Short email skeleton: Warm greeting -> clear 2-sentence purpose -> "Please let me know..." -> tidy closing ("Best regards," + your name).',
          correctVsIncorrect: [
            { incorrect: 'We are doing a meeting at ten, and I must make my work before noon.', correct: 'We are having a meeting at ten, and I must do my work before noon.', why: 'Meetings take "have" (or "attend/hold"), while general duties take "do".' },
            { incorrect: 'Please see my attached file and give me answer fast.', correct: 'Please find the file attached, and let me know your thoughts when you have a moment.', why: '"Please find ... attached" and "let me know" sound respectful and professional.' },
          ],
          whyMistakesHappen:
            'Languages often use one single verb ("make/do") for work, mistakes, and meetings. Memorizing three small groups ("do work, make a mistake/call, have a meeting") removes confusion immediately.',
          comparisons: [
            {
              relatedConcept: 'Do vs. Make vs. Have at Work',
              differenceSummary: 'DO = tasks/duties; MAKE = create/decide/call/mistake; HAVE = meetings/breaks/chats.',
              contrastExampleA: 'Let’s have a quick meeting at 9:30 to make a clear plan.',
              contrastExampleB: 'After I do the morning checklist, I’ll make two customer calls.',
            },
          ],
          everydayUsageNotes: [
            'Friendly email greetings when you know the person: "Hi Sam," or "Good morning, Nadia," — save "Dear Sir/Madam" only for strangers.',
          ],
        },
        grammarFocusSummary:
          'Connects Workplace Polite Modals (M14 T06), Do/Make/Have Active Usage (M16 T01), and Concise Workplace Cohesion (M20 T10).',
        grammarRules: [
          {
            ruleTitle: 'Work Collocations Trio',
            pattern: 'DO work / tasks / a project | MAKE a decision / call / note | HAVE a meeting / break / shift',
            explanation: 'Match each noun to its natural partner verb.',
            examples: ['Do you have a meeting at two?', 'Let’s make a clear checklist before lunch.'],
          },
          {
            ruleTitle: 'Four-Line Polite Work Email',
            pattern: 'Hi [Name], -> Hope you’re well! -> [Main point / attachment] -> Thanks / Best regards, [Your Name]',
            explanation: 'Clear subject lines + short paragraphs make busy coworkers appreciate your emails.',
            examples: ['Subject: Updated Friday Roster', 'Please let me know if any shift times look wrong.'],
          },
        ],
        vocabularyList: [
          { id: 'd20_b_v1', word: 'colleague', partOfSpeech: 'noun', pronunciationGuide: '/ˈkɒliːɡ/', meaning: 'a person you work with on a team or in the same company', example: 'My colleague showed me how to print double-sided.', collocation: 'friendly colleague' },
          { id: 'd20_b_v2', word: 'attachment', partOfSpeech: 'noun', pronunciationGuide: '/əˈtætʃmənt/', meaning: 'a file sent along with an email', example: 'Did you open the PDF attachment I sent this morning?', collocation: 'email attachment' },
          { id: 'd20_b_v3', word: 'shift', partOfSpeech: 'noun', pronunciationGuide: '/ʃɪft/', meaning: 'a scheduled period of hours you work (morning shift, evening shift)', example: 'My Saturday café shift starts at 7:00 a.m.', collocation: 'morning shift' },
          { id: 'd20_b_v4', word: 'task', partOfSpeech: 'noun', pronunciationGuide: '/tɑːsk/', meaning: 'a specific piece of work you need to finish', example: 'Finishing Monday’s inventory is my top task today.', collocation: 'daily task' },
          { id: 'd20_b_v5', word: 'feedback', partOfSpeech: 'noun (uncountable)', pronunciationGuide: '/ˈfiːdbæk/', meaning: 'helpful comments about how well something works or can improve', example: 'Thank you for your helpful feedback on my notes!', collocation: 'helpful feedback' },
          { id: 'd20_b_v6', word: 'confirm', partOfSpeech: 'verb', pronunciationGuide: '/kənˈfɜːrm/', meaning: 'to check and state clearly that a time or fact is definite', example: 'Please reply to confirm you can join Thursday’s training.', collocation: 'confirm a meeting' },
        ],
        usefulPhrases: [
          { id: 'd20_b_p1', phrase: 'Please find the file attached.', meaning: 'Polite standard note saying you included a document in an email', whenToUse: 'Sending schedules, resumes, reports, or receipts', example: 'Hi Sam, please find the updated shift schedule attached.' },
          { id: 'd20_b_p2', phrase: 'When do you need this by?', meaning: 'Smart, practical question clarifying a coworker’s deadline', whenToUse: 'When a teammate or manager asks you to do a new task', example: 'Happy to draft those slides! When do you need this by?' },
          { id: 'd20_b_p3', phrase: 'Could you walk me through this step?', meaning: 'Friendly request asking someone to show you how something works', whenToUse: 'Learning new office software or procedures', example: 'Sorry to bother you—could you walk me through this upload step once?' },
        ],
        dialogue: {
          title: 'First Morning Check-In at a New Job',
          setting: 'Leo asks his coworker Maya about a shared spreadsheet and morning tasks.',
          lines: [
            { speaker: 'Maya', text: 'Morning, Leo! How is your first week going so far?' },
            { speaker: 'Leo', text: 'Great, thanks! Everyone has been so helpful. By the way, are we having our team meeting at ten today?' },
            { speaker: 'Maya', text: 'Yes, in Room B! Before then, could you check Monday’s customer feedback emails?' },
            { speaker: 'Leo', text: 'Of course—when do you need the summary by?' },
            { speaker: 'Maya', text: 'Around 11:30 works fine. Oh, and if the shared folder looks confusing, I’ll walk you through it right after we have coffee!' },
          ],
        },
        speakingActivity: {
          title: 'Morning Standup Update',
          instruction: 'Speak a clean 3-sentence workplace check-in telling a team what you finished yesterday, what task you are doing today, and whether you need any help or confirmation.',
          targetPhrase: 'Morning, team! Yesterday I finished the customer notes and sent the attachment to Maya. Today I’m having a quick meeting at ten and updating Friday’s shift list—let me know if anyone needs to swap shifts!',
          followUpPrompt: 'Practice asking a polite deadline question ("Happy to help! When do you need this by?").',
          sampleResponse: 'Sure, I’d be glad to organize those training folders! When do you need them ready by—before noon today or tomorrow morning?',
          pronunciationTip: 'Remember "colleague" (/ˈkɒliːɡ/) ends with a clean hard /ɡ/, and keep "feedback" uncountable (never *"feedbacks"*).',
        },
        listeningActivity: {
          title: 'Quick Supervisor Task Brief',
          speakerContext: 'Listen to Sam assigning afternoon tasks to Ben.',
          scriptLines: [
            { speaker: 'Sam', text: 'Hey Ben, thanks for doing the morning supply count so quickly! This afternoon we’re having a short safety check at two o’clock.' },
            { speaker: 'Sam', text: 'Before two, could you email the updated delivery list to front reception and confirm they received the attachment? Don’t worry about next week’s roster yet—we’ll make that plan tomorrow!' },
          ],
          questions: [
            { id: 'd20_b_l1', focus: 'detail', question: 'What time is the afternoon safety check?', options: ['At noon', 'At two o’clock', 'Tomorrow morning', 'At 11:30'], correctIndex: 1, explanation: 'Sam says "we’re having a short safety check at two o’clock."' },
            { id: 'd20_b_l2', focus: 'detail', question: 'What should Ben email to front reception before two?', options: ['Next week’s roster', 'The updated delivery list (and confirm they got the attachment)', 'Customer feedback only', 'Coffee menus'], correctIndex: 1, explanation: 'Ben should email the updated delivery list and confirm receipt.' },
            { id: 'd20_b_l3', focus: 'vocabulary', question: 'When will they plan next week’s roster?', options: ['Right now', 'Tomorrow', 'After five', 'Last Friday'], correctIndex: 1, explanation: '"We’ll make that plan tomorrow!"' },
          ],
        },
        readingPassage: {
          title: 'Three Habits That Make You Great to Work With',
          textType: 'Workplace Guide',
          paragraphs: [
            'Strong coworkers don’t have to know everything on day one—instead, clear everyday habits make teamwork smooth. First, always confirm deadlines upfront by asking "When do you need this by?" so urgent jobs stay ahead of routine tasks.',
            'Second, write short emails with clear subject lines and check whether you actually attached your file before clicking send! Finally, keep "feedback" uncountable and welcome suggestions openly—teams grow fastest when questions feel safe.',
          ],
        },
        readingQuestions: [
          { id: 'd20_b_r1', focus: 'main_idea', question: 'What is the main focus of this workplace guide?', options: ['Working late every night', 'Three simple communication habits that improve teamwork', 'Deleting old emails', 'Memorizing company laws'], correctIndex: 1, explanation: 'Paragraphs 1–2 highlight confirming deadlines, tidy emails/attachments, and welcoming feedback.' },
          { id: 'd20_b_r2', focus: 'detail', question: 'What quick check should you do before clicking send on an email?', options: ['Call every colleague', 'Verify your file is actually attached', 'Change the font color', 'Add five emojis'], correctIndex: 1, explanation: 'Paragraph 2 reminds readers to verify attachments before sending.' },
          { id: 'd20_b_r3', focus: 'vocabulary_in_context', question: 'What does "routine tasks" mean in Paragraph 1?', options: ['Emergencies', 'Regular everyday tasks done repeatedly', 'Weekend parties', 'Hard exams'], correctIndex: 1, explanation: '"Routine tasks" are ordinary recurring duties.' },
        ],
        writingActivity: {
          title: 'Clean Four-Line Work Email',
          activityType: 'email',
          instruction: 'Write a 5-sentence polite workplace email sending an updated schedule or summary. Include: a clear greeting, "Please find ... attached", one "have a meeting / do a task / make a plan" verb collocation, "feedback" (singular), and a neat closing ("Best regards,").',
          starterTemplate: 'Subject: Updated Weekly Schedule\nHi Maya,\nI hope your morning is going well!\nPlease find the updated shift schedule attached for Friday’s meeting.\nLet me know if you have any feedback or want to make any changes.\nBest regards,\n...',
          targetWordCount: '45–80 words',
          checklist: [
            'Did you pair meeting/work/plan with the right verbs ("have a meeting", "do work", "make a plan")?',
            'Did "feedback" stay singular uncountable without "-s"?',
            'Are greeting, body, and sign-off neat and polite?',
          ],
          sampleResponse: 'Subject: Updated Weekly Shift Schedule\nHi Maya, I hope your morning is going smoothly! Please find the updated shift schedule attached before we have our team meeting at two o’clock. I finished the morning inventory task and double-checked every coworker’s hours. Please let me know if you have any feedback by noon so we can confirm everything early. Best regards, Leo',
        },
        guidedPractice: [
          { id: 'd20_b_gp1', instruction: 'Fix "do/make/have" work errors & uncountable noun', prompt: 'After we do a meeting, give me some feedbacks so I can make my task.', modelAnswer: 'After we have a meeting, give me some feedback so I can do my task.' },
          { id: 'd20_b_gp2', instruction: 'Upgrade blunt message into polite email lines', prompt: 'Here file. Read fast and say if okay.', modelAnswer: 'Please find the file attached—let me know if everything looks good when you have a moment!' },
        ],
        interactiveExercises: [
          { id: 'd20_b_ex1', type: 'multiple_choice', prompt: 'Pick the natural workplace collocation sentence:', options: ['We are doing a quick meeting at ten.', 'We are having a quick meeting at ten.', 'Please make your work before lunch.', 'Thank you for your helpful feedbacks.'], correctAnswer: 'We are having a quick meeting at ten.', acceptableAnswers: ['We are having a quick meeting at ten.'], hint: 'Meetings = "have"; work = "do"; feedback = uncountable.', explanation: '"Have a meeting" is standard workplace English.' },
          { id: 'd20_b_ex2', type: 'fill_in_blank', prompt: 'Complete the polite email attachment line: "Please find the updated roster ___." (one word)', correctAnswer: 'attached', acceptableAnswers: ['attached'], hint: 'File included with email = "___".', explanation: '"Please find [file] attached" is polite and universal.' },
          { id: 'd20_b_ex3', type: 'sentence_correction', prompt: 'Fix two errors: "My collegue gave me two good feedbacks before I made the report task."', correctAnswer: 'My colleague gave me some good feedback before I did the report task.', acceptableAnswers: ['My colleague gave me helpful feedback before I did the report task.'], hint: 'Check spelling of "colleague", uncountable "feedback", and "did the task".', explanation: 'Fixes spelling, uncountable feedback, and do/make pairing.' },
          { id: 'd20_b_ex4', type: 'reorder_words', prompt: 'Arrange the smart deadline check:', correctAnswer: 'When do you need this summary by?', acceptableAnswers: ['When do you need this summary by'], hint: 'Open with "When do you need..."', explanation: 'Clarifies priority gently before starting.' },
          {
            id: 'd20_b_ex5',
            type: 'matching',
            prompt: 'Match each workplace verb to its natural noun partner:',
            matchingPairs: [
              { left: 'have', right: 'a quick team meeting' },
              { left: 'do', right: 'morning inventory tasks' },
              { left: 'make', right: 'a clear action plan' },
              { left: 'confirm', right: 'Friday’s training time' },
            ],
            hint: 'Notice meeting, task, plan, and schedule confirmation.',
            explanation: 'Verb-noun collocations make work speech sound instantly natural.',
          },
        ],
        dailyQuiz: [
          { id: 'd20_beg_q1', question: 'Which sentence uses workplace verbs accurately?', options: ['We did a long meeting yesterday.', 'Let’s make a clear plan after we have our meeting.', 'She made her daily tasks early.', 'Please do a mistake check.'], correctIndex: 1, explanation: '"Make a plan" + "have a meeting" are exact collocations.' },
          { id: 'd20_beg_q2', question: 'Complete cleanly: "Thanks for reviewing my notes—your ___ really helped!"', options: ['feedbacks', 'a feedback', 'feedback', 'shift'], correctIndex: 2, explanation: '"Feedback" is strictly uncountable.' },
          { id: 'd20_beg_q3', question: 'What is the polite way to mention a document included in a work email?', options: ['Look down at the paper.', 'Please find the file attached.', 'Here is your attachment command.', 'Do this file now.'], correctIndex: 1, explanation: '"Please find the file attached" is polite and crisp.' },
          { id: 'd20_beg_q4', question: 'When a supervisor hands you a new task, which smart question checks priority?', options: ['How many costs this?', 'When do you need this by?', 'Why did we have a shift?', 'Which colleague hangs up?'], correctIndex: 1, explanation: '"When do you need this by?" establishes deadline clearly.' },
          { id: 'd20_beg_q5', question: 'Which email sign-off fits a friendly colleague you message weekly?', options: ['Yours faithfully, Sir', 'Best regards, [Name]', 'Goodbye forever', 'Speaking!'], correctIndex: 1, explanation: '"Best regards," (or "Thanks,") fits everyday professional messages cleanly.' },
        ],
        commonMistakes: [
          { incorrect: 'Please share your feedbacks before we make a meeting.', correct: 'Please share your feedback before we have a meeting.', why: 'Keep "feedback" singular and pair meetings with "have/hold".' },
          { incorrect: 'I am doing a phone call right now.', correct: 'I am making a phone call right now.', why: 'Phone calls take "make", never "do".' },
        ],
        revisionSummary: 'Day 20 built dependable workplace foundations: "have a meeting / do a task / make a plan", polite emails with attachments, uncountable "feedback", and smart deadline checks.',
        dailyChallenge: {
          title: 'Four-Line Standup + Email Check',
          task: 'Speak aloud one 3-sentence work/study update using "do", "make", and "have" accurately, plus ask "When do you need this by?".',
          successTip: 'Double-check "make a call" and "have a meeting"—never "do a meeting"!',
        },
        completionCriteria: ['Master work verbs & short emails', 'Finish audio & reading tasks', 'Pass 5 exercises', 'Score 70%+ on Quiz'],
      },
      Intermediate: {
        level: 'Intermediate',
        cefrReference: 'B1-B2',
        title: 'Day 20 · Collaborative Meetings, Clear Requests & Passive Updates',
        subtitle: 'Running effective meetings ("Let’s stick to the agenda"), delegating politely, and using clear Passive Voice for process updates',
        introduction:
          'At intermediate workplace levels, English shifts from finishing individual chores to collaborating smoothly in meetings, explaining progress clearly ("The schedule has been finalized"), giving constructive suggestions without friction, and negotiating realistic workloads.',
        learningObjectives: [
          'Use natural meeting & project verbs ("collaborate", "prioritize", "postpone", "delegate", "summarize", "follow up").',
          'Use Passive Voice appropriately to keep team updates neutral and process-focused ("Two slides were updated", "Invoices are reviewed every Friday").',
          'Express constructive ideas tactfully in discussions ("Could we explore...", "I see your point, though...", "What if we prioritized...?").',
          'Avoid blaming tones (*"You forgot to send..."*) in favor of neutral passive/collaborative phrasing.',
        ],
        estimatedMinutes: 25,
        mainExplanation: {
          whatItMeans:
            'Passive Voice ("be + past participle") and collaborative modals let teams track work neutrally ("The checklist has been shared") and disagree constructively without attacking teammates.',
          whenUsed:
            'Project status emails, weekly team meetings, cross-team handoffs, and deadline negotiations.',
          howItWorks:
            '1) Passive process clarity: When WHO did an action matters less than WHAT happened ("The room has been booked", "Feedback is collected monthly"), use "be + V3". Never blame awkwardly when neutral clarity works better ("One section still needs to be finalized" beats "You didn’t finish it!"). 2) Constructive meeting turn: Validate + pivot ("That’s a helpful idea—to hit Friday’s launch, could we prioritize the home page first?").',
          correctVsIncorrect: [
            { incorrect: 'The slides have update yesterday, and you forgot finish the checklist!', correct: 'The slides were updated yesterday, and the checklist still needs to be completed before noon.', why: 'Finished past time ("yesterday") takes Past Passive "were updated", and neutral phrasing avoids accusatory blame.' },
          ],
          whyMistakesHappen:
            'Learners sometimes forget "been" or "-ed/V3" inside passives (*"It has finish"* -> "It has been finished") or confuse Present Perfect Passive ("has been sent") with Past Simple Passive ("was sent yesterday").',
          comparisons: [
            {
              relatedConcept: 'Active vs. Neutral Passive in Work Updates',
              differenceSummary: 'Active names the doer ("Maya updated the chart"); Passive highlights the status cleanly ("The chart has been updated").',
              contrastExampleA: 'Active (credit): Ben finalized the client budget before lunch.',
              contrastExampleB: 'Passive (status): All vendor invoices have been approved for Friday.',
            },
          ],
          everydayUsageNotes: [
            'Meeting handoff phrase everyone respects: "Before we wrap up, let’s confirm who owns each next step and by when."',
          ],
        },
        grammarFocusSummary:
          'Directly connects Modal Teamwork (M14 T06), Passive Voice Updates (M16 T01), and Concise Workplace Discourse (M20 T10).',
        grammarRules: [
          {
            ruleTitle: 'Work Status Passive Forms',
            pattern: 'Present: is/are + V3 | Past: was/were + V3 | Recent/Complete: has/have been + V3',
            explanation: 'Remember "been" in Present Perfect Passive ("has been uploaded") and V3 endings.',
            examples: ['The meeting link has been shared.', 'Two rooms were reserved yesterday.'],
          },
          {
            ruleTitle: 'Constructive Meeting Turn-Taking',
            pattern: 'I see your point, though... | What if we prioritized...? | Let’s postpone [X] until...',
            explanation: 'Acknowledge ideas before proposing an alternative priority.',
            examples: ['I see your point about extra charts, though keeping the deck concise might keep focus sharper.'],
          },
        ],
        vocabularyList: [
          { id: 'd20_i_v1', word: 'prioritize', partOfSpeech: 'verb', pronunciationGuide: '/praɪˈɒrətaɪz/', meaning: 'to decide which tasks matter most and handle them first', example: 'With only two hours left, let’s prioritize the client slides.', collocation: 'prioritize urgent tasks' },
          { id: 'd20_i_v2', word: 'postpone', partOfSpeech: 'verb', pronunciationGuide: '/pəʊstˈpəʊn/', meaning: 'to move a meeting or event to a later date or time', example: 'Can we postpone the budget review until Tuesday morning?', collocation: 'postpone until Friday' },
          { id: 'd20_i_v3', word: 'agenda', partOfSpeech: 'noun', pronunciationGuide: '/əˈdʒendə/', meaning: 'the list of topics planned for discussion in a meeting', example: 'Thanks for sending the agenda ahead of time!', collocation: 'stick to the agenda' },
          { id: 'd20_i_v4', word: 'collaborate', partOfSpeech: 'verb', pronunciationGuide: '/kəˈlæbəreɪt/', meaning: 'to work closely together on a shared project or goal', example: 'Design and support teams collaborated on the quick guide.', collocation: 'collaborate closely' },
          { id: 'd20_i_v5', word: 'action item', partOfSpeech: 'noun', pronunciationGuide: '/ˈækʃən ˈaɪtəm/', meaning: 'a specific task assigned to someone at the end of a meeting', example: 'Let’s list our three clear action items before hanging up.', collocation: 'assign action items' },
          { id: 'd20_i_v6', word: 'streamline', partOfSpeech: 'verb', pronunciationGuide: '/ˈstriːmlaɪn/', meaning: 'to simplify a process so it moves faster with less wasted effort', example: 'A shared template streamlined weekly reporting.', collocation: 'streamline workflows' },
        ],
        usefulPhrases: [
          { id: 'd20_i_p1', phrase: 'Let’s stick to the agenda.', meaning: 'Polite reminder keeping a meeting focused on planned topics', whenToUse: 'When discussions wander off-track', example: 'Great tangent—let’s stick to the agenda so we finish before noon!' },
          { id: 'd20_i_p2', phrase: 'I see your point, though...', meaning: 'Respectful way to offer an alternate opinion in meetings', whenToUse: 'Collaborative discussions and design reviews', example: 'I see your point about adding a video, though a clear screenshot loads faster.' },
          { id: 'd20_i_p3', phrase: 'Who owns this next step?', meaning: 'Clarifying clear individual responsibility before closing', whenToUse: 'End of meetings or team handoffs', example: 'Before wrapping up, let’s check who owns each next step by Thursday.' },
        ],
        dialogue: {
          title: 'Running a Crisp 10-Minute Weekly Sync',
          setting: 'Tarek and Priya align on priorities during a busy product week.',
          lines: [
            { speaker: 'Tarek', text: 'Thanks for jumping on, Priya! Just looking at our agenda, the onboarding FAQ has already been reviewed by support.' },
            { speaker: 'Priya', text: 'Awesome! Were the Spanish translations uploaded yesterday too?' },
            { speaker: 'Tarek', text: 'Almost—two pages still need to be proofread, so I’m wondering if we should postpone Friday’s optional newsletter until Monday so we prioritize accuracy.' },
            { speaker: 'Priya', text: 'I see your point, and honestly that streamlines everyone’s workload—let’s postpone it!' },
            { speaker: 'Tarek', text: 'Great. To wrap up action items clearly: I’ll proof those two pages by 3:00 p.m., and you’ll notify the newsletter team?' },
          ],
        },
        speakingActivity: {
          title: 'Neutral Status Update & Tactful Pivot',
          instruction: 'Speak a 35-second team update mixing two Passive status updates ("has been completed / were sent yesterday"), one priority suggestion ("What if we prioritized..."), and clear action ownership.',
          targetPhrase: 'Hi team, two customer guides have been finalized, and sample emails were shared yesterday. What if we prioritized fixing the welcome link today and postponed minor color tweaks until Monday?',
          followUpPrompt: 'Practice replying diplomatically to a teammate’s big extra idea right before a deadline using "I see your point, though...".',
          sampleResponse: 'I see your point about adding live polls to Friday’s webinar, though testing an extra plugin today feels risky—could we test that smoothly for next month’s session instead?',
          pronunciationTip: 'Give clear voice to "has been" vs. "were" so listeners track timing cleanly.',
        },
        listeningActivity: {
          title: 'Monday Morning Team Sync',
          speakerContext: 'Listen to a team lead summarizing action items.',
          scriptLines: [
            { speaker: 'Lead', text: 'Good morning! Quick recap: Friday’s client proposal was submitted on schedule, and two pricing tables have already been approved by finance.' },
            { speaker: 'Lead', text: 'Because support tickets doubled this morning, let’s postpone our internal tool cleanup until Wednesday so we prioritize customer replies today. Before we close, Sam owns ticket triage, and Elena will summarize feedback by four.' },
          ],
          questions: [
            { id: 'd20_i_l1', focus: 'detail', question: 'Which item has already been approved by finance?', options: ['Internal tool cleanup', 'Two pricing tables', 'Wednesday tickets', 'The coffee order'], correctIndex: 1, explanation: 'The lead reports "two pricing tables have already been approved by finance."' },
            { id: 'd20_i_l2', focus: 'main_idea', question: 'Why is the team postponing internal tool cleanup until Wednesday?', options: ['Finance rejected it', 'Support tickets doubled, so customer replies take priority today', 'Sam is on vacation', 'The link broke'], correctIndex: 1, explanation: 'Rising support tickets shift immediate priority toward customers.' },
            { id: 'd20_i_l3', focus: 'vocabulary', question: 'What is Elena’s clear action item?', options: ['Submit the proposal', 'Summarize feedback by four o’clock', 'Clean tools Wednesday', 'Approve invoices'], correctIndex: 1, explanation: '"Elena will summarize feedback by four."' },
          ],
        },
        readingPassage: {
          title: 'Why Shorter Meetings Accomplish More',
          textType: 'Workplace Productivity Note',
          paragraphs: [
            'Teams often blame meetings for wasting hours, yet poorly prepared agendas—not meetings themselves—cause the drag. Sharing three bullet points twenty-four hours earlier lets updates be read silently beforehand so live minutes focus purely on decisions and blockers.',
            'Neutral language makes group calls sharper too. Reporting "Three forms still need to be signed" directs energy toward solving the hurdle without pointing fingers, while ending every sync with clear action items and owners guarantees follow-through.',
          ],
        },
        readingQuestions: [
          { id: 'd20_i_r1', focus: 'main_idea', question: 'According to Paragraph 1, what usually wastes time in meetings?', options: ['Talking to coworkers', 'Lack of prepared agendas rather than meetings themselves', 'Short agendas sent early', 'Silent reading'], correctIndex: 1, explanation: 'Paragraph 1 notes poorly prepared agendas cause the wasted time.' },
          { id: 'd20_i_r2', focus: 'detail', question: 'What benefit comes from sharing a short agenda 24 hours ahead?', options: ['Updates are read beforehand, freeing live time for decisions and blockers', 'Nobody needs to attend', 'Meetings run longer', 'Action items disappear'], correctIndex: 0, explanation: 'Pre-reading turns live calls into focused decision time.' },
          { id: 'd20_i_r3', focus: 'vocabulary_in_context', question: 'What does "pointing fingers" mean in Paragraph 2?', options: ['Showing directions', 'Blaming someone publicly', 'Typing faster', 'Taking notes'], correctIndex: 1, explanation: '"Pointing fingers" means accusing or blaming individuals.' },
        ],
        writingActivity: {
          title: 'Post-Meeting Recap & Action Items Email',
          activityType: 'email',
          instruction: 'Write a 6-sentence post-meeting summary email. Include: (1) two Passive status updates (e.g., "has been approved / were shared"), (2) one postponed or prioritized decision ("postpone / prioritize"), (3) clear action items with owners and deadlines, and (4) neutral collaborative tone.',
          starterTemplate: 'Subject: Quick Recap & Next Steps — Tuesday Sync\nHi Team,\nThanks for a focused meeting! Here is a brief summary:\nSo far, ... has been ..., and ... were ...\nTo streamline this week, we agreed to postpone ... until ...\nAction items:\n- ...',
          targetWordCount: '85–120 words',
          checklist: [
            'Are Passive forms grammatically intact ("has been + V3", "were + V3")?',
            'Does "postpone" take a noun or "-ing" cleanly (never *"postpone to V"*)?',
            'Does every action item state WHO and BY WHEN?',
          ],
          sampleResponse: 'Subject: Quick Recap & Next Steps — Tuesday Sync\nHi Team, Thanks for sticking so neatly to the agenda today! Here is where things stand: our Q3 training deck has been reviewed by legal, and invitations for regional leads were sent yesterday afternoon. Because incoming onboarding questions surged this week, we agreed to postpone website icon updates until next Wednesday so we can prioritize live session readiness. Action items before Thursday: Maya will finalize speaker notes by tomorrow noon, and Leo will circulate the feedback survey link by 4:00 p.m. Let me know if anything was missed!',
        },
        guidedPractice: [
          { id: 'd20_i_gp1', instruction: 'Fix Passive missing "been" & postpone syntax', prompt: 'The slides have sent already, and let’s postpone to clean the drive.', modelAnswer: 'The slides have been sent already, and let’s postpone cleaning the drive.' },
          { id: 'd20_i_gp2', instruction: 'Turn accusatory feedback into neutral passive + collaborative ask', prompt: 'You forgot to finish the report, do it today!', modelAnswer: 'Two sections of the report still need to be finalized—could we prioritize finishing those before four today?' },
        ],
        interactiveExercises: [
          { id: 'd20_i_ex1', type: 'sentence_correction', prompt: 'Fix two errors: "The client forms have approved yesterday, so let’s postpone to print the booklets."', correctAnswer: 'The client forms were approved yesterday, so let’s postpone printing the booklets.', acceptableAnswers: ['The client forms were approved yesterday, so let’s postpone printing the booklets'], hint: 'Specific past time ("yesterday") -> Past Passive ("were approved"); "postpone" takes noun or "-ing".', explanation: 'Matches finished past passive and gerund after "postpone".' },
          { id: 'd20_i_ex2', type: 'multiple_choice', prompt: 'Choose the cleanest meeting turn acknowledging another view first:', options: ['You’re completely wrong about that.', 'I see your point about extra data, though prioritizing key takeaways keeps slides readable.', 'Postpone that immediately.', 'Who owns your mistake?'], correctAnswer: 'I see your point about extra data, though prioritizing key takeaways keeps slides readable.', acceptableAnswers: ['I see your point about extra data, though prioritizing key takeaways keeps slides readable.'], hint: 'Validate -> contrast gently -> clear benefit.', explanation: 'Collaborative disagreement sustains team morale.' },
          { id: 'd20_i_ex3', type: 'fill_in_blank', prompt: 'Complete the Present Perfect Passive cleanly (two words): "Good news—our travel receipts ___ ___ approved!"', correctAnswer: 'have been', acceptableAnswers: ['have been'], hint: 'Plural "receipts" + Present Perfect Passive helpers.', explanation: '"Have been + V3" shows completed status affecting now.' },
          { id: 'd20_i_ex4', type: 'reorder_words', prompt: 'Put the meeting focus reminder in order:', correctAnswer: 'Let’s stick to the agenda and review action items.', acceptableAnswers: ['Let’s stick to the agenda and review action items', 'Let us stick to the agenda and review action items.'], hint: 'Start with "Let’s stick to..."', explanation: 'Polite focus-keeper during meetings.' },
          {
            id: 'd20_i_ex5',
            type: 'matching',
            prompt: 'Match each workplace verb to its natural meaning:',
            matchingPairs: [
              { left: 'prioritize', right: 'Put the most important task first' },
              { left: 'postpone', right: 'Move an event to a later date' },
              { left: 'streamline', right: 'Remove extra steps so work flows faster' },
              { left: 'collaborate', right: 'Work closely together toward a shared goal' },
            ],
            hint: 'Notice urgency, delay, simplify, and teamwork.',
            explanation: 'Core action verbs sharpen business conversations instantly.',
          },
        ],
        dailyQuiz: [
          { id: 'd20_int_q1', question: 'Which passive status update is 100% accurate?', options: ['The new onboarding guide has finished this morning.', 'Two regional contracts were signed yesterday afternoon.', 'All laptops have been check by IT.', 'Feedback was collecting by reception.'], correctIndex: 1, explanation: 'Finished past time "yesterday" + plural "contracts" = "were signed".' },
          { id: 'd20_int_q2', question: 'Select the valid continuation after "postpone": "Should we postpone ___ until Monday?"', options: ['to launch the newsletter', 'launching the newsletter', 'launch the newsletter', 'launched the newsletter'], correctIndex: 1, explanation: '"Postpone" always takes a noun or "-ing", never "to + verb".' },
          { id: 'd20_int_q3', question: 'Which phrasing keeps a meeting respectful while pushing back on a costly idea?', options: ['That makes zero sense!', 'I see your point, though given our Friday deadline, could we test a simpler version first?', 'Do you even read the agenda?', 'I postpone your opinion.'], correctIndex: 1, explanation: '"I see your point, though..." respects the speaker while steering realistically.' },
          { id: 'd20_int_q4', question: 'What should every meeting wrap up with to prevent forgotten work?', options: ['Loud silence', 'Clear action items with an owner and deadline', 'Three new tangents', 'Extra coffee orders'], correctIndex: 1, explanation: 'Action items + owners + dates turn talk into results.' },
          { id: 'd20_int_q5', question: 'Which verb means "simplify a process by cutting unnecessary steps"?', options: ['postpone', 'streamline', 'delegate', 'complicate'], correctIndex: 1, explanation: '"Streamline" means making workflows smoother and leaner.' },
        ],
        commonMistakes: [
          { incorrect: 'We postponed to send the survey until next week.', correct: 'We postponed sending the survey until next week.', why: '"Postpone" requires "-ing" or a noun ("postponed the survey"), never "to + verb".' },
          { incorrect: 'The welcome packets have already delivered.', correct: 'The welcome packets have already been delivered.', why: 'Packets don’t deliver themselves—add "been" for Passive Voice!' },
        ],
        revisionSummary: 'Day 20 B1–B2 built collaborative work skills: Passive Voice status updates, "postpone + -ing", meeting focus tools, tactful disagreement, and crisp action-item recaps.',
        dailyChallenge: {
          title: 'Five-Sentence Action Recap',
          task: 'Summarize one real meeting, class, or group task aloud using two Passive updates ("was/has been + V3"), one "prioritize", and one clear owner + deadline.',
          successTip: 'Check every passive twice to make sure "been / were" didn’t get swallowed!',
        },
        completionCriteria: ['Master Passive updates & meeting tact', 'Finish audio & reading quizzes', 'Complete 5 exercises', 'Score 70%+ on Quiz'],
      },
      Advanced: {
        level: 'Advanced',
        cefrReference: 'C1-C2',
        title: 'Day 20 · Executive Clarity, Stakeholder Alignment & Persuasive Proposals',
        subtitle: 'Framing trade-offs concisely ("BLUF"), delivering upward feedback safely, and balancing accountability with psychological safety',
        introduction:
          'Senior workplace fluency isn’t jargon—it’s cutting through complexity so busy teams decide rapidly and stay aligned. Today builds executive brevity (Bottom Line Up Front), diplomatic upward pushback ("If we add X without expanding timeline, quality on Y drops"), and clean accountability phrasing that protects trust.',
        learningObjectives: [
          'Structure recommendations concisely using BLUF (Bottom Line Up Front) + rationale + clear decision ask.',
          'Push back upward or across teams using objective trade-offs rather than complaints ("Taking on X shifts Y out by three days").',
          'Distinguish crisp workplace language ("consensus", "deliverable", "mitigate", "alignment", "bottleneck") from bloated corporate clichés.',
          'Deliver candid peer/project feedback constructively around behavior and impact rather than personality.',
        ],
        estimatedMinutes: 30,
        mainExplanation: {
          whatItMeans:
            'Executive workplace English replaces defensive politics and filler buzzwords with concrete cause-and-effect framing, clear ownership, and calm trade-off analysis.',
          whenUsed:
            'Leadership updates, scope negotiations, cross-team post-mortems, and sensitive peer reviews.',
          howItWorks:
            '1) Trade-off framing beats saying "no": Instead of "I can’t finish that by Friday," say "I can gladly take on the extra slide deck—to keep Friday’s audit rock-solid, should we shift the deck to Tuesday or hand Monday’s briefing to Ben?" 2) Behavior-Impact feedback: Name observable fact + concrete impact + forward option (never attack character).',
          correctVsIncorrect: [
            { incorrect: 'Let’s leverage synergies and circle all stakeholders upside-down because you guys are being inflexible.', correct: 'To hit Thursday’s launch cleanly, I recommend pausing new scope additions until next week so engineering can verify checkout stability.', why: 'Plain, crisp trade-off framing replaces empty jargon and personal blame.' },
          ],
          whyMistakesHappen:
            'Under pressure, writers either bury key decisions at the end of a long paragraph or pack sentences with vague buzzwords ("synergize, incentivize") that obscure who needs to decide what.',
          comparisons: [
            {
              relatedConcept: 'Buried Narrative vs. Bottom Line Up Front (BLUF)',
              differenceSummary: 'Put your recommendation and decision request in sentence #1, then back it up in two crisp bullets.',
              contrastExampleA: 'Buried: Last month we tested three tools, and one crashed, and support emailed Tuesday, so maybe switch?',
              contrastExampleB: 'BLUF: Recommendation: Pause Vendor A rollout until Tuesday so support can resolve two login bottlenecks first.',
            },
          ],
          everydayUsageNotes: [
            'Strong alignment check before ending crucial meetings: "Are we aligned on the trade-off, or are there any lingering concerns before we lock this in?"',
          ],
        },
        grammarFocusSummary:
          'Integrates Executive Conditional Trade-Offs (M19), Concise Modality (M14), and High-Clarity Cohesion (M20 T10).',
        grammarRules: [
          {
            ruleTitle: 'Trade-Off Conditional Pattern',
            pattern: 'If we prioritize [new request] now, [existing deliverable] shifts by [time] — which option do you prefer?',
            explanation: 'Hands decision-makers transparent control instead of sounding resistant.',
            examples: ['If we fold two extra interviews into Wednesday, final synthesis shifts to Monday noon—shall we keep scope lean or push Monday?'],
          },
          {
            ruleTitle: 'Behavior-Impact Feedback Frame',
            pattern: 'When [observable action] happened in [setting], it left [concrete impact]; going forward, could we [fix]?',
            explanation: 'Keeps tough feedback objective, respectful, and immediately actionable.',
            examples: ['When agenda updates arrived ten minutes before the call, partners lacked prep time—could we lock topics the afternoon prior?'],
          },
        ],
        vocabularyList: [
          { id: 'd20_a_v1', word: 'consensus', partOfSpeech: 'noun', pronunciationGuide: '/kənˈsensəs/', meaning: 'general agreement reached thoughtfully across a group', example: 'After weighing both timelines, the committee reached a clear consensus.', collocation: 'reach a consensus' },
          { id: 'd20_a_v2', word: 'mitigate', partOfSpeech: 'verb', pronunciationGuide: '/ˈmɪtɪɡeɪt/', meaning: 'to make a risk, delay, or downside less severe', example: 'Running a quick rehearsal mitigates last-minute audio glitches.', collocation: 'mitigate risk' },
          { id: 'd20_a_v3', word: 'alignment', partOfSpeech: 'noun', pronunciationGuide: '/əˈlaɪnmənt/', meaning: 'shared understanding and agreement on goals and priorities', example: 'Five minutes of upfront alignment prevents weeks of duplicated work.', collocation: 'stay in alignment' },
          { id: 'd20_a_v4', word: 'deliverable', partOfSpeech: 'noun', pronunciationGuide: '/dɪˈlɪvərəbəl/', meaning: 'a concrete, measurable item or result a project must produce', example: 'Every milestone lists two clear deliverables and a single owner.', collocation: 'key deliverable' },
          { id: 'd20_a_v5', word: 'candid', partOfSpeech: 'adjective', pronunciationGuide: '/ˈkændɪd/', meaning: 'honest, direct, and respectful without hiding tough facts', example: 'Candid early feedback saved us from shipping an unclear user flow.', collocation: 'candid conversation' },
          { id: 'd20_a_v6', word: 'bottleneck', partOfSpeech: 'noun', pronunciationGuide: '/ˈbɒtlnek/', meaning: 'a single congested step slowing down an entire workflow', example: 'Manual invoice sign-offs became our biggest operational bottleneck.', collocation: 'clear a bottleneck' },
        ],
        usefulPhrases: [
          { id: 'd20_a_p1', phrase: 'Bottom line up front:', meaning: 'Signaling the core takeaway or recommendation immediately', whenToUse: 'Executive emails, proposals, team updates', example: 'Bottom line up front: we recommend keeping Phase 1 lean so Friday’s launch stays on track.' },
          { id: 'd20_a_p2', phrase: 'Here is the trade-off:', meaning: 'Calmly presenting real options when capacity is stretched', whenToUse: 'Upward pushback or deadline negotiations', example: 'Happy to add two case studies—here is the trade-off: adding both shifts print deadline from Wednesday to Friday.' },
          { id: 'd20_a_p3', phrase: 'Are there any lingering concerns before we lock this in?', meaning: 'Inviting silent disagreement safely before finalizing decisions', whenToUse: 'Concluding key alignment meetings', example: 'Before we assign tasks, are there any lingering concerns before we lock this in?' },
        ],
        dialogue: {
          title: 'Negotiating Scope Upward Without Friction',
          setting: 'Claire proposes a transparent trade-off when Julian requests an urgent extra section.',
          lines: [
            { speaker: 'Julian', text: 'Claire, leadership just asked if we could fold three regional pricing charts into tomorrow’s noon deck.' },
            { speaker: 'Claire', text: 'Glad to include them! Here is the trade-off so we protect accuracy: pulling raw regional numbers takes roughly three hours, which either pushes noon review to 4:00 p.m. or means cutting the Q&A appendix tomorrow.' },
            { speaker: 'Julian', text: 'Appreciate the candid breakdown—let’s cut the Q&A appendix so noon alignment stays intact and those charts stay verified.' },
            { speaker: 'Claire', text: 'Smart call—mitigates any last-minute math errors too. Are there any other lingering priorities before I dive in?' },
            { speaker: 'Julian', text: 'None—we’re fully aligned!' },
          ],
        },
        speakingActivity: {
          title: '30-Second BLUF & Trade-Off Pitch',
          instruction: 'Deliver a 45-second executive update opening with the bottom-line recommendation first, naming one concrete bottleneck or risk to mitigate, and offering a clear A/B trade-off.',
          targetPhrase: 'Bottom line up front: to protect Friday’s stability, I recommend deferring new layout tweaks until Monday. Keeping scope tight mitigates testing bottlenecks; however, if design updates must ship tomorrow, we’ll need two hours of QA support this afternoon.',
          followUpPrompt: 'Practice delivering concise Behavior-Impact feedback to a peer whose late handoffs squeeze QA time.',
          sampleResponse: 'When final slides arrived at 5:30 p.m. Wednesday, editing only had thirty minutes before print—which created unnecessary rush. Going forward, could we lock text by Tuesday noon so both design and proofing stay calm?',
          pronunciationTip: 'Pause briefly after "Bottom line up front:" and deliver numbers/days clearly.',
        },
        listeningActivity: {
          title: 'Leadership Retrospectives Clip',
          speakerContext: 'Listen to two project leads discussing why clear trade-offs prevent burnout.',
          scriptLines: [
            { speaker: 'Lead A', text: 'Early in my career I kept saying "sure" to every last-minute add-on until quality slipped everywhere—nobody thanked me for hiding the bottleneck.' },
            { speaker: 'Lead B', text: 'Completely agree. Framing candid trade-offs early—showing what shifts if new deliverables enter mid-sprint—builds immediate trust and keeps team alignment rock-solid.' },
          ],
          questions: [
            { id: 'd20_a_l1', focus: 'main_idea', question: 'What happened when Lead A said "yes" to every late add-on without mentioning constraints?', options: ['Projects finished faster', 'Quality slipped everywhere because bottlenecks stayed hidden', 'Clients gave extra bonuses', 'Meetings got shorter'], correctIndex: 1, explanation: 'Hiding bottlenecks caused quality to slip.' },
            { id: 'd20_a_l2', focus: 'detail', question: 'What builds immediate trust according to Lead B?', options: ['Writing long jargon memos', 'Framing candid trade-offs early showing what shifts when new work enters', 'Ignoring leadership requests', 'Canceling QA testing'], correctIndex: 1, explanation: 'Transparent trade-offs strengthen trust and alignment.' },
            { id: 'd20_a_l3', focus: 'vocabulary', question: 'Which word refers to concrete outputs a team must produce?', options: ['concerns', 'deliverables', 'tangents', 'consensus'], correctIndex: 1, explanation: '"Deliverables" names tangible promised outputs.' },
          ],
        },
        readingPassage: {
          title: 'Why Plain Precision Outperforms Corporate Jargon',
          textType: 'Executive Writing Brief',
          paragraphs: [
            'Many workplace emails collapse under ornamental buzzwords—"synergize bandwidth across key verticals"—that leave busy readers unsure what decision is actually requested. Senior leaders favor Bottom Line Up Front (BLUF): state your core recommendation in sentence one, quantify the trade-off neutrally, and name the exact decision needed.',
            'Just as crucial is separating candor from hostility. Describing observable behavior and concrete project impact ("Late asset handoffs squeeze testing to twenty minutes") keeps teams focused on mitigating bottlenecks rather than defending egos—making genuine consensus far easier to reach.',
          ],
        },
        readingQuestions: [
          { id: 'd20_a_r1', focus: 'main_idea', question: 'What flaw does Paragraph 1 criticize in corporate writing?', options: ['Short subject lines', 'Ornamental buzzwords that hide the actual decision needed', 'Bullet points', 'Friendly greetings'], correctIndex: 1, explanation: 'Jargon obscures who needs to decide what.' },
          { id: 'd20_a_r2', focus: 'detail', question: 'What three elements make up BLUF communication?', options: ['Three stories and a joke', 'Core recommendation upfront, neutral trade-offs, and exact decision ask', 'Jargon, emojis, and caveats', 'Anonymous notes'], correctIndex: 1, explanation: 'Paragraph 1 details upfront recommendation, neutral trade-off, and exact decision.' },
          { id: 'd20_a_r3', focus: 'vocabulary_in_context', question: 'What does "ornamental" imply about buzzwords in Paragraph 1?', options: ['Essential and practical', 'Purely decorative and adding no real clarity', 'Grammatically passive', 'Urgent'], correctIndex: 1, explanation: '"Ornamental" labels showy words that add clutter rather than meaning.' },
        ],
        writingActivity: {
          title: 'Executive BLUF Trade-Off Email',
          activityType: 'email',
          instruction: 'Write a 6-sentence crisp executive update proposing how to handle a mid-week scope request without breaking quality. Include: (1) explicit "Bottom line up front" opener, (2) "trade-off" A vs. B conditional, (3) "mitigate / bottleneck / deliverable", and (4) alignment check closing.',
          starterTemplate: 'Subject: Decision Needed: Thursday Deliverables & Scope Trade-Off\nHi Julian,\nBottom line up front: to mitigate ..., I recommend ...\nHere is the trade-off if we include ...\nAre we aligned on Option A, or would you prefer Option B?',
          targetWordCount: '95–135 words',
          checklist: [
            'Does sentence one state the exact recommendation clearly without burying the lead?',
            'Is pushback framed around objective trade-offs rather than complaints?',
            'Are C1 workplace terms ("mitigate, bottleneck, consensus, deliverable, alignment") natural and jargon-free?',
          ],
          sampleResponse: 'Subject: Decision Needed: Thursday Launch Scope\nHi Julian, Bottom line up front: to mitigate testing bottlenecks ahead of Thursday’s launch, I recommend deferring the custom analytics export until Monday. Our core sign-up deliverables remain green today, yet folding in custom exports requires four additional engineering hours mid-sprint. Here is the trade-off: keeping current scope locks Thursday morning release cleanly, whereas adding exports shifts launch to Friday afternoon unless QA support joins today. Please let me know if we’re aligned on prioritizing Thursday stability or if any lingering concerns need discussion before noon.',
        },
        guidedPractice: [
          { id: 'd20_a_gp1', instruction: 'Strip corporate jargon into crisp BLUF clarity', prompt: 'Per our earlier synergy, we need to circle stakeholders to evaluate potential bandwidth deficits regarding tomorrow.', modelAnswer: 'Bottom line up front: our team is at capacity today, so let’s decide by noon whether to push non-urgent edits to Friday.' },
          { id: 'd20_a_gp2', instruction: 'Rewrite harsh accusation as Behavior-Impact feedback', prompt: 'You always send files super late and ruin everyone’s afternoon!', modelAnswer: 'When design files arrived after five yesterday, printing had to rush overtime—could we aim for a 2:00 p.m. handoff next week?' },
        ],
        interactiveExercises: [
          { id: 'd20_a_ex1', type: 'multiple_choice', prompt: 'Pick the cleanest upward scope-pushback line:', options: ['Stop piling work onto my desk!', 'Here is the trade-off: adding three charts pushes review from noon to four—which priority should win?', 'I’ll try maybe if I don’t sleep.', 'Let’s synergize bandwidth bottlenecks.'], correctAnswer: 'Here is the trade-off: adding three charts pushes review from noon to four—which priority should win?', acceptableAnswers: ['Here is the trade-off: adding three charts pushes review from noon to four—which priority should win?'], hint: 'Respectful, transparent A/B decision handoff.', explanation: 'Keeps control visible without defensiveness.' },
          { id: 'd20_a_ex2', type: 'fill_in_blank', prompt: 'Complete the collocation cleanly: "Running one dry-run check helps ___ technical risk before live demos." (one verb)', correctAnswer: 'mitigate', acceptableAnswers: ['mitigate', 'reduce'], hint: 'Make risk/severity smaller (starts with m-).', explanation: '"Mitigate risk" is classic senior workplace phrasing.' },
          { id: 'd20_a_ex3', type: 'sentence_correction', prompt: 'Fix the prepositional error and buzzword bloat: "Let’s reach a consensus on the deliverable to mitigate against bottlenecks."', correctAnswer: 'Let’s reach a consensus on the deliverable to mitigate bottlenecks.', acceptableAnswers: ['Let’s reach a consensus on the deliverable to reduce bottlenecks.'], hint: 'Drop "against" after "mitigate"—"mitigate" takes a direct object.', explanation: '"Mitigate [risk/bottleneck]" takes no "against".' },
          { id: 'd20_a_ex4', type: 'reorder_words', prompt: 'Assemble the psychological-safety alignment check:', correctAnswer: 'Are there any lingering concerns before we lock this in?', acceptableAnswers: ['Are there any lingering concerns before we lock this in'], hint: 'Start with "Are there any lingering..."', explanation: 'Surfaces quiet doubts safely before closing.' },
          {
            id: 'd20_a_ex5',
            type: 'matching',
            prompt: 'Match each senior communication tool to its practical purpose:',
            matchingPairs: [
              { left: 'BLUF opener', right: 'Puts core decision upfront in sentence one' },
              { left: 'Trade-off frame', right: 'Turns blunt "no" into transparent A/B options' },
              { left: 'Behavior-Impact frame', right: 'Gives candid feedback without attacking character' },
              { left: 'Mitigate bottlenecks', right: 'Clear workflow jams before deadlines slip' },
            ],
            hint: 'Notice lead-first, A/B options, objective critique, and risk smoothing.',
            explanation: 'C1 leadership language prizes clarity and respect.',
          },
        ],
        dailyQuiz: [
          { id: 'd20_adv_q1', question: 'What does "Bottom Line Up Front" (BLUF) accomplish in busy work emails?', options: ['Delays decisions to paragraph four', 'Gives readers the core recommendation and decision ask immediately in sentence one', 'Replaces facts with buzzwords', 'Avoids mentioning deadlines'], correctIndex: 1, explanation: 'Busy readers grasp action needed immediately.' },
          { id: 'd20_adv_q2', question: 'Which feedback sentence stays candid, objective, and non-personal?', options: ['You are careless with deadlines.', 'When data tables arrived after 5:00 p.m., QA lost test time—could we lock handoff by 2:00 next week?', 'Why can’t anyone here focus?', 'Never mind, nothing matters anyway.'], correctIndex: 1, explanation: 'Observable fact + concrete impact + constructive next step.' },
          { id: 'd20_adv_q3', question: 'Select the error-free verb-object pairing:', options: ['mitigate against the delay', 'mitigate the delay', 'consensus against the plan', 'alignment to the bottleneck'], correctIndex: 1, explanation: '"Mitigate" is transitive—use direct object "mitigate the delay" without "against".' },
          { id: 'd20_adv_q4', question: 'What does "reaching a consensus" mean during a team discussion?', options: ['One person overruling everyone', 'Arriving at thoughtful shared agreement across the group', 'Canceling every deliverable', 'Ignoring bottlenecks'], correctIndex: 1, explanation: '"Consensus" = broad shared agreement.' },
          { id: 'd20_adv_q5', question: 'Why ask "Are there any lingering concerns before we lock this in?" at the end of a meeting?', options: ['To start an unnecessary argument', 'To give quieter colleagues a safe space to raise hidden risks early', 'To postpone all work forever', 'To sound vague'], correctIndex: 1, explanation: 'Catching silent doubts early prevents costly mid-project surprises.' },
        ],
        commonMistakes: [
          { incorrect: 'Extra checks will mitigate against any future errors.', correct: 'Extra checks will mitigate any future errors.', why: 'Never insert "against" after "mitigate"—follow directly with the noun.' },
          { incorrect: 'We reached to a consensus quickly.', correct: 'We reached a consensus quickly.', why: '"Reach" is direct with no "to" ("reach a consensus", "reach agreement").' },
        ],
        revisionSummary: 'Day 20 C1 refined executive clarity: BLUF structure, transparent trade-off pushback, Behavior-Impact feedback, and jargon-free precision ("mitigate, deliverable, consensus").',
        dailyChallenge: {
          title: 'Two-Sentence BLUF Rewrite',
          task: 'Take any upcoming email or message you plan to send and state your core recommendation or ask in sentence #1—zero buried leads!',
          successTip: 'Remember: "mitigate [risk]" and "reach [consensus]" take direct objects (no "against/to")!',
        },
        completionCriteria: ['Master BLUF & trade-off framing', 'Pass audio & reading tasks', 'Complete 5 exercises', 'Achieve 70%+ on Quiz'],
      },
    },
  },

  // =========================================================================
  // DAY 21 — Week 3 Revision & Assessment
  // =========================================================================
  {
    dayNumber: 21,
    dayId: 'day_21',
    weekLabel: 'Week 3 · Practical English in Real Life',
    weekTheme: 'Week 3 Revision & Assessment',
    levels: {
      Beginner: {
        level: 'Beginner',
        cefrReference: 'A1-A2',
        title: 'Day 21 · Week 3 Revision & Practical Life Assessment',
        subtitle: 'Putting Week 3 in motion: shopping, restaurants, transit, health, phone calls, and simple office chats',
        introduction:
          'You just finished Week 3—six full days of real-life English! You practiced buying things smoothly, ordering meals politely, riding transit and asking directions, explaining symptoms at a pharmacy, making clear phone calls, and handling basic office tasks. Today brings all six situations together cleanly.',
        learningObjectives: [
          'Choose accurate countable/uncountable anchors across daily life ("cash, change, luggage, bread, feedback" + portion counters).',
          'Handle polite requests smoothly across counters, cafés, transit desks, phones, and workplaces.',
          'Spot and fix Week 3’s top beginner slips ("How much is/are", "get off", "have a headache", "This is [Name]", "have a meeting").',
          'Pass a practical Week 3 multi-scenario assessment quiz.',
        ],
        estimatedMinutes: 25,
        mainExplanation: {
          whatItMeans:
            'Week 3 revision unites real-life scripts and core grammar habits so switching from a café to a subway or phone call feels natural.',
          whenUsed:
            'Every everyday errand, trip, appointment, and workday.',
          howItWorks:
            'Check Week 3’s Six Golden Habits: 1) Shop: "How much is/are...?" + uncountable "cash/change". 2) Café: "Could I have a bowl/slice/cup of...?". 3) Travel: "Go straight" (no -ly), "on foot", "get off" transit, singular "luggage". 4) Health: "have a headache/cold", feelings "-ed" vs. causes "-ing". 5) Phone: "This is [Name]", "call back", "breaking up". 6) Office: "have a meeting", "do work", "make a plan", singular "feedback".',
          correctVsIncorrect: [
            { incorrect: 'Give me a bread, take off the bus on Park, and say I have headache.', correct: 'Could I have a slice of bread? Then get off the bus at Park, and remember to say "I have a headache."', why: 'Fixes portion counter, transit phrasal verb + "at", and required "a" before "headache".' },
          ],
          whyMistakesHappen:
            'Fast real-life conversations tempt learners to revert to literal word-for-word habits. Practicing six tight daily chunks prevents slips automatically.',
          comparisons: [
            {
              relatedConcept: 'Week 3 Uncountable Watchlist',
              differenceSummary: 'Never add "-s" or "a/an" directly to: money, cash, change, bread, water, luggage, feedback, advice.',
              contrastExampleA: 'Shop/Travel: How much cash? / Carry your luggage. / Here is your change.',
              contrastExampleB: 'Café/Work: Two slices of bread / A cup of water / Thank you for your feedback.',
            },
          ],
          everydayUsageNotes: [
            'One polite question opener works in ALL six places: "Excuse me, could I..." or "Excuse me, could you tell me...?"',
          ],
        },
        grammarFocusSummary:
          'Consolidates Week 3 Practical Grammar across Modules 03, 08 (T13), 13, 14 (T14), and 15 (T09).',
        grammarRules: [
          {
            ruleTitle: 'Six-Scenario Politeness & Noun Check',
            pattern: 'Could I have + portion of [food]? | How much are [plural]? | get on/off | have a [symptom] | This is [Name]',
            explanation: 'Pair friendly modals with exact everyday noun/preposition chunks.',
            examples: ['How much are these socks?', 'Wait—you’re breaking up slightly!', 'We’re having a meeting at two.'],
          },
          {
            ruleTitle: 'Do / Make / Have & Phone Phrasals',
            pattern: 'have a meeting | do my tasks | make a call | call someone back | hang up',
            explanation: 'Keep office and phone verbs cleanly matched.',
            examples: ['I’ll call you back after I finish doing my morning tasks.'],
          },
        ],
        vocabularyList: [
          { id: 'd21_b_v1', word: 'errand', partOfSpeech: 'noun', pronunciationGuide: '/ˈerənd/', meaning: 'a short trip out to do everyday tasks like shopping or mailing letters', example: 'I ran three quick errands before work: pharmacy, bakery, and bank.', collocation: 'run errands' },
          { id: 'd21_b_v2', word: 'receipt', partOfSpeech: 'noun', meaning: 'written proof of payment from a shop or café', example: 'Keep your receipt in case you need a refund.', collocation: 'save the receipt' },
          { id: 'd21_b_v3', word: 'transfer', partOfSpeech: 'verb / noun', meaning: 'to switch from one train or bus line to another', example: 'Get off at Central and transfer to the Green Line.', collocation: 'transfer lines' },
          { id: 'd21_b_v4', word: 'symptom', partOfSpeech: 'noun', meaning: 'a physical sign of being unwell, such as a fever or cough', example: 'Rest at home when cold symptoms first appear.', collocation: 'cold symptoms' },
          { id: 'd21_b_v5', word: 'voicemail', partOfSpeech: 'noun', meaning: 'a recorded phone message left when nobody picks up', example: 'I left Maya a short voicemail asking her to call back.', collocation: 'leave a voicemail' },
          { id: 'd21_b_v6', word: 'attachment', partOfSpeech: 'noun', meaning: 'a document or photo sent inside an email', example: 'Please check the schedule attachment I sent today.', collocation: 'email attachment' },
        ],
        usefulPhrases: [
          { id: 'd21_b_p1', phrase: 'Could I get this for takeout, please?', meaning: 'Asking politely to take café food with you', whenToUse: 'Coffee shops, bakeries, quick lunches', example: 'One bowl of soup and a slice of bread for takeout, please!' },
          { id: 'd21_b_p2', phrase: 'Sorry, could you repeat that a little slower?', meaning: 'Confident polite check in shops, stations, or phone calls', whenToUse: 'Whenever someone speaks fast or signal drops', example: 'Sorry, the street is noisy—could you repeat the gate number a little slower?' },
          { id: 'd21_b_p3', phrase: 'Thanks so much for your help!', meaning: 'Warm natural closing after any service interaction', whenToUse: 'Cashiers, pharmacists, drivers, colleagues', example: 'Got my receipt and directions—thanks so much for your help!' },
        ],
        dialogue: {
          title: 'A Busy Saturday Morning Across Town',
          setting: 'Nadia calls her friend Sam while finishing morning errands.',
          lines: [
            { speaker: 'Sam', text: 'Hello, Sam speaking!' },
            { speaker: 'Nadia', text: 'Hi Sam, this is Nadia! Are we still on for lunch at twelve? I’m just running errands.' },
            { speaker: 'Sam', text: 'Definitely! Where are you right now?' },
            { speaker: 'Nadia', text: 'I’m leaving the pharmacy—I bought throat lozenges for my sister because she has a sore throat. Next I’m getting on Bus 9 to grab two bowls of soup for takeout.' },
            { speaker: 'Sam', text: 'Awesome—remember to get off at Oak Square! By the way, how much did those muffins cost?' },
            { speaker: 'Nadia', text: 'Six dollars total—and they take cards! See you in fifteen minutes!' },
          ],
        },
        speakingActivity: {
          title: 'Week 3 Multi-Situation Role-Play',
          instruction: 'Speak smoothly for 45 seconds hitting three Week 3 scenes in one mini-story: (1) buying or ordering something politely, (2) taking transit ("get on/off" or "on foot"), and (3) one quick phone or office detail.',
          targetPhrase: 'This morning I felt a little tired, so I walked on foot to the bakery and asked politely: "Could I have a cup of tea and a slice of toast, please?" Then I called my colleague to confirm we’re having our meeting at two.',
          followUpPrompt: 'Record two polite questions you can use right away this week (one in a store/café, one on the phone/at work).',
          sampleResponse: 'Store: Excuse me, how much are these canvas bags, and do you take cards? Work: Hi Ben, this is Elena calling—when do you need Friday’s schedule attachment by?',
          pronunciationTip: 'Pause briefly after "Excuse me,"—a calm pause buys listener attention effortlessly.',
        },
        listeningActivity: {
          title: 'Errand Day Voice Note',
          speakerContext: 'Listen to Leo summarizing his Friday errands and work update.',
          scriptLines: [
            { speaker: 'Leo', text: 'Hey Maya! Busy Friday here—first I dropped by the train station to buy a round-trip ticket for next week, then got off at Pine Street to grab lunch for takeout.' },
            { speaker: 'Leo', text: 'At work, we had a super quick meeting at two, and I emailed the client attachment right after. Only one small snag: I think I’m coming down with a mild cold, so I’m picking up honey tea at the pharmacy before going home!' },
          ],
          questions: [
            { id: 'd21_b_l1', focus: 'detail', question: 'What kind of train ticket did Leo buy at the station?', options: ['A one-way bus ticket', 'A round-trip ticket for next week', 'A monthly car pass', 'He forgot to buy one'], correctIndex: 1, explanation: 'He bought "a round-trip ticket for next week."' },
            { id: 'd21_b_l2', focus: 'detail', question: 'What happened at work at two o’clock?', options: ['He left early', 'They had a super quick meeting, then he emailed the client attachment', 'The phone broke up', 'He bought muffins'], correctIndex: 1, explanation: '"We had a super quick meeting at two, and I emailed the client attachment."' },
            { id: 'd21_b_l3', focus: 'vocabulary', question: 'Why is Leo stopping at the pharmacy before going home?', options: ['To get luggage', 'Because he thinks he’s coming down with a mild cold', 'To pay a parking fee', 'To meet Maya'], correctIndex: 1, explanation: 'He thinks he’s starting to catch a mild cold.' },
          ],
        },
        readingPassage: {
          title: 'Everyday Confidence Through Practical Scripts',
          textType: 'Week 3 Milestone Review',
          paragraphs: [
            'Across Week 3, you moved English straight out of textbooks and into real errands: checking prices, ordering soup and tea, riding trains, picking up cough medicine, answering phone calls, and writing neat work emails. Notice that real conversations rarely demand fancy words—friendly politeness plus accurate small anchors ("How much are these?", "have a headache", "get off at Central") makes every exchange smooth.',
            'Whenever a conversation moves too quickly, remember you always have clean repair phrases ready: "Could you repeat that slower?", "You’re breaking up slightly", and "When do you need this by?"',
          ],
        },
        readingQuestions: [
          { id: 'd21_b_r1', focus: 'main_idea', question: 'What makes everyday real-life conversations run smoothly according to Paragraph 1?', options: ['Using rare long words', 'Friendly politeness paired with accurate simple grammar anchors', 'Never asking questions', 'Speaking very fast'], correctIndex: 1, explanation: 'Paragraph 1 notes friendly politeness + simple anchors make exchanges smooth.' },
          { id: 'd21_b_r2', focus: 'detail', question: 'What can you say if someone speaks too fast on the phone or at a counter?', options: ['Hang up immediately', 'Use calm repair phrases like "Could you repeat that slower?"', 'Walk away silently', 'Say "This is me!"'], correctIndex: 1, explanation: 'Paragraph 2 recommends clean polite repair questions.' },
          { id: 'd21_b_r3', focus: 'vocabulary_in_context', question: 'What does "repair phrases" mean in Paragraph 2?', options: ['Car mechanic tools', 'Handy phrases that fix misunderstandings or unclear moments smoothly', 'Store refunds', 'Work emails'], correctIndex: 1, explanation: '"Repair phrases" fix fast speech or unclear moments politely.' },
        ],
        writingActivity: {
          title: 'My Real-Life Day Story (Week 3 Integration)',
          activityType: 'journal',
          instruction: 'Write 6 connected sentences describing a realistic day of errands, travel, food, and work/phone messages. Include at least FOUR Week 3 anchors accurately (e.g., "a cup/slice of", "on foot / get off", "have a...", "How much...", "This is...", or "have a meeting / feedback").',
          starterTemplate: 'Yesterday was a full day of practical errands!\nIn the morning, I walked on foot to ... and ordered ...\nNext, I got on ... and got off at ... to buy ...\nAt work, we had a ... before I called ... to confirm ...',
          targetWordCount: '65–100 words',
          checklist: [
            'Did uncountable words ("cash, change, luggage, bread, feedback") avoid "-s"?',
            'Did you keep "a" in "have a headache/cold" and "-ed" for human feelings?',
            'Did you use "have a meeting" and "get off" accurately?',
          ],
          sampleResponse: 'Yesterday was a busy yet smooth day! Because my sister had a mild cold, I walked on foot to the corner pharmacy and bought some herbal lozenges and a bottle of water—the total came to eight dollars in cash. Next, I got on the morning bus, got off near my office, and ordered a cup of tea and a slice of banana bread for takeout. At ten, we had a quick team meeting where my colleague gave me helpful feedback on an email attachment. On my way home, I called my sister back to check how she felt!',
        },
        guidedPractice: [
          { id: 'd21_b_gp1', instruction: 'Fix four Week 3 errors across shopping, transit & office', prompt: 'How many cost these luggages? Take off the train here, and do a meeting at three.', modelAnswer: 'How much does this luggage cost? Get off the train here, and have a meeting at three.' },
          { id: 'd21_b_gp2', instruction: 'Fix café, health & phone errors', prompt: 'Give me a bread! I feel exhausting because I have fever, and I am Leo on phone.', modelAnswer: 'Could I have a slice of bread, please? I feel exhausted because I have a fever, and hello—this is Leo calling.' },
        ],
        interactiveExercises: [
          { id: 'd21_b_ex1', type: 'sentence_correction', prompt: 'Fix three errors: "How many are these moneys? Put my luggages down and give me a soup."', correctAnswer: 'How much money is this? Put my luggage down and could I have a bowl of soup, please?', acceptableAnswers: ['How much money is this? Put my luggage down, and could I have a bowl of soup?'], hint: 'Uncountable "money" & "luggage" stay singular; soup takes "a bowl of" + polite request.', explanation: 'Clears uncountable slips and polishes café tone.' },
          { id: 'd21_b_ex2', type: 'multiple_choice', prompt: 'Pick the sentence with zero Week 3 errors:', options: ['Go straightly and take off the bus.', 'I am feeling very tiring today because I have headache.', 'We’re having a quick meeting after I make two phone calls.', 'Hello, I am Sam speaking—call back me!'], correctAnswer: 'We’re having a quick meeting after I make two phone calls.', acceptableAnswers: ['We’re having a quick meeting after I make two phone calls.'], hint: 'Check "have a meeting" + "make phone calls".', explanation: 'Both workplace collocations are 100% accurate.' },
          { id: 'd21_b_ex3', type: 'fill_in_blank', prompt: 'Complete accurately: "Sorry, you’re breaking ___! Wait—did you get ___ the train at Central?" (two particles)', correctAnswer: 'up / off', acceptableAnswers: ['up / off'], hint: 'Bad signal = breaking ___; leave train = get ___.', explanation: 'Fixes two essential phrasal verbs.' },
          { id: 'd21_b_ex4', type: 'reorder_words', prompt: 'Arrange the polite store return check:', correctAnswer: 'Could I get a refund with my receipt?', acceptableAnswers: ['Could I get a refund with my receipt'], hint: 'Start with "Could I get..."', explanation: 'Essential polite shopping request.' },
          {
            id: 'd21_b_ex5',
            type: 'matching',
            prompt: 'Match each Week 3 situation to its clean anchor line:',
            matchingPairs: [
              { left: 'Checking plural clothes price', right: 'How much are these jeans?' },
              { left: 'Feeling unwell', right: 'I have a sore throat and feel tired.' },
              { left: 'Walking instead of bus', right: 'Let’s go on foot—it’s close!' },
              { left: 'Checking work urgency', right: 'When do you need this by?' },
            ],
            hint: 'Match shop, health, travel, and office.',
            explanation: 'All six Week 3 practical pillars work seamlessly.',
          },
        ],
        dailyQuiz: [
          { id: 'd21_beg_q1', question: 'Which café order is completely accurate?', options: ['Give me two breads and three waters.', 'Could I get two slices of bread and a bottle of water, please?', 'I want a soup for takeout.', 'Bring me coffees and feedback.'], correctIndex: 1, explanation: 'Polite request + clean portion phrases.' },
          { id: 'd21_beg_q2', question: 'Select the error-free travel + health sentence:', options: ['I went by foot to the pharmacy because I have fever.', 'I went on foot to the pharmacy because I have a fever.', 'I took off the bus and felt very tiring.', 'Leave your luggages at the fitting room.'], correctIndex: 1, explanation: '"On foot" + "have a fever" are exact.' },
          { id: 'd21_beg_q3', question: 'Complete: "Hello, ___ is Maya calling. Can I ___ you back after we ___ our meeting?"', options: ['I / call / do', 'this / call / have', 'it / hang / make', 'speaking / break / have'], correctIndex: 1, explanation: '"This is Maya" + "call back" + "have our meeting".' },
          { id: 'd21_beg_q4', question: 'Which list contains ONLY uncountable nouns that never take "-s" here?', options: ['receipt, ticket, shift', 'luggage, feedback, cash, change', 'jacket, block, symptom', 'colleague, appetizer, pill'], correctIndex: 1, explanation: '"Luggage, feedback, cash, change" stay strictly singular.' },
          { id: 'd21_beg_q5', question: 'Pick the natural polite line when a shop clerk offers help while you browse:', options: ['Go straightly!', "I'm just looking, thank you!", 'We got cut off!', 'Could you walk me through fever?'], correctIndex: 1, explanation: 'Standard friendly store response.' },
        ],
        commonMistakes: [
          { incorrect: 'Do you have any feedbacks about my luggages?', correct: 'Do you have any feedback about my luggage?', why: 'Never pluralize "feedback" or "luggage"!' },
          { incorrect: 'I felt boring at the shop so I went to home by foot.', correct: 'I felt bored at the shop, so I went home on foot.', why: 'People feel "-ed" ("bored"), "go home" drops "to", and walking uses "on foot".' },
        ],
        revisionSummary: 'Week 3 complete! You integrated shopping, dining, transit, health, phone/text scripts, and office tasks cleanly—turning daily errands into relaxed English practice.',
        dailyChallenge: {
          title: 'Two-Minute Real-Life Errand Mix',
          task: 'Speak aloud for 60 seconds pretending you ran 3 errands today: a café order, a bus ride with directions, and a quick phone/work check-in.',
          successTip: 'Keep uncountable nouns ("bread, cash, luggage, feedback") strictly singular!',
        },
        completionCriteria: ['Master all 6 Week 3 scenarios', 'Finish audio & reading quizzes', 'Pass 5 exercises', 'Score 70%+ on Week 3 Assessment'],
      },
      Intermediate: {
        level: 'Intermediate',
        cefrReference: 'B1-B2',
        title: 'Day 21 · Week 3 Integration: Tact, Embedded Clarity & Ongoing Timelines',
        subtitle: 'Synthesizing billing queries, customized dining, travel rebooking, ongoing symptoms, reported relays, and passive work updates',
        introduction:
          'At B1–B2 level, Week 3 is all about grace under friction: resolving a billing overcharge, customizing food politely, rebooking missed transit via embedded questions, reporting ongoing health/tech durations ("have been -ing / have had"), relaying messages with "say vs. tell", and giving neutral Passive work updates.',
        learningObjectives: [
          'Combine embedded questions ("Could you tell me where / whether..."), reported speech ("told me / asked me to"), and passive updates cleanly.',
          'Keep directional & collocation verbs exact ("lend/borrow", "spend/charge", "cope with", "worth + -ing", "postpone + -ing").',
          'Contrast "too + adj" vs. "too much + noun" and active vs. stative duration ("has been aching" vs. "has had").',
          'Demonstrate integrated B1–B2 control across all six real-world topics.',
        ],
        estimatedMinutes: 25,
        mainExplanation: {
          whatItMeans:
            'Intermediate mastery ties together grammar accuracy and social tact across unexpected real-world hiccups—wrong food, delayed trains, billing mistakes, colds, dropped calls, and tight office deadlines.',
          whenUsed:
            'Customer service calls, clinic visits, office team syncs, travel disruptions, and honest personal conversations.',
          howItWorks:
            'Run Week 3’s 5-Point Polish Filter: 1) Questions inside polite openers keep statement order ("where Gate 4 is", NOT *"where is Gate 4"*). 2) Excess uses "too + adj" vs. "too much + uncountable". 3) Duration up to now uses "have been -ing" (active) / "have had" (stative). 4) Relays pair "told me", "said [clause]", "asked me to". 5) Gerund verbs: "worth buying", "Have you tried restarting?", "postpone sending".',
          correctVsIncorrect: [
            { incorrect: 'He said me the soup was too much salty, and asked when does the meeting postponed.', correct: 'He told me the soup was too salty, and asked when the meeting had been postponed.', why: 'Fixes "told me", "too salty" (no "much"), indirect word order, and passive "had been postponed".' },
          ],
          whyMistakesHappen:
            'Real errands jump rapidly between topics—keeping your gerund, passive, and indirect-question habits consistent holds fluency steady even under pressure.',
          comparisons: [
            {
              relatedConcept: 'Mandatory Gerund Triggers from Week 3',
              differenceSummary: 'Always follow these four Week 3 anchors with "-ing": worth, Have you tried, Would you mind, postpone.',
              contrastExampleA: 'Worth buying | Have you tried rebooting? | Would you mind checking?',
              contrastExampleB: 'Let’s postpone printing until Monday.',
            },
          ],
          everydayUsageNotes: [
            'Across restaurants, banks, and offices alike, opening calmly with "Excuse me, I think there may be a slight mix-up..." solves 90% of friction fast.',
          ],
        },
        grammarFocusSummary:
          'Synthesizes Week 3 B1–B2 grammar across Modules 08, 12, 14, 15, 16, and 17.',
        grammarRules: [
          {
            ruleTitle: 'Gerund & Preposition Watchlist',
            pattern: 'worth + -ing | postpone + -ing | try + -ing (experiment) | cope WITH | substitute A FOR B | spend money ON',
            explanation: 'Lock the exact word form immediately after each key Week 3 trigger.',
            examples: ['Is it worth rebooking?', 'We postponed finalizing the menu while coping with delays.'],
          },
          {
            ruleTitle: 'Indirect, Reported & Passive Trio',
            pattern: 'Could you tell me where [S + V]? | She told me she’d... | The invoice has been reimbursed.',
            explanation: 'Maintain smooth word order and helper verbs ("been", "told me").',
            examples: ['Could you check whether the travel voucher has been issued yet?'],
          },
        ],
        vocabularyList: [
          { id: 'd21_i_v1', word: 'reimburse', partOfSpeech: 'verb', meaning: 'pay back approved expenses someone covered', example: 'Keep your train receipt so accounting can reimburse you.', collocation: 'reimburse expenses' },
          { id: 'd21_i_v2', word: 'itinerary', partOfSpeech: 'noun', meaning: 'detailed schedule of rides, stops, and bookings', example: 'Check your updated itinerary after rebooking.', collocation: 'revised itinerary' },
          { id: 'd21_i_v3', word: 'overwhelmed', partOfSpeech: 'adjective', meaning: 'feeling overloaded by too many pressures at once', example: 'Prioritizing two tasks helps when feeling overwhelmed.', collocation: 'feel overwhelmed' },
          { id: 'd21_i_v4', word: 'relay', partOfSpeech: 'verb', meaning: 'pass along information cleanly from caller to listener', example: 'Thanks for relaying Sam’s voicemail accurately.', collocation: 'relay updates' },
          { id: 'd21_i_v5', word: 'prioritize', partOfSpeech: 'verb', meaning: 'handle urgent/important tasks ahead of minor ones', example: 'Let’s prioritize customer calls until noon.', collocation: 'prioritize cleanly' },
          { id: 'd21_i_v6', word: 'courteous', partOfSpeech: 'adjective', pronunciationGuide: '/ˈkɜːrtiəs/', meaning: 'consistently polite and respectful even under stress', example: 'A courteous opener resolves billing errors twice as fast.', collocation: 'courteous tone' },
        ],
        usefulPhrases: [
          { id: 'd21_i_p1', phrase: 'Excuse me, there seems to be a slight mix-up.', meaning: 'Universal calm repair phrase across restaurants, hotels, and desks', whenToUse: 'Wrong orders, incorrect bills, missed bookings', example: 'Excuse me, there seems to be a slight mix-up—my receipt still lists the canceled fee.' },
          { id: 'd21_i_p2', phrase: 'Just checking in to follow up on...', meaning: 'Polite message starter for tracking pending replies', whenToUse: 'Refunds, clinic results, coworkers’ action items', example: 'Hi Sam, just checking in to follow up on Tuesday’s reimbursement form.' },
          { id: 'd21_i_p3', phrase: 'Glad that worked out smoothly!', meaning: 'Warm wrap-up after solving a hiccup together', whenToUse: 'Ending calls, trips, or team fixes', example: 'Awesome—glad that rebooking worked out smoothly!' },
        ],
        dialogue: {
          title: 'Untangling a Glitchy Travel & Work Day',
          setting: 'Nora and Sam catch up after fixing multiple small hiccups in one afternoon.',
          lines: [
            { speaker: 'Sam', text: 'Whoa—what a week! How are you feeling? Earlier you sounded pretty overwhelmed.' },
            { speaker: 'Nora', text: 'Way better now—I’m finally on the mend after that lingering headache I’d had since Monday!' },
            { speaker: 'Sam', text: 'Good to hear! Did the rail desk reimburse your double-charged ticket yet?' },
            { speaker: 'Nora', text: 'Yes! Once I calmly asked if they could double-check my itinerary, it was refunded immediately. Oh, and Maya told me your morning meeting had been postponed until Thursday—worth knowing before rushing!' },
            { speaker: 'Sam', text: 'Seriously? Thanks for relaying that—now I can prioritize finishing dinner instead!' },
          ],
        },
        speakingActivity: {
          title: 'Integrated B1–B2 Problem-Solving Recap',
          instruction: 'Speak for 45 seconds weaving together three Week 3 solutions: (1) resolving a mix-up or refund politely, (2) reporting what someone told you ("told me / asked me to"), and (3) one passive status or ongoing duration ("has been fixed / has been raining").',
          targetPhrase: 'My neighbor has been coughing since Tuesday, so I stopped by the pharmacy for honey tea. At checkout I was accidentally overcharged three dollars, though once I politely asked the clerk to double-check, the extra charge was refunded immediately—totally worth checking receipts!',
          followUpPrompt: 'Record a 20-second team update postponing one task with "postpone + -ing" and asking an embedded schedule question.',
          sampleResponse: 'Hi team, let’s postpone finalizing the office seating chart until Friday while we wrap up client notes. Could anyone tell me whether Room 204 has been reserved for tomorrow’s workshop?',
          pronunciationTip: 'Pause cleanly around embedded clauses so "where/whether" endings sound unhurried.',
        },
        listeningActivity: {
          title: 'Customer Care & Team Coordination Call',
          speakerContext: 'Listen to Elena wrapping up a busy day on the phone with Ben.',
          scriptLines: [
            { speaker: 'Elena', text: 'Hey Ben! Quick update: our hotel overcharge has finally been reimbursed, and they even offered complimentary breakfast vouchers for next time.' },
            { speaker: 'Elena', text: 'Only minor hiccup—our courier got stuck on a highway detour and called earlier; he told me he’d be running twenty minutes late and asked us to leave the back gate open. Also, let’s postpone reviewing next week’s catering menu until tomorrow morning so you can rest that sore shoulder!' },
          ],
          questions: [
            { id: 'd21_i_l1', focus: 'detail', question: 'What happened with the hotel overcharge?', options: ['It stayed unpaid', 'It was reimbursed and they offered complimentary breakfast vouchers', 'Elena canceled her card', 'They moved hotels'], correctIndex: 1, explanation: 'Elena confirms it was reimbursed plus complimentary breakfast vouchers.' },
            { id: 'd21_i_l2', focus: 'detail', question: 'What did the courier ask when he called?', options: ['To pay in cash', 'To leave the back gate open because a detour delayed him', 'To postpone until Friday', 'To switch addresses'], correctIndex: 1, explanation: '"He asked us to leave the back gate open."' },
            { id: 'd21_i_l3', focus: 'vocabulary', question: 'Why does Elena suggest postponing the catering menu review?', options: ['Restaurant closed', 'So Ben can rest his sore shoulder', 'Wrong portions', 'Missing agenda'], correctIndex: 1, explanation: '"So you can rest that sore shoulder!"' },
          ],
        },
        readingPassage: {
          title: 'The Quiet Formula Behind Smooth Adult Problem-Solving',
          textType: 'Mid-Program Synthesis',
          paragraphs: [
            'Across Week 3’s intermediate lessons, one shared thread linked cafés, airports, pharmacies, phones, and conference rooms: clear structure plus calm tone solves hiccups far faster than frustration. Whether asking "Could you double-check this line item?", "Have you tried restarting the router?", or "Could we postpone printing until noon?", each phrase pairs respect with exact action.',
            'Grammatically, mastering four tiny habits removes most B1–B2 friction: keeping statement order inside embedded questions, pairing gerunds cleanly with "worth / try / postpone", matching duration tenses ("have had" vs. "have been -ing"), and keeping passive work updates neutral.',
          ],
        },
        readingQuestions: [
          { id: 'd21_i_r1', focus: 'main_idea', question: 'What common principle united every Week 3 topic according to Paragraph 1?', options: ['Avoiding restaurants and trains', 'Clear structure paired with calm, respectful phrasing resolves real hiccups quickly', 'Memorizing legal terminology', 'Writing longer emails'], correctIndex: 1, explanation: 'Paragraph 1 connects clear structure + calm tone across every setting.' },
          { id: 'd21_i_r2', focus: 'detail', question: 'Which grammar pattern keeps embedded questions natural?', options: ['Using "does/did" before the subject', 'Keeping statement word order inside polite openers', 'Dropping verbs completely', 'Adding "very" before adjectives'], correctIndex: 1, explanation: 'Paragraph 2 emphasizes keeping statement order inside indirect questions.' },
          { id: 'd21_i_r3', focus: 'vocabulary_in_context', question: 'What does "friction" refer to in "removes most B1–B2 friction"?', options: ['Car brake noise', 'Small communicative awkwardness or grammar hesitation', 'Receipt paper', 'Cold symptoms'], correctIndex: 1, explanation: '"Friction" means small stumbling blocks slowing smooth communication.' },
        ],
        writingActivity: {
          title: 'Week 3 Real-World Problem Resolution Email',
          activityType: 'email',
          instruction: 'Write a 6-sentence practical update email resolving a travel/billing/work snag. Include: (1) one embedded question ("Could you let me know whether..."), (2) one Passive update ("has been / were + V3"), (3) one "-ing" trigger ("worth / postpone / Have you tried"), (4) one reported message ("told me / asked us to"), and (5) neutral, courteous tone.',
          starterTemplate: 'Hi Alex,\nQuick update after this morning’s errands: my hotel invoice has finally been ...\nAlso, Sam called earlier and told me ...\nGiven that delay, I think we should postpone ... until ...\nCould you let me know whether ... works for you?',
          targetWordCount: '90–125 words',
          checklist: [
            'Do embedded questions avoid "do/does/did" inversion?',
            'Are "worth / postpone / try" paired cleanly with "-ing"?',
            'Are "told me / said" and Passive forms ("has been + V3") accurate?',
          ],
          sampleResponse: 'Hi Alex, Quick update after resolving today’s travel snag! First, the duplicate taxi charge on our company receipt has finally been reimbursed, and I asked the hotel desk if they could email an updated invoice—totally worth confirming before Friday! Second, Sam called around noon and told me roadwork held his van up, so he asked us to postpone unloading the equipment until tomorrow morning. Could you let me know whether the side loading door stays unlocked after 8:00 a.m.? Hope you’re finally on the mend after this week’s cold too!',
        },
        guidedPractice: [
          { id: 'd21_i_gp1', instruction: 'Fix four Week 3 B1–B2 slips in one sentence', prompt: 'He said me the curry was too much spicy and postponed to send where does the receipt go.', modelAnswer: 'He told me the curry was too spicy and postponed sending where the receipt goes.' },
          { id: 'd21_i_gp2', instruction: 'Fix duration & passive missing helper', prompt: 'I am having this cough since Monday, and the ticket has already rebook.', modelAnswer: 'I’ve had this cough since Monday, and the ticket has already been rebooked.' },
        ],
        interactiveExercises: [
          { id: 'd21_i_ex1', type: 'sentence_correction', prompt: 'Fix three errors: "He said me he is coughing since Friday, and this warranty isn’t worth to buy."', correctAnswer: 'He told me he has been coughing since Friday, and this warranty isn’t worth buying.', acceptableAnswers: ['He told me he had been coughing since Friday, and this warranty isn’t worth buying.'], hint: 'Fix "told me", ongoing duration "has/had been coughing", and "worth + -ing".', explanation: 'Unifies relay syntax, symptom duration, and gerund after "worth".' },
          { id: 'd21_i_ex2', type: 'multiple_choice', prompt: 'Choose the sentence completely free of Week 3 errors:', options: ['Could you tell me where does the shuttle stop?', 'We postponed to print the flyers because there was too much people.', 'The missing luggage has been located, and Sam told me he’d pick it up at six.', 'Have you tried to borrow him your charger?'], correctAnswer: 'The missing luggage has been located, and Sam told me he’d pick it up at six.', acceptableAnswers: ['The missing luggage has been located, and Sam told me he’d pick it up at six.'], hint: 'Check Passive "has been located", "told me", and phrasal pronoun "pick it up".', explanation: 'Every Week 3 anchor is error-free.' },
          { id: 'd21_i_ex3', type: 'fill_in_blank', prompt: 'Complete cleanly: "This broth has ___ ___ salt, and the noodles are ___ salty." (three words total)', correctAnswer: 'too much / too', acceptableAnswers: ['too much / too', 'too much / way too'], hint: 'Uncountable noun "salt" vs. adjective "salty".', explanation: '"Too much + noun" vs. "too + adjective".' },
          { id: 'd21_i_ex4', type: 'reorder_words', prompt: 'Arrange the polite embedded billing question:', correctAnswer: 'Could you check whether this fee was reimbursed?', acceptableAnswers: ['Could you check whether this fee was reimbursed'], hint: 'Keep statement order inside "whether...".', explanation: 'Calm inquiry with passive voice.' },
          {
            id: 'd21_i_ex5',
            type: 'matching',
            prompt: 'Match each Week 3 B1–B2 trigger to its required continuation:',
            matchingPairs: [
              { left: 'worth', right: 'buying for long trips (-ing)' },
              { left: 'postpone', right: 'holding the lunch sync (-ing)' },
              { left: 'Have you tried', right: 'restarting the router? (-ing)' },
              { left: 'told me', right: 'that Gate 4 was closed (person + clause)' },
            ],
            hint: 'Notice three "-ing" triggers plus "tell + person".',
            explanation: 'Locks in Week 3’s highest-value syntax habits.',
          },
        ],
        dailyQuiz: [
          { id: 'd21_int_q1', question: 'Which sentence mixes shopping, passive, and embedded order accurately?', options: ['Could you tell me when does the cashier reimburse?', 'Could you confirm whether the duplicate charge has been reimbursed yet?', 'Can you borrow me ten dollars so I spend them in lunch?', 'The soup costed too much and wasn’t worth to eat.'], correctIndex: 1, explanation: 'Embedded "whether + S + has been reimbursed" is 100% accurate.' },
          { id: 'd21_int_q2', question: 'Complete: "My sister ___ a fever for three days, and she ___ heavily since Tuesday."', options: ['has been having / is coughing', 'has had / has been coughing', 'is having / coughed', 'had / coughs'], correctIndex: 1, explanation: 'Stative "has had" + active ongoing "has been coughing".' },
          { id: 'd21_int_q3', question: 'Pick the sentence with exact "say/tell" and gerund use:', options: ['Nora said me to postpone to call until five.', 'Nora told me to postpone calling until five.', 'Nora told that the detour lasted too much long.', 'Nora asked if could I lend her my umbrella.'], correctIndex: 1, explanation: '"Told me to + postpone + -ing" is clean.' },
          { id: 'd21_int_q4', question: 'Which phrase opens a calm correction at a restaurant or desk?', options: ['Excuse me, there seems to be a slight mix-up.', 'Why did you overcharge me again?!', 'Change me fries now!', 'This food is too much bland!'], correctIndex: 0, explanation: 'Neutral "slight mix-up" prevents hostility.' },
          { id: 'd21_int_q5', question: 'Choose the right directional verb: "Could you ___ me your spare umbrella until tomorrow? I promise I’ll return it clean."', options: ['borrow', 'lend', 'spend', 'charge'], correctIndex: 1, explanation: 'Asking someone to GIVE temporarily uses "lend me".' },
        ],
        commonMistakes: [
          { incorrect: 'Have you tried to postpone to send the report? It isn’t worth to rush.', correct: 'Have you tried postponing sending the report? It isn’t worth rushing.', why: 'All three—"try (as experiment)", "postpone", and "worth"—govern "-ing" gerunds!' },
          { incorrect: 'Do you happen to know what time did we got cut off?', correct: 'Do you happen to know what time we got cut off?', why: 'Drop "did" inside indirect questions.' },
        ],
        revisionSummary: 'Week 3 B1–B2 integrated all six life domains: embedded questions, gerund triggers ("worth / postpone / try"), duration accuracy, "say/tell/ask", and neutral passive updates.',
        dailyChallenge: {
          title: 'Four-Trigger Gerund Chain',
          task: 'Speak aloud one mini-reflection using "worth", "postpone", "Would you mind", and "Have you tried"—checking that EVERY single one triggers "-ing" smoothly!',
          successTip: 'Watch out for *"worth to"* or *"postpone to"*—keep all four followed by "-ing"!',
        },
        completionCriteria: ['Consolidate Week 3 B1–B2 skills', 'Finish audio & reading quizzes', 'Pass 5 exercises', 'Score 70%+ on Week 3 Assessment'],
      },
      Advanced: {
        level: 'Advanced',
        cefrReference: 'C1-C2',
        title: 'Day 21 · Week 3 Executive Integration: Poise, Pragmatics & Persuasion',
        subtitle: 'Combining commercial diplomacy, travel advocacy, granular empathy, conversational pivots, and BLUF clarity',
        introduction:
          'At C1 level, real-world fluency means moving seamlessly between high-stakes moments without losing composure or precision: negotiating a prorated waiver, handling an overnight transit rerouting, declining extra strain to protect recovery, steering rambling calls cleanly, and opening memos Bottom Line Up Front.',
        learningObjectives: [
          'Synthesize Week 3 C1 lexical nuance ("waive, prorated, economical, reroute, interim, apprehensive, exasperated, mitigate, consensus").',
          'Apply high-trust pragmatic moves: concessive critiques, dangling-free participles, zero-friction async requests, and trade-off pushback.',
          'Spot subtle advanced traps ("mitigate against", "economic vs. economical", "palate vs. pallet", dangling participles, wrong preposition on "tangent/toll").',
          'Verify comprehensive Week 3 mastery on a high-precision diagnostic assessment.',
        ],
        estimatedMinutes: 30,
        mainExplanation: {
          whatItMeans:
            'Week 3 C1 integration connects vocabulary precision, grammatical control, and emotional intelligence across real adult pressures.',
          whenUsed:
            'Disputes, travel disruptions, delicate boundaries, hospitality, and executive collaboration.',
          howItWorks:
            'Audit every C1 message through four lenses: 1) Precision ("economical" vs. "economic", "waive" vs. "wave", "mitigate [noun]" with no "against"). 2) Syntax Hygiene (human subject after opening participles; "with a view to / prior to + -ing"). 3) Diplomatic Balance (concessive warmth before critique; objective trade-off before pushback). 4) Frictionless Brevity (BLUF lead + A/B choices).',
          correctVsIncorrect: [
            { incorrect: 'Stepping off the train, the unforeseen surcharge left us exasperating, so mitigate against delays by waving the fee!', correct: 'Stepping off the train, we noticed an unforeseen surcharge—and while our journey was smooth, might you waive this discrepancy to prevent billing delays?', why: 'Fixes dangling participle ("we"), adjective "-ed/-ing", drops "against" after "mitigate", and corrects spelling "waive".' },
          ],
          whyMistakesHappen:
            'High-register words tempt writers into mixing old habits ("mitigate against", dangling participles, or blunt demands) when switching rapidly between contexts.',
          comparisons: [
            {
              relatedConcept: 'Week 3 C1 Precision Watchlist',
              differenceSummary: 'Direct verbs ("mitigate risk", "reach consensus"), "-ed" personal states ("exasperated, disheartened, stranded"), and accurate idioms ("on a tangent", "play it by ear", "take a toll on").',
              contrastExampleA: 'Rough: Going off in a tangent took a tall on our economic budget.',
              contrastExampleB: 'Clean: Going off on a tangent took a toll on our limited meeting time.',
            },
          ],
          everydayUsageNotes: [
            'Notice the shared golden rule behind every C1 module in Week 3: warmth plus precision outperforms both bluntness and wordy jargon.',
          ],
        },
        grammarFocusSummary:
          'Capstone C1 integration across Modules 08, 14, 15, 16, 17, 18, and 20.',
        grammarRules: [
          {
            ruleTitle: 'Zero-Dangling Participles & Transitive Precision',
            pattern: 'Having + V3, [matching human subject]... | mitigate [noun] | reach [noun] | waive [fee]',
            explanation: 'Check that the comma’s next subject performed the participle action and keep direct verbs clean.',
            examples: ['Having arrived overnight, we asked to be rerouted cleanly and had our interim hotel covered.'],
          },
          {
            ruleTitle: 'Diplomatic Concession & Trade-Off Framing',
            pattern: 'While [sincere warmth], [specific observation/limit] — here is the trade-off / might we...',
            explanation: 'Unites hospitality, boundary-setting, commercial requests, and upward workplace pushback.',
            examples: ['While I appreciate the invite, back-to-back shifts take a toll on recovery—could I handle Tuesday’s edits instead?'],
          },
        ],
        vocabularyList: [
          { id: 'd21_a_v1', word: 'poise', partOfSpeech: 'noun', pronunciationGuide: '/pɔɪz/', meaning: 'calm, dignified self-control under unexpected pressure', example: 'Handling a missed flight with poise earns immediate desk cooperation.', collocation: 'handle with poise' },
          { id: 'd21_a_v2', word: 'pragmatic', partOfSpeech: 'adjective', pronunciationGuide: '/præɡˈmætɪk/', meaning: 'focused on practical real-world outcomes rather than abstract pride', example: 'Offering an A/B trade-off is a pragmatic way to align teams.', collocation: 'pragmatic approach' },
          { id: 'd21_a_v3', word: 'concise', partOfSpeech: 'adjective', pronunciationGuide: '/kənˈsaɪs/', meaning: 'giving full clarity in as few effective words as needed', example: 'Concise BLUF notes save everyone hours each week.', collocation: 'concise summary' },
          { id: 'd21_a_v4', word: 'calibrate', partOfSpeech: 'verb', pronunciationGuide: '/ˈkælɪbreɪt/', meaning: 'to adjust tone or emphasis carefully to suit the situation', example: 'Skilled speakers calibrate directness depending on urgency and rapport.', collocation: 'calibrate tone' },
          { id: 'd21_a_v5', word: 'recourse', partOfSpeech: 'noun', meaning: 'a fair option or solution you can turn to when something fails', example: 'Keeping itemized receipts ensures clear recourse during disputes.', collocation: 'clear recourse' },
          { id: 'd21_a_v6', word: 'candor', partOfSpeech: 'noun', pronunciationGuide: '/ˈkændər/', meaning: 'open, honest, respectful directness', example: 'Pair candor with warmth when delivering sensitive feedback.', collocation: 'warm candor' },
        ],
        usefulPhrases: [
          { id: 'd21_a_p1', phrase: 'Bottom line up front:', meaning: 'Leading immediately with core decision/recommendation', whenToUse: 'High-value workplace or formal dispute messages', example: 'Bottom line up front: keeping Phase 1 lean protects Friday’s deadline.' },
          { id: 'd21_a_p2', phrase: 'While I appreciate..., here is the trade-off:', meaning: 'Seamless bridge between goodwill and firm realism', whenToUse: 'Scope limits, boundaries, and schedule negotiations', example: 'While I appreciate the extra scope, here is the trade-off for Thursday.’' },
          { id: 'd21_a_p3', phrase: 'To keep rapport intact...', meaning: 'Prioritizing mutual respect while resolving conflict or critique', whenToUse: 'Coaching, hosting, or navigating team strain', example: 'Framing feedback around behavior keeps rapport intact across departments.' },
        ],
        dialogue: {
          title: 'Week 3 C1 Capstone Conversation',
          setting: 'Claire and Devon reflect after navigating a chaotic travel-and-conference week smoothly.',
          lines: [
            { speaker: 'Devon', text: 'Claire, how did you stay so calm when the airline canceled your Tuesday hop AND our caterer double-billed the lunch deposit?' },
            { speaker: 'Claire', text: 'Honestly, having clear mental scripts helped! At the airport I skipped venting, showed my itinerary, and asked politely to be rerouted on a partner flight with interim meal coverage.' },
            { speaker: 'Devon', text: 'And the catering discrepancy?' },
            { speaker: 'Claire', text: 'One concise BLUF email citing the invoice line item got the surcharge waived within two hours—plus when Friday’s prep started taking a toll on my sleep, I traded off two minor slides so quality stayed high.' },
            { speaker: 'Devon', text: 'Pragmatic poise at its finest!' },
          ],
        },
        speakingActivity: {
          title: '60-Second C1 Real-Life Synthesis',
          instruction: 'Speak for 60 seconds delivering a cohesive reflection combining: one dangling-free participle opener ("Having handled..."), one commercial/travel precision verb ("waive / reroute / prorated"), one boundary or emotion term ("take a toll / reassured / exasperated"), and a BLUF takeaway.',
          targetPhrase: 'Having faced an unforeseen rail hold on Tuesday, I calmly asked to be rerouted rather than letting frustration take a toll on the whole trip. Bottom line up front: concise candor paired with polite hedging resolves far more hurdles than reactive complaining.',
          followUpPrompt: 'Record two crisp sentences correcting a fictional vendor bill AND setting a kind team boundary around Friday deadlines.',
          sampleResponse: 'While we appreciate your swift delivery, invoice #712 includes an unexpected rush surcharge—could you issue a prorated adjustment to rectify that discrepancy? Internally, to mitigate Friday bottlenecks, let’s align on cutting non-essential layout edits until Monday.',
          pronunciationTip: 'Maintain measured pacing and clean consonant finishes on "concise", "poise", and "mitigate".',
        },
        listeningActivity: {
          title: 'Executive Coach Wrap-Up',
          speakerContext: 'Listen to a communication coach reviewing Week 3 mastery.',
          scriptLines: [
            { speaker: 'Coach', text: 'Notice how every high-pressure moment across shopping disputes, delayed transit, personal health limits, and team syncs obeys the same core principle: calibrate tone with precision.' },
            { speaker: 'Coach', text: 'When you replace vague frustration with bottom-line clarity, cite objective facts, and offer constructive trade-offs, people stay reassured and solutions arrive remarkably fast.' },
          ],
          questions: [
            { id: 'd21_a_l1', focus: 'main_idea', question: 'What unified principle connects every high-pressure situation in Week 3?', options: ['Speaking louder than staff', 'Calibrating tone with precision across disputes, delays, boundaries, and work', 'Avoiding phone calls', 'Sending five follow-up pings'], correctIndex: 1, explanation: 'Calibrating tone with clear precision unlocks cooperation.' },
            { id: 'd21_a_l2', focus: 'detail', question: 'What three habits accelerate solutions under stress according to the coach?', options: ['Bottom-line clarity, citing objective facts, and offering constructive trade-offs', 'Humor, cash, and silence', 'Blame, speed, and jargon', 'Postponing everything'], correctIndex: 0, explanation: 'Sentence 2 explicitly lists those three habits.' },
            { id: 'd21_a_l3', focus: 'vocabulary', question: 'What does "calibrate tone" mean?', options: ['Measure room temperature', 'Adjust voice/phrasing thoughtfully to fit situation and rapport', 'Speak monotonously', 'Delete drafts'], correctIndex: 1, explanation: '"Calibrate" means tuning precision carefully to context.' },
          ],
        },
        readingPassage: {
          title: 'Precision Meets Composure: The Real Marker of C1 Fluency',
          textType: 'Capstone Reflection',
          paragraphs: [
            'At beginner stages, success in real-world English means getting understood despite small slips. By C1, fluency reveals itself under friction: requesting a prorated adjustment without abrasiveness, advocating for rerouting while stranded without losing poise, declining unsustainable shifts gracefully, and steering wandering meetings back toward consensus.',
            'Across all of these scenes, grammar is never decorative—it does invisible heavy lifting. Clean participles keep timelines tight, transitive precision ("mitigate delays", "waive surcharges") inspires credibility, and concessive hedging protects human rapport even when delivering candid news.',
          ],
        },
        readingQuestions: [
          { id: 'd21_a_r1', focus: 'main_idea', question: 'How does the author define C1 fluency in real life?', options: ['Knowing archaic poetry', 'Maintaining composure, warmth, and exact precision when real friction arises', 'Never making a typo in text messages', 'Using complex corporate buzzwords'], correctIndex: 1, explanation: 'Paragraph 1 highlights poise and exact precision under real-world friction.' },
          { id: 'd21_a_r2', focus: 'detail', question: 'What "invisible heavy lifting" does clean grammar perform according to Paragraph 2?', options: ['Keeps timelines tight, inspires credibility, and protects rapport during candid news', 'Makes emails twice as long', 'Eliminates all meetings', 'Replaces spoken voice'], correctIndex: 0, explanation: 'Clean participles, direct verbs, and concessive hedging drive clarity and trust.' },
          { id: 'd21_a_r3', focus: 'vocabulary_in_context', question: 'What does "abrasiveness" mean in "without abrasiveness"?', options: ['Harsh, rough, or irritating rudeness', 'Slow typing', 'Low volume', 'Excess detail'], correctIndex: 0, explanation: '"Abrasiveness" describes harshness that rubs people the wrong way.' },
        ],
        writingActivity: {
          title: 'Week 3 C1 Capstone Email',
          activityType: 'email',
          instruction: 'Write a 6-sentence polished email combining a practical commercial/travel claim OR scope-alignment update. Include: (1) BLUF lead sentence, (2) one clean non-dangling participle clause, (3) one Week 3 C1 verb ("waive / reroute / mitigate / rectify"), (4) one concessive boundary/balance ("While..."), and (5) zero jargon or prepositional traps.',
          starterTemplate: 'Subject: Resolution Request & Next Steps\nHi Team,\nBottom line up front: having reviewed ..., I recommend ...\nWhile ..., allowing ... would mitigate ... without taking a toll on ...\nCould you confirm whether we are aligned so we can rectify ... by Thursday?',
          targetWordCount: '100–145 words',
          checklist: [
            'Do opening participles match the subject immediately after the comma?',
            'Are transitive verbs ("mitigate", "waive", "rectify", "reach consensus") free of illegal prepositions?',
            'Is tone candid, concise, and rapport-conscious?',
          ],
          sampleResponse: 'Subject: Travel Reimbursement & Friday Scope Alignment\nHi Julian, Bottom line up front: having reconciled Tuesday’s unexpected rail receipts, I submitted an interim $85 claim and recommend deferring Friday’s optional Q&A appendix so our core deck stays rock-solid. Because unforeseen track suspensions left travelers stranded overnight, the rail desk already agreed to waive exchange surcharges—though billing still needs to rectify one duplicate seat fee. Internally, while I’d gladly include extra regional tables, folding them in mid-week would jeopardize rest unless we keep appendix slides lean. Could you let me know if we’re aligned on that trade-off before noon so nothing slows Thursday’s rehearsal?',
        },
        guidedPractice: [
          { id: 'd21_a_gp1', instruction: 'Spot & fix four subtle C1 slips (note carefully: check "mitigate", participle, spelling, and idiom!)', prompt: 'Waiting at the gate, the announcement exasperating us; let’s mitigate against delays and play it by the ear.', modelAnswer: 'Waiting at the gate, we felt exasperated by the announcement; let’s mitigate delays and play it by ear.' },
          { id: 'd21_a_gp2', instruction: 'Fix "economic/economical", "waive/wave", and "tangent" preposition', prompt: 'Going off in a tangent isn’t economic, so please wave the late fee.', modelAnswer: 'Going off on a tangent isn’t economical (or efficient), so please waive the late fee.' },
        ],
        interactiveExercises: [
          { id: 'd21_a_ex1', type: 'sentence_correction', prompt: 'Fix three C1 slips: "Walking into the café, a cloy smell greeted us, so let’s mitigate against heavy frosting."', correctAnswer: 'Walking into the café, we noticed a cloying smell, so let’s avoid (or mitigate) heavy frosting.', acceptableAnswers: ['Walking into the café, we caught a cloying smell, so let’s mitigate heavy frosting.'], hint: 'Match human walker after comma, spell adjective "cloying", drop "against" after "mitigate".', explanation: 'Fixes dangling participle, word form, and transitive verb.' },
          { id: 'd21_a_ex2', type: 'multiple_choice', prompt: 'Pick the sentence completely free of Week 3 C1 errors:', options: ['They agreed to wave the fee as a one-time courtesy.', 'A more economic bus pass helped us travel light.', 'Having checked our itinerary, we politely asked to be rerouted via Lisbon.', 'When files went off in a tangent, it took a tall on morale.'], correctAnswer: 'Having checked our itinerary, we politely asked to be rerouted via Lisbon.', acceptableAnswers: ['Having checked our itinerary, we politely asked to be rerouted via Lisbon.'], hint: 'Check "Having checked... we", "rerouted", and exact idioms.', explanation: 'Zero spelling, participle, or preposition traps.' },
          { id: 'd21_a_ex3', type: 'fill_in_blank', prompt: 'Complete the BLUF & candor pair cleanly: "___ ___ up front: candid early trade-offs help teams reach ___ smoothly." (three words total)', correctAnswer: 'Bottom line / consensus', acceptableAnswers: ['Bottom line / consensus', 'Bottom line / alignment'], hint: 'Executive opener ("Bottom line...") + group agreement.', explanation: 'Signals decisive leadership clarity immediately.' },
          { id: 'd21_a_ex4', type: 'reorder_words', prompt: 'Arrange the polite C1 dispute line:', correctAnswer: 'Could you issue a prorated credit to rectify this discrepancy?', acceptableAnswers: ['Could you issue a prorated credit to rectify this discrepancy'], hint: 'Open with "Could you issue..."', explanation: 'Crisp commercial request.' },
          {
            id: 'd21_a_ex5',
            type: 'matching',
            prompt: 'Match each Week 3 C1 trap to its exact correction:',
            matchingPairs: [
              { left: 'mitigate against risk', right: 'mitigate risk (no "against")' },
              { left: 'wave a late fee', right: 'waive a late fee (spelling)' },
              { left: 'play by the ear', right: 'play it by ear (fixed idiom)' },
              { left: 'off in a tangent', right: 'off on a tangent (preposition)' },
            ],
            hint: 'Notice transitive verb, homophone, article omission, and preposition.',
            explanation: 'Eliminating micro-slips cements true C1 polish.',
          },
        ],
        dailyQuiz: [
          { id: 'd21_adv_q1', question: 'Which sentence passes every Week 3 C1 check (participle, spelling, transitive verb, idiom)?', options: ['Stepping off the ferry, the hotel concierge waived our early fee immediately.', 'Having reviewed the invoice, we politely asked them to waive the duplicate surcharge.', 'To mitigate against burnout, let’s play Friday by the ear.', 'A more economic laptop proved complimentary to my palate.'], correctIndex: 1, explanation: 'Matching subject "we", exact spelling "waive", and clean syntax.' },
          { id: 'd21_adv_q2', question: 'Which phrase reflects high-poise boundary setting without guilt or hostility?', options: ['Stop bothering me on weekends!', 'While I’d love to join Saturday’s event, back-to-back shifts have been taxing—could I support with Tuesday follow-ups instead?', 'Maybe yes, don’t blame me if I cancel.', 'That’s beyond my economic tangent.'], correctIndex: 1, explanation: 'Goodwill + honest limit + constructive alternative.' },
          { id: 'd21_adv_q3', question: 'Select the valid collocation pairing:', options: ['go off on a tangent / take a toll on sleep', 'go off in a tangent / take a tall on sleep', 'reach to a consensus / wave a fee', 'mitigate against delays / refresh the pallet'], correctIndex: 0, explanation: 'Exact prepositions and spellings ("on a tangent", "toll on", "waive", "palate").' },
          { id: 'd21_adv_q4', question: 'What is the core advantage of BLUF + trade-off framing at work?', options: ['Buried leads keep readers guessing', 'Decision-makers see the recommendation and A/B impact right away without defensive friction', 'Jargon replaces accountability', 'Meetings run longer'], correctIndex: 1, explanation: 'Speeds up clear alignment and trust.' },
          { id: 'd21_adv_q5', question: 'Which culinary sentence contrasts flavors using accurate C1 precision?', options: ['A tangy citrus dressing cut nicely through the velvety mushroom tart without ever feeling cloying.', 'The palette felt very delicious and economic.', 'Too much savory made it understated.', 'Complimentary food took a toll on the waiter.'], correctIndex: 0, explanation: 'Accurate sensory contrast ("tangy", "cut through", "velvety", "cloying").' },
        ],
        commonMistakes: [
          { incorrect: 'While I appreciate the offer, taking on extra work will take a tall on consensus.', correct: 'While I appreciate the offer, taking on extra work will take a toll on our deliverable quality.', why: 'Spell "toll" properly and match "take a toll on" with bandwidth/health/quality.' },
          { incorrect: 'Having canceled our flight, the agent rerouted us.', correct: 'After the airline canceled our flight, the agent rerouted us.', why: 'Keep subjects accurate—"Having canceled..." implies the agent canceled their own trip!' },
        ],
        revisionSummary: 'Week 3 C1 integration complete! You unified commercial negotiation, travel poise, emotional granularity, conversational agility, and BLUF executive communication.',
        dailyChallenge: {
          title: '60-Second C1 Mastery Check',
          task: 'Pick any real upcoming email, call, or sticky errand this week and apply three C1 upgrades: lead BLUF, keep subjects crisp after participles, and frame pushback as clear A/B trade-offs.',
          successTip: 'Check your four Week 3 micro-traps before sending: "waive", "toll", "mitigate [noun]", and "on a tangent"!',
        },
        completionCriteria: ['Master Week 3 C1 integration', 'Pass audio & reading tasks', 'Complete 5 diagnostic exercises', 'Score 70%+ on Week 3 Assessment'],
      },
    },
  },
];
