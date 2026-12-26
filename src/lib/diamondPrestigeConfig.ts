/**
 * NixTalk — Proposed 6-Tier VIP Prestige System & Premium Gift Seed Proposals
 *
 * IMPORTANT:
 * - Does NOT overwrite existing live DEFAULT_VIP_TIERS (none/silver_vip/gold_vip/platinum_vip/diamond_elite)
 *   or DEFAULT_GIFT_CATALOG.
 * - All proposed tiers and gift seed items carry `approved: false` / `isProposalOnly: true`.
 * - Single source of truth for proposed thresholds and visual theme tokens — never hardcode elsewhere.
 */

import type { GiftCatalogItem, GiftCategory } from '../types/economy';

export type ProposedVipPrestigeId =
  | 'starter'
  | 'diamond'
  | 'platinum'
  | 'royal'
  | 'elite'
  | 'legend';

export interface ProposedVipVisualTheme {
  accentHex: string;
  secondaryHex: string;
  badgeBgClass: string;
  badgeTextClass: string;
  badgeBorderClass: string;
  frameRingClass: string;
  progressBarClass: string;
  animatedShimmer: boolean;
  identityLabel: string;
}

export interface ProposedVipPrestigeTier {
  id: ProposedVipPrestigeId;
  rank: number;
  name: string;
  minLifetimePurchasedSpent: number;
  maxLifetimePurchasedSpent: number | null;
  approved: boolean;
  suggestedBenefits: string[];
  visualTheme: ProposedVipVisualTheme;
}

/**
 * Proposed 6-Tier VIP Prestige Schedule (pending owner approval).
 * Uses NixTalk palette (#7655F6, #6240E8, #F5F3FF, #25213D, #F8FAFC) plus prestige accents.
 */
export const PROPOSED_VIP_PRESTIGE_TIERS: ProposedVipPrestigeTier[] = [
  {
    id: 'starter',
    rank: 0,
    name: 'Starter',
    minLifetimePurchasedSpent: 0,
    maxLifetimePurchasedSpent: 999,
    approved: false,
    suggestedBenefits: ['Standard member profile', 'Access to standard gift catalog'],
    visualTheme: {
      accentHex: '#64748B',
      secondaryHex: '#94A3B8',
      badgeBgClass: 'bg-slate-100 dark:bg-slate-800/80',
      badgeTextClass: 'text-slate-700 dark:text-slate-200',
      badgeBorderClass: 'border-slate-300 dark:border-slate-600',
      frameRingClass: 'ring-1 ring-slate-300 dark:ring-slate-600',
      progressBarClass: 'bg-slate-400',
      animatedShimmer: false,
      identityLabel: 'Classic',
    },
  },
  {
    id: 'diamond',
    rank: 1,
    name: 'Diamond',
    minLifetimePurchasedSpent: 1_000,
    maxLifetimePurchasedSpent: 4_999,
    approved: false,
    suggestedBenefits: ['Diamond prestige badge', 'Silver-purple profile frame (proposed)'],
    visualTheme: {
      accentHex: '#7655F6',
      secondaryHex: '#CBD5E1',
      badgeBgClass: 'bg-gradient-to-r from-slate-100 via-[#F5F3FF] to-purple-100 dark:from-slate-800 dark:via-[#221B54] dark:to-purple-950/60',
      badgeTextClass: 'text-[#6240E8] dark:text-[#C4B5FD]',
      badgeBorderClass: 'border-[#7655F6]/45',
      frameRingClass: 'ring-2 ring-[#7655F6]/60',
      progressBarClass: 'bg-gradient-to-r from-slate-400 to-[#7655F6]',
      animatedShimmer: false,
      identityLabel: 'Silver / Purple',
    },
  },
  {
    id: 'platinum',
    rank: 2,
    name: 'Platinum',
    minLifetimePurchasedSpent: 5_000,
    maxLifetimePurchasedSpent: 14_999,
    approved: false,
    suggestedBenefits: ['Platinum prestige badge', 'Platinum-blue profile frame (proposed)'],
    visualTheme: {
      accentHex: '#0284C7',
      secondaryHex: '#E2E8F0',
      badgeBgClass: 'bg-gradient-to-r from-slate-100 via-sky-50 to-blue-100 dark:from-slate-800 dark:via-sky-950/70 dark:to-blue-950/70',
      badgeTextClass: 'text-sky-700 dark:text-sky-300',
      badgeBorderClass: 'border-sky-400/50',
      frameRingClass: 'ring-2 ring-sky-400/75',
      progressBarClass: 'bg-gradient-to-r from-slate-400 to-sky-500',
      animatedShimmer: false,
      identityLabel: 'Platinum / Blue',
    },
  },
  {
    id: 'royal',
    rank: 3,
    name: 'Royal',
    minLifetimePurchasedSpent: 15_000,
    maxLifetimePurchasedSpent: 49_999,
    approved: false,
    suggestedBenefits: ['Royal Gold badge', 'Room entrance highlight (proposed)'],
    visualTheme: {
      accentHex: '#D97706',
      secondaryHex: '#FDE68A',
      badgeBgClass: 'bg-gradient-to-r from-amber-50 via-yellow-100 to-amber-100 dark:from-amber-950/60 dark:via-yellow-950/50 dark:to-amber-900/50',
      badgeTextClass: 'text-amber-800 dark:text-amber-300',
      badgeBorderClass: 'border-amber-400/65',
      frameRingClass: 'ring-2 ring-amber-400',
      progressBarClass: 'bg-gradient-to-r from-amber-400 to-yellow-500',
      animatedShimmer: false,
      identityLabel: 'Royal Gold',
    },
  },
  {
    id: 'elite',
    rank: 4,
    name: 'Elite',
    minLifetimePurchasedSpent: 50_000,
    maxLifetimePurchasedSpent: 99_999,
    approved: false,
    suggestedBenefits: ['Elite Gold-Purple badge', 'Priority spotlight frame (proposed)'],
    visualTheme: {
      accentHex: '#6240E8',
      secondaryHex: '#F59E0B',
      badgeBgClass: 'bg-gradient-to-r from-amber-100 via-[#F5F3FF] to-purple-100 dark:from-amber-950/60 dark:via-[#221B54] dark:to-purple-950/70',
      badgeTextClass: 'text-[#6240E8] dark:text-amber-300',
      badgeBorderClass: 'border-amber-400/60',
      frameRingClass: 'ring-2 ring-[#7655F6] ring-offset-1 ring-offset-amber-300/70',
      progressBarClass: 'bg-gradient-to-r from-amber-500 to-[#7655F6]',
      animatedShimmer: false,
      identityLabel: 'Gold / Purple',
    },
  },
  {
    id: 'legend',
    rank: 5,
    name: 'Legend',
    minLifetimePurchasedSpent: 100_000,
    maxLifetimePurchasedSpent: null,
    approved: false,
    suggestedBenefits: ['Legend luxury badge', 'Lightweight animated prestige crest (proposed)'],
    visualTheme: {
      accentHex: '#7655F6',
      secondaryHex: '#FBBF24',
      badgeBgClass: 'bg-gradient-to-r from-amber-200 via-[#F5F3FF] to-fuchsia-100 dark:from-amber-900/70 dark:via-[#2B1F68] dark:to-fuchsia-950/70',
      badgeTextClass: 'text-[#25213D] dark:text-amber-200',
      badgeBorderClass: 'border-amber-400/80',
      frameRingClass: 'ring-2 ring-amber-400 shadow-[0_0_12px_rgba(118,85,246,0.35)]',
      progressBarClass: 'bg-gradient-to-r from-amber-400 via-[#7655F6] to-fuchsia-500',
      animatedShimmer: true,
      identityLabel: 'Luxury Animated',
    },
  },
];

export interface ProposedVipPrestigeEvaluation {
  currentTier: ProposedVipPrestigeTier;
  nextTier: ProposedVipPrestigeTier | null;
  lifetimePurchasedSpent: number;
  remainingToNextTier: number;
  progressPct: number;
  retainedPermanentTier: boolean;
}

/**
 * Evaluates a member's proposed 6-tier VIP Prestige standing from server-authoritative
 * cumulative eligible Purchased Diamond spending.
 * - Permanent once earned by default (`existingPermanentTierId` kept even if wallet balance drops).
 * - When `allowReversalDowngrade: true`, recomputes strictly from post-reversal spending.
 */
export function evaluateProposedVipPrestige(
  lifetimePurchasedSpent: number,
  tiers: ProposedVipPrestigeTier[] = PROPOSED_VIP_PRESTIGE_TIERS,
  existingPermanentTierId?: ProposedVipPrestigeId,
  options?: { allowReversalDowngrade?: boolean }
): ProposedVipPrestigeEvaluation {
  const safeSpent = Math.max(0, Math.floor(Number.isFinite(lifetimePurchasedSpent) ? lifetimePurchasedSpent : 0));
  const sorted = [...tiers].sort((a, b) => a.minLifetimePurchasedSpent - b.minLifetimePurchasedSpent);
  if (sorted.length === 0) {
    throw new Error('At least one VIP Prestige tier must be configured.');
  }

  let earnedTier = sorted[0];
  for (const tier of sorted) {
    if (safeSpent >= tier.minLifetimePurchasedSpent) {
      earnedTier = tier;
    }
  }

  let currentTier = earnedTier;
  let retainedPermanentTier = false;
  if (!options?.allowReversalDowngrade && existingPermanentTierId) {
    const existing = sorted.find(t => t.id === existingPermanentTierId);
    if (existing && existing.rank > earnedTier.rank) {
      currentTier = existing;
      retainedPermanentTier = true;
    }
  }

  const nextTier = sorted.find(t => t.rank > currentTier.rank) ?? null;
  const remainingToNextTier = nextTier
    ? Math.max(0, nextTier.minLifetimePurchasedSpent - safeSpent)
    : 0;

  let progressPct = 100;
  if (nextTier) {
    const span = Math.max(1, nextTier.minLifetimePurchasedSpent - currentTier.minLifetimePurchasedSpent);
    const done = Math.max(0, safeSpent - currentTier.minLifetimePurchasedSpent);
    progressPct = Math.min(100, Math.max(0, Math.round((done / span) * 100)));
  }

  return {
    currentTier,
    nextTier,
    lifetimePurchasedSpent: safeSpent,
    remainingToNextTier,
    progressPct,
    retainedPermanentTier,
  };
}

export function getProposedVipTheme(
  tierId: ProposedVipPrestigeId,
  tiers: ProposedVipPrestigeTier[] = PROPOSED_VIP_PRESTIGE_TIERS
): ProposedVipVisualTheme {
  const match = tiers.find(t => t.id === tierId) ?? tiers[0] ?? PROPOSED_VIP_PRESTIGE_TIERS[0];
  return match.visualTheme;
}

/**
 * Proposed premium gift seed records — NOT inserted into Firestore or DEFAULT_GIFT_CATALOG.
 * Require explicit owner approval for final Diamond pricing, artwork URLs, and VIP gating.
 */
export interface ProposedPremiumGiftSeed {
  id: string;
  name: string;
  icon: string;
  proposedDiamondCost: number;
  category: GiftCategory;
  animationKey: string;
  purchasedEligible: true;
  rewardEligible: boolean;
  isVipOnly: boolean;
  isRoomOnly: boolean;
  proposedMinPrestigeTier?: ProposedVipPrestigeId;
  isProposalOnly: true;
  approved: false;
}

export const PROPOSED_PREMIUM_GIFT_SEEDS: ProposedPremiumGiftSeed[] = [
  {
    id: 'proposal_diamond_crown',
    name: 'Diamond Crown',
    icon: '👑',
    proposedDiamondCost: 1_000,
    category: 'vip',
    animationKey: 'diamond_crown_burst',
    purchasedEligible: true,
    rewardEligible: false,
    isVipOnly: true,
    isRoomOnly: false,
    proposedMinPrestigeTier: 'diamond',
    isProposalOnly: true,
    approved: false,
  },
  {
    id: 'proposal_royal_lion',
    name: 'Royal Lion',
    icon: '🦁',
    proposedDiamondCost: 2_500,
    category: 'luxury',
    animationKey: 'royal_lion_roar',
    purchasedEligible: true,
    rewardEligible: false,
    isVipOnly: false,
    isRoomOnly: false,
    proposedMinPrestigeTier: 'platinum',
    isProposalOnly: true,
    approved: false,
  },
  {
    id: 'proposal_luxury_car',
    name: 'Luxury Car',
    icon: '🏎️',
    proposedDiamondCost: 5_000,
    category: 'luxury',
    animationKey: 'luxury_car_drive',
    purchasedEligible: true,
    rewardEligible: true,
    isVipOnly: false,
    isRoomOnly: false,
    isProposalOnly: true,
    approved: false,
  },
  {
    id: 'proposal_private_jet',
    name: 'Private Jet',
    icon: '🛩️',
    proposedDiamondCost: 10_000,
    category: 'vip',
    animationKey: 'private_jet_flyover',
    purchasedEligible: true,
    rewardEligible: false,
    isVipOnly: true,
    isRoomOnly: false,
    proposedMinPrestigeTier: 'royal',
    isProposalOnly: true,
    approved: false,
  },
  {
    id: 'proposal_galaxy',
    name: 'Galaxy',
    icon: '🌌',
    proposedDiamondCost: 25_000,
    category: 'celebration',
    animationKey: 'galaxy_nebula',
    purchasedEligible: true,
    rewardEligible: false,
    isVipOnly: false,
    isRoomOnly: false,
    proposedMinPrestigeTier: 'elite',
    isProposalOnly: true,
    approved: false,
  },
  {
    id: 'proposal_royal_castle',
    name: 'Royal Castle',
    icon: '🏰',
    proposedDiamondCost: 50_000,
    category: 'room',
    animationKey: 'royal_castle_grand',
    purchasedEligible: true,
    rewardEligible: false,
    isVipOnly: true,
    isRoomOnly: true,
    proposedMinPrestigeTier: 'legend',
    isProposalOnly: true,
    approved: false,
  },
];

export interface GiftFilterOptions {
  category?: 'all' | GiftCategory;
  contextType?: 'private_chat' | 'voice_room' | 'user_profile' | 'creator_profile';
  fundingFilter?: 'all' | 'purchased_eligible' | 'reward_eligible';
  includeExpired?: boolean;
  nowMs?: number;
}

/**
 * Pure gift catalog filtering helper shared across UI and tests.
 */
export function filterGiftCatalogItems(
  gifts: GiftCatalogItem[],
  options: GiftFilterOptions = {}
): GiftCatalogItem[] {
  const nowMs = options.nowMs ?? Date.now();
  const category = options.category ?? 'all';
  const fundingFilter = options.fundingFilter ?? 'all';

  return gifts
    .filter(gift => {
      if (!gift.active) return false;
      if (!options.includeExpired && gift.limitedUntil && Date.parse(gift.limitedUntil) < nowMs) {
        return false;
      }
      if (category !== 'all' && gift.category !== category) {
        return false;
      }
      if (options.contextType && gift.isRoomOnly && options.contextType !== 'voice_room') {
        return false;
      }
      if (fundingFilter === 'purchased_eligible') {
        return true; // All active catalog gifts accept Purchased Diamonds
      }
      if (fundingFilter === 'reward_eligible') {
        return !gift.isVipOnly; // Conservative rule: Reward Diamonds only on non-VIP-gated gifts in filter previews
      }
      return true;
    })
    .sort((a, b) => a.sortOrder - b.sortOrder);
}
