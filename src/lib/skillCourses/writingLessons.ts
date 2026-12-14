import {
  AcademyCourseLevelId,
  AcademySkillLessonContent,
  LessonExampleSentenceItem,
  LessonInteractiveExerciseSpec,
  LessonMistakeItem,
  LessonQuizQuestionSpec,
  SkillCourseLevelContent,
  SkillVocabularyHighlight,
  ThirtyDayWritingActivityType,
} from '../../types/englishAcademy';

interface WritingTopicSpec {
  topicId: string;
  title: string;
  introduction: string;
  objectives: string[];
  relatedGrammarTopicIds: string[];
  keyVocabulary: SkillVocabularyHighlight[];
  levels: Record<
    AcademyCourseLevelId,
    {
      focus: string;
      explanation: string;
      keyStrategies: string[];
      usefulExpressions: Array<{ expression: string; meaning: string; example: string }>;
      examples: LessonExampleSentenceItem[];
      writingTitle: string;
      activityType: ThirtyDayWritingActivityType;
      writingInstruction: string;
      structureGuide: string[];
      checklist: string[];
      modelAnswer: string;
      improvementNotes: string[];
      guidedInstruction: string;
      guidedPrompt: string;
      guidedModel: string;
      commonMistakes: LessonMistakeItem[];
    }
  >;
  exercises: LessonInteractiveExerciseSpec[];
  quiz: LessonQuizQuestionSpec[];
  summary: string;
}

function buildWritingLesson(spec: WritingTopicSpec): AcademySkillLessonContent {
  const buildLevel = (level: AcademyCourseLevelId): SkillCourseLevelContent => {
    const l = spec.levels[level];
    return {
      level,
      cefrReference: level === 'Beginner' ? 'A1-A2' : level === 'Intermediate' ? 'B1-B2' : 'C1-C2',
      focus: l.focus,
      explanation: l.explanation,
      keyStrategies: l.keyStrategies,
      usefulExpressions: l.usefulExpressions,
      examples: l.examples,
      writingTask: {
        title: l.writingTitle,
        activityType: l.activityType,
        instruction: l.writingInstruction,
        structureGuide: l.structureGuide,
        checklist: l.checklist,
        modelAnswer: l.modelAnswer,
        improvementNotes: l.improvementNotes,
      },
      guidedPractice: [
        {
          id: `${spec.topicId}_${level.toLowerCase()}_gp1`,
          instruction: l.guidedInstruction,
          prompt: l.guidedPrompt,
          modelAnswer: l.guidedModel,
        },
      ],
      commonMistakes: l.commonMistakes,
    };
  };

  return {
    topicId: spec.topicId,
    skillArea: 'writing',
    title: spec.title,
    objectives: spec.objectives,
    introduction: spec.introduction,
    keyVocabulary: spec.keyVocabulary,
    levelVariants: {
      Beginner: buildLevel('Beginner'),
      Intermediate: buildLevel('Intermediate'),
      Advanced: buildLevel('Advanced'),
    },
    interactiveExercises: spec.exercises,
    quiz: spec.quiz,
    relatedGrammarTopicIds: spec.relatedGrammarTopicIds,
    summary: spec.summary,
  };
}

const WRITING_SPECS: WritingTopicSpec[] = [
  {
    topicId: 'en_writing_t01',
    title: 'Writing clear basic sentences',
    introduction: 'Every strong email, paragraph, or essay rests on accurate sentences. Getting Subject–Verb–Object order, capital letters, and end punctuation right builds instant confidence.',
    objectives: [
      'Build complete simple sentences with a clear subject and finite verb.',
      'Avoid sentence fragments and comma splices.',
      'Expand basic ideas cleanly with time or place phrases.',
    ],
    relatedGrammarTopicIds: ['en_gram_m01_t05', 'en_gram_m01_t07'],
    keyVocabulary: [
      { word: 'clause', partOfSpeech: 'noun', pronunciationGuide: '/klɔːz/', meaning: 'A group of words containing a subject and a verb.', example: 'Every complete sentence needs at least one independent clause.' },
      { word: 'punctuation', partOfSpeech: 'noun', pronunciationGuide: '/ˌpʌŋk.tʃuˈeɪ.ʃən/', meaning: 'Marks such as periods, commas, and question marks that clarify meaning.', example: 'End punctuation shows where one thought ends.' },
    ],
    levels: {
      Beginner: {
        focus: 'Subject + Verb + Object order, capitals, and periods.',
        explanation: 'A complete English sentence always names WHO/WHAT (Subject) and WHAT THEY DO/ARE (Verb). Start with a capital letter and finish with a period, question mark, or exclamation mark.',
        keyStrategies: ['Check every sentence for a real subject—English rarely drops "It" ("It is raining", not "Is raining").', 'Separate two complete ideas with a period or "and/but".'],
        usefulExpressions: [{ expression: 'Subject + Verb + Object + Place/Time', meaning: 'Reliable everyday sentence pattern.', example: 'Nadia drinks green tea at work every morning.' }],
        examples: [
          { english: 'My brother studies engineering in Leeds.', usageContext: 'Clean SVO sentence' },
          { english: 'It is sunny today, so we walk to the market.', usageContext: 'Two joined clauses' },
        ],
        writingTitle: 'Four Clear Routine Sentences',
        activityType: 'sentence',
        writingInstruction: 'Write 4 complete sentences describing your morning, work/study, and evening.',
        structureGuide: ['Sentence 1: Morning habit', 'Sentence 2: Location or commute', 'Sentence 3: Midday task', 'Sentence 4: Evening relaxation'],
        checklist: ['Every sentence begins with a capital letter.', 'Every sentence includes a subject and main verb.', 'No two full sentences are glued together with only a comma.'],
        modelAnswer: 'Every morning I wake up at seven o’clock. I eat toast and drink tea with my family. Then I take the bus to the city library. In the evening I review new English words for twenty minutes.',
        improvementNotes: ['Notice each sentence keeps Subject before Verb cleanly.', 'Time markers ("Every morning", "In the evening") add natural rhythm.'],
        guidedInstruction: 'Fix this broken fragment: "Because the bus was late today."',
        guidedPrompt: 'Add a main clause so it is complete.',
        guidedModel: 'I arrived ten minutes late because the bus was delayed in heavy traffic.',
        commonMistakes: [
          { incorrect: 'Is very cold outside today.', correct: 'It is very cold outside today.', why: 'Weather sentences always need dummy subject "It".' },
        ],
      },
      Intermediate: {
        focus: 'Eliminating run-ons, fixing comma splices, and expanding basic clauses naturally.',
        explanation: 'At B1–B2, combine short choppy sentences using coordinating conjunctions (for, and, nor, but, or, yet, so) or subordinators (although, because, while) without creating tangled run-ons.',
        keyStrategies: ['Fix a comma splice ("I studied hard, I passed") using a period, semicolon, or ", so".', 'Vary sentence starters gently with prepositional or adverb phrases.'],
        usefulExpressions: [{ expression: 'Although [clause], [main clause].', meaning: 'Joining contrasting points accurately.', example: 'Although the article was long, its summary was easy to follow.' }],
        examples: [{ english: 'The workshop ran smoothly; however, we still have two questions to answer.', usageContext: 'Clean punctuation with conjunctive adverb' }],
        writingTitle: 'Expanding Five Core Sentences',
        activityType: 'sentence',
        writingInstruction: 'Write 5 connected sentences combining simple and compound patterns about learning a practical skill.',
        structureGuide: ['1. Simple clear opener', '2. Compound contrast with ", but" or ", so"', '3. Cause sentence using "because"', '4. Time-linked action using "when" or "after"'],
        checklist: ['Zero comma splices.', 'Correct comma after introductory clauses.', 'Clear active verbs.'],
        modelAnswer: 'Learning photography took patience at first. I read short guides online, and I practiced outdoors every Saturday morning. When lighting looked too harsh, I waited until late afternoon for softer shadows. Over time, small adjustments improved my photos noticeably.',
        improvementNotes: ['Mixing short punchy sentences with joined ones avoids monotonous rhythm.'],
        guidedInstruction: 'Repair this comma splice two ways: "The meeting ended early, everyone went for lunch."',
        guidedPrompt: 'Use a connector and a semicolon.',
        guidedModel: 'The meeting ended early, so everyone went for lunch. / The meeting ended early; everyone went for lunch.',
        commonMistakes: [
          { incorrect: 'I missed the train, however I caught a taxi.', correct: 'I missed the train; however, I caught a taxi.', why: 'Before "however" between two full clauses, use a semicolon or start a new sentence.' },
        ],
      },
      Advanced: {
        focus: 'Syntactic precision, rhythmic variety, and crisp elimination of wordy filler.',
        explanation: 'At C1–C2, strong writers alternate concise impactful sentences with well-balanced complex structures, cutting empty padding ("due to the fact that" -> "because").',
        keyStrategies: ['Pair long explanatory sentences with short concluding punches.', 'Ensure modifying phrases sit next to what they actually describe (avoid dangling modifiers).'],
        usefulExpressions: [{ expression: 'Not only [auxiliary + subject + verb], but also...', meaning: 'Emphatic balanced emphasis.', example: 'Not only did she clarify the schedule, but she also prevented three duplicate tasks.' }],
        examples: [{ english: 'Walking into the empty hall, she noticed the lights were still off.', usageContext: 'Properly attached participle modifier' }],
        writingTitle: 'High-Precision Summary Sentences',
        activityType: 'grammar_correction',
        writingInstruction: 'Write 4 crisp sentences summarizing a process improvement, avoiding redundant fillers.',
        structureGuide: ['Lead with an active verb claim', 'Use one balanced parallel contrast', 'Include one non-restrictive relative or participle detail'],
        checklist: ['Zero dangling modifiers.', 'Tight phrasing replacing wordy prepositional strings.', 'Varied sentence lengths.'],
        modelAnswer: 'Clearing duplicate steps transformed our weekly review. Previously, managers spent three hours compiling spreadsheets that nobody read before Monday. By automating the export, the team recovered half an afternoon each week. Better tools matter little without simple habits.',
        improvementNotes: ['Notice the closing short sentence lands cleanly after two richer sentences.'],
        guidedInstruction: 'Untangle a dangling modifier: "Rushing out the door, my keys fell under the sofa."',
        guidedPrompt: 'Name the actual person who rushed.',
        guidedModel: 'While I was rushing out the door, my keys slipped under the sofa.',
        commonMistakes: [
          { incorrect: 'In spite of the fact that rain fell heavy, we walked.', correct: 'Although it rained heavily, we walked.', why: 'Simpler accurate structures outperform inflated phrasing.' },
        ],
      },
    },
    exercises: [
      {
        id: 'wr_t01_ex1',
        type: 'sentence_correction',
        prompt: 'Fix the comma splice: "The café was crowded, we sat outside."',
        correctAnswer: 'The café was crowded, so we sat outside.',
        acceptableAnswers: ['The cafe was crowded, so we sat outside.', 'The café was crowded; we sat outside.', 'The café was crowded. We sat outside.'],
        hint: 'Add a conjunction like "so", or use a semicolon / period.',
        explanation: 'Two independent clauses cannot be joined by a bare comma alone.',
      },
      {
        id: 'wr_t01_ex2',
        type: 'multiple_choice',
        prompt: 'Which line is a complete English sentence rather than a fragment?',
        options: [
          'It rained all afternoon.',
          'Because the bus arrived twenty minutes late.',
          'Walking quickly past the closed bakery on Sunday.',
          'The tallest building near the river bridge.',
        ],
        correctAnswer: 'It rained all afternoon.',
        hint: 'Look for a subject + main finite verb expressing a full thought.',
        explanation: '"It rained all afternoon" has both subject ("It") and finite verb ("rained") without a dangling subordinator.',
      },
    ],
    quiz: [
      {
        id: 'wr_t01_q1',
        question: 'Which fix repairs a comma splice cleanly?',
        options: [
          'Join with comma + coordinating conjunction (", so"), semicolon, or period.',
          'Delete the subject of the second sentence.',
          'Add three extra commas.',
          'Capitalize a random verb in the middle.',
        ],
        correctIndex: 0,
        explanation: 'Comma splices are fixed with a coordinating conjunction, semicolon, or period.',
      },
      {
        id: 'wr_t01_q2',
        question: 'Why is "Is quiet here" wrong in standard written English?',
        options: [
          'English requires an explicit subject ("It is quiet here").',
          '"Quiet" cannot come after "is".',
          '"Here" must come first.',
          'It needs past tense.',
        ],
        correctIndex: 0,
        explanation: 'Standard declarative clauses always keep a clear grammatical subject ("It").',
      },
    ],
    summary: 'Every solid sentence pairs a clear subject and finite verb with clean punctuation.',
  },
  {
    topicId: 'en_writing_t02',
    title: 'Paragraph structure (topic sentence, supporting details, concluding sentence)',
    introduction: 'One strong paragraph equals one clear central idea. Organizing thoughts into Topic Sentence -> Supporting Details -> Concluding Link makes any text effortless to read.',
    objectives: [
      'Write a focused topic sentence stating the paragraph’s single main point.',
      'Back up the claim with 2–4 specific reasons or examples.',
      'Close with a natural concluding sentence that summarizes or bridges.',
    ],
    relatedGrammarTopicIds: ['en_gram_m09_t01', 'en_gram_m11_t10'],
    keyVocabulary: [
      { word: 'topic sentence', partOfSpeech: 'noun phrase', pronunciationGuide: '/ˈtɒp.ɪk ˈsen.təns/', meaning: 'The opening sentence introducing the main idea of a paragraph.', example: 'Keep your topic sentence clear and focused.' },
      { word: 'cohesion', partOfSpeech: 'noun', pronunciationGuide: '/kəʊˈhiː.ʒən/', meaning: 'How smoothly sentences connect together logically.', example: 'Linking words like "For example" boost paragraph cohesion.' },
    ],
    levels: {
      Beginner: {
        focus: 'The 5-sentence hamburger blueprint: Topic -> Detail 1 -> Detail 2 -> Example -> Conclusion.',
        explanation: 'Keep each paragraph focused on ONE topic. Don’t jump from breakfast to vacation weather inside the same paragraph.',
        keyStrategies: ['Ask: "Do sentences 2, 3, and 4 all prove sentence 1?"', 'Use "First", "Also", and "Overall" cleanly.'],
        usefulExpressions: [{ expression: 'One helpful habit is...', meaning: 'Easy clear topic sentence starter.', example: 'One helpful habit is reading short news stories daily.' }],
        examples: [{ english: 'For example, reading one article at breakfast builds vocabulary without stress.', usageContext: 'Supporting detail sentence' }],
        writingTitle: 'A Single Unified Paragraph',
        activityType: 'paragraph',
        writingInstruction: 'Write a 5-sentence paragraph on why drinking water or taking short walks helps focus.',
        structureGuide: ['1. Topic sentence', '2. Reason 1', '3. Reason 2 + quick example', '4. Concluding sentence'],
        checklist: ['All sentences stay on the same single topic.', 'Includes at least one concrete example.', 'Ends with a closing wrap-up line.'],
        modelAnswer: 'Taking a ten-minute walk after lunch greatly improves afternoon focus. Fresh air and movement help clear away midday tiredness. For example, I notice my emails feel sharper when I step outside instead of scrolling on my phone. Even on busy days, a brief walk resets your energy. For these reasons, midday walks are worth keeping in any schedule.',
        improvementNotes: ['Every detail serves the topic sentence ("improves afternoon focus").'],
        guidedInstruction: 'Spot the off-topic sentence in a paragraph about public libraries.',
        guidedPrompt: 'Which sentence doesn’t belong: "Libraries offer quiet desks, free books, and study rooms. Yesterday I bought blue running shoes."',
        guidedModel: 'Remove the sentence about blue running shoes because it breaks paragraph unity.',
        commonMistakes: [
          { incorrect: 'Writing one giant 20-line wall of text with four unrelated topics.', correct: 'Start a new paragraph whenever the main idea shifts.', why: 'Paragraph breaks signal topic shifts to readers.' },
        ],
      },
      Intermediate: {
        focus: 'TEEL structure (Topic, Explanation, Example, Link) and smooth internal transitions.',
        explanation: 'At B1–B2, move beyond simple lists ("First... Second...") by linking ideas logically with pronouns ("This habit...") and cause/contrast markers ("As a result...", "However...").',
        keyStrategies: ['Explain WHY an example supports your topic before jumping to the next point.', 'Avoid repeating exact nouns—use synonyms or pronouns cleanly.'],
        usefulExpressions: [{ expression: 'This explains why...', meaning: 'Connecting cause to effect within a paragraph.', example: 'This explains why active recall outperforms passive rereading.' }],
        examples: [{ english: 'Consequently, learners remember phrases faster when they reuse them aloud.', usageContext: 'Logical bridge' }],
        writingTitle: 'TEEL Paragraph on Practical Learning',
        activityType: 'paragraph',
        writingInstruction: 'Write a 90–120 word TEEL paragraph explaining one effective way to remember new vocabulary.',
        structureGuide: ['Topic claim', 'Explanation of why it works', 'Concrete example', 'Concluding link'],
        checklist: ['Clear TEEL progression.', 'At least two varied transitions.', 'Zero abrupt topic shifts.'],
        modelAnswer: 'Creating personal example sentences helps new English words stick far better than memorizing isolated word lists. When you place a word inside your own life context, your brain links its meaning, grammar, and feeling together. For instance, writing "I postponed Friday’s picnic" makes "postpone" immediately usable compared to copying a dictionary line once. Over several days, recalling that personal sentence feels natural in real conversation. Ultimately, personal context turns passive recognition into active speaking fluency.',
        improvementNotes: ['Each sentence flows directly from the previous sentence via clear conceptual links.'],
        guidedInstruction: 'Write a strong topic sentence for a paragraph about bicycle lanes.',
        guidedPrompt: 'Make it clear, specific, and arguable—not just a bare fact.',
        guidedModel: 'Protected bicycle lanes benefit the entire city by reducing traffic delays and making short commutes safer.',
        commonMistakes: [
          { incorrect: 'Topic sentence: "I will write about sleep now."', correct: 'Consistent sleep patterns sharpen memory and emotional balance.', why: 'State the actual point rather than announcing "I will write about...".' },
        ],
      },
      Advanced: {
        focus: 'Information flow (Known -> New), concession inside paragraphs, and purposeful closing sentences.',
        explanation: 'Advanced paragraphs weave "old/known" concepts at sentence openings and introduce "new" insight at endings, while acknowledging counterpoints concisely inside the paragraph.',
        keyStrategies: ['Start sentences with linking references ("That shift...", "Even with those gains...") to guide readers seamlessly.', 'Avoid hollow endings ("In conclusion, it is good").'],
        usefulExpressions: [{ expression: 'Admittedly, ...; nevertheless, ...', meaning: 'Inside-paragraph nuance.', example: 'Admittedly, peer review adds an extra day; nevertheless, it eliminates costly misunderstandings.' }],
        examples: [{ english: 'Beyond saving time, that shift directly raised customer trust.', usageContext: 'Known-to-new progression' }],
        writingTitle: 'Analytical Single Paragraph',
        activityType: 'paragraph',
        writingInstruction: 'Write a 120–150 word paragraph arguing why clear written documentation helps distributed teams.',
        structureGuide: ['Claim + Context', 'Mechanism/Evidence', 'Brief concession ("Admittedly...")', 'Synthesized conclusion'],
        checklist: ['Known-to-new cohesion across sentences.', 'No vague filler conclusions.', 'Precise vocabulary.'],
        modelAnswer: 'Clear written documentation is the quiet backbone of reliable remote collaboration. Because distributed teammates rarely share the same time zone, capturing decisions and rationale in writing prevents repeated status meetings and conflicting assumptions. For example, a concise one-page design brief lets new engineers onboard independently within hours rather than interrupting three colleagues on chat. Admittedly, keeping docs updated demands ten extra minutes after meetings conclude; yet that small investment prevents weeks of misdirected effort later. In distributed work, clear writing functions not as bureaucracy, but as shared institutional memory.',
        improvementNotes: ['Notice the final line reframes documentation positively with memorable contrast.'],
        guidedInstruction: 'Upgrade this weak closing line: "So writing notes is very important for everyone."',
        guidedPrompt: 'Tie it specifically back to time zones and clarity.',
        guidedModel: 'Ultimately, thoughtful documentation spares global teams unnecessary calls while preserving clear accountability.',
        commonMistakes: [
          { incorrect: 'Overloading every single sentence with heavy academic transitions ("Furthermore", "Moreover", "Hence") mechanically.', correct: 'Blend explicit connectors with natural lexical links ("that shift", "these delays").', why: 'Over-marking transitions feels robotic.' },
        ],
      },
    },
    exercises: [
      {
        id: 'wr_t02_ex1',
        type: 'multiple_choice',
        prompt: 'Which sentence makes the strongest topic sentence for a paragraph?',
        options: [
          'Flexible work hours improve focus by letting people tackle complex tasks when energy peaks.',
          'Now I am going to talk about flexible work hours.',
          'Work exists in offices.',
          'Finally, my conclusion.',
        ],
        correctAnswer: 'Flexible work hours improve focus by letting people tackle complex tasks when energy peaks.',
        hint: 'Good topic sentences state a clear central point.',
        explanation: 'A strong topic sentence states the main idea and direction directly instead of merely announcing the topic.',
      },
      {
        id: 'wr_t02_ex2',
        type: 'multiple_choice',
        prompt: 'What is the main job of a concluding sentence inside a standalone paragraph?',
        options: [
          'Reinforce or synthesize the central point without jumping to a brand-new topic.',
          'Introduce two unrelated statistics.',
          'Say "The end."',
          'Start a second story.',
        ],
        correctAnswer: 'Reinforce or synthesize the central point without jumping to a brand-new topic.',
        hint: 'Think of wrapping one unified idea cleanly.',
        explanation: 'A concluding sentence ties supporting points back to the topic sentence.',
      },
    ],
    quiz: [
      {
        id: 'wr_t02_q1',
        question: 'In a unified paragraph, what should every supporting sentence do?',
        options: [
          'Explain, prove, or illustrate the topic sentence.',
          'Change subjects completely.',
          'Repeat the topic sentence word for word.',
          'Avoid all examples.',
        ],
        correctIndex: 0,
        explanation: 'Paragraph unity means every detail supports that paragraph’s central claim.',
      },
      {
        id: 'wr_t02_q2',
        question: 'Why avoid "I am going to write about X" as a topic sentence?',
        options: [
          'It states an announcement rather than the actual point or argument.',
          'It is grammatically illegal.',
          'English has no future tense.',
          'Only novels can use "I".',
        ],
        correctIndex: 0,
        explanation: 'State the real claim upfront ("Remote study boosts flexibility...") so readers know your point immediately.',
      },
    ],
    summary: 'Follow Topic -> Explanation/Examples -> Synthesis to keep every paragraph unified, clear, and readable.',
  },
  // Topics 03..12 authored concisely with full 3-level quality:
  ...([
    ['en_writing_t03', 'Writing about daily life and personal experiences', 'journal', ['en_gram_m12_t01', 'en_gram_m12_t05'], 'Write vivid yet clear personal journals and memory stories mixing present habits with past narratives cleanly.'],
    ['en_writing_t04', 'Formal vs informal emails', 'email', ['en_gram_m14_t02', 'en_gram_m20_t10'], 'Choose appropriate subject lines, greetings, requests, and sign-offs for friends vs managers or clients.'],
    ['en_writing_t05', 'Requests, apologies and follow-up messages', 'email', ['en_gram_m14_t02', 'en_gram_m15_t05'], 'Craft clear, respectful messages that politely request help, own mistakes honestly, or follow up without nagging.'],
    ['en_writing_t06', 'Describing places, people and events', 'descriptive', ['en_gram_m06_t10', 'en_gram_m08_t02'], 'Bring scenes and people alive using sensory adjectives, spatial order, and specific action details.'],
    ['en_writing_t07', 'Opinion paragraphs', 'paragraph', ['en_gram_m09_t01', 'en_gram_m19_t02'], 'State an informed viewpoint supported by clear reasoning, balanced contrast, and grounded real-world examples.'],
    ['en_writing_t08', 'Problem–solution writing', 'paragraph', ['en_gram_m14_t04', 'en_gram_m18_t05'], 'Analyze root causes of real issues cleanly and evaluate practical, actionable solutions.'],
    ['en_writing_t09', 'Essay structure basics', 'essay', ['en_gram_m09_t02', 'en_gram_m20_t03'], 'Plan an engaging introduction and thesis statement, focused body paragraphs, and a cohesive conclusion.'],
    ['en_writing_t10', 'Professional business writing', 'email', ['en_gram_m16_t01', 'en_gram_m20_t09'], 'Write concise executive status updates, proposals, and action-focused workplace communication.'],
    ['en_writing_t11', 'Summarizing information clearly', 'paragraph', ['en_gram_m17_t01', 'en_gram_m20_t09'], 'Distill articles, talks, or reports accurately in your own words without copying whole sentences.'],
    ['en_writing_t12', 'Editing and correcting common writing errors', 'grammar_correction', ['en_gram_m20_t11', 'en_gram_m05_t01'], 'Apply a structured self-editing pass to spot subject-verb errors, tense shifts, articles, and punctuation slips.'],
  ] as const).map(([topicId, title, activityType, relatedGrammarTopicIds, intro]): WritingTopicSpec => ({
    topicId,
    title,
    introduction: intro,
    objectives: [
      `Understand the structure and purpose behind ${title.toLowerCase()}.`,
      'Produce level-appropriate drafts backed by clear checklists.',
      'Identify and repair typical learner errors before submitting.',
    ],
    relatedGrammarTopicIds: [...relatedGrammarTopicIds],
    keyVocabulary: [
      { word: 'register', partOfSpeech: 'noun', pronunciationGuide: '/ˈredʒ.ɪ.stər/', meaning: 'Level of formality suited to your reader and context.', example: 'Match email register to your audience.' },
      { word: 'concise', partOfSpeech: 'adjective', pronunciationGuide: '/kənˈsaɪs/', meaning: 'Clear and complete using only helpful words.', example: 'Keep subject lines concise and specific.' },
    ],
    levels: {
      Beginner: {
        focus: `Core structure and simple, clear sentences for ${title.toLowerCase()}.`,
        explanation: `Start with a clear opening line stating who or what the text is about, add 2–3 short connected details in consistent tense, and finish cleanly.`,
        keyStrategies: ['Keep sentences 8–14 words long so grammar stays clean.', 'Check capitalization, articles (a/an/the), and verb endings.'],
        usefulExpressions: [
          { expression: 'First, ... Next, ... Finally, ...', meaning: 'Simple clear sequence.', example: 'First we met at noon. Finally we walked home.' },
        ],
        examples: [{ english: 'Thank you for your reply. Please let me know if Friday works.', usageContext: 'Clear everyday phrasing' }],
        writingTitle: `${title} — Starter Practice`,
        activityType,
        writingInstruction: `Write a short 50–70 word draft practicing ${title.toLowerCase()} with simple accurate sentences.`,
        structureGuide: ['Opening purpose or scene', '2–3 clear supporting sentences', 'Simple closing line'],
        checklist: ['Clear purpose in the first sentence.', 'Consistent verb tense.', 'Correct periods and capital letters.'],
        modelAnswer: activityType === 'email'
          ? 'Subject: Question about Friday Class\n\nHi Sam,\nThank you for sending the class notes today. Could you confirm whether Friday’s session starts at 6:00 PM or 6:30 PM? Looking forward to hearing from you.\n\nBest,\nAmir'
          : 'Last Saturday I visited the city market with my cousin. We arrived early at nine o’clock when the stalls were fresh and quiet. We bought fruit, warm bread, and flowers for our grandmother. Sitting together for tea afterward was my favorite part of the day.',
        improvementNotes: ['Short clear sentences prevent run-on mistakes while keeping meaning vivid.'],
        guidedInstruction: 'Check your opening sentence.',
        guidedPrompt: 'Write one direct first sentence telling the reader your topic or purpose.',
        guidedModel: 'I am writing to ask about the opening hours for the weekend workshop.',
        commonMistakes: [
          { incorrect: 'Mixing present and past verbs randomly in one short story.', correct: 'Keep finished events consistently in Past Simple.', why: 'Unexpected tense jumps confuse readers.' },
        ],
      },
      Intermediate: {
        focus: `Stronger transitions, appropriate tone, and logical development for ${title.toLowerCase()}.`,
        explanation: `At B1–B2, focus on audience awareness and organization: group related details cleanly, use varied linking phrases ("therefore", "in addition", "even though"), and replace vague words ("good", "nice") with exact terms.`,
        keyStrategies: ['Plan 3 quick bullet points before typing full prose.', 'Check tone consistency from greeting/intro through closing.'],
        usefulExpressions: [
          { expression: 'Following our conversation earlier...', meaning: 'Natural context bridge in follow-up messages.', example: 'Following our conversation earlier, here is the updated checklist.' },
          { expression: 'Would you mind letting me know by Thursday?', meaning: 'Polite deadline phrasing.', example: 'Would you mind confirming by Thursday afternoon?' },
        ],
        examples: [{ english: 'Although parking was limited near the square, public transit made arriving effortless.', usageContext: 'Smooth contrast' }],
        writingTitle: `${title} — Structured Practice`,
        activityType,
        writingInstruction: `Write an organized 90–130 word piece practicing ${title.toLowerCase()} with clear tone and transitions.`,
        structureGuide: ['Purpose/Thesis line', 'Developed middle details with examples', 'Clear actionable or reflective ending'],
        checklist: ['Appropriate register throughout.', 'Logical paragraph/idea grouping.', 'Concrete vocabulary instead of repetitive generic words.'],
        modelAnswer: activityType === 'email'
          ? 'Subject: Rescheduling Thursday Design Review\n\nDear Hannah,\n\nI hope your week is going well. Following our earlier note, two team members have a client call overlapping with Thursday at 2:00 PM. Could we move our design review to Friday at 10:30 AM instead?\n\nPlease let me know if that time suits your schedule, and I will update the calendar invite right away.\n\nBest regards,\nTariq'
          : 'One practical way cities can reduce rush-hour delays is by improving neighborhood bus reliability. When buses arrive every ten minutes with dedicated lanes, commuters gladly leave cars at home. For example, after our district introduced priority bus lights last year, morning bus travel became nearly twenty minutes faster. Although building dedicated lanes takes upfront planning, reliable transit lowers air pollution and saves residents money every week.',
        improvementNotes: ['Notice how each sentence adds new concrete value with smooth transitions.'],
        guidedInstruction: 'Tighten a wordy sentence.',
        guidedPrompt: 'Make "Because of the fact that it rained heavily, we canceled" cleaner.',
        guidedModel: 'Due to heavy rain, we postponed the outdoor tour until Sunday.',
        commonMistakes: [
          { incorrect: 'Starting an email to a hiring manager with "Hey buddy!"', correct: 'Use "Dear [Name]," or "Hello [Name]," in formal/semi-formal emails.', why: 'Tone mismatch harms credibility instantly.' },
        ],
      },
      Advanced: {
        focus: `Executive clarity, nuance, hedging, and editing precision for ${title.toLowerCase()}.`,
        explanation: `At C1–C2, aim for effortless authority: front-load key conclusions, use cautious hedging ("appears to", "largely", "to a certain extent") where evidence warrants it, and trim every unnecessary word during revision.`,
        keyStrategies: ['Lead with the bottom line before background details.', 'Vary sentence rhythm and audit parallel lists carefully.'],
        usefulExpressions: [
          { expression: 'To ensure alignment before Friday...', meaning: 'Crisp purpose-driven opener.', example: 'To ensure alignment before Friday’s launch, please verify the two items below.' },
        ],
        examples: [{ english: 'While upfront training demands short-term effort, the long-term reduction in support tickets justifies the cost.', usageContext: 'Balanced analytical evaluation' }],
        writingTitle: `${title} — Executive / Academic Draft`,
        activityType,
        writingInstruction: `Write a concise, polished 130–170 word piece applying ${title.toLowerCase()} standards.`,
        structureGuide: ['Bottom-line upfront / clear thesis', 'Synthesized evidence or structured bullets', 'Balanced nuance + crisp conclusion'],
        checklist: ['Every paragraph delivers a distinct function.', 'Parallel structure across lists.', 'Zero filler phrasing or casual tone slips.'],
        modelAnswer: activityType === 'email'
          ? 'Subject: Q3 Onboarding Rollout — Updated Timeline & Next Steps\n\nDear Team,\n\nTo keep next week’s partner rollout smooth, we are finalizing the localized setup guide ahead of Friday. Please review the two items assigned below by Wednesday noon:\n\n1. Product: Confirm screenshots match the updated dashboard layout.\n2. Operations: Verify support hours across both regional hubs.\n\nI appreciate your help keeping everything on schedule. Reach out anytime if a blocker comes up.\n\nWarm regards,\nElena'
          : 'When summarizing complex reports, clarity depends on ruthless prioritization rather than squeezing every statistic into one paragraph. Effective summaries begin by distilling the core decision or finding in plain language before grouping supporting evidence around two or three logical themes. For example, rather than listing twelve monthly figures sequentially, noting that seasonal demand grew 18% overall while coastal branches stabilized captures the real story instantly. Ultimately, disciplined omission is what makes an executive summary trustworthy and readable.',
        improvementNotes: ['Front-loading key action items and synthesizing figures rather than dumping raw numbers elevates clarity.'],
        guidedInstruction: 'Audit a list for parallel structure.',
        guidedPrompt: 'Fix: "Our goals are saving time, clearer emails, and to reduce errors."',
        guidedModel: 'Our goals are saving time, clarifying emails, and reducing errors.',
        commonMistakes: [
          { incorrect: 'Writing long winding sentences of 55+ words without clear breaks.', correct: 'Split overly dense clauses cleanly so readers grasp one point per beat.', why: 'Long unbroken sentences bury key insights.' },
        ],
      },
    },
    exercises: [
      {
        id: `${topicId}_ex1`,
        type: 'multiple_choice',
        prompt: `Which habit improves ${title.toLowerCase()} the fastest across all levels?`,
        options: [
          'Outlining the main purpose first, then revising for clarity and grammar accuracy.',
          'Writing as fast as possible without ever rereading.',
          'Putting every idea into one giant 30-line block.',
          'Using complex rare words incorrectly.',
        ],
        correctAnswer: 'Outlining the main purpose first, then revising for clarity and grammar accuracy.',
        hint: 'Plan briefly -> draft -> self-edit.',
        explanation: 'Clear structure upfront plus a quick final proofreading pass eliminates most common errors.',
      },
      {
        id: `${topicId}_ex2`,
        type: 'sentence_correction',
        prompt: 'Fix the parallel list: "The guide covers planning drafts, clear tone, and to fix punctuation."',
        correctAnswer: 'The guide covers planning drafts, maintaining clear tone, and fixing punctuation.',
        acceptableAnswers: [
          'The guide covers planning drafts, using a clear tone, and fixing punctuation.',
          'The guide covers planning, clear tone, and punctuation.',
        ],
        hint: 'Make all three list items match the -ing verb pattern.',
        explanation: 'Parallel structure keeps verbs, nouns, or -ing phrases in matching grammatical form.',
      },
    ],
    quiz: [
      {
        id: `${topicId}_q1`,
        question: `What should the opening of a strong ${title.toLowerCase()} piece accomplish?`,
        options: [
          'Make the main topic or purpose immediately clear to the reader.',
          'Hide the purpose until the final word.',
          'Include unrelated greetings for ten lines.',
          'Skip capitalization.',
        ],
        correctIndex: 0,
        explanation: 'Readers grasp writing quickly when the central point or purpose is clear right away.',
      },
      {
        id: `${topicId}_q2`,
        question: 'Which self-editing check catches the highest number of everyday slips?',
        options: [
          'Reading aloud slowly to check tense consistency, articles, subject-verb agreement, and punctuation.',
          'Changing font color only.',
          'Deleting all commas.',
          'Guessing spelling without checking.',
        ],
        correctIndex: 0,
        explanation: 'Reading slowly aloud exposes run-ons, missing words, and awkward tone immediately.',
      },
    ],
    summary: `Strong ${title.toLowerCase()} combines clear reader awareness, logical structure, and a focused editing pass.`,
  })),
];

export const WRITING_SKILL_LESSONS: Record<string, AcademySkillLessonContent> = Object.fromEntries(
  WRITING_SPECS.map(spec => [spec.topicId, buildWritingLesson(spec)])
);
