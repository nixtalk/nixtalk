import React from 'react';
import { Crown, ShieldCheck, Sparkles, Award } from 'lucide-react';
import type { UserProfile } from '../../types';
import { DEFAULT_HOLDER_LEVELS, DEFAULT_VIP_TIERS } from '../../lib/economyConfig';

interface PrestigeBadgesProps {
  profile: Partial<UserProfile> | null | undefined;
  compact?: boolean;
  className?: string;
}

export const PrestigeBadges: React.FC<PrestigeBadgesProps> = ({
  profile,
  compact = false,
  className = '',
}) => {
  if (!profile) return null;

  const settings = {
    showHolderBadge: profile.prestigeSettings?.showHolderBadge !== false,
    showVipBadge: profile.prestigeSettings?.showVipBadge !== false,
    showCreatorBadge: profile.prestigeSettings?.showCreatorBadge !== false,
    showVerifiedBadge: profile.prestigeSettings?.showVerifiedBadge !== false,
  };

  const holderLevel = Number(profile.holderLevel || 0);
  const vipTierId = profile.vipTier && profile.vipTier !== 'none' ? profile.vipTier : null;
  const isApprovedCreator = profile.creatorStatus === 'approved';
  const isVerifiedCreator = Boolean(profile.creatorVerified);

  const holderDef = holderLevel > 0 ? DEFAULT_HOLDER_LEVELS.find(h => h.level === holderLevel) : null;
  const vipDef = vipTierId ? DEFAULT_VIP_TIERS.find(v => v.id === vipTierId) : null;

  if (!holderDef && !vipDef && !isApprovedCreator && !isVerifiedCreator) {
    return null;
  }

  return (
    <div className={`inline-flex flex-wrap items-center gap-1.5 ${className}`}>
      {settings.showVerifiedBadge && isVerifiedCreator && (
        <span
          className={`inline-flex items-center gap-1 rounded-full font-semibold bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 ${
            compact ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-0.5 text-[11px]'
          }`}
          title="Verified NixTalk Creator"
        >
          <ShieldCheck className={compact ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
          <span>Verified Creator</span>
        </span>
      )}

      {settings.showCreatorBadge && isApprovedCreator && !isVerifiedCreator && (
        <span
          className={`inline-flex items-center gap-1 rounded-full font-semibold bg-[#7655F6]/12 text-[#7655F6] dark:text-[#a085ff] border border-[#7655F6]/25 ${
            compact ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-0.5 text-[11px]'
          }`}
          title="Approved NixTalk Creator"
        >
          <Sparkles className={compact ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
          <span>Creator</span>
        </span>
      )}

      {settings.showVipBadge && vipDef && (
        <span
          className={`inline-flex items-center gap-1 rounded-full font-semibold border ${
            compact ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-0.5 text-[11px]'
          }`}
          style={{
            backgroundColor: `${vipDef.badgeColor}18`,
            borderColor: `${vipDef.badgeColor}45`,
            color: vipDef.badgeColor,
          }}
          title={`${vipDef.name} (Lifetime VIP Prestige)`}
        >
          <Crown className={compact ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
          <span>{vipDef.name}</span>
        </span>
      )}

      {settings.showHolderBadge && holderDef && (
        <span
          className={`inline-flex items-center gap-1 rounded-full font-semibold border ${
            compact ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-0.5 text-[11px]'
          }`}
          style={{
            backgroundColor: `${holderDef.badgeColor}16`,
            borderColor: `${holderDef.badgeColor}40`,
            color: holderDef.badgeColor,
          }}
          title={`${holderDef.name} (Purchased Holder Level)`}
        >
          <Award className={compact ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
          <span>{holderDef.name}</span>
        </span>
      )}
    </div>
  );
};
