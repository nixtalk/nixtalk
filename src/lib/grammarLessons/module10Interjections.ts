import { AcademyLessonContentSchema } from '../../types/englishAcademy';
import { buildGrammarLesson } from './lessonBuilder';

export const MODULE_10_LESSONS: AcademyLessonContentSchema[] = [
  buildGrammarLesson({
    id: 'en_gram_m10_t01',
    title: 'What are Interjections?',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 10,
    learningObjectives: [
      'Define interjections and explain how they express sudden emotion, reaction, or hesitation.',
      'Recognize that interjections stand grammatically independent from the rest of the sentence.',
      'Identify interjections in dialogues, stories, and everyday spoken English.',
    ],
    introduction:
      'When someone drops a plate and shouts "Oops!" or opens a surprise gift and gasps "Wow!", they are using interjections—the emotional sparks of everyday English.',
    definition:
      'An interjection is a word or short phrase used to express sudden emotion, reaction, greeting, or hesitation, without any grammatical connection to the clause around it.',
    detailedEnglishExplanation:
      'Unlike nouns, verbs, or conjunctions, an interjection does not act as a subject, object, modifier, or clause connector. You can remove an interjection from a sentence and the remaining sentence stays completely grammatical. Interjections express strong feelings (joy, shock, pain), polite social signals (hello, excuse me), or thinking pauses (um, well). Because they reflect spontaneous voice, they appear constantly in speech, text messages, scripts, and dialogue—and rarely in formal reports.',
    rulesAndStructures: [
      {
        ruleTitle: 'Grammatical Independence Test',
        pattern: 'Interjection + ! / , + Complete Sentence',
        explanation:
          'Delete the interjection; if the remaining words still form a complete grammatical sentence, the removed word is functioning as an interjection.',
        examples: [
          'Wow, that sunset is incredible!',
          'Ouch! I stubbed my toe on the chair.',
        ],
      },
      {
        ruleTitle: 'Position in Sentences',
        pattern: 'Usually initial; occasionally medial or final',
        explanation:
          'Interjections most often open an utterance, though mild ones can sit inside or at the end for conversational reaction.',
        examples: [
          'Well, let’s check the map again.',
          'We missed the early bus, alas.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Recognizing common emotional and greeting interjections.',
        explanation:
          'Learn high-frequency words like "Wow!", "Ouch!", "Oops!", "Hey!", and "Oh!" and notice how they express instant feelings.',
        keyRules: [
          'Interjections do not need a verb or subject.',
          'Use an exclamation mark for strong emotion and a comma for mild feeling.',
        ],
        examples: [
          'Oops! I spilled some water.',
          'Oh, I forgot my umbrella.',
        ],
      },
      Intermediate: {
        focus: 'Separating interjections from adverbs and discourse markers.',
        explanation:
          'A word like "well" is an adverb in "She sings well", but an interjection/discourse opener in "Well, I did not expect that." Context tells you whether the word links grammatically to the verb or stands apart.',
        keyRules: [
          'Check whether the word modifies a verb/noun or stands outside sentence grammar.',
          'Understand tone: "Aha!" (discovery), "Phew!" (relief), "Yikes!" (alarm).',
        ],
        examples: [
          'Phew, we reached the platform just in time!',
          'She knows the rules well. (adverb, not interjection)',
        ],
      },
      Advanced: {
        focus: 'Pragmatic nuance in dialogue, fiction, and spoken discourse analysis.',
        explanation:
          'Interjections perform pragmatic work—softening disagreement ("Well, actually..."), signaling active listening ("Mm-hmm", "Aha"), or encoding register ("Cheers!", "Indeed!", "Alas,"). In literary writing, choose interjections sparingly to convey voice without cluttering prose.',
        keyRules: [
          'Distinguish vocal response tokens ("Oh", "Ah") signaling new vs expected information.',
          'Avoid interjections in formal academic or legal exposition unless quoting speech.',
        ],
        examples: [
          'Oh, so you already submitted the form? (new-information marker)',
          'Indeed, the committee reached a unanimous decision.',
        ],
      },
    },
    examples: ['Wow!', 'Oops!', 'Ouch!', 'Oh,', 'Phew!', 'Well,'],
    exampleSentences: [
      {
        english: 'Hooray! Our team finally won the championship.',
        usageContext: 'Strong excitement with exclamation mark',
        highlightFocus: 'Hooray!',
        whyCorrect: '"Hooray" expresses sudden joy and stands apart from the full sentence.',
      },
      {
        english: 'Oh, I thought the meeting started at ten.',
        usageContext: 'Mild realization separated by a comma',
        highlightFocus: 'Oh,',
        whyCorrect: 'A mild tone takes a comma rather than an exclamation mark.',
      },
      {
        english: 'Wait—did you hear that noise?',
        sentenceType: 'interrogative',
        usageContext: 'Conversational attention interjection before a question',
        highlightFocus: 'Wait—',
        whyCorrect: '"Wait" pauses the conversation before the question begins.',
      },
      {
        english: 'Phew, I found my passport at the bottom of the bag.',
        usageContext: 'Relief after stress',
        highlightFocus: 'Phew,',
        whyCorrect: '"Phew" conveys sudden relief independently of the clause.',
      },
    ],
    realLifeUsage: [
      'Reacting naturally in voice calls and chats: "Aha, now that makes total sense!"',
      'Showing empathy or surprise in conversation without sounding robotic.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Interjection vs Adverb',
        differenceSummary:
          'An adverb modifies a verb, adjective, or clause grammatically; an interjection stands outside sentence structure to voice emotion.',
        contrastExampleA: 'Well, let us try again. (interjection)',
        contrastExampleB: 'You explained that very well. (adverb modifying "explained")',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Wow I passed the test!',
        correct: 'Wow! I passed the test! (or: Wow, I passed the test!)',
        why: 'Always separate an interjection from the following clause with a comma or exclamation mark.',
      },
      {
        incorrect: 'Dear Manager, Wow! I am writing to apply for the job.',
        correct: 'Dear Manager, I am writing to apply for the job.',
        why: 'Avoid casual interjections in formal letters and business applications.',
      },
    ],
    guidedPractice: [
      {
        id: 'm10_t01_gp1',
        instruction: 'Add an appropriate interjection and punctuation.',
        prompt: '___ I forgot to turn off the oven!',
        modelAnswer: 'Oops! I forgot to turn off the oven! (or: Oh no! ...)',
      },
      {
        id: 'm10_t01_gp2',
        instruction: 'Identify whether "Good" is an interjection or adjective.',
        prompt: '"Good! Now let us open chapter two."',
        modelAnswer: 'Interjection — it stands alone as a reaction before a separate sentence.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm10_t01_ex1',
        type: 'multiple_choice',
        prompt: 'Which word in "Ouch! That kettle is boiling hot." is the interjection?',
        options: ['That', 'Ouch', 'boiling', 'hot'],
        correctAnswer: 'Ouch',
        hint: 'Look for the word expressing sudden pain with no grammatical tie to the rest.',
        explanation: '"Ouch" expresses sudden pain and stands independent of the sentence.',
      },
      {
        id: 'm10_t01_ex2',
        type: 'identify_form',
        prompt: 'In which sentence is "Well" used as an interjection?',
        options: [
          'She speaks English well.',
          'The well behind the house is dry.',
          'Well, I guess we should leave now.',
          'Everything went well today.',
        ],
        correctAnswer: 'Well, I guess we should leave now.',
        hint: 'Check where "well" opens a reaction separated by a comma.',
        explanation: 'At the start before a comma, "Well" expresses mild hesitation/transition outside clause grammar.',
      },
      {
        id: 'm10_t01_ex3',
        type: 'sentence_correction',
        prompt: 'Add missing punctuation: "Hey don’t forget your keys on the counter!"',
        correctAnswer: 'Hey, don’t forget your keys on the counter!',
        acceptableAnswers: ['Hey! Don’t forget your keys on the counter!'],
        hint: 'Separate the attention interjection "Hey" from the command.',
        explanation: 'Interjections must be set off with a comma or exclamation mark.',
      },
    ],
    quiz: [
      {
        id: 'm10_t01_q1',
        question: 'What makes an interjection grammatically unique among parts of speech?',
        options: [
          'It must always end a sentence.',
          'It always modifies a noun.',
          'It has no grammatical connection to the words around it.',
          'It always comes in pairs.',
        ],
        correctIndex: 2,
        explanation: 'Interjections stand syntactically independent from the main clause.',
      },
      {
        id: 'm10_t01_q2',
        question: 'Which statement is true about interjections?',
        options: [
          'They should appear in every paragraph of an academic essay.',
          'They express sudden emotion, reaction, or hesitation mainly in speech and dialogue.',
          'They always require past tense verbs.',
          'They can never be punctuated with a comma.',
        ],
        correctIndex: 1,
        explanation: 'Interjections belong primarily to speech, chat, and dialogue, and take either commas or exclamation marks.',
      },
    ],
    summary:
      'Interjections are grammatically independent words or short expressions (Wow!, Oops!, Oh,) used to show instant emotion, reaction, or conversational pauses.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m10_t02',
    title: 'Primary Interjections',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 10,
    learningObjectives: [
      'Identify primary interjections—words created solely as emotional exclamations (ouch, wow, oops, phew, uh-oh).',
      'Spell common English primary interjections accurately.',
      'Use them naturally to express surprise, relief, pain, disgust, or hesitation.',
    ],
    introduction:
      'Some words exist ONLY to be interjections—they are never used as ordinary nouns, verbs, or adjectives. Linguists call these pure emotional sounds "primary interjections".',
    definition:
      'A primary interjection is a word coined exclusively as an exclamation or vocal reaction that cannot function as another part of speech in standard grammar.',
    detailedEnglishExplanation:
      'Words such as "ouch", "oops", "phew", "yuck", "yay", "aha", "hmm", "shh", "eh", and "wow" (in its core exclamation origin) belong strictly to the interjection family. You do not conjugate them ("ouched"), make them plural, or use them as subjects in normal sentences. Notice how many primary interjections use sound symbolism (onomatopoeia): "shh" sounds like quiet hushing, "hmm" imitates thinking, and "brrr" mimics shivering in cold weather.',
    rulesAndStructures: [
      {
        ruleTitle: 'Non-Inflecting Rule',
        pattern: 'Primary Interjection (never adds -s, -ed, or -ing)',
        explanation:
          'Primary interjections stay frozen in one form regardless of tense, number, or person.',
        examples: [
          'Oops! I dropped the spoon.',
          'Shh! The baby just fell asleep.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Core everyday primary interjections: ouch, oops, wow, phew, shh, hmm.',
        explanation:
          'Learn what feeling each pure interjection conveys so you react appropriately in English.',
        keyRules: [
          'Use "ouch" for pain, "oops" for small mistakes, and "phew" for relief.',
          'Use "shh" to ask for silence and "hmm" when thinking.',
        ],
        examples: [
          'Brrr! It is freezing outside.',
          'Yay! Tomorrow is a holiday.',
        ],
      },
      Intermediate: {
        focus: 'Nuanced primary interjections: uh-oh, yikes, whoa, aha, meh.',
        explanation:
          '"Uh-oh" signals sudden realization of trouble; "whoa" signals surprise or slowing down; "aha" marks sudden understanding.',
        keyRules: [
          'Match tone to audience: "yikes" and "meh" are strictly casual.',
          'Keep standard spelling ("phew", "whoa", "oops", "uh-oh").',
        ],
        examples: [
          'Uh-oh, the printer just jammed.',
          'Aha! Now I see how the puzzle locks.',
        ],
      },
      Advanced: {
        focus: 'Primary vs borderline lexicalized uses and conversational timing.',
        explanation:
          'In casual slang, a few primary interjections occasionally shift roles ("Wow, that really wowed the crowd"), yet remain primary in their exclamation origin. Distinguish non-lexical vocal gestures ("um", "er", "mhm") used as floor-holding or backchannel cues in natural conversation.',
        keyRules: [
          'Use backchannels ("mm-hmm", "uh-huh") sparingly and only in realistic dialogue transcripts.',
          'Preserve conventional orthography when transcribing speech.',
        ],
        examples: [
          'Whoa, hold on—let us double-check those numbers first.',
          'Alas, the archives were lost before digitization.',
        ],
      },
    },
    examples: ['Ouch!', 'Oops!', 'Phew!', 'Shh!', 'Aha!', 'Uh-oh!'],
    exampleSentences: [
      {
        english: 'Uh-oh! We took the wrong highway exit.',
        usageContext: 'Sudden realization of a minor problem',
        highlightFocus: 'Uh-oh!',
        whyCorrect: '"Uh-oh" is a primary interjection specifically signaling sudden trouble.',
      },
      {
        english: 'Shh, the concert is about to begin.',
        usageContext: 'Requesting quiet softly',
        highlightFocus: 'Shh,',
        whyCorrect: '"Shh" cannot function as a verb or noun—it is purely an interjection.',
      },
      {
        english: 'Yuck! Someone left sour milk in the fridge.',
        usageContext: 'Strong disgust reaction',
        highlightFocus: 'Yuck!',
        whyCorrect: '"Yuck" conveys immediate disgust in casual speech.',
      },
      {
        english: 'Hmm, which color looks better on the cover?',
        sentenceType: 'interrogative',
        usageContext: 'Thinking pause before a question',
        highlightFocus: 'Hmm,',
        whyCorrect: '"Hmm" signals thoughtful consideration before asking.',
      },
    ],
    realLifeUsage: [
      'Reacting naturally in casual chats: "Oops, wrong chat!" or "Phew, crisis averted!"',
      'Interpreting comic strips, dialogue, and everyday podcasts.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Primary vs Secondary Interjections',
        differenceSummary:
          'Primary interjections exist only as exclamations ("ouch", "phew"); secondary interjections are borrowed from nouns, verbs, or adjectives ("Look!", "Great!", "Nonsense!").',
        contrastExampleA: 'Oops! I hit send too soon. (primary)',
        contrastExampleB: 'Great! See you at five. (secondary — "great" is also an adjective)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Whoa! That is a very whoa idea.',
        correct: 'Whoa! That is an amazing idea.',
        why: 'Primary interjections cannot replace normal adjectives inside a noun phrase.',
      },
      {
        incorrect: 'Opps! I dropped the cup.',
        correct: 'Oops! I dropped the cup.',
        why: 'Watch the spelling: "oops" (double o), not "opps".',
      },
    ],
    guidedPractice: [
      {
        id: 'm10_t02_gp1',
        instruction: 'Pick the primary interjection that fits relief.',
        prompt: '___! My missing wallet was right under the sofa cushion.',
        modelAnswer: 'Phew! My missing wallet was right under the sofa cushion.',
      },
      {
        id: 'm10_t02_gp2',
        instruction: 'Explain why "ouch" is a primary interjection.',
        prompt: 'Can "ouch" be used as a standard noun or verb?',
        modelAnswer: 'No—it exists solely to express sudden pain as an interjection.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm10_t02_ex1',
        type: 'multiple_choice',
        prompt: 'Which word is a primary interjection (used only as an exclamation)?',
        options: ['Great', 'Help', 'Oops', 'Silence'],
        correctAnswer: 'Oops',
        hint: 'The other three are also normal adjectives, verbs, or nouns.',
        explanation: '"Oops" exists exclusively as a primary interjection.',
      },
      {
        id: 'm10_t02_ex2',
        type: 'fill_in_blank',
        prompt: 'Fill in the shivering sound interjection: "___! Turn up the heater."',
        correctAnswer: 'Brrr',
        acceptableAnswers: ['Brr'],
        hint: 'It starts with B and imitates shivering.',
        explanation: '"Brrr" expresses feeling suddenly cold.',
      },
      {
        id: 'm10_t02_ex3',
        type: 'multiple_choice',
        prompt: 'Which primary interjection best signals sudden discovery or solving a problem?',
        options: ['Alas', 'Aha', 'Shh', 'Yuck'],
        correctAnswer: 'Aha',
        hint: 'Think of the "lightbulb moment" sound.',
        explanation: '"Aha" expresses sudden realization or discovery.',
      },
    ],
    quiz: [
      {
        id: 'm10_t02_q1',
        question: 'Which list contains ONLY primary interjections?',
        options: [
          'Ouch, oops, phew, shh',
          'Wow, amazing, brilliant, oops',
          'Hello, look, wait, ouch',
          'Good, nice, phew, yay',
        ],
        correctIndex: 0,
        explanation: '"Ouch, oops, phew, shh" exist exclusively as primary interjections.',
      },
      {
        id: 'm10_t02_q2',
        question: 'When someone says "Uh-oh!", what are they most likely feeling?',
        options: [
          'Deep boredom',
          'Cold weather',
          'Realizing something just went wrong',
          'Asking someone to be quiet',
        ],
        correctIndex: 2,
        explanation: '"Uh-oh" signals sudden realization of a mistake or problem.',
      },
    ],
    summary:
      'Primary interjections (ouch, oops, phew, shh, uh-oh, aha) are words created purely as exclamations that do not serve as other standard parts of speech.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m10_t03',
    title: 'Secondary Interjections',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 10,
    learningObjectives: [
      'Understand how ordinary nouns, verbs, adjectives, and phrases act as secondary interjections.',
      'Tell when a word is acting as an interjection versus its normal grammatical role.',
      'Use common secondary interjections like "Great!", "No way!", "Excuse me!", and "Look!" accurately.',
    ],
    introduction:
      'Many everyday exclamations are borrowed from regular vocabulary. When an adjective like "Great!", a verb like "Look!", or a noun like "Nonsense!" stands alone to express a reaction, it becomes a secondary interjection.',
    definition:
      'A secondary interjection is an ordinary word or phrase—such as a noun, verb, adjective, or short expression—used outside sentence grammar as an exclamation or emotional response.',
    detailedEnglishExplanation:
      'Unlike primary interjections ("ouch"), secondary interjections live double lives. Normally, "great" is an adjective ("a great book"), "look" is a verb ("Look at the bird"), and "nonsense" is a noun ("That is nonsense"). However, when someone tells you good news and you reply "Great!", or when a speaker begins with "Look, we need to talk", those words stop acting inside the clause and serve purely as emotional or conversational reactions—making them secondary interjections.',
    rulesAndStructures: [
      {
        ruleTitle: 'Context-Dependent Role Shift',
        pattern: 'Normal Role (inside clause grammar) vs Secondary Interjection (detached reaction)',
        explanation:
          'Check whether the word connects to a subject, object, or noun; if detached by punctuation as an exclamation or opener, it is a secondary interjection.',
        examples: [
          'Brilliant! That saves us an hour. (secondary interjection)',
          'She gave a brilliant presentation. (adjective)',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Common single-word reactions: Great!, Nice!, Help!, Wait!, Sorry!',
        explanation:
          'Words you already know as adjectives or verbs can stand on their own with an exclamation mark or comma to show strong feeling.',
        keyRules: [
          'Separate "Wait," or "Look," from the next sentence with a comma or exclamation point.',
          '"Help!" and "Stop!" can work as one-word urgent exclamations.',
        ],
        examples: [
          'Awesome! See you at seven.',
          'Wait, I left my bag upstairs.',
        ],
      },
      Intermediate: {
        focus: 'Multi-word secondary interjections: No way!, Excuse me!, Well done!, Thank goodness!',
        explanation:
          'Whole phrases freeze into single interjection units to convey politeness, disbelief, or encouragement.',
        keyRules: [
          'Keep polite openings ("Excuse me,") clearly punctuated before questions.',
          'Recognize when "Come on!" means encouragement vs mild disbelief.',
        ],
        examples: [
          'No way! You finished the marathon under four hours?',
          'Thank goodness, the backup drive worked.',
        ],
      },
      Advanced: {
        focus: 'Discourse-framing secondary interjections: "Listen,", "Honestly,", "Good grief,".',
        explanation:
          'Verbs of perception ("Look", "Listen", "Say") and evaluative phrases ("Goodness", "Indeed") function pragmatically as attention-getters or stance markers. Recognizing their interjectional detachment keeps prose punctuation crisp.',
        keyRules: [
          'Set off discourse openers like "Look," or "Listen," with commas to prevent imperative misreadings.',
          'Distinguish true imperative verbs ("Look at slide 4") from attention-getting interjections ("Look, we tried").',
        ],
        examples: [
          'Listen, we cannot ignore the timeline any longer.',
          'Ridiculous! Nobody checked the measurements.',
        ],
      },
    },
    examples: ['Great!', 'Look,', 'Wait!', 'No way!', 'Thank goodness!', 'Nonsense!'],
    exampleSentences: [
      {
        english: 'Brilliant! Your design solved the layout issue.',
        usageContext: 'Adjective functioning as secondary interjection',
        highlightFocus: 'Brilliant!',
        whyCorrect: '"Brilliant" stands outside the sentence as an enthusiastic reaction.',
      },
      {
        english: 'Excuse me, is this seat taken?',
        sentenceType: 'interrogative',
        usageContext: 'Polite phrase opening a question',
        highlightFocus: 'Excuse me,',
        whyCorrect: '"Excuse me" gets polite attention independently of the question.',
      },
      {
        english: 'No way! Did the package really arrive overnight?',
        sentenceType: 'interrogative',
        usageContext: 'Idiomatic expression of disbelief',
        highlightFocus: 'No way!',
        whyCorrect: 'The two-word noun phrase functions as a single surprised reaction.',
      },
      {
        english: 'Look, we both want the project to succeed.',
        usageContext: 'Conversational framing opener',
        highlightFocus: 'Look,',
        whyCorrect: 'Not a command to use your eyes—an interjection signaling honest focus.',
      },
    ],
    realLifeUsage: [
      'Responding warmly in workplace chat: "Well done!" or "Awesome, thanks!"',
      'Interrupting politely in public: "Excuse me, could you repeat the gate number?"',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Same Word: Normal Part of Speech vs Secondary Interjection',
        differenceSummary:
          'Inside a clause, the word follows grammar rules (takes objects or modifies nouns); as a secondary interjection, it stands alone.',
        contrastExampleA: 'Please wait here for five minutes. (verb)',
        contrastExampleB: 'Wait! You forgot your scarf. (secondary interjection)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Look I really appreciate your help.',
        correct: 'Look, I really appreciate your help.',
        why: 'Always put a comma after conversational openers like "Look," or "Listen,". ',
      },
      {
        incorrect: 'Excuse me is the museum open today?',
        correct: 'Excuse me, is the museum open today?',
        why: 'Separate polite interjection phrases from the question that follows.',
      },
    ],
    guidedPractice: [
      {
        id: 'm10_t03_gp1',
        instruction: 'Use the adjective "amazing" as a secondary interjection.',
        prompt: 'Your friend just won a scholarship.',
        modelAnswer: 'Amazing! Congratulations on winning the scholarship!',
      },
      {
        id: 'm10_t03_gp2',
        instruction: 'Decide whether "Help" is a secondary interjection or a regular verb.',
        prompt: '"Help! The canoe is drifting away!"',
        modelAnswer: 'Secondary interjection (standing alone as an urgent exclamation).',
      },
    ],
    interactiveExercises: [
      {
        id: 'm10_t03_ex1',
        type: 'multiple_choice',
        prompt: 'Which sentence uses a secondary interjection?',
        options: [
          'We had a wonderful trip.',
          'Wonderful! Let us book the tickets right away.',
          'She painted a wonderful landscape.',
          'The view looked wonderful at dawn.',
        ],
        correctAnswer: 'Wonderful! Let us book the tickets right away.',
        hint: 'Find where "wonderful" stands independent of any noun or linking verb.',
        explanation: '"Wonderful!" reacts independently outside sentence grammar.',
      },
      {
        id: 'm10_t03_ex2',
        type: 'identify_form',
        prompt: 'Which phrase is a secondary interjection rather than a primary interjection?',
        options: ['Oops!', 'Phew!', 'Thank goodness!', 'Ouch!'],
        correctAnswer: 'Thank goodness!',
        hint: 'Primary interjections have no ordinary word parts; secondary ones are built from regular words.',
        explanation: '"Thank goodness!" comes from a verb + noun borrowed into an exclamation.',
      },
      {
        id: 'm10_t03_ex3',
        type: 'sentence_correction',
        prompt: 'Add missing punctuation: "No way I thought the store closed early."',
        correctAnswer: 'No way! I thought the store closed early.',
        acceptableAnswers: ['No way, I thought the store closed early.'],
        hint: 'Separate the two-word reaction "No way" from the full sentence.',
        explanation: 'Use an exclamation mark or comma after "No way".',
      },
    ],
    quiz: [
      {
        id: 'm10_t03_q1',
        question: 'What defines a secondary interjection?',
        options: [
          'A word made up solely of emotional sound effects',
          'A regular noun, verb, adjective, or phrase used independently as an exclamation',
          'An interjection placed only at the end of a sentence',
          'A formal conjunction used in academic essays',
        ],
        correctIndex: 1,
        explanation: 'Secondary interjections repurpose ordinary lexical words or phrases as standalone reactions.',
      },
      {
        id: 'm10_t03_q2',
        question: 'In "Wait, where did I park?", what role does "Wait" play?',
        options: [
          'Adjective',
          'Preposition',
          'Secondary interjection',
          'Conjunction',
        ],
        correctIndex: 2,
        explanation: '"Wait" pauses the utterance outside the syntax of the question.',
      },
    ],
    summary:
      'Secondary interjections borrow everyday words and phrases (Great!, Look!, Wait!, Excuse me!, No way!) to serve as standalone reactions or attention signals.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m10_t04',
    title: 'Interjections of Joy, Surprise, Pain, Approval and Hesitation',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 12,
    learningObjectives: [
      'Categorize English interjections by emotion: joy, surprise, pain/distress, approval, and hesitation.',
      'Select an interjection whose tone accurately fits the real-life situation.',
      'Avoid embarrassing tone mismatches (such as using a joy word for bad news).',
    ],
    introduction:
      'Because interjections pack huge emotion into one syllable, choosing the right category matters. Knowing exact emotional groups helps you sound warm, natural, and responsive in English.',
    definition:
      'Functional interjection categories group exclamations by the specific emotional or conversational signal they communicate—such as joy, surprise, pain, approval, or hesitation.',
    detailedEnglishExplanation:
      'Five emotional families cover most daily English conversation. Joy interjections ("Hooray!", "Yay!", "Woohoo!") celebrate wins. Surprise interjections ("Wow!", "Whoa!", "Oh!", "No way!") react to unexpected news—positive or shocking. Pain or mishap interjections ("Ouch!", "Ow!", "Oops!", "Uh-oh!") react to injury or mistakes. Approval interjections ("Bravo!", "Well done!", "Awesome!", "Cheers!") praise effort or agree warmly. Hesitation and pause markers ("Um,", "Uh,", "Hmm,", "Well,") buy thinking time politely while speaking.',
    rulesAndStructures: [
      {
        ruleTitle: 'Emotion-to-Word Matching',
        pattern: 'Situation Emotion -> Appropriate Interjection + Tone Punctuation',
        explanation:
          'Match high energy (joy, pain, shock) with "!", and thoughtful or mild reactions (hesitation, gentle surprise) with ",".',
        examples: [
          'Bravo! That violin solo was unforgettable. (approval)',
          'Hmm, let me check our calendar first. (hesitation)',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Top two interjections for each of the five emotions.',
        explanation:
          'Memorize one or two reliable choices for joy (Yay!), surprise (Wow!), pain (Ouch!), approval (Great!), and thinking pauses (Hmm,).',
        keyRules: [
          'Use "Bravo!" or "Well done!" to praise someone.',
          'Use "Oops!" for small mistakes, not "Ouch!" (which is for pain).',
        ],
        examples: [
          'Yay! It stopped raining!',
          'Ow! The pan handle is hot.',
        ],
      },
      Intermediate: {
        focus: 'Positive vs negative surprise and polite hesitation.',
        explanation:
          '"Whoa!" and "What?!" express sudden surprise, while "Oh dear," or "Yikes!" express mild alarm. In speaking, prefer "Well," or "Let’s see," over repeating "um" too often.',
        keyRules: [
          'Use "Well," or "Hmm," to pause gracefully instead of "uh" in interviews.',
          'Match formality: "Bravo!" suits performances; "Awesome!" suits friends.',
        ],
        examples: [
          'Whoa, look at the size of that whale!',
          'Well, there are two ways to look at that question.',
        ],
      },
      Advanced: {
        focus: 'Intonation-driven shifts ("Oh!" vs "Oh...") and pragmatic tact.',
        explanation:
          'A single short interjection like "Oh" can convey delight, disappointment, sympathy, or sudden insight depending entirely on pitch and sentence context. Using thoughtful hesitation markers ("Actually,", "Let me think,") projects fluency under pressure.',
        keyRules: [
          'Avoid overusing filler sounds ("um", "like") in prepared talks; replace with silent pauses or brief transitions.',
          'Use "Cheers!" or "Hear, hear!" appropriately for British/international social register.',
        ],
        examples: [
          'Oh, I am so sorry to hear about the cancellation.',
          'Hear, hear! That proposal addresses every concern.',
        ],
      },
    },
    examples: ['Joy: Hooray! Yay!', 'Surprise: Wow! Whoa!', 'Pain: Ouch! Ow!', 'Approval: Bravo! Well done!', 'Hesitation: Hmm, Well, Um,'],
    exampleSentences: [
      {
        english: 'Hooray! Everyone passed the final assessment.',
        usageContext: 'Joy / celebration',
        highlightFocus: 'Hooray!',
        whyCorrect: 'Expresses shared excitement and happiness.',
      },
      {
        english: 'Ow! A mosquito just bit my arm.',
        usageContext: 'Sudden physical pain',
        highlightFocus: 'Ow!',
        whyCorrect: '"Ow" or "Ouch" directly expresses sharp pain.',
      },
      {
        english: 'Bravo! Your speech moved the whole audience.',
        usageContext: 'Approval and praise after a performance',
        highlightFocus: 'Bravo!',
        whyCorrect: '"Bravo" specifically applauds an impressive performance or achievement.',
      },
      {
        english: 'Hmm, could we move the deadline to Thursday instead?',
        sentenceType: 'interrogative',
        usageContext: 'Polite hesitation before making an alternative suggestion',
        highlightFocus: 'Hmm,',
        whyCorrect: 'Softens the suggestion and signals reflection.',
      },
    ],
    realLifeUsage: [
      'Praising colleagues or classmates warmly ("Well done!", "Bravo!").',
      'Buying half a second smoothly in interviews with "Well," or "Let me think,".',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Ouch vs Oops',
        differenceSummary:
          '"Ouch" signals physical or emotional sting/pain; "Oops" signals an accidental slip or minor error.',
        contrastExampleA: 'Ouch! I pinched my finger in the door.',
        contrastExampleB: 'Oops! I sent the file without the attachment.',
      },
    ],
    comparisonTable: {
      columns: ['Emotion / Function', 'Common Interjections', 'Example'],
      rows: [
        ['Joy', 'Hooray!, Yay!, Woohoo!', 'Yay! We got front-row seats!'],
        ['Surprise', 'Wow!, Whoa!, No way!', 'Wow! You painted this yourself?'],
        ['Pain / Mishap', 'Ouch!, Ow!, Oops!', 'Ouch! That step is slippery.'],
        ['Approval', 'Bravo!, Well done!, Awesome!', 'Well done! You solved every bug.'],
        ['Hesitation', 'Hmm,, Well,, Um,', 'Well, I am not completely sure yet.'],
      ],
    },
    commonMistakes: [
      {
        incorrect: 'Hooray! My laptop just crashed before I saved.',
        correct: 'Oh no! My laptop just crashed before I saved.',
        why: '"Hooray!" expresses joy, which clashes with bad news.',
      },
      {
        incorrect: 'Ouch! I accidentally spelled your name wrong.',
        correct: 'Oops! I accidentally spelled your name wrong.',
        why: 'Use "Oops!" for minor slip-ups and "Ouch!" for pain.',
      },
    ],
    guidedPractice: [
      {
        id: 'm10_t04_gp1',
        instruction: 'Choose the right emotion interjection for approval.',
        prompt: '___! That was your best presentation yet.',
        modelAnswer: 'Well done! (or: Bravo! / Awesome!) That was your best presentation yet.',
      },
      {
        id: 'm10_t04_gp2',
        instruction: 'Pick a hesitation marker that softens a tricky answer.',
        prompt: '___, I see your point, though the budget is tight.',
        modelAnswer: 'Well, I see your point, though the budget is tight.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm10_t04_ex1',
        type: 'multiple_choice',
        prompt: 'Which interjection expresses approval of a great performance?',
        options: ['Yuck!', 'Bravo!', 'Ouch!', 'Uh-oh!'],
        correctAnswer: 'Bravo!',
        hint: 'Think of what audiences call out after a musical or spoken performance.',
        explanation: '"Bravo!" expresses enthusiastic praise and approval.',
      },
      {
        id: 'm10_t04_ex2',
        type: 'multiple_choice',
        prompt: 'Which word is a hesitation marker used when thinking before speaking?',
        options: ['Hooray', 'Ouch', 'Hmm', 'Bravo'],
        correctAnswer: 'Hmm',
        hint: 'It is usually followed by a comma rather than an exclamation mark.',
        explanation: '"Hmm" signals thinking or hesitation.',
      },
      {
        id: 'm10_t04_ex3',
        type: 'fill_in_blank',
        prompt: 'Complete the minor-mistake reaction: "___! I poured salt instead of sugar."',
        correctAnswer: 'Oops',
        hint: 'Four-letter primary interjection for small accidents.',
        explanation: '"Oops!" fits accidental mix-ups cleanly.',
      },
    ],
    quiz: [
      {
        id: 'm10_t04_q1',
        question: 'Which pair matches emotion to interjection correctly?',
        options: [
          'Pain -> Yay!',
          'Hesitation -> Hmm,',
          'Joy -> Yuck!',
          'Approval -> Ouch!',
        ],
        correctIndex: 1,
        explanation: '"Hmm," signals hesitation or thinking; the other pairs clash.',
      },
      {
        id: 'm10_t04_q2',
        question: 'Which hesitation option sounds most natural in a job interview?',
        options: [
          'Um, um, um, maybe yes.',
          'Woohoo, let me guess.',
          'Well, let me break that into two parts.',
          'Oops, I do not know.',
        ],
        correctIndex: 2,
        explanation: '"Well," followed by a structured pause sounds calm and professional.',
      },
    ],
    summary:
      'Interjections map directly to emotions and conversation needs: joy (Yay!), surprise (Wow!), pain/mishap (Ouch!/Oops!), approval (Bravo!/Well done!), and hesitation (Hmm,/Well,).',
  }),

  buildGrammarLesson({
    id: 'en_gram_m10_t05',
    title: 'Punctuation with Interjections',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 10,
    learningObjectives: [
      'Choose accurately between an exclamation mark (!), comma (,), and question mark (?) after an interjection.',
      'Capitalize the word after an interjection properly based on the punctuation mark used.',
      'Punctuate mid-sentence and trailing interjections cleanly.',
    ],
    introduction:
      'Punctuation changes the volume of an interjection. A single exclamation mark shouts with energy, while a simple comma lowers the voice into calm conversation.',
    definition:
      'Interjection punctuation signals emotional intensity and sentence boundary: exclamation marks show strong feeling (starting a new sentence), commas show mild feeling (inside the same sentence), and question marks express disbelief or inquiry.',
    detailedEnglishExplanation:
      'Use an EXCLAMATION MARK (!) for sudden, strong emotion ("Ouch! That hurt."). Because "!" ends the sentence, capitalize the next word. Use a COMMA (,) for mild emotion, hesitation, or polite greetings ("Well, let us begin."). Keep the next word lowercase (unless it is "I" or a proper noun). Use a QUESTION MARK (?) when the interjection itself asks for repetition or expresses shocked disbelief ("Huh? What did you say?"). Never stack multiple exclamation marks ("Wow!!!") in standard writing.',
    rulesAndStructures: [
      {
        ruleTitle: 'Strong Emotion = Exclamation Mark + Capital Letter',
        pattern: 'Interjection! + Capitalized Next Sentence',
        explanation:
          'When you use "!", treat the interjection as its own complete utterance and capitalize the sentence after it.',
        examples: [
          'Hurray! We finally reached the summit.',
          'Stop! The paint is still wet.',
        ],
      },
      {
        ruleTitle: 'Mild Feeling = Comma + Lowercase Continuation',
        pattern: 'Interjection, + lowercase clause',
        explanation:
          'When you use a comma, the interjection flows softly into the same sentence—only "I" or names stay capitalized.',
        examples: [
          'Oh, that makes much more sense.',
          'Ah, now I remember where I put the key.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Exclamation mark vs comma and capitalization after each.',
        explanation:
          'Strong feeling -> "!" + capital letter. Soft feeling -> "," + small letter (except "I").',
        keyRules: [
          'Write "Wow! That is huge." (capital T).',
          'Write "Oh, that is fine." (lowercase t).',
        ],
        examples: [
          'Oops! My pen leaked.',
          'Well, maybe tomorrow will be sunnier.',
        ],
      },
      Intermediate: {
        focus: 'Question-mark interjections and mid-sentence placement.',
        explanation:
          'Use "?" after brief disbelief or clarification reactions ("What? Really?"). When an interjection interrupts the middle of a sentence, enclose it in commas or em-dashes.',
        keyRules: [
          'Surround mid-sentence interjections with matching commas or dashes.',
          'Avoid multiple exclamation points ("!!!") outside informal texting.',
        ],
        examples: [
          'Huh? Could you repeat the room number?',
          'The result, alas, arrived too late to change the vote.',
        ],
      },
      Advanced: {
        focus: 'Ellipses for trailing hesitation and dialogue punctuation nuance.',
        explanation:
          'In fiction or scripted speech, an ellipsis ("Well... I suppose so") conveys lingering uncertainty, whereas an em-dash ("Wait—what happened?") captures an abrupt cut-off.',
        keyRules: [
          'Never combine ",!" or "!" + lowercase continuation.',
          'Reserve exclamation marks for genuinely high-intensity dialogue so they keep impact.',
        ],
        examples: [
          'Wait—did nobody back up the database?',
          'Hmm... that angle actually deserves another look.',
        ],
      },
    },
    examples: ['Wow! It worked.', 'Oh, I see.', 'Huh? Say that again.', 'The news, alas, was true.'],
    exampleSentences: [
      {
        english: 'Whoa! That wave nearly soaked us.',
        usageContext: 'Strong exclamation followed by capital letter',
        highlightFocus: 'Whoa! That',
        whyCorrect: 'Exclamation mark closes the reaction; "That" starts capitalized.',
      },
      {
        english: 'Well, nobody expected the rain to clear so fast.',
        usageContext: 'Mild opener with comma + lowercase "nobody"',
        highlightFocus: 'Well, nobody',
        whyCorrect: 'Comma keeps the flow mild inside one sentence.',
      },
      {
        english: 'Really? You already read all three volumes?',
        sentenceType: 'interrogative',
        usageContext: 'Interjection expressing surprised questioning',
        highlightFocus: 'Really? You',
        whyCorrect: 'Question mark captures disbelief and ends the short unit cleanly.',
      },
      {
        english: 'We tried every key on the ring, alas, without luck.',
        usageContext: 'Mid-sentence interjection enclosed in commas',
        highlightFocus: ', alas,',
        whyCorrect: 'Paired commas isolate the parenthetical interjection inside the clause.',
      },
    ],
    realLifeUsage: [
      'Writing natural-sounding dialogue in stories and chat replies.',
      'Editing out excessive "!!!" in workplace messages for a calmer, more confident tone.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Exclamation Mark vs Comma Tone',
        differenceSummary:
          'An exclamation mark expresses high volume/energy; a comma signals calm reflection or polite pause.',
        contrastExampleA: 'Oh! You surprised me!',
        contrastExampleB: 'Oh, I completely forgot about Tuesday.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Oh! that explains everything.',
        correct: 'Oh! That explains everything. (or: Oh, that explains everything.)',
        why: 'Capitalize the first word after an exclamation mark, or switch to a comma.',
      },
      {
        incorrect: 'Wow!!! I got the job!!!',
        correct: 'Wow! I got the job!',
        why: 'In standard English, use only a single exclamation mark.',
      },
    ],
    guidedPractice: [
      {
        id: 'm10_t05_gp1',
        instruction: 'Punctuate for mild emotion.',
        prompt: 'well let us check the timetable again',
        modelAnswer: 'Well, let us check the timetable again.',
      },
      {
        id: 'm10_t05_gp2',
        instruction: 'Fix capitalization after the exclamation mark.',
        prompt: 'Yay! we reached our fundraising goal!',
        modelAnswer: 'Yay! We reached our fundraising goal!',
      },
    ],
    interactiveExercises: [
      {
        id: 'm10_t05_ex1',
        type: 'multiple_choice',
        prompt: 'Which sentence has correct punctuation and capitalization?',
        options: [
          'Ouch! that pan is hot.',
          'Ouch, That pan is hot.',
          'Ouch! That pan is hot.',
          'Ouch that pan is hot!',
        ],
        correctAnswer: 'Ouch! That pan is hot.',
        hint: 'After "!", capitalize the next word.',
        explanation: 'Strong pain takes "!", which begins a new sentence with capital "That".',
      },
      {
        id: 'm10_t05_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the mid-sentence punctuation: "Our first plan alas fell through."',
        correctAnswer: 'Our first plan, alas, fell through.',
        hint: 'Wrap the interrupting interjection in two commas.',
        explanation: 'Mid-sentence interjections need commas before and after them.',
      },
      {
        id: 'm10_t05_ex3',
        type: 'multiple_choice',
        prompt: 'Which punctuation mark fits a mild thinking pause best?',
        options: ['Hmm, I might wait until Friday.', 'Hmm! I might wait until Friday.', 'Hmm? I might wait.', 'Hmm: I might wait.'],
        correctAnswer: 'Hmm, I might wait until Friday.',
        hint: 'Mild pauses use a soft comma, not a shouting mark.',
        explanation: 'A comma expresses gentle reflection without loud volume.',
      },
    ],
    quiz: [
      {
        id: 'm10_t05_q1',
        question: 'When should the word right after an interjection stay lowercase (if it is not "I" or a name)?',
        options: [
          'After an exclamation mark (!)',
          'After a question mark (?)',
          'After a comma (,)',
          'Always in every sentence',
        ],
        correctIndex: 2,
        explanation: 'A comma keeps the interjection inside the same sentence, so the next word remains lowercase.',
      },
      {
        id: 'm10_t05_q2',
        question: 'Which sentence shows correct punctuation for an interjection of disbelief?',
        options: [
          'What? you left without a coat?',
          'What! You left without a coat?',
          'What? You left without a coat?',
          'What, you left without a coat!',
        ],
        correctIndex: 2,
        explanation: 'Question marks end the short utterance, so "You" is capitalized cleanly.',
      },
    ],
    summary:
      'Use "!" + capital letter for strong emotion, "," + lowercase continuation for mild tone, "?" for disbelief, and matching commas around mid-sentence interjections.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m10_t06',
    title: 'Interjections in Conversation vs Formal Writing',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 11,
    learningObjectives: [
      'Distinguish when interjections enrich spoken communication and dialogue versus when they weaken formal prose.',
      'Replace casual interjections with formal transition words or objective phrasing in essays and reports.',
      'Use polite conversational interjections strategically in workplace meetings and friendly messages.',
    ],
    introduction:
      'Interjections make spoken English sound alive and empathetic, yet dropping "Wow!" or "Oops!" into a university essay or legal contract instantly breaks professional tone. Register awareness is the key skill.',
    definition:
      'Register control with interjections means matching expressive exclamations to informal speech, dialogue, and personal chat while replacing them with precise lexical verbs or formal transitions in academic and business writing.',
    detailedEnglishExplanation:
      'In natural speech, podcasts, fiction dialogue, and friendly messaging, interjections build warmth ("Oh, really?", "Awesome!", "Well, let’s check"). In contrast, academic papers, formal proposals, cover letters, and technical reports value objective clarity over spontaneous emotion. Instead of writing "Wow! Sales rose 30%!", write "Notably, sales rose 30%." Instead of "Oops, the survey missed 12 replies", write "Unfortunately, 12 survey responses were omitted." Keep interjections inside formal texts ONLY when quoting exact spoken words.',
    rulesAndStructures: [
      {
        ruleTitle: 'Casual Speech -> Formal Prose Replacement',
        pattern: 'Interjection -> Formal Adverb / Objective Clause',
        explanation:
          'Swap subjective exclamations for precise reporting language or neutral sentence adverbs ("Notably,", "Unfortunately,", "Indeed,").',
        examples: [
          'Casual: "Yikes! Costs doubled last quarter." -> Formal: "Alarmingly, costs doubled last quarter."',
          'Casual: "Well, the data is mixed." -> Formal: "Admittedly, the findings remain mixed."',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Where interjections belong (chat, speaking) vs where to skip them (homework essays, applications).',
        explanation:
          'Keep "Yay!", "Oops!", and "Wow!" for friends and speaking practice; leave them out of school paragraphs and formal emails.',
        keyRules: [
          'Do not put "Hey!" or "Oops!" at the start of a formal email.',
          'Use "Hello" or "Dear..." in formal greetings.',
        ],
        examples: [
          'Chat: "Hey! Ready for lunch?"',
          'Formal email: "Dear Dr. Patel, I am writing regarding Monday’s lab."',
        ],
      },
      Intermediate: {
        focus: 'Upgrading spoken openers ("Well,", "Look,", "Actually,") to professional connectors.',
        explanation:
          'In meetings, polite interjections like "Actually," or "Excuse me," keep discussions warm; in reports, upgrade them to "However,", "Furthermore,", or "Crucially,".',
        keyRules: [
          'Direct quotes in articles may preserve interjections inside quotation marks.',
          'Replace exclamation marks in reports with strong verbs instead.',
        ],
        examples: [
          'Meeting: "Actually, could we revisit step two?"',
          'Report: "Nevertheless, step two requires further testing."',
        ],
      },
      Advanced: {
        focus: 'Nuanced register boundary: "Indeed,", "Alas,", and rhetorical restraint.',
        explanation:
          'Even literary or persuasive essays occasionally admit restrained formal particles ("Indeed,", "Alas,") when used sparingly for rhetorical cadence, whereas colloquialisms ("Ugh", "Meh", "No way") destroy academic credibility unless analyzed as linguistic data.',
        keyRules: [
          'Distinguish spoken discourse markers from written cohesive devices.',
          'Preserve authentic speaker voice only inside attributed quotations.',
        ],
        examples: [
          'Quotation: The witness recalled thinking, "Whoa, that car is moving too fast."',
          'Analysis: Notably, the data contradicts earlier assumptions.',
        ],
      },
    },
    examples: ['Chat: Wow! -> Report: Notably,', 'Speech: Oops! -> Report: Unfortunately,', 'Greeting: Hey! -> Formal: Dear...'],
    exampleSentences: [
      {
        english: 'Oh, I am glad you caught that typo before printing.',
        usageContext: 'Friendly workplace chat or spoken conversation',
        highlightFocus: 'Oh,',
        whyCorrect: 'Natural, polite conversational tone with a friendly colleague.',
      },
      {
        english: 'Notably, participant attendance rose by twenty percent after the schedule change.',
        usageContext: 'Formal report replacing casual "Wow!"',
        highlightFocus: 'Notably,',
        whyCorrect: 'Formal sentence adverb conveys significance objectively.',
      },
      {
        english: '"Hooray!" shouted the children as the snow began to fall.',
        usageContext: 'Interjection preserved inside narrative quotation',
        highlightFocus: '"Hooray!"',
        whyCorrect: 'Quotation marks accurately report direct speech inside formal narration.',
      },
      {
        english: 'Could we pause for a moment to review the budget figures?',
        sentenceType: 'interrogative',
        usageContext: 'Polite formal meeting question replacing "Wait!"',
        highlightFocus: 'Could we pause',
        whyCorrect: 'Polite modal request fits formal meetings better than abrupt "Wait!".',
      },
    ],
    realLifeUsage: [
      'Switching cleanly between casual Slack/chat messages and client-facing project summaries.',
      'Polishing IELTS Writing Task 2 essays by removing conversational "Well," openers.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Conversational Interjection vs Formal Sentence Adverb',
        differenceSummary:
          'Interjections express personal reaction in speech; sentence adverbs evaluate facts smoothly in writing.',
        contrastExampleA: 'Speech: "Phew, we fixed the server on time!"',
        contrastExampleB: 'Report: "Fortunately, the server was restored ahead of schedule."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Hey Professor, Oops! I forgot to attach my assignment earlier.',
        correct: 'Dear Professor Lee, I apologize for omitting the attachment earlier; it is now enclosed.',
        why: '"Hey" and "Oops" are far too casual for academic correspondence.',
      },
      {
        incorrect: 'Well, in conclusion, pollution is a major problem!',
        correct: 'In conclusion, pollution remains an urgent environmental challenge.',
        why: 'Avoid spoken fillers like "Well," and exclamation marks in formal essay conclusions.',
      },
    ],
    guidedPractice: [
      {
        id: 'm10_t06_gp1',
        instruction: 'Rewrite this casual sentence for a formal business report.',
        prompt: 'Wow! Our customer retention jumped 18% this year!',
        modelAnswer: 'Notably, customer retention increased by 18% this year.',
      },
      {
        id: 'm10_t06_gp2',
        instruction: 'Choose the best polite opener for an unexpected meeting question.',
        prompt: '(___, / Hey!) may I ask how the timeline affects testing?',
        modelAnswer: 'Excuse me, may I ask how the timeline affects testing?',
      },
    ],
    interactiveExercises: [
      {
        id: 'm10_t06_ex1',
        type: 'multiple_choice',
        prompt: 'Which opening fits an academic IELTS/university essay best?',
        options: [
          'Wow! Technology has changed education!',
          'Well, technology has changed education a lot.',
          'Undoubtedly, technology has reshaped modern education.',
          'Hey, let us look at technology in schools.',
        ],
        correctAnswer: 'Undoubtedly, technology has reshaped modern education.',
        hint: 'Eliminate informal exclamation marks and conversational interjections.',
        explanation: '"Undoubtedly" provides formal academic stance without casual interjections.',
      },
      {
        id: 'm10_t06_ex2',
        type: 'sentence_correction',
        prompt: 'Upgrade to formal report style: "Oops, two test samples were damaged in transit."',
        correctAnswer: 'Unfortunately, two test samples were damaged in transit.',
        hint: 'Replace "Oops" with a formal sentence adverb.',
        explanation: '"Unfortunately," preserves accuracy while keeping formal tone.',
      },
      {
        id: 'm10_t06_ex3',
        type: 'identify_form',
        prompt: 'In which formal context is an interjection STILL acceptable?',
        options: [
          'Inside a direct quotation of someone’s exact spoken words',
          'At the start of a legal contract',
          'In the abstract of a medical journal paper',
          'In every essay conclusion',
        ],
        correctAnswer: 'Inside a direct quotation of someone’s exact spoken words',
        hint: 'Think of journalism or story narration quoting speech verbatim.',
        explanation: 'Direct quotations accurately record a speaker’s exact words, including interjections.',
      },
    ],
    quiz: [
      {
        id: 'm10_t06_q1',
        question: 'Why should casual interjections like "Yikes" or "Yay" be avoided in academic essays?',
        options: [
          'They are grammatically illegal in English.',
          'They create an overly emotional, informal tone unsuitable for objective analysis.',
          'They make sentences too long.',
          'They require semicolons.',
        ],
        correctIndex: 1,
        explanation: 'Formal academic writing requires objective tone rather than colloquial emotional outbursts.',
      },
      {
        id: 'm10_t06_q2',
        question: 'Which rewrite best adapts "Hey! Can we push the call to 3 PM?" for a new client?',
        options: [
          'Yo! Push the call to 3 PM?',
          'Excuse me, would it be possible to reschedule our call to 3:00 PM?',
          'Oops! 3 PM works?',
          'Look, let us move it to 3 PM!',
        ],
        correctIndex: 1,
        explanation: 'Polite modal phrasing replaces casual "Hey!" cleanly for client communication.',
      },
    ],
    summary:
      'Use interjections freely in speech, chat, and direct quotes to sound warm and human, but replace them with neutral sentence adverbs and polite phrasing in formal essays and reports.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m10_t07',
    title: 'Common Mistakes with Interjections',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 10,
    learningObjectives: [
      'Spot and fix punctuation, capitalization, and spelling errors with interjections.',
      'Avoid overusing fillers ("um", "like", "you know") in writing and presentations.',
      'Correct register clashes and confusing look-alike pairs ("oh" vs "ouch", "whoa" vs "woe").',
    ],
    introduction:
      'Because interjections come straight from spoken reactions, learners often misspell them, forget commas, capitalize words wrongly, or let spoken fillers creep into written assignments.',
    definition:
      'Common interjection errors involve missing punctuation, wrong capitalization after exclamation marks, misspellings ("woah" for "whoa", "opps" for "oops"), filler overuse, and inappropriate tone in formal texts.',
    detailedEnglishExplanation:
      'Five quick checks keep interjections crisp and error-free. First, never leave an interjection unpunctuated inside the clause ("Wow that is nice" needs a comma or "!"). Second, check capitalization: lowercase after a comma ("Oh, look!"), uppercase after "!" or "?" ("Oh! Look!"). Third, verify tricky spellings: "whoa" (not "woah" in formal dictionaries), "oops" (not "opps"), "phew" (not "few"). Fourth, strip accidental speech fillers ("um", "uh", "er") when submitting written work. Fifth, never treat an interjection as a formal essay transition.',
    rulesAndStructures: [
      {
        ruleTitle: 'Standard Spelling & Punctuation Check',
        pattern: 'Whoa! / Oops! / Phew! + [Capitalized Sentence]   OR   Interjection, + [lowercase]',
        explanation:
          'Verify spelling and match comma vs exclamation capitalization every time.',
        examples: [
          'Whoa! That bicycle stopped just in time.',
          'Oops, I typed Thursday instead of Tuesday.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Fixing missing commas and checking "ouch/oops/whoa" spelling.',
        explanation:
          'Always place a comma or exclamation point right after an interjection so it does not collide with the sentence subject.',
        keyRules: [
          'Put a comma after "Oh", "Hey", "Well", and "Oops" when continuing the same sentence.',
          'Spell "oops" with two o’s and "ouch" with ou.',
        ],
        examples: [
          'Hey, wait for me at the corner!',
          'Oops, I forgot my bus pass.',
        ],
      },
      Intermediate: {
        focus: 'Separating "whoa" vs "woe", eliminating written "um/uh", and limiting "!".',
        explanation:
          '"Whoa!" expresses surprise or "slow down", while "woe" is a formal noun meaning deep sorrow ("a tale of woe"). Never transcribe nervous "um/uh" habits into essays, emails, or slides.',
        keyRules: [
          'Do not write "um" or "uh" in formal emails or essays.',
          'Use one exclamation mark—never double or triple marks.',
        ],
        examples: [
          'Whoa, check that calculation again.',
          'First, let us review the timeline. (better than "Um, let us review...")',
        ],
      },
      Advanced: {
        focus: 'Eliminating excessive discourse fillers ("like", "basically", "literally") and tone slips.',
        explanation:
          'Repeated fillers like "like", "you know", and "actually" weaken spoken authority and look sloppy in transcripts or persuasive writing. Replace vocal fillers with deliberate silent beats.',
        keyRules: [
          'Audit dialogue for authentic restraint: one sharp interjection outperforms three stacked exclamations.',
          'Verify homophones in print: "aye/eye", "alas/at last", "whoa/woe".',
        ],
        examples: [
          'At last, the ferry docked safely. ("At last" = finally, vs "Alas" = sadly)',
          'Alas, the archives had already closed for renovation.',
        ],
      },
    },
    examples: ['Oops (not opps)', 'Whoa (not woah)', 'Alas (sadly) vs At last (finally)', 'Oh, look (comma + lowercase)'],
    exampleSentences: [
      {
        english: 'Whoa! Watch your step near the wet paint.',
        usageContext: 'Correct spelling and capitalization after "!"',
        highlightFocus: 'Whoa! Watch',
        whyCorrect: '"Whoa" is spelled w-h-o-a, and "Watch" starts capitalized after "!".',
      },
      {
        english: 'Oh, I did not realize you lived nearby.',
        usageContext: 'Mild reaction with comma',
        highlightFocus: 'Oh, I',
        whyCorrect: 'Comma cleanly separates "Oh"; "I" stays capitalized only because it is the pronoun "I".',
      },
      {
        english: 'At last, the package arrived after two weeks.',
        usageContext: 'Correct distinction from "Alas"',
        highlightFocus: 'At last,',
        whyCorrect: '"At last" celebrates arrival after waiting, whereas "Alas" expresses sadness.',
      },
      {
        english: 'Excuse me, could you turn down the volume slightly?',
        sentenceType: 'interrogative',
        usageContext: 'Polite comma separation before request',
        highlightFocus: 'Excuse me,',
        whyCorrect: 'Proper punctuation keeps polite requests clean.',
      },
    ],
    realLifeUsage: [
      'Proofreading chat messages, transcripts, and school dialogues quickly.',
      'Speaking more confidently by swapping "um/uh" pauses for calm silence.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Alas vs At Last',
        differenceSummary:
          '"Alas" expresses sorrow or regret ("Sadly"); "at last" expresses relief after a long wait ("Finally").',
        contrastExampleA: 'Alas, the museum burned down in 1920.',
        contrastExampleB: 'At last, the renovation is complete!',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Um, we should postpone the launch, as explained in the memo.',
        correct: 'We should postpone the launch, as explained in the memo.',
        why: 'Never type spoken hesitation fillers like "um" or "uh" into business writing.',
      },
      {
        incorrect: 'Oh no! the bus already left!',
        correct: 'Oh no! The bus already left!',
        why: 'Capitalize the first word of the new sentence following an exclamation mark.',
      },
    ],
    guidedPractice: [
      {
        id: 'm10_t07_gp1',
        instruction: 'Correct both the spelling and punctuation.',
        prompt: 'opps I sent the wrong link.',
        modelAnswer: 'Oops! I sent the wrong link. (or: Oops, I sent the wrong link.)',
      },
      {
        id: 'm10_t07_gp2',
        instruction: 'Choose "Alas" or "At last".',
        prompt: '(___, / ___,) after five hours of delays, our train finally pulled in!',
        modelAnswer: 'At last, after five hours of delays, our train finally pulled in!',
      },
    ],
    interactiveExercises: [
      {
        id: 'm10_t07_ex1',
        type: 'sentence_correction',
        prompt: 'Fix the punctuation and capitalization: "Wow! that bridge is huge!"',
        correctAnswer: 'Wow! That bridge is huge!',
        hint: 'Capitalize the word after the exclamation point.',
        explanation: 'An exclamation mark ends the interjection sentence, so "That" must be capitalized.',
      },
      {
        id: 'm10_t07_ex2',
        type: 'multiple_choice',
        prompt: 'Which spelling is standard in formal dictionaries?',
        options: ['Opps', 'Woah', 'Whoa', 'Pheww'],
        correctAnswer: 'Whoa',
        hint: 'Think of "w-h-o-a" (like "who" + "a").',
        explanation: '"Whoa" is the standard spelling.',
      },
      {
        id: 'm10_t07_ex3',
        type: 'multiple_choice',
        prompt: 'Which option best fixes "Alas, the rain finally stopped so we can play!"?',
        options: [
          'Keep "Alas" because it shows joy.',
          'Replace "Alas" with "At last" or "Hooray".',
          'Remove the comma after "Alas".',
          'Add three exclamation marks.',
        ],
        correctAnswer: 'Replace "Alas" with "At last" or "Hooray".',
        hint: 'Check what emotion "alas" expresses.',
        explanation: '"Alas" means regret/sorrow; good news after waiting calls for "At last" or "Hooray".',
      },
    ],
    quiz: [
      {
        id: 'm10_t07_q1',
        question: 'Which sentence is punctuated and written cleanly?',
        options: [
          'Hey don’t forget your umbrella.',
          'Wow! you arrived so fast.',
          'Um, please approve my leave request.',
          'Oops, I typed the wrong date.',
        ],
        correctIndex: 3,
        explanation: '"Oops, I typed the wrong date." spells "Oops" accurately, sets it off with a comma, and uses natural casual register.',
      },
      {
        id: 'm10_t07_q2',
        question: 'What does "Alas," communicate at the start of a sentence?',
        options: [
          'Victory after waiting',
          'Regret or sadness',
          'Physical pain',
          'Requesting silence',
        ],
        correctIndex: 1,
        explanation: '"Alas" is a literary interjection expressing regret, grief, or disappointment.',
      },
    ],
    summary:
      'Keep interjections error-free by punctuating them cleanly, capitalizing after "!", verifying spellings (oops, whoa), distinguishing "alas" vs "at last", and trimming spoken fillers from formal writing.',
  }),
];
