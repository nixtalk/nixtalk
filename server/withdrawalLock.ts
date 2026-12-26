import type { EconomyConfigDocument } from '../src/types/economy';

/**
 * Creator real-money withdrawals are permanently disabled.
 *
 * The lock lives in code on purpose. It never reads Firestore, environment variables or request
 * data, so no setting, admin action or database failure can open it. Only a code change can.
 */
function lockedError(message: string, code: string) {
  return Object.assign(new Error(message), { statusCode: 403, code });
}

/** Call before any read or write that creates a withdrawal request or changes its status. */
export function assertWithdrawalsUnlocked(): void {
  throw lockedError('Creator withdrawals are disabled.', 'withdrawals_disabled');
}

/** Call before reading or decrypting a stored payout destination. */
export function assertPayoutDetailsVisible(): void {
  throw lockedError('Payout details are hidden while creator withdrawals are disabled.', 'payout_details_hidden');
}

/** Refuses a configuration change that tries to turn withdrawals or payouts on. */
export function assertPatchKeepsWithdrawalsLocked(patch: Partial<EconomyConfigDocument> | undefined): void {
  const switches: unknown[] = [patch?.features?.withdrawalsEnabled, patch?.creatorPolicy?.payoutProvidersConfigured];
  if (switches.some(value => value !== undefined && value !== false)) {
    throw lockedError('Creator withdrawals cannot be enabled through configuration.', 'withdrawals_locked');
  }
}

/** Overrides whatever is stored in Firestore, so every reader sees withdrawals as disabled. */
export function lockWithdrawalSettings(config: EconomyConfigDocument): EconomyConfigDocument {
  return {
    ...config,
    features: { ...config.features, withdrawalsEnabled: false },
    creatorPolicy: { ...config.creatorPolicy, payoutProvidersConfigured: false },
  };
}

/** Keeps the masked destination and the history, and drops anything that could hold full details. */
export function hidePayoutDetails(withdrawal: Record<string, any>): Record<string, any> {
  const { payoutDestinationEncrypted: _encrypted, payoutDestination: _destination, ...visible } = withdrawal;
  return visible;
}
