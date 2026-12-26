import type {
  PaymentAdapterId,
  PaymentAdapterInfo,
  PaymentProviderId,
} from '../src/types/economy';
import {
  verifyAndParseProviderWebhook,
  type ParsedWebhookEvent,
} from './economyEngine';
import {
  getXsollaAdapterInfo,
  verifyAndParseXsollaWebhook,
} from './xsollaAdapter';

export interface WebhookVerifyInput {
  rawBody: string;
  body: Record<string, any>;
  headers: Record<string, string | string[] | undefined>;
  secret: string;
  env: Record<string, string | undefined>;
  nowMs: number;
}

export type WebhookVerifyResult =
  | { ok: true; event: ParsedWebhookEvent }
  | { ok: false; statusCode: number; error: string; code: string };

export interface PaymentProviderAdapter {
  id: PaymentAdapterId;
  getInfo: (env: Record<string, string | undefined>) => PaymentAdapterInfo;
  verifyWebhook: (input: WebhookVerifyInput) => WebhookVerifyResult;
}

function makeDelegateAdapter(
  id: PaymentProviderId,
  infoBuilder: (env: Record<string, string | undefined>) => PaymentAdapterInfo
): PaymentProviderAdapter {
  return {
    id,
    getInfo: infoBuilder,
    verifyWebhook: input =>
      verifyAndParseProviderWebhook({
        provider: id,
        ...input,
      }),
  };
}

const NOT_IMPLEMENTED_ADAPTER = (
  id: PaymentAdapterId,
  infoBuilder: (env: Record<string, string | undefined>) => PaymentAdapterInfo
): PaymentProviderAdapter => ({
  id,
  getInfo: infoBuilder,
  verifyWebhook: () => ({
    ok: false,
    statusCode: 501,
    error: `Payment adapter '${id}' is registered but awaiting merchant/store onboarding and live webhook configuration.`,
    code: 'adapter_not_live',
  }),
});

export const PAYMENT_ADAPTER_REGISTRY: Record<PaymentAdapterId, PaymentProviderAdapter> = {
  xsolla: {
    id: 'xsolla',
    getInfo: env => getXsollaAdapterInfo(env),
    verifyWebhook: input => {
      const res = verifyAndParseXsollaWebhook({
        rawBody: input.rawBody,
        body: input.body,
        headers: input.headers,
        secret: input.secret,
        env: input.env,
      });
      if (!res.ok) return res;
      if (
        res.event.eventType !== 'payment_succeeded' &&
        res.event.eventType !== 'payment_refunded' &&
        res.event.eventType !== 'payment_reversed'
      ) {
        return {
          ok: false,
          statusCode: 400,
          error: `Xsolla event '${res.event.eventType}' does not trigger a Diamond ledger settlement.`,
          code: 'non_settlement_event',
        };
      }
      return {
        ok: true,
        event: {
          eventId: res.event.eventId,
          eventType: res.event.eventType,
          orderId: res.event.orderId,
          amountCents: res.event.amountCents,
          currency: res.event.currency,
        },
      };
    },
  },

  stripe: makeDelegateAdapter('stripe', env => {
    const configured = Boolean(env.STRIPE_SECRET_KEY && env.STRIPE_WEBHOOK_SECRET);
    return {
      id: 'stripe',
      label: 'Stripe (Global Cards & Wallets)',
      channel: 'web_card_wallet',
      regions: ['INTL', 'US', 'UK', 'EU'],
      configured,
      liveChargesEnabled: false,
      supportsRecurring: true,
      supportsWebhooks: true,
      supportsRefunds: true,
      webhookVerificationMode: 'HMAC-SHA256 (stripe-signature t=,v1= with 300s replay window)',
      statusMessage: configured
        ? 'Credentials detected; live charging remains gated pending owner launch approval.'
        : 'Pending foreign-entity merchant account & STRIPE_SECRET_KEY / STRIPE_WEBHOOK_SECRET (not natively available to PK-resident merchants).',
      onboardingRequirements: [
        'Eligible foreign corporate entity (e.g., US LLC / UK Ltd) and foreign business bank account',
        'Verified HTTPS domain with Terms, Privacy, Refund, and Pricing pages',
        'STRIPE_SECRET_KEY and STRIPE_WEBHOOK_SECRET in server environment',
      ],
    };
  }),

  payfast: makeDelegateAdapter('payfast', env => {
    const configured = Boolean(env.PAYFAST_MERCHANT_ID && env.PAYFAST_SECURED_KEY);
    return {
      id: 'payfast',
      label: 'PayFast Pakistan (Cards, Wallets & Raast)',
      channel: 'web_card_wallet',
      regions: ['PK'],
      configured,
      liveChargesEnabled: false,
      supportsRecurring: true,
      supportsWebhooks: true,
      supportsRefunds: true,
      webhookVerificationMode: 'SHA-256 validation_hash / HMAC-SHA256 IPN callback verification',
      statusMessage: configured
        ? 'Credentials detected; live charging remains gated pending owner launch approval.'
        : 'Pending PayFast merchant onboarding (PAYFAST_MERCHANT_ID / PAYFAST_SECURED_KEY).',
      onboardingRequirements: [
        'Pakistan business/sole-prop/freelancer registration, CNIC, NTN, and corporate/business bank account',
        'Live HTTPS website with published Pricing, Refund, Privacy, Terms, and Support policies',
        'PAYFAST_MERCHANT_ID, PAYFAST_SECURED_KEY, and optional PAYFAST_PASSPHRASE in server env',
      ],
    };
  }),

  jazzcash: makeDelegateAdapter('jazzcash', env => {
    const configured = Boolean(env.JAZZCASH_MERCHANT_ID && env.JAZZCASH_INTEGRITY_SALT);
    return {
      id: 'jazzcash',
      label: 'JazzCash Mobile Wallet (Pakistan)',
      channel: 'web_card_wallet',
      regions: ['PK'],
      configured,
      liveChargesEnabled: false,
      supportsRecurring: false,
      supportsWebhooks: true,
      supportsRefunds: true,
      webhookVerificationMode: 'HMAC-SHA256 pp_SecureHash over sorted pp_* fields',
      statusMessage: configured
        ? 'Credentials detected; live charging remains gated pending owner launch approval.'
        : 'Pending JazzCash merchant credentials (JAZZCASH_MERCHANT_ID / JAZZCASH_INTEGRITY_SALT).',
      onboardingRequirements: [
        'JazzCash Merchant account with CNIC/NTN KYC verification',
        'Callback URL registered in JazzCash merchant portal',
        'JAZZCASH_MERCHANT_ID and JAZZCASH_INTEGRITY_SALT in server env',
      ],
    };
  }),

  easypaisa: makeDelegateAdapter('easypaisa', env => {
    const configured = Boolean(env.EASYPAISA_STORE_ID && env.EASYPAISA_HASH_KEY);
    return {
      id: 'easypaisa',
      label: 'Easypaisa Mobile Wallet (Pakistan)',
      channel: 'web_card_wallet',
      regions: ['PK'],
      configured,
      liveChargesEnabled: false,
      supportsRecurring: false,
      supportsWebhooks: true,
      supportsRefunds: true,
      webhookVerificationMode: 'HMAC-SHA256 signature verification over sorted callback fields',
      statusMessage: configured
        ? 'Credentials detected; live charging remains gated pending owner launch approval.'
        : 'Pending Easypaisa merchant credentials (EASYPAISA_STORE_ID / EASYPAISA_HASH_KEY).',
      onboardingRequirements: [
        'Easypaisa Merchant account with CNIC/NTN KYC verification',
        'IPN webhook URL configured in Easypaisa portal',
        'EASYPAISA_STORE_ID and EASYPAISA_HASH_KEY in server env',
      ],
    };
  }),

  safepay: NOT_IMPLEMENTED_ADAPTER('safepay', env => {
    const configured = Boolean(env.SAFEPAY_PUBLIC_KEY && env.SAFEPAY_SECRET_KEY && env.SAFEPAY_WEBHOOK_SECRET);
    return {
      id: 'safepay',
      label: 'Safepay (Pakistan Cards, Wallets & Subscriptions)',
      channel: 'web_card_wallet',
      regions: ['PK', 'INTL'],
      configured,
      liveChargesEnabled: false,
      supportsRecurring: true,
      supportsWebhooks: true,
      supportsRefunds: true,
      webhookVerificationMode: 'HMAC-SHA256 webhook signature (planned adapter)',
      statusMessage: configured
        ? 'Credentials detected; webhook adapter awaiting activation & sandbox QA.'
        : 'Recommended Pakistan SBP-regulated adapter slot — pending SAFEPAY_PUBLIC_KEY / SAFEPAY_SECRET_KEY / SAFEPAY_WEBHOOK_SECRET.',
      onboardingRequirements: [
        'Safepay merchant onboarding with Pakistan entity/NTN/CNIC/bank account',
        'API & webhook keys stored strictly server-side',
        'End-to-end verification in Safepay sandbox before enabling live traffic',
      ],
    };
  }),

  raast: NOT_IMPLEMENTED_ADAPTER('raast', env => {
    const configured = Boolean(env.RAAST_AGGREGATOR_KEY && env.RAAST_WEBHOOK_SECRET);
    return {
      id: 'raast',
      label: 'Raast Instant Bank / QR (via Approved PSP)',
      channel: 'local_bank_rail',
      regions: ['PK'],
      configured,
      liveChargesEnabled: false,
      supportsRecurring: false,
      supportsWebhooks: true,
      supportsRefunds: false,
      webhookVerificationMode: 'Signed PSP aggregator callback (planned adapter)',
      statusMessage: configured
        ? 'Aggregator key detected; live Raast QR settlement awaiting PSP verification.'
        : 'Pending SBP-regulated PSP/aggregator onboarding for Raast QR/instant bank payments.',
      onboardingRequirements: [
        'Approved PSP/aggregator (e.g., PayFast Pakistan) enabling Raast Merchant QR',
        'Reconciliation workflow for instant bank transfers without native card chargebacks',
      ],
    };
  }),

  google_play_billing: NOT_IMPLEMENTED_ADAPTER('google_play_billing', env => {
    const configured = Boolean(env.GOOGLE_PLAY_PACKAGE_NAME && env.GOOGLE_PLAY_SERVICE_ACCOUNT_JSON);
    return {
      id: 'google_play_billing',
      label: 'Google Play Billing (Android Virtual Currency IAP)',
      channel: 'mobile_iap',
      regions: ['GLOBAL_ANDROID'],
      configured,
      liveChargesEnabled: false,
      supportsRecurring: true,
      supportsWebhooks: true,
      supportsRefunds: true,
      webhookVerificationMode: 'Play Developer API server-side purchase token verification + RTDN Pub/Sub',
      statusMessage: configured
        ? 'Config detected; RTDN handler awaiting native Android build verification.'
        : 'Required for in-app Diamond purchases on Android globally (outside qualifying US/EEA external-link programs). Pending Play Console setup.',
      onboardingRequirements: [
        'Google Play Developer account and consumable SKU setup matching approved package pricing',
        'Real-time Developer Notifications (RTDN) topic and Voided Purchases API polling',
        'Store-fee-adjusted pricing approved by owner before launch',
      ],
    };
  }),

  apple_storekit: NOT_IMPLEMENTED_ADAPTER('apple_storekit', env => {
    const configured = Boolean(env.APPLE_IAP_BUNDLE_ID && env.APPLE_IAP_ISSUER_ID && env.APPLE_IAP_KEY_ID);
    return {
      id: 'apple_storekit',
      label: 'Apple StoreKit 2 IAP (iOS Virtual Currency)',
      channel: 'mobile_iap',
      regions: ['GLOBAL_IOS'],
      configured,
      liveChargesEnabled: false,
      supportsRecurring: true,
      supportsWebhooks: true,
      supportsRefunds: true,
      webhookVerificationMode: 'App Store Server Notifications V2 (JWS x5c chain verification)',
      statusMessage: configured
        ? 'Config detected; App Store Server Notifications V2 awaiting native iOS build verification.'
        : 'Required for in-app Diamond purchases on iOS globally (outside qualifying US/EEA external-link programs). Pending App Store Connect setup.',
      onboardingRequirements: [
        'Apple Developer Program & App Store Connect consumable In-App Purchase SKUs',
        'App Store Server Notifications V2 endpoint with JWS signature validation',
        'Store-fee-adjusted pricing approved by owner before launch',
      ],
    };
  }),
};

export function getPaymentAdapter(id: string): PaymentProviderAdapter | null {
  return (PAYMENT_ADAPTER_REGISTRY as Record<string, PaymentProviderAdapter>)[id] || null;
}

export function getAllPaymentAdaptersStatus(
  env: Record<string, string | undefined> = {}
): PaymentAdapterInfo[] {
  return Object.values(PAYMENT_ADAPTER_REGISTRY).map(adapter => adapter.getInfo(env));
}
