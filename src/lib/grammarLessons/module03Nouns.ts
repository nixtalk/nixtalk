import { AcademyLessonContentSchema } from '../../types/englishAcademy';
import { buildGrammarLesson } from './lessonBuilder';

export const MODULE_03_LESSONS: AcademyLessonContentSchema[] = [
  // 1. Common Nouns
  buildGrammarLesson({
    id: 'en_gram_m03_t01',
    title: 'Common Nouns',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 12,
    learningObjectives: [
      'Define common nouns as general names for people, places, things, and concepts.',
      'Pair singular countable common nouns with determiners (a, an, the, my).',
      'Distinguish common nouns (lowercase) from specific proper nouns (capitalized).',
    ],
    introduction:
      'Every time you say "city", "student", "phone", or "river", you are using a common noun—a general label shared by every member of that group.',
    definition:
      'A common noun is a general, non-specific name for a person, place, object, animal, or idea, written in lowercase unless it starts a sentence.',
    detailedEnglishExplanation:
      'Common nouns refer to categories rather than one unique individual ("a doctor" instead of "Dr. Tariq", "a mountain" instead of "Mount Everest"). A key English rule: singular countable common nouns almost never stand bare inside a sentence—they need a determiner such as "a/an", "the", "my", or "this" ("She bought a laptop", not "She bought laptop").',
    rulesAndStructures: [
      {
        ruleTitle: 'Lowercase Inside Sentences',
        pattern: 'Sentence start = Capital | Inside sentence = lowercase',
        explanation:
          'Common nouns only take a capital letter if they are the very first word of a sentence or part of an official title.',
        examples: ['Libraries stay quiet.', 'I visited the neighborhood library yesterday.'],
      },
      {
        ruleTitle: 'Determiner Requirement (Singular Countable)',
        pattern: '(a / an / the / my / this) + singular common noun',
        explanation:
          'Never leave a singular countable common noun naked in standard English clauses.',
        examples: ['Wrong: "I need pen."', 'Right: "I need a pen / my pen."'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Recognizing everyday general nouns and using a/an/the before them.',
        explanation:
          'Think of common nouns as labels anyone can share: teacher, school, cup, bus.',
        keyRules: [
          'Keep common nouns lowercase in the middle of a sentence.',
          'Add "a", "an", or "the" before one countable common noun.',
        ],
        examples: ['A cat slept on the sofa.', 'My brother works in a clinic.'],
      },
      Intermediate: {
        focus: 'Same word shifting from common noun to proper name depending on context.',
        explanation:
          'Words like "river", "college", "mother", and "east" stay lowercase as common nouns, but capitalize when part of a specific name or direct title.',
        keyRules: [
          'Common: "my mother", "a state university" | Proper: "Mother, come look!", "Harvard University".',
          'Use plural common nouns without articles for general statements ("Dogs are loyal").',
        ],
        examples: [
          'Our university offers evening workshops.',
          'Students learn faster when examples feel practical.',
        ],
      },
      Advanced: {
        focus: 'Generic reference patterns (plural vs singular "the/a" with common nouns).',
        explanation:
          'Academic prose uses plural common nouns ("Researchers agree") or formal generic "the" ("The smartphone has reshaped daily habits") cleanly.',
        keyRules: [
          'Choose plural common nouns for broad generalizations.',
          'Avoid accidental capitalization of common nouns in formal essays (e.g., "democracy", "management").',
        ],
        examples: [
          'Managers rely on clear feedback from team members.',
          'The compass transformed long-distance navigation.',
        ],
      },
    },
    examples: ['teacher', 'city', 'hospital', 'bicycle', 'evening', 'language'],
    exampleSentences: [
      {
        english: 'A friendly neighbor brought fresh fruit to our house.',
        sentenceType: 'affirmative',
        usageContext: 'Singular common nouns with determiners ("A", "our")',
        highlightFocus: 'neighbor, fruit, house',
        whyCorrect: 'Common nouns stay lowercase and countable ones ("neighbor", "house") take determiners.',
      },
      {
        english: 'That small cafe does not sell hot meals after nine.',
        sentenceType: 'negative',
        usageContext: 'Common nouns in singular and plural form',
        highlightFocus: 'cafe, meals',
        whyCorrect: '"Cafe" takes "That" and "meals" stands cleanly as a plural common noun.',
      },
      {
        english: 'Did you leave your umbrella on the bus?',
        sentenceType: 'interrogative',
        usageContext: 'Question with everyday common nouns',
        highlightFocus: 'umbrella, bus',
        whyCorrect: 'Both nouns take determiners ("your", "the") and remain lowercase.',
      },
    ],
    realLifeUsage: [
      'Describing places and jobs generally without naming a specific company or person.',
      'Writing clean sentences without dropping "a/the" before singular objects.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Common Noun vs Proper Noun (Topic 02)',
        differenceSummary:
          'A common noun names a general class (city, month, woman); a proper noun names one specific member (Karachi, July, Ayesha).',
        contrastExampleA: 'Common: "We visited a peaceful museum in the city."',
        contrastExampleB: 'Proper: "We visited Lahore Museum on Saturday."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'My Brother works at a Hospital in our City.',
        correct: 'My brother works at a hospital in our city.',
        why: 'Common nouns like "brother", "hospital", and "city" stay lowercase inside a sentence.',
      },
      {
        incorrect: 'She bought new phone yesterday.',
        correct: 'She bought a new phone yesterday.',
        why: 'Singular countable common nouns require a determiner like "a".',
      },
    ],
    guidedPractice: [
      {
        id: 'm03_t01_gp1',
        instruction: 'Identify the common nouns and fix any wrong capitalization or missing determiners.',
        prompt: 'Yesterday my Uncle bought Bicycle from small Shop.',
        modelAnswer: 'Common nouns: uncle, bicycle, shop -> "Yesterday my uncle bought a bicycle from a small shop."',
      },
    ],
    interactiveExercises: [
      {
        id: 'm03_t01_ex1',
        type: 'identify_form',
        prompt: 'Which word in "Dr. Hasan visited a busy clinic in Multan" is a COMMON noun?',
        options: ['Dr. Hasan', 'visited', 'clinic', 'Multan'],
        correctAnswer: 'clinic',
        hint: 'Pick the general lowercase noun rather than a specific name.',
        explanation: '"Clinic" names a general type of medical building, whereas "Dr. Hasan" and "Multan" are proper nouns.',
      },
      {
        id: 'm03_t01_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the common noun error: "I want to buy new notebook at bookstore."',
        correctAnswer: 'I want to buy a new notebook at the bookstore.',
        acceptableAnswers: [
          'I want to buy a new notebook at a bookstore.',
          'I want to buy a new notebook at the bookstore',
        ],
        hint: 'Add "a" or "the" before both singular countable nouns.',
        explanation: '"Notebook" and "bookstore" are singular countable common nouns and need determiners.',
      },
      {
        id: 'm03_t01_ex3',
        type: 'multiple_choice',
        prompt: 'Which sentence capitalizes common and proper nouns correctly?',
        options: [
          'Our Teacher lives near the River.',
          'Our teacher lives near the river.',
          'Our Teacher lives near the Indus river.',
          'our teacher lives near the river.',
        ],
        correctAnswer: 'Our teacher lives near the river.',
        hint: 'Only the very first word of the sentence needs a capital here.',
        explanation: '"Teacher" and "river" are common nouns and stay lowercase.',
      },
    ],
    quiz: [
      {
        id: 'm03_t01_q1',
        question: 'Which list contains ONLY common nouns?',
        options: [
          'Monday, desk, pencil',
          'student, hospital, notebook',
          'London, bridge, river',
          'Sara, teacher, school',
        ],
        correctIndex: 1,
        explanation: '"Student", "hospital", and "notebook" are all general names; Monday, London, and Sara are proper nouns.',
      },
      {
        id: 'm03_t01_q2',
        question: 'Why is "He ordered sandwich" incorrect in standard English?',
        options: [
          '"Sandwich" should be capitalized',
          'A singular countable common noun needs a determiner ("a sandwich")',
          '"Ordered" cannot take a noun object',
          '"Sandwich" is an uncountable noun',
        ],
        correctIndex: 1,
        explanation: 'Countable singular common nouns like "sandwich" require a determiner such as "a", "the", or "his".',
      },
    ],
    summary:
      'Common nouns give general lowercase names to categories and need a determiner ("a/the/my") when singular and countable.',
  }),

  // 2. Proper Nouns
  buildGrammarLesson({
    id: 'en_gram_m03_t02',
    title: 'Proper Nouns',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 12,
    learningObjectives: [
      'Identify proper nouns naming unique people, places, organizations, events, days, and languages.',
      'Capitalize multi-word proper nouns accurately (keeping small connecting words lowercase in titles).',
      'Know when proper nouns take "the" (oceans, rivers, plural countries) vs no article (most people and single cities).',
    ],
    introduction:
      'While "city" could mean anywhere on Earth, "Lahore" or "Tokyo" points to one exact place. Proper nouns give unique names to specific individuals, places, and dates.',
    definition:
      'A proper noun is the specific official name of a particular person, place, organization, language, day, month, or holiday, and always begins with a capital letter.',
    detailedEnglishExplanation:
      'Proper nouns always capitalize their main words regardless of where they sit in a sentence ("We met Professor Nadia on Friday in Islamabad"). Most proper nouns—people’s names, cities, single countries, days, months—do NOT take "the" ("in Pakistan", "with Tariq"). However, plural country names ("the United States", "the Netherlands"), names containing "Republic/Kingdom" ("the United Kingdom"), and bodies of water/mountain ranges ("the Nile", "the Himalayas") take "the".',
    rulesAndStructures: [
      {
        ruleTitle: 'Capitalization of Proper Nouns',
        pattern: 'Capitalize all major words; keep short prepositions/articles lowercase inside titles',
        explanation:
          'Capitalize every main word in a proper name, leaving small interior connectors like "of" or "the" lowercase.',
        examples: ['University of Oxford', 'National Bank of Pakistan', 'Tuesday in November'],
      },
      {
        ruleTitle: 'Proper Nouns With vs Without "the"',
        pattern: 'No "the": cities, single countries, people | With "the": rivers, seas, plural/republic countries',
        explanation:
          'Avoid saying "the Pakistan" or "the London", while remembering "the Atlantic Ocean" and "the Philippines".',
        examples: ['No "the": Tokyo, Turkey, Dr. Khan', 'With "the": the Indus River, the UAE'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Capitalizing names, cities, countries, days, months, and languages.',
        explanation:
          'Remember: specific names = capital letter, and do not put "the" before people’s names or cities.',
        keyRules: [
          'Capitalize people, cities, countries, days, months, and languages.',
          'Say "in Karachi", not "in the Karachi".',
        ],
        examples: ['My English class is on Monday.', 'Zara lives in Istanbul.'],
      },
      Intermediate: {
        focus: 'Proper nouns needing "the" + brand names, holidays, and geographic regions.',
        explanation:
          'Distinguish rivers/oceans ("the Arabian Sea") and political unions ("the United Kingdom") from single islands/cities/lakes ("Lake Victoria", "Japan").',
        keyRules: [
          'Use "the" for oceans, seas, rivers, deserts, and plural country/island groups.',
          'Omit "the" before most single mountains ("Mount Everest") and single lakes.',
        ],
        examples: [
          'Ships cross the Indian Ocean every day.',
          'Mount Fuji rises above Honshu.',
        ],
      },
      Advanced: {
        focus: 'Pluralized proper nouns ("the Khans") and proper adjectives ("Shakespearean", "Pakistani").',
        explanation:
          'Proper nouns can occasionally become plural to refer to a whole family ("the Patels") or take articles when specifying a particular time/aspect ("the Pakistan of the 1990s").',
        keyRules: [
          'Form regular plurals of family names without apostrophes ("the Ahmeds", NOT "the Ahmed’s").',
          'Capitalize proper adjectives formed from proper nouns ("European architecture").',
        ],
        examples: [
          'The Alis invited us to dinner on Eid.',
          'She specialized in Mediterranean cuisine.',
        ],
      },
    },
    examples: ['Ayesha', 'Multan', 'Google', 'Wednesday', 'Ramadan', 'the Nile'],
    exampleSentences: [
      {
        english: 'On Thursday, Dr. Bilal flew from Islamabad to London.',
        sentenceType: 'affirmative',
        usageContext: 'Day, title+name, and two cities without "the"',
        highlightFocus: 'Thursday, Dr. Bilal, Islamabad, London',
        whyCorrect: 'All specific names capitalize cleanly and omit unnecessary articles.',
      },
      {
        english: 'We did not cross the Arabian Sea during that trip.',
        sentenceType: 'negative',
        usageContext: 'Sea name using "the" + proper capitalization',
        highlightFocus: 'the Arabian Sea',
        whyCorrect: 'Seas and oceans take "the" along with capital letters for the specific name.',
      },
      {
        english: 'Are you visiting the United Kingdom in September?',
        sentenceType: 'interrogative',
        usageContext: 'Kingdom proper noun with "the" + capitalized month',
        highlightFocus: 'the United Kingdom, September',
        whyCorrect: 'Country names containing "Kingdom/Republic/States" take "the".',
      },
    ],
    realLifeUsage: [
      'Writing accurate names, addresses, and travel details on visas and applications.',
      'Referring to companies, schools, and geographical features naturally.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Common Noun vs Proper Noun',
        differenceSummary:
          'Common nouns name any member of a group (teacher, mountain); proper nouns name one unique member (Mr. Zaid, K2).',
        contrastExampleA: 'Common: "He climbed a famous mountain."',
        contrastExampleB: 'Proper: "He climbed K2 in northern Pakistan."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'She moved to the Dubai in march.',
        correct: 'She moved to Dubai in March.',
        why: 'Cities do not take "the", and months ("March") require capitalization.',
      },
      {
        incorrect: 'We visited the Mount Everest last summer.',
        correct: 'We visited Mount Everest last summer.',
        why: 'Single mountain peaks omit "the" (unlike mountain ranges: "the Alps").',
      },
    ],
    guidedPractice: [
      {
        id: 'm03_t02_gp1',
        instruction: 'Fix capitalization and article errors in this travel note.',
        prompt: 'Next february, my family will visit the paris and see river seine.',
        modelAnswer: 'Next February, my family will visit Paris and see the River Seine.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm03_t02_ex1',
        type: 'multiple_choice',
        prompt: 'Which sentence uses proper nouns and articles accurately?',
        options: [
          'My sister studies at the Oxford University in the England.',
          'My sister studies at Oxford University in England.',
          'My sister studies at oxford university in England.',
          'My sister studies at Oxford university in the England.',
        ],
        correctAnswer: 'My sister studies at Oxford University in England.',
        hint: 'Single countries like England and "Oxford University" omit "the" and capitalize both proper words.',
        explanation: '"Oxford University" and "England" are capitalized proper nouns used without "the".',
      },
      {
        id: 'm03_t02_ex2',
        type: 'fill_in_blank',
        prompt: 'Choose the right form: "Ships sail across ______ (Pacific Ocean / the Pacific Ocean)."',
        correctAnswer: 'the Pacific Ocean',
        acceptableAnswers: ['the Pacific Ocean'],
        hint: 'Oceans always take "the" before their capitalized name.',
        explanation: 'Oceans, seas, and rivers require "the" before their proper noun name.',
      },
      {
        id: 'm03_t02_ex3',
        type: 'sentence_correction',
        prompt: 'Correct the proper noun mistakes: "I spoke with professor sara on tuesday about arabic class."',
        correctAnswer: 'I spoke with Professor Sara on Tuesday about Arabic class.',
        acceptableAnswers: ['I spoke with Professor Sara on Tuesday about Arabic class'],
        hint: 'Capitalize the title before her name, her name, the day, and the language.',
        explanation: '"Professor Sara", "Tuesday", and "Arabic" are all proper nouns requiring capital letters.',
      },
    ],
    quiz: [
      {
        id: 'm03_t02_q1',
        question: 'Which proper noun NORMALLY takes "the" in front of it?',
        options: ['Lahore', 'Pakistan', 'Nile River', 'Tuesday'],
        correctIndex: 2,
        explanation: 'Rivers, seas, oceans, and plural/union country names take "the" ("the Nile River").',
      },
      {
        id: 'm03_t02_q2',
        question: 'How should a family surname plural be written correctly?',
        options: [
          'We invited the Khan’s.',
          'We invited the Khans.',
          'We invited the Khans’.',
          'We invited Khan’s.',
        ],
        correctIndex: 1,
        explanation: 'Add plain -s (no apostrophe) to make a proper family name plural: "the Khans".',
      },
    ],
    summary:
      'Proper nouns capitalize unique names of people, places, institutions, days, months, and languages—using "the" for rivers, oceans, and union/plural countries.',
  }),

  // 3. Concrete Nouns
  buildGrammarLesson({
    id: 'en_gram_m03_t03',
    title: 'Concrete Nouns',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 11,
    learningObjectives: [
      'Identify concrete nouns as things experienced through the five physical senses.',
      'Recognize that concrete nouns can be countable OR uncountable, common OR proper.',
      'Use concrete nouns to make descriptions vivid and easy to picture.',
    ],
    introduction:
      'If you can see it, touch it, hear it, smell it, or taste it, it is a concrete noun—from "keyboard" and "thunder" to "cinnamon" and "Mount Kilimanjaro".',
    definition:
      'A concrete noun names a physical person, place, substance, or phenomenon that can be perceived by at least one of the five senses (sight, touch, hearing, smell, taste).',
    detailedEnglishExplanation:
      'Many learners assume "concrete" only means solid objects you can hold in your hand—actually, sounds ("music", "whisper"), smells ("smoke", "perfume"), and tastes ("salt") are also concrete because physical senses detect them! Concrete nouns cross other noun categories: they can be countable ("key"), uncountable ("rice", "rain"), common ("bridge"), or proper ("Eiffel Tower").',
    rulesAndStructures: [
      {
        ruleTitle: 'The Five-Senses Test',
        pattern: 'See · Hear · Touch · Smell · Taste = Concrete Noun',
        explanation:
          'Even invisible physical things like wind, sound, or aroma count as concrete nouns because our senses detect them directly.',
        examples: ['Touch: blanket | Hear: applause | Smell: coffee | Taste: honey | See: cloud'],
      },
      {
        ruleTitle: 'Concrete Countable vs Concrete Uncountable',
        pattern: 'Countable: a chair / chairs | Uncountable: milk / sand / rain',
        explanation:
          'Being physical does NOT always mean countable—liquids, powders, and weather are concrete yet uncountable.',
        examples: ['Two oranges (countable)', 'Some fresh orange juice (uncountable concrete)'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Everyday physical people, animals, foods, and objects.',
        explanation:
          'Look around your room—almost everything you can point to is a concrete noun.',
        keyRules: [
          'Check whether you can see, touch, hear, smell, or taste the noun.',
          'Remember liquids like "water" and "tea" are concrete even without -s.',
        ],
        examples: ['The warm bread smells wonderful.', 'Put your notebook in your backpack.'],
      },
      Intermediate: {
        focus: 'Distinguishing invisible concrete sensations ("thunder", "breeze") from abstract ideas ("courage").',
        explanation:
          'Students often misclassify "music" or "smoke" as abstract because you cannot hold them—remember hearing and smelling are physical senses!',
        keyRules: [
          'Sensory phenomena (lightning, noise, fragrance) = Concrete.',
          'Emotions, virtues, concepts (hope, justice, wisdom) = Abstract.',
        ],
        examples: [
          'We heard distant thunder before the rain started.',
          'Fresh jasmine filled the courtyard with fragrance.',
        ],
      },
      Advanced: {
        focus: 'Choosing concrete nouns over vague abstractions in vivid writing and presentations.',
        explanation:
          'Strong writers replace vague wording ("things for travel") with concrete nouns ("passports, chargers, and rain jackets") to make explanations clear and memorable.',
        keyRules: [
          'Balance abstract themes ("sustainability") with concrete examples ("solar panels, clean rivers").',
          'Watch nouns with both concrete and abstract senses ("work" = job/effort vs "a work of art").',
        ],
        examples: [
          'Broken streetlights and flooded sidewalks slowed morning commuters.',
          'The bakery’s warm cardamom aroma drifted down the lane.',
        ],
      },
    },
    examples: ['desk', 'thunder', 'lemon', 'perfume', 'doctor', 'rain'],
    exampleSentences: [
      {
        english: 'Cold rain tapped softly against the glass window.',
        sentenceType: 'affirmative',
        usageContext: 'Concrete nouns felt, heard, and seen',
        highlightFocus: 'rain, window',
        whyCorrect: '"Rain" (felt/seen/heard) and "window" (touched/seen) are both physical concrete nouns.',
      },
      {
        english: 'She did not hear the doorbell over the loud music.',
        sentenceType: 'negative',
        usageContext: 'Sound-based concrete nouns',
        highlightFocus: 'doorbell, music',
        whyCorrect: 'Both "doorbell" and "music" are perceived physically through hearing.',
      },
      {
        english: 'Can you smell fresh coffee coming from the kitchen?',
        sentenceType: 'interrogative',
        usageContext: 'Concrete smell & place noun',
        highlightFocus: 'coffee, kitchen',
        whyCorrect: 'Perceived directly through smell and sight.',
      },
    ],
    realLifeUsage: [
      'Giving clear descriptions at shops, clinics, or lost-and-found desks.',
      'Making stories and presentations easier for listeners to visualize.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Concrete vs Abstract Nouns (Topic 04)',
        differenceSummary:
          'Concrete nouns meet the physical senses; abstract nouns name ideas, feelings, or qualities in the mind.',
        contrastExampleA: 'Concrete: "medicine", "applause", "smile"',
        contrastExampleB: 'Abstract: "health", "respect", "happiness"',
      },
    ],
    commonMistakes: [
      {
        incorrect: '"Music" and "smoke" are abstract nouns because you cannot hold them.',
        correct: '"Music" and "smoke" are concrete nouns because you hear music and see/smell smoke.',
        why: 'Concrete covers all five senses, not just physical touch.',
      },
      {
        incorrect: 'Please bring two waters and three breads.',
        correct: 'Please bring two bottles of water and three loaves of bread.',
        why: 'Many physical/concrete substances ("water", "bread", "rice") are still grammatically uncountable.',
      },
    ],
    guidedPractice: [
      {
        id: 'm03_t03_gp1',
        instruction: 'Pick out ONLY the concrete nouns in this sentence.',
        prompt: 'Her kindness brightened our rainy afternoon with warm tea and music.',
        modelAnswer: 'tea, music (also "afternoon" is a time concept; "kindness" is abstract).',
      },
    ],
    interactiveExercises: [
      {
        id: 'm03_t03_ex1',
        type: 'identify_form',
        prompt: 'Which word in "Laughter echoed across the quiet park" is a concrete noun perceived by hearing?',
        options: ['echoed', 'across', 'Laughter', 'quiet'],
        correctAnswer: 'Laughter',
        hint: 'Choose the noun naming an audible physical sound.',
        explanation: '"Laughter" is physically heard, so it functions as a concrete noun alongside "park".',
      },
      {
        id: 'm03_t03_ex2',
        type: 'multiple_choice',
        prompt: 'Which list contains ONLY concrete nouns?',
        options: [
          'apple, honesty, chair',
          'rain, violin, cinnamon, blanket',
          'bravery, lamp, freedom',
          'truth, thunder, cloud',
        ],
        correctAnswer: 'rain, violin, cinnamon, blanket',
        hint: 'Eliminate lists containing feelings or ideals like honesty, bravery, or truth.',
        explanation: 'All four items—rain, violin, cinnamon, and blanket—can be experienced through the senses.',
      },
      {
        id: 'm03_t03_ex3',
        type: 'sentence_correction',
        prompt: 'Fix the concrete uncountable noun mistake: "I put two sugars and many milks in my cup."',
        correctAnswer: 'I put two spoons of sugar and a lot of milk in my cup.',
        acceptableAnswers: [
          'I put two spoons of sugar and some milk in my cup.',
          'I put sugar and milk in my cup.',
        ],
        hint: '"Sugar" and "milk" are concrete substances that stay singular unless measured with spoons/glasses.',
        explanation: 'Measure uncountable substances with containers or quantities ("spoons of sugar", "some milk").',
      },
    ],
    quiz: [
      {
        id: 'm03_t03_q1',
        question: 'Why is "thunder" classified as a concrete noun?',
        options: [
          'Because it is always plural',
          'Because you can hear it physically with your ears',
          'Because it names a human emotion',
          'Because it is capitalized',
        ],
        correctIndex: 1,
        explanation: 'Anything perceived through sight, hearing, touch, smell, or taste is a concrete noun.',
      },
      {
        id: 'm03_t03_q2',
        question: 'Which statement is true?',
        options: [
          'All concrete nouns are countable.',
          'Concrete nouns can be either countable (book) or uncountable (sand).',
          'Concrete nouns are never proper nouns.',
          'Concrete nouns always end in -s.',
        ],
        correctIndex: 1,
        explanation: 'Physical substances like sand, water, and rice are concrete yet uncountable.',
      },
    ],
    summary:
      'Concrete nouns name physical things perceived through sight, hearing, touch, smell, or taste.',
  }),

  // 4. Abstract Nouns
  buildGrammarLesson({
    id: 'en_gram_m03_t04',
    title: 'Abstract Nouns',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Identify abstract nouns naming ideas, qualities, emotions, states, and concepts.',
      'Build abstract nouns accurately from verbs and adjectives using common suffixes (-tion, -ment, -ness, -ity, -ence).',
      'Use articles (a/an/the or zero article) accurately with abstract nouns.',
    ],
    introduction:
      'You can photograph a smiling friend, yet you cannot take a photo of "happiness" or "trust" itself. Abstract nouns let us talk about feelings, values, time, and big ideas.',
    definition:
      'An abstract noun names an intangible concept, quality, feeling, state, event, or idea that cannot be perceived directly with the five physical senses.',
    detailedEnglishExplanation:
      'Abstract nouns name qualities ("honesty", "patience"), emotions ("joy", "anxiety"), concepts ("justice", "freedom"), and time/processes ("childhood", "growth"). Many abstract nouns are formed from adjectives ("kind -> kindness", "able -> ability") or verbs ("decide -> decision", "improve -> improvement"). In general statements, most abstract nouns are uncountable and take NO article ("Patience takes practice", NOT "The patience takes practice"). Use "the" only when specifying a particular case ("The patience she showed amazed us").',
    rulesAndStructures: [
      {
        ruleTitle: 'Word-Building Suffixes for Abstract Nouns',
        pattern: 'Adjective/Verb + -ness / -ity / -tion / -ment / -ence / -hood / -ship',
        explanation:
          'Recognizing noun suffixes helps you both read academic English and form accurate nouns from verbs/adjectives.',
        examples: ['happy -> happiness', 'decide -> decision', 'achieve -> achievement', 'friend -> friendship'],
      },
      {
        ruleTitle: 'Zero Article for General Abstract Concepts',
        pattern: 'General idea = no "the" | Specific instance = "the" + abstract noun + modifier',
        explanation:
          'Leave abstract nouns bare when speaking generally; add "the" when pointing to one specific example.',
        examples: ['General: "Knowledge is valuable."', 'Specific: "The knowledge I gained last year helped me."'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Common emotion and time abstract nouns ("happiness", "love", "time", "advice").',
        explanation:
          'Recognize common feeling and idea words as nouns even though you cannot touch them.',
        keyRules: [
          'Most general abstract nouns stay singular without "a/an" ("Happiness matters").',
          'Remember: "honest" is an adjective; "honesty" is the noun.',
        ],
        examples: ['Truth builds trust.', 'We need more patience.'],
      },
      Intermediate: {
        focus: 'Turning verbs & adjectives into abstract nouns and avoiding article errors.',
        explanation:
          'Watch out for inserting "the" before general ideals ("The honesty is important" -> "Honesty is important") and choosing the right noun suffix.',
        keyRules: [
          'Do not say "a good health" or "a great advice" (stay uncountable).',
          'Learn pairs: "decide / decision", "explain / explanation", "fluent / fluency".',
        ],
        examples: [
          'Consistent effort leads to steady improvement.',
          'I appreciate the kindness your family showed us.',
        ],
      },
      Advanced: {
        focus: 'Countable uses of abstract nouns and balancing abstract nouns with active verbs.',
        explanation:
          'Some abstract nouns can take "a/an" when qualified ("a deep understanding", "an unexpected success") or become plural for distinct instances ("difficulties", "memories"). At C1+, avoid overloading prose with too many heavy -tion/-ment nouns when a lively verb sounds clearer.',
        keyRules: [
          'Add "a/an" when an abstract noun like "knowledge", "relief", or "feeling" is specified by a descriptive adjective ("a quiet confidence").',
          'Balance abstract clarity with active verbs ("decided" vs "made a decision").',
        ],
        examples: [
          'It was a huge relief to hear everyone arrived safely.',
          'Despite several early failures, her persistence paid off.',
        ],
      },
    },
    examples: ['honesty', 'freedom', 'curiosity', 'education', 'childhood', 'courage'],
    exampleSentences: [
      {
        english: 'Consistency and curiosity drive remarkable progress in language learning.',
        sentenceType: 'affirmative',
        usageContext: 'General abstract nouns without "the"',
        highlightFocus: 'Consistency, curiosity, progress',
        whyCorrect: 'General uncountable abstract concepts stand cleanly without articles and take a plural verb for the pair.',
      },
      {
        english: 'Money alone does not guarantee lasting peace of mind.',
        sentenceType: 'negative',
        usageContext: 'Abstract noun in negative statement',
        highlightFocus: 'peace of mind',
        whyCorrect: 'Names an internal state rather than a physical object.',
      },
      {
        english: 'Did the team discuss the importance of clear communication?',
        sentenceType: 'interrogative',
        usageContext: 'Specific abstract noun with "the"',
        highlightFocus: 'the importance, communication',
        whyCorrect: '"Importance" takes "the" because it is specified ("the importance of..."), while general "communication" needs no article.',
      },
    ],
    realLifeUsage: [
      'Expressing values, career goals, and opinions in interviews and essays.',
      'Talking naturally about feelings, time, and personal growth.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Abstract Noun vs Adjective (honesty vs honest)',
        differenceSummary:
          'An adjective describes someone ("She is honest"); an abstract noun names the quality itself ("Honesty matters").',
        contrastExampleA: 'Adjective: "He stayed patient during the delay."',
        contrastExampleB: 'Abstract Noun: "He handled the delay with patience."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'The honesty is the best policy, and I admire honest of her.',
        correct: 'Honesty is the best policy, and I admire her honesty.',
        why: 'Drop "the" before general abstract nouns, and use the noun form "honesty" instead of adjective "honest".',
      },
      {
        incorrect: 'Thank you for your warm hospitality and many helps.',
        correct: 'Thank you for your warm hospitality and all your help.',
        why: '"Help" as an abstract noun is uncountable and does not take -s.',
      },
    ],
    guidedPractice: [
      {
        id: 'm03_t04_gp1',
        instruction: 'Convert each word in brackets into its matching abstract noun.',
        prompt: 'Her (patient) and (decide) to keep studying led to great (fluent).',
        modelAnswer: 'Her patience and decision to keep studying led to great fluency.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm03_t04_ex1',
        type: 'fill_in_blank',
        prompt: 'Form the abstract noun from "explain": "Thank you for that clear ______."',
        correctAnswer: 'explanation',
        acceptableAnswers: ['explanation'],
        hint: 'Notice the vowel change when adding -ation to "explain".',
        explanation: '"Explain" -> "explanation" (drop the "i" from -plain!).',
      },
      {
        id: 'm03_t04_ex2',
        type: 'multiple_choice',
        prompt: 'Which sentence uses an abstract noun naturally WITHOUT an extra article error?',
        options: [
          'The wisdom grows through experience.',
          'Wisdom grows through experience.',
          'A wisdom grows through an experience.',
          'Wisdoms grow through experiences.',
        ],
        correctAnswer: 'Wisdom grows through experience.',
        hint: 'General abstract ideas usually take zero article.',
        explanation: 'Both "wisdom" and "experience" are used as general uncountable concepts here without "the".',
      },
      {
        id: 'm03_t04_ex3',
        type: 'sentence_correction',
        prompt: 'Fix the word form: "Good health and happy are more important than wealth."',
        correctAnswer: 'Good health and happiness are more important than wealth.',
        acceptableAnswers: ['Good health and happiness are more important than wealth'],
        hint: 'Change the adjective "happy" into an abstract noun.',
        explanation: 'Parallel with "health" and "wealth", the noun slot requires "happiness".',
      },
    ],
    quiz: [
      {
        id: 'm03_t04_q1',
        question: 'Which word is an abstract noun?',
        options: ['whisper', 'perfume', 'courage', 'chalk'],
        correctIndex: 2,
        explanation: '"Courage" is an inner quality you cannot see, hear, touch, smell, or taste.',
      },
      {
        id: 'm03_t04_q2',
        question: 'When should "the" appear before an abstract noun like "freedom" or "kindness"?',
        options: [
          'Always in every sentence',
          'Never under any circumstances',
          'When referring to a specific defined case ("the kindness you showed me")',
          'Only in questions',
        ],
        correctIndex: 2,
        explanation: 'General abstract concepts omit "the", while specific modified instances take "the".',
      },
    ],
    summary:
      'Abstract nouns name qualities, feelings, and ideas—often built with suffixes like -ness, -tion, and -ity, and standing without "the" in general statements.',
  }),

  // 5. Countable Nouns
  buildGrammarLesson({
    id: 'en_gram_m03_t05',
    title: 'Countable Nouns',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 12,
    learningObjectives: [
      'Identify countable nouns as individual items with both singular and plural forms.',
      'Pair singular countable nouns with "a/an/one" and plural ones with numbers, "many", "few", and "a few".',
      'Distinguish "few" (almost none) from "a few" (a small positive number).',
    ],
    introduction:
      'Can you count them—"one ticket, two tickets, three tickets"? If yes, you are working with countable nouns, which follow clear rules for singular vs plural verbs and determiners.',
    definition:
      'A countable noun names separate individual people, things, or units that can be counted with numbers and have both singular and plural forms.',
    detailedEnglishExplanation:
      'Countable nouns can stand with numbers ("five emails"), "a/an" when singular ("an umbrella", "a university"—remember sound matters, not spelling!), and "many", "several", "few", or "a few" when plural. Never leave a singular countable noun without a determiner ("She owns car" -> "She owns a car"). Also notice the difference in tone between "a few" (positive: enough for something) and "few" (negative: almost none).',
    rulesAndStructures: [
      {
        ruleTitle: 'A vs An Sound Rule',
        pattern: 'a + consonant SOUND | an + vowel SOUND (a, e, i, o, u sound)',
        explanation:
          'Choose "a" or "an" by the first SPOKEN sound, not merely the written letter.',
        examples: ['an hour (silent h -> vowel sound)', 'a university ("yu" consonant sound)', 'an honest answer'],
      },
      {
        ruleTitle: 'Countable Quantifiers',
        pattern: 'many · several · a few / few · a number of + Plural Countable Noun',
        explanation:
          'Avoid using "much" or "less" with countable nouns in standard English—use "many" and "fewer".',
        examples: ['many questions', 'fewer mistakes today', 'a few helpful tips'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Using a/an for singular and numbers/many for plural countable nouns.',
        explanation:
          'Always check: is there one (needs "a/an/the/my") or more than one (usually adds -s/-es)?',
        keyRules: [
          'Use "a" before consonant sounds ("a book"), "an" before vowel sounds ("an apple").',
          'Match singular nouns with "is/was" and plural nouns with "are/were".',
        ],
        examples: ['I have an umbrella and two jackets.', 'There are many chairs in the hall.'],
      },
      Intermediate: {
        focus: '"Few vs a few", "fewer vs less", and surprising countable English words.',
        explanation:
          'Watch words that may be uncountable in other languages yet COUNTABLE in English—such as "suggestion", "coin", "suitcase", "fact", and "vegetable".',
        keyRules: [
          '"A few friends came" = positive (some friends); "Few friends came" = disappointing (almost none).',
          'Use "fewer" with plural countable nouns ("fewer errors"), not "less".',
        ],
        examples: [
          'She shared a few practical suggestions.',
          'We packed two heavy suitcases.',
        ],
      },
      Advanced: {
        focus: 'Words that switch between countable and uncountable with subtle meaning shifts.',
        explanation:
          'Words like "paper", "time", "experience", "light", and "glass" are uncountable as general material/concept, yet countable as distinct items or events.',
        keyRules: [
          '"Experience" (skill gained over time) vs "an unforgettable experience" (one specific event).',
          '"Time" (general clock concept) vs "three times" (occasions).',
        ],
        examples: [
          'She has extensive experience in journalism, including a memorable experience abroad.',
          'I knocked twice, and two lights flickered upstairs.',
        ],
      },
    },
    examples: ['a ticket / three tickets', 'an hour', 'a university', 'many books', 'fewer errors'],
    exampleSentences: [
      {
        english: 'An honest mistake gave us a few useful lessons.',
        sentenceType: 'affirmative',
        usageContext: '"An" before silent h + "a few" with plural countable noun',
        highlightFocus: 'An honest mistake, a few useful lessons',
        whyCorrect: '"Honest" starts with a vowel sound ("on-est") so takes "an"; "lessons" is plural countable with "a few".',
      },
      {
        english: 'There are not many empty seats left on the train.',
        sentenceType: 'negative',
        usageContext: 'Negative quantifier "many" + plural countable noun',
        highlightFocus: 'many empty seats',
        whyCorrect: 'Pairs plural countable "seats" with "are not many".',
      },
      {
        english: 'How many languages do you speak at home?',
        sentenceType: 'interrogative',
        usageContext: 'Asking quantity of countable nouns',
        highlightFocus: 'How many languages',
        whyCorrect: 'Questions about countable nouns use "How many + plural noun".',
      },
    ],
    realLifeUsage: [
      'Ordering individual items at cafes and markets ("two sandwiches and an orange").',
      'Talking accurately about quantities ("fewer delays", "a few minutes").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Countable vs Uncountable Nouns (Topic 06)',
        differenceSummary:
          'Countable nouns accept numbers and a/an ("three chairs"); uncountable nouns do not ("some furniture").',
        contrastExampleA: 'Countable: "We bought four new chairs."',
        contrastExampleB: 'Uncountable: "We bought some new furniture."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'I waited a hour at an university gate.',
        correct: 'I waited an hour at a university gate.',
        why: '"Hour" starts with a vowel sound ("our") so it needs "an"; "university" starts with a "yu" consonant sound so it needs "a".',
      },
      {
        incorrect: 'How much emails did you receive today?',
        correct: 'How many emails did you receive today?',
        why: '"Emails" is plural countable, so ask "How many", not "How much".',
      },
    ],
    guidedPractice: [
      {
        id: 'm03_t05_gp1',
        instruction: 'Choose "a" or "an" and explain why based on sound.',
        prompt: '___ European city | ___ umbrella | ___ honest friend | ___ hotel',
        modelAnswer: 'a European city ("yu"), an umbrella ("uh"), an honest friend (silent h), a hotel ("h").',
      },
    ],
    interactiveExercises: [
      {
        id: 'm03_t05_ex1',
        type: 'fill_in_blank',
        prompt: 'Insert "a" or "an": "It takes ______ hour by bus from here."',
        correctAnswer: 'an',
        acceptableAnswers: ['an'],
        hint: 'Listen to the first spoken sound of "hour" (the "h" is silent).',
        explanation: 'Because "hour" begins with a vowel sound ("our"), use "an hour".',
      },
      {
        id: 'm03_t05_ex2',
        type: 'multiple_choice',
        prompt: 'Which sentence uses the right quantifier with a plural countable noun?',
        options: [
          'We made much mistakes on the draft.',
          'How much chairs do we need?',
          'We made fewer mistakes this week.',
          'She gave me a few advice.',
        ],
        correctAnswer: 'We made fewer mistakes this week.',
        hint: '"Mistakes" is plural countable; avoid "much" and avoid "a few" with uncountable "advice".',
        explanation: '"Fewer" pairs accurately with plural countable nouns like "mistakes".',
      },
      {
        id: 'm03_t05_ex3',
        type: 'sentence_correction',
        prompt: 'Correct the missing determiner: "Every student should bring dictionary to class."',
        correctAnswer: 'Every student should bring a dictionary to class.',
        acceptableAnswers: ['Every student should bring a dictionary to class'],
        hint: '"Dictionary" is a singular countable noun.',
        explanation: 'Add "a" (or pluralize to "dictionaries") before singular countable "dictionary".',
      },
    ],
    quiz: [
      {
        id: 'm03_t05_q1',
        question: 'Which phrase correctly follows the English a/an sound rule?',
        options: ['an uniform', 'a honest answer', 'a unique idea', 'an useful tool'],
        correctIndex: 2,
        explanation: '"Unique" begins with the consonant "y" sound (/juː/), so "a unique idea" is right.',
      },
      {
        id: 'm03_t05_q2',
        question: 'What is the difference between "I have a few minutes" and "I have few minutes"?',
        options: [
          'There is no difference.',
          '"A few minutes" sounds positive (enough for a quick chat); "few minutes" emphasizes scarcity (almost none).',
          '"Few minutes" is uncountable.',
          '"A few" is grammatically wrong.',
        ],
        correctIndex: 1,
        explanation: '"A few" highlights a small positive amount; "few" highlights how little is left.',
      },
    ],
    summary:
      'Countable nouns take numbers, plural endings, "many/fewer/a few", and "a/an" chosen by spoken starting sound.',
  }),

  // 6. Uncountable Nouns
  buildGrammarLesson({
    id: 'en_gram_m03_t06',
    title: 'Uncountable Nouns',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Recognize uncountable nouns (liquids, powders, materials, groups of objects, and abstract ideas).',
      'Always pair uncountable nouns with singular verbs and appropriate quantifiers (some, much, little, a little, a lot of).',
      'Count uncountable nouns indirectly using partitive measure phrases ("a piece of", "a cup of", "a bottle of").',
    ],
    introduction:
      'In English, you can say "two suitcases", yet you CANNOT say "two luggages" or "three advices". Understanding uncountable nouns instantly removes one of the most frequent ESL errors.',
    definition:
      'An uncountable (mass) noun names a substance, whole category, or abstract concept treated as an indivisible mass rather than separate countable units.',
    detailedEnglishExplanation:
      'Uncountable nouns have NO plural -s form, CANNOT follow "a/an" or numbers directly, and ALWAYS take a singular verb ("The news is encouraging", "Your luggage weighs 18 kg"). High-frequency uncountable traps in English include: advice, information, luggage/baggage, furniture, equipment, homework, research, money, traffic, and news (note: "news" ends in -s yet is singular!). To count them, insert a measure phrase ("two pieces of advice", "three bottles of water", "a bit of luck").',
    rulesAndStructures: [
      {
        ruleTitle: 'Three Golden Rules for Uncountable Nouns',
        pattern: 'No -s plural · No a/an · Always singular verb (is/was/has)',
        explanation:
          'Treat words like "information", "advice", "furniture", and "news" strictly as singular.',
        examples: ['Right: "The furniture is modern."', 'Wrong: "The furnitures are modern."'],
      },
      {
        ruleTitle: 'Partitive Counters (How to Count Mass Nouns)',
        pattern: 'Number + [piece / glass / cup / bottle / loaf / item] + of + Uncountable Noun',
        explanation:
          'Count the container or unit word instead of the uncountable noun itself.',
        examples: ['two pieces of advice', 'three cups of coffee', 'an item of clothing', 'a loaf of bread'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Food/drink mass nouns (water, rice, milk, sugar) and everyday traps (homework, money).',
        explanation:
          'Use "some", "any", "a lot of", or "a glass/cup of" with liquids and foods you do not count one by one.',
        keyRules: [
          'Say "some water", "a bottle of water", never "two waters" in basic grammar.',
          'Ask "How much..." for uncountable nouns ("How much sugar?").',
        ],
        examples: ['Do we have any milk left?', 'I have a lot of homework tonight.'],
      },
      Intermediate: {
        focus: 'High-frequency ESL traps: advice, information, luggage, furniture, equipment, news.',
        explanation:
          'Many nouns that are countable in other languages are uncountable in English! Practice saying "a piece of advice" or "some useful information".',
        keyRules: [
          'Say "news IS" (singular), never "news are".',
          'Use "much", "little", "a little", and "less" with uncountable nouns.',
        ],
        examples: [
          'That is wonderful news!',
          'We need less traffic and more public transit.',
        ],
      },
      Advanced: {
        focus: 'Pairings with countable equivalents and academic uncountable nouns ("research", "evidence", "progress").',
        explanation:
          'Academic English relies heavily on uncountable nouns like "evidence", "research", "legislation", and "feedback"—pair each with a singular verb and "studies/pieces of evidence" when plural units are needed.',
        keyRules: [
          'Say "recent research shows" (not "researches show") and "the evidence suggests".',
          'Pair uncountable concepts with countable equivalents ("luggage -> bags", "homework -> assignments", "advice -> tips").',
        ],
        examples: [
          'Recent medical research indicates clear benefits.',
          'Thank you for providing such constructive feedback.',
        ],
      },
    },
    examples: ['advice', 'information', 'furniture', 'luggage', 'news', 'research', 'water'],
    exampleSentences: [
      {
        english: 'Good news travels quickly across the whole neighborhood.',
        sentenceType: 'affirmative',
        usageContext: 'Singular verb with uncountable noun ending in -s',
        highlightFocus: 'Good news travels',
        whyCorrect: '"News" is always uncountable and takes the singular verb "travels".',
      },
      {
        english: 'There was not much traffic on the highway this morning.',
        sentenceType: 'negative',
        usageContext: 'Using "much" + singular verb with uncountable "traffic"',
        highlightFocus: 'was not much traffic',
        whyCorrect: 'Pairs uncountable "traffic" with singular "was" and "much".',
      },
      {
        english: 'How much luggage are you checking in for the flight?',
        sentenceType: 'interrogative',
        usageContext: '"How much" question with uncountable noun',
        highlightFocus: 'How much luggage',
        whyCorrect: 'Uses "How much" instead of "How many" and keeps "luggage" singular.',
      },
    ],
    realLifeUsage: [
      'Checking bags at the airport ("two pieces of luggage") and ordering groceries.',
      'Sharing updates professionally ("some helpful feedback", "a piece of information").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Uncountable vs Countable Equivalents',
        differenceSummary:
          'When you need numbers easily, swap an uncountable category word for its countable unit word.',
        contrastExampleA: 'Uncountable: advice, luggage, work, equipment, traffic',
        contrastExampleB: 'Countable pairs: suggestions/tips, bags/suitcases, tasks/jobs, tools, cars',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'The news about the scholarship are amazing!',
        correct: 'The news about the scholarship is amazing!',
        why: 'Despite ending in -s, "news" is singular and uncountable.',
      },
      {
        incorrect: 'Could you give me an advice about my CV?',
        correct: 'Could you give me some advice / a piece of advice about my CV?',
        why: '"Advice" cannot follow "an"—use "some" or "a piece of".',
      },
    ],
    guidedPractice: [
      {
        id: 'm03_t06_gp1',
        instruction: 'Rewrite these phrases correctly using partitives or clean quantifiers.',
        prompt: '1) three advices | 2) many informations | 3) two breads',
        modelAnswer: '1) three pieces of advice | 2) a lot of / much information | 3) two loaves/slices of bread.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm03_t06_ex1',
        type: 'multiple_choice',
        prompt: 'Which sentence is grammatically accurate?',
        options: [
          'Our new office furnitures arrived today.',
          'She shared two helpful pieces of advice.',
          'How many money do you have?',
          'Recent researches prove this method.',
        ],
        correctAnswer: 'She shared two helpful pieces of advice.',
        hint: 'Use a measure phrase ("pieces of...") to count uncountable nouns.',
        explanation: '"Furniture", "money", and "research" are all uncountable, while "two pieces of advice" is completely natural.',
      },
      {
        id: 'm03_t06_ex2',
        type: 'fill_in_blank',
        prompt: 'Choose the right verb: "The information on this website ______ (is / are) updated weekly."',
        correctAnswer: 'is',
        acceptableAnswers: ['is'],
        hint: '"Information" is an uncountable singular noun.',
        explanation: 'Uncountable nouns always require singular verbs ("is").',
      },
      {
        id: 'm03_t06_ex3',
        type: 'sentence_correction',
        prompt: 'Fix the uncountable noun mistakes: "I carried two heavy luggages and did many homeworks."',
        correctAnswer: 'I carried two heavy suitcases and did a lot of homework.',
        acceptableAnswers: [
          'I carried two pieces of heavy luggage and did a lot of homework.',
          'I carried a lot of heavy luggage and did a lot of homework.',
        ],
        hint: 'Replace "luggages" with "suitcases" (or "pieces of luggage") and remove plural/many from "homework".',
        explanation: 'Both "luggage" and "homework" are uncountable in English.',
      },
    ],
    quiz: [
      {
        id: 'm03_t06_q1',
        question: 'Which noun is UNCOUNTABLE in standard English?',
        options: ['suitcase', 'suggestion', 'equipment', 'assignment'],
        correctIndex: 2,
        explanation: '"Equipment" is uncountable (never "equipments"), whereas suitcase, suggestion, and assignment are countable.',
      },
      {
        id: 'm03_t06_q2',
        question: 'Choose the correct quantifier for: "We only have ______ time before the bus leaves."',
        options: ['a few', 'many', 'a little', 'several'],
        correctIndex: 2,
        explanation: '"Time" (as duration) is uncountable, so it pairs with "a little", not "a few" or "many".',
      },
    ],
    summary:
      'Uncountable nouns never take -s or "a/an", pair with singular verbs and "much/a little", and are counted using measure phrases like "a piece of".',
  }),

  // 7. Collective Nouns
  buildGrammarLesson({
    id: 'en_gram_m03_t07',
    title: 'Collective Nouns',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Identify collective nouns naming a group of people, animals, or things as one label.',
      'Choose singular vs plural verbs cleanly according to context and US/UK conventions.',
      'Recognize common collective nouns for people, animals, and objects.',
    ],
    introduction:
      'Words like "team", "family", "audience", and "staff" are single words that represent many individuals together—that is why English calls them collective nouns.',
    definition:
      'A collective noun is a singular noun that names a collection or group of people, animals, or things treated as a unit.',
    detailedEnglishExplanation:
      'Common collective nouns include "family", "team", "class", "committee", "audience", "staff", "jury", "government", and "crowd". In American English, collective nouns almost always take a singular verb ("The team is practicing", "The committee has decided"). In British English, you may choose singular when the group acts as one unit ("The team is winning") or plural when thinking of individual members acting separately ("The team are putting on their jerseys"). Always keep pronouns consistent: if you use "is", use "its", NOT "their" ("The company changed its policy"). Note: "police" and "cattle" are exceptions that ALWAYS take plural verbs ("The police are investigating").',
    rulesAndStructures: [
      {
        ruleTitle: 'Single Unit = Singular Verb & Singular Pronoun',
        pattern: 'Collective Noun + Singular Verb + its (consistent standard)',
        explanation:
          'When treating a group as one organization or body, keep both verb and pronoun singular.',
        examples: ['The committee submitted its final report.', 'Our class starts at 8 AM.'],
      },
      {
        ruleTitle: 'Always-Plural Group Exceptions',
        pattern: 'police · cattle · people + Plural Verb (are / were / have)',
        explanation:
          'A small set of group nouns look singular (no -s) yet always require plural verbs.',
        examples: ['The police are checking the road.', 'Many people enjoy learning together.'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Common daily collective nouns (family, team, class) with singular verbs.',
        explanation:
          'Start with the clearest pattern: treat "my family", "our team", and "the class" as singular ("is/was/has").',
        keyRules: [
          'Say "My family lives in Multan" or "Our team is ready".',
          'Always use plural verbs with "people" and "the police".',
        ],
        examples: ['The class is very quiet today.', 'The police are helping drivers.'],
      },
      Intermediate: {
        focus: 'Consistency between verb and pronoun ("its" vs "their") + UK/US difference.',
        explanation:
          'Do not mix singular verb + plural pronoun in formal writing ("The company changed their mind" -> keep "its" with "has", or write "The company’s employees...").',
        keyRules: [
          'Match singular verb with "its"; match plural verb (UK individual focus) with "their".',
          'For clarity in US/global business writing, add "members of" when members act separately ("Members of the team disagree").',
        ],
        examples: [
          'The audience gave its warmest applause.',
          'The staff members are preparing for tomorrow’s fair.',
        ],
      },
      Advanced: {
        focus: 'Notional agreement in British English vs strict grammatical agreement in American prose.',
        explanation:
          'Notice how British media says "England have won" or "the jury are divided", while academic/US style prefers "the jury is divided" or "the jurors are divided".',
        keyRules: [
          'Pick one agreement style per document and avoid jarring shifts mid-paragraph.',
          'Use specialized group terms naturally ("a fleet of ships", "a bouquet of flowers", "a panel of judges").',
        ],
        examples: [
          'The panel of experts has issued its recommendations.',
          'A flock of migratory birds crossed the valley at dawn.',
        ],
      },
    },
    examples: ['team', 'family', 'committee', 'audience', 'staff', 'herd', 'fleet'],
    exampleSentences: [
      {
        english: 'The committee has announced its schedule for the summer term.',
        sentenceType: 'affirmative',
        usageContext: 'Collective noun acting as one unit',
        highlightFocus: 'committee has ... its',
        whyCorrect: 'Keeps verb ("has") and possessive ("its") consistently singular.',
      },
      {
        english: 'The crowd did not disperse until the fireworks ended.',
        sentenceType: 'negative',
        usageContext: 'Collective noun in past negative clause',
        highlightFocus: 'crowd',
        whyCorrect: 'Names many spectators as one unified group.',
      },
      {
        english: 'Are the police redirecting traffic around the bridge?',
        sentenceType: 'interrogative',
        usageContext: 'Exception noun "police" always taking plural verb',
        highlightFocus: 'Are the police',
        whyCorrect: '"Police" always takes plural verbs ("are", "were") in English.',
      },
    ],
    realLifeUsage: [
      'Writing workplace updates about "our team", "management", or "the committee".',
      'Referring accurately to "the police" or "people" with plural verbs.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Collective Noun vs Plural Noun',
        differenceSummary:
          'A collective noun names one group ("one team, two teams"); a regular plural simply names multiple individuals ("players").',
        contrastExampleA: 'Collective: "The team is celebrating its victory."',
        contrastExampleB: 'Plural: "The players are celebrating their victory."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'The police is searching for the lost dog.',
        correct: 'The police are searching for the lost dog.',
        why: '"Police" is always treated as plural in English—use "are" (or "a police officer is").',
      },
      {
        incorrect: 'The company announced their new policy yesterday.',
        correct: 'The company announced its new policy yesterday.',
        why: 'When treating a company as one singular organization, use "its" rather than "their".',
      },
    ],
    guidedPractice: [
      {
        id: 'm03_t07_gp1',
        instruction: 'Choose consistent verbs and pronouns for global/standard business English.',
        prompt: 'The jury (has/have) reached (its/their) unanimous verdict.',
        modelAnswer: 'The jury has reached its unanimous verdict.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm03_t07_ex1',
        type: 'fill_in_blank',
        prompt: 'Complete consistently: "The school board updated ______ (its / their) dress code."',
        correctAnswer: 'its',
        acceptableAnswers: ['its'],
        hint: 'The board is acting as one unified body.',
        explanation: 'Singular collective organizations pair with singular possessive "its".',
      },
      {
        id: 'm03_t07_ex2',
        type: 'multiple_choice',
        prompt: 'Which sentence is 100% grammatically correct?',
        options: [
          'The police has arrived at the intersection.',
          'The police are directing traffic carefully.',
          'Many peoples attended the concert.',
          'The class have its own room (mixed UK/US).',
        ],
        correctAnswer: 'The police are directing traffic carefully.',
        hint: 'Remember "police" always requires a plural verb.',
        explanation: '"Police" always pairs with plural verbs ("are"). ("Peoples" only means ethnic nations, not individuals.)',
      },
      {
        id: 'm03_t07_ex3',
        type: 'identify_form',
        prompt: 'Which word in "A panel of judges tasted every dish silently" is a collective noun?',
        options: ['judges', 'panel', 'dish', 'silently'],
        correctAnswer: 'panel',
        hint: 'Look for the singular group word representing multiple judges together.',
        explanation: '"Panel" names the group of judges acting together as one body.',
      },
    ],
    quiz: [
      {
        id: 'm03_t07_q1',
        question: 'Which noun below ALWAYS requires a plural verb ("are / were")?',
        options: ['team', 'audience', 'police', 'committee'],
        correctIndex: 2,
        explanation: '"Police" (along with "cattle" and "people") always takes a plural verb.',
      },
      {
        id: 'm03_t07_q2',
        question: 'Choose the sentence with consistent singular collective agreement:',
        options: [
          'The team is proud of their trophy.',
          'The team is proud of its trophy.',
          'The team are proud of its trophy.',
          'The team proud of its trophy.',
        ],
        correctIndex: 1,
        explanation: 'Singular verb "is" matches singular pronoun "its".',
      },
    ],
    summary:
      'Collective nouns name a group with one word—match singular verbs with "its" for unified action, and remember "police/people" always take plural verbs.',
  }),

  // 8. Compound Nouns
  buildGrammarLesson({
    id: 'en_gram_m03_t08',
    title: 'Compound Nouns',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Recognize closed (toothbrush), open (bus stop), and hyphenated (sister-in-law) compound nouns.',
      'Understand how the first word acts as a modifier while the final word carries the main meaning.',
      'Form plurals of compound nouns accurately (especially hyphenated phrases like "mothers-in-law").',
    ],
    introduction:
      'What do "airport", "ice cream", and "check-in" have in common? English loves snapping two words together to build one clear new noun.',
    definition:
      'A compound noun is a single noun formed by combining two or more words into one unit of meaning, written as one closed word, two open words, or hyphenated words.',
    detailedEnglishExplanation:
      'Compound nouns appear in three spelling styles: closed ("notebook", "sunlight", "software"), open ("coffee shop", "post office", "high school"), and hyphenated ("mother-in-law", "check-up", "dry-cleaning"). Usually, the LAST word is the core noun and the first word specifies what kind ("a shoe shop" = a shop selling shoes; "a racehorse" = a horse for racing, NOT a "horse race"!). To pluralize compound nouns, normally pluralize the MAIN noun—at the end for most closed/open compounds ("bus stops", "toothbrushes"), or on the core noun in hyphenated compounds ("brothers-in-law", "passers-by").',
    rulesAndStructures: [
      {
        ruleTitle: 'Three Formats of Compound Nouns',
        pattern: 'Closed (bedroom) · Open (bus stop) · Hyphenated (father-in-law)',
        explanation:
          'New compounds often start open or hyphenated and gradually become one closed word over time (e.g., "e-mail" -> "email").',
        examples: ['Closed: airport, keyboard', 'Open: swimming pool, credit card', 'Hyphenated: runner-up, well-being'],
      },
      {
        ruleTitle: 'Pluralizing Compound Nouns',
        pattern: 'Pluralize the HEAD noun (the main noun carrying meaning)',
        explanation:
          'For "bus stops", "stop" is the head noun; for "sisters-in-law", "sister" is the head noun.',
        examples: ['two sisters-in-law (NOT sister-in-laws)', 'three swimming pools', 'four passerby -> passersby'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Common everyday compound nouns (classroom, breakfast, ice cream, bus stop).',
        explanation:
          'Notice how putting two familiar words together unlocks instant new vocabulary ("rain + coat = raincoat").',
        keyRules: [
          'The second word tells what the thing actually is ("teacup" = a cup for tea).',
          'Add -s to the end of simple closed/open compounds ("bedrooms", "ice creams").',
        ],
        examples: ['Wait at the bus stop.', 'She bought two notebooks.'],
      },
      Intermediate: {
        focus: 'Word order contrast ("chocolate milk" vs "milk chocolate") and hyphenated plurals.',
        explanation:
          'Order flips the meaning! And remember that the first modifier noun stays SINGULAR inside compounds ("a toothbrush", NEVER "a teethbrush"; "a shoe store", NOT "a shoes store").',
        keyRules: [
          'Keep the first noun singular: "bookstore" (not "booksstore"), "ticket counter" (not "tickets counter").',
          'Put -s on the chief noun in "mothers-in-law", "editors-in-chief", and "runners-up".',
        ],
        examples: [
          'She bought a new toothbrush at the drugstore.',
          'Both of my brothers-in-law work in engineering.',
        ],
      },
      Advanced: {
        focus: 'Compound nouns vs compound adjectives ("follow-up" noun vs "follow up" verb) and stress patterns.',
        explanation:
          'In speech, compound nouns usually place stronger stress on the FIRST element ("GREENhouse" = glass plant house vs "green HOUSE" = any house painted green). Also separate verb phrases ("check in", "follow up") from noun compounds ("check-in", "follow-up").',
        keyRules: [
          'Verb (two words, no hyphen): "Let’s follow up tomorrow." | Noun (hyphen/closed): "Send a follow-up email."',
          'Check modern dictionaries when unsure whether a newer tech compound is closed ("website") or hyphenated.',
        ],
        examples: [
          'Online check-in opens twenty-four hours before departure.',
          'The researchers scheduled a follow-up with all participants.',
        ],
      },
    },
    examples: ['notebook', 'bus stop', 'toothpaste', 'credit card', 'mother-in-law', 'check-in'],
    exampleSentences: [
      {
        english: 'We stopped at the post office near the railway station.',
        sentenceType: 'affirmative',
        usageContext: 'Open compound nouns in everyday directions',
        highlightFocus: 'post office, railway station',
        whyCorrect: 'Both two-word combinations function as single place nouns.',
      },
      {
        english: 'My sisters-in-law did not forget to pack extra toothbrushes.',
        sentenceType: 'negative',
        usageContext: 'Hyphenated plural + closed plural compound',
        highlightFocus: 'sisters-in-law, toothbrushes',
        whyCorrect: 'Pluralizes the head noun "sister" in "sisters-in-law" and adds -es to "toothbrush".',
      },
      {
        english: 'Where is the luggage drop-off desk inside the airport?',
        sentenceType: 'interrogative',
        usageContext: 'Hyphenated + closed compound nouns in a travel question',
        highlightFocus: 'drop-off, airport',
        whyCorrect: 'Uses compound nouns cleanly to describe airport locations.',
      },
    ],
    realLifeUsage: [
      'Navigating airports, shops, and websites ("boarding pass", "check-in", "shopping cart").',
      'Avoiding awkward plurals on modifiers ("shoe shop", not "shoes shop").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Phrasal Verb vs Compound Noun',
        differenceSummary:
          'As an action verb, write two separate words ("log in", "set up"); as a noun/adjective, close or hyphenate them ("login", "setup").',
        contrastExampleA: 'Verb: "Please log in to your account."',
        contrastExampleB: 'Compound Noun: "Keep your login details private."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'I need a new teethbrush and visited a shoes store.',
        correct: 'I need a new toothbrush and visited a shoe store.',
        why: 'The first modifying noun inside an English compound stays singular ("toothbrush", "shoe store").',
      },
      {
        incorrect: 'Both of my brother-in-laws live in Canada.',
        correct: 'Both of my brothers-in-law live in Canada.',
        why: 'In hyphenated compounds ending in a prepositional phrase, pluralize the main noun ("brothers"), not "law".',
      },
    ],
    guidedPractice: [
      {
        id: 'm03_t08_gp1',
        instruction: 'Form the correct plural of each compound noun.',
        prompt: '1) classroom | 2) bus stop | 3) mother-in-law | 4) runner-up',
        modelAnswer: '1) classrooms | 2) bus stops | 3) mothers-in-law | 4) runners-up.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm03_t08_ex1',
        type: 'multiple_choice',
        prompt: 'Which plural form is grammatically correct?',
        options: [
          'two teethbrushes',
          'three sister-in-laws',
          'two runners-up',
          'five booksstores',
        ],
        correctAnswer: 'two runners-up',
        hint: 'Pluralize the chief noun ("runner") and keep modifiers singular.',
        explanation: '"Runners-up" pluralizes the head noun "runner", whereas "teethbrushes", "sister-in-laws", and "booksstores" pluralize the wrong word.',
      },
      {
        id: 'm03_t08_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the compound noun error: "Please wait near the tickets counter inside the train station."',
        correctAnswer: 'Please wait near the ticket counter inside the train station.',
        acceptableAnswers: ['Please wait near the ticket counter inside the train station'],
        hint: 'Keep the modifying first word singular.',
        explanation: 'A counter for tickets is a "ticket counter", keeping "ticket" singular.',
      },
      {
        id: 'm03_t08_ex3',
        type: 'fill_in_blank',
        prompt: 'Choose the right spelling: "Did you complete the online ______ (check in / check-in)?"',
        correctAnswer: 'check-in',
        acceptableAnswers: ['check-in'],
        hint: 'After "the online", we need a noun, not a verb.',
        explanation: 'The noun form is hyphenated ("check-in"), while the verb action is two words ("check in").',
      },
    ],
    quiz: [
      {
        id: 'm03_t08_q1',
        question: 'What is the difference between a "houseboat" and a "boathouse"?',
        options: [
          'They mean the exact same thing.',
          'A houseboat is a boat used as a home; a boathouse is a building/house for storing boats.',
          'A houseboat is a verb; a boathouse is an adjective.',
          'Only "boathouse" is a real English compound.',
        ],
        correctIndex: 1,
        explanation: 'In English compound nouns, the FINAL word identifies what the object basically is.',
      },
      {
        id: 'm03_t08_q2',
        question: 'Which sentence uses the compound word correctly?',
        options: [
          'I need to backup my files tonight.',
          'I created a backup of my files tonight.',
          'I need a back up of my files.',
          'Please login with your password.',
        ],
        correctIndex: 1,
        explanation: 'As a noun ("a backup"), it is one word; as a verb, write two words ("back up my files", "log in").',
      },
    ],
    summary:
      'Compound nouns join words into closed, open, or hyphenated units—keep modifiers singular and pluralize the core head noun.',
  }),

  // 9. Singular and Plural Nouns (Regular & Irregular)
  buildGrammarLesson({
    id: 'en_gram_m03_t09',
    title: 'Singular and Plural Nouns (Regular & Irregular)',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 15,
    learningObjectives: [
      'Apply regular plural spelling rules (-s, -es, -ies, -ves) accurately.',
      'Memorize essential irregular plurals (children, people, men, women, feet, teeth, mice) and zero-change nouns (sheep, fish, deer).',
      'Handle words that are always plural (glasses, scissors, trousers) with plural verbs.',
    ],
    introduction:
      'Turning "one book" into "two books" is easy—but what about "box", "city", "knife", "child", or "sheep"? Knowing the core regular and irregular plural patterns prevents daily spelling and agreement slips.',
    definition:
      'Singular nouns refer to one person, place, or thing, while plural nouns refer to two or more, formed through regular -s/-es patterns or irregular word changes.',
    detailedEnglishExplanation:
      'Most English nouns add -s ("cups", "keys"). Add -es after s, sh, ch, x, or z ("buses", "dishes", "watches", "boxes"). For consonant + y, change y to -ies ("city -> cities"), but keep -s after vowel + y ("day -> days"). Many -f/-fe words shift to -ves ("knife -> knives", "leaf -> leaves"). Irregular nouns change internally ("man -> men", "woman -> women", "foot -> feet", "tooth -> teeth", "child -> children", "person -> people") or stay identical ("sheep", "deer", "series", "species"). Finally, paired objects like "scissors", "glasses", and "jeans" are always plural ("My glasses are on the desk").',
    rulesAndStructures: [
      {
        ruleTitle: 'Four Regular Plural Spelling Rules',
        pattern: 'Default: +s | -s/-sh/-ch/-x/-z: +es | Consonant+y: -ies | -f/-fe: -ves (many)',
        explanation:
          'Check the ending letters before adding the plural ending.',
        examples: ['book -> books', 'bus -> buses', 'story -> stories (vs toy -> toys)', 'shelf -> shelves'],
      },
      {
        ruleTitle: 'Irregular & Zero-Change Plurals',
        pattern: 'No -s added to irregular forms! (NEVER "childrens" or "peoples")',
        explanation:
          'Irregular plurals already show plural meaning—do not tack an extra -s onto "children", "women", "men", "teeth", or "sheep".',
        examples: ['one child -> two children', 'one tooth -> ten teeth', 'one sheep -> fifty sheep'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Regular -s/-es/-ies plus core everyday irregulars (children, men, women, people, feet, teeth).',
        explanation:
          'Practice spelling shifts for -ch/-sh/-x ("boxes", "dishes") and watch out for never adding -s to "children" or "people".',
        keyRules: [
          'Change consonant + y to -ies ("baby -> babies"), keep vowel + y as -ys ("boy -> boys").',
          'Say "five people", NOT "five peoples".',
        ],
        examples: ['Two buses arrived.', 'The children brushed their teeth.'],
      },
      Intermediate: {
        focus: '-f/-fe -> -ves, zero-change nouns, and plural-only pair nouns (scissors, jeans, glasses).',
        explanation:
          'Pair nouns with two blades or legs ("scissors", "trousers", "shorts", "glasses") ALWAYS take plural verbs—or count them with "a pair of".',
        keyRules: [
          'Say "Where ARE my glasses?" (not "Where is my glasses?"), or "Where is my pair of glasses?".',
          'Know zero-change nouns: sheep, deer, aircraft, series, species.',
        ],
        examples: [
          'These scissors are very sharp.',
          'Three deer crossed the quiet road.',
        ],
      },
      Advanced: {
        focus: 'Academic Latin/Greek plurals ("criteria", "phenomena", "analyses", "data").',
        explanation:
          'Formal academic nouns keep classical plurals: "criterion -> criteria", "phenomenon -> phenomena", "analysis -> analyses", "hypothesis -> hypotheses". Do not say "a criteria"!',
        keyRules: [
          'Singular: "one criterion", "one phenomenon" | Plural: "three criteria", "two phenomena".',
          'Note: "data" works as singular uncountable in everyday tech ("The data shows...") and plural in strict scientific style ("These data show...").',
        ],
        examples: [
          'The researchers evaluated three key criteria.',
          'Two independent analyses confirmed the same conclusion.',
        ],
      },
    },
    examples: ['boxes', 'cities', 'knives', 'children', 'women', 'sheep', 'criteria'],
    exampleSentences: [
      {
        english: 'Three women carried heavy boxes of fresh leaves into the hall.',
        sentenceType: 'affirmative',
        usageContext: 'Irregular plural + -es plural + -ves plural',
        highlightFocus: 'women, boxes, leaves',
        whyCorrect: 'Shows vowel-change irregular ("women"), -es after x ("boxes"), and -f -> -ves ("leaves").',
      },
      {
        english: 'Those scissors are not sharp enough to cut thick cardboard.',
        sentenceType: 'negative',
        usageContext: 'Always-plural pair noun with plural verb',
        highlightFocus: 'scissors are not',
        whyCorrect: 'Two-part tools ("scissors") always require plural verbs and demonstratives ("those").',
      },
      {
        english: 'How many sheep and deer live on that hillside?',
        sentenceType: 'interrogative',
        usageContext: 'Zero-change plural nouns in a question',
        highlightFocus: 'sheep, deer',
        whyCorrect: '"Sheep" and "deer" keep the same spelling in singular and plural.',
      },
    ],
    realLifeUsage: [
      'Shopping for clothing and glasses accurately ("These jeans fit well" / "a pair of sunglasses").',
      'Counting people and children naturally without adding extra -s.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Consonant + y vs Vowel + y Plurals',
        differenceSummary:
          'If a consonant sits right before -y, switch to -ies ("city -> cities"); if a vowel sits before -y, simply add -s ("key -> keys").',
        contrastExampleA: 'Consonant + y: "party -> parties", "country -> countries"',
        contrastExampleB: 'Vowel + y: "day -> days", "toy -> toys"',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Many womens and childrens visited the zoo.',
        correct: 'Many women and children visited the zoo.',
        why: '"Women" and "children" are already plural—never add -s.',
      },
      {
        incorrect: 'Where is my glasses? I put it on the table.',
        correct: 'Where are my glasses? I put them on the table.',
        why: '"Glasses", "scissors", and "trousers" take plural verbs ("are") and plural pronouns ("them").',
      },
    ],
    guidedPractice: [
      {
        id: 'm03_t09_gp1',
        instruction: 'Write the accurate plural form of each singular noun.',
        prompt: '1) tooth | 2) country | 3) shelf | 4) watch | 5) toy | 6) sheep',
        modelAnswer: '1) teeth | 2) countries | 3) shelves | 4) watches | 5) toys | 6) sheep.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm03_t09_ex1',
        type: 'fill_in_blank',
        prompt: 'Write the plural of "knife": "Please put the forks and ______ in the drawer."',
        correctAnswer: 'knives',
        acceptableAnswers: ['knives'],
        hint: 'Words ending in -fe commonly switch to -ves.',
        explanation: '"Knife" changes f -> v before adding -es: "knives".',
      },
      {
        id: 'm03_t09_ex2',
        type: 'multiple_choice',
        prompt: 'Which sentence uses irregular and pair plurals correctly?',
        options: [
          'My jeans is still wet.',
          'Ten sheeps grazed near the fence.',
          'Every child brushed their teeth before bed.',
          'We saw five deers in the forest.',
        ],
        correctAnswer: 'Every child brushed their teeth before bed.',
        hint: 'Remember: jeans take "are", and sheep/deer take no -s.',
        explanation: '"Teeth" is the correct irregular plural of "tooth".',
      },
      {
        id: 'm03_t09_ex3',
        type: 'sentence_correction',
        prompt: 'Fix the plural errors: "Two mans and three childs waited near the bus’s."',
        correctAnswer: 'Two men and three children waited near the buses.',
        acceptableAnswers: ['Two men and three children waited near the buses'],
        hint: 'Use irregular plurals for man/child and never use an apostrophe for plain plurals!',
        explanation: '"Men", "children", and "buses" (no apostrophe) are the standard plural forms.',
      },
    ],
    quiz: [
      {
        id: 'm03_t09_q1',
        question: 'Which plural spelling is CORRECT?',
        options: ['citys', 'keies', 'monkeys', 'knifes'],
        correctIndex: 2,
        explanation: '"Monkey" ends in vowel + y (e + y), so it simply adds -s: "monkeys".',
      },
      {
        id: 'm03_t09_q2',
        question: 'Which sentence handles an academic irregular plural properly?',
        options: [
          'That is an important criteria.',
          'We checked every criterions.',
          'Each criterion matters equally.',
          'Several phenomenons appeared.',
        ],
        correctIndex: 2,
        explanation: '"Criterion" is singular ("Each criterion"), and "criteria" is plural ("several criteria").',
      },
    ],
    summary:
      'Form plurals cleanly with -s/-es/-ies/-ves, keep irregulars like "children/women/teeth" free of extra -s, and give pair nouns like "glasses" plural verbs.',
  }),

  // 10. Possessive Nouns
  buildGrammarLesson({
    id: 'en_gram_m03_t10',
    title: 'Possessive Nouns',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Show ownership accurately using ’s for singular and irregular plural nouns.',
      'Place the apostrophe AFTER -s (s’) for regular plural nouns.',
      'Distinguish joint vs separate possession and use "of" phrases for non-living things naturally.',
    ],
    introduction:
      'One tiny apostrophe tells the reader whether a room belongs to ONE student ("the student’s desk") or MANY students ("the students’ desks").',
    definition:
      'A possessive noun uses an apostrophe (’s or s’) to show ownership, relationship, or close association with another noun.',
    detailedEnglishExplanation:
      'Follow three crystal-clear placement rules: (1) For ANY singular noun ("Ali", "the teacher", "the child", even singular words ending in -s like "the boss" -> "the boss’s office"), add ’s; (2) For regular plural nouns ALREADY ending in -s ("my parents", "the boys", "two weeks"), add ONLY an apostrophe after the s ("my parents’ house", "the boys’ team", "two weeks’ notice"); (3) For irregular plurals NOT ending in -s ("children", "women", "people"), add ’s ("children’s books"). Note: NEVER use an apostrophe simply to make a noun plural ("three laptops", NOT "three laptop’s")!',
    rulesAndStructures: [
      {
        ruleTitle: 'Apostrophe Placement Rule',
        pattern: 'Singular: noun + ’s | Regular plural (-s): nouns’ | Irregular plural: children’s',
        explanation:
          'Ask yourself first: Is the owner ONE or MORE THAN ONE? Write the owner word, THEN add ’s or just ’.',
        examples: ['one girl’s bag', 'two girls’ bags', 'the women’s shelter', 'the bus’s route'],
      },
      {
        ruleTitle: 'Joint vs Individual Ownership',
        pattern: 'Shared thing: Ali and Sara’s house | Separate things: Ali’s and Sara’s phones',
        explanation:
          'One ’s on the last name means shared ownership; ’s on both names means each owns a separate item.',
        examples: ['Nadia and Bilal’s wedding (one shared event)', 'Nadia’s and Bilal’s passports (two separate passports)'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Singular ’s ("Sara’s phone") and never putting apostrophes in plain plurals.',
        explanation:
          'Use ’s to show who owns something, and keep plain plural words apostrophe-free.',
        keyRules: [
          'Singular owner -> ’s ("my brother’s bike").',
          'Plain plural -> NO apostrophe ("I have two sisters", not "sister’s").',
        ],
        examples: ['That is the teacher’s pen.', 'Look at all those red apples.'],
      },
      Intermediate: {
        focus: 'Plural s’ vs irregular ’s, time/money expressions, and omitting repeated nouns.',
        explanation:
          'Time phrases also use possessive apostrophes ("today’s class", "a day’s work", "two days’ holiday"). When the owned item is obvious, you can drop the second noun ("at the doctor’s", "This book is Ali’s").',
        keyRules: [
          'Singular time: "today’s meeting", "an hour’s drive" | Plural time: "three weeks’ vacation".',
          'Inanimate objects often sound smoother with "of" ("the roof of the building", though "the city’s parks" and "the report’s summary" are also natural).',
        ],
        examples: [
          'It is a ten minutes’ walk from the station.',
          'We met at my grandparents’ house.',
        ],
      },
      Advanced: {
        focus: 'Joint vs individual possession, compound noun possessives, and style choices for names ending in -s.',
        explanation:
          'For compound nouns, place ’s at the very end ("my sister-in-law’s car"). For classical or personal names ending in -s ("Charles", "James"), modern style accepts "James’s book" (matching pronunciation) cleanly.',
        keyRules: [
          'Add ’s to the end of compound possessives ("the editor-in-chief’s note").',
          'Use double possessive cleanly when combining "of" + ’s ("a colleague of Nadia’s").',
        ],
        examples: [
          'Chris’s presentation impressed the board.',
          'Wait—he is an old friend of Tariq’s!',
        ],
      },
    },
    examples: ['Sara’s laptop', 'students’ lockers', 'children’s books', 'today’s weather', 'Nadia and Omar’s home'],
    exampleSentences: [
      {
        english: 'The students’ laptops were neatly arranged on the teacher’s desk.',
        sentenceType: 'affirmative',
        usageContext: 'Contrasting plural s’ with singular ’s',
        highlightFocus: 'students’ laptops, teacher’s desk',
        whyCorrect: 'Multiple students share/own laptops (s’), while one teacher owns the desk (’s).',
      },
      {
        english: 'We did not have time to visit the children’s museum yesterday.',
        sentenceType: 'negative',
        usageContext: 'Irregular plural possessive (’s)',
        highlightFocus: 'children’s',
        whyCorrect: 'Because "children" does not end in -s, add ’s ("children’s"), NOT childrens’.',
      },
      {
        english: 'Did you hear the manager’s announcement about tomorrow’s schedule?',
        sentenceType: 'interrogative',
        usageContext: 'Singular person + time possessive in a question',
        highlightFocus: 'manager’s, tomorrow’s',
        whyCorrect: 'Both singular nouns take ’s accurately.',
      },
    ],
    realLifeUsage: [
      'Writing clear workplace memos ("today’s agenda", "the clients’ feedback").',
      'Avoiding the super-common "grocer’s apostrophe" mistake on signs and menus ("Fresh mangoes", NOT "mango’s").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Plural vs Possessive (-s vs ’s vs s’)',
        differenceSummary:
          'Plain -s means more than one; ’s shows ownership by one; s’ shows ownership by several.',
        contrastExampleA: 'Plain plural: "Three doctors work here."',
        contrastExampleB: 'Plural possessive: "Look inside the doctors’ lounge."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'We visited the childrens’ section and bought two book’s.',
        correct: 'We visited the children’s section and bought two books.',
        why: 'Irregular plural "children" takes ’s ("children’s"), and plain plural "books" never takes an apostrophe.',
      },
      {
        incorrect: 'My two brother’s bikes are parked outside.',
        correct: 'My two brothers’ bikes are parked outside.',
        why: 'First spell the plural owner ("brothers"), then add the apostrophe after the s ("brothers’").',
      },
    ],
    guidedPractice: [
      {
        id: 'm03_t10_gp1',
        instruction: 'Rewrite each phrase using a clean possessive apostrophe.',
        prompt: '1) the toys belonging to the babies | 2) the office of my boss | 3) the coats of the men',
        modelAnswer: '1) the babies’ toys | 2) my boss’s office | 3) the men’s coats.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm03_t10_ex1',
        type: 'fill_in_blank',
        prompt: 'Write the possessive form of "parents": "I am staying at my ______ house this weekend."',
        correctAnswer: "parents'",
        acceptableAnswers: ['parents’', "parents'"],
        hint: '"Parents" is a regular plural ending in -s.',
        explanation: 'Add just an apostrophe after the final -s for regular plural possessives ("parents’").',
      },
      {
        id: 'm03_t10_ex2',
        type: 'multiple_choice',
        prompt: 'Which sentence shows that Ali and Zoya share ONE apartment together?',
        options: [
          'Ali’s and Zoya’s apartment is near the park.',
          'Ali and Zoya’s apartment is near the park.',
          'Alis and Zoyas’ apartment is near the park.',
          'Ali and Zoyas apartment is near the park.',
        ],
        correctAnswer: 'Ali and Zoya’s apartment is near the park.',
        hint: 'Joint ownership places ’s only on the second name.',
        explanation: '"Ali and Zoya’s" signals shared ownership of one apartment.',
      },
      {
        id: 'm03_t10_ex3',
        type: 'sentence_correction',
        prompt: 'Fix both apostrophe errors: "The girls’s shoes are next to the mens’ boots."',
        correctAnswer: 'The girls’ shoes are next to the men’s boots.',
        acceptableAnswers: [
          "The girls' shoes are next to the men's boots.",
          'The girls’ shoes are next to the men’s boots',
        ],
        hint: 'Regular plural "girls" takes s’; irregular plural "men" takes ’s.',
        explanation: 'Write "girls’" (regular plural) and "men’s" (irregular plural).',
      },
    ],
    quiz: [
      {
        id: 'm03_t10_q1',
        question: 'Which phrase correctly uses a plural possessive?',
        options: [
          'the womens’ club',
          'two week’s notice',
          'the employees’ lounge',
          'three student’s notebooks',
        ],
        correctIndex: 2,
        explanation: '"Employees" is a regular plural ending in -s, so the apostrophe follows the s: "employees’ lounge".',
      },
      {
        id: 'm03_t10_q2',
        question: 'Which sentence contains NO apostrophe mistake?',
        options: [
          'Fresh tomato’s are on sale today.',
          'All five laptop’s need charging.',
          'Today’s lesson covers possessive nouns.',
          'Check the childrens’ homework.',
        ],
        correctIndex: 2,
        explanation: '"Today’s lesson" correctly uses singular possessive ’s; the others abuse or misplace apostrophes.',
      },
    ],
    summary:
      'Use ’s for singular and irregular plural owners, s’ for regular plural owners, and never add an apostrophe just to make a noun plural.',
  }),

  // 11. Gender of Nouns
  buildGrammarLesson({
    id: 'en_gram_m03_t11',
    title: 'Gender of Nouns',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 11,
    learningObjectives: [
      'Classify English nouns into masculine, feminine, common, and neuter gender.',
      'Understand that English objects (sun, car, table, phone) are neuter ("it"), unlike gendered languages.',
      'Use inclusive, modern job titles ("firefighter", "police officer", "chairperson").',
    ],
    introduction:
      'In French, Arabic, or Urdu, even a "table" or "book" is masculine or feminine. Good news: in English, objects have NO grammatical gender—every chair, car, and phone is simply "it"!',
    definition:
      'Grammatical gender in English groups nouns by biological sex or lack of sex: masculine (male), feminine (female), common (either), and neuter (non-living things).',
    detailedEnglishExplanation:
      'English uses natural gender rather than grammatical gender. People and animals can be masculine ("father", "rooster", "nephew -> he") or feminine ("mother", "hen", "niece -> she"). Most modern professions and roles have common gender ("doctor", "teacher", "student", "cousin", "friend")—do NOT invent feminine endings like "doctress"! Everyday objects, places, and ideas are neuter ("laptop", "bridge", "happiness -> it"). Modern English also prefers gender-neutral role titles such as "flight attendant" instead of "stewardess" and "police officer" instead of "policeman".',
    rulesAndStructures: [
      {
        ruleTitle: 'Four Gender Categories in English',
        pattern: 'Masculine (he) · Feminine (she) · Common (he/she/they) · Neuter (it)',
        explanation:
          'Only living beings take "he" or "she" in standard modern English; non-living things take "it".',
        examples: ['Masculine: uncle, king', 'Feminine: aunt, queen', 'Common: engineer, neighbor', 'Neuter: notebook, river'],
      },
      {
        ruleTitle: 'Modern Inclusive Job Titles',
        pattern: 'Prefer gender-neutral titles for professions',
        explanation:
          'Modern workplace English uses single neutral titles for everyone regardless of gender.',
        examples: ['firefighter (not fireman)', 'chairperson / chair', 'flight attendant', 'server'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Common family pairs and remembering objects are ALWAYS "it" (neuter).',
        explanation:
          'Watch out for a very frequent mistake from other languages: never call your phone, book, car, or room "he" or "she" in neutral grammar—always use "it".',
        keyRules: [
          'Use "it" for objects, days, weather, and ideas.',
          'Remember common nouns like "cousin", "friend", and "teacher" fit any gender.',
        ],
        examples: ['Where is my bag? It is on the chair.', 'My cousin is a doctor.'],
      },
      Intermediate: {
        focus: 'Inclusive modern vocabulary and matching pronouns cleanly.',
        explanation:
          'Traditional pairs like "waiter/waitress" or "actor/actress" still exist, though many modern speakers prefer "actor" and "flight attendant" for all.',
        keyRules: [
          'Avoid outdated workplace terms ("policeman", "businessman") when speaking generally—say "police officer" or "businessperson/executive".',
          'Use "it" for countries and ships in standard modern prose.',
        ],
        examples: [
          'A police officer helped the lost traveler.',
          'Both actors delivered thoughtful performances.',
        ],
      },
      Advanced: {
        focus: 'Stylistic personification in literature vs strict neutral register in reports.',
        explanation:
          'Poetry or informal speech occasionally personifies ships or classic cars as "she", yet in news, academic, and business English keep non-living nouns strictly neuter ("it / its").',
        keyRules: [
          'Keep institutional and geographic nouns neuter ("The country revised its policy").',
          'Pair common-gender job nouns with singular "they" when the individual’s gender is unknown.',
        ],
        examples: [
          'Every applicant should bring their identification card.',
          'The committee elected a new chairperson last week.',
        ],
      },
    },
    examples: ['uncle / aunt', 'nephew / niece', 'teacher (common)', 'laptop (neuter)', 'police officer'],
    exampleSentences: [
      {
        english: 'My cousin works as a software engineer, and she loves problem-solving.',
        sentenceType: 'affirmative',
        usageContext: 'Common-gender nouns ("cousin", "engineer") clarified by context',
        highlightFocus: 'cousin, engineer',
        whyCorrect: '"Cousin" and "engineer" apply equally to any person.',
      },
      {
        english: 'I checked the printer, and it still does not have enough paper.',
        sentenceType: 'negative',
        usageContext: 'Neuter object using "it"',
        highlightFocus: 'printer ... it',
        whyCorrect: 'Non-living objects always take the neuter pronoun "it".',
      },
      {
        english: 'Did the flight attendant ask everyone to fasten their seatbelts?',
        sentenceType: 'interrogative',
        usageContext: 'Modern gender-neutral profession title',
        highlightFocus: 'flight attendant',
        whyCorrect: 'Uses modern inclusive terminology naturally.',
      },
    ],
    realLifeUsage: [
      'Referring naturally to objects with "it" instead of transferring "he/she" from another language.',
      'Writing inclusive CVs, job listings, and workplace emails.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Common-Gender Noun vs Gender-Specific Noun',
        differenceSummary:
          'Common-gender nouns ("parent", "sibling", "guest") describe anyone; gender-specific nouns ("mother", "brother", "hostess") specify male or female.',
        contrastExampleA: 'Specific: "My niece and nephew visited."',
        contrastExampleB: 'Common: "Two young guests visited."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Look at my new phone; he has a bright screen.',
        correct: 'Look at my new phone; it has a bright screen.',
        why: 'In English, objects like "phone", "table", and "moon" are neuter and take "it".',
      },
      {
        incorrect: 'My aunt is a very skilled lady doctoress.',
        correct: 'My aunt is a very skilled doctor.',
        why: '"Doctor" is already common gender for women and men; "doctoress" does not exist.',
      },
    ],
    guidedPractice: [
      {
        id: 'm03_t11_gp1',
        instruction: 'Classify each noun as Masculine, Feminine, Common, or Neuter.',
        prompt: '1) bridge | 2) niece | 3) architect | 4) nephew',
        modelAnswer: '1) Neuter | 2) Feminine | 3) Common | 4) Masculine.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm03_t11_ex1',
        type: 'identify_form',
        prompt: 'Which noun has COMMON gender (can refer to either male or female)?',
        options: ['brother', 'empress', 'journalist', 'rooster'],
        correctAnswer: 'journalist',
        hint: 'Pick the word that works equally for anyone in that profession.',
        explanation: '"Journalist" has common gender, while brother/rooster are masculine and empress is feminine.',
      },
      {
        id: 'm03_t11_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the gender pronoun mistake: "I lost my watch yesterday, and she was a gift from my father."',
        correctAnswer: 'I lost my watch yesterday, and it was a gift from my father.',
        acceptableAnswers: ['I lost my watch yesterday, and it was a gift from my father'],
        hint: 'A watch is a non-living object (neuter).',
        explanation: 'Use "it" for all non-living objects in English.',
      },
      {
        id: 'm03_t11_ex3',
        type: 'multiple_choice',
        prompt: 'Which job title is the preferred modern gender-neutral form?',
        options: ['fireman', 'policeman', 'firefighter', 'stewardess'],
        correctAnswer: 'firefighter',
        hint: 'Choose the inclusive title ending in -fighter.',
        explanation: '"Firefighter" works inclusively for any person in the role.',
      },
    ],
    quiz: [
      {
        id: 'm03_t11_q1',
        question: 'In standard English, what gender do "book", "sun", "chair", and "car" have?',
        options: ['Masculine', 'Feminine', 'Neuter', 'Common'],
        correctIndex: 2,
        explanation: 'All non-living things in English are neuter and take the pronoun "it".',
      },
      {
        id: 'm03_t11_q2',
        question: 'Which pair lists masculine and feminine family nouns accurately?',
        options: [
          'cousin / cousiness',
          'nephew / niece',
          'doctor / doctoress',
          'student / studentess',
        ],
        correctIndex: 1,
        explanation: '"Nephew" (male) and "niece" (female) are real English pairs; doctor, cousin, and student are common gender.',
      },
    ],
    summary:
      'English uses natural gender: living beings take masculine/feminine/common forms, objects take neuter "it", and modern roles favor inclusive titles.',
  }),

  // 12. Material Nouns
  buildGrammarLesson({
    id: 'en_gram_m03_t12',
    title: 'Material Nouns',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 12,
    learningObjectives: [
      'Identify material nouns naming raw substances or matter used to make things (gold, cotton, wood, glass, water).',
      'Keep material nouns uncountable (singular verb, no a/an, no -s) when naming the raw substance.',
      'Distinguish a material noun ("made of glass") from a countable object made from it ("a drinking glass").',
    ],
    introduction:
      'A ring is made of gold, a shirt is made of cotton, and a window is made of glass. Words that name the raw stuff things are made from are called material nouns.',
    definition:
      'A material noun names a physical substance, element, or raw ingredient (such as gold, cotton, iron, plastic, wood, or milk) from which other objects or products are made.',
    detailedEnglishExplanation:
      'Because material nouns refer to substances rather than individual objects, they follow uncountable noun rules: use singular verbs ("Gold is valuable"), do NOT add -s ("furniture made of wood", NOT "woods"), and do NOT put "a/an" before the raw material ("Cotton breathes well", NOT "A cotton breathes well"). Pay special attention to "made of" (when you can still recognize the material: "a table made of wood") vs "made from" (when the original substance transforms chemically/physically: "paper is made from wood", "butter is made from milk"). Also notice nouns that switch role when naming a finished countable item ("glass" material vs "two glasses" for drinking).',
    rulesAndStructures: [
      {
        ruleTitle: 'Grammar of Material Nouns',
        pattern: 'Material Noun (no a/an, no -s) + Singular Verb',
        explanation:
          'Treat raw substances as uncountable mass nouns when speaking generally.',
        examples: ['Plastic takes years to decompose.', 'Copper conducts electricity efficiently.'],
      },
      {
        ruleTitle: 'Made Of vs Made From',
        pattern: 'Made OF = material stays visible | Made FROM = material is transformed',
        explanation:
          'A wooden chair still looks like wood ("made of wood"); glass or paper transforms its raw ingredient ("made from sand / wood pulp").',
        examples: ['This scarf is made of silk.', 'Cheese is made from milk.'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Everyday materials (wood, plastic, cotton, paper, gold, water) with singular verbs.',
        explanation:
          'Say "a wooden spoon" or "made of wood"—never "made of a wood".',
        keyRules: [
          'Do not put "a" or "-s" on materials like "cotton", "iron", or "silver".',
          'Pair raw materials with "is/was", not "are/were".',
        ],
        examples: ['This bottle is made of glass.', 'Gold is expensive.'],
      },
      Intermediate: {
        focus: '"Made of" vs "made from", and material nouns shifting to countable finished objects.',
        explanation:
          'Compare "The window is made of glass" (uncountable material) with "Please bring three water glasses" (countable objects). Similarly, "wood" (material) vs "a forest/woods", "paper" (material) vs "a newspaper / a research paper".',
        keyRules: [
          'Use "made of" when the original substance remains clear ("leather shoes").',
          'Use "made from" when processing transforms the material ("wine is made from grapes", "bread is made from wheat").',
        ],
        examples: [
          'Traditional pots are made of clay.',
          'Recycled notebooks are made from old paper.',
        ],
      },
      Advanced: {
        focus: 'Scientific/industrial materials and countable subtypes ("rare metals", "herbal teas").',
        explanation:
          'Material nouns normally stay singular, yet pluralize cleanly when distinguishing different TYPES or varieties ("natural fibers such as wool and linen", "precious metals", "industrial plastics").',
        keyRules: [
          'Pluralize material nouns ONLY when emphasizing distinct varieties or categories ("healthy oils like olive and canola oil").',
          'Use material adjectives accurately ("wooden" vs "wood", "golden" vs "gold" literal vs figurative).',
        ],
        examples: [
          'Engineers tested several lightweight alloys for the frame.',
          'Her speech offered golden advice (figurative) vs a gold ring (literal metal).',
        ],
      },
    },
    examples: ['gold', 'cotton', 'wood', 'plastic', 'iron', 'clay', 'silk'],
    exampleSentences: [
      {
        english: 'Breathable cotton is ideal for summer shirts.',
        sentenceType: 'affirmative',
        usageContext: 'Material noun as uncountable subject',
        highlightFocus: 'cotton is',
        whyCorrect: 'Takes zero article ("cotton", not "a cotton") and singular verb "is".',
      },
      {
        english: 'This lightweight frame does not contain any heavy iron.',
        sentenceType: 'negative',
        usageContext: 'Material noun in negative statement',
        highlightFocus: 'iron',
        whyCorrect: 'Refers to the raw metal substance in singular uncountable form.',
      },
      {
        english: 'Is that warm sweater made of wool or synthetic fiber?',
        sentenceType: 'interrogative',
        usageContext: '"Made of" question asking about visible garment material',
        highlightFocus: 'made of wool',
        whyCorrect: 'Uses "made of" because the wool fibers remain visibly wool.',
      },
    ],
    realLifeUsage: [
      'Shopping for clothes, furniture, and kitchenware ("Is this pan stainless steel or aluminum?").',
      'Explaining how everyday products are crafted ("Paper is made from wood").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Material Noun vs Countable Object Noun',
        differenceSummary:
          'The raw material stays uncountable without a/an; a finished item made from it can be countable.',
        contrastExampleA: 'Material: "Iron rusts easily in damp air."',
        contrastExampleB: 'Countable item: "I bought a steam iron for clothes."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'These comfortable shirts are made of a cottons.',
        correct: 'These comfortable shirts are made of cotton.',
        why: 'Material nouns take neither "a" nor plural -s when naming the raw substance.',
      },
      {
        incorrect: 'Paper is made of wood (when processed from pulp).',
        correct: 'Paper is made from wood.',
        why: 'Because wood undergoes chemical/mechanical transformation into paper, English prefers "made from".',
      },
    ],
    guidedPractice: [
      {
        id: 'm03_t12_gp1',
        instruction: 'Choose "made of" or "made from" and keep material nouns uncountable.',
        prompt: '1) This dining table is ______ solid oak. | 2) Butter is ______ fresh cream.',
        modelAnswer: '1) made of solid oak | 2) made from fresh cream.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm03_t12_ex1',
        type: 'fill_in_blank',
        prompt: 'Choose the right preposition: "Most yogurt is made ______ (of / from) milk."',
        correctAnswer: 'from',
        acceptableAnswers: ['from'],
        hint: 'Does yogurt still look like liquid milk, or has it transformed?',
        explanation: 'When the original ingredient changes form completely, use "made from".',
      },
      {
        id: 'm03_t12_ex2',
        type: 'multiple_choice',
        prompt: 'In which sentence is "glass" used as an uncountable MATERIAL noun?',
        options: [
          'Please pass me two clean glasses.',
          'She dropped a glass on the tile.',
          'The artisan shaped melted glass into a vase.',
          'I drank a glass of water.',
        ],
        correctAnswer: 'The artisan shaped melted glass into a vase.',
        hint: 'Look for "glass" referring to the raw substance without "a" or plural "-es".',
        explanation: '"Melted glass" names the raw material itself rather than a drinking cup.',
      },
      {
        id: 'm03_t12_ex3',
        type: 'sentence_correction',
        prompt: 'Correct the material noun error: "Silver and gold are precious metal that never rusts like an iron."',
        correctAnswer: 'Silver and gold are precious metals that never rust like iron.',
        acceptableAnswers: ['Silver and gold are precious metals that never rust like iron'],
        hint: 'Remove "an" before raw material "iron", and pluralize "metal" for two items ("Silver and gold").',
        explanation: 'Raw material "iron" takes no "a/an", while the pair "Silver and gold" are two "metals".',
      },
    ],
    quiz: [
      {
        id: 'm03_t12_q1',
        question: 'Which phrase uses a material noun properly?',
        options: [
          'a ring made of a gold',
          'bowls made of clays',
          'a scarf made of pure silk',
          'desks made of woods',
        ],
        correctIndex: 2,
        explanation: '"Pure silk" stays singular without "a" or -s.',
      },
      {
        id: 'm03_t12_q2',
        question: 'When should you prefer "made of" over "made from"?',
        options: [
          'When the raw material is transformed completely (e.g., paper from trees)',
          'When the original material is still clearly present/visible (e.g., a wooden chair)',
          'Only with food items',
          'Only in passive questions',
        ],
        correctIndex: 1,
        explanation: '"Made of" is used when the material remains visibly intact; "made from" when it transforms.',
      },
    ],
    summary:
      'Material nouns name raw substances (gold, cotton, wood, clay), follow uncountable singular rules, and pair with "made of" (intact) or "made from" (transformed).',
  }),

  // 13. Gerunds Used as Nouns
  buildGrammarLesson({
    id: 'en_gram_m03_t13',
    title: 'Gerunds Used as Nouns',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 15,
    learningObjectives: [
      'Recognize Verb + -ing forms acting as nouns (gerunds) in subject, object, and preposition-object roles.',
      'Pair gerund subjects consistently with singular verbs ("Swimming IS refreshing").',
      'Distinguish a gerund noun ("Reading helps me") from a continuous verb ("She is reading").',
    ],
    introduction:
      'Want to turn any action into a topic you can talk about? Just add -ing! In "Walking every day improves health", "Walking" looks like a verb, yet acts completely like a noun.',
    definition:
      'A gerund is the -ing form of a verb (base verb + -ing) functioning as a noun—acting as a subject, direct object, subject complement, or object of a preposition.',
    detailedEnglishExplanation:
      'How do you spot a gerund noun? Replace the -ing phrase mentally with "it" or "something": in "Learning English takes patience", "It takes patience" makes total sense—so "Learning English" is a gerund noun phrase! Even when a gerund phrase includes plural objects ("Reading English books"), the gerund itself ("Reading") is the head subject, so it takes a SINGULAR verb ("Reading English books IS fun", NOT "are fun"). Also remember that after any preposition ("before", "after", "for", "without", "good at"), verbs MUST take the gerund -ing form.',
    rulesAndStructures: [
      {
        ruleTitle: 'Four Noun Positions of Gerunds',
        pattern: 'Subject | Direct Object | After "be" | After Preposition',
        explanation:
          'Gerunds go anywhere an ordinary noun can sit.',
        examples: [
          'Subject: "Cooking relaxes me."',
          'Object: "I enjoy cooking."',
          'After preposition: "She is great at cooking."',
        ],
      },
      {
        ruleTitle: 'Gerund Subject Takes Singular Verb',
        pattern: '[Verb-ing (+ plural words)] + Singular Verb (is / was / helps)',
        explanation:
          'Even if a plural noun follows the gerund ("Collecting old coins"), the action itself is one singular activity.',
        examples: ['Writing daily notes improves vocabulary.', 'Watching English movies helps listening.'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Gerunds as simple subjects and after "like / love / enjoy / hate".',
        explanation:
          'Remember: after "enjoy" and prepositions ("good at", "thank you for"), always use Verb-ing.',
        keyRules: [
          'Say "I enjoy reading" (NOT "I enjoy to read").',
          'Always use singular verb after -ing subjects ("Swimming is fun").',
        ],
        examples: ['Swimming is great exercise.', 'We enjoy practicing together.'],
      },
      Intermediate: {
        focus: 'Gerunds after prepositions ("interested in", "look forward to") and singular verb agreement.',
        explanation:
          'Be careful with phrases where "to" is a PREPOSITION rather than an infinitive marker—especially "look forward to", "used to" (accustomed to), and "object to": follow them with -ing ("I look forward to meeting you")!',
        keyRules: [
          'Say "I look forward to hearing from you" (NOT "...to hear").',
          'In "Baking fresh loaves takes time", match the verb to "Baking" (takes), NOT "loaves".',
        ],
        examples: [
          'He improved quickly by listening to podcasts daily.',
          'Checking every answer takes only two minutes.',
        ],
      },
      Advanced: {
        focus: 'Possessives before gerunds ("I appreciate your helping") and gerund vs nominalized noun.',
        explanation:
          'In formal style, place a possessive determiner before a gerund when specifying who did the action ("We appreciated his arriving early", conversational: "him arriving early").',
        keyRules: [
          'Use possessive + gerund in formal writing ("Their joining the team boosted morale").',
          'Use "not + gerund" for negative gerund phrases ("Not checking the schedule caused the delay").',
        ],
        examples: [
          'Not backing up the files cost the studio hours of work.',
          'I deeply appreciate your taking time to review the draft.',
        ],
      },
    },
    examples: ['Swimming is healthy', 'enjoy reading', 'good at explaining', 'before leaving'],
    exampleSentences: [
      {
        english: 'Speaking aloud for ten minutes daily builds strong confidence.',
        sentenceType: 'affirmative',
        usageContext: 'Gerund phrase as singular subject',
        highlightFocus: 'Speaking aloud ... builds',
        whyCorrect: '"Speaking" is the noun subject, so singular verb "builds" agrees with it.',
      },
      {
        english: 'She left the office without turning off the air conditioner.',
        sentenceType: 'negative',
        usageContext: 'Gerund as object of preposition "without"',
        highlightFocus: 'without turning off',
        whyCorrect: 'Prepositions require a noun or gerund object, never a base verb.',
      },
      {
        english: 'Do you mind closing the window for a moment?',
        sentenceType: 'interrogative',
        usageContext: 'Gerund after verb "mind"',
        highlightFocus: 'mind closing',
        whyCorrect: 'The verb "mind" always takes a gerund (-ing), not an infinitive ("to close").',
      },
    ],
    realLifeUsage: [
      'Closing emails politely ("I look forward to hearing from you").',
      'Describing hobbies, routines, and healthy habits naturally ("Cooking at home saves money").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Gerund (Noun) vs Present Participle (Verb/Adjective)',
        differenceSummary:
          'Both end in -ing: a gerund acts as a NOUN ("Reading is fun"); a present participle forms continuous tenses or acts as an adjective ("She is reading a fascinating book").',
        contrastExampleA: 'Gerund Noun: "Running every morning keeps me energized."',
        contrastExampleB: 'Continuous Verb: "He is running toward the bus stop."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'I look forward to meet you next Monday.',
        correct: 'I look forward to meeting you next Monday.',
        why: 'Here "to" is a preposition, so it requires the gerund noun "meeting".',
      },
      {
        incorrect: 'Learning new grammar rules are easier with clear examples.',
        correct: 'Learning new grammar rules is easier with clear examples.',
        why: 'The subject is the singular gerund "Learning", not "rules"—use "is".',
      },
    ],
    guidedPractice: [
      {
        id: 'm03_t13_gp1',
        instruction: 'Complete each sentence with the correct gerund noun form.',
        prompt: '1) Thank you for ______ (help) me. | 2) ______ (write) short notes every day ______ (improve) memory.',
        modelAnswer: '1) helping | 2) Writing short notes every day improves memory.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm03_t13_ex1',
        type: 'fill_in_blank',
        prompt: 'Choose the right verb: "Solving math puzzles ______ (keep / keeps) your mind sharp."',
        correctAnswer: 'keeps',
        acceptableAnswers: ['keeps'],
        hint: 'Match the verb to the singular action "Solving", not "puzzles".',
        explanation: 'Gerund subjects always take singular verbs ("keeps").',
      },
      {
        id: 'm03_t13_ex2',
        type: 'identify_form',
        prompt: 'In which sentence is "baking" acting as a GERUND NOUN rather than part of a continuous verb?',
        options: [
          'Grandma is baking fresh bread right now.',
          'They were baking cookies all afternoon.',
          'Baking bread at home smells wonderful.',
          'We will be baking tomorrow morning.',
        ],
        correctAnswer: 'Baking bread at home smells wonderful.',
        hint: 'Find the sentence where "Baking..." can be replaced by "It".',
        explanation: 'In "Baking bread at home smells wonderful", "Baking..." is the subject noun before "smells".',
      },
      {
        id: 'm03_t13_ex3',
        type: 'sentence_correction',
        prompt: 'Fix the error: "She apologized for forget to lock the front gate."',
        correctAnswer: 'She apologized for forgetting to lock the front gate.',
        acceptableAnswers: ['She apologized for forgetting to lock the front gate'],
        hint: 'Preposition "for" must be followed by a gerund (-ing).',
        explanation: 'Change base "forget" to gerund noun "forgetting" after the preposition "for".',
      },
    ],
    quiz: [
      {
        id: 'm03_t13_q1',
        question: 'Which email closing uses a gerund accurately?',
        options: [
          'I look forward to hear from you soon.',
          'I look forward to hearing from you soon.',
          'I look forward for hear from you soon.',
          'I am looking forward to heard from you.',
        ],
        correctIndex: 1,
        explanation: '"Look forward to" ends with a preposition, so the gerund "hearing" is required.',
      },
      {
        id: 'm03_t13_q2',
        question: 'Why does "Watching English documentaries helps my vocabulary" use "helps" instead of "help"?',
        options: [
          'Because "vocabulary" is plural',
          'Because the gerund subject "Watching..." is grammatically singular',
          'Because "English" is a proper noun',
          'Because "documentaries" is uncountable',
        ],
        correctIndex: 1,
        explanation: 'A gerund phrase acting as subject represents one activity and takes a singular verb.',
      },
    ],
    summary:
      'Gerunds are Verb + -ing forms acting as nouns—they follow prepositions and verbs like "enjoy/mind", and take singular verbs when used as subjects.',
  }),

  // 14. Common Mistakes with Nouns
  buildGrammarLesson({
    id: 'en_gram_m03_t14',
    title: 'Common Mistakes with Nouns',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Audit and fix the top 6 real-world noun mistakes across countability, plurals, possessives, and articles.',
      'Choose singular vs plural verbs cleanly for tricky nouns ("news", "police", "glasses", "everyone").',
      'Keep modifying nouns singular inside compound phrases ("two-week course", "ticket office").',
    ],
    introduction:
      'Even intermediate English speakers trip over the same half-dozen noun traps—like "informations", "childrens", "police is", or "three weeks holiday" without an apostrophe. Let’s clear them out for good.',
    definition:
      'Common noun errors occur when learners apply countable plural rules to uncountable nouns, misuse apostrophes, omit determiners, or mismatch singular/plural verbs on tricky nouns.',
    detailedEnglishExplanation:
      'Review this high-impact noun checklist: (1) Never add -s to uncountable nouns (advice, information, furniture, luggage, equipment, homework, research); (2) Never double-pluralize irregulars ("women", "children", "people"); (3) Never put apostrophes in simple plurals ("apples", NOT "apple’s"); (4) Always give singular countable nouns a determiner ("a job", NOT bare "job"); (5) Use singular verbs for "news", "mathematics", "physics", and gerund subjects, yet plural verbs for "police", "scissors", "glasses", and "trousers"; (6) Keep modifying nouns singular inside hyphenated measurements ("a five-minute break").',
    rulesAndStructures: [
      {
        ruleTitle: '6-Point Noun Self-Check',
        pattern: 'Countability · Irregular Plural · Apostrophe · Determiner · Verb Agreement · Compound Modifier',
        explanation:
          'Scanning a sentence through these six checkpoints catches almost every noun mistake before you send an email.',
        examples: ['two pieces of advice (not advices)', 'five-year plan (not five-years plan)'],
      },
      {
        ruleTitle: 'Plural-Looking Singulars vs Singular-Looking Plurals',
        pattern: 'Singular: news, physics, economics | Plural: police, cattle, people',
        explanation:
          'Check meaning and usage rather than trusting only whether a word ends in -s.',
        examples: ['Economics is fascinating.', 'The police are investigating.'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Fixing "informations/advices", "childrens", and missing "a/the".',
        explanation:
          'Master the biggest everyday wins: drop -s from "advice/information/homework" and always include "a/an" before singular countable nouns.',
        keyRules: [
          'Say "some information", "some homework", "a good job".',
          'Say "children", "people", "women"—never add -s.',
        ],
        examples: ['I found helpful information online.', 'She got a great job!'],
      },
      Intermediate: {
        focus: 'Compound measurement nouns, tricky agreements ("news/police/glasses"), and apostrophes.',
        explanation:
          'Watch pairs like "a two-hour flight" (hyphenated before noun = singular "hour") vs "two hours" (plain noun = plural). Also remember "scissors/glasses are", "news is".',
        keyRules: [
          'Hyphenated modifier before noun stays singular: "a 20-page report".',
          'Use "fewer + countable" ("fewer cars") and "less + uncountable" ("less noise").',
        ],
        examples: [
          'We took a ten-minute break.',
          'There is less traffic today and fewer delays.',
        ],
      },
      Advanced: {
        focus: 'Academic mass nouns ("research/evidence/legislation") and Latin singular/plural precision.',
        explanation:
          'Academic essays frequently falter on "criterion/criteria", "phenomenon/phenomena", "a large amount of + uncountable" vs "a large number of + countable".',
        keyRules: [
          'Use "a number of + plural countable" ("a number of studies") vs "an amount of + uncountable" ("a large amount of data").',
          'Never treat "criteria" or "phenomena" as singular ("one criterion", NOT "one criteria").',
        ],
        examples: [
          'A growing number of studies confirm the effectiveness of spaced practice.',
          'This phenomenon deserves further research.',
        ],
      },
    },
    examples: ['news is', 'police are', 'ten-minute walk', 'advice (no -s)', 'fewer errors'],
    exampleSentences: [
      {
        english: 'After a ten-minute walk, we found some useful information at the ticket office.',
        sentenceType: 'affirmative',
        usageContext: 'Hyphenated singular modifier + uncountable noun + singular compound modifier',
        highlightFocus: 'ten-minute, information, ticket office',
        whyCorrect: 'Keeps "minute" and "ticket" singular as modifiers and leaves "information" uncountable.',
      },
      {
        english: 'The news about the road repairs is not bad at all.',
        sentenceType: 'negative',
        usageContext: 'Uncountable "news" taking singular verb',
        highlightFocus: 'news ... is not',
        whyCorrect: '"News" takes singular "is", never "are".',
      },
      {
        english: 'Are your new glasses comfortable for reading?',
        sentenceType: 'interrogative',
        usageContext: 'Always-plural pair noun in a question',
        highlightFocus: 'Are ... glasses',
        whyCorrect: '"Glasses" requires plural verb "Are".',
      },
    ],
    realLifeUsage: [
      'Editing resumes, cover letters, and university essays cleanly.',
      'Speaking confidently without common uncountable or plural slips.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Fewer vs Less & Number vs Amount',
        differenceSummary:
          'Use "fewer" and "a number of" with countable plurals; use "less" and "an amount of" with uncountable mass nouns.',
        contrastExampleA: 'Countable: "We had fewer meetings and a small number of calls."',
        contrastExampleB: 'Uncountable: "We had less stress and a small amount of noise."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'We enjoyed a three-days trip and saw many peoples.',
        correct: 'We enjoyed a three-day trip and saw many people.',
        why: 'Hyphenated modifiers before nouns stay singular ("three-day"), and "people" already means plural individuals.',
      },
      {
        incorrect: 'There were less students in class today because the news were worrying.',
        correct: 'There were fewer students in class today because the news was worrying.',
        why: 'Plural countable "students" takes "fewer", while uncountable "news" takes singular "was".',
      },
    ],
    guidedPractice: [
      {
        id: 'm03_t14_gp1',
        instruction: 'Spot and repair ALL THREE noun mistakes in this sentence.',
        prompt: 'The teacher gave us helpful advices during our two-hours workshop for childrens.',
        modelAnswer: 'The teacher gave us helpful advice during our two-hour workshop for children.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm03_t14_ex1',
        type: 'sentence_correction',
        prompt: 'Fix the noun errors: "My friend bought new furnitures and a five-years warranty."',
        correctAnswer: 'My friend bought new furniture and a five-year warranty.',
        acceptableAnswers: ['My friend bought new furniture and a five-year warranty'],
        hint: 'Uncountable "furniture" takes no -s, and hyphenated "five-year" before a noun stays singular.',
        explanation: '"Furniture" is uncountable, and compound measurement modifiers stay singular before nouns.',
      },
      {
        id: 'm03_t14_ex2',
        type: 'multiple_choice',
        prompt: 'Which sentence has ZERO noun mistakes?',
        options: [
          'The police is asking questions near the station.',
          'We need less plastic bags in supermarkets.',
          'Her scissors are sitting next to the red notebook.',
          'Please share all your homeworks with me.',
        ],
        correctAnswer: 'Her scissors are sitting next to the red notebook.',
        hint: 'Check "police" (plural), "bags" (fewer), "scissors" (plural), and "homework" (uncountable).',
        explanation: '"Scissors" is a plural-only pair noun, so "are" matches accurately.',
      },
      {
        id: 'm03_t14_ex3',
        type: 'fill_in_blank',
        prompt: 'Choose the right form: "That is the main ______ (criterion / criteria) for passing the course."',
        correctAnswer: 'criterion',
        acceptableAnswers: ['criterion'],
        hint: '"The main..." refers to one singular standard.',
        explanation: '"Criterion" is singular; "criteria" is plural.',
      },
    ],
    quiz: [
      {
        id: 'm03_t14_q1',
        question: 'Which sentence uses uncountable and countable nouns accurately?',
        options: [
          'We received fewer emails and less spam today.',
          'We received less emails and fewer spam today.',
          'We received fewer mail and less emails today.',
          'We received many informations today.',
        ],
        correctIndex: 0,
        explanation: '"Emails" is countable ("fewer") and "spam" is uncountable ("less").',
      },
      {
        id: 'm03_t14_q2',
        question: 'Choose the correct fix for "Three woman’s forgot their scarf at the cafe."',
        options: [
          'Three womens forgot their scarfs at the cafe.',
          'Three women forgot their scarves at the cafe.',
          'Three women’s forgot their scarves at the cafe.',
          'Three woman forgot their scarf at the cafe.',
        ],
        correctIndex: 1,
        explanation: 'Plain plural of "woman" is "women" (no apostrophe!), and plural of "scarf" is "scarves".',
      },
    ],
    summary:
      'Audit nouns by checking countability, irregular plurals, apostrophe placement, determiners, tricky singular/plural verbs, and singular compound modifiers.',
  }),
];
