import { AcademyLessonContentSchema } from '../../types/englishAcademy';
import { buildGrammarLesson } from './lessonBuilder';

export const MODULE_05_PART_1_LESSONS: AcademyLessonContentSchema[] = [
  // 1. Action Verbs
  buildGrammarLesson({
    id: 'en_gram_m05_t01',
    title: 'Action Verbs',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 12,
    learningObjectives: [
      'Identify physical action verbs (run, build, type) and mental action verbs (decide, plan, imagine).',
      'Use action verbs smoothly in simple and continuous patterns (with full tense formulas covered later in Module 12).',
      'Modify action verbs with adverbs rather than adjectives ("speaks clearly", not "speaks clear").',
    ],
    introduction:
      'Every movement or deliberate thought in a story needs an action verb—from cooking breakfast and opening a door to planning a presentation.',
    definition:
      'An action (dynamic) verb expresses a physical activity or deliberate mental process performed by the subject.',
    detailedEnglishExplanation:
      'Action verbs include visible physical movements ("walk, write, carry, repair") AND deliberate mental activities ("analyze, calculate, decide, learn"). Unlike stative verbs (Topic 02), action verbs can easily take continuous -ing forms when describing something happening in progress ("She is typing an email") AND pair with manner adverbs ("He drove carefully"). Notice that strong specific action verbs ("whispered", "sprint", "organized") communicate much more clearly than overusing weak "do/make" everywhere.',
    rulesAndStructures: [
      {
        ruleTitle: 'Physical vs Mental Action Verbs',
        pattern: 'Physical (visible): cook, lift, walk | Mental (active thought): plan, decide, study, evaluate',
        explanation:
          'Even if you cannot see someone thinking, deliberate mental actions like "solve" or "study" still behave like action verbs.',
        examples: ['Physical: "Ali fixed the gate."', 'Mental: "We compared both offers."'],
      },
      {
        ruleTitle: 'Modify Action Verbs With Adverbs',
        pattern: 'Subject + Action Verb (+ Object) + Adverb (-ly)',
        explanation:
          'Describe HOW an action happens using an adverb—reserve adjectives for linking verbs.',
        examples: ['She explained the steps calmly.', 'They answered quickly.'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'High-frequency daily physical and study action verbs (eat, read, write, walk, open, call).',
        explanation:
          'Pair everyday action verbs with simple subjects without inserting "am/is/are" before base present verbs ("I walk to school", NOT "I am walk").',
        keyRules: [
          'Never write "am/is/are + V1" ("I am cook" -> "I cook" or "I am cooking").',
          'Add -s/-es for he/she/it in simple present habits ("She writes neatly").',
        ],
        examples: ['We study English every morning.', 'Omar opened the window.'],
      },
      Intermediate: {
        focus: 'Specific dynamic verbs vs vague "do/get" and pairing actions with adverbs.',
        explanation:
          'Upgrading "did a report" to "drafted/reviewed a report" or "walked fast" to "hurried" makes speaking and writing vivid and natural.',
        keyRules: [
          'Modify action verbs with adverbs ("worked efficiently", not "worked efficient").',
          'Notice some verbs can be action OR linking ("She tasted the soup" = action vs "The soup tasted spicy" = linking).',
        ],
        examples: [
          'The chef carefully tasted the sauce before serving.',
          'Our team organized the workshop schedule.',
        ],
      },
      Advanced: {
        focus: 'Active precision in formal resumes, reports, and storytelling.',
        explanation:
          'Professional writing favors crisp action verbs ("coordinated", "streamlined", "negotiated") over wordy verb+noun phrases ("conducted a negotiation of").',
        keyRules: [
          'Replace heavy nominalizations ("made an improvement to") with direct action verbs ("improved").',
          'Choose precise verbs that match collocations ("conduct research", "deliver a speech", "resolve an issue").',
        ],
        examples: [
          'The engineers redesigned the cooling unit and reduced noise by 30%.',
          'She negotiated flexible deadlines with both suppliers.',
        ],
      },
    },
    examples: ['write', 'build', 'decide', 'explain', 'repair', 'imagine'],
    exampleSentences: [
      {
        english: 'My sister designs mobile interfaces and tests them carefully.',
        sentenceType: 'affirmative',
        usageContext: 'Mental + physical action verbs modified by an adverb',
        highlightFocus: 'designs, tests ... carefully',
        whyCorrect: 'Pairs dynamic verbs with third-person -s and manner adverb "carefully".',
      },
      {
        english: 'We did not cancel the study group; we moved it online.',
        sentenceType: 'negative',
        usageContext: 'Action verbs in past negative & affirmative clauses',
        highlightFocus: 'did not cancel ... moved',
        whyCorrect: 'Uses helping "did not" + base "cancel" followed by past action "moved".',
      },
      {
        english: 'Can you carry these heavy boxes upstairs?',
        sentenceType: 'interrogative',
        usageContext: 'Physical action verb after modal "Can"',
        highlightFocus: 'carry',
        whyCorrect: 'Direct physical action performed on object "boxes".',
      },
    ],
    realLifeUsage: [
      'Writing strong resume bullet points ("Managed schedules", "Trained five interns").',
      'Describing daily routines and instructions clearly.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Action Verb vs Stative Verb (Topic 02)',
        differenceSummary:
          'Action verbs describe activities you start and stop ("listen, read, build") and fit -ing forms; stative verbs describe ongoing states ("know, own, love").',
        contrastExampleA: 'Action: "I am listening to the teacher right now."',
        contrastExampleB: 'Stative: "I understand the teacher’s point."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'She is speak three languages and drives very careful.',
        correct: 'She speaks three languages and drives very carefully.',
        why: 'Drop "is" before base present verbs, add -s for "she", and use adverb "carefully" for the action "drives".',
      },
      {
        incorrect: 'He always make good decisions quick.',
        correct: 'He always makes good decisions quickly.',
        why: 'Singular "He" takes "makes", and modifying an action verb requires adverb "quickly".',
      },
    ],
    guidedPractice: [
      {
        id: 'm05_t01_gp1',
        instruction: 'Identify whether the action verb is physical or mental, and fix any adverb error.',
        prompt: '1) Tariq analyzed the problem calm. | 2) The children built a paper kite.',
        modelAnswer: '1) analyzed = mental action; fix "calm" -> "calmly". | 2) built = physical action.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm05_t01_ex1',
        type: 'identify_form',
        prompt: 'In which sentence is "look" functioning as an ACTION verb rather than a linking verb?',
        options: [
          'You look tired after the flight.',
          'The garden looks peaceful this morning.',
          'Please look closely at the second example.',
          'That cake looks delicious!',
        ],
        correctAnswer: 'Please look closely at the second example.',
        hint: 'Look for a deliberate action modified by an adverb ("closely"), not a description of appearance.',
        explanation: 'Directing your eyes deliberately ("look closely") is an action; "looks tired/peaceful/delicious" are linking descriptions.',
      },
      {
        id: 'm05_t01_ex2',
        type: 'sentence_correction',
        prompt: 'Fix both mistakes: "I am jog in the park every morning and breathe deep."',
        correctAnswer: 'I jog in the park every morning and breathe deeply.',
        acceptableAnswers: ['I jog in the park every morning and breathe deeply'],
        hint: 'Drop "am" before habit verb "jog", and switch adjective "deep" to adverb "deeply".',
        explanation: 'Habits take simple "I jog", and modifying action "breathe" needs adverb "deeply".',
      },
      {
        id: 'm05_t01_ex3',
        type: 'multiple_choice',
        prompt: 'Which verb expresses a deliberate MENTAL action?',
        options: ['own', 'belong', 'calculate', 'resemble'],
        correctAnswer: 'calculate',
        hint: 'Pick the verb you actively perform step by step in your mind.',
        explanation: '"Calculate" is an active mental process, whereas own, belong, and resemble are passive states.',
      },
    ],
    quiz: [
      {
        id: 'm05_t01_q1',
        question: 'Which sentence modifies an action verb accurately?',
        options: [
          'She answered polite.',
          'He typed the message quick.',
          'They listened attentively during the briefing.',
          'The train moved smooth.',
        ],
        correctIndex: 2,
        explanation: 'Action verbs ("listened") take adverbs ("attentively"), not adjectives.',
      },
      {
        id: 'm05_t01_q2',
        question: 'Why is "I am walk to work every day" ungrammatical?',
        options: [
          '"Walk" is a stative verb.',
          'Habitual simple actions use "I walk" (or continuous "I am walking" for right now), never "am + base verb".',
          '"Every day" requires past tense.',
          'Action verbs cannot be used with "I".',
        ],
        correctIndex: 1,
        explanation: 'Never combine "am/is/are" with a plain V1 base verb.',
      },
    ],
    summary:
      'Action verbs express physical or mental activities, pair with adverbs (-ly), and support continuous -ing forms when describing ongoing actions.',
  }),

  // 2. Stative Verbs
  buildGrammarLesson({
    id: 'en_gram_m05_t02',
    title: 'Stative Verbs',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 15,
    learningObjectives: [
      'Identify stative verbs describing thoughts, feelings, senses, possession, and relationships (know, believe, love, own, seem).',
      'Keep pure stative verbs out of continuous -ing tenses ("I know", NOT "I am knowing").',
      'Spot dual-meaning verbs that change meaning between state and action ("I have two sisters" vs "I’m having lunch").',
    ],
    introduction:
      'Why does "I am eating lunch" sound totally normal while "I am knowing the answer" sounds wrong? Because English splits actions from states!',
    definition:
      'A stative (state) verb describes a condition, thought, emotion, perception, or ownership that stays steady rather than an active physical process—and therefore normally avoids continuous -ing forms.',
    detailedEnglishExplanation:
      'Stative verbs fall into five common families: (1) Mental states (know, understand, believe, remember, doubt); (2) Emotions/attitudes (love, hate, prefer, want, need); (3) Possession (have, own, belong, possess); (4) Senses/appearance (seem, appear, taste, smell, sound); (5) Measurement/relationship (cost, weigh, consist of, mean). Note the fascinating DUAL VERBS: some verbs act stative in one meaning and dynamic in another—"I think she is right" (opinion state) vs "I am thinking about moving" (active consideration); "The coffee tastes sweet" (state) vs "She is tasting the sauce" (action). (See Module 12 for full continuous vs simple tense formulas.)',
    rulesAndStructures: [
      {
        ruleTitle: 'No -ing for Pure Stative Meanings',
        pattern: 'know · believe · understand · own · belong · want -> Simple form (NOT is/am/are + -ing)',
        explanation:
          'Even if a state is true "right now", use simple form rather than continuous.',
        examples: ['Right: "I remember your name now!"', 'Wrong: "I am remembering your name now."'],
      },
      {
        ruleTitle: 'Dual Verbs (State vs Action Meaning)',
        pattern: 'State = permanent quality/opinion (Simple) | Action = deliberate activity (Continuous OK)',
        explanation:
          'Check whether the verb describes a static fact or an active temporary process.',
        examples: [
          'have: "We have a blue car" (possession state) vs "We are having dinner" (eating action)',
          'see: "I see what you mean" (understand) vs "I’m seeing the dentist tomorrow" (appointment)',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Top everyday stative verbs (know, want, need, like, love, have, understand) in simple tenses.',
        explanation:
          'Say "I want water" and "I understand now"—never "I am wanting" or "I am understanding".',
        keyRules: [
          'Use simple present for thoughts and feelings happening right now ("I like this song").',
          'Say "This book belongs to me", not "is belonging".',
        ],
        examples: ['Do you understand this question?', 'She needs a new notebook.'],
      },
      Intermediate: {
        focus: 'Dual-role verbs (think, have, taste, smell, look, weigh) and gerunds vs continuous.',
        explanation:
          'Careful! Stative verbs CAN appear with -ing when acting as a GERUND NOUN ("Knowing English helps") or after prepositions ("without knowing"), just NOT as continuous tenses ("am knowing")!',
        keyRules: [
          'Check "think": opinion = simple ("What do you think?"); mental process = continuous ("I’m thinking about your offer").',
          'Gerunds after prepositions still take -ing even for stative verbs ("Thanks for understanding").',
        ],
        examples: [
          'Why are you smelling the milk? Does it smell sour?',
          'I appreciate you remembering my birthday.',
        ],
      },
      Advanced: {
        focus: 'Subtle expressive continuous uses ("I’m loving this") and formal stative verbs ("comprise", "consist of", "resemble").',
        explanation:
          'In casual speech, speakers occasionally stretch "love" or "enjoy" into continuous form to spotlight a temporary moment ("I’m really liking this neighborhood so far"). In formal academic prose, keep "consist of", "contain", "possess", and "resemble" strictly non-continuous.',
        keyRules: [
          'Use "consist of" (active, non-continuous) or "be composed of"—never "is consisting of".',
          'Note "appear/seem" stay stative in formal reports ("The results appear consistent").',
        ],
        examples: [
          'The course consists of twenty structured modules.',
          'Are you enjoying your stay, or are you still finding it noisy?',
        ],
      },
    },
    examples: ['know', 'understand', 'belong', 'own', 'seem', 'think (state vs action)'],
    exampleSentences: [
      {
        english: 'I completely understand why you prefer morning classes.',
        sentenceType: 'affirmative',
        usageContext: 'Mental & preference stative verbs describing current reality',
        highlightFocus: 'understand, prefer',
        whyCorrect: 'Uses simple present for both stative verbs even though true right now.',
      },
      {
        english: 'That backpack does not belong to anyone in our study group.',
        sentenceType: 'negative',
        usageContext: 'Possession stative verb in negative simple present',
        highlightFocus: 'does not belong',
        whyCorrect: '"Belong" stays out of continuous -ing form.',
      },
      {
        english: 'Are you having a good time at the book fair?',
        sentenceType: 'interrogative',
        usageContext: 'Dynamic action meaning of "have" (= experiencing)',
        highlightFocus: 'Are you having',
        whyCorrect: '"Have" shifts to action meaning ("experiencing") here, making continuous -ing natural.',
      },
    ],
    realLifeUsage: [
      'Sharing opinions and understanding clearly ("I believe so", "I don’t remember").',
      'Explaining schedules vs ownership ("I have a car" vs "I’m having lunch with Sara").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'State Meaning vs Action Meaning ("Have", "Think", "Taste")',
        differenceSummary:
          'The same verb avoids -ing when stating a condition/possession, yet accepts -ing when naming a temporary deliberate action.',
        contrastExampleA: 'State: "I think that movie is inspiring." (opinion)',
        contrastExampleB: 'Action: "I am thinking about taking an art class." (deliberating)',
      },
    ],
    comparisonTable: {
      columns: ['Verb', 'Stative Use (Simple Only)', 'Action Use (Continuous OK)'],
      rows: [
        ['have', 'She has two older brothers.', 'She is having breakfast right now.'],
        ['think', 'I think grammar makes sense.', 'I’m thinking about moving next year.'],
        ['taste', 'This mango tastes wonderfully sweet.', 'The chef is tasting the soup for salt.'],
      ],
    },
    commonMistakes: [
      {
        incorrect: 'I am knowing him since five years, and he is owning two shops.',
        correct: 'I have known him for five years, and he owns two shops.',
        why: 'Both "know" and "own" are stative verbs that stay out of continuous forms.',
      },
      {
        incorrect: 'This box is weighing five kilograms.',
        correct: 'This box weighs five kilograms.',
        why: 'Stating a static measurement uses simple form ("weighs"); only active weighing ("The clerk is weighing the box") takes -ing.',
      },
    ],
    guidedPractice: [
      {
        id: 'm05_t02_gp1',
        instruction: 'Choose Simple or Continuous form based on whether the verb shows a state or action.',
        prompt: '1) Wait—I (don’t remember / am not remembering) his phone number. | 2) Quiet, please! I (think / am thinking) about this puzzle.',
        modelAnswer: '1) don’t remember (stative) | 2) am thinking (active mental effort right now).',
      },
    ],
    interactiveExercises: [
      {
        id: 'm05_t02_ex1',
        type: 'multiple_choice',
        prompt: 'Which sentence uses a stative/dynamic verb accurately?',
        options: [
          'Are you believing her story right now?',
          'This parcel is belonging to Mr. Khan.',
          'I am having a quick lunch before my 2 PM meeting.',
          'She is understanding the rule completely now.',
        ],
        correctAnswer: 'I am having a quick lunch before my 2 PM meeting.',
        hint: 'Only "have" meaning "eat/experience" accepts continuous -ing.',
        explanation: '"Having lunch" expresses an active eating event; believe, belong, and understand stay simple.',
      },
      {
        id: 'm05_t02_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the stative verb mistake: "Wait a moment—I am wanting to ask a question."',
        correctAnswer: 'Wait a moment—I want to ask a question.',
        acceptableAnswers: ['Wait a moment—I want to ask a question', 'I want to ask a question.'],
        hint: '"Want" is a stative desire verb.',
        explanation: 'Desire/feeling verbs like "want" and "need" use simple forms instead of "am wanting".',
      },
      {
        id: 'm05_t02_ex3',
        type: 'fill_in_blank',
        prompt: 'Complete with the right form of "smell": "Your fresh coffee ______ (smell) amazing from here!"',
        correctAnswer: 'smells',
        acceptableAnswers: ['smells'],
        hint: 'Coffee is not actively sniffing—this states a quality.',
        explanation: 'Sensory quality takes singular simple present "smells".',
      },
    ],
    quiz: [
      {
        id: 'm05_t02_q1',
        question: 'Which verb below is almost ALWAYS stative (non-continuous)?',
        options: ['listen', 'belong', 'cook', 'study'],
        correctIndex: 1,
        explanation: '"Belong" expresses a static possession relationship and does not take continuous forms.',
      },
      {
        id: 'm05_t02_q2',
        question: 'Why is "Thank you for understanding" correct even though "understand" is a stative verb?',
        options: [
          'Because "understanding" is a gerund noun after preposition "for", NOT a continuous verb tense',
          'Because "understand" is an irregular verb',
          'Because "thank you" changes verb tense',
          'Actually, "Thank you for understanding" is incorrect',
        ],
        correctIndex: 0,
        explanation: 'Prepositions ("for", "without") require -ing gerund nouns, even with stative verbs!',
      },
    ],
    summary:
      'Stative verbs describe steady mental, emotional, sensory, or possession states without continuous -ing tenses—watch dual verbs like "have", "think", and "taste" carefully.',
  }),

  // 3. Linking Verbs
  buildGrammarLesson({
    id: 'en_gram_m05_t03',
    title: 'Linking Verbs',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 12,
    learningObjectives: [
      'Identify linking verbs (be, seem, appear, become, feel, look, sound, smell, taste, grow) acting like an "=" sign.',
      'Pair linking verbs with ADJECTIVES or nouns describing the subject—never -ly adverbs ("tastes good", NOT "tastes well").',
      'Use the "be"-replacement test to tell a linking verb from an action verb.',
    ],
    introduction:
      'Not every verb shows movement. Some verbs simply act like an equals sign (=), connecting the subject directly to a word that describes it: "The tea IS warm", "The tea SMELLS spicy."',
    definition:
      'A linking (copular) verb connects the subject of a sentence to a noun, pronoun, or adjective (the subject complement) that identifies or describes the subject.',
    detailedEnglishExplanation:
      'The most famous linking verb is "be" (am, is, are, was, were, been). Other common linking verbs express state, change, or senses: seem, appear, become, remain, stay, feel, look, sound, smell, taste, grow, turn. Here is the #1 rule learners need: because a linking verb points back to the SUBJECT (a noun), use an ADJECTIVE after it—NOT an adverb! Say "You look happy" (not "happily"), "That idea sounds good" (not "sounds well"). To test if a sensory verb is linking or action, replace it with "is/are/was": "The flowers smell fresh" -> "The flowers ARE fresh" works, so "smell" is linking!',
    rulesAndStructures: [
      {
        ruleTitle: 'The "=" Replacement Test',
        pattern: 'Subject + Linking Verb + Adjective/Noun  (Swap verb with "is/are": still makes sense!)',
        explanation:
          'If substituting a form of "be" keeps the core meaning ("She seems calm" -> "She is calm"), the verb is a linking verb.',
        examples: ['He became a teacher. (He = teacher)', 'The soup tastes salty. (soup = salty)'],
      },
      {
        ruleTitle: 'Adjective (Not Adverb) After Linking Verbs',
        pattern: 'Subject + feel / look / sound / taste / smell / seem + ADJECTIVE',
        explanation:
          'Adjectives describe the subject noun; adverbs describe physical actions.',
        examples: ['Right: "The music sounds loud."', 'Wrong: "The music sounds loudly."'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Forms of "be" plus basic sensory/change linking verbs (feel, look, taste, become).',
        explanation:
          'Remember to include "am/is/are" before adjectives ("I am tired", not "I tired") and pair "feel/look" with adjectives ("She feels happy").',
        keyRules: [
          'Never skip "am/is/are" before descriptions or jobs.',
          'Use adjectives after "look", "feel", and "taste" ("good", "fresh", "warm").',
        ],
        examples: ['My friend became a nurse.', 'You look cheerful today!'],
      },
      Intermediate: {
        focus: '"Good vs well" with "feel/look/smell" and separating linking vs action uses.',
        explanation:
          'Notice a fun subtlety: "I feel good" means happy/confident; "I feel well" actually works too ONLY when "well" is the ADJECTIVE meaning healthy ("not sick")! Meanwhile, "The dog smelled the bag" is an ACTION (nose sniffing -> use adverb "carefully"), while "The bread smelled fresh" is LINKING (aroma -> adjective "fresh").',
        keyRules: [
          'Subject performs action on an object = Action verb -> Adverb ("She looked nervously at the clock").',
          'Verb links subject to quality = Linking verb -> Adjective ("She looked nervous").',
        ],
        examples: [
          'The plan seemed simple at first.',
          'After resting, he felt well enough to return to work.',
        ],
      },
      Advanced: {
        focus: 'Change-of-state linking verbs ("turn", "grow", "go", "prove") and formal predicate complements.',
        explanation:
          'English uses specific linking collocations for transitions: "grow older/darker", "turn pale/red", "go bad/wrong/silent", "come true", and "prove useful".',
        keyRules: [
          'Pair "go" with negative changes ("milk went sour", "plans went wrong") and "come" with positive fulfillment ("dreams come true").',
          'Use "remain/stay" + adjective for unchanging states ("Please remain seated").',
        ],
        examples: [
          'The afternoon sky grew dark before the storm broke.',
          'Her checklist proved invaluable during the audit.',
        ],
      },
    },
    examples: ['is / are', 'seem calm', 'become an engineer', 'taste sweet', 'grow dark'],
    exampleSentences: [
      {
        english: 'Your pronunciation sounds much clearer this week.',
        sentenceType: 'affirmative',
        usageContext: 'Sensory linking verb connecting subject to comparative adjective',
        highlightFocus: 'sounds much clearer',
        whyCorrect: '"Sounds" links "pronunciation" to the adjective "clearer" (not adverb "clearly").',
      },
      {
        english: 'The weather did not remain sunny for very long.',
        sentenceType: 'negative',
        usageContext: 'Linking verb "remain" + adjective in negative statement',
        highlightFocus: 'did not remain sunny',
        whyCorrect: '"Remain" connects "weather" to adjective "sunny".',
      },
      {
        english: 'Does this lemonade taste too sour to you?',
        sentenceType: 'interrogative',
        usageContext: 'Linking sensory verb in question',
        highlightFocus: 'taste too sour',
        whyCorrect: 'Uses adjective "sour" to describe "lemonade".',
      },
    ],
    realLifeUsage: [
      'Commenting politely on food, clothes, and ideas ("That smells delicious!", "That sounds great!").',
      'Describing how someone feels or looks ("Are you feeling better today?").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Linking Verb vs Action Verb (Same Word)',
        differenceSummary:
          'When "feel, look, smell, taste, appear" take a direct object or describe physical movement, they are action verbs (take adverbs); when they equal "be", they are linking verbs (take adjectives).',
        contrastExampleA: 'Linking: "The chef looked calm." (calm describes the chef)',
        contrastExampleB: 'Action: "The chef looked calmly at the timer." (calmly describes how he looked)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'This mango juice tastes wonderfully!',
        correct: 'This mango juice tastes wonderful!',
        why: '"Tastes" links "mango juice" to a description, so use adjective "wonderful", not adverb "wonderfully".',
      },
      {
        incorrect: 'She became very angrily when the bus drove past.',
        correct: 'She became very angry when the bus drove past.',
        why: 'Change-of-state linking verbs like "become" and "get" take adjectives ("angry"), not adverbs.',
      },
    ],
    guidedPractice: [
      {
        id: 'm05_t03_gp1',
        instruction: 'Choose the adjective or adverb based on whether the verb is LINKING or ACTION.',
        prompt: '1) The newborn baby looked (peaceful / peacefully) in the crib. | 2) The guard looked (careful / carefully) at every badge.',
        modelAnswer: '1) peaceful (linking: baby = peaceful) | 2) carefully (action: how he looked).',
      },
    ],
    interactiveExercises: [
      {
        id: 'm05_t03_ex1',
        type: 'fill_in_blank',
        prompt: 'Complete accurately: "That freshly baked bread smells ______ (delicious / deliciously)!"',
        correctAnswer: 'delicious',
        acceptableAnswers: ['delicious'],
        hint: 'Bread has no nose—the verb links "bread" to an adjective describing it.',
        explanation: 'Linking verb "smells" requires the adjective "delicious".',
      },
      {
        id: 'm05_t03_ex2',
        type: 'multiple_choice',
        prompt: 'In which sentence is "grow" used as a LINKING verb?',
        options: [
          'Farmers grow rice in fertile valleys.',
          'We grow tomatoes on our balcony.',
          'The classroom grew quiet as the speaker began.',
          'Children grow quickly during summer.',
        ],
        correctAnswer: 'The classroom grew quiet as the speaker began.',
        hint: 'Test replacing "grew" with "became" or "was".',
        explanation: 'Here "grew" means "became", linking "classroom" to the adjective "quiet".',
      },
      {
        id: 'm05_t03_ex3',
        type: 'sentence_correction',
        prompt: 'Fix the linking verb error: "Why does the air feel so coldly inside this hallway?"',
        correctAnswer: 'Why does the air feel so cold inside this hallway?',
        acceptableAnswers: ['Why does the air feel so cold inside this hallway'],
        hint: '"Feel" links "the air" to its temperature quality.',
        explanation: 'Use adjective "cold", not adverb "coldly", after linking verb "feel".',
      },
    ],
    quiz: [
      {
        id: 'm05_t03_q1',
        question: 'Which word pair works as a LINKING verb test?',
        options: [
          'Replace the verb with "run"',
          'Replace the verb with a form of "be" (is/am/are/was)',
          'Add "-ing" to the noun',
          'Remove the subject',
        ],
        correctIndex: 1,
        explanation: 'Because linking verbs equate the subject with its complement, replacing them with "is/are/was" preserves the sentence logic.',
      },
      {
        id: 'm05_t03_q2',
        question: 'Which sentence uses a linking verb accurately?',
        options: [
          'Her suggestion sounds sensibly.',
          'The milk turned sourly overnight.',
          'Everyone stayed calm during the drill.',
          'He feels nervously before interviews.',
        ],
        correctIndex: 2,
        explanation: '"Stayed" links "Everyone" to the adjective "calm".',
      },
    ],
    summary:
      'Linking verbs (be, seem, become, feel, look, sound, smell, taste) connect the subject to an adjective or noun complement rather than an adverb.',
  }),

  // 4. Helping / Auxiliary Verbs
  buildGrammarLesson({
    id: 'en_gram_m05_t04',
    title: 'Helping / Auxiliary Verbs',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Recognize the three primary helping (auxiliary) verbs: BE, DO, and HAVE.',
      'Understand the specific grammatical job of each helper (be = continuous/passive; do = questions/negatives/emphasis; have = perfect aspect).',
      'Spot when "be, do, have" act as MAIN verbs ("She has a bike") vs HELPING verbs ("She has finished").',
    ],
    introduction:
      'Main verbs carry the meaning ("work, eat, write"), while three hardworking helpers—BE, DO, and HAVE—step alongside them to build questions, negatives, and time frames.',
    definition:
      'Helping (auxiliary) verbs—primarily be, do, and have—combine with a main verb to form questions, negatives, emphasis, continuous/perfect aspects, and passive voice.',
    detailedEnglishExplanation:
      'Every primary auxiliary has one clear job: (1) DO (do, does, did) builds negatives and questions in simple tenses ("Do you live nearby?", "He did not call") and adds emphasis ("I DO appreciate it!"). After do/does/did, the main verb ALWAYS returns to base V1. (2) BE (am, is, are, was, were) combines with -ing for continuous actions ("They are studying") and with past participles for passive voice ("The gate was locked"). (3) HAVE (have, has, had) combines with V3 past participles for completed/connected actions ("We have arrived"). Remember: all three can ALSO stand alone as regular MAIN verbs ("She has a laptop", "He did his homework")! (Full tense usage appears in Module 12.)',
    rulesAndStructures: [
      {
        ruleTitle: 'The Three Primary Auxiliaries',
        pattern: 'DO + V1 (questions/negatives) | BE + V-ing / V3 | HAVE + V3',
        explanation:
          'Check the main verb form sitting right after the helper—each helper requires a specific ending.',
        examples: ['Did she leave?', 'Is she leaving?', 'Has she left?'],
      },
      {
        ruleTitle: 'Helper vs Main Verb Check',
        pattern: 'Followed by another verb = Helping | Only verb in the clause = Main Verb',
        explanation:
          'When "have", "do", or "be" stands by itself, it acts as the main verb.',
        examples: [
          'Helper: "I have seen that film." | Main: "I have two brothers."',
          'Helper: "Did you go?" | Main: "I did the dishes."',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Using do/does/did for questions & negatives, and am/is/are + -ing cleanly.',
        explanation:
          'Avoid saying "No like tea" or "Does she works?"—let "do/does/did" carry the negative and the -s or past marker while keeping the main verb plain!',
        keyRules: [
          'After "does/did", keep the main verb plain ("Does he live...?", NOT "Does he lives...?").',
          'With "do/does/did" as MAIN verb in negatives/questions, add a second "do" ("What do you do?", "I didn’t do it").',
        ],
        examples: ['Do you speak Urdu?', 'She does not have a car.'],
      },
      Intermediate: {
        focus: 'Short answers ("Yes, I do / Yes, I have"), question tags, and emphatic "do".',
        explanation:
          'Match short replies and question tags to the exact helping verb used in the sentence ("She has left, hasn’t she?", "You didn’t forget, did you?"). Add "do/did" inside positive sentences to emphasize contrast ("I DID send the email!").',
        keyRules: [
          'Never reply "Yes, I am" to "Do you work here?"—reply "Yes, I do."',
          'Use emphatic "do/does/did + V1" to reassure or contradict politely ("Do come in!").',
        ],
        examples: [
          'She works at the bank, doesn’t she?',
          'I rarely eat sweets, though I do enjoy mango ice cream!',
        ],
      },
      Advanced: {
        focus: 'Auxiliary ellipsis (avoiding repetition) and negative/conditional inversion.',
        explanation:
          'Fluent speakers avoid repeating entire verb phrases by stopping at the helping verb ("Nadia hasn’t finished yet, though Tariq has"). Formal style also fronts auxiliaries in negative inversion ("Never have I seen...").',
        keyRules: [
          'Substitute "do/does/did" when echoing simple main verbs ("She studies harder than I do").',
          'When stacking two auxiliaries ("has been waiting"), invert only the FIRST auxiliary in questions ("Has he been waiting?").',
        ],
        examples: [
          'My brother plays chess much better than I do.',
          'Had they checked the forecast, they would have packed coats.',
        ],
      },
    },
    examples: ['do / does / did', 'am / is / are / was / were', 'have / has / had', 'What do you do?'],
    exampleSentences: [
      {
        english: 'She has already reviewed the notes, and I have too.',
        sentenceType: 'affirmative',
        usageContext: 'Auxiliary "has/have" + auxiliary ellipsis',
        highlightFocus: 'has ... reviewed ... have',
        whyCorrect: 'Uses "has" with V3 "reviewed" and echoes "have" cleanly instead of repeating the whole clause.',
      },
      {
        english: 'They did not have enough chairs for every guest.',
        sentenceType: 'negative',
        usageContext: '"Did" as helper + "have" as main verb',
        highlightFocus: 'did not (helper) + have (main)',
        whyCorrect: 'Shows how "did" handles negation even when "have" is the main verb.',
      },
      {
        english: 'Are you waiting for the express train to Lahore?',
        sentenceType: 'interrogative',
        usageContext: 'Auxiliary "Are" inverted before subject + -ing',
        highlightFocus: 'Are ... waiting',
        whyCorrect: 'Moves "Are" in front of "you" to form the question.',
      },
    ],
    realLifeUsage: [
      'Giving natural polite short answers ("Yes, I did", "No, I haven’t") instead of blunt "Yes/No".',
      'Reassuring someone warmly ("I DID lock the door—I checked twice!").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Primary Auxiliaries (be, do, have) vs Modal Auxiliaries (can, must, should)',
        differenceSummary:
          'Primary auxiliaries change form for person/tense (do/does/did, is/are/was) and can also act as main verbs; modals never add -s and never stand alone as main verbs.',
        contrastExampleA: 'Primary: "Does she have time?"',
        contrastExampleB: 'Modal: "Can she attend?" (never "Cans she...?")',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Did she finished her homework, and does he has a pen?',
        correct: 'Did she finish her homework, and does he have a pen?',
        why: 'After "did" and "does", main verbs must return to base form ("finish", "have").',
      },
      {
        incorrect: '"Do you like spicy food?" — "Yes, I am."',
        correct: '"Do you like spicy food?" — "Yes, I do."',
        why: 'Match the short answer to the helper in the question ("Do... -> I do").',
      },
    ],
    guidedPractice: [
      {
        id: 'm05_t04_gp1',
        instruction: 'Decide if the bolded word is acting as a HELPING verb or a MAIN verb.',
        prompt: '1) Do you [do] your homework in the evening? | 2) She [has] lived here since 2020.',
        modelAnswer: '1) First "Do" = helping; bracketed [do] = main verb. | 2) [has] = helping verb supporting "lived".',
      },
    ],
    interactiveExercises: [
      {
        id: 'm05_t04_ex1',
        type: 'fill_in_blank',
        prompt: 'Give a matching short answer: "Have they arrived yet? — Yes, they ______."',
        correctAnswer: 'have',
        acceptableAnswers: ['have'],
        hint: 'Echo the helping verb used to start the question.',
        explanation: 'Questions starting with "Have they...?" take short reply "Yes, they have."',
      },
      {
        id: 'm05_t04_ex2',
        type: 'multiple_choice',
        prompt: 'In which sentence is "has" acting as a MAIN verb rather than a helping verb?',
        options: [
          'She has visited three countries.',
          'The bus has already left.',
          'My uncle has a small bakery near the park.',
          'He has been working since noon.',
        ],
        correctAnswer: 'My uncle has a small bakery near the park.',
        hint: 'Look for the sentence where "has" is the ONLY verb (expressing possession).',
        explanation: 'Here "has" means "owns" with no second verb following it.',
      },
      {
        id: 'm05_t04_ex3',
        type: 'sentence_correction',
        prompt: 'Fix the helper error: "Does your brother knows how to cook?"',
        correctAnswer: 'Does your brother know how to cook?',
        acceptableAnswers: ['Does your brother know how to cook'],
        hint: 'When "Does" already carries the -es, keep the main verb in base form.',
        explanation: 'Drop the -s from "knows" after "Does".',
      },
    ],
    quiz: [
      {
        id: 'm05_t04_q1',
        question: 'Which helper verb is used to form simple questions and negatives for regular action verbs ("work", "live", "study")?',
        options: ['be', 'do / does / did', 'have', 'let'],
        correctIndex: 1,
        explanation: 'Simple tenses borrow "do / does / did" for negatives, questions, and emphasis.',
      },
      {
        id: 'm05_t04_q2',
        question: 'What happens in "Yes, she DOES practice every day"?',
        options: [
          'It is a grammar mistake because "does" only goes in questions.',
          'It uses emphatic "does" to stress that something really is true.',
          '"Practice" becomes a noun.',
          'It shows past time.',
        ],
        correctIndex: 1,
        explanation: 'Placing stressed "do / does / did" before base V1 adds strong positive emphasis.',
      },
    ],
    summary:
      'BE, DO, and HAVE act as helping verbs with other verbs (questions, negatives, continuous, perfect, passive) or stand alone as main verbs.',
  }),

  // 5. Modal Verbs
  buildGrammarLesson({
    id: 'en_gram_m05_t05',
    title: 'Modal Verbs',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 15,
    learningObjectives: [
      'Use core modals (can, could, may, might, must, should, will, would) to express ability, permission, advice, possibility, obligation, and polite requests.',
      'Follow strict modal grammar rules: NO -s ending, NO "to" after pure modals, and NO stacking two modals together.',
      'Distinguish "mustn’t" (prohibition) from "don’t have to" (not necessary).',
    ],
    introduction:
      'Modals add attitude and social nuance to verbs—turning a flat statement into ability ("I can help"), polite permission ("May I ask?"), smart advice ("You should rest"), or obligation ("We must leave now").',
    definition:
      'Modal verbs (can, could, may, might, will, would, shall, should, must) are special helping verbs that pair with a bare base verb (V1) to express ability, possibility, permission, necessity, or politeness.',
    detailedEnglishExplanation:
      'Pure modal verbs follow four rock-solid structural rules: (1) Never add -s ("She can swim", NOT "cans"); (2) Follow directly with bare base verb V1 WITHOUT "to" ("You must go", NOT "must to go"—semi-modal "have to" is separate); (3) Never stack two modals together ("might can" -> "might be able to"; "will must" -> "will have to"); (4) Form questions and negatives directly without "do" ("Should we wait?", "You shouldn’t worry"). Crucial meaning split: "must not / mustn’t" means FORBIDDEN ("You mustn’t park here"), whereas "don’t have to" means OPTIONAL/NOT NEEDED ("You don’t have to bring food—everything is provided").',
    rulesAndStructures: [
      {
        ruleTitle: 'Four Golden Structural Rules of Modals',
        pattern: 'Subject + Modal (no -s) + Bare Base Verb (V1, no "to")',
        explanation:
          'Never insert "to", -s, -ed, or "do/does/did" with pure modals.',
        examples: ['He should practice daily.', 'Could you speak a bit slower?', 'They might arrive late.'],
      },
      {
        ruleTitle: 'Mustn’t vs Don’t Have To',
        pattern: 'mustn’t = NOT ALLOWED (forbidden)  |  don’t have to = NOT NECESSARY (optional)',
        explanation:
          'Confusing these two changes a friendly option into a strict rule!',
        examples: ['"You mustn’t share passwords." (forbidden)', '"You don’t have to print it—digital is fine." (optional)'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Can/could (ability & polite requests), should (advice), and must (strong rules).',
        explanation:
          'Remember: NEVER put "to" after "can", "should", or "must" ("I can swim", NOT "I can to swim").',
        keyRules: [
          'Say "Could you help me?" for extra politeness.',
          'Never add -s for he/she/it ("She must leave", not "musts").',
        ],
        examples: ['Can you swim?', 'You should drink more water.'],
      },
      Intermediate: {
        focus: 'Possibility (may/might/could), "mustn’t vs don’t have to", and future substitutes ("will be able to / will have to").',
        explanation:
          'Because pure modals lack future/infinitive forms, use "be able to" for future ability ("I will be able to join tomorrow") and "have to" for past/future obligation ("We had to wait yesterday").',
        keyRules: [
          'Past of "must" for obligation is "had to" ("I had to leave early").',
          'Never stack "will can" or "will must"—use "will be able to" / "will have to".',
        ],
        examples: [
          'It might rain later, so carry an umbrella.',
          'You don’t have to wake up early tomorrow—it’s Sunday!',
        ],
      },
      Advanced: {
        focus: 'Modals of logical deduction ("must be / can’t be") and past modals of regret/deduction ("should have / might have").',
        explanation:
          'Modals also express certainty about present or past facts: "She’s smiling—she must have passed!" (strong deduction, NOT obligation) vs "She can’t have forgotten" (near impossibility). "Should have + V3" expresses missed past advice ("We should have booked earlier").',
        keyRules: [
          'Negative certainty deduction uses "can’t" ("That can’t be right!"), NOT "mustn’t".',
          'Write "should have / could have / would have" (NEVER "should of").',
        ],
        examples: [
          'The lights are off—everyone must have gone home already.',
          'We should have left ten minutes earlier to beat the rush.',
        ],
      },
    },
    examples: ['can / could', 'may / might', 'should', 'must / have to', 'would', 'should have + V3'],
    exampleSentences: [
      {
        english: 'You should double-check your spelling before submitting the form.',
        sentenceType: 'affirmative',
        usageContext: 'Modal of helpful advice + bare base verb',
        highlightFocus: 'should double-check',
        whyCorrect: 'Places bare base verb "double-check" directly after "should" without "to".',
      },
      {
        english: 'Guests do not have to bring towels because the hotel provides them.',
        sentenceType: 'negative',
        usageContext: '"Do not have to" expressing lack of necessity (optional)',
        highlightFocus: 'do not have to bring',
        whyCorrect: 'Correctly expresses "not necessary" rather than "forbidden" (must not).',
      },
      {
        english: 'Might we reschedule Friday’s call to Monday morning?',
        sentenceType: 'interrogative',
        usageContext: 'Polite formal request using modal inversion',
        highlightFocus: 'Might we reschedule',
        whyCorrect: 'Inverts modal "Might" directly before subject without adding "do".',
      },
    ],
    realLifeUsage: [
      'Asking politely in cafes, offices, and travel ("Could I have the receipt?", "May I open the window?").',
      'Giving friendly health or study recommendations ("You should rest tonight").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Mustn’t vs Don’t Have To',
        differenceSummary:
          '"Mustn’t" = zero permission (don’t do it!); "don’t have to" = zero obligation (do it only if you want).',
        contrastExampleA: 'Prohibition: "You must not cross on a red light."',
        contrastExampleB: 'Optional: "You don’t have to dress formally for the picnic."',
      },
    ],
    comparisonTable: {
      columns: ['Meaning', 'Modal(s)', 'Example'],
      rows: [
        ['Ability / Polite Request', 'can, could, be able to', 'Could you speak a bit slower?'],
        ['Advice / Recommendation', 'should, ought to', 'You should review notes weekly.'],
        ['Possibility / Deduction', 'may, might, must, can’t', 'She isn’t answering—she might be driving.'],
      ],
    },
    commonMistakes: [
      {
        incorrect: 'She can speaks Arabic and must to leave at five.',
        correct: 'She can speak Arabic and must leave at five.',
        why: 'Modals never add -s to themselves or the verb, and never take "to" before V1.',
      },
      {
        incorrect: 'Tomorrow I will can help you, and yesterday I musted stay late.',
        correct: 'Tomorrow I will be able to help you, and yesterday I had to stay late.',
        why: 'Use "will be able to" (never "will can") and "had to" (never "musted").',
      },
    ],
    guidedPractice: [
      {
        id: 'm05_t05_gp1',
        instruction: 'Choose "mustn’t" or "don’t have to" to fit each situation.',
        prompt: '1) Admission is free today, so you ______ pay. | 2) This is a quiet reading zone—you ______ talk loudly.',
        modelAnswer: '1) don’t have to (not needed) | 2) mustn’t (forbidden).',
      },
    ],
    interactiveExercises: [
      {
        id: 'm05_t05_ex1',
        type: 'fill_in_blank',
        prompt: 'Choose the right form: "Admission is optional; students ______ (mustn’t / don’t have to) attend the extra session."',
        correctAnswer: "don't have to",
        acceptableAnswers: ['don’t have to', "don't have to", 'do not have to'],
        hint: 'Is attending forbidden, or simply not required?',
        explanation: '"Don’t have to" means optional / not required.',
      },
      {
        id: 'm05_t05_ex2',
        type: 'multiple_choice',
        prompt: 'Which sentence follows all modal grammar rules?',
        options: [
          'He mights come later.',
          'We should to leave before traffic gets heavy.',
          'Next year she will be able to speak confidently.',
          'Do you can help me with this box?',
        ],
        correctAnswer: 'Next year she will be able to speak confidently.',
        hint: 'Modals take no -s, no "to", no "do", and use "be able to" with "will".',
        explanation: '"Will be able to speak" avoids stacking "will can" and keeps structure clean.',
      },
      {
        id: 'm05_t05_ex3',
        type: 'sentence_correction',
        prompt: 'Fix the modal mistake: "We should of checked the weather before leaving."',
        correctAnswer: 'We should have checked the weather before leaving.',
        acceptableAnswers: ['We should have checked the weather before leaving'],
        hint: 'Replace spoken mishearing "of" with helping verb "have".',
        explanation: 'Past modals always use "should have / could have / would have" + V3, never "of".',
      },
    ],
    quiz: [
      {
        id: 'm05_t05_q1',
        question: 'Which sentence expresses STRONG LOGICAL DEDUCTION (not obligation)?',
        options: [
          'Students must wear ID badges inside the lab.',
          'Look at all those wet umbrellas—it must be raining outside!',
          'You mustn’t touch hot glass.',
          'I must call my mother tonight.',
        ],
        correctIndex: 1,
        explanation: 'Seeing wet umbrellas leads you to conclude logically that it is raining ("must be").',
      },
      {
        id: 'm05_t05_q2',
        question: 'What is the negative opposite of "It must be Tariq at the door" (logical deduction)?',
        options: [
          'It mustn’t be Tariq at the door.',
          'It shouldn’t be Tariq at the door.',
          'It can’t be Tariq at the door—he’s in Karachi!',
          'It doesn’t must be Tariq.',
        ],
        correctIndex: 2,
        explanation: 'Deduction of impossibility uses "can’t be" ("cannot be"), not "mustn’t be".',
      },
    ],
    summary:
      'Modals pair with bare V1 verbs without -s, "to", or "do"—and distinguish "mustn’t" (forbidden) from "don’t have to" (optional).',
  }),

  // 6. Transitive Verbs
  buildGrammarLesson({
    id: 'en_gram_m05_t06',
    title: 'Transitive Verbs',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Identify transitive verbs as verbs that pass their action onto a direct object (answering "whom?" or "what?").',
      'Spot verbs taking TWO objects (ditransitive: indirect person + direct thing, e.g., "give me a pen").',
      'Recognize that ONLY transitive verbs can be turned into passive voice.',
    ],
    introduction:
      'Try saying "I bought." or "She carried." Everyone will immediately ask: "Bought WHAT? Carried WHAT?" Those incomplete-feeling verbs are transitive—they need an object to finish the action.',
    definition:
      'A transitive verb transfers its action directly to one or more objects (nouns or pronouns answering "what?" or "whom?" after the verb).',
    detailedEnglishExplanation:
      'To test if a verb is transitive, ask "Subject + Verb + WHAT/WHOM?" In "Omar repaired the bicycle", "repaired WHAT?" -> "the bicycle" (direct object). Some verbs—called ditransitive verbs (give, send, tell, teach, buy, show)—can take BOTH an indirect object (recipient) and a direct object: "She sent [Tariq] [an email]" OR "She sent [an email] [to Tariq]". Watch out for verbs like "discuss", "explain", "describe", and "enjoy": "discuss" and "enjoy" are directly transitive ("We discussed the plan", NEVER "discussed about the plan"), while "explain" CANNOT put a person directly right after it ("Explain the rule TO me", NEVER "Explain me the rule")!',
    rulesAndStructures: [
      {
        ruleTitle: 'Direct Object Test',
        pattern: 'Subject + Transitive Verb + Direct Object (answers What? / Whom?)',
        explanation:
          'Never leave an obligatory transitive verb hanging without its object ("Did you enjoy it?", NOT bare "Did you enjoy?").',
        examples: ['She opened the window.', 'Did you enjoy the workshop? (NOT "Did you enjoy?")'],
      },
      {
        ruleTitle: 'Two-Object Pattern (Give / Send vs Explain / Suggest)',
        pattern: 'give/send/tell + Person + Thing  |  explain/suggest/describe + Thing + TO + Person',
        explanation:
          'Never place a person directly after "explain", "suggest", or "recommend" without "to"!',
        examples: ['Right: "He gave me a tip."', 'Right: "He explained the tip to me." (NOT "explained me")'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Always adding the missing object after verbs like "like", "enjoy", "bring", and "have".',
        explanation:
          'In English, do not reply "Yes, I like!"—include "it/them": "Yes, I like it!"',
        keyRules: [
          'Follow "enjoy", "buy", "need", and "bring" with a noun or pronoun ("it/them").',
          'Say "Explain it to me", never "Explain me".',
        ],
        examples: ['Did you bring your umbrella? Yes, I brought it.', 'We enjoyed the picnic!'],
      },
      Intermediate: {
        focus: 'Direct transitivity without extra prepositions ("discuss, enter, marry, attend") and "raise vs lay".',
        explanation:
          'Many transitive verbs take their object directly with ZERO preposition: "attend a meeting" (not "attend to a meeting"), "discuss a topic" (not "discuss about"), "enter the room" (not "enter into the room"). Also pair transitive "raise" (lift something) and "lay" (place something down) cleanly!',
        keyRules: [
          'No preposition after: discuss, enter (a room), attend (an event), marry, reach (a place).',
          '"Raise" needs an object ("Raise your hand"); "lay" needs an object ("Lay the book here").',
        ],
        examples: [
          'They discussed the budget for an hour.',
          'Please raise your hand if you have a question.',
        ],
      },
      Advanced: {
        focus: 'Passive eligibility and tricky ditransitive restrictions ("suggest", "describe", "introduce").',
        explanation:
          'Only transitive verbs form passives ("The letter was sent" works; "The accident was happened" is impossible because "happen" is intransitive!). Keep "suggest/explain/describe" strictly followed by the thing/that-clause ("She suggested a solution to us"), never indirect person first.',
        keyRules: [
          'Before turning any verb passive, verify it takes a direct object.',
          'Say "She suggested that we wait" or "suggested a solution to me"—never "suggested me to wait".',
        ],
        examples: [
          'The committee approved the revised guidelines.',
          'Could you describe the error message to our support team?',
        ],
      },
    },
    examples: ['enjoy the meal', 'discuss the topic', 'explain it to me', 'send them an email', 'raise your hand'],
    exampleSentences: [
      {
        english: 'The mentor explained the grammar chart clearly to the new learners.',
        sentenceType: 'affirmative',
        usageContext: 'Transitive "explain" taking direct object + "to + person"',
        highlightFocus: 'explained the grammar chart ... to the new learners',
        whyCorrect: 'Places direct object ("chart") after "explained" and introduces recipients with "to".',
      },
      {
        english: 'We did not discuss that personal issue during the team meeting.',
        sentenceType: 'negative',
        usageContext: 'Directly transitive "discuss" without "about"',
        highlightFocus: 'discuss that personal issue',
        whyCorrect: '"Discuss" connects straight to its object without an extra preposition.',
      },
      {
        english: 'Did you enjoy the documentary about wildlife?',
        sentenceType: 'interrogative',
        usageContext: 'Transitive "enjoy" with required object',
        highlightFocus: 'enjoy the documentary',
        whyCorrect: 'Provides the direct object required by "enjoy".',
      },
    ],
    realLifeUsage: [
      'Asking for clarification naturally ("Could you explain that rule to me?"—NOT "Explain me that rule").',
      'Talking about meetings and travel ("We reached the station early", "We attended the seminar").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Transitive Verb vs Intransitive Verb (Topic 07)',
        differenceSummary:
          'Transitive verbs require a direct object ("build a bridge"); intransitive verbs express complete action without an object ("arrived at noon").',
        contrastExampleA: 'Transitive: "She raised the window." (object: window)',
        contrastExampleB: 'Intransitive: "The sun rose at six." (no object)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Please explain me this rule and discuss about Question 3.',
        correct: 'Please explain this rule to me and discuss Question 3.',
        why: '"Explain" takes "thing + to + person", while "discuss" takes its object directly without "about".',
      },
      {
        incorrect: 'Thanks for the movie recommendation—we really enjoyed!',
        correct: 'Thanks for the movie recommendation—we really enjoyed it!',
        why: '"Enjoy" is transitive and cannot end a clause without an object ("it").',
      },
    ],
    guidedPractice: [
      {
        id: 'm05_t06_gp1',
        instruction: 'Fix any missing object or wrong preposition error.',
        prompt: '1) She suggested me to try the soup. | 2) When did you reach to the airport?',
        modelAnswer: '1) She suggested that I try the soup / suggested the soup to me. | 2) When did you reach the airport?',
      },
    ],
    interactiveExercises: [
      {
        id: 'm05_t06_ex1',
        type: 'sentence_correction',
        prompt: 'Fix the transitive verb error: "Could you explain me how this form works?"',
        correctAnswer: 'Could you explain to me how this form works?',
        acceptableAnswers: [
          'Could you explain how this form works to me?',
          'Could you explain to me how this form works',
        ],
        hint: 'Never place a person pronoun ("me") directly after "explain" without "to".',
        explanation: 'Use "explain to me..." or "explain [something] to me".',
      },
      {
        id: 'm05_t06_ex2',
        type: 'multiple_choice',
        prompt: 'Which sentence uses a transitive verb accurately?',
        options: [
          'We discussed about our vacation plans.',
          'Please lay the keys on the tray.',
          'The price raised yesterday.',
          'Did you enjoy at the party?',
        ],
        correctAnswer: 'Please lay the keys on the tray.',
        hint: '"Lay" means place something down (needs an object: "the keys"); "enjoy" needs an object; "discuss" needs no "about".',
        explanation: 'Transitive "lay" takes direct object "the keys" cleanly.',
      },
      {
        id: 'm05_t06_ex3',
        type: 'identify_form',
        prompt: 'What is the DIRECT OBJECT in "Ayesha sent her cousin a postcard"?',
        options: ['Ayesha', 'her cousin', 'a postcard', 'sent'],
        correctAnswer: 'a postcard',
        hint: 'Ask "Sent WHAT?" (not "Sent to WHOM?").',
        explanation: '"A postcard" is what was actually sent (direct object); "her cousin" is the recipient (indirect object).',
      },
    ],
    quiz: [
      {
        id: 'm05_t06_q1',
        question: 'Which verb can NEVER put an indirect person right after it without "to"?',
        options: ['give', 'tell', 'explain', 'send'],
        correctIndex: 2,
        explanation: '"Give me", "tell me", and "send me" work directly, whereas "explain" requires "explain [it] to me".',
      },
      {
        id: 'm05_t06_q2',
        question: 'Which sentence drops an unnecessary preposition cleanly?',
        options: [
          'We attended to the morning workshop.',
          'They reached to Lahore at midnight.',
          'We entered the quiet library together.',
          'Let’s discuss about your feedback.',
        ],
        correctIndex: 2,
        explanation: '"Enter", "attend", "reach", and "discuss" take their direct objects directly without prepositions.',
      },
    ],
    summary:
      'Transitive verbs transfer action to direct objects ("enjoy it", "discuss it", "explain it to me") and are the verbs eligible for passive voice.',
  }),

  // 7. Intransitive Verbs
  buildGrammarLesson({
    id: 'en_gram_m05_t07',
    title: 'Intransitive Verbs',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Identify intransitive verbs that make complete sense without a direct object (arrive, sleep, happen, rise, fall, exist).',
      'Avoid forcing intransitive verbs into passive voice ("It was happened" -> "It happened").',
      'Distinguish transitive/intransitive lookalike pairs (rise/raise, lie/lay) and dual ambitransitive verbs (open, break, grow).',
    ],
    introduction:
      'Try saying "The baby laughed." or "The train arrived." Does anything feel missing? Nothing! Some verbs express a complete action all by themselves without needing an object.',
    definition:
      'An intransitive verb expresses a complete action or occurrence without taking a direct object (though it may be followed by adverbs or prepositional phrases telling when, where, or how).',
    detailedEnglishExplanation:
      'Common purely intransitive verbs include "arrive, sleep, smile, laugh, happen, occur, exist, disappear, fall, sit, rise, lie (recline)". Remember two crucial grammar consequences: (1) Just because a prepositional phrase follows a verb ("arrived at the station", "slept on the sofa") does NOT make the verb transitive—there is still no direct object! (2) Pure intransitive verbs can NEVER be used in passive voice—never write "What was happened?" or "The accident was occurred"; write "What happened?" and "The accident occurred". Watch also dual verbs ("ambitransitive") like "open", "start", and "grow" that work both ways: "The shop opens at nine" (intransitive) vs "She opened the door" (transitive).',
    rulesAndStructures: [
      {
        ruleTitle: 'No Direct Object · No Passive Voice',
        pattern: 'Subject + Intransitive Verb (+ Adverb / Prepositional Phrase) — NEVER "was happened"',
        explanation:
          'Because there is no direct object to move into subject position, passive voice is impossible for intransitive verbs.',
        examples: ['Right: "A strange thing happened yesterday."', 'Wrong: "A strange thing was happened."'],
      },
      {
        ruleTitle: 'Confusable Pairs: Intransitive vs Transitive',
        pattern: 'Intransitive (no object): rise, lie, sit, fall  |  Transitive (+ object): raise, lay, set, drop',
        explanation:
          'Check whether the subject does it by itself (sun rises, person lies down) or does it TO an object (raise your hand, lay the book down).',
        examples: ['Costs rose last winter.', 'The store raised its prices.'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Everyday intransitive verbs (sleep, arrive, smile, go, come, happen) without passive mistakes.',
        explanation:
          'Ask "What happened?"—NEVER "What was happened?"—and remember "arrive" takes "at/in" ("arrived at the gate"), never a bare place or "to".',
        keyRules: [
          'Always say "It happened", never "It was happened".',
          'Say "arrive at [building/station]" or "arrive in [city/country]" (not "arrive to").',
        ],
        examples: ['Everyone laughed loudly.', 'Our bus arrived at 8:15.'],
      },
      Intermediate: {
        focus: 'Rise vs raise, lie vs lay, and verbs that work BOTH transitively and intransitively ("open, close, run, break").',
        explanation:
          'Many English verbs swing both ways! In "The door opened", "opened" is intransitive (no object); in "Omar opened the door", "opened" is transitive (object: the door). And remember: "lie" (recline) -> past is "lay" -> past participle "lain"; whereas "lay" (put something down) -> "laid" -> "laid"!',
        keyRules: [
          '"Lie down" (rest) has past "lay down"; "lay the book down" (place) has past "laid".',
          'Prepositional phrases ("walked across the park") leave the verb intransitive.',
        ],
        examples: [
          'The sun rose early while mist still lay over the river.',
          'Water boils at 100°C (intransitive) vs Boil the water first (transitive).',
        ],
      },
      Advanced: {
        focus: 'Ergative/ambitransitive verbs in academic/news prose and avoiding passive-intransitive slips.',
        explanation:
          'In scientific and journalistic English, verbs like "increase, decline, melt, dissolve, improve" function intransitively ("Inflation fell sharply") without blaming an agent, alongside purely intransitive academic verbs ("emerge, persist, vanish, stem from").',
        keyRules: [
          'Never make "disappear", "emerge", "consist", or "occur" passive ("The error occurred", NOT "was occurred").',
          'Keep "rise/arise" (intransitive) distinct from "raise/arouse" (transitive).',
        ],
        examples: [
          'Several unexpected challenges arose during testing.',
          'Gradually, the tension in the room subsided.',
        ],
      },
    },
    examples: ['arrive at noon', 'happen', 'sleep soundly', 'rise', 'lie down', 'disappear'],
    exampleSentences: [
      {
        english: 'The morning mist disappeared quickly as the sun rose.',
        sentenceType: 'affirmative',
        usageContext: 'Two intransitive verbs ("disappeared", "rose") with no objects',
        highlightFocus: 'disappeared ... rose',
        whyCorrect: 'Both verbs express complete actions without direct objects or passive "was".',
      },
      {
        english: 'That sudden power outage did not happen because of the storm.',
        sentenceType: 'negative',
        usageContext: 'Intransitive "happen" in negative past simple',
        highlightFocus: 'did not happen',
        whyCorrect: 'Keeps "happen" active rather than ungrammatical passive "was not happened".',
      },
      {
        english: 'What time did your cousin’s flight arrive in Islamabad?',
        sentenceType: 'interrogative',
        usageContext: 'Intransitive "arrive" + prepositional phrase ("in Islamabad")',
        highlightFocus: 'arrive in Islamabad',
        whyCorrect: 'Uses preposition "in" before a city; "arrive" takes no direct object.',
      },
    ],
    realLifeUsage: [
      'Reporting events and news cleanly ("What happened?", "A problem occurred").',
      'Talking naturally about sleep, travel arrivals, and weather ("The rain stopped").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Rise / Lie (Intransitive) vs Raise / Lay (Transitive)',
        differenceSummary:
          'Subject rises or lies down by itself; subject raises or lays an OBJECT.',
        contrastExampleA: 'Intransitive: "Temperatures rose yesterday, so I lay down to rest."',
        contrastExampleB: 'Transitive: "They raised the flag and laid the mats on the grass."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'An accident was happened near the bridge last night.',
        correct: 'An accident happened near the bridge last night.',
        why: '"Happen" is intransitive and can never be made passive with "was".',
      },
      {
        incorrect: 'Please rise your hand before speaking, and lie the book on my desk.',
        correct: 'Please raise your hand before speaking, and lay the book on my desk.',
        why: 'When there is a direct object ("your hand", "the book"), use transitive "raise" and "lay".',
      },
    ],
    guidedPractice: [
      {
        id: 'm05_t07_gp1',
        instruction: 'Label the verb as TRANSITIVE or INTRANSITIVE.',
        prompt: '1) She slept peacefully for eight hours. | 2) She closed the curtains quietly.',
        modelAnswer: '1) Intransitive ("peacefully" & "for eight hours" are adverbial, no object). | 2) Transitive (direct object: "the curtains").',
      },
    ],
    interactiveExercises: [
      {
        id: 'm05_t07_ex1',
        type: 'sentence_correction',
        prompt: 'Fix the impossible passive error: "Do you know what was happened at the station?"',
        correctAnswer: 'Do you know what happened at the station?',
        acceptableAnswers: ['Do you know what happened at the station'],
        hint: '"Happen" is an intransitive verb.',
        explanation: 'Remove "was"—intransitive verbs like "happen" and "occur" cannot take passive voice.',
      },
      {
        id: 'm05_t07_ex2',
        type: 'fill_in_blank',
        prompt: 'Choose the intransitive verb: "After lunch, I need to ______ (lie / lay) down for twenty minutes."',
        correctAnswer: 'lie',
        acceptableAnswers: ['lie'],
        hint: 'Are you placing an object down, or resting yourself with no direct object?',
        explanation: '"Lie down" is intransitive (no object); "lay" requires a direct object.',
      },
      {
        id: 'm05_t07_ex3',
        type: 'multiple_choice',
        prompt: 'In which sentence is "started" acting INTRANSITIVELY?',
        options: [
          'Omar started his car early.',
          'They started a small study club.',
          'The lecture started promptly at nine.',
          'She started the project yesterday.',
        ],
        correctAnswer: 'The lecture started promptly at nine.',
        hint: 'Find the sentence with NO direct object ("started WHAT?") after "started".',
        explanation: 'Here "The lecture started" has no object; "promptly" and "at nine" tell how and when.',
      },
    ],
    quiz: [
      {
        id: 'm05_t07_q1',
        question: 'Which verb below CANNOT be placed in passive voice ("was ___")?',
        options: ['write', 'build', 'occur', 'repair'],
        correctIndex: 2,
        explanation: '"Occur" is strictly intransitive (no object), so "was occurred" is always ungrammatical.',
      },
      {
        id: 'm05_t07_q2',
        question: 'Why is "He walked in the park" still an intransitive verb sentence?',
        options: [
          'Because "park" is a direct object',
          'Because "in the park" is a prepositional phrase showing place, not a direct object',
          'Because "walked" is a linking verb',
          'Because "walked" is past tense',
        ],
        correctIndex: 1,
        explanation: 'Prepositional phrases answer "where?", not "what/whom?", so "walked" remains intransitive here.',
      },
    ],
    summary:
      'Intransitive verbs complete their meaning without a direct object, never take passive voice, and stay distinct from transitive partners like raise/lay.',
  }),

  // 8. Regular Verbs
  buildGrammarLesson({
    id: 'en_gram_m05_t08',
    title: 'Regular Verbs',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Form past (V2) and past participle (V3) forms of regular verbs predictably with -ed / -d / -ied.',
      'Apply consonant-doubling spelling rules (stop -> stopped, plan -> planned) accurately.',
      'Pronounce regular -ed endings cleanly with the three natural sounds (/t/, /d/, /ɪd/).',
    ],
    introduction:
      'Good news: thousands of English verbs—including nearly every brand-new verb like "texted", "googled", and "uploaded"—follow one simple regular pattern!',
    definition:
      'A regular verb forms both its simple past (V2) and past participle (V3) by adding -ed (or -d / -ied) to its base form (V1).',
    detailedEnglishExplanation:
      'Four spelling rules cover every regular verb: (1) Default: add -ed ("walk -> walked"); (2) Ends in -e: add -d only ("smile -> smiled"); (3) Consonant + y: drop y and add -ied ("study -> studied", while vowel + y keeps y: "play -> played"); (4) One-syllable CVC (Consonant-Vowel-Consonant): double the final consonant ("stop -> stopped", "plan -> planned", except never double w/x/y: "showed", "fixed"). Pronunciation secret: NEVER pronounce -ed as an extra "-id" syllable on every verb! Only add the extra /ɪd/ syllable after /t/ or /d/ sounds ("wanted, needed"). After voiceless sounds (/k, p, s, sh, ch, f/), -ed sounds like a crisp /t/ ("worked, watched"); everywhere else it sounds like a soft /d/ ("played, lived"). (For full past & perfect tense usage, see Module 12.)',
    rulesAndStructures: [
      {
        ruleTitle: 'Four -ed Spelling Patterns',
        pattern: '+ed (default) | -e -> +d | Consonant+y -> -ied | Stressed CVC -> double + ed',
        explanation:
          'Check the final two letters of the base verb before adding -ed.',
        examples: ['open -> opened', 'bake -> baked', 'try -> tried (vs stay -> stayed)', 'stop -> stopped'],
      },
      {
        ruleTitle: 'Three Sounds of "-ed"',
        pattern: 'After t/d -> /ɪd/ (needed) | After voiceless p,k,f,s,sh,ch -> /t/ (washed) | Voiced -> /d/ (cleaned)',
        explanation:
          'Saying "work-ed" as two syllables sounds unnatural; say "workt" in one smooth syllable!',
        examples: ['/ɪd/: waited, decided', '/t/: helped, watched, laughed', '/d/: called, studied, lived'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Basic -ed, -d, and -ied spelling + avoiding extra syllables on words like "walked" and "cooked".',
        explanation:
          'Practice saying "I cooked" and "We watched" in ONE syllable, saving the extra "-id" syllable only for verbs ending in -t or -d like "started" and "needed".',
        keyRules: [
          'Drop -y after a consonant ("carry -> carried"); keep -y after a vowel ("enjoy -> enjoyed").',
          'Remember: V2 and V3 of regular verbs look identical ("I called" / "I have called").',
        ],
        examples: ['We watched a short film.', 'She carried the bag upstairs.'],
      },
      Intermediate: {
        focus: 'Two-syllable stress rule for doubling consonants ("prefer -> preferred" vs "visit -> visited").',
        explanation:
          'Why does "prefer" double the r ("preferred"), whereas "visit" and "listen" stay single ("visited", "listened")? Because in two-syllable verbs, you double ONLY when the FINAL syllable is stressed!',
        keyRules: [
          'Stress on last syllable: pre-FER -> preferred | oc-CUR -> occurred.',
          'Stress on first syllable: VIS-it -> visited | LIS-ten -> listened | OP-en -> opened.',
        ],
        examples: [
          'They preferred the quieter corner table.',
          'We visited the museum and listened to the guide.',
        ],
      },
      Advanced: {
        focus: 'UK vs US -l doubling ("travelled/traveled") and avoiding irregularizing regular verbs.',
        explanation:
          'Notice UK style doubles final -l before -ed even on unstressed syllables ("travelled, cancelled"), while US style keeps a single -l ("traveled, canceled"). Stay consistent with your chosen standard! Also watch verbs that are strictly regular in modern standard English: "dragged" (not "drug"), "sneaked" (preferred over informal "snuck" in formal writing), "hanged" (for execution) vs "hung" (pictures).',
        keyRules: [
          'Keep -l doubling consistent (US single-l vs UK double-l).',
          'Never invent irregular pasts for regular verbs ("cast" stays "cast", while "drag" -> "dragged").',
        ],
        examples: [
          'We traveled overnight and arrived refreshed. (US consistent)',
          'The announcement cancelled all afternoon flights. (UK consistent)',
        ],
      },
    },
    examples: ['worked (/t/)', 'cleaned (/d/)', 'needed (/ɪd/)', 'studied', 'stopped', 'preferred'],
    exampleSentences: [
      {
        english: 'She planned the whole schedule and emailed every team member.',
        sentenceType: 'affirmative',
        usageContext: 'CVC doubling ("planned") + standard -ed ("emailed")',
        highlightFocus: 'planned, emailed',
        whyCorrect: '"Plan" doubles the final "n" before -ed; "email" adds plain -ed.',
      },
      {
        english: 'He did not reply until we called him twice.',
        sentenceType: 'negative',
        usageContext: 'Base V1 after "did not" vs regular -ed in affirmative clause',
        highlightFocus: 'did not reply ... called',
        whyCorrect: 'Uses base "reply" after "did not" and regular V2 "called" in the second clause.',
      },
      {
        english: 'Have you tried our new pronunciation button yet?',
        sentenceType: 'interrogative',
        usageContext: 'Consonant+y -> -ied regular V3 participle',
        highlightFocus: 'tried',
        whyCorrect: '"Try" drops y and adds -ied cleanly in both past and past participle.',
      },
    ],
    realLifeUsage: [
      'Pronouncing everyday past-tense stories smoothly without adding extra syllables to "asked" or "worked".',
      'Spelling past verbs accurately in emails and workplace updates.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Regular Verbs vs Irregular Verbs (Topic 09)',
        differenceSummary:
          'Regular verbs add -ed/-d/-ied predictably for both V2 and V3; irregular verbs change vowels or words unpredictably.',
        contrastExampleA: 'Regular: "cook -> cooked -> cooked"',
        contrastExampleB: 'Irregular: "write -> wrote -> written"',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Yesterday I studyed hard, stoped early, and enjoyied dinner.',
        correct: 'Yesterday I studied hard, stopped early, and enjoyed dinner.',
        why: 'Consonant+y -> studied; CVC -> stopped; vowel+y keeps y -> enjoyed.',
      },
      {
        incorrect: 'They visitted our office and prefered tea.',
        correct: 'They visited our office and preferred tea.',
        why: '"Visit" stresses the first syllable (single t: visited); "prefer" stresses the second syllable (double r: preferred).',
      },
    ],
    guidedPractice: [
      {
        id: 'm05_t08_gp1',
        instruction: 'Spell the regular past form (V2) AND identify its final sound (/t/, /d/, or /ɪd/).',
        prompt: '1) wash | 2) carry | 3) wait | 4) plan',
        modelAnswer: '1) washed (/t/) | 2) carried (/d/) | 3) waited (/ɪd/) | 4) planned (/d/).',
      },
    ],
    interactiveExercises: [
      {
        id: 'm05_t08_ex1',
        type: 'fill_in_blank',
        prompt: 'Spell the past tense of "cry": "The baby ______ (cry) until her mother picked her up."',
        correctAnswer: 'cried',
        acceptableAnswers: ['cried'],
        hint: 'Consonant "r" + "y" shifts to -ied.',
        explanation: 'Drop "y" after a consonant and add -ied: "cried".',
      },
      {
        id: 'm05_t08_ex2',
        type: 'multiple_choice',
        prompt: 'Which regular past verb is pronounced with an EXTRA /ɪd/ syllable?',
        options: ['worked', 'watched', 'played', 'decided'],
        correctAnswer: 'decided',
        hint: 'Only base verbs ending in a /t/ or /d/ sound add the extra /ɪd/ syllable.',
        explanation: '"Decide" ends in a /d/ sound, so "decided" adds /ɪd/ ("de-ci-ded").',
      },
      {
        id: 'm05_t08_ex3',
        type: 'sentence_correction',
        prompt: 'Fix the regular spelling errors: "She copyed the notes and stoped by the library."',
        correctAnswer: 'She copied the notes and stopped by the library.',
        acceptableAnswers: ['She copied the notes and stopped by the library'],
        hint: 'Check consonant+y ("copy") and CVC doubling ("stop").',
        explanation: '"Copy" -> "copied" (-ied) and "stop" -> "stopped" (double p).',
      },
    ],
    quiz: [
      {
        id: 'm05_t08_q1',
        question: 'Which past spelling is CORRECT?',
        options: ['plaied', 'occured', 'visited', 'hoped -> hopped (meaning wished)'],
        correctIndex: 2,
        explanation: '"Visit" stresses the first syllable, so it stays single-t ("visited"); "played", "occurred", and "hoped" are the right spellings for the others.',
      },
      {
        id: 'm05_t08_q2',
        question: 'Why does "helped" sound like /helpt/ in natural English?',
        options: [
          'Because "help" is irregular',
          'Because /p/ is a voiceless sound, turning -ed into a crisp /t/ without an extra syllable',
          'Because it is plural',
          'Because British and American English drop -ed',
        ],
        correctIndex: 1,
        explanation: 'After voiceless consonants (p, k, s, f, sh, ch), -ed naturally sounds like /t/.',
      },
    ],
    summary:
      'Regular verbs form V2 and V3 with -ed/-d/-ied (doubling stressed CVC endings) and pronounce -ed as /t/, /d/, or /ɪd/.',
  }),

  // 9. Irregular Verbs (Base, Past, Past Participle)
  buildGrammarLesson({
    id: 'en_gram_m05_t09',
    title: 'Irregular Verbs (Base, Past, Past Participle)',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 16,
    learningObjectives: [
      'Master the three principal forms (V1 Base · V2 Simple Past · V3 Past Participle) of high-frequency irregular verbs.',
      'Group irregular verbs into memorable sound families instead of memorizing blindly.',
      'Never use V2 simple past ("went, saw, wrote") after "have/has/had" or passive "be"—always use V3 ("gone, seen, written").',
    ],
    introduction:
      'Why do we say "I went" instead of "I goed"? English’s oldest everyday verbs—go, see, eat, write, take, buy—have irregular past forms that become effortless once you learn them in rhythmic families.',
    definition:
      'An irregular verb does not form its past tense (V2) and past participle (V3) with -ed, instead changing internally (go/went/gone, write/wrote/written) or keeping the same form (cut/cut/cut).',
    detailedEnglishExplanation:
      'Learning irregular verbs by PATTERN cuts memory work in half: (1) All-three-same: cut/cut/cut, put/put/put, cost/cost/cost, read/read/read (spelling stays, vowel shifts to /red/); (2) V2=V3 match: buy/bought/bought, bring/brought/brought, teach/taught/taught, keep/kept/kept, feel/felt/felt; (3) i-a-u vowel trio: sing/sang/sung, drink/drank/drunk, begin/began/begun; (4) -en past participles: write/wrote/written, speak/spoke/spoken, take/took/taken, eat/ate/eaten, see/saw/seen. Critical grammar distinction: V2 ("wrote, ate, went") stands ALONE in simple past ("She wrote an email"), whereas V3 ("written, eaten, gone") MUST follow helping verbs "have/has/had" or passive "be" ("She has written an email", "The email was written"). (See Module 12 for full tense formulas.)',
    rulesAndStructures: [
      {
        ruleTitle: 'Four Memorable Irregular Verb Patterns',
        pattern: 'AAA (put/put/put) · ABB (buy/bought/bought) · i-a-u (swim/swam/swum) · -en V3 (give/gave/given)',
        explanation:
          'Practice each trio aloud together ("speak, spoke, spoken") so your ear catches mistakes automatically.',
        examples: ['let / let / let', 'catch / caught / caught', 'ring / rang / rung', 'break / broke / broken'],
      },
      {
        ruleTitle: 'Never Mix V2 and V3 Roles',
        pattern: 'No helper -> V2 ("I saw him") | After have/has/had or passive be -> V3 ("I have seen him")',
        explanation:
          'Saying "I have went" or "It was wrote" swaps V2 into V3’s slot.',
        examples: ['Right: "He has gone home."', 'Wrong: "He has went home."'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Top 25 daily irregulars (be, have, do, go, come, see, eat, drink, take, give, buy, make, say, get).',
        explanation:
          'Do not add -ed to irregular verbs ("buyed" -> "bought", "goed" -> "went", "eated" -> "ate")!',
        keyRules: [
          'Remember AAA verbs never add -ed ("Yesterday I put", NOT "putted"; "cut", NOT "cutted").',
          'Pronounce past "read" like the color "red".',
        ],
        examples: ['I bought fresh fruit yesterday.', 'She went home at five.'],
      },
      Intermediate: {
        focus: 'Separating V2 vs V3 accurately ("spoke/spoken", "broke/broken", "drank/drunk") and confusable pairs.',
        explanation:
          'Watch pairs learners mix up: "lose / lost / lost" (never "losed"), "choose / chose / chosen" (double o in V1, single o in V2/V3!), and "fly / flew / flown" vs "flow / flowed / flowed" (rivers!).',
        keyRules: [
          'Always use V3 after "have/has/had" ("have chosen", "had eaten", "has broken").',
          'Note "find -> found -> found" (lost item) vs regular "found -> founded -> founded" (establish a school/company!).',
        ],
        examples: [
          'Have you spoken with the advisor yet?',
          'The river flowed calmly beside the founded town.',
        ],
      },
      Advanced: {
        focus: 'Subtle pairs ("lie/lay/lain" vs "lay/laid/laid", "hang/hung" vs "hanged") and UK/US participle variants.',
        explanation:
          'Master English’s trickiest triad: LIE (recline: lie / lay / lain) vs LAY (put object down: lay / laid / laid). Also notice UK vs US variants like "got / gotten" (US uses "have gotten" for acquiring/becoming, while keeping "have got" for possession; UK uses "have got" for both).',
        keyRules: [
          'Hang a picture/coat -> hung/hung; hang (execute) -> hanged/hanged.',
          'Check US "learned/dreamed/burned" vs UK "learnt/dreamt/burnt" (both acceptable; stay consistent).',
        ],
        examples: [
          'She has lain awake worrying, yet now she has laid those worries aside.',
          'Our fluency has gotten noticeably smoother this month.',
        ],
      },
    },
    examples: ['go / went / gone', 'write / wrote / written', 'buy / bought / bought', 'cut / cut / cut'],
    exampleSentences: [
      {
        english: 'She wrote three clear drafts and has chosen the best one.',
        sentenceType: 'affirmative',
        usageContext: 'Separating V2 ("wrote") from V3 ("chosen") cleanly',
        highlightFocus: 'wrote (V2) ... has chosen (V3)',
        whyCorrect: 'Uses V2 alone in simple past and V3 after helper "has".',
      },
      {
        english: 'I did not know that they had already gone to the airport.',
        sentenceType: 'negative',
        usageContext: 'Base V1 after "did not" + V3 after "had"',
        highlightFocus: 'did not know ... had ... gone',
        whyCorrect: 'Restores base "know" after "did not" and pairs "had" with V3 "gone" (not "went").',
      },
      {
        english: 'Have you ever eaten spicy mango salad?',
        sentenceType: 'interrogative',
        usageContext: 'V3 past participle in experience question',
        highlightFocus: 'Have ... eaten',
        whyCorrect: 'Pairs helper "Have" with V3 "eaten", never V2 "ate".',
      },
    ],
    realLifeUsage: [
      'Telling everyday stories smoothly ("I woke up, drank tea, took the bus, and met my friend").',
      'Describing completed work ("I have sent the file and spoken with the client").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'V2 (Simple Past) vs V3 (Past Participle)',
        differenceSummary:
          'V2 works alone in simple past statements; V3 requires a helper (have/has/had or passive be).',
        contrastExampleA: 'V2 alone: "I drank two cups of tea yesterday."',
        contrastExampleB: 'Helper + V3: "I have drunk two cups of tea today."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'I buyed a jacket yesterday, and someone has took my umbrella.',
        correct: 'I bought a jacket yesterday, and someone has taken my umbrella.',
        why: '"Buy" is irregular ("bought"), and after "has" you must use V3 ("taken"), not V2 ("took").',
      },
      {
        incorrect: 'The little boy hurted his knee and putted a bandage on it.',
        correct: 'The little boy hurt his knee and put a bandage on it.',
        why: 'Both "hurt" and "put" belong to the AAA group—they stay identical in V1, V2, and V3.',
      },
    ],
    guidedPractice: [
      {
        id: 'm05_t09_gp1',
        instruction: 'Supply the V2 (Past) and V3 (Past Participle) for each irregular verb.',
        prompt: '1) speak | 2) teach | 3) begin | 4) cost',
        modelAnswer: '1) spoke / spoken | 2) taught / taught | 3) began / begun | 4) cost / cost.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm05_t09_ex1',
        type: 'fill_in_blank',
        prompt: 'Insert the correct V3 form of "write": "That helpful email was ______ (write) by our coordinator."',
        correctAnswer: 'written',
        acceptableAnswers: ['written'],
        hint: 'After passive "was", use V3 (not V2 "wrote").',
        explanation: 'Write -> wrote (V2) -> written (V3). Passive voice requires V3.',
      },
      {
        id: 'm05_t09_ex2',
        type: 'multiple_choice',
        prompt: 'Which sentence uses irregular V2 and V3 verbs accurately?',
        options: [
          'She has went to the pharmacy.',
          'We swum across the pool yesterday.',
          'Have you ever seen the northern lights?',
          'He choosed the green folder.',
        ],
        correctAnswer: 'Have you ever seen the northern lights?',
        hint: 'Check V2 ("swam", "chose") and V3 ("gone", "seen").',
        explanation: '"Have + seen" accurately pairs the helper with V3 "seen".',
      },
      {
        id: 'm05_t09_ex3',
        type: 'sentence_correction',
        prompt: 'Fix both irregular verb mistakes: "I catched the early train, and my cousin has already ate breakfast."',
        correctAnswer: 'I caught the early train, and my cousin has already eaten breakfast.',
        acceptableAnswers: ['I caught the early train, and my cousin has already eaten breakfast'],
        hint: '"Catch" -> "caught", and after "has" use V3 of "eat".',
        explanation: '"Caught" is the irregular past of "catch", and "eaten" is the V3 form required after "has".',
      },
    ],
    quiz: [
      {
        id: 'm05_t09_q1',
        question: 'Which trio follows the AAA pattern (V1, V2, and V3 keep the same spelling)?',
        options: [
          'think / thought / thought',
          'cut / cut / cut',
          'ring / rang / rung',
          'break / broke / broken',
        ],
        correctIndex: 1,
        explanation: '"Cut, put, shut, hurt, cost, hit, let" stay identical across V1, V2, and V3.',
      },
      {
        id: 'm05_t09_q2',
        question: 'Which sentence correctly handles the verb "lay / lie"?',
        options: [
          'Yesterday I laid on the sofa for an hour to rest.',
          'She lay the groceries carefully on the kitchen counter.',
          'He has lain awake since four in the morning.',
          'Please lie your keys on the table.',
        ],
        correctIndex: 2,
        explanation: '"Lie (recline) -> lay -> lain" takes no object, so "has lain awake" is exact.',
      },
    ],
    summary:
      'Learn irregular verbs in sound families (AAA, ABB, i-a-u, -en), using V2 alone for simple past and V3 after "have" or passive "be".',
  }),
];
