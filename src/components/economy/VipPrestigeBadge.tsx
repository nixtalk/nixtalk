import React from 'react';
import { Crown, Gem, Shield, Sparkles, Star, Trophy } from 'lucide-react';
import {
  getProposedVipTheme,
  type ProposedVipPrestigeId,
  PROPOSED_VIP_PRESTIGE_TIERS,
} from '../../lib/diamondPrestigeConfig';

interface VipPrestigeBadgeProps {
  tierId: ProposedVipPrestigeId;
  size?: 'sm' | 'md';
  showIdentityLabel?: boolean;
  className?: string;
}

const TIER_ICONS: Record<ProposedVipPrestigeId, React.ComponentType<{ className?: string }>> = {
  starter: Shield,
  diamond: Gem,
  platinum: Star,
  royal: Crown,
  elite: Trophy,
  legend: Sparkles,
};

/**
 * Reusable visual identity badge for the proposed 6-tier VIP Prestige system.
 * Uses centralized theme tokens from `diamondPrestigeConfig.ts` and respects prefers-reduced-motion.
 */
export const VipPrestigeBadge: React.FC<VipPrestigeBadgeProps> = ({
  tierId,
  size = 'sm',
  showIdentityLabel = false,
  className = '',
}) => {
  const tier =
    PROPOSED_VIP_PRESTIGE_TIERS.find(t => t.id === tierId) ?? PROPOSED_VIP_PRESTIGE_TIERS[0];
  const theme = getProposedVipTheme(tier.id);
  const Icon = TIER_ICONS[tier.id] ?? Shield;

  const sizeClass =
    size === 'md' ? 'px-3 py-1.5 text-xs gap-1.5 rounded-xl' : 'px-2 py-0.5 text-[10px] gap-1 rounded-lg';

  return (
    <span
      className={`inline-flex items-center font-bold border whitespace-nowrap ${sizeClass} ${theme.badgeBgClass} ${theme.badgeTextClass} ${theme.badgeBorderClass} ${
        theme.animatedShimmer ? 'motion-safe:animate-pulse' : ''
      } ${className}`}
      data-prestige-tier={tier.id}
    >
      <Icon className={size === 'md' ? 'w-3.5 h-3.5 shrink-0' : 'w-3 h-3 shrink-0'} />
      <span>{tier.name}</span>
      {showIdentityLabel && (
        <span className="font-medium opacity-75">· {theme.identityLabel}</span>
      )}
    </span>
  );
};

interface VipPrestigeFrameProps {
  tierId: ProposedVipPrestigeId;
  children: React.ReactNode;
  className?: string;
}

/**
 * Lightweight profile avatar/card frame wrapper for VIP Prestige visual identity.
 */
export const VipPrestigeFrame: React.FC<VipPrestigeFrameProps> = ({
  tierId,
  children,
  className = '',
}) => {
  const theme = getProposedVipTheme(tierId);
  return (
    <div className={`rounded-full p-0.5 inline-flex ${theme.frameRingClass} ${className}`}>
      {children}
    </div>
  );
};
