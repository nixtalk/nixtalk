import crypto from 'crypto';
import type { PaddleSandboxConfig, SubscriptionPlanId } from './config';
import { FinancialError } from './errors';

// Fixed on purpose: this adapter cannot reach Paddle's live API.
export const PADDLE_SANDBOX_API_URL = 'https://sandbox-api.paddle.com';
const SANDBOX_KEY_PREFIX = 'pdl_sdbx_apikey_';
const SIGNATURE_TOLERANCE_MS = 5000;

export interface PaddleWebhookEvent {
  id: string;
  type: string;
  occurredAt: string;
  data: any;
}

export interface CheckoutSession {
  transactionId: string;
  checkoutUrl: string | null;
}

export interface PaddleTransaction {
  id: string;
  status: string;
  uid: string;
  subscriptionId: string | null;
}

function invalidSignature(): FinancialError {
  return new FinancialError(401, 'invalid_signature', 'The webhook signature is not valid.');
}

/** Checks Paddle-Signature against the untouched request body, then parses it. */
export function verifyPaddleWebhook(params: {
  rawBody: string;
  signatureHeader: unknown;
  secret: string;
  nowMs: number;
}): PaddleWebhookEvent {
  const { rawBody, signatureHeader, secret, nowMs } = params;
  if (typeof signatureHeader !== 'string') throw invalidSignature();
  let timestamp = '';
  const signatures: string[] = [];
  for (const part of signatureHeader.split(';')) {
    const [key, value = ''] = part.trim().split('=');
    if (key === 'ts') timestamp = value;
    if (key === 'h1') signatures.push(value);
  }
  if (!/^\d{1,12}$/.test(timestamp)) throw invalidSignature();
  const expected = crypto.createHmac('sha256', secret).update(`${timestamp}:${rawBody}`).digest();
  const matches = signatures.some(
    value => /^[0-9a-f]{64}$/i.test(value) && crypto.timingSafeEqual(Buffer.from(value, 'hex'), expected)
  );
  if (!matches) throw invalidSignature();
  if (Math.abs(nowMs - Number(timestamp) * 1000) > SIGNATURE_TOLERANCE_MS) {
    throw new FinancialError(401, 'stale_signature', 'The webhook is too old to accept.');
  }
  let body: any;
  try {
    body = JSON.parse(rawBody);
  } catch {
    body = null;
  }
  if (!body?.event_id || !body?.event_type || Number.isNaN(Date.parse(body?.occurred_at)) || !body?.data?.id) {
    throw new FinancialError(400, 'invalid_webhook', 'The webhook body is not a valid Paddle event.');
  }
  return {
    id: String(body.event_id),
    type: String(body.event_type),
    occurredAt: new Date(body.occurred_at).toISOString(),
    data: body.data,
  };
}

export class PaddleSandboxAdapter {
  constructor(
    private readonly config: PaddleSandboxConfig,
    private readonly fetchFn: typeof fetch = fetch,
    private readonly timeoutMs = 8000
  ) {
    if (config.apiKey && !config.apiKey.startsWith(SANDBOX_KEY_PREFIX)) {
      throw new Error('PADDLE_SANDBOX_API_KEY is not a Paddle sandbox key. Live keys are refused.');
    }
    if (config.clientToken && !config.clientToken.startsWith('test_')) {
      throw new Error('PADDLE_SANDBOX_CLIENT_TOKEN is not a Paddle sandbox token. Live tokens are refused.');
    }
  }

  get isConfigured(): boolean {
    return Boolean(this.config.apiKey);
  }

  get webhookSecret(): string {
    return this.config.webhookSecret;
  }

  /** Public by design: Paddle.js needs it in the browser. */
  get clientToken(): string | null {
    return this.config.clientToken || null;
  }

  isPlanAvailable(planId: SubscriptionPlanId): boolean {
    return this.isConfigured && Boolean(this.config.prices[planId]);
  }

  planForPrice(priceId: unknown): SubscriptionPlanId | null {
    const match = Object.entries(this.config.prices).find(([, price]) => price && price === priceId);
    return match ? (match[0] as SubscriptionPlanId) : null;
  }

  async createCheckout(uid: string, planId: SubscriptionPlanId): Promise<CheckoutSession> {
    if (!this.isPlanAvailable(planId)) {
      throw new FinancialError(503, 'paddle_not_configured', 'Sandbox checkout is not configured for this plan.');
    }
    const data = await this.request('POST', '/transactions', {
      items: [{ price_id: this.config.prices[planId], quantity: 1 }],
      // Set by the server, and copied by Paddle to the subscription and its renewals.
      custom_data: { nixtalk_uid: uid },
    });
    return { transactionId: String(data.id), checkoutUrl: data.checkout?.url || null };
  }

  async getTransaction(id: string): Promise<PaddleTransaction> {
    const data = await this.request('GET', `/transactions/${encodeURIComponent(id)}`);
    return {
      id: String(data.id),
      status: String(data.status),
      uid: String(data.custom_data?.nixtalk_uid || ''),
      subscriptionId: data.subscription_id || null,
    };
  }

  /** The subscription stays active until the end of the period already paid for. */
  async cancelAtPeriodEnd(subscriptionId: string): Promise<void> {
    await this.request('POST', `/subscriptions/${encodeURIComponent(subscriptionId)}/cancel`, {
      effective_from: 'next_billing_period',
    });
  }

  private async request(method: string, path: string, body?: object): Promise<any> {
    if (!this.isConfigured) {
      throw new FinancialError(503, 'paddle_not_configured', 'Paddle Sandbox is not configured.');
    }
    let res: Response;
    try {
      // Not retried: Paddle offers no idempotency key, so a retry could create a second checkout.
      res = await this.fetchFn(`${PADDLE_SANDBOX_API_URL}${path}`, {
        method,
        headers: { Authorization: `Bearer ${this.config.apiKey}`, 'Content-Type': 'application/json', 'Paddle-Version': '1' },
        body: body && JSON.stringify(body),
        redirect: 'error',
        signal: AbortSignal.timeout(this.timeoutMs),
      });
    } catch {
      throw new FinancialError(503, 'paddle_unavailable', 'Paddle Sandbox is temporarily unavailable.');
    }
    const payload: any = await res.json().catch(() => null);
    if (!res.ok || !payload?.data) {
      console.error(`[preview-financial] Paddle ${method} ${path.split('/')[1]} failed: ${res.status} ${payload?.error?.code || ''}`);
      if (res.status === 404) throw new FinancialError(404, 'paddle_not_found', 'Paddle could not find this item.');
      throw new FinancialError(502, 'paddle_error', 'Paddle Sandbox could not complete the request.');
    }
    return payload.data;
  }
}
