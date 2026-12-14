import { AcademyLessonContentSchema } from '../../types/englishAcademy';
import { buildGrammarLesson } from './lessonBuilder';

export const MODULE_06_LESSONS: AcademyLessonContentSchema[] = [
  // 1. Descriptive Adjectives
  buildGrammarLesson({
    id: 'en_gram_m06_t01',
    title: 'Descriptive Adjectives',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 12,
    learningObjectives: [
      'Use descriptive adjectives to express size, color, shape, age, condition, and quality.',
      'Place descriptive adjectives accurately before nouns and after linking verbs.',
      'Keep English adjectives invariable—never add -s for plural nouns.',
    ],
    introduction:
      'Without adjectives, sentences feel flat ("I bought a bag"). Descriptive adjectives paint clear details about people, places, and things ("I bought a sturdy leather bag").',
    definition:
      'A descriptive adjective (adjective of quality) describes a characteristic, quality, size, color, or condition of a noun or pronoun.',
    detailedEnglishExplanation:
      'In English, descriptive adjectives appear in two primary positions: attributive position directly before a noun ("a quiet room", "fresh coffee") and predicative position after a linking verb such as be, seem, look, feel, or taste ("The room is quiet", "This coffee tastes fresh"). Unlike many other languages, English adjectives never change form for gender or plural nouns: we say "three tall buildings", never "three talls buildings".',
    rulesAndStructures: [
      {
        ruleTitle: 'Two Core Placements',
        pattern: 'Attributive: [Determiner + Adjective + Noun] | Predicative: [Subject + Linking Verb + Adjective]',
        explanation:
          'Use descriptive adjectives before nouns or after linking verbs like be, seem, feel, look, smell, sound, and taste.',
        examples: ['She carried a heavy suitcase.', 'The suitcase felt heavy.'],
      },
      {
        ruleTitle: 'Zero Plural Ending Rule',
        pattern: 'Adjective + Plural Noun (never Adjective + -s)',
        explanation:
          'Adjectives stay identical whether the noun is singular or plural.',
        examples: ['one warm coat / four warm coats', 'an interesting book / many interesting books'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Everyday size, color, temperature, and feeling adjectives before nouns and after "be".',
        explanation:
          'Start with high-frequency pairs (big/small, hot/cold, clean/dirty, easy/difficult) and place them before the noun.',
        keyRules: [
          'Put the adjective BEFORE the noun ("a red car", NOT "a car red").',
          'Never add -s to an adjective ("two blue pens", NOT "two blues pens").',
        ],
        examples: ['We live in a bright apartment.', 'The water is very cold today.'],
      },
      Intermediate: {
        focus: 'Specific vocabulary over vague "good/nice/bad" and predicative adjectives after sensory verbs.',
        explanation:
          'Pair sensory verbs (look, sound, smell, taste, feel) with adjectives, and replace generic adjectives with precise ones ("crowded", "reliable", "exhausted").',
        keyRules: [
          'Use adjectives—not adverbs—after linking verbs ("Your plan sounds great", NOT "sounds greatly").',
          'Separate two equal descriptive adjectives before a noun with a comma or "and" ("a warm, welcoming café").',
        ],
        examples: [
          'The soup smelled delicious as soon as we walked in.',
          'She gave a clear, practical explanation.',
        ],
      },
      Advanced: {
        focus: 'Post-positive adjectives, "the + adjective" group nouns, and predicative-only adjectives.',
        explanation:
          'Certain adjectives like "afraid", "asleep", "awake", and "alive" only appear after linking verbs ("The child is asleep", NOT "an asleep child"). Also, "the + adjective" refers to an entire group ("the elderly", "the unemployed") and takes a plural verb.',
        keyRules: [
          'Use "the + adjective" with a plural verb for general groups ("The injured were treated quickly").',
          'Notice adjectives following indefinite pronouns ("something useful", "nothing new").',
        ],
        examples: [
          'Is there anything urgent on the agenda today?',
          'The injured were taken to the nearest clinic immediately.',
        ],
      },
    },
    examples: ['friendly', 'spacious', 'reliable', 'ancient', 'delicious', 'crowded'],
    exampleSentences: [
      {
        english: 'They stayed in a cozy wooden cabin near the lake.',
        sentenceType: 'affirmative',
        usageContext: 'Attributive descriptive adjectives before noun',
        highlightFocus: 'cozy wooden',
        whyCorrect: 'Both adjectives precede the noun "cabin" in natural order without adding -s.',
      },
      {
        english: 'The instructions were not clear enough for new visitors.',
        sentenceType: 'negative',
        usageContext: 'Predicative adjective in negative statement',
        highlightFocus: 'clear',
        whyCorrect: 'Follows linking verb "were not" and describes the plural noun "instructions".',
      },
      {
        english: 'Does this tea taste bitter, or is it just strong?',
        sentenceType: 'interrogative',
        usageContext: 'Descriptive adjectives after sensory linking verb "taste"',
        highlightFocus: 'bitter, strong',
        whyCorrect: 'Sensory verb "taste" links the subject "tea" to descriptive adjectives.',
      },
    ],
    realLifeUsage: [
      'Describing apartments, meals, weather, and products in daily life.',
      'Giving constructive feedback and writing vivid reviews or emails.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Descriptive Adjective vs Quantifier (Topic 02)',
        differenceSummary:
          'Descriptive adjectives tell us WHAT KIND ("fresh fruit"); quantifiers tell us HOW MUCH or HOW MANY ("some fruit", "three apples").',
        contrastExampleA: 'Quality: "We picked ripe mangoes."',
        contrastExampleB: 'Quantity: "We picked six mangoes."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'I bought two expensives jackets yesterday.',
        correct: 'I bought two expensive jackets yesterday.',
        why: 'English adjectives never take a plural -s ending.',
      },
      {
        incorrect: 'She bought a dress blue for the ceremony.',
        correct: 'She bought a blue dress for the ceremony.',
        why: 'Single descriptive adjectives go before the noun in English, not after it.',
      },
    ],
    guidedPractice: [
      {
        id: 'm06_t01_gp1',
        instruction: 'Rewrite the sentence placing the adjective correctly and fixing plural agreement.',
        prompt: 'They visited three museums ancients in Rome.',
        modelAnswer: 'They visited three ancient museums in Rome.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm06_t01_ex1',
        type: 'multiple_choice',
        prompt: 'Choose the grammatically correct sentence:',
        options: [
          'There are four talls trees in the yard.',
          'There are four trees tall in the yard.',
          'There are four tall trees in the yard.',
          'There is four tall trees in the yard.',
        ],
        correctAnswer: 'There are four tall trees in the yard.',
        hint: 'Place "tall" before "trees" without -s.',
        explanation: 'Adjectives precede the noun and remain singular even before plural nouns.',
      },
      {
        id: 'm06_t01_ex2',
        type: 'sentence_correction',
        prompt: 'Correct the error: "That homemade bread smells wonderfully."',
        correctAnswer: 'That homemade bread smells wonderful.',
        acceptableAnswers: ['That homemade bread smells wonderful'],
        hint: '"Smells" is a sensory linking verb here, so use an adjective.',
        explanation: 'Use the descriptive adjective "wonderful" after linking verb "smells".',
      },
      {
        id: 'm06_t01_ex3',
        type: 'identify_form',
        prompt: 'In "The tired travelers finally reached a peaceful village", which word is a predicative or attributive descriptive adjective?',
        options: ['finally', 'reached', 'peaceful', 'village'],
        correctAnswer: 'peaceful',
        hint: 'Look for the word describing the noun "village".',
        explanation: '"Peaceful" modifies the noun "village" (and "tired" modifies "travelers").',
      },
    ],
    quiz: [
      {
        id: 'm06_t01_q1',
        question: 'Which sentence uses a descriptive adjective correctly after a linking verb?',
        options: [
          'The team looked nervously before the match.',
          'The team looked nervous before the match.',
          'The team looked nerves before the match.',
          'The team looked nervousness before the match.',
        ],
        correctIndex: 1,
        explanation: 'When "look" means "appear/seem", it takes an adjective ("nervous"), not an adverb.',
      },
      {
        id: 'm06_t01_q2',
        question: 'Which adjective can ONLY be used after a linking verb (predicatively), not directly before a noun?',
        options: ['bright', 'asleep', 'helpful', 'quiet'],
        correctIndex: 1,
        explanation: '"Asleep" is predicative-only ("The baby is asleep", NOT "the asleep baby"—use "the sleeping baby").',
      },
    ],
    summary:
      'Descriptive adjectives modify nouns before the noun or after linking verbs and never take plural -s.',
  }),

  // 2. Quantitative Adjectives
  buildGrammarLesson({
    id: 'en_gram_m06_t02',
    title: 'Quantitative Adjectives',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Specify exact and approximate amounts using quantitative adjectives (some, any, much, many, enough, all, several).',
      'Match quantitative adjectives accurately to countable vs uncountable nouns.',
      'Use "a few" vs "a little" and "much" vs "many" naturally.',
    ],
    introduction:
      'Whenever you shop, cook, or report numbers ("some sugar", "several emails", "enough time"), you rely on quantitative adjectives.',
    definition:
      'A quantitative adjective (or quantifier functioning before a noun) indicates how much or how many of a noun there is.',
    detailedEnglishExplanation:
      'English divides quantitative adjectives by whether the noun is countable (plural) or uncountable (singular mass). Use "many", "several", and "a few" with plural countable nouns ("many students", "a few chairs"). Use "much" and "a little" with uncountable nouns ("much traffic", "a little patience"). Words like "some", "any", "a lot of", "enough", "no", and "all" work flexibly with both.',
    rulesAndStructures: [
      {
        ruleTitle: 'Countable vs Uncountable Pairing',
        pattern: 'Countable Plural: many, several, few, a few | Uncountable: much, little, a little | Both: some, any, enough, a lot of',
        explanation:
          'Check whether the noun can take a number before choosing your quantifier.',
        examples: ['many questions (countable)', 'much information (uncountable)', 'enough chairs / enough time'],
      },
      {
        ruleTitle: 'Some vs Any Pattern',
        pattern: 'Affirmative & Polite Offers: some | Questions & Negatives: any',
        explanation:
          'Use "some" in positive statements and offers ("Would you like some tea?"), and "any" in standard questions and negatives.',
        examples: ['We have some updates.', 'Do you have any questions?'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Core everyday quantities: some, any, many, much, a lot of, and numbers.',
        explanation:
          'Practice pairing "many" with countable plurals ("many books") and "much" with uncountable nouns ("much water"), especially in questions and negatives.',
        keyRules: [
          'Use "some" in positive sentences and "any" in negative sentences ("I don’t have any cash").',
          'Use "a lot of" in affirmative sentences when you want an easy option for both countable and uncountable nouns.',
        ],
        examples: ['I have three notebooks and some pens.', 'There isn’t much milk left.'],
      },
      Intermediate: {
        focus: 'Subtle meaning difference between "a few / a little" (positive) vs "few / little" (almost none).',
        explanation:
          'Adding "a" changes the emotional tone from negative scarcity to sufficient positive amount.',
        keyRules: [
          '"A few friends" = enough/some friends; "few friends" = almost no friends.',
          'Place "enough" BEFORE a noun ("enough money"), though AFTER an adjective ("tall enough").',
        ],
        examples: [
          'Fortunately, we still have a little time before the train leaves.',
          'Few passengers knew about the gate change.',
        ],
      },
      Advanced: {
        focus: 'Formal quantifiers (a great deal of, numerous, ample, scant) and subject-verb agreement with quantifiers.',
        explanation:
          'In formal academic or business writing, replace casual "a lot of" with "numerous / a large number of" (countable) or "a great deal of / substantial" (uncountable).',
        keyRules: [
          'The verb after "a lot of / most of / some of" matches the noun that follows "of".',
          '"A number of + plural noun" takes a PLURAL verb; "the number of + plural noun" takes a SINGULAR verb.',
        ],
        examples: [
          'A large number of applicants were interviewed this week.',
          'The number of remote applicants has risen sharply.',
        ],
      },
    },
    examples: ['some', 'many', 'much', 'several', 'enough', 'little'],
    exampleSentences: [
      {
        english: 'Several colleagues offered helpful feedback on the draft.',
        sentenceType: 'affirmative',
        usageContext: 'Countable plural quantifier',
        highlightFocus: 'Several colleagues',
        whyCorrect: '"Several" combines cleanly with plural countable noun "colleagues" (more than two, not many).',
      },
      {
        english: 'We do not have enough chairs for twenty guests.',
        sentenceType: 'negative',
        usageContext: 'Quantitative adjective before plural noun',
        highlightFocus: 'enough chairs',
        whyCorrect: '"Enough" precedes the noun it quantifies.',
      },
      {
        english: 'How much time do we need to finish the report?',
        sentenceType: 'interrogative',
        usageContext: 'Uncountable quantity question',
        highlightFocus: 'How much time',
        whyCorrect: '"Time" (as duration) is uncountable, so it pairs with "much".',
      },
    ],
    realLifeUsage: [
      'Shopping for groceries, asking prices, and checking inventory.',
      'Estimating time, budget, and progress in workplace updates.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Few vs A Few (and Little vs A Little)',
        differenceSummary:
          '"A few / a little" means a small but positive amount; "few / little" stresses scarcity or disappointment.',
        contrastExampleA: 'Positive: "We have a little fuel left, so we can reach the town."',
        contrastExampleB: 'Negative: "We have little fuel left—we might run out!"',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'There are too much cars on this road.',
        correct: 'There are too many cars on this road.',
        why: '"Cars" is countable plural, so use "many" instead of "much".',
      },
      {
        incorrect: 'We don’t have time enough to wait.',
        correct: 'We don’t have enough time to wait.',
        why: 'Place "enough" before nouns ("enough time") and after adjectives ("fast enough").',
      },
    ],
    guidedPractice: [
      {
        id: 'm06_t02_gp1',
        instruction: 'Choose between "much" and "many" and fix the sentence.',
        prompt: 'She didn’t give me many advice about the interview.',
        modelAnswer: 'She didn’t give me much advice about the interview.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm06_t02_ex1',
        type: 'fill_in_blank',
        prompt: 'Complete with "much" or "many": "How ___ luggage are you carrying?"',
        correctAnswer: 'much',
        hint: '"Luggage" is an uncountable noun in English.',
        explanation: 'Uncountable nouns take "much", never "many".',
      },
      {
        id: 'm06_t02_ex2',
        type: 'multiple_choice',
        prompt: 'Which sentence expresses a positive, encouraging tone about available time?',
        options: [
          'We have little time, so we cannot discuss anything.',
          'We have a little time, so let’s review your questions.',
          'We have few time left.',
          'We have a few time left.',
        ],
        correctAnswer: 'We have a little time, so let’s review your questions.',
        hint: '"Time" is uncountable, and "a little" means enough for a positive step.',
        explanation: '"A little + uncountable noun" indicates a modest but helpful amount.',
      },
      {
        id: 'm06_t02_ex3',
        type: 'sentence_correction',
        prompt: 'Fix the word order: "Do we have sugar enough for the recipe?"',
        correctAnswer: 'Do we have enough sugar for the recipe?',
        acceptableAnswers: ['Do we have enough sugar for the recipe'],
        hint: 'Place "enough" before the noun "sugar".',
        explanation: '"Enough" always precedes a noun it quantifies.',
      },
    ],
    quiz: [
      {
        id: 'm06_t02_q1',
        question: 'Choose the sentence that uses quantitative adjectives accurately:',
        options: [
          'Several information was missing from the file.',
          'There aren’t many chairs in this hall.',
          'I have a few patience left today.',
          'He has much friends at college.',
        ],
        correctIndex: 1,
        explanation: '"Many" pairs correctly with the countable plural noun "chairs".',
      },
      {
        id: 'm06_t02_q2',
        question: 'Select the correct polite offer:',
        options: [
          'Would you like any warm tea?',
          'Would you like many warm tea?',
          'Would you like some warm tea?',
          'Would you like few warm tea?',
        ],
        correctIndex: 2,
        explanation: 'Polite offers and requests typically use "some" instead of "any".',
      },
    ],
    summary:
      'Quantitative adjectives specify amount and must match countable vs uncountable nouns cleanly.',
  }),

  // 3. Demonstrative Adjectives
  buildGrammarLesson({
    id: 'en_gram_m06_t03',
    title: 'Demonstrative Adjectives',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 11,
    learningObjectives: [
      'Use "this, that, these, those" accurately before nouns by distance (near vs far) and number (singular vs plural).',
      'Distinguish demonstrative adjectives (followed by a noun) from demonstrative pronouns (standing alone).',
      'Apply "this/that" naturally to present vs past time references.',
    ],
    introduction:
      'When you point to a jacket in a shop or refer to a meeting next week, demonstrative adjectives ("this jacket", "those plans") show exactly which one you mean.',
    definition:
      'A demonstrative adjective (demonstrative determiner) is placed directly before a noun to point out specific people or things by proximity in space or time.',
    detailedEnglishExplanation:
      'English uses four demonstrative forms: "this" (singular, near), "that" (singular, far), "these" (plural, near), and "those" (plural, far). When placed right before a noun ("this chair", "those emails"), they act as demonstrative adjectives/determiners. When standing alone without a following noun ("This is my seat"), the same word acts as a demonstrative pronoun.',
    rulesAndStructures: [
      {
        ruleTitle: 'Distance & Number Matrix',
        pattern: 'Near: this (singular) / these (plural) | Far: that (singular) / those (plural)',
        explanation:
          'Match both proximity (here vs there) and noun number (one vs more than one).',
        examples: ['this pen / these pens', 'that mountain / those mountains'],
      },
      {
        ruleTitle: 'Time Reference Usage',
        pattern: 'Now / Upcoming: this, these | Earlier / Distant: that, those',
        explanation:
          'Use "this" for current/upcoming moments ("this morning") and "that" for completed past events ("that summer").',
        examples: ['This week is busy.', 'I still remember that rainy evening.'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Choosing between this/these and that/those for singular and plural nouns.',
        explanation:
          'Keep singular nouns with "this/that" and plural nouns with "these/those". Remember never to say "this books" or "these book".',
        keyRules: [
          'Singular noun -> this / that ("this book", "that house").',
          'Plural noun -> these / those ("these books", "those houses").',
        ],
        examples: ['Can you pass me that notebook?', 'These shoes are very comfortable.'],
      },
      Intermediate: {
        focus: 'Time distance, emotional distance, and distinguishing adjective vs pronoun roles.',
        explanation:
          'Use "that/those" to refer back to something someone just mentioned or happened earlier, and avoid adding "here/there" right after the noun in standard English ("this book", not "this here book").',
        keyRules: [
          'Demonstrative Adjective + Noun ("That explanation helped") vs Demonstrative Pronoun + Verb ("That helped").',
          'Use "these days" for the present era and "in those days" for a past period.',
        ],
        examples: [
          'Those memories from university still make me smile.',
          'This software update fixes two security bugs.',
        ],
      },
      Advanced: {
        focus: 'Discourse cohesion with "this/that + summary noun" in formal writing.',
        explanation:
          'In academic and workplace writing, pairing "this/these" with an encapsulating noun ("this challenge", "these findings") creates tighter clarity than a bare pronoun "this".',
        keyRules: [
          'Prefer "This policy reduces errors" over an ambiguous bare "This reduces errors."',
          'Use "those + relative clause" cleanly for formal groups ("Those students who register early...").',
        ],
        examples: [
          'This discrepancy explains why the totals did not match.',
          'Those applicants who submitted early received priority interviews.',
        ],
      },
    },
    examples: ['this report', 'that building', 'these keys', 'those days', 'this morning', 'those ideas'],
    exampleSentences: [
      {
        english: 'This new keyboard feels much quieter than my old one.',
        sentenceType: 'affirmative',
        usageContext: 'Singular near noun',
        highlightFocus: 'This new keyboard',
        whyCorrect: '"Keyboard" is singular and right in front of the speaker, matching "This".',
      },
      {
        english: 'I do not recognize those signatures at the bottom of the page.',
        sentenceType: 'negative',
        usageContext: 'Plural far noun',
        highlightFocus: 'those signatures',
        whyCorrect: '"Signatures" is plural, so it pairs with "those".',
      },
      {
        english: 'Are these instructions clear enough for your team?',
        sentenceType: 'interrogative',
        usageContext: 'Plural near noun in a question',
        highlightFocus: 'these instructions',
        whyCorrect: '"Instructions" is plural and present here, requiring "these".',
      },
    ],
    realLifeUsage: [
      'Pointing to items in stores, classrooms, and offices ("these folders", "that shelf").',
      'Connecting ideas clearly across sentences in emails and essays ("this solution").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Demonstrative Adjective vs Demonstrative Pronoun (Module 04)',
        differenceSummary:
          'A demonstrative adjective modifies a noun right after it; a demonstrative pronoun stands on its own without a following noun.',
        contrastExampleA: 'Adjective: "These tickets cost twenty dollars."',
        contrastExampleB: 'Pronoun: "These cost twenty dollars."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Please sign this papers before leaving.',
        correct: 'Please sign these papers before leaving.',
        why: 'Plural noun "papers" requires plural "these" (or "those"), not singular "this".',
      },
      {
        incorrect: 'Look at that there mountain!',
        correct: 'Look at that mountain!',
        why: 'Standard English does not insert "here" or "there" between "this/that" and the noun.',
      },
    ],
    guidedPractice: [
      {
        id: 'm06_t03_gp1',
        instruction: 'Fix the number mismatch between demonstrative adjective and noun.',
        prompt: 'Who left those umbrella by the front door?',
        modelAnswer: 'Who left that umbrella by the front door?',
      },
    ],
    interactiveExercises: [
      {
        id: 'm06_t03_ex1',
        type: 'fill_in_blank',
        prompt: 'Fill in "this" or "these": "___ shoes on my feet are brand new."',
        correctAnswer: 'These',
        acceptableAnswers: ['these'],
        hint: '"Shoes" is plural and right here on the speaker.',
        explanation: 'Plural + near = "These".',
      },
      {
        id: 'm06_t03_ex2',
        type: 'identify_form',
        prompt: 'In which sentence is "that" used as a demonstrative ADJECTIVE (not a pronoun)?',
        options: [
          'That was an amazing speech.',
          'Please hand me that blue folder.',
          'I hope that you feel better soon.',
          'Tell me what that means.',
        ],
        correctAnswer: 'Please hand me that blue folder.',
        hint: 'Look for "that" directly modifying a noun phrase.',
        explanation: '"That" modifies "blue folder", making it a demonstrative adjective.',
      },
      {
        id: 'm06_t03_ex3',
        type: 'sentence_correction',
        prompt: 'Correct the sentence: "In this days, many teams work remotely."',
        correctAnswer: 'In these days, many teams work remotely.',
        acceptableAnswers: ['These days, many teams work remotely.', 'In these days, many teams work remotely'],
        hint: '"Days" is plural.',
        explanation: 'Plural "days" takes "these" (idiomatically "These days, ...").',
      },
    ],
    quiz: [
      {
        id: 'm06_t03_q1',
        question: 'Which option correctly uses a demonstrative adjective for distant plural items?',
        options: [
          'this boxes over there',
          'these boxes over there',
          'that boxes over there',
          'those boxes over there',
        ],
        correctIndex: 3,
        explanation: 'Far + plural requires "those".',
      },
      {
        id: 'm06_t03_q2',
        question: 'How should you refer to a problem you just described in the previous sentence in formal writing?',
        options: [
          'this problem',
          'these problem',
          'those problem',
          'this here problem',
        ],
        correctIndex: 0,
        explanation: 'Singular "problem" in immediate context pairs with "this problem".',
      },
    ],
    summary:
      'Demonstrative adjectives (this, that, these, those + noun) match singular/plural nouns and near/far distance in space or time.',
  }),

  // 4. Possessive Adjectives
  buildGrammarLesson({
    id: 'en_gram_m06_t04',
    title: 'Possessive Adjectives',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 12,
    learningObjectives: [
      'Use all seven possessive adjectives (my, your, his, her, its, our, their) before nouns accurately.',
      'Avoid confusing "its" vs "it’s", "their" vs "they’re/there", and "your" vs "you’re".',
      'Distinguish possessive adjectives (before nouns) from possessive pronouns (standing alone).',
    ],
    introduction:
      'Words like "my phone", "her idea", and "their house" show belonging clearly. Because possessive adjectives sound like common contractions ("its/it’s"), mastering their spelling makes your writing instantly cleaner.',
    definition:
      'A possessive adjective (possessive determiner) sits before a noun to show who owns, relates to, or is associated with that noun.',
    detailedEnglishExplanation:
      'The seven English possessive adjectives are my, your, his, her, its, our, and their. In English, the possessive adjective matches the OWNER—not the thing owned ("Sara lost her keys", even though "keys" is plural). Never combine a possessive adjective with "the" or "a" ("my car", NOT "the my car"), and never put an apostrophe in "its" when showing possession.',
    rulesAndStructures: [
      {
        ruleTitle: 'Possessive Adjective Inventory',
        pattern: 'I -> my | you -> your | he -> his | she -> her | it -> its | we -> our | they -> their',
        explanation:
          'Choose based on the owner (singular/plural/gender of possessor), and always follow it with a noun.',
        examples: ['Ali parked his bike.', 'The dog wagged its tail.'],
      },
      {
        ruleTitle: 'No Extra Articles & No Apostrophe on "its"',
        pattern: 'Possessive Adjective + Noun (never "a/the + my/your") | its = ownership, it’s = it is/has',
        explanation:
          'Possessive adjectives already determine the noun, so adding "a" or "the" is ungrammatical.',
        examples: ['my friend (NOT the my friend)', 'The company updated its policy.'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Matching he/his, she/her, we/our, they/their to the owner.',
        explanation:
          'Remember: if a boy owns something, use "his"; if a girl owns something, use "her"; if two or more people own something, use "their"—whether the item is singular or plural.',
        keyRules: [
          'Match owner, not object: "Zainab loves her brothers" (not "his" or "hers").',
          'Never write "the my bag"—write "my bag".',
        ],
        examples: ['He forgot his charger at home.', 'We finished our homework early.'],
      },
      Intermediate: {
        focus: 'Homophone accuracy (its/it’s, your/you’re, their/there/they’re) and body parts/clothing.',
        explanation:
          'English uses possessive adjectives for body parts and personal items ("I hurt my ankle", NOT "I hurt the ankle") and keeps "its" apostrophe-free.',
        keyRules: [
          'Test "it’s" by expanding to "it is" or "it has"—if that fails, write "its".',
          'Use "our/my/your" with personal belongings and body parts.',
        ],
        examples: [
          'Put on your coat before you step outside.',
          'The laptop lost its charge during the flight.',
        ],
      },
      Advanced: {
        focus: 'Possessive adjectives before gerunds and formal gender-neutral "their".',
        explanation:
          'In formal English, a possessive adjective often precedes a gerund ("I appreciated your helping us"), and singular "their" is widely accepted when the antecedent is indefinite ("Everyone must submit their form").',
        keyRules: [
          'Formal style: "We objected to his arriving late" (possessive + gerund).',
          'Use "its" for companies, committees, and countries treated as a single entity.',
        ],
        examples: [
          'I genuinely appreciate your taking time to review my draft.',
          'The university announced its new scholarship criteria yesterday.',
        ],
      },
    },
    examples: ['my notebook', 'your schedule', 'his keys', 'her presentation', 'its battery', 'their office'],
    exampleSentences: [
      {
        english: 'The café changed its opening hours for the summer.',
        sentenceType: 'affirmative',
        usageContext: 'Neuter singular owner ("its" without apostrophe)',
        highlightFocus: 'its opening hours',
        whyCorrect: '"Café" is a single non-human entity, so possession takes "its" (not "it’s").',
      },
      {
        english: 'Do not leave your passport in an unlocked bag.',
        sentenceType: 'negative',
        usageContext: 'Possessive adjective in imperative warning',
        highlightFocus: 'your passport',
        whyCorrect: '"Your" shows possession directly before "passport".',
      },
      {
        english: 'Did their flight arrive on time despite the rain?',
        sentenceType: 'interrogative',
        usageContext: 'Plural owner ("their" before singular noun)',
        highlightFocus: 'their flight',
        whyCorrect: '"Their" agrees with multiple travelers even though "flight" is singular.',
      },
    ],
    realLifeUsage: [
      'Checking travel documents, family introductions, and workplace ownership ("my badge", "our team").',
      'Proofreading emails carefully for "its/it’s", "your/you’re", and "their/they’re".',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Possessive Adjective vs Possessive Pronoun (Module 04 · Topic 02)',
        differenceSummary:
          'Possessive adjectives (my, your, her, our, their) MUST precede a noun; possessive pronouns (mine, yours, hers, ours, theirs) replace the noun.',
        contrastExampleA: 'Adjective + Noun: "That is her desk."',
        contrastExampleB: 'Pronoun alone: "That desk is hers."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'The phone lost it’s signal in the tunnel.',
        correct: 'The phone lost its signal in the tunnel.',
        why: '"It’s" means "it is" or "it has"; possession takes "its" without an apostrophe.',
      },
      {
        incorrect: 'He washed the hands before dinner.',
        correct: 'He washed his hands before dinner.',
        why: 'English uses possessive adjectives rather than "the" with a person’s own body parts.',
      },
    ],
    guidedPractice: [
      {
        id: 'm06_t04_gp1',
        instruction: 'Correct the possessive error in this sentence.',
        prompt: 'Look at the tree—it’s leaves are turning golden, and its almost autumn.',
        modelAnswer: 'Look at the tree—its leaves are turning golden, and it’s almost autumn.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm06_t04_ex1',
        type: 'fill_in_blank',
        prompt: 'Type "its" or "it’s": "The committee will release ___ final report tomorrow."',
        correctAnswer: 'its',
        hint: 'Try replacing the blank with "it is"—if it sounds wrong, use the possessive form.',
        explanation: '"Its" shows possession by the committee without an apostrophe.',
      },
      {
        id: 'm06_t04_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the sentence: "Sara left his backpack in the classroom." (Sara is female.)',
        correctAnswer: 'Sara left her backpack in the classroom.',
        acceptableAnswers: ['Sara left her backpack in the classroom'],
        hint: 'Match the possessive adjective to Sara.',
        explanation: 'Use "her" when the owner is female.',
      },
      {
        id: 'm06_t04_ex3',
        type: 'multiple_choice',
        prompt: 'Which sentence has NO homophone errors?',
        options: [
          'Their waiting for you outside there office.',
          'They’re waiting for you outside their office.',
          'There waiting for you outside they’re office.',
          'They’re waiting for you outside there office.',
        ],
        correctAnswer: 'They’re waiting for you outside their office.',
        hint: 'Use "they’re" for "they are" and "their" before a noun.',
        explanation: '"They’re" = they are; "their" = belonging to them before "office".',
      },
    ],
    quiz: [
      {
        id: 'm06_t04_q1',
        question: 'Select the sentence with correct possessive adjective grammar:',
        options: [
          'The my sister works at a hospital.',
          'That is hers notebook on the shelf.',
          'Did you bring your charger?',
          'Every city has it’s own charm.',
        ],
        correctIndex: 2,
        explanation: '"Your charger" pairs a possessive adjective cleanly before a noun without extra articles.',
      },
      {
        id: 'm06_t04_q2',
        question: 'Which word belongs in: "The company celebrated ___ tenth anniversary last month"?',
        options: ['it’s', 'its', 'their’s', 'ours'],
        correctIndex: 1,
        explanation: 'Singular organization + ownership requires "its" (no apostrophe).',
      },
    ],
    summary:
      'Possessive adjectives (my, your, his, her, its, our, their) match the owner, stand before a noun, and never take extra articles or an apostrophe on "its".',
  }),

  // 5. Interrogative Adjectives
  buildGrammarLesson({
    id: 'en_gram_m06_t05',
    title: 'Interrogative Adjectives',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 11,
    learningObjectives: [
      'Use "what", "which", and "whose" directly before nouns to ask clear questions.',
      'Choose accurately between open "what" and limited-choice "which".',
      'Distinguish "whose" (possession) from "who’s" (who is/has).',
    ],
    introduction:
      'When you ask "Which platform does the train leave from?" or "Whose keys are on the table?", you use an interrogative adjective right before a noun.',
    definition:
      'An interrogative adjective (what, which, or whose) modifies a noun inside a direct or indirect question to ask about identity, choice, or ownership.',
    detailedEnglishExplanation:
      'Three question words function as interrogative adjectives when followed immediately by a noun: "what" (asking from an open or unlimited range: "What color do you prefer?"), "which" (asking from a limited, known set of options: "Which bus goes downtown—the 12 or the 14?"), and "whose" (asking about ownership: "Whose laptop is this?"). Notice that if no noun follows immediately ("Which do you prefer?"), the word is an interrogative pronoun instead.',
    rulesAndStructures: [
      {
        ruleTitle: 'Interrogative Adjective + Noun Formula',
        pattern: '[What / Which / Whose] + Noun + Auxiliary/Verb ...?',
        explanation:
          'Keep the noun attached directly to what/which/whose at the front of the question.',
        examples: ['What time does class start?', 'Which seat is free?', 'Whose coat is on the chair?'],
      },
      {
        ruleTitle: 'What (Open) vs Which (Limited Choice)',
        pattern: 'Unlimited possibilities: What + Noun | Defined small list: Which + Noun',
        explanation:
          'Use "which" when both speaker and listener can see or imagine the specific choices.',
        examples: ['What languages do you speak? (open)', 'Which language should we practice first—English or Spanish? (choice of 2)'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Asking everyday questions with "what time", "what color", "which bus", and "whose bag".',
        explanation:
          'Always place the noun immediately after what/which/whose ("What book are you reading?", NOT "What are you reading book?").',
        keyRules: [
          'Use "What + noun" for open questions ("What food do you like?").',
          'Use "Whose + noun" to ask who owns something ("Whose pen is this?").',
        ],
        examples: ['What size do you wear?', 'Whose umbrella is by the door?'],
      },
      Intermediate: {
        focus: 'Choosing cleanly between "what" vs "which" and avoiding "who’s" vs "whose" errors.',
        explanation:
          'Even with the same noun ("way", "bus", "color"), use "which" when narrowing down visible or stated choices, and check "whose" vs "who’s".',
        keyRules: [
          'If you can replace it with "who is" or "who has", write "who’s"; for possession before a noun, write "whose".',
          'Remember to keep statement word order in indirect questions ("Can you tell me which gate we need?").',
        ],
        examples: [
          'Which route is faster during rush hour, the highway or the tunnel?',
          'I wonder whose turn it is to present next.',
        ],
      },
      Advanced: {
        focus: 'Preposition + interrogative adjective in formal questions and indirect embedded clauses.',
        explanation:
          'In formal style, prepositions can precede "which" or "whose" ("In which department do you work?", "On whose authority was this approved?").',
        keyRules: [
          'Fronting prepositions ("At what time...") sounds formal; placing them at the end ("What time... at?") is conversational.',
          'Avoid repeating a redundant pronoun in embedded clauses.',
        ],
        examples: [
          'Under which condition does the warranty remain valid?',
          'Could you clarify whose signature is required on page three?',
        ],
      },
    },
    examples: ['What time', 'Which platform', 'Whose phone', 'What kind', 'Which option', 'Whose turn'],
    exampleSentences: [
      {
        english: 'Which suitcase belongs to you, the black one or the gray one?',
        sentenceType: 'interrogative',
        usageContext: 'Limited choice ("Which" + noun)',
        highlightFocus: 'Which suitcase',
        whyCorrect: 'Two visible options are offered, so "Which" is ideal before "suitcase".',
      },
      {
        english: 'Whose car is blocking the driveway?',
        sentenceType: 'interrogative',
        usageContext: 'Possession question ("Whose" + noun)',
        highlightFocus: 'Whose car',
        whyCorrect: '"Whose" asks about the owner of "car" (never write "Who’s car").',
      },
      {
        english: 'I do not know what bus stops near the museum.',
        sentenceType: 'negative',
        usageContext: 'Indirect question inside negative statement',
        highlightFocus: 'what bus',
        whyCorrect: '"What bus" introduces an open indirect question with statement word order.',
      },
    ],
    realLifeUsage: [
      'Asking directions, departure gates, shoe sizes, and menu options.',
      'Checking ownership of lost items or responsibilities in a team.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Whose vs Who’s',
        differenceSummary:
          '"Whose" asks or shows possession before a noun; "who’s" is always a contraction of "who is" or "who has".',
        contrastExampleA: 'Possession: "Whose notebook did you borrow?"',
        contrastExampleB: 'Contraction: "Who’s presenting first today?" (= Who is)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Who’s jacket was left in the lobby?',
        correct: 'Whose jacket was left in the lobby?',
        why: '"Who’s" means "who is/has"; asking about ownership before a noun requires "whose".',
      },
      {
        incorrect: 'Which languages are spoken around the entire world?',
        correct: 'What languages are spoken around the entire world?',
        why: 'When choices are broad and open-ended, "what" sounds more natural than "which".',
      },
    ],
    guidedPractice: [
      {
        id: 'm06_t05_gp1',
        instruction: 'Complete the sentence with "What", "Which", or "Whose".',
        prompt: '___ flavor would you like—chocolate or vanilla?',
        modelAnswer: 'Which flavor would you like—chocolate or vanilla?',
      },
    ],
    interactiveExercises: [
      {
        id: 'm06_t05_ex1',
        type: 'fill_in_blank',
        prompt: 'Complete with "whose" or "who’s": "___ phone is ringing on the counter?"',
        correctAnswer: 'Whose',
        acceptableAnswers: ['whose'],
        hint: 'It sits directly before the noun "phone" and asks who owns it.',
        explanation: 'Use possessive "Whose" before a noun.',
      },
      {
        id: 'm06_t05_ex2',
        type: 'multiple_choice',
        prompt: 'You are holding two pens (blue and black). Which question sounds most natural?',
        options: [
          'Who pen do you want?',
          'Which pen do you want?',
          'Who’s pen do you want?',
          'Whom pen do you want?',
        ],
        correctAnswer: 'Which pen do you want?',
        hint: 'There is a small set of 2 choices.',
        explanation: 'Use "which" before a noun when choosing from a specific limited group.',
      },
      {
        id: 'm06_t05_ex3',
        type: 'identify_form',
        prompt: 'In "What train did you catch?", what grammatical role does "What" play?',
        options: ['Interrogative pronoun', 'Interrogative adjective', 'Relative adverb', 'Conjunction'],
        correctAnswer: 'Interrogative adjective',
        hint: 'Notice the noun "train" right after "What".',
        explanation: 'Because "What" modifies the noun "train", it functions as an interrogative adjective.',
      },
    ],
    quiz: [
      {
        id: 'm06_t05_q1',
        question: 'Choose the sentence with an interrogative adjective:',
        options: [
          'What did you say to the manager?',
          'Which of these shirts fits best?',
          'Whose bicycle is parked outside?',
          'Who’s coming to dinner tonight?',
        ],
        correctIndex: 2,
        explanation: '"Whose" immediately modifies the noun "bicycle". In A and B, what/which stand without a following noun.',
      },
      {
        id: 'm06_t05_q2',
        question: 'Pick the correct spelling: "Do you know ___ responsible for updating ___ schedule?"',
        options: [
          'whose / whose',
          'who’s / whose',
          'whose / who’s',
          'who’s / who’s',
        ],
        correctIndex: 1,
        explanation: '"Who’s responsible" = who is responsible; "whose schedule" = ownership before noun.',
      },
    ],
    summary:
      'Interrogative adjectives (what, which, whose + noun) ask open, limited-choice, or ownership questions.',
  }),

  // 6. Distributive Adjectives
  buildGrammarLesson({
    id: 'en_gram_m06_t06',
    title: 'Distributive Adjectives',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Use "each, every, either, neither" directly before singular countable nouns.',
      'Pair distributive adjectives accurately with singular verbs.',
      'Distinguish subtle meaning differences between "each" vs "every" and "either" vs "neither".',
    ],
    introduction:
      'When you want to talk about members of a group one by one—"every student", "each candidate", "neither option"—English uses distributive adjectives.',
    definition:
      'A distributive adjective (each, every, either, neither) modifies a singular countable noun to refer to individuals in a group separately rather than all together.',
    detailedEnglishExplanation:
      'Distributive adjectives always precede a SINGULAR countable noun and take a SINGULAR verb ("Each student has a desk", "Neither answer is right"). Use "each" when focusing on individuals (often two or a small known group), "every" when generalizing across three or more ("every morning"), "either" for one or the other of two choices ("either side of the street"), and "neither" for not one and not the other of two ("neither report was complete").',
    rulesAndStructures: [
      {
        ruleTitle: 'Singular Noun + Singular Verb Rule',
        pattern: '[Each / Every / Either / Neither] + Singular Countable Noun + Singular Verb',
        explanation:
          'Even though these words cover a group or pair, the grammar treats the noun as singular.',
        examples: ['Every employee receives training.', 'Neither road leads to the station.'],
      },
      {
        ruleTitle: 'Two vs Three or More',
        pattern: 'Each (2 or more, individual focus) | Every (3+, collective rule) | Either / Neither (strictly 2)',
        explanation:
          'Never use "either/neither" for three or more items—use "any/none" instead.',
        examples: ['She held a bag in each hand. (2 hands)', 'Every country in the region joined. (3+)'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Everyday routines with "every" ("every day", "every morning") and simple "each".',
        explanation:
          'Notice that after "every" and "each", the noun stays singular ("every day", NOT "every days"; "each student", NOT "each students").',
        keyRules: [
          'Always use a singular noun after "every" and "each".',
          'Write "every day" (two words) for frequency ("I read every day").',
        ],
        examples: ['I check my messages every morning.', 'Each child got a small prize.'],
      },
      Intermediate: {
        focus: 'Distinguishing "each" vs "every", and using "either/neither" cleanly with pairs.',
        explanation:
          'Use "each" for two items ("on each side", NOT "on every side" of a two-sided street) and remember "neither" already carries a negative meaning—do not add "not".',
        keyRules: [
          'Avoid double negatives with "neither": say "Neither key fits", NOT "Neither key doesn’t fit".',
          '"Every day" (two words = each day) vs "everyday" (one word adjective = ordinary, e.g. "everyday English").',
        ],
        examples: [
          'Either Friday or Saturday works for the meeting.',
          'Neither proposal addressed the transport budget.',
        ],
      },
      Advanced: {
        focus: 'Subtle pronoun agreement with "each/every" and "each of / neither of" distinctions.',
        explanation:
          'Note that when "each/either/neither" is followed by "of + plural noun" ("Neither of the answers is/are..."), formal style retains a singular verb while informal speech often allows plural after "neither of". As direct distributive adjectives before a noun ("Neither answer..."), ALWAYS use singular verbs.',
        keyRules: [
          '"Every" can modify plural time/distance expressions as a unit ("every two weeks", "every five miles").',
          '"Each" cannot follow "almost" or "nearly"—use "almost every" ("Almost every seat was taken").',
        ],
        examples: [
          'The maintenance team inspects the bridge every six months.',
          'Almost every participant praised the workshop format.',
        ],
      },
    },
    examples: ['each student', 'every morning', 'either option', 'neither report', 'every two weeks', 'each side'],
    exampleSentences: [
      {
        english: 'Each participant receives a printed workbook at check-in.',
        sentenceType: 'affirmative',
        usageContext: 'Individual focus + singular verb',
        highlightFocus: 'Each participant receives',
        whyCorrect: '"Each" precedes singular noun "participant" and takes singular verb "receives".',
      },
      {
        english: 'Neither hotel has free parking near the entrance.',
        sentenceType: 'negative',
        usageContext: 'Negative meaning for two choices without "not"',
        highlightFocus: 'Neither hotel has',
        whyCorrect: '"Neither" already means "not either one", pairing with singular affirmative verb "has".',
      },
      {
        english: 'Does every classroom on this floor have a projector?',
        sentenceType: 'interrogative',
        usageContext: 'Generalizing over 3+ items in a question',
        highlightFocus: 'every classroom',
        whyCorrect: '"Does" + singular noun "classroom" keeps singular agreement.',
      },
    ],
    realLifeUsage: [
      'Scheduling regular routines ("every Monday", "every two weeks").',
      'Comparing two options in shops, travel bookings, or decisions ("either flight", "neither route").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Each vs Every',
        differenceSummary:
          '"Each" highlights individuals separately (works for 2 or more); "every" looks at all members together as a rule (requires 3 or more).',
        contrastExampleA: '"She wore a ring on each hand." (2 hands — cannot use "every")',
        contrastExampleB: '"Almost every person in the hall applauded." (3+ — cannot say "almost each")',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Every students must bring their ID card.',
        correct: 'Every student must bring their ID card.',
        why: 'Use a singular countable noun ("student") immediately after "every".',
      },
      {
        incorrect: 'Neither candidate didn’t finish on time.',
        correct: 'Neither candidate finished on time.',
        why: '"Neither" is already negative; pairing it with "didn’t" creates an unintended double negative.',
      },
    ],
    guidedPractice: [
      {
        id: 'm06_t06_gp1',
        instruction: 'Correct the noun and verb errors in the sentence.',
        prompt: 'Each rooms have a window overlooking the garden.',
        modelAnswer: 'Each room has a window overlooking the garden.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm06_t06_ex1',
        type: 'fill_in_blank',
        prompt: 'Complete with "each" or "every": "Almost ___ train to the airport was delayed by snow."',
        correctAnswer: 'every',
        hint: 'We say "almost ___" to generalize across all trains, never "almost each".',
        explanation: 'Adverbs like "almost" and "nearly" combine with "every", not "each".',
      },
      {
        id: 'm06_t06_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the double negative: "Neither key don’t open the back door."',
        correctAnswer: 'Neither key opens the back door.',
        acceptableAnswers: ['Neither key opens the back door'],
        hint: 'Remove "don’t" and keep the singular verb.',
        explanation: '"Neither" carries negative meaning on its own and takes a singular verb ("opens").',
      },
      {
        id: 'm06_t06_ex3',
        type: 'multiple_choice',
        prompt: 'Which sentence is grammatically accurate?',
        options: [
          'Every pages in the manual are clear.',
          'Each page in the manual is clear.',
          'Either pages in the manual is clear.',
          'Neither page aren’t clear.',
        ],
        correctAnswer: 'Each page in the manual is clear.',
        hint: 'Look for distributive adjective + singular noun + singular verb.',
        explanation: '"Each" + singular noun "page" + singular verb "is" follows the rule cleanly.',
      },
    ],
    quiz: [
      {
        id: 'm06_t06_q1',
        question: 'Choose the right completion: "There are trees planted on ___ side of the avenue."',
        options: ['every', 'each', 'all', 'both'],
        correctIndex: 1,
        explanation: 'An avenue has two sides, so "each side" (singular) is accurate; "both" would require plural "sides".',
      },
      {
        id: 'm06_t06_q2',
        question: 'Which sentence uses "everyday" vs "every day" correctly?',
        options: [
          'I practice English everyday after dinner.',
          'These are useful every day phrases for travel.',
          'I practice everyday English every day.',
          'Everyday I check my email.',
        ],
        correctIndex: 2,
        explanation: '"Everyday" (one word) is an adjective meaning ordinary; "every day" (two words) means each day.',
      },
    ],
    summary:
      'Distributive adjectives (each, every, either, neither) take singular nouns and singular verbs to refer to group members individually.',
  }),

  // 7. Proper Adjectives
  buildGrammarLesson({
    id: 'en_gram_m06_t07',
    title: 'Proper Adjectives',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 10,
    learningObjectives: [
      'Form and capitalize proper adjectives derived from countries, cities, languages, regions, and eras.',
      'Recognize common proper adjective suffixes (-an, -ian, -ese, -ish, -i).',
      'Know rare exceptions where everyday words derived from proper names lose capitalization.',
    ],
    introduction:
      'When you order "Italian pasta", read "Shakespearean drama", or meet a "Pakistani engineer", you are using proper adjectives formed from proper nouns.',
    definition:
      'A proper adjective is an adjective derived from a specific proper noun (such as a country, region, person, or historical period) and almost always begins with a capital letter.',
    detailedEnglishExplanation:
      'English creates proper adjectives from proper nouns using suffixes like -an/-ian (American, Brazilian, Canadian), -ese (Japanese, Chinese, Portuguese), -ish (British, Turkish, Spanish), and -i (Pakistani, Iraqi, Emirati). Even when describing common things like food or weather ("French bread", "Victorian architecture"), proper adjectives remain capitalized in English.',
    rulesAndStructures: [
      {
        ruleTitle: 'Always Capitalize Proper Adjectives',
        pattern: 'Proper Noun (Japan / Italy / Shakespeare) -> Capitalized Proper Adjective (Japanese / Italian / Shakespearean)',
        explanation:
          'Unlike lowercase common adjectives ("fresh food"), proper adjectives keep their initial capital letter.',
        examples: ['Pakistani tea', 'Moroccan spices', 'Victorian buildings'],
      },
      {
        ruleTitle: 'Common Nationality & Origin Endings',
        pattern: '-ian (Italian, Egyptian) | -ese (Vietnamese, Lebanese) | -ish (Polish, British) | -i (Omani, Pakistani)',
        explanation:
          'Some forms are irregular and must be learned directly (France -> French, Switzerland -> Swiss, Greece -> Greek).',
        examples: ['Dutch cheese (Netherlands)', 'Swiss watches (Switzerland)'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Capitalizing nationalities, languages, and cuisines accurately.',
        explanation:
          'Always start words like "English", "Arabic", "Indian", "Chinese", and "Turkish" with a capital letter—even in the middle of a sentence.',
        keyRules: [
          'Capitalize proper adjectives everywhere in a sentence ("We love Thai food").',
          'Do not capitalize the common noun that follows ("Thai Food" -> "Thai food").',
        ],
        examples: ['She is learning English grammar.', 'They opened a Turkish restaurant nearby.'],
      },
      Intermediate: {
        focus: 'Prefixes before proper adjectives and distinguishing noun vs adjective forms.',
        explanation:
          'When adding a lowercase prefix like "non-", "anti-", or "pro-" before a proper adjective, keep the proper adjective capitalized ("non-European", "pro-Canadian"). Also keep plural rules clear: "two Swiss watches", never "two Swisses watches".',
        keyRules: [
          'Keep the capital after a hyphenated prefix ("non-English speakers").',
          'Note irregular pairs: "Spain -> Spanish", "Peru -> Peruvian", "Thailand -> Thai".',
        ],
        examples: [
          'This guide helps non-native English speakers sound natural.',
          'Peruvian coffee is popular in specialty cafés.',
        ],
      },
      Advanced: {
        focus: 'Literary/historical proper adjectives and lowercase lexicalized exceptions.',
        explanation:
          'Educated writing frequently uses person-derived proper adjectives ("Orwellian surveillance", "Einsteinian physics", "Newtonian mechanics"). A small handful of older proper terms used for everyday items are now commonly lowercase ("french fries", "venetian blinds", "caesarean section"), though dictionaries vary.',
        keyRules: [
          'Capitalize intellectual/historical eponyms ("Keynesian economics", "Edwardian style").',
          'Recognize style-guide lowercase conventions for culinary/household items ("french fries", "brussels sprouts").',
        ],
        examples: [
          'The article criticized the company’s Orwellian monitoring policies.',
          'Victorian architecture dominates the historic downtown district.',
        ],
      },
    },
    examples: ['English', 'Pakistani', 'Japanese', 'Italian', 'Spanish', 'Victorian'],
    exampleSentences: [
      {
        english: 'We tried authentic Moroccan mint tea after lunch.',
        sentenceType: 'affirmative',
        usageContext: 'Proper adjective of origin before common nouns',
        highlightFocus: 'Moroccan',
        whyCorrect: '"Moroccan" (from Morocco) is capitalized while "mint tea" stays lowercase.',
      },
      {
        english: 'That shop does not sell imported Swiss watches anymore.',
        sentenceType: 'negative',
        usageContext: 'Irregular proper adjective in negative sentence',
        highlightFocus: 'Swiss',
        whyCorrect: '"Swiss" is the proper adjective for Switzerland and remains capitalized.',
      },
      {
        english: 'Have you ever read any classic Russian literature?',
        sentenceType: 'interrogative',
        usageContext: 'Proper adjective in question',
        highlightFocus: 'Russian',
        whyCorrect: '"Russian" modifies "literature" and begins with a capital R.',
      },
    ],
    realLifeUsage: [
      'Talking about nationalities, travel, cuisine, music, and cultural history.',
      'Writing accurate resumes and bios ("fluent in Arabic and English communication").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Proper Noun vs Proper Adjective',
        differenceSummary:
          'A proper noun names the specific place or person ("Canada"); a proper adjective modifies another noun ("Canadian winters").',
        contrastExampleA: 'Proper Noun: "She grew up in Brazil."',
        contrastExampleB: 'Proper Adjective: "She loves Brazilian music."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'I speak english and french fluently.',
        correct: 'I speak English and French fluently.',
        why: 'Language names and proper adjectives always require capital letters in English.',
      },
      {
        incorrect: 'We visited an Italy restaurant on Friday.',
        correct: 'We visited an Italian restaurant on Friday.',
        why: 'Use the proper adjective form ("Italian") rather than the country noun when describing cuisine or style.',
      },
    ],
    guidedPractice: [
      {
        id: 'm06_t07_gp1',
        instruction: 'Fix capitalization and replace the country noun with a proper adjective.',
        prompt: 'My cousin bought two japan cameras and loves chinese Food.',
        modelAnswer: 'My cousin bought two Japanese cameras and loves Chinese food.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm06_t07_ex1',
        type: 'fill_in_blank',
        prompt: 'Form the proper adjective from "Spain": "They enjoy ___ music and food."',
        correctAnswer: 'Spanish',
        hint: 'Think of the -ish nationality adjective for Spain.',
        explanation: 'Spain -> Spanish (capitalized).',
      },
      {
        id: 'm06_t07_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the capitalization errors: "He studied greek history with an american professor."',
        correctAnswer: 'He studied Greek history with an American professor.',
        acceptableAnswers: ['He studied Greek history with an American professor'],
        hint: 'Capitalize both proper adjectives.',
        explanation: 'Proper adjectives "Greek" and "American" must be capitalized.',
      },
      {
        id: 'm06_t07_ex3',
        type: 'multiple_choice',
        prompt: 'Which phrase is capitalized correctly?',
        options: [
          'japanese Literature',
          'Japanese Literature',
          'Japanese literature',
          'japanese literature',
        ],
        correctAnswer: 'Japanese literature',
        hint: 'Capitalize the proper adjective, keep the common noun lowercase.',
        explanation: '"Japanese" is a proper adjective (capital J); "literature" is a common noun (lowercase l).',
      },
    ],
    quiz: [
      {
        id: 'm06_t07_q1',
        question: 'Choose the correct proper adjective for Switzerland:',
        options: ['Switzerlandish', 'Switzer', 'Swiss', 'Switzese'],
        correctIndex: 2,
        explanation: 'Switzerland has the irregular proper adjective "Swiss".',
      },
      {
        id: 'm06_t07_q2',
        question: 'Which sentence handles capitalization properly?',
        options: [
          'I enjoy learning english grammar every morning.',
          'She ordered a cup of Turkish Coffee.',
          'They toured several Victorian mansions in York.',
          'We ate at a mexico café downtown.',
        ],
        correctIndex: 2,
        explanation: '"Victorian" is capitalized as a proper adjective while common noun "mansions" stays lowercase.',
      },
    ],
    summary:
      'Proper adjectives derive from specific names of places, people, or eras and stay capitalized before common nouns.',
  }),

  // 8. Compound Adjectives
  buildGrammarLesson({
    id: 'en_gram_m06_t08',
    title: 'Compound Adjectives',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Form concise compound adjectives from two or more words (well-known, five-minute, part-time, eco-friendly).',
      'Apply hyphenation rules correctly before nouns vs after linking verbs.',
      'Keep numbers in compound adjectives singular ("a ten-dollar bill", never "ten-dollars").',
    ],
    introduction:
      'Instead of saying "a meeting that lasted twenty minutes", natural English compresses it into "a twenty-minute meeting"—a compound adjective.',
    definition:
      'A compound adjective consists of two or more words joined together to function as a single descriptive modifier before a noun.',
    detailedEnglishExplanation:
      'Compound adjectives frequently combine Number + Singular Noun ("a three-day trip"), Adjective/Adverb + Participle ("a well-known author", "a fast-growing city"), or Noun + Adjective ("sugar-free"). When placed BEFORE a noun, hyphenate them so the reader sees them as one unit ("a well-known writer"). Notice two major rules: (1) NEVER pluralize nouns inside a number compound before a noun ("a five-star hotel", NOT "five-stars"), and (2) NEVER hyphenate after "-ly" adverbs ("a widely known fact", NOT "widely-known").',
    rulesAndStructures: [
      {
        ruleTitle: 'Before a Noun vs After a Verb',
        pattern: 'Before Noun: hyphenated ("an up-to-date guide") | After Linking Verb: usually unhyphenated ("This guide is up to date")',
        explanation:
          'Hyphens bind words together when they precede a noun; after "be/seem", they normally open up.',
        examples: ['She works a full-time job.', 'She works full time.'],
      },
      {
        ruleTitle: 'Singular Number Compound & No-Hyphen -ly Rule',
        pattern: 'Number + Singular Noun + Noun ("two-hour flight") | -ly Adverb + Participle (NO hyphen: "highly respected")',
        explanation:
          'Drop plural -s inside pre-noun measurement compounds and omit hyphens after -ly adverbs.',
        examples: ['a ten-minute break (NOT ten-minutes)', 'a brightly lit room (NOT brightly-lit)'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Common everyday hyphenated compounds: part-time, full-time, five-minute, well-known, second-hand.',
        explanation:
          'Use hyphens to link number + time/price before a noun, and remember to drop the "-s" on the time or money word ("a ten-minute walk").',
        keyRules: [
          'Drop -s in number compounds before nouns: "a three-year plan", NOT "three-years".',
          'Keep common compound adjectives hyphenated before nouns ("part-time job").',
        ],
        examples: ['We took a ten-minute break.', 'He found a part-time job near campus.'],
      },
      Intermediate: {
        focus: 'Position-based hyphenation (before noun vs after verb) and -ing/-ed participle compounds.',
        explanation:
          'Compare "a well-organized event" (hyphen before noun) with "The event was well organized" (no hyphen needed after "was"), and distinguish active (-ing: "hard-working student") from passive (-ed: "sun-dried tomatoes").',
        keyRules: [
          'Hyphenate before the noun; drop the hyphen in the predicate ("She is well known").',
          'Never hyphenate "-ly" adverbs ("a newly opened clinic").',
        ],
        examples: [
          'Our company hired an English-speaking receptionist.',
          'The report is well written and easy to follow.',
        ],
      },
      Advanced: {
        focus: 'Multi-word phrasal compounds, suspended hyphens, and crisp stylistic compression.',
        explanation:
          'Formal writing uses three-word compounds ("an out-of-court settlement", "day-to-day operations") and suspended hyphens to avoid repetition ("a two- or three-week delay", "short- and long-term goals").',
        keyRules: [
          'Use suspended hyphens cleanly when two compounds share a second element ("first- and second-year students").',
          'Avoid piling up overly long 5+ word compound strings before a noun—rewrite with a prepositional phrase or relative clause.',
        ],
        examples: [
          'Management reviewed both short- and long-term budget impacts.',
          'They reached an out-of-court agreement before the hearing.',
        ],
      },
    },
    examples: ['well-known', 'five-minute', 'part-time', 'English-speaking', 'eco-friendly', 'up-to-date'],
    exampleSentences: [
      {
        english: 'We booked a two-week vacation near the coast.',
        sentenceType: 'affirmative',
        usageContext: 'Number + singular noun compound before noun',
        highlightFocus: 'two-week',
        whyCorrect: 'Uses singular "week" and a hyphen before "vacation".',
      },
      {
        english: 'Do not buy any last-minute tickets without checking the refund policy.',
        sentenceType: 'negative',
        usageContext: 'Hyphenated compound adjective in negative imperative',
        highlightFocus: 'last-minute',
        whyCorrect: 'Hyphen joins "last" and "minute" as one modifier before "tickets".',
      },
      {
        english: 'Is that newly published guide available in print?',
        sentenceType: 'interrogative',
        usageContext: '-ly adverb + participle (no hyphen)',
        highlightFocus: 'newly published',
        whyCorrect: '"Newly" ends in -ly, so no hyphen is placed between "newly" and "published".',
      },
    ],
    realLifeUsage: [
      'Resumes and job applications ("results-driven", "full-time", "bilingual", "well-organized").',
      'Product listings and travel descriptions ("five-star hotel", "water-resistant watch").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Before Noun vs After Linking Verb',
        differenceSummary:
          'Hyphenate most compound adjectives before a noun to prevent ambiguity; after a linking verb, leave them open (except fixed words like "up-to-date" or "old-fashioned").',
        contrastExampleA: 'Before noun: "She is a well-respected doctor."',
        contrastExampleB: 'After verb: "She is well respected across the city."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'I have a twenty-minutes commute every morning.',
        correct: 'I have a twenty-minute commute every morning.',
        why: 'Inside a hyphenated compound before a noun, measurement words stay singular.',
      },
      {
        incorrect: 'She wore a brightly-colored scarf.',
        correct: 'She wore a brightly colored scarf.',
        why: 'Do not use a hyphen after adverbs ending in -ly.',
      },
    ],
    guidedPractice: [
      {
        id: 'm06_t08_gp1',
        instruction: 'Rewrite the description using a concise compound adjective.',
        prompt: 'A hotel that has four stars.',
        modelAnswer: 'A four-star hotel.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm06_t08_ex1',
        type: 'sentence_correction',
        prompt: 'Fix the plural inside the compound: "We watched a three-hours documentary."',
        correctAnswer: 'We watched a three-hour documentary.',
        acceptableAnswers: ['We watched a three-hour documentary'],
        hint: 'Drop the -s from "hours" inside a pre-noun compound.',
        explanation: 'Number + measurement compounds before a noun always stay singular.',
      },
      {
        id: 'm06_t08_ex2',
        type: 'multiple_choice',
        prompt: 'Which option follows standard English hyphenation rules?',
        options: [
          'a widely-used textbook',
          'a ten-pages report',
          'a well-known researcher',
          'The researcher is well-knowns.',
        ],
        correctAnswer: 'a well-known researcher',
        hint: 'Avoid hyphens after -ly adverbs and avoid plural -s inside compounds.',
        explanation: '"Well-known" is hyphenated before the noun "researcher"; "-ly" adverbs like "widely" do not take hyphens.',
      },
      {
        id: 'm06_t08_ex3',
        type: 'fill_in_blank',
        prompt: 'Complete as one hyphenated compound: "A break lasting fifteen minutes is a ___-___ break."',
        correctAnswer: 'fifteen-minute',
        hint: 'Use singular "minute".',
        explanation: 'Use singular noun + hyphen before "break": "fifteen-minute".',
      },
    ],
    quiz: [
      {
        id: 'm06_t08_q1',
        question: 'Select the sentence with correct punctuation and form:',
        options: [
          'She gave a ten-minutes presentation.',
          'He lives in a newly-built apartment.',
          'They work in a fast-paced environment.',
          'That brand is very well-know.',
        ],
        correctIndex: 2,
        explanation: '"Fast-paced" correctly joins and hyphenates the compound before "environment".',
      },
      {
        id: 'm06_t08_q2',
        question: 'Which sentence correctly omits the hyphen after an -ly adverb?',
        options: [
          'It was a deeply-moving speech.',
          'It was a deeply moving speech.',
          'It was a deep-moving speech.',
          'It was a movingly-deep speech.',
        ],
        correctIndex: 1,
        explanation: 'Never place a hyphen after an adverb ending in -ly.',
      },
    ],
    summary:
      'Compound adjectives combine words before a noun with hyphens, drop plural -s in number compounds, and skip hyphens after -ly adverbs.',
  }),

  // 9. Degrees of Comparison (Positive, Comparative, Superlative)
  buildGrammarLesson({
    id: 'en_gram_m06_t09',
    title: 'Degrees of Comparison (Positive, Comparative, Superlative)',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 15,
    learningObjectives: [
      'Form positive, comparative (-er / more ... than), and superlative (the -est / the most ...) adjectives accurately.',
      'Master irregular comparisons (good/better/best, bad/worse/worst, far/farther/farthest).',
      'Avoid double comparatives like "more better" or "more faster".',
    ],
    introduction:
      'Comparing prices, cities, phones, or study progress ("cheaper", "more reliable", "the fastest route") is one of the most frequent skills in everyday English.',
    definition:
      'English adjectives have three degrees of comparison: Positive (base quality), Comparative (comparing two items), and Superlative (comparing three or more items to identify the highest or lowest degree).',
    detailedEnglishExplanation:
      'Choose endings based on syllable length: (1) One-syllable adjectives add -er / -est (tall -> taller -> the tallest; big -> bigger -> the biggest); (2) Two-syllable adjectives ending in -y change -y to -ier / -iest (happy -> happier -> the happiest); (3) Most other two-syllable and all 3+ syllable adjectives use "more / the most" or "less / the least" (useful -> more useful -> the most useful). Never combine "more" and "-er" together.',
    rulesAndStructures: [
      {
        ruleTitle: 'Short vs Long Adjective Rules',
        pattern: '1 syllable: adj + -er than / the adj + -est | 2+ syllables: more adj than / the most adj',
        explanation:
          'Two-syllable adjectives ending in -y ("busy, easy, friendly") normally take -ier / -iest.',
        examples: ['fast -> faster -> the fastest', 'easy -> easier -> the easiest', 'expensive -> more expensive -> the most expensive'],
      },
      {
        ruleTitle: 'Key Irregular Adjectives',
        pattern: 'good -> better -> best | bad -> worse -> worst | far -> farther/further -> farthest/furthest',
        explanation:
          'These common words never add -er/-est or "more/most".',
        examples: ['This route is better than yesterday’s.', 'That was the worst storm of the decade.'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Regular -er / more + than, the -est / the most, and good/bad irregulars.',
        explanation:
          'Use "than" after comparatives ("A is taller than B") and put "the" before superlatives ("the tallest building").',
        keyRules: [
          'Always include "the" before superlative adjectives ("the best", NOT "best" alone before a noun).',
          'Double the final consonant after a short single vowel ("big -> bigger", "hot -> hotter").',
        ],
        examples: ['My bag is heavier than yours.', 'This is the most comfortable chair here.'],
      },
      Intermediate: {
        focus: 'Equal comparisons ("as ... as"), modifiers ("much / far / a bit + comparative"), and "than me / than I am".',
        explanation:
          'Compare equal qualities using "as + positive adjective + as" ("as clear as"), and strengthen comparatives with "much" or "far" ("much faster", NOT "very faster").',
        keyRules: [
          'Never use "very" before a comparative—use "much", "far", or "a lot" ("much more helpful").',
          'Use "the + comparative, the + comparative" for linked change ("The earlier we leave, the better").',
        ],
        examples: [
          'The second version is far clearer than the first.',
          'This exercise isn’t as difficult as it looks.',
        ],
      },
      Advanced: {
        focus: 'Non-gradable adjectives, "farther vs further", and nuanced superlatives.',
        explanation:
          'Absolute/extreme adjectives ("unique", "dead", "freezing", "impossible") are normally not graded with "more/most". Use "farther" for physical distance and "further" for abstract addition ("further information").',
        keyRules: [
          'Avoid "very unique" or "more perfect" in careful formal prose—say "truly unique" or "even better".',
          'Notice "comparative + of the two" uses "the" ("She is the taller of the two sisters").',
        ],
        examples: [
          'Please contact us if you require any further details.',
          'Of the two proposals, the second is clearly the more practical.',
        ],
      },
    },
    examples: ['taller than', 'the fastest', 'more reliable', 'the most helpful', 'better', 'as clear as'],
    exampleSentences: [
      {
        english: 'Morning trains are usually quieter than evening trains.',
        sentenceType: 'affirmative',
        usageContext: 'Two-syllable -y comparative + than',
        highlightFocus: 'quieter than',
        whyCorrect: '"Quiet" takes -er + "than" cleanly to compare two times of day.',
      },
      {
        english: 'This new model is not as expensive as the previous one.',
        sentenceType: 'negative',
        usageContext: 'Negative equality comparison',
        highlightFocus: 'not as expensive as',
        whyCorrect: 'Uses base positive adjective inside "not as ... as".',
      },
      {
        english: 'Which is the busiest airport in your country?',
        sentenceType: 'interrogative',
        usageContext: 'Superlative question across 3+ items',
        highlightFocus: 'the busiest',
        whyCorrect: 'Changes -y to -iest with "the" for the top item in a country.',
      },
    ],
    comparisonTable: {
      columns: ['Degree', 'Short Adjective (fast / happy)', 'Long / Irregular (clear / good)'],
      rows: [
        ['Positive', 'fast / happy', 'important / good'],
        ['Comparative (2 items)', 'faster than / happier than', 'more important than / better than'],
        ['Superlative (3+ items)', 'the fastest / the happiest', 'the most important / the best'],
      ],
    },
    realLifeUsage: [
      'Comparing products, phone plans, routes, and restaurants.',
      'Evaluating options objectively in workplace recommendations.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Comparative (2 things) vs Superlative (3+ things)',
        differenceSummary:
          'Use comparative when comparing two items or sides; use superlative when picking one top/bottom item out of three or more.',
        contrastExampleA: 'Two options: "Between coffee and tea, coffee is stronger."',
        contrastExampleB: 'Three+ options: "Of all four drinks, espresso is the strongest."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'This laptop is more faster than my old one.',
        correct: 'This laptop is faster than my old one.',
        why: 'Never double up "more" and "-er" on the same adjective.',
      },
      {
        incorrect: 'It is very colder outside today.',
        correct: 'It is much colder outside today.',
        why: 'Use "much / far / a lot" (not "very") to intensify comparative adjectives.',
      },
    ],
    guidedPractice: [
      {
        id: 'm06_t09_gp1',
        instruction: 'Complete the sentence with the correct comparative or superlative form of "good".',
        prompt: 'Your second draft is ___ than your first, and the ending is the ___ part of all.',
        modelAnswer: 'Your second draft is better than your first, and the ending is the best part of all.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm06_t09_ex1',
        type: 'sentence_correction',
        prompt: 'Correct the error: "She is more taller than her younger brother."',
        correctAnswer: 'She is taller than her younger brother.',
        acceptableAnswers: ['She is taller than her younger brother'],
        hint: 'Remove "more" before "-er".',
        explanation: 'One-syllable adjectives take -er alone, never "more + -er".',
      },
      {
        id: 'm06_t09_ex2',
        type: 'fill_in_blank',
        prompt: 'Write the superlative of "friendly": "He is the ___ neighbor on our street."',
        correctAnswer: 'friendliest',
        acceptableAnswers: ['most friendly'],
        hint: 'Change -y to -iest (or use "most friendly").',
        explanation: 'Two-syllable -y adjectives typically form superlatives with -iest ("the friendliest").',
      },
      {
        id: 'm06_t09_ex3',
        type: 'multiple_choice',
        prompt: 'Choose the correct intensifier: "Learning in small daily steps is ___ more effective than cramming."',
        options: ['very', 'too', 'much', 'many'],
        correctAnswer: 'much',
        hint: 'Which word modifies comparative "more effective"?',
        explanation: 'Use "much" or "far" before comparatives, never "very".',
      },
    ],
    quiz: [
      {
        id: 'm06_t09_q1',
        question: 'Which sentence is completely accurate?',
        options: [
          'That was the most bad traffic jam this month.',
          'Mount Everest is higher than any other peak on Earth.',
          'This suitcase is more heavier than I expected.',
          'He runs as faster as his friend.',
        ],
        correctIndex: 1,
        explanation: '"Higher than" correctly uses a single comparative form; "most bad", "more heavier", and "as faster as" are incorrect.',
      },
      {
        id: 'm06_t09_q2',
        question: 'Select the right pair for "far" when asking for extra details:',
        options: [
          'farther information',
          'further information',
          'more far information',
          'farest information',
        ],
        correctIndex: 1,
        explanation: 'Use "further" for additional abstract things like information, help, or questions.',
      },
    ],
    summary:
      'Use -er/more + than for two-item comparisons, the -est/the most for three or more, and never mix "more" with "-er".',
  }),

  // 10. Order of Adjectives (OSASCOMP)
  buildGrammarLesson({
    id: 'en_gram_m06_t10',
    title: 'Order of Adjectives (OSASCOMP)',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Order multiple adjectives naturally before a noun using OSASCOMP (Opinion, Size, Age, Shape, Color, Origin, Material, Purpose).',
      'Distinguish cumulative adjectives (no commas) from coordinate adjectives (separated by commas).',
      'Keep sentences clear by avoiding overloading one noun with more than 2–3 adjectives.',
    ],
    introduction:
      'Why does "a lovely small old wooden box" sound completely natural, while "a wooden old small lovely box" sounds strange? Native speakers follow a predictable order.',
    definition:
      'Adjective order (OSASCOMP) is the standard sequence English uses when two or more descriptive adjectives appear before a single noun: Opinion, Size, Age, Shape, Color, Origin, Material, and Purpose.',
    detailedEnglishExplanation:
      'Determiners ("a, the, my, three") always come first. After them, subjective qualities come earliest ("lovely, useful" = Opinion) and objective permanent traits sit closest to the noun ("wooden, Pakistani, sleeping" = Origin, Material, Purpose). In practice, clear English rarely stacks more than two or three adjectives before a noun—if you have five details, move some into a phrase after the noun.',
    rulesAndStructures: [
      {
        ruleTitle: 'The OSASCOMP Sequence',
        pattern: 'Determiner -> Opinion -> Size -> Age -> Shape -> Color -> Origin -> Material -> Purpose + Noun',
        explanation:
          'Remember O-S-A-S-C-O-M-P: Opinion ("nice") -> Size ("large") -> Age ("old") -> Shape ("round") -> Color ("brown") -> Origin ("Italian") -> Material ("leather") -> Purpose ("travel" bag).',
        examples: ['a comfortable small new car', 'two shiny silver Japanese coins'],
      },
      {
        ruleTitle: 'Comma Rule: Coordinate vs Cumulative',
        pattern: 'Same category (Opinion + Opinion): comma ("a warm, friendly smile") | Different OSASCOMP categories: NO comma ("a small black bag")',
        explanation:
          'If you can put "and" between the adjectives and swap them smoothly, use a comma. Otherwise, omit the comma.',
        examples: ['a smart, confident speaker', 'a big red bus (no comma)'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Natural two-adjective pairs: Opinion + Color/Size, or Size + Color.',
        explanation:
          'Start with the most common rule: opinions ("nice, good, beautiful") go BEFORE facts like size and color ("a nice blue jacket", NOT "a blue nice jacket").',
        keyRules: [
          'Put Opinion before Size/Color ("a lovely big house", "an ugly green shirt").',
          'Put Size before Color ("a small black cat", NOT "a black small cat").',
        ],
        examples: ['She bought a cute little puppy.', 'He wore a clean white shirt.'],
      },
      Intermediate: {
        focus: 'Ordering 3 adjectives cleanly across OSASCOMP and applying coordinate commas.',
        explanation:
          'Practice full sequences like Size + Age + Origin or Opinion + Color + Material ("a sturdy brown leather belt"), and avoid placing commas between different OSASCOMP categories.',
        keyRules: [
          'Age goes before Color ("an old white cottage", NOT "a white old cottage").',
          'Material and Purpose sit right next to the noun ("a wooden dining table").',
        ],
        examples: [
          'They sat around a large round wooden table.',
          'My uncle drives a reliable old Japanese sedan.',
        ],
      },
      Advanced: {
        focus: 'Stylistic clarity: splitting heavy adjective stacks with "with" or relative clauses.',
        explanation:
          'Even when ordered via OSASCOMP, piling four or five adjectives before a noun ("an expensive large antique square French oak dining table") sounds unnatural. Skilled writers keep 2–3 adjectives before the noun and place extra details after it.',
        keyRules: [
          'Balance heavy noun phrases by moving traits into a post-modifier ("an antique French oak table with intricate square legs").',
          'Watch out for size vs age vs shape overlap: "big new rectangular box".',
        ],
        examples: [
          'She carried an elegant Italian leather handbag with brass clasps.',
          'It was a thoughtful, well-researched presentation.',
        ],
      },
    },
    examples: ['nice small room', 'old round table', 'black leather shoes', 'warm Italian bread', 'new running shoes', 'bright, cheerful voice'],
    exampleSentences: [
      {
        english: 'My grandmother keeps recipes in a small antique wooden box.',
        sentenceType: 'affirmative',
        usageContext: 'Size -> Age -> Material + Noun',
        highlightFocus: 'small antique wooden',
        whyCorrect: 'Follows Size ("small") -> Age ("antique") -> Material ("wooden") with no commas.',
      },
      {
        english: 'We did not buy that expensive red plastic suitcase.',
        sentenceType: 'negative',
        usageContext: 'Opinion -> Color -> Material + Noun',
        highlightFocus: 'expensive red plastic',
        whyCorrect: 'Follows Opinion -> Color -> Material smoothly.',
      },
      {
        english: 'Did you see my new blue running shoes by the stairs?',
        sentenceType: 'interrogative',
        usageContext: 'Age -> Color -> Purpose + Noun',
        highlightFocus: 'new blue running',
        whyCorrect: '"New" (Age) precedes "blue" (Color), and "running" (Purpose) sits closest to "shoes".',
      },
    ],
    realLifeUsage: [
      'Shopping online, describing lost items at an airport, and writing product descriptions.',
      'Polishing descriptive paragraphs so English phrasing sounds natural.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'OSASCOMP vs Coordinate Adjectives',
        differenceSummary:
          'Cumulative adjectives follow fixed OSASCOMP order with NO commas; coordinate adjectives share the same level (e.g., two opinions) and take a comma.',
        contrastExampleA: 'Cumulative (no comma): "a quiet old stone cottage"',
        contrastExampleB: 'Coordinate (comma): "a quiet, peaceful cottage"',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'She wore a silk beautiful red dress.',
        correct: 'She wore a beautiful red silk dress.',
        why: 'Opinion ("beautiful") comes first, then Color ("red"), then Material ("silk").',
      },
      {
        incorrect: 'He bought a green, small, plastic bottle.',
        correct: 'He bought a small green plastic bottle.',
        why: 'Size comes before Color, and cumulative OSASCOMP adjectives do not take commas.',
      },
    ],
    guidedPractice: [
      {
        id: 'm06_t10_gp1',
        instruction: 'Reorder the adjectives naturally before the noun.',
        prompt: 'a (wooden / lovely / round / old) coffee table',
        modelAnswer: 'a lovely old round wooden coffee table',
      },
    ],
    interactiveExercises: [
      {
        id: 'm06_t10_ex1',
        type: 'reorder_words',
        prompt: 'Put the words in natural order: "cotton / a / white / comfortable / shirt"',
        correctAnswer: 'a comfortable white cotton shirt',
        acceptableAnswers: ['a comfortable white cotton shirt.'],
        hint: 'Determiner + Opinion + Color + Material + Noun.',
        explanation: 'Opinion ("comfortable") -> Color ("white") -> Material ("cotton") -> Noun ("shirt").',
      },
      {
        id: 'm06_t10_ex2',
        type: 'multiple_choice',
        prompt: 'Which noun phrase follows natural English adjective order?',
        options: [
          'two French large old paintings',
          'two large old French paintings',
          'two old French large paintings',
          'two large French old paintings',
        ],
        correctAnswer: 'two large old French paintings',
        hint: 'Size -> Age -> Origin.',
        explanation: 'Size ("large") -> Age ("old") -> Origin ("French") matches OSASCOMP.',
      },
      {
        id: 'm06_t10_ex3',
        type: 'sentence_correction',
        prompt: 'Fix the punctuation/order: "They adopted a brown cute little dog."',
        correctAnswer: 'They adopted a cute little brown dog.',
        acceptableAnswers: ['They adopted a cute little brown dog'],
        hint: 'Opinion comes before Size, and Size comes before Color.',
        explanation: 'Opinion ("cute") -> Size ("little") -> Color ("brown") -> Noun ("dog").',
      },
    ],
    quiz: [
      {
        id: 'm06_t10_q1',
        question: 'In OSASCOMP order, which adjective type sits closest to the noun?',
        options: ['Opinion', 'Size', 'Purpose', 'Age'],
        correctIndex: 2,
        explanation: 'Purpose (like "sleeping" in "sleeping bag" or "dining" in "dining table") sits directly before the noun.',
      },
      {
        id: 'm06_t10_q2',
        question: 'Choose the sentence punctuated and ordered properly:',
        options: [
          'She gave a clear, well-organized, speech.',
          'He lives in a brick, red, big house.',
          'We ordered fresh Italian vegetable soup.',
          'I lost my leather black new wallet.',
        ],
        correctIndex: 2,
        explanation: '"Fresh Italian vegetable soup" orders Quality/Opinion -> Origin -> Material/Type cleanly without extra commas.',
      },
    ],
    summary:
      'OSASCOMP orders adjectives from Opinion, Size, Age, Shape, Color, Origin, Material, to Purpose closest to the noun.',
  }),

  // 11. Participle Adjectives (-ing vs -ed)
  buildGrammarLesson({
    id: 'en_gram_m06_t11',
    title: 'Participle Adjectives (-ing vs -ed)',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Distinguish -ing adjectives (describing the cause/source of a feeling) from -ed adjectives (describing how someone feels).',
      'Use common pairs accurately (boring/bored, interesting/interested, tiring/tired, confusing/confused).',
      'Avoid embarrassing personal mistakes like saying "I am boring" instead of "I am bored".',
    ],
    introduction:
      'Saying "I am boring" means you make other people sleepy, while "I am bored" means you have nothing to do! Mastering -ing vs -ed adjectives prevents one of the biggest ESL traps.',
    definition:
      'Participle adjectives are verb forms ending in -ing (present participle, active/causing) or -ed/-en (past participle, passive/experiencing) used to describe nouns.',
    detailedEnglishExplanation:
      'Think of cause vs feeling: an -ing adjective describes the PERSON, THING, or SITUATION that causes an emotion ("a confusing map", "an exciting match", "a tiring shift"). An -ed adjective describes the PERSON (or animal) who experiences that emotion ("I felt confused", "The children are excited", "She looks tired"). Notice that people CAN take -ing when they are the cause ("Our instructor is encouraging and fascinating").',
    rulesAndStructures: [
      {
        ruleTitle: 'Cause (-ing) vs Experiencer (-ed)',
        pattern: '-ing = causes the feeling (active) | -ed = receives/feels the emotion (passive)',
        explanation:
          'Ask yourself: is the noun causing the feeling, or feeling it inside?',
        examples: ['The lecture was tiring -> The students were tired.', 'The news is surprising -> We are surprised.'],
      },
      {
        ruleTitle: 'Common Preposition Pairings with -ed',
        pattern: 'interested in | excited about | bored with / by | worried about | amazed at / by',
        explanation:
          'Many -ed emotion adjectives pair with specific prepositions (covered further in Module 08).',
        examples: ['She is interested in design.', 'Are you satisfied with the result?'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Core daily pairs: bored/boring, tired/tiring, excited/exciting, interested/interesting.',
        explanation:
          'Remember: things and events usually end in -ing ("The movie is boring"); your own feelings end in -ed ("I am bored").',
        keyRules: [
          'Use -ed for how YOU feel ("I feel tired", "She was surprised").',
          'Use -ing for the movie, book, job, or trip ("an interesting trip").',
        ],
        examples: ['The long bus ride was tiring.', 'Everyone felt excited before the trip.'],
      },
      Intermediate: {
        focus: 'Recognizing when PEOPLE take -ing ("a motivating coach") and broader pairs (frustrating/frustrated, embarrassing/embarrassed).',
        explanation:
          'Do not treat "-ing = things, -ed = people" as an unbreakable rule! A person who makes others feel amazed is "an amazing musician", whereas the audience is "amazed".',
        keyRules: [
          'Ask "Cause or Feeling?" rather than "Thing or Person?".',
          'Watch out for irregular past-participle adjectives like "broken", "spoken", "written", and "frozen".',
        ],
        examples: [
          'Mr. Tariq is a very encouraging mentor.',
          'The audience felt deeply moved by his speech.',
        ],
      },
      Advanced: {
        focus: 'Reduced-clause feel of participle adjectives and subtle lexical exceptions (delighted/delightful, impressed/impressive).',
        explanation:
          'Not every -ing/-ed pair is symmetric: "impressive" pairs with "impressed", "scary" pairs with "scared", and "delightful" pairs with "delighted". Also, participle adjectives can appear before nouns ("the fallen leaves", "a rising trend") or in reduced descriptions.',
        keyRules: [
          'Check paired forms carefully: scared / scary (not "scaring"), stressed / stressful (not "stressing").',
          'Use compound participle adjectives concisely ("a fast-moving industry", "a well-established firm").',
        ],
        examples: [
          'Facing a stressful deadline, the team stayed remarkably focused.',
          'Rising energy costs affected small manufacturing firms.',
        ],
      },
    },
    examples: ['interesting / interested', 'confusing / confused', 'tiring / tired', 'amazing / amazed', 'worrying / worried', 'broken'],
    exampleSentences: [
      {
        english: 'The final puzzle was so confusing that even the teacher paused.',
        sentenceType: 'affirmative',
        usageContext: '-ing adjective describing the cause',
        highlightFocus: 'confusing',
        whyCorrect: 'The puzzle caused confusion, so it takes -ing.',
      },
      {
        english: 'I was not disappointed by the short delay; the lounge was relaxing.',
        sentenceType: 'negative',
        usageContext: '-ed (feeling) + -ing (cause) in one sentence',
        highlightFocus: 'disappointed ... relaxing',
        whyCorrect: 'Speaker’s feeling = "disappointed"; lounge’s effect = "relaxing".',
      },
      {
        english: 'Are you satisfied with your current study schedule?',
        sentenceType: 'interrogative',
        usageContext: '-ed adjective in a question',
        highlightFocus: 'satisfied',
        whyCorrect: 'Asks about the listener’s internal feeling.',
      },
    ],
    comparisonTable: {
      columns: ['Verb Root', 'Cause / Source (-ing)', 'Feeling / Result (-ed)'],
      rows: [
        ['bore', 'The speech was boring.', 'The listeners felt bored.'],
        ['confuse', 'Those road signs are confusing.', 'Drivers looked confused.'],
        ['amaze', 'She is an amazing speaker.', 'We were amazed by her clarity.'],
      ],
    },
    realLifeUsage: [
      'Sharing honest feelings about classes, jobs, movies, and trips.',
      'Writing natural product and book reviews ("a captivating story", "thrilled readers").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Participle Adjective vs Continuous / Passive Verb (Module 05)',
        differenceSummary:
          'Participle adjectives describe a state or quality (and can take "very"); continuous/passive verbs express actions happening or done by someone.',
        contrastExampleA: 'Adjective: "The instructions were very confusing." (can use "very")',
        contrastExampleB: 'Continuous Verb: "He is confusing the two dates." (action on an object)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'I am very boring in this rainy weather.',
        correct: 'I am very bored in this rainy weather.',
        why: 'Use -ed ("bored") for your own feeling; "boring" means you bore others.',
      },
      {
        incorrect: 'That was a very interested documentary.',
        correct: 'That was a very interesting documentary.',
        why: 'A documentary causes interest—it cannot feel emotions itself.',
      },
    ],
    guidedPractice: [
      {
        id: 'm06_t11_gp1',
        instruction: 'Choose the right form (-ing or -ed) for both blanks.',
        prompt: 'After a (tire) ___ shift, the nurses felt completely (exhaust) ___.',
        modelAnswer: 'After a tiring shift, the nurses felt completely exhausted.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm06_t11_ex1',
        type: 'fill_in_blank',
        prompt: 'Use "amazing" or "amazed": "Everyone was ___ by how fast she learned English."',
        correctAnswer: 'amazed',
        hint: 'Describes how the people felt.',
        explanation: '"Amazed" describes the people experiencing the surprise.',
      },
      {
        id: 'm06_t11_ex2',
        type: 'sentence_correction',
        prompt: 'Correct the error: "The directions on the website were really confused."',
        correctAnswer: 'The directions on the website were really confusing.',
        acceptableAnswers: ['The directions on the website were really confusing'],
        hint: 'Directions cause confusion; they do not feel confused.',
        explanation: 'Use -ing ("confusing") for the thing that causes confusion.',
      },
      {
        id: 'm06_t11_ex3',
        type: 'multiple_choice',
        prompt: 'Which sentence correctly uses an -ing adjective for a person?',
        options: [
          'Our new manager is very inspiring; everyone enjoys working with her.',
          'Our new manager is very inspired when she motivates everyone.',
          'The audience was very inspiring by her speech.',
          'The students felt very motivating after class.',
        ],
        correctAnswer: 'Our new manager is very inspiring; everyone enjoys working with her.',
        hint: 'Look for the person who CAUSES inspiration in others.',
        explanation: 'People take -ing when they are the source of the feeling for others.',
      },
    ],
    quiz: [
      {
        id: 'm06_t11_q1',
        question: 'Select the right pair: "The flight delay was ___, so the passengers grew ___."',
        options: [
          'frustrated / frustrating',
          'frustrating / frustrated',
          'frustrate / frustrating',
          'frustrating / frustrate',
        ],
        correctIndex: 1,
        explanation: 'The delay caused frustration (-ing), and the passengers felt it (-ed).',
      },
      {
        id: 'm06_t11_q2',
        question: 'Which sentence is INCORRECT?',
        options: [
          'He looked worried about the exam.',
          'What a terrifying storm that was!',
          'She was exciting to visit London for the first time.',
          'I repaired the broken handle.',
        ],
        correctIndex: 2,
        explanation: 'She felt the emotion, so it must be "excited to visit London", not "exciting".',
      },
    ],
    summary:
      'Use -ing participle adjectives for what causes a feeling and -ed for who experiences that feeling.',
  }),

  // 12. Adjectives vs Adverbs
  buildGrammarLesson({
    id: 'en_gram_m06_t12',
    title: 'Adjectives vs Adverbs',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Distinguish adjectives (modifying nouns/pronouns and following linking verbs) from adverbs (modifying verbs, adjectives, and other adverbs).',
      'Resolve the classic "good vs well" and "fast/hard/late" flat-adverb pairs.',
      'Choose accurately after sensory verbs like look, feel, smell, taste, and sound.',
    ],
    introduction:
      'Should you say "She drives careful" or "She drives carefully"? Should you say "I feel good" or "I feel well"? Knowing what word is being modified gives you the answer every time.',
    definition:
      'Adjectives describe nouns or pronouns (answering "What kind?"), while adverbs modify verbs, adjectives, or other adverbs (answering "How? When? Where? To what extent?").',
    detailedEnglishExplanation:
      'To choose between an adjective and an adverb, check what the word describes: (1) If it describes a person or thing (including after linking verbs like be, seem, look, feel, smell, taste, sound), use an ADJECTIVE ("a quick reply", "You sound tired"). (2) If it describes an ACTION verb ("speaks clearly"), an adjective ("extremely hot"), or another adverb ("very quickly"), use an ADVERB. Be careful with irregular pairs: "good" (adj) vs "well" (adv), and words like "fast, hard, early, late" that look the same as both adjective and adverb.',
    rulesAndStructures: [
      {
        ruleTitle: 'Target Check Rule',
        pattern: 'Modifies Noun / After Linking Verb -> Adjective | Modifies Action Verb / Adjective / Adverb -> Adverb',
        explanation:
          'Check the verb type: linking verbs connect to an adjective; action verbs take an adverb.',
        examples: ['Action: "He tasted the soup carefully."', 'Linking: "The soup tasted delicious."'],
      },
      {
        ruleTitle: 'Good vs Well & Same-Form Words',
        pattern: 'good (adj) <-> well (adv, or adj meaning healthy) | fast / hard / late (same form for adj & adv)',
        explanation:
          '"Hardly" and "lately" are completely different words meaning "almost not" and "recently"—NOT the adverbs of hard/late.',
        examples: ['She is a good speaker -> She speaks well.', 'He works hard (NOT works hardly).'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Adding -ly to describe actions ("walk slowly", "speak clearly") and avoiding "speaks good".',
        explanation:
          'Describe nouns with adjectives ("a careful driver") and describe actions with -ly adverbs ("drives carefully"). Use "well" instead of "good" for how someone performs an action.',
        keyRules: [
          'Say "You speak English well" (NOT "speak English good").',
          'Say "a fast train" AND "runs fast" (never write "fastly").',
        ],
        examples: ['Please write your name clearly.', 'That was a quick answer, and she answered quickly.'],
      },
      Intermediate: {
        focus: 'Sensory verbs (feel/look/smell/taste/sound) and tricky pairs (hard vs hardly, late vs lately).',
        explanation:
          'When "feel", "look", or "taste" describes a state/impression, pair it with an adjective ("Your idea sounds reasonable"). When it describes a physical action someone performs, use an adverb ("She looked carefully at the map").',
        keyRules: [
          '"Well" can also be an adjective meaning "in good health" ("I don’t feel well today").',
          '"Hard" = with high effort; "hardly" = almost not ("I could hardly hear him").',
        ],
        examples: [
          'The team worked hard and finished on schedule.',
          'The cake looks amazing—I can hardly wait to taste it!',
        ],
      },
      Advanced: {
        focus: 'Informal flat adverbs in speech vs standard -ly adverbs in formal writing, plus sentence adverbs.',
        explanation:
          'Casual idioms sometimes preserve flat adjectives ("Drive safe", "Think different", "Play fair"), whereas formal academic and professional prose strongly prefers standard -ly adverbs ("proceed cautiously", "speak plainly").',
        keyRules: [
          'In formal writing, maintain standard -ly adverbs ("perform reliably", "respond promptly").',
          'Recognize "-ly" words that are still ADJECTIVES, not adverbs ("friendly, lovely, lonely, silly, elderly").',
        ],
        examples: [
          'Despite initial doubts, the new system functioned remarkably well.',
          'She greeted every guest in a friendly manner (NOT "spoke friendlily").',
        ],
      },
    },
    examples: ['careful / carefully', 'good / well', 'quick / quickly', 'hard (adj & adv)', 'fast (adj & adv)', 'friendly (adj)'],
    exampleSentences: [
      {
        english: 'Omar is a fluent speaker, and he explains complex ideas clearly.',
        sentenceType: 'affirmative',
        usageContext: 'Adjective before noun + adverb after action verb',
        highlightFocus: 'fluent (adj) ... clearly (adv)',
        whyCorrect: '"Fluent" modifies noun "speaker"; "clearly" modifies action verb "explains".',
      },
      {
        english: 'He did not perform well because he had hardly slept.',
        sentenceType: 'negative',
        usageContext: 'Irregular adverb "well" + negative adverb "hardly"',
        highlightFocus: 'well ... hardly',
        whyCorrect: '"Well" modifies action verb "perform"; "hardly" means almost not.',
      },
      {
        english: 'Does this jacket look too tight, or does it fit comfortably?',
        sentenceType: 'interrogative',
        usageContext: 'Linking verb + adjective vs action verb + adverb',
        highlightFocus: 'tight (adj) ... comfortably (adv)',
        whyCorrect: '"Look" links to adjective "tight", while "fit" takes manner adverb "comfortably".',
      },
    ],
    comparisonTable: {
      columns: ['Word Pair', 'Adjective (Modifies Noun / Linking Verb)', 'Adverb (Modifies Verb / Adjective)'],
      rows: [
        ['good / well', 'She wrote a good summary.', 'She summarized the meeting well.'],
        ['careful / carefully', 'Be careful on the wet stairs.', 'Walk carefully down the stairs.'],
        ['fast / hard', 'It was a hard test / fast train.', 'She studied hard / ran fast.'],
      ],
    },
    realLifeUsage: [
      'Evaluating performance politely ("You handled that very well", "clear and well explained").',
      'Avoiding common spoken errors in interviews and business emails.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: '-ly Adjectives vs -ly Adverbs',
        differenceSummary:
          'Not every word ending in -ly is an adverb! Words like "friendly, lovely, lonely, lively, silly" are adjectives formed from nouns.',
        contrastExampleA: 'Adjective: "Our neighbors are very friendly."',
        contrastExampleB: 'Adverbial phrase: "They welcomed us in a friendly way."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'She speaks English very good.',
        correct: 'She speaks English very well.',
        why: '"Speaks" is an action verb, so use the adverb "well" instead of adjective "good".',
      },
      {
        incorrect: 'The train moves very fastly.',
        correct: 'The train moves very fast.',
        why: '"Fastly" is not a standard English word; "fast" serves as both adjective and adverb.',
      },
    ],
    guidedPractice: [
      {
        id: 'm06_t12_gp1',
        instruction: 'Select the correct word (adjective or adverb) for each sentence.',
        prompt: '1) The soup smells (delicious / deliciously). 2) He drove (slow / slowly) in the fog.',
        modelAnswer: '1) delicious (linking verb)  2) slowly (action verb)',
      },
    ],
    interactiveExercises: [
      {
        id: 'm06_t12_ex1',
        type: 'fill_in_blank',
        prompt: 'Type "good" or "well": "Did the team play ___ in the second half?"',
        correctAnswer: 'well',
        hint: '"Play" is an action verb.',
        explanation: 'Modify the action verb "play" with the adverb "well".',
      },
      {
        id: 'm06_t12_ex2',
        type: 'sentence_correction',
        prompt: 'Correct the error: "Please check your answers careful before submitting."',
        correctAnswer: 'Please check your answers carefully before submitting.',
        acceptableAnswers: ['Please check your answers carefully before submitting'],
        hint: 'Describe HOW to check using an adverb.',
        explanation: 'Modify the action verb "check" with the adverb "carefully".',
      },
      {
        id: 'm06_t12_ex3',
        type: 'multiple_choice',
        prompt: 'Which sentence uses an -ly word correctly?',
        options: [
          'He works hardly every single weekend.',
          'She smiled friendlyly at the guests.',
          'The coach greeted everyone warmly.',
          'That singer has a sweetly voice.',
        ],
        correctAnswer: 'The coach greeted everyone warmly.',
        hint: 'Notice which verb is an action verb taking a true manner adverb.',
        explanation: '"Warmly" modifies action verb "greeted". ("Hardly" means almost none; "friendly" is an adjective; "voice" needs adjective "sweet".)',
      },
    ],
    quiz: [
      {
        id: 'm06_t12_q1',
        question: 'Choose the right completion: "Your explanation sounds ___, and you delivered it ___."',
        options: [
          'clear / clear',
          'clearly / clearly',
          'clear / clearly',
          'clearly / clear',
        ],
        correctIndex: 2,
        explanation: '"Sounds" is a linking verb (adjective "clear"); "delivered" is an action verb (adverb "clearly").',
      },
      {
        id: 'm06_t12_q2',
        question: 'Which sentence is grammatically INCORRECT?',
        options: [
          'The runner sprinted fast toward the finish line.',
          'She has been arriving late lately.',
          'I felt badly about missing your call.',
          'The coffee tastes bitter without sugar.',
        ],
        correctIndex: 2,
        explanation: 'After linking verb "felt", standard grammar uses the adjective "bad" ("I felt bad about missing your call").',
      },
    ],
    summary:
      'Use adjectives for nouns and linking verbs, and adverbs for action verbs, adjectives, and other adverbs—watch out for good/well and fast/hard.',
  }),

  // 13. Common Mistakes with Adjectives
  buildGrammarLesson({
    id: 'en_gram_m06_t13',
    title: 'Common Mistakes with Adjectives',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Eliminate plural -s on adjectives and double comparatives/superlatives.',
      'Fix frequent confusions: -ing vs -ed, fun vs funny, older vs elder, fewer vs less.',
      'Place "enough", "very", and "too" accurately around adjectives.',
    ],
    introduction:
      'Even intermediate English learners slip on a handful of recurring adjective traps—pluralizing adjectives, doubling comparatives, or mixing up "fun" and "funny". Let’s clean them all up.',
    definition:
      'Common adjective errors involve morphology (adding plural -s or double comparatives), word choice (fun vs funny, less vs fewer, -ing vs -ed), and placement ("enough" before vs after adjectives).',
    detailedEnglishExplanation:
      'Review these high-impact fixes: (1) Never pluralize adjectives ("good ideas", NOT "goods ideas"). (2) Never double comparatives ("easier", NOT "more easier"). (3) Place "enough" AFTER adjectives ("strong enough", NOT "enough strong")—unlike nouns ("enough strength"). (4) Distinguish "fun" (enjoyable) from "funny" (makes you laugh), "fewer" (countable plural) from "less" (uncountable), and "older" (comparison with "than") from "elder" (family order only before a noun, never with "than").',
    rulesAndStructures: [
      {
        ruleTitle: 'Adjective + Enough Placement',
        pattern: 'Adjective + enough (+ to + V1) | vs | enough + Noun',
        explanation:
          'Remember: "big enough" (adjective first), "enough room" (noun second).',
        examples: ['Is the suitcase light enough to carry?', 'Do we have enough space?'],
      },
      {
        ruleTitle: 'High-Frequency Confusing Pairs',
        pattern: 'fun (enjoyable) vs funny (humorous) | fewer (countable) vs less (uncountable) | older (general + than) vs elder (family rank only)',
        explanation:
          'Check both meaning and countability before picking the adjective.',
        examples: ['That board game was fun. (enjoyable)', 'His joke was funny. (humorous)', 'fewer errors / less noise'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Zero plural -s, placing adjectives before nouns, and avoiding "more better".',
        explanation:
          'Always keep English adjectives in base singular form before nouns and never combine "more/most" with "-er/-est".',
        keyRules: [
          'Say "different countries" (NOT "differents countries").',
          'Say "better than" (NOT "more better than").',
        ],
        examples: ['We met two helpful guides.', 'Today’s weather is much better than yesterday’s.'],
      },
      Intermediate: {
        focus: 'Placement of "enough/too/very", "fun vs funny", and "fewer vs less".',
        explanation:
          'Watch out for "too" vs "very": "very" means a high degree (positive or neutral), while "too" means excessive / causes a problem ("too hot to drink").',
        keyRules: [
          'Place "enough" AFTER an adjective ("warm enough", NOT "enough warm").',
          'Use "fewer" with plural countable nouns ("fewer emails") and "less" with uncountable nouns ("less stress").',
        ],
        examples: [
          'The classroom wasn’t quiet enough for the listening test.',
          'Our new schedule creates fewer conflicts and less stress.',
        ],
      },
      Advanced: {
        focus: 'Dangling/misplaced modifiers, "elder than" error, and gradability traps.',
        explanation:
          'In formal English, never write "He is elder than me"—use "older than me", reserving "elder" for attributive family roles ("my elder sister"). Also avoid stacking redundant intensifiers on extreme adjectives ("very exhausted" -> "completely exhausted").',
        keyRules: [
          'Use "totally / completely / absolutely" with extreme adjectives ("absolutely freezing", NOT "very freezing").',
          'Never follow "elder" with "than".',
        ],
        examples: [
          'My elder brother is three years older than I am.',
          'After the hike, everyone was completely exhausted.',
        ],
      },
    },
    examples: ['warm enough', 'fewer mistakes', 'less noise', 'much better', 'older than', 'completely exhausted'],
    exampleSentences: [
      {
        english: 'Is your internet connection fast enough for a video call?',
        sentenceType: 'interrogative',
        usageContext: 'Correct "adjective + enough" placement',
        highlightFocus: 'fast enough',
        whyCorrect: '"Enough" follows the adjective "fast" rather than preceding it.',
      },
      {
        english: 'This semester we have fewer assignments and less homework on weekends.',
        sentenceType: 'affirmative',
        usageContext: 'Countable "fewer" vs uncountable "less"',
        highlightFocus: 'fewer assignments ... less homework',
        whyCorrect: '"Assignments" is countable plural; "homework" is uncountable.',
      },
      {
        english: 'The tour was not boring at all; in fact, it was really fun.',
        sentenceType: 'negative',
        usageContext: 'Accurate "-ing" adjective and "fun" (enjoyable)',
        highlightFocus: 'boring ... fun',
        whyCorrect: 'Uses -ing for the tour’s quality and "fun" for an enjoyable experience.',
      },
    ],
    comparisonTable: {
      columns: ['Frequent Mistake', 'Corrected Form', 'Core Grammar Reason'],
      rows: [
        ['enough tall to reach', 'tall enough to reach', '"Enough" follows adjectives and precedes nouns.'],
        ['more easier / most best', 'easier / best', 'Never combine more/most with -er/-est or irregular forms.'],
        ['less people / elder than me', 'fewer people / older than me', 'Use "fewer" for countable plurals; use "older" before "than".'],
      ],
    },
    realLifeUsage: [
      'Self-editing emails, IELTS/workplace reports, and spoken sentences quickly.',
      'Giving natural compliments ("You look well", "That workshop was really fun").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Very vs Too',
        differenceSummary:
          '"Very" simply raises intensity ("very big" = neutral/good); "too" means more than needed or wanted, causing a problem ("too big to fit").',
        contrastExampleA: '"The soup is very hot, just how I like it." (good)',
        contrastExampleB: '"The soup is too hot to eat right now." (problem)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'This bag isn’t enough strong for heavy books.',
        correct: 'This bag isn’t strong enough for heavy books.',
        why: 'Put "enough" AFTER adjectives and adverbs ("strong enough").',
      },
      {
        incorrect: 'She is very happy because the party was very funny.',
        correct: 'She is very happy because the party was really fun.',
        why: 'Use "fun" for enjoyable events; "funny" specifically means comical / makes you laugh.',
      },
    ],
    guidedPractice: [
      {
        id: 'm06_t13_gp1',
        instruction: 'Find and fix both adjective errors in this sentence.',
        prompt: 'My elder cousin is more taller than me, and he wears differents hats.',
        modelAnswer: 'My elder cousin is taller than I am (or taller than me), and he wears different hats.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm06_t13_ex1',
        type: 'sentence_correction',
        prompt: 'Fix the word order: "Are these shoes enough comfortable for a long walk?"',
        correctAnswer: 'Are these shoes comfortable enough for a long walk?',
        acceptableAnswers: ['Are these shoes comfortable enough for a long walk'],
        hint: 'Move "enough" after the adjective.',
        explanation: '"Enough" always follows the adjective it modifies.',
      },
      {
        id: 'm06_t13_ex2',
        type: 'fill_in_blank',
        prompt: 'Choose "fewer" or "less": "We received ___ complaints this month than last month."',
        correctAnswer: 'fewer',
        hint: '"Complaints" is a countable plural noun.',
        explanation: 'Use "fewer" with countable plural nouns and "less" with uncountable nouns.',
      },
      {
        id: 'm06_t13_ex3',
        type: 'multiple_choice',
        prompt: 'Which sentence has ZERO adjective errors?',
        options: [
          'This exercise is very exhausted.',
          'He is my older brother, and he is elder than Sara.',
          'The train was too crowded to board comfortably.',
          'She has goods ideas for the project.',
        ],
        correctAnswer: 'The train was too crowded to board comfortably.',
        hint: 'Watch out for "exhausted" vs "exhausting", "elder than", and pluralized adjectives.',
        explanation: '"Too crowded to board" uses "too + adjective + to-infinitive" accurately.',
      },
    ],
    quiz: [
      {
        id: 'm06_t13_q1',
        question: 'Which intensifier fits best with extreme adjective "freezing"? "Take a coat—it is ___ freezing outside!"',
        options: ['very', 'absolutely', 'too much', 'many'],
        correctIndex: 1,
        explanation: 'Extreme/non-gradable adjectives like "freezing" or "exhausted" pair with "absolutely" or "completely", not "very".',
      },
      {
        id: 'm06_t13_q2',
        question: 'Select the grammatically sound sentence:',
        options: [
          'The weather is getting more worse every hour.',
          'We need a bigger room; this one isn’t enough spacious.',
          'There was less traffic today, so we arrived earlier.',
          'I feel very boring during long flights.',
        ],
        correctIndex: 2,
        explanation: '"Less traffic" pairs "less" with uncountable "traffic", and "earlier" avoids double comparatives.',
      },
    ],
    summary:
      'Keep adjectives singular, avoid double comparatives, place "enough" after adjectives, and check fewer/less, fun/funny, and -ing/-ed pairs.',
  }),
];
