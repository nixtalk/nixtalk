export type GeminiErrorCategory =
  | 'rate_limit'
  | 'unavailable'
  | 'timeout'
  | 'aborted'
  | 'validation'
  | 'auth'
  | 'network'
  | 'unknown';

export interface ClassifiedGeminiError {
  category: GeminiErrorCategory;
  statusCode: number;
  retryable: boolean;
  userMessage: string;
  rawMessage: string;
}

export interface RetryWithBackoffOptions {
  maxRetries?: number;
  baseDelayMs?: number;
  maxDelayMs?: number;
  jitterMs?: number;
  signal?: AbortSignal;
  sleep?: (ms: number, signal?: AbortSignal) => Promise<void>;
  random?: () => number;
  onRetry?: (info: {
    attempt: number;
    maxRetries: number;
    delayMs: number;
    classified: ClassifiedGeminiError;
  }) => void;
  shouldRetry?: (err: unknown, classified: ClassifiedGeminiError) => boolean;
}

export function createAbortError(message = 'Request cancelled by user.'): Error {
  const err = new Error(message);
  err.name = 'AbortError';
  return err;
}

export function defaultSleep(ms: number, signal?: AbortSignal): Promise<void> {
  if (signal?.aborted) {
    return Promise.reject(createAbortError());
  }
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      cleanup();
      resolve();
    }, ms);
    const onAbort = () => {
      clearTimeout(timer);
      cleanup();
      reject(createAbortError());
    };
    const cleanup = () => {
      signal?.removeEventListener('abort', onAbort);
    };
    signal?.addEventListener('abort', onAbort, { once: true });
  });
}

function extractNumericStatus(err: any): number | undefined {
  if (!err) return undefined;
  const direct = Number(err.status ?? err.statusCode ?? err.code);
  if (Number.isFinite(direct) && direct >= 400 && direct <= 599) {
    return direct;
  }
  const msg = String(err.message || '');
  if (msg.includes('{')) {
    try {
      const start = msg.indexOf('{');
      const parsed = JSON.parse(msg.slice(start));
      const nestedCode = Number(parsed?.error?.code ?? parsed?.code);
      if (Number.isFinite(nestedCode) && nestedCode >= 400 && nestedCode <= 599) {
        return nestedCode;
      }
    } catch {
      // Ignore partial/malformed JSON snippets
    }
  }
  const match = msg.match(/\b(400|401|403|404|408|429|500|502|503|504)\b/);
  if (match) return Number(match[1]);
  return undefined;
}

/**
 * Classifies Gemini / HTTP upstream failures into deterministic retryable vs non-retryable categories
 * and produces clean, user-friendly messaging without leaking raw API payloads or keys.
 */
export function classifyGeminiError(err: any): ClassifiedGeminiError {
  if (err?.name === 'AbortError' || err?.message === 'REQUEST_ABORTED') {
    return {
      category: 'aborted',
      statusCode: 499,
      retryable: false,
      userMessage: 'Request cancelled.',
      rawMessage: String(err?.message || 'Aborted'),
    };
  }

  const rawMessage = String(err?.message || err || 'Unknown AI service error');
  const upper = rawMessage.toUpperCase();
  const statusHint = extractNumericStatus(err);

  if (rawMessage === 'AI_TIMEOUT' || statusHint === 504 || upper.includes('DEADLINE_EXCEEDED') || upper.includes('TIMED OUT')) {
    return {
      category: 'timeout',
      statusCode: 504,
      retryable: true,
      userMessage: 'Nix AI took too long to respond. Please tap Retry.',
      rawMessage,
    };
  }

  if (
    statusHint === 503 ||
    upper.includes('UNAVAILABLE') ||
    upper.includes('HIGH DEMAND') ||
    upper.includes('OVERLOADED')
  ) {
    return {
      category: 'unavailable',
      statusCode: 503,
      retryable: true,
      userMessage:
        'Nix AI is temporarily busy due to high demand (503). Please wait a moment and tap Retry.',
      rawMessage,
    };
  }

  if (
    statusHint === 429 ||
    upper.includes('RESOURCE_EXHAUSTED') ||
    upper.includes('RATE LIMIT') ||
    upper.includes('QUOTA')
  ) {
    return {
      category: 'rate_limit',
      statusCode: 429,
      retryable: true,
      userMessage:
        'AI request limit reached right now (429). Please wait a few seconds and tap Retry.',
      rawMessage,
    };
  }

  if (statusHint === 401 || statusHint === 403 || upper.includes('PERMISSION_DENIED') || upper.includes('API_KEY_INVALID')) {
    return {
      category: 'auth',
      statusCode: 502,
      retryable: false,
      userMessage: 'AI service configuration could not be verified. Please try again later.',
      rawMessage,
    };
  }

  if (statusHint === 400 || statusHint === 404 || upper.includes('INVALID_ARGUMENT')) {
    return {
      category: 'validation',
      statusCode: 400,
      retryable: false,
      userMessage: 'That message could not be processed by AI Companion. Please rephrase and try again.',
      rawMessage,
    };
  }

  if (
    statusHint === 500 ||
    statusHint === 502 ||
    upper.includes('ECONNRESET') ||
    upper.includes('ETIMEDOUT') ||
    upper.includes('EAI_AGAIN') ||
    upper.includes('FETCH FAILED') ||
    upper.includes('NETWORK')
  ) {
    return {
      category: 'network',
      statusCode: 503,
      retryable: true,
      userMessage: 'Temporary connection issue reaching Nix AI. Please tap Retry.',
      rawMessage,
    };
  }

  return {
    category: 'unknown',
    statusCode: statusHint && statusHint >= 500 ? statusHint : 502,
    retryable: false,
    userMessage: 'Nix AI encountered an unexpected issue. Please tap Retry.',
    rawMessage,
  };
}

export function computeBackoffDelayMs(
  attempt: number,
  options: {
    baseDelayMs?: number;
    maxDelayMs?: number;
    jitterMs?: number;
    random?: () => number;
  } = {}
): number {
  const base = Math.max(10, options.baseDelayMs ?? 450);
  const cap = Math.max(base, options.maxDelayMs ?? 3200);
  const jitterCap = Math.max(0, options.jitterMs ?? 250);
  const rng = options.random ?? Math.random;

  const exponential = Math.min(cap, base * Math.pow(2, attempt));
  const jitter = Math.round(rng() * jitterCap);
  return Math.min(cap + jitterCap, exponential + jitter);
}

/**
 * Executes an async AI operation with bounded exponential backoff + jitter for transient failures
 * (such as Gemini 503 UNAVAILABLE or 429 RESOURCE_EXHAUSTED).
 * Never retries non-retryable or aborted operations.
 */
export async function retryWithBackoff<T>(
  operation: (attempt: number) => Promise<T>,
  options: RetryWithBackoffOptions = {}
): Promise<T> {
  const maxRetries = Math.max(0, Math.min(4, options.maxRetries ?? 2));
  const sleepFn = options.sleep ?? defaultSleep;

  let lastError: unknown;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    if (options.signal?.aborted) {
      throw createAbortError();
    }

    try {
      return await operation(attempt);
    } catch (err) {
      lastError = err;
      const classified = classifyGeminiError(err);

      if (classified.category === 'aborted') {
        throw err;
      }

      if (!classified.retryable || attempt >= maxRetries) {
        throw err;
      }

      if (options.shouldRetry && !options.shouldRetry(err, classified)) {
        throw err;
      }

      const delayMs = computeBackoffDelayMs(attempt, {
        baseDelayMs: options.baseDelayMs,
        maxDelayMs: options.maxDelayMs,
        jitterMs: options.jitterMs,
        random: options.random,
      });

      options.onRetry?.({
        attempt: attempt + 1,
        maxRetries,
        delayMs,
        classified,
      });

      await sleepFn(delayMs, options.signal);
    }
  }

  throw lastError;
}

const APPROVED_FREE_TIER_MODELS = new Set([
  'gemini-4-hydrogen',
  'gemini-3.1-flash-lite',
  'gemini-3-flash',
  'gemini-3.5-flash',
]);

/**
 * Returns a configured fallback model ONLY if explicitly provided in env and verified
 * as an approved free-tier model; never hardcodes or silently switches to paid models.
 */
export function resolveConfiguredFallbackModel(
  primaryModel: string,
  configuredFallback?: string
): string | null {
  const candidate = (configuredFallback || '').trim();
  if (!candidate || candidate === primaryModel) return null;
  if (!APPROVED_FREE_TIER_MODELS.has(candidate)) return null;
  return candidate;
}
