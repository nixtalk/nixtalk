import { AcademyLessonContentSchema } from '../../types/englishAcademy';
import { buildGrammarLesson } from './lessonBuilder';

export const MODULE_08_LESSONS: AcademyLessonContentSchema[] = [
  // 1. Prepositions of Time
  buildGrammarLesson({
    id: 'en_gram_m08_t01',
    title: 'Prepositions of Time (at, on, in, since, for, during, until, by)',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 15,
    learningObjectives: [
      'Master the core AT / ON / IN time triangle from exact clock moments to days/dates to months/years.',
      'Distinguish "for" (duration), "since" (starting point), "during" (inside a named period), "by" (deadline), and "until" (continuing up to).',
      'Know when NOT to use a time preposition before "this, next, last, every, yesterday, tomorrow".',
    ],
    introduction:
      'Why do we say "at 9:00 AM", "on Monday", and "in May"—yet "at night" and "next Monday" with NO preposition? Mastering English time prepositions makes every schedule sound natural.',
    definition:
      'A preposition of time connects a noun or time expression to a verb to show when an action happens, how long it lasts, or by what deadline it finishes.',
    detailedEnglishExplanation:
      'Picture an upside-down pyramid from narrowest to widest: AT = exact clock times and specific points ("at 7:30", "at noon", "at midnight", "at the moment"); ON = single days, dates, and specific day parts ("on Friday", "on July 4th", "on Monday morning"); IN = longer spans like months, seasons, years, decades, and general parts of the day ("in April", "in winter", "in 2026", "in the morning"). Remember the zero-preposition rule: drop "on/in/at" before "this, that, next, last, every, yesterday, today, tomorrow" ("See you next Friday", NOT "on next Friday").',
    rulesAndStructures: [
      {
        ruleTitle: 'The AT / ON / IN Time Pyramid',
        pattern: 'AT (clock time, noon, night) | ON (days, dates, "Friday night") | IN (months, years, seasons, "the morning")',
        explanation:
          'Whenever a part of the day is paired with a specific day or date, "on" wins ("on Tuesday morning", NOT "in Tuesday morning").',
        examples: ['at 6:15 PM', 'on October 10', 'in 2025', 'at night / in the evening'],
      },
      {
        ruleTitle: 'Duration, Deadlines & Periods',
        pattern: 'for + length ("for 2 hours") | since + start point ("since 2022") | during + noun period ("during the flight") | by = no later than | until = continuing up to',
        explanation:
          'Compare "Stay until 5 PM" (continuous stay) vs "Submit by 5 PM" (deadline at or before 5).',
        examples: ['Wait until Monday.', 'Finish the draft by Monday.'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Core AT / ON / IN usage and dropping prepositions before "today, tomorrow, next, last, every".',
        explanation:
          'Memorize the three classics ("at 8 o’clock", "on Monday", "in July") plus two special fixed pairs: "in the morning/afternoon/evening" vs "at night / at the weekend (UK) / on the weekend (US)".',
        keyRules: [
          'Say "next week / last Friday / every morning" WITHOUT "in" or "on".',
          'Say "at night" (not "in the night" for general nights), and "in the morning/afternoon/evening".',
        ],
        examples: ['Our class starts at 9 AM on Wednesday.', 'I do not work on Sundays.'],
      },
      Intermediate: {
        focus: '"Since vs for vs during" and "by vs until".',
        explanation:
          'Never write "during three hours"—use "for" before a length of time ("for three hours") and "during" before a named event or period ("during the meeting"). Likewise, distinguish "until" (state/action continues to a stop point) from "by" (single event completed before or at a deadline).',
        keyRules: [
          '"For" + duration ("for ten minutes"); "during" + named noun ("during dinner").',
          '"Until" = continue up to ("I’ll be at my desk until 4"); "by" = finish before/at ("Send it by 4").',
        ],
        examples: [
          'Please keep the door locked until midnight.',
          'Please submit your expense form by Friday afternoon.',
        ],
      },
      Advanced: {
        focus: '"In time" vs "on time", "in three days" vs "within three days", and "from ... to / through".',
        explanation:
          'Distinguish "on time" (punctual, at the scheduled minute: "The train left on time") from "in time" (early enough to succeed: "We arrived just in time to catch the train"). Also note "in two weeks" (two weeks from now) vs "within two weeks" (at any point before two weeks pass).',
        keyRules: [
          '"On time" = punctual; "in time (for / to)" = early enough before a cutoff.',
          '"By the time + clause" marks a deadline relative to another event ("By the time we arrived, the show had begun").',
        ],
        examples: [
          'We reached the terminal just in time for boarding, and the flight departed on time.',
          'You will receive a confirmation within forty-eight hours.',
        ],
      },
    },
    examples: ['at noon', 'on Friday morning', 'in October', 'since 2021', 'for two weeks', 'by 5 PM'],
    exampleSentences: [
      {
        english: 'Our workshop opens at 9:30 AM on Tuesday in the main hall.',
        sentenceType: 'affirmative',
        usageContext: 'Exact clock time ("at") + specific day ("on")',
        highlightFocus: 'at 9:30 AM on Tuesday',
        whyCorrect: 'Uses "at" for clock time and "on" for the day of the week.',
      },
      {
        english: 'I did not check my phone during the seminar, and I waited until noon to reply.',
        sentenceType: 'negative',
        usageContext: '"During" + event noun and "until" + endpoint',
        highlightFocus: 'during the seminar ... until noon',
        whyCorrect: '"During" names the event ("the seminar"); "until" shows waiting continued up to noon.',
      },
      {
        english: 'Can you finish reviewing the slides by tomorrow afternoon?',
        sentenceType: 'interrogative',
        usageContext: 'Deadline "by" with "tomorrow afternoon" (no extra "on")',
        highlightFocus: 'by tomorrow afternoon',
        whyCorrect: '"By" sets the latest deadline without inserting "on" before "tomorrow".',
      },
    ],
    comparisonTable: {
      columns: ['Preposition', 'Use For', 'Natural Example'],
      rows: [
        ['at / on / in', 'clock / day & date / month, year, season', 'at 7 PM / on May 3 / in summer'],
        ['for / since / during', 'length / start point / named period', 'for 3 days / since Monday / during the trip'],
        ['by / until', 'deadline ("not later than") / continuation ("up to")', 'Finish by 6 PM / Stay until 6 PM'],
      ],
    },
    realLifeUsage: [
      'Confirming appointments, flights, and deadlines clearly without ambiguity.',
      'Talking about work/study experience ("for five years", "since 2020").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'By vs Until',
        differenceSummary:
          'Use "by" when an action finishes at or before a deadline; use "until" when an ongoing action or state continues up to a point and then stops.',
        contrastExampleA: 'Deadline: "Return the library book by Friday."',
        contrastExampleB: 'Continuation: "You can keep the library book until Friday."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Let’s meet on next Monday morning.',
        correct: 'Let’s meet next Monday morning.',
        why: 'Omit "on/in/at" before time expressions starting with "next, last, this, every".',
      },
      {
        incorrect: 'I lived in Karachi during four years.',
        correct: 'I lived in Karachi for four years.',
        why: 'Use "for" (not "during") before numbers/lengths of time.',
      },
    ],
    guidedPractice: [
      {
        id: 'm08_t01_gp1',
        instruction: 'Fill in "at", "on", "in", "by", or "until".',
        prompt: 'The exam starts ___ 8:00 AM ___ Monday, so please arrive ___ time.',
        modelAnswer: 'The exam starts at 8:00 AM on Monday, so please arrive on (or in) time.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm08_t01_ex1',
        type: 'fill_in_blank',
        prompt: 'Complete with "by" or "until": "Please submit your report ___ 5:00 PM Friday."',
        correctAnswer: 'by',
        hint: 'Submitting happens once, at or before the deadline.',
        explanation: 'Use "by" for deadlines ("no later than 5:00 PM").',
      },
      {
        id: 'm08_t01_ex2',
        type: 'sentence_correction',
        prompt: 'Correct the error: "She always gets up early in Sunday morning."',
        correctAnswer: 'She always gets up early on Sunday morning.',
        acceptableAnswers: ['She always gets up early on Sunday morning'],
        hint: 'When a day name ("Sunday") is included, which preposition wins?',
        explanation: 'Specific day + part of day takes "on" ("on Sunday morning").',
      },
      {
        id: 'm08_t01_ex3',
        type: 'multiple_choice',
        prompt: 'Which sentence has ZERO preposition errors?',
        options: [
          'We discussed the plan during two hours.',
          'They have worked together since five years.',
          'I’ll see you on next Thursday.',
          'He arrived just in time for the opening speech.',
        ],
        correctAnswer: 'He arrived just in time for the opening speech.',
        hint: '"During" needs a named period (not a duration number), "since" needs a start point, and "next" drops "on".',
        explanation: '"In time for" accurately means early enough before the event started.',
      },
    ],
    quiz: [
      {
        id: 'm08_t01_q1',
        question: 'Select the right pair: "He stayed in the office ___ 7 PM so he could finish the proposal ___ 7 PM."',
        options: ['by / until', 'until / by', 'for / since', 'during / on'],
        correctIndex: 1,
        explanation: 'Staying is continuous ("until 7 PM"); finishing is a deadline ("by 7 PM").',
      },
      {
        id: 'm08_t01_q2',
        question: 'Which phrase is grammatically correct?',
        options: ['in midnight', 'at the winter', 'on May 15th', 'in Friday evening'],
        correctIndex: 2,
        explanation: 'Dates always take "on" ("on May 15th"); midnight takes "at", winter takes "in", Friday evening takes "on".',
      },
    ],
    summary:
      'Use at (points/clock), on (days/dates), in (longer spans), for (duration), since (start point), during (named period), by (deadline), and until (continuation).',
  }),

  // 2. Prepositions of Place
  buildGrammarLesson({
    id: 'en_gram_m08_t02',
    title: 'Prepositions of Place (at, on, in, under, over, between, among)',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Locate people and objects accurately using AT (specific point), ON (surface/line), and IN (enclosed 3D space/area).',
      'Use spatial prepositions cleanly: under/below, over/above, next to/beside, in front of/behind, between/among.',
      'Distinguish subtle real-world expressions ("at the hospital" vs "in the hospital", "in a car" vs "on a bus").',
    ],
    introduction:
      'Why are you "in a taxi" yet "on a bus", or "at the door" yet "in the room"? English views place through clear spatial geometry: point (at), surface/line (on), and container (in).',
    definition:
      'A preposition of place locates a noun in physical space—showing whether something is at a point, on a surface, inside an area, above/below, or positioned relative to other objects.',
    detailedEnglishExplanation:
      'Visualize three shapes: AT = a pin/point on a map or specific functional spot ("at the bus stop", "at the front desk", "at 24 Oak Street"); ON = touching a surface or sitting along a line ("on the wall", "on the third floor", "on Main Street"); IN = inside an enclosed 3D space or bordered territory ("in a box", "in the kitchen", "in Tokyo"). For transport: use IN for small vehicles you sit inside without walking ("in a car/taxi") and ON for large vehicles with aisles/platforms ("on a bus/train/plane/ship") or two-wheelers ("on a bike").',
    rulesAndStructures: [
      {
        ruleTitle: 'Point (AT) vs Surface (ON) vs Container (IN)',
        pattern: 'AT = point/address/function | ON = surface/floor/road/large transport | IN = enclosed room/city/country/car',
        explanation:
          'Think of the physical shape or functional purpose of the place.',
        examples: ['at the entrance', 'on the table / on the 2nd floor', 'in the drawer / in Lahore'],
      },
      {
        ruleTitle: 'Between vs Among & Over vs Above',
        pattern: 'between = distinct individual items (usually 2) | among = surrounded by a group (3+) | over = directly above or covering | under = directly beneath',
        explanation:
          'Even with 3+ items, use "between" when naming distinct individual points ("trade between France, Spain, and Italy").',
        examples: ['Wait between the two pillars.', 'She stood among the crowd.'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Core AT/ON/IN locations plus under, over, behind, in front of, next to.',
        explanation:
          'Practice everyday objects and addresses: "on the desk", "in the bag", "at home", "under the chair", and "next to the bank".',
        keyRules: [
          'Use "in" for cities and countries ("in Karachi", "in Canada").',
          'Use "at" for exact street addresses with house numbers ("at 45 Green Street") and "on" for street names alone ("on Green Street").',
        ],
        examples: ['My keys are on the kitchen counter.', 'She is waiting at the bus stop.'],
      },
      Intermediate: {
        focus: 'Transport (in a car vs on a bus), media ("on TV, in the newspaper, on a website"), and "at the corner vs in the corner".',
        explanation:
          'Notice how room corners vs street corners differ: an object sits "in the corner of a room" (inside the enclosed room), while a café sits "on/at the corner of 5th and Oak" (outer street intersection). Also note "at the hospital" (visiting/working there) vs "in the hospital" (admitted as a patient, US; "in hospital" UK).',
        keyRules: [
          'Use "on" for screens, websites, radio, TV, and floors ("on page 4", "on the internet").',
          'Use "in" for printed books, photos, and mirrors ("in the picture", "in the mirror").',
        ],
        examples: [
          'I read about the festival in the newspaper and saw photos on their website.',
          'We sat in a quiet corner of the café.',
        ],
      },
      Advanced: {
        focus: 'Prepositional nuance: "above vs over", "below vs under", "opposite vs in front of", and "between vs among".',
        explanation:
          '"In front of" means ahead on the same side or facing the same direction (e.g., waiting in a line: "Ali stood in front of me"); "opposite / across from" means facing each other across a street or table. Use "under/over" for direct vertical alignment or covering ("a blanket over the chair"), and "below/above" for elevation/measurement scales ("200 meters above sea level", "temperatures below zero").',
        keyRules: [
          'Use "above / below" for levels, temperatures, and scales ("below freezing", "above average").',
          'Use "between" for distinct one-to-one relationships even among three or more named entities.',
        ],
        examples: [
          'The pharmacy sits directly opposite the train station.',
          'Temperatures stayed below zero throughout January.',
        ],
      },
    },
    examples: ['at the front desk', 'on the second floor', 'in a taxi', 'on the train', 'between the two buildings', 'below zero'],
    exampleSentences: [
      {
        english: 'Our office is on the fourth floor at 120 Market Street in Toronto.',
        sentenceType: 'affirmative',
        usageContext: 'Floor ("on"), full street address ("at"), and city ("in")',
        highlightFocus: 'on the fourth floor at 120 Market Street in Toronto',
        whyCorrect: 'Demonstrates all three core place prepositions accurately in one address.',
      },
      {
        english: 'Do not leave sensitive documents on the desk or in an unlocked drawer.',
        sentenceType: 'negative',
        usageContext: 'Surface ("on") vs container ("in") in negative imperative',
        highlightFocus: 'on the desk ... in an unlocked drawer',
        whyCorrect: 'Matches flat surface vs enclosed container accurately.',
      },
      {
        english: 'Did you leave your umbrella on the train or in the taxi?',
        sentenceType: 'interrogative',
        usageContext: 'Public transit ("on") vs small passenger car ("in")',
        highlightFocus: 'on the train ... in the taxi',
        whyCorrect: 'Follows English vehicle preposition rules.',
      },
    ],
    comparisonTable: {
      columns: ['Preposition', 'Spatial Concept', 'Everyday Examples'],
      rows: [
        ['at', 'Exact point / address / functional spot', 'at the door, at school, at 14 Oak Ave'],
        ['on', 'Surface / floor / road / large transport / screen', 'on the wall, on Main St, on a plane, on a screen'],
        ['in', 'Enclosed 3D space / city / country / car / print', 'in the box, in Paris, in a car, in the book'],
      ],
    },
    realLifeUsage: [
      'Giving clear addresses, floor numbers, and meeting points.',
      'Locating lost items or describing room layouts clearly.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'In Front Of vs Opposite (Across From)',
        differenceSummary:
          '"In front of" refers to position ahead on the same orientation (e.g., blocking the screen); "opposite / across from" means facing each other across a street or table.',
        contrastExampleA: '"A tall truck parked in front of our driveway." (ahead/blocking)',
        contrastExampleB: '"The bakery is opposite the library." (facing across the street)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'My sister lives at London.',
        correct: 'My sister lives in London.',
        why: 'Cities, states, and countries take "in" (reserve "at" for transit stops or exact street addresses).',
      },
      {
        incorrect: 'I saw an interesting article on the book.',
        correct: 'I saw an interesting article in the book. (or: on page 12)',
        why: 'Use "in" for contents inside a book/newspaper, and "on" for a specific page or screen.',
      },
    ],
    guidedPractice: [
      {
        id: 'm08_t02_gp1',
        instruction: 'Complete with "at", "on", or "in".',
        prompt: 'We stayed ___ a small hotel ___ King Street ___ Edinburgh.',
        modelAnswer: 'We stayed at (or in) a small hotel on King Street in Edinburgh.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm08_t02_ex1',
        type: 'fill_in_blank',
        prompt: 'Fill in "in" or "on": "She wrote a quick note ___ the bus before getting out and getting ___ a taxi."',
        correctAnswer: 'on ... in',
        acceptableAnswers: ['on / in', 'on, in'],
        hint: 'Large public transport uses "on"; a passenger car/taxi uses "in".',
        explanation: 'Say "on the bus" and "in a taxi".',
      },
      {
        id: 'm08_t02_ex2',
        type: 'multiple_choice',
        prompt: 'Choose the right preposition: "The new café is located ___ the third floor."',
        options: ['at', 'in', 'on', 'under'],
        correctAnswer: 'on',
        hint: 'Building floors are treated as surfaces/levels.',
        explanation: 'Always use "on" with building floors ("on the first/third floor").',
      },
      {
        id: 'm08_t02_ex3',
        type: 'sentence_correction',
        prompt: 'Fix the preposition: "Temperatures dropped under zero last night."',
        correctAnswer: 'Temperatures dropped below zero last night.',
        acceptableAnswers: ['Temperatures dropped below zero last night'],
        hint: 'Use the vertical scale preposition for temperature/elevation.',
        explanation: 'Scales like temperature and sea level pair with "below" and "above".',
      },
    ],
    quiz: [
      {
        id: 'm08_t02_q1',
        question: 'Which sentence uses place prepositions accurately?',
        options: [
          'The keys are in the top shelf.',
          'Wait for me at the corner of the classroom.',
          'The train passes through a tunnel below the river.',
          'There is a notice on the wall above the printer.',
        ],
        correctIndex: 3,
        explanation: '"On the wall" (surface) and "above the printer" (higher level) are both exact.',
      },
      {
        id: 'm08_t02_q2',
        question: 'When comparing three distinct named countries in an agreement ("Switzerland, France, and Germany"), which preposition is standard?',
        options: ['among', 'between', 'across', 'under'],
        correctIndex: 1,
        explanation: 'Use "between" when listing distinct individual items—even three or more.',
      },
    ],
    summary:
      'Use at for points/addresses, on for surfaces/floors/large transit, in for enclosed spaces/cities/cars, and match between/among and above/over to exact relationships.',
  }),

  // 3. Prepositions of Direction / Movement
  buildGrammarLesson({
    id: 'en_gram_m08_t03',
    title: 'Prepositions of Direction / Movement (to, into, onto, towards, across, through)',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Express motion and destination cleanly using "to, into, onto, towards, across, through, along, past, over".',
      'Distinguish "to" (reaching a destination) from "towards" (moving in that direction without necessarily arriving).',
      'Distinguish "across" (flat open surface from side A to B) from "through" (enclosed 3D space/tunnel/forest).',
    ],
    introduction:
      'Static places use "in" and "on", while movement requires action prepositions—"walked into the café", "climbed onto the roof", "drove through the tunnel", and "swam across the river".',
    definition:
      'A preposition of direction or movement shows the path, trajectory, or destination of a moving person or object.',
    detailedEnglishExplanation:
      'Direction prepositions pair with motion verbs ("go, walk, drive, run, climb, step, look"). Compare key pairs: (1) TO reaches a destination ("Walk to the bank"), whereas TOWARDS points in a general direction ("Walk towards the river, then turn left"). (2) INTO moves from outside to inside an enclosed space ("step into the room"); ONTO moves onto a top surface ("jump onto the stage"). (3) ACROSS crosses a flat open surface like a street, bridge, or river; THROUGH travels inside a 3D enclosed volume like a tunnel, doorway, crowd, or forest.',
    rulesAndStructures: [
      {
        ruleTitle: 'Destination vs General Direction',
        pattern: 'to = reaches endpoint | towards = heading in that direction (no arrival guaranteed)',
        explanation:
          'Use "to" for complete trips and "towards" for orientation or partial movement.',
        examples: ['We drove to Lahore.', 'She walked towards the exit to check the sign.'],
      },
      {
        ruleTitle: 'Across (2D Surface) vs Through (3D Space) vs Along (Line)',
        pattern: 'across = flat surface (road, bridge, field) | through = surrounded/3D (tunnel, woods, gate) | along = parallel to a path/coast',
        explanation:
          'Picture the geometry of the path: flat crossing (across), inside surroundings (through), or following a line (along).',
        examples: ['Walk across the crosswalk.', 'Drive through the tunnel.', 'Jog along the canal.'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Core movement words: to, from, into, out of, onto, off, up, down.',
        explanation:
          'Remember: use "to" after "go, walk, drive, fly" ("go to work", "fly to Dubai")—except with "home" ("go home")! And use "into" when entering a room or building ("walk into the shop").',
        keyRules: [
          'Say "go to school" (destination) and "walk into the classroom" (entering inside).',
          'Say "get into/out of a car" vs "get onto/off a bus, train, or bike".',
        ],
        examples: ['Please step into the elevator.', 'Take the books out of your backpack.'],
      },
      Intermediate: {
        focus: 'Contrasting "across vs through vs over vs past" and "to vs towards".',
        explanation:
          'Giving clear directions depends on exact geometry: "Go past the post office" (pass beside it without stopping), "Walk across the square" (open surface), "Go through the archway" (enclosed opening), and "Climb over the fence" (up and down across an obstacle).',
        keyRules: [
          '"Past" (preposition) = beyond/by something ("Walk past the bakery"); "passed" = past tense verb ("We passed the bakery").',
          'Drop "to" after "reach" and "enter" ("reached the station", NOT "reached to the station").',
        ],
        examples: [
          'Walk along River Road, go past the bank, and turn right across the bridge.',
          'Sunlight streamed through the tall glass windows.',
        ],
      },
      Advanced: {
        focus: 'Figurative movement prepositions and strict transitive-verb omissions ("enter, approach, reach").',
        explanation:
          'Advanced speakers use directional prepositions metaphorically ("look into an issue", "get through a tough semester", "move towards an agreement") while avoiding illegal "to/into" after verbs that already encode direction: say "enter the room" (physical room), reserving "enter into" ONLY for abstract agreements ("enter into a contract/discussion").',
        keyRules: [
          'Physical entry = "enter the building" (no "into"); abstract agreement = "enter into a partnership".',
          '"Approach" takes a direct object with NO "to" ("approach the desk", NOT "approach to the desk").',
        ],
        examples: [
          'The train approached the platform smoothly before passengers stepped onto the train.',
          'Both companies agreed to enter into a five-year research partnership.',
        ],
      },
    },
    examples: ['walk into', 'step onto', 'head towards', 'walk across', 'drive through', 'walk past'],
    exampleSentences: [
      {
        english: 'Walk along the footpath, go through the park gate, and turn towards the museum.',
        sentenceType: 'affirmative',
        usageContext: 'Giving step-by-step directions with "along", "through", and "towards"',
        highlightFocus: 'along ... through ... towards',
        whyCorrect: 'Matches line ("along"), enclosed gate ("through"), and direction ("towards").',
      },
      {
        english: 'Do not run across the street when cars are approaching the intersection.',
        sentenceType: 'negative',
        usageContext: '"Across" for flat road + no "to" after "approaching"',
        highlightFocus: 'across the street ... approaching the intersection',
        whyCorrect: 'Uses "across" for a flat road and keeps "approaching" transitive.',
      },
      {
        english: 'Did the cat jump onto the bookshelf or climb into the open closet?',
        sentenceType: 'interrogative',
        usageContext: '"Onto" (surface) vs "into" (enclosed space)',
        highlightFocus: 'onto ... into',
        whyCorrect: 'Shows surface target ("onto") contrasted against enclosed target ("into").',
      },
    ],
    realLifeUsage: [
      'Giving and following walking, driving, and transit directions.',
      'Describing travel routes ("flew over the Alps, drove through the valley, walked along the pier").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Across vs Through vs Over',
        differenceSummary:
          '"Across" moves side-to-side on a flat plane; "through" moves inside a 3D enclosed or surrounded space; "over" arches above an obstacle.',
        contrastExampleA: '"We walked across the wooden bridge." (flat surface)',
        contrastExampleB: '"The train sped through the mountain tunnel." (enclosed 3D space)',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'We walked across the dark tunnel carefully.',
        correct: 'We walked through the dark tunnel carefully.',
        why: 'A tunnel surrounds you in 3D, so use "through" instead of "across".',
      },
      {
        incorrect: 'When we reached to the airport, boarding had begun.',
        correct: 'When we reached the airport, boarding had begun.',
        why: '"Reach" takes a direct object without "to" (unlike "arrive at/in" or "get to").',
      },
    ],
    guidedPractice: [
      {
        id: 'm08_t03_gp1',
        instruction: 'Choose "across", "through", or "past".',
        prompt: 'Walk ___ the pharmacy (don’t go inside), go ___ the pedestrian bridge, and walk ___ the covered market.',
        modelAnswer: 'Walk past the pharmacy, go across (or over) the pedestrian bridge, and walk through the covered market.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm08_t03_ex1',
        type: 'fill_in_blank',
        prompt: 'Complete with "across" or "through": "The hikers carefully walked ___ the thick forest."',
        correctAnswer: 'through',
        hint: 'Trees surround you on all sides like a 3D space.',
        explanation: 'Use "through" when moving inside surrounded 3D space like woods or crowds.',
      },
      {
        id: 'm08_t03_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the preposition: "She entered into the conference room quietly."',
        correctAnswer: 'She entered the conference room quietly.',
        acceptableAnswers: ['She walked into the conference room quietly.', 'She entered the conference room quietly'],
        hint: '"Enter" for physical rooms takes no preposition.',
        explanation: 'Drop "into" after "enter" for physical spaces (or use "walked into").',
      },
      {
        id: 'm08_t03_ex3',
        type: 'multiple_choice',
        prompt: 'Choose the correct direction sentence:',
        options: [
          'The bird flew across the open window into the kitchen.',
          'The bird flew through the open window into the kitchen.',
          'The bird flew onto the open window to inside.',
          'The bird approached to the window.',
        ],
        correctAnswer: 'The bird flew through the open window into the kitchen.',
        hint: 'An open window frame is an opening you pass inside ("through") to enter ("into").',
        explanation: 'Passes "through" the window opening and moves "into" the enclosed kitchen.',
      },
    ],
    quiz: [
      {
        id: 'm08_t03_q1',
        question: 'Which option correctly uses "past" as a preposition?',
        options: [
          'We passed past the stadium at noon.',
          'Walk past the library and turn left at the fountain.',
          'He walked passed the library quickly.',
          'In the past, people walked there.',
        ],
        correctIndex: 1,
        explanation: '"Walk past the library" uses preposition "past" cleanly after "walk" ("passed" is a verb; D is a noun).',
      },
      {
        id: 'm08_t03_q2',
        question: 'Which sentence clearly means moving in the general direction of the coast without necessarily reaching it?',
        options: [
          'They drove to the coast.',
          'They drove onto the coast.',
          'They drove towards the coast.',
          'They drove through the coast.',
        ],
        correctIndex: 2,
        explanation: '"Towards" expresses direction/orientation rather than completed arrival.',
      },
    ],
    summary:
      'Match movement prepositions to path geometry: to (endpoint), towards (direction), into/onto (entering/landing), across (flat surface), and through (3D space).',
  }),

  // 4. Prepositions of Manner, Cause and Instrument
  buildGrammarLesson({
    id: 'en_gram_m08_t04',
    title: 'Prepositions of Manner, Cause and Instrument (by, with, because of, due to)',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Distinguish "by" (means, transport, method, agent) from "with" (physical tool, body part, accompanying manner).',
      'Express cause concisely with "because of", "due to", "owing to", and "thanks to" + noun phrase.',
      'Apply the traditional formal distinction between "due to" (modifying nouns) and "because of / owing to" (modifying verbs).',
    ],
    introduction:
      'Do you write "by a pen" or "with a pen"? Do you say "by bus" or "with bus"? Choosing the right preposition for tools, transport, and reasons immediately elevates your accuracy.',
    definition:
      'Prepositions of manner, cause, and instrument explain HOW something is done (by, with, like, in), WHAT TOOL is used (with), or WHY something happened (because of, due to, from, for).',
    detailedEnglishExplanation:
      'Use BY for general methods, communication channels, and transport ("by train", "by email", "by practicing daily"—with NO "a/the" before transport!). Use WITH for physical tools, instruments, and body parts ("cut with scissors", "sign with a blue pen", "open with your key") and manner ("greet with a smile"). For reasons before a noun phrase, use "because of", "due to", "owing to", or positive "thanks to" ("delayed because of fog", NOT "because fog").',
    rulesAndStructures: [
      {
        ruleTitle: 'Instrument (WITH) vs Method/Transport (BY)',
        pattern: 'WITH + tool/body part ("with a hammer", "with my own hands") | BY + method/transport (no article: "by bus", "by hand", "by V-ing")',
        explanation:
          'If you insert "a/the/my" before a transport noun, switch from "by" to "in/on" ("by car", yet "in my car" / "on the 8 AM bus").',
        examples: ['fixed with a wrench', 'sent by courier', 'delivered in my car'],
      },
      {
        ruleTitle: 'Cause Prepositions + Noun Phrase',
        pattern: '[because of / due to / thanks to / on account of] + Noun Phrase (NOT full Subject + Verb clause)',
        explanation:
          'Never place a full "Subject + Verb" clause straight after "because of"—add "the fact that" or switch to "because".',
        examples: ['canceled because of the storm', 'promoted thanks to her hard work'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Transport ("by bus, by train, on foot") and physical tools ("with a pen, with a knife").',
        explanation:
          'Say "by bus / by car / by plane" with NO "a/the", remember "on foot" (NOT "by foot"), and use "with" for tools you hold in your hand.',
        keyRules: [
          'Say "I go to work by bus" or "on foot" (never "by a bus" or "by foot").',
          'Say "Write with a pencil" (never "write by a pencil").',
        ],
        examples: ['She drew the map with a ruler.', 'We traveled to Multan by train.'],
      },
      Intermediate: {
        focus: '"Because of vs because", "by + -ing" (method), and manner phrases ("in a calm voice", "with patience").',
        explanation:
          'Use "by + V-ing" to explain the method you used to achieve a result ("You improve fluency by speaking every day"). And always follow "because of" with a noun phrase ("because of heavy rain"), saving "because" for full clauses ("because it rained heavily").',
        keyRules: [
          '"Because" + Subject + Verb | "Because of" + Noun / -ing.',
          'Use "in" for language, color/ink, and voice tone ("written in English", "signed in black ink", "spoke in a soft voice").',
        ],
        examples: [
          'He learned those words by reading short articles every morning.',
          'All ferries were paused because of strong winds.',
        ],
      },
      Advanced: {
        focus: 'Formal cause precision: "due to" vs "owing to", "through" for agency/process, and "with" vs "by" in passive clauses.',
        explanation:
          'In strict formal style, "due to" follows the verb "be" or modifies a noun ("The delay was due to fog"; "Delays due to fog frustrated travelers"), whereas "owing to" or "because of" modifies verbs/clauses ("The train stopped owing to / because of fog"). Also contrast passive agents vs instruments: "The window was broken BY the wind WITH a fallen branch."',
        keyRules: [
          'In passive voice, use "by + doer/agent" and "with + tool/material" ("painted by an artist with oil paints").',
          'Use "thanks to" exclusively for positive or fortunate causes (avoid ironic "thanks to the accident" in formal writing).',
        ],
        examples: [
          'The interruption was due to a routine server upgrade.',
          'The lock was opened by a locksmith with a specialized pick.',
        ],
      },
    },
    examples: ['with a pen', 'by train', 'on foot', 'because of the rain', 'due to fog', 'by practicing daily'],
    exampleSentences: [
      {
        english: 'She signed the contract in blue ink with a fountain pen.',
        sentenceType: 'affirmative',
        usageContext: 'Medium ("in blue ink") + physical instrument ("with a fountain pen")',
        highlightFocus: 'in blue ink with a fountain pen',
        whyCorrect: 'Uses "in" for ink/medium and "with" for the physical tool held in hand.',
      },
      {
        english: 'We could not commute by bicycle because of the sudden downpour.',
        sentenceType: 'negative',
        usageContext: 'Transport ("by" + no article) + cause phrase ("because of")',
        highlightFocus: 'by bicycle because of the sudden downpour',
        whyCorrect: 'Drops article after "by" and follows "because of" with a noun phrase.',
      },
      {
        english: 'Did the team solve the bug by testing each module step by step?',
        sentenceType: 'interrogative',
        usageContext: 'Method ("by + -ing") in a question',
        highlightFocus: 'by testing',
        whyCorrect: '"By + gerund" explains the practical method used.',
      },
    ],
    comparisonTable: {
      columns: ['Meaning', 'Preposition', 'Correct Example'],
      rows: [
        ['Tool / Instrument', 'with (+ a/the + noun)', 'Slice the bread with a sharp knife.'],
        ['Transport / Method', 'by (+ noun without article / -ing)', 'Go by subway / learn by listening.'],
        ['Cause + Noun Phrase', 'because of / due to / thanks to', 'Canceled because of snow.'],
      ],
    },
    realLifeUsage: [
      'Explaining commuting methods, communication channels ("by email", "in person"), and tools.',
      'Giving clear professional reasons for delays or successes ("due to", "thanks to").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'By + Transport vs In / On + Specific Vehicle',
        differenceSummary:
          'Use "by + bare noun" for the mode of travel in general; switch to "in" or "on" whenever you add a determiner like "a, the, my, that".',
        contrastExampleA: 'General mode: "We traveled by car / by bus."',
        contrastExampleB: 'Specific vehicle: "We traveled in my cousin’s car / on the 7 AM bus."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'He opened the envelope by a pair of scissors.',
        correct: 'He opened the envelope with a pair of scissors.',
        why: 'Physical tools held or operated as instruments take "with", not "by".',
      },
      {
        incorrect: 'The picnic was canceled because of it started raining.',
        correct: 'The picnic was canceled because it started raining. (or: because of the rain)',
        why: '"Because of" is a preposition and takes a noun phrase, not a Subject + Verb clause.',
      },
    ],
    guidedPractice: [
      {
        id: 'm08_t04_gp1',
        instruction: 'Fix both preposition errors in this sentence.',
        prompt: 'She goes to college by the foot and writes notes by a black pen.',
        modelAnswer: 'She goes to college on foot and writes notes with a black pen.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm08_t04_ex1',
        type: 'fill_in_blank',
        prompt: 'Complete with "by" or "with": "The old oak door was carved ___ a local artist ___ hand tools."',
        correctAnswer: 'by ... with',
        acceptableAnswers: ['by / with', 'by, with'],
        hint: 'Agent/doer = "by"; instrument/tools = "with".',
        explanation: 'Passive agent takes "by" ("by a local artist"), and physical tools take "with" ("with hand tools").',
      },
      {
        id: 'm08_t04_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the cause structure: "Because of the bridge was icy, traffic slowed down."',
        correctAnswer: 'Because the bridge was icy, traffic slowed down.',
        acceptableAnswers: ['Because of the icy bridge, traffic slowed down.', 'Because the bridge was icy, traffic slowed down'],
        hint: 'Either drop "of" before a full clause or turn "the bridge was icy" into a noun phrase.',
        explanation: '"Because" takes a full clause; "because of" takes a noun phrase.',
      },
      {
        id: 'm08_t04_ex3',
        type: 'multiple_choice',
        prompt: 'Which transport phrase is grammatically correct?',
        options: [
          'travel by the train',
          'walk by foot',
          'arrive in my friend’s car',
          'commute with bus',
        ],
        correctAnswer: 'arrive in my friend’s car',
        hint: 'Specific possessive "my friend’s car" pairs with "in", while general mode takes bare "by train" or "on foot".',
        explanation: 'Use "in" before a car with a determiner/possessive ("in my friend’s car").',
      },
    ],
    quiz: [
      {
        id: 'm08_t04_q1',
        question: 'Select the best formal completion: "Flight cancellations ___ severe weather affected over fifty passengers."',
        options: ['because', 'due to', 'with', 'by'],
        correctIndex: 1,
        explanation: '"Due to + noun phrase" modifies the noun "cancellations" cleanly in formal English.',
      },
      {
        id: 'm08_t04_q2',
        question: 'How do you correctly express a method using a verb? "You can prevent data loss ___ regular backups."',
        options: ['with making', 'by make', 'by making', 'due to making'],
        correctIndex: 2,
        explanation: 'Express method or how something is achieved using "by + V-ing".',
      },
    ],
    summary:
      'Use "with" for tools and body parts, "by" for bare transport modes, methods (-ing), and passive agents, and "because of / due to" before noun phrases.',
  }),

  // 5. Prepositional Phrases
  buildGrammarLesson({
    id: 'en_gram_m08_t05',
    title: 'Prepositional Phrases',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Recognize the anatomy of a prepositional phrase: Preposition + (Modifiers) + Object of Preposition.',
      'Identify whether a prepositional phrase works as an adjective (modifying a noun) or an adverb (modifying a verb/clause).',
      'Prevent subject-verb agreement errors and misplaced modifiers caused by prepositional phrases.',
    ],
    introduction:
      '"The box of old letters IS missing"—not "ARE missing"! Learning to spot prepositional phrases unlocks cleaner subject–verb agreement and sharper sentence clarity.',
    definition:
      'A prepositional phrase is a group of words beginning with a preposition and ending with its noun, pronoun, or gerund object (along with any modifiers), acting as an adjective or adverb.',
    detailedEnglishExplanation:
      'Every prepositional phrase follows the pattern [Preposition + Object (+ Modifiers)], such as "under the wooden table" or "after checking the schedule". Importantly, a noun inside a prepositional phrase is NEVER the main subject of the sentence! So in "One of my colleagues works from Oslo", the subject is "One" (singular -> "works"), not "colleagues". Furthermore, place adjective prepositional phrases right beside the noun they describe so your sentence does not create comical misplaced meanings.',
    rulesAndStructures: [
      {
        ruleTitle: 'Core Structure & Object Case',
        pattern: 'Preposition + [Noun / Object Pronoun (me, him, her, us, them) / V-ing Gerund]',
        explanation:
          'Always use OBJECT pronouns after prepositions ("between you and me", NEVER "between you and I") and -ing gerunds for verbs ("before leaving", NOT "before leave").',
        examples: ['for Sarah and me', 'without asking anyone', 'in front of the station'],
      },
      {
        ruleTitle: 'Ignore Prepositional Phrases for Verb Agreement',
        pattern: '[Head Subject] + (of / in / with + Plural Noun) -> Verb agrees with Head Subject!',
        explanation:
          'Mentally cross out "of / in / with / on + noun" phrases to verify singular vs plural verbs.',
        examples: ['The quality [of these courses] IS high.', 'The bags [in the hallway] ARE heavy.'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Building accurate phrases with object pronouns ("with him", "for me") and -ing verbs after prepositions.',
        explanation:
          'Two golden habits: (1) use "me, him, her, us, them" after prepositions ("Give it to me"), and (2) whenever a verb follows a preposition ("after, before, without, for"), put it in -ing form ("Thank you for helping").',
        keyRules: [
          'Preposition + V-ing ("instead of waiting", "without speaking").',
          'Preposition + Object Pronoun ("between him and me").',
        ],
        examples: ['Thank you for calling me back.', 'She sat between Omar and me.'],
      },
      Intermediate: {
        focus: 'Adjectival vs adverbial prepositional phrases and subject–verb agreement across "of" phrases.',
        explanation:
          'An adjectival phrase answers "Which one?" right after a noun ("The house with the blue shutters"). An adverbial phrase answers "When, where, how, why?" ("We talked after the lecture"). Check agreement by stripping out the "of..." phrase!',
        keyRules: [
          'Match the verb to the head noun BEFORE "of/in/with" ("A box of apples was on the porch").',
          'Put a comma after introductory adverbial phrases of 4+ words ("At the end of the meeting, we voted").',
        ],
        examples: [
          'The list of accepted candidates is posted outside.',
          'Before boarding the flight, passengers scanned their passes.',
        ],
      },
      Advanced: {
        focus: 'Compound prepositions ("in spite of, with regard to, on behalf of") and eliminating misplaced prepositional modifiers.',
        explanation:
          'Notice how misplaced prepositional phrases distort meaning: "She served sandwiches to the guests on paper plates" makes it sound like the guests were sitting on paper plates! Move the phrase beside what it actually modifies ("She served sandwiches on paper plates to the guests").',
        keyRules: [
          'Keep prepositional modifiers close to the noun or verb they logically modify.',
          'Streamline bloated compound prepositions in concise writing ("with regard to" -> "about/regarding", "in order to" -> "to").',
        ],
        examples: [
          'On behalf of the entire team, I welcome you to the program.',
          'They discussed the proposal with clear examples in the afternoon session.',
        ],
      },
    },
    examples: ['in front of the library', 'without waiting', 'between you and me', 'one of the students', 'on behalf of', 'in spite of'],
    exampleSentences: [
      {
        english: 'The price of all three tickets includes breakfast and Wi-Fi.',
        sentenceType: 'affirmative',
        usageContext: 'Singular head subject "price" before plural prepositional phrase "of all three tickets"',
        highlightFocus: 'The price ... includes',
        whyCorrect: 'Verb "includes" agrees with singular "price", not "tickets".',
      },
      {
        english: 'She left without saying goodbye because she did not want to interrupt the call.',
        sentenceType: 'negative',
        usageContext: 'Preposition + gerund ("without saying")',
        highlightFocus: 'without saying',
        whyCorrect: 'Uses -ing verb form cleanly as object of preposition "without".',
      },
      {
        english: 'Could you keep this confidential between you and me until Friday?',
        sentenceType: 'interrogative',
        usageContext: 'Object pronoun ("me") inside prepositional phrase',
        highlightFocus: 'between you and me',
        whyCorrect: 'Both pronouns serve as objects of "between", requiring "me" instead of "I".',
      },
    ],
    realLifeUsage: [
      'Polite workplace openings ("In response to your email", "On behalf of our department").',
      'Keeping subject–verb agreement accurate in reports and formal essays.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Prepositional Phrase vs Infinitive ("to + V1")',
        differenceSummary:
          'When "to" is part of an infinitive ("I want to learn"), it takes a base verb V1. When "to" is a PREPOSITION ("look forward to", "used to", "committed to"), it takes a noun or V-ing!',
        contrastExampleA: 'Infinitive: "I hope to see you soon."',
        contrastExampleB: 'Prepositional Phrase: "I look forward to seeing you soon."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'A collection of rare stamps were displayed at the museum.',
        correct: 'A collection of rare stamps was displayed at the museum.',
        why: 'The head subject is singular "collection", not "stamps" inside the prepositional phrase.',
      },
      {
        incorrect: 'Between you and I, the schedule needs more buffer time.',
        correct: 'Between you and me, the schedule needs more buffer time.',
        why: 'Prepositions require object pronouns ("me, him, her, us, them").',
      },
    ],
    guidedPractice: [
      {
        id: 'm08_t05_gp1',
        instruction: 'Fix both the pronoun case and verb agreement errors.',
        prompt: 'One of my coworkers sent the gift for Sarah and I, and the box of chocolates are on your desk.',
        modelAnswer: 'One of my coworkers sent the gift for Sarah and me, and the box of chocolates is on your desk.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm08_t05_ex1',
        type: 'fill_in_blank',
        prompt: 'Complete with the right form of "review": "Thank you for ___ my draft so quickly."',
        correctAnswer: 'reviewing',
        hint: 'A verb directly after a preposition must be a gerund (-ing).',
        explanation: 'Preposition "for" takes the gerund form "reviewing".',
      },
      {
        id: 'm08_t05_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the agreement error: "The feedback from all five mentors were very encouraging."',
        correctAnswer: 'The feedback from all five mentors was very encouraging.',
        acceptableAnswers: ['The feedback from all five mentors was very encouraging'],
        hint: 'Uncountable "feedback" is the true subject.',
        explanation: 'Ignore "from all five mentors"; uncountable "feedback" takes singular "was".',
      },
      {
        id: 'm08_t05_ex3',
        type: 'multiple_choice',
        prompt: 'Which sentence avoids a misplaced prepositional phrase?',
        options: [
          'He bought a desk from a neighbor with wooden drawers.',
          'He bought a desk with wooden drawers from a neighbor.',
          'She noticed a deer driving down the highway.',
          'Between you and I, that plan won’t work.',
        ],
        correctAnswer: 'He bought a desk with wooden drawers from a neighbor.',
        hint: 'Place "with wooden drawers" right after "desk" (not after "neighbor").',
        explanation: 'Attaches "with wooden drawers" directly to "desk" so the meaning is crystal clear.',
      },
    ],
    quiz: [
      {
        id: 'm08_t05_q1',
        question: 'Select the sentence with accurate pronoun and gerund grammar:',
        options: [
          'They walked out without say a word to us.',
          'Just between you and I, the test was fair.',
          'I look forward to meeting your team tomorrow.',
          'The quality of these audio tracks are excellent.',
        ],
        correctIndex: 2,
        explanation: '"Look forward to" uses prepositional "to" + gerund "meeting" cleanly.',
      },
      {
        id: 'm08_t05_q2',
        question: 'In "The student in the blue jacket answered first", what role does "in the blue jacket" play?',
        options: [
          'Adverb modifying "answered"',
          'Adjective modifying "student"',
          'Main subject of the sentence',
          'Direct object of "answered"',
        ],
        correctIndex: 1,
        explanation: 'It specifies WHICH student, functioning adjectivally after the noun "student".',
      },
    ],
    summary:
      'Prepositional phrases take object pronouns and -ing gerunds, never act as the sentence subject for verb agreement, and belong close to the words they modify.',
  }),

  // 6. Verb + Preposition Combinations
  buildGrammarLesson({
    id: 'en_gram_m08_t06',
    title: 'Verb + Preposition Combinations',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 15,
    learningObjectives: [
      'Use high-frequency dependent verb + preposition pairs accurately (depend on, listen to, apologize for, wait for, agree with, apply for, belong to, look forward to).',
      'Recognize verbs that take NO preposition in English (discuss, enter, marry, answer, reach, ask).',
      'Understand how changing the preposition after a verb changes its meaning ("laugh at" vs "laugh with", "look for" vs "look after").',
    ],
    introduction:
      'In English, certain verbs are married to specific prepositions: we always "depend ON" (not "of"), "listen TO" (never "listen music"), and "discuss the plan" (never "discuss about").',
    definition:
      'Verb + preposition combinations (prepositional verbs) are verbs that consistently require a specific preposition before their noun, pronoun, or -ing object.',
    detailedEnglishExplanation:
      'Learning verbs together with their partner preposition saves hundreds of mistakes. High-frequency partners include: apologize TO someone FOR something, apply FOR a job / TO a university, depend ON, insist ON, consist OF, participate IN, rely ON, succeed IN, and wait FOR. Equally important are ZERO-preposition transitive verbs that learners often overload: we say "discuss a topic" (NO "about"), "answer a question" (NO "to"), "marry someone" (NO "with"), and "explain something TO someone" (NEVER "explain me the rule").',
    rulesAndStructures: [
      {
        ruleTitle: 'Top Dependent Verb + Preposition Pairs',
        pattern: 'depend/rely/insist ON | apologize/apply/wait FOR | listen/belong/respond TO | succeed/participate IN | consist OF',
        explanation:
          'When a verb action follows the preposition, always use -ing ("insisted on paying", "apologized for arriving late").',
        examples: ['It depends on the weather.', 'She succeeded in solving the issue.'],
      },
      {
        ruleTitle: 'The "Explain / Suggest / Describe" Pattern',
        pattern: 'explain / suggest / describe + [Thing] + TO + [Person] (NEVER "explain me")',
        explanation:
          'Unlike "tell me" or "give me", these verbs CANNOT take an indirect person right after the verb.',
        examples: ['Could you explain this rule to me?', 'He suggested a good café to us.'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Core daily pairs: listen to, look at, look for, wait for, talk to, ask for, belong to.',
        explanation:
          'Always attach "to" after "listen" ("listen to music") and "for" after "wait" ("Wait for me!"). Meanwhile, keep "ask" direct when talking to a person ("Ask the teacher", NOT "Ask to the teacher").',
        keyRules: [
          'Listen TO music / Wait FOR the bus / Look AT the board / Look FOR my keys.',
          'Say "discuss the plan" (NOT "discuss about the plan").',
        ],
        examples: ['I am waiting for my friend outside.', 'Listen to the audio carefully.'],
      },
      Intermediate: {
        focus: '"Apologize for", "depend on", "succeed in", "consist of", and the "explain [something] to [someone]" trap.',
        explanation:
          'Watch two major contrasts: (1) "arrive AT" (a building/station/event) vs "arrive IN" (a city/country)—never "arrive to"! (2) "Explain the rule to me" (NOT "explain me the rule").',
        keyRules: [
          'Arrive AT the airport / arrive IN Istanbul (never "arrive to").',
          'Say "consist of" (active: "The course consists of four units")—never passive "is consisted of".',
        ],
        examples: [
          'She apologized for missing the morning briefing.',
          'Could you explain the new schedule to the interns?',
        ],
      },
      Advanced: {
        focus: 'Meaning shifts by preposition ("care for vs care about", "dream of vs dream about", "hear of vs hear about vs hear from").',
        explanation:
          'Changing the preposition subtly shifts the verb’s meaning: "agree WITH a person/opinion" vs "agree ON a plan/date" vs "agree TO a proposal"; "look AFTER" (care for) vs "look INTO" (investigate); "remind someone OF" (trigger memory) vs "remind someone ABOUT" (remind not to forget).',
        keyRules: [
          '"Compare A to B" (show similarity) vs "Compare A with B" (examine similarities & differences).',
          '"Hear from" = receive news/message directly; "hear of" = know someone/something exists; "hear about" = learn details.',
        ],
        examples: [
          'The committee agreed on a new timeline after debating two options.',
          'That melody always reminds me of my childhood summer.',
        ],
      },
    },
    examples: ['depend on', 'apologize for', 'listen to', 'consist of', 'participate in', 'explain ... to'],
    exampleSentences: [
      {
        english: 'Success in this course depends on consistent daily practice.',
        sentenceType: 'affirmative',
        usageContext: 'Dependent preposition "on" after "depend"',
        highlightFocus: 'depends on',
        whyCorrect: '"Depend" always pairs with "on" (or "upon"), never "of" or "from".',
      },
      {
        english: 'We did not wait for the late bus because we did not want to arrive at the station late.',
        sentenceType: 'negative',
        usageContext: '"Wait for" and "arrive at" in negative context',
        highlightFocus: 'wait for ... arrive at',
        whyCorrect: 'Uses "for" after "wait" and "at" (never "to") for a station/building.',
      },
      {
        english: 'Did she apologize to the client for sending the wrong attachment?',
        sentenceType: 'interrogative',
        usageContext: '"Apologize to [person] for [reason + -ing]"',
        highlightFocus: 'apologize to ... for sending',
        whyCorrect: 'Shows person with "to" and reason with "for + gerund".',
      },
    ],
    comparisonTable: {
      columns: ['Verb + Preposition', 'Meaning / Focus', 'Example'],
      rows: [
        ['look for / look after / look into', 'search / take care of / investigate', 'We are looking into the billing issue.'],
        ['agree with / agree on / agree to', 'person/idea / shared decision / request', 'Both teams agreed on the launch date.'],
        ['arrive at / arrive in', 'specific building or stop / city or country', 'We arrived in London at 8 AM.'],
      ],
    },
    realLifeUsage: [
      'Writing natural polite emails ("Thank you for your reply", "I look forward to hearing from you", "apologize for the delay").',
      'Discussing responsibilities and team plans ("rely on", "participate in", "focus on").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Zero-Preposition Verbs (discuss, enter, reach, marry)',
        differenceSummary:
          'Some English verbs already include the relationship inside the verb and take a direct object with NO preposition.',
        contrastExampleA: 'With preposition: "talk ABOUT the budget" / "listen TO the podcast"',
        contrastExampleB: 'No preposition: "discuss the budget" / "answer the question" / "reach the office"',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Let’s discuss about the itinerary before we book.',
        correct: 'Let’s discuss the itinerary before we book.',
        why: '"Discuss" takes a direct object without "about" (use "talk about" if you want "about").',
      },
      {
        incorrect: 'Can you explain me how this form works?',
        correct: 'Can you explain to me how this form works?',
        why: '"Explain" requires "to" before the listener ("explain [something] to [someone]").',
      },
    ],
    guidedPractice: [
      {
        id: 'm08_t06_gp1',
        instruction: 'Correct both verb + preposition errors in this sentence.',
        prompt: 'When we arrived to Lahore, we discussed about the plan and listened music.',
        modelAnswer: 'When we arrived in Lahore, we discussed the plan and listened to music.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm08_t06_ex1',
        type: 'fill_in_blank',
        prompt: 'Complete with one preposition: "The team succeeded ___ launching the feature ahead of schedule."',
        correctAnswer: 'in',
        hint: '"Succeed" + ___ + -ing.',
        explanation: 'Always pair "succeed" with "in" (+ noun or V-ing).',
      },
      {
        id: 'm08_t06_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the error: "Please explain me why the figures changed."',
        correctAnswer: 'Please explain to me why the figures changed.',
        acceptableAnswers: ['Please explain why the figures changed to me.', 'Please explain to me why the figures changed'],
        hint: 'Insert "to" before "me".',
        explanation: 'Never put a bare indirect object directly after "explain"—use "explain to me".',
      },
      {
        id: 'm08_t06_ex3',
        type: 'multiple_choice',
        prompt: 'Which sentence is 100% grammatically accurate?',
        options: [
          'The training course is consisted of five modules.',
          'Everything depends of how early we register.',
          'We apologized for arriving late to the meeting.',
          'Have you applied on the new scholarship yet?',
        ],
        correctAnswer: 'We apologized for arriving late to the meeting.',
        hint: '"Consist of" is active (never passive); "depend on"; "apply for".',
        explanation: '"Apologized for arriving" uses "for + gerund" accurately.',
      },
    ],
    quiz: [
      {
        id: 'm08_t06_q1',
        question: 'Choose the right preposition: "What time did your flight arrive ___ Dubai?"',
        options: ['to', 'at', 'in', 'into'],
        correctIndex: 2,
        explanation: 'Cities and countries take "arrive in" (never "arrive to").',
      },
      {
        id: 'm08_t06_q2',
        question: 'Which verb takes NO preposition directly before its object?',
        options: ['listen', 'depend', 'discuss', 'apologize'],
        correctIndex: 2,
        explanation: 'Say "discuss a topic" directly without "about".',
      },
    ],
    summary:
      'Learn verbs with their fixed prepositions (depend on, succeed in, apologize for), use "explain to", and omit prepositions after "discuss, reach, enter, marry".',
  }),

  // 7. Adjective + Preposition Combinations
  buildGrammarLesson({
    id: 'en_gram_m08_t07',
    title: 'Adjective + Preposition Combinations',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Pair everyday adjectives with their natural prepositions (interested in, good at, proud of, afraid of, responsible for, familiar with, famous for).',
      'Distinguish how changing the preposition shifts meaning ("good at" vs "good for" vs "good to"; "sorry about" vs "sorry for").',
      'Follow adjective + preposition cleanly with nouns or -ing gerunds.',
    ],
    introduction:
      'Why do we say "interested IN" yet "excited ABOUT", or "good AT math" yet "good FOR your health"? Pairing adjectives with the right prepositions makes your English sound fluent and natural.',
    definition:
      'Adjective + preposition combinations are fixed pairings where a descriptive adjective requires a specific preposition to connect to a noun, pronoun, or -ing phrase.',
    detailedEnglishExplanation:
      'Just like verbs, many adjectives carry specific preposition partners: AT (good at, skilled at, surprised at/by), IN (interested in, involved in), OF (afraid of, proud of, aware of, tired of, full of, capable of), FOR (famous for, ready for, responsible for, suitable for), ABOUT (excited about, worried about, serious about), TO (similar to, married to, polite to, allergic to), and WITH (satisfied with, busy with, familiar with, crowded with). Whenever a verb follows the preposition, convert it to -ing ("tired of waiting", "capable of solving").',
    rulesAndStructures: [
      {
        ruleTitle: 'Core Adjective + Preposition Groups',
        pattern: 'OF (proud, afraid, aware, tired, fond) | IN (interested, experienced) | AT (good, bad, brilliant) | FOR (famous, responsible, ready) | TO (similar, polite, married) | WITH (satisfied, familiar, pleased)',
        explanation:
          'Learn them as whole chunks ("interested in + V-ing", "responsible for + V-ing").',
        examples: ['proud of her progress', 'responsible for managing', 'similar to the first draft'],
      },
      {
        ruleTitle: 'Same Adjective, Different Prepositions',
        pattern: 'good AT (skill) | good FOR (benefit/health) | good TO (kindness toward someone)',
        explanation:
          'Check the preposition carefully when an adjective has multiple meanings.',
        examples: ['She is good at coding.', 'Sleep is good for focus.', 'He is always good to his neighbors.'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Top daily pairings: good at, interested in, afraid of, proud of, ready for, married to.',
        explanation:
          'Watch out for two classic traps: say "married TO" (NOT "married with") and "interested IN" (NOT "interested about/for").',
        keyRules: [
          'Say "interested in music" and "interested in learning".',
          'Say "married to a doctor" (NOT "married with").',
        ],
        examples: ['Are you interested in joining our study group?', 'I am ready for the quiz.'],
      },
      Intermediate: {
        focus: 'Workplace and emotion pairs: responsible for, familiar with, satisfied with, worried about, capable of, similar to.',
        explanation:
          'Notice "different FROM" (standard worldwide; "different than" in US speech) and "similar TO" (never "similar with"). Also contrast "tired OF" (bored/annoyed with repetition) vs "tired FROM" (physically fatigued after work).',
        keyRules: [
          'Say "different from" and "similar to" (never "similar with").',
          'Always use -ing after adjective + preposition ("capable of finishing", NOT "capable to finish").',
        ],
        examples: [
          'Our new schedule is very similar to last semester’s.',
          'She is responsible for coordinating client onboarding.',
        ],
      },
      Advanced: {
        focus: 'Precision distinctions ("made of vs made from", "angry with vs angry at/about", "famous for vs known as", "anxious about vs anxious to").',
        explanation:
          'Use "made OF" when the original material stays visible ("a table made of oak") and "made FROM" when the material transforms completely ("paper made from wood pulp"). Notice "anxious ABOUT" = worried ("anxious about the test"), while "anxious TO + V1" = eager ("anxious to begin").',
        keyRules: [
          '"Made of" = physical material still recognizable; "made from" = chemically/physically transformed.',
          '"Tired of + -ing" = fed up; "tired from + noun/-ing" = physically exhausted by.',
        ],
        examples: [
          'Butter is made from cream, whereas this bowl is made of bamboo.',
          'Everyone is aware of the strict deadlines associated with the grant.',
        ],
      },
    },
    examples: ['interested in', 'good at', 'proud of', 'responsible for', 'similar to', 'familiar with'],
    exampleSentences: [
      {
        english: 'She is very good at explaining complex ideas in simple English.',
        sentenceType: 'affirmative',
        usageContext: '"Good at" + -ing skill',
        highlightFocus: 'good at explaining',
        whyCorrect: 'Pairs skill adjective "good" with "at" and gerund "explaining".',
      },
      {
        english: 'I am not familiar with that accounting software yet, so I will review the guide.',
        sentenceType: 'negative',
        usageContext: '"Familiar with" in negative statement',
        highlightFocus: 'familiar with',
        whyCorrect: 'Uses standard "familiar with [a tool/subject]".',
      },
      {
        english: 'Are you satisfied with the feedback you received on your essay?',
        sentenceType: 'interrogative',
        usageContext: '"Satisfied with" in a question',
        highlightFocus: 'satisfied with',
        whyCorrect: '"Satisfied" always pairs with "with" (never "of" or "from").',
      },
    ],
    comparisonTable: {
      columns: ['Adjective', 'Preposition + Object', 'Meaning / Contrast'],
      rows: [
        ['good', 'at / for / to', 'at = skilled; for = healthy/beneficial; to = kind toward'],
        ['tired', 'of / from', 'of = bored/fed up; from = physically fatigued by'],
        ['made', 'of / from / in', 'of = visible material; from = transformed; in = country'],
      ],
    },
    realLifeUsage: [
      'Talking about skills, hobbies, and job duties ("skilled at", "responsible for", "experienced in").',
      'Expressing feelings and comparisons cleanly ("excited about", "different from", "similar to").',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Capable OF + -ing vs Able TO + V1',
        differenceSummary:
          '"Able" takes a to-infinitive ("able to drive"); "capable" is an adjective + preposition phrase taking "of + -ing" ("capable of driving").',
        contrastExampleA: 'Infinitive: "She is able to lead the workshop."',
        contrastExampleB: 'Adjective + Prep: "She is capable of leading the workshop."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'My laptop is very similar with yours.',
        correct: 'My laptop is very similar to yours.',
        why: '"Similar" always pairs with "to", never "with".',
      },
      {
        incorrect: 'He is married with a civil engineer.',
        correct: 'He is married to a civil engineer.',
        why: 'Use "married to" (never "married with").',
      },
    ],
    guidedPractice: [
      {
        id: 'm08_t07_gp1',
        instruction: 'Supply the right preposition for each blank.',
        prompt: 'She is interested ___ architecture, proud ___ her portfolio, and ready ___ the interview.',
        modelAnswer: 'She is interested in architecture, proud of her portfolio, and ready for the interview.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm08_t07_ex1',
        type: 'fill_in_blank',
        prompt: 'Complete with one preposition: "Who is responsible ___ updating the weekly schedule?"',
        correctAnswer: 'for',
        hint: '"Responsible" + ___ + -ing.',
        explanation: '"Responsible" always pairs with "for".',
      },
      {
        id: 'm08_t07_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the error: "This solution is capable to save us two hours a week."',
        correctAnswer: 'This solution is capable of saving us two hours a week.',
        acceptableAnswers: ['This solution is able to save us two hours a week.', 'This solution is capable of saving us two hours a week'],
        hint: '"Capable" pairs with "of + -ing".',
        explanation: 'Use "capable of + V-ing" (or "able to + V1").',
      },
      {
        id: 'm08_t07_ex3',
        type: 'multiple_choice',
        prompt: 'Choose the sentence with accurate adjective + preposition pairing:',
        options: [
          'They were very excited about visiting the science center.',
          'The city is famous with its street food.',
          'I am very satisfied from the new headphones.',
          'Your jacket looks different with mine.',
        ],
        correctAnswer: 'They were very excited about visiting the science center.',
        hint: 'Check "famous FOR", "satisfied WITH", and "different FROM".',
        explanation: '"Excited about + V-ing" is accurate and natural.',
      },
    ],
    quiz: [
      {
        id: 'm08_t07_q1',
        question: 'Select the right preposition: "Fresh vegetables are good ___ your energy, and Leo is really good ___ cooking them."',
        options: ['at / for', 'for / at', 'to / at', 'for / with'],
        correctIndex: 1,
        explanation: '"Good for" = beneficial/healthy; "good at" = skilled at an activity.',
      },
      {
        id: 'm08_t07_q2',
        question: 'Which sentence correctly distinguishes "made of" vs "made from"?',
        options: [
          'Glass is made of melted sand.',
          'This sweater is made from pure wool.',
          'Cheese is made from milk.',
          'This bridge is made from steel beams.',
        ],
        correctIndex: 2,
        explanation: 'Milk transforms completely into cheese ("made from"); steel, wool, and visible materials use "made of".',
      },
    ],
    summary:
      'Master fixed adjective + preposition chunks (interested in, good at, similar to, responsible for, satisfied with) and follow them with nouns or -ing verbs.',
  }),

  // 8. Noun + Preposition Combinations
  buildGrammarLesson({
    id: 'en_gram_m08_t08',
    title: 'Noun + Preposition Combinations',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Use high-frequency noun + preposition chunks accurately (reason for, solution to, impact on, increase in, relationship with, attitude toward).',
      'Spot when a noun keeps its related verb’s preposition ("rely on -> reliance on") vs when it adds a preposition its verb did NOT take ("discuss [x] -> discussion about/on [x]").',
      'Apply accurate noun + preposition collocations in academic and workplace writing.',
    ],
    introduction:
      'Even if you say "solve a problem" (no preposition) or "discuss a topic" (no preposition), the NOUN forms need prepositions: "a solution TO the problem" and "a discussion ABOUT the topic"!',
    definition:
      'Noun + preposition combinations are standard collocations where a noun requires a particular preposition to link cleanly to a following noun phrase or -ing gerund.',
    detailedEnglishExplanation:
      'In essays, reports, and everyday explanations, nouns rely on exact prepositions: reason FOR, solution TO, answer TO, key TO, advantage/disadvantage OF, effect/impact/influence ON, increase/decrease/rise/drop IN (for a trend or subject: "an increase in prices") vs OF (for a specific number: "an increase of 10%"), demand FOR, interest IN, and relationship WITH (or between A and B). Watch out for nouns whose verbs take no preposition: "answer the question" -> "an answer TO the question"; "attack the plan" -> "an attack ON the plan".',
    rulesAndStructures: [
      {
        ruleTitle: 'Key Noun + Preposition Collocations',
        pattern: 'reason/demand/need FOR | solution/answer/key TO | effect/impact ON | increase/drop IN | interest IN | attitude TOWARD',
        explanation:
          'Avoid saying "reason of", "solution for" (say "solution to" for a problem!), or "impact to" (say "impact on").',
        examples: ['the reason for the delay', 'a solution to the traffic issue', 'a strong impact on sales'],
      },
      {
        ruleTitle: 'Increase IN vs Increase OF',
        pattern: 'increase/decrease IN + Topic/Thing ("a rise in costs") | vs | increase/decrease OF + Exact Amount ("a rise of 15%")',
        explanation:
          'Use "in" for what changed, and "of" for how much it changed.',
        examples: ['a 15% rise in attendance', 'a rise of 15% in attendance'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Everyday noun pairs: "reason for", "answer to", "photo of", "invitation to", "interest in".',
        explanation:
          'Practice saying "a picture OF my family" (not "for"), "an invitation TO the dinner", and "the reason FOR my call".',
        keyRules: [
          'Say "the reason for + noun" ("the reason for the change", NOT "reason of").',
          'Say "a photo of" and "a map of" (NOT "for").',
        ],
        examples: ['Thank you for the invitation to your graduation.', 'Here is a photo of our study group.'],
      },
      Intermediate: {
        focus: 'Academic and workplace nouns: "solution to", "impact on", "relationship with/between", "need for", "experience in/with".',
        explanation:
          'Learn the crucial verb-to-noun trap: "visit a place" (no prep) becomes "a visit TO a place"; "damage something" becomes "damage TO something"; "affect something" becomes "an effect ON something".',
        keyRules: [
          'Verb "affect X" (no prep) -> Noun "have an effect ON X".',
          'Say "experience IN teaching" (field) or "experience WITH a tool/software" (device/system).',
        ],
        examples: [
          'Consistent sleep has a powerful impact on memory.',
          'We are looking for a practical solution to the parking shortage.',
        ],
      },
      Advanced: {
        focus: 'Precision distinctions ("access to", "exception to", "trouble with", "tax on", "difference between") and formal academic syntax.',
        explanation:
          'Academic prose relies heavily on nominalizations paired with exact prepositions: "an alternative TO fossil fuels", "an obstacle TO progress", "respect FOR diversity", "research INTO / ON climate patterns". Note that "lack" as a verb takes no preposition ("They lack funding"), while the noun "a lack" requires "OF" ("a lack of funding").',
        keyRules: [
          'Verb "lack X" (no prep) vs Noun "a lack OF X" ("a lack of time").',
          '"Alternative TO", "exception TO", "obstacle TO", and "commitment TO" all use "to" (+ noun or V-ing).',
        ],
        examples: [
          'A lack of reliable data remains the main obstacle to expanding the study.',
          'Researchers observed a 12% decline in errors after simplifying the checklist.',
        ],
      },
    },
    examples: ['reason for', 'solution to', 'impact on', 'increase in', 'lack of', 'visit to'],
    exampleSentences: [
      {
        english: 'Daily reading has a noticeable impact on vocabulary growth and writing clarity.',
        sentenceType: 'affirmative',
        usageContext: '"Impact on" (where verb "impact" takes no preposition)',
        highlightFocus: 'impact on',
        whyCorrect: 'Pairs noun "impact" with "on" cleanly.',
      },
      {
        english: 'There was no clear reason for the sudden drop in attendance yesterday.',
        sentenceType: 'negative',
        usageContext: '"Reason for" + "drop in"',
        highlightFocus: 'reason for ... drop in',
        whyCorrect: 'Uses "for" after "reason" and "in" before the affected item "attendance".',
      },
      {
        english: 'Did they propose a realistic solution to the bandwidth problem?',
        sentenceType: 'interrogative',
        usageContext: '"Solution to" in a question',
        highlightFocus: 'solution to',
        whyCorrect: '"Solution" takes "to" before a problem.',
      },
    ],
    comparisonTable: {
      columns: ['Verb (No Preposition)', 'Noun Equivalent (+ Preposition)', 'Example'],
      rows: [
        ['solve a problem', 'a solution to a problem', 'We found a solution to the delay.'],
        ['affect performance', 'an effect / impact on performance', 'Sleep has a clear effect on focus.'],
        ['lack resources', 'a lack of resources', 'A lack of time limited our review.'],
      ],
    },
    realLifeUsage: [
      'Writing clear workplace updates, proposals, and IELTS Task 1/2 charts ("an increase of 20% in exports").',
      'Explaining causes, remedies, and effects naturally in discussions.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Lack (Verb) vs A Lack Of (Noun)',
        differenceSummary:
          'When "lack" is a verb, attach the noun directly ("We lack space"); when "lack" is a noun after "a/the", insert "of" ("There is a lack of space").',
        contrastExampleA: 'Verb: "Many small towns lack high-speed rail."',
        contrastExampleB: 'Noun: "The main issue is a lack of high-speed rail."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'What was the reason of the flight cancellation?',
        correct: 'What was the reason for the flight cancellation?',
        why: 'Say "reason for + noun" (never "reason of").',
      },
      {
        incorrect: 'There has been a sharp increase of online enrollments.',
        correct: 'There has been a sharp increase in online enrollments.',
        why: 'Use "in" before the category/thing that changed (use "of" before numbers like "an increase of 25%").',
      },
    ],
    guidedPractice: [
      {
        id: 'm08_t08_gp1',
        instruction: 'Insert the right prepositions after each noun.',
        prompt: 'Our visit ___ the clinic showed the need ___ better signs and a quick solution ___ long queues.',
        modelAnswer: 'Our visit to the clinic showed the need for better signs and a quick solution to long queues.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm08_t08_ex1',
        type: 'fill_in_blank',
        prompt: 'Complete with one preposition: "Good lighting has a positive effect ___ concentration."',
        correctAnswer: 'on',
        hint: '"Effect" and "impact" take the same preposition.',
        explanation: 'Always pair "effect" or "impact" with "on".',
      },
      {
        id: 'm08_t08_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the noun + preposition error: "Because of a lack funding, the workshop was postponed."',
        correctAnswer: 'Because of a lack of funding, the workshop was postponed.',
        acceptableAnswers: ['Because of a lack of funding, the workshop was postponed'],
        hint: 'Noun "a lack" needs "of" before "funding".',
        explanation: '"A lack" requires "of" before the missing item ("a lack of funding").',
      },
      {
        id: 'm08_t08_ex3',
        type: 'multiple_choice',
        prompt: 'Choose the sentence with accurate noun + preposition collocations:',
        options: [
          'There is a growing demand of affordable housing.',
          'Did you find the answer of question four?',
          'They saw a 10% rise in monthly bookings.',
          'What is the main advantage for electric bikes?',
        ],
        correctAnswer: 'They saw a 10% rise in monthly bookings.',
        hint: 'Demand FOR, answer TO, advantage OF, rise IN.',
        explanation: '"A 10% rise in monthly bookings" uses "in" cleanly before the category.',
      },
    ],
    quiz: [
      {
        id: 'm08_t08_q1',
        question: 'Select the correct pairing: "Everyone appreciated her respectful attitude ___ new learners."',
        options: ['toward', 'on', 'against with', 'of'],
        correctIndex: 0,
        explanation: '"Attitude toward(s)" (or "to") is the standard collocation for how someone treats/views something.',
      },
      {
        id: 'm08_t08_q2',
        question: 'Which option correctly uses "of" vs "in" after "decrease"?',
        options: [
          'a decrease in 5% complaints',
          'a decrease of 5% in complaints',
          'a decrease of complaints in 5%',
          'a decrease for 5% complaints',
        ],
        correctIndex: 1,
        explanation: 'Use "of" before the numerical change ("5%") and "in" before the subject ("complaints").',
      },
    ],
    summary:
      'Use fixed noun collocations (reason for, solution to, impact on, lack of, rise in [topic] / of [number]), even when the related verb takes no preposition.',
  }),

  // 9. Prepositions vs Conjunctions
  buildGrammarLesson({
    id: 'en_gram_m08_t09',
    title: 'Prepositions vs Conjunctions',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Distinguish prepositions (followed by a noun, pronoun, or -ing phrase) from subordinating conjunctions (followed by a Subject + Verb clause).',
      'Master high-frequency pairs: despite/in spite of vs although/even though; during vs while; because of vs because; except/besides vs unless.',
      'Note dual words like "before", "after", "since", and "until" that can work as BOTH prepositions and conjunctions.',
    ],
    introduction:
      'Learners often write "Despite it rained, we went out" or "During we were eating, she called." Knowing whether you need a noun-taker (preposition) or a clause-taker (conjunction) fixes this forever.',
    definition:
      'A preposition introduces a noun phrase or gerund (-ing) object, whereas a conjunction introduces a complete clause containing a subject and finite verb.',
    detailedEnglishExplanation:
      'Look right after the connector! (1) DESPITE / IN SPITE OF are prepositions -> follow with a noun/gerund ("despite the rain", "in spite of feeling tired"). ALTHOUGH / EVEN THOUGH / THOUGH are conjunctions -> follow with Subject + Verb ("although it rained"). (2) DURING is a preposition -> + noun ("during the movie"); WHILE is a conjunction -> + clause ("while we watched the movie"). (3) BECAUSE OF is a preposition -> + noun; BECAUSE is a conjunction -> + clause. Meanwhile, "before, after, since, until" are flexible: "after lunch" (prep) AND "after we ate lunch" (conjunction).',
    rulesAndStructures: [
      {
        ruleTitle: 'Preposition (+ Noun/-ing) vs Conjunction (+ Subject + Verb)',
        pattern: 'Prepositions: despite, in spite of, during, because of + Noun/V-ing | Conjunctions: although, even though, while, because + Subject + Verb',
        explanation:
          'Never write "despite of"—it is EITHER "despite [noun]" (no "of") OR "in spite of [noun]".',
        examples: ['despite the heavy rain / although it rained heavily', 'during my flight / while I was flying'],
      },
      {
        ruleTitle: 'How to Bridge a Preposition to a Full Clause',
        pattern: 'despite / because of + "the fact that" + Subject + Verb',
        explanation:
          'If you really want to use "despite" or "because of" before a full clause, insert "the fact that" (though "although" or "because" is usually cleaner).',
        examples: ['Despite the fact that it rained, the concert continued.'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Core contrasts: "because vs because of", "during vs while", and "despite vs although".',
        explanation:
          'Check for a verb right after the word! If there is a Subject + Verb ("it rained", "I waited"), pick "because / although / while". If there is only a noun ("the rain", "the class"), pick "because of / despite / during".',
        keyRules: [
          'Say "during the class" (noun) vs "while I was in class" (Subject + Verb).',
          'Say "despite" WITHOUT "of" ("despite the cold", NOT "despite of the cold").',
        ],
        examples: ['We stayed inside because of the storm.', 'She called while we were driving home.'],
      },
      Intermediate: {
        focus: 'Handling gerunds after "despite/before/after" and dual-role connectors (before, after, since, until).',
        explanation:
          'Remember that "despite" and "in spite of" work smoothly with -ing verbs ("Despite working late, he woke up early"), and watch out for "like" (preposition + noun: "looks like a pro") vs "as / as if" (conjunction + clause: "do as I showed you").',
        keyRules: [
          'In formal writing, use "as" before Subject + Verb ("Just as we expected"), keeping "like" before nouns ("like an expert").',
          'Do not put "but" after "although" or "despite" ("Although it was late, we finished"—NO "but").',
        ],
        examples: [
          'Despite feeling nervous at first, she delivered a clear talk.',
          'Since moving to Oslo, he has practiced Norwegian every morning.',
        ],
      },
      Advanced: {
        focus: 'Subtle contrasts: "unlike vs whereas", "except vs unless", and "for" as a literary conjunction.',
        explanation:
          'Pair "unlike + noun" ("Unlike his brother, Ali prefers tea") with "whereas + full clause" ("Ali prefers tea, whereas his brother drinks coffee"). Similarly, contrast "instead of + noun/-ing" with "rather than" (flexible). Also recognize archaic/formal "for" meaning "because" when linking two main clauses with a comma.',
        keyRules: [
          '"Unlike" is a preposition (+ noun phrase); "whereas/while" are conjunctions (+ Subject + Verb).',
          'Omit subjects/be in reduced time clauses ("While waiting for the train, I read two chapters").',
        ],
        examples: [
          'Unlike last year’s schedule, this term includes a Friday lab.',
          'While reviewing the figures, we noticed a minor calculation slip.',
        ],
      },
    },
    examples: ['despite vs although', 'during vs while', 'because of vs because', 'in spite of', 'unlike vs whereas', 'since + clause/noun'],
    exampleSentences: [
      {
        english: 'Despite the tight deadline, the team delivered a polished presentation.',
        sentenceType: 'affirmative',
        usageContext: 'Preposition "Despite" + noun phrase (no "of")',
        highlightFocus: 'Despite the tight deadline',
        whyCorrect: 'Follows "Despite" with a noun phrase and drops "of".',
      },
      {
        english: 'She did not check her messages while she was driving, nor during the meeting.',
        sentenceType: 'negative',
        usageContext: 'Contrasting conjunction "while" (+ clause) and preposition "during" (+ noun)',
        highlightFocus: 'while she was driving ... during the meeting',
        whyCorrect: '"While" introduces Subject + Verb; "during" introduces noun phrase.',
      },
      {
        english: 'Did they reschedule the outdoor event because of the wind or because the park closed?',
        sentenceType: 'interrogative',
        usageContext: 'Preposition "because of" (+ noun) vs conjunction "because" (+ clause)',
        highlightFocus: 'because of the wind ... because the park closed',
        whyCorrect: 'Both forms match their following grammatical structures.',
      },
    ],
    comparisonTable: {
      columns: ['Meaning', 'Preposition (+ Noun / V-ing)', 'Conjunction (+ Subject + Verb)'],
      rows: [
        ['Concession', 'despite / in spite of', 'although / even though / though'],
        ['Simultaneous Time', 'during', 'while / as'],
        ['Cause', 'because of / due to', 'because / since / as'],
      ],
    },
    realLifeUsage: [
      'Connecting contrast and reasons smoothly without grammatical errors in essays and emails.',
      'Summarizing timelines cleanly with "during + event" vs "while + action".',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Despite vs In Spite Of',
        differenceSummary:
          'Both are prepositions with identical meaning and take nouns or -ing phrases; "in spite of" uses three words with "of", while "despite" is ONE word and NEVER takes "of".',
        contrastExampleA: '"In spite of the traffic, we arrived early."',
        contrastExampleB: '"Despite the traffic, we arrived early." (NEVER "Despite of")',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'Despite of the heavy rain, they played the match.',
        correct: 'Despite the heavy rain, they played the match.',
        why: 'Never add "of" after "despite".',
      },
      {
        incorrect: 'My phone rang during I was presenting.',
        correct: 'My phone rang while I was presenting.',
        why: '"During" only takes a noun phrase ("during my presentation"); use "while" before Subject + Verb.',
      },
    ],
    guidedPractice: [
      {
        id: 'm08_t09_gp1',
        instruction: 'Choose the right word in each pair.',
        prompt: '1) (Although / Despite) the high cost, we booked the direct flight.  2) I fell asleep (during / while) the flight.',
        modelAnswer: '1) Despite the high cost...  2) during the flight.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm08_t09_ex1',
        type: 'fill_in_blank',
        prompt: 'Complete with "during" or "while": "Please keep your phone silent ___ the performance."',
        correctAnswer: 'during',
        hint: 'Followed by a noun phrase ("the performance").',
        explanation: 'Use preposition "during" before a noun phrase.',
      },
      {
        id: 'm08_t09_ex2',
        type: 'sentence_correction',
        prompt: 'Correct the error: "Despite he studied hard, he felt nervous before the exam."',
        correctAnswer: 'Although he studied hard, he felt nervous before the exam.',
        acceptableAnswers: ['Even though he studied hard, he felt nervous before the exam.', 'Despite studying hard, he felt nervous before the exam.', 'Although he studied hard, he felt nervous before the exam'],
        hint: 'Replace "Despite" before a full Subject + Verb clause with "Although / Even though" (or change to "Despite studying").',
        explanation: '"Despite" cannot directly precede a Subject + Verb clause.',
      },
      {
        id: 'm08_t09_ex3',
        type: 'multiple_choice',
        prompt: 'Which sentence is completely accurate?',
        options: [
          'Despite of feeling tired, she finished the chapter.',
          'Although feeling tired, yet she finished the chapter.',
          'In spite of feeling tired, she finished the chapter.',
          'Because of she felt tired, she rested early.',
        ],
        correctAnswer: 'In spite of feeling tired, she finished the chapter.',
        hint: 'Check "in spite of + V-ing" vs "despite of" and "because of + clause".',
        explanation: '"In spite of" takes the gerund phrase "feeling tired" cleanly.',
      },
    ],
    quiz: [
      {
        id: 'm08_t09_q1',
        question: 'Select the right completion: "___ her busy schedule, she always finds time to read."',
        options: ['Although', 'Even though', 'Despite', 'Whereas'],
        correctIndex: 2,
        explanation: '"Her busy schedule" is a noun phrase (no verb), requiring preposition "Despite".',
      },
      {
        id: 'm08_t09_q2',
        question: 'In which sentence does "since" act as a PREPOSITION rather than a conjunction?',
        options: [
          'Since you asked politely, I will share the notes.',
          'He has improved steadily since January.',
          'We haven’t met since we graduated.',
          'Since the road was closed, we turned back.',
        ],
        correctIndex: 1,
        explanation: 'In "since January", "since" takes a single noun object ("January") rather than a full Subject + Verb clause.',
      },
    ],
    summary:
      'Follow prepositions (despite, in spite of, during, because of) with nouns or -ing phrases, and follow conjunctions (although, while, because) with Subject + Verb clauses.',
  }),

  // 10. Ending Sentences with Prepositions
  buildGrammarLesson({
    id: 'en_gram_m08_t10',
    title: 'Ending Sentences with Prepositions',
    difficultyLevel: 'Advanced',
    cefrReference: 'C1-C2',
    estimatedStudyTimeMinutes: 13,
    learningObjectives: [
      'Understand when ending a sentence or clause with a preposition ("stranded preposition") is completely natural and preferred in modern English.',
      'Know the four main grammar contexts where stranded prepositions occur: WH-questions, relative clauses, passive verbs, and infinitive phrases.',
      'Distinguish natural stranded endings from genuinely redundant trailing prepositions ("Where is he at?" -> "Where is he?").',
    ],
    introduction:
      'Have you ever heard the myth "Never end a sentence with a preposition"? In real English, saying "Where are you from?" is 100% natural, while "From where are you?" sounds robotic!',
    definition:
      'A stranded preposition occurs when a preposition stays at the end of a question, relative clause, passive clause, or infinitive phrase instead of moving in front of its object.',
    detailedEnglishExplanation:
      'The old rule forbidding end-of-sentence prepositions came from Latin grammar—not natural English. In modern standard English, ending with a preposition is completely grammatical and often far clearer in four structures: (1) WH-questions ("Who are you waiting for?"); (2) relative clauses ("the tool I work with"); (3) prepositional passives ("The issue was looked into"); and (4) infinitives ("a chair to sit on"). However, DO eliminate genuinely UNNECESSARY extra prepositions ("Where are you going to?" -> "Where are you going?", "Where is my phone at?" -> "Where is my phone?").',
    rulesAndStructures: [
      {
        ruleTitle: 'Four Natural Stranded-Preposition Contexts',
        pattern: '1) WH-questions ("What is this for?") | 2) Relative clauses ("the music I listen to") | 3) Passives ("be depended on") | 4) Infinitives ("nothing to worry about")',
        explanation:
          'Notice that with phrasal verbs like "look after" or "put up with", you MUST keep the particle at the end ("Who are you looking after?", NEVER "After whom are you looking?").',
        examples: ['What are you thinking about?', 'That is a habit she is proud of.'],
      },
      {
        ruleTitle: 'Fronted vs Stranded Register',
        pattern: 'Conversational / Standard: "the person I spoke to" | Very Formal: "the person to whom I spoke"',
        explanation:
          'If you move a preposition to the front of a relative clause or question, replace "who" with "whom" and never use "that" right after a preposition ("to which", NOT "to that").',
        examples: ['the team that we collaborate with', 'the team with which we collaborate (formal)'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Common everyday questions ending with prepositions ("Where are you from?", "Who are you talking to?").',
        explanation:
          'Never drop the needed preposition at the end of basic questions ("What are you looking at?", NOT "What are you looking?"), and never add useless "at" in "Where is it?"!',
        keyRules: [
          'Keep the required preposition in "What are you listening to?" and "Where are you from?".',
          'Drop unnecessary "at" in "Where are you?" (NOT "Where are you at?").',
        ],
        examples: ['What music do you like to listen to?', 'Who is that gift for?'],
      },
      Intermediate: {
        focus: 'Relative clauses, infinitives ("a pen to write with"), and phrasal verbs ("wake up", "give up").',
        explanation:
          'Notice that "a pen to write" is incomplete—you need "a pen to write with" or "a topic to talk about"! And with phrasal verbs ("What did you look up?"), the particle belongs to the verb and cannot move in front ("Up what did you look?" is impossible).',
        keyRules: [
          'Include the needed preposition in noun + to-infinitive ("a quiet place to study in", "a chair to sit on").',
          'Keep phrasal verb particles at the end ("something I can’t put up with").',
        ],
        examples: [
          'Did you find a quiet room to work in?',
          'That is the mentor I learned the most from.',
        ],
      },
      Advanced: {
        focus: 'Calibrating register cleanly ("preposition + whom/which" vs natural end-preposition) and eliminating redundant double prepositions.',
        explanation:
          'In legal, academic, or ceremonial prose, fronting a preposition ("the principles on which this policy rests", "the colleague with whom she authored the paper") avoids ending sentences heavily—provided it sounds graceful. Whenever fronting creates awkwardness (especially with phrasal verbs or passives), keep the preposition at the end.',
        keyRules: [
          'Never write "preposition + that" ("the book in that I read" -> "the book in which I read" or "the book that I read in").',
          'Cut duplicate/redundant prepositions in relative clauses ("the city in which I grew up in" -> pick one position!).',
        ],
        examples: [
          'Here is the dataset on which our final conclusions are based.',
          'Some delays are simply beyond anything a planner can prepare for.',
        ],
      },
    },
    examples: ['Where are you from?', 'a pen to write with', 'look after', 'the topic we talked about', 'the colleague with whom', 'Where is he? (no "at")'],
    exampleSentences: [
      {
        english: 'Which project are you currently working on with the design team?',
        sentenceType: 'interrogative',
        usageContext: 'Natural WH-question with stranded "on"',
        highlightFocus: 'working on',
        whyCorrect: 'Far more natural in standard speech and business writing than "On which project are you working?".',
      },
      {
        english: 'She did not have a spare notebook to write her notes in.',
        sentenceType: 'negative',
        usageContext: 'Infinitive modifier requiring trailing "in"',
        highlightFocus: 'to write her notes in',
        whyCorrect: 'You write notes IN a notebook, so "in" completes the meaning cleanly.',
      },
      {
        english: 'That was a thoughtful gift, and the colleague it came from appreciated your card.',
        sentenceType: 'affirmative',
        usageContext: 'Contact relative clause with stranded "from"',
        highlightFocus: 'came from',
        whyCorrect: 'Omits "whom/that" smoothly and leaves "from" at the clause boundary.',
      },
    ],
    realLifeUsage: [
      'Asking natural questions in interviews, cafés, and phone calls.',
      'Polishing formal academic prose with "on which / in which" without sounding stiff.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Necessary End Preposition vs Redundant Preposition',
        differenceSummary:
          'A necessary stranded preposition belongs to a verb/infinitive missing its object ("What did you agree on?"); a redundant preposition repeats meaning or sits where none is needed ("Where did he go to?").',
        contrastExampleA: 'Necessary: "What are you worried about?" ("worried about something")',
        contrastExampleB: 'Redundant: "Where are my keys at?" -> Fix: "Where are my keys?"',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'This is the report in that we found three typos.',
        correct: 'This is the report in which we found three typos. (or: that we found three typos in)',
        why: '"That" can never directly follow a fronted preposition ("in that" is a conjunction meaning "because", not a relative phrase).',
      },
      {
        incorrect: 'That is the town in which I grew up in.',
        correct: 'That is the town in which I grew up. (or: the town I grew up in)',
        why: 'Do not place the preposition both before "which" AND at the end of the clause.',
      },
    ],
    guidedPractice: [
      {
        id: 'm08_t10_gp1',
        instruction: 'Fix the redundant or broken preposition placement.',
        prompt: '1) Where is the nearest subway station at?  2) She is the advisor to who I emailed.',
        modelAnswer: '1) Where is the nearest subway station?  2) She is the advisor I emailed (or whom I emailed — "email" takes no "to"!).',
      },
    ],
    interactiveExercises: [
      {
        id: 'm08_t10_ex1',
        type: 'sentence_correction',
        prompt: 'Fix the duplicate preposition: "This is the studio in which she recorded her album in."',
        correctAnswer: 'This is the studio in which she recorded her album.',
        acceptableAnswers: ['This is the studio which she recorded her album in.', 'This is the studio she recorded her album in.', 'This is the studio in which she recorded her album'],
        hint: 'Keep "in" only once—either before "which" or at the end.',
        explanation: 'Using "in" both before "which" and at the end duplicates the preposition.',
      },
      {
        id: 'm08_t10_ex2',
        type: 'multiple_choice',
        prompt: 'Which sentence is BOTH natural and grammatically correct?',
        options: [
          'Who did she give the package?',
          'We need a sharp knife to cut.',
          'Nothing is too small to care about.',
          'The friend with who I traveled lives in Baku.',
        ],
        correctAnswer: 'Nothing is too small to care about.',
        hint: 'Notice A needs "to", B needs "with", and D needs "whom" after "with".',
        explanation: 'Infinitive phrase ends cleanly with required preposition "about".',
      },
      {
        id: 'm08_t10_ex3',
        type: 'fill_in_blank',
        prompt: 'Complete the formal version: "The principles ___ which the contract relies are clear." (Hint: rely ___)',
        correctAnswer: 'on',
        acceptableAnswers: ['upon'],
        hint: 'What preposition follows "rely"?',
        explanation: '"Rely on" moves "on" before "which" in formal syntax ("on which... relies").',
      },
    ],
    quiz: [
      {
        id: 'm08_t10_q1',
        question: 'Why CANNOT you rewrite "She put up with the noise" as "The noise up with which she put"?',
        options: [
          'Because "noise" is uncountable.',
          'Because phrasal verb particles ("put up with") stay with the verb.',
          'Because "which" cannot follow a preposition.',
          'Because "put" is irregular.',
        ],
        correctIndex: 1,
        explanation: 'Phrasal verb particles form a tight unit with the verb and sound unnatural when fronted.',
      },
      {
        id: 'm08_t10_q2',
        question: 'Which question contains a genuinely redundant preposition that should be removed?',
        options: [
          'What kind of music are you interested in?',
          'Who are you waiting for?',
          'Where are you heading to?',
          'Which topic should we focus on?',
        ],
        correctIndex: 2,
        explanation: '"Where are you heading?" (or "Where are you going?") needs no trailing "to" in standard formal/neutral style.',
      },
    ],
    summary:
      'Ending clauses with prepositions is standard and natural in questions, relative clauses, passives, and infinitives—just avoid duplicate or truly redundant prepositions.',
  }),

  // 11. Confusing Prepositions
  buildGrammarLesson({
    id: 'en_gram_m08_t11',
    title: 'Confusing Prepositions (in/into, on/onto, between/among, since/for, beside/besides)',
    difficultyLevel: 'Intermediate',
    cefrReference: 'B1-B2',
    estimatedStudyTimeMinutes: 15,
    learningObjectives: [
      'Contrast location vs movement pairs: "in vs into" and "on vs onto".',
      'Distinguish "between vs among", "since vs for", and "beside vs besides" accurately.',
      'Resolve other commonly mixed pairs such as "among vs between" with 3+ distinct items and "by vs until".',
    ],
    introduction:
      'Adding a single letter—from "beside" to "besides", or "in" to "into"—completely shifts your meaning. Let’s lock down the five most confusing preposition pairs in English.',
    definition:
      'Confusing preposition pairs share similar spellings or overlapping ideas (place vs motion, addition vs position, point vs span) but serve distinct grammatical roles.',
    detailedEnglishExplanation:
      'Keep these five contrasts crisp: (1) IN (static location inside) vs INTO (motion from outside to inside, or change of state: "translate into English"). (2) ON (resting on a surface) vs ONTO (moving onto a top surface). (3) BETWEEN (clearly distinct items, usually two, OR 3+ individual named items: "flights between London, Paris, and Rome") vs AMONG (inside an unseparated group of 3+: "popular among students"). (4) SINCE (exact start point) vs FOR (duration length). (5) BESIDE (next to in physical space) vs BESIDES (in addition to / apart from).',
    rulesAndStructures: [
      {
        ruleTitle: 'Static Position vs Dynamic Motion',
        pattern: 'in / on = already there (location) | into / onto = moving from outside to inside/top (direction)',
        explanation:
          'Compare "She walked IN the park" (already inside, strolling around) vs "She walked INTO the park" (crossed the entrance from the street).',
        examples: ['He jumped into the pool.', 'He swam in the pool.'],
      },
      {
        ruleTitle: 'Beside vs Besides & Since vs For',
        pattern: 'beside = next to | besides = in addition to / except | since + start point | for + duration',
        explanation:
          'Never confuse "beside" (no -s = physical side) with "besides" (with -s = extra item/argument).',
        examples: ['Sit beside me.', 'Besides English, she speaks Arabic.', 'since 2023 / for three years'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Core pairs: in vs into, since vs for, and beside vs besides.',
        explanation:
          'Use "for" with numbers of hours/days/years ("for two weeks") and "since" with a calendar date, clock time, or past event ("since Monday", "since 9 AM"). Use "beside" for "next to" and "besides" for "also / in addition to".',
        keyRules: [
          'Since + starting point ("since 2021") | For + length ("for three years").',
          'Walk INTO a room; wait IN a room.',
        ],
        examples: ['I have lived here since 2022.', 'Please sit beside your partner.'],
      },
      Intermediate: {
        focus: 'Nuanced "in vs into" ("walked in the room" vs "walked into the room"), "on vs onto", and "between vs among".',
        explanation:
          'Note that after "put, place, throw, drop", English allows both "in/into" and "on/onto", though "into/onto" emphasize motion clearly ("upload files onto the server"). Also remember: "between" takes OBJECT pronouns ("between him and me", NOT "between he and I")!',
        keyRules: [
          'Use "into" for transformations ("cut the cake into eight slices", "turn water into ice").',
          'Use "among" when surrounded by an uncounted or general group ("divide the snacks among the class").',
        ],
        examples: [
          'The cat leaped onto the kitchen counter.',
          'Besides revising grammar, we practiced pronunciation.',
        ],
      },
      Advanced: {
        focus: 'Three-way "between" for distinct entities, "since" with Past Simple clauses, and "besides" as a conjunctive adverb.',
        explanation:
          'Watch out for two advanced traps: (1) "Since" + clause usually puts the "since"-clause in Past Simple ("since she joined") and the main clause in Present Perfect ("She has led three projects since she joined"). (2) "Between" IS right for three+ named items when referring to one-to-one links ("negotiations between India, Nepal, and Bangladesh").',
        keyRules: [
          'Match "since + Past Simple" with "Present Perfect" in the main clause ("We have saved time since we automated billing").',
          'Use "besides" (with comma) as a discourse adverb meaning "moreover / anyway" ("It’s too late; besides, the shop is closed").',
        ],
        examples: [
          'We reached an agreement between the three partner universities.',
          'Everything has run smoothly since the new software launched in March.',
        ],
      },
    },
    examples: ['in vs into', 'on vs onto', 'between vs among', 'since vs for', 'beside vs besides', 'translate into'],
    exampleSentences: [
      {
        english: 'She stepped into the elevator, while her colleague waited in the lobby.',
        sentenceType: 'affirmative',
        usageContext: 'Motion ("into") vs static location ("in")',
        highlightFocus: 'into the elevator ... in the lobby',
        whyCorrect: 'Contrasts entering an enclosed space vs remaining inside an area.',
      },
      {
        english: 'Besides the textbook, I did not bring anything besides my notebook; wait—I left my pen beside the keyboard.',
        sentenceType: 'negative',
        usageContext: '"Besides" (in addition to) vs "beside" (next to)',
        highlightFocus: 'Besides ... beside',
        whyCorrect: 'Distinguishes extra items ("besides") from physical location ("beside").',
      },
      {
        english: 'Have you lived in this neighborhood for a long time, or since last summer?',
        sentenceType: 'interrogative',
        usageContext: 'Duration ("for") vs start point ("since") in a question',
        highlightFocus: 'for a long time ... since last summer',
        whyCorrect: '"A long time" is a duration ("for"); "last summer" is a starting point ("since").',
      },
    ],
    comparisonTable: {
      columns: ['Pair', 'Option A', 'Option B'],
      rows: [
        ['in / into', 'in = inside ("stayed in the room")', 'into = entering/transforming ("walked into the room")'],
        ['since / for', 'since = starting point ("since 9 AM")', 'for = duration ("for two hours")'],
        ['beside / besides', 'beside = next to ("sat beside me")', 'besides = in addition to ("besides coffee, we have tea")'],
      ],
    },
    realLifeUsage: [
      'Talking accurately about work tenure ("for 4 years", "since 2022").',
      'Adding supporting points ("Besides cost, consider durability") and clear spatial descriptions.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Between vs Among',
        differenceSummary:
          'Use "between" for distinct named items (two, or three+ specific named entities) and "among" for an undifferentiated group of three or more.',
        contrastExampleA: 'Distinct: "Choose between morning, afternoon, and evening slots."',
        contrastExampleB: 'Group: "The tradition is popular among university students."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'I have been waiting here since two hours.',
        correct: 'I have been waiting here for two hours.',
        why: '"Two hours" is a length of time (duration), so use "for" instead of "since".',
      },
      {
        incorrect: 'Besides the library, there is a quiet park.',
        correct: 'Beside the library, there is a quiet park.',
        why: '"Next to" is "beside" (without -s); "besides" means "in addition to".',
      },
    ],
    guidedPractice: [
      {
        id: 'm08_t11_gp1',
        instruction: 'Select the right preposition in each pair.',
        prompt: '1) Put the groceries (on / onto) the counter, and translate this note (in / into) Spanish.  2) Who is sitting (beside / besides) you?',
        modelAnswer: '1) onto (or on), into  2) beside',
      },
    ],
    interactiveExercises: [
      {
        id: 'm08_t11_ex1',
        type: 'fill_in_blank',
        prompt: 'Choose "since" or "for": "They have practiced English together ___ October."',
        correctAnswer: 'since',
        hint: '"October" is a starting point in time, not a length.',
        explanation: 'Use "since" before a starting point like a month, date, or year.',
      },
      {
        id: 'm08_t11_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the preposition error: "Besides English and Urdu, she sat besides her mentor at lunch."',
        correctAnswer: 'Besides English and Urdu, she sat beside her mentor at lunch.',
        acceptableAnswers: ['Besides English and Urdu, she sat beside her mentor at lunch'],
        hint: 'First = "in addition to"; second = "next to".',
        explanation: 'Use "Besides" for addition and "beside" for physical proximity.',
      },
      {
        id: 'm08_t11_ex3',
        type: 'multiple_choice',
        prompt: 'Which sentence uses "in" vs "into" properly?',
        options: [
          'Please translate this paragraph in French.',
          'The swimmers dove in the cold water immediately.',
          'He poured hot milk into the mug.',
          'We walked into the park for an hour to relax.',
        ],
        correctAnswer: 'He poured hot milk into the mug.',
        hint: 'Look for motion moving from outside to inside an enclosed container.',
        explanation: 'Pouring from pitcher to inside mug requires "into". (Note: A needs "translate into", D describes staying inside -> "in the park".)',
      },
    ],
    quiz: [
      {
        id: 'm08_t11_q1',
        question: 'Select the right preposition: "A small bridge runs ___ the northern and southern halves of the town."',
        options: ['among', 'between', 'besides', 'into'],
        correctIndex: 1,
        explanation: 'Two distinct halves take "between".',
      },
      {
        id: 'm08_t11_q2',
        question: 'Which sentence handles "since + clause" tense pairing accurately?',
        options: [
          'Everything changed since she has joined the team.',
          'Everything has changed since she joined the team.',
          'Everything changed for she joined the team.',
          'Everything has changed for 2022.',
        ],
        correctIndex: 1,
        explanation: 'Main clause in Present Perfect ("has changed") + "since" clause in Past Simple ("she joined").',
      },
    ],
    summary:
      'Keep location (in/on/beside) distinct from movement/addition (into/onto/besides), match "since" to start points and "for" to durations, and choose "between" vs "among" by distinctness.',
  }),

  // 12. Prepositions in Formal vs Informal English
  buildGrammarLesson({
    id: 'en_gram_m08_t12',
    title: 'Prepositions in Formal vs Informal English',
    difficultyLevel: 'Advanced',
    cefrReference: 'C1-C2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Adjust preposition placement and vocabulary smoothly between conversational speech and formal academic/business prose.',
      'Replace casual phrasal or stranded forms with formal equivalents ("with whom", "regarding", "prior to", "in accordance with") when appropriate.',
      'Avoid overly stiff, unnatural formality in everyday conversation ("With whom are you eating lunch?" -> "Who are you having lunch with?").',
    ],
    introduction:
      '"Who did you talk to?" belongs in everyday conversation, while "the colleague with whom she collaborated" belongs in an academic paper. Mastering register keeps your English natural everywhere.',
    definition:
      'Prepositional register refers to choosing preposition placement (stranded vs fronted) and vocabulary (conversational vs formal/academic) to match the audience and medium.',
    detailedEnglishExplanation:
      'Formal and informal English treat prepositions differently in two ways: (1) Placement—everyday English prefers stranded prepositions at the end ("the project we worked on"), whereas formal academic or legal writing often fronts the preposition before "whom" or "which" ("the project on which we worked"). (2) Word choice—casual English favors short simple prepositions or phrasal chunks ("about", "before", "because of", "like"), whereas formal reports often use precise prepositions ("regarding/concerning", "prior to", "owing to", "in accordance with", "contrary to")—while avoiding bloated wordiness like "in the event of" when "if" is clearer.',
    rulesAndStructures: [
      {
        ruleTitle: 'Placement by Register',
        pattern: 'Informal/Neutral: Who + ... + prep? ("Who did you send it to?") | Formal: Prep + whom/which ("To whom did you send it?")',
        explanation:
          'Never mix registers halfway ("To who did you send it?" is an error—after a fronted preposition, always use "whom").',
        examples: ['Informal: the team I work with', 'Formal: the team with which I collaborate'],
      },
      {
        ruleTitle: 'Vocabulary Upgrades by Context',
        pattern: 'about -> regarding / concerning | before -> prior to | because of -> owing to | following rules -> in accordance with',
        explanation:
          'Use formal compound prepositions selectively in official policies and reports; stick to crisp simple prepositions in emails and speech.',
        examples: ['prior to departure (formal)', 'before leaving (neutral/everyday)'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Recognizing simple neutral everyday prepositions ("about, before, with, for") vs polite greetings ("To whom it may concern").',
        explanation:
          'At Beginner level, use friendly neutral prepositions at the end of questions ("Who is it for?") and recognize formal letter phrases when you read them.',
        keyRules: [
          'Use natural everyday placement ("What is this about?") in daily speech.',
          'Recognize fixed polite openings like "Regarding your inquiry...".',
        ],
        examples: ['What are you looking for?', 'Please call me before the meeting.'],
      },
      Intermediate: {
        focus: 'Calibrating workplace emails: neutral-professional ("regarding", "on behalf of") without sounding robotic.',
        explanation:
          'Modern business English is clear and polite rather than stiffly Victorian: "the report we discussed" or "regarding Friday’s workshop" is much better than heavy jargon like "with reference to the aforementioned".',
        keyRules: [
          'Use "regarding" or "about" cleanly in email subject lines and openings.',
          'Keep natural end prepositions in spoken workplace chats ("Which client are we meeting with?").',
        ],
        examples: [
          'I am writing regarding the schedule update for next Tuesday.',
          'Who should I follow up with about the invoice?',
        ],
      },
      Advanced: {
        focus: 'Precision in legal, academic, and diplomatic writing ("with whom", "whereby", "pursuant to", "notwithstanding").',
        explanation:
          'Know when fronting a preposition eliminates ambiguity in dense academic prose ("the assumptions upon which the model depends", "the process by which cells divide"). Also understand the difference between crisp formal prepositions ("despite") and bloated bureaucratic ones ("irrespective of the fact that").',
        keyRules: [
          'Always use "whom" or "which" (never "who" or "that") directly after a fronted preposition.',
          'Prefer "despite" over wordy "notwithstanding the fact that" for clear C1–C2 style.',
        ],
        examples: [
          'The criteria according to which applications are scored appear in Appendix A.',
          'Participants must register prior to the orientation session.',
        ],
      },
    },
    examples: ['with whom', 'in which', 'regarding', 'prior to', 'in accordance with', 'Who ... with?'],
    exampleSentences: [
      {
        english: 'The committee established clear standards by which all proposals are evaluated.',
        sentenceType: 'affirmative',
        usageContext: 'Formal fronted "by which" in academic/policy writing',
        highlightFocus: 'by which',
        whyCorrect: 'Fronts "by" smoothly before "which" for formal precision.',
      },
      {
        english: 'Who did you share the presentation slides with—did you not send them to the whole team?',
        sentenceType: 'negative',
        usageContext: 'Natural conversational question with stranded "with"',
        highlightFocus: 'Who ... with',
        whyCorrect: 'Matches spoken register naturally without stiff "With whom...".',
      },
      {
        english: 'Prior to submitting the application, have you checked all attachments?',
        sentenceType: 'interrogative',
        usageContext: 'Formal prepositional phrase "Prior to + -ing"',
        highlightFocus: 'Prior to submitting',
        whyCorrect: 'Follows "Prior to" (a preposition, not an infinitive) with gerund "submitting".',
      },
    ],
    comparisonTable: {
      columns: ['Conversational / Neutral', 'Formal / Academic Equivalent', 'Context Note'],
      rows: [
        ['Who did you work with?', 'With whom did you collaborate?', 'Use "whom" after fronted prepositions.'],
        ['before leaving', 'prior to departure / prior to leaving', 'Good for airport/policy notices.'],
        ['about your message', 'regarding / concerning your message', 'Clear for business emails.'],
      ],
    },
    realLifeUsage: [
      'Adjusting tone seamlessly between casual team chat and formal client proposals.',
      'Understanding official notices, contracts, and academic articles.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Polite Formal Clarity vs Pompous Wordiness',
        differenceSummary:
          'Good formal English uses exact prepositions ("regarding", "prior to", "on behalf of") without piling up clumsy three-word fillers everywhere.',
        contrastExampleA: 'Clean formal: "Please complete the form before Friday." / "Regarding your request..."',
        contrastExampleB: 'Over-wordy: "In reference to the matter of your request, prior to the arrival of Friday..."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'The colleague with who I designed the course is from Nairobi.',
        correct: 'The colleague with whom I designed the course is from Nairobi. (or: the colleague I designed the course with)',
        why: 'Directly after a fronted preposition, standard English requires "whom", not "who".',
      },
      {
        incorrect: 'Prior to submit the form, double-check your address.',
        correct: 'Prior to submitting the form, double-check your address.',
        why: 'The "to" in "prior to" is a preposition, so it must take a noun or -ing gerund.',
      },
    ],
    guidedPractice: [
      {
        id: 'm08_t12_gp1',
        instruction: 'Convert the informal sentence into polished formal English.',
        prompt: 'That is the university that she got her degree from.',
        modelAnswer: 'That is the university from which she earned (or received) her degree.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm08_t12_ex1',
        type: 'fill_in_blank',
        prompt: 'Complete the formal clause: "The mentor from ___ I learned the most retired last spring."',
        correctAnswer: 'whom',
        hint: 'Use the object relative pronoun directly after "from".',
        explanation: 'Fronted preposition + person requires "whom" ("from whom").',
      },
      {
        id: 'm08_t12_ex2',
        type: 'sentence_correction',
        prompt: 'Fix the gerund error: "Prior to board the aircraft, passengers must show photo ID."',
        correctAnswer: 'Prior to boarding the aircraft, passengers must show photo ID.',
        acceptableAnswers: ['Prior to boarding the aircraft, passengers must show photo ID'],
        hint: '"Prior to" is a preposition, so change "board" to -ing.',
        explanation: 'Follow "prior to" with a noun or gerund ("boarding").',
      },
      {
        id: 'm08_t12_ex3',
        type: 'multiple_choice',
        prompt: 'Which sentence matches formal academic/business register cleanly?',
        options: [
          'The policy in that we trust is clear.',
          'With who did the director meet yesterday?',
          'All expenses were approved in accordance with company guidelines.',
          'Thanks for the email about the stuff.',
        ],
        correctAnswer: 'All expenses were approved in accordance with company guidelines.',
        hint: 'Check "in accordance with" vs invalid "in that" and "with who".',
        explanation: '"In accordance with" is accurate formal policy style.',
      },
    ],
    quiz: [
      {
        id: 'm08_t12_q1',
        question: 'Which formal rewrite of "the paper she referred to" is grammatically accurate?',
        options: [
          'the paper to that she referred',
          'the paper to whom she referred',
          'the paper to which she referred',
          'the paper which she referred',
        ],
        correctIndex: 2,
        explanation: 'Use "which" for things/documents after a fronted preposition ("to which").',
      },
      {
        id: 'm08_t12_q2',
        question: 'In casual spoken conversation with a friend, which sounds most natural?',
        options: [
          'For whom are you waiting?',
          'Who are you waiting for?',
          'Waiting for whom are you?',
          'About what are you thinking?',
        ],
        correctIndex: 1,
        explanation: '"Who are you waiting for?" is completely natural conversational English.',
      },
    ],
    summary:
      'Match prepositions to register: use stranded prepositions naturally in conversation and "preposition + whom/which" or concise formal prepositions in academic/official prose.',
  }),

  // 13. Common Mistakes with Prepositions
  buildGrammarLesson({
    id: 'en_gram_m08_t13',
    title: 'Common Mistakes with Prepositions',
    difficultyLevel: 'Beginner',
    cefrReference: 'A1-A2',
    estimatedStudyTimeMinutes: 14,
    learningObjectives: [
      'Eliminate extra prepositions where English verbs need none ("discuss about", "enter into the room", "marry with", "reach to", "return back").',
      'Add missing prepositions after verbs that DO require them ("listen to", "wait for", "graduate from", "depend on").',
      'Fix high-frequency time/place slips ("on next Monday", "in the morning vs on Monday morning", "in home vs at home").',
    ],
    introduction:
      'Many preposition errors happen because another language uses a preposition where English drops it—or drops one where English needs it! Let’s clear the top 10 habits once and for all.',
    definition:
      'Common preposition errors involve inserting unnecessary prepositions after transitive verbs, omitting required dependent prepositions, or swapping at/on/in/to/for.',
    detailedEnglishExplanation:
      'Review these high-impact fixes: (1) NO preposition after: discuss, enter (a room), reach, marry, approach, answer, attend, emphasize, comprise, or before home/abroad/next/last/this/every ("We discussed the plan", NOT "discussed about"; "attend a meeting", NOT "attend to"). (2) ALWAYS keep the preposition after: listen TO, wait FOR, look AT/FOR, graduate FROM, explain [sth] TO [sb], and consist OF. (3) Use "since" for start points, "for" for durations, "at home / at work / at school" for general presence, and "on" for days/dates.',
    rulesAndStructures: [
      {
        ruleTitle: 'Verbs That Reject Extra Prepositions',
        pattern: 'discuss [topic] | reach [place] | enter [room] | marry [person] | attend [event] | go [home/abroad]',
        explanation:
          'Do not translate "about, to, with, in" directly from another language after these verbs.',
        examples: ['We reached the hotel at dusk.', 'She married an architect.', 'He attended the seminar.'],
      },
      {
        ruleTitle: 'Verbs That Require Prepositions',
        pattern: 'listen TO | wait FOR | explain [x] TO [y] | graduate FROM | apologize FOR | depend ON',
        explanation:
          'Keep the partner preposition intact even in questions ("What are you listening to?").',
        examples: ['She graduated from Cairo University.', 'Everything depends on timing.'],
      },
    ],
    levelAdaptations: {
      Beginner: {
        focus: 'Fixing "go to home", "discuss about", "listen music", "at London", and "on next week".',
        explanation:
          'Practice these five quick swaps aloud: "go home", "discuss the topic", "listen to music", "live in London", and "next week".',
        keyRules: [
          'Drop "to" before "home" ("walk home", "come home").',
          'Add "to" after "listen" ("listen to the podcast").',
        ],
        examples: ['Let’s discuss the homework now.', 'I am at home, and tomorrow I go to school.'],
      },
      Intermediate: {
        focus: 'Fixing "explain me", "arrive to", "married with", "since 3 years", and "attend to a meeting".',
        explanation:
          'Check subtle pairs: "attend a meeting" = be present at it; "attend TO a customer/task" = take care of it. Likewise, say "graduate FROM high school" (not "graduate high school" in formal international English, though US speech sometimes omits "from").',
        keyRules: [
          'Say "arrive AT the station" or "arrive IN Islamabad" (NEVER "arrive to").',
          'Say "explain [something] TO me" and "ask me" (NEVER "explain me" or "ask to me").',
        ],
        examples: [
          'He arrived at the office before nine and explained the checklist to us.',
          'She has worked here for five years (NOT since five years).',
        ],
      },
      Advanced: {
        focus: 'Avoiding "comprise of", "emphasize on", "request for" (verb vs noun), and preposition doubling in relative clauses.',
        explanation:
          'Notice the verb vs noun split: as VERBS, "emphasize, request, order, regret, stress, comprise" take NO preposition ("The team comprises five analysts", "She stressed the urgency"); as NOUNS, they take prepositions ("put emphasis ON", "a request FOR", "be composed OF").',
        keyRules: [
          'Say "comprise five modules" OR "be composed of five modules"—avoid "is comprised of" in strict formal style.',
          'Say "request a refund" (verb) vs "submit a request for a refund" (noun).',
        ],
        examples: [
          'The committee emphasized the need for clear deadlines.',
          'The curriculum comprises twenty structured modules.',
        ],
      },
    },
    examples: ['discuss the plan', 'go home', 'listen to', 'arrive at/in', 'explain to me', 'for three years'],
    exampleSentences: [
      {
        english: 'When we arrived at the museum, we discussed the schedule and listened to the audio guide.',
        sentenceType: 'affirmative',
        usageContext: 'Correct "arrive at", zero-prep "discuss", and "listen to"',
        highlightFocus: 'arrived at ... discussed ... listened to',
        whyCorrect: 'Applies three of the highest-frequency English preposition rules together.',
      },
      {
        english: 'She did not go home early because she had to wait for her sister at the station.',
        sentenceType: 'negative',
        usageContext: 'No "to" before "home" + required "wait for" + "at"',
        highlightFocus: 'go home ... wait for ... at the station',
        whyCorrect: 'Avoids both "go to home" and dropping "for" after "wait".',
      },
      {
        english: 'Did the instructor explain the new grammar rule to your class clearly?',
        sentenceType: 'interrogative',
        usageContext: '"Explain [sth] to [sb]" in a question',
        highlightFocus: 'explain the new grammar rule to your class',
        whyCorrect: 'Places "to" cleanly before the listener group.',
      },
    ],
    comparisonTable: {
      columns: ['Common Mistake', 'Corrected English', 'Rule to Remember'],
      rows: [
        ['discuss about the budget', 'discuss the budget', '"Discuss" takes a direct object (no "about").'],
        ['go to home / arrive to work', 'go home / arrive at work', 'Drop "to" before "home"; use "arrive at/in".'],
        ['listen music / wait you', 'listen to music / wait for you', '"Listen" requires "to"; "wait" requires "for".'],
      ],
    },
    realLifeUsage: [
      'Everyday speaking and texting cleanly ("on my way home", "waiting for you", "at the office").',
      'Proofreading business emails and academic essays for verb-preposition slips.',
    ],
    comparisonWithRelatedConcepts: [
      {
        relatedConcept: 'Verb vs Noun Preposition Trap (request, stress, emphasize, answer)',
        differenceSummary:
          'When used as a VERB, many words take NO preposition; when used as a NOUN, they add a preposition!',
        contrastExampleA: 'Verb (no prep): "She requested an extension" / "He answered the email."',
        contrastExampleB: 'Noun (+ prep): "a request FOR an extension" / "an answer TO the email."',
      },
    ],
    commonMistakes: [
      {
        incorrect: 'We reached to the airport on 6:00 AM.',
        correct: 'We reached the airport at 6:00 AM.',
        why: '"Reach" takes no "to", and clock times always take "at".',
      },
      {
        incorrect: 'I must go to home now because my family is waiting me.',
        correct: 'I must go home now because my family is waiting for me.',
        why: 'Drop "to" before "home", and add "for" after "wait".',
      },
    ],
    guidedPractice: [
      {
        id: 'm08_t13_gp1',
        instruction: 'Find and fix all four preposition errors in this short paragraph.',
        prompt: 'Yesterday I arrived to home at night and listened some music. Then I called to my friend and discussed about our trip on next Friday.',
        modelAnswer: 'Yesterday I arrived home at night and listened to some music. Then I called my friend and discussed our trip next Friday.',
      },
    ],
    interactiveExercises: [
      {
        id: 'm08_t13_ex1',
        type: 'sentence_correction',
        prompt: 'Fix the error: "Let’s discuss about the test results after class."',
        correctAnswer: 'Let’s discuss the test results after class.',
        acceptableAnswers: ['Let us discuss the test results after class.', "Let's discuss the test results after class.", 'Let’s discuss the test results after class'],
        hint: 'Remove "about" after "discuss".',
        explanation: '"Discuss" directly takes its noun object without "about".',
      },
      {
        id: 'm08_t13_ex2',
        type: 'fill_in_blank',
        prompt: 'Add the missing preposition (or type "-" if none is needed): "Are you waiting ___ the 10 AM shuttle?"',
        correctAnswer: 'for',
        hint: 'What preposition pairs with "wait" before an object?',
        explanation: '"Wait" always takes "for" before what/whom you are awaiting.',
      },
      {
        id: 'm08_t13_ex3',
        type: 'multiple_choice',
        prompt: 'Which sentence has ZERO preposition errors?',
        options: [
          'She explained me the whole chapter.',
          'My brother married with a nurse last spring.',
          'We arrived at the train station just before noon.',
          'He has lived in Istanbul since four years.',
        ],
        correctAnswer: 'We arrived at the train station just before noon.',
        hint: 'Check "explain to me", "married to" / "married a nurse", and "for four years".',
        explanation: '"Arrived at the train station" uses "at" accurately for a transit building.',
      },
    ],
    quiz: [
      {
        id: 'm08_t13_q1',
        question: 'Select the error-free sentence:',
        options: [
          'I am going to home right now.',
          'Please attend to the workshop on Thursday.',
          'Did you answer the client’s question?',
          'The course comprises of ten modules.',
        ],
        correctIndex: 2,
        explanation: '"Answer the client’s question" correctly uses a direct object with no extra preposition.',
      },
      {
        id: 'm08_t13_q2',
        question: 'Choose the right completion: "We have been waiting ___ the lobby ___ twenty minutes."',
        options: ['at / since', 'in / for', 'on / during', 'into / for'],
        correctIndex: 1,
        explanation: 'Enclosed room = "in the lobby"; duration = "for twenty minutes".',
      },
    ],
    summary:
      'Drop extra prepositions after discuss, reach, enter, marry, call, and before home/next/last, while keeping required ones after listen to, wait for, explain to, and arrive at/in.',
  }),
];
