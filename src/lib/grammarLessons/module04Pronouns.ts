import { AcademyLessonContentSchema } from '../../types/englishAcademy';
import { buildGrammarLesson } from './lessonBuilder';

export const MODULE_04_LESSONS: AcademyLessonContentSchema[] = [
  // 1. Personal Pronouns (Subject & Object)
  buildGrammarLesson({
    id: 'en_gram_m04_t01',
    title: 'Personal Pronouns (Subject & Object)',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Choose subject pronouns (I, you, he, she, it, we, they) before verbs accurately.',
      'Choose object pronouns (me, you, him, her, it, us, them) after action verbs and prepositions.',
      'Use compound pairs like "Sara and I" vs "Sara and me" confidently using the drop-the-other-name test.',
    ],
    introduction:
      'Why do we say "I called him" yet NEVER "Me called he"? Because English personal pronouns switch form depending on whether they DO the action or RECEIVE the action.',
    definition:
      'Personal pronouns represent specific people or things, taking subject forms (I, you, he, she, it, we, they) when performing the verb and object forms (me, you, him, her, it, us, them) when receiving the verb or following a preposition.',
    detailedEnglishExplanation:
      'English uses seven subject pronouns (I, you, he, she, it, we, they) in the doer position before a finite verb, and seven matching object pronouns (me, you, him, her, it, us, them) after verbs ("He thanked us") or prepositions ("Wait for me", "Between you and me"). Notice "you" and "it" keep the same form in both positions. To choose cleanly in pairs ("Omar and I" vs "Omar and me"), cover "Omar and" mentally: if the verb takes "I" ("I went"), keep "Omar and I"; if it takes "me" ("She invited me"), keep "Omar and me".',
    rulesAndStructures: [
      {
        ruleTitle: 'Subject vs Object Pronoun Chart',
        pattern: 'I/me · you/you · he/him · she/her · it/it · we/us · they/them',
        explanation:
          'Subject forms sit before the verb; object forms sit after action verbs and after all prepositions (to, for, with, between, from).',
        examples: ['She (subject) emailed them (object).', 'Please sit next to us.'],
      },
      {
        ruleTitle: 'The Cover-One-Name Test',
        pattern: 'Remove the other person mentally -> pick what sounds natural alone',
        explanation:
          'This simple check solves almost every "and I" vs "and me" doubt instantly.',
        examples: ['"[Ali and] I arrived early." (not "Me arrived")', '"The coach thanked [Ali and] me." (not "thanked I")'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Memorizing the 7 subject/object pairs and avoiding "Me and Ali went".',
        explanation:
          'Always place the other person before "I" or "me" out of politeness ("Nadia and I", not "I and Nadia"), and use "I" before verbs.',
        keyRules: [
          'Subject before verb: I, he, she, we, they.',
          'Object after verb or preposition: me, him, her, us, them.',
        ],
        examples: ['He helped me yesterday.', 'Ayesha and I are classmates.'],
      },
      Intermediate: {
        focus: 'Compound objects after prepositions ("between you and me") and comparisons ("taller than I am / me").',
        explanation:
          'Many speakers overcorrect into saying "between you and I"—remember "between" is a preposition, so standard grammar requires "between you and me"!',
        keyRules: [
          'After "between", "for", "with", "except", always use object forms ("between him and me").',
          'In comparisons after "than/as", "than I am" is formal; "than me" is standard everyday speech.',
        ],
        examples: [
          'Between you and me, the schedule feels tight.',
          'The trainer assigned the task to Tariq and me.',
        ],
      },
      Advanced: {
        focus: 'Formal predicative nominatives ("It was she who...") vs natural conversational usage ("It was her").',
        explanation:
          'Traditional formal grammar places subject pronouns after "be" ("It was I who suggested it"), while natural modern spoken English uses object forms ("That’s her at the door").',
        keyRules: [
          'In formal academic writing, pair "than/as" with a verb ("She runs faster than I do") to stay both clear and natural.',
          'Keep register steady—avoid hypercorrection like "Send it to Bilal and I".',
        ],
        examples: [
          'Wait—was it she who submitted the proposal, or her colleague?',
          'No one understands the system better than he does.',
        ],
      },
    },
    examples: ['I / me', 'he / him', 'she / her', 'we / us', 'they / them', 'between you and me'],
    exampleSentences: [
      {
        english: 'Zara and I met them outside the auditorium before noon.',
        sentenceType: 'affirmative',
        usageContext: 'Compound subject + object pronoun',
        highlightFocus: 'Zara and I ... them',
        whyCorrect: '"I" sits in subject position before "met", and "them" receives the action.',
      },
      {
        english: 'He did not tell us about the platform change.',
        sentenceType: 'negative',
        usageContext: 'Subject + negative verb + object pronoun',
        highlightFocus: 'He ... us',
        whyCorrect: '"He" performs the verb and "us" is the indirect object after "tell".',
      },
      {
        english: 'Could you share the link with Fatima and me?',
        sentenceType: 'interrogative',
        usageContext: 'Compound object after preposition "with"',
        highlightFocus: 'with Fatima and me',
        whyCorrect: 'After preposition "with", use object pronoun "me" (not "I").',
      },
    ],
    realLifeUsage: [
      'Introducing yourself and teammates politely ("Sara and I handle customer support").',
      'Replying naturally in daily chats ("Wait for me!", "Give it to him").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Subject Pronoun vs Object Pronoun',
        differenceSummary:
          'Subject pronouns start the action; object pronouns receive the action or follow a preposition.',
        contrastExampleA: 'Subject: "We invited them to dinner."',
        contrastExampleB: 'Object: "They invited us to dinner."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Me and my brother live near the park.',
        correct: 'My brother and I live near the park.',
        why: 'Use subject pronoun "I" before the verb "live", and politely mention the other person first.',
      },
      {
        incorrect: 'Please keep this secret between you and I.',
        correct: 'Please keep this secret between you and me.',
        why: '"Between" is a preposition, which must take object pronoun "me".',
      },
    ],
    guidedPractice: [
      {
        id: 'm04_t01_gp1',
        instruction: 'Use the cover-one-name test to choose I or me.',
        prompt: '1) Wait for Bilal and (I/me). | 2) Bilal and (I/me) will bring snacks.',
        modelAnswer: '1) Wait for Bilal and me. | 2) Bilal and I will bring snacks.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm04_t01_ex1',
        type: 'fill_in_blank',
        prompt: 'Choose the right pronoun: "The mentor congratulated Nadia and ______ (I / me)."',
        correctAnswer: 'me',
        acceptableAnswers: ['me'],
        hint: 'Cover "Nadia and" mentally: "The mentor congratulated ___."',
        explanation: 'Object position after "congratulated" requires "me".',
      },
      {
        id: 'm04_t01_ex2',
        type: 'multiple_choice',
        prompt: 'Which sentence is grammatically accurate?',
        options: [
          'Her and me arrived early.',
          'She and I arrived early.',
          'Between you and I, this is easy.',
          'Send the file to he and I.',
        ],
        correctAnswer: 'She and I arrived early.',
        hint: 'Check both subject positions before "arrived".',
        explanation: '"She" and "I" are both subject pronouns before the verb.',
      },
      {
        id: 'm04_t01_ex3',
        type: 'sentence_correction',
        prompt: 'Fix the pronoun mistakes: "Me and him saw she at the bus stop."',
        correctAnswer: 'He and I saw her at the bus stop.',
        acceptableAnswers: ['He and I saw her at the bus stop'],
        hint: 'Change subjects to "He and I", and object after "saw" to "her".',
        explanation: 'Subjects before "saw" take "He and I"; the object after "saw" takes "her".',
      },
    ],
    quiz: [
      {
        id: 'm04_t01_q1',
        question: 'Which pronoun pair belongs in: "______ invited ______ to join the study group"?',
        options: ['Us / they', 'We / them', 'We / they', 'Us / them'],
        correctIndex: 1,
        explanation: '"We" is the subject performing "invited", and "them" is the object receiving the invitation.',
      },
      {
        id: 'm04_t01_q2',
        question: 'Why is "Please send the photos to Ayesha and I" incorrect?',
        options: [
          '"Ayesha" should come second',
          'After preposition "to", an object pronoun ("me") is required',
          '"Photos" is singular',
          '"Send" needs a subject pronoun after it',
        ],
        correctIndex: 1,
        explanation: 'Prepositions ("to", "for", "with", "between") always require object pronouns ("me").',
      },
    ],
    summary:
      'Use subject pronouns (I, he, she, we, they) before verbs and object pronouns (me, him, her, us, them) after verbs and prepositions.',
  }),

  // 2. Possessive Pronouns vs Possessive Adjectives
  buildGrammarLesson({
    id: 'en_gram_m04_t02',
    title: 'Possessive Pronouns vs Possessive Adjectives',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Distinguish possessive adjectives/determiners (my, your, his, her, its, our, their + NOUN) from standalone possessive pronouns (mine, yours, his, hers, ours, theirs).',
      'Never add apostrophes to possessive pronouns ("hers", "ours", "theirs", "its").',
      'Use "its" (possessive) vs "it’s" (it is / it has) and "your" vs "you’re" with 100% accuracy.',
    ],
    introduction:
      'Should you say "This is my phone" or "This is mine phone"? Knowing one tiny rule keeps possessive adjectives and possessive pronouns crystal clear.',
    definition:
      'Possessive adjectives (my, your, his, her, its, our, their) sit directly BEFORE a noun to show ownership; possessive pronouns (mine, yours, his, hers, ours, theirs) REPLACE the noun completely and stand alone.',
    detailedEnglishExplanation:
      'Look right after the word: if a noun follows, pick a possessive adjective ("my keys", "her desk", "their plan"); if NO noun follows, pick a possessive pronoun ("These keys are mine", "That desk is hers", "The victory is theirs"). Notice two huge rules: (1) Possessive pronouns NEVER take apostrophes—write "hers", "ours", "yours", "theirs", and "its" (NEVER "her’s" or "our’s"); (2) Remember "it’s" = "it is/it has", "you’re" = "you are", and "they’re" = "they are", whereas possessive forms have zero apostrophes ("its color", "your ticket", "their house").',
    rulesAndStructures: [
      {
        ruleTitle: 'Before a Noun vs Standing Alone',
        pattern: 'Possessive Adjective + Noun  |  Possessive Pronoun (NO noun after it)',
        explanation:
          'Never stack a possessive pronoun in front of a noun or leave "my/our/your/their" bare without a noun.',
        examples: ['my notebook -> mine', 'your seat -> yours', 'our project -> ours', 'their idea -> theirs'],
      },
      {
        ruleTitle: 'Zero Apostrophes on Possessive Pronouns',
        pattern: 'its · yours · hers · ours · theirs (NO apostrophe!)',
        explanation:
          'Apostrophes on "it’s", "you’re", and "they’re" always indicate contractions (missing letters), never ownership.',
        examples: ['The dog wagged its tail.', 'It’s (= It is) raining outside.'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Core pairs (my/mine, your/yours, our/ours) and dropping wrong -s or apostrophes.',
        explanation:
          'Never say "mines" or "our’s"—remember "mine" has no -s, while "yours, hers, ours, theirs" add plain -s with no apostrophe.',
        keyRules: [
          'Say "This bag is mine" (never "mines").',
          'Always follow "my, your, her, our, their" with a noun.',
        ],
        examples: ['Is this your umbrella? No, mine is blue.', 'That seat is hers.'],
      },
      Intermediate: {
        focus: 'Apostrophe homophone traps (its/it’s, your/you’re, their/they’re/there) and double possessives.',
        explanation:
          'Test "it’s" by expanding to "it is" or "it has"—if that sounds wrong, you need "its"! Also recognize "a friend of mine/hers" ("of" + possessive pronoun).',
        keyRules: [
          'Say "a friend of mine" (never "a friend of me").',
          'Check "its" vs "it’s" by reading "it is" aloud in the sentence.',
        ],
        examples: [
          'The company updated its website because it’s launching a new app.',
          'Sara is a colleague of ours.',
        ],
      },
      Advanced: {
        focus: 'Elliptical comparisons ("My essay is shorter than yours") and gender-neutral "their/theirs".',
        explanation:
          'Possessive pronouns keep comparisons concise by replacing repeated noun phrases cleanly, and note that "its" rarely appears alone as a standalone pronoun—rephrase with "its own" instead.',
        keyRules: [
          'Use possessive pronouns to avoid repeating long noun phrases in comparisons.',
          'Avoid leaving bare "its" at the end of a clause ("Its battery lasted longer than my phone’s", or "than hers").',
        ],
        examples: [
          'Their proposal requires fewer resources than ours.',
          'Every participant submitted their draft ahead of schedule.',
        ],
      },
    },
    examples: ['my / mine', 'your / yours', 'her / hers', 'our / ours', 'their / theirs', 'its vs it’s'],
    exampleSentences: [
      {
        english: 'My laptop is charging on the desk, and hers is inside the bag.',
        sentenceType: 'affirmative',
        usageContext: 'Contrasting possessive adjective ("My") with possessive pronoun ("hers")',
        highlightFocus: 'My laptop ... hers',
        whyCorrect: '"My" modifies the noun "laptop"; "hers" stands alone replacing "her laptop".',
      },
      {
        english: 'That green suitcase is not ours; ours has a yellow tag.',
        sentenceType: 'negative',
        usageContext: 'Standalone possessive pronoun without apostrophe',
        highlightFocus: 'ours',
        whyCorrect: '"Ours" stands independently without a following noun and takes zero apostrophe.',
      },
      {
        english: 'Are these keys yours, or did someone else leave them here?',
        sentenceType: 'interrogative',
        usageContext: 'Question using standalone possessive pronoun',
        highlightFocus: 'yours',
        whyCorrect: 'No noun follows "yours", so it replaces "your keys".',
      },
    ],
    realLifeUsage: [
      'Sorting personal belongings cleanly at home, school, or offices ("Is this charger yours or mine?").',
      'Eliminating "its/it’s" and "your/you’re" errors in emails and social posts.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Its vs It’s & Your vs You’re',
        differenceSummary:
          'No apostrophe = ownership (its color, your bag); Apostrophe = contraction ("it is", "you are").',
        contrastExampleA: 'Ownership: "The tree lost its leaves; check your coat."',
        contrastExampleB: 'Contraction: "It’s chilly today, so you’re wearing a coat."',
      },
    ],
    comparisonTable: {
      columns: ['Person', 'Possessive Adjective (+ Noun)', 'Possessive Pronoun (Alone)'],
      rows: [
        ['1st / 2nd Singular', 'my book · your pen', 'mine · yours'],
        ['3rd Singular', 'his hat · her bag · its tail', 'his · hers · (its own)'],
        ['Plural', 'our room · their car', 'ours · theirs'],
      ],
    },
    commonMistakes: [
      {
        incorrect: 'This seat is her’s, and that coffee mug is mines.',
        correct: 'This seat is hers, and that coffee mug is mine.',
        why: 'Possessive pronouns never use apostrophes ("hers") and "mine" never adds -s.',
      },
      {
        incorrect: 'The phone lost it’s signal during the storm.',
        correct: 'The phone lost its signal during the storm.',
        why: '"Signal" belongs to the phone, so use possessive "its" without an apostrophe ("it’s" means "it is").',
      },
    ],
    guidedPractice: [
      {
        id: 'm04_t02_gp1',
        instruction: 'Choose the right word in each pair.',
        prompt: '1) (Their / Theirs / They’re) house is near (our / ours). | 2) Check (your / you’re) email before (its / it’s) too late.',
        modelAnswer: '1) Their house is near ours. | 2) Check your email before it’s too late.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm04_t02_ex1',
        type: 'fill_in_blank',
        prompt: 'Complete cleanly: "We met a close friend of ______ (us / our / ours) at the station."',
        correctAnswer: 'ours',
        acceptableAnswers: ['ours'],
        hint: 'After "a friend of...", use the standalone possessive pronoun.',
        explanation: 'English uses the double possessive pattern "a friend of + mine/yours/hers/ours/theirs".',
      },
      {
        id: 'm04_t02_ex2',
        type: 'multiple_choice',
        prompt: 'Which sentence has ZERO apostrophe or possessive errors?',
        options: [
          'The puppy chased it’s tail until it got dizzy.',
          'Your’s is much neater than mine.',
          'Their garden is bigger than ours.',
          'That blue folder is her’s.',
        ],
        correctAnswer: 'Their garden is bigger than ours.',
        hint: 'Look for a sentence using a possessive adjective + noun and a clean apostrophe-free possessive pronoun.',
        explanation: '"Their" modifies "garden", and "ours" stands alone with no apostrophe.',
      },
      {
        id: 'm04_t02_ex3',
        type: 'sentence_correction',
        prompt: 'Fix both mistakes: "Is this notebook your’s, or is it my?"',
        correctAnswer: 'Is this notebook yours, or is it mine?',
        acceptableAnswers: ['Is this notebook yours, or is it mine'],
        hint: 'Remove the apostrophe from "your’s" and replace "my" with its standalone partner.',
        explanation: 'Use "yours" (no apostrophe) and "mine" when no noun follows.',
      },
    ],
    quiz: [
      {
        id: 'm04_t02_q1',
        question: 'When should you write "it’s" WITH an apostrophe?',
        options: [
          'Whenever something belongs to an animal or object',
          'ONLY when it means "it is" or "it has"',
          'At the end of every sentence',
          'Before plural nouns',
        ],
        correctIndex: 1,
        explanation: '"It’s" is strictly a contraction of "it is" or "it has"; possessive "its" never takes an apostrophe.',
      },
      {
        id: 'm04_t02_q2',
        question: 'In "That seat is theirs", what type of word is "theirs"?',
        options: [
          'Possessive adjective',
          'Possessive pronoun',
          'Object personal pronoun',
          'Reflexive pronoun',
        ],
        correctIndex: 1,
        explanation: '"Theirs" stands completely alone without a noun after it, replacing "their seat".',
      },
    ],
    summary:
      'Possessive adjectives (my, your, its, our, their) stand before nouns; possessive pronouns (mine, yours, hers, ours, theirs) replace nouns and never take apostrophes.',
  }),

  // 3. Reflexive Pronouns
  buildGrammarLesson({
    id: 'en_gram_m04_t03',
    title: 'Reflexive Pronouns',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Form all eight reflexive pronouns accurately (myself, yourself, himself, herself, itself, ourselves, yourselves, themselves).',
      'Use reflexive pronouns when the subject and object of the verb are the SAME person or thing.',
      'Avoid non-standard forms ("hisself", "theirselves") and unnecessary reflexives in place of "me/I".',
    ],
    introduction:
      'When Tariq makes tea for Nadia, we say "Tariq made her tea." When Tariq makes tea for Tariq, the action bounces back like a mirror: "Tariq made himself tea."',
    definition:
      'A reflexive pronoun (-self / -selves) is an object pronoun used when the person or thing performing the verb is the exact same person or thing receiving it.',
    detailedEnglishExplanation:
      'Singular reflexives end in -self (myself, yourself, himself, herself, itself, oneself), while plural reflexives switch to -selves (ourselves, yourselves, themselves). Notice the spelling traps: use "himself" (NOT "hisself") and "themselves" (NOT "theirselves"). Use a reflexive ONLY when subject and object match ("She taught herself Python") or with "by + reflexive" meaning alone/without help ("He lives by himself"). Do NOT use "myself" politely instead of "I" or "me" ("Contact Sara or myself" -> wrong; say "Contact Sara or me")!',
    rulesAndStructures: [
      {
        ruleTitle: 'Mirror Rule (Subject = Object)',
        pattern: 'Subject + Verb (+ Preposition) + Matching -self/-selves Pronoun',
        explanation:
          'Check that the -self pronoun matches the sentence subject in number and gender.',
        examples: ['I introduced myself.', 'They blamed themselves.', 'Did you hurt yourself? (one person) / yourselves? (group)'],
      },
      {
        ruleTitle: 'No "Myself" When "I" or "Me" Belongs',
        pattern: 'Different subject -> use me/him/her, NOT myself',
        explanation:
          'Never use "myself" as a subject or when someone else performs the action.',
        examples: ['Wrong: "My friend and myself went." -> Right: "My friend and I went."'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Singular vs plural forms (-self vs -selves) and everyday expressions ("enjoy yourself", "help yourself").',
        explanation:
          'Note that "you" has TWO reflexives: "yourself" for one person and "yourselves" for two or more people.',
        keyRules: [
          'Always spell "himself" and "themselves" (never "hisself" / "theirselves").',
          'Use "by myself / by herself" to mean "alone" or "without help".',
        ],
        examples: ['Be careful—don’t burn yourself!', 'We cooked dinner by ourselves.'],
      },
      Intermediate: {
        focus: 'When NOT to use reflexives (washing/shaving/dressing + prepositions of place).',
        explanation:
          'Unlike many languages, English usually skips reflexives for routine daily body care ("I shaved", "She dressed quickly"—add "herself" only for young children/patients showing effort) and skips them after spatial prepositions ("He kept his bag next to him", NOT "next to himself").',
        keyRules: [
          'Omit reflexives after spatial prepositions ("Look behind you", "She brought her notes with her").',
          'Never substitute "myself" for "me" in business emails ("Please email Nadia or me", NOT "or myself").',
        ],
        examples: [
          'Did you bring your charger with you?',
          'She reminded herself to stay calm before the interview.',
        ],
      },
      Advanced: {
        focus: 'Contrastive reflexives, "each other" vs "themselves", and generic "oneself".',
        explanation:
          'Carefully separate reflexive "-selves" (each person acts on themselves) from reciprocal "each other" (mutual two-way action): "They blamed themselves" vs "They blamed each other". Formal "one" pairs with "oneself" ("One should prepare oneself carefully").',
        keyRules: [
          'Distinguish "They helped themselves" (self-service / each helped self) from "They helped each other" (mutual aid).',
          'Use "themselves" naturally as the reflexive partner of singular "they" ("Someone locked themselves out", or "themself" in informal usage, though "themselves" remains standard in formal tests).',
        ],
        examples: [
          'Every participant should pace themselves throughout the workshop.',
          'The two founders congratulated each other—not merely themselves.',
        ],
      },
    },
    examples: ['myself', 'yourself / yourselves', 'himself', 'herself', 'ourselves', 'themselves'],
    exampleSentences: [
      {
        english: 'Ayesha taught herself graphic design using free online tutorials.',
        sentenceType: 'affirmative',
        usageContext: 'Subject and indirect object are the same person',
        highlightFocus: 'Ayesha ... herself',
        whyCorrect: '"Ayesha" is both teacher and learner, requiring reflexive "herself".',
      },
      {
        english: 'They did not blame themselves for the weather delay.',
        sentenceType: 'negative',
        usageContext: 'Plural reflexive pronoun with -selves',
        highlightFocus: 'themselves',
        whyCorrect: 'Plural subject "They" takes "themselves" (never "theirselves").',
      },
      {
        english: 'Did everyone enjoy yourselves at the farewell dinner?',
        sentenceType: 'interrogative',
        usageContext: 'Plural "yourselves" addressing a group',
        highlightFocus: 'yourselves',
        whyCorrect: 'Addressing multiple people takes plural "-selves" ("yourselves").',
      },
    ],
    realLifeUsage: [
      'Introducing yourself politely ("Allow me to introduce myself").',
      'Welcoming guests warmly ("Please make yourselves comfortable" / "Help yourself to tea").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Reflexive vs Emphatic / Intensive Pronoun (Topic 04)',
        differenceSummary:
          'Reflexive pronouns are REQUIRED as the object of the verb (removing them breaks meaning); emphatic pronouns only add emphasis and can be removed cleanly.',
        contrastExampleA: 'Reflexive: "He cut himself while chopping onions." (required object)',
        contrastExampleB: 'Emphatic: "He cooked the whole meal himself." (optional emphasis)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Please send your questions to Tariq or myself.',
        correct: 'Please send your questions to Tariq or me.',
        why: 'The subject is "(You)", not "I"—so use ordinary object pronoun "me", not "myself".',
      },
      {
        incorrect: 'The boys fixed the broken gate theirselves.',
        correct: 'The boys fixed the broken gate themselves.',
        why: '"Theirselves" and "hisself" are non-standard; always use "themselves" and "himself".',
      },
    ],
    guidedPractice: [
      {
        id: 'm04_t03_gp1',
        instruction: 'Choose the right pronoun (reflexive OR plain personal pronoun).',
        prompt: '1) She brought an umbrella with (her / herself). | 2) He poured (him / himself) a cup of tea.',
        modelAnswer: '1) with her (spatial preposition) | 2) poured himself (same person receives the tea).',
      },
    ],
    interactiveExercises: [
      {
        id: 'm04_t03_ex1',
        type: 'fill_in_blank',
        prompt: 'Insert the right reflexive: "We should give ______ (ourselves / us) enough time to review."',
        correctAnswer: 'ourselves',
        acceptableAnswers: ['ourselves'],
        hint: 'Subject is "We", and "We" are receiving the extra time.',
        explanation: 'Subject and indirect object are identical ("We"), so plural reflexive "ourselves" is required.',
      },
      {
        id: 'm04_t03_ex2',
        type: 'multiple_choice',
        prompt: 'Which sentence uses a pronoun ACCURATELY?',
        options: [
          'Hasan fixed the leaky tap hisself.',
          'Please contact Bilal or myself with updates.',
          'I woke up early and made myself breakfast.',
          'Look behind yourself—someone dropped a bag! (prefer plain object)',
        ],
        correctAnswer: 'I woke up early and made myself breakfast.',
        hint: 'Check spelling ("himself") and avoid unnecessary "myself" after prepositions or instead of "me".',
        explanation: 'In "I made myself breakfast", the subject "I" and beneficiary "myself" match cleanly.',
      },
      {
        id: 'm04_t03_ex3',
        type: 'sentence_correction',
        prompt: 'Fix the unnecessary reflexive error: "Nadia and myself will host Friday’s study session."',
        correctAnswer: 'Nadia and I will host Friday’s study session.',
        acceptableAnswers: ['Nadia and I will host Friday’s study session'],
        hint: 'Never use "myself" as a subject before the verb.',
        explanation: 'Compound subjects before verbs require "I", not "myself".',
      },
    ],
    quiz: [
      {
        id: 'm04_t03_q1',
        question: 'Which pair of reflexive spellings is 100% standard English?',
        options: [
          'hisself / theirselves',
          'himself / themselves',
          'himself / themselfs',
          'ourself / yourselfs',
        ],
        correctIndex: 1,
        explanation: '"Himself" and "themselves" are the only standard spellings.',
      },
      {
        id: 'm04_t03_q2',
        question: 'What does "She lives by herself" mean?',
        options: [
          'She lives near her sister.',
          'She lives alone without roommates or family.',
          'She hates living in a house.',
          'She built the house.',
        ],
        correctIndex: 1,
        explanation: '"By + reflexive pronoun" means alone or independently without help.',
      },
    ],
    summary:
      'Use -self/-selves reflexives when subject and object match (or "by + -self" = alone)—never replace ordinary "I/me" with "myself".',
  }),

  // 4. Emphatic / Intensive Pronouns
  buildGrammarLesson({
    id: 'en_gram_m04_t04',
    title: 'Emphatic / Intensive Pronouns',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 12,
    learningObjectives: [
      'Recognize that emphatic (intensive) pronouns share the exact same -self/-selves spellings as reflexives, yet serve a completely different grammatical job.',
      'Use the Removal Test to verify whether a -self word is emphatic or reflexive.',
      'Place emphatic pronouns cleanly right after the noun/pronoun or at the end of the clause.',
    ],
    introduction:
      '"The director replied." vs "The director HERSELF replied!" Same core meaning—but adding "herself" spotlights surprise, pride, or personal responsibility.',
    definition:
      'An emphatic (intensive) pronoun is a -self/-selves word placed after a noun/pronoun or at the end of a clause purely to add emphasis, without acting as the object of the verb.',
    detailedEnglishExplanation:
      'Emphatic pronouns look identical to reflexive pronouns (myself, yourself, himself, herself, itself, ourselves, yourselves, themselves), so learners sometimes confuse them. Here is the instant test: TRY REMOVING THE -SELF WORD. In "I baked the bread myself", removing "myself" leaves "I baked the bread"—a completely grammatical sentence! That proves "myself" is emphatic/intensive. By contrast, in "I hurt myself", removing "myself" breaks the sentence ("I hurt" -> hurt what?), proving it is reflexive. Emphatic pronouns appear either right after the noun they emphasize ("The mayor himself attended") or at the end ("We painted the room ourselves").',
    rulesAndStructures: [
      {
        ruleTitle: 'Two Valid Positions for Emphasis',
        pattern: 'Noun + Intensive Pronoun + Verb  OR  Subject + Verb + Object + Intensive Pronoun',
        explanation:
          'Put it right after the person to emphasize WHO did it ("The CEO herself called"), or at the end to emphasize doing it without help ("We built it ourselves").',
        examples: ['I myself verified the numbers.', 'They repaired the bicycle themselves.'],
      },
      {
        ruleTitle: 'The Removal Test (Reflexive vs Emphatic)',
        pattern: 'Removable without breaking grammar = Emphatic | Essential object = Reflexive',
        explanation:
          'If the sentence still has its subject, verb, and object after deleting "-self", the word is emphatic.',
        examples: ['Emphatic: "Sara designed the poster (herself)."', 'Reflexive: "Sara reminded (herself) to call."'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Adding "myself / ourselves / yourself" at the end for pride or surprise.',
        explanation:
          'Use "I did it myself!" when you want listeners to know you completed something personally without someone else doing it for you.',
        keyRules: [
          'Make sure the -self word matches the noun it emphasizes ("She... herself", "We... ourselves").',
          'Remember it can sit at the end of a full sentence.',
        ],
        examples: ['Did you make this cake yourself?', 'We cleaned the whole classroom ourselves.'],
      },
      Intermediate: {
        focus: 'Placing emphatic pronouns directly after nouns + separating them from reflexives.',
        explanation:
          'Notice the contrast: "The teacher explained it herself" (nobody else did it for her) vs "The teacher herself had to check the answer" (even the expert checked!).',
        keyRules: [
          'Use the Removal Test on exams or writing checks to label reflexive vs emphatic.',
          'Do not put commas around emphatic pronouns unless setting off a side remark.',
        ],
        examples: [
          'The author himself answered readers’ questions.',
          'Even if the app updates itself, you should check the settings yourself.',
        ],
      },
      Advanced: {
        focus: 'Rhetorical emphasis, avoiding redundancy ("personally... myself"), and formal contrast.',
        explanation:
          'In polished writing, do not stack "personally" AND "myself" together ("I personally saw it myself" is redundant—pick one!). Emphatic pronouns also highlight irony or authority ("The city itself was transformed").',
        keyRules: [
          'Avoid stacking "personally" + "myself" in the same clause.',
          'Use "itself" to spotlight an entire concept or institution ("The journey itself was rewarding").',
        ],
        examples: [
          'The building itself dates back to 1890, though the interior was renovated.',
          'You will have to weigh that trade-off yourself.',
        ],
      },
    },
    examples: ['The manager himself', 'baked it myself', 'repaired it themselves', 'the city itself'],
    exampleSentences: [
      {
        english: 'The principal herself welcomed every new student at the gate.',
        sentenceType: 'affirmative',
        usageContext: 'Emphatic pronoun placed directly after the subject noun',
        highlightFocus: 'The principal herself',
        whyCorrect: 'Removing "herself" keeps "The principal welcomed every new student"—proving it adds pure emphasis.',
      },
      {
        english: 'He did not write the report himself; his assistant drafted it.',
        sentenceType: 'negative',
        usageContext: 'Negative contrast emphasizing personal responsibility',
        highlightFocus: 'himself',
        whyCorrect: 'Spotlights who actually wrote the report vs who did not.',
      },
      {
        english: 'Did you repair the broken lock yourself?',
        sentenceType: 'interrogative',
        usageContext: 'Clause-final emphatic pronoun in a question',
        highlightFocus: 'yourself',
        whyCorrect: 'Asks proudly/curiously whether the listener fixed it without hiring help.',
      },
    ],
    realLifeUsage: [
      'Highlighting personal effort in interviews ("I built the prototype myself").',
      'Clarifying when a top person or organization did something directly ("The founder herself replied").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Emphatic Pronoun vs Reflexive Pronoun',
        differenceSummary:
          'Identical forms (-self/-selves), different jobs: emphatic is removable emphasis; reflexive is a necessary object matching the subject.',
        contrastExampleA: 'Emphatic: "I watched the interview myself." (optional)',
        contrastExampleB: 'Reflexive: "I watched myself on video." (required object)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'I personally checked every single page myself.',
        correct: 'I checked every single page myself. / I personally checked every single page.',
        why: 'Using both "personally" and "myself" repeats the same emphasis twice.',
      },
      {
        incorrect: 'The team theirselves organized the charity drive.',
        correct: 'The team itself / The team members themselves organized the charity drive.',
        why: '"Theirselves" does not exist; use "itself" for a singular collective noun or "themselves" for plural individuals.',
      },
    ],
    guidedPractice: [
      {
        id: 'm04_t04_gp1',
        instruction: 'Label each underlined -self word as REFLEXIVE or EMPHATIC using the Removal Test.',
        prompt: 'A: She blamed herself for the delay. | B: She drove to the airport herself.',
        modelAnswer: 'A: Reflexive (cannot remove without breaking object). | B: Emphatic (removable: "She drove to the airport").',
      },
    ],
    interactiveExercises: [
      {
        id: 'm04_t04_ex1',
        type: 'identify_form',
        prompt: 'In "The chef herself brought out the dessert", how is "herself" functioning?',
        options: ['Reflexive pronoun', 'Emphatic / Intensive pronoun', 'Possessive pronoun', 'Demonstrative pronoun'],
        correctAnswer: 'Emphatic / Intensive pronoun',
        hint: 'Try removing "herself": does the sentence still make complete grammatical sense?',
        explanation: '"The chef brought out the dessert" already has subject + verb + object, so "herself" is pure emphasis (emphatic).',
      },
      {
        id: 'm04_t04_ex2',
        type: 'fill_in_blank',
        prompt: 'Add an emphatic pronoun for emphasis: "Even the grammar textbook ______ admits there are exceptions."',
        correctAnswer: 'itself',
        acceptableAnswers: ['itself'],
        hint: '"Textbook" is a singular non-living noun.',
        explanation: 'Singular non-living nouns pair with emphatic "itself".',
      },
      {
        id: 'm04_t04_ex3',
        type: 'multiple_choice',
        prompt: 'Which sentence contains a REFLEXIVE (not emphatic) pronoun?',
        options: [
          'They painted the classroom themselves.',
          'The mayor himself opened the library.',
          'Please introduce yourself to the group.',
          'We checked the schedule ourselves.',
        ],
        correctAnswer: 'Please introduce yourself to the group.',
        hint: 'Find the sentence where removing the -self word leaves the verb without its needed object.',
        explanation: 'In "introduce yourself", "yourself" is the direct object of "introduce"—making it reflexive.',
      },
    ],
    quiz: [
      {
        id: 'm04_t04_q1',
        question: 'What is the quickest test to tell an emphatic pronoun apart from a reflexive pronoun?',
        options: [
          'Emphatic pronouns end in -selves; reflexives end in -self.',
          'Removing an emphatic pronoun leaves the sentence grammatically complete.',
          'Emphatic pronouns only appear with "I".',
          'Reflexive pronouns always start a sentence.',
        ],
        correctIndex: 1,
        explanation: 'Because emphatic pronouns are added purely for stress, removing them never breaks core sentence grammar.',
      },
      {
        id: 'm04_t04_q2',
        question: 'Which sentence uses an emphatic pronoun cleanly without redundancy?',
        options: [
          'I personally signed the contract myself.',
          'The engineer herself inspected the bridge.',
          'My friends hisself built the desk.',
          'Myself fixed the error.',
        ],
        correctIndex: 1,
        explanation: '"The engineer herself inspected the bridge" places the matching intensive pronoun smoothly right after the subject.',
      },
    ],
    summary:
      'Emphatic (intensive) pronouns use -self/-selves for spotlight emphasis and pass the Removal Test without breaking sentence structure.',
  }),

  // 5. Demonstrative Pronouns
  buildGrammarLesson({
    id: 'en_gram_m04_t05',
    title: 'Demonstrative Pronouns',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 12,
    learningObjectives: [
      'Use "this, that, these, those" accurately for near vs far and singular vs plural references.',
      'Distinguish demonstrative pronouns (standing alone) from demonstrative adjectives (before a noun).',
      'Use "this" and "that" smoothly in phone introductions and abstract references.',
    ],
    introduction:
      'When pointing at snacks on a table or ideas in a conversation, English uses four simple words—this, that, these, and those—to show both distance and number.',
    definition:
      'Demonstrative pronouns (this, that, these, those) stand in place of nouns to point out specific people, objects, or ideas based on nearness (here/now) vs distance (there/past) and singular vs plural.',
    detailedEnglishExplanation:
      'Match distance and number: "this" (singular, near in space or time) -> "This tastes great"; "these" (plural, near) -> "These are my notes"; "that" (singular, farther away in space or time) -> "That was an inspiring talk"; "those" (plural, farther away) -> "Those look ripe". Remember: when a noun immediately follows ("this cup", "those shoes"), the word acts as a demonstrative ADJECTIVE/determiner. When it stands without a noun right after it ("This is my cup", "Those are yours"), it is a demonstrative PRONOUN!',
    rulesAndStructures: [
      {
        ruleTitle: 'Distance & Number Grid',
        pattern: 'Near: this (1) / these (2+)  |  Far: that (1) / those (2+)',
        explanation:
          'Distance can be physical ("this chair here" vs "that door over there") or time-based ("this morning" vs "those days long ago").',
        examples: ['This is heavier than that.', 'These fit better than those.'],
      },
      {
        ruleTitle: 'Pronoun vs Adjective Check',
        pattern: 'Followed by Verb = Pronoun | Followed by Noun = Adjective / Determiner',
        explanation:
          'Always verify whether a noun sits right after this/that/these/those.',
        examples: ['Pronoun: "These are fresh."', 'Adjective: "These mangoes are fresh."'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Singular/plural verb matching ("This is / These are", "That is / Those are").',
        explanation:
          'Never pair plural "these" or "those" with singular "is"—always say "These are" and "Those were".',
        keyRules: [
          'This / That + is / was.',
          'These / Those + are / were.',
        ],
        examples: ['This is my friend Nadia.', 'Look at those mountains!'],
      },
      Intermediate: {
        focus: 'Phone etiquette ("Hello, this is Ali"), conversational reactions ("That’s true!"), and "the one / ones".',
        explanation:
          'On the phone, English speakers say "Hello, this is [Name]" and ask "Who is this/that?" rather than "I am Ali". In comparisons, avoid repeating a noun by using "that of" / "those of" or "the one(s)".',
        keyRules: [
          'Use "this" to introduce current or upcoming ideas; use "that" to react to what someone just said ("That makes sense!").',
          'Pronounce "this" (short /ɪ/, ends in /s/) clearly apart from "these" (long /iː/, ends in /z/).',
        ],
        examples: [
          '"Could we move the call to 3 PM?" — "That works for me."',
          'Hello, this is Tariq calling from NixTalk support.',
        ],
      },
      Advanced: {
        focus: 'Avoiding vague standalone "This" at the start of formal sentences.',
        explanation:
          'In academic or business writing, starting a sentence with bare "This shows..." can confuse readers if the previous sentence held multiple ideas. Pair "this" with a clear summary noun ("This finding shows...", "These delays suggest...") for razor-sharp clarity!',
        keyRules: [
          'Prefer "This trend / This policy / This result" over vague standalone "This" in essays.',
          'Use "those who..." cleanly for formal general groups ("Those who practice daily improve fastest").',
        ],
        examples: [
          'The climate of Lahore differs from that of coastal Karachi.',
          'Those who arrive early may choose front-row seats.',
        ],
      },
    },
    examples: ['This is delicious.', 'That was helpful.', 'These are yours.', 'Those are ripe.'],
    exampleSentences: [
      {
        english: 'These are the grammar charts we reviewed yesterday, and those on the shelf are new.',
        sentenceType: 'affirmative',
        usageContext: 'Near vs far plural demonstrative pronouns',
        highlightFocus: 'These are ... those',
        whyCorrect: 'Both "These" and "those" stand independently with plural verbs.',
      },
      {
        english: 'That does not sound like a fair solution to the problem.',
        sentenceType: 'negative',
        usageContext: 'Reacting to a previous suggestion with "That"',
        highlightFocus: 'That does not sound',
        whyCorrect: 'Uses singular "That" to refer back to an idea just mentioned.',
      },
      {
        english: 'Excuse me—is this yours, or did someone else drop it?',
        sentenceType: 'interrogative',
        usageContext: 'Pointing to a nearby singular object',
        highlightFocus: 'this',
        whyCorrect: '"This" stands alone for a nearby singular item.',
      },
    ],
    realLifeUsage: [
      'Answering phone calls politely ("Hi, this is Sara speaking").',
      'Shopping or pointing out items in a room ("How much are those?").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Demonstrative Pronoun vs Demonstrative Adjective',
        differenceSummary:
          'Pronouns replace the noun and precede a verb; adjectives sit directly before a noun.',
        contrastExampleA: 'Pronoun: "That is an inspiring book."',
        contrastExampleB: 'Adjective: "That book is inspiring."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'These is my favorite shoes.',
        correct: 'These are my favorite shoes.',
        why: '"These" and "those" are plural and always require plural verbs ("are", "were").',
      },
      {
        incorrect: 'Hello, I am Omar. Who are you? (on a phone call)',
        correct: 'Hello, this is Omar speaking. May I ask who is calling?',
        why: 'Natural English telephone etiquette uses "this is [Name]" rather than "I am".',
      },
    ],
    guidedPractice: [
      {
        id: 'm04_t05_gp1',
        instruction: 'Identify whether the underlined demonstrative is a PRONOUN or an ADJECTIVE.',
        prompt: 'A: This is my favorite mug. | B: This mug keeps tea warm.',
        modelAnswer: 'A: Pronoun (stands alone before "is"). | B: Adjective/determiner (modifies "mug").',
      },
    ],
    interactiveExercises: [
      {
        id: 'm04_t05_ex1',
        type: 'fill_in_blank',
        prompt: 'Choose the right form: "Look at the birds high up on the roof—______ (these / those) are sparrows."',
        correctAnswer: 'those',
        acceptableAnswers: ['those'],
        hint: 'Birds high up on a distant roof are plural AND far away.',
        explanation: 'Plural + far from speaker requires "those".',
      },
      {
        id: 'm04_t05_ex2',
        type: 'identify_form',
        prompt: 'In which sentence is "that" a DEMONSTRATIVE PRONOUN?',
        options: [
          'That bridge was built in 1960.',
          'The book that I borrowed is great.',
          'That was the best lesson of the week.',
          'She said that she would call.',
        ],
        correctAnswer: 'That was the best lesson of the week.',
        hint: 'Look for "that" pointing to something and acting as the subject before "was".',
        explanation: 'Here "That" points to an event/experience and stands alone as subject.',
      },
      {
        id: 'm04_t05_ex3',
        type: 'sentence_correction',
        prompt: 'Fix the agreement error: "Those was really helpful tips you shared!"',
        correctAnswer: 'Those were really helpful tips you shared!',
        acceptableAnswers: ['Those were really helpful tips you shared'],
        hint: '"Those" is plural.',
        explanation: 'Plural demonstrative "Those" requires the plural past verb "were".',
      },
    ],
    quiz: [
      {
        id: 'm04_t05_q1',
        question: 'Which demonstrative pronoun fits: "Hold this box in your hands while I carry ______ across the street"?',
        options: ['this', 'these', 'that', 'those'],
        correctIndex: 2,
        explanation: 'The first box is near ("this box"); the second single box farther away uses "that".',
      },
      {
        id: 'm04_t05_q2',
        question: 'Which formal comparison uses a demonstrative pronoun accurately?',
        options: [
          'The population of Karachi is larger than Lahore.',
          'The population of Karachi is larger than that of Lahore.',
          'The population of Karachi is larger than those of Lahore.',
          'The population of Karachi is larger than this of Lahore.',
        ],
        correctIndex: 1,
        explanation: '"That of Lahore" replaces singular "the population of Lahore" smoothly.',
      },
    ],
    summary:
      'Use this/these for near and that/those for distant singular/plural references—standing alone as pronouns or sitting before nouns as adjectives.',
  }),

  // 6. Interrogative Pronouns
  buildGrammarLesson({
    id: 'en_gram_m04_t06',
    title: 'Interrogative Pronouns',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Use the five interrogative pronouns (who, whom, whose, what, which) accurately to ask questions.',
      'Tell "who" (subject) apart from "whom" (object), and "whose" (ownership) apart from "who’s" (who is/who has).',
      'Distinguish "what" (unlimited choices) from "which" (a limited set of known options).',
    ],
    introduction:
      'Questions start conversations. Five question pronouns—who, whom, whose, what, and which—let you ask about people, ownership, things, and choices cleanly.',
    definition:
      'Interrogative pronouns (who, whom, whose, what, which) stand in place of the unknown noun or person in direct and indirect questions.',
    detailedEnglishExplanation:
      'Use "who" for people as the subject ("Who called earlier?") and "whom" for people as the object in formal style ("To whom did you speak?"—everyday conversation happily uses "Who did you speak to?"). Use "whose" to ask about ownership ("Whose is this?"), and NEVER confuse it with "who’s" (= "who is / who has"). Choose "what" when possibilities are wide open ("What happened?") and "which" when choosing from a clear limited group ("Which do you prefer—tea or coffee?"). Remember: if a noun sits right after "whose/what/which" ("Which color?"), it functions as an interrogative adjective/determiner; standing alone ("Which is yours?"), it is an interrogative pronoun!',
    rulesAndStructures: [
      {
        ruleTitle: 'Who vs Whom (He/Him Substitution)',
        pattern: 'Answer with He/She/They -> Who  |  Answer with Him/Her/Them -> Whom (formal) / Who (spoken)',
        explanation:
          'Turn the question into a statement with "he" or "him" to verify instantly.',
        examples: ['"Who called?" -> "He called."', '"Whom did you invite?" -> "I invited him."'],
      },
      {
        ruleTitle: 'Whose vs Who’s',
        pattern: 'Whose = ownership  |  Who’s = Who is / Who has',
        explanation:
          'Expand "who’s" into "who is/who has" to test whether the apostrophe belongs.',
        examples: ['Whose coat is this?', 'Who’s coming to the workshop? (= Who is)'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Who, what, which, and whose in basic everyday questions.',
        explanation:
          'Remember: "Who" asks about people, "What" asks about things/actions, "Which" picks from choices, and "Whose" asks about owners.',
        keyRules: [
          'Ask "Who" for people ("Who is your teacher?"), not "What" for a person’s identity.',
          'Remember when "who/what" is the subject, do NOT add "do/does" ("Who broke the glass?", NOT "Who did break...").',
        ],
        examples: ['What did you order?', 'Whose umbrella is near the door?'],
      },
      Intermediate: {
        focus: 'Subject questions vs object questions + "what vs which" + indirect questions.',
        explanation:
          'Notice the big word-order rule: Subject questions ("Who lives here?", "What caused the delay?") keep normal S+V order without "do/did", whereas Object questions ("Who did you meet?") invert with "do/did". Also in indirect questions ("Can you tell me who won?"), keep statement order.',
        keyRules: [
          'Subject question: Who + Verb ("Who called you?").',
          'Object question: Who + did/do + Subject + Verb ("Who did you call?").',
        ],
        examples: [
          'Which of these two schedules works better for you?',
          'Could you check whose phone is ringing?',
        ],
      },
      Advanced: {
        focus: 'Formal "whom" after prepositions ("For whom was this prepared?") and emphatic "-ever" interrogatives ("Whatever do you mean?").',
        explanation:
          'In formal correspondence, prepositions precede "whom" rather than sitting stranded ("To whom should I address the letter?"), though natural speech places prepositions at the end with "who".',
        keyRules: [
          'Right after a preposition ("to, for, by, with"), formal grammar always requires "whom" ("With whom did she travel?").',
          'Watch indirect object questions ("Please ask whoever is at the front desk").',
        ],
        examples: [
          'To whom should applicants send their transcripts?',
          'What exactly prompted that sudden revision?',
        ],
      },
    },
    examples: ['Who called?', 'Whose is this?', 'Which do you prefer?', 'What happened?', 'To whom?'],
    exampleSentences: [
      {
        english: 'Who organized today’s speaking circle?',
        sentenceType: 'interrogative',
        usageContext: 'Subject interrogative pronoun (no "did" needed)',
        highlightFocus: 'Who organized',
        whyCorrect: '"Who" is the subject performing "organized", so no auxiliary "did" is added.',
      },
      {
        english: 'I do not know whose notebook was left in Room 4.',
        sentenceType: 'negative',
        usageContext: 'Indirect question with "whose"',
        highlightFocus: 'whose',
        whyCorrect: '"Whose" asks about ownership without taking an apostrophe.',
      },
      {
        english: 'Which of those two explanations made the rule clearer?',
        sentenceType: 'interrogative',
        usageContext: 'Standalone "Which" choosing from a small set',
        highlightFocus: 'Which of those two',
        whyCorrect: 'Uses "Which" (limited choice of two) standing alone before "of".',
      },
    ],
    realLifeUsage: [
      'Asking clear questions in classrooms, meetings, and lost-and-found counters.',
      'Writing polite formal emails ("To whom it may concern" or "Could you let me know who is leading...").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'What vs Which',
        differenceSummary:
          'Use "what" for open, unlimited possibilities; use "which" when selecting from a known, limited group.',
        contrastExampleA: 'Open: "What would you like to drink?"',
        contrastExampleB: 'Limited: "Which would you prefer—green tea or black coffee?"',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Who’s keys are lying on the counter?',
        correct: 'Whose keys are lying on the counter?',
        why: '"Who’s" means "who is / who has"; ownership always takes "whose".',
      },
      {
        incorrect: 'Who did bring these delicious mangoes?',
        correct: 'Who brought these delicious mangoes?',
        why: 'When "Who" is the subject doing the action, omit "did" and use the normal past verb.',
      },
    ],
    guidedPractice: [
      {
        id: 'm04_t06_gp1',
        instruction: 'Choose the best interrogative pronoun for each blank.',
        prompt: '1) ______ (Who’s / Whose) is this jacket? | 2) ______ (What / Which) of these three routes is shortest?',
        modelAnswer: '1) Whose | 2) Which.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm04_t06_ex1',
        type: 'fill_in_blank',
        prompt: 'Choose the right word: "______ (Whose / Who’s) leading tonight’s pronunciation practice?"',
        correctAnswer: "Who's",
        acceptableAnswers: ['Who’s', "Who's", 'Who is'],
        hint: 'Try expanding it to "Who is".',
        explanation: '"Who’s" = "Who is", whereas "whose" shows ownership.',
      },
      {
        id: 'm04_t06_ex2',
        type: 'multiple_choice',
        prompt: 'Which question is grammatically correct?',
        options: [
          'Who did write this helpful guide?',
          'Who wrote this helpful guide?',
          'Whom wrote this helpful guide?',
          'What person did wrote this?',
        ],
        correctAnswer: 'Who wrote this helpful guide?',
        hint: '"Who" is the subject of the verb "write".',
        explanation: 'Subject questions use "Who + verb" directly without adding "did".',
      },
      {
        id: 'm04_t06_ex3',
        type: 'sentence_correction',
        prompt: 'Fix the interrogative pronoun: "To who should I submit the signed permission form?"',
        correctAnswer: 'To whom should I submit the signed permission form?',
        acceptableAnswers: [
          'To whom should I submit the signed permission form',
          'Who should I submit the signed permission form to?',
        ],
        hint: 'Right after a preposition ("To"), formal grammar requires the object form.',
        explanation: 'After preposition "To", use "whom" (or move "to" to the end with "Who" in speech).',
      },
    ],
    quiz: [
      {
        id: 'm04_t06_q1',
        question: 'In which sentence is "What" acting as an interrogative PRONOUN (not an adjective)?',
        options: [
          'What time does the bus arrive?',
          'What color did you pick?',
          'What caused the power outage?',
          'What platform are we on?',
        ],
        correctIndex: 2,
        explanation: 'In "What caused the power outage?", "What" stands alone as the subject rather than sitting before a noun.',
      },
      {
        id: 'm04_t06_q2',
        question: 'Choose the natural word to fill: "______ of these four laptops has the longest battery life?"',
        options: ['Who', 'Whom', 'Whose', 'Which'],
        correctIndex: 3,
        explanation: 'When choosing from a defined limited set ("these four laptops"), use "Which".',
      },
    ],
    summary:
      'Use who/whom for people, whose (no apostrophe) for ownership, what for open possibilities, and which for limited options.',
  }),

  // 7. Relative Pronouns
  buildGrammarLesson({
    id: 'en_gram_m04_t07',
    title: 'Relative Pronouns',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 15,
    learningObjectives: [
      'Connect clauses smoothly using who, whom, whose, which, and that.',
      'Choose the right relative pronoun for people vs things vs possession.',
      'Know when "that/who/which" can be omitted (object position) vs kept (subject position), and punctuate non-defining clauses with commas.',
    ],
    introduction:
      'Instead of two choppy sentences—"I met a mentor. She gave great advice."—relative pronouns snap them into one fluent sentence: "I met a mentor who gave great advice."',
    definition:
      'A relative pronoun (who, whom, whose, which, that) introduces a descriptive relative clause and links it back to a noun or pronoun (its antecedent) in the main sentence.',
    detailedEnglishExplanation:
      'Match relative pronouns to what they describe: "who" (people as subject/object), "whom" (people as formal object), "whose" (possession for people AND things: "the building whose roof leaked"), "which" (things/animals), and "that" (essential clauses for things or people). Two golden rules save learners from errors: (1) NEVER repeat an extra object pronoun at the end of a relative clause ("The book that I bought IT" -> wrong; "that" already stands for "it"); (2) In non-defining clauses giving bonus info between commas ("My sister, who lives in Leeds, is visiting"), use "who/which"—NEVER use "that" after a comma!',
    rulesAndStructures: [
      {
        ruleTitle: 'Matching Antecedent + Role',
        pattern: 'Person: who / that (subject) / whom (formal object) | Thing: which / that | Possession: whose',
        explanation:
          'Notice "whose" works for objects too ("the car whose tire was flat")—no need for "which’s" (which does not exist!).',
        examples: ['The student who asked is here.', 'The laptop that I use is light.'],
      },
      {
        ruleTitle: 'Defining (No Commas) vs Non-Defining (Commas)',
        pattern: 'Essential ID (no commas): that / who / which  |  Bonus info (, ... ,): who / which ONLY (no "that")',
        explanation:
          'When commas set off extra information you could delete without losing who you mean, never use "that".',
        examples: [
          'Defining: "The phone that fell is cracked."',
          'Non-defining: "My phone, which is two years old, still works fast."',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Combining two short sentences with "who" (people) and "which/that" (things).',
        explanation:
          'Use "who" for people and "that/which" for objects, and remember to remove the repeated "he/she/it"!',
        keyRules: [
          'Use "who" for people ("a teacher who explains clearly").',
          'Do NOT keep "it" or "her" inside the relative clause ("the bag that I lost", NOT "that I lost it").',
        ],
        examples: ['I have a friend who speaks three languages.', 'This is the bus that goes downtown.'],
      },
      Intermediate: {
        focus: 'Omitting object relative pronouns ("the book [that] I read") and using "whose".',
        explanation:
          'When the relative pronoun is followed by another subject + verb ("the movie [that] WE watched"), you may omit "that/who"; when it is followed directly by the verb ("the movie that WON"), you MUST keep it.',
        keyRules: [
          'Can drop when followed by Subject + Verb: "The email (that) you sent arrived."',
          'Must keep when acting as subject: "The email that arrived had an attachment."',
        ],
        examples: [
          'The colleague whose desk is near the window helped me.',
          'The recipe you shared turned out delicious.',
        ],
      },
      Advanced: {
        focus: 'Sentence-modifying ", which..." clauses, "preposition + whom/which", and "that" vs "which" style.',
        explanation:
          'A comma + "which" can refer to an entire preceding clause ("He arrived twenty minutes early, which impressed the panel"). Formal prose avoids stranded prepositions by placing them before "which/whom" ("the topic on which she wrote").',
        keyRules: [
          'Never use ", that" to comment on an entire clause—always use ", which".',
          'Keep commas balanced around non-defining clauses—open and close the pair.',
        ],
        examples: [
          'She revised every draft carefully, which showed in her final score.',
          'The framework within which we operate requires transparency.',
        ],
      },
    },
    examples: ['who explained', 'whose bag', 'which surprised us', 'the book that I read'],
    exampleSentences: [
      {
        english: 'The instructor who led yesterday’s session shared helpful notes.',
        sentenceType: 'affirmative',
        usageContext: 'Defining relative clause for a person (subject role)',
        highlightFocus: 'who led yesterday’s session',
        whyCorrect: 'Uses "who" for a person acting as subject of "led", with no commas because it identifies which instructor.',
      },
      {
        english: 'That museum, which usually closes at five, did not charge admission today.',
        sentenceType: 'negative',
        usageContext: 'Non-defining relative clause with commas',
        highlightFocus: ', which usually closes at five,',
        whyCorrect: 'Uses "which" (never "that") inside balanced commas for bonus information.',
      },
      {
        english: 'Did you find the notes that you left in the library?',
        sentenceType: 'interrogative',
        usageContext: 'Relative pronoun replacing object "the notes"',
        highlightFocus: 'that you left',
        whyCorrect: 'Replaces "them" cleanly without repeating "left them" at the end.',
      },
    ],
    realLifeUsage: [
      'Describing people, tools, or places precisely when you forget a specific word ("the app that translates menus").',
      'Combining short sentences into smooth storytelling and essays.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Who vs Whose',
        differenceSummary:
          '"Who" replaces the person performing/receiving the action; "whose" replaces his/her/their to show ownership before a noun.',
        contrastExampleA: '"The girl who won the prize smiled."',
        contrastExampleB: '"The girl whose poem won the prize smiled."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'The laptop which I bought it yesterday works fast.',
        correct: 'The laptop which / that I bought yesterday works fast.',
        why: '"Which/that" already stands for "the laptop", so do not repeat "it" inside the clause.',
      },
      {
        incorrect: 'My hometown, that is famous for mangoes, grows rapidly.',
        correct: 'My hometown, which is famous for mangoes, grows rapidly.',
        why: 'After a comma in a non-defining clause, always use "which" (or "who" for people), never "that".',
      },
    ],
    guidedPractice: [
      {
        id: 'm04_t07_gp1',
        instruction: 'Combine each pair into one smooth sentence using a relative pronoun.',
        prompt: '1) I spoke to a doctor. Her clinic is nearby. | 2) Here is the key. You were looking for it.',
        modelAnswer: '1) I spoke to a doctor whose clinic is nearby. | 2) Here is the key (that) you were looking for.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm04_t07_ex1',
        type: 'fill_in_blank',
        prompt: 'Choose the right relative pronoun: "That is the engineer ______ bridge design won first prize."',
        correctAnswer: 'whose',
        acceptableAnswers: ['whose'],
        hint: 'Think "her/his bridge design".',
        explanation: 'Possession ("the engineer’s bridge design") requires "whose".',
      },
      {
        id: 'm04_t07_ex2',
        type: 'multiple_choice',
        prompt: 'Which sentence uses relative pronouns and commas accurately?',
        options: [
          'The coat that I bought it is warm.',
          'Lahore, that has rich history, attracts many visitors.',
          'The neighbor who waters our plants is away this week.',
          'This is the student which scored highest.',
        ],
        correctAnswer: 'The neighbor who waters our plants is away this week.',
        hint: 'Use "who" for people, never repeat "it", and never put "that" after a comma.',
        explanation: '"Who" matches person "neighbor" and accurately defines which neighbor without redundant pronouns.',
      },
      {
        id: 'm04_t07_ex3',
        type: 'sentence_correction',
        prompt: 'Fix the duplicate pronoun error: "The podcast that I recommended it to you has a new episode."',
        correctAnswer: 'The podcast that I recommended to you has a new episode.',
        acceptableAnswers: [
          'The podcast that I recommended to you has a new episode',
          'The podcast I recommended to you has a new episode.',
        ],
        hint: 'Remove the extra "it".',
        explanation: '"That" already stands in for "the podcast" as the object of "recommended".',
      },
    ],
    quiz: [
      {
        id: 'm04_t07_q1',
        question: 'In which sentence can the relative pronoun ("that/who") be OMITTED cleanly?',
        options: [
          'The bus that stops here runs every 15 minutes.',
          'The woman who lives upstairs plays violin.',
          'The book that I borrowed from you was inspiring.',
          'My uncle, who lives in Dubai, called yesterday.',
        ],
        correctIndex: 2,
        explanation: 'In "the book that I borrowed", "that" is followed by subject "I" + verb "borrowed" (object role), so "The book I borrowed..." works naturally.',
      },
      {
        id: 'm04_t07_q2',
        question: 'Which relative pronoun is NEVER allowed right after a comma in a non-defining clause?',
        options: ['who', 'which', 'whose', 'that'],
        correctIndex: 3,
        explanation: 'Non-defining clauses separated by commas use who, whom, whose, or which—never "that".',
      },
    ],
    summary:
      'Use who/whom for people, which/that for things, and whose for ownership—never repeat "it/them" inside the clause or put "that" after a comma.',
  }),

  // 8. Indefinite Pronouns
  buildGrammarLesson({
    id: 'en_gram_m04_t08',
    title: 'Indefinite Pronouns',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Use singular indefinite pronouns (everyone, someone, anyone, nobody, everything, each) with singular verbs.',
      'Use plural indefinite pronouns (both, few, many, several) with plural verbs.',
      'Handle context-sensitive pronouns (all, some, most, none, any) according to the noun they refer to.',
    ],
    introduction:
      'Why do we say "Everybody IS welcome" even though "everybody" means lots of people? Indefinite pronouns follow crystal-clear grammar rules rather than just headcount.',
    definition:
      'An indefinite pronoun refers to nonspecific people, things, or quantities—such as everyone, somebody, anything, nothing, both, several, or some.',
    detailedEnglishExplanation:
      'Group indefinite pronouns into three agreement buckets: (1) ALWAYS SINGULAR: every -one/-body/-thing ("everyone", "somebody", "anything", "nothing"), plus "each", "either", and "neither" -> ALWAYS take a singular verb ("Everyone HAS arrived", "Nothing WAS broken"). (2) ALWAYS PLURAL: "both", "few", "many", "several" -> ALWAYS take a plural verb ("Several ARE missing"). (3) SANAM CONTEXT GROUP ("some, any, none, all, most"): singular if referring to an uncountable noun ("All of the water IS gone") and plural if referring to a countable plural noun ("All of the chairs ARE taken"). Also remember: use "some-" in statements/offers, "any-" in questions/negatives, and never stack double negatives ("I didn’t see nobody" -> "I didn’t see anybody").',
    rulesAndStructures: [
      {
        ruleTitle: 'Always-Singular -one / -body / -thing Rule',
        pattern: 'Everyone / Somebody / Anyone / Nobody / Everything + Singular Verb (is / was / has / V-s)',
        explanation:
          'Even though "everyone" feels plural in meaning, its verb is ALWAYS grammatically singular.',
        examples: ['Everybody loves a clear explanation.', 'Is anybody home?'],
      },
      {
        ruleTitle: 'Some- vs Any- vs No- Selection',
        pattern: 'Affirmative & polite offers -> some- | Negatives & questions -> any- | Negative verb replacement -> no-',
        explanation:
          'Never combine a negative verb ("didn’t") with "nobody/nothing/nowhere" in standard English.',
        examples: ['I bought something.', 'I didn’t buy anything. (= I bought nothing.)'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Some-/any-/no- compounds and keeping "everyone/everybody" singular with verbs.',
        explanation:
          'Say "Everyone is ready", never "Everyone are ready", and use "anything" after "not" ("I don’t know anything").',
        keyRules: [
          'Everyone / everybody / someone / nobody + IS / HAS / LIKES.',
          'Never say "I didn’t see nothing"—say "I didn’t see anything" or "I saw nothing".',
        ],
        examples: ['Does anyone have a spare pen?', 'Everything tastes fresh!'],
      },
      Intermediate: {
        focus: 'SANAM pronouns (some, any, none, all, most) + "everyone... their" vs singular verb.',
        explanation:
          'Notice a famous contrast: "Everybody IS bringing THEIR own laptop"—the verb stays singular ("is"), while natural modern English uses singular "their" for gender neutrality!',
        keyRules: [
          'Match "all/some/most/none" to the noun in the "of..." phrase: "Some of the cake IS left" vs "Some of the cookies ARE left".',
          'Put adjectives AFTER -thing/-body/-one pronouns ("something useful", NOT "useful something").',
        ],
        examples: [
          'Did you learn anything interesting today?',
          'Most of the equipment is new, and most of the desks are clean.',
        ],
      },
      Advanced: {
        focus: 'Formal "none of + plural" agreement and "else" possessives ("someone else’s").',
        explanation:
          'In formal style, "none of + plural noun" accepts both singular ("None of the options is ideal") and plural ("None of the candidates were ready"), with singular preferred when emphasizing "not a single one". Possessive apostrophes attach after "else" ("someone else’s idea").',
        keyRules: [
          'Place ’s at the end of "else" phrases: "nobody else’s fault".',
          'Avoid double negatives across subtle clauses ("Hardly anyone arrived", NOT "Hardly no one").',
        ],
        examples: [
          'None of the research was wasted.',
          'We accidentally picked up somebody else’s luggage.',
        ],
      },
    },
    examples: ['everyone is', 'both are', 'something useful', 'anything else', 'none of the water'],
    exampleSentences: [
      {
        english: 'Everybody in the workshop was eager to try something new.',
        sentenceType: 'affirmative',
        usageContext: 'Singular verb with "Everybody" + adjective AFTER "something"',
        highlightFocus: 'Everybody ... was ... something new',
        whyCorrect: '"Everybody" takes singular "was", and modifiers sit after indefinite pronouns ("something new").',
      },
      {
        english: 'She did not tell anyone about the surprise visit.',
        sentenceType: 'negative',
        usageContext: 'Negative clause taking "anyone" instead of double negative "no one"',
        highlightFocus: 'did not tell anyone',
        whyCorrect: 'Uses "anyone" after negative "did not", avoiding double negation.',
      },
      {
        english: 'Are both of those solutions practical for small teams?',
        sentenceType: 'interrogative',
        usageContext: 'Always-plural indefinite pronoun "both"',
        highlightFocus: 'Are both',
        whyCorrect: '"Both", "few", "many", and "several" always take plural verbs.',
      },
    ],
    realLifeUsage: [
      'Making polite offers ("Would you like something warm to drink?").',
      'Describing general group behavior accurately without singular/plural slips.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Every / Everybody vs All',
        differenceSummary:
          '"Everybody/everyone" is always grammatically singular ("Everybody IS here"); "all" with plural nouns takes a plural verb ("All of them ARE here").',
        contrastExampleA: '"Everyone has a ticket."',
        contrastExampleB: '"All of the passengers have tickets."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Everyone in the hall are clapping loudly.',
        correct: 'Everyone in the hall is clapping loudly.',
        why: 'Indefinite pronouns ending in -one/-body/-thing always take a singular verb.',
      },
      {
        incorrect: 'I didn’t see nobody at the reception desk.',
        correct: 'I didn’t see anybody at the reception desk. / I saw nobody at the reception desk.',
        why: 'Avoid double negatives ("didn’t + nobody") in standard English.',
      },
    ],
    guidedPractice: [
      {
        id: 'm04_t08_gp1',
        instruction: 'Choose the matching verb for each indefinite pronoun.',
        prompt: '1) Somebody (has/have) left a coat here. | 2) Several (is/are) waiting outside. | 3) Most of the tea (is/are) gone.',
        modelAnswer: '1) has | 2) are | 3) is.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm04_t08_ex1',
        type: 'fill_in_blank',
        prompt: 'Choose the right verb: "Nobody in either group ______ (know / knows) the final score yet."',
        correctAnswer: 'knows',
        acceptableAnswers: ['knows'],
        hint: '"Nobody" is always grammatically singular.',
        explanation: '"Nobody" takes the third-person singular verb "knows".',
      },
      {
        id: 'm04_t08_ex2',
        type: 'multiple_choice',
        prompt: 'Which sentence places words and negatives accurately?',
        options: [
          'Let’s read useful something together.',
          'I don’t have nothing left in my wallet.',
          'All of the information on the brochure is accurate.',
          'Everyone are invited to the picnic.',
        ],
        correctAnswer: 'All of the information on the brochure is accurate.',
        hint: 'Match "All of" to uncountable "information", and check word order + negatives.',
        explanation: 'Uncountable "information" makes "All of the information" singular ("is accurate").',
      },
      {
        id: 'm04_t08_ex3',
        type: 'sentence_correction',
        prompt: 'Fix the word-order & negative mistake: "We couldn’t find exciting anything on the menu."',
        correctAnswer: 'We couldn’t find anything exciting on the menu.',
        acceptableAnswers: ['We could not find anything exciting on the menu.', 'We couldn’t find anything exciting on the menu'],
        hint: 'Adjectives go AFTER -thing/-body/-one pronouns.',
        explanation: 'Say "anything exciting" (adjective after the indefinite pronoun).',
      },
    ],
    quiz: [
      {
        id: 'm04_t08_q1',
        question: 'Which sentence uses the SANAM agreement rule ("some/any/none/all/most") accurately?',
        options: [
          'Some of the students is practicing outdoors.',
          'Most of the sugar were spilled.',
          'Some of the advice was very helpful.',
          'All of the chairs is broken.',
        ],
        correctIndex: 2,
        explanation: '"Advice" is uncountable, so "Some of the advice" takes singular "was".',
      },
      {
        id: 'm04_t08_q2',
        question: 'Where does the possessive apostrophe belong in "nobody else phone"?',
        options: ['nobody’s else phone', 'nobody else’s phone', 'nobodys’ else phone', 'nobody elses’ phone'],
        correctIndex: 1,
        explanation: 'Add ’s to the end of "else" ("nobody else’s phone").',
      },
    ],
    summary:
      'Keep -one/-body/-thing indefinite pronouns singular with verbs, keep adjectives after them ("something useful"), and match some/all/most to the noun they represent.',
  }),

  // 9. Distributive Pronouns
  buildGrammarLesson({
    id: 'en_gram_m04_t09',
    title: 'Distributive Pronouns',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Use "each", "either", and "neither" cleanly to refer to members one at a time.',
      'Pair distributive pronouns consistently with SINGULAR verbs—even after "of + plural noun" ("Each of the players IS...").',
      'Distinguish distributive pronouns (standing alone or before "of") from distributive adjectives (before a noun).',
    ],
    introduction:
      '"All of the students passed" looks at the group together; "Each of the students passed" spotlights them one by one. Distributive pronouns let you refer individually to members of a pair or group.',
    definition:
      'Distributive pronouns (each, either, neither) refer to people or things considered individually—one at a time—and therefore take singular verbs.',
    detailedEnglishExplanation:
      'The three primary distributive pronouns are "each" (every individual in a group of two or more), "either" (one OR the other of two choices), and "neither" (not one AND not the other of two choices). Watch the biggest agreement trap: even when followed by "of + plural noun" ("Each of the answers", "Neither of the buses"), the grammatical subject is STILL singular ("each", "either", "neither")—so standard grammar requires a SINGULAR verb ("Each of the answers IS clear", "Neither of the buses STOPS here"). Note: use "either/neither" strictly for TWO items; for three or more, switch to "any" / "none".',
    rulesAndStructures: [
      {
        ruleTitle: 'One-by-One Singular Agreement',
        pattern: 'Each / Either / Neither (+ of the + plural noun) + SINGULAR Verb',
        explanation:
          'Ignore the plural word inside "of the..."; match the verb to "each / either / neither" (one at a time).',
        examples: ['Each of these lessons takes 15 minutes.', 'Neither of the keys fits this lock.'],
      },
      {
        ruleTitle: 'Two Items vs Three or More',
        pattern: '2 choices -> either / neither  |  3+ choices -> any / none',
        explanation:
          'Reserve "either" and "neither" for pairs.',
        examples: ['Neither of the two flights was on time.', 'None of the four flights was/were on time.'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: '"Each" for every person individually, and "either/neither" for two choices.',
        explanation:
          'Remember "neither" already means "not one and not the other"—so do NOT add "not" to the verb ("Neither fits", not "Neither doesn’t fit").',
        keyRules: [
          'Always use singular verbs after "each", "either", and "neither".',
          'Use "each" when a word stands alone ("The tickets cost $10 each").',
        ],
        examples: ['I liked both books; either is a great choice.', 'Each student has a desk.'],
      },
      Intermediate: {
        focus: '"Each of / Either of / Neither of + THE/MY/THESE + Plural Noun" + singular verb.',
        explanation:
          'Never skip the determiner after "of": write "each of THE books" or "neither of MY friends", NOT "each of books". And remember distributive pronoun (alone / + of) vs distributive adjective (directly before a singular noun: "Each book costs $5").',
        keyRules: [
          'Pronoun: "Each of the rooms has a window." | Adjective: "Each room has a window."',
          'Pronoun + "of" always needs "the / these / my" before the plural noun.',
        ],
        examples: [
          'Neither of my cousins lives near the airport.',
          'Would you like either of these folders?',
        ],
      },
      Advanced: {
        focus: 'Plural pronoun position after subject ("The students EACH received...") vs standard "Each of...".',
        explanation:
          'Notice a subtle agreement shift when "each" moves AFTER a plural subject: "The students EACH have their own tablet" takes plural "have" because the plural subject "The students" comes first, whereas "Each of the students HAS a tablet" takes singular "has"!',
        keyRules: [
          'Each FIRST ("Each of them has...") -> singular verb.',
          'Plural subject FIRST ("They each have...") -> plural verb.',
        ],
        examples: [
          'They each contributed a section to the annual report.',
          'Each of the two proposals merits careful review.',
        ],
      },
    },
    examples: ['Each of the students', 'Either of the two routes', 'Neither of them works', 'They each have'],
    exampleSentences: [
      {
        english: 'Each of the exercises includes an explanation so you learn why an answer works.',
        sentenceType: 'affirmative',
        usageContext: '"Each of + plural noun" taking singular verb',
        highlightFocus: 'Each of the exercises includes',
        whyCorrect: 'Grammatical head is singular "Each", pairing with singular "includes".',
      },
      {
        english: 'Neither of those two buses goes directly to the university.',
        sentenceType: 'negative',
        usageContext: 'Negative distributive for two options without extra "not"',
        highlightFocus: 'Neither ... goes',
        whyCorrect: '"Neither" expresses the negative by itself and pairs with singular "goes".',
      },
      {
        english: 'Does either of the cafés stay open past ten o’clock?',
        sentenceType: 'interrogative',
        usageContext: 'Singular question with "either of"',
        highlightFocus: 'Does either ... stay',
        whyCorrect: 'Uses singular auxiliary "Does" to agree with "either".',
      },
    ],
    realLifeUsage: [
      'Comparing two options in shops, travel booking, or meetings ("Neither route is faster right now").',
      'Explaining per-person costs or rules ("The members each paid five dollars").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Distributive Pronoun vs Distributive Adjective',
        differenceSummary:
          'A distributive pronoun stands alone or before "of the + plural noun"; a distributive adjective sits directly before a singular noun.',
        contrastExampleA: 'Pronoun: "Neither of the answers is correct."',
        contrastExampleB: 'Adjective: "Neither answer is correct."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Each of the applicants have strong experience.',
        correct: 'Each of the applicants has strong experience.',
        why: 'The core subject is singular "Each", not "applicants", so use "has".',
      },
      {
        incorrect: 'Neither of the two phones don’t have enough battery.',
        correct: 'Neither of the two phones has enough battery.',
        why: '"Neither" is already negative—adding "don’t" creates a double negative and wrong plural verb.',
      },
    ],
    guidedPractice: [
      {
        id: 'm04_t09_gp1',
        instruction: 'Choose the grammatically accurate verb.',
        prompt: '1) Neither of the options (seem / seems) risky. | 2) The two sisters each (own / owns) a bicycle.',
        modelAnswer: '1) seems (singular "Neither" first) | 2) own (plural subject "sisters" first).',
      },
    ],
    interactiveExercises: [
      {
        id: 'm04_t09_ex1',
        type: 'fill_in_blank',
        prompt: 'Select the standard singular verb: "Each of the participants ______ (receive / receives) a study guide."',
        correctAnswer: 'receives',
        acceptableAnswers: ['receives'],
        hint: 'Match the verb to "Each", not "participants".',
        explanation: '"Each of + plural noun" takes a third-person singular verb ("receives").',
      },
      {
        id: 'm04_t09_ex2',
        type: 'multiple_choice',
        prompt: 'Which sentence uses "neither" accurately?',
        options: [
          'Neither of my five cousins live here.',
          'Neither of my two cousins lives here.',
          'Neither of my two cousins don’t live here.',
          'Neither cousins live here.',
        ],
        correctAnswer: 'Neither of my two cousins lives here.',
        hint: '"Neither" refers to TWO options, carries its own negative meaning, and takes a singular verb.',
        explanation: 'Uses "two cousins", avoids double negative, and matches singular "lives".',
      },
      {
        id: 'm04_t09_ex3',
        type: 'sentence_correction',
        prompt: 'Fix the missing determiner and verb error: "Either of roads lead to the station."',
        correctAnswer: 'Either of the roads leads to the station.',
        acceptableAnswers: [
          'Either of those roads leads to the station.',
          'Either road leads to the station.',
        ],
        hint: 'Insert "the" before "roads" after "of", and change "lead" to singular.',
        explanation: '"Either of" needs a determiner ("the/these") before the plural noun and takes singular "leads".',
      },
    ],
    quiz: [
      {
        id: 'm04_t09_q1',
        question: 'When should you use "none" instead of "neither"?',
        options: [
          'When talking about two choices',
          'When talking about three or more choices',
          'Only with uncountable nouns',
          'Only in questions',
        ],
        correctIndex: 1,
        explanation: '"Neither" is strictly for two items; for three or more, use "none".',
      },
      {
        id: 'm04_t09_q2',
        question: 'In "The trainers each explained one step", why is "they/trainers each" followed by a plural idea?',
        options: [
          'Because "each" is plural',
          'Because the plural noun "The trainers" sits first as the subject',
          'Because "explained" is singular',
          'Because "one step" is plural',
        ],
        correctIndex: 1,
        explanation: 'When "each" follows a plural subject ("The trainers each..."), the verb agrees with the plural subject ("The trainers each HAVE...").',
      },
    ],
    summary:
      'Use each, either, and neither to address items individually—with singular verbs when they lead the subject, and "neither/either" strictly for two choices.',
  }),

  // 10. Reciprocal Pronouns
  buildGrammarLesson({
    id: 'en_gram_m04_t10',
    title: 'Reciprocal Pronouns',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 11,
    learningObjectives: [
      'Use "each other" and "one another" accurately to show mutual, two-way actions.',
      'Contrast reciprocal pronouns (A helps B and B helps A) with reflexive pronouns (A helps A and B helps B).',
      'Form possessive reciprocal phrases cleanly ("each other’s", "one another’s").',
    ],
    introduction:
      'Compare "Ali and Sara reminded themselves" vs "Ali and Sara reminded each other." Reflexives keep the action on the same person; reciprocal pronouns bounce the action back and forth between people.',
    definition:
      'Reciprocal pronouns ("each other" and "one another") express a mutual action or feeling shared back and forth between two or more people or groups.',
    detailedEnglishExplanation:
      'English has exactly two reciprocal pronouns: "each other" and "one another". Traditional schoolbooks suggested "each other" for two people and "one another" for three or more—in modern standard English both are widely interchangeable, though "each other" feels slightly more natural in everyday conversation and "one another" often adds warmth or formality with larger groups. Crucially, NEVER pluralize them ("each others" is wrong!) and remember how their possessives work: add ’s at the end ("each other’s names", "one another’s work"), NEVER s’!',
    rulesAndStructures: [
      {
        ruleTitle: 'Mutual Two-Way Action',
        pattern: 'Plural Subject + Verb (+ Preposition) + each other / one another',
        explanation:
          'Reciprocal pronouns always require a plural or compound subject because at least two parties must interact.',
        examples: ['Nadia and Ayesha texted each other.', 'Team members support one another.'],
      },
      {
        ruleTitle: 'Possessive Form Always Ends in ’s',
        pattern: 'each other’s + Noun | one another’s + Noun',
        explanation:
          'Never write "each others" or "each others’"—the pronoun stays singular before ’s.',
        examples: ['We proofread each other’s essays.', 'Neighbors watched one another’s homes.'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Everyday mutual actions ("help each other", "text each other", "know each other").',
        explanation:
          'Use "each other" whenever two people do the same thing to one another—never say "help themselves" when you mean mutual help.',
        keyRules: [
          'Use "each other" with plural subjects ("We see each other every day").',
          'Never add -s to make "each others".',
        ],
        examples: ['Bilal and Omar respect each other.', 'Do you two know each other?'],
      },
      Intermediate: {
        focus: 'Distinguishing "each other" from "themselves", plus "each other’s" possessives.',
        explanation:
          'Practice contrasting meaning: "The two debaters contradicted themselves" (each spoke inconsistently) vs "The two debaters contradicted each other" (they disagreed with one another!).',
        keyRules: [
          'Keep possessive spelling as "each other’s" (singular apostrophe-s).',
          'Do NOT place a redundant "together" after "each other" ("We helped each other", not "helped each other together").',
        ],
        examples: [
          'Study partners tested each other’s vocabulary.',
          'Everyone smiled at one another after the good news.',
        ],
      },
      Advanced: {
        focus: 'Style preference ("each other" for pairs, "one another" for groups) and reciprocal prepositions.',
        explanation:
          'In polished formal writing, distinguishing "each other" (two parties) from "one another" (multiple group members) keeps traditional editors completely happy. Notice also verbs that already include reciprocity ("meet", "hug", "agree")—use "each other" only when clarifying mutual exchange ("They met" vs "They looked at each other").',
        keyRules: [
          'Prefer "each other" for pairs and "one another" for three+ participants in formal exams.',
          'Place prepositions BEFORE the reciprocal pronoun ("depend on each other", "listen to one another").',
        ],
        examples: [
          'The neighboring departments rely on one another for timely data.',
          'Both negotiators listened patiently to each other’s concerns.',
        ],
      },
    },
    examples: ['help each other', 'listen to one another', 'each other’s notes', 'see each other'],
    exampleSentences: [
      {
        english: 'Maya and Tariq checked each other’s grammar exercises before class.',
        sentenceType: 'affirmative',
        usageContext: 'Possessive reciprocal pronoun for two partners',
        highlightFocus: 'each other’s',
        whyCorrect: 'Shows mutual checking (Maya checked Tariq’s; Tariq checked Maya’s) with correct ’s spelling.',
      },
      {
        english: 'The two neighbors did not speak to each other for months after the fence dispute.',
        sentenceType: 'negative',
        usageContext: 'Preposition + reciprocal pronoun in negative statement',
        highlightFocus: 'to each other',
        whyCorrect: 'Places preposition "to" smoothly before "each other".',
      },
      {
        english: 'How can teammates support one another during busy deadlines?',
        sentenceType: 'interrogative',
        usageContext: '"One another" across a larger group',
        highlightFocus: 'one another',
        whyCorrect: 'Uses "one another" naturally for mutual support among several teammates.',
      },
    ],
    realLifeUsage: [
      'Talking about friendship, teamwork, and language-exchange partners ("We correct each other gently").',
      'Describing family or community support ("Neighbors help one another").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Reciprocal ("each other") vs Reflexive ("themselves")',
        differenceSummary:
          '"Each other" = A -> B and B -> A (mutual); "themselves" = A -> A and B -> B (self-directed).',
        contrastExampleA: 'Reciprocal: "The children dressed each other." (one helped the other)',
        contrastExampleB: 'Reflexive: "The children dressed themselves." (each dressed self)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'The friends looked at themselves and laughed (meaning mutual eye contact).',
        correct: 'The friends looked at each other and laughed.',
        why: '"Looked at themselves" means looking in a mirror; mutual looking requires "each other".',
      },
      {
        incorrect: 'We borrowed each others’ umbrellas.',
        correct: 'We borrowed each other’s umbrellas.',
        why: 'Never put the apostrophe after s ("others’")—the phrase is always "each other’s".',
      },
    ],
    guidedPractice: [
      {
        id: 'm04_t10_gp1',
        instruction: 'Choose "each other" or "themselves" to match the intended meaning.',
        prompt: '1) To learn faster, my partner and I quiz ______ every evening. | 2) Both speakers introduced ______ before starting.',
        modelAnswer: '1) each other (mutual quizzing) | 2) themselves (each introduced self).',
      },
    ],
    interactiveExercises: [
      {
        id: 'm04_t10_ex1',
        type: 'fill_in_blank',
        prompt: 'Choose the right spelling: "They celebrated ______ (each other’s / each others’) exam success."',
        correctAnswer: "each other's",
        acceptableAnswers: ['each other’s', "each other's"],
        hint: 'Always place the apostrophe BEFORE the s in "each other’s".',
        explanation: '"Each other" never pluralizes—its possessive is always "each other’s".',
      },
      {
        id: 'm04_t10_ex2',
        type: 'multiple_choice',
        prompt: 'What does "The roommates reminded themselves to buy milk" mean compared with "reminded each other"?',
        options: [
          'They reminded one another mutually.',
          'Each roommate reminded himself/herself individually (e.g., with a phone note).',
          'They forgot to buy milk.',
          'Both sentences mean the exact same thing.',
        ],
        correctAnswer: 'Each roommate reminded himself/herself individually (e.g., with a phone note).',
        hint: 'Reflexive "-selves" directs action back to the self, not across to the partner.',
        explanation: '"Themselves" is self-directed; "each other" is mutual between partners.',
      },
      {
        id: 'm04_t10_ex3',
        type: 'sentence_correction',
        prompt: 'Fix the pronoun error: "How long have you and Nadia known yourselfs?"',
        correctAnswer: 'How long have you and Nadia known each other?',
        acceptableAnswers: ['How long have you and Nadia known each other'],
        hint: 'Two people meeting and knowing mutually need a reciprocal pronoun.',
        explanation: 'Knowing one another mutually requires "each other" (and "yourselfs" is not a word).',
      },
    ],
    quiz: [
      {
        id: 'm04_t10_q1',
        question: 'Which sentence expresses MUTUAL support among classmates?',
        options: [
          'The classmates congratulated themselves.',
          'The classmates cheered for each others.',
          'The classmates encouraged one another.',
          'Each classmate helped himself.',
        ],
        correctIndex: 2,
        explanation: '"One another" expresses mutual encouragement among members of a group.',
      },
      {
        id: 'm04_t10_q2',
        question: 'Which possessive reciprocal spelling is correct?',
        options: ['one anothers’ ideas', 'each others ideas', 'one another’s ideas', 'each others’ ideas'],
        correctIndex: 2,
        explanation: 'Both "each other’s" and "one another’s" always take ’s at the end.',
      },
    ],
    summary:
      'Use "each other" and "one another" for mutual back-and-forth actions, and write their possessives as "each other’s" and "one another’s".',
  }),

  // 11. Pronoun–Antecedent Agreement
  buildGrammarLesson({
    id: 'en_gram_m04_t11',
    title: 'Pronoun–Antecedent Agreement',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Match pronouns clearly in number (singular/plural) and person to the noun they refer back to (their antecedent).',
      'Resolve tricky antecedents: compound subjects with "and" vs "or/nor", collective nouns, and singular indefinite words.',
      'Eliminate vague or ambiguous pronouns that could point to two different nouns.',
    ],
    introduction:
      'If you start a sentence talking about "a student" and suddenly jump to "it" or lose track of who "he" means between Ali and Omar, your listener gets lost. Agreement keeps every pronoun anchored cleanly.',
    definition:
      'Pronoun–antecedent agreement means a pronoun must match its antecedent (the earlier noun or pronoun it refers to) in number (singular/plural), person (1st/2nd/3rd), and clear reference.',
    detailedEnglishExplanation:
      'Follow four core rules: (1) Singular antecedents take singular pronouns ("The laptop lost its battery"); plural antecedents take plural pronouns ("The laptops lost their batteries"). (2) Two nouns joined by "and" become plural ("Nadia and Sara brought their notes"). (3) Two nouns joined by "or / nor" match the CLOSER noun ("Neither the coach nor the players brought their whistles" vs "Neither the players nor the coach brought his/her whistle"). (4) Avoid shifting person mid-sentence—do not jump from "a student" (3rd person) to "you" (2nd person) in the same thought ("When a student practices daily, you improve" -> "...they improve" or "When you practice daily, you improve").',
    rulesAndStructures: [
      {
        ruleTitle: 'Compound Antecedents: "And" vs "Or/Nor"',
        pattern: 'A and B -> plural (they/their) | Neither A nor B -> match the CLOSER noun to the pronoun',
        explanation:
          'When joining options with "or/nor", look at the noun closest to the pronoun slot—or put the plural noun second so "they/their" sounds smooth.',
        examples: ['Either Sara or her brothers will bring their car.', 'Tariq and Omar finished their slides.'],
      },
      {
        ruleTitle: 'Consistent Person Rule',
        pattern: 'Keep 1st (I/we), 2nd (you), or 3rd (one/a person/they) steady within a sentence',
        explanation:
          'Switching suddenly from "learners" to "you" confuses readers in essays and instructions.',
        examples: ['Wrong: "If a traveler books early, you save money."', 'Right: "If travelers book early, they save money."'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Singular vs plural noun matching (a phone -> it, two phones -> they) and clear person consistency.',
        explanation:
          'Before using "it", "they", "his", or "their", pause half a second and check: was my earlier noun ONE thing or MORE than one?',
        keyRules: [
          'One non-living thing = it/its; two or more = they/their/them.',
          'Never switch from "a person" to "you" mid-sentence.',
        ],
        examples: ['I found my keys; they were in the drawer.', 'The cat licked its paw.'],
      },
      Intermediate: {
        focus: '"Or/nor" proximity agreement, collective nouns ("its"), and indefinite pronouns ("everyone... their").',
        explanation:
          'Note that pluralizing the antecedent ("Students should bring their notebooks" instead of "Every student should bring his/her notebook") often creates the cleanest, most natural sentence of all.',
        keyRules: [
          'Match collective organizations as single units with "it/its" ("The bank updated its app").',
          'For "or/nor", put the plural option closer to the pronoun when possible.',
        ],
        examples: [
          'Neither the manager nor the technicians left their tools behind.',
          'The university published its autumn calendar.',
        ],
      },
      Advanced: {
        focus: 'Eliminating ambiguous and broad-reference pronouns in complex clauses.',
        explanation:
          'If two people of the same gender appear in one clause ("Bilal told Tariq that his report was late"), nobody knows whose report! Rewrite with direct speech or swap nouns cleanly ("Bilal told Tariq, \'Your report is late.\'"). Also avoid broad "which/this" without an explicit antecedent noun.',
        keyRules: [
          'Split or rephrase whenever a pronoun could logically refer to two different earlier nouns.',
          'Ensure every pronoun has a concrete antecedent noun—not an implied possessive ("In Shakespeare’s plays, he..." -> "In his plays, Shakespeare...").',
        ],
        examples: [
          'Ambiguous: "Sara emailed Maya before she left." -> Clear: "Before leaving, Sara emailed Maya."',
          'In her latest novel, the author explores memory. (NOT "In the author’s novel, she...")',
        ],
      },
    },
    examples: ['Nadia and Omar -> their', 'The company -> its', 'Either A or plural B -> their'],
    exampleSentences: [
      {
        english: 'Every small cafe along the street kept its lights glowing after dusk.',
        sentenceType: 'affirmative',
        usageContext: 'Singular "Every + noun" taking singular possessive "its"',
        highlightFocus: 'Every small cafe ... its',
        whyCorrect: '"Every" makes the subject singular ("cafe"), so singular "its" agrees cleanly.',
      },
      {
        english: 'Neither the bus driver nor the passengers lost their patience during the detour.',
        sentenceType: 'negative',
        usageContext: 'Proximity agreement with "Neither... nor"',
        highlightFocus: 'nor the passengers ... their',
        whyCorrect: 'Plural noun "passengers" sits closer to the pronoun, matching plural "their".',
      },
      {
        english: 'When students review notes right after class, do they remember more?',
        sentenceType: 'interrogative',
        usageContext: 'Consistent third-person plural agreement',
        highlightFocus: 'students ... they',
        whyCorrect: 'Maintains consistent plural third-person reference without shifting to "you".',
      },
    ],
    realLifeUsage: [
      'Writing clear instructions and company policies without confusing pronouns.',
      'Telling stories clearly when two friends or colleagues are involved.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Clear Antecedent vs Ambiguous Pronoun',
        differenceSummary:
          'An antecedent must clearly point to ONE referent, never leave the reader guessing between two options.',
        contrastExampleA: 'Ambiguous: "Ali met Hasan while he was carrying groceries."',
        contrastExampleB: 'Clear: "While carrying groceries, Ali met Hasan."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'If a learner practices daily, you will notice faster progress.',
        correct: 'If learners practice daily, they will notice faster progress.',
        why: 'Avoid shifting person mid-sentence from third-person "a learner" to second-person "you".',
      },
      {
        incorrect: 'The hotel renovated all of it’s guest rooms.',
        correct: 'The hotel renovated all of its guest rooms.',
        why: 'Singular collective "hotel" pairs with "its" (no apostrophe).',
      },
    ],
    guidedPractice: [
      {
        id: 'm04_t11_gp1',
        instruction: 'Fix the pronoun–antecedent agreement error in each sentence.',
        prompt: '1) When someone speaks clearly, you build trust. | 2) The airline canceled their morning flight.',
        modelAnswer: '1) When someone speaks clearly, they build trust. | 2) The airline canceled its morning flight.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm04_t11_ex1',
        type: 'fill_in_blank',
        prompt: 'Choose the matching pronoun: "Either the coach or the players forgot ______ (his / their) water bottles."',
        correctAnswer: 'their',
        acceptableAnswers: ['their'],
        hint: 'With "either... or", match the noun closer to the blank ("players").',
        explanation: 'Proximity agreement matches plural "players" with "their".',
      },
      {
        id: 'm04_t11_ex2',
        type: 'multiple_choice',
        prompt: 'Which sentence has ZERO pronoun–antecedent problems?',
        options: [
          'If a driver is tired, you should pull over.',
          'Sara told Nadia that her phone was ringing (unclear whose phone).',
          'Every library keeps its rare books in a dry room.',
          'The committee announced their decision yesterday.',
        ],
        correctAnswer: 'Every library keeps its rare books in a dry room.',
        hint: 'Look for consistent singular agreement and zero ambiguity.',
        explanation: '"Every library" is singular and matches "its" clearly with zero ambiguity.',
      },
      {
        id: 'm04_t11_ex3',
        type: 'sentence_correction',
        prompt: 'Fix the person shift: "When a traveler packs light, you move through airports easily."',
        correctAnswer: 'When travelers pack light, they move through airports easily.',
        acceptableAnswers: [
          'When you pack light, you move through airports easily.',
          'When a traveler packs light, they move through airports easily.',
        ],
        hint: 'Keep both clauses in either 3rd person ("travelers... they") or 2nd person ("you... you").',
        explanation: 'Aligning both halves in the same grammatical person removes the awkward shift.',
      },
    ],
    quiz: [
      {
        id: 'm04_t11_q1',
        question: 'In "Neither the manager nor the assistants submitted ______ report", which pronoun fits proximity rules?',
        options: ['its', 'her', 'his', 'their'],
        correctIndex: 3,
        explanation: 'Because "the assistants" sits closer to the pronoun, plural "their" matches cleanly.',
      },
      {
        id: 'm04_t11_q2',
        question: 'Why is "Maya waved to Ayesha when she entered the cafe" problematic?',
        options: [
          '"Cafe" needs a capital letter',
          'The pronoun "she" is ambiguous—either Maya or Ayesha could have entered',
          '"Waved" is in the wrong tense',
          'It uses a collective noun wrongly',
        ],
        correctIndex: 1,
        explanation: 'Two possible female antecedents appear before "she", leaving the reader unsure who entered.',
      },
    ],
    summary:
      'Keep pronouns matched to clear antecedents in number and person, match "or/nor" to the closer noun, and eliminate ambiguous two-person references.',
  }),

  // 12. Gender-Neutral Pronouns (Singular "They")
  buildGrammarLesson({
    id: 'en_gram_m04_t12',
    title: 'Gender-Neutral Pronouns (Singular "They")',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 12,
    learningObjectives: [
      'Use singular "they / them / their / theirs" naturally when referring to an unspecified or general person.',
      'Pair singular "they" correctly with plural verb agreement ("They ARE...", NOT "They IS...") even when referring to one person.',
      'Know two clean options in formal writing: singular "they" OR pluralizing the noun ("Students should bring their...").',
    ],
    introduction:
      '"Someone forgot ___ umbrella—could you return it to ___?" Historically learners wrote awkward "his or her", whereas natural modern English simply says "their" and "them"!',
    definition:
      'Singular "they" (they, them, their, theirs, themselves/themself) is a gender-neutral third-person pronoun used when referring to one general, unknown, or non-binary person.',
    detailedEnglishExplanation:
      'English speakers have used singular "they" for centuries after indefinite pronouns ("Everyone brought their book", "If anyone calls, tell them I’m busy"). Today it is fully accepted across major style guides (APA, Chicago, Oxford, Merriam-Webster) for general and unknown individuals ("Ask the barista if they have oat milk"). Notice one crucial grammar rule: EVEN WHEN "they" refers to ONE person, it ALWAYS takes PLURAL verb agreement—just like "you" takes "are" for one person ("If a customer calls, they are always greeted politely", NEVER "they is").',
    rulesAndStructures: [
      {
        ruleTitle: 'Singular Meaning + Plural Verb Form',
        pattern: 'Unknown/General Singular Person -> they + ARE / WERE / HAVE / Base Verb',
        explanation:
          'Compare "you": we say "You are kind" to ONE friend; similarly, singular "they" always uses "are/were/have".',
        examples: ['"A neighbor knocked, and they left a note."', '"Someone called, didn’t they?"'],
      },
      {
        ruleTitle: 'Three Gender-Inclusive Strategies',
        pattern: '1) Singular "they/their"  |  2) Pluralize noun ("Learners... their")  |  3) Omit pronoun ("brought a pen")',
        explanation:
          'Pluralizing the noun or removing an unnecessary pronoun gives even more elegance in formal essays.',
        examples: ['Original: "Every writer must proofread his draft."', 'Smooth: "Writers must proofread their drafts."'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Everyday phrases ("Somebody dropped their phone", "Tell them I’ll call back").',
        explanation:
          'When you do not know whether the person is male or female—such as a caller, driver, or customer—simply use "they / them / their".',
        keyRules: [
          'Pair "they" with "are / were / have", even for one person.',
          'Use "their" naturally after "someone", "everyone", and "anyone".',
        ],
        examples: ['Someone left their keys on the counter.', 'If a guest arrives early, offer them water.'],
      },
      Intermediate: {
        focus: 'Avoiding outdated generic "he" and clunky "he or she / his or her".',
        explanation:
          'Repeating "he or she" five times in one paragraph sounds stiff ("When a user opens his or her account, he or she enters his or her password"). Switch cleanly to singular "they" or pluralize ("Users enter their passwords").',
        keyRules: [
          'Replace repetitive "he/she" with "they/their" or plural "users/students".',
          'Note indefinite pronouns themselves still take singular verbs ("Everyone has their own style").',
        ],
        examples: [
          'Every applicant should double-check their contact email.',
          'Each participant shared what they learned this week.',
        ],
      },
      Advanced: {
        focus: 'Reflexive choice ("themselves" vs "themself") and respecting chosen personal pronouns in formal prose.',
        explanation:
          'Major style guides endorse singular "they" for both generic unknown individuals and specific people who use they/them pronouns. While "themself" appears increasingly in speech for a single individual, "themselves" remains preferred in formal academic and exam contexts.',
        keyRules: [
          'In formal academic writing, pluralizing the antecedent ("Doctors advise their patients") avoids any traditional objection while keeping prose crisp.',
          'Keep verb agreement consistently plural with "they" ("They have submitted their portfolio").',
        ],
        examples: [
          'Before a candidate signs a contract, they should read every clause carefully.',
          'No one wants to feel as though their contribution goes unnoticed.',
        ],
      },
    },
    examples: ['Someone left their bag', 'If anyone asks, tell them...', 'Everyone has their own pace'],
    exampleSentences: [
      {
        english: 'If a customer asks about the refund policy, please hand them this brochure.',
        sentenceType: 'affirmative',
        usageContext: 'Generic singular noun + singular "them"',
        highlightFocus: 'a customer ... them',
        whyCorrect: 'Avoids assuming gender or writing clunky "him or her".',
      },
      {
        english: 'Nobody wants to discover that their message did not go through.',
        sentenceType: 'negative',
        usageContext: 'Indefinite pronoun + singular "their"',
        highlightFocus: 'Nobody ... their',
        whyCorrect: 'Verb "wants" stays singular after "Nobody" while "their" stays gender-neutral.',
      },
      {
        english: 'Someone rang the bell—did you see who they were?',
        sentenceType: 'interrogative',
        usageContext: 'Unknown person taking plural verb form "were" with "they"',
        highlightFocus: 'Someone ... they were',
        whyCorrect: 'Matches singular "they" with its required verb form "were".',
      },
    ],
    realLifeUsage: [
      'Writing modern user guides, UX copy, job descriptions, and workplace emails.',
      'Talking naturally about a driver, caller, or stranger whose gender you do not know.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Generic "He" / "He or She" vs Singular "They"',
        differenceSummary:
          'Generic "he" excludes half the audience and "he or she" feels heavy; singular "they" (or a plural noun) reads smoothly and includes everyone.',
        contrastExampleA: 'Clunky: "If a traveler loses his or her passport, he or she must report it."',
        contrastExampleB: 'Natural: "If a traveler loses their passport, they must report it."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Somebody called earlier, and they is going to call back.',
        correct: 'Somebody called earlier, and they are going to call back.',
        why: 'Even when referring to one unknown person, "they" always takes plural verbs ("are", "were", "have").',
      },
      {
        incorrect: 'Every nurse must wash his hands before entering the ward.',
        correct: 'Every nurse must wash their hands before entering the ward. / All nurses must wash their hands.',
        why: 'Using "his" assumes all nurses are male; use inclusive "their" or plural "nurses".',
      },
    ],
    guidedPractice: [
      {
        id: 'm04_t12_gp1',
        instruction: 'Rewrite this sentence smoothly without generic "he" or clunky "he/she".',
        prompt: 'Every student should check his or her schedule before he or she comes to class.',
        modelAnswer: 'Every student should check their schedule before coming to class. (Or: Students should check their schedules before coming to class.)',
      },
    ],
    interactiveExercises: [
      {
        id: 'm04_t12_ex1',
        type: 'fill_in_blank',
        prompt: 'Complete accurately: "A caller left a voicemail, and ______ (they is / they are) waiting for a reply."',
        correctAnswer: 'they are',
        acceptableAnswers: ['they are'],
        hint: 'Singular "they" always pairs with plural verb forms.',
        explanation: 'Just like "you are" for one person, singular "they" takes "are".',
      },
      {
        id: 'm04_t12_ex2',
        type: 'multiple_choice',
        prompt: 'Which sentence is natural, inclusive, and grammatically correct?',
        options: [
          'Everyone brought his umbrella because it looked cloudy.',
          'Everyone brought their umbrella because it looked cloudy.',
          'Everyone are bringing their umbrella.',
          'Someone forgot their keys, and they is looking for them.',
        ],
        correctAnswer: 'Everyone brought their umbrella because it looked cloudy.',
        hint: 'Check both singular "Everyone + verb" and gender-neutral "their".',
        explanation: '"Everyone brought" works cleanly with singular "their umbrella".',
      },
      {
        id: 'm04_t12_ex3',
        type: 'sentence_correction',
        prompt: 'Rewrite using smooth gender-neutral English: "If a visitor needs help, he or she can ask the guard."',
        correctAnswer: 'If a visitor needs help, they can ask the guard.',
        acceptableAnswers: [
          'If a visitor needs help, they can ask the guard',
          'If visitors need help, they can ask the guard.',
        ],
        hint: 'Replace "he or she" with singular "they".',
        explanation: 'Singular "they" replaces "he or she" cleanly.',
      },
    ],
    quiz: [
      {
        id: 'm04_t12_q1',
        question: 'Which verb form pairs with singular "they" in "If anyone finishes early, they ______ welcome to start the review"?',
        options: ['is', 'are', 'was', 'has'],
        correctIndex: 1,
        explanation: '"They" always takes plural verb forms ("are") regardless of whether it refers to one person or many.',
      },
      {
        id: 'm04_t12_q2',
        question: 'Which strategy avoids repetitive "he or she" in formal academic essays?',
        options: [
          'Switching back to "he" only',
          'Pluralizing the subject ("Researchers... their") or using singular "they"',
          'Dropping subjects from sentences',
          'Writing "it" for people',
        ],
        correctIndex: 1,
        explanation: 'Pluralizing the noun or using singular "they" keeps formal writing inclusive and clear.',
      },
    ],
    summary:
      'Use singular "they/them/their" (with plural verb forms like "are") whenever referring naturally to an unspecified or general person.',
  }),

  // 13. Dummy Subjects ("It" and "There")
  buildGrammarLesson({
    id: 'en_gram_m04_t13',
    title: 'Dummy Subjects ("It" and "There")',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Use dummy "It" accurately for weather, time, distance, dates, and delayed infinitive/that-clauses.',
      'Use existential "There is / There are" to introduce that something exists or is located somewhere.',
      'Match "There is" (singular/uncountable) vs "There are" (plural) to the real noun that follows.',
    ],
    introduction:
      'Why do we say "It is raining" or "There is a book on the table"? What is "It"?! In English, every statement MUST have a subject before the verb—so "It" and "There" fill that empty seat cleanly.',
    definition:
      'Dummy (preparatory) subjects "It" and "There" hold the grammatical subject slot before the verb when no real noun comes first—expressing weather, time, existence, or delayed ideas.',
    detailedEnglishExplanation:
      'Choose between "It" and "There" by meaning: Use "It" for weather ("It is sunny"), clock time/dates ("It is 6:30 / Friday"), distance ("It is 10 km away"), and opinions before an infinitive ("It is helpful to practice daily" instead of starting with "To practice daily is helpful"). Use "There + be" to announce that something EXISTS or is located somewhere ("There is a cafe near here", "There are two chairs"). Crucial agreement rule: in "There is/are", the verb agrees with the REAL noun that comes AFTER it—singular/uncountable takes "There is" ("There is some milk"), while plural takes "There are" ("There are five messages")!',
    rulesAndStructures: [
      {
        ruleTitle: 'When to Choose "It" vs "There"',
        pattern: 'IT = time, weather, distance, "It is + adj + to V"  |  THERE = existence / location ("something exists")',
        explanation:
          'Never say "Is raining" or "Have two banks near here"—start with "It is" or "There are".',
        examples: ['It is cold today.', 'There is a pharmacy across the street.'],
      },
      {
        ruleTitle: 'Verb Agreement After "There"',
        pattern: 'There + IS / WAS (singular or uncountable noun)  |  There + ARE / WERE (plural noun)',
        explanation:
          'Look past "There" to the first real noun after the verb.',
        examples: ['There IS a notebook and two pens on the desk.', 'There ARE two pens and a notebook on the desk.'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Weather/time with "It", existence with "There is/are", and never dropping the dummy subject.',
        explanation:
          'Remember two big beginner fixes: say "It is hot" (never "Is hot") and "There are three parks" (never "Have three parks").',
        keyRules: [
          'Never start a statement directly with "Is/Are" ("It is 8 PM", not "Is 8 PM").',
          'Never use "It has" for location existence ("There is a bank nearby", NOT "Here has a bank").',
        ],
        examples: ['It is two kilometers to the station.', 'There are many trees in the park.'],
      },
      Intermediate: {
        focus: 'Questions, negatives, other tenses ("There will be / There has been"), and "It takes... to...".',
        explanation:
          'Master duration with "It takes [time] to [verb]" ("It takes twenty minutes to walk there") and check singular vs plural with "There has been" ("There has been a delay" vs "There have been three delays").',
        keyRules: [
          'Questions invert cleanly: "Is there any coffee?" / "Was it raining?"',
          'Use "It takes + time + to + V1" for travel or task duration.',
        ],
        examples: [
          'How long does it take to reach the airport?',
          'There have been several helpful updates this week.',
        ],
      },
      Advanced: {
        focus: 'Cleft emphasis ("It was Sara who...") and formal preparatory "it" in object position ("find it difficult to...").',
        explanation:
          'Academic and professional writing uses preparatory "it" both as subject ("It appears that costs have stabilized") and as object before infinitives/clauses ("I consider it essential to verify sources"). Also note: in formal writing, avoid overusing "There are" when a stronger direct verb reads sharper.',
        keyRules: [
          'Always insert dummy "it" after verbs like "find/make/consider" before an adjective + to-infinitive ("She found it easy to adapt", NOT "She found easy to adapt").',
          'Keep agreement sharp in clefts ("It is the small habits that matter", NOT "matters").',
        ],
        examples: [
          'I find it encouraging to hear your daily progress.',
          'It was not until Tuesday that the package arrived.',
        ],
      },
    },
    examples: ['It is raining', 'It takes ten minutes', 'There is some tea', 'There are three books'],
    exampleSentences: [
      {
        english: 'It takes about fifteen minutes to walk from here to the library.',
        sentenceType: 'affirmative',
        usageContext: 'Dummy "It" expressing duration + delayed infinitive',
        highlightFocus: 'It takes ... to walk',
        whyCorrect: 'Uses preparatory "It" cleanly before the infinitive phrase "to walk...".',
      },
      {
        english: 'There was not enough space in the room for forty chairs.',
        sentenceType: 'negative',
        usageContext: 'Existential "There" with uncountable singular noun "space"',
        highlightFocus: 'There was not ... space',
        whyCorrect: 'Matches singular "was" to uncountable noun "space".',
      },
      {
        english: 'Are there any empty seats left near the front?',
        sentenceType: 'interrogative',
        usageContext: 'Inverted plural existential question',
        highlightFocus: 'Are there any empty seats',
        whyCorrect: 'Agrees "Are" with plural noun "seats".',
      },
    ],
    realLifeUsage: [
      'Talking about weather, time, and travel distances naturally.',
      'Asking about availability in hotels, buses, or stores ("Is there Wi-Fi here? Are there any tables free?").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Dummy "There" vs Location Adverb "There"',
        differenceSummary:
          'Dummy "there" introduces existence at the start with no stress ("There is a pen"); location "there" points to a specific place ("Put the pen over there").',
        contrastExampleA: 'Dummy: "There is a quiet café nearby."',
        contrastExampleB: 'Place adverb: "Let’s walk over there."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Is very windy outside today, and have many clouds.',
        correct: 'It is very windy outside today, and there are many clouds.',
        why: 'Weather needs dummy "It", and existence of plural items needs "there are" (never "have").',
      },
      {
        incorrect: 'There is five students waiting in the hallway.',
        correct: 'There are five students waiting in the hallway.',
        why: 'The real subject "five students" is plural, so standard English requires "There are".',
      },
    ],
    guidedPractice: [
      {
        id: 'm04_t13_gp1',
        instruction: 'Fill each blank with the right form of "It" or "There" + "be".',
        prompt: '1) ______ (It / There) is foggy this morning. | 2) ______ (It / There) are two messages for you.',
        modelAnswer: '1) It is foggy this morning. | 2) There are two messages for you.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm04_t13_ex1',
        type: 'fill_in_blank',
        prompt: 'Choose "is" or "are": "There ______ (is / are) plenty of useful examples on the next page."',
        correctAnswer: 'are',
        acceptableAnswers: ['are'],
        hint: 'Look at the real noun after "plenty of": "examples" (plural countable).',
        explanation: 'Because "examples" is plural, use "There are".',
      },
      {
        id: 'm04_t13_ex2',
        type: 'multiple_choice',
        prompt: 'Which sentence uses dummy "It" accurately?',
        options: [
          'There is 4:30 PM right now.',
          'Is raining hard outside.',
          'She found difficult to hear over the music.',
          'It is important to back up your notes.',
        ],
        correctAnswer: 'It is important to back up your notes.',
        hint: 'Clock time uses "It", weather needs "It", and "find + adj + to V" needs "it" ("found it difficult").',
        explanation: 'Uses preparatory "It" before "is important to back up...".',
      },
      {
        id: 'm04_t13_ex3',
        type: 'sentence_correction',
        prompt: 'Fix the existential error: "In my neighborhood, have three bakeries and is always busy."',
        correctAnswer: 'In my neighborhood, there are three bakeries, and it is always busy.',
        acceptableAnswers: [
          'In my neighborhood, there are three bakeries and it is always busy.',
          'There are three bakeries in my neighborhood, and it is always busy.',
        ],
        hint: 'Use "there are" for existence and add dummy "it" before "is always busy".',
        explanation: 'Existence requires "there are", and every clause needs an explicit subject ("it").',
      },
    ],
    quiz: [
      {
        id: 'm04_t13_q1',
        question: 'Which sentence handles "There + be" agreement accurately?',
        options: [
          'There’s three books on the shelf.',
          'There have been a lot of rain today.',
          'There has been a slight delay in shipping.',
          'There are some milk in the fridge.',
        ],
        correctIndex: 2,
        explanation: 'Singular "a slight delay" pairs with singular "has been". (Uncountable "rain/milk" also take singular "has been / is".)',
      },
      {
        id: 'm04_t13_q2',
        question: 'Why do we insert "it" in "I consider it essential to practice speaking daily"?',
        options: [
          'It replaces "speaking" as a regular object.',
          'It serves as a preparatory object before the adjective + infinitive phrase.',
          'It shows past tense.',
          'It refers to a person.',
        ],
        correctIndex: 1,
        explanation: 'English requires preparatory "it" between verbs like "consider/find/make" and "adjective + to-infinitive".',
      },
    ],
    summary:
      'Use dummy "It" for weather, time, distance, and delayed clauses, and "There + be" (matching the noun that follows) to state that something exists.',
  }),

  // 14. Common Mistakes with Pronouns
  buildGrammarLesson({
    id: 'en_gram_m04_t14',
    title: 'Common Mistakes with Pronouns',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Spot and repair the 6 most common pronoun errors (subject/object slips, apostrophes, "myself", double subjects, who/whom, and vague reference).',
      'Eliminate redundant pronoun repetition inside the same clause ("My brother he works...").',
      'Proofread emails and speaking habits for clean pronoun accuracy.',
    ],
    introduction:
      'Have you ever heard "My sister she lives in Lahore", "Me and Ali went", or "The dog wagged it’s tail"? Fixing these six everyday pronoun traps makes your English sound immediately sharper.',
    definition:
      'Common pronoun mistakes happen when learners mix subject/object forms, repeat a pronoun right after its noun, misuse apostrophes on possessives, overuse "myself", or leave unclear pronoun references.',
    detailedEnglishExplanation:
      'Run this 6-point Pronoun Audit on your English: (1) NO DOUBLE SUBJECT: Never write "My father he drives a taxi"—use EITHER "My father" OR "He". (2) SUBJECT vs OBJECT: Say "Sara and I" before verbs and "between you and me" after prepositions. (3) NO APOSTROPHE ON POSSESSIVES: Write "its", "yours", "hers", "ours", "theirs", "whose"—apostrophes mean contractions ("it’s", "who’s"). (4) NO FAKE "MYSELF": Say "Email Omar or me", NOT "or myself". (5) NO EXTRA PRONOUN IN RELATIVE CLAUSES: Say "The phone that I lost" (NOT "that I lost it"). (6) CLEAR AGREEMENT: Match plural/singular antecedents without switching from "a student" to "you".',
    rulesAndStructures: [
      {
        ruleTitle: 'No Double Subject Rule',
        pattern: 'Noun + Verb  OR  Pronoun + Verb (NEVER Noun + Pronoun + Verb)',
        explanation:
          'In casual spoken stories, learners sometimes echo the noun with "he/she/it". Keep one subject per verb!',
        examples: ['Wrong: "That small shop it closes early."', 'Right: "That small shop closes early."'],
      },
      {
        ruleTitle: 'Quick Apostrophe & Reflexive Audit',
        pattern: 'Ownership = NO apostrophe (its, whose, ours) | Contraction = Apostrophe (it’s, who’s)',
        explanation:
          'Check every "-self" and every apostrophe before finalizing any piece of writing.',
        examples: ['Wrong: "It’s color is bright; tell Tariq or myself."', 'Right: "Its color is bright; tell Tariq or me."'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Fixing double subjects ("My teacher she..."), "Me and Ali", and "it’s/its".',
        explanation:
          'Break the habit of repeating "he/she/it" right after naming the person or object—one subject is all English needs!',
        keyRules: [
          'Say "My friend works here", NEVER "My friend he works here".',
          'Say "Ali and I went", NEVER "Me and Ali went".',
        ],
        examples: ['The bus arrives at eight.', 'Is this notebook yours?'],
      },
      Intermediate: {
        focus: '"Between you and me", removing "myself", and dropping extra "it" in relative clauses.',
        explanation:
          'Stop hypercorrecting into "for Sara and I" or "email myself"—test by removing the other person ("for I" sounds wrong, "for me" sounds right!).',
        keyRules: [
          'Always use object forms ("me, him, her, us, them") after prepositions.',
          'Never repeat "it/them" after "that/which" in relative clauses.',
        ],
        examples: [
          'The report that you sent yesterday was very clear.',
          'Between you and me, I prefer morning meetings.',
        ],
      },
      Advanced: {
        focus: 'Eliminating vague "this/it" references and balancing formal "who/whom" cleanly.',
        explanation:
          'In essays and reports, make sure "this" or "which" points to an exact noun—or add a noun after "this" ("This policy...", "This finding..."). Also watch "everyone... their" agreement with singular verb.',
        keyRules: [
          'Follow vague sentence-starting "This" with a crisp summary noun ("This adjustment reduced errors").',
          'Keep person consistent across academic paragraphs.',
        ],
        examples: [
          'Everyone brought their laptop, and nobody missed the briefing.',
          'This delay—combined with missing signatures—postponed the launch.',
        ],
      },
    },
    examples: ['My brother works (not brother he)', 'between you and me', 'its color', 'tell Ali or me'],
    exampleSentences: [
      {
        english: 'That quiet bakery around the corner sells fresh bread every morning.',
        sentenceType: 'affirmative',
        usageContext: 'Clean single subject without redundant "it"',
        highlightFocus: 'That quiet bakery ... sells',
        whyCorrect: 'Does not repeat "it" after "bakery".',
      },
      {
        english: 'Please do not share this draft with anyone except Nadia and me.',
        sentenceType: 'negative',
        usageContext: 'Object pronoun after preposition "except"',
        highlightFocus: 'Nadia and me',
        whyCorrect: 'Uses object "me" after preposition "except" instead of "I" or "myself".',
      },
      {
        english: 'Whose phone is buzzing, and did they leave it on silent?',
        sentenceType: 'interrogative',
        usageContext: 'Clean "Whose" + singular "they" + clear object "it"',
        highlightFocus: 'Whose ... they ... it',
        whyCorrect: 'Separates "Whose" from "Who’s" and matches singular neutral reference cleanly.',
      },
    ],
    realLifeUsage: [
      'Self-editing emails, cover letters, and social messages in under 30 seconds.',
      'Speaking smoothly without double subjects ("My car it...") or hypercorrections.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Hypercorrection ("for Ali and I") vs Standard English ("for Ali and me")',
        differenceSummary:
          'Many speakers mistakenly think "and I" is always more polite—after prepositions ("for, to, with, between"), "and me" is the only standard form.',
        contrastExampleA: 'Hypercorrection (wrong): "This gift is from Sara and I."',
        contrastExampleB: 'Standard (right): "This gift is from Sara and me."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'My cousin she bought a house which it has a garden.',
        correct: 'My cousin bought a house which / that has a garden.',
        why: 'Remove both the double subject "she" and the extra relative pronoun "it".',
      },
      {
        incorrect: 'Who’s bag is this, and why is it’s zipper broken?',
        correct: 'Whose bag is this, and why is its zipper broken?',
        why: 'Ownership pronouns ("whose" and "its") never take apostrophes.',
      },
    ],
    guidedPractice: [
      {
        id: 'm04_t14_gp1',
        instruction: 'Find and fix ALL THREE pronoun errors in this paragraph.',
        prompt: 'Me and Sara found a kitten, and it’s paw was hurt. Between you and I, the cat it looked scared.',
        modelAnswer: 'Sara and I found a kitten, and its paw was hurt. Between you and me, the cat looked scared.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm04_t14_ex1',
        type: 'sentence_correction',
        prompt: 'Fix both pronoun mistakes: "My neighbor he gave the spare keys to Bilal and myself."',
        correctAnswer: 'My neighbor gave the spare keys to Bilal and me.',
        acceptableAnswers: ['My neighbor gave the spare keys to Bilal and me'],
        hint: 'Drop redundant "he" and replace "myself" after preposition "to" with "me".',
        explanation: 'Remove double subject "he", and use object pronoun "me" after "to".',
      },
      {
        id: 'm04_t14_ex2',
        type: 'multiple_choice',
        prompt: 'Which sentence contains ZERO pronoun mistakes?',
        options: [
          'The book that I bought it yesterday is great.',
          'Each of the sisters brought their own umbrella.',
          'This gift is from Tariq and me.',
          'Everyone in the room are waiting.',
        ],
        correctAnswer: 'This gift is from Tariq and me.',
        hint: 'Check relative pronoun repetition, "Each of" singular agreement, and "from + object pronoun".',
        explanation: 'After preposition "from", "Tariq and me" uses the exact object form required.',
      },
      {
        id: 'm04_t14_ex3',
        type: 'fill_in_blank',
        prompt: 'Pick the right word: "Check ______ (who’s / whose) coming before printing ______ (its / it’s) agenda."',
        correctAnswer: "who's, its",
        acceptableAnswers: ['who’s, its', "who's its", 'who’s its'],
        hint: 'First means "who is"; second means belonging to the meeting.',
        explanation: '"Who’s" = "who is", and possessive "its" takes no apostrophe.',
      },
    ],
    quiz: [
      {
        id: 'm04_t14_q1',
        question: 'Which sentence commits the "double subject" error?',
        options: [
          'The teacher himself checked every paper.',
          'Our train it arrived ten minutes early.',
          'She asked her brother for directions.',
          'That is the laptop I wanted.',
        ],
        correctIndex: 1,
        explanation: '"Our train it arrived" repeats "it" after the noun "Our train"—use only "Our train arrived". (Note: "The teacher himself" is a valid emphatic pronoun.)',
      },
      {
        id: 'm04_t14_q2',
        question: 'Choose the clean fix for "Please email my assistant or myself if your plans change."',
        options: [
          'Please email my assistant or I if your plans change.',
          'Please email my assistant or me if your plans change.',
          'Please email my assistant or mine if your plans change.',
          'Please email myself or my assistant if your plans change.',
        ],
        correctIndex: 1,
        explanation: 'After the verb "email", the object pronoun "me" is required.',
      },
    ],
    summary:
      'Audit pronouns by dropping double subjects, using object forms after prepositions, keeping apostrophes off possessives, reserving "-self" for true reflexives/emphasis, and keeping antecedents clear.',
  }),
];
