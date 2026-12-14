import {
  AcademyCourseLevelId,
  AcademyProgressRecord,
  AcademySkillArea,
  ExamObjectiveQuestion,
  ExamPracticeTask,
  ExamPrepBridgeRecommendation,
  ExamPrepTimelineId,
  ExamStageDefinition,
  ExamStageId,
  ExamTrackDefinition,
  ExamTrackId,
} from '../types/englishAcademy';
import { findGrammarTopicById } from './englishAcademyCurriculum';
import type { AdaptiveLearningSnapshot } from './adaptiveLearningEngine';
import type {
  TestAttemptRecord,
  UserVocabularyItem,
  WritingEvaluationRecord,
} from './learningService';

export const EXAM_PREP_DISCLAIMER =
  'Independent exam-style practice powered by NixTalk. Practice checks and AI feedback estimate readiness only and are NOT official IELTS Band scores, PTE Academic scores, or official test certifications.';

export function buildExamCourseId(trackId: ExamTrackId): string {
  return `academy_en_exam_${trackId}`;
}

export const EXAM_TIMELINE_OPTIONS: Array<{
  id: ExamPrepTimelineId;
  label: string;
  durationNote: string;
  weeklyHoursHint: string;
}> = [
  {
    id: 'intensive_2w',
    label: '2 Weeks Intensive',
    durationNote: 'Daily focused sprints · High-yield techniques & timed mocks',
    weeklyHoursHint: '6–8 hrs/week',
  },
  {
    id: 'standard_4w',
    label: '4 Weeks Balanced',
    durationNote: 'Steady 5-stage path · Build GE foundations + test precision',
    weeklyHoursHint: '4–5 hrs/week',
  },
  {
    id: 'extended_8w',
    label: '8 Weeks Foundation-First',
    durationNote: 'Deep General English consolidation before timed mocks',
    weeklyHoursHint: '3–4 hrs/week',
  },
];

export const EXAM_PREP_TRACKS: Record<ExamTrackId, ExamTrackDefinition> = {
  ielts_academic: {
    id: 'ielts_academic',
    title: 'IELTS Academic',
    shortTitle: 'IELTS Academic',
    badgeLabel: 'University & Professional',
    scaleLabel: 'Official Band Scale Reference: 0–9 (Not Calculated Here)',
    totalExamTime: '~2 hours 45 minutes total',
    officialSourceSummary:
      'Aligned to verified IELTS Academic section structure: Listening (4 parts, 40 items, ~30 min), Academic Reading (3 sections, 40 items, 60 min), Academic Writing (Task 1 Visual Data >=150w + Task 2 Essay >=250w, 60 min), and Speaking Parts 1–3 (11–14 min).',
    scoringDisclaimer: EXAM_PREP_DISCLAIMER,
    differenceHighlight:
      'Academic features university-level analytical readings and Writing Task 1 charts/diagrams/processes (unlike General Training workplace/everyday texts and letters).',
    commonPitfalls: [
      'Confusing FALSE (contradicts text) with NOT GIVEN (missing from text) in Academic Reading.',
      'Adding personal opinions or outside causes to Academic Writing Task 1 visual summaries.',
      'Skipping the required "Overall..." summary paragraph in Task 1 or writing under 150/250 words.',
    ],
    stages: [
      {
        id: 'orientation',
        stageNumber: 1,
        title: '1. Exam Orientation',
        shortTitle: 'Orientation',
        subtitle: 'Format, timing & baseline diagnostic check',
        description: 'Understand the 4 IELTS Academic papers, time budgets, and take a short multi-skill diagnostic check.',
        recommendedFocus: ['4-paper structure & timing', 'Academic Task 1 vs GT Letter', 'Baseline diagnostic check'],
      },
      {
        id: 'foundations',
        stageNumber: 2,
        title: '2. Skill Foundations',
        shortTitle: 'Foundations',
        subtitle: 'Core academic grammar, reading & speaking fluency',
        description: 'Connect General English sentence control, passive voice, trend verbs, and lecture note-taking to IELTS Academic demands.',
        recommendedFocus: ['Tenses & data comparison', 'Nominalization & relative clauses', 'Speaking Part 2–3 storytelling'],
      },
      {
        id: 'techniques',
        stageNumber: 3,
        title: '3. Exam Techniques',
        shortTitle: 'Techniques',
        subtitle: 'Question traps, timing & rubric discipline',
        description: 'Drill True/False/Not Given logic, Listening distractor shifts, Task 1 overview framing, and essay cohesion.',
        recommendedFocus: ['T/F/NG vs Yes/No precision', 'Self-correction listening traps', '20m/40m Writing pacing'],
      },
      {
        id: 'intensive',
        stageNumber: 4,
        title: '4. Intensive Practice',
        shortTitle: 'Intensive',
        subtitle: 'Section-by-section timed exam tasks',
        description: 'Complete realistic Listening Part 3, Academic Reading, Task 1 Visual Report, Task 2 Essay, and Speaking Cue Card tasks.',
        recommendedFocus: ['Timed reading & listening sets', 'AI-reviewed Task 1 & Task 2 drafts', 'Spoken Part 2 long turn'],
      },
      {
        id: 'mock_exam',
        stageNumber: 5,
        title: '5. Mock Examination',
        shortTitle: 'Mock Exam',
        subtitle: 'Integrated multi-section readiness check',
        description: 'Run an integrated IELTS Academic mini-mock combining listening, reading, and written analysis for an unofficial practice estimate.',
        recommendedFocus: ['End-to-end pacing discipline', 'Weakness identification', 'Targeted GE + exam revision'],
      },
    ],
    sections: [
      {
        id: 'listening',
        title: 'Listening (Parts 1–4)',
        timingSummary: '~30 min (+ transfer/review)',
        taskTypesSummary: ['Everyday dialogue', 'Monologue', 'Academic tutorial', 'University lecture'],
      },
      {
        id: 'reading',
        title: 'Academic Reading (3 Passages)',
        timingSummary: '60 min · 40 questions',
        taskTypesSummary: ['Multiple choice', 'True / False / Not Given', 'Matching headings', 'Summary completion'],
      },
      {
        id: 'writing',
        title: 'Academic Writing (Tasks 1 & 2)',
        timingSummary: '60 min (20m Task 1 + 40m Task 2)',
        taskTypesSummary: ['Task 1 Visual Data Summary (>=150w)', 'Task 2 Discursive Essay (>=250w)'],
      },
      {
        id: 'speaking',
        title: 'Speaking (Parts 1–3)',
        timingSummary: '11–14 min',
        taskTypesSummary: ['Part 1 Personal Interview', 'Part 2 Cue Card (1m prep + 2m talk)', 'Part 3 Abstract Discussion'],
      },
    ],
    tasks: [
      {
        id: 'ielts_ac_diag_01',
        trackId: 'ielts_academic',
        stageId: 'orientation',
        isDiagnostic: true,
        section: 'reading',
        taskTypeLabel: 'Stage 1 · Orientation & Baseline Diagnostic Check',
        title: 'IELTS Academic Readiness & Format Diagnostic',
        officialTimingNote: 'Recommended 5 min diagnostic baseline',
        timedSeconds: 300,
        difficultyNote: 'Format Check + Academic Comprehension Baseline',
        foundationGrammarTopicIds: ['en_gram_m12_t01', 'en_gram_m18_t05', 'en_gram_m20_t12'],
        foundationSkillArea: 'reading',
        strategyChecklist: [
          'Read statement wording carefully—watch qualifiers like "all", "only", or "always".',
          'Keep Academic Writing Task 1 strictly factual without inventing external reasons.',
        ],
        instructions:
          'Complete this short diagnostic across format awareness, academic reading logic, and academic register to establish your baseline.',
        passageTitle: 'University Library Extended Quiet Zones',
        passageParagraphs: [
          'Since 2022, Northbridge University has designated the fourth floor of its central library as a device-silent research zone during exam periods. While laptop typing remains permitted in third-floor study pods, voice calls are prohibited across both upper levels.',
        ],
        questions: [
          {
            id: 'ielts_ac_diag_q1',
            questionType: 'true_false_not_given',
            prompt: 'Diagnostic 1: Students are barred from typing on laptops on the third floor during exams.',
            options: ['TRUE', 'FALSE', 'NOT GIVEN'],
            correctAnswer: 'FALSE',
            explanation: 'Laptop typing remains permitted in third-floor study pods; only voice calls are banned on both upper levels.',
          },
          {
            id: 'ielts_ac_diag_q2',
            questionType: 'multiple_choice',
            prompt: 'Diagnostic 2: How is IELTS Academic Writing Task 1 primarily different from IELTS General Training Task 1?',
            options: [
              'Academic Task 1 asks for a letter to a friend or manager',
              'Academic Task 1 requires summarizing visual information (charts, tables, maps, diagrams) objectively',
              'Academic Task 1 has a 50-word maximum limit',
              'There is no difference between the two tracks',
            ],
            correctAnswer: 'Academic Task 1 requires summarizing visual information (charts, tables, maps, diagrams) objectively',
            explanation: 'IELTS Academic Task 1 summarizes visual data (>=150 words), whereas IELTS General Task 1 is a letter.',
          },
          {
            id: 'ielts_ac_diag_q3',
            questionType: 'multiple_choice',
            prompt: 'Diagnostic 3: Which sentence uses appropriate formal register for IELTS Academic Writing Task 2?',
            options: [
              'Kids these days just stare at phones nonstop, which is totally awful.',
              'Excessive smartphone use among adolescents can reduce sustained attention during independent study.',
              'You guys definitely need to ban phones at school right away!',
              'In my opinion, phones are super bad and stuff.',
            ],
            correctAnswer: 'Excessive smartphone use among adolescents can reduce sustained attention during independent study.',
            explanation: 'Hedging ("can reduce") and formal vocabulary fit Academic Writing Task 2.',
          },
        ],
      },
      {
        id: 'ielts_ac_tech_01',
        trackId: 'ielts_academic',
        stageId: 'techniques',
        section: 'listening',
        taskTypeLabel: 'Stage 3 · Exam Techniques & Trap Check',
        title: 'Academic Traps: Distractor Shifts, T/F/NG & Task 1 Overviews',
        officialTimingNote: 'Recommended 5 min technique drill',
        timedSeconds: 300,
        difficultyNote: 'High-Frequency Scoring Pitfalls',
        foundationGrammarTopicIds: ['en_gram_m16_t06', 'en_gram_m20_t04', 'en_gram_m09_t05'],
        foundationSkillArea: 'listening',
        strategyChecklist: [
          'In Listening, wait for self-corrections ("originally X, actually Y") before locking an answer.',
          'In Writing Task 1, include one clear "Overall..." sentence before detailing figures.',
          'Use hedging modals ("tends to", "may") rather than sweeping absolutes in essays.',
        ],
        instructions:
          'Play the short audio cue, then test your ability to spot IELTS Academic traps across Listening, Reading, and Writing.',
        audioScript: {
          contextLabel: 'Browser Speech Synthesis Preview · Lecturer updating fieldwork lab deadline',
          speakers: [
            {
              speaker: 'Lecturer',
              text: 'Your soil lab report was originally listed on the syllabus for October 14, then briefly moved to October 19, though because of the campus conference we have finalized submission for October 21 at 5 PM.',
            },
          ],
        },
        questions: [
          {
            id: 'ielts_ac_tech_q1',
            questionType: 'fill_in_blank',
            prompt: 'Technique Check 1: What is the FINAL confirmed submission date for the soil lab report? (e.g., October 21)',
            correctAnswer: 'October 21',
            acceptableAnswers: ['october 21', 'oct 21', '21 october', '21st october'],
            explanation: 'October 14 and October 19 are classic IELTS self-correction distractors; finalized submission is October 21.',
          },
          {
            id: 'ielts_ac_tech_q2',
            questionType: 'multiple_choice',
            prompt: 'Technique Check 2: Which Academic Writing Task 1 overview sentence scores strongest?',
            options: [
              'City buses dropped from 14% to 11% while cars were 58% in 2005 and 36% in 2025.',
              'Overall, rail and active travel expanded markedly over the period while reliance on private cars declined steadily.',
              'I think people stopped driving because fuel became far too expensive in Rivercity.',
              'Here is all the data from the Rivercity commuting chart below.',
            ],
            correctAnswer: 'Overall, rail and active travel expanded markedly over the period while reliance on private cars declined steadily.',
            explanation: 'An overview summarizes broad trends clearly without listing every figure or guessing unstated causes.',
          },
        ],
      },
      {
        id: 'ielts_ac_list_01',
        trackId: 'ielts_academic',
        stageId: 'foundations',
        section: 'listening',
        taskTypeLabel: 'Listening Part 3 · Academic Discussion',
        title: 'Research Seminar Planning & Sample Limits',
        officialTimingNote: 'Part 3 Academic Tutorial · Recommended 4 min practice',
        timedSeconds: 240,
        difficultyNote: 'B2–C1 Academic Discussion',
        foundationGrammarTopicIds: ['en_gram_m12_t05', 'en_gram_m17_t02'],
        foundationSkillArea: 'listening',
        instructions:
          'Play the browser speech synthesis preview once or review the script afterward, then answer the detail and attitude questions.',
        audioScript: {
          contextLabel: 'Browser Speech Synthesis Preview · Two postgraduate students and a tutor discussing a campus transport survey',
          speakers: [
            {
              speaker: 'Dr. Reed',
              text: 'Before finalizing your survey next Monday, Maya and Tariq, let us look at your sample group. You originally hoped to interview 300 commuters at the train concourse.',
            },
            {
              speaker: 'Maya',
              text: 'Right, though after checking exam-week timetables, we trimmed our realistic target to 180 respondents and shifted half the questions onto an online campus link.',
            },
            {
              speaker: 'Tariq',
              text: 'We were mostly worried about biased evening responses, since night-shift staff rarely pass the central concourse during lunchtime.',
            },
          ],
        },
        questions: [
          {
            id: 'ielts_ac_list_01_q1',
            questionType: 'fill_in_blank',
            prompt: 'How many commuters do Maya and Tariq now realistically target in their survey? (Enter a number)',
            correctAnswer: '180',
            acceptableAnswers: ['180'],
            explanation: 'They originally hoped for 300, but Maya states they trimmed their realistic target to 180 respondents.',
          },
          {
            id: 'ielts_ac_list_01_q2',
            questionType: 'multiple_choice',
            prompt: 'What is Tariq’s main concern about collecting surveys only at lunchtime on the concourse?',
            options: [
              'Printing forms costs too much',
              'Night-shift staff may be underrepresented, creating bias',
              'The concourse closes at noon',
              'Dr. Reed rejected paper surveys',
            ],
            correctAnswer: 'Night-shift staff may be underrepresented, creating bias',
            explanation: 'Tariq specifically worries about biased responses because night-shift staff rarely pass the concourse at lunch.',
          },
        ],
      },
      {
        id: 'ielts_ac_read_01',
        trackId: 'ielts_academic',
        stageId: 'intensive',
        section: 'reading',
        taskTypeLabel: 'Academic Reading · True / False / Not Given & Matching',
        title: 'Geothermal District Heating in Cold Cities',
        officialTimingNote: 'Recommended 8 min single-passage practice',
        timedSeconds: 480,
        difficultyNote: 'B2–C1 Analytical Text',
        foundationGrammarTopicIds: ['en_gram_m16_t02', 'en_gram_m18_t06'],
        foundationSkillArea: 'reading',
        instructions:
          'Read the passage carefully. For True/False/Not Given, choose NOT GIVEN if the text neither confirms nor contradicts the claim.',
        passageTitle: 'Subsurface Heat Beneath Historic Streets',
        passageParagraphs: [
          'Section A: Unlike geothermal power stations located near active volcanic zones, low-enthalpy district heating extracts moderate warmth (45°C to 85°C) trapped inside deep porous limestone layers beneath ordinary flat cities. Heat exchangers transfer that warmth into closed municipal water loops, warming apartment radiators without burning gas.',
          'Section B: Paris has operated subsurface geothermal heating across hundreds of thousands of social housing units since the 1970s. Once drilled, paired production-and-reinjection wells recirculate cooled water back underground to preserve reservoir pressure over decades, keeping operating costs unusually predictable.',
          'Section C: High upfront drilling expenditure remains the chief obstacle for smaller municipalities, even though lifetime maintenance costs frequently fall below fossil-fuel boilers.',
        ],
        questions: [
          {
            id: 'ielts_ac_read_01_q1',
            questionType: 'true_false_not_given',
            prompt: 'Statement 1: Low-enthalpy district heating can only operate near active volcanoes.',
            options: ['TRUE', 'FALSE', 'NOT GIVEN'],
            correctAnswer: 'FALSE',
            explanation: 'Section A explicitly states it works beneath "ordinary flat cities", unlike volcanic power stations.',
          },
          {
            id: 'ielts_ac_read_01_q2',
            questionType: 'true_false_not_given',
            prompt: 'Statement 2: Paris plans to expand geothermal heating to every commercial skyscraper by 2035.',
            options: ['TRUE', 'FALSE', 'NOT GIVEN'],
            correctAnswer: 'NOT GIVEN',
            explanation: 'Section B mentions Paris’s housing history since the 1970s, but mentions nothing about 2035 skyscraper targets.',
          },
          {
            id: 'ielts_ac_read_01_q3',
            questionType: 'matching_headings',
            prompt: 'Choose the best heading for Section C:',
            options: [
              'Volcanic steam hazards',
              'Upfront financial barriers versus long-term savings',
              'Private home solar panels',
              'History of Parisian limestone',
            ],
            correctAnswer: 'Upfront financial barriers versus long-term savings',
            explanation: 'Section C contrasts high initial drilling expenditure with lower lifetime maintenance.',
          },
        ],
      },
      {
        id: 'ielts_ac_write_t1',
        trackId: 'ielts_academic',
        stageId: 'intensive',
        section: 'writing',
        taskTypeLabel: 'Academic Writing Task 1 · Visual Data Comparison',
        title: 'Commuter Mode Share Across Two Decades',
        officialTimingNote: 'Recommended 20 min · Target >= 150 words',
        timedSeconds: 1200,
        difficultyNote: 'Descriptive Data Reporting (No Personal Opinions)',
        foundationGrammarTopicIds: ['en_gram_m12_t05', 'en_gram_m13_t07', 'en_gram_m16_t06'],
        foundationSkillArea: 'writing',
        instructions:
          'Summarize the key features of the table/chart by selecting main trends, comparing figures accurately, and omitting personal opinions.',
        visualDataSummary: {
          caption: 'Daily Commute Mode Share in Rivercity (% of commuters)',
          headers: ['Transport Mode', '2005 (%)', '2015 (%)', '2025 (%)'],
          rows: [
            ['Private Car', '58%', '49%', '36%'],
            ['Metro & Rail', '22%', '29%', '38%'],
            ['Bus', '14%', '13%', '11%'],
            ['Cycling & Walking', '6%', '9%', '15%'],
          ],
          chartBars: [
            { label: 'Car 2005', value: 58, unit: '%' },
            { label: 'Car 2025', value: 36, unit: '%' },
            { label: 'Rail 2005', value: 22, unit: '%' },
            { label: 'Rail 2025', value: 38, unit: '%' },
            { label: 'Cycle/Walk 2025', value: 15, unit: '%' },
          ],
        },
        productivePrompt: {
          mode: 'writing',
          promptText:
            'Summarize the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
          minWords: 150,
          rubricCriteria: [
            'Task Achievement: clear overview of main trends + accurate figures',
            'Coherence & Cohesion: logical grouping and comparison linkers',
            'Lexical Resource: trend verbs (declined, rose, overtook)',
            'Grammatical Range & Accuracy: accurate past/comparison tenses',
          ],
          modelAnswer:
            'The table illustrates changes in daily commuting habits in Rivercity between 2005 and 2025 across four transport modes.\n\nOverall, private car usage fell sharply over the twenty-year period, whereas metro and rail travel as well as active commuting grew steadily, with rail overtaking cars as the single largest mode by 2025.\n\nIn 2005, private cars dominated Rivercity commutes at 58%, more than double the 22% recorded for metro and rail. Over the subsequent two decades, car dependency declined consistently to 49% in 2015 and 36% in 2025. Over the same span, rail ridership expanded from 22% to 38%, surpassing private vehicles.\n\nCycling and walking recorded the strongest proportional growth, more than doubling from 6% in 2005 to 15% in 2025. By contrast, bus travel drifted downward modestly from 14% to 11%.',
          examinerNotes: [
            'Include a clear "Overall..." overview without listing every number in it.',
            'Report only data shown—never speculate why drivers sold cars.',
          ],
        },
      },
      {
        id: 'ielts_ac_write_t2',
        trackId: 'ielts_academic',
        stageId: 'intensive',
        section: 'writing',
        taskTypeLabel: 'Academic Writing Task 2 · Opinion & Discussion Essay',
        title: 'Public Libraries vs Digital Archive Funding',
        officialTimingNote: 'Recommended 40 min · Target >= 250 words',
        timedSeconds: 2400,
        difficultyNote: 'Formal Analytical Essay',
        foundationGrammarTopicIds: ['en_gram_m11_t11', 'en_gram_m18_t07', 'en_gram_m20_t12'],
        foundationSkillArea: 'writing',
        instructions:
          'Write a clear academic essay with an introduction/thesis, balanced body paragraphs with concrete reasoning, and a concise conclusion.',
        productivePrompt: {
          mode: 'writing',
          promptText:
            'Some people argue that cities should spend public money strictly on free digital learning portals rather than physical library buildings. To what extent do you agree or disagree? Write at least 250 words.',
          minWords: 250,
          rubricCriteria: [
            'Task Response: clear position sustained throughout + developed arguments',
            'Coherence & Cohesion: clear paragraph topic sentences and transitions',
            'Lexical Resource: formal academic vocabulary with accurate collocation',
            'Grammatical Range & Accuracy: complex clauses and error-free control',
          ],
          modelAnswer:
            'As digital platforms make books and lectures accessible within seconds, some taxpayers question whether maintaining physical municipal libraries remains worthwhile. While online archives expand reach dramatically, I largely disagree with defunding physical libraries because brick-and-mortar branches provide equitable access and community support that screens cannot replace.\n\nProponents of digital-only funding rightly highlight cost efficiency. Maintaining heating, staffing, and building repairs consumes a considerable share of cultural budgets, whereas one digital subscription can serve thousands of readers simultaneously regardless of mobility or opening hours.\n\nNevertheless, assuming digital portals benefit everyone equally overlooks persistent gaps in quiet study space and reliable home broadband. Students sharing crowded apartments, elderly citizens needing in-person guidance, and job seekers without private computers rely heavily on public reading rooms. Moreover, libraries function as civic anchors where workshops, literacy groups, and neighborly connections take place free of commercial pressure.\n\nIn conclusion, digital portals should complement rather than abolish physical branches. Investing in hybrid library services preserves equal educational opportunity while modernizing access.',
          examinerNotes: [
            'Acknowledge the counterargument concisely before proving your central position.',
            'Target 4 clear paragraphs totaling 250+ words.',
          ],
        },
      },
      {
        id: 'ielts_ac_speak_01',
        trackId: 'ielts_academic',
        stageId: 'foundations',
        section: 'speaking',
        taskTypeLabel: 'Speaking Part 2 Cue Card + Part 3 Follow-Up',
        title: 'Describe a Practical Skill You Learned Outside School',
        officialTimingNote: '1 min prep + 2 min spoken response',
        timedSeconds: 120,
        prepSeconds: 60,
        difficultyNote: 'Extended Narrative + Abstract Discussion',
        foundationGrammarTopicIds: ['en_gram_m12_t03', 'en_gram_m12_t05', 'en_gram_m19_t04'],
        foundationSkillArea: 'speaking',
        instructions:
          'Use the 1-minute prep timer to jot quick keywords, then record your fluent 1.5–2 minute spoken answer.',
        productivePrompt: {
          mode: 'speaking',
          promptText: 'Describe a practical skill you learned outside school or university.',
          targetPhraseToSpeak:
            'One practical skill I taught myself outside formal classes is clear presentation storytelling, which I practiced every week with small project feedback.',
          cueCardBullets: [
            'What the skill is and when you started learning it',
            'How you practiced and improved over time',
            'Any challenges you faced along the way',
            'Explain why this skill remains useful to you today',
          ],
          rubricCriteria: [
            'Fluency & Coherence: smooth pacing without long searching pauses',
            'Lexical Resource: natural idiomatic phrases and topic vocabulary',
            'Grammatical Range: past narrative, present perfect, conditionals',
            'Pronunciation: clear word stress and natural sentence rhythm',
          ],
          modelAnswer:
            'A skill I picked up outside traditional classrooms is structuring clear spoken presentations. Two years ago I volunteered for a neighborhood workshop and realized my slides held far too much text. I began rehearsing three-minute explanations aloud in front of a mirror, recording myself, and trimming unnecessary jargon. At first it felt uncomfortable hearing my own hesitations, yet steady practice made my pacing much calmer and helps me daily in meetings.',
          examinerNotes: [
            'Connect Part 2 personal stories into broader Part 3 causes/effects.',
          ],
        },
      },
      {
        id: 'ielts_ac_mock_01',
        trackId: 'ielts_academic',
        stageId: 'mock_exam',
        isMockExam: true,
        section: 'reading',
        taskTypeLabel: 'Stage 5 · Integrated Mock Examination (Practice Set)',
        title: 'IELTS Academic Mini-Mock: Lecture, Passage & Data Argument',
        officialTimingNote: 'Timed 15 min integrated mock · Unofficial readiness check',
        timedSeconds: 900,
        difficultyNote: 'Full Multi-Skill Simulation (Not Official Score)',
        foundationGrammarTopicIds: ['en_gram_m20_t12', 'en_gram_m18_t05', 'en_gram_m12_t03'],
        foundationSkillArea: 'writing',
        instructions:
          'Complete both the Academic Audio/Reading check and the timed Task 2 argument paragraph below. Results give an unofficial readiness estimate plus targeted General English revision steps.',
        audioScript: {
          contextLabel: 'Browser Speech Synthesis Preview · Mini-Mock Part 4 Lecture Excerpt',
          speakers: [
            {
              speaker: 'Professor Park',
              text: 'Coastal salt marshes trap carbon in waterlogged mud up to four times faster per hectare than mature tropical forests. Because oxygen penetrates wet peat slowly, decaying plant roots remain buried for centuries rather than releasing carbon dioxide into the atmosphere.',
            },
          ],
        },
        passageTitle: 'Mock Passage: Urban Rain Gardens & Stormwater Retention',
        passageParagraphs: [
          'Unlike concrete storm drains that funnel sudden cloudbursts directly into overloaded rivers, sunken rain gardens capture roof and street runoff inside layered gravel and native sedge beds. A five-year municipal trial in Oakridge recorded a 62% reduction in street flooding events across twelve residential blocks, although autumn leaf clearing remained essential to prevent inlet clogging.',
        ],
        questions: [
          {
            id: 'ielts_ac_mock_q1',
            questionType: 'fill_in_blank',
            prompt: 'Listening Mock Item: Up to how many times faster per hectare do coastal salt marshes trap carbon than mature tropical forests? (Number only)',
            correctAnswer: '4',
            acceptableAnswers: ['4', 'four', '4 times'],
            explanation: 'Professor Park states salt marshes trap carbon "up to four times faster per hectare".',
          },
          {
            id: 'ielts_ac_mock_q2',
            questionType: 'true_false_not_given',
            prompt: 'Reading Mock Item 1: Oakridge rain gardens completely eliminated the need for municipal maintenance.',
            options: ['TRUE', 'FALSE', 'NOT GIVEN'],
            correctAnswer: 'FALSE',
            explanation: 'The passage notes autumn leaf clearing remained essential to prevent inlet clogging.',
          },
          {
            id: 'ielts_ac_mock_q3',
            questionType: 'fill_in_blank',
            prompt: 'Reading Mock Item 2: By what percentage did street flooding events fall in the Oakridge trial? (e.g., 62%)',
            correctAnswer: '62%',
            acceptableAnswers: ['62%', '62', '62 percent'],
            explanation: 'The trial recorded a 62% reduction in street flooding events.',
          },
        ],
        productivePrompt: {
          mode: 'writing',
          promptText:
            'Mini-Mock Writing Response (Target >= 120 words): Should city governments prioritize low-maintenance green infrastructure like rain gardens even when upkeep requires annual seasonal staffing? Present a clear position with reasoning.',
          minWords: 120,
          rubricCriteria: [
            'Clear academic thesis directly answering both benefits and upkeep trade-offs',
            'Cohesive paragraphing and formal topic vocabulary',
            'Grammatical variety (relative clauses, conditionals, passive/active control)',
          ],
          modelAnswer:
            'Cities facing heavier rainstorms should invest decisively in green stormwater systems such as rain gardens even though seasonal maintenance budgets are unavoidable. Concrete drains merely relocate flood peaks downstream without absorbing pollutants, whereas vegetated basins reduced street flooding by over sixty percent in documented municipal trials.\n\nAlthough clearing autumn leaves demands modest annual staffing, that recurring expense remains substantially lower than repairing flooded basements, buckled asphalt, and strained treatment plants. When municipal planners budget seasonal grounds crews alongside installation costs, rain gardens provide reliable flood protection while adding neighborhood greenery.',
          examinerNotes: ['Grade your timed control honestly—even a focused 120–150w mini-mock paragraph tests argument clarity under pressure.'],
        },
      },
    ],
  },

  ielts_general: {
    id: 'ielts_general',
    title: 'IELTS General Training',
    shortTitle: 'IELTS General',
    badgeLabel: 'Work & Everyday Contexts',
    scaleLabel: 'Official Band Scale Reference: 0–9 (Not Calculated Here)',
    totalExamTime: '~2 hours 45 minutes total',
    officialSourceSummary:
      'Aligned to verified IELTS General Training format: identical Listening (4 parts) & Speaking (Parts 1–3) to Academic, paired with GT Reading (workplace notices, handbooks & general-interest articles) and GT Writing (Task 1 Formal/Semi-formal/Informal Letter >=150w + Task 2 Essay >=250w).',
    scoringDisclaimer: EXAM_PREP_DISCLAIMER,
    differenceHighlight:
      'General Training replaces Academic charts in Writing Task 1 with a practical Letter (formal, semi-formal, or informal) and focuses Reading on workplace/community documents.',
    commonPitfalls: [
      'Mixing formal and informal register inside Writing Task 1 letters (e.g., "Dear Sir/Madam" ending with "Cheers!").',
      'Missing one of the three required bullet points in Task 1 letters, which caps Task Achievement.',
      'Assuming TRUE/FALSE/NOT GIVEN in GT Reading works differently—remember NOT GIVEN means not stated either way.',
    ],
    stages: [
      {
        id: 'orientation',
        stageNumber: 1,
        title: '1. Exam Orientation',
        shortTitle: 'Orientation',
        subtitle: 'Format, letter vs chart distinction & diagnostic',
        description: 'Understand GT Reading notices/handbooks, GT Letter register vs Essay, Listening Parts 1–4, and complete a baseline check.',
        recommendedFocus: ['GT vs Academic differences', 'Formal/Semi-formal/Informal letters', 'Baseline diagnostic check'],
      },
      {
        id: 'foundations',
        stageNumber: 2,
        title: '2. Skill Foundations',
        shortTitle: 'Foundations',
        subtitle: 'Everyday workplace fluency & accurate letters',
        description: 'Strengthen polite modal requests, prepositions, Past Simple/Present Perfect contrast, and everyday listening details.',
        recommendedFocus: ['Polite modal requests & indirect questions', 'Workplace & notice reading', 'Speaking Parts 1–2 storytelling'],
      },
      {
        id: 'techniques',
        stageNumber: 3,
        title: '3. Exam Techniques',
        shortTitle: 'Techniques',
        subtitle: 'Letter tone control, bullet coverage & traps',
        description: 'Practice choosing exact letter salutations/sign-offs, checking all 3 bullets, and spotting spoken corrections.',
        recommendedFocus: ['Register alignment checks', 'Full 3-bullet planning', 'Listening number/time self-corrections'],
      },
      {
        id: 'intensive',
        stageNumber: 4,
        title: '4. Intensive Practice',
        shortTitle: 'Intensive',
        subtitle: 'Timed GT Reading, Letter, Essay & Speaking tasks',
        description: 'Work through realistic GT Reading policy tasks, semi-formal letters, everyday issue essays, and Part 2 speaking.',
        recommendedFocus: ['Section 2 workplace policies', '20m Letter + 40m Essay practice', 'AI rubric evaluation'],
      },
      {
        id: 'mock_exam',
        stageNumber: 5,
        title: '5. Mock Examination',
        shortTitle: 'Mock Exam',
        subtitle: 'Integrated GT mini-mock & readiness check',
        description: 'Run a timed multi-skill General Training mini-mock combining listening, notice reading, and letter drafting.',
        recommendedFocus: ['Timed endurance check', 'Register & accuracy audit', 'GE remedial action plan'],
      },
    ],
    sections: [
      {
        id: 'listening',
        title: 'Listening (Parts 1–4)',
        timingSummary: '~30 min (+ review)',
        taskTypesSummary: ['Same official format as Academic Listening'],
      },
      {
        id: 'reading',
        title: 'General Training Reading (3 Sections)',
        timingSummary: '60 min · 40 questions',
        taskTypesSummary: ['Everyday notices', 'Workplace handbooks', 'General-interest article', 'T/F/NG & Short Answers'],
      },
      {
        id: 'writing',
        title: 'General Training Writing (Letter + Essay)',
        timingSummary: '60 min (20m Letter + 40m Essay)',
        taskTypesSummary: ['Task 1 Letter (Formal/Semi-formal/Informal >=150w)', 'Task 2 Essay (>=250w)'],
      },
      {
        id: 'speaking',
        title: 'Speaking (Parts 1–3)',
        timingSummary: '11–14 min',
        taskTypesSummary: ['Personal interview', 'Cue Card long turn', 'Discussion'],
      },
    ],
    tasks: [
      {
        id: 'ielts_gt_diag_01',
        trackId: 'ielts_general',
        stageId: 'orientation',
        isDiagnostic: true,
        section: 'reading',
        taskTypeLabel: 'Stage 1 · Orientation & Baseline Diagnostic Check',
        title: 'IELTS General Training Readiness & Register Diagnostic',
        officialTimingNote: 'Recommended 5 min diagnostic baseline',
        timedSeconds: 300,
        difficultyNote: 'Notice Comprehension & Letter Register Check',
        foundationGrammarTopicIds: ['en_gram_m14_t02', 'en_gram_m08_t01', 'en_gram_m20_t10'],
        foundationSkillArea: 'writing',
        strategyChecklist: [
          'Always match Task 1 greeting + tone + sign-off cleanly to who you are writing to.',
          'Read community/workplace notices carefully for conditional exceptions ("except...", "unless...").',
        ],
        instructions:
          'Complete this short diagnostic covering GT Reading notice details and GT Task 1 letter register.',
        passageTitle: 'Riverside Community Recycling Centre — Extended Summer Notice',
        passageParagraphs: [
          'From June 1 through August 31, main household drop-off bays remain open Tuesday to Sunday from 7:30 AM to 6:30 PM. Electronic appliances and paint tins are accepted strictly on Saturdays before 1:00 PM; commercial vans require a pre-booked permit regardless of load size.',
        ],
        questions: [
          {
            id: 'ielts_gt_diag_q1',
            questionType: 'true_false_not_given',
            prompt: 'Diagnostic 1: Residents can drop off broken television sets on Thursday afternoon in July.',
            options: ['TRUE', 'FALSE', 'NOT GIVEN'],
            correctAnswer: 'FALSE',
            explanation: 'Electronic appliances are accepted strictly on Saturdays before 1:00 PM.',
          },
          {
            id: 'ielts_gt_diag_q2',
            questionType: 'multiple_choice',
            prompt: 'Diagnostic 2: You are writing a GT Task 1 letter to complain to a hotel manager whose full name you do NOT know. Which opening & sign-off pair is right?',
            options: [
              'Hey there! ... Catch you later,',
              'Dear Sir or Madam, ... Yours faithfully,',
              'Dear Ms. Taylor, ... Best wishes,',
              'To whom it matters, ... Thanks,',
            ],
            correctAnswer: 'Dear Sir or Madam, ... Yours faithfully,',
            explanation: 'When the recipient’s name is unknown in formal letters, open with "Dear Sir or Madam," and close with "Yours faithfully,".',
          },
          {
            id: 'ielts_gt_diag_q3',
            questionType: 'multiple_choice',
            prompt: 'Diagnostic 3: Which IELTS GT Writing Task 1 opening sentence sounds most natural for an INFORMAL letter to a close friend?',
            options: [
              'I am writing to formally inform you regarding my recent accommodation circumstances.',
              'Thanks so much for your note—I’d love to help out with your weekend house move next Saturday!',
              'Pursuant to your inquiry, please find enclosed my response.',
              'Hereby I confirm I shall arrive at your residence.',
            ],
            correctAnswer: 'Thanks so much for your note—I’d love to help out with your weekend house move next Saturday!',
            explanation: 'Informal letters to friends should use warm, natural everyday English with appropriate contractions.',
          },
        ],
      },
      {
        id: 'ielts_gt_tech_01',
        trackId: 'ielts_general',
        stageId: 'techniques',
        section: 'writing',
        taskTypeLabel: 'Stage 3 · Exam Techniques & Register Check',
        title: 'GT Traps: Tone Consistency, 3-Bullet Planning & Schedule Corrections',
        officialTimingNote: 'Recommended 5 min technique drill',
        timedSeconds: 300,
        difficultyNote: 'Register & Listening Trap Accuracy',
        foundationGrammarTopicIds: ['en_gram_m15_t05', 'en_gram_m20_t10', 'en_gram_m14_t04'],
        foundationSkillArea: 'writing',
        strategyChecklist: [
          'Check every letter prompt for 3 bullets—dedicate one focused paragraph or clear block to each bullet.',
          'Use polite indirect requests ("Could you let me know if...", "I would appreciate...") in semi-formal letters.',
        ],
        instructions:
          'Review the audio update and test your ability to avoid common IELTS General Training pitfalls.',
        audioScript: {
          contextLabel: 'Browser Speech Synthesis Preview · HR Coordinator confirming orientation schedule',
          speakers: [
            {
              speaker: 'HR Coordinator',
              text: 'Welcome aboard! Staff badge pickup runs in Room 108 on Monday morning. Wait—Room 108 is undergoing carpet work, so please head straight to Room 214 on the second floor with your ID.',
            },
          ],
        },
        questions: [
          {
            id: 'ielts_gt_tech_q1',
            questionType: 'fill_in_blank',
            prompt: 'Technique Check 1: Which room number should new staff actually visit for badge pickup? (Number only)',
            correctAnswer: '214',
            acceptableAnswers: ['214', 'room 214'],
            explanation: 'Room 108 was mentioned first and immediately corrected to Room 214 due to carpet work.',
          },
          {
            id: 'ielts_gt_tech_q2',
            questionType: 'multiple_choice',
            prompt: 'Technique Check 2: In a semi-formal GT letter to a neighbor about noisy repairs, which closing sentence best matches polite tone?',
            options: [
              'Stop hammering immediately or I will call enforcement.',
              'I would really appreciate it if loud drilling could stop by 7 PM so our children can sleep.',
              'Hey buddy, cool it with the drill, cheers.',
              'Pursuant to Municipal Noise Bylaws Section 4, cease noise.',
            ],
            correctAnswer: 'I would really appreciate it if loud drilling could stop by 7 PM so our children can sleep.',
            explanation: 'Polite indirect phrasing with a clear practical reason fits semi-formal letters.',
          },
        ],
      },
      {
        id: 'ielts_gt_list_01',
        trackId: 'ielts_general',
        stageId: 'foundations',
        section: 'listening',
        taskTypeLabel: 'Listening Part 1 · Everyday Service Inquiry',
        title: 'Booking a Neighborhood Sports Membership',
        officialTimingNote: 'Part 1 Everyday Conversation · Recommended 3 min',
        timedSeconds: 180,
        difficultyNote: 'Practical Transactional Listening',
        foundationGrammarTopicIds: ['en_gram_m08_t01', 'en_gram_m15_t01'],
        foundationSkillArea: 'listening',
        instructions:
          'Play the browser speech preview to hear names, membership prices, and weekday schedules, then answer.',
        audioScript: {
          contextLabel: 'Browser Speech Synthesis Preview · Caller checking community recreation pass fees',
          speakers: [
            {
              speaker: 'Reception',
              text: 'Westpark Recreation Desk, speaking. How can I help today?',
            },
            {
              speaker: 'Caller',
              text: 'Hi! I would like to sign up for the off-peak swim and gym pass starting Friday.',
            },
            {
              speaker: 'Reception',
              text: 'Certainly. Our off-peak pass covers weekday entry between 6:00 AM and 3:30 PM for forty-two dollars monthly—Wait, sorry, the June schedule shifted off-peak closing to 4:00 PM at no extra charge.',
            },
          ],
        },
        questions: [
          {
            id: 'ielts_gt_list_01_q1',
            questionType: 'fill_in_blank',
            prompt: 'Until what updated afternoon hour is the off-peak pass valid under the June schedule? (e.g. 4:00 PM)',
            correctAnswer: '4:00 PM',
            acceptableAnswers: ['4:00 pm', '4 pm', '4:00', '16:00'],
            explanation: 'Reception corrects 3:30 PM to 4:00 PM under the June schedule.',
          },
          {
            id: 'ielts_gt_list_01_q2',
            questionType: 'fill_in_blank',
            prompt: 'What is the monthly pass fee in dollars? (Number only)',
            correctAnswer: '42',
            acceptableAnswers: ['42', '$42'],
            explanation: 'Reception states the monthly off-peak pass costs forty-two dollars ($42).',
          },
        ],
      },
      {
        id: 'ielts_gt_read_01',
        trackId: 'ielts_general',
        stageId: 'intensive',
        section: 'reading',
        taskTypeLabel: 'GT Reading Section 2 · Workplace Handbook Policy',
        title: 'Employee Equipment Loan & Remote Stipend Guidelines',
        officialTimingNote: 'Recommended 6 min workplace reading',
        timedSeconds: 360,
        difficultyNote: 'Workplace Policy Literacy',
        foundationGrammarTopicIds: ['en_gram_m14_t06', 'en_gram_m19_t07'],
        foundationSkillArea: 'reading',
        instructions:
          'Check employee eligibility conditions carefully before answering TRUE / FALSE / NOT GIVEN and short-answer items.',
        passageTitle: 'Greenway Logistics — Hybrid Staff Hardware Policy',
        passageParagraphs: [
          'Permanent full-time staff completing their 90-day probation may request an ergonomic chair and secondary monitor from IT Asset Services for home office use. Contractors and seasonal interns remain excluded from hardware loans unless working under a director-signed security addendum.',
          'Damaged or malfunctioning devices must be reported via the HelpDesk ticket form within 48 hours; staff relocating outside the city must return loaned screens prior to their final payroll settlement.',
        ],
        questions: [
          {
            id: 'ielts_gt_read_01_q1',
            questionType: 'true_false_not_given',
            prompt: 'Statement 1: New full-time hires can borrow an ergonomic chair on their very first week.',
            options: ['TRUE', 'FALSE', 'NOT GIVEN'],
            correctAnswer: 'FALSE',
            explanation: 'Staff must finish their 90-day probation before requesting hardware.',
          },
          {
            id: 'ielts_gt_read_01_q2',
            questionType: 'short_answer',
            prompt: 'Within how many hours must broken equipment be reported via HelpDesk? (Number + hours)',
            correctAnswer: '48 hours',
            acceptableAnswers: ['48', '48 hours', 'within 48 hours'],
            explanation: 'Paragraph 2 specifies reporting within 48 hours.',
          },
        ],
      },
      {
        id: 'ielts_gt_write_t1',
        trackId: 'ielts_general',
        stageId: 'intensive',
        section: 'writing',
        taskTypeLabel: 'GT Writing Task 1 · Semi-Formal / Formal Letter',
        title: 'Requesting Flexible Work Hours During a Training Course',
        officialTimingNote: 'Recommended 20 min · Target >= 150 words',
        timedSeconds: 1200,
        difficultyNote: 'Letter Tone, Purpose & All Bullet Points Covered',
        foundationGrammarTopicIds: ['en_gram_m14_t02', 'en_gram_m15_t05', 'en_gram_m20_t10'],
        foundationSkillArea: 'writing',
        instructions:
          'Address all three bullet points clearly using polite, consistent semi-formal or formal tone and proper greeting/sign-off.',
        productivePrompt: {
          mode: 'writing',
          promptText:
            'You are attending a short evening professional certificate course for six weeks and want to finish work 45 minutes earlier twice a week.\n\nWrite a letter to your manager:\n• Explain what the course is and why it helps your role\n• Request leaving 45 minutes early on Tuesdays and Thursdays\n• Suggest how you will cover your regular workload.\n\nWrite at least 150 words.',
          minWords: 150,
          rubricCriteria: [
            'Task Achievement: clear purpose + all 3 bullets developed fully',
            'Tone & Register: consistent polite workplace register',
            'Coherence & Cohesion: clear paragraphing & logical links',
            'Grammar & Vocabulary accuracy',
          ],
          modelAnswer:
            'Dear Ms. Chen,\n\nI am writing to request a temporary adjustment to my Tuesday and Thursday schedule over the next six weeks so I can attend an evening Data Analysis Certificate workshop.\n\nThe course covers practical spreadsheet automation directly relevant to our monthly warehouse audit, and applying those methods should cut our reporting time noticeably.\n\nClasses run from 5:30 PM to 8:00 PM across town, so leaving the office at 4:15 PM instead of 5:00 PM on Tuesdays and Thursdays would let me arrive on time. To ensure zero disruption to our team’s deadlines, I would be glad to start 45 minutes earlier at 8:15 AM on those two mornings and handle urgent client updates before lunch.\n\nThank you for considering this arrangement. Please let me know if this works or if we can discuss alternatives.\n\nKind regards,\nSamir Patel',
          examinerNotes: [
            'Keep salutation and sign-off aligned ("Dear Ms. Chen" → "Kind regards" or "Yours sincerely").',
            'Cover every bullet equally rather than rushing the third bullet.',
          ],
        },
      },
      {
        id: 'ielts_gt_write_t2',
        trackId: 'ielts_general',
        stageId: 'intensive',
        section: 'writing',
        taskTypeLabel: 'GT Writing Task 2 · Everyday Issue Essay',
        title: 'Neighborhood Parks vs Additional Parking Spaces',
        officialTimingNote: 'Recommended 40 min · Target >= 250 words',
        timedSeconds: 2400,
        difficultyNote: 'Clear Position + Everyday Examples',
        foundationGrammarTopicIds: ['en_gram_m09_t02', 'en_gram_m11_t11', 'en_gram_m20_t03'],
        foundationSkillArea: 'writing',
        instructions:
          'Present clear arguments supported by practical everyday examples across an introduction, 2 body paragraphs, and conclusion.',
        productivePrompt: {
          mode: 'writing',
          promptText:
            'In growing towns, some residents think empty municipal land should become free car parking, while others prefer small community parks. Discuss both views and give your own opinion. Write at least 250 words.',
          minWords: 250,
          rubricCriteria: [
            'Both views addressed fairly + clear personal stance',
            'Well-developed practical examples',
            'Natural connectors and clear paragraphing',
            'Accurate grammar and natural vocabulary',
          ],
          modelAnswer:
            'Urban growth forces town councils to make tough choices over scarce open plots. While expanded car parking brings undeniable convenience to drivers and small shops, I firmly believe building small neighborhood parks offers far greater long-term health and social value.\n\nSupporters of additional parking argue that local businesses struggle when visitors cannot find convenient spots nearby. Families carrying heavy groceries, elderly residents with limited mobility, and workers commuting from outlying suburbs genuinely benefit from orderly off-street parking rather than circling narrow residential lanes.\n\nHowever, devoting scarce green corners strictly to parked vehicles locks towns into heavier traffic and hotter summer streets. Even modest pocket parks with benches, shaded trees, and play space invite daily walking, strengthen neighborhood trust, and cool surrounding apartments naturally. Moreover, improving frequent neighborhood buses solves shopper access far more sustainably than paving every vacant lot.\n\nIn conclusion, although practical parking bays remain necessary near transit hubs, community green spaces serve all residents regardless of car ownership and should take priority.',
          examinerNotes: [
            'Address BOTH views in dedicated body paragraphs before restating your stance cleanly.',
          ],
        },
      },
      {
        id: 'ielts_gt_speak_01',
        trackId: 'ielts_general',
        stageId: 'foundations',
        section: 'speaking',
        taskTypeLabel: 'Speaking Part 1 & Part 2 Practical Conversation',
        title: 'Home Neighborhood & Helpful Community Event',
        officialTimingNote: '1 min prep + 2 min spoken response',
        timedSeconds: 120,
        prepSeconds: 60,
        difficultyNote: 'Natural Everyday Fluency',
        foundationGrammarTopicIds: ['en_gram_m12_t05', 'en_gram_m08_t02'],
        foundationSkillArea: 'speaking',
        instructions:
          'Prepare quick notes, then speak naturally for 1.5–2 minutes covering every bullet point.',
        productivePrompt: {
          mode: 'speaking',
          promptText: 'Describe a helpful community event or neighborly experience where you live.',
          targetPhraseToSpeak:
            'Last autumn our street organized a Saturday clean-up morning, which brought neighbors of all ages together and left the whole park brighter.',
          cueCardBullets: [
            'What event or experience happened',
            'Who took part alongside you',
            'What you personally did',
            'Explain why it made a positive difference locally',
          ],
          rubricCriteria: [
            'Fluency & natural storytelling pace',
            'Clear past/present tense contrast',
            'Natural everyday collocations',
            'Clear pronunciation and stress',
          ],
          modelAnswer:
            'Last October a few residents organized a Saturday neighborhood garden clean-up along our street. Families, retired couples, and teenagers gathered with gloves and thermoses of tea. I helped repaint three wooden benches and plant hardy shrubs near the corner crosswalk. Beyond tidying the path in two hours, the best result was learning our neighbors’ names so everyone still greets each other warmly today.',
          examinerNotes: ['Avoid robotic memorized idioms—warm natural detail sounds far stronger.'],
        },
      },
      {
        id: 'ielts_gt_mock_01',
        trackId: 'ielts_general',
        stageId: 'mock_exam',
        isMockExam: true,
        section: 'writing',
        taskTypeLabel: 'Stage 5 · Integrated Mock Examination (Practice Set)',
        title: 'IELTS General Training Mini-Mock: Call Inquiry, Notice & Letter',
        officialTimingNote: 'Timed 15 min integrated mock · Unofficial readiness check',
        timedSeconds: 900,
        difficultyNote: 'Full Everyday & Workplace Simulation (Not Official Score)',
        foundationGrammarTopicIds: ['en_gram_m14_t02', 'en_gram_m15_t05', 'en_gram_m20_t10'],
        foundationSkillArea: 'writing',
        instructions:
          'Answer the Listening and Notice Reading checks, then draft a complete GT Task 1 polite complaint/request letter covering all 3 bullets.',
        audioScript: {
          contextLabel: 'Browser Speech Synthesis Preview · Parcel Locker Support Call',
          speakers: [
            {
              speaker: 'Agent',
              text: 'QuickBox Parcel Support. Your parcel locker pin expired after forty-eight hours, so our driver returned box K-19 to our Eastside depot, which stays open until 7:30 PM on weekdays.',
            },
          ],
        },
        passageTitle: 'Mock Notice: Meadowview Tenant Storage Lockers',
        passageParagraphs: [
          'Building residents wishing to rent a basement storage cage ($18/month) must submit the signed registration form to Building Care by the 25th of the preceding month. Bicycles and sealed plastic bins are welcome; flammable paint cans and electrical heaters are strictly forbidden.',
        ],
        questions: [
          {
            id: 'ielts_gt_mock_q1',
            questionType: 'fill_in_blank',
            prompt: 'Listening Mock Item: Until what weekday evening hour is the Eastside depot open? (e.g. 7:30 PM)',
            correctAnswer: '7:30 PM',
            acceptableAnswers: ['7:30 pm', '730 pm', '7:30', '19:30'],
            explanation: 'The agent states the Eastside depot stays open until 7:30 PM on weekdays.',
          },
          {
            id: 'ielts_gt_mock_q2',
            questionType: 'true_false_not_given',
            prompt: 'Reading Mock Item: Residents may safely store spare electric space heaters inside the basement cages.',
            options: ['TRUE', 'FALSE', 'NOT GIVEN'],
            correctAnswer: 'FALSE',
            explanation: 'Electrical heaters are explicitly listed as strictly forbidden.',
          },
        ],
        productivePrompt: {
          mode: 'writing',
          promptText:
            'Mini-Mock Letter (>= 130 words): You bought a coffee grinder online and the lid arrived cracked. Write a letter to Customer Service:\n• Give order details and describe the damage\n• Explain why you need a quick resolution\n• Say whether you want a replacement or refund.',
          minWords: 130,
          rubricCriteria: [
            'Proper formal greeting ("Dear Sir or Madam,") + matching closing ("Yours faithfully,")',
            'All 3 bullet points covered clearly in logical paragraphs',
            'Clear, polite grammar and concise everyday phrasing',
          ],
          modelAnswer:
            'Dear Sir or Madam,\n\nI am writing regarding Order #4821 for a SilverCrest coffee grinder delivered to my home yesterday, May 12. When I opened the sealed box, the plastic hopper lid was cracked cleanly down the side and cannot seal safely.\n\nBecause I bought this grinder as a housewarming gift for my sister’s family dinner this Sunday, I hope to resolve the issue promptly before the weekend.\n\nCould you please arrange a free replacement lid—or a complete replacement unit—by express courier before Friday afternoon? Otherwise, please issue a full refund to my original card and send a prepaid return label.\n\nThank you for your prompt assistance.\n\nYours faithfully,\nDaniel Brooks',
          examinerNotes: ['Always verify every bullet point is answered distinctly before submitting.'],
        },
      },
    ],
  },

  pte_academic: {
    id: 'pte_academic',
    title: 'PTE Academic',
    shortTitle: 'PTE Academic',
    badgeLabel: 'Computer-Delivered Integrated Skills',
    scaleLabel: 'Official PTE Scale Reference: 10–90 (Not Calculated Here)',
    totalExamTime: '~2 hours 15 minutes (single session)',
    officialSourceSummary:
      'Aligned to Pearson PTE Academic 3-Part computer-delivered format: Part 1 Speaking & Writing (incl. Read Aloud, Repeat Sentence, Describe Image, Retell Lecture, Answer Short Question, Summarize Group Discussion, Respond to a Situation, Summarize Written Text 5–75w, Write Essay 200–300w), Part 2 Reading (5 task types incl. negative-marking MC Multi & Reorder Paragraphs), Part 3 Listening (incl. Summarize Spoken Text 50–70w, negative-marking Highlight Incorrect Words, Write from Dictation).',
    scoringDisclaimer: EXAM_PREP_DISCLAIMER,
    differenceHighlight:
      'Integrated computer tasks where one question tests two skills together (e.g., Write from Dictation tests Listening + Writing; Multiple-Choice Multiple Answers & Highlight Incorrect Words penalize wrong guesses!).',
    commonPitfalls: [
      'Guessing extra options in MC Multiple Answers or Highlight Incorrect Words despite -1 negative marking.',
      'Writing two sentences or exceeding 75 words in Summarize Written Text (automatic form penalty).',
      'Re-starting mid-sentence or pausing over 3 seconds in computer-scored Read Aloud / Repeat Sentence.',
    ],
    stages: [
      {
        id: 'orientation',
        stageNumber: 1,
        title: '1. Exam Orientation',
        shortTitle: 'Orientation',
        subtitle: '3-Part computer format & diagnostic check',
        description: 'Master PTE’s integrated cross-skill scoring, strict word/sentence rules, and negative marking traps.',
        recommendedFocus: ['3-Part timing (~2h 15m)', 'Strict form rules (SWT 1 sentence)', 'Baseline diagnostic check'],
      },
      {
        id: 'foundations',
        stageNumber: 2,
        title: '2. Skill Foundations',
        shortTitle: 'Foundations',
        subtitle: 'Fluency rhythm, collocations & note shorthand',
        description: 'Build chunked Read Aloud fluency, instant Repeat Sentence memory, Retell Lecture note-taking, and core academic collocations.',
        recommendedFocus: ['Phrasal chunking & word stress', 'Short-term auditory memory', 'Academic vocabulary collocations'],
      },
      {
        id: 'techniques',
        stageNumber: 3,
        title: '3. Exam Techniques',
        shortTitle: 'Techniques',
        subtitle: 'Form constraints, adjacent pairs & neg marking',
        description: 'Master PTE rules: never guess uncertain negative-marking options, use 1-sentence clause compression, and link Reorder Paragraph nouns.',
        recommendedFocus: ['Negative marking discipline', 'Reorder noun/pronoun links', 'Describe Image 35s template'],
      },
      {
        id: 'intensive',
        stageNumber: 4,
        title: '4. Intensive Practice',
        shortTitle: 'Intensive',
        subtitle: 'Full PTE Part 1, 2 & 3 interactive task suite',
        description: 'Practice Read Aloud, Repeat Sentence, Describe Image, Retell Lecture, Group Discussion, Respond to Situation, SWT, Essay, Reading & Listening tasks.',
        recommendedFocus: ['All 9 Speaking/Writing formats', 'All 5 Reading formats', 'SST, Listening FIB, HIW & WFD'],
      },
      {
        id: 'mock_exam',
        stageNumber: 5,
        title: '5. Mock Examination',
        shortTitle: 'Mock Exam',
        subtitle: 'Integrated computer mini-mock check',
        description: 'Simulate integrated Reading, negative-marking Highlight Incorrect Words, Write from Dictation, and 5–75w Summarize Written Text under a timer.',
        recommendedFocus: ['Cross-skill transition speed', 'Strict word/sentence discipline', 'Post-mock GE remedial plan'],
      },
    ],
    sections: [
      {
        id: 'speaking_writing',
        title: 'Part 1: Speaking & Writing (~76–84 min)',
        timingSummary: 'Speaking + Writing combined',
        taskTypesSummary: [
          'Read Aloud',
          'Repeat Sentence',
          'Describe Image',
          'Retell Lecture',
          'Answer Short Question',
          'Summarize Group Discussion',
          'Respond to a Situation',
          'Summarize Written Text (5–75w)',
          'Write Essay (200–300w)',
        ],
      },
      {
        id: 'reading',
        title: 'Part 2: Reading (~29–30 min)',
        timingSummary: '5 distinct computer task types',
        taskTypesSummary: [
          'R&W Fill in Blanks (Dropdown)',
          'MC Multiple Answers (Negative Marking)',
          'Reorder Paragraphs',
          'Reading Fill in Blanks',
          'MC Single Answer',
        ],
      },
      {
        id: 'listening',
        title: 'Part 3: Listening (~30–43 min)',
        timingSummary: 'Integrated audio + dictation',
        taskTypesSummary: [
          'Summarize Spoken Text (50–70w)',
          'Fill in Blanks (Type-in)',
          'Highlight Incorrect Words (Negative Marking)',
          'Write from Dictation',
        ],
      },
    ],
    tasks: [
      {
        id: 'pte_diag_01',
        trackId: 'pte_academic',
        stageId: 'orientation',
        isDiagnostic: true,
        section: 'reading',
        taskTypeLabel: 'Stage 1 · Orientation & Baseline Diagnostic Check',
        title: 'PTE Academic Format Rules & Integrated Baseline Check',
        officialTimingNote: 'Recommended 5 min diagnostic baseline',
        timedSeconds: 300,
        difficultyNote: 'Form Constraints, Negative Marking & Collocations',
        foundationGrammarTopicIds: ['en_gram_m18_t05', 'en_gram_m20_t05', 'en_gram_m20_t08'],
        foundationSkillArea: 'reading',
        strategyChecklist: [
          'In PTE Summarize Written Text, write ONE single grammatical sentence (5–75 words), ending with one period.',
          'Never guess blindly on MC Multiple Answers or Highlight Incorrect Words—wrong choices deduct 1 point!',
        ],
        instructions:
          'Check your readiness on PTE Academic’s unique computer scoring rules and academic reading collocations.',
        questions: [
          {
            id: 'pte_diag_q1',
            questionType: 'multiple_choice',
            prompt: 'Diagnostic 1: Which rule strictly governs PTE Summarize Written Text (SWT)?',
            options: [
              'Write at least 250 words across 4 paragraphs',
              'Write ONE single grammatical sentence between 5 and 75 words',
              'List three short bullet points without punctuation',
              'Write between 50 and 70 words across two sentences',
            ],
            correctAnswer: 'Write ONE single grammatical sentence between 5 and 75 words',
            explanation: 'SWT requires ONE sentence of 5–75 words (50–70 words across multiple sentences belongs to Summarize Spoken Text).',
          },
          {
            id: 'pte_diag_q2',
            questionType: 'multiple_choice',
            prompt: 'Diagnostic 2: If a PTE Highlight Incorrect Words item has 2 real changed words, and you click 2 right words PLUS 1 wrong word, what happens?',
            options: [
              'You still earn full 2 points',
              'Negative marking deducts 1 point, lowering your item score from 2 to 1',
              'Your entire exam ends immediately',
              'Nothing happens—wrong clicks are ignored',
            ],
            correctAnswer: 'Negative marking deducts 1 point, lowering your item score from 2 to 1',
            explanation: 'HIW and MC Multiple Answers subtract 1 mark per incorrect click (floored at 0).',
          },
          {
            id: 'pte_diag_q3',
            questionType: 'dropdown_fill_blanks',
            prompt: 'Diagnostic 3 (Quick Collocation Check): Select the natural academic word:',
            blanks: [
              {
                blankId: 'pte_diag_b1',
                label: 'Early childhood nutrition has a measurable (1) _____ on long-term concentration.',
                options: ['impact', 'reason', 'homework', 'listen'],
                correctAnswer: 'impact',
              },
            ],
            explanation: '"Impact on" is a high-frequency PTE collocation (studied in Module 08 Noun + Preposition Combinations).',
          },
        ],
      },
      {
        id: 'pte_tech_01',
        trackId: 'pte_academic',
        stageId: 'techniques',
        section: 'reading',
        taskTypeLabel: 'Stage 3 · Exam Techniques (Negative Marking, Pairs & SWT Form)',
        title: 'PTE Strategy Check: Reorder Pairs, Negative Marking & Word Limits',
        officialTimingNote: 'Recommended 5 min technique drill',
        timedSeconds: 300,
        difficultyNote: 'Scoring Mechanics Mastery',
        foundationGrammarTopicIds: ['en_gram_m11_t15', 'en_gram_m18_t06', 'en_gram_m04_t02'],
        foundationSkillArea: 'reading',
        strategyChecklist: [
          'In Reorder Paragraphs, match indefinite ("a system") first and pronoun/demonstrative ("This system", "However") second.',
          'In MC Multiple Answers, select ONLY 100% certain options—1 certain hit (1 pt) beats 1 hit + 1 guess (0 pt)!',
        ],
        instructions:
          'Practice two high-value PTE techniques: linking Reorder Paragraphs via pronouns and compressing facts into a single valid SWT sentence.',
        questions: [
          {
            id: 'pte_tech_q1',
            questionType: 'reorder_paragraphs',
            prompt: 'Technique Check 1 (Pronoun Anchoring — adjacent pairs scored): Arrange these 3 sentences top-to-bottom:',
            items: [
              'Consequently, this simple dye technique helps doctors spot blocked vessels in minutes.',
              'Medical researchers recently developed a harmless fluorescent dye for rapid clinic scans.',
              'Once injected, the dye illuminates only narrow pathways where blood flow has slowed.',
            ],
            correctAnswers: [
              'Medical researchers recently developed a harmless fluorescent dye for rapid clinic scans.',
              'Once injected, the dye illuminates only narrow pathways where blood flow has slowed.',
              'Consequently, this simple dye technique helps doctors spot blocked vessels in minutes.',
            ],
            explanation: 'Lead topic ("a harmless fluorescent dye") → process ("Once injected, the dye...") → conclusion ("Consequently, this simple dye technique...").',
          },
          {
            id: 'pte_tech_q2',
            questionType: 'multiple_choice',
            prompt: 'Technique Check 2: You only feel certain about ONE answer on a PTE MC Multiple Answers item, though two options might be right. What is smartest?',
            options: [
              'Guess two extra options just in case',
              'Click all four options',
              'Select ONLY the one certain option to protect your +1 point from -1 penalty',
              'Leave it completely blank',
            ],
            correctAnswer: 'Select ONLY the one certain option to protect your +1 point from -1 penalty',
            explanation: 'Selecting only your certain option guarantees +1 instead of risking 1 - 1 = 0.',
          },
        ],
      },
      {
        id: 'pte_sw_read_aloud',
        trackId: 'pte_academic',
        stageId: 'foundations',
        section: 'speaking_writing',
        taskTypeLabel: 'Speaking & Writing · Read Aloud',
        title: 'Academic Read Aloud Fluency Practice',
        officialTimingNote: '40s prep + 40s speak (Simulated)',
        timedSeconds: 40,
        prepSeconds: 40,
        difficultyNote: 'Pronunciation & Oral Fluency (Chunking & Stress)',
        foundationGrammarTopicIds: ['en_gram_m11_t02', 'en_gram_m18_t01'],
        foundationSkillArea: 'speaking',
        instructions:
          'Skim for comma pauses and stressed nouns during prep, then record reading the passage smoothly without rushing or dropping word endings.',
        productivePrompt: {
          mode: 'speaking',
          promptText: 'Read the academic paragraph aloud naturally, pausing cleanly at commas and stressing key content words.',
          targetPhraseToSpeak:
            'Solar microgrids allow coastal villages to store daytime electricity locally, protecting essential clinics and water pumps whenever severe storms disrupt regional transmission lines.',
          rubricCriteria: [
            'Content accuracy: pronounce all words clearly without skipping endings',
            'Oral fluency: smooth phrasing across clause boundaries',
            'Pronunciation: crisp consonants and natural word stress',
          ],
          modelAnswer:
            'Chunking suggestion: "Solar microgrids | allow coastal villages | to store daytime electricity locally, || protecting essential clinics and water pumps | whenever severe storms | disrupt regional transmission lines."',
          examinerNotes: ['Never restart mid-sentence on computer speaking tasks—keep steady rhythm forward.'],
        },
      },
      {
        id: 'pte_sw_describe_image',
        trackId: 'pte_academic',
        stageId: 'intensive',
        section: 'speaking_writing',
        taskTypeLabel: 'Speaking & Writing · Describe Image (Chart)',
        title: 'University Library Seat Utilization by Hour',
        officialTimingNote: '25s prep + 40s speak',
        timedSeconds: 40,
        prepSeconds: 25,
        difficultyNote: 'Structured Spoken Data Summary in 40s',
        foundationGrammarTopicIds: ['en_gram_m12_t01', 'en_gram_m08_t01'],
        foundationSkillArea: 'speaking',
        instructions:
          'Use the 25-second prep countdown to identify the highest bar, lowest bar, and main trend, then speak continuously for 30–35 seconds.',
        visualDataSummary: {
          caption: 'Average Occupied Library Study Seats (%) by Time of Day',
          headers: ['Time Slot', 'Seats Occupied (%)'],
          rows: [
            ['8:00 AM', '24%'],
            ['11:00 AM', '68%'],
            ['2:00 PM', '89%'],
            ['5:00 PM', '74%'],
            ['8:00 PM', '41%'],
          ],
          chartBars: [
            { label: '8 AM', value: 24, unit: '%' },
            { label: '11 AM', value: 68, unit: '%' },
            { label: '2 PM', value: 89, unit: '%' },
            { label: '5 PM', value: 74, unit: '%' },
            { label: '8 PM', value: 41, unit: '%' },
          ],
        },
        productivePrompt: {
          mode: 'speaking',
          promptText: 'Describe the main occupancy trend, peak hour, lowest hour, and summary insight aloud in 40 seconds.',
          targetPhraseToSpeak:
            'This bar chart shows average university library occupancy across five times of day, rising from a low of twenty-four percent at eight AM to a clear peak of eighty-nine percent at two PM.',
          rubricCriteria: [
            'Title + topic identified clearly in first 5 seconds',
            'Highest, lowest, and overall trend stated accurately',
            'Steady 30–35s fluency without long silences',
          ],
          modelAnswer:
            'The bar chart illustrates average occupied library study seats between 8 AM and 8 PM. Occupancy starts lowest in the early morning at 24%, climbs sharply to 68% by 11 AM, and peaks at 89% around 2 PM before easing gradually to 74% at 5 PM and 41% at 8 PM. Overall, midday and early afternoon represent peak demand.',
          examinerNotes: ['Finish cleanly around 32–36 seconds before the microphone closes.'],
        },
      },
      {
        id: 'pte_sw_repeat_short',
        trackId: 'pte_academic',
        stageId: 'foundations',
        section: 'speaking_writing',
        taskTypeLabel: 'Speaking & Writing · Repeat Sentence & Answer Short Question',
        title: 'Auditory Memory Repetition & Quick Knowledge Recall',
        officialTimingNote: '15s Repeat Sentence + 10s Short Question',
        timedSeconds: 25,
        prepSeconds: 3,
        difficultyNote: 'Speaking + Listening Cross-Skill Fluency',
        foundationGrammarTopicIds: ['en_gram_m15_t01', 'en_gram_m12_t01'],
        foundationSkillArea: 'speaking',
        instructions:
          'Play the audio once without looking at the script, record repeating Sentence 1 word-for-word immediately, then type the 1-word answer to Question 2.',
        audioScript: {
          contextLabel: 'Browser Speech Synthesis Preview · Repeat Sentence + Answer Short Question',
          speakers: [
            {
              speaker: 'Sentence 1 (Repeat)',
              text: 'Undergraduate chemistry labs require protective eyewear before any heating experiment begins.',
            },
            {
              speaker: 'Question 2 (Short Answer)',
              text: 'What instrument measures atmospheric temperature—a thermometer or a barometer?',
            },
          ],
        },
        questions: [
          {
            id: 'pte_sw_asq_q1',
            questionType: 'short_answer',
            prompt: 'Answer Short Question: Type the 1-word answer to Question 2:',
            correctAnswer: 'thermometer',
            acceptableAnswers: ['thermometer', 'a thermometer'],
            explanation: 'A thermometer measures temperature, whereas a barometer measures atmospheric pressure.',
          },
        ],
        productivePrompt: {
          mode: 'speaking',
          promptText: 'Repeat Sentence 1 aloud with identical word order and smooth steady pace immediately after hearing it.',
          targetPhraseToSpeak:
            'Undergraduate chemistry labs require protective eyewear before any heating experiment begins.',
          rubricCriteria: [
            'Exact word sequence recalled without hesitations',
            'Clear word endings (labs, requires/require, begins)',
            'Natural sentence rhythm without restarting',
          ],
          modelAnswer: 'Undergraduate chemistry labs require protective eyewear before any heating experiment begins.',
          examinerNotes: ['Group words mentally in two chunks: "Undergraduate chemistry labs | require protective eyewear | before any heating experiment begins."'],
        },
      },
      {
        id: 'pte_sw_retell_lecture',
        trackId: 'pte_academic',
        stageId: 'intensive',
        section: 'speaking_writing',
        taskTypeLabel: 'Speaking & Writing · Retell Lecture',
        title: 'Geothermal Battery Thermal Storage Lecture Retell',
        officialTimingNote: '10s prep + 40s spoken summary',
        timedSeconds: 40,
        prepSeconds: 10,
        difficultyNote: 'Keynote Filtering & Rapid Note Synthesis',
        foundationGrammarTopicIds: ['en_gram_m17_t02', 'en_gram_m20_t03'],
        foundationSkillArea: 'listening',
        instructions:
          'Listen once, jot 4–5 content keywords during playback, use the 10-second prep timer, then speak a coherent summary of the main argument in 35–40 seconds.',
        audioScript: {
          contextLabel: 'Browser Speech Synthesis Preview · Civil Engineering Micro-Lecture',
          speakers: [
            {
              speaker: 'Lecturer',
              text: 'Wind turbines frequently generate surplus electricity overnight when urban factories sit quiet. Rather than wasting that cheap off-peak power, engineers warm insulated sand batteries to 500 degrees Celsius inside steel silos, then release stored heat back into municipal steam pipes during freezing winter mornings.',
            },
          ],
        },
        productivePrompt: {
          mode: 'speaking',
          promptText: 'Retell the lecture orally in your own structured sentences within 40 seconds.',
          targetPhraseToSpeak:
            'The lecturer explained that insulated sand batteries can store surplus nighttime wind electricity as heat at five hundred degrees and supply steam heating to city buildings during cold mornings.',
          rubricCriteria: [
            'Captures core problem (overnight surplus wind energy) + solution (500°C sand batteries) + outcome',
            'Smooth cohesive transitions ("First...", "Additionally...", "Overall...")',
            'Clean pronunciation and steady speed for 30–38s',
          ],
          modelAnswer:
            'The lecture discusses storing surplus off-peak wind electricity using sand batteries. Because wind turbines produce excess power overnight when demand is low, engineers heat insulated sand inside steel silos to five hundred degrees Celsius and release that heat into city steam networks on cold winter mornings.',
          examinerNotes: ['Mention key numbers/nouns ("surplus wind power", "500 degrees", "sand batteries", "steam pipes") while keeping smooth flow.'],
        },
      },
      {
        id: 'pte_sw_group_discussion',
        trackId: 'pte_academic',
        stageId: 'intensive',
        section: 'speaking_writing',
        taskTypeLabel: 'Speaking & Writing · Summarize Group Discussion',
        title: 'Campus Study Group: Online vs In-Person Lab Sessions',
        officialTimingNote: '10s prep + up to 2 min spoken summary',
        timedSeconds: 120,
        prepSeconds: 10,
        difficultyNote: 'Multi-Speaker Synthesis (Official PTE Task)',
        foundationGrammarTopicIds: ['en_gram_m17_t08', 'en_gram_m09_t05'],
        foundationSkillArea: 'speaking',
        instructions:
          'Play the three-speaker discussion preview, take brief notes on each speaker’s stance, prepare for 10 seconds, then orally summarize who agreed/disagreed and their main conclusions.',
        audioScript: {
          contextLabel: 'Browser Speech Synthesis Preview · Three students debating hybrid biology lab prep',
          speakers: [
            {
              speaker: 'Maya',
              text: 'If pre-lab safety videos move online before Tuesday, everyone arrives ready and saves twenty minutes at the bench.',
            },
            {
              speaker: 'Liam',
              text: 'Pre-lab videos work great, though troubleshooting microscope focus still needs hands-on instructor help in the room.',
            },
            {
              speaker: 'Nadia',
              text: 'Agreed—keep the theory briefing virtual so actual lab hours focus completely on guided hands-on experiments.',
            },
          ],
        },
        productivePrompt: {
          mode: 'speaking',
          promptText:
            'Summarize the main points of the three speakers’ discussion orally, noting where they agreed and what compromise they reached.',
          targetPhraseToSpeak:
            'In this discussion, Maya suggested moving pre-lab safety briefings online to save time, Liam noted microscope troubleshooting still needs in-person guidance, and Nadia proposed combining virtual prep with hands-on lab hours.',
          rubricCriteria: [
            'Covers all three speakers accurately without mixing viewpoints',
            'Highlights shared agreement / final takeaway',
            'Clear cohesive signposting and steady pronunciation',
          ],
          modelAnswer:
            'The three students discussed balancing online and in-person biology lab preparation. First, Maya proposed shifting safety briefings online to save bench time. Next, Liam agreed videos help, yet stressed that microscope troubleshooting requires hands-on guidance. Finally, Nadia synthesized both points, recommending virtual theory prep so physical lab hours focus entirely on practical experiments.',
          examinerNotes: ['Use speaker names or clean attributions ("The first speaker argued...", "Another student cautioned...").'],
        },
      },
      {
        id: 'pte_sw_respond_situation',
        trackId: 'pte_academic',
        stageId: 'intensive',
        section: 'speaking_writing',
        taskTypeLabel: 'Speaking & Writing · Respond to a Situation',
        title: 'Resolving a Double-Booked Project Presentation Room',
        officialTimingNote: 'Prompt <=60w · 10s prep + 40s spoken response',
        timedSeconds: 40,
        prepSeconds: 10,
        difficultyNote: 'Appropriate Register & Actionable Spoken Reply',
        foundationGrammarTopicIds: ['en_gram_m14_t02', 'en_gram_m15_t05'],
        foundationSkillArea: 'speaking',
        instructions:
          'Read the brief scenario (under 60 words), use 10 seconds to organize polite tone + clear solution, and speak directly to the person for up to 40 seconds.',
        passageTitle: 'Scenario Prompt',
        passageParagraphs: [
          'Your university project team booked Study Room 204 for a rehearsal at 2:00 PM. When you arrive, another student group is already setting up inside and says they have the same room confirmed. Speak to the student leading the other group to resolve the mix-up politely.',
        ],
        productivePrompt: {
          mode: 'speaking',
          promptText:
            'Speak directly to the student leading the other group to verify bookings politely and propose a practical solution.',
          targetPhraseToSpeak:
            'Excuse me, hi—our team seems to have Room 204 reserved for 2:00 PM too, so could we compare our booking confirmations and check if an adjacent room is free?',
          rubricCriteria: [
            'Appropriate polite, collaborative tone for peer context',
            'Directly addresses the double-booking conflict',
            'Proposes clear verification + practical next step within 40 seconds',
          ],
          modelAnswer:
            'Hi there, sorry to interrupt while you’re setting up! It looks like we may have a booking overlap because our confirmation also shows Room 204 at 2:00 PM. Could we quickly compare timestamps on our emails? If the system double-booked us, let’s check the front desk for an empty seminar room—or if your slot finishes early, we can gladly wait outside for ten minutes.',
          examinerNotes: ['Speak directly in first/second person ("Hi, could we...")—never narrate in third person!'],
        },
      },
      {
        id: 'pte_sw_swt_essay',
        trackId: 'pte_academic',
        stageId: 'intensive',
        section: 'speaking_writing',
        taskTypeLabel: 'Speaking & Writing · Summarize Written Text (1 Sentence, 5–75w)',
        title: 'Urban Cool Roofs & Summer Electricity Peaks',
        officialTimingNote: '10 min · Strict Rule: ONE single sentence, 5–75 words',
        timedSeconds: 600,
        difficultyNote: 'Precision Sentence Compression',
        foundationGrammarTopicIds: ['en_gram_m11_t15', 'en_gram_m18_t07', 'en_gram_m20_t08'],
        foundationSkillArea: 'writing',
        instructions:
          'Read the passage and write a summary in ONE complete sentence between 5 and 75 words (ending with a single period!).',
        passageTitle: 'Cool Roof Coatings in High-Density Cities',
        passageParagraphs: [
          'Dark asphalt rooftops absorb intense summer sunlight, raising top-floor indoor temperatures and forcing air conditioners to run continuously during late afternoons. Reflective white elastomeric coatings bounce up to 80% of solar radiation back into the sky, cutting peak afternoon cooling demand by roughly 18% in retrofitted municipal schools while extending roof membrane lifespan. However, building engineers note that cool roofs save less energy in cold northern regions where dark roofs modestly aid winter passive warming.',
        ],
        productivePrompt: {
          mode: 'writing',
          promptText: 'Summarize the passage in ONE single sentence between 5 and 75 words.',
          minWords: 5,
          maxWords: 75,
          rubricCriteria: [
            'Form: strictly ONE sentence (single final period) between 5 and 75 words',
            'Content: captures benefits (solar reflection, 18% peak AC drop, lifespan) + winter climate caveat',
            'Grammar & Vocabulary accuracy',
          ],
          modelAnswer:
            'Although dark roofs can assist passive winter warmth in cold northern regions, reflective cool-roof coatings bounce away intense sunlight to reduce peak summer cooling demand, lower top-floor heat, and extend roof lifespans in hot cities.',
          examinerNotes: ['Warning: Writing two sentences or exceeding 75 words violates PTE Summarize Written Text form rules!'],
        },
      },
      {
        id: 'pte_sw_essay',
        trackId: 'pte_academic',
        stageId: 'intensive',
        section: 'speaking_writing',
        taskTypeLabel: 'Speaking & Writing · Write Essay (200–300 Words)',
        title: 'Remote Work vs On-Site Mentorship for Early-Career Staff',
        officialTimingNote: '20 min · Strict Word Target: 200–300 words',
        timedSeconds: 1200,
        difficultyNote: 'Concise Argument Essay Inside Strict Word Limits',
        foundationGrammarTopicIds: ['en_gram_m11_t11', 'en_gram_m20_t12', 'en_gram_m19_t07'],
        foundationSkillArea: 'writing',
        instructions:
          'Plan and write an academic essay strictly between 200 and 300 words addressing the prompt cleanly.',
        productivePrompt: {
          mode: 'writing',
          promptText:
            'Full-time remote work reduces commuting stress, yet some employers argue early-career employees learn slower outside physical offices. Discuss the extent to which you agree and support your view. (200–300 words)',
          minWords: 200,
          maxWords: 300,
          rubricCriteria: [
            'Word count strictly within 200–300 words',
            'Clear structure, formal vocabulary, and balanced reasoning',
            'Zero major spelling/punctuation slips',
          ],
          modelAnswer:
            'Flexible remote work has reshaped modern careers by eliminating exhausting commutes and giving staff deeper quiet time. Nevertheless, I partly agree that fully remote setups can slow early-career development unless managers build structured mentorship habits.\n\nOn one hand, working from home offers undeniable advantages for focus and work-life balance. Junior analysts often complete independent coding or writing tasks more calmly without constant open-office noise, while regional companies gain access to skilled graduates regardless of high urban housing costs.\n\nOn the other hand, newcomers learn vital unwritten habits informally when sharing physical spaces. Overhearing how senior colleagues handle tense client calls, asking quick two-minute clarifying questions across a desk, and building casual rapport rarely happen naturally on scheduled video calendars. When entry-level employees remain isolated behind screens, minor misunderstandings linger longer and confidence grows slowly.\n\nIn conclusion, hybrid arrangements deliver the clearest balance. Allowing two remote deep-work days alongside two or three collaborative in-office days preserves commuting relief while protecting essential hands-on mentorship.',
          examinerNotes: ['Stay cleanly inside 200–300 words—240–270 words is the safest sweet spot.'],
        },
      },
      {
        id: 'pte_read_01',
        trackId: 'pte_academic',
        stageId: 'intensive',
        section: 'reading',
        taskTypeLabel: 'Part 2 Reading · R&W Fill in Blanks, MC Multi (Neg Marking) & Reorder Paragraphs',
        title: 'Integrated Reading Practice Set',
        officialTimingNote: 'Recommended 8 min across 3 official task types',
        timedSeconds: 480,
        difficultyNote: 'Negative Marking & Paragraph Cohesion Practice',
        foundationGrammarTopicIds: ['en_gram_m20_t05', 'en_gram_m18_t05'],
        foundationSkillArea: 'reading',
        instructions:
          'Complete all three PTE Reading formats below. Notice that Multiple-Choice Multiple Answers applies -1 penalty per wrong selection (floored at 0)!',
        passageTitle: 'Urban Canopy & Cooling Corridors',
        passageParagraphs: [
          'Cities replacing wide shaded avenues with dark concrete often experience heat-island spikes up to 5°C warmer than nearby rural valleys. Carefully selecting drought-tolerant street trees alongside permeable soil trenches creates continuous cooling corridors that shield pedestrians and lower daytime pavement heat.',
        ],
        questions: [
          {
            id: 'pte_read_01_rwfib',
            questionType: 'dropdown_fill_blanks',
            prompt: 'Reading & Writing Fill in the Blanks — choose the best academic word for each blank:',
            blanks: [
              {
                blankId: 'b1',
                label: 'Cities must (1) _____ shaded tree belts thoughtfully',
                options: ['establish', 'forbid', 'neglect', 'borrow'],
                correctAnswer: 'establish',
              },
              {
                blankId: 'b2',
                label: 'so tree roots receive (2) _____ water beneath pavements.',
                options: ['sufficient', 'careless', 'absent', 'strict'],
                correctAnswer: 'sufficient',
              },
            ],
            explanation: '"Establish" collocates with shaded belts/corridors, and "sufficient" fits adequate water supply.',
          },
          {
            id: 'pte_read_01_mcm',
            questionType: 'multiple_choice_multi',
            negativeMarking: true,
            prompt: 'MC Multiple Answers (NEGATIVE MARKING applies): Based on the text, which TWO effects result from shaded avenues & permeable trenches?',
            options: [
              'Pedestrians receive direct shade protection',
              'Rural valleys freeze overnight',
              'Daytime pavement heat decreases',
              'Concrete absorbs more heat',
            ],
            correctAnswers: ['Pedestrians receive direct shade protection', 'Daytime pavement heat decreases'],
            explanation: 'Both shading pedestrians and lowering daytime pavement heat are explicitly stated; wrong guesses deduct 1 point!',
          },
          {
            id: 'pte_read_01_reorder',
            questionType: 'reorder_paragraphs',
            prompt: 'Reorder Paragraphs (click arrows to move sentences into logical Top-to-Bottom sequence):',
            items: [
              'As a result, many municipal transit planners now test electric mini-shuttles on quiet residential loops.',
              'Conventional forty-seat buses often run nearly empty along narrow suburban side streets at midday.',
              'These compact shuttles lower fuel waste while arriving more frequently at senior centers and clinics.',
            ],
            correctAnswers: [
              'Conventional forty-seat buses often run nearly empty along narrow suburban side streets at midday.',
              'As a result, many municipal transit planners now test electric mini-shuttles on quiet residential loops.',
              'These compact shuttles lower fuel waste while arriving more frequently at senior centers and clinics.',
            ],
            explanation: 'Logical order: Problem (empty large buses) → "As a result" action (mini-shuttles) → Benefit ("These compact shuttles...").',
          },
        ],
      },
      {
        id: 'pte_read_02',
        trackId: 'pte_academic',
        stageId: 'foundations',
        section: 'reading',
        taskTypeLabel: 'Part 2 Reading · Reading Fill in the Blanks & MC Single Answer',
        title: 'Museum Humidity Conservation & Single-Choice Comprehension',
        officialTimingNote: 'Recommended 5 min · Reading FIB + MC Single Answer',
        timedSeconds: 300,
        difficultyNote: 'Grammar Context Clues & Inference',
        foundationGrammarTopicIds: ['en_gram_m08_t06', 'en_gram_m13_t07', 'en_gram_m20_t05'],
        foundationSkillArea: 'reading',
        instructions:
          'Match the correct word-bank vocabulary into the museum passage blanks and answer the Single-Choice comprehension question.',
        passageTitle: 'Climate-Controlled Archive Vaults',
        passageParagraphs: [
          'Parchment manuscripts warp rapidly when exhibition halls fluctuate from dry winter heating to humid summer afternoons. Modern museum vaults stabilize relative humidity inside sealed display cases using silica-gel cassettes rather than cooling entire historic stone galleries.',
        ],
        questions: [
          {
            id: 'pte_read_02_rfib',
            questionType: 'dropdown_fill_blanks',
            prompt: 'Reading Fill in the Blanks — complete each blank with the word that fits grammar and meaning:',
            blanks: [
              {
                blankId: 'rf1',
                label: 'Curators regularly (1) _____ moisture sensors inside delicate glass frames',
                options: ['monitor', 'delay', 'borrow', 'ignore'],
                correctAnswer: 'monitor',
              },
              {
                blankId: 'rf2',
                label: 'to prevent fragile ink from (2) _____ over decades.',
                options: ['fading', 'multiplying', 'driving', 'spending'],
                correctAnswer: 'fading',
              },
            ],
            explanation: 'Collocation check: curators "monitor" sensors, and ink suffers from "fading" after the preposition "from".',
          },
          {
            id: 'pte_read_02_mcs',
            questionType: 'multiple_choice',
            prompt: 'MC Single Answer: Why do museums place silica-gel cassettes inside sealed display cases?',
            options: [
              'To illuminate old parchment manuscripts more brightly',
              'To keep relative humidity steady locally without cooling whole stone halls',
              'To increase winter heating bills across corridors',
              'To dry ink immediately after exhibition closure',
            ],
            correctAnswer: 'To keep relative humidity steady locally without cooling whole stone halls',
            explanation: 'Paragraph 1 states silica-gel cassettes stabilize humidity locally rather than cooling entire historic galleries.',
          },
        ],
      },
      {
        id: 'pte_list_01',
        trackId: 'pte_academic',
        stageId: 'intensive',
        section: 'listening',
        taskTypeLabel: 'Part 3 Listening · Summarize Spoken Text, Listening FIB, HIW & Dictation',
        title: 'Ocean Microplastics Filter Lecture & Objective Audio Checks',
        officialTimingNote: 'Audio script + Listening FIB + neg-marking HIW + WFD + 50–70w SST',
        timedSeconds: 600,
        difficultyNote: 'Listening + Spelling + Summary Integration',
        foundationGrammarTopicIds: ['en_gram_m13_t02', 'en_gram_m20_t11'],
        foundationSkillArea: 'listening',
        instructions:
          'Play the lecture preview, complete Listening Fill in the Blanks, click ONLY changed words in Highlight Incorrect Words (NEGATIVE MARKING), type Write from Dictation, and practice 50–70w Summarize Spoken Text.',
        audioScript: {
          contextLabel: 'Browser Speech Synthesis Preview · Marine Engineering Lecture Excerpt',
          speakers: [
            {
              speaker: 'Lecturer',
              text: 'Harbor clean-up buoys capture floating debris rapidly, yet tiny textile fibers often slip straight through coarse metal nets. Newer dual-stage coastal screens slow water inflow slightly before guiding fine particles into removable sand cartridges.',
            },
          ],
        },
        questions: [
          {
            id: 'pte_list_01_fib',
            questionType: 'fill_in_blank',
            prompt: 'Listening Fill in the Blanks: Type the missing singular noun heard before "nets" in sentence 1: "through coarse _____ nets."',
            correctAnswer: 'metal',
            acceptableAnswers: ['metal'],
            explanation: 'The lecturer says "straight through coarse metal nets." Watch exact spelling.',
          },
          {
            id: 'pte_list_01_hiw',
            questionType: 'highlight_incorrect_words',
            negativeMarking: true,
            prompt:
              'Highlight Incorrect Words (NEGATIVE MARKING): Compare the transcript sentence below against what the Lecturer actually said above, and click the TWO words that were changed!',
            items: [
              'Harbor',
              'clean-up',
              'buoys',
              'capture',
              'heavy',
              'debris',
              'rapidly,',
              'yet',
              'tiny',
              'textile',
              'fibers',
              'often',
              'slip',
              'straight',
              'through',
              'wide',
              'metal',
              'nets.',
            ],
            correctAnswers: ['heavy', 'wide'],
            explanation: 'The speaker said "FLOATING debris" (not "heavy") and "COARSE metal nets" (not "wide"). Wrong clicks deduct 1 point!',
          },
          {
            id: 'pte_list_01_wfd',
            questionType: 'write_from_dictation',
            prompt:
              'Write from Dictation: Replay the second sentence carefully and type it word-for-word (spelling and plural -s matter!).',
            correctAnswer:
              'Newer dual-stage coastal screens slow water inflow slightly before guiding fine particles into removable sand cartridges.',
            acceptableAnswers: [
              'newer dual-stage coastal screens slow water inflow slightly before guiding fine particles into removable sand cartridges',
              'newer dual stage coastal screens slow water inflow slightly before guiding fine particles into removable sand cartridges',
            ],
            explanation: 'Check plural nouns (screens, particles, cartridges) and exact spelling of "slightly" and "removable".',
          },
        ],
        productivePrompt: {
          mode: 'writing',
          promptText: 'Summarize Spoken Text: Write a 50–70 word summary of the marine engineering lecture excerpt.',
          minWords: 50,
          maxWords: 70,
          rubricCriteria: [
            'Form strictly between 50 and 70 words',
            'Captures core problem (coarse nets miss fibers) + dual-stage cartridge solution',
            'Accurate grammar and spelling',
          ],
          modelAnswer:
            'The speaker explains that standard harbor clean-up buoys collect large floating waste effectively, yet allow microscopic textile fibers to escape through coarse metal nets. To resolve this limitation, newer dual-stage coastal screens gently reduce water inflow speed and direct fine particles into removable sand cartridges for cleaner filtration without damaging harbor flow.',
          examinerNotes: ['Always verify 50–70 words strictly—staying near 58–64 words avoids length penalties.'],
        },
      },
      {
        id: 'pte_mock_01',
        trackId: 'pte_academic',
        stageId: 'mock_exam',
        isMockExam: true,
        section: 'speaking_writing',
        taskTypeLabel: 'Stage 5 · Integrated Mock Examination (Practice Set)',
        title: 'PTE Academic Mini-Mock: Reading, Neg-Marking Listening & SWT (5–75w)',
        officialTimingNote: 'Timed 15 min integrated mock · Unofficial readiness check',
        timedSeconds: 900,
        difficultyNote: 'Integrated Cross-Skill Simulation (Not Official Score)',
        foundationGrammarTopicIds: ['en_gram_m11_t15', 'en_gram_m20_t08', 'en_gram_m18_t06'],
        foundationSkillArea: 'writing',
        instructions:
          'Complete the integrated Listening Dictation + Reading FIB checks, then compress the passage below into ONE grammatical Summarize Written Text sentence (5–75 words).',
        audioScript: {
          contextLabel: 'Browser Speech Synthesis Preview · Mini-Mock Write from Dictation',
          speakers: [
            {
              speaker: 'Lecturer',
              text: 'Digital archives preserve fragile regional newspapers before brittle paper pages crumble.',
            },
          ],
        },
        passageTitle: 'Mock SWT Passage: Vertical Hydroponic Farms in Empty Warehouses',
        passageParagraphs: [
          'Converting vacant urban warehouses into stacked vertical hydroponic racks lets leafy greens grow year-round within kilometers of neighborhood grocers while recirculating up to 90% of irrigation water. However, artificial grow lighting consumes significant electricity, meaning commercial viability improves sharply wherever facilities pair LEDs with rooftop solar arrays or off-peak clean power.',
        ],
        questions: [
          {
            id: 'pte_mock_q1',
            questionType: 'dropdown_fill_blanks',
            prompt: 'Reading Mock Item: Choose the accurate academic linker:',
            blanks: [
              {
                blankId: 'm1',
                label: 'LED fixtures consume heavy power; (1) _____, pairing them with rooftop solar cuts operating costs.',
                options: ['therefore', 'although', 'unless', 'during'],
                correctAnswer: 'therefore',
              },
            ],
            explanation: '"Therefore" links cause (heavy power cost) to logical solution.',
          },
          {
            id: 'pte_mock_q2',
            questionType: 'write_from_dictation',
            prompt: 'Listening Mock Item (Write from Dictation): Type the exact 11-word sentence spoken above:',
            correctAnswer: 'Digital archives preserve fragile regional newspapers before brittle paper pages crumble.',
            acceptableAnswers: ['digital archives preserve fragile regional newspapers before brittle paper pages crumble'],
            explanation: 'Verify plural endings on "archives", "newspapers", and "pages".',
          },
        ],
        productivePrompt: {
          mode: 'writing',
          promptText: 'Mock Summarize Written Text: Summarize the Vertical Hydroponic Farms passage in ONE single sentence (5–75 words).',
          minWords: 5,
          maxWords: 75,
          rubricCriteria: [
            'Form: ONE single sentence (1 period only) between 5 and 75 words',
            'Captures benefits (year-round local greens, 90% water savings) + energy cost caveat & solar solution',
            'Clean clause combining (e.g., "Although..., ...")',
          ],
          modelAnswer:
            'Although stacked vertical hydroponic warehouse farms consume heavy lighting electricity unless paired with solar or clean off-peak power, they sustainably grow local leafy greens year-round while recirculating up to ninety percent of irrigation water.',
          examinerNotes: ['Verify sentence count = 1 and word count strictly inside 5–75 words before submitting.'],
        },
      },
    ],
  },
};

export interface GradedExamQuestionResult {
  questionId: string;
  isCorrect: boolean;
  earnedPoints: number;
  maxPoints: number;
  userAnswerSummary: string;
  correctAnswerSummary: string;
  explanation: string;
}

function normalizeAnswerText(val: string): string {
  return val
    .trim()
    .toLowerCase()
    .replace(/[.,!?;:'"()]/g, '')
    .replace(/\s+/g, ' ');
}

export function gradeExamObjectiveQuestion(
  q: ExamObjectiveQuestion,
  userResponse: unknown
): GradedExamQuestionResult {
  if (q.questionType === 'dropdown_fill_blanks' && q.blanks) {
    const map = (userResponse && typeof userResponse === 'object' ? userResponse : {}) as Record<string, string>;
    let earned = 0;
    for (const blank of q.blanks) {
      const picked = normalizeAnswerText(String(map[blank.blankId] || ''));
      const expected = normalizeAnswerText(blank.correctAnswer);
      const alts = (blank.acceptableAnswers || []).map(normalizeAnswerText);
      if (picked && (picked === expected || alts.includes(picked))) {
        earned += 1;
      }
    }
    const maxPoints = q.blanks.length;
    return {
      questionId: q.id,
      isCorrect: earned === maxPoints,
      earnedPoints: earned,
      maxPoints,
      userAnswerSummary: q.blanks.map(b => `${b.blankId}: ${map[b.blankId] || '—'}`).join(', '),
      correctAnswerSummary: q.blanks.map(b => `${b.blankId}: ${b.correctAnswer}`).join(', '),
      explanation: q.explanation,
    };
  }

  if (
    (q.questionType === 'multiple_choice_multi' || q.questionType === 'highlight_incorrect_words') &&
    Array.isArray(q.correctAnswers)
  ) {
    const selected = Array.isArray(userResponse)
      ? Array.from(new Set(userResponse.map(v => String(v))))
      : [];
    const expectedSet = new Set(q.correctAnswers);
    let hits = 0;
    let misses = 0;
    for (const item of selected) {
      if (expectedSet.has(item)) hits += 1;
      else misses += 1;
    }
    const rawScore = q.negativeMarking ? Math.max(0, hits - misses) : hits;
    const maxPoints = q.correctAnswers.length;
    return {
      questionId: q.id,
      isCorrect: hits === maxPoints && misses === 0,
      earnedPoints: rawScore,
      maxPoints,
      userAnswerSummary: selected.length > 0 ? selected.join(', ') : 'None selected',
      correctAnswerSummary: q.correctAnswers.join(', '),
      explanation: q.explanation,
    };
  }

  if (q.questionType === 'reorder_paragraphs' && Array.isArray(q.correctAnswers)) {
    const ordered = Array.isArray(userResponse) ? userResponse.map(v => String(v)) : q.items || [];
    // Adjacent pair scoring (official PTE Reorder Paragraphs style: N-1 adjacent pairs)
    const correctPairs = new Set<string>();
    for (let i = 0; i < q.correctAnswers.length - 1; i++) {
      correctPairs.add(`${q.correctAnswers[i]}||${q.correctAnswers[i + 1]}`);
    }
    let earnedPairs = 0;
    for (let i = 0; i < ordered.length - 1; i++) {
      if (correctPairs.has(`${ordered[i]}||${ordered[i + 1]}`)) {
        earnedPairs += 1;
      }
    }
    const maxPairs = Math.max(1, q.correctAnswers.length - 1);
    return {
      questionId: q.id,
      isCorrect: earnedPairs === maxPairs,
      earnedPoints: earnedPairs,
      maxPoints: maxPairs,
      userAnswerSummary: `${earnedPairs}/${maxPairs} adjacent pairs matched`,
      correctAnswerSummary: q.correctAnswers.map((s, idx) => `${idx + 1}. ${s}`).join(' '),
      explanation: q.explanation,
    };
  }

  const userStr = typeof userResponse === 'string' ? userResponse : '';
  const normUser = normalizeAnswerText(userStr);
  const normExpected = normalizeAnswerText(q.correctAnswer || '');
  const altList = (q.acceptableAnswers || []).map(normalizeAnswerText);
  const matched = Boolean(normUser && (normUser === normExpected || altList.includes(normUser)));

  return {
    questionId: q.id,
    isCorrect: matched,
    earnedPoints: matched ? 1 : 0,
    maxPoints: 1,
    userAnswerSummary: userStr.trim() || 'No answer entered',
    correctAnswerSummary: q.correctAnswer || '',
    explanation: q.explanation,
  };
}

export function scoreExamTaskQuestions(
  task: ExamPracticeTask,
  responses: Record<string, unknown>
): {
  results: GradedExamQuestionResult[];
  earnedPoints: number;
  maxPoints: number;
  accuracyPercent: number;
} {
  const qs = task.questions || [];
  const results = qs.map(q => gradeExamObjectiveQuestion(q, responses[q.id]));
  const earnedPoints = results.reduce((sum, r) => sum + r.earnedPoints, 0);
  const maxPoints = results.reduce((sum, r) => sum + r.maxPoints, 0);
  const accuracyPercent = maxPoints > 0 ? Math.round((earnedPoints / maxPoints) * 100) : 0;
  return { results, earnedPoints, maxPoints, accuracyPercent };
}

export function getExamTaskStageId(task: ExamPracticeTask): ExamStageId {
  if (task.stageId) return task.stageId;
  if (task.isDiagnostic) return 'orientation';
  if (task.isMockExam) return 'mock_exam';
  return 'intensive';
}

export interface ExamStageRoadmapStatus {
  stage: ExamStageDefinition;
  completedCount: number;
  totalCount: number;
  isCompleted: boolean;
  isLocked: false; // Strictly open access
  recommendedTimingLabel: string;
}

export interface ExamPrepTimelinePlan {
  trackId: ExamTrackId;
  timelineId: ExamPrepTimelineId;
  learnerLevel: AcademyCourseLevelId;
  pacingHeadline: string;
  levelGuidance: string;
  nextRecommendedStageId: ExamStageId;
  stages: ExamStageRoadmapStatus[];
}

export function computeExamPrepTimelinePlan(
  trackId: ExamTrackId,
  learnerLevel: AcademyCourseLevelId,
  timelineId: ExamPrepTimelineId,
  courseProgress: Record<string, AcademyProgressRecord>
): ExamPrepTimelinePlan {
  const track = EXAM_PREP_TRACKS[trackId];
  const timingMapByTimeline: Record<ExamPrepTimelineId, Record<ExamStageId, string>> = {
    intensive_2w: {
      orientation: 'Days 1–2',
      foundations: 'Days 3–5',
      techniques: 'Days 6–8',
      intensive: 'Days 9–12',
      mock_exam: 'Days 13–14',
    },
    standard_4w: {
      orientation: 'Days 1–3',
      foundations: 'Week 1–2',
      techniques: 'Week 2–3',
      intensive: 'Week 3–4',
      mock_exam: 'Final Week',
    },
    extended_8w: {
      orientation: 'Week 1',
      foundations: 'Weeks 2–4',
      techniques: 'Weeks 5–6',
      intensive: 'Weeks 6–7',
      mock_exam: 'Week 8',
    },
  };

  const levelGuidance =
    learnerLevel === 'Beginner'
      ? 'Start with Stage 1 Orientation and Stage 2 Skill Foundations alongside Grammar Modules 11–14 before rushing timed mocks.'
      : learnerLevel === 'Intermediate'
        ? 'Balance Stage 2–3 Strategy & Grammar refinements (passive voice, relative clauses, conditionals) with Stage 4 timed tasks.'
        : 'Prioritize Stage 3 Exam Trap Precision, strict Stage 4 time/word constraints, and Stage 5 Mock debriefing.';

  const pacingHeadline =
    timelineId === 'intensive_2w'
      ? `2-Week Sprint (${learnerLevel})`
      : timelineId === 'extended_8w'
        ? `8-Week Deep Build (${learnerLevel})`
        : `4-Week Balanced Plan (${learnerLevel})`;

  const examCourseId = buildExamCourseId(trackId);
  const stages: ExamStageRoadmapStatus[] = track.stages.map(stage => {
    const stageTasks = track.tasks.filter(t => getExamTaskStageId(t) === stage.id);
    const completedCount = stageTasks.filter(
      t =>
        courseProgress[`${examCourseId}_${t.id}`]?.status === 'completed' ||
        courseProgress[t.id]?.status === 'completed'
    ).length;
    const totalCount = stageTasks.length;
    return {
      stage,
      completedCount,
      totalCount,
      isCompleted: totalCount > 0 && completedCount >= totalCount,
      isLocked: false,
      recommendedTimingLabel: timingMapByTimeline[timelineId][stage.id],
    };
  });

  const firstIncomplete = stages.find(s => !s.isCompleted);
  const nextRecommendedStageId = firstIncomplete ? firstIncomplete.stage.id : 'mock_exam';

  return {
    trackId,
    timelineId,
    learnerLevel,
    pacingHeadline,
    levelGuidance,
    nextRecommendedStageId,
    stages,
  };
}

export interface GeneralEnglishExamBridgeResult {
  hasDetectedGaps: boolean;
  summaryLine: string;
  preTaskRecommendations: ExamPrepBridgeRecommendation[];
  postTaskRecommendations: ExamPrepBridgeRecommendation[];
}

function buildGrammarRec(
  topicId: string,
  reason: string,
  sourceSignal: string
): ExamPrepBridgeRecommendation | null {
  const found = findGrammarTopicById(topicId);
  if (!found) return null;
  return {
    id: `ge_rec_${topicId}`,
    title: `${found.topic.title} (${found.module.shortTitle})`,
    reason,
    sourceSignal,
    actionLabel: 'Open Grammar Lesson',
    destination: 'grammar',
    topicId,
  };
}

export function buildGeneralEnglishExamBridge(params: {
  trackId: ExamTrackId;
  activeTask?: ExamPracticeTask | null;
  lastSubmittedTask?: ExamPracticeTask | null;
  lastSubmittedScorePercent?: number | null;
  courseProgress?: Record<string, AcademyProgressRecord>;
  testAttempts?: TestAttemptRecord[];
  writingEvaluations?: WritingEvaluationRecord[];
  vocabulary?: UserVocabularyItem[];
  adaptiveSnapshot?: AdaptiveLearningSnapshot | null;
}): GeneralEnglishExamBridgeResult {
  const {
    trackId,
    activeTask,
    lastSubmittedTask,
    lastSubmittedScorePercent,
    courseProgress = {},
    testAttempts = [],
    writingEvaluations = [],
    vocabulary = [],
    adaptiveSnapshot = null,
  } = params;

  const isGrammarTopicCompleted = (topicId: string): boolean =>
    courseProgress[`academy_en_grammar_${topicId}`]?.status === 'completed' ||
    courseProgress[topicId]?.status === 'completed';

  const preTaskRecommendations: ExamPrepBridgeRecommendation[] = [];
  const seenIds = new Set<string>();
  const pushPre = (rec: ExamPrepBridgeRecommendation | null) => {
    if (!rec || seenIds.has(rec.id)) return;
    seenIds.add(rec.id);
    preTaskRecommendations.push(rec);
  };

  // 1. Real weak topics from Adaptive Snapshot (never fabricate if none exist)
  const weakTopics = adaptiveSnapshot?.weakTopics || [];
  let realSignalCount = 0;
  for (const weak of weakTopics.slice(0, 3)) {
    realSignalCount += 1;
    const topicLower = `${weak.topicTitle || ''} ${weak.topicId || ''}`.toLowerCase();
    if (topicLower.includes('tense') || topicLower.includes('present') || topicLower.includes('past')) {
      pushPre(
        buildGrammarRec(
          'en_gram_m12_t03',
          `Strengthen tense control for ${trackId === 'ielts_general' ? 'GT Writing & Speaking' : 'Academic writing & data comparisons'}.`,
          `GE weakness detected: ${weak.topicTitle}`
        )
      );
    } else if (topicLower.includes('article') || topicLower.includes('determiner')) {
      pushPre(
        buildGrammarRec(
          'en_gram_m13_t13',
          'Tighten a/an/the accuracy to avoid countable/uncountable slips in Essays & SWT.',
          `GE weakness detected: ${weak.topicTitle}`
        )
      );
    } else if (topicLower.includes('passive') || topicLower.includes('voice')) {
      pushPre(
        buildGrammarRec(
          'en_gram_m16_t06',
          'Apply formal passive vs active control cleanly in Academic summaries.',
          `GE weakness detected: ${weak.topicTitle}`
        )
      );
    } else if (topicLower.includes('conditional')) {
      pushPre(
        buildGrammarRec(
          'en_gram_m19_t04',
          'Use hypothetical conditionals naturally in IELTS Speaking Part 3 & Essays.',
          `GE weakness detected: ${weak.topicTitle}`
        )
      );
    } else if (topicLower.includes('clause') || topicLower.includes('sentence') || topicLower.includes('comma')) {
      pushPre(
        buildGrammarRec(
          'en_gram_m11_t13',
          'Prevent comma splices and build complex clauses for Essay coherence.',
          `GE weakness detected: ${weak.topicTitle}`
        )
      );
    } else if (weak.topicId && findGrammarTopicById(weak.topicId)) {
      pushPre(
        buildGrammarRec(
          weak.topicId,
          `Revise "${weak.topicTitle}" (${weak.accuracyPercent}% accuracy) to strengthen General English accuracy.`,
          `GE weakness detected: ${weak.topicTitle}`
        )
      );
    }
  }

  // 2. Real low General English quiz attempts (< 70%)
  const lowGeAttempts = testAttempts.filter(
    a =>
      a.skillArea !== 'exam_prep' &&
      !a.examTrackId &&
      typeof a.score === 'number' &&
      a.score < 70
  );
  if (lowGeAttempts.length > 0) {
    realSignalCount += 1;
    const latestLow = lowGeAttempts[0];
    pushPre({
      id: 'ge_rec_drill_low_quiz',
      title: `Practice Drill (${latestLow.topicTitle || latestLow.lessonId || 'General English'})`,
      reason: `Recent General English check scored ${latestLow.score}%—a focused interactive drill will sharpen accuracy before timed exam pressure.`,
      sourceSignal: `Recent quiz (${latestLow.score}%)`,
      actionLabel: 'Open Drill Studio',
      destination: 'drill_studio',
    });
  }

  // 3. Real General English writing evaluations below 70 score
  const recentLowWriting = writingEvaluations.find(
    w => !w.examTrackId && typeof w.score === 'number' && w.score < 70
  );
  if (recentLowWriting) {
    realSignalCount += 1;
    pushPre(
      buildGrammarRec(
        'en_gram_m20_t12',
        'Review sentence synthesis, transitions, and proofreading checks before attempting exam writing tasks.',
        `Writing evaluation (${recentLowWriting.score}/100)`
      )
    );
  }

  // 4. Real due vocabulary flashcards
  const now = Date.now();
  const dueCount = vocabulary.filter(v => {
    if (v.status === 'mastered') return false;
    const rawNext = v.nextReviewAt;
    const nextMs =
      typeof rawNext?.toMillis === 'function'
        ? rawNext.toMillis()
        : typeof rawNext === 'number'
        ? rawNext
        : typeof rawNext === 'string'
        ? Date.parse(rawNext)
        : 0;
    return !nextMs || nextMs <= now;
  }).length;
  if (dueCount >= 3) {
    realSignalCount += 1;
    pushPre({
      id: 'ge_rec_vocab_due',
      title: `Vocabulary Revision (${dueCount} words due)`,
      reason: 'Reinforcing academic and collocation vocabulary directly lifts Reading Fill-in-the-Blanks and Lexical Resource.',
      sourceSignal: `${dueCount} due cards in your notebook`,
      actionLabel: 'Review Vocabulary',
      destination: 'vocabulary',
    });
  }

  // 5. Optional active task foundation preview (only added to bridge recommendations when real signals exist, so empty states never contradict themselves)
  if (realSignalCount > 0 && activeTask?.foundationGrammarTopicIds?.length) {
    const primaryTopicId =
      activeTask.foundationGrammarTopicIds.find(id => !isGrammarTopicCompleted(id)) ||
      activeTask.foundationGrammarTopicIds[0];
    pushPre(
      buildGrammarRec(
        primaryTopicId,
        `Relevant General English grammar support for "${activeTask.title}".`,
        isGrammarTopicCompleted(primaryTopicId)
          ? 'Completed in Academy — quick refresher available'
          : 'Linked Academy foundation topic'
      )
    );
  }

  // 6. Post-task remedial recommendations after an actual low exam attempt (< 75%)
  const postTaskRecommendations: ExamPrepBridgeRecommendation[] = [];
  if (
    lastSubmittedTask &&
    typeof lastSubmittedScorePercent === 'number' &&
    lastSubmittedScorePercent < 75
  ) {
    const postSeen = new Set<string>();
    for (const topicId of lastSubmittedTask.foundationGrammarTopicIds || []) {
      const rec = buildGrammarRec(
        topicId,
        `Your last check on "${lastSubmittedTask.title}" scored ${lastSubmittedScorePercent}%. Reviewing this grammar unit will reinforce what missed items tested.`,
        `Post-task follow-up (${lastSubmittedScorePercent}%)`
      );
      if (rec && !postSeen.has(rec.id)) {
        postSeen.add(rec.id);
        postTaskRecommendations.push(rec);
      }
    }
    if (lastSubmittedTask.section === 'writing' || lastSubmittedTask.productivePrompt?.mode === 'writing') {
      postTaskRecommendations.push({
        id: `ge_post_writing_${lastSubmittedTask.id}`,
        title: 'General English Writing Evaluator Practice',
        reason: 'Draft a short structured paragraph in Writing Practice for deeper sentence-by-sentence feedback.',
        sourceSignal: `Post-task score: ${lastSubmittedScorePercent}%`,
        actionLabel: 'Open Writing Evaluator',
        destination: 'writing_evaluator',
      });
    } else if (lastSubmittedTask.foundationSkillArea) {
      const area: AcademySkillArea = lastSubmittedTask.foundationSkillArea;
      postTaskRecommendations.push({
        id: `ge_post_skill_${area}`,
        title: `General English ${area.charAt(0).toUpperCase() + area.slice(1)} Skills`,
        reason: `Practice untimed core ${area} comprehension before retrying "${lastSubmittedTask.title}".`,
        sourceSignal: `Post-task follow-up (${lastSubmittedScorePercent}%)`,
        actionLabel: `Open ${area.charAt(0).toUpperCase() + area.slice(1)} Module`,
        destination: 'skill',
        skillArea: area,
      });
    }
  }

  const hasDetectedGaps = realSignalCount > 0 || postTaskRecommendations.length > 0;
  const summaryLine = hasDetectedGaps
    ? `Found ${realSignalCount > 0 ? `${realSignalCount} active General English focus signal(s)` : 'targeted post-task follow-ups'} linking Academy lessons directly to this ${EXAM_PREP_TRACKS[trackId].shortTitle} track.`
    : 'No General English deficits detected yet. Personalized recommendations aren’t generated until completed quizzes or tasks record specific mistakes.';

  return {
    hasDetectedGaps,
    summaryLine,
    preTaskRecommendations: preTaskRecommendations.slice(0, 4),
    postTaskRecommendations: postTaskRecommendations.slice(0, 4),
  };
}

