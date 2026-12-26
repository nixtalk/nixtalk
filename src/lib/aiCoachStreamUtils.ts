import type { CoachPendingExercise, TeachingModeId } from './companionMemory';
import type { CoachRecommendedAction, CoachWritingReview } from './personalTeacherEngine';

export interface CoachVocabularyItem {
  word: string;
  pronunciation?: string;
  partOfSpeech?: string;
  meaning: string;
  example: string;
  exampleTranslation?: string;
}

export interface CompanionMemoryNote {
  category: 'goal' | 'preference' | 'fact' | 'topic';
  text: string;
}

export interface StructuredCoachPayload {
  reply: string;
  correction: string;
  grammarTip: string;
  suggestedNextPhrases: string[];
  keyVocabulary: CoachVocabularyItem[];
  memoryNote?: CompanionMemoryNote | null;
  detectedMood?: string;
  teachingMode?: TeachingModeId;
  practiceExercise?: CoachPendingExercise | null;
  writingReview?: CoachWritingReview | null;
  recommendedActions?: CoachRecommendedAction[];
  adaptationReason?: string;
  sessionSummaryNote?: string;
  detectedIntent?: string;
  preferenceSuggestion?: {
    learningLanguage?: string;
    explanationLanguage?: string;
    reason: string;
  } | null;
}

function decodePartialJsonStringContent(
  input: string,
  contentStartIndex: number
): { value: string; closed: boolean } {
  let out = '';
  let i = contentStartIndex;

  while (i < input.length) {
    const ch = input[i];
    if (ch === '"') {
      return { value: out, closed: true };
    }
    if (ch === '\\') {
      if (i + 1 >= input.length) {
        // Incomplete escape sequence at chunk boundary — wait for next chunk
        return { value: out, closed: false };
      }
      const next = input[i + 1];
      if (next === '"') {
        out += '"';
        i += 2;
      } else if (next === '\\') {
        out += '\\';
        i += 2;
      } else if (next === '/') {
        out += '/';
        i += 2;
      } else if (next === 'n') {
        out += '\n';
        i += 2;
      } else if (next === 'r') {
        out += '\r';
        i += 2;
      } else if (next === 't') {
        out += '\t';
        i += 2;
      } else if (next === 'b') {
        out += '\b';
        i += 2;
      } else if (next === 'f') {
        out += '\f';
        i += 2;
      } else if (next === 'u') {
        if (i + 5 >= input.length) {
          // Incomplete \uXXXX escape — wait for next chunk
          return { value: out, closed: false };
        }
        const hex = input.slice(i + 2, i + 6);
        if (/^[0-9a-fA-F]{4}$/.test(hex)) {
          out += String.fromCharCode(parseInt(hex, 16));
          i += 6;
        } else {
          out += next;
          i += 2;
        }
      } else {
        out += next;
        i += 2;
      }
      continue;
    }

    out += ch;
    i += 1;
  }

  return { value: out, closed: false };
}

function extractTopLevelJsonStringField(
  rawText: string,
  fieldName: string
): { found: boolean; value: string; closed: boolean } {
  if (!rawText) return { found: false, value: '', closed: false };

  let inString = false;
  let escaped = false;
  let braceDepth = 0;
  const quotedKey = `"${fieldName}"`;

  for (let i = 0; i < rawText.length; i++) {
    const ch = rawText[i];

    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (ch === '\\') {
        escaped = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }

    if (ch === '{') {
      braceDepth += 1;
      continue;
    }
    if (ch === '}') {
      braceDepth = Math.max(0, braceDepth - 1);
      continue;
    }

    if (ch === '"') {
      if (braceDepth === 1 && rawText.startsWith(quotedKey, i)) {
        let j = i + quotedKey.length;
        while (j < rawText.length && /\s/.test(rawText[j])) j++;
        if (j < rawText.length && rawText[j] === ':') {
          j++;
          while (j < rawText.length && /\s/.test(rawText[j])) j++;
          if (j < rawText.length && rawText[j] === '"') {
            const decoded = decodePartialJsonStringContent(rawText, j + 1);
            return { found: true, value: decoded.value, closed: decoded.closed };
          }
          return { found: false, value: '', closed: false };
        }
      }
      inString = true;
    }
  }

  return { found: false, value: '', closed: false };
}

/**
 * Incrementally extracts the `"reply"` string field from a partially streamed JSON object.
 * Handles escaped quotes, newlines, unicode escapes, and chunk boundaries safely
 * without ever exposing raw JSON delimiters to the user interface.
 */
export function extractPartialReplyFromJsonStream(rawText: string): string {
  return extractTopLevelJsonStringField(rawText, 'reply').value;
}

/**
 * Attempts clean recovery from an interrupted JSON stream when the `"reply"` field
 * already closed cleanly (e.g., stream dropped while generating trailing metadata).
 * Returns null if `"reply"` itself was incomplete or empty.
 */
export function extractPartialCoachRecovery(rawText: string): StructuredCoachPayload | null {
  const fullValidation = validateStructuredCoachPayload(rawText);
  if (fullValidation.ok) {
    return fullValidation.data;
  }

  const replyState = extractTopLevelJsonStringField(rawText, 'reply');
  if (!replyState.found || !replyState.closed || !replyState.value.trim()) {
    return null;
  }

  const correctionState = extractTopLevelJsonStringField(rawText, 'correction');
  const grammarTipState = extractTopLevelJsonStringField(rawText, 'grammarTip');

  return {
    reply: replyState.value,
    correction: correctionState.found && correctionState.closed ? correctionState.value : '',
    grammarTip: grammarTipState.found && grammarTipState.closed ? grammarTipState.value : '',
    suggestedNextPhrases: [],
    keyVocabulary: [],
  };
}

export function stripMarkdownJsonFence(rawText: string): string {
  const trimmed = rawText.trim();
  if (!trimmed.startsWith('```')) return trimmed;
  return trimmed
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/, '')
    .trim();
}

export const MAX_RAW_COACH_JSON_CHARS = 65_536;

export function validateStructuredCoachPayload(
  rawText: string
):
  | { ok: true; data: StructuredCoachPayload }
  | { ok: false; error: string; malformed?: boolean } {
  const cleaned = stripMarkdownJsonFence(rawText || '');
  if (!cleaned) {
    return {
      ok: false,
      error: 'AI Coach returned an empty response. Please tap Retry.',
    };
  }

  if (cleaned.length > MAX_RAW_COACH_JSON_CHARS) {
    return {
      ok: false,
      malformed: true,
      error: 'AI Coach returned an unexpectedly long or truncated response. Please tap Retry.',
    };
  }

  let parsed: any;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    return {
      ok: false,
      malformed: true,
      error: 'AI Coach response could not be parsed. Please tap Retry.',
    };
  }

  if (!parsed || typeof parsed !== 'object' || typeof parsed.reply !== 'string' || !parsed.reply.trim()) {
    return {
      ok: false,
      error: 'AI Coach did not return a complete reply. Please tap Retry.',
    };
  }

  const suggestedNextPhrases = Array.isArray(parsed.suggestedNextPhrases)
    ? parsed.suggestedNextPhrases.filter((p: unknown): p is string => typeof p === 'string' && p.trim().length > 0)
    : [];

  const keyVocabulary: CoachVocabularyItem[] = Array.isArray(parsed.keyVocabulary)
    ? parsed.keyVocabulary
        .filter((v: any) => v && typeof v.word === 'string' && v.word.trim().length > 0)
        .map((v: any) => ({
          word: v.word,
          pronunciation: typeof v.pronunciation === 'string' ? v.pronunciation : undefined,
          partOfSpeech: typeof v.partOfSpeech === 'string' ? v.partOfSpeech : undefined,
          meaning: typeof v.meaning === 'string' ? v.meaning : '',
          example: typeof v.example === 'string' ? v.example : '',
          exampleTranslation: typeof v.exampleTranslation === 'string' ? v.exampleTranslation : undefined,
        }))
    : [];

  const validCategories = new Set(['goal', 'preference', 'fact', 'topic']);
  const memoryNote =
    parsed.memoryNote &&
    typeof parsed.memoryNote === 'object' &&
    validCategories.has(parsed.memoryNote.category) &&
    typeof parsed.memoryNote.text === 'string' &&
    parsed.memoryNote.text.trim().length > 0
      ? {
          category: parsed.memoryNote.category as CompanionMemoryNote['category'],
          text: parsed.memoryNote.text.trim().slice(0, 220),
        }
      : null;

  const detectedMood =
    typeof parsed.detectedMood === 'string' && parsed.detectedMood.trim()
      ? parsed.detectedMood.trim().slice(0, 32)
      : undefined;

  const validModes = new Set([
    'auto',
    'explain',
    'practice',
    'conversation',
    'grammar',
    'writing',
    'vocabulary',
    'revision',
  ]);
  const teachingMode =
    typeof parsed.teachingMode === 'string' && validModes.has(parsed.teachingMode.trim())
      ? (parsed.teachingMode.trim() as TeachingModeId)
      : undefined;

  const validExTypes = new Set([
    'multiple_choice',
    'fill_in_blank',
    'sentence_correction',
    'open_response',
  ]);
  const rawEx = parsed.practiceExercise;
  const practiceExercise: CoachPendingExercise | null =
    rawEx &&
    typeof rawEx === 'object' &&
    typeof rawEx.question === 'string' &&
    rawEx.question.trim()
      ? {
          id:
            typeof rawEx.id === 'string' && rawEx.id.trim()
              ? rawEx.id.trim().slice(0, 64)
              : `ex_${Date.now()}`,
          question: rawEx.question.trim().slice(0, 600),
          exerciseType: validExTypes.has(rawEx.exerciseType)
            ? rawEx.exerciseType
            : Array.isArray(rawEx.options) && rawEx.options.length >= 2
            ? 'multiple_choice'
            : 'open_response',
          options: Array.isArray(rawEx.options)
            ? rawEx.options
                .filter((o: unknown): o is string => typeof o === 'string' && o.trim().length > 0)
                .slice(0, 6)
            : undefined,
          correctAnswer:
            typeof rawEx.correctAnswer === 'string' && rawEx.correctAnswer.trim()
              ? rawEx.correctAnswer.trim().slice(0, 220)
              : undefined,
          acceptableAnswers: Array.isArray(rawEx.acceptableAnswers)
            ? rawEx.acceptableAnswers
                .filter((a: unknown): a is string => typeof a === 'string' && a.trim().length > 0)
                .slice(0, 6)
            : undefined,
          hint:
            typeof rawEx.hint === 'string' && rawEx.hint.trim()
              ? rawEx.hint.trim().slice(0, 300)
              : undefined,
          explanation:
            typeof rawEx.explanation === 'string' && rawEx.explanation.trim()
              ? rawEx.explanation.trim().slice(0, 400)
              : undefined,
          grammarTopicId:
            typeof rawEx.grammarTopicId === 'string' && rawEx.grammarTopicId.trim()
              ? rawEx.grammarTopicId.trim().slice(0, 64)
              : undefined,
          difficulty:
            typeof rawEx.difficulty === 'string' && rawEx.difficulty.trim()
              ? rawEx.difficulty.trim().slice(0, 40)
              : undefined,
        }
      : null;

  const rawWr = parsed.writingReview;
  const writingReview: CoachWritingReview | null =
    rawWr &&
    typeof rawWr === 'object' &&
    (typeof rawWr.corrected === 'string' || typeof rawWr.improvedVersion === 'string') &&
    ((rawWr.corrected || '').trim() || (rawWr.improvedVersion || '').trim())
      ? {
          original: typeof rawWr.original === 'string' ? rawWr.original.slice(0, 2000) : '',
          corrected: typeof rawWr.corrected === 'string' ? rawWr.corrected.slice(0, 2000) : '',
          explanation: typeof rawWr.explanation === 'string' ? rawWr.explanation.slice(0, 800) : '',
          grammarNotes: Array.isArray(rawWr.grammarNotes)
            ? rawWr.grammarNotes.filter((n: unknown): n is string => typeof n === 'string' && n.trim().length > 0).slice(0, 6)
            : [],
          vocabularyUpgrades: Array.isArray(rawWr.vocabularyUpgrades)
            ? rawWr.vocabularyUpgrades.filter((v: unknown): v is string => typeof v === 'string' && v.trim().length > 0).slice(0, 6)
            : [],
          structureTip: typeof rawWr.structureTip === 'string' ? rawWr.structureTip.slice(0, 400) : '',
          improvedVersion:
            typeof rawWr.improvedVersion === 'string' ? rawWr.improvedVersion.slice(0, 2000) : '',
          suggestedWritingPrompt:
            typeof rawWr.suggestedWritingPrompt === 'string'
              ? rawWr.suggestedWritingPrompt.slice(0, 200)
              : undefined,
          suggestedActivityType:
            typeof rawWr.suggestedActivityType === 'string'
              ? (rawWr.suggestedActivityType.trim() as any)
              : undefined,
        }
      : null;

  const rawActions = Array.isArray(parsed.recommendedActions) ? parsed.recommendedActions : [];
  const recommendedActions: CoachRecommendedAction[] = rawActions
    .filter((a: any) => a && typeof a === 'object' && typeof a.destination === 'string')
    .slice(0, 4)
    .map((a: any, idx: number) => ({
      id: typeof a.id === 'string' && a.id.trim() ? a.id.slice(0, 48) : `act_${idx + 1}`,
      destination: a.destination.trim(),
      label: typeof a.label === 'string' ? a.label.trim().slice(0, 70) : '',
      reason: typeof a.reason === 'string' ? a.reason.trim().slice(0, 180) : undefined,
      topicId: typeof a.topicId === 'string' ? a.topicId.trim().slice(0, 64) : undefined,
      skillTopicId:
        typeof a.skillTopicId === 'string' ? a.skillTopicId.trim().slice(0, 64) : undefined,
      examTrackId:
        typeof a.examTrackId === 'string' ? (a.examTrackId.trim() as any) : undefined,
      dayNumber: typeof a.dayNumber === 'number' ? a.dayNumber : undefined,
      drillCategory: typeof a.drillCategory === 'string' ? a.drillCategory.trim().slice(0, 40) : undefined,
      writingPrompt: typeof a.writingPrompt === 'string' ? a.writingPrompt.trim().slice(0, 180) : undefined,
      writingActivityType:
        typeof a.writingActivityType === 'string' ? (a.writingActivityType.trim() as any) : undefined,
      speakingPhrase: typeof a.speakingPhrase === 'string' ? a.speakingPhrase.trim().slice(0, 180) : undefined,
    }));

  const adaptationReason =
    typeof parsed.adaptationReason === 'string' && parsed.adaptationReason.trim()
      ? parsed.adaptationReason.trim().slice(0, 220)
      : undefined;

  const sessionSummaryNote =
    typeof parsed.sessionSummaryNote === 'string' && parsed.sessionSummaryNote.trim()
      ? parsed.sessionSummaryNote.trim().slice(0, 220)
      : undefined;

  return {
    ok: true,
    data: {
      reply: parsed.reply,
      correction: typeof parsed.correction === 'string' ? parsed.correction : '',
      grammarTip: typeof parsed.grammarTip === 'string' ? parsed.grammarTip : '',
      suggestedNextPhrases,
      keyVocabulary,
      ...(memoryNote ? { memoryNote } : {}),
      ...(detectedMood ? { detectedMood } : {}),
      ...(teachingMode ? { teachingMode } : {}),
      ...(practiceExercise ? { practiceExercise } : {}),
      ...(writingReview ? { writingReview } : {}),
      ...(recommendedActions.length > 0 ? { recommendedActions } : {}),
      ...(adaptationReason ? { adaptationReason } : {}),
      ...(sessionSummaryNote ? { sessionSummaryNote } : {}),
    },
  };
}

export function formatSseEvent(event: string, data: unknown): string {
  return `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
}

/**
 * Parses complete SSE frames from a rolling buffer and invokes `onEvent` for each frame.
 * Returns any incomplete trailing frame to keep in the rolling buffer.
 */
export function consumeSseBuffer(
  buffer: string,
  onEvent: (event: string, data: any) => void
): string {
  const normalized = buffer.replace(/\r\n/g, '\n');
  const frames = normalized.split('\n\n');
  const remainder = frames.pop() ?? '';

  for (const frame of frames) {
    const trimmed = frame.trim();
    if (!trimmed) continue;

    let eventName = 'message';
    const dataLines: string[] = [];

    for (const line of frame.split('\n')) {
      if (line.startsWith(':')) continue; // SSE comment / keepalive
      if (line.startsWith('event:')) {
        eventName = line.slice('event:'.length).trim() || 'message';
      } else if (line.startsWith('data:')) {
        dataLines.push(line.slice('data:'.length).trimStart());
      }
    }

    if (dataLines.length === 0) continue;
    const rawData = dataLines.join('\n');
    try {
      onEvent(eventName, JSON.parse(rawData));
    } catch {
      onEvent(eventName, rawData);
    }
  }

  return remainder;
}
