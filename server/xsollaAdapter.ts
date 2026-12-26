import crypto from 'crypto';
import type { CurrencyCode, DiamondPackage, PaymentAdapterInfo } from '../src/types/economy';

/**
 * NixTalk — Xsolla Pay Station Sandbox Adapter (Prepared, NOT Activated)
 *
 * Security & Compliance Notes:
 * - Sandbox-only preparation. `liveChargesEnabled` is ALWAYS false until:
 *   1. Xsolla confirms merchant eligibility & approval for NixTalk's virtual Diamond
 *      and creator revenue-share model.
 *   2. Owner explicitly configures server-side credentials and approves live launch.
 * - Credentials are NEVER read from frontend code or VITE_* variables.
 * - Frontend success redirects are NEVER accepted as proof of payment; only verified
 *   server-side webhooks with matching SHA-1 Authorization signatures may authorize credits.
 * - Does NOT alter live Diamond valuation ($0.005/Purchased Diamond), package prices,
 *   bonus ratios, VIP thresholds, or Creator 50/50 revenue-share policies.
 */

export const XSOLLA_SANDBOX_PAY_STATION_HOST = 'https://sandbox-secure.xsolla.com';
export const XSOLLA_REQUIRED_ENV_VARS = [
  'XSOLLA_MERCHANT_ID',
  'XSOLLA_PROJECT_ID',
  'XSOLLA_API_KEY',
  'XSOLLA_WEBHOOK_SECRET_KEY',
] as const;

export type XsollaEnvironment = 'sandbox' | 'production_blocked';

export function resolveXsollaEnvironment(
  env: Record<string, string | undefined> = process.env
): XsollaEnvironment {
  // Production live charging is intentionally blocked pending merchant approval & owner launch gate.
  if (env.XSOLLA_SANDBOX_MODE === 'false' && env.XSOLLA_MERCHANT_APPROVED === 'true') {
    return 'production_blocked';
  }
  return 'sandbox';
}

export function getMissingXsollaEnvVars(
  env: Record<string, string | undefined> = process.env
): string[] {
  return XSOLLA_REQUIRED_ENV_VARS.filter(name => !String(env[name] || '').trim());
}

export function getXsollaAdapterInfo(
  env: Record<string, string | undefined> = process.env
): PaymentAdapterInfo {
  const missingVars = getMissingXsollaEnvVars(env);
  const configured = missingVars.length === 0;
  const merchantApproved = env.XSOLLA_MERCHANT_APPROVED === 'true';

  return {
    id: 'xsolla',
    label: 'Xsolla Pay Station (Global — Sandbox Prep)',
    channel: 'web_card_wallet',
    regions: ['INTL', 'US', 'UK', 'EU', 'MENA', 'APAC'],
    configured,
    // Strictly false until merchant approval + owner launch sign-off
    liveChargesEnabled: false,
    supportsRecurring: true,
    supportsWebhooks: true,
    supportsRefunds: true,
    webhookVerificationMode: 'SHA-1 (Authorization: Signature hex of rawBody + secretKey)',
    statusMessage: !merchantApproved
      ? configured
        ? 'Sandbox keys detected; merchant approval for virtual Diamonds/social gifting is still pending. Live charges remain blocked.'
        : `Sandbox-only adapter prepared. Missing server env vars: ${missingVars.join(', ')}. Merchant eligibility/approval pending.`
      : configured
      ? 'Sandbox credentials ready; live production charging remains gated behind explicit launch approval.'
      : `Merchant approval flag set, but missing server env vars: ${missingVars.join(', ')}.`,
    onboardingRequirements: [
      'Xsolla Publisher Account & completed Merchant of Record compliance review for virtual currency / social gifting',
      'Confirmed closed-loop / Creator payout terms, KYC (Sumsub) and tax (W-9/W-8BEN) alignment',
      'Server-side env vars: XSOLLA_MERCHANT_ID, XSOLLA_PROJECT_ID, XSOLLA_API_KEY, XSOLLA_WEBHOOK_SECRET_KEY',
      'Webhook endpoint registered in Publisher Account (Settings > Webhooks) pointing to HTTPS server',
    ],
  };
}

function timingSafeHexEqual(aHex: string, bHex: string): boolean {
  const a = String(aHex || '').trim().toLowerCase();
  const b = String(bHex || '').trim().toLowerCase();
  if (!a || a.length !== b.length) return false;
  return crypto.timingSafeEqual(Buffer.from(a, 'utf8'), Buffer.from(b, 'utf8'));
}

/**
 * Verifies Xsolla webhook Authorization header per Xsolla Pay Station documentation:
 * Header format: `Authorization: Signature <lowercase_hex>`
 * Digest: `SHA-1(rawBody + XSOLLA_WEBHOOK_SECRET_KEY)`
 */
export function verifyXsollaWebhookSignature(
  rawBody: string,
  authorizationHeader: string | undefined,
  secretKey: string | undefined
): boolean {
  if (!secretKey || !authorizationHeader || typeof rawBody !== 'string') {
    return false;
  }
  const match = /^Signature\s+([0-9a-fA-F]{40})$/.exec(authorizationHeader.trim());
  if (!match) {
    return false;
  }
  const providedHex = match[1].toLowerCase();
  const expectedHex = crypto
    .createHash('sha1')
    .update(rawBody + secretKey, 'utf8')
    .digest('hex');
  return timingSafeHexEqual(expectedHex, providedHex);
}

export type XsollaParsedEventType =
  | 'user_validation'
  | 'payment_succeeded'
  | 'payment_failed'
  | 'payment_cancelled'
  | 'payment_refunded'
  | 'payment_reversed';

export interface XsollaParsedWebhookEvent {
  eventId: string;
  eventType: XsollaParsedEventType;
  orderId: string;
  amountCents: number;
  currency: CurrencyCode;
  isSandbox: boolean;
  externalTransactionId?: string;
}

export type XsollaWebhookVerifyResult =
  | { ok: true; event: XsollaParsedWebhookEvent }
  | { ok: false; statusCode: number; error: string; code: string };

/**
 * Validates and parses an incoming Xsolla Pay Station webhook notification.
 * Rejects tampered payloads, missing signatures, invalid currencies, bad amounts,
 * and blocks non-sandbox events when running in sandbox-only mode.
 */
export function verifyAndParseXsollaWebhook(params: {
  rawBody: string;
  body?: Record<string, any>;
  headers: Record<string, string | string[] | undefined>;
  secret: string;
  env?: Record<string, string | undefined>;
}): XsollaWebhookVerifyResult {
  const { rawBody, headers, secret, env = process.env } = params;
  const rawAuth = headers['authorization'] ?? headers['Authorization'];
  const authHeader = Array.isArray(rawAuth) ? rawAuth[0] : rawAuth;

  if (!secret) {
    return {
      ok: false,
      statusCode: 503,
      error: 'Xsolla webhook secret key is not configured on the server.',
      code: 'provider_not_configured',
    };
  }

  if (!verifyXsollaWebhookSignature(rawBody, authHeader, secret)) {
    return {
      ok: false,
      statusCode: 401,
      error: 'Invalid Xsolla webhook signature.',
      code: 'invalid_signature',
    };
  }

  let payload: Record<string, any>;
  try {
    payload = rawBody ? JSON.parse(rawBody) : params.body || {};
  } catch {
    return {
      ok: false,
      statusCode: 400,
      error: 'Malformed Xsolla webhook JSON payload.',
      code: 'invalid_webhook_payload',
    };
  }

  const notificationType = String(payload.notification_type || payload.event || '').trim().toLowerCase();
  const isSandbox = Boolean(payload.settings?.mode === 'sandbox' || payload.sandbox === true);

  // Enforce strict sandbox isolation while merchant approval / live launch is blocked
  const xsollaEnv = resolveXsollaEnvironment(env);
  if (xsollaEnv === 'sandbox' && !isSandbox) {
    return {
      ok: false,
      statusCode: 403,
      error: 'Production Xsolla webhook rejected: adapter is locked to sandbox mode pending approval.',
      code: 'sandbox_only_violation',
    };
  }

  const typeMap: Record<string, XsollaParsedEventType> = {
    user_validation: 'user_validation',
    payment: 'payment_succeeded',
    order_paid: 'payment_succeeded',
    order_canceled: 'payment_cancelled',
    payment_canceled: 'payment_cancelled',
    payment_failed: 'payment_failed',
    refund: 'payment_refunded',
    order_refunded: 'payment_refunded',
    chargeback: 'payment_reversed',
  };

  const eventType = typeMap[notificationType];
  if (!eventType) {
    return {
      ok: false,
      statusCode: 400,
      error: `Unsupported Xsolla notification_type '${notificationType}'.`,
      code: 'unsupported_event',
    };
  }

  const rawTxId = String(
    payload.transaction?.id || payload.order?.id || payload.event_id || ''
  ).trim();
  const eventId = rawTxId
    ? `xsolla_${eventType}_${rawTxId}`
    : `xsolla_${eventType}_${crypto.createHash('sha256').update(rawBody).digest('hex').slice(0, 16)}`;

  if (eventType === 'user_validation') {
    const validatedUid = String(payload.user?.id || '').trim();
    if (!validatedUid || !/^[A-Za-z0-9_-]{3,128}$/.test(validatedUid)) {
      return {
        ok: false,
        statusCode: 400,
        error: 'Missing or invalid user.id in Xsolla user_validation webhook.',
        code: 'invalid_webhook_payload',
      };
    }
    return {
      ok: true,
      event: {
        eventId,
        eventType,
        orderId: validatedUid,
        amountCents: 0,
        currency: 'USD',
        isSandbox,
      },
    };
  }

  const orderId = String(
    payload.transaction?.external_id ||
      payload.order?.invoice_id ||
      payload.purchase?.virtual_items?.order_id ||
      payload.external_id ||
      ''
  ).trim();

  if (!orderId || !/^[A-Za-z0-9_-]{4,80}$/.test(orderId)) {
    return {
      ok: false,
      statusCode: 400,
      error: 'Missing or invalid external orderId in Xsolla webhook payload.',
      code: 'invalid_webhook_payload',
    };
  }

  const rawCurrency = String(
    payload.purchase?.checkout?.currency ||
      payload.purchase?.total?.currency ||
      payload.order?.currency ||
      payload.transaction?.currency ||
      ''
  )
    .trim()
    .toUpperCase();

  if (rawCurrency !== 'USD' && rawCurrency !== 'PKR') {
    return {
      ok: false,
      statusCode: 400,
      error: `Unsupported currency '${rawCurrency || 'missing'}' in Xsolla webhook.`,
      code: 'invalid_currency',
    };
  }

  const rawAmount =
    payload.purchase?.checkout?.amount ??
    payload.purchase?.total?.amount ??
    payload.order?.amount ??
    payload.transaction?.amount;
  const numericAmount = Number(rawAmount);
  if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
    return {
      ok: false,
      statusCode: 400,
      error: 'Invalid or non-positive payment amount in Xsolla webhook.',
      code: 'invalid_webhook_payload',
    };
  }

  const amountCents = Math.round(numericAmount * 100);

  return {
    ok: true,
    event: {
      eventId,
      eventType,
      orderId,
      amountCents,
      currency: rawCurrency as CurrencyCode,
      isSandbox,
      ...(rawTxId ? { externalTransactionId: rawTxId } : {}),
    },
  };
}

export interface BuildXsollaSandboxOrderParams {
  uid: string;
  packageId: string;
  currency: CurrencyCode;
  packages: DiamondPackage[];
  /** Client-supplied values are NEVER trusted; if passed, rejected on mismatch. */
  expectedAmountCents?: number;
  orderId?: string;
  env?: Record<string, string | undefined>;
}

export interface XsollaSandboxTokenRequest {
  orderId: string;
  environment: 'sandbox';
  sandbox: true;
  payStationHost: string;
  merchantApproved: false;
  liveChargeAllowed: false;
  payload: {
    user: { id: { value: string } };
    purchase: {
      checkout: {
        currency: CurrencyCode;
        amount: number;
      };
      description: { value: string };
    };
    settings: {
      mode: 'sandbox';
      external_id: string;
      currency: CurrencyCode;
    };
    custom_parameters: {
      package_id: string;
      diamonds: number;
      bonus_diamonds: number;
      nixtalk_order_id: string;
      is_sandbox: true;
    };
  };
}

/**
 * Prepares a server-validated Xsolla Pay Station sandbox token request payload.
 * - Never trusts client-provided prices or Diamond counts.
 * - Always forces `sandbox: true` and `liveChargeAllowed: false`.
 * - Never performs a network charge or credits any wallet balance.
 */
export function buildXsollaSandboxTokenRequest(
  params: BuildXsollaSandboxOrderParams
): XsollaSandboxTokenRequest {
  const { uid, packageId, currency, packages, expectedAmountCents } = params;

  if (!uid || !/^[A-Za-z0-9_-]{3,128}$/.test(uid)) {
    throw new Error('Invalid authenticated user ID.');
  }
  if (currency !== 'USD' && currency !== 'PKR') {
    throw new Error(`Unsupported currency '${currency}'. Only USD and PKR are permitted.`);
  }

  const pkg = packages.find(p => p.id === packageId && p.active);
  if (!pkg) {
    throw new Error(`Diamond package '${packageId}' was not found or is inactive.`);
  }

  const authoritativeAmountCents =
    currency === 'PKR' ? Math.round(pkg.pricePkr * 100) : pkg.priceUsdCents;
  if (!Number.isFinite(authoritativeAmountCents) || authoritativeAmountCents <= 0) {
    throw new Error(`Authoritative price for package '${packageId}' is invalid.`);
  }
  if (
    expectedAmountCents !== undefined &&
    Math.floor(expectedAmountCents) !== authoritativeAmountCents
  ) {
    throw new Error(
      `Amount mismatch: client requested ${expectedAmountCents}, authoritative package price is ${authoritativeAmountCents}.`
    );
  }

  const orderId =
    params.orderId && /^[A-Za-z0-9_-]{6,80}$/.test(params.orderId)
      ? params.orderId
      : `sbx_xsolla_${crypto.randomBytes(8).toString('hex')}`;

  return {
    orderId,
    environment: 'sandbox',
    sandbox: true,
    payStationHost: XSOLLA_SANDBOX_PAY_STATION_HOST,
    merchantApproved: false,
    liveChargeAllowed: false,
    payload: {
      user: { id: { value: uid } },
      purchase: {
        checkout: {
          currency,
          amount: Number((authoritativeAmountCents / 100).toFixed(2)),
        },
        description: {
          value: `NixTalk ${pkg.name} (${pkg.diamonds + pkg.bonusDiamonds} Diamonds - SANDBOX)`,
        },
      },
      settings: {
        mode: 'sandbox',
        external_id: orderId,
        currency,
      },
      custom_parameters: {
        package_id: pkg.id,
        diamonds: pkg.diamonds,
        bonus_diamonds: pkg.bonusDiamonds,
        nixtalk_order_id: orderId,
        is_sandbox: true,
      },
    },
  };
}

/**
 * Generates the sandbox-only Pay Station checkout URL from a server-issued sandbox token.
 * Rejects production URL construction to prevent accidental live charging.
 */
export function buildXsollaSandboxCheckoutUrl(token: string, isSandbox: boolean): string {
  if (!isSandbox) {
    throw new Error('Production Xsolla checkout URLs are disabled pending merchant approval.');
  }
  const cleanToken = String(token || '').trim();
  if (!cleanToken || !/^[A-Za-z0-9._-]{8,512}$/.test(cleanToken)) {
    throw new Error('Invalid Xsolla sandbox token.');
  }
  return `${XSOLLA_SANDBOX_PAY_STATION_HOST}/paystation4/?token=${encodeURIComponent(cleanToken)}`;
}
