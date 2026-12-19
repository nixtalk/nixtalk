import React from 'react';
import { MessageSquare, UserPlus, UserCheck, Eye, Radio, Sparkles, Clock, Lock } from 'lucide-react';
import { Avatar } from '../common/Avatar';
import { Button } from '../common/Button';
import { DiscoverPersonCard } from '../../lib/discoverService';
import { normalizeCountryCode, getCountryFlag } from '../../data/countries';

interface PeopleCardProps {
  person: DiscoverPersonCard;
  liveDisplayName: string;
  liveAvatarUrl?: string;
  isLiveOnline: boolean;
  isFollowing: boolean;
  isMutual?: boolean;
  isFollowSubmitting?: boolean;
  onViewProfile: (uid: string) => void;
  onFollowToggle: (uid: string, name: string, avatar?: string, currentlyFollowing?: boolean) => void;
  onStartChat: (person: {
    uid: string;
    name: string;
    avatar: string;
    language: string;
    flag: string;
  }) => void;
  onJoinLiveRoom?: (roomId: string) => void;
  compact?: boolean;
}

export const PeopleCard: React.FC<PeopleCardProps> = ({
  person,
  liveDisplayName,
  liveAvatarUrl,
  isLiveOnline,
  isFollowing,
  isMutual,
  isFollowSubmitting = false,
  onViewProfile,
  onFollowToggle,
  onStartChat,
  onJoinLiveRoom,
  compact = false,
}) => {
  const nativeLang = person.nativeLanguages?.[0] || '';
  const learningLang = person.learningLanguages?.[0] || '';
  const learningLevel =
    learningLang && person.proficiencyLevels
      ? person.proficiencyLevels[learningLang] || Object.values(person.proficiencyLevels)[0]
      : Object.values(person.proficiencyLevels || {})[0];
  const countryCode = normalizeCountryCode(person.countryCode);
  const countryFlag = person.countryFlag || getCountryFlag(countryCode) || '🌐';
  const showOnline = person.showOnlineStatus !== false && isLiveOnline;
  const activeMinutes = Math.round((person.totalActiveTimeMillis || 0) / 60000);
  // Up to 2 clean interests without pill clutter
  const visibleInterests = (person.interests || []).slice(0, 2);

  const policy = person.messagePrivacy || 'mutual_followers';
  const isChatRestricted =
    policy === 'nobody' ||
    (policy === 'mutual_followers' && !isMutual) ||
    ((policy === 'followers' || policy === 'followers_only') && !isFollowing);

  return (
    <article
      className={`group flex flex-col justify-between rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] hover:border-[#7655F6]/50 transition-colors min-w-0 ${
        compact ? 'p-3.5 gap-3' : 'p-4 gap-3.5'
      }`}
    >
      {/* Header Row */}
      <div className="flex items-start justify-between gap-2.5 min-w-0">
        <button
          type="button"
          onClick={() => onViewProfile(person.uid)}
          className="flex items-center gap-3 min-w-0 flex-1 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7655F6] rounded-xl"
        >
          <Avatar
            src={liveAvatarUrl || person.photoURL || ''}
            name={liveDisplayName}
            size={compact ? 'md' : 'lg'}
            isOnline={showOnline}
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 min-w-0">
              <h3 className="text-sm sm:text-[15px] font-bold text-[#25213D] dark:text-white truncate group-hover:text-[#7655F6] dark:group-hover:text-[#A085FF] transition-colors">
                {liveDisplayName}
              </h3>
              {person.creatorVerified && (
                <Sparkles className="w-3.5 h-3.5 text-[#7655F6] shrink-0" aria-label="Verified creator" />
              )}
            </div>
            {person.username && (
              <div className="text-[11px] text-slate-400 dark:text-slate-400 truncate">
                @{person.username.replace(/^@/, '')}
              </div>
            )}
            <div className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5 flex items-center gap-1.5">
              <span>{countryFlag}</span>
              {person.countryName ? (
                <span className="truncate">{person.countryName}</span>
              ) : (
                <span>Global Learner</span>
              )}
              {showOnline && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#24C58A] font-semibold">Online</span>
                </>
              )}
              {isMutual && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#7655F6] dark:text-[#A085FF] font-semibold">Mutual</span>
                </>
              )}
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onViewProfile(person.uid)}
          aria-label={`View ${liveDisplayName} profile`}
          className="min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] flex items-center justify-center rounded-xl text-slate-400 hover:text-[#7655F6] hover:bg-slate-100 dark:hover:bg-[#221B54] transition-colors cursor-pointer shrink-0"
        >
          <Eye className="w-4 h-4" />
        </button>
      </div>

      {/* Language Exchange Direction Line */}
      {(nativeLang || learningLang) && (
        <div className="text-xs text-[#25213D] dark:text-slate-200 flex flex-wrap items-center gap-x-1.5 gap-y-1 bg-slate-50 dark:bg-[#130F35] px-3 py-2 rounded-xl border border-slate-100 dark:border-[#2B2363]/80">
          {nativeLang && (
            <>
              <span className="font-semibold text-slate-500 dark:text-slate-400">Speaks</span>
              <span className="font-bold text-[#25213D] dark:text-white">{nativeLang}</span>
            </>
          )}
          {nativeLang && learningLang && (
            <span className="text-slate-400" aria-hidden="true">
              ↔
            </span>
          )}
          {learningLang && (
            <>
              <span className="font-semibold text-slate-500 dark:text-slate-400">Learning</span>
              <span className="font-bold text-[#7655F6] dark:text-[#A085FF]">
                {learningLang}
                {learningLevel ? ` (${learningLevel})` : ''}
              </span>
            </>
          )}
        </div>
      )}

      {/* Bio + Structured Interests Line (Max 2 topics, zero static pill walls) */}
      {!compact && person.bio && (
        <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
          {person.bio}
        </p>
      )}

      {(visibleInterests.length > 0 || activeMinutes > 0 || typeof person.followersCount === 'number') && (
        <div className="text-[11px] text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-x-2 gap-y-1 tabular-nums min-w-0">
          {visibleInterests.length > 0 && (
            <span className="truncate max-w-full font-medium text-slate-600 dark:text-slate-300">
              {visibleInterests.join(' · ')}
            </span>
          )}
          {visibleInterests.length > 0 && (typeof person.followersCount === 'number' || activeMinutes > 0) && (
            <span aria-hidden="true">·</span>
          )}
          {typeof person.followersCount === 'number' && (
            <span className="shrink-0 font-medium">
              {person.followersCount >= 1000
                ? `${(person.followersCount / 1000).toFixed(1).replace(/\.0$/, '')}k`
                : person.followersCount}{' '}
              {person.followersCount === 1 ? 'follower' : 'followers'}
            </span>
          )}
          {typeof person.followersCount === 'number' && activeMinutes > 0 && (
            <span aria-hidden="true">·</span>
          )}
          {activeMinutes > 0 && (
            <span className="inline-flex items-center gap-1 shrink-0">
              <Clock className="w-3 h-3" />
              {activeMinutes >= 60 ? `${(activeMinutes / 60).toFixed(1)}h practiced` : `${activeMinutes}m practiced`}
            </span>
          )}
        </div>
      )}

      {/* Live in Room Indicator if currently hosting/live */}
      {person.isLiveStreaming && person.currentStreamRoomId && onJoinLiveRoom && (
        <button
          type="button"
          onClick={() => onJoinLiveRoom(person.currentStreamRoomId!)}
          className="w-full min-h-[44px] sm:min-h-[38px] px-3 py-1.5 rounded-xl bg-[#24C58A]/10 hover:bg-[#24C58A]/15 border border-[#24C58A]/25 text-xs font-semibold text-[#15803D] dark:text-[#34D399] flex items-center justify-between gap-2 cursor-pointer transition-colors"
        >
          <span className="flex items-center gap-1.5">
            <Radio className="w-3.5 h-3.5 shrink-0" />
            Live in a Voice Room
          </span>
          <span className="font-bold">Join →</span>
        </button>
      )}

      {/* Action Footer */}
      <div className="flex items-center gap-2 pt-2 border-t border-slate-100 dark:border-[#2B2363]">
        <Button
          type="button"
          variant={isFollowing ? 'outline' : 'secondary'}
          size="sm"
          disabled={isFollowSubmitting}
          leftIcon={isFollowing ? <UserCheck className="w-3.5 h-3.5" /> : <UserPlus className="w-3.5 h-3.5" />}
          onClick={() => onFollowToggle(person.uid, liveDisplayName, liveAvatarUrl, isFollowing)}
          className="flex-1 min-h-[44px] sm:min-h-[36px] text-xs whitespace-nowrap justify-center"
        >
          {isFollowing ? 'Following' : person.isFollower ? 'Follow Back' : 'Follow'}
        </Button>

        <Button
          type="button"
          variant="primary"
          size="sm"
          title={
            policy === 'nobody'
              ? 'This member restricts direct messages'
              : isChatRestricted
              ? 'Direct messaging may require a chat request or mutual follow'
              : `Message ${liveDisplayName}`
          }
          leftIcon={isChatRestricted ? <Lock className="w-3.5 h-3.5" /> : <MessageSquare className="w-3.5 h-3.5" />}
          onClick={() =>
            onStartChat({
              uid: person.uid,
              name: liveDisplayName,
              avatar: liveAvatarUrl || person.photoURL || '',
              language: learningLang || nativeLang || 'English',
              flag: countryFlag,
            })
          }
          className="flex-1 min-h-[44px] sm:min-h-[36px] text-xs whitespace-nowrap justify-center"
        >
          {policy === 'nobody' ? 'Private' : 'Message'}
        </Button>
      </div>
    </article>
  );
};
