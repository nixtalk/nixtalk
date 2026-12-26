/**
 * Centralized Frontend API Client
 * Resolves the API base URL cleanly for both unified Render hosting (same-origin)
 * and split frontend/backend deployments (via VITE_API_BASE_URL).
 */

const DEFAULT_TIMEOUT_MS = 15_000;

export interface ApiFetchOptions extends RequestInit {
  /** Request timeout in milliseconds (defaults to 15000ms). */
  timeoutMs?: number;
  /** Optional number of retries on transient network / 502 / 503 / 504 responses (safe for GET/HEAD). */
  retries?: number;
  /** Optional Firebase ID token provider; when supplied, sets Authorization: Bearer <token>. */
  getAuthToken?: () => Promise<string | null | undefined>;
}

function validateBaseUrl(raw?: string): string {
  if (!raw || typeof raw !== 'string') return '';
  const trimmed = raw.trim().replace(/\/+$/, '');
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return '';
    }
    // Preserve optional path prefix without trailing slash
    const pathPart = parsed.pathname.replace(/\/+$/, '');
    return `${parsed.origin}${pathPart}`;
  } catch {
    return '';
  }
}

/**
 * Returns the configured API base URL (empty string for same-origin unified hosting).
 */
export function getApiBaseUrl(envOverride?: Record<string, string | undefined>): string {
  const raw =
    envOverride !== undefined
      ? envOverride.VITE_API_BASE_URL
      : (typeof import.meta !== 'undefined' && (import.meta as any).env?.VITE_API_BASE_URL) || '';
  return validateBaseUrl(raw);
}

/**
 * Builds an absolute or same-origin API URL from a relative path.
 */
export function apiUrl(path: string, envOverride?: Record<string, string | undefined>): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const base = getApiBaseUrl(envOverride);
  return base ? `${base}${normalizedPath}` : normalizedPath;
}

function isRetryableStatus(status: number): boolean {
  return status === 502 || status === 503 || status === 504;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Performs a fetch request against the NixTalk backend with timeout, optional Bearer auth,
 * and safe retry handling for transient gateway errors on idempotent requests.
 */
export async function apiFetch(path: string, options: ApiFetchOptions = {}): Promise<Response> {
  const {
    timeoutMs = DEFAULT_TIMEOUT_MS,
    retries,
    getAuthToken,
    headers: rawHeaders,
    signal: externalSignal,
    ...rest
  } = options;

  const method = (rest.method || 'GET').toUpperCase();
  const maxRetries = retries !== undefined ? Math.max(0, retries) : method === 'GET' || method === 'HEAD' ? 1 : 0;

  const headers = new Headers(rawHeaders || {});
  if (getAuthToken && !headers.has('Authorization')) {
    try {
      const token = await getAuthToken();
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
    } catch {
      // Allow server to respond with 401 when auth is required
    }
  }

  const targetUrl = apiUrl(path);
  let lastError: unknown;

  for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
    const controller = new AbortController();
    const onExternalAbort = () => controller.abort();
    if (externalSignal) {
      if (externalSignal.aborted) {
        controller.abort();
      } else {
        externalSignal.addEventListener('abort', onExternalAbort, { once: true });
      }
    }

    const timeoutId =
      timeoutMs > 0 ? setTimeout(() => controller.abort(), timeoutMs) : null;

    try {
      const response = await fetch(targetUrl, {
        ...rest,
        headers,
        signal: controller.signal,
      });

      if (attempt < maxRetries && isRetryableStatus(response.status)) {
        await sleep(250 * (attempt + 1));
        continue;
      }
      return response;
    } catch (err) {
      lastError = err;
      if (attempt < maxRetries && !externalSignal?.aborted) {
        await sleep(250 * (attempt + 1));
        continue;
      }
      throw err;
    } finally {
      if (timeoutId !== null) clearTimeout(timeoutId);
      if (externalSignal) {
        externalSignal.removeEventListener('abort', onExternalAbort);
      }
    }
  }

  throw lastError instanceof Error ? lastError : new Error('API request failed.');
}

/**
 * Extracts a safe user-facing error message from a non-OK Response.
 */
export async function readApiErrorMessage(response: Response, fallback = 'Request failed.'): Promise<string> {
  try {
    const data = await response.clone().json();
    if (data && typeof data.error === 'string' && data.error.trim()) {
      return data.error.trim();
    }
    if (data && typeof data.message === 'string' && data.message.trim()) {
      return data.message.trim();
    }
  } catch {
    // ignore non-JSON body
  }
  return fallback;
}
