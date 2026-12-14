import {
  CanonicalLanguageInfo,
  getLanguageCode,
  resolveSupportedLanguage,
} from './languageUtils';
import {
  TranslationContentType,
  TranslationResult,
  TranslationScopeType,
} from '../types';

export const TRANSLATION_MAX_TEXT_LENGTH = 5000;
export const TRANSLATION_CACHE_VERSION = 1;

export const ALLOWED_TRANSLATION_CONTENT_TYPES: readonly TranslationContentType[] = [
  'chat',
  'voice_room',
  'lesson',
  'grammar',
  'vocabulary',
  'quiz',
  'example',
  'general',
] as const;

export const ALLOWED_TRANSLATION_SCOPE_TYPES: readonly TranslationScopeType[] = [
  'conversation',
  'voice_room',
  'learn',
  'general',
] as const;

export function computeContentHash(text: string): string {
  // Deterministic dual FNV-1a 32-bit hex digest (safe in browser & Node without async crypto)
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i);
    h1 ^= c;
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= c + (i & 0xff);
    h2 = Math.imul(h2, 0x85ebca6b);
  }
  const part1 = (h1 >>> 0).toString(16).padStart(8, '0');
  const part2 = (h2 >>> 0).toString(16).padStart(8, '0');
  return `${part1}${part2}_${text.length}`;
}

export function buildTranslationCacheKey(params: {
  uid: string;
  scopeType?: TranslationScopeType;
  scopeId?: string | null;
  messageId?: string | null;
  contentHash: string;
  sourceLanguage?: string | null;
  targetLanguage: string;
  version?: number;
}): string {
  const uid = (params.uid || '').trim();
  const scopeType = params.scopeType || 'general';
  const scopeId = (params.scopeId || 'global').trim();
  const messageKey = (params.messageId || params.contentHash).trim();
  const resolvedSource =
    params.sourceLanguage &&
    params.sourceLanguage !== 'auto' &&
    params.sourceLanguage !== 'auto-detect'
      ? resolveSupportedLanguage(params.sourceLanguage)?.code || params.sourceLanguage.trim().toLowerCase()
      : 'auto';
  const resolvedTarget =
    resolveSupportedLanguage(params.targetLanguage)?.code ||
    getLanguageCode(params.targetLanguage) ||
    params.targetLanguage.trim().toLowerCase();
  const version = params.version ?? TRANSLATION_CACHE_VERSION;

  return `v${version}:${uid}:${scopeType}:${scopeId}:${messageKey}:${params.contentHash}:${resolvedSource}->${resolvedTarget}`;
}

export interface ValidatedTranslationInput {
  text: string;
  targetLang: CanonicalLanguageInfo;
  sourceLang: CanonicalLanguageInfo | null;
  contentType: TranslationContentType;
  scopeType: TranslationScopeType;
  conversationId: string | null;
  roomId: string | null;
  messageId: string | null;
  forceTranslate: boolean;
  context: string;
}

const SAFE_SCOPE_ID_REGEX = /^[a-zA-Z0-9_-]{1,128}$/;

export function validateTranslationRequestPayload(
  rawBody: unknown
):
  | { ok: true; data: ValidatedTranslationInput }
  | { ok: false; status: number; error: string } {
  const body = (rawBody && typeof rawBody === 'object' ? rawBody : {}) as Record<string, any>;

  if (typeof body.text !== 'string') {
    return { ok: false, status: 400, error: 'Text is required for translation.' };
  }

  const trimmedText = body.text.trim();
  if (!trimmedText) {
    return { ok: false, status: 400, error: 'Message text cannot be empty.' };
  }

  if (trimmedText.length > TRANSLATION_MAX_TEXT_LENGTH) {
    return {
      ok: false,
      status: 400,
      error: `Text exceeds maximum translation length of ${TRANSLATION_MAX_TEXT_LENGTH} characters.`,
    };
  }

  if (typeof body.targetLanguage !== 'string' || !body.targetLanguage.trim()) {
    return { ok: false, status: 400, error: 'A supported targetLanguage is required.' };
  }

  const targetLang = resolveSupportedLanguage(body.targetLanguage);
  if (!targetLang) {
    return {
      ok: false,
      status: 400,
      error: `Unsupported target language "${String(body.targetLanguage).slice(0, 40)}". Please choose a supported language.`,
    };
  }

  let sourceLang: CanonicalLanguageInfo | null = null;
  if (typeof body.sourceLanguage === 'string' && body.sourceLanguage.trim()) {
    const rawSource = body.sourceLanguage.trim().toLowerCase();
    if (rawSource !== 'auto' && rawSource !== 'auto-detect') {
      sourceLang = resolveSupportedLanguage(body.sourceLanguage);
      if (!sourceLang) {
        return {
          ok: false,
          status: 400,
          error: `Unsupported source language "${String(body.sourceLanguage).slice(0, 40)}".`,
        };
      }
    }
  }

  const rawContentType = typeof body.contentType === 'string' ? body.contentType.trim() : 'general';
  const contentType: TranslationContentType = ALLOWED_TRANSLATION_CONTENT_TYPES.includes(
    rawContentType as TranslationContentType
  )
    ? (rawContentType as TranslationContentType)
    : 'general';

  const rawScopeType =
    typeof body.scopeType === 'string'
      ? body.scopeType.trim()
      : contentType === 'voice_room'
      ? 'voice_room'
      : contentType === 'chat'
      ? 'conversation'
      : 'general';

  if (!ALLOWED_TRANSLATION_SCOPE_TYPES.includes(rawScopeType as TranslationScopeType)) {
    return { ok: false, status: 400, error: 'Invalid translation scopeType.' };
  }
  const scopeType = rawScopeType as TranslationScopeType;

  const conversationId =
    typeof body.conversationId === 'string' && body.conversationId.trim()
      ? body.conversationId.trim()
      : null;
  const roomId =
    typeof body.roomId === 'string' && body.roomId.trim() ? body.roomId.trim() : null;
  const messageId =
    typeof body.messageId === 'string' && body.messageId.trim()
      ? body.messageId.trim().slice(0, 128)
      : null;

  if (scopeType === 'conversation') {
    if (!conversationId || !SAFE_SCOPE_ID_REGEX.test(conversationId)) {
      return {
        ok: false,
        status: 400,
        error: 'A valid conversationId is required when translating conversation messages.',
      };
    }
  }

  if (scopeType === 'voice_room') {
    if (!roomId || !SAFE_SCOPE_ID_REGEX.test(roomId)) {
      return {
        ok: false,
        status: 400,
        error: 'A valid roomId is required when translating voice room messages.',
      };
    }
  }

  const context =
    typeof body.context === 'string' ? body.context.trim().slice(0, 300) : '';

  return {
    ok: true,
    data: {
      text: trimmedText,
      targetLang,
      sourceLang,
      contentType,
      scopeType,
      conversationId,
      roomId,
      messageId,
      forceTranslate: body.forceTranslate === true,
      context,
    },
  };
}

export function buildTranslationSystemInstruction(input: ValidatedTranslationInput): string {
  const sourceDirective = input.sourceLang
    ? `Source hint: ${input.sourceLang.name} (${input.sourceLang.code}).`
    : 'Auto-detect source language accurately.';

  const sameLangDirective = input.forceTranslate
    ? `Even if already in ${input.targetLang.name} (${input.targetLang.code}), return clean natural phrasing in ${input.targetLang.name}.`
    : `If already predominantly in ${input.targetLang.name} (${input.targetLang.code}), set alreadyInTargetLanguage=true and keep original text unchanged in translatedText.`;

  const contentGuidance: Record<TranslationContentType, string> = {
    chat: 'Real-time chat message: keep conversational tone, idioms, warmth, and emojis natural.',
    voice_room: 'Live Voice Room chat: translate quickly, naturally, and concisely.',
    lesson: 'This is educational lesson copy. Keep instructional clarity for language learners.',
    grammar: 'Grammar explanation: keep grammatical terms accurate and natural.',
    vocabulary: 'Vocabulary word/phrase: give the most accurate natural meaning in context.',
    quiz: 'Quiz prompt/question: translate accurately without revealing answers.',
    example: 'Learner example sentence: preserve natural structure and register.',
    general: 'Translate cleanly, naturally, and faithfully.',
  };

  return [
    `NixTalk Translator -> ${input.targetLang.name} (${input.targetLang.code}). ${sourceDirective}`,
    contentGuidance[input.contentType],
    sameLangDirective,
    'Rules: Preserve proper names, numbers, dates, URLs, @mentions, hashtags, emojis, and line breaks exactly. Never omit or invent content. Use native script for ur/ar/fa/ps. Return valid JSON matching schema.',
  ].join('\n');
}

export function buildTranslationUserPrompt(input: ValidatedTranslationInput): string {
  const ctxLine = input.context ? `Context: ${input.context}\n` : '';
  return `${ctxLine}Target: ${input.targetLang.name} (${input.targetLang.code}) | Type: ${input.contentType}\nText:\n"""\n${input.text}\n"""`;
}

export function validateStructuredTranslationPayload(
  rawJson: unknown,
  input: ValidatedTranslationInput
): TranslationResult | null {
  if (!rawJson || typeof rawJson !== 'object') return null;
  const obj = rawJson as Record<string, any>;

  const rawTranslated =
    typeof obj.translatedText === 'string' ? obj.translatedText.trim() : '';
  if (!rawTranslated) return null;

  const detectedRawName =
    typeof obj.detectedSourceLanguage === 'string'
      ? obj.detectedSourceLanguage.trim()
      : '';
  const detectedRawCode =
    typeof obj.detectedSourceLanguageCode === 'string'
      ? obj.detectedSourceLanguageCode.trim().toLowerCase()
      : '';

  const resolvedDetected =
    resolveSupportedLanguage(detectedRawCode) ||
    resolveSupportedLanguage(detectedRawName) ||
    input.sourceLang;

  const detectedSourceLanguage =
    resolvedDetected?.name || detectedRawName || 'Detected Language';
  const detectedSourceLanguageCode =
    resolvedDetected?.code ||
    (detectedRawCode ? detectedRawCode.slice(0, 8) : getLanguageCode(detectedSourceLanguage));

  const inferredAlready =
    detectedSourceLanguageCode === input.targetLang.code && !input.forceTranslate;
  const alreadyInTargetLanguage =
    typeof obj.alreadyInTargetLanguage === 'boolean'
      ? obj.alreadyInTargetLanguage
      : inferredAlready;

  return {
    originalText: input.text,
    translatedText: rawTranslated,
    detectedSourceLanguage,
    detectedSourceLanguageCode,
    targetLanguage: input.targetLang.name,
    targetLanguageCode: input.targetLang.code,
    alreadyInTargetLanguage,
    contentType: input.contentType,
  };
}
