import { AcademyLessonContentSchema } from '../../types/englishAcademy';
import { buildGrammarLesson } from './lessonBuilder';

export const MODULE_16_LESSONS: AcademyLessonContentSchema[] = [
  buildGrammarLesson({
    id: 'en_gram_m16_t01',
    title: 'Introduction to Active and Passive Voice',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Distinguish active voice (subject performs action) from passive voice (subject receives action).',
      'Form core passive structures using the formula "BE + Past Participle (V3)".',
      'Recognize why intransitive verbs (sleep, arrive, happen) cannot be turned into passive sentences.',
    ],
    introduction:
      'Compare "A local architect designed the bridge" with "The bridge was designed by a local architect." Both report the same fact, yet shift the spotlight from the person to the structure itself. Mastering voice lets you control emphasis in speaking and formal writing.',
    definition:
      'Voice shows the relationship between the grammatical subject and the verb: in active voice, the subject performs the action; in passive voice, the receiver (object) of a transitive verb becomes the subject, paired with "be + past participle (V3)".',
    detailedEnglishExplanation:
      'To convert an active sentence into passive voice, run a 4-step transformation: (1) Confirm the verb is TRANSITIVE (has a direct object, e.g., "The technician repaired THE SERVER"). Intransitive verbs like "arrive, sleep, fall, happen" have NO object and can NEVER become passive (*"The package was arrived"* is ungrammatical!). (2) Move the object ("the server") to the subject position. (3) Match the verb BE to the original tense and new subject ("repaired" = past simple -> "was"). (4) Change the main verb to its Past Participle V3 ("repaired") and add "by + agent" ONLY if naming who did it adds useful information ("The server was repaired by the night technician").',
    rulesAndStructures: [
      {
        ruleTitle: 'Core Passive Transformation Formula',
        pattern: 'Active: [Subject] + [Verb] + [Object]  ->  Passive: [New Subject = Object] + [BE (tense)] + [V3] (+ by Agent)',
        explanation:
          'The auxiliary "be" carries ALL tense and agreement information; the main verb ALWAYS stays in V3.',
        examples: [
          'Active: Volunteers plant hundreds of trees every spring.',
          'Passive: Hundreds of trees are planted (by volunteers) every spring.',
        ],
      },
      {
        ruleTitle: 'Transitive-Only Constraint & Optional "by"-Phrase',
        pattern: 'No Direct Object = No Passive  |  Omit "by someone/people/they"',
        explanation:
          'Never passivize intransitive verbs ("happen, appear, arrive, die"), and omit vague agents like "by someone".',
        examples: [
          'Right: The accident happened at midnight. (NOT "was happened")',
          'Right: My bicycle was stolen yesterday. (omit "by someone")',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Spotting Active vs Passive and building simple present/past passives ("is made", "was built").',
        explanation:
          'Ask yourself: does the subject DO the verb or RECEIVE the verb? "The baker bakes bread" -> baker DOES it (Active). "Bread is baked at dawn" -> bread RECEIVES it (Passive: is/are/was/were + V3).',
        keyRules: [
          'Always use TWO verb parts for basic passive: BE + V3 ("was written", not *"was wrote").',
          'Make BE agree with the NEW subject ("The letters WERE mailed", not "WAS").',
        ],
        examples: [
          'Olive oil is produced in this valley.',
          'The glass window was broken during the storm.',
        ],
      },
      Intermediate: {
        focus: 'Choosing when to include or omit "by + agent", and avoiding false passives with intransitive verbs.',
        explanation:
          'Drop "by + agent" whenever the doer is unknown, obvious ("The suspect was arrested [by police]"), or unimportant. Keep "by + agent" when the doer adds crucial credit or surprise ("Penicillin was discovered by Alexander Fleming"). Remember that "occur, arrive, belong, consist, happen" are never passive.',
        keyRules: [
          'Keep "by + agent" only when the doer matters ("designed by Maya Lin").',
          'Never write *"was arrived", *"is consisted", or *"was happened".',
        ],
        examples: [
          'The missing manuscript was recovered in a private archive.',
          'The winning bridge design was proposed by an engineering student.',
        ],
      },
      Advanced: {
        focus: 'Stative passives vs dynamic action passives, "get"-passives, and prepositional verbs in passive.',
        explanation:
          'Distinguish dynamic events ("The door was locked at 6 p.m. by security") from states ("When we arrived, the door was already locked"). Informal speech also uses "get + V3" for unexpected or bad events ("My luggage got lost"). When passivizing prepositional verbs ("look after, rely on"), keep the preposition right after V3 ("The elderly patients were well looked after").',
        keyRules: [
          'Keep verb + preposition intact in passive ("The proposal was agreed upon").',
          'Use "get + V3" for informal sudden/negative events ("got caught in traffic"); keep "be + V3" in academic prose.',
        ],
        examples: [
          'Every technical objection was thoroughly dealt with before launch.',
          'Several hikers got caught in an afternoon squall.',
        ],
      },
    },
    examples: [
      'is made',
      'are delivered',
      'was invented',
      'were repaired',
      'by the team',
    ],
    exampleSentences: [
      {
        english: 'High-grade solar panels are manufactured in this facility.',
        usageContext: 'Present simple passive focusing on the process rather than workers',
        highlightFocus: 'are manufactured',
        whyCorrect: 'Plural subject "panels" agrees with "are" + V3 "manufactured"; obvious agent omitted.',
      },
      {
        english: 'The original stone bridge was built in 1894 by local masons.',
        usageContext: 'Past simple passive keeping "by + agent" for historical attribution',
        highlightFocus: 'was built ... by local masons',
        whyCorrect: 'Past singular "was" + irregular V3 "built" attributes credit cleanly at the end.',
      },
      {
        english: 'A sudden power outage happened just before the concert ended.',
        usageContext: 'Intransitive verb "happen" staying strictly active',
        highlightFocus: 'outage happened',
        whyCorrect: '"Happen" takes no object, so it must stay active (never *"was happened").',
      },
    ],
    realLifeUsage: [
      'Describing manufacturing steps, recipes, and news reports objectively ("The road was reopened at dawn").',
      'Giving credit clearly while highlighting an achievement ("The mural was painted by third-year students").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Active vs Passive Focus Shift',
        differenceSummary:
          'Active puts the DOER in the subject spotlight ("Chef Nina prepared the soup"); Passive puts the RESULT/RECEIVER in the spotlight ("The soup was prepared by Chef Nina").',
        contrastExampleA: 'Active: Heavy rain flooded the lower subway tunnel.',
        contrastExampleB: 'Passive: The lower subway tunnel was flooded by heavy rain.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'The parcel was arrived at our warehouse this morning.',
        correct: 'The parcel arrived at our warehouse this morning.',
        why: '"Arrive" is intransitive (takes no direct object) and can never be made passive.',
      },
      {
        incorrect: 'These postcards were wrote in Lisbon.',
        correct: 'These postcards were written in Lisbon.',
        why: 'Passive always requires Past Participle V3 ("written"), not V2 ("wrote").',
      },
      {
        incorrect: 'The broken stairs was fixed yesterday.',
        correct: 'The broken stairs were fixed yesterday.',
        why: 'Make "be" agree with the new plural subject ("stairs -> were").',
      },
    ],
    guidedPractice: [
      {
        id: 'm16_t01_gp1',
        instruction: 'Pattern: The antique desk + was + V3 + by ... — Hint: Make "the antique desk" the subject and match past tense "was".',
        prompt: 'Rewrite in the passive voice: "A skilled carpenter restored the antique desk."',
        modelAnswer: 'The antique desk was restored by a skilled carpenter.',
      },
      {
        id: 'm16_t01_gp2',
        instruction: 'Pattern: HR + updates + the safety guidelines... — Hint: Move "HR" to the subject position and use present simple active.',
        prompt: 'Rewrite in the active voice: "The safety guidelines are updated every January by HR."',
        modelAnswer: 'HR updates the safety guidelines every January.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm16_t01_ex01',
        type: 'multiple_choice',
        prompt: 'Which sentence uses the passive voice accurately?',
        options: [
          'The earthquake was occurred at 4:15 a.m.',
          'The priceless painting was stole last night.',
          'Fresh pastries are baked here before sunrise.',
          'The guest was slept until nine o’clock.',
        ],
        correctAnswer: 'Fresh pastries are baked here before sunrise.',
        hint: 'Reject intransitive passives ("occurred", "slept") and V2 instead of V3 ("stole").',
        explanation: '"Are baked" combines plural present "are" + V3 "baked" on a transitive verb.',
      },
      {
        id: 'm16_t01_ex02',
        type: 'fill_in_blank',
        prompt: 'Complete the passive sentence: "All four tyres ___ checked before the road trip." (past simple)',
        correctAnswer: 'were',
        acceptableAnswers: ['were'],
        hint: 'Plural new subject ("All four tyres") in past simple.',
        explanation: 'Plural "tyres" takes past plural auxiliary "were".',
      },
      {
        id: 'm16_t01_ex03',
        type: 'sentence_correction',
        prompt: 'Convert to passive (omit "Someone"): "Someone left a navy umbrella in Room 3B."',
        correctAnswer: 'A navy umbrella was left in Room 3B.',
        acceptableAnswers: ['A navy umbrella was left in Room 3B.', 'A navy umbrella was left in Room 3B'],
        hint: 'Start with "A navy umbrella" and drop the vague agent "Someone".',
        explanation: 'Make "A navy umbrella" the subject, add "was left", and omit "by someone".',
      },
    ],
    quiz: [
      {
        id: 'm16_t01_q01',
        question: 'Why can the verb "disappear" NOT be used in the passive voice?',
        options: [
          'Because it is an irregular verb',
          'Because it is intransitive and has no direct object to move into subject position',
          'Because it only exists in the future tense',
          'Because it cannot be used in formal writing',
        ],
        correctIndex: 1,
        explanation: 'Only transitive verbs (verbs taking a direct object) can convert into passive voice.',
      },
      {
        id: 'm16_t01_q02',
        question: 'Which passive version handles the prepositional verb "laugh at" properly?',
        options: [
          'The outdated idea was laughed.',
          'The outdated idea was laughed at by critics.',
          'Critics were laughed at the outdated idea.',
          'The outdated idea laughed at.',
        ],
        correctIndex: 1,
        explanation: 'In passive voice, keep the verb’s preposition ("at") directly after the past participle ("laughed at").',
      },
    ],
    summary:
      'Active subjects perform actions; passive subjects receive them via "BE + V3" on transitive verbs, omitting "by + agent" whenever the doer is unknown, obvious, or unimportant.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m16_t02',
    title: 'Passive Voice Across Tenses',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 15,
    learningObjectives: [
      'Conjugate the auxiliary "be" accurately across Simple, Continuous, Perfect, and Future passive tenses.',
      'Explain why Perfect Continuous passives (*"has been being built"*) are avoided in natural English.',
      'Convert active sentences across tenses without changing the original time reference.',
    ],
    introduction:
      'One of the biggest misconceptions about passive voice is that it only uses "is" or "was". In reality, English marks Continuous ("is being built"), Perfect ("has been built"), and Future ("will be built") right inside the "be" part—while the main verb stays locked in V3.',
    definition:
      'Tense in the passive voice is carried exclusively by the auxiliary chain preceding the fixed past participle (V3): simple tenses use "am/is/are/was/were + V3", continuous tenses add "being + V3", perfect tenses use "have/has/had been + V3", and future uses "will be / will have been + V3".',
    detailedEnglishExplanation:
      'Keep the final word locked on V3 and transform ONLY the helper chain to match the active tense: (1) Present Simple: "am/is/are + V3" ("Letters are sorted daily"). (2) Past Simple: "was/were + V3" ("Letters were sorted yesterday"). (3) Present Continuous: "am/is/are + BEING + V3" ("The roof is being repaired right now"). (4) Past Continuous: "was/were + BEING + V3" ("The street was being paved when we passed"). (5) Present Perfect: "have/has + BEEN + V3" ("The contract has been signed"). (6) Past Perfect: "had + BEEN + V3" ("The files had already been archived"). (7) Future Simple & Going-to: "will be + V3" / "am/is/are going to be + V3". Note that Present/Past/Future Perfect Continuous passive forms (*"has been being reviewed"*) are too clunky and almost never used—keep those active or use simple perfect passive.',
    rulesAndStructures: [
      {
        ruleTitle: 'Continuous Passive ("being + V3") vs Perfect Passive ("been + V3")',
        pattern: 'Continuous: am/is/are/was/were + BEING + V3  |  Perfect: have/has/had + BEEN + V3',
        explanation:
          'Never confuse "being" (action in progress right now/then) with "been" (completed up to now/then).',
        examples: [
          'The lobby is being repainted this week. (in progress now -> being)',
          'The lobby has just been repainted. (completed result -> been)',
        ],
      },
      {
        ruleTitle: 'Future & Future Perfect Passives',
        pattern: 'Future Simple: will be + V3  |  Future Perfect: will have been + V3',
        explanation:
          'Future plans use "will be + V3" or "is/are going to be + V3"; deadlines use "will have been + V3".',
        examples: [
          'Results will be announced on Friday morning.',
          'By June, all twelve bridges will have been inspected.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Present Simple, Past Simple, and Future "will be + V3".',
        explanation:
          'Lock the main verb in V3 ("sent, made, cleaned") and choose "is/are" (now), "was/were" (past), or "will be" (future).',
        keyRules: [
          'Now: is/are + V3 | Past: was/were + V3 | Future: will be + V3.',
          'Match singular/plural to the NEW subject in front.',
        ],
        examples: [
          'New updates are released every month.',
          'The winners will be notified by email.',
        ],
      },
      Intermediate: {
        focus: 'Separating "is being + V3" (happening now) from "has been + V3" (recently completed) and "was being + V3".',
        explanation:
          'Compare two sentences: "The bridge is being inspected" means engineers are ON the bridge right now; "The bridge has been inspected" means their inspection is finished and the result stands now.',
        keyRules: [
          'Continuous passive ALWAYS needs "being": "is being tested", "was being loaded".',
          'Perfect passive ALWAYS needs "been": "has been approved", "had been deleted".',
        ],
        examples: [
          'Our luggage was being screened when the gate changed.',
          'All tickets for Saturday’s concert have already been sold.',
        ],
      },
      Advanced: {
        focus: 'Past Perfect Passive ("had been + V3"), Future Perfect Passive ("will have been + V3"), and avoiding awkward Perfect Continuous passives.',
        explanation:
          'Use "had been + V3" for the earlier of two past events ("By the time firefighters arrived, the upper wing had already been evacuated"). Never stack *"has been being + V3"* in formal writing; shift either to Present Perfect Passive ("has been monitored for hours") or keep it active ("engineers have been monitoring it for hours").',
        keyRules: [
          'Avoid *"has/have/had been being + V3"*—rewrite actively or use "has been + V3".',
          'Use "will have been + V3" with "by + future deadline" ("by the end of Q4").',
        ],
        examples: [
          'By midnight, the backup servers will have been migrated completely.',
          'Before the audit began, two discrepancies had already been flagged.',
        ],
      },
    },
    examples: [
      'is being repaired',
      'was being painted',
      'has been approved',
      'had been stored',
      'will be published',
    ],
    exampleSentences: [
      {
        english: 'The main auditorium is being soundproofed this afternoon, so rehearsals are elsewhere.',
        usageContext: 'Present continuous passive showing an action currently in progress',
        highlightFocus: 'is being soundproofed',
        whyCorrect: 'Uses "is + being + V3" to preserve continuous progress at the moment of speaking.',
      },
      {
        english: 'Several old streetlights had been replaced before the winter storms hit.',
        usageContext: 'Past perfect passive marking the earlier past event',
        highlightFocus: 'had been replaced',
        whyCorrect: '"Had been + V3" places the replacement clearly before "storms hit".',
      },
      {
        english: 'Every application will have been reviewed by Friday at 5 p.m.',
        usageContext: 'Future perfect passive with a deadline',
        highlightFocus: 'will have been reviewed',
        whyCorrect: '"Will have been + V3" matches the deadline "by Friday".',
      },
    ],
    realLifeUsage: [
      'Project updates and maintenance notices ("The portal is being upgraded; service will be restored at 6 a.m.").',
      'Formal timeline reports ("By July, 80% of the pipeline had been completed").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: '"is being + V3" vs "has been + V3"',
        differenceSummary:
          '"Is being + V3" describes an ongoing process right now; "has been + V3" describes a completed action whose result matters now.',
        contrastExampleA: 'The engine is being tested right now. (mechanics are still working)',
        contrastExampleB: 'The engine has been tested and cleared. (testing is finished)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'The classroom is cleaning right now by the staff.',
        correct: 'The classroom is being cleaned right now by the staff.',
        why: 'Present continuous passive requires "is + being + V3", never active "is cleaning".',
      },
      {
        incorrect: 'The package has delivered to the front porch.',
        correct: 'The package has been delivered to the front porch.',
        why: 'Present perfect passive must include "been" between "has/have" and V3.',
      },
      {
        incorrect: 'The road was being build when we moved here.',
        correct: 'The road was being built when we moved here.',
        why: 'Never forget V3 at the end: "built", not base "build".',
      },
    ],
    guidedPractice: [
      {
        id: 'm16_t02_gp1',
        instruction: 'Pattern: The telescope + is being + V3... — Hint: Match Present Continuous with "is being + V3".',
        prompt: 'Convert to Present Continuous Passive: "Technicians are calibrating the telescope right now."',
        modelAnswer: 'The telescope is being calibrated right now.',
      },
      {
        id: 'm16_t02_gp2',
        instruction: 'Pattern: The handbook + has already been + V3. — Hint: Place "already" between "has" and "been".',
        prompt: 'Convert to Present Perfect Passive: "Someone has already translated the handbook."',
        modelAnswer: 'The handbook has already been translated.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm16_t02_ex01',
        type: 'multiple_choice',
        prompt: 'Choose the correct Past Continuous Passive to fill the blank: "The old fountain ___ when we visited the square."',
        options: ['was restored', 'was being restored', 'has been restored', 'was restoring'],
        correctAnswer: 'was being restored',
        hint: 'Ongoing past action interrupted by "when we visited".',
        explanation: 'Past continuous passive uses "was/were + being + V3".',
      },
      {
        id: 'm16_t02_ex02',
        type: 'fill_in_blank',
        prompt: 'Complete the Present Perfect Passive: "Three new charging stations ___ installed on Level 2." (two words)',
        correctAnswer: 'have been',
        acceptableAnswers: ['have been'],
        hint: 'Plural subject ("Three new charging stations") + Present Perfect Passive.',
        explanation: 'Plural subject uses "have" + "been" before V3 "installed".',
      },
      {
        id: 'm16_t02_ex03',
        type: 'sentence_correction',
        prompt: 'Convert to Future Passive (keep meaning): "The board will announce the winners tomorrow."',
        correctAnswer: 'The winners will be announced tomorrow by the board.',
        acceptableAnswers: [
          'The winners will be announced tomorrow by the board.',
          'The winners will be announced tomorrow.',
          'The winners will be announced by the board tomorrow.',
        ],
        hint: 'Use "will be + V3".',
        explanation: '"Will announce" transforms cleanly into "will be announced".',
      },
    ],
    quiz: [
      {
        id: 'm16_t02_q01',
        question: 'Which passive form means the repair is STILL in progress right now?',
        options: [
          'The elevator was repaired.',
          'The elevator has been repaired.',
          'The elevator is being repaired.',
          'The elevator will have been repaired.',
        ],
        correctIndex: 2,
        explanation: '"Is being + V3" expresses present continuous progress.',
      },
      {
        id: 'm16_t02_q02',
        question: 'Which sentence uses Past Perfect Passive accurately?',
        options: [
          'Before the guests arrived, the tables had already set.',
          'Before the guests arrived, the tables had already been set.',
          'Before the guests arrived, the tables were already been set.',
          'Before the guests arrived, the tables have already been set.',
        ],
        correctIndex: 1,
        explanation: 'Past perfect passive follows "had + (adverb) + been + V3".',
      },
    ],
    summary:
      'Keep the main verb in V3 and adjust the helper chain: "am/is/are/was/were (+ being) + V3" for simple/continuous, "have/has/had been + V3" for perfect, and "will (have) be(en) + V3" for future.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m16_t03',
    title: 'Passive Voice with Modals',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Form present/future modal passives ("modal + be + V3") cleanly across "can, must, should, may, might, have to".',
      'Form past modal passives ("modal + have been + V3") to express past possibilities, duties, and deductions.',
      'Avoid using conjugated forms like *"must is"* or *"should been"* after modals.',
    ],
    introduction:
      'Rules, signs, policies, and polite warnings rely heavily on modal passives: "Helmets must be worn", "The bill should be paid by Friday", or "The file may have been moved." Because modals never conjugate, the pattern is surprisingly clean once you lock it in.',
    definition:
      'A modal passive combines a modal or semi-modal auxiliary with base "be + V3" for present/future reference ("must be signed"), or with "have been + V3" for past reference ("might have been deleted").',
    detailedEnglishExplanation:
      'Because every pure modal ("can, could, may, might, must, shall, should, will, would") demands a bare infinitive after it, NEVER write *"can is finished"* or *"should was fixed"*. Use just two formulas: (1) PRESENT / FUTURE MODAL PASSIVE: `Modal + (not) + be + V3` ("All packages must be inspected"; "Fragile items shouldn’t be stacked"). Semi-modals follow the exact same rule: `have to / need to / ought to / be supposed to + be + V3` ("Forms have to be submitted online"). (2) PAST MODAL PASSIVE (Deduction, Regret, Possibility): `Modal + (not) + have been + V3` ("The window must have been left open"; "The parcel could have been delivered to a neighbor").',
    rulesAndStructures: [
      {
        ruleTitle: 'Present / Future Modal Passive',
        pattern: 'Subject + Modal / Semi-Modal + (not) + be + V3',
        explanation:
          'Always use bare "be" right after the modal, even if the subject is plural or third-person singular.',
        examples: [
          'Safety goggles must be worn inside the workshop.',
          'These batteries shouldn’t be thrown into regular trash.',
        ],
      },
      {
        ruleTitle: 'Past Modal Passive',
        pattern: 'Subject + Modal + (not) + have been + V3',
        explanation:
          'Use "have been + V3" to deduce what probably happened, what was possible, or what should have happened in the past.',
        examples: [
          'The message might have been filtered into the spam folder.',
          'Those pipes should have been insulated before winter.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Rules and abilities with "can be", "must be", "should be", and "have to be + V3".',
        explanation:
          'Think of every modal rule sign as: `[Thing] + modal + be + V3`. Always say "be" (never "is/are") after "can, must, should, will".',
        keyRules: [
          'Modal + BE + V3 ("Tickets can be booked online").',
          'Negative: Modal + NOT + BE + V3 ("Pets cannot be brought inside").',
        ],
        examples: [
          'This medicine should be stored in a cool place.',
          'Cameras may not be used in the gallery.',
        ],
      },
      Intermediate: {
        focus: 'Semi-modals ("have to be, need to be, ought to be") and past possibility/criticism ("could/should/must + have been + V3").',
        explanation:
          'Contrast present rule ("The lock needs to be replaced") with past regret ("The lock should have been replaced last month") and past deduction ("The password must have been changed overnight"). Remember: "need + V-ing" ("The car needs washing") is an active-looking shortcut with passive meaning equal to "needs to be washed"!',
        keyRules: [
          'Semi-modal passive: "has/have to be + V3" ("The fee has to be paid upfront").',
          'Past modal passive ALWAYS uses "have been + V3" ("could have been prevented").',
        ],
        examples: [
          'All receipts have to be uploaded within 48 hours.',
          'A smaller font could have been used on page one.',
        ],
      },
      Advanced: {
        focus: 'Modal perfect nuances ("needn’t have been" vs "didn’t need to be") and formal policy hedging ("ought to be", "may well be").',
        explanation:
          'In academic and legal prose, modal passives soften claims ("Such correlations may be attributed to seasonal shifts") and express unfulfilled past necessity ("The trip needn’t have been canceled—the storm missed us completely" vs "didn’t need to be canceled" = wasn’t necessary, whether done or not).',
        keyRules: [
          '"needn’t have been + V3": done unnecessarily in the past ("needn’t have been printed").',
          'Use "may/might well be + V3" to signal strong analytical probability.',
        ],
        examples: [
          'Thirty extra chairs needn’t have been ordered; half the audience joined remotely.',
          'This discrepancy may well have been caused by a rounding rule.',
        ],
      },
    },
    examples: [
      'can be solved',
      'must be signed',
      'shouldn’t be ignored',
      'have to be checked',
      'might have been lost',
    ],
    exampleSentences: [
      {
        english: 'All visitor badges must be returned to reception before leaving the building.',
        usageContext: 'Workplace/public safety rule with obligation modal passive',
        highlightFocus: 'must be returned',
        whyCorrect: '"Must" + bare "be" + V3 "returned" clearly states the mandatory rule.',
      },
      {
        english: 'The original blueprint might have been stored in the basement vault.',
        usageContext: 'Past possibility deduction using "might have been + V3"',
        highlightFocus: 'might have been stored',
        whyCorrect: 'Uses modal + "have been" + V3 to speculate about a past action.',
      },
      {
        english: 'These glass jars don’t have to be labeled individually; just label the crate.',
        usageContext: 'Negative semi-modal passive expressing lack of obligation',
        highlightFocus: 'don’t have to be labeled',
        whyCorrect: 'Plural subject uses "don’t have to" + "be + V3".',
      },
    ],
    realLifeUsage: [
      'Writing clear workplace instructions, lab protocols, and travel signage ("Liquids must be placed in clear bags").',
      'Discussing past root causes in retrospectives ("That outage could have been avoided").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: '"should be + V3" vs "should have been + V3"',
        differenceSummary:
          '"Should be + V3" advises what to do now or next; "should have been + V3" criticizes or regrets something that was NOT done in the past.',
        contrastExampleA: 'The data should be backed up every evening. (ongoing advice)',
        contrastExampleB: 'The data should have been backed up before the upgrade! (past mistake)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'The report must is signed by the director.',
        correct: 'The report must be signed by the director.',
        why: 'Never put "is" or "are" after a modal—always use base "be".',
      },
      {
        incorrect: 'The parcel might been delivered to Unit 4 by mistake.',
        correct: 'The parcel might have been delivered to Unit 4 by mistake.',
        why: 'Past modal passive requires "have" before "been" ("might have been delivered").',
      },
      {
        incorrect: 'This error can easily fix with a reboot.',
        correct: 'This error can easily be fixed with a reboot.',
        why: 'Because "this error" receives the fix, include "be + V3" ("be fixed").',
      },
    ],
    guidedPractice: [
      {
        id: 'm16_t03_gp1',
        instruction: 'Pattern: Seatbelts + must be + V3... — Hint: Use "must be + V3".',
        prompt: 'Convert into a modal passive rule: "Passengers must fasten seatbelts during takeoff."',
        modelAnswer: 'Seatbelts must be fastened during takeoff.',
      },
      {
        id: 'm16_t03_gp2',
        instruction: 'Pattern: The delay + could have been + V3. — Hint: Keep "could", then add "have been prevented".',
        prompt: 'Convert to Past Modal Passive: "Someone could have prevented the delay."',
        modelAnswer: 'The delay could have been prevented.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm16_t03_ex01',
        type: 'multiple_choice',
        prompt: 'Choose the correct modal passive sentence:',
        options: [
          'No food or drinks can brought into the lab.',
          'These forms must are completed in black ink.',
          'Fragile parcels should be handled with care.',
          'The bridge might be closed yesterday afternoon.',
        ],
        correctAnswer: 'Fragile parcels should be handled with care.',
        hint: 'Look for "modal + be + V3" (and "yesterday" needs "have been closed").',
        explanation: '"Should be handled" combines modal + bare "be" + V3 accurately.',
      },
      {
        id: 'm16_t03_ex02',
        type: 'fill_in_blank',
        prompt: 'Complete the past modal passive: "My wallet must ___ left on the train seat." (two words)',
        correctAnswer: 'have been',
        acceptableAnswers: ['have been'],
        hint: 'Past deduction passive after "must".',
        explanation: 'Past modal deductions use "must + have been + V3".',
      },
      {
        id: 'm16_t03_ex03',
        type: 'sentence_correction',
        prompt: 'Rewrite in passive voice: "You have to renew your parking permit every year."',
        correctAnswer: 'Your parking permit has to be renewed every year.',
        acceptableAnswers: [
          'Your parking permit has to be renewed every year.',
          'Your parking permit has to be renewed every year',
        ],
        hint: 'Match singular subject "Your parking permit" with "has to be + V3".',
        explanation: 'Singular "Your parking permit" switches "have to" to "has to" followed by "be renewed".',
      },
    ],
    quiz: [
      {
        id: 'm16_t03_q01',
        question: 'Which sentence expresses regret that an action did NOT happen in the past?',
        options: [
          'The warning light should be checked today.',
          'The warning light should have been checked before departure.',
          'The warning light must be checked daily.',
          'The warning light can’t be checked right now.',
        ],
        correctIndex: 1,
        explanation: '"Should have been + V3" looks back at an obligation missed in the past.',
      },
      {
        id: 'm16_t03_q02',
        question: 'Which sentence is grammatically INCORRECT?',
        options: [
          'This battery shouldn’t be exposed to extreme heat.',
          'The software may have been updated automatically.',
          'All visitors have to be escorted inside.',
          'The invoice could been paid last week.',
        ],
        correctIndex: 3,
        explanation: 'Missing "have" before "been": it must be "could have been paid".',
      },
    ],
    summary:
      'Use "modal + be + V3" for present/future modal passives and "modal + have been + V3" for past modal passives, never putting "is/are" after a modal.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m16_t04',
    title: 'Passive Voice in Questions and Imperatives',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Form Yes/No and WH-passive questions using accurate first-auxiliary inversion.',
      'Handle WHO/WHAT passive questions correctly without losing prepositions ("Who was it painted by?").',
      'Convert active imperatives into passive imperative requests or rules ("Let the door be locked", "Have it checked").',
    ],
    introduction:
      'Asking "When was the Taj Mahal built?" or "Who was the novel written by?" combines two core systems at once: question inversion and passive voice. Even commands ("Open the gate!") have formal and everyday passive equivalents once you know the pattern.',
    definition:
      'Passive questions invert the first auxiliary verb before the passive subject ("Was the parcel delivered?", "Where are these cameras made?"), while passive imperatives typically use "Let + object + be + V3" (formal) or "Have/Get + object + V3" / "Don’t let + object + be + V3" (natural speech).',
    detailedEnglishExplanation:
      'Master two structures clearly: (1) PASSIVE QUESTIONS: Just invert the VERY FIRST auxiliary before the subject while keeping "be / being / been + V3" right after the subject! Examples: "Is the room being cleaned?" ("Is" moves before "the room"); "Have the guests been notified?" ("Have" moves before "the guests"); "When will the bridge be reopened?" ("will" moves before "the bridge"). For WH-questions asking about the doer ("Who painted it?"), keep "by" at the end in normal speech ("Who was it painted by?") or front "By whom" in formal style ("By whom was it painted?"). (2) PASSIVE IMPERATIVES: Formal instructions/decrees use `Let + Object + (not) + be + V3` ("Let the doors be locked at midnight"; "Let no detail be overlooked"). In practical daily English, people more often use causative/protective structures like "Don’t let yourself be fooled" or "Get the contract signed today".',
    rulesAndStructures: [
      {
        ruleTitle: 'Passive Question Inversion',
        pattern: '(WH-Word +) First Auxiliary + Passive Subject + (being/been/be) + V3 (... by)?',
        explanation:
          'Never move "being", "been", or "V3" ahead of the subject—move ONLY the first helping word.',
        examples: [
          'Were all the windows closed before the storm hit?',
          'How often are the water filters replaced?',
        ],
      },
      {
        ruleTitle: 'Passive Imperatives (Formal "Let" & Natural Causative)',
        pattern: 'Formal: Let + Object + (not) + be + V3  |  Everyday: Don’t let + Obj + be + V3 / Get + Obj + V3',
        explanation:
          'Direct imperative commands lack a spoken "you", so formal passive rewrites introduce "Let ... be + V3".',
        examples: [
          'Active: Submit all receipts by Friday. -> Formal Passive: Let all receipts be submitted by Friday.',
          'Natural protective passive: Don’t be misled by the low initial price.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Simple present/past passive Yes/No and WH-questions ("Is it made...?", "When was it built?").',
        explanation:
          'Take a passive sentence ("This phone was made in Korea") and move "was" in front of "this phone": "Where was this phone made?"',
        keyRules: [
          'Start with "Is/Are/Was/Were" (or "WH + is/are/was/were") + Subject + V3.',
          'Use "Don’t be + V3" for negative advice ("Don’t be fooled").',
        ],
        examples: [
          'Was this photograph taken in autumn?',
          'Where are these cocoa beans grown?',
        ],
      },
      Intermediate: {
        focus: 'Multi-word passive questions ("Has it been...", "Is it being..."), "Who...by?" questions, and "Let...be + V3".',
        explanation:
          'When asking WHO performed a passive action ("Someone invented the radio"), keep "by" at the end: "Who was the radio invented by?" Notice that "Did..." NEVER appears inside passive questions because "be" or a modal is already the first auxiliary!',
        keyRules: [
          'NEVER use "do/does/did" in a passive question (*"Did it was broken?"* is impossible).',
          'Move ONLY the first helper verb before the subject ("Have the files been backed up?").',
        ],
        examples: [
          'Who was this documentary directed by?',
          'Let the equipment be inspected before each flight.',
        ],
      },
      Advanced: {
        focus: 'Formal "By whom...", negative passive questions ("Wasn’t the notice sent?"), and modal/passive imperative alternatives.',
        explanation:
          'In formal academic or legal style, place "By whom" at the front ("By whom were the amendments drafted?") and use formal "Let" imperatives sparingly for solemn proclamations or mathematical steps ("Let x be defined as..."). In polite workplace prose, prefer modal passive directives ("All guests are requested to check in") over archaic "Let..." commands.',
        keyRules: [
          'Academic/math/legal passive imperative: "Let A be multiplied by B."',
          'Contracted negative passive question: "Hasn’t the invoice been paid yet?"',
        ],
        examples: [
          'By whom were these archival letters authenticated?',
          'Weren’t the safety notices posted beside every stairwell?',
        ],
      },
    },
    examples: [
      'Was it repaired?',
      'When was it built?',
      'Has it been sent?',
      'Who was it written by?',
      'Let the gate be locked.',
    ],
    exampleSentences: [
      {
        english: 'How many languages is this user manual printed in?',
        sentenceType: 'interrogative',
        usageContext: 'Passive WH-question keeping the preposition ("in") cleanly at the end',
        highlightFocus: 'is this user manual printed in',
        whyCorrect: '"Is" inverts before "this user manual", leaving "printed in" intact at the end.',
      },
      {
        english: 'Has the main stage lighting been tested yet?',
        sentenceType: 'interrogative',
        usageContext: 'Present perfect passive question inverting only "Has"',
        highlightFocus: 'Has ... been tested',
        whyCorrect: 'Only the first auxiliary ("Has") moves before the subject; "been tested" stays together.',
      },
      {
        english: 'Let the confidential folders be stored in the locked cabinet overnight.',
        sentenceType: 'imperative',
        usageContext: 'Formal passive imperative using "Let + Object + be + V3"',
        highlightFocus: 'Let ... be stored',
        whyCorrect: 'Follows the formal passive imperative frame cleanly for an official instruction.',
      },
    ],
    realLifeUsage: [
      'Asking museum, tour, or workplace questions ("When was this hall built?", "Who was it designed by?").',
      'Reading formal policies, math proofs ("Let n be defined as..."), and workplace warnings ("Don’t be caught off guard").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Active "Who" Question vs Passive "Who...by" Question',
        differenceSummary:
          '"Who designed the poster?" keeps "Who" as the active subject; "Who was the poster designed by?" puts "the poster" as subject and ends with "by".',
        contrastExampleA: 'Active: Who translated these poems? (focus on translator)',
        contrastExampleB: 'Passive: Who were these poems translated by? (focus on poems)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Did the broken chair was replaced?',
        correct: 'Was the broken chair replaced?',
        why: 'Never use "did" with passive "was/were"—invert "Was" directly before the subject.',
      },
      {
        incorrect: 'Have been the exam papers graded already?',
        correct: 'Have the exam papers been graded already?',
        why: 'Only the first auxiliary ("Have") moves before the subject; "been" stays after "the exam papers".',
      },
      {
        incorrect: 'Who was painted this portrait?',
        correct: 'Who was this portrait painted by?',
        why: 'To name the artist in passive voice, include "by" at the end (or use active "Who painted this portrait?").',
      },
    ],
    guidedPractice: [
      {
        id: 'm16_t04_gp1',
        instruction: 'Pattern: Who was + Subject + V3 + by? — Hint: Keep "by" at the end after "directed".',
        prompt: 'Turn into a passive WH-question: "Who directed that short film?"',
        modelAnswer: 'Who was that short film directed by?',
      },
      {
        id: 'm16_t04_gp2',
        instruction: 'Pattern: Let + all lab monitors + be + V3... — Hint: Start with "Let all lab monitors be...".',
        prompt: 'Turn into a formal passive imperative: "Turn off all lab monitors before leaving."',
        modelAnswer: 'Let all lab monitors be turned off before leaving.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm16_t04_ex01',
        type: 'multiple_choice',
        prompt: 'Choose the grammatically accurate passive question:',
        options: [
          'When did the new bridge opened?',
          'When was the new bridge opened?',
          'When was opened the new bridge?',
          'Did the new bridge was opened yesterday?',
        ],
        correctAnswer: 'When was the new bridge opened?',
        hint: 'Place "was" right after "When" and before "the new bridge".',
        explanation: 'Passive WH-questions invert "was" before the subject and place V3 "opened" after it.',
      },
      {
        id: 'm16_t04_ex02',
        type: 'fill_in_blank',
        prompt: 'Complete the formal passive imperative: "___ all laboratory doors be kept closed during testing."',
        correctAnswer: 'Let',
        acceptableAnswers: ['Let', 'let'],
        hint: 'Standard opener for formal passive commands.',
        explanation: '"Let + object + be + V3" forms the standard formal passive imperative.',
      },
      {
        id: 'm16_t04_ex03',
        type: 'sentence_correction',
        prompt: 'Convert to a passive question: "Have the technicians calibrated the sensors?"',
        correctAnswer: 'Have the sensors been calibrated by the technicians?',
        acceptableAnswers: [
          'Have the sensors been calibrated by the technicians?',
          'Have the sensors been calibrated?',
        ],
        hint: 'Invert "Have" before "the sensors", followed by "been calibrated".',
        explanation: 'Only "Have" moves before "the sensors"; "been calibrated" stays together after the subject.',
      },
    ],
    quiz: [
      {
        id: 'm16_t04_q01',
        question: 'Which passive question uses the right word order for Present Continuous Passive?',
        options: [
          'Is being the runway cleared right now?',
          'Is the runway being cleared right now?',
          'Does the runway being cleared right now?',
          'Is the runway cleared being right now?',
        ],
        correctIndex: 1,
        explanation: 'Invert ONLY "Is" before "the runway", leaving "being cleared" together afterward.',
      },
      {
        id: 'm16_t04_q02',
        question: 'Which option accurately converts the imperative "Post the notice on the bulletin board" into a formal passive imperative?',
        options: [
          'Be posted the notice on the bulletin board.',
          'Let the notice be posted on the bulletin board.',
          'Let be posted the notice on the bulletin board.',
          'The notice let be posted on the bulletin board.',
        ],
        correctIndex: 1,
        explanation: 'Formal passive imperatives strictly follow "Let + Object + be + V3".',
      },
    ],
    summary:
      'In passive questions, invert ONLY the first auxiliary before the subject and keep "by" for agent questions; in formal passive imperatives, use "Let + object + be + V3".',
  }),

  buildGrammarLesson({
    id: 'en_gram_m16_t05',
    title: 'Passive Voice with Two Objects',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Form two valid passive versions from ditransitive verbs ("give, send, offer, show, teach, tell, pay").',
      'Choose the more natural passive subject (usually the person/recipient) depending on context.',
      'Supply the right preposition ("to" vs "for") when placing the thing as the passive subject.',
    ],
    introduction:
      'Verbs like "give", "send", "offer", and "award" often carry TWO objects: a person and a thing ("The board offered Maya a scholarship"). Because either object can take the spotlight, English lets you build TWO different passive sentences—with one crucial nuance to know.',
    definition:
      'Ditransitive verbs take both an indirect object (usually a person/recipient) and a direct object (usually a thing), allowing two distinct passive structures: making the recipient the subject (most natural) or making the thing the subject with "to" or "for" before the recipient.',
    detailedEnglishExplanation:
      'Consider Active: "The university awarded Liam (indirect object) a research grant (direct object)." PASSIVE OPTION A (Person as Subject — most common & natural): `Liam was awarded a research grant (by the university).` Notice how "a research grant" stays directly after the passive verb with NO preposition! PASSIVE OPTION B (Thing as Subject — emphasizes the item): `A research grant was awarded TO Liam (by the university).` Whenever the thing moves to the front, remember to restore "to" ("give, send, offer, show, teach, tell, lend, pay") or "for" ("buy, make, cook, book, reserve, find") before the person! Beware: a few verbs like "explain, describe, suggest, donate" NEVER allow a person as passive subject—always put the thing first ("The rule was explained to us", NEVER *"We were explained the rule"*).',
    rulesAndStructures: [
      {
        ruleTitle: 'Option A (Preferred): Recipient as Subject',
        pattern: 'Person + BE + V3 + Direct Object (+ by Agent)',
        explanation:
          'English strongly favors putting people in subject position; keep the thing directly after V3 with no preposition.',
        examples: [
          'Every guest was given a welcome packet at registration.',
          'She has been offered a senior fellowship in Geneva.',
        ],
      },
      {
        ruleTitle: 'Option B: Thing as Subject (+ to / for + Recipient)',
        pattern: 'Thing + BE + V3 + to / for + Person (+ by Agent)',
        explanation:
          'Choose this version when stressing the object itself, and include "to" (transfer verbs) or "for" (benefit verbs).',
        examples: [
          'A welcome packet was given TO every guest at registration.',
          'A separate workspace was reserved FOR the visiting team.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Building the natural person-subject passive with "give, send, show, tell".',
        explanation:
          'Start with the person! From "They gave me a ticket", just say "I was given a ticket." Keep "a ticket" right after "given".',
        keyRules: [
          'Person first: "I was told the time", "She was sent a postcard".',
          'Change object pronouns ("me, him, them") to subject pronouns ("I, he, they") at the start.',
        ],
        examples: [
          'We were shown the new science lab.',
          'He was paid a generous bonus.',
        ],
      },
      Intermediate: {
        focus: 'Producing both passive options cleanly and choosing "to" vs "for" when the thing is subject.',
        explanation:
          'Transfer verbs ("give, send, lend, offer, show, teach, tell") take "to" when the thing is subject ("The invoice was emailed TO the client"). Service/creation verbs ("buy, cook, book, find, reserve") take "for" ("A table was booked FOR six guests").',
        keyRules: [
          'Option B takes "to" (give/send/show/offer) or "for" (buy/book/make/reserve).',
          'Prefer Option A (person as subject) in everyday prose unless emphasizing the thing.',
        ],
        examples: [
          'The spare keys were handed to the new tenant.',
          'Fresh coffee was made for the early shift.',
        ],
      },
      Advanced: {
        focus: 'Verbs that FORBID person-subject passives ("explain, suggest, describe, donate, report") and focus management.',
        explanation:
          'Learners frequently over-apply Option A to "explain" or "suggest". Because "explain" cannot take a bare indirect person object in active (*"She explained me the rule"* is invalid), it CANNOT take a person subject in passive either! Always say "The procedure was explained to the interns", NEVER *"The interns were explained the procedure"*. The same applies to "describe, announce, mention, report, recommend, donate".',
        keyRules: [
          'NEVER write *"I was explained / suggested / described X"—always write "X was explained / suggested / described to me".',
          'Align subject choice with given-vs-new information flow across consecutive sentences.',
        ],
        examples: [
          'The revised grading rubric was clearly explained to every student.',
          'Three alternative venues were suggested to the organizers.',
        ],
      },
    },
    examples: [
      'She was given an award.',
      'An award was given to her.',
      'We were taught Spanish.',
      'A room was booked for us.',
    ],
    exampleSentences: [
      {
        english: 'All new volunteers are given a full safety briefing before their first shift.',
        usageContext: 'Natural person-subject passive with ditransitive "give"',
        highlightFocus: 'All new volunteers are given a full safety briefing',
        whyCorrect: 'Putting "All new volunteers" in front creates smooth, natural focus without extra prepositions.',
      },
      {
        english: 'A full safety briefing was sent to every volunteer via email.',
        usageContext: 'Thing-subject passive focusing on the briefing with "to"',
        highlightFocus: 'briefing was sent to every volunteer',
        whyCorrect: 'Moving the thing ("briefing") to the front properly restores "to" before "every volunteer".',
      },
      {
        english: 'The warranty terms were thoroughly explained to the buyer.',
        usageContext: 'Correct passive for "explain" (which disallows a person subject)',
        highlightFocus: 'terms were ... explained to the buyer',
        whyCorrect: '"Explain" takes "the warranty terms" as subject and "to the buyer" rather than *"The buyer was explained...".',
      },
    ],
    realLifeUsage: [
      'Formal announcements and HR letters ("You have been granted twelve days of paid leave").',
      'Explaining instructions clearly without non-standard "explain me" errors ("The policy was explained to us").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: '"was given X" (Person First) vs "X was given to Y" (Thing First)',
        differenceSummary:
          'Option A starts with the recipient and needs no preposition; Option B starts with the item and requires "to" or "for" before the recipient.',
        contrastExampleA: 'Option A: Nina was offered a two-year contract.',
        contrastExampleB: 'Option B: A two-year contract was offered to Nina.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'We were explained the new booking software by IT.',
        correct: 'The new booking software was explained to us by IT.',
        why: '"Explain" cannot make the listener the passive subject—put the thing explained first + "to us".',
      },
      {
        incorrect: 'A warm meal was cooked to the travelers.',
        correct: 'A warm meal was cooked for the travelers.',
        why: 'Creation/service verbs ("cook, make, buy, book") take "for", not "to".',
      },
      {
        incorrect: 'He was lent to a spare laptop during repairs.',
        correct: 'He was lent a spare laptop during repairs.',
        why: 'When the person is already the subject ("He"), do not insert "to" before the object.',
      },
    ],
    guidedPractice: [
      {
        id: 'm16_t05_gp1',
        instruction: 'Pattern: 1) Elena was awarded...  |  2) First prize was awarded to... — Hint: Remember "to" before Elena in the second version.',
        prompt: 'Write BOTH passive versions of: "The committee awarded Elena first prize."',
        modelAnswer: '1) Elena was awarded first prize by the committee.  2) First prize was awarded to Elena by the committee.',
      },
      {
        id: 'm16_t05_gp2',
        instruction: 'Pattern: A great hotel ... was suggested to me. — Hint: "Suggest" behaves like "explain"—never put the person as passive subject.',
        prompt: 'Fix this sentence accurately: "I was suggested a great hotel near the station."',
        modelAnswer: 'A great hotel near the station was suggested to me.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm16_t05_ex01',
        type: 'multiple_choice',
        prompt: 'Which passive sentence is grammatically INCORRECT?',
        options: [
          'The tourists were shown the ancient harbor.',
          'The ancient harbor was shown to the tourists.',
          'The tourists were explained the ticket rules.',
          'The ticket rules were explained to the tourists.',
        ],
        correctAnswer: 'The tourists were explained the ticket rules.',
        hint: 'Check which verb forbids making the listener its passive subject.',
        explanation: '"Explain" cannot take a person as passive subject; say "The ticket rules were explained to the tourists."',
      },
      {
        id: 'm16_t05_ex02',
        type: 'fill_in_blank',
        prompt: 'Choose "to" or "for": "A quiet table near the window was reserved ___ our guests."',
        correctAnswer: 'for',
        acceptableAnswers: ['for'],
        hint: '"Reserve" is a service/benefit verb.',
        explanation: 'Service/benefit verbs like "reserve, book, buy, make" pair with "for".',
      },
      {
        id: 'm16_t05_ex03',
        type: 'sentence_correction',
        prompt: 'Convert starting with "The interns": "The mentor taught the interns a faster shortcut."',
        correctAnswer: 'The interns were taught a faster shortcut by the mentor.',
        acceptableAnswers: [
          'The interns were taught a faster shortcut by the mentor.',
          'The interns were taught a faster shortcut.',
        ],
        hint: 'Plural past passive + no preposition before "a faster shortcut".',
        explanation: '"The interns" becomes the plural subject with "were taught" followed directly by "a faster shortcut".',
      },
    ],
    quiz: [
      {
        id: 'm16_t05_q01',
        question: 'Which sentence is the most natural passive equivalent of "They sent me the tracking number yesterday"?',
        options: [
          'I was sent the tracking number yesterday.',
          'I was sent to the tracking number yesterday.',
          'The tracking number was sent for me yesterday.',
          'Me was sent the tracking number yesterday.',
        ],
        correctIndex: 0,
        explanation: 'Convert "me" to "I", match "was sent", and keep "the tracking number" directly after.',
      },
      {
        id: 'm16_t05_q02',
        question: 'Which verb group requires placing the THING as the passive subject + "to + person" (never the person as subject)?',
        options: [
          'give, offer, pay',
          'send, show, teach',
          'explain, suggest, describe',
          'award, lend, tell',
        ],
        correctIndex: 2,
        explanation: '"Explain, suggest, describe" never allow a person as passive subject.',
      },
    ],
    summary:
      'Ditransitive verbs permit either the recipient as subject ("She was sent a copy") or the item as subject + "to/for" ("A copy was sent to her"), while verbs like "explain" and "suggest" allow only the item first.',
  }),

  buildGrammarLesson({
    id: 'en_gram_m16_t06',
    title: 'When to Use Passive vs Active Voice',
    difficultyLevel: 'Advanced',
    cefrReference: 'C1-C2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Choose Active vs Passive deliberately based on clarity, responsibility, topic flow, and register.',
      'Use passive voice effectively in scientific methods, objective reporting, and diplomatic communication.',
      'Maintain cohesion across multi-sentence paragraphs using old-to-new information flow.',
    ],
    introduction:
      'Good writers do not ban the passive voice, nor do they overuse it. Active voice brings energy, speed, and accountability; passive voice brings objectivity, diplomacy, and smooth topic continuity when the receiver matters more than the doer.',
    definition:
      'Voice selection is a stylistic and discourse choice: use active voice for directness, clarity, and clear responsibility, and choose passive voice when the agent is unknown, obvious, intentionally omitted for tact, or when keeping an established topic in subject position improves cohesion.',
    detailedEnglishExplanation:
      'Prefer ACTIVE VOICE by default for crisp storytelling, persuasion, and accountability ("Our team resolved the outage in twelve minutes" beats wordy *"The outage was resolved by our team"*). Choose PASSIVE VOICE strategically in five authentic situations: (1) UNKNOWN OR OBVIOUS AGENT: "My bike was stolen" / "He was fined for speeding." (2) PROCESS & SCIENTIFIC OBJECTIVITY: "The samples were heated to 80°C for ten minutes." (3) TACT & DIPLOMACY: Softening blame by removing a person ("Mistakes were made in the draft" vs "You made three mistakes"). (4) INFORMATION FLOW (OLD -> NEW): Keep the topic already mentioned at the start of the next sentence ("We tested a new ceramic filter. It was invented in Kyoto..."). (5) LONG/HEAVY AGENT ("END-WEIGHT"): Move a long agent phrase to the end ("The rescue was coordinated by an international team of coastal volunteers").',
    rulesAndStructures: [
      {
        ruleTitle: 'Four High-Value Reasons to Choose Passive',
        pattern: 'Unknown/Obvious Doer  |  Lab/Process Methods  |  Diplomatic Tact  |  Topic Continuity / End-Weight',
        explanation:
          'Never write passive just to sound artificially fancy when a clear active subject is cleaner and shorter.',
        examples: [
          'Lab process: Each solution was filtered twice prior to measurement.',
          'End-weight: The bridge was engineered by a consortium of six Nordic firms.',
        ],
      },
      {
        ruleTitle: 'Impersonal Passive Reporting ("It is said that..." / "He is thought to...")',
        pattern: 'It is said/believed/reported that...  |  Subject + is/are + V3 + to-infinitive',
        explanation:
          'News reports and academic papers distance claims from unverified sources using impersonal passives.',
        examples: [
          'It is widely believed that the trade route opened earlier than 200 BCE.',
          'The manuscript is thought to have been copied in the twelfth century.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'When passive feels most natural (unknown doer, news signs, "made in...").',
        explanation:
          'Use active when you know and care WHO did it ("Maya cooked dinner"). Use passive when you DON’T know or don’t care who did it ("My phone was stolen", "Coffee is grown in Colombia").',
        keyRules: [
          'Use active for everyday personal actions ("We cleaned the kitchen").',
          'Use passive for signs, origins, and unknown doers ("English is spoken here").',
        ],
        examples: [
          'This violin was made in Italy.',
          'Someone broke the lock -> The lock was broken.',
        ],
      },
      Intermediate: {
        focus: 'Trimming unnecessary passives and using passive politely in workplace feedback.',
        explanation:
          'Compare "You forgot to attach the invoice" (sharp/blaming) with "The invoice wasn’t attached to the email" (polite, problem-focused). Conversely, avoid clunky passives with weak agents like *"The proposal was liked by everyone"*—say "Everyone liked the proposal."',
        keyRules: [
          'Replace wordy passive + obvious "by me/us" with direct active voice.',
          'Use passive to criticize an error diplomatically without pointing fingers.',
        ],
        examples: [
          'Diplomatic: An outdated figure appears to have been entered on line four.',
          'Direct active: Our engineers fixed the bug in twenty minutes.',
        ],
      },
      Advanced: {
        focus: 'Paragraph cohesion (given-before-new), end-weight balancing, and impersonal passive structures.',
        explanation:
          'Master writers weave active and passive together so each sentence picks up the previous sentence’s ending: "In 1928, Fleming noticed a mold contaminating his plate. This mold was later purified into penicillin." Also master impersonal passives with perfect infinitives ("The temple is estimated to have been built around 1200 CE").',
        keyRules: [
          'Use passive to preserve subject continuity or shift a long "by..." phrase to the end.',
          'Form impersonal passives for earlier events using "to have been + V3" ("is believed to have been lost").',
        ],
        examples: [
          'The summit was abruptly postponed, which is thought to have delayed the trade accord.',
          'To test durability, each alloy strip was subjected to fifty thermal cycles.',
        ],
      },
    },
    examples: [
      'The team solved it. (direct active)',
      'My bag was stolen. (unknown doer)',
      'Data were collected daily. (scientific)',
      'It is believed that...',
    ],
    exampleSentences: [
      {
        english: 'Once the mixture cooled, it was poured into sterile glass vials.',
        usageContext: 'Scientific/procedural passive focusing on the material, not the technician',
        highlightFocus: 'it was poured',
        whyCorrect: 'Consistent passive voice keeps the experiment material as the central topic.',
      },
      {
        english: 'The city’s entire transit schedule was overhauled by a small team of civic data analysts.',
        usageContext: 'End-weight principle placing a long agent phrase cleanly at the end',
        highlightFocus: 'was overhauled by a small team of civic data analysts',
        whyCorrect: 'Placing the 8-word agent after "by" keeps the opening subject crisp and readable.',
      },
      {
        english: 'Three lines appear to have been omitted from the printed brochure.',
        usageContext: 'Diplomatic passive highlighting the error without blaming an individual',
        highlightFocus: 'appear to have been omitted',
        whyCorrect: 'Tactful passive reports the missing text objectively in client communication.',
      },
    ],
    realLifeUsage: [
      'Writing lab reports, academic abstracts, and software release notes cleanly.',
      'Delivering constructive feedback diplomatically in customer support and management.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Wordy Passive vs Natural Active',
        differenceSummary:
          'Passive adds unnecessary weight when the doer is simple, known, and central; active is stronger unless one of the five passive purposes applies.',
        contrastExampleA: 'Wordy: The doorbell was answered by Marcus.',
        contrastExampleB: 'Stronger Active: Marcus answered the doorbell.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'The final whistle was blown by the referee, and the trophy was lifted by the captain.',
        correct: 'The referee blew the final whistle, and the captain lifted the trophy.',
        why: 'Live sports and narrative action usually sound unnatural in double passive—prefer energetic active voice.',
      },
      {
        incorrect: 'It is believe that the harbor opened in 1902.',
        correct: 'It is believed that the harbor opened in 1902.',
        why: 'Impersonal passive requires Past Participle V3 ("believed"), not base "believe".',
      },
      {
        incorrect: 'The missing document was supposed to send yesterday.',
        correct: 'The missing document was supposed to be sent yesterday.',
        why: 'Use passive infinitive "to be sent" when the subject ("the missing document") receives the action.',
      },
    ],
    guidedPractice: [
      {
        id: 'm16_t06_gp1',
        instruction: 'Pattern: Page three of the contract + hasn’t been / wasn’t + V3... — Hint: Focus on "Page three of the contract" and remove "You".',
        prompt: 'Make this blunt accusation diplomatic using passive voice: "You didn’t sign page three of the contract."',
        modelAnswer: 'Page three of the contract appears not to have been signed yet.',
      },
      {
        id: 'm16_t06_gp2',
        instruction: 'Pattern: My grandfather + cooked... — Hint: Make "My grandfather" the active subject.',
        prompt: 'Rewrite this clunky passive sentence in strong active voice: "A delicious lunch was cooked by my grandfather."',
        modelAnswer: 'My grandfather cooked a delicious lunch.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm16_t06_ex01',
        type: 'multiple_choice',
        prompt: 'In which context is the passive voice the BEST stylistic choice?',
        options: [
          'Describing who won a sprint ("The finish line was crossed by Ava")',
          'Writing a lab procedure where materials matter more than the researcher',
          'Telling a fast story about your weekend hike',
          'Accepting personal responsibility ("Mistakes were made by me")',
        ],
        correctAnswer: 'Writing a lab procedure where materials matter more than the researcher',
        hint: 'Scientific methods keep materials and steps in focus.',
        explanation: 'Scientific procedures traditionally use passive voice to foreground materials and steps objectively.',
      },
      {
        id: 'm16_t06_ex02',
        type: 'fill_in_blank',
        prompt: 'Complete the impersonal passive: "The buried coins are estimated ___ been minted in the third century." (two words)',
        correctAnswer: 'to have',
        acceptableAnswers: ['to have'],
        hint: 'Perfect infinitive for an earlier historical event.',
        explanation: '"Are estimated to have been minted" expresses an earlier event in impersonal passive reporting.',
      },
      {
        id: 'm16_t06_ex03',
        type: 'sentence_correction',
        prompt: 'Improve clarity by rewriting in active voice: "The project proposal was drafted by Maya."',
        correctAnswer: 'Maya drafted the project proposal.',
        acceptableAnswers: ['Maya drafted the project proposal.', 'Maya drafted the project proposal'],
        hint: 'Put the known doer ("Maya") first.',
        explanation: 'When a named person performs a straightforward action, active voice is clearer and more concise.',
      },
    ],
    quiz: [
      {
        id: 'm16_t06_q01',
        question: 'Which sentence correctly uses an impersonal passive reporting structure?',
        options: [
          'It is report that passenger numbers rose sharply.',
          'Passenger numbers are reported to rise sharply last year.',
          'Passenger numbers are reported to have risen sharply last year.',
          'They are reported that passenger numbers rose.',
        ],
        correctIndex: 2,
        explanation: 'Reporting an earlier ("last year") rise uses "are reported to have risen".',
      },
      {
        id: 'm16_t06_q02',
        question: 'Why might a writer choose passive in "The bridge was destroyed by a flash flood that had swept down from three valleys"?',
        options: [
          'Passive is required whenever a sentence mentions nature',
          'End-weight: placing the long descriptive agent phrase at the end keeps the sentence balanced',
          'Because "destroy" is an intransitive verb',
          'To hide the existence of the bridge',
        ],
        correctIndex: 1,
        explanation: 'Moving a long noun phrase to the end ("end-weight") makes sentences easier to read.',
      },
    ],
    summary:
      'Default to active voice for energy and clarity, and choose passive intentionally when the agent is unknown, obvious, tactfully omitted, scientifically backgrounded, or long (end-weight).',
  }),

  buildGrammarLesson({
    id: 'en_gram_m16_t07',
    title: 'Common Mistakes in Active and Passive Voice',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Identify and repair the most frequent passive errors: missing "be", wrong V3 forms, and passivized intransitive verbs.',
      'Fix participle adjective confusion ("interested" vs "interesting", "bored" vs "boring").',
      'Catch accidental mid-sentence voice shifts and missing prepositions in phrasal/ditransitive passives.',
    ],
    introduction:
      'Even careful English writers run into recurring voice glitches: writing "was happened", dropping "be" in continuous passive ("is building"), confusing "-ed" vs "-ing" participles, or shifting voice halfway through a sentence. This review lab sharpens your proofreading reflex.',
    definition:
      'Active/passive error correction targets structural defects in voice construction, including missing "be" auxiliaries, V2 forms used instead of V3, invalid passives of intransitive or linking verbs, missing prepositions after passivized verbs, and unnecessary voice shifts.',
    detailedEnglishExplanation:
      'Scan every draft for six classic voice traps: (1) INTRANSITIVE / LINKING VERBS IN PASSIVE: Never passivize "happen, occur, arrive, exist, belong, consist, appear, seem, sleep" (*"The error was occurred"* -> "The error occurred"). (2) DROPPED "BE" OR WRONG PARTICIPLE: *"The car repaired yesterday"* leaves "car" performing the repair! Always keep both parts: "The car WAS repaired", and check irregular V3 ("was stolen", not *"was stole"; "is being built", not *"is building"). (3) PREPOSITION DROPS: Never drop the preposition from prepositional verbs (*"The nurse was relied"* -> "The nurse was relied ON") or from "explain/suggest" (*"We were explained"* -> "It was explained TO us"). (4) "-ED" VS "-ING" ADJECTIVE CONFUSION: People feel "-ed" ("We were bored/excited/confused"); things/causes ARE "-ing" ("The lecture was boring/exciting/confusing"). (5) UNNECESSARY VOICE SHIFTS: Keep parallel voice inside one sentence (*"Once you upload the file, it is verified by the server"* -> better: "Once the file is uploaded, it is verified...").',
    rulesAndStructures: [
      {
        ruleTitle: 'Two-Part Passive Integrity Check',
        pattern: 'Subject + BE (am/is/are/was/were/be/been + optional being) + Past Participle (V3)',
        explanation:
          'Never leave an inanimate receiver acting as an active subject (*"The bridge is repairing"* -> "is being repaired").',
        examples: [
          'Wrong: The road is repairing this week. -> Right: The road is being repaired this week.',
          'Wrong: The window broke by the wind. -> Right: The window was broken by the wind.',
        ],
      },
      {
        ruleTitle: 'Forbidden Passives & Voice Consistency',
        pattern: 'No passive for: happen, occur, arrive, die, sleep, consist, belong, seem',
        explanation:
          'Check that every passive verb actually takes a direct object in active voice and maintain parallel voice across clauses.',
        examples: [
          'Wrong: The team consists of six analysts -> *"is consisted of"*. Right: The team consists of six analysts.',
          'Wrong: After we checked the gauges, the valves were closed. -> Parallel: After we checked the gauges, we closed the valves.',
        ],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Catching missing "be" ("was/were"), V2 vs V3 ("wrote" vs "written"), and "was happened".',
        explanation:
          'Ask two fast questions: Can the subject DO the action itself? (A letter cannot write itself -> "was written"!) And does the verb have an object? ("Arrive" and "happen" NEVER take "was".)',
        keyRules: [
          'Never write *"was happened" or *"was arrived".',
          'Check irregular V3 forms ("written, spoken, taken, seen, built").',
        ],
        examples: [
          'Wrong: My keys were stole. -> Right: My keys were stolen.',
          'Wrong: An accident was happened. -> Right: An accident happened.',
        ],
      },
      Intermediate: {
        focus: 'Fixing active "-ing" on passive subjects ("is building"), "-ed/-ing" confusion, and "explain/suggest" errors.',
        explanation:
          'Sentences like *"The stadium is building now"* sound as if the stadium has hands and tools! Add "being" + V3: "The stadium is being built now." Similarly, say "The rules were explained to us", never *"We were explained the rules".',
        keyRules: [
          'Ongoing passive needs "being + V3" ("is being tested").',
          'Feelings = "-ed" ("I was amazed"); causes = "-ing" ("The view was amazing").',
        ],
        examples: [
          'Wrong: The software is updating right now (when automatic/external). -> Clear passive: The software is being updated right now.',
          'Wrong: The students were very boring during the talk. -> Right: The students were very bored during the talk.',
        ],
      },
      Advanced: {
        focus: 'Eliminating awkward mid-sentence voice shifts, dangling passive agents, and stative verbs that resist passive ("resemble, lack, fit").',
        explanation:
          'Some transitive verbs describing states or measurements—such as "resemble, lack, fit, suit, hold, weigh"—do NOT normally form passives (*"Five liters are held by this tank"* is unnatural; keep "This tank holds five liters"). Also check participle openings ("Walking through the gate, the fountain was seen" = dangling modifier! Fix: "Walking through the gate, we saw the fountain").',
        keyRules: [
          'Do not passivize stative relational verbs like "resemble, suit, fit, lack, cost, weigh".',
          'Keep active subjects aligned with opening participial modifiers.',
        ],
        examples: [
          'Wrong: Entering the gallery, the marble statue was admired. -> Right: Entering the gallery, visitors admired the marble statue.',
          'Wrong: Experience is lacked by the applicant. -> Right: The applicant lacks experience.',
        ],
      },
    },
    examples: [
      'occurred (not *was occurred)',
      'is being repaired (not *is repairing)',
      'was broken (not *was broke)',
      'explained to us (not *we were explained)',
    ],
    exampleSentences: [
      {
        english: 'The unexpected power failure occurred right after midnight.',
        usageContext: 'Keeping intransitive "occur" strictly in active voice',
        highlightFocus: 'failure occurred',
        whyCorrect: '"Occur" has no object, so it remains active (never *"was occurred").',
      },
      {
        english: 'A new bicycle lane is being painted along Oak Street this week.',
        usageContext: 'Using continuous passive "is being + V3" for an inanimate subject',
        highlightFocus: 'is being painted',
        whyCorrect: 'A bicycle lane cannot paint itself, so "is being painted" prevents the active error *"is painting"*.',
      },
      {
        english: 'Opening the parcel, Elena discovered a handwritten note inside.',
        usageContext: 'Active voice matching the opening participle subject ("Elena")',
        highlightFocus: 'Opening the parcel, Elena discovered',
        whyCorrect: 'Avoids a dangling passive modifier like *"Opening the parcel, a note was discovered"*.',
      },
    ],
    realLifeUsage: [
      'Proofreading IELTS/PTE essays and academic abstracts for "was occurred / is consisted of" traps.',
      'Polishing technical documentation so instructions stay consistent in voice.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: '"was bored" (Feelings) vs "was boring" (Cause)',
        differenceSummary:
          '"-ed" participles describe how a person or animal feels ("I was bored"); "-ing" participles describe the quality causing that feeling ("The speech was boring").',
        contrastExampleA: 'The audience looked genuinely surprised by the ending.',
        contrastExampleB: 'The ending of the documentary was genuinely surprising.',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Our department is consisted of twelve engineers.',
        correct: 'Our department consists of twelve engineers.',
        why: '"Consist of" is always active—never make it passive (*"is consisted of"*).',
      },
      {
        incorrect: 'The new museum is building near the river.',
        correct: 'The new museum is being built near the river.',
        why: 'Add "being" and V3 "built" because the museum receives the construction.',
      },
      {
        incorrect: 'Entering the lobby, a loud bell was heard.',
        correct: 'Entering the lobby, we heard a loud bell.',
        why: 'Avoid dangling modifiers by keeping the person who entered ("we") as the active subject.',
      },
    ],
    guidedPractice: [
      {
        id: 'm16_t07_gp1',
        instruction: 'Pattern: A strange noise + happened... — Hint: "Happen" is intransitive and cannot be passive.',
        prompt: 'Spot and fix the error: "A strange noise was happened in the hallway."',
        modelAnswer: 'A strange noise happened in the hallway.',
      },
      {
        id: 'm16_t07_gp2',
        instruction: 'Pattern: After reviewing the figures, the board + approved... — Hint: Match the active subject ("the board") right after "After reviewing...".',
        prompt: 'Fix the dangling passive sentence: "After reviewing the figures, the budget was approved by the board."',
        modelAnswer: 'After reviewing the figures, the board approved the budget.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm16_t07_ex01',
        type: 'multiple_choice',
        prompt: 'Which sentence has NO active/passive voice errors?',
        options: [
          'The committee is consisted of five senior researchers.',
          'All the old streetlamps are replacing with LEDs right now.',
          'The lost suitcase was returned to its owner this morning.',
          'We were suggested to take the coastal highway.',
        ],
        correctAnswer: 'The lost suitcase was returned to its owner this morning.',
        hint: 'Reject *"is consisted"*, active *"are replacing"*, and *"We were suggested"*.',
        explanation: '"Was returned" uses "be + V3" cleanly on a transitive verb.',
      },
      {
        id: 'm16_t07_ex02',
        type: 'sentence_correction',
        prompt: 'Fix this sentence: "The main server is repairing by technicians right now."',
        correctAnswer: 'The main server is being repaired by technicians right now.',
        acceptableAnswers: [
          'The main server is being repaired by technicians right now.',
          'The main server is being repaired right now.',
        ],
        hint: 'Use Present Continuous Passive ("is being + V3").',
        explanation: 'Because the server receives the repair, it must use "is being repaired".',
      },
      {
        id: 'm16_t07_ex03',
        type: 'identify_form',
        prompt: 'Which word fits: "The attendees felt ___ because the workshop slides were packed with examples."',
        options: ['engaged', 'engaging'],
        correctAnswer: 'engaged',
        hint: 'Describes how the people ("The attendees") felt.',
        explanation: 'Use "-ed" ("engaged") for how people feel; use "-ing" ("engaging") for the workshop itself.',
      },
    ],
    quiz: [
      {
        id: 'm16_t07_q01',
        question: 'Which sentence correctly fixes *"A terrible storm was occurred last Tuesday"*?',
        options: [
          'A terrible storm was been occurred last Tuesday.',
          'A terrible storm occurred last Tuesday.',
          'A terrible storm had occurred by Tuesday.',
          'It was occurred a terrible storm last Tuesday.',
        ],
        correctIndex: 1,
        explanation: '"Occur" is intransitive and takes only active voice ("occurred").',
      },
      {
        id: 'm16_t07_q02',
        question: 'Which rewrite eliminates the dangling modifier in *"Checking the map, the trailhead was spotted by the hikers"*?',
        options: [
          'Checking the map, the trailhead had been spotted by the hikers.',
          'Checking the map, the hikers spotted the trailhead.',
          'By checking the map, the trailhead was spotted.',
          'Checked the map, the trailhead was spotted by the hikers.',
        ],
        correctIndex: 1,
        explanation: 'Converting to active voice puts "the hikers" right after "Checking the map".',
      },
    ],
    summary:
      'Prevent voice errors by keeping intransitive/stative verbs ("happen, consist, resemble") active, always pairing "be + V3" (plus "being" for ongoing passive), keeping prepositions attached, and avoiding voice shifts.',
  }),
];
