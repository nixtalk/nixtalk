export type MemoryCategory = 'goal' | 'preference' | 'fact' | 'mistake' | 'topic' | 'mastered';

export type TeachingModeId =
  | 'auto'
  | 'explain'
  | 'practice'
  | 'conversation'
  | 'grammar'
  | 'writing'
  | 'vocabulary'
  | 'revision';

export interface CoachPendingExercise {
  id: string;
  question: string;
  exerciseType: 'multiple_choice' | 'fill_in_blank' | 'sentence_correction' | 'open_response';
  options?: string[];
  correctAnswer?: string;
  acceptableAnswers?: string[];
  hint?: string;
  explanation?: string;
  grammarTopicId?: string;
  difficulty?: string;
  answeredCorrectly?: boolean;
  learnerResponse?: string;
}

export interface CoachSessionContext {
  teachingMode: TeachingModeId;
  currentTopic?: string;
  lastExplainedConcept?: string;
  pendingExercise?: CoachPendingExercise | null;
  inSessionMistakes?: string[];
  inSessionCorrectTopics?: string[];
  activeActivity?: string;
  updatedAt?: string;
}

export interface WeaknessEvidenceEntry {
  label: string;
  mistakeCount: number;
  correctCount: number;
  lastSeenAt: string;
}

export interface CompanionMemoryItem {
  id: string;
  category: MemoryCategory;
  text: string;
  updatedAt: string;
  source?: 'user' | 'companion';
}

export type LearnLevelTier = 'Beginner (A1-A2)' | 'Intermediate (B1-B2)' | 'Advanced (C1-C2)';

export function normalizeLearnLevel(rawLevel?: string | null, language = 'English'): string {
  const clean = typeof rawLevel === 'string' ? rawLevel.trim() : '';
  const langLower = (language || 'English').trim().toLowerCase();
  if (langLower === 'japanese' && /^jlpt\s*n[1-5]$/i.test(clean)) {
    return clean.toUpperCase().replace(/\s+/, ' ');
  }
  const lower = clean.toLowerCase();
  if (!lower) return 'Beginner (A1-A2)';
  if (
    lower.includes('c1') ||
    lower.includes('c2') ||
    lower.includes('advanced') ||
    lower.includes('proficient')
  ) {
    return 'Advanced (C1-C2)';
  }
  if (
    lower.includes('b1') ||
    lower.includes('b2') ||
    lower.includes('intermediate')
  ) {
    return 'Intermediate (B1-B2)';
  }
  if (
    lower.includes('a1') ||
    lower.includes('a2') ||
    lower.includes('beginner') ||
    lower.includes('elementary')
  ) {
    return 'Beginner (A1-A2)';
  }
  return 'Beginner (A1-A2)';
}

export type CoachPersonalityId =
  | 'teacher'
  | 'friendly'
  | 'motivational'
  | 'direct'
  | 'playful';

export type LegacyCoachPersonalityId = 'enthusiastic' | 'calm' | 'playful';

export type AnyCoachPersonalityId = CoachPersonalityId | LegacyCoachPersonalityId;

export type DefaultTeachingPreference =
  | 'smart_auto'
  | 'explanation_first'
  | 'practice_focused';

export interface CoachPersonalityOption {
  id: CoachPersonalityId;
  label: string;
  description: string;
  recommended?: boolean;
}

export const COACH_PERSONALITY_OPTIONS: CoachPersonalityOption[] = [
  {
    id: 'teacher',
    label: 'Teacher',
    description: 'Clear, structured, patient guidance with practical examples.',
    recommended: true,
  },
  {
    id: 'friendly',
    label: 'Friendly',
    description: 'Warm, relaxed, and encouraging like a supportive partner.',
  },
  {
    id: 'motivational',
    label: 'Motivational',
    description: 'Goal-focused encouragement that builds momentum and confidence.',
  },
  {
    id: 'direct',
    label: 'Direct',
    description: 'Concise, clear answers and crisp corrections with minimal fluff.',
  },
  {
    id: 'playful',
    label: 'Playful',
    description: 'Lighthearted, engaging, and memorable while staying accurate.',
  },
];

export interface TeachingPreferenceOption {
  id: DefaultTeachingPreference;
  label: string;
  description: string;
  recommended?: boolean;
}

export const DEFAULT_TEACHING_PREFERENCE_OPTIONS: TeachingPreferenceOption[] = [
  {
    id: 'smart_auto',
    label: 'Smart Auto',
    description: 'Automatically adapts to whatever you ask in natural language.',
    recommended: true,
  },
  {
    id: 'explanation_first',
    label: 'Explanation First',
    description: 'Leans toward clear step-by-step explanations when requests are open-ended.',
  },
  {
    id: 'practice_focused',
    label: 'Practice Focused',
    description: 'Leans toward interactive exercises and quick practice when requests are open-ended.',
  },
];

/**
 * Normalizes current and legacy coach personality identifiers into one of the 5 NixCoach 2.0 personalities.
 */
export function normalizeCoachPersonality(raw: unknown): CoachPersonalityId {
  const value = typeof raw === 'string' ? raw.trim().toLowerCase() : '';
  if (
    value === 'teacher' ||
    value === 'friendly' ||
    value === 'motivational' ||
    value === 'direct' ||
    value === 'playful'
  ) {
    return value;
  }
  if (value === 'enthusiastic') return 'friendly';
  if (value === 'calm') return 'teacher';
  return 'teacher';
}

/**
 * Maps any NixCoach personality into the compact visual mood used by AnimatedNixRobot.
 */
export function toRobotVisualPersonality(raw: unknown): 'enthusiastic' | 'calm' | 'playful' {
  const normalized = normalizeCoachPersonality(raw);
  if (normalized === 'playful') return 'playful';
  if (normalized === 'teacher' || normalized === 'direct') return 'calm';
  return 'enthusiastic';
}

/**
 * Normalizes optional default teaching preference (defaults to 'smart_auto').
 */
export function normalizeDefaultTeachingPreference(raw: unknown): DefaultTeachingPreference {
  const value = typeof raw === 'string' ? raw.trim().toLowerCase() : '';
  if (value === 'explanation_first' || value === 'practice_focused' || value === 'smart_auto') {
    return value;
  }
  return 'smart_auto';
}

export interface CompanionMemoryProfile {
  userId: string;
  personality: AnyCoachPersonalityId;
  defaultTeachingPreference?: DefaultTeachingPreference;
  frequentMistakes: string[];
  masteredWordsCount: number;
  lastActiveTopic?: string;
  lastActiveLanguage?: string;
  preferredStyle?: string;
  preferredExplanationLanguage?: string;
  preferredTeachingMode?: TeachingModeId;
  currentLevel?: string;
  learnOnboardingCompleted?: boolean;
  learnGoals?: string[];
  recentPracticeWeaknesses?: string[];
  masteredConcepts?: string[];
  resolvedWeaknesses?: string[];
  weaknessEvidence?: Record<string, WeaknessEvidenceEntry>;
  studiedTopics?: string[];
  recentSubjects?: string[];
  learningGoals?: CompanionMemoryItem[];
  approvedPreferences?: CompanionMemoryItem[];
  answeredFacts?: CompanionMemoryItem[];
  progressSummary?: string;
  conversationSummaries?: Record<string, string>;
  updatedAt?: any;
}

export interface CompanionEmotionAndIntent {
  emotion: 'frustrated' | 'confused' | 'anxious' | 'sad' | 'excited' | 'proud' | 'neutral';
  wantsReasoningOrPlan: boolean;
  isShortClosingOrAck: boolean;
  isCorrectionOrClarification: boolean;
  answeredSignals: string[];
}

export interface RelevantCompanionContext {
  recentMessages: Array<{ role: 'user' | 'model'; content: string }>;
  earlierContextSummary: string;
  relevantGoals: string[];
  relevantPreferences: string[];
  relevantAnsweredFacts: string[];
  relevantMistakes: string[];
  masteredConcepts: string[];
  resolvedWeaknesses: string[];
  studiedTopics: string[];
  preferredStyle: string;
  progressSummary: string;
  emotionAndIntent: CompanionEmotionAndIntent;
}

const MAX_ITEMS_PER_CATEGORY = 15;
const MAX_ITEM_CHARS = 220;

export function sanitizeMemoryText(text: unknown): string {
  if (typeof text !== 'string') return '';
  return text.replace(/\s+/g, ' ').trim().slice(0, MAX_ITEM_CHARS);
}

function makeMemoryId(category: MemoryCategory, text: string): string {
  const slug = text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 28);
  const hash = Array.from(text).reduce((acc, ch) => ((acc * 31 + ch.charCodeAt(0)) >>> 0), 7);
  return `${category}_${slug || 'note'}_${hash.toString(36)}`;
}

function normalizeItemList(
  rawList: unknown,
  category: MemoryCategory
): CompanionMemoryItem[] {
  if (!Array.isArray(rawList)) return [];
  const seen = new Set<string>();
  const out: CompanionMemoryItem[] = [];

  for (const entry of rawList) {
    if (typeof entry === 'string') {
      const clean = sanitizeMemoryText(entry);
      if (!clean) continue;
      const key = clean.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      out.push({
        id: makeMemoryId(category, clean),
        category,
        text: clean,
        updatedAt: new Date().toISOString(),
        source: 'user',
      });
    } else if (entry && typeof entry === 'object') {
      const clean = sanitizeMemoryText((entry as any).text);
      if (!clean) continue;
      const key = clean.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      out.push({
        id:
          typeof (entry as any).id === 'string' && (entry as any).id.trim()
            ? (entry as any).id.trim().slice(0, 80)
            : makeMemoryId(category, clean),
        category,
        text: clean,
        updatedAt:
          typeof (entry as any).updatedAt === 'string'
            ? (entry as any).updatedAt
            : new Date().toISOString(),
        source: (entry as any).source === 'companion' ? 'companion' : 'user',
      });
    }
    if (out.length >= MAX_ITEMS_PER_CATEGORY) break;
  }

  return out;
}

function normalizeStringArray(raw: unknown, maxItems = 12): string[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of raw) {
    const clean = sanitizeMemoryText(item);
    if (!clean) continue;
    const key = clean.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(clean);
    if (out.length >= maxItems) break;
  }
  return out;
}

const VALID_TEACHING_MODES = new Set<TeachingModeId>([
  'auto',
  'explain',
  'practice',
  'conversation',
  'grammar',
  'writing',
  'vocabulary',
  'revision',
]);

export function normalizeTeachingMode(raw: unknown): TeachingModeId {
  if (typeof raw === 'string' && VALID_TEACHING_MODES.has(raw as TeachingModeId)) {
    return raw as TeachingModeId;
  }
  return 'auto';
}

export function normalizeCoachSessionContext(raw: unknown): CoachSessionContext {
  const obj = raw && typeof raw === 'object' ? (raw as Record<string, any>) : {};
  const pe = obj.pendingExercise && typeof obj.pendingExercise === 'object' ? obj.pendingExercise : null;
  const validExTypes = new Set(['multiple_choice', 'fill_in_blank', 'sentence_correction', 'open_response']);
  const pendingExercise: CoachPendingExercise | null =
    pe && typeof pe.question === 'string' && pe.question.trim()
      ? {
          id: typeof pe.id === 'string' && pe.id.trim() ? pe.id.slice(0, 64) : `ex_${Date.now()}`,
          question: pe.question.trim().slice(0, 600),
          exerciseType: validExTypes.has(pe.exerciseType) ? pe.exerciseType : 'open_response',
          options: Array.isArray(pe.options)
            ? pe.options.filter((o: any) => typeof o === 'string' && o.trim()).slice(0, 6)
            : undefined,
          correctAnswer: typeof pe.correctAnswer === 'string' ? pe.correctAnswer.trim().slice(0, 220) : undefined,
          acceptableAnswers: Array.isArray(pe.acceptableAnswers)
            ? pe.acceptableAnswers.filter((a: any) => typeof a === 'string' && a.trim()).slice(0, 6)
            : undefined,
          hint: typeof pe.hint === 'string' ? pe.hint.trim().slice(0, 300) : undefined,
          explanation: typeof pe.explanation === 'string' ? pe.explanation.trim().slice(0, 400) : undefined,
          grammarTopicId: typeof pe.grammarTopicId === 'string' ? pe.grammarTopicId.trim().slice(0, 64) : undefined,
          difficulty: typeof pe.difficulty === 'string' ? pe.difficulty.trim().slice(0, 40) : undefined,
          answeredCorrectly: typeof pe.answeredCorrectly === 'boolean' ? pe.answeredCorrectly : undefined,
          learnerResponse: typeof pe.learnerResponse === 'string' ? pe.learnerResponse.slice(0, 400) : undefined,
        }
      : null;

  return {
    teachingMode: normalizeTeachingMode(obj.teachingMode),
    currentTopic: sanitizeMemoryText(obj.currentTopic) || undefined,
    lastExplainedConcept: sanitizeMemoryText(obj.lastExplainedConcept) || undefined,
    pendingExercise,
    inSessionMistakes: normalizeStringArray(obj.inSessionMistakes, 8),
    inSessionCorrectTopics: normalizeStringArray(obj.inSessionCorrectTopics, 8),
    activeActivity: sanitizeMemoryText(obj.activeActivity) || undefined,
    updatedAt: typeof obj.updatedAt === 'string' ? obj.updatedAt : undefined,
  };
}

export function normalizeCompanionMemory(
  raw: Partial<CompanionMemoryProfile> | Record<string, any> | null | undefined,
  userId: string
): CompanionMemoryProfile {
  const personality: CoachPersonalityId = normalizeCoachPersonality(raw?.personality);
  const defaultTeachingPreference: DefaultTeachingPreference | undefined =
    raw?.defaultTeachingPreference
      ? normalizeDefaultTeachingPreference(raw.defaultTeachingPreference)
      : undefined;

  const conversationSummaries: Record<string, string> = {};
  if (raw?.conversationSummaries && typeof raw.conversationSummaries === 'object') {
    for (const [k, v] of Object.entries(raw.conversationSummaries).slice(0, 20)) {
      if (typeof k === 'string' && typeof v === 'string' && v.trim()) {
        conversationSummaries[k.slice(0, 128)] = v.trim().slice(0, 500);
      }
    }
  }

  const weaknessEvidence: Record<string, WeaknessEvidenceEntry> = {};
  if (raw?.weaknessEvidence && typeof raw.weaknessEvidence === 'object') {
    for (const [k, val] of Object.entries(raw.weaknessEvidence).slice(0, 30)) {
      if (val && typeof val === 'object' && typeof (val as any).label === 'string') {
        const cleanLabel = sanitizeMemoryText((val as any).label);
        if (!cleanLabel) continue;
        weaknessEvidence[k.slice(0, 64)] = {
          label: cleanLabel,
          mistakeCount: Math.max(0, Number((val as any).mistakeCount) || 0),
          correctCount: Math.max(0, Number((val as any).correctCount) || 0),
          lastSeenAt:
            typeof (val as any).lastSeenAt === 'string'
              ? (val as any).lastSeenAt
              : new Date().toISOString(),
        };
      }
    }
  }

  return {
    userId,
    personality,
    defaultTeachingPreference,
    frequentMistakes: normalizeStringArray(raw?.frequentMistakes, 12),
    masteredWordsCount:
      typeof raw?.masteredWordsCount === 'number' && Number.isFinite(raw.masteredWordsCount)
        ? Math.max(0, raw.masteredWordsCount)
        : 0,
    lastActiveTopic: sanitizeMemoryText(raw?.lastActiveTopic) || undefined,
    lastActiveLanguage: sanitizeMemoryText(raw?.lastActiveLanguage) || undefined,
    preferredStyle: sanitizeMemoryText(raw?.preferredStyle) || undefined,
    preferredExplanationLanguage: sanitizeMemoryText(raw?.preferredExplanationLanguage) || undefined,
    preferredTeachingMode: raw?.preferredTeachingMode
      ? normalizeTeachingMode(raw.preferredTeachingMode)
      : undefined,
    currentLevel: sanitizeMemoryText(raw?.currentLevel) || undefined,
    learnOnboardingCompleted:
      typeof raw?.learnOnboardingCompleted === 'boolean'
        ? raw.learnOnboardingCompleted
        : undefined,
    learnGoals: normalizeStringArray(raw?.learnGoals, 8),
    recentPracticeWeaknesses: normalizeStringArray(raw?.recentPracticeWeaknesses, 10),
    masteredConcepts: normalizeStringArray(raw?.masteredConcepts, 20),
    resolvedWeaknesses: normalizeStringArray(raw?.resolvedWeaknesses, 15),
    weaknessEvidence,
    studiedTopics: normalizeStringArray(raw?.studiedTopics, 15),
    recentSubjects: normalizeStringArray(raw?.recentSubjects, 15),
    learningGoals: normalizeItemList(raw?.learningGoals, 'goal'),
    approvedPreferences: normalizeItemList(raw?.approvedPreferences, 'preference'),
    answeredFacts: normalizeItemList(raw?.answeredFacts, 'fact'),
    progressSummary: sanitizeMemoryText(raw?.progressSummary) || undefined,
    conversationSummaries,
    updatedAt: raw?.updatedAt,
  };
}

export function upsertCompanionMemoryItem(
  profile: CompanionMemoryProfile,
  category: MemoryCategory,
  rawText: string,
  source: 'user' | 'companion' = 'user'
): CompanionMemoryProfile {
  const clean = sanitizeMemoryText(rawText);
  if (!clean) return profile;

  const next = normalizeCompanionMemory(profile, profile.userId);
  const nowIso = new Date().toISOString();

  if (category === 'mistake') {
    const filtered = next.frequentMistakes.filter(
      m => m.toLowerCase() !== clean.toLowerCase()
    );
    next.frequentMistakes = [clean, ...filtered].slice(0, MAX_ITEMS_PER_CATEGORY);
    return next;
  }

  if (category === 'mastered') {
    const existing = next.masteredConcepts || [];
    const filtered = existing.filter(m => m.toLowerCase() !== clean.toLowerCase());
    next.masteredConcepts = [clean, ...filtered].slice(0, 20);
    return next;
  }

  if (category === 'topic') {
    const existing = next.studiedTopics || [];
    const filtered = existing.filter(t => t.toLowerCase() !== clean.toLowerCase());
    next.studiedTopics = [clean, ...filtered].slice(0, MAX_ITEMS_PER_CATEGORY);
    next.recentSubjects = [clean, ...(next.recentSubjects || []).filter(t => t.toLowerCase() !== clean.toLowerCase())].slice(0, MAX_ITEMS_PER_CATEGORY);
    return next;
  }

  const field =
    category === 'goal'
      ? 'learningGoals'
      : category === 'preference'
      ? 'approvedPreferences'
      : 'answeredFacts';

  const currentList = next[field] || [];
  const filtered = currentList.filter(item => item.text.toLowerCase() !== clean.toLowerCase());
  const newItem: CompanionMemoryItem = {
    id: makeMemoryId(category, clean),
    category,
    text: clean,
    updatedAt: nowIso,
    source,
  };
  next[field] = [newItem, ...filtered].slice(0, MAX_ITEMS_PER_CATEGORY);
  return next;
}

export function updateCompanionMemoryItem(
  profile: CompanionMemoryProfile,
  category: MemoryCategory,
  targetIdOrValue: string,
  newText: string
): CompanionMemoryProfile {
  const clean = sanitizeMemoryText(newText);
  if (!clean) return profile;

  const next = normalizeCompanionMemory(profile, profile.userId);
  if (category === 'mistake') {
    next.frequentMistakes = next.frequentMistakes.map(m =>
      m === targetIdOrValue ? clean : m
    );
    return next;
  }
  if (category === 'mastered') {
    next.masteredConcepts = (next.masteredConcepts || []).map(m =>
      m === targetIdOrValue ? clean : m
    );
    return next;
  }
  if (category === 'topic') {
    next.studiedTopics = (next.studiedTopics || []).map(t =>
      t === targetIdOrValue ? clean : t
    );
    return next;
  }

  const field =
    category === 'goal'
      ? 'learningGoals'
      : category === 'preference'
      ? 'approvedPreferences'
      : 'answeredFacts';

  next[field] = (next[field] || []).map(item =>
    item.id === targetIdOrValue
      ? { ...item, text: clean, updatedAt: new Date().toISOString(), source: 'user' }
      : item
  );
  return next;
}

export function deleteCompanionMemoryItem(
  profile: CompanionMemoryProfile,
  category: MemoryCategory,
  targetIdOrValue: string
): CompanionMemoryProfile {
  const next = normalizeCompanionMemory(profile, profile.userId);
  if (category === 'mistake') {
    next.frequentMistakes = next.frequentMistakes.filter(m => m !== targetIdOrValue);
    return next;
  }
  if (category === 'mastered') {
    next.masteredConcepts = (next.masteredConcepts || []).filter(m => m !== targetIdOrValue);
    return next;
  }
  if (category === 'topic') {
    next.studiedTopics = (next.studiedTopics || []).filter(t => t !== targetIdOrValue);
    next.recentSubjects = (next.recentSubjects || []).filter(t => t !== targetIdOrValue);
    return next;
  }

  const field =
    category === 'goal'
      ? 'learningGoals'
      : category === 'preference'
      ? 'approvedPreferences'
      : 'answeredFacts';

  next[field] = (next[field] || []).filter(item => item.id !== targetIdOrValue);
  return next;
}

function makeEvidenceKey(label: string): string {
  return label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 48);
}

/**
 * Records a mistake observation without falsely labeling a learner weak after a single mistake.
 * Requires >= 2 recorded mistakes on a pattern/concept before adding it to durable frequentMistakes.
 */
export function recordMistakeEvidence(
  profile: CompanionMemoryProfile,
  conceptOrPattern: string
): CompanionMemoryProfile {
  const clean = sanitizeMemoryText(conceptOrPattern);
  if (!clean) return profile;
  const next = normalizeCompanionMemory(profile, profile.userId);
  const key = makeEvidenceKey(clean);
  if (!key) return next;

  const evidence = { ...(next.weaknessEvidence || {}) };
  const prev = evidence[key];
  const nowIso = new Date().toISOString();
  const nextMistakeCount = (prev?.mistakeCount || 0) + 1;
  evidence[key] = {
    label: prev?.label || clean,
    mistakeCount: nextMistakeCount,
    correctCount: prev?.correctCount || 0,
    lastSeenAt: nowIso,
  };
  next.weaknessEvidence = evidence;

  if (nextMistakeCount >= 2) {
    const label = evidence[key].label;
    const lower = label.toLowerCase();
    next.frequentMistakes = [
      label,
      ...next.frequentMistakes.filter(m => m.toLowerCase() !== lower),
    ].slice(0, MAX_ITEMS_PER_CATEGORY);
    next.resolvedWeaknesses = (next.resolvedWeaknesses || []).filter(
      r => r.toLowerCase() !== lower
    );
  }
  return next;
}

/**
 * Records accurate learner performance on a concept. Once >= 2 accurate demonstrations exist,
 * promotes the concept to masteredConcepts and reconsiders/resolves outdated frequentMistakes entries.
 */
export function recordSuccessEvidence(
  profile: CompanionMemoryProfile,
  conceptOrPattern: string
): CompanionMemoryProfile {
  const clean = sanitizeMemoryText(conceptOrPattern);
  if (!clean) return profile;
  const next = normalizeCompanionMemory(profile, profile.userId);
  const key = makeEvidenceKey(clean);
  if (!key) return next;

  const evidence = { ...(next.weaknessEvidence || {}) };
  const prev = evidence[key];
  const nowIso = new Date().toISOString();
  const nextCorrectCount = (prev?.correctCount || 0) + 1;
  const label = prev?.label || clean;

  evidence[key] = {
    label,
    mistakeCount: prev?.mistakeCount || 0,
    correctCount: nextCorrectCount,
    lastSeenAt: nowIso,
  };
  next.weaknessEvidence = evidence;

  if (nextCorrectCount >= 2) {
    const lower = label.toLowerCase();
    next.masteredConcepts = [
      label,
      ...(next.masteredConcepts || []).filter(c => c.toLowerCase() !== lower),
    ].slice(0, 20);

    const matchingWeaknesses = next.frequentMistakes.filter(
      m => m.toLowerCase() === lower || m.toLowerCase().includes(lower) || lower.includes(m.toLowerCase())
    );
    if (matchingWeaknesses.length > 0) {
      next.frequentMistakes = next.frequentMistakes.filter(
        m => !matchingWeaknesses.includes(m)
      );
      next.resolvedWeaknesses = Array.from(
        new Set([...matchingWeaknesses, ...(next.resolvedWeaknesses || [])])
      ).slice(0, 15);
    }
  }

  return next;
}

/**
 * Detects user emotion cues, reasoning/planning intent, and facts already answered in recent messages.
 */
export function detectCompanionEmotionAndIntent(
  lastUserMsg: string,
  history: Array<{ role: 'user' | 'model'; content: string }> = []
): CompanionEmotionAndIntent {
  const text = (lastUserMsg || '').trim();
  const lower = text.toLowerCase();

  let emotion: CompanionEmotionAndIntent['emotion'] = 'neutral';
  if (
    /\b(frustrated|annoyed|stuck|hate this|keep failing|too hard|nothing works|giving up)\b/i.test(lower)
  ) {
    emotion = 'frustrated';
  } else if (
    /\b(sad|discouraged|overwhelmed|hopeless|embarrassed|ashamed|not good enough|terrible at)\b/i.test(
      lower
    )
  ) {
    emotion = 'sad';
  } else if (
    /\b(confused|don'?t understand|do not understand|lost|makes no sense|why does|how does)\b/i.test(lower)
  ) {
    emotion = 'confused';
  } else if (
    /\b(nervous|worried|anxious|scared|interview tomorrow|afraid)\b/i.test(lower)
  ) {
    emotion = 'anxious';
  } else if (
    /\b(excited|can'?t wait|love this|awesome|pumped|looking forward)\b/i.test(lower)
  ) {
    emotion = 'excited';
  } else if (
    /\b(finally got|passed|nailed|improved|understood it|did it)\b/i.test(lower)
  ) {
    emotion = 'proud';
  }

  const wantsReasoningOrPlan =
    /\b(plan|steps?|how should i|strategy|prepare|roadmap|compare|why|decide|decision|help me organize)\b/i.test(
      lower
    );

  const ackToken = '(?:thanks|thank you|thx|got it|ok|okay|bye|see you|sounds good|makes sense|cool|gracias|merci|arigato|all good|noted)';
  const isShortClosingOrAck =
    text.length <= 36 &&
    new RegExp(`^${ackToken}(?:[,\\s]+${ackToken})*[.!\\s]*$`, 'i').test(lower);

  const isCorrectionOrClarification =
    /\b(actually|i meant|not really|to clarify|correction|no,|instead of)\b/i.test(lower);

  // Extract concise user statements across turns so the companion knows what questions were already answered
  const answeredSignals: string[] = [];
  for (const msg of history) {
    if (msg.role !== 'user') continue;
    const content = (msg.content || '').trim();
    if (!content || content === '[START_SCENARIO]') continue;
    const matchGoal = content.match(
      /\b(?:i am|i'm|my goal is|i want to|i need to|preparing for|working as|my role is|my name is)\s+([^.!?\n]{4,90})/i
    );
    if (matchGoal?.[0]) {
      answeredSignals.push(sanitizeMemoryText(matchGoal[0]));
    }
  }

  return {
    emotion,
    wantsReasoningOrPlan,
    isShortClosingOrAck,
    isCorrectionOrClarification,
    answeredSignals: Array.from(new Set(answeredSignals)).slice(-6),
  };
}

/**
 * Deterministic lightweight summary of older conversation turns beyond the active sliding window
 * so multi-turn memory persists cleanly without increasing token costs or adding extra LLM calls.
 */
export function buildConversationRecapSummary(
  olderMessages: Array<{ role: 'user' | 'model'; content: string }>,
  existingSummary?: string
): string {
  const allUserSnippets = olderMessages
    .filter(m => m.role === 'user' && m.content && m.content !== '[START_SCENARIO]')
    .map(m => sanitizeMemoryText(m.content).slice(0, 90))
    .filter(Boolean);

  const selectedSnippets: string[] = [];
  if (allUserSnippets.length > 0) {
    selectedSnippets.push(allUserSnippets[0]);
  }
  const goalOrDecisionPattern = /\b(goal|want to|need to|preparing for|interview|level is|prefer|keep feedback)\b/i;
  for (const snippet of allUserSnippets.slice(1, -4)) {
    if (goalOrDecisionPattern.test(snippet) && !selectedSnippets.includes(snippet)) {
      selectedSnippets.push(snippet);
      if (selectedSnippets.length >= 3) break;
    }
  }
  for (const snippet of allUserSnippets.slice(-4)) {
    if (!selectedSnippets.includes(snippet)) {
      selectedSnippets.push(snippet);
    }
  }

  const parts: string[] = [];
  if (existingSummary && existingSummary.trim()) {
    parts.push(existingSummary.trim().slice(0, 220));
  }
  if (selectedSnippets.length > 0) {
    parts.push(`Earlier user points: ${selectedSnippets.slice(0, 6).join(' | ')}`);
  }
  return parts.join(' — ').slice(0, 480);
}

/**
 * Selects only the most relevant conversation slice + user-scoped memory for prompt construction.
 */
export function selectRelevantCompanionContext(params: {
  messages: Array<{ role: 'user' | 'model'; content: string }>;
  memory?: Partial<CompanionMemoryProfile> | null;
  knownMistakes?: string[];
  conversationSummary?: string;
  topic?: string;
  targetLanguage?: string;
  maxRecentTurns?: number;
}): RelevantCompanionContext {
  const maxRecentTurns = Math.max(4, Math.min(16, params.maxRecentTurns ?? 10));
  const allMsgs = Array.isArray(params.messages) ? params.messages : [];
  const splitIndex = Math.max(0, allMsgs.length - maxRecentTurns);
  const olderMessages = allMsgs.slice(0, splitIndex);
  const recentMessages = allMsgs.slice(splitIndex);

  const earlierContextSummary =
    olderMessages.length > 0 || params.conversationSummary
      ? buildConversationRecapSummary(olderMessages, params.conversationSummary)
      : '';

  const normalized = params.memory
    ? normalizeCompanionMemory(params.memory, params.memory.userId || '')
    : null;

  const topicWords = `${params.topic || ''} ${recentMessages.slice(-2).map(m => m.content).join(' ')}`
    .toLowerCase()
    .split(/\W+/)
    .filter(w => w.length > 2);

  const scoreByRelevance = (items: CompanionMemoryItem[] = [], limit: number): string[] => {
    const scored = items.map((item, idx) => {
      const lower = item.text.toLowerCase();
      const overlap = topicWords.reduce((acc, w) => (lower.includes(w) ? acc + 2 : acc), 0);
      // Recency + keyword relevance
      return { text: item.text, score: overlap + Math.max(0, items.length - idx) * 0.1 };
    });
    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, limit).map(s => s.text);
  };

  const mergedMistakes = Array.from(
    new Set([
      ...(params.knownMistakes || []).map(sanitizeMemoryText).filter(Boolean),
      ...(normalized?.frequentMistakes || []),
    ])
  ).slice(0, 5);

  const lastUserMsg =
    recentMessages.filter(m => m.role === 'user').slice(-1)[0]?.content || '';
  const emotionAndIntent = detectCompanionEmotionAndIntent(lastUserMsg, allMsgs);

  return {
    recentMessages,
    earlierContextSummary,
    relevantGoals: scoreByRelevance(normalized?.learningGoals, 4),
    relevantPreferences: scoreByRelevance(normalized?.approvedPreferences, 4),
    relevantAnsweredFacts: Array.from(
      new Set([
        ...scoreByRelevance(normalized?.answeredFacts, 5),
        ...emotionAndIntent.answeredSignals,
      ])
    ).slice(0, 6),
    relevantMistakes: mergedMistakes,
    masteredConcepts: (normalized?.masteredConcepts || []).slice(0, 8),
    resolvedWeaknesses: (normalized?.resolvedWeaknesses || []).slice(0, 6),
    studiedTopics: (normalized?.studiedTopics || []).slice(0, 6),
    preferredStyle: normalized?.preferredStyle || '',
    progressSummary: normalized?.progressSummary || '',
    emotionAndIntent,
  };
}
