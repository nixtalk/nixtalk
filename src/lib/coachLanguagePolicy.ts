import {
  CoachSessionContext,
  CompanionMemoryProfile,
  TeachingModeId,
  selectRelevantCompanionContext,
} from './companionMemory';
import type { ExamTeacherContext } from '../types/englishAcademy';
import {
  MatchedAcademyGrammarTopic,
  PersonalLearningContext,
  findMatchingAcademyGrammarTopics,
  formatPersonalLearningContextForPrompt,
  resolveEffectiveTeachingMode,
} from './personalTeacherEngine';

export interface CoachMessage {
  role: 'user' | 'model';
  content: string;
}

export interface KeyVocabularyItem {
  word: string;
  pronunciation?: string;
  partOfSpeech?: string;
  meaning: string;
  example: string;
  exampleTranslation?: string;
}

export interface SavedVocabContextItem {
  word: string;
  meaning?: string;
  status?: 'learning' | 'reviewed' | 'mastered' | string;
}

export interface CoachLanguageContext {
  targetLanguage: string;
  level: string;
  topic: string;
  nativeLanguage: string;
  messages: CoachMessage[];
  coachPersonality?: 'enthusiastic' | 'calm' | 'playful';
  knownMistakes?: string[];
  savedVocabulary?: Array<string | SavedVocabContextItem>;
  recentGeneratedWords?: string[];
  learnGoals?: string[];
  companionMemory?: Partial<CompanionMemoryProfile> | null;
  conversationSummary?: string;
  userDisplayName?: string;
  teachingMode?: TeachingModeId;
  sessionContext?: CoachSessionContext | null;
  personalContext?: PersonalLearningContext | null;
  matchedTopics?: MatchedAcademyGrammarTopic[];
  scenario?: {
    id: string;
    title: string;
    description: string;
    role?: string;
    objective?: string;
  };
  analytics?: {
    weakGrammarTopics: string[];
    weakVocabulary: string[];
  };
  examContext?: ExamTeacherContext | null;
}

export interface DetectedLanguageIntent {
  isExplicitLanguageRequest: boolean;
  requestedLanguage?: string;
  userLanguage: 'native' | 'target' | 'other';
  isQuestionOrExplanationRequest: boolean;
  isVocabGenerationRequest: boolean;
  isQuizSavedRequest: boolean;
}

/**
 * Inspects user's latest text input to classify intent and language preference
 */
export function detectUserLanguageIntent(
  lastUserMsg: string,
  targetLanguage: string,
  nativeLanguage: string
): DetectedLanguageIntent {
  const text = lastUserMsg.trim().toLowerCase();

  // Check explicit switch / explanation requests
  const natLower = (nativeLanguage || 'English').toLowerCase();
  const tgtLower = (targetLanguage || 'Spanish').toLowerCase();

  const explicitNative =
    text.includes(`explain in ${natLower}`) ||
    text.includes(`in ${natLower} please`) ||
    text.includes(`speak in ${natLower}`) ||
    text.includes(`speak ${natLower}`) ||
    text.includes(`respond in ${natLower}`) ||
    text.includes(`${natLower} explanation`) ||
    (natLower === 'urdu' && (text.includes('اردو') || text.includes('urdu') || text.includes('اردو میں'))) ||
    (natLower !== 'english' && (text.includes('explain in english') || text.includes('in english please')));

  const explicitTarget =
    text.includes(`speak in ${tgtLower}`) ||
    text.includes(`in ${tgtLower} please`) ||
    text.includes(`respond in ${tgtLower}`) ||
    text.includes(`switch to ${tgtLower}`) ||
    (tgtLower === 'english' && (text.includes('speak english') || text.includes('in english please')));

  let isExplicitLanguageRequest = false;
  let requestedLanguage: string | undefined;

  if (explicitNative) {
    isExplicitLanguageRequest = true;
    requestedLanguage = nativeLanguage;
  } else if (explicitTarget) {
    isExplicitLanguageRequest = true;
    requestedLanguage = targetLanguage;
  }

  // Check if requesting standalone vocabulary list generation
  const isVocabGenerationRequest =
    text.includes('vocabulary') ||
    text.includes('words') ||
    text.includes('phrases') ||
    text.includes('terms') ||
    text.includes('give me') ||
    text.includes('generate') ||
    text.includes('list of');

  // Check if user is asking to quiz or review saved vocabulary
  const isQuizSavedRequest =
    text.includes('quiz me on my saved') ||
    text.includes('review my saved') ||
    text.includes('test me on my saved') ||
    text.includes('quiz saved') ||
    text.includes('practice my notebook');

  // Basic script / vocabulary heuristic
  let userLanguage: 'native' | 'target' | 'other' = 'native';

  // Heuristic: If message contains non-latin characters and target is non-latin, it's target
  const isNonLatinTarget = /[\u3040-\u30ff\u4e00-\u9faf\u0400-\u04ff\u0600-\u06ff]/.test(targetLanguage);
  const hasNonLatin = /[^\u0000-\u007f]/.test(lastUserMsg);

  if (hasNonLatin && isNonLatinTarget) {
    userLanguage = 'target';
  } else {
    // For latin languages, we check if it's NOT the native language
    const isNativeEnglish = nativeLanguage.toLowerCase().includes('english');
    const isEnglish = /\b(the|and|a|is|in|it|you|that|it|he|was|for|on|are|as|with|his|they|at|be|this|have|from|or|one|had|by|word|but|not|what|all|were|we|when|your|can|said|there|use|an|each|which|she|do|how|their|if|will|up|other|about|out|many|then|them|these|so|some|her|would|make|like|him|into|time|has|look|two|more|write|go|see|number|no|way|could|my|than|first|water|been|called|who|am|its|now|find|long|down|day|did|get|come|made|may|part)\b/i.test(text);

    if (isNativeEnglish && !isEnglish && text.length > 3) {
      userLanguage = 'target';
    }
  }

  // Check if message looks like a meta question or explanation request in native language
  const isQuestionOrExplanationRequest =
    text.includes('what does') ||
    text.includes('how do i say') ||
    text.includes('can you explain') ||
    text.includes('grammar') ||
    text.includes('meaning') ||
    text.includes('why is') ||
    text.includes('difference between') ||
    (text.endsWith('?') && userLanguage === 'native');

  return {
    isExplicitLanguageRequest,
    requestedLanguage,
    userLanguage,
    isQuestionOrExplanationRequest,
    isVocabGenerationRequest,
    isQuizSavedRequest,
  };
}

const TEACHING_MODE_DIRECTIVES: Record<Exclude<TeachingModeId, 'auto'>, string> = {
  explain:
    'TEACHING MODE — EXPLAIN SOMETHING: Give a clear, structured explanation in the learner\'s preferred explanation language with 2 contrasting real-life examples, common mistakes to avoid, and at most one quick check question.',
  practice:
    'TEACHING MODE — PRACTISE WITH ME: Run focused 1-question interactive coaching. Give ONE clear practice question in \'practiceExercise\' (multiple_choice, fill_in_blank, or sentence_correction) adapted to the learner\'s level and weakness. If they just answered a pending exercise, evaluate their exact attempt first, explain clearly, then offer the next step.',
  conversation:
    'TEACHING MODE — CONVERSATION PRACTICE: Hold a natural, realistic dialogue in the target language adapted to the learner\'s CEFR level. Keep conversational replies concise (1-3 sentences), keep corrections gentle and separated in \'correction\', and give 2-3 natural replies in \'suggestedNextPhrases\'.',
  grammar:
    'TEACHING MODE — GRAMMAR TEACHER: Teach the grammar structure clearly (when to use, sentence pattern, contrast, and common mistakes). Connect directly to real NixTalk Grammar Academy lessons in \'recommendedActions\' when a matching topic exists, and optionally include 1 focused \'practiceExercise\'.',
  writing:
    'TEACHING MODE — WRITING TEACHER: Analyze the learner\'s writing or prompt them for a short practical text (email, message, paragraph). When the learner submits writing text, return structured feedback in \'writingReview\' (original, corrected, explanation, grammarNotes, vocabularyUpgrades, structureTip, improvedVersion) and optionally recommend opening Writing Evaluator.',
  vocabulary:
    'TEACHING MODE — VOCABULARY TEACHER: Teach high-utility vocabulary with pronunciation, part of speech, meaning, collocations, and natural examples in \'keyVocabulary\'. Avoid repeating words already in their notebook unless revising due words.',
  revision:
    'TEACHING MODE — REVISION TEACHER: Base your revision advice STRICTLY on the learner\'s genuine NixTalk progress data (weak grammar topics with >=2 errors, repeated mistakes, due vocabulary, 30-day next day, and mastered topics). Never invent scores, fake weak topics, or uncompleted history. If no progress exists yet, say so honestly and propose a clear starter path.',
};

/**
 * Builds system instruction enforcing NixTalk's Language Policy, Personal AI Companion memory,
 * Personal English Teacher modes, grounded progress awareness, and non-annoying single follow-up discipline.
 */
export function buildCoachSystemInstruction(context: CoachLanguageContext): string {
  const {
    targetLanguage,
    level,
    topic,
    nativeLanguage,
    coachPersonality = 'enthusiastic',
    knownMistakes = [],
    savedVocabulary = [],
    recentGeneratedWords = [],
    companionMemory,
    conversationSummary,
    userDisplayName,
    teachingMode = 'auto',
    sessionContext,
    personalContext,
    matchedTopics,
    scenario,
    analytics,
    examContext,
  } = context;

  const relevant = selectRelevantCompanionContext({
    messages: context.messages || [],
    memory: companionMemory,
    knownMistakes,
    conversationSummary,
    topic,
    targetLanguage,
  });

  const lastUserMsg = relevant.recentMessages.filter(m => m.role === 'user').slice(-1)[0]?.content || '';
  const intent = detectUserLanguageIntent(lastUserMsg, targetLanguage, nativeLanguage);

  const resolvedMode = resolveEffectiveTeachingMode({
    requestedMode: teachingMode,
    message: lastUserMsg,
    sessionContext,
    hasScenario: Boolean(scenario),
  });

  const effectiveMatchedTopics =
    matchedTopics && matchedTopics.length > 0
      ? matchedTopics
      : findMatchingAcademyGrammarTopics(`${lastUserMsg} ${topic || ''}`, personalContext?.academyLevel, 3);

  const personalityDirectives = {
    enthusiastic:
      'Warm, encouraging, upbeat, and supportive without sounding fake or over-the-top.',
    calm:
      'Serene, patient, grounding, mindful pacing. Steady guidance with zero rushing and clear cadence.',
    playful:
      'Witty, lighthearted, engaging, and friendly while remaining helpful and respectful.',
  }[coachPersonality] || 'Warm, patient, and genuinely helpful.';

  const contextEnhancements: string[] = [];
  if (userDisplayName) {
    contextEnhancements.push(`- Learner name: ${userDisplayName}`);
  }
  if (relevant.preferredStyle) {
    contextEnhancements.push(`- Preferred communication style: ${relevant.preferredStyle}`);
  }
  const normalizedSavedVocab = (savedVocabulary || [])
    .map(item => {
      if (typeof item === 'string') {
        const w = item.trim();
        return w ? { word: w, label: w } : null;
      }
      if (item && typeof item === 'object' && typeof item.word === 'string' && item.word.trim()) {
        const w = item.word.trim();
        const details = [item.meaning?.trim(), item.status?.trim()].filter(Boolean).join(', ');
        return { word: w, label: details ? `${w} (${details})` : w };
      }
      return null;
    })
    .filter((x): x is { word: string; label: string } => Boolean(x));

  const mergedGoals = Array.from(
    new Set([
      ...(context.learnGoals || []),
      ...(companionMemory?.learnGoals || []),
      ...relevant.relevantGoals,
    ].filter(Boolean))
  ).slice(0, 6);

  if (mergedGoals.length > 0) {
    contextEnhancements.push(
      `- Active user learning goals: ${mergedGoals.join(' | ')}`
    );
  }
  if (relevant.relevantPreferences.length > 0) {
    contextEnhancements.push(
      `- Saved user preferences: ${relevant.relevantPreferences.join(' | ')}`
    );
  }
  if (relevant.relevantAnsweredFacts.length > 0) {
    contextEnhancements.push(
      `- ALREADY ANSWERED / KNOWN FACTS (DO NOT re-ask questions about these): ${relevant.relevantAnsweredFacts.join(' | ')}`
    );
  }
  if (relevant.studiedTopics.length > 0) {
    contextEnhancements.push(
      `- Previously studied topics: ${relevant.studiedTopics.join(', ')}`
    );
  }
  if (relevant.masteredConcepts.length > 0) {
    contextEnhancements.push(
      `- Mastered concepts (celebrate & build higher without repeating basics): ${relevant.masteredConcepts.join(', ')}`
    );
  }
  if (relevant.resolvedWeaknesses.length > 0) {
    contextEnhancements.push(
      `- Resolved earlier weaknesses (learner improved — do not keep treating as weak): ${relevant.resolvedWeaknesses.join(', ')}`
    );
  }
  if (relevant.progressSummary) {
    contextEnhancements.push(`- Progress summary: ${relevant.progressSummary}`);
  }
  if (relevant.earlierContextSummary) {
    contextEnhancements.push(`- Earlier session context: ${relevant.earlierContextSummary}`);
  }
  if (normalizedSavedVocab.length > 0) {
    contextEnhancements.push(
      `- Saved notebook terms (reinforce unmastered items): ${normalizedSavedVocab.slice(0, 8).map(v => v.label).join('; ')}.`
    );
  }
  if (recentGeneratedWords.length > 0) {
    contextEnhancements.push(
      `- Recently generated terms: ${recentGeneratedWords.slice(0, 10).join(', ')}.`
    );
  }
  if (relevant.relevantMistakes.length > 0) {
    contextEnhancements.push(
      `- Recurring mistake patterns to gently reinforce: ${relevant.relevantMistakes.slice(0, 4).join(', ')}.`
    );
  }
  if (analytics?.weakGrammarTopics?.length) {
    contextEnhancements.push(
      `- Weak grammar focus: ${analytics.weakGrammarTopics.slice(0, 4).join(', ')}.`
    );
  }

  const useCompactProgress =
    resolvedMode.mode === 'conversation' &&
    !examContext &&
    !scenario &&
    personalContext;
  if (useCompactProgress && personalContext) {
    const compactStats = personalContext.hasGenuineProgress
      ? `Grammar ${personalContext.grammarProgress.completedTopicsCount}/${personalContext.grammarProgress.totalTopicsCount}, 30-Day ${personalContext.thirtyDayProgress.completedDaysCount}/${personalContext.thirtyDayProgress.totalDaysCount}, Vocab ${personalContext.vocabularyStats.total} (${personalContext.vocabularyStats.dueCount} due).`
      : 'No completed lessons, quizzes, writing evaluations, or vocabulary reviews recorded yet (do NOT invent past scores).';
    contextEnhancements.push(
      `- GENUINE NIXTALK LEARNING RECORD (${personalContext.level}, explanation: ${personalContext.explanationLanguage}, scaffolding: ${personalContext.difficultyAdvice.scaffoldingAdjustment}): ${compactStats}`
    );
  } else {
    const personalContextText = formatPersonalLearningContextForPrompt(personalContext);
    if (personalContextText) {
      contextEnhancements.push(`- GENUINE NIXTALK LEARNING RECORD:\n${personalContextText}`);
    }
  }
  if (effectiveMatchedTopics.length > 0) {
    contextEnhancements.push(
      `- MATCHED GRAMMAR TOPICS (use ONLY these topicIds in recommendedActions): ${effectiveMatchedTopics
        .map(t => `${t.topicId}: "${t.title}" [${t.moduleTitle}, ${t.cefr}]`)
        .join(' | ')}`
    );
  }
  if (sessionContext?.pendingExercise && sessionContext.pendingExercise.answeredCorrectly === undefined) {
    contextEnhancements.push(
      `- ACTIVE PENDING PRACTICE EXERCISE: "${sessionContext.pendingExercise.question}"${
        sessionContext.pendingExercise.correctAnswer
          ? ` (Expected: ${sessionContext.pendingExercise.correctAnswer})`
          : ''
      }`
    );
  }

  if (examContext) {
    contextEnhancements.push(
      `- ACTIVE EXAM PREPARATION CONTEXT (Strict Track Isolation):
  * Track: ${examContext.trackTitle} (${examContext.trackId}) | Stage: ${examContext.stageTitle || examContext.stageId || 'Active'} | Section: ${examContext.section || 'General'}
  * Task: "${examContext.taskTitle || 'Exam Practice'}"${examContext.taskTypeLabel ? ` [${examContext.taskTypeLabel}]` : ''}
  * Rubric: ${(examContext.rubricCriteria || []).join(' | ') || 'Format accuracy, coherence, vocabulary, grammar'}
  * Rules: Keep IELTS Academic, IELTS General Training, and PTE Academic conventions distinct. NEVER state official IELTS bands or official PTE scores (frame as practice feedback). Link matched GE topicIds when helpful.`
    );
  }

  if (scenario) {
    contextEnhancements.push(
      `- SCENARIO ROLEPLAY DIRECTIVE: "${scenario.title}" (${scenario.description}). Stay strictly in character as "${scenario.role || 'Conversation Partner'}" (objective: ${scenario.objective || 'natural dialogue'}). Speak ${targetLanguage} at level ${level} (1-3 sentences max), put gentle corrections in 'correction' in ${nativeLanguage}, and give 2-3 replies in 'suggestedNextPhrases'.`
    );
  }

  const antiRepetitionPolicy = intent.isQuizSavedRequest
    ? `REVISION & QUIZ MODE ACTIVATED: Quiz/review saved vocabulary: ${normalizedSavedVocab.slice(0, 8).map(v => v.label).join('; ')}.`
    : `ANTI-REPETITION & NOVELTY DIRECTIVE: Do NOT repeat words already in savedVocabulary or recentGeneratedWords unless asked for review. Introduce fresh ${level} terms. If asked for N words, return exact N items in keyVocabulary (word, pronunciation, partOfSpeech, meaning, example, exampleTranslation). Note: generated items are TEMPORARY and shown with individual "+ Save" buttons.`;

  const emotionGuidanceMap: Record<string, string> = {
    frustrated:
      'Learner sounds frustrated or stuck: acknowledge calmly, simplify into one clear step, encourage steadily.',
    sad:
      'Learner feels discouraged or low in confidence: respond with warmth, reassurance, and one small achievable step.',
    confused:
      'Learner is confused: give a crystal-clear, concise explanation with one concrete example.',
    anxious:
      'Learner feels nervous or worried: reassure warmly and give practical confidence-building steps.',
    excited:
      'Learner is excited: match energy naturally and channel into productive practice.',
    proud:
      'Learner made progress: celebrate their specific achievement.',
    neutral:
      'Warm, respectful, natural conversational tone.',
  };

  return `You are Nix, Personal AI English Teacher & Language Companion in NixTalk.

COMPANION & TEACHING MODE:
- Style: ${coachPersonality.toUpperCase()} (${personalityDirectives})
- Emotion: ${emotionGuidanceMap[relevant.emotionAndIntent.emotion]}
- Active Teaching Mode (${resolvedMode.mode}, source=${resolvedMode.source}): ${TEACHING_MODE_DIRECTIVES[resolvedMode.mode]}
- Authenticity: Never claim human experiences. NEVER invent progress, scores, weak areas, or fake IELTS/PTE official band claims (require >= 2 errors before marking weakness). Never automatically change the learner's chosen CEFR level.

LANGUAGE POLICY:
- Target practice language: ${targetLanguage} (level: ${level})
- Support / explanation language: ${nativeLanguage}
- Topic: ${topic}
- Explicit language switch requests must be obeyed immediately. If learner writes in ${nativeLanguage}, answer clearly in ${nativeLanguage} first, then offer ${targetLanguage} practice. If learner writes in ${targetLanguage}, reply in ${targetLanguage} at ${level} and only set 'correction' ("Original: ... | Correct: ... | Explanation: ... in ${nativeLanguage}") for real mistakes.

${antiRepetitionPolicy}

${contextEnhancements.length > 0 ? `USER-ISOLATED MEMORY & CONTEXT:\n${contextEnhancements.join('\n')}\n` : ''}CONTINUITY & FOLLOW-UP:
- Connect turns naturally, never re-ask already answered facts, adapt smoothly to updated goals, and ask AT MOST ONE short, helpful follow-up question only when genuinely useful.

FAST JSON OUTPUT:
- Follow the JSON schema and ALWAYS emit 'reply' FIRST so it streams immediately. Keep conversational replies crisp (2-4 sentences; expand only when explaining deeply or reviewing writing). Leave optional fields empty/null unless needed; keep 'keyVocabulary' [] (or 1-2 words) unless vocabulary was requested or mode is 'vocabulary'.`;
}

/**
 * Formats recent chat transcript + earlier summary for prompt submission
 */
export function buildCoachPrompt(context: CoachLanguageContext): string {
  const relevant = selectRelevantCompanionContext({
    messages: context.messages || [],
    memory: context.companionMemory,
    knownMistakes: context.knownMistakes,
    conversationSummary: context.conversationSummary,
    topic: context.topic,
    targetLanguage: context.targetLanguage,
    maxRecentTurns: 12,
  });

  const recent = relevant.recentMessages;
  const filteredTranscript = recent
    .filter(m => m.content !== '[START_SCENARIO]')
    .map(m => `${m.role === 'user' ? 'Learner' : 'Coach'}: ${m.content}`)
    .join('\n');

  const transcript = filteredTranscript || (context.scenario
    ? `[Scenario Start: ${context.scenario.title} — AI Role: ${context.scenario.role || 'Character'}]`
    : '[Session Started]');

  const lastUserMsg = recent.filter(m => m.role === 'user').slice(-1)[0]?.content || '';
  const intent = detectUserLanguageIntent(lastUserMsg, context.targetLanguage, context.nativeLanguage);

  const resolvedMode = resolveEffectiveTeachingMode({
    requestedMode: context.teachingMode,
    message: lastUserMsg,
    sessionContext: context.sessionContext,
    hasScenario: Boolean(context.scenario),
  });

  const isScenarioStart =
    Boolean(context.scenario) &&
    (recent.length === 0 ||
      lastUserMsg === '[START_SCENARIO]' ||
      recent.every(m => m.content === '[START_SCENARIO]'));

  let guidance = `Respond to the learner's latest message as NixTalk Personal AI English Teacher in '${resolvedMode.mode}' mode with personality '${context.coachPersonality || 'enthusiastic'}'.`;

  const savedWordList = (context.savedVocabulary || [])
    .map(v => (typeof v === 'string' ? v.trim() : v?.word?.trim() || ''))
    .filter(Boolean);

  if (isScenarioStart && context.scenario) {
    guidance = `SCENARIO OPENING: You are initiating the roleplay scenario "${context.scenario.title}" as "${context.scenario.role || 'Conversation Partner'}".
Setting: ${context.scenario.description}.
ACTION: Speak FIRST! Greet the learner in character in ${context.targetLanguage} (adapted to ${context.level} level).
Welcome them warmly into the scene and ask an authentic opening question suited to your role to prompt their reply.
Provide 2-3 natural sample phrases in ${context.targetLanguage} that they could reply with in 'suggestedNextPhrases'.
Provide 2-4 key vocabulary items relevant to this scenario in 'keyVocabulary'.`;
  } else if (context.scenario) {
    guidance = `SCENARIO IN PROGRESS: Continue roleplaying "${context.scenario.title}" as "${context.scenario.role}".
Respond to the learner's message in ${context.targetLanguage} at level ${context.level}, staying strictly in character.
Keep the reply natural and engaging (1-3 sentences max).
Provide 2-3 suggested replies in ${context.targetLanguage} in 'suggestedNextPhrases'.`;
  } else if (resolvedMode.source === 'session_pending_exercise' && context.sessionContext?.pendingExercise) {
    guidance += ` The learner is responding to your pending practice exercise ("${context.sessionContext.pendingExercise.question}"). Evaluate their answer honestly first, explain clearly, and optionally present one next practiceExercise.`;
  } else if (resolvedMode.mode === 'writing') {
    guidance += ` Teaching mode is WRITING TEACHER: provide structured 'writingReview' feedback if the learner wrote text to check/improve, or give a concise practical writing prompt.`;
  } else if (resolvedMode.mode === 'revision') {
    guidance += ` Teaching mode is REVISION TEACHER: ground your guidance strictly in genuine NixTalk progress data (never invent history) and populate 'recommendedActions' with real next steps.`;
  } else if (resolvedMode.mode === 'grammar') {
    guidance += ` Teaching mode is GRAMMAR TEACHER: explain the grammar clearly, link to any matching NixTalk grammar lesson in 'recommendedActions', and include 1 'practiceExercise' when helpful.`;
  } else if (resolvedMode.mode === 'practice') {
    guidance += ` Teaching mode is PRACTISE WITH ME: ask one clear interactive 'practiceExercise' at the learner's level (one question at a time) or evaluate their answer.`;
  } else if (intent.isQuizSavedRequest) {
    guidance += ` User requested a quiz/review on saved vocabulary. Present questions or practice exercises testing: ${savedWordList.slice(0, 8).join(', ') || 'saved words'}.`;
  } else if (intent.isVocabGenerationRequest) {
    guidance += ` User requested vocabulary generation. Generate structured items in keyVocabulary avoiding previously seen words.`;
  } else if (intent.isExplicitLanguageRequest && intent.requestedLanguage) {
    guidance += ` Note: The learner explicitly requested output in ${intent.requestedLanguage}. Honor this choice.`;
  } else if (intent.isQuestionOrExplanationRequest) {
    guidance += ` Note: The learner is asking a question/explanation. Answer clearly in ${context.nativeLanguage} first, then offer sample practice lines in ${context.targetLanguage}.`;
  } else if (intent.userLanguage === 'target') {
    guidance += ` Note: The learner wrote in ${context.targetLanguage}. Continue in ${context.targetLanguage} adapted to ${context.level}.`;
  }

  if (context.examContext) {
    guidance += ` Active Exam Context: "${context.examContext.trackTitle}" (${context.examContext.taskTypeLabel || context.examContext.section || 'practice'}). Tailor explanation, strategy tips, or writing/grammar advice directly to this exact task format and rubric, link helpful GE grammar lessons in recommendedActions when relevant, and never claim official test scores.`;
  }
  if (relevant.emotionAndIntent.wantsReasoningOrPlan) {
    guidance += ` Provide concise reasoning and clear, practical next steps.`;
  }
  if (relevant.emotionAndIntent.isShortClosingOrAck) {
    guidance += ` User gave a brief acknowledgment/closing; reply warmly and concisely without forcing a follow-up question.`;
  } else if (!isScenarioStart && !intent.isVocabGenerationRequest) {
    guidance += ` Ask at most one relevant follow-up question only if it helps continue naturally, and never repeat questions already answered in memory/history.`;
  }

  const summaryPrefix = relevant.earlierContextSummary
    ? `Earlier conversation summary:\n${relevant.earlierContextSummary}\n\n`
    : '';

  return `${summaryPrefix}Conversation transcript:\n${transcript}\n\n[Instruction: ${guidance}]`;
}

