import {
  collection,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  getDocs,
  query,
  where,
  orderBy,
  onSnapshot,
  serverTimestamp,
  addDoc,
  writeBatch,
  Unsubscribe,
} from 'firebase/firestore';
import { db, auth, handleFirestoreError, OperationType } from './firebase';
import { CURATED_COURSES, MASTER_VOCABULARY_CATALOG, Course, Lesson } from './courseCatalogData';
import { getLanguageCode } from './languageUtils';
import { consumeSseBuffer, CompanionMemoryNote } from './aiCoachStreamUtils';
import {
  AnyCoachPersonalityId,
  CoachPendingExercise,
  CoachSessionContext,
  CompanionMemoryProfile,
  CompanionMemoryItem,
  MemoryCategory,
  TeachingModeId,
  normalizeCoachSessionContext,
  normalizeCompanionMemory,
  upsertCompanionMemoryItem,
  updateCompanionMemoryItem,
  deleteCompanionMemoryItem,
} from './companionMemory';
import type {
  CoachRecommendedAction,
  CoachWritingReview,
  PersonalLearningContext,
  PersonalLearningPlan,
} from './personalTeacherEngine';
import type { ExamTeacherContext } from '../types/englishAcademy';

export type { CompanionMemoryItem, MemoryCategory, TeachingModeId, CoachSessionContext, CoachPendingExercise };

function stripUndefinedDeep<T>(value: T): T {
  if (Array.isArray(value)) {
    return value
      .filter(v => v !== undefined)
      .map(v => stripUndefinedDeep(v)) as unknown as T;
  }
  if (value && typeof value === 'object' && Object.getPrototypeOf(value) === Object.prototype) {
    const out: Record<string, any> = {};
    for (const [k, v] of Object.entries(value as Record<string, any>)) {
      if (v !== undefined) {
        out[k] = stripUndefinedDeep(v);
      }
    }
    return out as T;
  }
  return value;
}

export class AICoachRequestError extends Error {
  statusCode: number;
  retryable: boolean;

  constructor(message: string, statusCode = 500, retryable = false) {
    super(message);
    this.name = 'AICoachRequestError';
    this.statusCode = statusCode;
    this.retryable = retryable;
  }
}

async function getOptionalAuthHeaders(explicitToken?: string): Promise<Record<string, string>> {
  const token =
    explicitToken ||
    (await auth?.currentUser?.getIdToken().catch(() => null)) ||
    null;
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export interface UserVocabularyItem {
  id: string;
  userId: string;
  wordOrPhrase: string;
  pronunciation?: string;
  partOfSpeech?: string;
  meaning: string;
  targetLanguageCode: string;
  nativeLanguageCode: string;
  level?: string;
  context?: string;
  exampleSentence?: string;
  exampleTranslation?: string;
  personalNote?: string;
  source: 'ai_coach' | 'manual' | 'message_save' | 'academy_lesson';
  status: 'learning' | 'reviewed' | 'mastered';
  reviewCount: number;
  correctCount?: number;
  incorrectCount?: number;
  intervalDays: number;
  easeFactor: number;
  nextReviewAt?: any;
  lastReviewedAt?: any;
  usedInSentenceCount?: number;
  usedInSpeakingCount?: number;
  lastPracticedSentence?: string;
  lastUsedAt?: string;
  visual?: string; // URL to a relevant image for visual learning
  createdAt: any;
  updatedAt?: any;
}

export interface QuizResultItem {
  id: string;
  userId: string;
  quizType:
    | 'flashcards'
    | 'multiple_choice'
    | 'phrase_completion'
    | 'grammar'
    | 'sentence_building'
    | 'everyday_english'
    | 'speaking'
    | 'writing'
    | 'listening'
    | 'reading'
    | 'exam_practice';
  language?: string;
  targetLanguageCode?: string;
  nativeLanguageCode?: string;
  totalQuestions: number;
  correctCount: number;
  scorePercentage: number;
  durationSeconds?: number;
  timestamp: any;
}

export interface LearningSessionItem {
  id: string;
  userId: string;
  language?: string;
  targetLanguageCode?: string;
  nativeLanguageCode?: string;
  level: string;
  topic: string;
  activityType?: 'coach' | 'grammar' | 'sentence' | 'vocab_quiz' | 'everyday' | 'writing' | 'roleplay' | 'lesson';
  durationSeconds?: number;
  messageCount: number;
  summary: string;
  timestamp: any;
}

export interface WritingEvaluationRecord {
  id: string;
  userId: string;
  originalText: string;
  correctedText: string;
  score: number;
  feedback: string;
  grammaticalErrors: string[];
  vocabularySuggestions: string[];
  targetLanguage: string;
  nativeLanguage: string;
  level: string;
  activityType?: string;
  promptTitle?: string;
  trackType?: string;
  examTrackId?: string;
  isEstimatedExamPractice?: boolean;
  durationSeconds?: number;
  createdAt: any;
}

export interface AICoachReplyData {
  reply: string;
  teachingMode?: Exclude<TeachingModeId, 'auto'> | string;
  correction: string;
  grammarTip: string;
  suggestedNextPhrases: string[];
  keyVocabulary: {
    word: string;
    pronunciation?: string;
    partOfSpeech?: string;
    meaning: string;
    example: string;
    exampleTranslation?: string;
  }[];
  practiceExercise?: CoachPendingExercise | null;
  writingReview?: CoachWritingReview | null;
  recommendedActions?: CoachRecommendedAction[];
  adaptationReason?: string;
  sessionSummaryNote?: string;
  memoryNote?: CompanionMemoryNote | null;
  detectedMood?: string;
  detectedIntent?: string;
  preferenceSuggestion?: {
    learningLanguage?: string;
    explanationLanguage?: string;
    reason: string;
  } | null;
}

export interface AIExplainData {
  explanation: string;
  grammarBreakdown: string;
  alternatives: {
    expression: string;
    register: string;
    nuance: string;
  }[];
  exercise: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export interface WritingEvaluationData {
  correctedText: string;
  score: number;
  feedback: string;
  grammaticalErrors: string[];
  vocabularySuggestions: string[];
}

export interface LearnerAnalyticsData {
  userId: string;
  targetLanguage: string;
  weakGrammarTopics: string[];
  weakVocabulary: string[];
  masteryScore: number;
  totalPracticeTime: number;
  lastUpdated: any;
}

/**
 * SuperMemo (SM-2) Spaced Repetition Scheduling:
 * Calculates new interval and ease factor based on review recall outcome:
 * - quality 0: Incorrect / forgot (reset interval to 1 day)
 * - quality 1: Hard / hesitant (interval = 2-3 days)
 * - quality 2: Mastered / quick recall (interval grows exponentially by ease factor)
 */
export function calculateNextReviewSchedule(
  currentReviewCount: number,
  currentIntervalDays: number,
  currentEaseFactor: number,
  quality: 0 | 1 | 2
): {
  newReviewCount: number;
  newIntervalDays: number;
  newEaseFactor: number;
  newStatus: 'learning' | 'reviewed' | 'mastered';
  nextReviewDate: Date;
} {
  let newReviewCount = currentReviewCount + 1;
  let newIntervalDays = currentIntervalDays || 1;
  let newEaseFactor = currentEaseFactor || 2.5;

  if (quality === 0) {
    // Incorrect: restart interval
    newIntervalDays = 1;
    newEaseFactor = Math.max(1.3, newEaseFactor - 0.2);
  } else if (quality === 1) {
    // Hard: modest advance
    if (newReviewCount <= 1) newIntervalDays = 1;
    else if (newReviewCount === 2) newIntervalDays = 3;
    else newIntervalDays = Math.max(3, Math.round(newIntervalDays * 1.2));
  } else {
    // Correct/Easy: standard SM-2 exponential scaling
    if (newReviewCount <= 1) newIntervalDays = 1;
    else if (newReviewCount === 2) newIntervalDays = 4;
    else newIntervalDays = Math.round(newIntervalDays * newEaseFactor);
    newEaseFactor = Math.min(3.0, newEaseFactor + 0.1);
  }

  const newStatus: 'learning' | 'reviewed' | 'mastered' =
    newIntervalDays >= 7 ? 'mastered' : quality === 0 ? 'learning' : 'reviewed';

  const nextReviewDate = new Date();
  nextReviewDate.setDate(nextReviewDate.getDate() + newIntervalDays);

  return {
    newReviewCount,
    newIntervalDays,
    newEaseFactor,
    newStatus,
    nextReviewDate,
  };
}

const inFlightVocabSaves = new Map<string, Promise<string>>();

export function normalizeVocabularyKey(word: string, targetLang: string, _nativeLang?: string): string {
  const canonicalTarget = getLanguageCode(targetLang || 'en') || 'en';
  return `${word.trim().replace(/\s+/g, ' ').toLowerCase()}::${canonicalTarget}`;
}

/**
 * Legacy-compatible language matcher for saved user vocabulary items.
 * - Normalizes targetLanguageCode aliases ('en', 'en-US', 'English', 'EN', or missing -> 'en').
 * - Intentionally does NOT exclude records by nativeLanguageCode so switching explanation
 *   languages or reading older records with missing/different nativeLanguageCode never hides data.
 */
export function doesVocabItemMatchTargetLanguage(
  item: Pick<UserVocabularyItem, 'targetLanguageCode'> | Record<string, any> | null | undefined,
  requestedTargetLang?: string | null
): boolean {
  if (!requestedTargetLang || !requestedTargetLang.trim()) return true;
  const wantedCode = (getLanguageCode(requestedTargetLang.trim()) || requestedTargetLang.trim()).toLowerCase();
  const rawItemLang = String(item?.targetLanguageCode || '').trim();
  const itemCode = rawItemLang
    ? (getLanguageCode(rawItemLang) || rawItemLang).toLowerCase()
    : 'en';
  return itemCode === wantedCode;
}

export function filterLegacyCompatibleVocabulary(
  items: UserVocabularyItem[],
  requestedTargetLang?: string | null
): UserVocabularyItem[] {
  return (items || []).filter(item => doesVocabItemMatchTargetLanguage(item, requestedTargetLang));
}

/**
 * Save new or updated vocabulary entry to Firestore with case/whitespace-normalized deduplication
 */
export async function saveUserVocabulary(
  userId: string,
  entry: {
    wordOrPhrase: string;
    pronunciation?: string;
    partOfSpeech?: string;
    meaning: string;
    targetLanguageCode: string;
    nativeLanguageCode: string;
    level?: string;
    context?: string;
    exampleSentence?: string;
    exampleTranslation?: string;
    personalNote?: string;
    source?: 'ai_coach' | 'manual' | 'message_save' | 'academy_lesson';
    initialStatus?: 'learning' | 'reviewed' | 'mastered';
    visual?: string;
  }
): Promise<string> {
  const cleanWord = entry.wordOrPhrase.trim().replace(/\s+/g, ' ');
  const targetLang = (getLanguageCode(entry.targetLanguageCode.trim() || 'en') || entry.targetLanguageCode.trim() || 'en').toLowerCase();
  const nativeLang = (getLanguageCode(entry.nativeLanguageCode.trim() || 'en') || entry.nativeLanguageCode.trim() || 'en').toLowerCase();
  const dedupeKey = `${userId}::${normalizeVocabularyKey(cleanWord, targetLang)}`;

  const existingFlight = inFlightVocabSaves.get(dedupeKey);
  if (existingFlight) {
    return existingFlight;
  }

  const runSave = async (): Promise<string> => {
    const vocabCol = collection(db, 'users', userId, 'vocabulary_wishlist');
    const normWord = cleanWord.toLowerCase();

    try {
      // Check across the user's own vocabulary collection so legacy records with missing
      // or different nativeLanguageCode / targetLanguageCode aliases are reused instead of duplicated.
      const existingSnap = await getDocs(vocabCol);
      const matched = existingSnap.docs.find(d => {
        const docData = d.data() || {};
        const w = String(docData.wordOrPhrase || '').trim().replace(/\s+/g, ' ').toLowerCase();
        return w === normWord && doesVocabItemMatchTargetLanguage(docData, targetLang);
      });
      if (matched) {
        if (entry.initialStatus === 'mastered' && matched.data()?.status !== 'mastered') {
          await updateDoc(matched.ref, {
            status: 'mastered',
            updatedAt: serverTimestamp(),
          }).catch(() => {});
        }
        return matched.id;
      }
    } catch (checkErr) {
      console.warn('[saveUserVocabulary]: Duplicate pre-check notice:', checkErr);
    }

    const vocabId = `vocab_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
    const vocabRef = doc(db, 'users', userId, 'vocabulary_wishlist', vocabId);
    const desiredStatus = entry.initialStatus || 'learning';

    const data = {
      id: vocabId,
      userId,
      wordOrPhrase: cleanWord,
      normalizedWord: normWord,
      targetLanguageCode: targetLang,
      nativeLanguageCode: nativeLang,
      pronunciation: entry.pronunciation?.trim() || '',
      partOfSpeech: entry.partOfSpeech?.trim() || '',
      meaning: entry.meaning.trim(),
      level: entry.level?.trim() || '',
      context: entry.context?.trim() || '',
      exampleSentence: entry.exampleSentence?.trim() || '',
      exampleTranslation: entry.exampleTranslation?.trim() || '',
      personalNote: entry.personalNote?.trim() || '',
      source: entry.source || 'manual',
      visual: entry.visual || '',
      status: desiredStatus,
      reviewCount: desiredStatus === 'mastered' ? 1 : 0,
      correctCount: desiredStatus === 'mastered' ? 1 : 0,
      incorrectCount: 0,
      intervalDays: desiredStatus === 'mastered' ? 7 : 1,
      easeFactor: 2.5,
      nextReviewAt: new Date(Date.now() + (desiredStatus === 'mastered' ? 7 : 1) * 86400000).toISOString(),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    try {
      await setDoc(vocabRef, data);
      return vocabId;
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `users/${userId}/vocabulary_wishlist/${vocabId}`);
      throw err;
    }
  };

  const promise = runSave().finally(() => {
    inFlightVocabSaves.delete(dedupeKey);
  });
  inFlightVocabSaves.set(dedupeKey, promise);
  return promise;
}

/**
 * Update an existing vocabulary entry
 */
export async function updateUserVocabulary(
  userId: string,
  vocabId: string,
  updates: Partial<UserVocabularyItem>
): Promise<void> {
  const vocabRef = doc(db, 'users', userId, 'vocabulary_wishlist', vocabId);
  try {
    const cleanUpdates = stripUndefinedDeep(updates);
    await updateDoc(vocabRef, {
      ...cleanUpdates,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `users/${userId}/vocabulary_wishlist/${vocabId}`);
  }
}

/**
 * Record real sentence-writing or spoken usage of a vocabulary word in the user's Word Bank.
 * Never fabricates mastery: keeps learning status honest and increments real usage counters.
 */
export async function recordVocabularyUsage(
  userId: string,
  entry: {
    wordOrPhrase: string;
    meaning: string;
    targetLanguageCode: string;
    nativeLanguageCode: string;
    pronunciation?: string;
    partOfSpeech?: string;
    level?: string;
    exampleSentence?: string;
  },
  usageType: 'sentence' | 'speaking',
  practicedText?: string
): Promise<string> {
  if (!userId || userId === 'user_current') {
    throw new Error('Authentication required to record vocabulary usage.');
  }

  const vocabId = await saveUserVocabulary(userId, {
    wordOrPhrase: entry.wordOrPhrase,
    pronunciation: entry.pronunciation,
    partOfSpeech: entry.partOfSpeech,
    meaning: entry.meaning,
    targetLanguageCode: entry.targetLanguageCode,
    nativeLanguageCode: entry.nativeLanguageCode,
    level: entry.level,
    exampleSentence: entry.exampleSentence,
    source: 'academy_lesson',
    initialStatus: 'learning',
  });

  const vocabRef = doc(db, 'users', userId, 'vocabulary_wishlist', vocabId);
  try {
    const snap = await getDoc(vocabRef);
    const current = snap.exists() ? (snap.data() as Partial<UserVocabularyItem>) : {};
    const prevSentenceCount = Number(current.usedInSentenceCount || 0);
    const prevSpeakingCount = Number(current.usedInSpeakingCount || 0);
    const updates: Partial<UserVocabularyItem> = {
      usedInSentenceCount: usageType === 'sentence' ? prevSentenceCount + 1 : prevSentenceCount,
      usedInSpeakingCount: usageType === 'speaking' ? prevSpeakingCount + 1 : prevSpeakingCount,
      lastUsedAt: new Date().toISOString(),
    };
    if (practicedText && practicedText.trim()) {
      updates.lastPracticedSentence = practicedText.trim().slice(0, 400);
    }
    if (current.status === 'learning') {
      updates.status = 'reviewed';
    }
    await updateDoc(vocabRef, {
      ...updates,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `users/${userId}/vocabulary_wishlist/${vocabId}`);
  }
  return vocabId;
}

/**
 * Delete a vocabulary entry
 */
export async function deleteUserVocabulary(userId: string, vocabId: string): Promise<void> {
  const vocabRef = doc(db, 'users', userId, 'vocabulary_wishlist', vocabId);
  try {
    await deleteDoc(vocabRef);
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `users/${userId}/vocabulary_wishlist/${vocabId}`);
  }
}

/**
 * Real-time listener for user's vocabulary scoped safely by canonical targetLanguageCode.
 * Legacy records with missing/different nativeLanguageCode or targetLanguageCode aliases
 * ('English', 'en-US', 'EN') remain accessible without mutating user documents.
 */
export function subscribeToUserVocabulary(
  userId: string,
  targetLanguageCode: string,
  _nativeLanguageCode: string,
  onUpdate: (items: UserVocabularyItem[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const vocabCol = collection(db, 'users', userId, 'vocabulary_wishlist');

  return onSnapshot(
    vocabCol,
    snap => {
      const items: UserVocabularyItem[] = [];
      snap.forEach(d => {
        const raw = { id: d.id, ...(d.data() as any) } as UserVocabularyItem;
        if (doesVocabItemMatchTargetLanguage(raw, targetLanguageCode)) {
          items.push(raw);
        }
      });
      // In-memory sort by createdAt descending
      items.sort((a, b) => {
        const tA = a.createdAt?.toMillis ? a.createdAt.toMillis() : (a.createdAt ? new Date(a.createdAt).getTime() : 0);
        const tB = b.createdAt?.toMillis ? b.createdAt.toMillis() : (b.createdAt ? new Date(b.createdAt).getTime() : 0);
        return tB - tA;
      });
      onUpdate(items);
    },
    err => {
      console.error('Error subscribing to vocabulary:', err);
      if (onError) onError(err);
    }
  );
}

/**
 * Fetch vocabulary items due for review (SRS)
 */
export async function getVocabularyDueForReview(userId: string): Promise<UserVocabularyItem[]> {
  const vocabCol = collection(db, 'users', userId, 'vocabulary_wishlist');
  const now = new Date().toISOString();
  
  // Efficient query with where filter
  const q = query(vocabCol, where('nextReviewAt', '<=', now));
  
  try {
    const snap = await getDocs(q);
    const items: UserVocabularyItem[] = [];
    snap.forEach(d => {
      items.push({ id: d.id, ...(d.data() as any) });
    });
    return items;
  } catch (err) {
    console.warn('[getVocabularyDueForReview]: Query failed (check for missing index):', err);
    // Graceful fallback to memory filtering if index is missing (only for development)
    const allSnap = await getDocs(vocabCol);
    const fallbackItems: UserVocabularyItem[] = [];
    allSnap.forEach(d => {
      const data = d.data() as any;
      if (!data.nextReviewAt || data.nextReviewAt <= now) {
        fallbackItems.push({ id: d.id, ...data });
      }
    });
    return fallbackItems;
  }
}

/**
 * Record a completed quiz attempt
 */
export async function recordQuizResult(
  userId: string,
  result: {
    quizType: QuizResultItem['quizType'];
    language: string;
    totalQuestions: number;
    correctCount: number;
    scorePercentage: number;
    durationSeconds?: number;
  }
): Promise<string> {
  const colRef = collection(db, 'users', userId, 'quizResults');
  try {
    const docRef = await addDoc(colRef, {
      ...result,
      userId,
      timestamp: serverTimestamp(),
    });
    return docRef.id;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `users/${userId}/quizResults`);
  }
}

/**
 * Subscribe to user's quiz results
 */
export function subscribeToQuizResults(
  userId: string,
  onUpdate: (results: QuizResultItem[]) => void
): Unsubscribe {
  const colRef = collection(db, 'users', userId, 'quizResults');

  return onSnapshot(
    colRef,
    snap => {
      const results: QuizResultItem[] = [];
      snap.forEach(d => {
        results.push({ id: d.id, ...(d.data() as any) });
      });
      results.sort((a, b) => {
        const tA = a.timestamp?.toMillis ? a.timestamp.toMillis() : (a.timestamp || 0);
        const tB = b.timestamp?.toMillis ? b.timestamp.toMillis() : (b.timestamp || 0);
        return tB - tA;
      });
      onUpdate(results);
    },
    err => {
      console.warn('Quiz results listener notice:', err);
    }
  );
}

/**
 * Record a completed AI practice session
 */
export async function recordLearningSession(
  userId: string,
  session: {
    language: string;
    level: string;
    topic: string;
    activityType?: 'coach' | 'grammar' | 'sentence' | 'vocab_quiz' | 'everyday' | 'writing' | 'roleplay' | 'lesson';
    durationSeconds?: number;
    messageCount: number;
    summary: string;
  }
): Promise<string> {
  const colRef = collection(db, 'users', userId, 'sessions');
  try {
    const docRef = await addDoc(colRef, {
      ...session,
      userId,
      timestamp: serverTimestamp(),
    });
    return docRef.id;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `users/${userId}/sessions`);
  }
}

/**
 * Persist a completed writing evaluation directly under users/{userId}/writingEvaluations
 */
export async function saveWritingEvaluation(
  userId: string,
  evaluation: WritingEvaluationData & {
    originalText: string;
    targetLanguage: string;
    nativeLanguage: string;
    level: string;
    activityType?: string;
    promptTitle?: string;
    durationSeconds?: number;
  }
): Promise<string> {
  const colRef = collection(db, 'users', userId, 'writingEvaluations');
  try {
    const docRef = await addDoc(colRef, {
      ...evaluation,
      userId,
      createdAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `users/${userId}/writingEvaluations`);
  }
}

/**
 * Subscribe to user's persisted writing evaluations
 */
export function subscribeToWritingEvaluations(
  userId: string,
  onUpdate: (items: WritingEvaluationRecord[]) => void
): Unsubscribe {
  const colRef = collection(db, 'users', userId, 'writingEvaluations');
  return onSnapshot(
    colRef,
    snap => {
      const items: WritingEvaluationRecord[] = [];
      snap.forEach(d => {
        items.push({ id: d.id, ...(d.data() as any) });
      });
      items.sort((a, b) => {
        const tA = a.createdAt?.toMillis ? a.createdAt.toMillis() : (a.createdAt || 0);
        const tB = b.createdAt?.toMillis ? b.createdAt.toMillis() : (b.createdAt || 0);
        return tB - tA;
      });
      onUpdate(items);
    },
    err => {
      console.warn('Writing evaluations listener notice:', err);
    }
  );
}

/**
 * Subscribe to user's learning sessions
 */
export function subscribeToLearningSessions(
  userId: string,
  onUpdate: (sessions: LearningSessionItem[]) => void
): Unsubscribe {
  const colRef = collection(db, 'users', userId, 'sessions');

  return onSnapshot(
    colRef,
    snap => {
      const sessions: LearningSessionItem[] = [];
      snap.forEach(d => {
        sessions.push({ id: d.id, ...(d.data() as any) });
      });
      sessions.sort((a, b) => {
        const tA = a.timestamp?.toMillis ? a.timestamp.toMillis() : (a.timestamp || 0);
        const tB = b.timestamp?.toMillis ? b.timestamp.toMillis() : (b.timestamp || 0);
        return tB - tA;
      });
      onUpdate(sessions);
    },
    err => {
      console.warn('Sessions listener notice:', err);
    }
  );
}

export interface CoachConversationItem {
  id: string;
  userId: string;
  targetLanguage: string;
  level: string;
  topic: string;
  personality?: AnyCoachPersonalityId;
  sessionContext?: CoachSessionContext;
  scenarioId?: string;
  scenarioTitle?: string;
  scenarioRole?: string;
  scenarioDescription?: string;
  messageCount: number;
  lastMessageSnippet?: string;
  createdAt: any;
  updatedAt: any;
}

export interface CoachMessageItem {
  id: string;
  conversationId: string;
  role: 'user' | 'model';
  content: string;
  teachingMode?: string;
  correction?: string;
  grammarTip?: string;
  suggestedNextPhrases?: string[];
  keyVocabulary?: {
    word: string;
    pronunciation?: string;
    partOfSpeech?: string;
    meaning: string;
    example: string;
    exampleTranslation?: string;
  }[];
  practiceExercise?: CoachPendingExercise | null;
  writingReview?: CoachWritingReview | null;
  recommendedActions?: CoachRecommendedAction[];
  adaptationReason?: string;
  sessionSummaryNote?: string;
  timestamp: any;
}

export interface CoachMemoryProfile extends CompanionMemoryProfile {
  userId: string;
  personality: AnyCoachPersonalityId;
  frequentMistakes: string[];
  masteredWordsCount: number;
  lastActiveTopic?: string;
  lastActiveLanguage?: string;
  updatedAt: any;
}

/**
 * Create a new persistent AI Coach conversation thread
 */
export async function createCoachConversation(
  userId: string,
  data: {
    targetLanguage: string;
    level: string;
    topic: string;
    personality?: AnyCoachPersonalityId;
    sessionContext?: CoachSessionContext;
    scenarioId?: string;
    scenarioTitle?: string;
    scenarioRole?: string;
    scenarioDescription?: string;
  }
): Promise<string> {
  const colRef = collection(db, 'users', userId, 'coachConversations');
  try {
    const docData: any = {
      userId,
      targetLanguage: data.targetLanguage,
      level: data.level,
      topic: data.topic,
      personality: data.personality || 'teacher',
      messageCount: 0,
      lastMessageSnippet: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    if (data.sessionContext) {
      docData.sessionContext = stripUndefinedDeep(normalizeCoachSessionContext(data.sessionContext));
    }
    if (data.scenarioId) {
      docData.scenarioId = data.scenarioId;
      docData.scenarioTitle = data.scenarioTitle || '';
      docData.scenarioRole = data.scenarioRole || '';
      docData.scenarioDescription = data.scenarioDescription || '';
    }
    const docRef = await addDoc(colRef, docData);
    return docRef.id;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `users/${userId}/coachConversations`);
  }
}

export async function updateCoachConversationSessionContext(
  userId: string,
  conversationId: string,
  sessionContext: CoachSessionContext
): Promise<void> {
  const docRef = doc(db, 'users', userId, 'coachConversations', conversationId);
  try {
    await updateDoc(docRef, {
      sessionContext: stripUndefinedDeep(normalizeCoachSessionContext(sessionContext)),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(
      err,
      OperationType.UPDATE,
      `users/${userId}/coachConversations/${conversationId}`
    );
  }
}

/**
 * Subscribe to the user's persistent AI Coach conversations
 */
export function subscribeToCoachConversations(
  userId: string,
  onUpdate: (conversations: CoachConversationItem[]) => void
): Unsubscribe {
  const colRef = collection(db, 'users', userId, 'coachConversations');

  return onSnapshot(
    colRef,
    snap => {
      const items: CoachConversationItem[] = [];
      snap.forEach(d => {
        items.push({ id: d.id, ...(d.data() as any) });
      });
      items.sort((a, b) => {
        const tA = a.updatedAt?.toMillis ? a.updatedAt.toMillis() : (a.updatedAt || 0);
        const tB = b.updatedAt?.toMillis ? b.updatedAt.toMillis() : (b.updatedAt || 0);
        return tB - tA;
      });
      onUpdate(items);
    },
    err => {
      console.warn('Coach conversations listener notice:', err);
    }
  );
}

/**
 * Delete an AI Coach conversation thread AND its child messages cleanly
 * (Never touches coachMemory).
 */
export async function deleteCoachConversation(userId: string, conversationId: string): Promise<void> {
  const docRef = doc(db, 'users', userId, 'coachConversations', conversationId);
  try {
    const msgsRef = collection(db, 'users', userId, 'coachConversations', conversationId, 'messages');
    const snap = await getDocs(msgsRef);
    if (!snap.empty) {
      const batch = writeBatch(db);
      snap.forEach(d => {
        batch.delete(d.ref);
      });
      await batch.commit();
    }
    await deleteDoc(docRef);
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `users/${userId}/coachConversations/${conversationId}`);
  }
}

export async function renameCoachConversation(userId: string, conversationId: string, newTopic: string): Promise<void> {
  const docRef = doc(db, 'users', userId, 'coachConversations', conversationId);
  try {
    await updateDoc(docRef, {
      topic: newTopic.trim(),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `users/${userId}/coachConversations/${conversationId}`);
  }
}

export async function clearCoachConversation(userId: string, conversationId: string): Promise<void> {
  const docRef = doc(db, 'users', userId, 'coachConversations', conversationId);
  try {
    await updateDoc(docRef, {
      messageCount: 0,
      lastMessageSnippet: '',
      updatedAt: serverTimestamp(),
    });
    const msgsRef = collection(db, 'users', userId, 'coachConversations', conversationId, 'messages');
    const snap = await getDocs(msgsRef);
    const batch = writeBatch(db);
    snap.forEach(d => {
      batch.delete(d.ref);
    });
    await batch.commit().catch(() => {});
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `users/${userId}/coachConversations/${conversationId}`);
  }
}

/**
 * Save an AI Coach message into the conversation's subcollection
 */
export async function saveCoachMessage(
  userId: string,
  conversationId: string,
  message: {
    role: 'user' | 'model';
    content: string;
    teachingMode?: string;
    correction?: string;
    grammarTip?: string;
    suggestedNextPhrases?: string[];
    keyVocabulary?: {
      word: string;
      pronunciation?: string;
      partOfSpeech?: string;
      meaning: string;
      example: string;
      exampleTranslation?: string;
    }[];
    practiceExercise?: CoachPendingExercise | null;
    writingReview?: CoachWritingReview | null;
    recommendedActions?: CoachRecommendedAction[];
    adaptationReason?: string;
    sessionSummaryNote?: string;
  }
): Promise<string> {
  const colRef = collection(db, 'users', userId, 'coachConversations', conversationId, 'messages');
  try {
    const sanitizedMessage = stripUndefinedDeep(message);
    const docRef = await addDoc(colRef, {
      ...sanitizedMessage,
      conversationId,
      timestamp: serverTimestamp(),
    });

    // Update parent conversation snippet & message count
    const parentRef = doc(db, 'users', userId, 'coachConversations', conversationId);
    try {
      await updateDoc(parentRef, {
        lastMessageSnippet: message.content.slice(0, 80),
        updatedAt: serverTimestamp(),
      });
    } catch {
      // Ignored if parent doc update fails non-critically
    }

    return docRef.id;
  } catch (err) {
    handleFirestoreError(
      err,
      OperationType.CREATE,
      `users/${userId}/coachConversations/${conversationId}/messages`
    );
  }
}

/**
 * Subscribe to messages in an AI Coach conversation thread
 */
export function subscribeToCoachMessages(
  userId: string,
  conversationId: string,
  onUpdate: (messages: CoachMessageItem[]) => void
): Unsubscribe {
  const colRef = collection(db, 'users', userId, 'coachConversations', conversationId, 'messages');

  return onSnapshot(
    colRef,
    snap => {
      const msgs: CoachMessageItem[] = [];
      snap.forEach(d => {
        msgs.push({ id: d.id, ...(d.data() as any) });
      });
      msgs.sort((a, b) => {
        const tA = a.timestamp?.toMillis ? a.timestamp.toMillis() : (a.timestamp || 0);
        const tB = b.timestamp?.toMillis ? b.timestamp.toMillis() : (b.timestamp || 0);
        return tA - tB;
      });
      onUpdate(msgs);
    },
    err => {
      console.warn('Coach messages listener notice:', err);
    }
  );
}

/**
 * Retrieve user's Coach memory profile (normalized & isolated to userId)
 */
export async function getCoachMemory(userId: string): Promise<CoachMemoryProfile | null> {
  if (!userId || userId === 'user_current') return null;
  const docRef = doc(db, 'users', userId, 'coachMemory', 'profile');
  try {
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      return normalizeCompanionMemory(snap.data() as any, userId) as CoachMemoryProfile;
    }
    return null;
  } catch (err) {
    console.warn('Failed to load coach memory profile:', err);
    return null;
  }
}

/**
 * Subscribe in real time to user's isolated Companion memory profile
 */
export function subscribeToCoachMemory(
  userId: string,
  onUpdate: (memory: CoachMemoryProfile | null) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  if (!userId || userId === 'user_current') {
    return () => {};
  }
  const docRef = doc(db, 'users', userId, 'coachMemory', 'profile');
  return onSnapshot(
    docRef,
    snap => {
      if (snap.exists()) {
        onUpdate(normalizeCompanionMemory(snap.data() as any, userId) as CoachMemoryProfile);
      } else {
        onUpdate(null);
      }
    },
    err => {
      console.warn('Coach memory listener notice:', err);
      onError?.(err as Error);
    }
  );
}

/**
 * Save or update user's Coach memory profile
 */
export async function saveCoachMemory(
  userId: string,
  memory: Partial<CoachMemoryProfile>
): Promise<void> {
  const docRef = doc(db, 'users', userId, 'coachMemory', 'profile');
  try {
    const cleanPayload: Record<string, any> = {
      ...memory,
      userId,
      updatedAt: serverTimestamp(),
    };
    Object.keys(cleanPayload).forEach(k => {
      if (cleanPayload[k] === undefined) delete cleanPayload[k];
    });
    await setDoc(docRef, cleanPayload, { merge: true });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `users/${userId}/coachMemory/profile`);
  }
}

export async function addOrUpdateCompanionMemoryEntry(
  userId: string,
  currentProfile: CoachMemoryProfile | null,
  category: MemoryCategory,
  text: string,
  source: 'user' | 'companion' = 'user'
): Promise<CoachMemoryProfile> {
  const base = normalizeCompanionMemory(currentProfile || {}, userId);
  const updated = upsertCompanionMemoryItem(base, category, text, source);
  await saveCoachMemory(userId, updated);
  return updated as CoachMemoryProfile;
}

export async function editCompanionMemoryEntry(
  userId: string,
  currentProfile: CoachMemoryProfile | null,
  category: MemoryCategory,
  targetIdOrValue: string,
  newText: string
): Promise<CoachMemoryProfile> {
  const base = normalizeCompanionMemory(currentProfile || {}, userId);
  const updated = updateCompanionMemoryItem(base, category, targetIdOrValue, newText);
  await saveCoachMemory(userId, updated);
  return updated as CoachMemoryProfile;
}

export async function removeCompanionMemoryEntry(
  userId: string,
  currentProfile: CoachMemoryProfile | null,
  category: MemoryCategory,
  targetIdOrValue: string
): Promise<CoachMemoryProfile> {
  const base = normalizeCompanionMemory(currentProfile || {}, userId);
  const updated = deleteCompanionMemoryItem(base, category, targetIdOrValue);
  await saveCoachMemory(userId, updated);
  return updated as CoachMemoryProfile;
}

/**
 * Clear user's Coach memory profile
 */
export async function clearCoachMemory(userId: string): Promise<void> {
  const docRef = doc(db, 'users', userId, 'coachMemory', 'profile');
  try {
    await deleteDoc(docRef);
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `users/${userId}/coachMemory/profile`);
  }
}

export interface AICoachMessageParams {
  messages: { role: 'user' | 'model'; content: string }[];
  targetLanguage: string;
  level: string;
  topic: string;
  nativeLanguage: string;
  explanationLanguage?: string;
  coachPersonality?: 'teacher' | 'friendly' | 'motivational' | 'direct' | 'playful' | 'enthusiastic' | 'calm';
  defaultTeachingPreference?: 'smart_auto' | 'explanation_first' | 'practice_focused';
  knownMistakes?: string[];
  savedVocabulary?: Array<string | { word: string; meaning?: string; status?: string }>;
  recentGeneratedWords?: string[];
  learnGoals?: string[];
  companionMemory?: Partial<CoachMemoryProfile> | null;
  conversationId?: string | null;
  conversationSummary?: string;
  userDisplayName?: string;
  teachingMode?: TeachingModeId;
  sessionContext?: CoachSessionContext | null;
  personalContext?: PersonalLearningContext | null;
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

/**
 * Client API Call: AI Coach Conversation
 */
export async function sendAICoachMessage(
  params: AICoachMessageParams,
  signal?: AbortSignal
): Promise<{ configured: boolean; data?: AICoachReplyData; error?: string }> {
  const authHeaders = await getOptionalAuthHeaders();
  const res = await fetch('/api/ai/coach/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...authHeaders },
    body: JSON.stringify(params),
    signal,
  });

  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new AICoachRequestError(
      json?.error || `AI Coach request failed (${res.status})`,
      res.status,
      Boolean(json?.retryable ?? (res.status === 503 || res.status === 429 || res.status === 504))
    );
  }

  return json;
}

/**
 * Client API Call: Streaming AI Coach Conversation via SSE
 */
export async function sendAICoachMessageStream(
  params: AICoachMessageParams,
  options?: {
    signal?: AbortSignal;
    onDelta?: (delta: string, fullReply: string) => void;
    onStatus?: (statusText: string) => void;
  }
): Promise<{ configured: boolean; data?: AICoachReplyData; error?: string }> {
  const authHeaders = await getOptionalAuthHeaders();
  const res = await fetch('/api/ai/coach/chat/stream', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'text/event-stream',
      ...authHeaders,
    },
    body: JSON.stringify(params),
    signal: options?.signal,
  });

  if (!res.ok) {
    const json = await res.json().catch(() => ({}));
    throw new AICoachRequestError(
      json?.error || `AI Coach request failed (${res.status})`,
      res.status,
      Boolean(json?.retryable ?? (res.status === 503 || res.status === 429 || res.status === 504))
    );
  }

  if (!res.body) {
    return sendAICoachMessage(params, options?.signal);
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let sseBuffer = '';
  let donePayload: { configured: boolean; data?: AICoachReplyData } | null = null;
  const setDonePayload = (payload: { configured: boolean; data?: AICoachReplyData }) => {
    donePayload = payload;
  };
  let streamErrorInfo: { message: string; statusCode: number; retryable: boolean } | null = null;

  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      sseBuffer += decoder.decode(value, { stream: true });
      sseBuffer = consumeSseBuffer(sseBuffer, (event, data) => {
        if (event === 'delta' && data && typeof data.reply === 'string') {
          options?.onDelta?.(typeof data.delta === 'string' ? data.delta : '', data.reply);
        } else if (event === 'status' && data && typeof data.message === 'string') {
          options?.onStatus?.(data.message);
        } else if (event === 'done' && data) {
          setDonePayload(data as { configured: boolean; data?: AICoachReplyData });
        } else if (event === 'error') {
          streamErrorInfo = {
            message: data?.error || 'AI Coach streaming error. Please tap Retry.',
            statusCode: Number(data?.statusCode || 503),
            retryable: data?.retryable !== false,
          };
        }
      });

      if (streamErrorInfo) {
        const err = streamErrorInfo as { message: string; statusCode: number; retryable: boolean };
        throw new AICoachRequestError(err.message, err.statusCode, err.retryable);
      }
    }

    // Flush trailing frame without double newline if server closed after final chunk
    sseBuffer += decoder.decode();
    if (sseBuffer.trim()) {
      consumeSseBuffer(`${sseBuffer}\n\n`, (event, data) => {
        if (event === 'delta' && data && typeof data.reply === 'string') {
          options?.onDelta?.(typeof data.delta === 'string' ? data.delta : '', data.reply);
        } else if (event === 'status' && data && typeof data.message === 'string') {
          options?.onStatus?.(data.message);
        } else if (event === 'done' && data) {
          setDonePayload(data as { configured: boolean; data?: AICoachReplyData });
        } else if (event === 'error') {
          streamErrorInfo = {
            message: data?.error || 'AI Coach streaming error. Please tap Retry.',
            statusCode: Number(data?.statusCode || 503),
            retryable: data?.retryable !== false,
          };
        }
      });
    }
  } finally {
    try {
      reader.releaseLock();
    } catch {}
  }

  if (streamErrorInfo) {
    const err = streamErrorInfo as { message: string; statusCode: number; retryable: boolean };
    throw new AICoachRequestError(err.message, err.statusCode, err.retryable);
  }

  const finalResult = donePayload as { configured: boolean; data?: AICoachReplyData } | null;
  if (!finalResult?.data?.reply) {
    throw new AICoachRequestError(
      'AI Coach stream ended before returning a complete reply. Please tap Retry.',
      502,
      true
    );
  }

  return finalResult;
}

/**
 * Client API Call: AI Explanation & Feedback
 */
export async function requestAIExplanation(params: {
  text: string;
  targetLanguage: string;
  nativeLanguage: string;
  type: 'explain' | 'grammar' | 'alternatives' | 'exercise';
}): Promise<{ configured: boolean; data?: AIExplainData; error?: string }> {
  const authHeaders = await getOptionalAuthHeaders();
  const res = await fetch('/api/ai/explain', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...authHeaders },
    body: JSON.stringify(params),
  });

  if (!res.ok) {
    throw new Error(`AI Explain request failed with status ${res.status}`);
  }

  const json = await res.json();
  return json;
}

const LEARNING_CATALOG_CACHE_TTL_MS = 60_000;
let vocabularyMasterCache: { items: any[]; fetchedAt: number } | null = null;
let coursesCache: { items: Course[]; fetchedAt: number } | null = null;

export function clearLearningCaches(): void {
  vocabularyMasterCache = null;
  coursesCache = null;
}

/**
 * Fetch public vocabulary from the master collection (with 60s memory cache)
 */
export async function getVocabularyMaster(
  language?: string,
  level?: string
): Promise<any[]> {
  const filterItems = (source: any[]) =>
    source.filter(item => {
      if (language && (item as any).language?.toLowerCase() !== language.toLowerCase()) return false;
      if (level && (item as any).level?.toLowerCase() !== level.toLowerCase()) return false;
      return true;
    });

  if (
    vocabularyMasterCache &&
    Date.now() - vocabularyMasterCache.fetchedAt < LEARNING_CATALOG_CACHE_TTL_MS
  ) {
    return filterItems(vocabularyMasterCache.items);
  }

  const colRef = collection(db, 'vocabulary_master');
  try {
    const snap = await getDocs(query(colRef));
    const items = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    if (items.length > 0) {
      vocabularyMasterCache = { items, fetchedAt: Date.now() };
      return filterItems(items);
    }
  } catch (err) {
    console.warn('[getVocabularyMaster]: Firestore query notice:', err);
  }

  // Curated Fallback Catalog
  return filterItems(MASTER_VOCABULARY_CATALOG);
}

/**
 * Fetch all available language courses (with 60s memory cache)
 */
export async function getCourses(): Promise<Course[]> {
  if (coursesCache && Date.now() - coursesCache.fetchedAt < LEARNING_CATALOG_CACHE_TTL_MS) {
    return coursesCache.items;
  }

  const colRef = collection(db, 'courses');
  try {
    const snap = await getDocs(query(colRef));
    const fsCourses = snap.docs.map(d => ({ id: d.id, ...d.data() })) as Course[];
    if (fsCourses.length > 0) {
      // Merge with CURATED_COURSES so all new CEFR/JLPT levels and modules are present
      const map = new Map<string, Course>();
      CURATED_COURSES.forEach(c => map.set(c.id, c));
      fsCourses.forEach(c => {
        if (!map.has(c.id)) map.set(c.id, c);
      });
      const merged = Array.from(map.values());
      coursesCache = { items: merged, fetchedAt: Date.now() };
      return merged;
    }
  } catch (err) {
    console.warn('[getCourses]: Firestore query notice:', err);
  }

  return CURATED_COURSES;
}

/**
 * Fetch lessons for a specific course
 */
export async function getLessons(courseId: string): Promise<Lesson[]> {
  const courseMatch = CURATED_COURSES.find(c => c.id === courseId);
  if (courseMatch?.lessons && courseMatch.lessons.length > 0) {
    return courseMatch.lessons;
  }

  const colRef = collection(db, 'courses', courseId, 'lessons');
  try {
    const snap = await getDocs(query(colRef));
    const fsLessons = snap.docs.map(d => ({ id: d.id, ...d.data() })) as Lesson[];
    if (fsLessons.length > 0) {
      return fsLessons;
    }
  } catch (err) {
    console.warn('[getLessons]: Firestore query notice:', err);
  }

  return [];
}

export interface TestAttemptRecord {
  id: string;
  userId: string;
  lessonId: string;
  courseId?: string;
  moduleId?: string;
  topicTitle?: string;
  skillArea?: string;
  examTrackId?: string;
  isEstimatedExamPractice?: boolean;
  quizScope?: 'topic' | 'module' | 'mixed' | 'drill' | 'thirty_day' | 'exam_practice';
  difficulty?: string;
  score: number;
  totalQuestions: number;
  correctCount: number;
  incorrectCount?: number;
  questionIds?: string[];
  missedQuestionIds?: string[];
  missedTopicIds?: string[];
  exerciseTypeStats?: Record<string, { attempts: number; incorrect: number }>;
  durationSeconds?: number;
  answers?: any[];
  completedAt: any;
}

/**
 * Save progress for a lesson scoped by user and language pair
 */
export async function saveLessonProgress(userId: string, progress: {
  courseId: string,
  lessonId: string,
  status: 'in_progress' | 'completed',
  targetLanguageCode?: string,
  nativeLanguageCode?: string,
  score?: number,
  bestScore?: number,
  latestScore?: number,
  attemptsCount?: number,
  lastPracticedAt?: string,
  moduleId?: string,
  level?: string,
  skillArea?: string,
  trackType?: string,
  lastAccessedAt?: string
}): Promise<void> {
  const colRef = collection(db, 'users', userId, 'courseProgress');
  const docId = `${progress.courseId}_${progress.lessonId}`;
  const docRef = doc(colRef, docId);
  const payload: Record<string, any> = {
    ...progress,
    userId,
    lastAccessedAt: progress.lastAccessedAt || new Date().toISOString(),
    updatedAt: serverTimestamp(),
  };
  Object.keys(payload).forEach(k => {
    if (payload[k] === undefined) delete payload[k];
  });
  if (progress.status === 'completed') {
    payload.completedAt = serverTimestamp();
  }
  await setDoc(docRef, payload, { merge: true });
}

/**
 * Update daily plan activity status
 */
export async function updateDailyPlanActivity(userId: string, planId: string, activityIndex: number, status: 'completed'): Promise<void> {
  const docRef = doc(db, 'users', userId, 'dailyPlans', planId);
  await updateDoc(docRef, {
    [`activities.${activityIndex}.status`]: status,
    updatedAt: serverTimestamp()
  });
}

/**
 * Record test results and detailed attempt telemetry
 */
export async function recordTestAttempt(userId: string, attempt: {
  lessonId: string,
  courseId?: string,
  moduleId?: string,
  topicTitle?: string,
  skillArea?: string,
  examTrackId?: string,
  isEstimatedExamPractice?: boolean,
  quizScope?: 'topic' | 'module' | 'mixed' | 'drill' | 'thirty_day' | 'exam_practice',
  difficulty?: string,
  score: number,
  totalQuestions: number,
  correctCount: number,
  incorrectCount?: number,
  questionIds?: string[],
  missedQuestionIds?: string[],
  missedTopicIds?: string[],
  exerciseTypeStats?: Record<string, { attempts: number; incorrect: number }>,
  durationSeconds?: number,
  answers?: any[]
}): Promise<string> {
  const colRef = collection(db, 'users', userId, 'testAttempts');
  const cleanPayload: Record<string, any> = {
    ...attempt,
    userId,
    completedAt: serverTimestamp()
  };
  Object.keys(cleanPayload).forEach(k => {
    if (cleanPayload[k] === undefined) delete cleanPayload[k];
  });
  const docRef = await addDoc(colRef, cleanPayload);
  return docRef.id;
}

/**
 * Subscribe to user's test & quiz attempt history
 */
export function subscribeToTestAttempts(
  userId: string,
  onUpdate: (attempts: TestAttemptRecord[]) => void
): Unsubscribe {
  const colRef = collection(db, 'users', userId, 'testAttempts');
  return onSnapshot(
    colRef,
    snap => {
      const records: TestAttemptRecord[] = [];
      snap.forEach(d => {
        records.push({ id: d.id, ...(d.data() as any) });
      });
      records.sort((a, b) => {
        const tA = a.completedAt?.toMillis ? a.completedAt.toMillis() : (a.completedAt || 0);
        const tB = b.completedAt?.toMillis ? b.completedAt.toMillis() : (b.completedAt || 0);
        return tB - tA;
      });
      onUpdate(records);
    },
    err => {
      console.warn('Test attempts listener notice:', err);
    }
  );
}

/**
 * Subscribe to user's course progress
 */
export function subscribeToCourseProgress(
  userId: string,
  onUpdate: (progress: Record<string, any>) => void,
  onError?: (err: any) => void
): Unsubscribe {
  const colRef = collection(db, 'users', userId, 'courseProgress');
  return onSnapshot(
    colRef,
    snap => {
      const progress: Record<string, any> = {};
      snap.forEach(d => {
        progress[d.id] = d.data();
      });
      onUpdate(progress);
    },
    error => {
      console.warn('Course progress listener notice:', error);
      if (onError) onError(error);
    }
  );
}

/**
 * Client API Call: AI Writing Evaluation
 */
export async function evaluateWriting(
  params: {
    text: string;
    targetLanguage: string;
    nativeLanguage: string;
    level: string;
    activityType?: string;
    promptTitle?: string;
    durationSeconds?: number;
  },
  idToken?: string
): Promise<{ configured: boolean; persisted?: boolean; data?: WritingEvaluationData; error?: string }> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 30000); // 30s timeout

  try {
    const authHeaders: Record<string, string> = idToken
      ? { Authorization: `Bearer ${idToken}` }
      : auth?.currentUser
      ? await getOptionalAuthHeaders()
      : {};
    const res = await fetch('/api/ai/evaluate-writing', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...authHeaders,
      },
      body: JSON.stringify(params),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!res.ok) {
      const errJson = await res.json().catch(() => ({}));
      throw new Error(errJson.error || `AI Writing Evaluation failed with status ${res.status}`);
    }

    return await res.json();
  } catch (err: any) {
    clearTimeout(timeoutId);
    if (err.name === 'AbortError') {
      throw new Error('Writing evaluation timed out after 30 seconds. Please try again.');
    }
    throw err;
  }
}

export interface ExamPracticeEvaluationResult {
  scorePercent: number;
  estimatedPracticeRange: string;
  criterionFeedback: Array<{ criterion: string; note: string }>;
  strengths: string[];
  improvements: string[];
  correctedExcerpt: string;
  isEstimatedPracticeFeedback: true;
  disclaimer: string;
}

/**
 * Client API Call: Separate IELTS / PTE Practice Writing Feedback (explicitly non-official estimate)
 */
export async function evaluateExamPractice(params: {
  trackId: 'ielts_academic' | 'ielts_general' | 'pte_academic';
  section: string;
  taskTitle: string;
  taskId?: string;
  stageId?: string;
  taskTypeLabel?: string;
  promptText: string;
  responseText: string;
  nativeLanguage: string;
  minWords?: number;
  maxWords?: number;
}): Promise<{ configured: boolean; persisted?: boolean; data?: ExamPracticeEvaluationResult; error?: string }> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 30000);
  try {
    const authHeaders = await getOptionalAuthHeaders();
    const res = await fetch('/api/ai/evaluate-exam-practice', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...authHeaders,
      },
      body: JSON.stringify(params),
      signal: controller.signal,
    });
    clearTimeout(timeoutId);
    if (!res.ok) {
      const errJson = await res.json().catch(() => ({}));
      throw new Error(errJson.error || `Exam practice feedback failed with status ${res.status}`);
    }
    return await res.json();
  } catch (err: any) {
    clearTimeout(timeoutId);
    if (err.name === 'AbortError') {
      throw new Error('Exam practice feedback timed out after 30 seconds. Please try again.');
    }
    throw err;
  }
}

/**
 * Subscribe to the user's latest saved Daily Learning Plan
 */
export function subscribeToLatestDailyPlan(
  userId: string,
  onUpdate: (plan: PersonalLearningPlan | null) => void
): Unsubscribe {
  if (!userId || userId === 'user_current') {
    onUpdate(null);
    return () => {};
  }
  const colRef = collection(db, 'users', userId, 'dailyPlans');
  return onSnapshot(
    colRef,
    snap => {
      const plans: Array<PersonalLearningPlan & { _sortMs: number }> = [];
      snap.forEach(d => {
        const data = d.data() as any;
        const sortMs =
          data.updatedAt?.toMillis?.() ||
          data.createdAt?.toMillis?.() ||
          Date.parse(String(data.date || 0)) ||
          0;
        plans.push({
          ...data,
          id: d.id,
          _sortMs: sortMs,
        });
      });
      plans.sort((a, b) => b._sortMs - a._sortMs);
      if (plans.length > 0) {
        const { _sortMs, ...latest } = plans[0];
        onUpdate(latest);
      } else {
        onUpdate(null);
      }
    },
    err => {
      console.warn('Daily plan listener notice:', err);
    }
  );
}

/**
 * Client API Call: Generate or Modify Grounded Personal Daily Learning Plan
 */
export async function generateDailyPlan(
  idToken: string,
  params: {
    userId: string;
    nativeLanguage: string;
    targetLanguage: string;
    level: string;
    personalContext?: PersonalLearningContext | null;
    modificationInstruction?: string;
    previousPlan?: PersonalLearningPlan | null;
    planId?: string;
    weakAreas?: string[];
    dueVocabCount?: number;
  }
): Promise<{ configured: boolean; persisted?: boolean; data?: PersonalLearningPlan; error?: string }> {
  const authHeaders = await getOptionalAuthHeaders(idToken);
  const res = await fetch('/api/ai/generate-daily-plan', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...authHeaders,
    },
    body: JSON.stringify(params),
  });

  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(json?.error || `Daily plan generation failed with status ${res.status}`);
  }

  // Fallback to client-side Firestore SDK (governed by firestore.rules isOwner) when
  // server Admin SDK does not have IAM write access to the database.
  if (
    json?.configured &&
    json?.persisted !== true &&
    json?.data &&
    params.userId &&
    params.userId !== 'user_current'
  ) {
    try {
      const stripUndefined = (val: any): any => {
        if (Array.isArray(val)) return val.map(stripUndefined).filter(v => v !== undefined);
        if (val && typeof val === 'object' && Object.getPrototypeOf(val) === Object.prototype) {
          const out: Record<string, any> = {};
          for (const [k, v] of Object.entries(val)) {
            if (v !== undefined) out[k] = stripUndefined(v);
          }
          return out;
        }
        return val;
      };
      const safePlanId = String(json.data.id || params.planId || `plan_${Date.now()}`).replace(/[^a-zA-Z0-9_-]/g, '_');
      const cleaned = stripUndefined(json.data);
      const todayStr = new Date().toISOString().split('T')[0];
      const docRef = doc(db, 'users', params.userId, 'dailyPlans', safePlanId);
      await setDoc(
        docRef,
        {
          ...cleaned,
          id: safePlanId,
          userId: params.userId,
          date: cleaned.date || todayStr,
          updatedAt: serverTimestamp(),
          ...(params.planId ? {} : { createdAt: serverTimestamp() }),
          isCompleted: false,
        },
        { merge: true }
      );
      json.persisted = true;
      json.data = { ...json.data, id: safePlanId };
    } catch (clientErr) {
      console.warn('[Daily Plan]: Client Firestore save notice:', clientErr);
    }
  }

  return json;
}

/**
 * Client API Call: Evaluate Pronunciation
 */
export async function evaluatePronunciation(
  audioBlob: Blob,
  expectedText: string,
  targetLanguage: string,
  nativeLanguage: string
): Promise<{ configured: boolean; data?: any; error?: string }> {
  const formData = new FormData();
  formData.append('audio', audioBlob, 'recording.webm');
  formData.append('expectedText', expectedText);
  formData.append('targetLanguage', targetLanguage);
  formData.append('nativeLanguage', nativeLanguage);

  const authHeaders = await getOptionalAuthHeaders();
  const res = await fetch('/api/ai/evaluate-pronunciation', {
    method: 'POST',
    headers: authHeaders,
    body: formData,
  });

  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(json?.error || `Pronunciation evaluation failed with status ${res.status}`);
  }

  return json;
}

/**
 * Client API Call: Summarize Learning Session
 */
export async function generateSessionSummary(params: {
  userId: string;
  sessionData: any;
}): Promise<{ configured: boolean; data?: any; error?: string }> {
  const authHeaders = await getOptionalAuthHeaders();
  const res = await fetch('/api/ai/summarize-session', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...authHeaders },
    body: JSON.stringify(params),
  });

  if (!res.ok) {
    throw new Error(`Session summary generation failed with status ${res.status}`);
  }

  return await res.json();
}

/**
 * Fetch user's learning analytics
 */
export async function getLearnerAnalytics(userId: string, targetLanguage: string): Promise<LearnerAnalyticsData | null> {
  const colRef = collection(db, 'users', userId, 'learnerAnalytics');
  const q = query(colRef, where('targetLanguage', '==', targetLanguage));
  
  try {
    const snap = await getDocs(q);
    if (!snap.empty) {
      return snap.docs[0].data() as LearnerAnalyticsData;
    }
    return null;
  } catch (err) {
    console.warn('Failed to load learner analytics:', err);
    return null;
  }
}

/**
 * Update user's learning analytics based on recent performance
 */
export async function updateLearnerAnalytics(userId: string, analytics: Partial<LearnerAnalyticsData>): Promise<void> {
  const targetLanguage = analytics.targetLanguage;
  if (!targetLanguage) return;

  const colRef = collection(db, 'users', userId, 'learnerAnalytics');
  const q = query(colRef, where('targetLanguage', '==', targetLanguage));
  
  try {
    const snap = await getDocs(q);
    let docRef;
    if (!snap.empty) {
      docRef = snap.docs[0].ref;
    } else {
      docRef = doc(colRef);
    }

    await setDoc(docRef, {
      ...analytics,
      userId,
      lastUpdated: serverTimestamp(),
    }, { merge: true });
  } catch (err) {
    console.warn('Failed to update learner analytics:', err);
  }
}
