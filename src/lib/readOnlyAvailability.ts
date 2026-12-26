import type {
  EconomyLedgerAvailability,
  ReadOnlyAvailabilityMeta,
} from '../types/economy';

export const UNAVAILABLE_TEXT = 'Unavailable';

/**
 * Server responses carry no availability data and are complete, so only an explicit `false`
 * means that a value could not be read.
 */
export function isSourceAvailable(
  meta: ReadOnlyAvailabilityMeta | undefined,
  source: keyof ReadOnlyAvailabilityMeta
): boolean {
  return meta?.[source] !== false;
}

export function isLedgerAvailable(
  ledger: { availability?: EconomyLedgerAvailability } | null | undefined,
  source: keyof EconomyLedgerAvailability
): boolean {
  return ledger?.availability?.[source] !== false;
}

/** Shows a number only when its source was read. An unread source never becomes 0. */
export function formatAvailableNumber(available: boolean, value: number, suffix = ''): string {
  return available ? `${value.toLocaleString()}${suffix}` : UNAVAILABLE_TEXT;
}

const SOURCE_LABELS: Array<[keyof ReadOnlyAvailabilityMeta, string]> = [
  ['walletBalancesAvailable', 'Diamond balances'],
  ['prestigeTierAvailable', 'VIP and Holder tiers'],
  ['creatorStatusAvailable', 'creator status'],
  ['creatorEarningsAvailable', 'creator earnings'],
  ['streakProgressAvailable', 'streak and monthly progress'],
  ['dailyActivityAvailable', 'daily practice time'],
  ['dailyClaimAvailable', 'daily claim status'],
  ['monthlyClaimAvailable', 'monthly claim status'],
  ['campaignClaimsAvailable', 'campaign claim status'],
  ['configAvailable', 'live economy settings (standard values are shown)'],
];

export function listUnavailableSources(meta: ReadOnlyAvailabilityMeta | undefined): string[] {
  return SOURCE_LABELS.filter(([source]) => !isSourceAvailable(meta, source)).map(([, label]) => label);
}
