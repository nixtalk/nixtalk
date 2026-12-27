import type { EconomyConfigDocument } from '../src/types/economy';

/**
 * The value of a Diamond and the creator split change only with the owner's separate approval, which
 * means a reviewed code change. An administrator cannot change them through the configuration screen.
 */
const OWNER_APPROVED_TERMS = ['diamondNetValueUsdCents', 'creatorSharePct', 'platformSharePct'] as const;

export function assertPatchKeepsCreatorTerms(
  patch: Partial<EconomyConfigDocument> | undefined,
  current: EconomyConfigDocument
): void {
  const requested = patch?.creatorPolicy;
  if (!requested) return;
  const changed = OWNER_APPROVED_TERMS.filter(key => requested[key] !== undefined && requested[key] !== current.creatorPolicy[key]);
  if (changed.length > 0) {
    throw Object.assign(new Error('The Diamond value and creator split need the owner\'s separate approval.'), {
      statusCode: 403,
      code: 'creator_terms_locked',
    });
  }
}
