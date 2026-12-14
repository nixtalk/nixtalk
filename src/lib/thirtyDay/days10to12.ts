import { ThirtyDayFullDayContent } from '../../types/englishAcademy';

export const THIRTY_DAY_BATCH_10_12: ThirtyDayFullDayContent[] = [
  // =========================================================================
  // DAY 10 — Articles, Pronouns & Determiners
  // =========================================================================
  {
    dayNumber: 10,
    dayId: 'day_10',
    weekLabel: 'Week 2 · Building Communication Skills',
    weekTheme: 'Articles, Pronouns & Determiners',
    levels: {
      Beginner: {
        level: 'Beginner',
        cefrReference: 'A1-A2',
        title: 'Day 10 · Articles, Pronouns & Basic Determiners',
        subtitle: 'Choosing a, an, the, some/any, and personal pronouns accurately in daily speech',
        introduction:
          'Small words like "a", "an", "the", "this", "some", and "her" carry huge clarity in English. Today you will master when a noun needs "a/an" versus "the", how to replace repeated nouns cleanly with pronouns, and how to count everyday items with "some" and "any".',
        learningObjectives: [
          'Choose "a" before consonant sounds, "an" before vowel sounds, and "the" for specific known nouns.',
          'Use subject pronouns (I, he, they) and object pronouns (me, him, them) in the right sentence positions.',
          'Distinguish "some" (offers & positives) from "any" (negatives & general questions).',
          'Avoid dropping articles before singular countable jobs and everyday objects.',
        ],
        estimatedMinutes: 25,
        mainExplanation: {
          whatItMeans:
            'Articles ("a", "an", "the") tell listeners whether something is new or already known. Pronouns ("she", "him", "ours") prevent repeating names ten times. Determiners ("some", "any", "this", "those") show amount or distance.',
          whenUsed:
            'Every single noun phrase: introducing people and jobs, ordering food, pointing to objects, and talking about friends or belongings.',
          howItWorks:
            'Use "a/an" when mentioning one singular countable item for the first time ("I bought an umbrella"). Switch to "the" when both speakers know which one ("The umbrella is blue"). Use subject pronouns before the verb ("She called") and object pronouns after verbs or prepositions ("Call her").',
          correctVsIncorrect: [
            { incorrect: 'My uncle is doctor and drives old car.', correct: 'My uncle is a doctor and drives an old car.', why: 'Singular countable jobs ("a doctor") and items ("an old car") require "a/an".' },
            { incorrect: 'Please give the keys to I before you leave.', correct: 'Please give the keys to me before you leave.', why: 'After prepositions like "to" or "for", use object pronoun "me", not subject "I".' },
            { incorrect: 'Do you have some milk left for coffee?', correct: 'Do you have any milk left for coffee?', why: 'Use "any" for open yes/no questions; keep "some" for offers like "Would you like some tea?"' },
          ],
          whyMistakesHappen:
            'Many languages have no "a/the" distinction or use one pronoun form everywhere. Checking whether a noun is singular countable and whether the pronoun sits before or after the verb fixes these quickly.',
          comparisons: [
            {
              relatedConcept: 'a/an (First Mention) vs. the (Shared Knowledge)',
              differenceSummary: '"A/an" introduces one non-specific item; "the" points to one both people already know.',
              contrastExampleA: 'Let’s find a pharmacy near here.',
              contrastExampleB: 'The pharmacy across from our hotel is open late.',
            },
          ],
          everydayUsageNotes: [
            'Choose "a" vs. "an" by sound, not spelling: "an hour" (silent h -> vowel sound), "a university" (/j/ consonant sound).',
          ],
        },
        grammarFocusSummary:
          'Connects directly to Pronouns & Possessives (M04) and Articles & Determiners (M13).',
        grammarRules: [
          {
            ruleTitle: 'A / An / The + Singular Countable Rule',
            pattern: 'a + consonant sound | an + vowel sound | the + specific/unique item',
            explanation: 'Never leave a singular countable noun bare in general statements.',
            examples: ['an honest answer', 'a useful map', 'The sun is bright today.'],
          },
          {
            ruleTitle: 'Subject vs. Object Pronouns & Some/Any',
            pattern: 'He/She/They + Verb + him/her/them | Positive/Offer: some | Question/Negative: any',
            explanation: 'Put subject pronouns before the action and object pronouns after the action or preposition.',
            examples: ['We invited them to lunch.', 'There aren’t any seats left, but here is some water.'],
          },
        ],
        vocabularyList: [
          { id: 'd10_b_v1', word: 'umbrella', partOfSpeech: 'noun', pronunciationGuide: '/ʌmˈbrelə/', meaning: 'a folding cover you hold over your head in rain', example: 'Take an umbrella in case it rains.', collocation: 'carry an umbrella' },
          { id: 'd10_b_v2', word: 'receipt', partOfSpeech: 'noun', pronunciationGuide: '/rɪˈsiːt/', meaning: 'a paper or digital note showing you paid for something', example: 'Can you give me the receipt, please?', collocation: 'keep the receipt' },
          { id: 'd10_b_v3', word: 'belongings', partOfSpeech: 'noun (plural)', pronunciationGuide: '/bɪˈlɒŋɪŋz/', meaning: 'the personal things you carry or own', example: 'Please check your belongings before leaving the bus.', collocation: 'personal belongings' },
          { id: 'd10_b_v4', word: 'borrow', partOfSpeech: 'verb', pronunciationGuide: '/ˈbɒrəʊ/', meaning: 'to use someone else’s item for a short time and return it', example: 'May I borrow a pen for a minute?', collocation: 'borrow a pen' },
          { id: 'd10_b_v5', word: 'spare', partOfSpeech: 'adjective', pronunciationGuide: '/speər/', meaning: 'extra and available to use when needed', example: 'Do you have a spare key for the office?', collocation: 'spare key' },
          { id: 'd10_b_v6', word: 'neighbor', partOfSpeech: 'noun', pronunciationGuide: '/ˈneɪbər/', meaning: 'someone who lives in the home or apartment next to you', example: 'Our neighbor gave us some fresh lemons.', collocation: 'friendly neighbor' },
        ],
        usefulPhrases: [
          { id: 'd10_b_p1', phrase: 'Is this seat taken?', meaning: 'Polite way to ask if nobody is sitting somewhere', whenToUse: 'Cafés, trains, waiting rooms', example: 'Excuse me, is this seat taken?' },
          { id: 'd10_b_p2', phrase: 'Would you like some help with those bags?', meaning: 'Warm offer using "some" in a polite question', whenToUse: 'Helping a friend, family member, or traveler', example: 'They look heavy—would you like some help with those bags?' },
          { id: 'd10_b_p3', phrase: 'That belongs to her, not me.', meaning: 'Clarifying ownership clearly', whenToUse: 'Returning found items or sorting belongings', example: 'Don’t pack that charger—it belongs to her, not me.' },
        ],
        dialogue: {
          title: 'Packing for a Picnic',
          setting: 'Two friends check kitchen supplies before heading to the park.',
          lines: [
            { speaker: 'Lina', text: 'Did you pack an extra blanket? The grass might still be damp.' },
            { speaker: 'Ben', text: 'Yes! I put the blue blanket in the trunk with some apples.' },
            { speaker: 'Lina', text: 'Great. Do we have any paper napkins left?' },
            { speaker: 'Ben', text: 'We don’t have any napkins, sorry. Let’s ask Maya to bring some when we pick her up.' },
            { speaker: 'Lina', text: 'Good idea! Call her now while I grab a bottle of water.' },
          ],
        },
        speakingActivity: {
          title: 'Object & Pronoun Swap Drill',
          instruction: 'Describe two items in your bag using "a/an" first, then "the" + object pronoun.',
          targetPhrase: 'I have a notebook and an orange pen in my bag. The notebook is new, and my friend gave it to me.',
          followUpPrompt: 'Record 3 sentences introducing an item you use daily, who gave it to you or where it is, and whether you need any spare parts.',
          sampleResponse: 'I carry a small silver bottle every day. My sister bought it for me, and I never leave the house without some water inside.',
          pronunciationTip: 'Link "an" smoothly onto vowels ("an_orange", "an_hour") without pausing.',
        },
        listeningActivity: {
          title: 'Lost Item at the Reception Desk',
          speakerContext: 'Listen to a visitor speaking with a hotel receptionist.',
          scriptLines: [
            { speaker: 'Guest', text: 'Excuse me, I left a black backpack in the lobby this morning. Did anyone turn it in?' },
            { speaker: 'Staff', text: 'Let me check. Yes, we have a black backpack here. Does it have an orange tag on the side?' },
            { speaker: 'Guest', text: 'Yes, that’s mine! There are some notebooks and a charger inside it.' },
            { speaker: 'Staff', text: 'Wonderful. Just sign this quick form, and I’ll hand it right back to you.' },
          ],
          questions: [
            { id: 'd10_b_l1', focus: 'main_idea', question: 'Why does the guest visit the reception desk?', options: ['To book a larger room', 'To find a lost backpack', 'To buy a new charger', 'To order lunch'], correctIndex: 1, explanation: 'The guest asks about a black backpack left in the lobby.' },
            { id: 'd10_b_l2', focus: 'detail', question: 'How does the staff member confirm it belongs to the guest?', options: ['By asking for an orange tag on the side', 'By checking a passport photo', 'By calling a neighbor', 'By opening the umbrella'], correctIndex: 0, explanation: 'The staff member asks "Does it have an orange tag on the side?"' },
            { id: 'd10_b_l3', focus: 'vocabulary', question: 'What does "turn it in" mean in this conversation?', options: ['Throw it away', 'Hand a found item to staff or authorities', 'Lock a door', 'Wash clothes'], correctIndex: 1, explanation: '"Turn it in" means give a lost item to someone responsible for keeping it safe.' },
          ],
        },
        readingPassage: {
          title: 'The Shared Toolbox on Elm Street',
          textType: 'Community Story',
          paragraphs: [
            'Every Saturday, neighbors on Elm Street share a bright red toolbox kept inside a small wooden shed. When someone needs a hammer or an adjustable wrench, they borrow it for the afternoon and return it clean.',
            'Before they take anything out, they write their name on a clipboard so everyone knows who has the tool. Thanks to this simple rule, there isn’t any confusion, and every family saves money.',
          ],
        },
        readingQuestions: [
          { id: 'd10_b_r1', focus: 'main_idea', question: 'How does the Elm Street neighborhood use the red toolbox?', options: ['Only one family owns and locks it', 'Neighbors borrow tools cleanly and log their names', 'They sell old wrenches online', 'They keep food inside the shed'], correctIndex: 1, explanation: 'Neighbors share the toolbox and write their names on a clipboard.' },
          { id: 'd10_b_r2', focus: 'detail', question: 'Why is there no confusion about who has each tool?', options: ['People write their names on a clipboard', 'The shed stays closed on Saturdays', 'Every neighbor buys a new hammer', 'Nobody borrows tools'], correctIndex: 0, explanation: 'Paragraph 2 explains they write their names on a clipboard.' },
          { id: 'd10_b_r3', focus: 'vocabulary_in_context', question: 'Which word in Paragraph 1 starts with a vowel sound and takes "an"?', options: ['bright', 'wooden', 'adjustable', 'Saturday'], correctIndex: 2, explanation: '"Adjustable" starts with /ə/, so it takes "an adjustable wrench".' },
        ],
        writingActivity: {
          title: 'What Is in My Backpack or Desk?',
          activityType: 'descriptive',
          instruction: 'Write 4–5 sentences describing what is in your bag or on your desk using "a/an", "the", "some", "any", and at least two object pronouns (it, them, me, her).',
          starterTemplate: 'On my desk, there is a ... and an ...\nThe ... belongs to ...\nI don’t have any ... right now, so I keep some ... nearby.',
          targetWordCount: '40–70 words',
          checklist: [
            'Did you use "a" or "an" accurately based on the first sound?',
            'Did you switch to "the" on second mention?',
            'Did you check "some" vs. "any"?',
          ],
          sampleResponse: 'In my backpack, there is a small blue notebook and an old charger. My friend lent the charger to me last week, and I must return it to him tomorrow. I carry some pens inside, though I don’t have any spare batteries today.',
        },
        guidedPractice: [
          { id: 'd10_b_gp1', instruction: 'Choose a, an, or the', prompt: 'Look! ___ eagle is sitting on ___ tall tree outside.', modelAnswer: 'An eagle is sitting on the tall tree outside.' },
          { id: 'd10_b_gp2', instruction: 'Replace underlined words with object pronouns', prompt: 'Please send the schedule to Marco and Sara tonight.', modelAnswer: 'Please send it to them tonight.' },
        ],
        interactiveExercises: [
          { id: 'd10_b_ex1', type: 'multiple_choice', prompt: 'Choose the accurate phrase: "Wait ___ hour, and then take ___ express train."', options: ['a / a', 'an / an', 'an / the', 'a / an'], correctAnswer: 'an / the', acceptableAnswers: ['an / the'], hint: '"Hour" starts with a silent h (vowel sound); "express train" is specific.', explanation: '"An hour" follows the silent-h rule; "the express train" identifies the known train.' },
          { id: 'd10_b_ex2', type: 'fill_in_blank', prompt: 'Complete with an object pronoun: "My sister is waiting outside. Please tell ___ I am coming."', correctAnswer: 'her', acceptableAnswers: ['her'], hint: 'Object pronoun referring to one female.', explanation: 'After the verb "tell", use object pronoun "her".' },
          { id: 'd10_b_ex3', type: 'sentence_correction', prompt: 'Fix the sentence: "We don’t have some sugar, and my dad is baker."', correctAnswer: 'We don’t have any sugar, and my dad is a baker.', acceptableAnswers: ['We do not have any sugar, and my dad is a baker.'], hint: 'Use "any" in negative statements and "a" before singular job "baker".', explanation: 'Negative takes "any", and jobs take "a/an".' },
          { id: 'd10_b_ex4', type: 'reorder_words', prompt: 'Put the offer in natural word order:', correctAnswer: 'Would you like some fresh orange juice?', acceptableAnswers: ['Would you like some fresh orange juice'], hint: 'Start with "Would you like..." and use "some" for polite offers.', explanation: 'Polite offers take "some", not "any".' },
          {
            id: 'd10_b_ex5',
            type: 'matching',
            prompt: 'Match each determiner or article rule to its best example:',
            matchingPairs: [
              { left: 'First mention + vowel sound', right: 'an interesting book' },
              { left: 'Known specific noun', right: 'Turn off the kitchen light.' },
              { left: 'Negative plural/uncountable', right: "We don't have any batteries." },
              { left: 'Object pronoun after preposition', right: 'This package is for him.' },
            ],
            hint: 'Check vowel sound vs. known noun vs. negative vs. object position.',
            explanation: 'Each choice signals definiteness, countability, or sentence role clearly.',
          },
        ],
        dailyQuiz: [
          { id: 'd10_beg_q1', question: 'Which phrase is correct?', options: ['a honest reply', 'an university degree', 'an hour ago', 'the my phone'], correctIndex: 2, explanation: '"Hour" starts with vowel sound /aʊ/, so it takes "an". Never combine "the" + "my".' },
          { id: 'd10_beg_q2', question: 'Complete: "Here are your glasses. Put ___ inside the case."', options: ['it', 'they', 'them', 'their'], correctIndex: 2, explanation: '"Glasses" is plural, and after the verb "put" we need object pronoun "them".' },
          { id: 'd10_beg_q3', question: 'Choose the best sentence for a negative shop answer:', options: ["Sorry, we don't have any apples left.", "Sorry, we don't have some apples left.", 'Sorry, we no have apples left.', 'Sorry, we don’t have an apples left.'], correctIndex: 0, explanation: 'Negative sentences use "any" with plural nouns.' },
          { id: 'd10_beg_q4', question: 'Pick the sentence with proper article usage:', options: ['She wants to become architect.', 'She wants to become an architect.', 'She wants to become a architect.', 'She wants to become the an architect.'], correctIndex: 1, explanation: 'Singular profession starting with /ɑː/ takes "an architect".' },
          { id: 'd10_beg_q5', question: 'Complete: "___ keys on the table belong to ___."', options: ['This / me', 'Those / me', 'That / I', 'These / my'], correctIndex: 1, explanation: 'Plural "keys" matches "Those/These", and after "to" we use object pronoun "me".' },
        ],
        commonMistakes: [
          { incorrect: 'I am student and I live with my two brothers; them are nice.', correct: 'I am a student, and I live with my two brothers; they are nice.', why: 'Jobs need "a", and subjects need "they", not object "them".' },
          { incorrect: 'This is a my favorite café.', correct: 'This is my favorite café.', why: 'Possessives ("my", "her", "our") never stand next to "a" or "the".' },
        ],
        revisionSummary: 'Day 10 sharpened your noun phrases: use a/an for new countable items by sound, "the" for shared items, "some/any" appropriately, and match subject vs. object pronouns cleanly.',
        dailyChallenge: {
          title: 'Five-Item Desk Inventory',
          task: 'Name 5 objects around you aloud: introduce each with a/an, then add a second sentence using "the" + "it/them".',
          successTip: 'Listen closely for silent letters like "an hour" vs. "a unit".',
        },
        completionCriteria: ['Learn sound-based a/an vs. the rules', 'Complete listening & reading tasks', 'Finish 5 exercises', 'Pass the Day 10 Quiz (70%+)'],
      },
      Intermediate: {
        level: 'Intermediate',
        cefrReference: 'B1-B2',
        title: 'Day 10 · Zero Article, Quantifiers & Possessive Pronouns',
        subtitle: 'Avoiding "the" before general plurals/concepts and choosing few/little, each/every, and reflexive pronouns',
        introduction:
          'Intermediate fluency often trips over invisible articles ("zero article") and tricky determiners. Knowing why we say "Music helps people relax" (no "the") yet "The music at the wedding was lovely", or choosing between "a few" vs. "few", makes your English noticeably more polished.',
        learningObjectives: [
          'Distinguish general plural/abstract statements (zero article) from defined groups ("the").',
          'Use "few / a few" and "little / a little" to signal positive sufficiency vs. scarcity.',
          'Differentiate possessive determiners ("their") from standalone possessive pronouns ("theirs") and reflexives ("themselves").',
          'Avoid false double determiners ("the both options", "every friends").',
        ],
        estimatedMinutes: 25,
        mainExplanation: {
          whatItMeans:
            'Beyond basic "a/the", English encodes generalization vs. specificity through zero article, speaker attitude through "a few" vs. "few", and group coverage through "each/every/both/neither".',
          whenUsed:
            'Sharing opinions ("Public transport saves energy"), reporting progress ("We have a little time left"), and clarifying ownership ("That report is yours").',
          howItWorks:
            'Drop "the" when talking about things in general ("Coffee keeps me alert", "Dogs are loyal"). Add "the" when narrowed by context ("The coffee on the counter is cold"). With "a few/a little", the "a" means enough/positive; dropping "a" ("few/little") stresses shortage.',
          correctVsIncorrect: [
            { incorrect: 'The smartphones have changed how the people communicate.', correct: 'Smartphones have changed how people communicate.', why: 'General plural categories take zero article.' },
            { incorrect: 'Don’t worry, we still have little time before boarding.', correct: 'Don’t worry, we still have a little time before boarding.', why: '"A little" sounds reassuring (enough left); "little" means almost none.' },
            { incorrect: 'Please bring your own laptop; mine one is getting repaired.', correct: 'Please bring your own laptop; mine is getting repaired.', why: 'Standalone possessive pronouns ("mine", "theirs") never take "one" after them.' },
          ],
          whyMistakesHappen:
            'Learners often translate Romance-language general articles ("the life is...") directly into English or confuse negative-tone "few/little" with positive "a few/a little".',
          comparisons: [
            {
              relatedConcept: 'a few / a little vs. few / little',
              differenceSummary: 'Countable plurals take (a) few; uncountables take (a) little. Keeping "a" makes the tone hopeful.',
              contrastExampleA: 'A few colleagues offered to stay late, so we finished on schedule.',
              contrastExampleB: 'Few colleagues knew about the change, so the room stayed empty.',
            },
          ],
          everydayUsageNotes: [
            'Notice institutions: "go to school / in hospital / at work" describe general purpose (no "the"); "visit the school / near the hospital" point to the physical building.',
          ],
        },
        grammarFocusSummary:
          'Deepens Determiners, Pronouns & Quantifiers across Modules 04 and 13.',
        grammarRules: [
          {
            ruleTitle: 'Zero Article for Generalizations',
            pattern: 'General Plural / Uncountable = no article | Defined Noun = the + noun',
            explanation: 'Leave out "the" when speaking broadly about life, food, jobs, or plural groups.',
            examples: ['Patience matters in customer service.', 'The patience you showed yesterday really helped.'],
          },
          {
            ruleTitle: 'Each / Every / Both / Neither + Noun/Pronoun',
            pattern: 'every + singular noun | both + plural noun | neither of + plural pronoun + singular/formal verb',
            explanation: '"Every" always sits directly before a singular noun; use "each of / neither of" before "the/them".',
            examples: ['Every participant received a folder.', 'Both options work, though neither of them is cheap.'],
          },
        ],
        vocabularyList: [
          { id: 'd10_i_v1', word: 'sufficient', partOfSpeech: 'adjective', pronunciationGuide: '/səˈfɪʃənt/', meaning: 'enough for a particular purpose', example: 'Ten minutes is sufficient time to review the checklist.', collocation: 'sufficient evidence' },
          { id: 'd10_i_v2', word: 'scarce', partOfSpeech: 'adjective', pronunciationGuide: '/skeəs/', meaning: 'rare or available only in very small amounts', example: 'Parking spaces become scarce near downtown.', collocation: 'become scarce' },
          { id: 'd10_i_v3', word: 'generalization', partOfSpeech: 'noun', pronunciationGuide: '/ˌdʒenrəlaɪˈzeɪʃən/', meaning: 'a broad statement covering all cases as a group', example: 'English avoids "the" in broad generalizations.', collocation: 'broad generalization' },
          { id: 'd10_i_v4', word: 'allocate', partOfSpeech: 'verb', pronunciationGuide: '/ˈæləkeɪt/', meaning: 'to divide and assign time, money, or items for a use', example: 'Let’s allocate a few extra seats for guests.', collocation: 'allocate resources' },
          { id: 'd10_i_v5', word: 'respectively', partOfSpeech: 'adverb', meaning: 'in the exact order just mentioned', example: 'Nina and Sam brought theirs and mine, respectively.', collocation: 'listed respectively' },
          { id: 'd10_i_v6', word: 'independent', partOfSpeech: 'adjective', pronunciationGuide: '/ˌɪndɪˈpendənt/', meaning: 'free from outside control; able to act on one’s own', example: 'She prefers making independent decisions.', collocation: 'independent thinker' },
        ],
        usefulPhrases: [
          { id: 'd10_i_p1', phrase: 'Give me a little notice if plans change.', meaning: 'Ask for modest advance warning', whenToUse: 'Scheduling meetings or meetups', example: 'Just give me a little notice if your flight shifts.' },
          { id: 'd10_i_p2', phrase: 'By myself / on my own', meaning: 'Alone without help', whenToUse: 'Explaining independent tasks or travel', example: 'I fixed the router by myself this time!' },
          { id: 'd10_i_p3', phrase: 'Neither of those works for me.', meaning: 'Politely rejecting two proposed choices', whenToUse: 'Picking times, seats, or solutions', example: 'Thanks for checking, though neither of those works for Tuesday.' },
        ],
        dialogue: {
          title: 'Organizing a Community Workshop',
          setting: 'Two coordinators review registrations and supplies.',
          lines: [
            { speaker: 'Priya', text: 'Do we have enough chairs for Saturday’s talk? Most workshops fill up quickly.' },
            { speaker: 'Omar', text: 'We have a few spare chairs in storage, though there is very little room left by the projector.' },
            { speaker: 'Priya', text: 'That makes sense. Did everyone get the handouts I uploaded?' },
            { speaker: 'Omar', text: 'Almost everyone—a couple of attendees asked if they could print theirs here, and neither of the printers had paper until I refilled them.' },
            { speaker: 'Priya', text: 'Good catch! Each volunteer can welcome people at the door on their own shift.' },
          ],
        },
        speakingActivity: {
          title: 'General vs. Specific Contrast',
          instruction: 'Speak two connected pairs showing general (zero article) vs. specific ("the") plus one quantifier contrast.',
          targetPhrase: 'Cities need green spaces, and the small park near my building gives neighbors a little quiet every evening.',
          followUpPrompt: 'Record a 30-second answer explaining why good sleep matters generally and describing a few small habits that help yours.',
          sampleResponse: 'Good sleep improves focus for everyone. Personally, the habits that help me most are reading a few pages before bed and keeping screens out of the room.',
          pronunciationTip: 'Give a light emphasis to "few" vs. "a few" so listeners catch positive vs. scarce tone.',
        },
        listeningActivity: {
          title: 'Office Kitchen Notice & Feedback',
          speakerContext: 'Listen to two team leads discussing shared office supplies.',
          scriptLines: [
            { speaker: 'Hannah', text: 'I noticed we have very few mugs left in the kitchen cupboard, yet coffee filters keep piling up.' },
            { speaker: 'David', text: 'True—people bring their own travel cups now, though a few visitors always ask for ceramic ones.' },
            { speaker: 'Hannah', text: 'Let’s keep six mugs marked for guests and remind staff to wash theirs after lunch rather than leaving them in the sink.' },
          ],
          questions: [
            { id: 'd10_i_l1', focus: 'main_idea', question: 'What supply shortage did Hannah notice?', options: ['Coffee filters', 'Travel cups', 'Ceramic mugs in the cupboard', 'Paper towels'], correctIndex: 2, explanation: 'She says "we have very few mugs left in the kitchen cupboard."' },
            { id: 'd10_i_l2', focus: 'detail', question: 'Who specifically still needs shared ceramic mugs?', options: ['A few visitors', 'Only night cleaners', 'Delivery drivers', 'IT staff'], correctIndex: 0, explanation: 'David mentions "a few visitors always ask for ceramic ones."' },
            { id: 'd10_i_l3', focus: 'vocabulary', question: 'What does "theirs" refer to in Hannah’s final suggestion?', options: ['Travel cups belonging to staff', 'Conference tables', 'Coffee filters', 'Visitor badges'], correctIndex: 0, explanation: 'Staff should wash their own cups/mugs ("theirs") after lunch.' },
          ],
        },
        readingPassage: {
          title: 'Why Small Words Change Speaker Attitude',
          textType: 'Language & Communication Essay',
          paragraphs: [
            'On paper, dropping one tiny article from "a few" to "few" looks trivial. In real conversation, however, that single syllable flips speaker attitude completely. Telling a client "A few updates are ready" sounds constructive and calm, whereas "Few updates are ready" warns them that almost nothing has moved forward.',
            'The same principle applies when choosing zero article versus "the". Broad statements like "Feedback helps teams improve" invite open agreement, while "The feedback from Tuesday’s meeting raised two concerns" focuses everyone on a concrete file.',
          ],
        },
        readingQuestions: [
          { id: 'd10_i_r1', focus: 'main_idea', question: 'What is the main point of the article?', options: ['Small determiners shift tone and specificity powerfully', 'Clients dislike getting updates', 'Zero article is only for formal essays', 'Feedback should always be written'], correctIndex: 0, explanation: 'Both paragraphs illustrate how small determiners reshape tone and focus.' },
          { id: 'd10_i_r2', focus: 'detail', question: 'How does "A few updates are ready" sound compared with "Few updates are ready"?', options: ['More worried and negative', 'Constructive and calm', 'Unfinished and impolite', 'Impossible to understand'], correctIndex: 1, explanation: 'Paragraph 1 states "A few updates are ready" sounds constructive and calm.' },
          { id: 'd10_i_r3', focus: 'inference', question: 'Why might a manager say "The feedback from Tuesday’s meeting" instead of "Feedback"?', options: ['To refer to one exact set of notes rather than a general idea', 'To speak only about grammar rules', 'To avoid naming any day of the week', 'To shorten the sentence'], correctIndex: 0, explanation: '"The feedback..." narrows attention to a specific event’s comments.' },
        ],
        writingActivity: {
          title: 'Short Opinion Note on Shared Spaces',
          activityType: 'paragraph',
          instruction: 'Write a 6-sentence paragraph about public libraries or parks using: (1) one zero-article general truth, (2) one specific "the" noun, (3) "a few" vs. "little/few", and (4) a possessive pronoun ("theirs/ours/mine").',
          starterTemplate: 'Public spaces bring neighbors together in important ways.\nFor example, the library in my neighborhood ...\nAlthough there is little ..., a few volunteers ...',
          targetWordCount: '70–100 words',
          checklist: [
            'Did broad categories avoid unnecessary "the"?',
            'Does "a few / a little" vs. "few / little" reflect positive vs. scarce meaning?',
            'Are standalone possessive pronouns used without extra nouns ("ours", not "ours park")?',
          ],
          sampleResponse: 'Public libraries play a quiet but vital role in city life. For instance, the library on Oak Avenue offers study rooms, fast Wi-Fi, and weekend story hours. Even though municipal budgets leave little money for new furniture, a few local donors sponsor extra laptops each year. Residents treat the space as theirs, returning books promptly so everyone benefits.',
        },
        guidedPractice: [
          { id: 'd10_i_gp1', instruction: 'Remove unnecessary articles', prompt: 'The honesty and the kindness make the friendships last.', modelAnswer: 'Honesty and kindness make friendships last.' },
          { id: 'd10_i_gp2', instruction: 'Pick the reassuring quantifier', prompt: 'Stay hopeful—we still have (little / a little) budget left for snacks.', modelAnswer: 'Stay hopeful—we still have a little budget left for snacks.' },
        ],
        interactiveExercises: [
          { id: 'd10_i_ex1', type: 'multiple_choice', prompt: 'Choose the best general statement:', options: ['The music lowers the stress after work.', 'Music lowers stress after work.', 'A music lowers the stress after work.', 'Musics lower stress after work.'], correctAnswer: 'Music lowers stress after work.', acceptableAnswers: ['Music lowers stress after work.'], hint: 'Uncountable concepts spoken generally take zero article.', explanation: 'Both "music" and "stress" are general uncountables here.' },
          { id: 'd10_i_ex2', type: 'fill_in_blank', prompt: 'Complete with one reassuring quantifier word (two words): "Don’t rush; we have ___ minutes before the train arrives."', correctAnswer: 'a few', acceptableAnswers: ['a few'], hint: 'Countable plural "minutes" + positive "enough" feeling.', explanation: '"A few minutes" expresses comfortable time left.' },
          { id: 'd10_i_ex3', type: 'sentence_correction', prompt: 'Fix the sentence: "Every students must bring their own badge, and that folder is your."', correctAnswer: 'Every student must bring their own badge, and that folder is yours.', acceptableAnswers: ['Every student must bring his or her own badge, and that folder is yours.'], hint: '"Every" pairs with singular "student", and standalone possessive is "yours".', explanation: '"Every" + singular noun; possessive pronoun without a noun takes "-s" ("yours").' },
          { id: 'd10_i_ex4', type: 'reorder_words', prompt: 'Arrange the polite negative response cleanly:', correctAnswer: 'Neither of those dates works for my schedule.', acceptableAnswers: ['Neither of those dates works for my schedule'], hint: 'Start with "Neither of those dates..." and keep singular verb "works".', explanation: '"Neither of + plural noun" cleanly pairs with singular "works".' },
          {
            id: 'd10_i_ex5',
            type: 'matching',
            prompt: 'Match each sentence with the exact rule it illustrates:',
            matchingPairs: [
              { left: 'Zero article (generalization)', right: 'Water is essential for every crop.' },
              { left: 'Scarce/negative quantifier', right: 'Few buses run after midnight.' },
              { left: 'Standalone possessive pronoun', right: 'Ignore my notes and follow theirs.' },
              { left: 'Institutional purpose (no "the")', right: 'Her nephew is still in hospital.' },
            ],
            hint: 'Notice purpose vs. scarcity vs. standalone possessive.',
            explanation: 'Accurate determiner choice sharpens precision in everyday speech.',
          },
        ],
        dailyQuiz: [
          { id: 'd10_int_q1', question: 'Which sentence expresses scarcity (almost none)?', options: ['A few volunteers signed up early, so setup went smoothly.', 'Few volunteers signed up, so the organizer had to cancel.', 'There is a little tea left if you want a cup.', 'Both volunteers arrived right on time.'], correctIndex: 1, explanation: '"Few" without "a" emphasizes a disappointing shortage.' },
          { id: 'd10_int_q2', question: 'Pick the sentence with correct article usage:', options: ['The patience is a rare gift in traffic.', 'Patience you showed during the delay impressed everyone.', 'Patience is helpful in customer service.', 'A patience helps when waiting in line.'], correctIndex: 2, explanation: 'Abstract uncountable nouns in general claims take zero article.' },
          { id: 'd10_int_q3', question: 'Complete: "We checked two hotels, and ___ of them had sea-view balconies left."', options: ['neither', 'every', 'little', 'each of'], correctIndex: 0, explanation: 'Two items -> "neither of them".' },
          { id: 'd10_int_q4', question: 'Choose the accurate pronoun form:', options: ['They painted the whole room by themself.', 'That suitcase isn’t mine; ask Sam if it’s hers.', 'Every employees received theirs bonus.', 'Give it back to she before five.'], correctIndex: 1, explanation: 'Standalone "mine" and "hers" are accurate possessive pronouns.' },
          { id: 'd10_int_q5', question: 'Which sentence uses "the" properly?', options: ['I always listen to the jazz while cooking.', 'The jazz band playing in the square sounds wonderful.', 'The happiness depends on daily habits.', 'She loves the fresh fruit every morning.'], correctIndex: 1, explanation: '"The jazz band playing in the square" is uniquely identified by context.' },
        ],
        commonMistakes: [
          { incorrect: 'I went to the home early and finished the both tasks.', correct: 'I went home early and finished both tasks.', why: '"Go home" and "both + noun" never take "the".' },
          { incorrect: 'There are a little seats remaining in the back row.', correct: 'There are a few seats remaining in the back row.', why: 'Countable "seats" takes "(a) few", never "(a) little".' },
        ],
        revisionSummary: 'Day 10 elevated determiner accuracy: zero article for generalizations, tone control via "a few/a little" vs. "few/little", and clean standalone pronouns.',
        dailyChallenge: {
          title: 'Article Audit on Three Headlines',
          task: 'Read three short English news or blog sentences and spot why every "the", zero article, or quantifier appears where it does.',
          successTip: 'Ask yourself: "Is this talking about ALL of them in general, or THIS specific group?"',
        },
        completionCriteria: ['Master zero article & tone quantifiers', 'Finish listening & reading checks', 'Complete all 5 exercises', 'Pass Quiz with 70%+'],
      },
      Advanced: {
        level: 'Advanced',
        cefrReference: 'C1-C2',
        title: 'Day 10 · Generic Reference, Pronoun Cohesion & Subtle Determiners',
        subtitle: 'Controlling generic articles, cataphoric "they", "none/no", and determiner precision in analytical prose',
        introduction:
          'At advanced levels, determiners and pronouns drive prose cohesion rather than basic grammar survival. Knowing when "the + singular noun" creates formal generic reference ("The smartphone has reshaped attention"), keeping pronoun antecedents unambiguous across complex sentences, and balancing "little" vs. "scarcely any" separate crisp C1 style from vague writing.',
        learningObjectives: [
          'Select deliberately among three generic forms (zero-article plural, "a/an" representative, and formal "the + singular").',
          'Eliminate ambiguous pronoun antecedents ("it", "this", "they") in multi-clause explanations.',
          'Use "no / none / neither / any whatsoever" and post-determiner positioning cleanly ("all the other", "twice the cost").',
          'Apply singular "they" naturally and grammatically when gender is unspecified or neutral.',
        ],
        estimatedMinutes: 30,
        mainExplanation: {
          whatItMeans:
            'High-register determiners signal scope ("all / whole", "few / little"), precision ("the latter", "such a"), and cohesion across paragraph boundaries without ambiguous pronouns.',
          whenUsed:
            'Workplace memos, analytical discussions, clear storytelling, and concise persuasive explanations.',
          howItWorks:
            '1) Three generic options: Plurals feel natural ("Electric cars reduce emissions"), "a/an" feels illustrative ("A smart grid balances load"), and "the + singular" reads formally analytical ("The printing press accelerated literacy"). 2) Never leave a bare "This shows..." where "this" could point to two different nouns—add a summary noun ("This shift shows...").',
          correctVsIncorrect: [
            { incorrect: 'Managers cut travel budgets and raised remote stipends; this upset no one.', correct: 'Managers cut travel budgets and raised remote stipends; this reallocation upset no one.', why: 'Adding a shell noun ("this reallocation") removes vague pronoun ambiguity.' },
            { incorrect: 'Every of the proposals lacked sufficient data.', correct: 'Each of the proposals lacked sufficient data. / All of the proposals lacked sufficient data.', why: '"Every" cannot stand directly before "of"; use "each of" or "every one of".' },
          ],
          whyMistakesHappen:
            'Complex clauses introduce two or three competing nouns before a pronoun ("it/they"), or writers force "every" into "each of" slots.',
          comparisons: [
            {
              relatedConcept: 'Each (Individual Focus) vs. Every (Collective Sweep)',
              differenceSummary: '"Each" isolates members one by one (usable for 2+ and before "of"); "every" sweeps a group of 3+ together.',
              contrastExampleA: 'Each of the two finalists received written feedback.',
              contrastExampleB: 'Every member of the orchestra deserves applause.',
            },
          ],
          everydayUsageNotes: [
            'Place "quite", "rather", "such", and "half" before "a/an": "such a clear solution", "quite an achievement", "half an hour".',
          ],
        },
        grammarFocusSummary:
          'Synthesizes advanced Determiner Positioning (M13) and Discourse Cohesion (M20).',
        grammarRules: [
          {
            ruleTitle: 'Summary-Noun Upgrade for "This / That / Which"',
            pattern: 'This / That + concise summary noun (finding / pattern / compromise / delay)',
            explanation: 'Prevent reader guesswork when referring back to an entire preceding clause.',
            examples: ['Several routes merged last spring, and that consolidation cut commute times.'],
          },
          {
            ruleTitle: 'Predeterminer Order & "None of"',
            pattern: 'twice the / half a / quite an / such a | None of + plural/uncountable noun',
            explanation: 'Quantifying multipliers precede articles; "none of" answers "how many/much" where "no" precedes bare nouns directly.',
            examples: ['Half the staff attended, yet none of the microphones worked at first.'],
          },
        ],
        vocabularyList: [
          { id: 'd10_a_v1', word: 'antecedent', partOfSpeech: 'noun', pronunciationGuide: '/ˌæntɪˈsiːdənt/', meaning: 'the noun or idea a later pronoun refers back to', example: 'Make sure every pronoun points clearly to a single antecedent.', collocation: 'clear antecedent' },
          { id: 'd10_a_v2', word: 'ambiguous', partOfSpeech: 'adjective', pronunciationGuide: '/æmˈbɪɡjuəs/', meaning: 'open to more than one possible interpretation', example: 'An ambiguous "it" weakens technical instructions.', collocation: 'ambiguous reference' },
          { id: 'd10_a_v3', word: 'consolidation', partOfSpeech: 'noun', meaning: 'combining separate elements into one unified system', example: 'That consolidation simplified user onboarding.', collocation: 'service consolidation' },
          { id: 'd10_a_v4', word: 'generic', partOfSpeech: 'adjective', pronunciationGuide: '/dʒəˈnerɪk/', meaning: 'referring to an entire class rather than one member', example: 'English expresses generic claims in three distinct ways.', collocation: 'generic reference' },
          { id: 'd10_a_v5', word: 'scarcely', partOfSpeech: 'adverb', pronunciationGuide: '/ˈskeəsli/', meaning: 'barely or almost not at all', example: 'There is scarcely any margin for error.', collocation: 'scarcely any' },
          { id: 'd10_a_v6', word: 'unanimous', partOfSpeech: 'adjective', pronunciationGuide: '/juːˈnænɪməs/', meaning: 'shared and agreed upon by every single person involved', example: 'None of the members dissented; the vote was unanimous.', collocation: 'unanimous agreement' },
        ],
        usefulPhrases: [
          { id: 'd10_a_p1', phrase: 'None of which addresses...', meaning: 'Crisp relative reference summing up earlier points', whenToUse: 'Constructive critique in meetings or reports', example: 'Three fixes were pitched, none of which addresses the root delay.' },
          { id: 'd10_a_p2', phrase: 'The latter / the former', meaning: 'Distinguishing two previously named options concisely', whenToUse: 'Comparing two methods without repeating long titles', example: 'Between speed and accuracy, the latter usually wins long-term trust.' },
          { id: 'd10_a_p3', phrase: 'Quite an undertaking', meaning: 'Natural idiomatic predeterminer + noun phrase', whenToUse: 'Praising ambitious plans or events', example: 'Organizing thirty open workshops is quite an undertaking.' },
        ],
        dialogue: {
          title: 'Clarifying a Draft Proposal',
          setting: 'Two colleagues tighten a quarterly plan before sending it.',
          lines: [
            { speaker: 'Claire', text: 'I read your draft on consolidating two regional hubs—quite an ambitious timeline!' },
            { speaker: 'Devon', text: 'Thanks. Did anything feel ambiguous in section two?' },
            { speaker: 'Claire', text: 'Just one line: you wrote "this worried clients" after naming both the price shift and the shorter desk hours. Clarifying "this scheduling change" locks the meaning in.' },
            { speaker: 'Devon', text: 'Good eye. Should I keep "every one of the reps" or "each rep" in the next sentence?' },
            { speaker: 'Claire', text: '"Each rep" reads cleaner since each person gets an individual caseload.' },
          ],
        },
        speakingActivity: {
          title: 'Crisp Pronoun Cohesion Brief',
          instruction: 'Deliver a 45-second mini-brief comparing two everyday approaches using "the former / the latter", a summary noun ("this approach"), and a predeterminer ("such a / half the").',
          targetPhrase: 'Remote workshops widen reach while in-person sessions deepen rapport; the latter requires twice the logistics, yet such a format remains irreplaceable.',
          followUpPrompt: 'Compare paper planners vs. digital calendars aloud with zero vague "this/it" pronouns.',
          sampleResponse: 'Paper planners slow distractions, whereas digital apps sync instantly across devices. That flexibility makes digital tools indispensable for busy teams, though neither option works without consistent review.',
          pronunciationTip: 'Give subtle clarity to "each" vs. "every one of" so listener focus tracks your grouping.',
        },
        listeningActivity: {
          title: 'Editorial Review Call',
          speakerContext: 'Listen to a senior editor coaching a junior writer on cohesion.',
          scriptLines: [
            { speaker: 'Editor', text: 'Your piece opens strongly—starting with "The bicycle has quietly outlived a dozen commuter trends" gives an authoritative generic frame.' },
            { speaker: 'Writer', text: 'Great! Was the transition into paragraph three clear?' },
            { speaker: 'Editor', text: 'Almost—you mention rising maintenance fees and shrinking bike lanes, then write "This needs fixing." Pair "this" with "this dual neglect" so readers never pause to guess.' },
          ],
          questions: [
            { id: 'd10_a_l1', focus: 'main_idea', question: 'Why did the editor praise the opening line?', options: ['It avoided any articles at all', 'It used "the + singular noun" cleanly as an analytical generic frame', 'It quoted a famous cyclist', 'It stayed under five words'], correctIndex: 1, explanation: 'The editor notes "The bicycle..." gives an authoritative generic frame.' },
            { id: 'd10_a_l2', focus: 'detail', question: 'What specific edit did the editor recommend in paragraph three?', options: ['Delete paragraph three', 'Replace bare "This" with "this dual neglect"', 'Switch to plural "bicycles"', 'Remove maintenance fees'], correctIndex: 1, explanation: 'Adding a summary noun clarifies what "this" points back to.' },
            { id: 'd10_a_l3', focus: 'vocabulary', question: 'What does "outlived" mean in context?', options: ['Cost more than', 'Survived longer and remained useful after', 'Broken completely', 'Arrived later than'], correctIndex: 1, explanation: 'Bicycles endured long after passing commuter fads.' },
          ],
        },
        readingPassage: {
          title: 'Precision Without Repetition',
          textType: 'Editorial Craft Guide',
          paragraphs: [
            'Strong writers rely on determiners and pronouns to bind paragraphs together without mechanically copying whole phrases. Yet pronoun economy carries a hidden risk: when a sentence contains two plausible antecedents, a bare "it" or "this" forces readers backward to recalculate.',
            'Replacing vague "this" with a targeted shell noun—"this compromise", "that oversight"—preserves brisk pace while eliminating ambiguity. Similarly, choosing between "each" and "every", or "none of which" and "neither of which", signals exact scale before a verb even arrives.',
          ],
        },
        readingQuestions: [
          { id: 'd10_a_r1', focus: 'main_idea', question: 'What core writing hazard does Paragraph 1 describe?', options: ['Repeating long nouns every sentence', 'Ambiguous pronouns when two antecedents compete', 'Using too many adjectives', 'Avoiding formal generic statements'], correctIndex: 1, explanation: 'Two plausible antecedents turn bare "it" or "this" into reader friction.' },
          { id: 'd10_a_r2', focus: 'detail', question: 'How does a shell noun solve vague "this"?', options: ['By deleting the verb after it', 'By naming the exact concept ("this compromise") while keeping pace', 'By moving the noun to the title', 'By switching to passive voice'], correctIndex: 1, explanation: 'Shell nouns pinpoint the exact antecedent without heavy repetition.' },
          { id: 'd10_a_r3', focus: 'vocabulary_in_context', question: 'In Paragraph 1, what does "plausible" mean?', options: ['Seemingly believable or possible', 'Impossible to check', 'Grammatically plural', 'Outdated'], correctIndex: 0, explanation: 'Two "plausible" antecedents are both believable candidates for the pronoun.' },
        ],
        writingActivity: {
          title: 'Crisp Analytical Note',
          activityType: 'paragraph',
          instruction: 'Write a 6-sentence note weighing two everyday solutions (e.g., neighborhood tool libraries vs. personal ownership), using: (1) one generic "the + singular" OR plural claim, (2) a shell noun ("this model / that trade-off"), (3) "the former / the latter", and (4) accurate predeterminer order ("half the", "such a").',
          starterTemplate: 'Shared urban resources reduce waste at half the household cost.\nComparing tool libraries with private ownership, the former ...\nYet this model still relies on ...',
          targetWordCount: '90–130 words',
          checklist: [
            'Does every "this/that/which" avoid vague pronoun guesswork?',
            'Are predeterminers ("twice the", "quite an", "such a") ordered correctly?',
            'Do "each/every/neither/none" match noun number and count cleanly?',
          ],
          sampleResponse: 'The public library model has quietly proven how shared infrastructure multiplies community value at half the private cost. Comparing neighborhood tool hubs with individual ownership, the former cuts clutter dramatically while keeping specialized equipment accessible. Skeptics point to wear and tear alongside late returns, yet this dual concern is easily solved through clear check-in schedules. None of the participating blocks reported severe losses once each household signed a brief upkeep pledge—quite an encouraging precedent for sustainable cities.',
        },
        guidedPractice: [
          { id: 'd10_a_gp1', instruction: 'Eliminate vague "this" with a targeted shell noun', prompt: 'They cut ticket prices and added weekend trains. This boosted ridership by 30%.', modelAnswer: 'They cut ticket prices and added weekend trains. This dual adjustment boosted ridership by 30%.' },
          { id: 'd10_a_gp2', instruction: 'Fix predeterminer + quantifier syntax', prompt: 'Every of the five drafts had a such strong opening.', modelAnswer: 'Each (or Every one) of the five drafts had such a strong opening.' },
        ],
        interactiveExercises: [
          { id: 'd10_a_ex1', type: 'sentence_correction', prompt: 'Fix the determiner error: "Every of the volunteers offered an useful suggestion."', correctAnswer: 'Each of the volunteers offered a useful suggestion.', acceptableAnswers: ['Every one of the volunteers offered a useful suggestion.', 'Each of the volunteers offered a useful suggestion'], hint: 'Replace "Every of" with "Each of" or "Every one of", and fix "an useful" (/juː/).', explanation: '"Each of" works cleanly before "the", and "useful" starts with consonant /j/.' },
          { id: 'd10_a_ex2', type: 'multiple_choice', prompt: 'Choose the cleanest predeterminer placement:', options: ['It was a quite unexpected outcome.', 'It was quite an unexpected outcome.', 'It cost the twice price we budgeted.', 'We spent a half the morning sorting files.'], correctAnswer: 'It was quite an unexpected outcome.', acceptableAnswers: ['It was quite an unexpected outcome.'], hint: '"Quite", "such", and "half" come BEFORE "a/an/the".', explanation: '"Quite an unexpected outcome" follows standard English predeterminer order.' },
          { id: 'd10_a_ex3', type: 'fill_in_blank', prompt: 'Complete with one concise pronoun/relative pair: "They suggested three shortcuts, ___ of which actually saved time."', correctAnswer: 'none', acceptableAnswers: ['none'], hint: 'Negative for 3+ options before "of which".', explanation: '"None of which" excludes all three options smoothly.' },
          { id: 'd10_a_ex4', type: 'reorder_words', prompt: 'Build the formal shell-noun sentence:', correctAnswer: 'This oversight delayed the entire release by two days.', acceptableAnswers: ['This oversight delayed the entire release by two days'], hint: 'Start with "This oversight..."', explanation: 'Pairing "this" + shell noun ensures immediate clarity.' },
          {
            id: 'd10_a_ex5',
            type: 'matching',
            prompt: 'Match each advanced determiner/pronoun structure to its exact discourse function:',
            matchingPairs: [
              { left: 'The + singular generic', right: 'The compass revolutionized sea navigation.' },
              { left: 'Shell noun cohesion', right: 'That compromise satisfied both committees.' },
              { left: 'Formal distinction of two items', right: 'Between speed and depth, choose the latter.' },
              { left: 'Predeterminer multiplier', right: 'He paid twice the original estimate.' },
            ],
            hint: 'Match class, clarity, contrast, and multiplier.',
            explanation: 'C1 control blends grammatical accuracy with reader-friendly precision.',
          },
        ],
        dailyQuiz: [
          { id: 'd10_adv_q1', question: 'Which sentence completely eliminates pronoun ambiguity?', options: ['The train arrived late and the café closed early; it ruined our afternoon.', 'Between print guides and live maps, the latter updates immediately.', 'Every of our interns brought their own tablet.', 'She made a such clear argument during the review.'], correctIndex: 1, explanation: '"The latter" unmistakably refers to "live maps".' },
          { id: 'd10_adv_q2', question: 'Select the accurate predeterminer sequence:', options: ['We have such a few options left.', 'It took twice the time we expected.', 'He is a rather polite host than before.', 'All of three proposals failed.'], correctIndex: 1, explanation: '"Twice the + noun" is grammatically standard; "such" never pairs with "a few".' },
          { id: 'd10_adv_q3', question: 'Which phrasing fits formal generic reference best?', options: ['The telescope transformed modern astronomy.', 'Telescope transformed the modern astronomy.', 'A telescopes transform astronomy.', 'The patience is vital for scientists.'], correctIndex: 0, explanation: 'Formal analytical claims often use "The + singular invention/species".' },
          { id: 'd10_adv_q4', question: 'Choose the accurate negative structure for two candidates:', options: ['None of the two finalists missed a single cue.', 'Neither of the two finalists missed a single cue.', 'Both of the two finalists didn’t miss.', 'Every of the two finalists succeeded.'], correctIndex: 1, explanation: 'Two items take "neither of", while 3+ take "none of".' },
          { id: 'd10_adv_q5', question: 'Complete cleanly: "There was ___ any noise once the doors closed."', options: ['few', 'scarcely', 'none', 'neither'], correctIndex: 1, explanation: '"Scarcely any" emphasizes almost zero amount smoothly.' },
        ],
        commonMistakes: [
          { incorrect: 'Every of my colleagues read the report, and this bothered them.', correct: 'Each of my colleagues read the report, and that delay bothered them.', why: 'Use "Each of" and attach a clear summary noun after "this/that".' },
          { incorrect: 'She faced a quite difficult choice.', correct: 'She faced quite a difficult choice.', why: 'Move "quite" ahead of "a/an".' },
        ],
        revisionSummary: 'Day 10 C1 review consolidated generic reference options, shell-noun cohesion, predeterminer placement, and exact scale markers ("each/every/neither/none").',
        dailyChallenge: {
          title: 'Zero-Ambiguity Paragraph Polish',
          task: 'Review one recent email or essay you wrote and upgrade every vague "it/this" into a crisp shell noun or unambiguous antecedent.',
          successTip: 'Whenever "this" opens a sentence, test whether adding one noun makes it sharper.',
        },
        completionCriteria: ['Master shell nouns & predeterminers', 'Pass audio & reading tasks', 'Complete 5 exercises', 'Achieve 70%+ on Quiz'],
      },
    },
  },

  // =========================================================================
  // DAY 11 — Prepositions & Location Expressions
  // =========================================================================
  {
    dayNumber: 11,
    dayId: 'day_11',
    weekLabel: 'Week 2 · Building Communication Skills',
    weekTheme: 'Prepositions & Location Expressions',
    levels: {
      Beginner: {
        level: 'Beginner',
        cefrReference: 'A1-A2',
        title: 'Day 11 · Core Prepositions of Place, Time & Movement',
        subtitle: 'Using in, on, at, next to, across from, and into naturally without guesswork',
        introduction:
          'Prepositions connect people, objects, places, and times together: "on the table", "at five o’clock", "next to the bank", "into the station". Today you will lock down the classic in/on/at triangle for both time and place, plus everyday direction words.',
        learningObjectives: [
          'Apply AT (exact points/times), ON (surfaces/streets/days), and IN (enclosed spaces/cities/months).',
          'Describe positions clearly with "next to", "between", "in front of", "behind", and "across from".',
          'Distinguish static location ("in/on") from movement ("into / onto / to").',
          'Avoid common slip-ups like "on July", "in Monday", or "reach to home".',
        ],
        estimatedMinutes: 25,
        mainExplanation: {
          whatItMeans:
            'Prepositions show WHERE something sits, WHEN something happens, or WHICH WAY someone moves.',
          whenUsed:
            'Arranging meetings ("at noon on Friday"), describing rooms ("on the shelf"), and giving simple street directions ("across from the park").',
          howItWorks:
            'Think big-to-small: IN = biggest containers (in May, in 2026, in Tokyo, in the box). ON = surfaces & calendar days (on the wall, on Oak Street, on Monday, on July 4th). AT = exact clock points & spots (at 3:30, at the door, at the corner).',
          correctVsIncorrect: [
            { incorrect: 'Let’s meet in Friday on 6:00 p.m. at the mall front.', correct: 'Let’s meet on Friday at 6:00 p.m. in front of the mall.', why: 'Days take "on", clock times take "at", and "in front of" precedes the landmark.' },
            { incorrect: 'She walked inside of the office and put her coat to the chair.', correct: 'She walked into the office and put her coat on the chair.', why: 'Movement entering an enclosed space uses "into"; resting on a surface uses "on".' },
          ],
          whyMistakesHappen:
            'Every language cuts up space and time differently, so translating one preposition word-for-word often fails. Visual mental pictures (box = in, surface = on, pinpoint = at) work much better.',
          comparisons: [
            {
              relatedConcept: 'In / On / At for Time & Place',
              differenceSummary: 'IN = enclosed space or long period; ON = surface or specific day/date; AT = exact point or address/time.',
              contrastExampleA: 'Time: in winter -> on Tuesday -> at 9:15 a.m.',
              contrastExampleB: 'Place: in Cairo -> on Maple Road -> at the bus stop.',
            },
          ],
          everydayUsageNotes: [
            'Remember three fixed phrases: "at night", "on the weekend / at the weekend", and "go home" (never "go to home").',
          ],
        },
        grammarFocusSummary:
          'Directly reinforces Prepositions of Place, Time & Movement across Module 08 (T01–T03).',
        grammarRules: [
          {
            ruleTitle: 'The Time & Place Pyramid: IN / ON / AT',
            pattern: 'IN (months/years/cities/rooms) > ON (days/dates/surfaces/streets) > AT (clock times/exact spots)',
            explanation: 'Use the widest preposition for containers/months and narrow to "at" for exact clock spots.',
            examples: ['born in October', 'class on Thursday morning', 'wait at the main gate'],
          },
          {
            ruleTitle: 'Everyday Location Pairs',
            pattern: 'next to / beside | between A and B | across from / opposite | behind / in front of',
            explanation: 'Notice "between" needs two items ("between the bank and the café"), while "next to" needs one.',
            examples: ['The post office is across from the bakery.', 'Your keys are between the mug and the lamp.'],
          },
        ],
        vocabularyList: [
          { id: 'd11_b_v1', word: 'corner', partOfSpeech: 'noun', pronunciationGuide: '/ˈkɔːrnər/', meaning: 'the point where two streets or walls meet', example: 'Meet me at the corner of Elm and Pine.', collocation: 'on the corner' },
          { id: 'd11_b_v2', word: 'opposite', partOfSpeech: 'preposition / adjective', pronunciationGuide: '/ˈɒpəzɪt/', meaning: 'directly facing across a street, table, or room', example: 'The pharmacy is opposite the train station.', collocation: 'directly opposite' },
          { id: 'd11_b_v3', word: 'entrance', partOfSpeech: 'noun', pronunciationGuide: '/ˈentrəns/', meaning: 'the door or gate where you enter a building', example: 'Wait by the side entrance near the stairs.', collocation: 'main entrance' },
          { id: 'd11_b_v4', word: 'shelf', partOfSpeech: 'noun', pronunciationGuide: '/ʃelf/', meaning: 'a flat board attached to a wall or bookcase for holding items', example: 'The cookbooks are on the top shelf.', collocation: 'on the top shelf' },
          { id: 'd11_b_v5', word: 'platform', partOfSpeech: 'noun', pronunciationGuide: '/ˈplætfɔːrm/', meaning: 'the raised walkway where passengers board trains', example: 'Our train leaves from platform four at noon.', collocation: 'at platform four' },
          { id: 'd11_b_v6', word: 'toward', partOfSpeech: 'preposition', pronunciationGuide: '/təˈwɔːrd/', meaning: 'in the direction of something', example: 'Walk toward the fountain and turn left.', collocation: 'walk toward' },
        ],
        usefulPhrases: [
          { id: 'd11_b_p1', phrase: 'It’s right across from...', meaning: 'Clear way to pinpoint a place facing another', whenToUse: 'Giving street directions', example: 'You can’t miss it—it’s right across from the post office.' },
          { id: 'd11_b_p2', phrase: 'I’ll be there in ten minutes.', meaning: 'Giving an arrival countdown from right now', whenToUse: 'Texting or calling a friend before meeting', example: 'Hold a seat for me! I’ll be there in ten minutes.' },
          { id: 'd11_b_p3', phrase: 'On the corner of...', meaning: 'Pinpointing where two streets cross', whenToUse: 'Explaining a meeting spot or shop address', example: 'The flower shop is on the corner of King Street and 4th Avenue.' },
        ],
        dialogue: {
          title: 'Finding the New Bookstore',
          setting: 'Sam calls Nora for quick directions while walking downtown.',
          lines: [
            { speaker: 'Sam', text: 'Hi Nora, I’m standing at the subway exit on Pine Street. Which way is the bookstore?' },
            { speaker: 'Nora', text: 'Walk straight toward the traffic light, then cross the street.' },
            { speaker: 'Sam', text: 'Okay, I see a green bank on the corner.' },
            { speaker: 'Nora', text: 'Perfect! The bookstore is right between the bank and a small flower shop, across from the library.' },
            { speaker: 'Sam', text: 'Got it! And our book club meets upstairs on the second floor at six, right?' },
            { speaker: 'Nora', text: 'Yes—see you in five minutes!' },
          ],
        },
        speakingActivity: {
          title: 'Room & Schedule Tour',
          instruction: 'Describe where 3 objects sit in your room and say when one weekly routine happens using in/on/at.',
          targetPhrase: 'My laptop is on the wooden desk in front of the window, and my backpack is under the chair. I usually call my parents on Sunday at seven.',
          followUpPrompt: 'Record 3–4 sentences describing where your nearest grocery store or café sits relative to two landmarks.',
          sampleResponse: 'My favorite bakery is on Oak Street, right between a dentist’s office and a small park. Inside, the fresh bread sits on shelves behind the counter.',
          pronunciationTip: 'Keep unstressed "in / on / at" light and linked smoothly to the next noun.',
        },
        listeningActivity: {
          title: 'Community Center Announcement',
          speakerContext: 'Listen to a recorded phone message with event times and locations.',
          scriptLines: [
            { speaker: 'Message', text: 'Hello, thank you for calling Westside Community Center! Our Saturday English Conversation Club meets in Room 204 on the second floor at 10:30 a.m.' },
            { speaker: 'Message', text: 'Please come through the north entrance next to the bicycle racks. In July, we also host outdoor picnics in Cedar Park on Wednesday evenings.' },
          ],
          questions: [
            { id: 'd11_b_l1', focus: 'main_idea', question: 'Where does the Saturday Conversation Club meet?', options: ['In Cedar Park', 'In Room 204 on the second floor', 'At the bicycle racks', 'At a downtown café'], correctIndex: 1, explanation: 'The message announces "in Room 204 on the second floor."' },
            { id: 'd11_b_l2', focus: 'detail', question: 'Which entrance should visitors use?', options: ['The south garage gate', 'The north entrance next to the bicycle racks', 'The back garden door', 'Any elevator entrance'], correctIndex: 1, explanation: 'Visitors should enter through "the north entrance next to the bicycle racks."' },
            { id: 'd11_b_l3', focus: 'vocabulary', question: 'When do the outdoor picnics take place?', options: ['In July on Wednesday evenings', 'In winter at noon', 'Every Saturday morning', 'On Friday nights'], correctIndex: 0, explanation: 'The recording specifies "In July... on Wednesday evenings."' },
          ],
        },
        readingPassage: {
          title: 'Map of the Weekend Market',
          textType: 'Visitor Guide',
          paragraphs: [
            'Every Sunday morning from April to October, the town square turns into a colorful market. Fresh fruit stalls line up along the eastern walkway across from the fountain, while local bakers set up tables under the large oak trees in the center.',
            'If you arrive by train, walk out of the main station entrance and turn right onto Market Lane. In less than five minutes, you will spot the bright yellow information tent right at the corner of the square.',
          ],
        },
        readingQuestions: [
          { id: 'd11_b_r1', focus: 'detail', question: 'Where are the bakers located at the weekend market?', options: ['Inside the train station', 'Under the oak trees in the center', 'Across from the main station', 'Behind the yellow tent'], correctIndex: 1, explanation: 'Paragraph 1 states bakers set up "under the large oak trees in the center."' },
          { id: 'd11_b_r2', focus: 'detail', question: 'Which months does the market operate?', options: ['All twelve months', 'From April to October', 'Only in July and August', 'From November to March'], correctIndex: 1, explanation: 'Paragraph 1 mentions "Every Sunday morning from April to October."' },
          { id: 'd11_b_r3', focus: 'vocabulary_in_context', question: 'What does "spot" mean in Paragraph 2?', options: ['Clean carefully', 'Notice or see with your eyes', 'Close for the day', 'Pay for'], correctIndex: 1, explanation: '"You will spot the bright yellow tent" means you will easily see it.' },
        ],
        writingActivity: {
          title: 'Quick Meetup Directions Note',
          activityType: 'email',
          instruction: 'Write a 4–5 sentence message inviting a friend to a café or library, including: the day (on), exact time (at), month or neighborhood (in), and two clear location clues (next to / across from / on the corner).',
          starterTemplate: 'Hi! Let’s meet on ... at ...\nThe café is in ... on ... Street, right across from ...\nWhen you walk into the shop, look for me near ...',
          targetWordCount: '45–75 words',
          checklist: [
            'Did you pair days with "on", clock times with "at", and neighborhoods/months with "in"?',
            'Did you avoid "go to home" or "in Monday"?',
            'Are location landmarks easy to picture?',
          ],
          sampleResponse: 'Hi Mei! Let’s meet on Saturday at 11:00 a.m. at Sunbeam Café. It’s in Midtown on Baker Street, right across from the post office and next to a bookstore. When you walk into the café, I’ll be sitting at a table by the window!',
        },
        guidedPractice: [
          { id: 'd11_b_gp1', instruction: 'Pick in, on, or at for time', prompt: 'My cousin arrives ___ Tuesday morning ___ 8:45 ___ May.', modelAnswer: 'My cousin arrives on Tuesday morning at 8:45 in May.' },
          { id: 'd11_b_gp2', instruction: 'Pick the movement or place preposition', prompt: 'She walked ___ the room and placed the flowers ___ the table.', modelAnswer: 'She walked into the room and placed the flowers on the table.' },
        ],
        interactiveExercises: [
          { id: 'd11_b_ex1', type: 'multiple_choice', prompt: 'Choose the right time sequence: "The workshop starts ___ 2:00 p.m. ___ Wednesday ___ September."', options: ['on / at / in', 'at / on / in', 'in / on / at', 'at / in / on'], correctAnswer: 'at / on / in', acceptableAnswers: ['at / on / in'], hint: 'Clock -> Day -> Month.', explanation: 'AT 2:00 p.m., ON Wednesday, IN September.' },
          { id: 'd11_b_ex2', type: 'fill_in_blank', prompt: 'Complete with one spatial phrase (two words): "The pharmacy is right ___ the street from our school."', correctAnswer: 'across from', acceptableAnswers: ['across', 'across from', 'opposite'], hint: 'Facing from the other side of the street.', explanation: '"Across (from)" shows facing position across a road.' },
          { id: 'd11_b_ex3', type: 'sentence_correction', prompt: 'Fix the prepositions: "After class, I go to home and study in night."', correctAnswer: 'After class, I go home and study at night.', acceptableAnswers: ['After class, I go home and study at night'], hint: 'Drop "to" before "home" and pair "night" with "at".', explanation: '"Go home" takes no "to", and "at night" is a fixed expression.' },
          { id: 'd11_b_ex4', type: 'reorder_words', prompt: 'Put the landmark clue in natural order:', correctAnswer: 'The bank is between the café and the library.', acceptableAnswers: ['The bank is between the café and the library'], hint: '"Between" links two places with "and".', explanation: 'Place A + is between + Place B + and + Place C.' },
          {
            id: 'd11_b_ex5',
            type: 'matching',
            prompt: 'Match each preposition to its clearest example:',
            matchingPairs: [
              { left: 'at (exact point)', right: 'Wait at the corner traffic light.' },
              { left: 'on (surface/floor)', right: 'Her office is on the fourth floor.' },
              { left: 'into (entering movement)', right: 'The cat jumped into the cardboard box.' },
              { left: 'in (countdown from now)', right: 'The bus leaves in ten minutes.' },
            ],
            hint: 'Notice point vs. floor vs. entering vs. countdown.',
            explanation: 'Visualizing point, surface, entry, and countdown locks these in.',
          },
        ],
        dailyQuiz: [
          { id: 'd11_beg_q1', question: 'Complete: "Our appointment is ___ October 14th ___ 9:30 a.m."', options: ['in / on', 'on / at', 'at / on', 'in / at'], correctIndex: 1, explanation: 'Specific calendar dates take "on", and clock times take "at".' },
          { id: 'd11_beg_q2', question: 'Which sentence is 100% natural?', options: ['Let’s go to home before dark.', 'She stays awake at night.', 'He lives on Madrid.', 'Meet me in the front entrance door on six.'], correctIndex: 1, explanation: '"At night" is exact; cities take "in" ("in Madrid"), and "go home" drops "to".' },
          { id: 'd11_beg_q3', question: 'Choose the right place phrase: "The hotel sits ___ two museums."', options: ['next to', 'among', 'between', 'across'], correctIndex: 2, explanation: 'Two clear items take "between".' },
          { id: 'd11_beg_q4', question: 'Which sentence describes movement rather than rest?', options: ['The keys are in my pocket.', 'He poured warm tea into two cups.', 'The picture hangs on the wall.', 'We waited at the corner.'], correctIndex: 1, explanation: '"Into" shows movement from outside to inside.' },
          { id: 'd11_beg_q5', question: 'Complete: "Class starts ___ twenty minutes, so let’s walk ___ the building."', options: ['at / in', 'in / toward', 'on / into', 'for / at'], correctIndex: 1, explanation: '"In twenty minutes" = countdown from now; "walk toward" = direction.' },
        ],
        commonMistakes: [
          { incorrect: 'See you at Monday in the morning!', correct: 'See you on Monday morning!', why: 'Any day name (even with morning/evening) uses "on": "on Monday morning".' },
          { incorrect: 'My apartment is in the third floor.', correct: 'My apartment is on the third floor.', why: 'Floors of a building always take "on".' },
        ],
        revisionSummary: 'Day 11 locked down your spatial and time map: IN (months/cities/containers), ON (days/dates/floors/streets), AT (clock times/exact spots), plus "into", "between", and "across from".',
        dailyChallenge: {
          title: 'Zero-Translate Calendar Check',
          task: 'Say three upcoming plans aloud using exact date + time + building location ("on Thursday at 4:00 p.m. on the second floor").',
          successTip: 'Double-check every day phrase so "on" replaces any stray "in" or "at".',
        },
        completionCriteria: ['Master in/on/at time & space rules', 'Finish audio & reading tasks', 'Complete 5 exercises', 'Pass Day 11 Quiz (70%+)'],
      },
      Intermediate: {
        level: 'Intermediate',
        cefrReference: 'B1-B2',
        title: 'Day 11 · Time Windows, Route Movement & Fixed Prepositional Chunks',
        subtitle: 'Distinguishing in time vs. on time, by vs. until, through/across/along, and high-value verb/adjective prepositions',
        introduction:
          'At intermediate level, single-word prepositions carry sharp timeline differences ("finish by Friday" vs. "work until Friday") and idiomatic pairings ("arrive in/at", "depend on", "familiar with"). Mastering these eliminates subtle miscommunications in both daily plans and work messages.',
        learningObjectives: [
          'Distinguish "on time" (punctual) vs. "in time" (early enough) and "by" (deadline) vs. "until" (continuous duration).',
          'Choose movement prepositions precisely: "across" (surface), "through" (enclosed path/crowd), "along" (line/edge), and "past" (beyond).',
          'Use natural verb/adjective prepositional pairs ("arrive in/at", "interested in", "good at", "responsible for").',
          'Avoid "reach at", "discuss about", and "during two hours" (for vs. during).',
        ],
        estimatedMinutes: 25,
        mainExplanation: {
          whatItMeans:
            'Prepositional precision clarifies deadlines vs. durations, movement paths, and exact verb links without clumsy extra words.',
          whenUsed:
            'Setting project deadlines, giving detailed walking routes, explaining delays, and describing responsibilities.',
          howItWorks:
            '1) "By 5:00" = deadline (finished at or before 5:00). "Until 5:00" = keeps going up to 5:00. 2) "On time" = according to schedule ("The 8:10 train left on time"). "In time" = early enough before a cutoff ("We arrived just in time to catch the ferry"). 3) "For + length of time" ("for three days") vs. "During + named period/event" ("during the storm").',
          correctVsIncorrect: [
            { incorrect: 'Please stay here by 6:00 p.m., and send the file until Friday.', correct: 'Please stay here until 6:00 p.m., and send the file by Friday.', why: 'Staying continuously uses "until"; a single submission deadline uses "by".' },
            { incorrect: 'We walked across the forest for reach at the cabin during two hours.', correct: 'We walked through the forest to reach the cabin in two hours.', why: 'Three-dimensional paths use "through"; "reach" takes no "at"; "for/in + duration" replaces "during".' },
          ],
          whyMistakesHappen:
            'Verbs like "discuss", "enter", and "reach" sound like they need prepositions ("discuss about", "enter into the room"), though English keeps them direct.',
          comparisons: [
            {
              relatedConcept: 'In Time vs. On Time & For vs. During',
              differenceSummary: '"On time" = punctual; "in time" = before it’s too late. "For" measures length; "during" names the event.',
              contrastExampleA: 'The flight landed on time, so I got to dinner just in time for dessert.',
              contrastExampleB: 'I slept for an hour during the afternoon flight.',
            },
          ],
          everydayUsageNotes: [
            'Arrive IN + city/country ("arrive in Lisbon"); arrive AT + building/station/event ("arrive at Terminal 2"); never "arrive to".',
          ],
        },
        grammarFocusSummary:
          'Expands Prepositions of Time, Movement & Fixed Phrases across Module 08.',
        grammarRules: [
          {
            ruleTitle: 'Deadlines (by) vs. Ongoing Duration (until) & For vs. During',
            pattern: 'finish/submit BY + point | continue UNTIL + point | FOR + duration | DURING + noun event',
            explanation: 'Never put a number ("during three weeks") right after "during" when you simply mean length ("for three weeks").',
            examples: ['Stay until noon.', 'Email me by Thursday.', 'Quiet during the exam for ninety minutes.'],
          },
          {
            ruleTitle: 'Direct Verbs vs. Required Prepositions',
            pattern: 'discuss [topic] (no about) | reach [place] (no at) | depend ON | apologize FOR | familiar WITH',
            explanation: 'Pair verbs deliberately rather than adding stray "about" or "to".',
            examples: ['Let’s discuss the schedule.', 'Success depends on preparation.', 'Arrive at the gate by six.'],
          },
        ],
        vocabularyList: [
          { id: 'd11_i_v1', word: 'punctual', partOfSpeech: 'adjective', pronunciationGuide: '/ˈpʌŋktʃuəl/', meaning: 'arriving or happening at the exact expected time', example: 'Being punctual shows respect for everyone’s schedule.', collocation: 'punctual arrival' },
          { id: 'd11_i_v2', word: 'deadline', partOfSpeech: 'noun', pronunciationGuide: '/ˈdedlaɪn/', meaning: 'the latest time or date by which work must be finished', example: 'We must submit all forms by the Friday deadline.', collocation: 'meet a deadline' },
          { id: 'd11_i_v3', word: 'route', partOfSpeech: 'noun', pronunciationGuide: '/ruːt/', meaning: 'the path or roads taken to travel from one place to another', example: 'The scenic route runs along the river.', collocation: 'scenic route' },
          { id: 'd11_i_v4', word: 'pedestrian', partOfSpeech: 'noun / adjective', pronunciationGuide: '/pəˈdestriən/', meaning: 'a person walking rather than driving', example: 'Walk through the pedestrian tunnel under the highway.', collocation: 'pedestrian bridge' },
          { id: 'd11_i_v5', word: 'coordinate', partOfSpeech: 'verb', pronunciationGuide: '/kəʊˈɔːrdɪneɪt/', meaning: 'to organize different people or parts so they work smoothly together', example: 'She is responsible for coordinating volunteers.', collocation: 'coordinate logistics' },
          { id: 'd11_i_v6', word: 'throughout', partOfSpeech: 'preposition', pronunciationGuide: '/θruːˈaʊt/', meaning: 'in every part of a place or during the entire period', example: 'Water stations stay open throughout the marathon.', collocation: 'throughout the day' },
        ],
        usefulPhrases: [
          { id: 'd11_i_p1', phrase: 'Just in time for...', meaning: 'Arriving narrowly before something important starts', whenToUse: 'Explaining a close arrival at a train, talk, or meal', example: 'We reached the theater just in time for the opening scene.' },
          { id: 'd11_i_p2', phrase: 'Get it done by...', meaning: 'Commit to finishing on or before a cutoff', whenToUse: 'Work messages or shared household plans', example: 'I can get the summary done by five o’clock.' },
          { id: 'd11_i_p3', phrase: 'Along the way', meaning: 'During a journey or process', whenToUse: 'Sharing small stops or lessons learned', example: 'We drove along the coast and stopped for coffee along the way.' },
        ],
        dialogue: {
          title: 'Coordinating an Airport Pickup',
          setting: 'Two friends adjust pickup timing while checking traffic.',
          lines: [
            { speaker: 'Tarek', text: 'Did Marta’s flight arrive in Boston on time?' },
            { speaker: 'Elena', text: 'Almost! It landed ten minutes early, so she should arrive at Terminal B by 4:15.' },
            { speaker: 'Tarek', text: 'Nice! Should I walk across the pedestrian bridge or through the parking garage?' },
            { speaker: 'Elena', text: 'Walk through the ground-floor tunnel—it’s cooler during rush hour, and I’ll wait by baggage claim until you get there.' },
            { speaker: 'Tarek', text: 'Perfect, we’ll reach the café just in time for tea!' },
          ],
        },
        speakingActivity: {
          title: 'Commute & Deadline Summary',
          instruction: 'Speak for 35 seconds describing a recent journey ("across / through / along / arrive at") and one deadline vs. ongoing habit ("by" vs. "until").',
          targetPhrase: 'I walked along the canal and through the park to arrive at the library on time, so I could study until five and finish my notes by dinner.',
          followUpPrompt: 'Explain how you reach your workplace, school, or favorite park using at least three distinct movement prepositions.',
          sampleResponse: 'Every morning I walk past the bakery, cross the bridge over the canal, and cut through the botanical garden to arrive at the office before nine.',
          pronunciationTip: 'Separate "arrive in" (city) vs. "arrive at" (spot) smoothly without pausing harshly.',
        },
        listeningActivity: {
          title: 'Workshop Logistics Update',
          speakerContext: 'Listen to an organizer briefing volunteers before guests arrive.',
          scriptLines: [
            { speaker: 'Coordinator', text: 'Morning, team! Registration desks must be ready by 8:30, because early guests usually arrive at the front lobby around 8:40.' },
            { speaker: 'Coordinator', text: 'Please guide attendees past the main fountain and through the glass courtyard rather than across the wet lawn. Coffee stays available until noon, and let’s stay punctual throughout the morning!' },
          ],
          questions: [
            { id: 'd11_i_l1', focus: 'main_idea', question: 'By what time must registration desks be completely ready?', options: ['8:00 a.m.', '8:30 a.m.', '8:40 a.m.', 'Noon'], correctIndex: 1, explanation: 'The coordinator specifies "ready by 8:30."' },
            { id: 'd11_i_l2', focus: 'detail', question: 'Why shouldn’t volunteers guide guests across the lawn?', options: ['Because it is locked', 'Because the lawn is wet', 'Because coffee is set up there', 'Because it is too far'], correctIndex: 1, explanation: 'The coordinator asks them not to walk "across the wet lawn."' },
            { id: 'd11_i_l3', focus: 'vocabulary', question: 'How long will coffee remain available?', options: ['For thirty minutes', 'Until noon', 'By 8:40', 'Only during dinner'], correctIndex: 1, explanation: '"Until noon" indicates continuous availability up to 12:00.' },
          ],
        },
        readingPassage: {
          title: 'Why Punctuality Sounds Different Across Two Prepositions',
          textType: 'Usage Note',
          paragraphs: [
            'Schedule conversations often blur "on time" and "in time", yet native speakers hear a clear contrast. Saying "The train ran on time" confirms it matched the timetable to the minute. Saying "We caught the train just in time" captures relief—you arrived moments before the doors slid shut, regardless of whether you felt early or rushed.',
            'Deadline expressions behave just as precisely. Telling a colleague "Keep working until five" sets a stopping point for continuous effort, whereas "Submit the slides by five" sets an outer boundary you can beat anytime earlier.',
          ],
        },
        readingQuestions: [
          { id: 'd11_i_r1', focus: 'main_idea', question: 'What is the core contrast in Paragraph 1?', options: ['Trains vs. buses', '"On time" (matching a timetable) vs. "in time" (before a cutoff)', 'Early arrival vs. overtime work', 'Spoken vs. written schedules'], correctIndex: 1, explanation: 'Paragraph 1 contrasts schedule precision ("on time") with narrow relief ("in time").' },
          { id: 'd11_i_r2', focus: 'detail', question: 'Can you finish a task before five if someone says "Submit the slides by five"?', options: ['No, only at 5:00 sharp', 'Yes, anytime at or before 5:00', 'Only after 5:00', 'Only during lunch'], correctIndex: 1, explanation: '"By" sets the latest acceptable boundary.' },
          { id: 'd11_i_r3', focus: 'vocabulary_in_context', question: 'What does "blur" mean in "conversations often blur..."?', options: ['Make louder', 'Fail to keep distinct or clear', 'Write neatly', 'Cancel early'], correctIndex: 1, explanation: 'To "blur" two phrases means confusing or mixing up their distinction.' },
        ],
        writingActivity: {
          title: 'Detailed Meetup & Route Message',
          activityType: 'email',
          instruction: 'Write a 6-sentence message organizing a Saturday hike or city tour. Include: (1) "by" deadline for confirmation, (2) "until" duration, (3) "arrive at" vs. "arrive in", (4) "in time / on time", and (5) two movement prepositions ("along / through / across / past").',
          starterTemplate: 'Hi everyone! Please confirm your spot by ...\nOur group will arrive at ... by ...\nWe’ll walk along ... and through ... until ...',
          targetWordCount: '75–110 words',
          checklist: [
            'Are "by" and "until" matched properly to deadline vs. ongoing activity?',
            'Did you avoid "arrive to", "discuss about", and "during 2 hours"?',
            'Are movement paths clear ("through a tunnel / across a bridge / along a path")?',
          ],
          sampleResponse: 'Hi team! Please let me know if you can join Saturday’s river walk by Thursday evening. If we arrive at the east pier by 9:20 a.m., we’ll be ready well in time for the 9:30 group departure—our guide always starts strictly on time. We plan to walk along the stone promenade, cut through Cedar Park, and stay out until 12:30 p.m. During the break, we can discuss our next neighborhood project over lunch.',
        },
        guidedPractice: [
          { id: 'd11_i_gp1', instruction: 'Pick by vs. until and for vs. during', prompt: 'Wait here ___ 4:00 p.m.; we waited ___ forty minutes ___ the rain.', modelAnswer: 'Wait here until 4:00 p.m.; we waited for forty minutes during the rain.' },
          { id: 'd11_i_gp2', instruction: 'Fix the prepositional verb slips', prompt: 'We must discuss about the budget before we arrive to Chicago.', modelAnswer: 'We must discuss the budget before we arrive in Chicago.' },
        ],
        interactiveExercises: [
          { id: 'd11_i_ex1', type: 'multiple_choice', prompt: 'Choose the right pair: "Please reply ___ noon; customer support stays open ___ 6:00 p.m."', options: ['until / by', 'by / until', 'during / for', 'in / on'], correctAnswer: 'by / until', acceptableAnswers: ['by / until'], hint: 'Action deadline ("reply") vs. continuous availability ("stays open").', explanation: 'Deadline = "by"; continuous state = "until".' },
          { id: 'd11_i_ex2', type: 'fill_in_blank', prompt: 'Complete accurately: "I arrived ___ the airport just ___ time to board."', correctAnswer: 'at / in', acceptableAnswers: ['at / in'], hint: 'Specific building ("at") + before cutoff ("in time").', explanation: '"Arrive at + specific spot" and "in time to" = early enough.' },
          { id: 'd11_i_ex3', type: 'sentence_correction', prompt: 'Fix the errors: "During two hours we discussed about how to reach at the trail."', correctAnswer: 'For two hours we discussed how to reach the trail.', acceptableAnswers: ['For two hours we discussed how to reach the trail'], hint: '"For" takes durations ("two hours"); drop "about" after "discuss" and "at" after "reach".', explanation: 'Direct verbs ("discuss", "reach") + "for" with numeric durations.' },
          { id: 'd11_i_ex4', type: 'reorder_words', prompt: 'Arrange the route description smoothly:', correctAnswer: 'Walk along the canal and through the covered market.', acceptableAnswers: ['Walk along the canal and through the covered market'], hint: 'Linear edge ("along") + enclosed market ("through").', explanation: 'Prepositions encode path geometry cleanly.' },
          {
            id: 'd11_i_ex5',
            type: 'matching',
            prompt: 'Match each verb/adjective chunk to its fixed preposition:',
            matchingPairs: [
              { left: 'responsible', right: 'for coordinating deliveries' },
              { left: 'familiar', right: 'with neighborhood shortcuts' },
              { left: 'depend', right: 'on reliable transit' },
              { left: 'arrive (large city)', right: 'in Lisbon before dusk' },
            ],
            hint: 'Recall responsible FOR, familiar WITH, depend ON, arrive IN.',
            explanation: 'Learning verb/adjective + preposition as one chunk prevents guesswork.',
          },
        ],
        dailyQuiz: [
          { id: 'd11_int_q1', question: 'Which sentence uses "in time" properly?', options: ['The train departed in time at 08:05 as scheduled.', 'We ran up the stairs and reached the platform just in time for the train.', 'Classes start in time every morning at nine.', 'Send the draft in time of five o’clock.'], correctIndex: 1, explanation: '"Just in time for" means before it is too late.' },
          { id: 'd11_int_q2', question: 'Complete: "She waited ___ the rain stopped, so she stayed ___ twenty minutes."', options: ['by / during', 'until / for', 'until / during', 'by / for'], correctIndex: 1, explanation: 'Waiting continuously up to an event uses "until"; numeric duration takes "for".' },
          { id: 'd11_int_q3', question: 'Select the error-free sentence:', options: ['We discussed about the route yesterday.', 'Let’s reach to the summit before sunset.', 'The path runs across the meadow and through the woods.', 'He arrived to Paris at dawn.'], correctIndex: 2, explanation: 'Open field = "across", surrounded trees = "through".' },
          { id: 'd11_int_q4', question: 'Complete: "I’m not very familiar ___ that software, though I’m eager ___ learn."', options: ['about / for', 'with / to', 'of / at', 'in / with'], correctIndex: 1, explanation: '"Familiar with" + "eager to + verb".' },
          { id: 'd11_int_q5', question: 'Which sentence sets a clear deadline?', options: ['Work on the summary until Tuesday.', 'Finish the summary by Tuesday afternoon.', 'Work during Tuesday afternoon.', 'Finish the summary for Tuesday.'], correctIndex: 1, explanation: '"By Tuesday afternoon" establishes the latest completion point.' },
        ],
        commonMistakes: [
          { incorrect: 'We stayed in Lisbon during five days.', correct: 'We stayed in Lisbon for five days.', why: 'Counted lengths of time take "for", while named periods take "during" ("during our trip").' },
          { incorrect: 'Who is responsible of locking the office?', correct: 'Who is responsible for locking the office?', why: 'Adjective "responsible" always pairs with "for".' },
        ],
        revisionSummary: 'Day 11 sharpened your temporal and directional control: "by/until", "on time/in time", "for/during", path prepositions, and high-frequency verb-preposition chunks.',
        dailyChallenge: {
          title: 'Two-Sentence Route Audio',
          task: 'Record directions from your home to a nearby landmark using 3 different movement prepositions ("past", "across", "along", "through") and zero stray "to/about".',
          successTip: 'Keep "discuss" and "reach" direct without extra prepositions.',
        },
        completionCriteria: ['Contrast by/until & on/in time', 'Complete audio & reading quizzes', 'Finish 5 exercises', 'Score 70%+ on Day 11 Quiz'],
      },
      Advanced: {
        level: 'Advanced',
        cefrReference: 'C1-C2',
        title: 'Day 11 · Complex Prepositions, Metaphorical Space & Register',
        subtitle: 'Deploying multi-word prepositions (in light of, on behalf of, prior to) and ending vs. formal front-positioned prepositions naturally',
        introduction:
          'Advanced speakers move gracefully between crisp multi-word prepositions ("with regard to", "irrespective of", "prior to") and natural spoken end-positioning ("What are we waiting for?"). Understanding how spatial prepositions extend into abstract ideas ("under review", "beyond scope", "within reach") gives your speech precision and authority.',
        learningObjectives: [
          'Use multi-word prepositions ("in light of", "prior to", "on behalf of", "owing to", "in spite of") accurately.',
          'Contrast natural spoken prepositions at clause ends vs. formal "preposition + whom/which" syntax.',
          'Apply metaphorical spatial prepositions fluently ("under pressure", "beyond expectations", "within budget").',
          'Avoid hybrid redundancies like "despite of", "comprising of", and "where are you going to?".',
        ],
        estimatedMinutes: 30,
        mainExplanation: {
          whatItMeans:
            'Prepositions at C1 act as logical hinges ("in light of", "by means of") and figurative containers ("under scrutiny", "within limits") while respecting stylistic register.',
          whenUsed:
            'Presentations, polite diplomatic disagreements, formal emails, and nuanced everyday commentary.',
          howItWorks:
            '1) "Despite" NEVER takes "of"; "in spite of" always needs all three words. 2) Natural conversation prefers stranded prepositions ("the policy everyone agreed on"), whereas formal memos may front them ("the policy on which the board agreed"). Never double a preposition at both ends ("the tool with which I worked with").',
          correctVsIncorrect: [
            { incorrect: 'Despite of heavy traffic, the team whom I spoke with arrived prior than noon.', correct: 'Despite heavy traffic, the team I spoke with arrived prior to noon.', why: '"Despite" omits "of"; "prior" pairs with "to"; keep "I spoke with" clean or write "with whom I spoke".' },
            { incorrect: 'The report comprises of four sections.', correct: 'The report comprises four sections. / The report is comprised of four sections.', why: 'Active "comprise" takes a direct object with no "of".' },
          ],
          whyMistakesHappen:
            'Blending "in spite of" with "despite" yields "despite of", and formal fronting often tempts writers into repeating the preposition at the end of a long clause.',
          comparisons: [
            {
              relatedConcept: 'Conversational Stranded vs. Formal Fronted Preposition',
              differenceSummary: 'Both are 100% grammatical; match register to audience and never duplicate the preposition.',
              contrastExampleA: 'Spoken/Neutral: That’s the workshop I was telling you about.',
              contrastExampleB: 'Formal: That is the initiative about which our committee expressed concern.',
            },
          ],
          everydayUsageNotes: [
            'Abstract spatial clusters carry neat idioms: "under discussion", "beyond dispute", "within earshot", "out of proportion".',
          ],
        },
        grammarFocusSummary:
          'Synthesizes Multi-Word Prepositions & Formal Clause Register across Modules 08 and 18.',
        grammarRules: [
          {
            ruleTitle: 'Complex Prepositions + Noun / -ing Clause',
            pattern: 'despite + Noun/-ing | in light of + Noun | prior to + Noun/-ing | regardless of + Noun/whether',
            explanation: 'Prepositions govern noun phrases or -ing gerunds, never finite "that + clause" directly without "the fact that".',
            examples: ['In light of recent feedback, we simplified signup.', 'Regardless of cost, safety stays first.'],
          },
          {
            ruleTitle: 'Zero Preposition Duplication in Relative Clauses',
            pattern: 'the issue we focused on  OR  the issue on which we focused',
            explanation: 'Pick one clean position—never put the preposition in both spots.',
            examples: ['The colleague whom I worked beside left early. / The colleague I worked beside left early.'],
          },
        ],
        vocabularyList: [
          { id: 'd11_a_v1', word: 'notwithstanding', partOfSpeech: 'preposition / adverb', pronunciationGuide: '/ˌnɒtwɪθˈstændɪŋ/', meaning: 'in spite of; regardless of (formal)', example: 'Minor glitches notwithstanding, the launch succeeded.', collocation: 'notwithstanding the delay' },
          { id: 'd11_a_v2', word: 'behalf', partOfSpeech: 'noun', pronunciationGuide: '/bɪˈhɑːf/', meaning: 'used in "on behalf of" to mean representing someone else', example: 'I’m writing on behalf of our neighborhood association.', collocation: 'on behalf of' },
          { id: 'd11_a_v3', word: 'scrutiny', partOfSpeech: 'noun', pronunciationGuide: '/ˈskruːtəni/', meaning: 'careful, critical inspection', example: 'Every budget line came under scrutiny.', collocation: 'under scrutiny' },
          { id: 'd11_a_v4', word: 'discrepancy', partOfSpeech: 'noun', pronunciationGuide: '/dɪˈskrepənsi/', meaning: 'an unexpected difference between two figures or accounts', example: 'We spotted a discrepancy between the two invoices.', collocation: 'resolve a discrepancy' },
          { id: 'd11_a_v5', word: 'prior', partOfSpeech: 'adjective / preposition (with to)', meaning: 'happening before a particular time or event', example: 'Please submit edits prior to Friday’s print run.', collocation: 'prior to departure' },
          { id: 'd11_a_v6', word: 'conducive', partOfSpeech: 'adjective', pronunciationGuide: '/kənˈdjuːsɪv/', meaning: 'making a positive condition more likely to happen (with "to")', example: 'Soft lighting is conducive to calm conversation.', collocation: 'conducive to focus' },
        ],
        usefulPhrases: [
          { id: 'd11_a_p1', phrase: 'In light of...', meaning: 'Considering newly learned facts or context', whenToUse: 'Explaining a revised plan respectfully', example: 'In light of the weather forecast, we’re moving the ceremony indoors.' },
          { id: 'd11_a_p2', phrase: 'With a view to + -ing', meaning: 'With the aim or intention of doing something', whenToUse: 'Formal proposals or long-term goals', example: 'We surveyed commuters with a view to improving early bus routes.' },
          { id: 'd11_a_p3', phrase: 'Beyond the scope of...', meaning: 'Outside the limits of a current task or meeting', whenToUse: 'Keeping discussions focused diplomatically', example: 'Full tax reform goes beyond the scope of today’s agenda.' },
        ],
        dialogue: {
          title: 'Adjusting an Event Schedule Diplomatically',
          setting: 'Two planners review constraints ahead of a public forum.',
          lines: [
            { speaker: 'Maya', text: 'In light of the rail maintenance this Sunday, half our speakers may face delays.' },
            { speaker: 'Julian', text: 'Agreed. Should we move the panel prior to the keynote, or extend buffer time between sessions?' },
            { speaker: 'Maya', text: 'Extending buffers keeps the schedule within realistic bounds without rushing Q&A.' },
            { speaker: 'Julian', text: 'Smart call. Also, on behalf of the tech crew, could we get final slide decks twenty-four hours in advance?' },
            { speaker: 'Maya', text: 'Already requested—every panelist is clear on the cutoff.' },
          ],
        },
        speakingActivity: {
          title: 'Diplomatic Update Using Complex Prepositions',
          instruction: 'Speak a 45-second workplace or community announcement weaving in "in light of", "prior to", and one figurative spatial phrase ("within budget / under review").',
          targetPhrase: 'In light of rising venue demand, final room requests are under review, so please confirm equipment needs prior to Thursday.',
          followUpPrompt: 'Explain politely why a proposed feature lies "beyond the scope" of a current weekend project yet deserves consideration next month.',
          sampleResponse: 'Despite strong enthusiasm for redesigning the whole courtyard, structural stonework lies beyond the scope of this weekend’s cleanup; instead, on behalf of our committee, we’re prioritizing planting prior to Sunday afternoon.',
          pronunciationTip: 'Pause cleanly after introductory prepositional phrases ("In light of recent changes, ...") to signal structure.',
        },
        listeningActivity: {
          title: 'Committee Chair Opening Remarks',
          speakerContext: 'Listen to a community board chair addressing residents.',
          scriptLines: [
            { speaker: 'Chair', text: 'Good evening, everyone. On behalf of the transit committee, thank you for attending despite the sudden rainstorm.' },
            { speaker: 'Chair', text: 'In light of last month’s survey, the shuttle pilot remains under review with a view to extending evening service beyond the downtown loop. Prior to opening the floor for questions, let’s inspect two map options.' },
          ],
          questions: [
            { id: 'd11_a_l1', focus: 'main_idea', question: 'Why is the evening shuttle service currently under review?', options: ['Because of last month’s survey', 'Because drivers canceled permanently', 'Because downtown closed', 'Because rain damaged buses'], correctIndex: 0, explanation: '"In light of last month’s survey, the shuttle pilot remains under review."' },
            { id: 'd11_a_l2', focus: 'detail', question: 'What is the intended expansion ("with a view to")?', options: ['Cutting morning trips', 'Extending evening service beyond the downtown loop', 'Raising ticket prices', 'Replacing maps'], correctIndex: 1, explanation: 'They aim to extend evening service beyond the downtown loop.' },
            { id: 'd11_a_l3', focus: 'vocabulary', question: 'Which word means "before"?', options: ['Beyond', 'Under', 'Prior to', 'On behalf of'], correctIndex: 2, explanation: '"Prior to opening the floor" means before opening Q&A.' },
          ],
        },
        readingPassage: {
          title: 'Spatial Metaphors Inside Everyday Policy Language',
          textType: 'Applied Linguistics Brief',
          paragraphs: [
            'Even abstract administrative English borrows heavily from physical space. Projects sit "under scrutiny", costs remain "within budget", proposals lie "beyond dispute", and habits prove "conducive to" focus. Notice how each preposition frames an invisible boundary or directional force.',
            'Equally revealing is how speakers handle clause-final prepositions. Contrary to an outdated myth that sentences must never end with a preposition, idiomatic English favors stranded prepositions whenever fronting sounds forced—"Someone I can count on" beats the wooden "Someone on whom I can count" in nearly every natural context.',
          ],
        },
        readingQuestions: [
          { id: 'd11_a_r1', focus: 'main_idea', question: 'What two insights about advanced prepositions does the passage present?', options: ['Abstract idioms mirror physical space, and stranded prepositions are natural', 'Never end any sentence with a preposition', 'Only formal Latin essays use spatial metaphors', 'Prepositions cannot pair with adjectives'], correctIndex: 0, explanation: 'Paragraph 1 covers figurative spatial frames; Paragraph 2 validates natural stranded prepositions.' },
          { id: 'd11_a_r2', focus: 'detail', question: 'Why does the author prefer "Someone I can count on" in normal use?', options: ['It follows natural idiom instead of sounding stiff', 'It uses fewer verbs', 'It avoids relative clauses', 'It is shorter to spell'], correctIndex: 0, explanation: 'Overly formal fronting can sound stiff or "wooden" in natural conversation.' },
          { id: 'd11_a_r3', focus: 'vocabulary_in_context', question: 'What does "contrary to" mean in Paragraph 2?', options: ['In agreement with', 'Opposite to / going against', 'Wait for', 'Because of'], correctIndex: 1, explanation: '"Contrary to an outdated myth" introduces an idea opposite to that myth.' },
        ],
        writingActivity: {
          title: 'Formal Community Update Email',
          activityType: 'email',
          instruction: 'Write a 6-sentence formal update to residents or colleagues explaining a timeline change. Include: "on behalf of", "in light of", "prior to", "despite" (no "of"), and one figurative spatial frame ("within reach / under review / beyond scope").',
          starterTemplate: 'Dear Neighbors,\nOn behalf of our planning group, I am writing in light of ...\nDespite ..., our revised goal remains within reach prior to ...',
          targetWordCount: '90–130 words',
          checklist: [
            'Are multi-word prepositions spelled cleanly ("in light of", "prior to", "despite" without "of")?',
            'Do prepositions govern nouns or -ing forms rather than bare clauses?',
            'Is register consistently polite, concise, and clear?',
          ],
          sampleResponse: 'Dear Neighbors, On behalf of the community garden board, I am sharing an update on our spring tool-shed build. In light of last week’s heavy rain, concrete work has remained under review so the foundation sets properly. Despite that brief pause, opening day remains comfortably within reach prior to May 15. Any requests for private plots go beyond the scope of this phase, yet shared beds will be assigned with a view to maximizing sunny space for everyone.',
        },
        guidedPractice: [
          { id: 'd11_a_gp1', instruction: 'Remove preposition duplication & redundancy', prompt: 'Despite of the rain, that is the trail on which we hiked on.', modelAnswer: 'Despite the rain, that is the trail on which we hiked. (or: ...the trail we hiked on.)' },
          { id: 'd11_a_gp2', instruction: 'Fix gerund syntax after "prior to"', prompt: 'Prior to sign the lease, read the clauses on behalf my client.', modelAnswer: 'Prior to signing the lease, read the clauses on behalf of my client.' },
        ],
        interactiveExercises: [
          { id: 'd11_a_ex1', type: 'sentence_correction', prompt: 'Correct all preposition mistakes: "Despite of tight timing, he completed the audit prior than leaving."', correctAnswer: 'Despite tight timing, he completed the audit prior to leaving.', acceptableAnswers: ['Despite the tight timing, he completed the audit prior to leaving.'], hint: 'Drop "of" after "despite" and use "prior to + -ing".', explanation: '"Despite" takes no "of", and "prior" pairs exclusively with "to".' },
          { id: 'd11_a_ex2', type: 'multiple_choice', prompt: 'Choose the sentence free of duplication or error:', options: ['The platform on which we relied on crashed.', 'The committee comprises of twelve elected reps.', 'A quiet environment is conducive to deeper reading.', 'Regardless what happens, stay calm.'], correctAnswer: 'A quiet environment is conducive to deeper reading.', acceptableAnswers: ['A quiet environment is conducive to deeper reading.'], hint: 'Check "conducive to", "comprise" (no "of"), and "regardless of".', explanation: '"Conducive to + noun" is idiomatic and error-free.' },
          { id: 'd11_a_ex3', type: 'fill_in_blank', prompt: 'Complete the formal purpose phrase (four words): "We simplified onboarding ___ ___ ___ ___ reducing drop-off."', correctAnswer: 'with a view to', acceptableAnswers: ['with a view to'], hint: 'Formal equivalent of "aiming to / in order to" followed by -ing.', explanation: '"With a view to + -ing" introduces long-term intent cleanly.' },
          { id: 'd11_a_ex4', type: 'reorder_words', prompt: 'Assemble the diplomatic update:', correctAnswer: 'In light of recent feedback, the timeline is under review.', acceptableAnswers: ['In light of recent feedback, the timeline is under review'], hint: 'Open with "In light of recent feedback,"', explanation: 'Complex opener + clear figurative status phrase.' },
          {
            id: 'd11_a_ex5',
            type: 'matching',
            prompt: 'Match each formal prepositional chunk to its natural paraphrase:',
            matchingPairs: [
              { left: 'prior to finalizing', right: 'before completing' },
              { left: 'in light of new data', right: 'considering recent facts' },
              { left: 'on behalf of the team', right: 'representing our colleagues' },
              { left: 'beyond the scope of', right: 'outside the limits of' },
            ],
            hint: 'Notice time, reason, representation, and boundary.',
            explanation: 'C1 fluency means choosing exact logical hinges cleanly.',
          },
        ],
        dailyQuiz: [
          { id: 'd11_adv_q1', question: 'Which sentence is 100% grammatically clean?', options: ['Despite of the forecast, turnout exceeded expectations.', 'The committee discussed about parking prior to voting.', 'The guidelines with which every team works are clear.', 'That is the supplier from whom we ordered from.'], correctIndex: 2, explanation: 'Option C places "with" once cleanly before "which" without duplication.' },
          { id: 'd11_adv_q2', question: 'Complete: "Quiet study zones are far more ___ to deep concentration."', options: ['conducive', 'responsive', 'comprised', 'prior'], correctIndex: 0, explanation: '"Conducive to + noun/-ing" means helping make something possible.' },
          { id: 'd11_adv_q3', question: 'Select the valid continuation: "With a view to ___, they hired two bilingual advisors."', options: ['expand service', 'expanding service', 'expanded service', 'be expand service'], correctIndex: 1, explanation: 'Because "to" here is a preposition, it must be followed by a gerund ("expanding").' },
          { id: 'd11_adv_q4', question: 'Which sentence misuses a multi-word preposition?', options: ['On behalf of everyone here, welcome!', 'In spite of narrow margins, morale stayed high.', 'Regardless of weather, trails stay open.', 'In light recent updates, let’s pause shipping.'], correctIndex: 3, explanation: '"In light of" always requires "of".' },
          { id: 'd11_adv_q5', question: 'Pick the clearest abstract spatial idiom:', options: ['Costs remained within budget despite unexpected shipping.', 'Costs remained under budget scope of.', 'The policy sits on scrutiny right now.', 'We fixed the discrepancy beyond reach of.'], correctIndex: 0, explanation: '"Within budget" cleanly describes staying inside financial limits.' },
        ],
        commonMistakes: [
          { incorrect: 'We updated the checklist with a view to reduce confusion.', correct: 'We updated the checklist with a view to reducing confusion.', why: 'Treat "to" in "with a view to" as a preposition, so use "-ing" ("reducing").' },
          { incorrect: 'I’m calling in behalf of my colleague.', correct: 'I’m calling on behalf of my colleague.', why: 'The standard phrase is "on behalf of".' },
        ],
        revisionSummary: 'Day 11 C1 mastery unified complex prepositional hinges ("in light of", "prior to", "with a view to + -ing"), zero preposition duplication, and abstract spatial frames.',
        dailyChallenge: {
          title: 'Register Upgrade Check',
          task: 'Rewrite two casual requests ("Before you leave, tell everyone..." / "Because of the storm...") using C1 prepositional openers ("Prior to...", "In light of...").',
          successTip: 'Check every "to" carefully: is it infinitive "to + base" or prepositional "prior to / with a view to + -ing"?',
        },
        completionCriteria: ['Master complex prepositions & -ing rules', 'Pass audio & reading checks', 'Complete 5 exercises', 'Achieve 70%+ on Quiz'],
      },
    },
  },

  // =========================================================================
  // DAY 12 — Modal Verbs & Polite Requests
  // =========================================================================
  {
    dayNumber: 12,
    dayId: 'day_12',
    weekLabel: 'Week 2 · Building Communication Skills',
    weekTheme: 'Modal Verbs & Polite Requests',
    levels: {
      Beginner: {
        level: 'Beginner',
        cefrReference: 'A1-A2',
        title: 'Day 12 · Everyday Modals: Can, Could, Must, Have to & Should',
        subtitle: 'Making polite requests, talking about ability, giving friendly advice, and expressing rules',
        introduction:
          'Modal verbs ("can", "could", "should", "must", "may") add politeness, ability, advice, and rules to plain verbs—without adding "-s" or "to"! Today you will learn how to ask politely ("Could you help me?"), give helpful advice ("You should rest"), and explain everyday rules ("We have to wear seatbelts").',
        learningObjectives: [
          'Keep base verbs after modals with zero "-s", "-ing", or "to" ("She can swim", never "She cans to swim").',
          'Use "Can I / Could I / Could you" to make warm, polite requests.',
          'Give clear advice with "should / shouldn’t" and express obligations with "have to / must".',
          'Invert modals cleanly in questions ("Can we park here?") without adding "do".',
        ],
        estimatedMinutes: 25,
        mainExplanation: {
          whatItMeans:
            'Modal helpers stand before a main verb to express ability ("can"), polite requests ("could / would"), advice ("should"), or necessity ("have to / must").',
          whenUsed:
            'In cafés ("Could I have water, please?"), clinics ("You should drink fluids"), classrooms ("May I ask a question?"), and travel ("Passengers must show ID").',
          howItWorks:
            'Two golden beginner rules: 1) Modal verbs NEVER change for he/she/it ("He can drive", NOT "He cans"). 2) Always follow a modal with a bare base verb ("We should go", NOT "should to go"). Note: "have to" is a semi-modal ("She has to leave early").',
          correctVsIncorrect: [
            { incorrect: 'He musts to finish early, and do you can help him?', correct: 'He must finish early, and can you help him?', why: 'No "-s" on "must", no "to" after "must", and no "do" before "can".' },
            { incorrect: 'You shouldn’t drinking cold water when you are sick.', correct: 'You shouldn’t drink cold water when you are sick.', why: 'Follow "should / shouldn’t" directly with base verb "drink".' },
          ],
          whyMistakesHappen:
            'Because "want to" and "need to" use "to", learners accidentally add "to" after "can", "should", and "must". Thinking "Modal + bare verb" fixes this immediately.',
          comparisons: [
            {
              relatedConcept: 'Can vs. Could (Politeness Ladder)',
              differenceSummary: '"Can you...?" is casual and friendly; "Could you...?" sounds softer and more polite with strangers or requests.',
              contrastExampleA: 'Casual (friend): Can you pass the salt?',
              contrastExampleB: 'Polite (clerk/stranger): Could you repeat that address, please?',
            },
          ],
          everydayUsageNotes: [
            'To decline politely after "Could I...?", say "I’m sorry, ..." or "I’m afraid..." rather than blunt "No, you can’t."',
          ],
        },
        grammarFocusSummary:
          'Directly reinforces Modal Verbs of Ability, Advice & Polite Requests across M14 (T02, T04) and M15 (T05).',
        grammarRules: [
          {
            ruleTitle: 'Modal + Base Verb Pattern',
            pattern: 'Subject + can / could / should / must + BASE VERB | Modal + Subject + BASE VERB?',
            explanation: 'Never add -s, -ed, -ing, or "to" after a pure modal verb.',
            examples: ['Can she play guitar?', 'You should bring a jacket.', 'We must not block the exit.'],
          },
          {
            ruleTitle: 'Must / Have to vs. Don’t Have to',
            pattern: 'have to / must = required | mustn’t = forbidden | don’t have to = optional (no need)',
            explanation: 'Notice that "don’t have to" means free choice—very different from "must not" (prohibited)!',
            examples: ['You must not park here (forbidden).', 'You don’t have to dress formally (optional).'],
          },
        ],
        vocabularyList: [
          { id: 'd12_b_v1', word: 'permission', partOfSpeech: 'noun', pronunciationGuide: '/pərˈmɪʃən/', meaning: 'agreement allowing someone to do something', example: 'Ask for permission before taking photos inside.', collocation: 'ask for permission' },
          { id: 'd12_b_v2', word: 'polite', partOfSpeech: 'adjective', pronunciationGuide: '/pəˈlaɪt/', meaning: 'showing good manners and respect toward others', example: '"Could you help me?" sounds very polite.', collocation: 'polite request' },
          { id: 'd12_b_v3', word: 'advice', partOfSpeech: 'noun (uncountable)', pronunciationGuide: '/ədˈvaɪs/', meaning: 'a helpful suggestion about what someone should do', example: 'My doctor gave me some simple advice.', collocation: 'helpful advice' },
          { id: 'd12_b_v4', word: 'allowed', partOfSpeech: 'adjective', pronunciationGuide: '/əˈlaʊd/', meaning: 'permitted by rules or owners', example: 'Bikes are not allowed on the glass bridge.', collocation: 'be allowed to' },
          { id: 'd12_b_v5', word: 'optional', partOfSpeech: 'adjective', pronunciationGuide: '/ˈɒpʃənəl/', meaning: 'your choice; not required', example: 'The afternoon museum tour is completely optional.', collocation: 'optional extra' },
          { id: 'd12_b_v6', word: 'ID', partOfSpeech: 'noun', pronunciationGuide: '/ˌaɪ ˈdiː/', meaning: 'an official card proving your identity', example: 'Visitors must show photo ID at the desk.', collocation: 'show photo ID' },
        ],
        usefulPhrases: [
          { id: 'd12_b_p1', phrase: 'Could you please...', meaning: 'Universal polite request starter', whenToUse: 'Asking for help, service, or clarification', example: 'Could you please spell your last name for me?' },
          { id: 'd12_b_p2', phrase: 'Would you mind if I opened the window?', meaning: 'Extra-polite way to check before doing something', whenToUse: 'Shared buses, classrooms, offices', example: 'It’s warm in here—would you mind if I opened the window?' },
          { id: 'd12_b_p3', phrase: 'You don’t have to rush.', meaning: 'Warm reassurance that there is no obligation', whenToUse: 'Telling a guest or friend to take their time', example: 'Take your time! You don’t have to rush.' },
        ],
        dialogue: {
          title: 'Borrowing a Neighbor’s Ladder',
          setting: 'Dan knocks on Rosa’s door to ask a quick favor.',
          lines: [
            { speaker: 'Dan', text: 'Hi Rosa! Sorry to bother you—could I borrow your small ladder for twenty minutes?' },
            { speaker: 'Rosa', text: 'Of course you can! Wait, should I help you hold it? One step is slightly loose.' },
            { speaker: 'Dan', text: 'Oh, thank you! You don’t have to come outside—I only need to reach the porch light.' },
            { speaker: 'Rosa', text: 'Okay, just make sure you set it on flat ground. You mustn’t stand on the top step!' },
            { speaker: 'Dan', text: 'Got it, I’ll be careful. May I bring it back after lunch?' },
            { speaker: 'Rosa', text: 'Anytime today is fine!' },
          ],
        },
        speakingActivity: {
          title: 'Polite Requests & Advice Practice',
          instruction: 'Speak three mini-sentences aloud: one polite request ("Could you..."), one friendly piece of advice ("You should..."), and one optional reassurance ("You don’t have to...").',
          targetPhrase: 'Could you speak a little more slowly, please? Also, you should take a bottle of water, though you don’t have to bring snacks.',
          followUpPrompt: 'Record two polite questions for a hotel desk clerk or librarian using "Could I..." and "May I...".',
          sampleResponse: 'Excuse me, could I leave my suitcase here until three o’clock? Also, may I check out two travel guides with this card?',
          pronunciationTip: 'Raise pitch slightly at the end of "Could you... please?" so your tone sounds genuinely warm.',
        },
        listeningActivity: {
          title: 'Museum Entry Rules & Tips',
          speakerContext: 'Listen to a welcome greeting at an art gallery entrance.',
          scriptLines: [
            { speaker: 'Guide', text: 'Welcome to Riverfront Gallery! Before heading inside, please remember visitors must leave large backpacks at the coat desk—it’s free.' },
            { speaker: 'Guide', text: 'You can take photos without a flash, though you mustn’t touch the wooden frames. And you don’t have to rush: we stay open until eight!' },
          ],
          questions: [
            { id: 'd12_b_l1', focus: 'main_idea', question: 'What must visitors do with large backpacks?', options: ['Pay five dollars', 'Leave them at the free coat desk', 'Keep them locked outside', 'Carry them in front'], correctIndex: 1, explanation: 'Visitors "must leave large backpacks at the coat desk—it’s free."' },
            { id: 'd12_b_l2', focus: 'detail', question: 'Are photos allowed inside the gallery?', options: ['No photos at all', 'Yes, without a flash', 'Only with permission slips', 'Only near the door'], correctIndex: 1, explanation: '"You can take photos without a flash."' },
            { id: 'd12_b_l3', focus: 'vocabulary', question: 'What does "you mustn’t touch" mean?', options: ['It is optional', 'It is strongly forbidden', 'It costs extra', 'You should hurry'], correctIndex: 1, explanation: '"Mustn’t" expresses strict prohibition.' },
          ],
        },
        readingPassage: {
          title: 'Shared Workspace Etiquette',
          textType: 'Community Notice',
          paragraphs: [
            'Many freelancers work happily in shared neighborhood study cafés. To keep the room pleasant for everyone, guests should use headphones for video calls and keep voices low near quiet tables.',
            'You don’t have to buy a pricey lunch every hour, though you should order at least one drink if you stay all morning. If you need a power outlet, a polite "Could I plug my charger in here?" works wonders.',
          ],
        },
        readingQuestions: [
          { id: 'd12_b_r1', focus: 'main_idea', question: 'What is this notice mainly about?', options: ['How to brew coffee at home', 'Polite rules and tips for shared study cafés', 'Why laptops are banned', 'How to buy café furniture'], correctIndex: 1, explanation: 'The notice summarizes considerate habits ("etiquette") in study cafés.' },
          { id: 'd12_b_r2', focus: 'detail', question: 'Do guests have to order an expensive lunch every hour?', options: ['Yes, every sixty minutes', 'No, they don’t have to', 'Yes, if they bring headphones', 'Only on Mondays'], correctIndex: 1, explanation: 'Paragraph 2 says "You don’t have to buy a pricey lunch every hour."' },
          { id: 'd12_b_r3', focus: 'vocabulary_in_context', question: 'What does "works wonders" mean in the final line?', options: ['Breaks easily', 'Gets very positive results', 'Takes hours to finish', 'Costs a lot'], correctIndex: 1, explanation: 'A polite request "works wonders" because people respond warmly.' },
        ],
        writingActivity: {
          title: 'Friendly Visitor Guide Note',
          activityType: 'paragraph',
          instruction: 'Write 5 helpful sentences for a friend visiting your city or home using: "should", "shouldn’t", "can", "must / have to", and "don’t have to".',
          starterTemplate: 'Welcome to my city! Here is a quick guide:\nFirst, you should ...\nRemember, you shouldn’t ...\nAt the museum, you have to ..., though you don’t have to ...',
          targetWordCount: '50–80 words',
          checklist: [
            'Did every pure modal ("should/can/must") sit directly before a bare base verb (no "to")?',
            'Did "don’t have to" mean optional rather than forbidden?',
            'Are spelling and punctuation tidy?',
          ],
          sampleResponse: 'Welcome! To enjoy the city comfortably, you should wear good walking shoes and carry a light jacket. You shouldn’t take taxis during rush hour because the subway is faster. You can buy a day pass at any station. Everyone has to tap their card at the gate, though you don’t have to book seats in advance.',
        },
        guidedPractice: [
          { id: 'd12_b_gp1', instruction: 'Remove extra "to" or "-s" errors', prompt: 'Does your sister can to swim, or musts she wear a vest?', modelAnswer: 'Can your sister swim, or must she wear a vest?' },
          { id: 'd12_b_gp2', instruction: 'Pick mustn’t vs. don’t have to', prompt: 'Entrance is free on Sundays, so we (mustn’t / don’t have to) buy tickets.', modelAnswer: 'Entrance is free on Sundays, so we don’t have to buy tickets.' },
        ],
        interactiveExercises: [
          { id: 'd12_b_ex1', type: 'sentence_correction', prompt: 'Fix the modal mistakes: "Do you can help me, and he shoulds to rest today."', correctAnswer: 'Can you help me, and he should rest today.', acceptableAnswers: ['Can you help me, and he should rest today'], hint: 'Invert "Can you..." (no "do") and drop "-s" and "to" on "should".', explanation: 'Modals invert directly in questions and never take "-s" or "to".' },
          { id: 'd12_b_ex2', type: 'multiple_choice', prompt: 'Choose the right modal meaning "it is optional": "Tomorrow is a holiday, so we ___ wake up at six."', options: ["mustn't", "don't have to", "shouldn't to", "can't"], correctAnswer: "don't have to", acceptableAnswers: ["don't have to"], hint: 'Forbidden = mustn’t; not required = don’t have to.', explanation: '"Don’t have to" means there is no obligation.' },
          { id: 'd12_b_ex3', type: 'fill_in_blank', prompt: 'Complete the polite request: "___ you please tell me where Gate 5 is?"', correctAnswer: 'Could', acceptableAnswers: ['Could', 'could', 'Can', 'Would'], hint: 'Polite, respectful modal beginning with C.', explanation: '"Could you please..." is the gold-standard polite request.' },
          { id: 'd12_b_ex4', type: 'reorder_words', prompt: 'Put the polite permission question in order:', correctAnswer: 'Would you mind if I sat here?', acceptableAnswers: ['Would you mind if I sat here'], hint: 'Start with "Would you mind if..."', explanation: 'Ultra-polite check for shared spaces.' },
          {
            id: 'd12_b_ex5',
            type: 'matching',
            prompt: 'Match each modal function to its natural example:',
            matchingPairs: [
              { left: 'Polite request', right: 'Could you lower the music slightly?' },
              { left: 'Friendly advice', right: 'You should back up your photos.' },
              { left: 'Strict prohibition', right: 'Visitors must not feed the ducks.' },
              { left: 'No obligation (optional)', right: "You don't have to print the receipt." },
            ],
            hint: 'Notice request, advice, forbidden rule, and free choice.',
            explanation: 'Matching function to modal keeps tone warm and clear.',
          },
        ],
        dailyQuiz: [
          { id: 'd12_beg_q1', question: 'Which sentence is completely accurate?', options: ['She cans speak three languages.', 'We must to leave before seven.', 'Could you repeat that slower, please?', 'Do I should bring my laptop?'], correctIndex: 2, explanation: '"Could you + base verb" needs no "do", no "-s", and no "to".' },
          { id: 'd12_beg_q2', question: 'Complete: "Children ___ run near the wet swimming pool—it is dangerous."', options: ["don't have to", "mustn't", "can't to", 'should'], correctIndex: 1, explanation: 'Safety prohibitions take "mustn’t".' },
          { id: 'd12_beg_q3', question: 'Which answer best matches: "We have plenty of bread at home."', options: ['So you must buy three loaves.', "So you don't have to buy any bread.", "So you mustn't eat bread.", 'So you should to bake five loaves.'], correctIndex: 1, explanation: 'Optional/unnecessary = "don’t have to".' },
          { id: 'd12_beg_q4', question: 'Pick the warmest polite way to ask a stranger for the time:', options: ['Tell me the time!', 'Do you must tell me the time?', 'Excuse me, could you tell me the time, please?', 'You should tell me the time.'], correctIndex: 2, explanation: '"Excuse me, could you..., please?" sounds courteous and clear.' },
          { id: 'd12_beg_q5', question: 'Complete: "He looks exhausted; he ___ get more sleep tonight."', options: ['should', 'have to', 'musts', 'cans'], correctIndex: 0, explanation: 'Friendly advice takes "should + base verb".' },
        ],
        commonMistakes: [
          { incorrect: 'You mustn’t come if you feel tired; stay home if you prefer.', correct: 'You don’t have to come if you feel tired; stay home if you prefer.', why: '"Mustn’t" sounds like a strict ban; "don’t have to" warmly gives choice.' },
          { incorrect: 'Can you to send me the address?', correct: 'Can you send me the address?', why: 'Never put "to" after "can", "could", "should", or "must".' },
        ],
        revisionSummary: 'Day 12 gave you modal control: Modal + bare verb (no -s/to), "Could you...?" politeness, "should" advice, and the vital gap between "mustn’t" and "don’t have to".',
        dailyChallenge: {
          title: 'Politeness Upgrade Swap',
          task: 'Turn three blunt orders ("Open the window", "Send the file", "Tell me your name") into warm polite requests using "Could you..." or "Would you mind...?".',
          successTip: 'End with ", please?" for effortless friendliness.',
        },
        completionCriteria: ['Master Modal + bare verb rule', 'Complete listening & reading tasks', 'Finish 5 exercises', 'Pass Quiz with 70%+'],
      },
      Intermediate: {
        level: 'Intermediate',
        cefrReference: 'B1-B2',
        title: 'Day 12 · Soft Requests, Deduction & Past Modals (Could / Might / Should Have)',
        subtitle: 'Upgrading politeness with "Would you mind + -ing", guessing logically ("must be / can’t be"), and expressing past regret ("should have")',
        introduction:
          'Intermediate modals go beyond basic rules and polite questions: they let you soften tricky asks ("Would you mind shifting our call?"), make smart guesses about the present ("They haven’t replied yet—they must be in a meeting"), and talk about past hindsight ("I should have booked earlier").',
        learningObjectives: [
          'Form ultra-polite requests with "Would you mind + -ing?" and "Do you think you could...?".',
          'Express present deduction clearly: "must be" (95% sure true), "might/could be" (possible), and "can’t be" (95% sure impossible—never "mustn’t be").',
          'Use "should have + past participle" for mild regret/hindsight and "could have" for missed possibilities.',
          'Contrast "must" (internal feeling) with "have to" (external rule) and past "had to".',
        ],
        estimatedMinutes: 25,
        mainExplanation: {
          whatItMeans:
            'Modals express two invisible layers: social delicacy (softening favors so people feel comfortable saying yes/no) and speaker certainty (guessing what is happening now or looking back at past choices).',
          whenUsed:
            'Rescheduling calls politely, figuring out why someone is late, and reflecting on lessons learned.',
          howItWorks:
            '1) Soften favors: "Would you mind + -ing?" ("Would you mind checking page two?"). Notice: saying "No, not at all!" means YES I agree to help! 2) Present guessing: "must be" = strong logical yes; "can’t be" = strong logical no ("She can’t be at home—her bike is gone!"). 3) Past hindsight: "should have + V3" ("I should have left ten minutes earlier").',
          correctVsIncorrect: [
            { incorrect: 'That light is off, so nobody mustn’t be inside.', correct: 'That light is off, so nobody can be inside. / Someone must have left already.', why: 'For logical impossibility, English uses "can’t be" (never "mustn’t be").' },
            { incorrect: 'I shouldn’t stayed up so late last night.', correct: 'I shouldn’t have stayed up so late last night.', why: 'Past modal advice/regret always needs "have" + past participle.' },
          ],
          whyMistakesHappen:
            'Because "must" means "very likely", learners wrongly expect "mustn’t" to mean "very unlikely". In deduction, "can’t be" is the true opposite of "must be".',
          comparisons: [
            {
              relatedConcept: 'Would You Mind + -ing? (Your Action) vs. If I + Past (My Action)',
              differenceSummary: 'Ask someone else to act with "-ing"; ask permission for yourself with "if I + past simple".',
              contrastExampleA: 'Would you mind forwarding that attachment? (you do it)',
              contrastExampleB: 'Would you mind if I opened the side window? (I do it)',
            },
          ],
          everydayUsageNotes: [
            'In spoken English, "should have" often blends softly into /ˈʃʊdəv/, yet always write "should have" (never "should of"!).',
          ],
        },
        grammarFocusSummary:
          'Expands Modals of Deduction, Past Hindsight & Diplomatic Requests across Modules 14 and 15.',
        grammarRules: [
          {
            ruleTitle: 'Logical Deduction Trio (Present)',
            pattern: 'must + base (almost certain) | might/may/could + base (possible) | can’t + base (impossible)',
            explanation: 'Use "can’t" to reject unlikely guesses, never "mustn’t".',
            examples: ['He’s wearing a wet raincoat—it must be raining.', 'She can’t be asleep already; it’s only 7:00!'],
          },
          {
            ruleTitle: 'Past Regret & Missed Options',
            pattern: 'should(n’t) have + V3 (good advice in hindsight) | could have + V3 (unused possibility)',
            explanation: 'Never drop "have" or write "of" before the past participle.',
            examples: ['We should have reserved a table.', 'I could have taken the earlier train, though I stayed for coffee.'],
          },
        ],
        vocabularyList: [
          { id: 'd12_i_v1', word: 'hindsight', partOfSpeech: 'noun', pronunciationGuide: '/ˈhaɪndsaɪt/', meaning: 'understanding a situation only after it has happened', example: 'In hindsight, we should have checked the weather forecast.', collocation: 'in hindsight' },
          { id: 'd12_i_v2', word: 'favor', partOfSpeech: 'noun', pronunciationGuide: '/ˈfeɪvər/', meaning: 'a helpful kind act someone does for you', example: 'Could I ask you a quick favor before lunch?', collocation: 'ask a favor' },
          { id: 'd12_i_v3', word: 'reschedule', partOfSpeech: 'verb', pronunciationGuide: '/ˌriːˈʃedjuːl/', meaning: 'to change the planned date or time of something', example: 'Would you mind rescheduling our catch-up to Thursday?', collocation: 'reschedule a call' },
          { id: 'd12_i_v4', word: 'impose', partOfSpeech: 'verb', pronunciationGuide: '/ɪmˈpəʊz/', meaning: 'to ask for something inconvenient or create an unfair burden', example: 'I don’t want to impose, so feel free to say no.', collocation: 'hate to impose' },
          { id: 'd12_i_v5', word: 'plausible', partOfSpeech: 'adjective', meaning: 'reasonable or likely to be true', example: 'Traffic delay sounds like a plausible reason.', collocation: 'plausible explanation' },
          { id: 'd12_i_v6', word: 'oversight', partOfSpeech: 'noun', pronunciationGuide: '/ˈəʊvərsaɪt/', meaning: 'an accidental mistake from forgetting or missing something', example: 'Leaving out the attachment was a tiny oversight.', collocation: 'simple oversight' },
        ],
        usefulPhrases: [
          { id: 'd12_i_p1', phrase: 'Would you mind + -ing...?', meaning: 'Tactful way to ask for a favor', whenToUse: 'Requests to coworkers, neighbors, or strangers', example: 'Would you mind double-checking these flight dates?' },
          { id: 'd12_i_p2', phrase: 'No, not at all—happy to!', meaning: 'Natural warm YES answer to "Would you mind...?"', whenToUse: 'Accepting a request phrased with "Would you mind...?"', example: 'Not at all! Let me open the file right now.' },
          { id: 'd12_i_p3', phrase: 'Looking back, I should have...', meaning: 'Natural opener for self-reflection without blame', whenToUse: 'Discussing past choices calmly', example: 'Looking back, I should have saved a second backup.' },
        ],
        dialogue: {
          title: 'Rescheduling Without Friction',
          setting: 'Two teammates solve a missing client deck politely.',
          lines: [
            { speaker: 'Nina', text: 'Hey Leo, did Dana send the updated slides? My inbox is empty.' },
            { speaker: 'Leo', text: 'Hmm, she must still be traveling back from Lyon—her train only gets in around noon, so she can’t be at her desk yet.' },
            { speaker: 'Nina', text: 'Ah, good point! In hindsight, I should have sent a reminder yesterday afternoon.' },
            { speaker: 'Leo', text: 'Don’t worry. Would you mind emailing the client to push our preview by one hour?' },
            { speaker: 'Nina', text: 'Not at all—I’ll draft it kindly right now!' },
          ],
        },
        speakingActivity: {
          title: 'Deduction & Tactful Favor',
          instruction: 'Speak two scenarios aloud: (1) guess why a café is unexpectedly quiet using "must be / might be / can’t be", and (2) ask a teammate a favor with "Would you mind + -ing?".',
          targetPhrase: 'It’s nine-thirty and the bakery lights are off—they can’t be open yet, or maybe they might be renovating inside. Would you mind walking one block further?',
          followUpPrompt: 'Share one gentle hindsight lesson from this month using "I should have..." or "I could have...".',
          sampleResponse: 'Last week I got soaked walking home without checking the sky. Clearly I should have tossed my folding umbrella into my backpack before leaving!',
          pronunciationTip: 'Contract "should have" smoothly when speaking ("I should’ve checked"), while always writing "should have" in full or "should’ve".',
        },
        listeningActivity: {
          title: 'Voicemail About a Locked Office',
          speakerContext: 'Listen to Sam leaving a quick voice note for his coworker Claire.',
          scriptLines: [
            { speaker: 'Sam', text: 'Hi Claire, I just got to the third floor, and the meeting room door is locked. Nobody is inside, so the workshop can’t have started yet—they might have moved us down to Room 102.' },
            { speaker: 'Sam', text: 'I really should have checked my messages before taking the elevator! Would you mind checking the lobby board on your way up?' },
          ],
          questions: [
            { id: 'd12_i_l1', focus: 'main_idea', question: 'Why does Sam believe the workshop hasn’t started yet in that room?', options: ['The room is locked and empty', 'The building is closed for holidays', 'Claire told him it was canceled', 'The elevator broke'], correctIndex: 0, explanation: 'Sam deduces "so the workshop can’t have started yet" because it’s locked and empty.' },
            { id: 'd12_i_l2', focus: 'detail', question: 'What does Sam wish he had done differently?', options: ['Driven instead of walking', 'Checked his messages before taking the elevator', 'Brought extra notebooks', 'Arrived an hour later'], correctIndex: 1, explanation: 'He says "I really should have checked my messages before taking the elevator!"' },
            { id: 'd12_i_l3', focus: 'vocabulary', question: 'How does Sam ask Claire for help?', options: ['"Check the board now!"', '"Would you mind checking the lobby board on your way up?"', '"You must check the board."', '"Could I check your lobby board?"'], correctIndex: 1, explanation: 'He uses soft request "Would you mind + -ing".' },
          ],
        },
        readingPassage: {
          title: 'Why "Would You Mind...?" Confuses Even Fluent Learners',
          textType: 'Pragmatics Explainer',
          paragraphs: [
            'Asking "Would you mind opening the door?" literally means "Would opening the door bother you?" That explains why friendly native speakers respond "No, not at all!" or "Not at all, go ahead"—meaning "No, it wouldn’t bother me one bit." Hearing "no" after making a request sometimes startles learners into thinking they were refused!',
            'Equally surprising is logical deduction with modals. Saying "He mustn’t be the new manager" sounds like a rule ("He isn’t allowed to be"), whereas "He can’t be the new manager—she just introduced someone else" cleanly signals logical impossibility.',
          ],
        },
        readingQuestions: [
          { id: 'd12_i_r1', focus: 'main_idea', question: 'Why do polite speakers answer "Not at all" to "Would you mind helping?"', options: ['They are refusing angrily', 'They mean helping does not bother them ("yes, happy to help")', 'They didn’t hear the question', 'They want someone else to help'], correctIndex: 1, explanation: '"No, I wouldn’t mind" confirms willingness to help.' },
          { id: 'd12_i_r2', focus: 'detail', question: 'Which modal expresses logical impossibility in English deduction?', options: ['mustn’t', 'can’t', 'shouldn’t', 'hadn’t to'], correctIndex: 1, explanation: 'Paragraph 2 clarifies "can’t" is used for logical impossibility.' },
          { id: 'd12_i_r3', focus: 'vocabulary_in_context', question: 'What does "startles" mean in Paragraph 1?', options: ['Calms completely', 'Surprises slightly or catches off guard', 'Teaches slowly', 'Bores'], correctIndex: 1, explanation: '"Startles" means briefly surprising someone.' },
        ],
        writingActivity: {
          title: 'Polite Rescheduling & Hindsight Email',
          activityType: 'email',
          instruction: 'Write a 6-sentence polite email moving a meeting by 30 minutes. Include: (1) a gentle logical guess ("must be busy / might be traveling"), (2) a soft request ("Would you mind + -ing?"), and (3) one brief hindsight reflection ("I should have checked...").',
          starterTemplate: 'Hi Sara,\nI realized our 2:00 p.m. call overlaps with a clinic visit—I really should have checked ...\nWould you mind pushing ...\nYou must be wrapping up ..., so let me know what works.',
          targetWordCount: '75–110 words',
          checklist: [
            'Did you use "-ing" right after "Would you mind"?',
            'Did "should have + past participle" avoid "should of"?',
            'Does the tone feel warm, respectful, and concise?',
          ],
          sampleResponse: 'Hi Sara, I’m writing about our 2:00 p.m. call today. Looking at my calendar this morning, I noticed an unavoidable delivery window at two—I should have checked my notes before suggesting that slot! You must have a busy afternoon already, so I hate to impose. Would you mind shifting our chat to 2:45 p.m. instead? If that doesn’t suit you, tomorrow morning works smoothly too.',
        },
        guidedPractice: [
          { id: 'd12_i_gp1', instruction: 'Replace faulty deduction & "should of"', prompt: 'She mustn’t be at the station yet; I should of texted her sooner.', modelAnswer: 'She can’t be at the station yet; I should have texted her sooner.' },
          { id: 'd12_i_gp2', instruction: 'Upgrade blunt request with "Would you mind..."', prompt: 'Turn down your phone volume, please.', modelAnswer: 'Would you mind turning down your phone volume, please?' },
        ],
        interactiveExercises: [
          { id: 'd12_i_ex1', type: 'multiple_choice', prompt: 'Pick the accurate logical deduction: "Tom’s office is dark and his coat is gone—he ___ still be working."', options: ["mustn't", "can't", "hadn't to", "shouldn't to"], correctAnswer: "can't", acceptableAnswers: ["can't"], hint: 'Logical impossibility ("I’m sure he isn’t") uses "can’t".', explanation: 'Use "can’t be" as the opposite of "must be" in deduction.' },
          { id: 'd12_i_ex2', type: 'fill_in_blank', prompt: 'Complete with one gerund verb: "Would you mind ___ (wait) five minutes while I print the map?"', correctAnswer: 'waiting', acceptableAnswers: ['waiting'], hint: '"Would you mind" takes V-ing.', explanation: 'Ask someone else to act with "Would you mind + -ing".' },
          { id: 'd12_i_ex3', type: 'sentence_correction', prompt: 'Fix the past modal mistake: "We should of left earlier so we wouldn’t missed the bus."', correctAnswer: 'We should have left earlier so we wouldn’t have missed the bus.', acceptableAnswers: ['We should have left earlier so we would not have missed the bus.', 'We should have left earlier so we didn’t miss the bus.'], hint: 'Never write "should of"; use "should have + V3".', explanation: '"Should have" (or "should’ve") precedes past participles.' },
          { id: 'd12_i_ex4', type: 'reorder_words', prompt: 'Put the polite willingness response in order:', correctAnswer: 'No, not at all, I would be happy to help.', acceptableAnswers: ['No, not at all, I would be happy to help', 'Not at all, I would be happy to help.'], hint: 'Open with "No, not at all,"', explanation: 'Confirms zero inconvenience politely.' },
          {
            id: 'd12_i_ex5',
            type: 'matching',
            prompt: 'Match each modal expression to its exact meaning:',
            matchingPairs: [
              { left: 'She must be exhausted.', right: 'Strong logical guess right now' },
              { left: 'She can’t be serious.', right: 'Strong logical disbelief' },
              { left: 'We should have booked sooner.', right: 'Past hindsight / regret' },
              { left: 'Would you mind closing the blind?', right: 'Tactful favor request' },
            ],
            hint: 'Notice certainty, disbelief, hindsight, and tact.',
            explanation: 'Modals add social warmth and degrees of certainty cleanly.',
          },
        ],
        dailyQuiz: [
          { id: 'd12_int_q1', question: 'Your friend asks: "Would you mind watching my bag for two minutes?" Which reply means YES, you agree?', options: ['Yes, I mind!', 'Not at all—go ahead!', 'You shouldn’t have!', 'I mustn’t do that.'], correctIndex: 1, explanation: '"Not at all" means watching the bag creates no trouble.' },
          { id: 'd12_int_q2', question: 'Complete: "He got soaked without a coat; he ___ checked the forecast."', options: ['should of', 'should have', 'mustn’t have', 'can’t check'], correctIndex: 1, explanation: 'Past hindsight takes "should have + V3".' },
          { id: 'd12_int_q3', question: 'Which sentence expresses strong certainty that something is NOT true right now?', options: ['That bill mustn’t be right.', 'That bill can’t be right—we only ordered two teas!', 'That bill shouldn’t right.', 'That bill doesn’t have to be right.'], correctIndex: 1, explanation: 'Logical impossibility takes "can’t be".' },
          { id: 'd12_int_q4', question: 'Select the accurate permission question:', options: ['Would you mind if I borrowing your charger?', 'Would you mind if I borrowed your charger?', 'Would you mind to borrow your charger?', 'Could you mind if I borrow your charger?'], correctIndex: 1, explanation: '"Would you mind if I + past simple" politely asks permission for your own action.' },
          { id: 'd12_int_q5', question: 'Compare "must" vs. "had to": "Yesterday the train stopped early, so everyone ___ walk home."', options: ['must', 'musted', 'had to', 'should'], correctIndex: 2, explanation: '"Must" has no past tense for obligation—use "had to".' },
        ],
        commonMistakes: [
          { incorrect: 'We musted wait outside until six.', correct: 'We had to wait outside until six.', why: 'Past obligation always switches from "must" to "had to".' },
          { incorrect: 'Would you mind to send that link again?', correct: 'Would you mind sending that link again?', why: '"Mind" always takes "-ing", never "to + verb".' },
        ],
        revisionSummary: 'Day 12 strengthened intermediate subtlety: tactful "Would you mind" requests, logical deduction ("must be / can’t be"), past obligations ("had to"), and "should have" hindsight.',
        dailyChallenge: {
          title: 'Past-Modal Reflection Pair',
          task: 'Speak two reflections about yesterday: one "I’m glad I didn’t have to..." and one "In hindsight, I should have..."',
          successTip: 'Keep "should have" distinct from "could have" (regret vs. unused alternative).',
        },
        completionCriteria: ['Contrast must/can’t deduction & had to', 'Finish audio & reading quizzes', 'Complete 5 exercises', 'Achieve 70%+ on Quiz'],
      },
      Advanced: {
        level: 'Advanced',
        cefrReference: 'C1-C2',
        title: 'Day 12 · Epistemic Modals, Tentative Hedging & Tactful Negotiation',
        subtitle: 'Nuanced past certainty ("must have / needn’t have"), diplomatic softening ("might I suggest / could possibly"), and conditional politeness',
        introduction:
          'At C1 level, modal verbs act as precision instruments for diplomacy and probability. Distinguishing "didn’t need to" (no need, so skipped) from "needn’t have" (did it unnecessarily!), softening pushback with "might / could perhaps / would seem", and deducing past events with "must have been / couldn’t have known" elevate executive and everyday communication alike.',
        learningObjectives: [
          'Distinguish "needn’t have + V3" (completed unnecessarily) from "didn’t need to + V" (unnecessary and not done).',
          'Express past degrees of certainty accurately: "must have", "may/could well have", and "couldn’t have".',
          'Soften requests and disagreement using tentative modals ("I was wondering if you could possibly...", "Might I suggest...").',
          'Avoid stiff or blunt imperatives in feedback and negotiation.',
        ],
        estimatedMinutes: 30,
        mainExplanation: {
          whatItMeans:
            'Advanced modality calibrates probability ("could well have missed"), removes unnecessary effort retroactively ("needn’t have worried"), and cushions potentially sensitive requests ("would it be at all possible to...").',
          whenUsed:
            'Negotiating deadlines, delivering constructive peer feedback, reconstructing how a mishap happened, and hosting formal discussions.',
          howItWorks:
            '1) "Didn’t need to bring" = I knew it wasn’t required, so I saved the effort. "Needn’t have brought" = you carried it all the way here, only to find it wasn’t needed! 2) Past probability: "could well have" means genuinely plausible ("The courier could well have left it by the side gate"). 3) Diplomatic hedging: combine past continuous + if + could ("I was wondering if we might push this to Tuesday").',
          correctVsIncorrect: [
            { incorrect: 'You didn’t need to bring umbrellas—look, you’re carrying three wet ones for nothing!', correct: 'You needn’t have brought umbrellas—there are spare ones by the door!', why: 'When someone already did an unnecessary action, use "needn’t have + V3".' },
            { incorrect: 'Give me the revised figures today, isn’t it?', correct: 'I was wondering if you could possibly share the revised figures by five?', why: 'Hedging turns blunt orders into collaborative requests.' },
          ],
          whyMistakesHappen:
            'Learners rarely distinguish "unnecessary and skipped" from "unnecessary yet done", or confuse "would" hedging ("Would you happen to know...?") with conditional hypotheticals.',
          comparisons: [
            {
              relatedConcept: 'Needn’t Have + V3 vs. Didn’t Need to + Verb',
              differenceSummary: 'Both show lack of necessity in the past, yet "needn’t have" signals wasted action already taken.',
              contrastExampleA: 'We didn’t need to cook because the hosts ordered dinner ahead of time. (we didn’t cook)',
              contrastExampleB: 'You needn’t have cooked such a feast—we already ate on the train! (you cooked unnecessarily)',
            },
          ],
          everydayUsageNotes: [
            'In spoken praise/reassurance, "You really shouldn’t have!" warmly thanks someone who brought an unexpectedly generous gift.',
          ],
        },
        grammarFocusSummary:
          'Synthesizes Epistemic Past Modality & Diplomatic Pragmatics across Modules 14 and 15.',
        grammarRules: [
          {
            ruleTitle: 'Past Certainty & Plausibility Ladder',
            pattern: 'must have V3 (certain) > could/may well have V3 (likely) > might have V3 (possible) > couldn’t have V3 (impossible)',
            explanation: 'Add "well" after "may/might/could" to raise likelihood smoothly.',
            examples: ['They could well have misunderstood the street number.', 'She couldn’t have deleted it by accident twice.'],
          },
          {
            ruleTitle: 'Multi-Layered Request Cushioning',
            pattern: 'I was wondering if you might/could... | Would it be at all possible to... | Might I suggest + -ing?',
            explanation: 'Reserve heavy cushioning for major favors or delicate upward requests.',
            examples: ['Might I suggest splitting the briefing into two shorter sessions?'],
          },
        ],
        vocabularyList: [
          { id: 'd12_a_v1', word: 'diplomatic', partOfSpeech: 'adjective', pronunciationGuide: '/ˌdɪpləˈmætɪk/', meaning: 'handling sensitive people or topics tactfully without offense', example: 'Soft modal hedging keeps disagreement diplomatic.', collocation: 'diplomatic phrasing' },
          { id: 'd12_a_v2', word: 'hedging', partOfSpeech: 'noun / verb', pronunciationGuide: '/ˈhedʒɪŋ/', meaning: 'using cautious words so claims or asks feel less rigid or blunt', example: '"Might I suggest" is a classic hedging strategy.', collocation: 'polite hedging' },
          { id: 'd12_a_v3', word: 'redundant', partOfSpeech: 'adjective', pronunciationGuide: '/rɪˈdʌndənt/', meaning: 'unnecessary because it repeats or duplicates what exists', example: 'Printing paper copies was redundant ("you needn’t have printed them").', collocation: 'redundant effort' },
          { id: 'd12_a_v4', word: 'retrospect', partOfSpeech: 'noun', pronunciationGuide: '/ˈretrəspekt/', meaning: 'looking back on past situations (usually "in retrospect")', example: 'In retrospect, we could well have launched a week earlier.', collocation: 'in retrospect' },
          { id: 'd12_a_v5', word: 'imposition', partOfSpeech: 'noun', pronunciationGuide: '/ˌɪmpəˈzɪʃən/', meaning: 'an unwelcome burden placed on someone’s time or kindness', example: 'I hope asking for an extra day isn’t an imposition.', collocation: 'not an imposition' },
          { id: 'd12_a_v6', word: 'presume', partOfSpeech: 'verb', pronunciationGuide: '/prɪˈzjuːm/', meaning: 'to suppose something is true based on probability', example: 'I wouldn’t presume to speak for the entire board.', collocation: 'I presume' },
        ],
        usefulPhrases: [
          { id: 'd12_a_p1', phrase: 'You really needn’t have gone to all that trouble.', meaning: 'Warm polite response when someone did extra work unnecessarily', whenToUse: 'Thanking hosts, colleagues, or generous friends', example: 'Fresh pastries too? Thank you—you really needn’t have gone to all that trouble!' },
          { id: 'd12_a_p2', phrase: 'Might I suggest + -ing...?', meaning: 'Gentle non-confrontational way to propose a better idea', whenToUse: 'Meetings, workshops, team critiques', example: 'Might I suggest testing the audio clip before guests sign in?' },
          { id: 'd12_a_p3', phrase: 'They could well have missed...', meaning: 'Fair, non-accusatory deduction about a past slip', whenToUse: 'Explaining a mistake without blaming', example: 'They could well have missed the footnote tucked at the bottom.' },
        ],
        dialogue: {
          title: 'Tactful Negotiation Before a Presentation',
          setting: 'Two leads align smoothly on feedback without bruising egos.',
          lines: [
            { speaker: 'Claire', text: 'Alex, thanks for drafting these handouts overnight—though honestly, you needn’t have printed all thirty copies yet since the café has a screen.' },
            { speaker: 'Alex', text: 'Ah, good to know! I presumed the projector might still be out of order.' },
            { speaker: 'Claire', text: 'Fair guess—it could well have stayed offline, though tech fixed it at eight. Also, might I suggest trimming slide four slightly so we stay ahead of Q&A?' },
            { speaker: 'Alex', text: 'Of course! And I was wondering if you could possibly open the intro while I check the mic levels?' },
            { speaker: 'Claire', text: 'Gladly—makes total sense.' },
          ],
        },
        speakingActivity: {
          title: 'Tactful Pushback & Reassurance',
          instruction: 'Speak a 45-second response turning down an early deadline politely ("I was wondering if we might...") while offering an alternative and deducing why a delay occurred ("could well have").',
          targetPhrase: 'I was wondering if we might extend review until noon tomorrow; the regional office could well have waited for final numbers, and I needn’t rush out an incomplete draft.',
          followUpPrompt: 'Practice saying "You needn’t have brought dessert!" warmly with natural stress on "needn’t".',
          sampleResponse: 'Thank you so much for carrying extra chairs over—you really needn’t have done that since the hall unlocked an extra storage closet! Still, might I suggest placing two near the back for latecomers?',
          pronunciationTip: 'Use rising-falling intonation on "I was wondering if..." so it sounds inviting rather than hesitant.',
        },
        listeningActivity: {
          title: 'Post-Event Debrief',
          speakerContext: 'Listen to two organizers reviewing how a community workshop went.',
          scriptLines: [
            { speaker: 'Priya', text: 'In retrospect, we didn’t need to rent extra chairs—seventy seats fit everyone comfortably.' },
            { speaker: 'Devon', text: 'True, though the catering team needn’t have packed fifty boxed lunches at 7:00 a.m. Half the morning group walked next door for coffee anyway.' },
            { speaker: 'Priya', text: 'Next quarter, might I suggest polling RSVPs two days out? Attendees could well have assumed refreshments were informal.' },
          ],
          questions: [
            { id: 'd12_a_l1', focus: 'main_idea', question: 'Did they actually rent the extra chairs?', options: ['Yes, and nobody sat in them', 'No—they realized it wasn’t necessary ("didn’t need to rent")', 'Yes, fifty of them', 'They bought chairs instead'], correctIndex: 1, explanation: '"Didn’t need to rent" indicates they skipped unnecessary renting.' },
            { id: 'd12_a_l2', focus: 'detail', question: 'What unnecessary action DID happen at 7:00 a.m.?', options: ['Parking closed early', 'Catering packed fifty boxed lunches', 'Speakers canceled', 'Coffee machines broke'], correctIndex: 1, explanation: '"The catering team needn’t have packed fifty boxed lunches" confirms they made them unnecessarily.' },
            { id: 'd12_a_l3', focus: 'vocabulary', question: 'What does Priya propose gently with "Might I suggest..."?', options: ['Canceling catering permanently', 'Polling RSVPs two days ahead', 'Moving the venue outdoors', 'Charging higher ticket fees'], correctIndex: 1, explanation: 'She tactfully suggests polling RSVPs two days ahead.' },
          ],
        },
        readingPassage: {
          title: 'The Cost of Unchecked Directness in Professional English',
          textType: 'Communication Commentary',
          paragraphs: [
            'Grammar textbooks often present modals merely as rule charts, missing how strongly they govern interpersonal warmth. Compare "Send the corrected file by noon" with "I was wondering if you could possibly share the updated file by noon." Both convey the identical deadline, yet only the hedged version acknowledges the colleague’s competing workload.',
            'Subtle past distinctions carry equal weight. Saying "We needn’t have rushed" acknowledges wasted frantic effort after realizing a meeting moved, whereas "We didn’t need to rush" calmly reports an easy morning after learning early about the delay.',
          ],
        },
        readingQuestions: [
          { id: 'd12_a_r1', focus: 'main_idea', question: 'What does Paragraph 1 say modal hedging accomplishes?', options: ['Changes the deadline to tomorrow', 'Respects the listener’s workload while keeping the request clear', 'Removes every verb from a sentence', 'Makes deadlines optional'], correctIndex: 1, explanation: 'Hedging preserves the deadline while signaling professional respect.' },
          { id: 'd12_a_r2', focus: 'detail', question: 'Which phrase implies the speakers actually did hurry unnecessarily?', options: ['We didn’t need to rush', 'We needn’t have rushed', 'We couldn’t have rushed', 'We should rush'], correctIndex: 1, explanation: '"Needn’t have + V3" captures wasted effort already performed.' },
          { id: 'd12_a_r3', focus: 'inference', question: 'When should a writer avoid heavy hedging?', options: ['When giving an urgent safety instruction like a fire exit alert', 'When emailing an unfamiliar partner', 'When suggesting edits to a senior peer', 'When asking for a schedule swap'], correctIndex: 0, explanation: 'Urgent safety instructions need concise direct clarity rather than multi-clause cushioning.' },
        ],
        writingActivity: {
          title: 'Diplomatic Peer Review Email',
          activityType: 'email',
          instruction: 'Write a 6-sentence note giving gentle feedback on a colleague’s early presentation draft. Use: (1) one hedged request ("I was wondering if / Would it be possible..."), (2) one tentative suggestion ("Might I suggest..."), (3) "needn’t have + V3" OR "didn’t need to", and (4) one past plausibility guess ("could well have").',
          starterTemplate: 'Hi Jordan,\nThanks for pulling these figures together so quickly—you really needn’t have ...\nMight I suggest ...\nI was wondering if we could possibly ...',
          targetWordCount: '95–135 words',
          checklist: [
            'Did "needn’t have" vs. "didn’t need to" accurately reflect whether effort actually happened?',
            'Are modal requests free of "to" after pure modals and free of blunt commands?',
            'Does the tone feel encouraging and constructive?',
          ],
          sampleResponse: 'Hi Jordan, Thank you for pulling the neighborhood survey charts together overnight—though you really needn’t have formatted all twelve appendix tables before today’s checkpoint! I read through the summary cleanly and spotted one small mismatch in section three; our data volunteer could well have pasted last quarter’s column by mistake. Might I suggest highlighting the top three takeaways on slide two so listeners grasp the trend immediately? Also, I was wondering if you could possibly share the raw spreadsheet before noon so we can double-check totals together.',
        },
        guidedPractice: [
          { id: 'd12_a_gp1', instruction: 'Pick needn’t have vs. didn’t need to', prompt: 'I checked the app before leaving and saw free water stations, so I (didn’t need to pack / needn’t have packed) extra bottles and left them home.', modelAnswer: '...so I didn’t need to pack extra bottles and left them home.' },
          { id: 'd12_a_gp2', instruction: 'Hedge a blunt critique tactfully', prompt: 'Cut two examples from your talk; they are too long.', modelAnswer: 'Might I suggest trimming two examples from your talk so the pacing stays crisp?' },
        ],
        interactiveExercises: [
          { id: 'd12_a_ex1', type: 'multiple_choice', prompt: 'Choose the right past form: "You carried those heavy boxes up three flights for nothing—you ___ brought them!"', options: ["didn't need to", "needn't have", "mustn't have", "couldn't to"], correctAnswer: "needn't have", acceptableAnswers: ["needn't have"], hint: 'Action already happened unnecessarily.', explanation: '"Needn’t have + V3" marks wasted past effort.' },
          { id: 'd12_a_ex2', type: 'fill_in_blank', prompt: 'Complete the plausible past deduction (three words): "Nobody answered the front desk—they ___ ___ ___ stepped out for lunch."', correctAnswer: 'could well have', acceptableAnswers: ['could well have', 'may well have', 'might well have'], hint: 'Raises possibility smoothly: modal + well + have.', explanation: '"Could/may/might well have + V3" sounds fair and likely.' },
          { id: 'd12_a_ex3', type: 'sentence_correction', prompt: 'Soften and fix the grammar error: "Might I to suggest reschedule tomorrow’s briefing?"', correctAnswer: 'Might I suggest rescheduling tomorrow’s briefing?', acceptableAnswers: ['Might I suggest rescheduling tomorrow’s briefing'], hint: 'Drop "to" after "Might" and use "-ing" after "suggest".', explanation: 'Pure modal "Might" + bare "suggest" + gerund "-ing".' },
          { id: 'd12_a_ex4', type: 'reorder_words', prompt: 'Build the tactful request cleanly:', correctAnswer: 'I was wondering if you might spare five minutes.', acceptableAnswers: ['I was wondering if you might spare five minutes'], hint: 'Open with "I was wondering if..."', explanation: 'Layered past progressive + "might" cushions favors warmly.' },
          {
            id: 'd12_a_ex5',
            type: 'matching',
            prompt: 'Match each C1 modal nuance to its exact pragmatic role:',
            matchingPairs: [
              { left: "needn't have V3", right: 'Unnecessary action already completed' },
              { left: "didn't need to V", right: 'Unnecessary action sensibly skipped' },
              { left: 'could well have V3', right: 'Reasonable non-blaming past guess' },
              { left: 'Might I suggest + -ing?', right: 'Diplomatic upward/peer proposal' },
            ],
            hint: 'Notice done vs. skipped, guess, and tact.',
            explanation: 'Nuanced modality distinguishes wasted work from skipped work.',
          },
        ],
        dailyQuiz: [
          { id: 'd12_adv_q1', question: 'Which sentence clearly shows the speaker did NOT do the unnecessary task?', options: ["We needn't have bought milk because three cartons were inside.", "We didn't need to buy milk, so we walked straight past the shop.", "We mustn't have bought milk yesterday.", "We couldn't have bought milk without money."], correctIndex: 1, explanation: '"Didn’t need to" + skipping it shows no wasted effort occurred.' },
          { id: 'd12_adv_q2', question: 'Select the accurate tactful suggestion:', options: ['Might I suggest to test the link first?', 'Might I suggest testing the link first?', 'Might I suggesting test the link first?', 'Do I might suggest testing the link?'], correctIndex: 1, explanation: '"Suggest" takes a gerund ("testing"), and "Might" never takes "to" or "do".' },
          { id: 'd12_adv_q3', question: 'Complete: "Given how fast the rumor spread, someone ___ spoken out of turn."', options: ['must have', 'needn’t have', 'didn’t need to', 'had to'], correctIndex: 0, explanation: 'Strong logical deduction about a past event uses "must have + V3".' },
          { id: 'd12_adv_q4', question: 'Which request sounds most diplomatic when asking a busy director for extra budget?', options: ['Give us $500 more before Friday.', 'You must approve $500 extra today.', 'I was wondering if there might be any room to expand the budget slightly.', 'Can you to send $500 extra?'], correctIndex: 2, explanation: 'Layered tentative hedging respects busy calendars and hierarchy.' },
          { id: 'd12_adv_q5', question: 'Which option corrects "He couldn’t knew about the snowstorm"?', options: ["He couldn't have known about the snowstorm.", "He mustn't have known about the snowstorm.", "He couldn't knowing about the snowstorm.", "He can't knew about the snowstorm."], correctIndex: 0, explanation: 'Past impossibility uses "couldn’t have + past participle (known)".' },
        ],
        commonMistakes: [
          { incorrect: 'I bought an extra ticket, so I didn’t need to buy one after all!', correct: 'I bought an extra ticket, though I needn’t have bought one after all!', why: 'If you already bought it unnecessarily, use "needn’t have + V3".' },
          { incorrect: 'I was wondering if you could to review this paragraph.', correct: 'I was wondering if you could review this paragraph.', why: 'Even inside long polite frames, "could" stays bare before the verb.' },
        ],
        revisionSummary: 'Day 12 C1 review mastered epistemic past deduction ("must/could well/couldn’t have"), "needn’t have" vs. "didn’t need to", and diplomatic hedging.',
        dailyChallenge: {
          title: 'Two-Tone Request Rewrite',
          task: 'Take one blunt request and record two versions aloud: warm everyday ("Would you mind + -ing?") and formal executive ("I was wondering if we might...").',
          successTip: 'Keep delivery natural and steady—avoid sounding stiff or apologetic.',
        },
        completionCriteria: ['Contrast needn’t have vs. didn’t need to', 'Pass audio & reading tasks', 'Complete 5 exercises', 'Achieve 70%+ on Quiz'],
      },
    },
  },
];
