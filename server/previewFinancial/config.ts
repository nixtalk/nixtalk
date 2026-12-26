import os from 'os';
import path from 'path';

type Env = Record<string, string | undefined>;

export interface PaddleSandboxConfig {
  apiKey: string;
  webhookSecret: string;
  clientToken: string;
  prices: Record<SubscriptionPlanId, string>;
}

export type SubscriptionPlanId = 'nixtalk_pro' | 'ai_coach_plus';

export interface PreviewFinancialConfig {
  blnkBaseUrl: string;
  blnkApiKey: string;
  namespace: string;
  timeoutMs: number;
  dataDir: string;
  purchaseWebhookSecret?: string;
  /** PKR accounting/FX rules remain disabled until explicitly approved. */
  allowPkrAccounting?: boolean;
  paddle: PaddleSandboxConfig;
}

/** Off unless explicitly enabled, and never available in production. */
export function isPreviewFinancialEnabled(isProduction: boolean, env: Env = process.env): boolean {
  return !isProduction && env.NODE_ENV !== 'production' && env.PREVIEW_FINANCIAL_ENABLED === 'true';
}

const LOOPBACK_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]']);

/** The ledger key must never cross a network unencrypted. */
export function assertSafeBlnkUrl(raw: string): string {
  const url = new URL(raw);
  if (url.username || url.password) throw new Error('BLNK_API_URL must not contain credentials.');
  if (url.protocol === 'https:' || (url.protocol === 'http:' && LOOPBACK_HOSTS.has(url.hostname))) {
    return url.origin;
  }
  throw new Error('BLNK_API_URL must use HTTPS unless it points at this machine.');
}

/**
 * Ledger accounts are separated by namespace. Only preview and test names are accepted, so this
 * module can never address accounts created for another purpose.
 */
export function assertPreviewNamespace(namespace: string): string {
  if (namespace.length > 40 || !/^(preview|test)(_[a-z0-9]+)*$/.test(namespace)) {
    throw new Error('PREVIEW_FINANCIAL_NAMESPACE must be "preview" or "test", optionally followed by _name (a-z, 0-9).');
  }
  return namespace;
}

export function loadPreviewFinancialConfig(env: Env = process.env): PreviewFinancialConfig {
  const namespace = assertPreviewNamespace(env.PREVIEW_FINANCIAL_NAMESPACE || 'preview');
  const blnkApiKey = (env.BLNK_API_KEY || '').trim();
  if (!blnkApiKey) throw new Error('BLNK_API_KEY is required when PREVIEW_FINANCIAL_ENABLED is true.');
  const timeoutMs = Number(env.BLNK_TIMEOUT_MS || 5000);
  if (!Number.isFinite(timeoutMs) || timeoutMs < 100 || timeoutMs > 30_000) {
    throw new Error('BLNK_TIMEOUT_MS must be between 100 and 30000.');
  }
  return {
    blnkBaseUrl: assertSafeBlnkUrl(env.BLNK_API_URL || 'http://127.0.0.1:5001'),
    blnkApiKey,
    namespace,
    timeoutMs,
    dataDir: env.PREVIEW_FINANCIAL_DATA_DIR || path.join(os.homedir(), '.nixtalk-preview-financial'),
    purchaseWebhookSecret: (env.PREVIEW_PURCHASE_WEBHOOK_SECRET || '').trim(),
    allowPkrAccounting: String(env.PADDLE_ALLOW_PKR_ACCOUNTING || '').trim().toLowerCase() === 'true',
    paddle: {
      apiKey: (env.PADDLE_SANDBOX_API_KEY || '').trim(),
      webhookSecret: (env.PADDLE_SANDBOX_WEBHOOK_SECRET || '').trim(),
      clientToken: (env.PADDLE_SANDBOX_CLIENT_TOKEN || '').trim(),
      prices: {
        nixtalk_pro: (env.PADDLE_SANDBOX_PRICE_NIXTALK_PRO || '').trim(),
        ai_coach_plus: (env.PADDLE_SANDBOX_PRICE_AI_COACH_PLUS || '').trim(),
      },
    },
  };
}
