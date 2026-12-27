import type {
  CreatorVisibleApplication,
  CreatorVisibleWithdrawal,
} from '../types/economy';

/**
 * Single place that decides which payout-related fields may leave the server or the read-only
 * fallback. Used by server/economyRoutes.ts and src/lib/economyReadOnlyFallback.ts.
 */
export const HIDDEN_PAYOUT_ACCOUNT = '****';

/** Shorter raw values are hidden completely, because "last 4" would reveal most of them. */
const MIN_RAW_LENGTH_FOR_LAST_FOUR = 8;

/** The format written by maskDestination() in server/economyEngine.ts, e.g. `*****7890`. */
const STORED_MASK_PATTERN = /^\*{4,}[^*]{4}$/;

/** Other masks that already show no more than four characters, e.g. `•••• 1999` or `xxxx-1999`. */
const LEGACY_MASK_PATTERN = /^[*•●·xX\s-]{3,}([\p{L}\p{N}]{4})$/u;

/**
 * Never trusts a stored "masked" or "summary" value: older or hand-made records may hold a full
 * account number. The result shows at most the last four characters.
 */
export function maskPayoutAccount(value: unknown): string {
  if (typeof value !== 'string' && typeof value !== 'number') return HIDDEN_PAYOUT_ACCOUNT;
  const text = String(value).trim();
  if (STORED_MASK_PATTERN.test(text)) return text;

  const legacyMask = LEGACY_MASK_PATTERN.exec(text);
  if (legacyMask) return `${HIDDEN_PAYOUT_ACCOUNT}${legacyMask[1]}`;

  // Emails, names and free text have no account number to abbreviate, so nothing is shown.
  if (text.includes('@') || !/\p{N}/u.test(text)) return HIDDEN_PAYOUT_ACCOUNT;

  const characters = Array.from(text.replace(/[^\p{L}\p{N}]/gu, ''));
  if (characters.length < MIN_RAW_LENGTH_FOR_LAST_FOUR) return HIDDEN_PAYOUT_ACCOUNT;
  return `${HIDDEN_PAYOUT_ACCOUNT}${characters.slice(-4).join('')}`;
}

/** The payout method is a short label. A value holding a long number is not one. */
function safePayoutMethod(value: unknown): string {
  const text = typeof value === 'string' ? value.trim() : '';
  const digits = text.match(/\p{N}/gu)?.length ?? 0;
  if (!text || text.length > 40 || digits > 4 || text.includes('@')) return 'other';
  return text;
}

export const CREATOR_VISIBLE_WITHDRAWAL_KEYS = [
  'id',
  'creatorUid',
  'creatorName',
  'currency',
  'amountUsdCents',
  'amountLocal',
  'payoutMethod',
  'payoutDestinationMasked',
  'status',
  'payoutProviderConfigured',
  'createdAt',
  'updatedAt',
  'paidAt',
] as const satisfies ReadonlyArray<keyof CreatorVisibleWithdrawal>;

export const CREATOR_VISIBLE_APPLICATION_KEYS = [
  'uid',
  'displayName',
  'countryCode',
  'declaredAge',
  'accountAgeDaysAtApply',
  'followersCountAtApply',
  'identityVerificationStatus',
  'payoutCountry',
  'payoutAccountSummary',
  'termsAccepted',
  'status',
  'reviewedAt',
  'createdAt',
  'updatedAt',
] as const satisfies ReadonlyArray<keyof CreatorVisibleApplication>;

function pickDefined(raw: Record<string, any>, keys: readonly string[]): Record<string, any> {
  const picked: Record<string, any> = {};
  for (const key of keys) {
    if (raw[key] !== undefined) picked[key] = raw[key];
  }
  return picked;
}

/** What a creator may see of their own withdrawal request. */
export function toCreatorVisibleWithdrawal(raw: Record<string, any>): CreatorVisibleWithdrawal {
  return {
    ...pickDefined(raw, CREATOR_VISIBLE_WITHDRAWAL_KEYS),
    payoutMethod: safePayoutMethod(raw.payoutMethod),
    payoutDestinationMasked: maskPayoutAccount(raw.payoutDestinationMasked),
    // Withdrawals are permanently locked, so no record may claim a working payout provider.
    payoutProviderConfigured: false,
  } as CreatorVisibleWithdrawal;
}

/** What a creator may see of their own application. */
export function toCreatorVisibleApplication(
  uid: string,
  raw: Record<string, any>
): CreatorVisibleApplication {
  return {
    ...pickDefined(raw, CREATOR_VISIBLE_APPLICATION_KEYS),
    uid,
    payoutAccountSummary: maskPayoutAccount(raw.payoutAccountSummary),
  } as CreatorVisibleApplication;
}

const RAW_PAYOUT_KEYS = [
  'payoutDestination',
  'payoutDestinationEncrypted',
  'payoutAccount',
  'payoutAccountSecret',
  'bankAccount',
  'bankAccountNumber',
  'accountNumber',
  'iban',
  'routingNumber',
  'swiftCode',
] as const;

/** Hides emails and long numbers that someone typed into a free-text note. The stored note is unchanged. */
function redactNote(value: unknown): unknown {
  if (typeof value !== 'string') return value;
  return value
    .replace(/[^\s@]+@[^\s@]+/gu, HIDDEN_PAYOUT_ACCOUNT)
    // An IBAN, with or without spaces.
    .replace(/\p{L}{2}\p{N}{2}(?:[\s-]?[\p{L}\p{N}]{2,4}){3,8}/gu, HIDDEN_PAYOUT_ACCOUNT)
    // Eight digits or more, but not a date such as 2026-12-01.
    .replace(/\p{N}(?:[\s-]?\p{N}){7,}/gu, match =>
      /^\d{4}-\d{2}-\d{2}$/.test(match) ? match : HIDDEN_PAYOUT_ACCOUNT
    );
}

/** Admin lists keep their review fields, but never carry a full payout account. */
export function redactPayoutForAdmin(raw: Record<string, any>): Record<string, any> {
  const visible = { ...raw };
  for (const key of RAW_PAYOUT_KEYS) delete visible[key];
  for (const key of ['payoutDestinationMasked', 'payoutAccountSummary']) {
    if (visible[key] !== undefined) visible[key] = maskPayoutAccount(visible[key]);
  }
  if (visible.payoutMethod !== undefined) visible.payoutMethod = safePayoutMethod(visible.payoutMethod);
  for (const key of ['reviewNote', 'adminExceptionReason']) {
    if (visible[key] !== undefined) visible[key] = redactNote(visible[key]);
  }
  return visible;
}
